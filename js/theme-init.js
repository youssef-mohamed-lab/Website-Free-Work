(() => {
  const saved = key => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const root = document.documentElement;
  const preference = matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const savedTheme = saved('site-theme');
    root.dataset.theme = ['dark', 'light'].includes(savedTheme) ? savedTheme : preference.matches ? 'dark' : 'light';
    root.style.colorScheme = root.dataset.theme;
  }
  const lang = saved('site-lang');
  if (lang === 'ar' || lang === 'en') {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
  applyTheme();
  preference.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => { if (!event.key || event.key === 'site-theme') applyTheme(); });
})();
