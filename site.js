// D2R Toolkit — shared site JS

(function () {
  // ── Theme ──────────────────────────────────────────────────────────────────
  const THEME_KEY = 'd2r-theme';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = theme === 'dark' ? '☀ Light Mode' : '☽ Dark Mode';
    localStorage.setItem(THEME_KEY, theme);
  }

  window.toggleTheme = function () {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  };

  // Apply saved theme on load (default dark)
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(saved);

  // ── Active nav link ────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', function () {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href').split('/').pop();
      if (href === path) link.classList.add('active');
    });
  });
})();
