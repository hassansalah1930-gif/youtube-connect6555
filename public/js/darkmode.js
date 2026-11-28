
document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle');
  const htmlEl = document.documentElement;
  
  // 1. تطبيق الثيم المحفوظ فوراً
  const savedTheme = localStorage.getItem('wasla-theme') || 'light';
  htmlEl.setAttribute('data-theme', savedTheme);
  
  // 2. تحديث الأيقونة
  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (icon) {
      icon.className = theme === 'dark' ? 'bi bi-sun-fill text-warning' : 'bi bi-moon-fill';
    }
  }
  updateThemeIcon(savedTheme);

  // 3. تفعيل زرار التبديل
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme');
      const newTheme = current === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', newTheme);
      localStorage.setItem('wasla-theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }
});
