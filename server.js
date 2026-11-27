require('dotenv').config();

const path = require('path');
const crypto = require('crypto');
const { promisify } = require('util');
const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const isVercel = process.env.VERCEL === '1';
const usePostgres = Boolean(process.env.DATABASE_URL);

if ((isProduction || isVercel) && !usePostgres) {
  throw new Error('DATABASE_URL is required in production. Configure a Neon PostgreSQL connection string.');
}
if (isProduction && (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32)) {
  throw new Error('In production, SESSION_SECRET must be a random value of at least 32 characters.');
}
if (isProduction && (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 12)) {
  throw new Error('In production, set ADMIN_PASSWORD to a unique password of at least 12 characters.');
}

const scryptAsync = promisify(crypto.scrypt);
const categories = ['تقنية', 'تعليم', 'ألعاب', 'طبخ', 'سفر', 'ترفيه', 'جمال وأزياء', 'رياضة', 'أعمال', 'أخرى'];

// The application supports both local SQLite development and Neon PostgreSQL production.
// All route handlers use this async database interface so the UI/business flow stays identical.
let db;
let sessionStore;
let schemaReady;
let sqliteDatabase = null;
let pgPool = null;

function toPostgresPlaceholders(sql) {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

class SQLiteSessionStore extends session.Store {
  constructor(database) {
    super();
    this.db = database;
    this.getStmt = database.prepare('SELECT sess, expire FROM sessions WHERE sid = ?');
    this.setStmt = database.prepare('INSERT INTO sessions (sid, sess, expire) VALUES (?, ?, ?) ON CONFLICT(sid) DO UPDATE SET sess=excluded.sess, expire=excluded.expire');
    this.destroyStmt = database.prepare('DELETE FROM sessions WHERE sid = ?');
    this.touchStmt = database.prepare('UPDATE sessions SET expire = ? WHERE sid = ?');
    this.db.prepare('DELETE FROM sessions WHERE expire <= ?').run(Date.now());
  }
  get(sid, callback) {
    try {
      const row = this.getStmt.get(sid);
      if (!row) return callback(null, null);
      if (row.expire <= Date.now()) {
        this.destroyStmt.run(sid);
        return callback(null, null);
      }
      return callback(null, JSON.parse(row.sess));
    } catch (error) { return callback(error); }
  }
  set(sid, sess, callback = () => {}) {
    try {
      const expire = sess.cookie && sess.cookie.expires ? new Date(sess.cookie.expires).getTime() : Date.now() + 86400000;
      this.setStmt.run(sid, JSON.stringify(sess), expire);
      callback(null);
    } catch (error) { callback(error); }
  }
  destroy(sid, callback = () => {}) {
    try { this.destroyStmt.run(sid); callback(null); } catch (error) { callback(error); }
  }
  touch(sid, sess, callback = () => {}) {
    try {
      const expire = sess.cookie && sess.cookie.expires ? new Date(sess.cookie.expires).getTime() : Date.now() + 86400000;
      this.touchStmt.run(expire, sid);
      callback(null);
    } catch (error) { callback(error); }
  }
}

async function initializeSqlite() {
  const Database = require('better-sqlite3');
  const dataDir = path.join(__dirname, 'data');
  const fs = require('fs');
  fs.mkdirSync(dataDir, { recursive: true });
  sqliteDatabase = new Database(path.join(dataDir, 'wasla.sqlite'));
  sqliteDatabase.pragma('journal_mode = WAL');
  sqliteDatabase.pragma('foreign_keys = ON');
  sqliteDatabase.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user','admin')),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS channels (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      platform TEXT NOT NULL CHECK(platform IN ('youtube','tiktok')),
      name TEXT NOT NULL,
      url TEXT NOT NULL UNIQUE,
      followers INTEGER NOT NULL DEFAULT 0,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
      admin_note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      approved_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_channels_status_created ON channels(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_channels_user ON channels(user_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS sessions (sid TEXT PRIMARY KEY, sess TEXT NOT NULL, expire INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS idx_sessions_expire ON sessions(expire);
  `);

  db = {
    async all(sql, params = []) { return sqliteDatabase.prepare(sql).all(...params); },
    async get(sql, params = []) { return sqliteDatabase.prepare(sql).get(...params) || null; },
    async run(sql, params = []) {
      const result = sqliteDatabase.prepare(sql).run(...params);
      return { changes: result.changes, lastInsertRowid: result.lastInsertRowid };
    },
    async insert(sql, params = []) {
      const result = sqliteDatabase.prepare(sql).run(...params);
      return { changes: result.changes, lastInsertRowid: result.lastInsertRowid };
    }
  };
  sessionStore = new SQLiteSessionStore(sqliteDatabase);
}

async function initializePostgres() {
  const { Pool } = require('@neondatabase/serverless');
  const PgSessionStore = require('connect-pg-simple')(session);

  pgPool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: Number(process.env.PG_POOL_MAX || 2),
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 10000,
    keepAlive: true,
    allowExitOnIdle: true
  });
  pgPool.on('error', (error) => console.error('Unexpected PostgreSQL pool error:', error.message));
  // Create the store object before the first await so Express always receives a persistent store.
  sessionStore = new PgSessionStore({ pool: pgPool, tableName: 'sessions', createTableIfMissing: false });

  await pgPool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user','admin')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_lower ON users (LOWER(email));

    CREATE TABLE IF NOT EXISTS channels (
      id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
      user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      platform TEXT NOT NULL CHECK(platform IN ('youtube','tiktok')),
      name TEXT NOT NULL,
      url TEXT NOT NULL UNIQUE,
      followers BIGINT NOT NULL DEFAULT 0,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
      admin_note TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      approved_at TIMESTAMPTZ
    );
    CREATE INDEX IF NOT EXISTS idx_channels_status_created ON channels(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_channels_user ON channels(user_id, created_at DESC);

    CREATE TABLE IF NOT EXISTS sessions (
      sid VARCHAR NOT NULL PRIMARY KEY,
      sess JSON NOT NULL,
      expire TIMESTAMP(6) NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_sessions_expire ON sessions(expire);
  `);

  db = {
    async all(sql, params = []) {
      const result = await pgPool.query(toPostgresPlaceholders(sql), params);
      return result.rows;
    },
    async get(sql, params = []) {
      const result = await pgPool.query(toPostgresPlaceholders(sql), params);
      return result.rows[0] || null;
    },
    async run(sql, params = []) {
      const result = await pgPool.query(toPostgresPlaceholders(sql), params);
      return { changes: result.rowCount || 0, lastInsertRowid: null };
    },
    async insert(sql, params = []) {
      const result = await pgPool.query(`${toPostgresPlaceholders(sql)} RETURNING id`, params);
      return { changes: result.rowCount || 0, lastInsertRowid: result.rows[0] ? Number(result.rows[0].id) : null };
    }
  };

}

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = await scryptAsync(password, salt, 64);
  return `${salt}:${Buffer.from(derived).toString('hex')}`;
}
async function verifyPassword(password, stored) {
  const [salt, key] = String(stored || '').split(':');
  if (!salt || !key) return false;
  const derived = Buffer.from(await scryptAsync(password, salt, 64));
  const expected = Buffer.from(key, 'hex');
  return expected.length === derived.length && crypto.timingSafeEqual(expected, derived);
}
function isUniqueViolation(error) {
  return error && (error.code === '23505' || String(error.code || '').includes('SQLITE_CONSTRAINT'));
}

async function seedAdmin() {
  const email = String(process.env.ADMIN_EMAIL || 'admin@wasla.local').trim().toLowerCase();
  const password = String(process.env.ADMIN_PASSWORD || 'ChangeMeNow!123');
  const existing = await db.get('SELECT id FROM users WHERE LOWER(email)=LOWER(?)', [email]);
  if (!existing) {
    const passwordHash = await hashPassword(password);
    await db.insert("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')", ['مدير المنصة', email, passwordHash]);
    console.log(`Admin account created: ${email}`);
    if (password === 'ChangeMeNow!123') console.warn('WARNING: Change the default admin password before public use.');
  }
}

schemaReady = (async () => {
  if (usePostgres) await initializePostgres();
  else await initializeSqlite();
  await seedAdmin();
})();

app.disable('x-powered-by');
if (isProduction || isVercel) app.set('trust proxy', 1);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Ensure database tables exist before sessions or routes access the database.
app.use(async (req, res, next) => {
  try { await schemaReady; next(); }
  catch (error) { next(error); }
});

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net', 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'https://cdn.jsdelivr.net', 'data:'],
      scriptSrc: ["'self'", 'https://cdn.jsdelivr.net'],
      imgSrc: ["'self'", 'data:', 'https:'],
      connectSrc: ["'self'"],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"]
    }
  }
}));
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
// Vercel serves /public assets directly from its static file layer; this also supports local Node runs.
app.use(express.static(path.join(__dirname, 'public'), { maxAge: isProduction ? '1d' : 0 }));
app.use(session({
  name: 'wasla.sid',
  secret: process.env.SESSION_SECRET || 'development-only-change-this-session-secret-please',
  resave: false,
  saveUninitialized: false,
  store: sessionStore,
  cookie: { httpOnly: true, sameSite: 'lax', secure: isProduction || isVercel, maxAge: 1000 * 60 * 60 * 24 * 7 }
}));

app.use((req, res, next) => {
  if (!req.session.csrfToken) req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  res.locals.csrfToken = req.session.csrfToken;
  res.locals.currentPath = req.path;
  res.locals.user = req.session.user || null;
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  res.locals.formatCount = (value) => new Intl.NumberFormat('ar-EG').format(Number(value || 0));
  res.locals.initial = (value) => String(value || 'و').trim().charAt(0) || 'و';
  next();
});

app.use((req, res, next) => {
  if (req.method !== 'POST') return next();
  const supplied = String(req.body._csrf || '');
  const expected = String(req.session.csrfToken || '');
  const a = Buffer.from(supplied);
  const b = Buffer.from(expected);
  if (!a.length || a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(403).render('error', { title: 'طلب غير صالح', message: 'انتهت صلاحية النموذج. ارجع للصفحة وحاول مرة أخرى.' });
  }
  next();
});

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-8', legacyHeaders: false, message: 'محاولات كثيرة. حاول مرة أخرى بعد قليل.' });
function setFlash(req, type, message) { req.session.flash = { type, message }; }
function requireAuth(req, res, next) {
  if (!req.session.user) {
    setFlash(req, 'warning', 'سجّل الدخول أولاً للمتابعة.');
    return res.redirect('/login');
  }
  next();
}
function requireAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'admin') {
    setFlash(req, 'danger', 'هذه الصفحة مخصصة لإدارة المنصة.');
    return res.redirect('/login');
  }
  next();
}
function validChannelUrl(platform, rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (platform === 'youtube') {
      const knownHost = ['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(host);
      const channelPath = /^\/(?:@[^/]{3,40}|channel\/[^/]+|c\/[^/]+|user\/[^/]+)\/?$/.test(parsed.pathname);
      return knownHost && channelPath;
    }
    if (platform === 'tiktok') {
      const knownHost = ['tiktok.com', 'www.tiktok.com', 'm.tiktok.com'].includes(host);
      const profilePath = /^\/@[A-Za-z0-9._]{2,30}\/?$/.test(parsed.pathname);
      return knownHost && profilePath;
    }
    return false;
  } catch { return false; }
}
function cleanText(value, max) { return String(value || '').trim().replace(/\s+/g, ' ').slice(0, max); }
function safeRedirectAfterLogin(req, res) {
  const back = String(req.body.next || '/my-channels');
  return back.startsWith('/') && !back.startsWith('//') ? res.redirect(back) : res.redirect('/my-channels');
}
function renderError(res, status, title, message) {
  return res.status(status).render('error', { title, message });
}

// Public home: only channels approved by an administrator are returned.
app.get('/', async (req, res) => {
  const q = cleanText(req.query.q, 70);
  const platform = ['youtube', 'tiktok'].includes(req.query.platform) ? req.query.platform : '';
  const category = categories.includes(req.query.category) ? req.query.category : '';
  let sql = "SELECT channels.*, users.name AS owner_name FROM channels JOIN users ON users.id=channels.user_id WHERE channels.status='approved'";
  const params = [];
  if (platform) { sql += ' AND channels.platform=?'; params.push(platform); }
  if (category) { sql += ' AND channels.category=?'; params.push(category); }
  if (q) { sql += ' AND (channels.name LIKE ? OR channels.description LIKE ?)'; params.push(`%${q}%`, `%${q}%`); }
  sql += ' ORDER BY channels.approved_at DESC, channels.id DESC LIMIT 80';
  const channels = await db.all(sql, params);
  const counts = {
    total: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='approved'")).n),
    youtube: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='approved' AND platform='youtube'")).n),
    tiktok: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='approved' AND platform='tiktok'")).n)
  };
  res.render('home', { title: 'اكتشف القنوات', channels, counts, q, platform, category, categories });
});

app.get('/register', (req, res) => {
  if (req.session.user) return res.redirect('/my-channels');
  res.render('register', { title: 'إنشاء حساب' });
});
app.post('/register', authLimiter, async (req, res, next) => {
  try {
    const name = cleanText(req.body.name, 60);
    const email = cleanText(req.body.email, 120).toLowerCase();
    const password = String(req.body.password || '');
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8 || password.length > 100) {
      setFlash(req, 'danger', 'تأكد من الاسم والبريد الإلكتروني، واجعل كلمة المرور 8 أحرف على الأقل.');
      return res.redirect('/register');
    }
    const exists = await db.get('SELECT id FROM users WHERE LOWER(email)=LOWER(?)', [email]);
    if (exists) {
      setFlash(req, 'danger', 'هذا البريد الإلكتروني مسجل بالفعل.');
      return res.redirect('/register');
    }
    const passwordHash = await hashPassword(password);
    const result = await db.insert("INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,'user')", [name, email, passwordHash]);
    req.session.regenerate((error) => {
      if (error) return next(error);
      req.session.user = { id: Number(result.lastInsertRowid), name, email, role: 'user' };
      req.session.csrfToken = crypto.randomBytes(32).toString('hex');
      setFlash(req, 'success', 'تم إنشاء حسابك بنجاح. يمكنك الآن إضافة قناتك.');
      res.redirect('/my-channels');
    });
  } catch (error) {
    if (isUniqueViolation(error)) {
      setFlash(req, 'danger', 'هذا البريد الإلكتروني مسجل بالفعل.');
      return res.redirect('/register');
    }
    next(error);
  }
});

app.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/my-channels');
  res.render('login', { title: 'تسجيل الدخول' });
});
app.post('/login', authLimiter, async (req, res, next) => {
  try {
    const email = cleanText(req.body.email, 120).toLowerCase();
    const password = String(req.body.password || '');
    const record = await db.get('SELECT * FROM users WHERE LOWER(email)=LOWER(?)', [email]);
    if (!record || !(await verifyPassword(password, record.password_hash))) {
      setFlash(req, 'danger', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.');
      return res.redirect('/login');
    }
    req.session.regenerate((error) => {
      if (error) return next(error);
      req.session.user = { id: Number(record.id), name: record.name, email: record.email, role: record.role };
      req.session.csrfToken = crypto.randomBytes(32).toString('hex');
      setFlash(req, 'success', `مرحباً ${record.name}`);
      safeRedirectAfterLogin(req, res);
    });
  } catch (error) { next(error); }
});
app.post('/logout', requireAuth, (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie('wasla.sid');
    res.redirect('/');
  });
});

app.get('/my-channels', requireAuth, async (req, res) => {
  const channels = await db.all('SELECT * FROM channels WHERE user_id=? ORDER BY id DESC', [req.session.user.id]);
  res.render('my-channels', { title: 'قنواتي', channels });
});
app.get('/channels/new', requireAuth, (req, res) => {
  res.render('new-channel', { title: 'إضافة قناة', categories });
});
app.get('/channels/:id', async (req, res) => {
  const channel = await db.get("SELECT channels.*, users.name AS owner_name FROM channels JOIN users ON users.id=channels.user_id WHERE channels.id=? AND channels.status='approved'", [Number(req.params.id)]);
  if (!channel) return renderError(res, 404, 'القناة غير موجودة', 'قد تكون القناة غير معتمدة بعد أو تم حذفها.');
  res.render('channel', { title: channel.name, channel });
});

app.post('/channels/new', requireAuth, async (req, res, next) => {
  const platform = ['youtube', 'tiktok'].includes(req.body.platform) ? req.body.platform : '';
  const name = cleanText(req.body.name, 80);
  const url = String(req.body.url || '').trim();
  const category = categories.includes(req.body.category) ? req.body.category : '';
  const description = cleanText(req.body.description, 500);
  const followersRaw = String(req.body.followers || '0').replace(/[^0-9]/g, '');
  const followers = Math.min(Number(followersRaw || 0), 1000000000);
  if (!platform || name.length < 2 || !validChannelUrl(platform, url) || !category || description.length < 12) {
    setFlash(req, 'danger', 'راجع البيانات: اختر المنصة والتصنيف، وأدخل رابط HTTPS صحيحاً ووصفاً لا يقل عن 12 حرفاً.');
    return res.redirect('/channels/new');
  }
  try {
    const existing = await db.get('SELECT id,user_id,status FROM channels WHERE url=?', [url]);
    if (existing) {
      if (Number(existing.user_id) === Number(req.session.user.id) && existing.status === 'rejected') {
        await db.run("UPDATE channels SET platform=?, name=?, followers=?, category=?, description=?, status='pending', admin_note='', created_at=CURRENT_TIMESTAMP, updated_at=CURRENT_TIMESTAMP, approved_at=NULL WHERE id=?", [platform, name, followers, category, description, existing.id]);
      } else {
        setFlash(req, 'danger', 'هذا الرابط تمت إضافته من قبل.');
        return res.redirect('/channels/new');
      }
    } else {
      await db.insert("INSERT INTO channels (user_id,platform,name,url,followers,category,description,status) VALUES (?,?,?,?,?,?,?,'pending')", [req.session.user.id, platform, name, url, followers, category, description]);
    }
    setFlash(req, 'success', 'تم إرسال القناة للمراجعة. ستظهر للعامة بعد موافقة الإدارة.');
    res.redirect('/my-channels');
  } catch (error) {
    if (isUniqueViolation(error)) {
      setFlash(req, 'danger', 'هذا الرابط تمت إضافته من قبل.');
      return res.redirect('/channels/new');
    }
    next(error);
  }
});

app.get('/admin', requireAdmin, async (req, res) => {
  const pending = await db.all("SELECT channels.*, users.name AS owner_name, users.email AS owner_email FROM channels JOIN users ON users.id=channels.user_id WHERE channels.status='pending' ORDER BY channels.created_at ASC");
  const stats = {
    users: Number((await db.get("SELECT COUNT(*) AS n FROM users WHERE role='user'")).n),
    approved: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='approved'")).n),
    pending: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='pending'")).n),
    rejected: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='rejected'")).n)
  };
  res.render('admin', { title: 'إدارة المنصة', pending, stats });
});
app.post('/admin/channels/:id/approve', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  const result = await db.run("UPDATE channels SET status='approved', admin_note='', updated_at=CURRENT_TIMESTAMP, approved_at=CURRENT_TIMESTAMP WHERE id=? AND status='pending'", [id]);
  setFlash(req, result.changes ? 'success' : 'warning', result.changes ? 'تم اعتماد القناة وستظهر الآن في الصفحة الرئيسية.' : 'لم يتم العثور على طلب معلق بهذا الرقم.');
  res.redirect('/admin');
});
app.post('/admin/channels/:id/reject', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  const note = cleanText(req.body.admin_note, 250);
  const result = await db.run("UPDATE channels SET status='rejected', admin_note=?, updated_at=CURRENT_TIMESTAMP WHERE id=? AND status='pending'", [note, id]);
  setFlash(req, result.changes ? 'success' : 'warning', result.changes ? 'تم رفض طلب القناة.' : 'لم يتم العثور على طلب معلق بهذا الرقم.');
  res.redirect('/admin');
});

app.get('/health', async (req, res) => {
  if (usePostgres) await pgPool.query('SELECT 1');
  else sqliteDatabase.prepare('SELECT 1').get();
  res.json({ status: 'ok', app: 'wasla', database: usePostgres ? 'postgresql' : 'sqlite' });
});

app.use((req, res) => renderError(res, 404, 'الصفحة غير موجودة', 'الرابط الذي فتحته غير متاح. ارجع للصفحة الرئيسية.'));
app.use((error, req, res, next) => {
  console.error(error);
  if (res.headersSent) return next(error);
  renderError(res, 500, 'حدث خطأ', isProduction ? 'حدث خطأ غير متوقع. حاول مرة أخرى.' : (error.message || 'حدث خطأ غير متوقع.'));
});

// Vercel recognizes the exported Express application and runs it as a Function.
// For local Windows development, keep the regular Node HTTP listener.
if (!isVercel) {
  schemaReady.then(() => {
    app.listen(PORT, () => console.log(`Wasla is running at http://localhost:${PORT} (${usePostgres ? 'PostgreSQL' : 'SQLite'})`));
  }).catch((error) => {
    console.error('Unable to initialize Wasla:', error);
    process.exit(1);
  });
}

module.exports = app;
