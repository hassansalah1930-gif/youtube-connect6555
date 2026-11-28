document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;
  const btn    = document.getElementById('themeToggle');

  function applyTheme(theme) {
    // Bootstrap 5.3 الرسمي
    htmlEl.setAttribute('data-bs-theme', theme);
    // سماتنا المخصصة (لو app.css فيها قواعد [data-theme="dark"])
    htmlEl.setAttribute('data-theme', theme);
    // أيقونة الزر
    if (btn) {
      const i = btn.querySelector('i');
      if (i) i.className = theme === 'dark' ? 'bi bi-sun-fill text-warning' : 'bi bi-moon-fill';
      // لا تُبقي text-dark لما يكون dark
      btn.classList.toggle('text-dark', theme !== 'dark');
    }
  }

  // اقرأ من localStorage، وإلا استخدم تفضيل النظام
  const saved = localStorage.getItem('wasla-theme');
  const initial = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(initial);

  if (btn) {
    btn.addEventListener('click', () => {
      const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('wasla-theme', next);
    });
  }
});
