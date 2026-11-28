/* ============================================================
   Wasla Enhancements — Progressive Enhancement Layer
   لا يعتمد على API، يشتغل على DOM الموجود عندك
   ============================================================ */
(function () {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const AR = '٠١٢٣٤٥٦٧٨٩';
  function arabicToNum(s) {
    return parseInt(String(s).replace(/[٠-٩]/g, d => AR.indexOf(d)).replace(/[^\d]/g, ''), 10) || 0;
  }
  function toArabic(n) {
    return new Intl.NumberFormat('ar-EG').format(n);
  }

  const store = {
    get(k, def) {
      try { const v = JSON.parse(localStorage.getItem('wasla_' + k)); return v === null ? def : v; }
      catch { return def; }
    },
    set(k, v) {
      try { localStorage.setItem('wasla_' + k, JSON.stringify(v)); } catch {}
    }
  };

  /* ===== 1. تحسين كروت القنوات ===== */
  function enhanceCards() {
    const cards = $$('.channel-card');
    if (!cards.length) return;

    cards.forEach(card => {
      const detailsLink = $('.details-btn', card);
      const idMatch = detailsLink?.getAttribute('href')?.match(/\/channels\/(\d+)/);
      if (!idMatch) return;
      const id = idMatch[1];
      card.dataset.channelId = id;

      const banner    = $('.banner', card);
      const cardFoot  = $('.card-foot', card);
      const title     = $('.channel-title', card)?.textContent?.trim() || '';
      const topic     = $('.topic', card)?.textContent?.trim() || '';
      const platform  = $('.platform-tag', card)?.textContent?.trim() || '';
      card.dataset.category = topic;
      card.dataset.platform = platform;

      // استخراج عدد المتابعين
      const meta = $('.channel-meta', card);
      if (meta) {
        const fol = Array.from(meta.children).find(el => /متابع/.test(el.textContent));
        if (fol) {
          const m = fol.textContent.match(/[٠-٩\d,]+/);
          card.dataset.followers = m ? arabicToNum(m[0]) : 0;
        }
      }

      // زر الحفظ على البانر
      if (banner && !$('.wasla-save-btn', banner)) {
        const saved = store.get('saved', []).includes(id);
        const btn = document.createElement('button');
        btn.className = 'wasla-save-btn' + (saved ? ' saved' : '');
        btn.type = 'button';
        btn.setAttribute('aria-label', saved ? 'إزالة من المحفوظات' : 'حفظ القناة');
        btn.title = 'حفظ';
        btn.innerHTML = `<i class="bi ${saved ? 'bi-bookmark-fill' : 'bi-bookmark'}"></i>`;
        if (getComputedStyle(banner).position === 'static') {
          banner.style.position = 'relative';
        }
        btn.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          const list = store.get('saved', []);
          const i = list.indexOf(id);
          if (i >= 0) list.splice(i, 1); else list.push(id);
          store.set('saved', list);
          const now = list.includes(id);
          btn.classList.toggle('saved', now);
          btn.innerHTML = `<i class="bi ${now ? 'bi-bookmark-fill' : 'bi-bookmark'}"></i>`;
        });
        banner.appendChild(btn);
      }

      // زر المشاركة في الكارت
      if (cardFoot && !$('.wasla-share-btn', cardFoot)) {
        const shareBtn = document.createElement('button');
        shareBtn.className = 'wasla-icon-btn wasla-share-btn';
        shareBtn.type = 'button';
        shareBtn.setAttribute('aria-label', 'مشاركة القناة');
        shareBtn.title = 'مشاركة';
        shareBtn.innerHTML = '<i class="bi bi-share"></i>';
        shareBtn.addEventListener('click', async e => {
          e.preventDefault();
          e.stopPropagation();
          const url = `${location.origin}/channels/${id}`;
          if (navigator.share) {
            try { await navigator.share({ title, text: 'شوف القناة دي على وصلة', url }); } catch {}
          } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(url);
            shareBtn.innerHTML = '<i class="bi bi-check2"></i>';
            setTimeout(() => shareBtn.innerHTML = '<i class="bi bi-share"></i>', 1500);
          }
        });
        cardFoot.appendChild(shareBtn);
      }
    });
  }

  /* ===== 2. الوضع الليلي ===== */
  function setupTheme() {
    const saved = store.get('theme', 'light');
    document.documentElement.setAttribute('data-wasla-theme', saved);

    const topActions = $('.top-actions');
    if (!topActions || $('#wasla-theme-toggle')) return;

    const btn = document.createElement('button');
    btn.id = 'wasla-theme-toggle';
    btn.className = 'wasla-icon-btn';
    btn.type = 'button';
    btn.title = 'الوضع الليلي';
    btn.setAttribute('aria-label', 'تبديل الوضع الليلي');
    btn.innerHTML = `<i class="bi ${saved === 'dark' ? 'bi-sun' : 'bi-moon-stars'}"></i>`;
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-wasla-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-wasla-theme', next);
      store.set('theme', next);
      btn.innerHTML = `<i class="bi ${next === 'dark' ? 'bi-sun' : 'bi-moon-stars'}"></i>`;
    });
    topActions.insertBefore(btn, topActions.firstChild);
  }

  /* ===== 3. الترتيب Client-side ===== */
  function setupSort() {
    const filterBar = $('.filter-bar');
    if (!filterBar || $('#wasla-sort')) return;

    const select = document.createElement('select');
    select.id = 'wasla-sort';
    select.setAttribute('aria-label', 'ترتيب القنوات');
    select.innerHTML =
      '<option value="default">الترتيب الافتراضي</option>' +
      '<option value="followers">الأكثر متابعة</option>' +
      '<option value="name">الاسم (أ-ي)</option>';
    select.addEventListener('change', () => sortChannels(select.value));
    filterBar.insertBefore(select, filterBar.firstChild);
  }

  function sortChannels(mode) {
    const grid = $('.channel-grid');
    if (!grid) return;
    const cards = Array.from(grid.children).filter(c => c.classList.contains('channel-card'));
    if (!cards.length) return;

    if (mode === 'followers') {
      cards.sort((a, b) => (parseInt(b.dataset.followers) || 0) - (parseInt(a.dataset.followers) || 0));
    } else if (mode === 'name') {
      cards.sort((a, b) =>
        ($('.channel-title', a)?.textContent || '').localeCompare($('.channel-title', b)?.textContent || '', 'ar')
      );
    } else {
      cards.sort((a, b) => (parseInt(a.dataset.channelId) || 0) - (parseInt(b.dataset.channelId) || 0));
    }
    cards.forEach(c => grid.appendChild(c));
  }

  /* ===== 4. عرض الفلاتر النشطة + زر مسح ===== */
  function setupActiveFilters() {
    const params = new URLSearchParams(location.search);
    const items = [];
    const labels = { platform: 'المنصة', category: 'المجال', q: 'البحث' };
    for (const [k, label] of Object.entries(labels)) {
      if (params.get(k)) items.push({ key: k, label, value: params.get(k) });
    }

    const pageHead = $('.page-head');
    if (!pageHead) return;

    if (items.length) {
      const wrap = document.createElement('div');
      wrap.className = 'wasla-active-filters';
      items.forEach(it => {
        const badge = document.createElement('span');
        badge.className = 'wasla-badge-filter';
        badge.innerHTML = `${it.label}: ${it.value} <button aria-label="مسح">×</button>`;
        badge.querySelector('button').addEventListener('click', () => {
          const p = new URLSearchParams(location.search);
          p.delete(it.key);
          location.search = p.toString();
        });
        wrap.appendChild(badge);
      });
      const clearAll = document.createElement('button');
      clearAll.className = 'wasla-clear-all';
      clearAll.textContent = 'مسح الكل';
      clearAll.addEventListener('click', () => location.href = location.pathname);
      wrap.appendChild(clearAll);
      pageHead.parentNode.insertBefore(wrap, pageHead.nextSibling);
    }

    // زر مسح الفلاتر جنب الـ filter bar
    const filterBar = $('.filter-bar');
    if (filterBar && items.length && !$('#wasla-clear-filters')) {
      const btn = document.createElement('button');
      btn.id = 'wasla-clear-filters';
      btn.className = 'wasla-secondary-btn';
      btn.type = 'button';
      btn.textContent = 'مسح';
      btn.addEventListener('click', () => location.href = location.pathname);
      filterBar.appendChild(btn);
    }
  }

  /* ===== 5. Empty State ===== */
  function setupEmptyState() {
    const grid = $('.channel-grid');
    if (!grid) return;
    if (grid.children.length === 0 && !$('.wasla-empty')) {
      const empty = document.createElement('div');
      empty.className = 'wasla-empty';
      empty.innerHTML = `
        <i class="bi bi-search"></i>
        <h3>مفيش نتائج مطابقة</h3>
        <p>جرّب تغيّر كلمة البحث أو الفلاتر</p>
        <a href="${location.pathname}" class="wasla-secondary-btn">مسح الفلاتر</a>`;
      grid.parentNode.insertBefore(empty, grid.nextSibling);
    }
  }

  /* ===== 6. المحفوظات في السايدبار ===== */
  function setupSavedView() {
    const links = $$('.side-item');
    const savedLink = links.find(a =>
      /المحفوظات|محفوظ/.test(a.textContent) || a.querySelector('.bi-bookmark-heart')
    );
    if (!savedLink) return;
    savedLink.addEventListener('click', e => {
      e.preventDefault();
      const saved = store.get('saved', []);
      $$('.channel-card').forEach(c => {
        c.style.display = saved.includes(c.dataset.channelId) ? '' : 'none';
      });
      const countPill = $('.count-pill');
      if (countPill) countPill.textContent = `${toArabic(saved.length)} محفوظة`;
      if (!$('#wasla-show-all')) {
        const btn = document.createElement('button');
        btn.id = 'wasla-show-all';
        btn.className = 'wasla-secondary-btn';
        btn.textContent = 'عرض الكل';
        btn.style.margin = '0 0 16px';
        btn.addEventListener('click', () => location.reload());
        const head = $('.page-head');
        head && head.parentNode.insertBefore(btn, head.nextSibling);
      }
    });
  }

  /* ===== 7. تحسين البحث (إظهار زر مسح) ===== */
  function setupSearchClear() {
    const input = $('input[name="q"]');
    if (!input) return;
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') { input.value = ''; input.blur(); }
    });
  }

  /* ===== تشغيل ===== */
  function init() {
    enhanceCards();
    setupTheme();
    setupSort();
    setupActiveFilters();
    setupEmptyState();
    setupSavedView();
    setupSearchClear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
