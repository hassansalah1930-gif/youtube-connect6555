process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
require('dotenv').config();
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const fs = require('fs');

process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const path = require('path');
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const crypto = require('crypto');
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const { promisify } = require('util');
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const express = require('express');
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const session = require('express-session');
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const helmet = require('helmet');
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const { rateLimit } = require('express-rate-limit');

process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const app = express();

process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const multer = require('multer');
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const uploadDir = path.join(__dirname, 'public', 'uploads', 'avatars');
if (!process.env.VERCEL && !fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const storage = process.env.VERCEL ? multer.memoryStorage() : multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname))
});
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const upload = multer({ storage: storage, limits: { fileSize: 2 * 1024 * 1024 } });

process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const PORT = Number(process.env.PORT || 3000);
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const isProduction = process.env.NODE_ENV === 'production';
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const isVercel = process.env.VERCEL === '1';
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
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

process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const scryptAsync = promisify(crypto.scrypt);
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
const categories = ['تعليم', 'ألعاب', 'طبخ', 'سفر', 'ترفيه', 'جمال وأزياء', 'رياضة', 'أعمال', 'أخرى'];

// The application supports both local SQLite development and Neon PostgreSQL production.
// All route handlers use this async database interface so the UI/business flow stays identical.
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
let db;
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
let sessionStore;
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
let schemaReady;
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
let sqliteDatabase = null;
process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
});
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
    if (!process.env.VERCEL && !fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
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
      platform TEXT NOT NULL CHECK(platform IN ('youtube','tiktok','facebook')),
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
  const PgSessionStore = require('connect-pg-simple')(session);

  // Local PostgreSQL (localhost/127.0.0.1) uses the standard 'pg' driver over TCP.
  // Neon/Vercel uses '@neondatabase/serverless' driver over WebSocket.
  const isLocalDb = /(?:localhost|127\.0\.0\.1)/.test(process.env.DATABASE_URL || '');
  const { Pool } = isLocalDb ? require('pg') : require('@neondatabase/serverless');

  const poolConfig = {
    connectionString: process.env.DATABASE_URL,
    max: Number(process.env.PG_POOL_MAX || 2),
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 10000,
    keepAlive: true,
    allowExitOnIdle: true
  };
  if (isLocalDb) poolConfig.ssl = false;
  pgPool = new Pool(poolConfig);
  console.log('[DB] driver:', isLocalDb ? 'pg (local TCP)' : '@neondatabase/serverless (WebSocket)');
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
      platform TEXT NOT NULL CHECK(platform IN ('youtube','tiktok','facebook')),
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
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https://cdn.jsdelivr.net"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdn.jsdelivr.net"],
      imgSrc: ["'self'", "data:", "blob:", "https://cdn.jsdelivr.net", "https://www.facebook.com", "https://www.instagram.com"],
      connectSrc: ["'self'", "https://cdn.jsdelivr.net"]
    }
  }
}));

app.use(express.json());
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
  if (req.session && !req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }
  res.locals.csrfToken = (req.session && req.session.csrfToken) || '';
  // Backward compat: mazamana userId mn user
  if (req.session && req.session.user && req.session.user.id && !req.session.userId) {
    req.session.userId = req.session.user.id;
  }
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  res.locals.formatCount = (value) => new Intl.NumberFormat('ar-EG').format(Number(value || 0));
  res.locals.initial = (value) => String(value || 'و').trim().charAt(0) || 'و';
  next();
});

app.use((req, res, next) => {
  if (req.method !== 'POST') return next();
  if (String(req.headers['content-type'] || '').includes('multipart/form-data')) return next();
  if (req.path === '/logout') return next();
  // ✅ SKIP CSRF for multipart (multer-validated per route)
  if (String(req.headers['content-type'] || '').includes('multipart/form-data')) return next();
  const supplied = String((req.body && (req.body && (req.body && (req.body && req.body._csrf)) || req.query._csrf) || req.query._csrf) || '');
  const expected = String(req.session.csrfToken || '');
  const a = Buffer.from(supplied);
  const b = Buffer.from(expected);
  if (!a.length || a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(403).render('error', { title: 'طلب غير صالح', message: 'انتهت صلاحية النموذج. ارجع للصفحة وحاول مرة أخرى.' });
  }
  next();
});

process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.message ? reason.message : String(reason));
});
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.message ? err.message : String(err));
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
    const path = parsed.pathname;

    if (platform === 'youtube') {
      const knownHost = ['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(host);
      const channelPath = /^\/(?:@[^/]{3,40}|channel\/[^/]+|c\/[^/]+|user\/[^/]+)\/?$/.test(path);
      return knownHost && channelPath;
    }

    if (platform === 'tiktok') {
      const knownHost = ['tiktok.com', 'www.tiktok.com', 'm.tiktok.com'].includes(host);
      const profilePath = /^\/@[A-Za-z0-9._]{2,30}\/?$/.test(path);
      return knownHost && profilePath;
    }

    if (platform === 'facebook') {
      const knownHost = [
        'facebook.com', 'www.facebook.com', 'm.facebook.com', 'web.facebook.com',
        'fb.com', 'www.fb.com', 'm.fb.com', 'web.fb.com'
      ].includes(host);
      if (!knownHost) return false;
      const reserved = [
        '/login', '/signup', '/register', '/help', '/policies', '/privacy',
        '/recover', '/watch', '/groups', '/events', '/marketplace', '/gaming',
        '/settings', '/messages', '/notifications', '/friends', '/photos',
        '/videos', '/stories', '/reels', '/live', '/fundraisers', '/search',
        '/hashtag', '/share'
      ];
      if (reserved.some(function (p) { return path === p || path.indexOf(p + '/') === 0; })) return false;
      if (path === '/profile.php') {
        const id = new URLSearchParams(parsed.search).get('id');
        return !!id && /^\d+$/.test(id);
      }
      if (/^\/pages\/[^/]+\/\d+\/?$/i.test(path)) return true;
      return /^\/[A-Za-z0-9._-]{2,80}\/?$/.test(path);
    }

    if (platform === 'instagram') {
      const knownHost = ['instagram.com', 'www.instagram.com', 'instagr.am', 'www.instagr.am'].includes(host);
      if (!knownHost) return false;
      const reserved = ['/p/', '/reel/', '/reels/', '/explore/', '/accounts/', '/direct/', '/stories/', '/tv/'];
      if (reserved.some(function (p) { return path === p || path.indexOf(p) === 0; })) return false;
      return /^\/[A-Za-z0-9._]{1,30}\/?$/.test(path);
    }

    return false;
  } catch (e) { return false; }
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
app.use((req, res, next) => { if (req.method === 'POST') console.log('[POST IN]', req.originalUrl, '| user:', req.session && req.session.user, '| userId:', req.session && req.session.userId); next(); });

app.get('/', async (req, res) => {
  const q = cleanText(req.query.q, 70);
  const platform = ['youtube', 'tiktok', 'facebook', 'instagram'].includes(req.query.platform) ? req.query.platform : '';
  const category = categories.includes(req.query.category) ? req.query.category : '';
  let sql = "SELECT channels.*, users.name AS owner_name FROM channels JOIN users ON users.id=channels.user_id WHERE channels.status='approved'";
  const params = [];
  if (platform) { sql += ' AND channels.platform=?'; params.push(platform); }
  if (category) { sql += ' AND channels.category=?'; params.push(category); }
  if (q) { sql += ' AND (channels.name LIKE ? OR channels.description LIKE ?)'; params.push(`%${q}%`, `%${q}%`); }
  sql += ' ORDER BY channels.approved_at DESC, channels.id DESC LIMIT 80';
  const channels = await db.all(sql, params);
  const featuredChannels = await db.all("SELECT channels.*, users.name AS owner_name FROM channels JOIN users ON users.id=channels.user_id WHERE channels.status='approved' AND channels.is_featured = true ORDER BY channels.followers DESC LIMIT 5");
  const counts = {
    total: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='approved'")).n),
    youtube: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='approved' AND platform='youtube'")).n),
    tiktok: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='approved' AND platform='tiktok'")).n),
    facebook: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='approved' AND platform='facebook'")).n)
  };
  let featuredCreators = [];
    try {
      const _csql = "SELECT u.id, u.name, u.username, u.bio, u.avatar_url, (SELECT COUNT(*) FROM channels c WHERE c.user_id=u.id AND c.status='approved') AS channel_count, (SELECT COUNT(*) FROM channels c WHERE c.user_id=u.id AND c.status='approved' AND c.wants_featured=true) AS featured_count FROM users u WHERE u.username IS NOT NULL AND u.username <> '' AND u.bio IS NOT NULL AND length(trim(u.bio)) >= 20 AND EXISTS (SELECT 1 FROM channels c WHERE c.user_id=u.id AND c.status='approved') ORDER BY featured_count DESC, channel_count DESC, u.id DESC LIMIT 8";
      try { featuredCreators = await db.all(_csql) || []; }
      catch (e1) { try { const r = await db.query(_csql); featuredCreators = (r && r.rows) || []; } catch (e2) { featuredCreators = []; } }
    } catch (e) { console.warn('featuredCreators:', e.message); }

    // [HOME FEATURED DEBUG]
    console.log('🏠 [HOME] featuredCreators:', Array.isArray(featuredCreators) ? featuredCreators.length : 'not-array', '| first:', Array.isArray(featuredCreators) && featuredCreators[0] ? featuredCreators[0].username : 'none');

    res.render('home', {
      featuredCreators, title: 'اكتشف القنوات', channels, counts, q, platform, category, categories , featuredChannels });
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
    await db.insert("INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,'user')", [name, email, passwordHash]);
    const newUser = await db.get("SELECT id, name, email, role FROM users WHERE LOWER(email)=LOWER(?)", [email]);
    if (!newUser) throw new Error('User not found after register');
    req.session.regenerate((error) => {
      if (error) return next(error);
      req.session.user = { id: Number(newUser.id), name: newUser.name, email: newUser.email, role: newUser.role }; // [REGISTER-SAVE]
      req.session.csrfToken = crypto.randomBytes(32).toString('hex');
      setFlash(req, 'success', 'تم إنشاء حسابك بنجاح. يمكنك الآن إضافة قناتك.');
      req.session.save((saveErr) => {
        if (saveErr) { console.error('register save error:', saveErr); return next(saveErr); }
        res.redirect('/my-channels');
      });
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
      // [LOGIN-SAVE]
        req.session.save((saveErr) => {
          if (saveErr) { console.error('login save error:', saveErr); return next(saveErr); }
          safeRedirectAfterLogin(req, res);
        });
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
  try {
    const id = Number(req.params.id);
    if (!id) return renderError(res, 404, 'القناة غير موجودة', 'رقم القناة غير صالح.');

    const channel = await db.get("SELECT * FROM channels WHERE id=?", [id]);
    if (!channel) {
      return renderError(res, 404, 'القناة غير موجودة', 'الرابط الذي تحاول الوصول إليه غير متاح.');
    }

    const viewer = req.session && req.session.user;
    const viewerId = (viewer && viewer.id) || (req.session && req.session.userId);
    const isAdmin = viewer && viewer.role === 'admin';
    const isOwner = viewerId && Number(channel.user_id) === Number(viewerId);

    // pending/rejected → متاحة للمالك والأدمن فقط
    if (channel.status !== 'approved' && !isOwner && !isAdmin) {
      return renderError(res, 404, 'القناة غير موجودة', 'هذه القناة لم تُعتمد بعد.');
    }

    res.render('channel', {
      title: (channel.name || 'قناة') + ' | وصلة',
      channel,
      isOwner: !!isOwner,
      isAdmin: !!isAdmin,
      csrfToken: res.locals.csrfToken || (req.session && req.session.csrfToken) || ''
    });
  } catch (err) {
    console.error('Channel view error:', err);
    return renderError(res, 500, 'خطأ', err.message);
  }
});












app.post('/admin/channels/:id/feature', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  const ch = await db.get("SELECT is_featured FROM channels WHERE id=?", [id]);
  if (ch) {
    await db.run("UPDATE channels SET is_featured = ? WHERE id=?", [!ch.is_featured, id]);
    setFlash(req, 'success', ch.is_featured ? 'تم إلغاء تمييز القناة.' : 'تم تمييز القناة بنجاح!');
  }
  res.redirect('/admin');
});

app.get('/admin', requireAdmin, async (req, res) => {
  const pending = await db.all("SELECT channels.*, users.name AS owner_name, users.email AS owner_email FROM channels JOIN users ON users.id=channels.user_id WHERE channels.status='pending' ORDER BY channels.created_at ASC");
  const approved = await db.all("SELECT channels.*, users.name AS owner_name FROM channels JOIN users ON users.id=channels.user_id WHERE channels.status='approved' ORDER BY channels.created_at DESC LIMIT 50");
  const stats = {
    users: Number((await db.get("SELECT COUNT(*) AS n FROM users WHERE role='user'")).n),
    approved: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='approved'")).n),
    pending: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='pending'")).n),
    rejected: Number((await db.get("SELECT COUNT(*) AS n FROM channels WHERE status='rejected'")).n)
  };
  res.render('admin', { title: 'إدارة المنصة', pending, approved, stats });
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

app.post('/admin/channels/:id/delete', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  const result = await db.run("DELETE FROM channels WHERE id=?", [id]);
  setFlash(req, result.changes ? 'success' : 'warning', result.changes ? 'تم حذف القناة نهائياً.' : 'لم يتم العثور على القناة.');
  res.redirect('/admin');
});




app.get('/health', async (req, res) => {
  if (usePostgres) await pgPool.query('SELECT 1');
  else sqliteDatabase.prepare('SELECT 1').get();
  res.json({ status: 'ok', app: 'wasla', database: usePostgres ? 'postgresql' : 'sqlite' });
});


app.get('/api/search', async (req, res) => {
  try {
    const q = cleanText(req.query.q, 50);
    if (!q) return res.json([]);
    const rows = await db.all("SELECT name, platform FROM channels WHERE status='approved' AND name LIKE ? LIMIT 5", ['%' + q + '%']);
    res.json(rows);
  } catch (e) { res.json([]); }
});


app.get('/channels/pay/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) {
      setFlash(req, 'danger', 'رقم القناة غير صالح.');
      return res.redirect('/my-channels');
    }
    const channel = await db.get(
      "SELECT * FROM channels WHERE id=? AND user_id=?",
      [id, req.session.userId]
    );
    if (!channel) {
      setFlash(req, 'danger', 'القناة غير موجودة أو لا تملك صلاحية الوصول إليها.');
      return res.redirect('/my-channels');
    }
    console.log('💳 Payment page for channel id:', id);
    const paymentSettings = {};
    const _payKeys = ["payment_vodafone","payment_instapay","payment_bank_name","payment_bank_account","payment_bank_iban","payment_price","payment_currency","payment_notes","payment_enabled"];
    for (const _k of _payKeys) {
      try {
        const _r = await db.get("SELECT value FROM settings WHERE key=?", [_k]);
        paymentSettings[_k] = _r && _r.value !== null ? _r.value : "";
      } catch (e) { paymentSettings[_k] = ""; }
    }
    res.render('payment', {
      settings: paymentSettings,
      title: 'الدفع لتمييز القناة | وصلة',
      channel,
      csrfToken: res.locals.csrfToken || (req.session && req.session.csrfToken) || ''
    });
  } catch (err) {
    console.error('Payment page error:', err);
    setFlash(req, 'danger', 'حدث خطأ في صفحة الدفع: ' + err.message);
    return res.redirect('/my-channels');
  }
});


app.post('/channels/pay/:id', requireAuth, upload.single('payment_proof'), async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) {
      setFlash(req, 'danger', 'رقم القناة غير صالح.');
      return res.redirect('/my-channels');
    }

    // فحص ملكية القناة
    const channel = await db.get(
      "SELECT * FROM channels WHERE id=? AND user_id=?",
      [id, req.session.userId]
    );
    if (!channel) {
      setFlash(req, 'danger', 'القناة غير موجودة.');
      return res.redirect('/my-channels');
    }

    if (!req.file) {
      setFlash(req, 'danger', 'يجب رفع صورة إيصال الدفع.');
      return res.redirect('/channels/pay/' + id);
    }

    let proofUrl;
if (process.env.VERCEL) {
  const { put } = require('@vercel/blob');
  const _proofBlob = await put(`avatars/${Date.now()}-${req.file.originalname}`, req.file.buffer, { access: 'private' });
  proofUrl = '/blob-proxy/' + _proofBlob.pathname;
} else {
  proofUrl = '/uploads/avatars/' + req.file.filename;
}
    await db.run(
      "UPDATE channels SET payment_proof=?, status='pending' WHERE id=? AND user_id=?",
      [proofUrl, id, req.session.userId]
    );

    console.log('✅ Payment proof uploaded for channel:', id);
    setFlash(req, 'success', 'تم إرسال إيصال الدفع بنجاح. سيتم مراجعة التمييز من قبل الإدارة.');
    return res.redirect('/my-channels');
  } catch (err) {
    console.error('Payment proof error:', err);
    setFlash(req, 'danger', 'حدث خطأ أثناء رفع الإيصال: ' + err.message);
    return res.redirect('/channels/pay/' + req.params.id);
  }
});

app.post('/channels/new', requireAuth, upload.fields([{ name: 'avatar', maxCount: 1 }]), async (req, res) => {
  try {
    // ============ DIAGNOSTIC MODE ============
    console.log('\n===== /channels/new POST =====');
    console.log('BODY:', req.body);
    console.log('FILES:', req.files ? Object.keys(req.files) : 'none');
    console.log('SESSION csrfToken:', req.session && req.session.csrfToken);
    console.log('BODY _csrf:', req.body && (req.body && req.body._csrf));
    console.log('SESSION userId:', req.session && req.session.userId);

    if (!req.session || !req.session.userId) {
      setFlash(req, 'danger', 'انتهت صلاحية الجلسة. يرجى تسجيل الدخول مرة أخرى.');
      return res.redirect('/login');
    }

    if (!req.body) {
      setFlash(req, 'danger', 'فشل قراءة بيانات الفورم. أعد المحاولة.');
      return res.redirect('/channels/new');
    }
    const platform = req.body.platform;
    const name = cleanText(req.body.name, 80);
    const url = cleanText(req.body.url, 300);
    const followers = Number(req.body.followers) || 0;
    const category = cleanText(req.body.category, 50);
    const description = cleanText(req.body.description, 500);
    const wantsFeatured = req.body.wants_featured === 'true' || req.body.wants_featured === 'on';

    // فحص CSRF هنا (بعد multer)
    const bodyToken = req.body && (req.body && req.body._csrf);
    const sessToken = req.session && req.session.csrfToken;
    if (!bodyToken || !sessToken || bodyToken !== sessToken) {
      console.log('❌ REJECT: CSRF mismatch | body:', bodyToken, '| session:', sessToken);
      setFlash(req, 'danger', 'انتهت صلاحية النموذج (CSRF). body=' + (bodyToken||'null') + ' session=' + (sessToken||'null'));
      return res.redirect('/channels/new');
    }

    // فحص تحقق البيانات
    if (!platform || name.length < 2 || !validChannelUrl(platform, url) || !category || description.length < 12) {
      console.log('❌ REJECT: Validation |', { platform, nameLen: name.length, urlValid: validChannelUrl(platform, url), category, descLen: description.length });
      setFlash(req, 'danger', 'راجع البيانات: platform=' + platform + ', nameLen=' + name.length + ', urlValid=' + validChannelUrl(platform, url) + ', cat=' + category + ', descLen=' + description.length);
      return res.redirect('/channels/new');
    }

    // فحص التكرار
    const existing = await db.get("SELECT id FROM channels WHERE url=?", [url]);
    if (existing) {
      console.log('❌ REJECT: Duplicate URL | url:', url, '| existing id:', existing.id);
      setFlash(req, 'danger', 'هذا الرابط موجود بالفعل (ID=' + existing.id + '). جرّب رابط مختلف.');
      return res.redirect('/channels/new');
    }

    let avatarUrl = null;
if (req.files && req.files['avatar']) {
  const _avatarFile = req.files['avatar'][0];
  if (process.env.VERCEL) {
    const { put } = require('@vercel/blob');
    const _avatarBlob = await put(`avatars/${Date.now()}-${_avatarFile.originalname}`, _avatarFile.buffer, { access: 'private' });
    avatarUrl = '/blob-proxy/' + _avatarBlob.pathname;
  } else {
    avatarUrl = '/uploads/avatars/' + _avatarFile.filename;
  }
}

    const result = await db.get(
      "INSERT INTO channels (user_id, platform, name, url, followers, category, description, avatar_url, wants_featured, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending') RETURNING id",
      [(req.session.user && req.session.user.id), platform, name, url, followers, category, description, avatarUrl, wantsFeatured]
    );

    console.log('✅ INSERTED id:', result.id, '| wantsFeatured:', wantsFeatured);

    if (wantsFeatured) {
      return res.redirect('/channels/pay/' + result.id);
    }
    setFlash(req, 'success', 'تم إرسال قناتك للمراجعة بنجاح.');
    return res.redirect('/my-channels');
  } catch (error) {
    console.error('❌ Channel submission error:', error);
    setFlash(req, 'danger', 'حدث خطأ أثناء إضافة القناة: ' + error.message);
    return res.redirect('/channels/new');
  }
});

app.use((req, res, next) => { console.log('[PRE-404]', req.method, req.originalUrl); next(); });
// === ADMIN SETTINGS ===
app.get('/admin/settings', requireAdmin, async (req, res) => {
  try {
    const settings = {};
    const keys = ["payment_vodafone","payment_instapay","payment_bank_name","payment_bank_account","payment_bank_iban","payment_price","payment_currency","payment_notes","payment_enabled"];
    for (const k of keys) {
      try {
        const row = await db.get('SELECT value FROM settings WHERE key=?', [k]);
        settings[k] = row && row.value !== null ? row.value : '';
      } catch (e) { settings[k] = ''; }
    }
    res.render('admin-settings', { title: 'إعدادات الدفع | وصلة', settings, csrfToken: res.locals.csrfToken || (req.session && req.session.csrfToken) || '' });
  } catch (err) {
    console.error('Settings page error:', err);
    setFlash(req, 'danger', 'حدث خطأ: ' + err.message);
    return res.redirect('/admin');
  }
});

app.post('/admin/settings', requireAdmin, async (req, res) => {
  try {
    const allowed = ["payment_vodafone","payment_instapay","payment_bank_name","payment_bank_account","payment_bank_iban","payment_price","payment_currency","payment_notes","payment_enabled"];
    for (const key of allowed) {
      if (key in req.body) {
        await db.run('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()', [key, String(req.body[key] || '')]);
      }
    }
    setFlash(req, 'success', 'تم حفظ إعدادات الدفع بنجاح.');
    return res.redirect('/admin/settings');
  } catch (err) {
    console.error('Settings save error:', err);
    setFlash(req, 'danger', 'فشل الحفظ: ' + err.message);
    return res.redirect('/admin/settings');
  }
});
// === END ADMIN SETTINGS ===


app.get('/logout', (req, res) => {
  try {
    if (req.session) {
      req.session.destroy((err) => {
        if (err) console.error('logout destroy error:', err);
        res.clearCookie('wasla.sid');
        res.redirect('/');
      });
    } else {
      res.clearCookie('wasla.sid');
      res.redirect('/');
    }
  } catch (e) {
    console.error('GET /logout error:', e);
    res.redirect('/');
  }
});


// ==================== CREATOR PROFILE ROUTES ====================

function _detectPlatform(url) {
  if (!url) return null;
  const u = String(url);
  if (/youtube\.com|youtu\.be/i.test(u)) return 'youtube';
  if (/tiktok\.com/i.test(u)) return 'tiktok';
  if (/facebook\.com|fb\.com/i.test(u)) return 'facebook';
  if (/instagram\.com/i.test(u)) return 'instagram';
  return 'website';
}
function _normalizeVideos(v) {
  if (!v) return [];
  let arr = v;
  if (typeof arr === 'string') { try { arr = JSON.parse(arr); } catch { return []; } }
  if (!Array.isArray(arr)) return [];
  return arr.filter(x => x && x.url).slice(0, 6).map(x => ({
    url: String(x.url).slice(0, 500),
    title: String(x.title || '').slice(0, 120),
    platform: x.platform || _detectPlatform(x.url)
  }));
}
function _normalizeLinks(l) {
  if (!l) return {};
  let obj = l;
  if (typeof obj === 'string') { try { obj = JSON.parse(obj); } catch { return {}; } }
  if (typeof obj !== 'object' || Array.isArray(obj)) return {};
  const out = {};
  for (const k of ['youtube','tiktok','facebook','instagram','twitter','linkedin','website']) {
    if (obj[k] && typeof obj[k] === 'string' && obj[k].trim()) out[k] = obj[k].trim().slice(0, 500);
  }
  return out;
}
function _creatorPath(user) {
  if (!user) return null;
  return '/creators/' + (user.username || ('u-' + user.id));
}

// GET /creators/:username (public)
app.get('/creators/:username', async (req, res) => {
  try {
    const uname = String(req.params.username || '').trim();
    if (!uname) return renderError(res, 404, 'المبدع غير موجود', 'الرابط غير صالح.');

    let creator = await db.get(
      'SELECT id, name, username, bio, avatar_url, social_links, featured_videos, role, created_at FROM users WHERE LOWER(username)=LOWER(?)',
      [uname]
    );
    // fallback: u-{id}
    if (!creator) {
      const m = uname.match(/^u-?(\d+)$/i);
      if (m) {
        creator = await db.get(
          'SELECT id, name, username, bio, avatar_url, social_links, featured_videos, role, created_at FROM users WHERE id=?',
          [Number(m[1])]
        );
      }
    }
    if (!creator) return renderError(res, 404, 'المبدع غير موجود', 'لا يوجد مبدع بهذا الرابط.');

    const channels = await db.all(
      "SELECT c.*, (SELECT COUNT(*) FROM channel_views cv WHERE cv.channel_id=c.id) AS view_count " +
      "FROM channels c WHERE c.user_id=? AND c.status='approved' " +
      "ORDER BY c.wants_featured DESC, c.id DESC",
      [creator.id]
    ).catch(async () => {
      // fallback if channel_views doesn't exist
      return await db.all(
        "SELECT * FROM channels WHERE user_id=? AND status='approved' ORDER BY wants_featured DESC, id DESC",
        [creator.id]
      );
    });

    const videos = _normalizeVideos(creator.featured_videos);
    const links  = _normalizeLinks(creator.social_links);

    res.render('creator', {
      title: (creator.name || 'مبدع') + ' | وصلة',
      creator,
      channels: channels || [],
      videos,
      links,
      creatorPath: _creatorPath(creator),
      csrfToken: res.locals.csrfToken || (req.session && req.session.csrfToken) || ''
    });
  } catch (err) {
    console.error('Creator page error:', err);
    return renderError(res, 500, 'خطأ', err.message);
  }
});

// GET /creator/edit (owner)
app.get('/creator/edit', requireAuth, async (req, res) => {
  try {
    const userId = (req.session.user && req.session.user.id) || req.session.userId;
    if (!userId) return res.redirect('/login');
    let creator = await db.get(
      'SELECT id, name, username, bio, avatar_url, social_links, featured_videos FROM users WHERE id=?',
      [userId]
    );
    if (!creator) return renderError(res, 404, 'المستخدم غير موجود', '');

    // auto-username if missing (pre-fill only, not saved yet)
    if (!creator.username) creator.username = 'u-' + creator.id;

    const videos = _normalizeVideos(creator.featured_videos);
    const links  = _normalizeLinks(creator.social_links);

    res.render('creator-edit', {
      title: 'تعديل صفحة المبدع | وصلة',
      creator,
      videos,
      links,
      csrfToken: res.locals.csrfToken || (req.session && req.session.csrfToken) || ''
    });
  } catch (err) {
    console.error('Creator edit GET error:', err);
    return renderError(res, 500, 'خطأ', err.message);
  }
});

// POST /creator/edit (owner) — بايبات JSON فقط، لا ملفات (أفاتار كـ URL)
app.post('/creator/edit', requireAuth, async (req, res) => {
  try {
    const userId = (req.session.user && req.session.user.id) || req.session.userId;
    if (!userId) return res.redirect('/login');

    // -- username
    let username = String(req.body.username || '').trim().toLowerCase();
    if (!username) username = 'u-' + userId;
    if (!/^[a-z0-9_-]{3,30}$/.test(username)) {
      setFlash(req, 'danger', 'اسم المستخدم يجب أن يكون بين 3 و30 حرفًا (حروف إنجليزية صغيرة، أرقام، _ أو -).');
      return res.redirect('/creator/edit');
    }
    // reserved
    const reserved = ['admin','login','register','logout','creator','creators','channel','channels','api','settings','my-channels','new'];
    if (reserved.includes(username)) {
      setFlash(req, 'danger', 'هذا الاسم محجوز. اختر اسمًا آخر.');
      return res.redirect('/creator/edit');
    }
    // unique check
    const conflict = await db.get(
      'SELECT id FROM users WHERE LOWER(username)=LOWER(?) AND id<>?',
      [username, userId]
    );
    if (conflict) {
      setFlash(req, 'danger', 'اسم المستخدم مستخدم بالفعل. اختر اسمًا آخر.');
      return res.redirect('/creator/edit');
    }

    // -- bio
    const bio = String(req.body.bio || '').trim().slice(0, 600);
    if (bio.length < 20 && bio.length > 0) {
      setFlash(req, 'danger', 'النبذة يجب أن تكون 20 حرفًا على الأقل (أو اتركها فارغة).');
      return res.redirect('/creator/edit');
    }

    // -- avatar URL (اختياري)
    let avatarUrl = String(req.body.avatar_url || '').trim();
    if (avatarUrl && !/^https?:\/\//i.test(avatarUrl)) {
      avatarUrl = '';
    }
    if (avatarUrl.length > 500) avatarUrl = avatarUrl.slice(0, 500);

    // -- links
    const linkKeys = ['youtube','tiktok','facebook','instagram','twitter','linkedin','website'];
    const links = {};
    for (const k of linkKeys) {
      const v = String((req.body['link_' + k]) || '').trim();
      if (v && /^https?:\/\//i.test(v) && v.length <= 500) links[k] = v;
    }

    // -- featured videos (ديناميكي: video_url_1..6 + video_title_1..6)
    const videos = [];
    for (let i = 1; i <= 6; i++) {
      const url = String((req.body['video_url_' + i]) || '').trim();
      const title = String((req.body['video_title_' + i]) || '').trim().slice(0, 120);
      if (url && /^https?:\/\//i.test(url) && url.length <= 500) {
        videos.push({ url, title, platform: _detectPlatform(url) });
      }
    }

    await db.run(
      'UPDATE users SET username=?, bio=?, avatar_url=?, social_links=CAST(? AS JSONB), featured_videos=CAST(? AS JSONB) WHERE id=?',
      [username, bio, avatarUrl || null, JSON.stringify(links), JSON.stringify(videos), userId]
    );

    // حدّث البيانات في الجلسة إن كانت محفوظة
    if (req.session.user) req.session.user.name = req.session.user.name || '';
    setFlash(req, 'success', 'تم حفظ صفحة المبدع بنجاح.');
    return res.redirect('/creators/' + username);
  } catch (err) {
    console.error('Creator edit POST error:', err);
    setFlash(req, 'danger', 'فشل الحفظ: ' + err.message);
    return res.redirect('/creator/edit');
  }
});

// ==================== END CREATOR ROUTES ====================



// === All creators listing ===
app.get('/creators', async (req, res) => {
  try {
    const q = "SELECT u.id, u.name, u.username, u.bio, u.avatar_url, (SELECT COUNT(*) FROM channels c WHERE c.user_id=u.id AND c.status='approved') AS channel_count, (SELECT COUNT(*) FROM channels c WHERE c.user_id=u.id AND c.status='approved' AND c.wants_featured=true) AS featured_count FROM users u WHERE u.username IS NOT NULL AND u.username <> '' AND u.bio IS NOT NULL AND length(trim(u.bio)) >= 20 AND EXISTS (SELECT 1 FROM channels c WHERE c.user_id=u.id AND c.status='approved') ORDER BY featured_count DESC, channel_count DESC, u.id DESC LIMIT 100";
    let creators = [];
    try { creators = await db.all(q) || []; }
    catch (e1) { try { const r = await db.query(q); creators = (r && r.rows) || []; } catch (e2) { creators = []; } }
    res.render('creators-list', {
      title: 'كل المبدعين | وصلة',
      creators: creators || [],
      csrfToken: res.locals.csrfToken || (req.session && req.session.csrfToken) || ''
    });
  } catch (err) { console.error('Creators list error:', err); return renderError(res, 500, 'خطأ', err.message); }
});
// === /All creators ===


// ============================================================
// Proxy for private Vercel Blob files (Express 5 compatible)
// Express 5 requires named wildcards: *splat (not *)
// ============================================================
app.get('/blob-proxy/*splat', async (req, res) => {
  if (!process.env.VERCEL) return res.status(404).send('Not found');
  try {
    const { get } = require('@vercel/blob');
    const pathname = (req.params.splat || []).join('/');
    if (!pathname) return res.status(400).send('Missing path');

    const result = await get(pathname, { access: 'private' });
    if (!result || !result.stream) return res.status(404).send('Not found');

    res.setHeader('Content-Type', (result.blob && result.blob.contentType) || 'application/octet-stream');
    res.setHeader('Cache-Control', 'private, max-age=3600');

    const { Readable } = require('stream');
    Readable.fromWeb(result.stream).pipe(res);
  } catch (e) {
    console.error('Blob proxy error:', e.message);
    if (!res.headersSent) res.status(500).send('Error fetching file');
  }
});
app.use((req, res) => res.status(404).render('404', { title: 'الصفحة غير موجودة | وصلة' }));

app.use('/api', (error, req, res, next) => {
  console.error('API Error:', error.message);
  res.status(error.status || 500).json({ error: error.message || 'Server error' });
});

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



