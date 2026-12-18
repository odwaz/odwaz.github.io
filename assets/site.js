/* Theme toggle + shared progressive enhancements for odwaz.github.io */
(function () {
  var root = document.documentElement;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');

  function effectiveTheme() {
    var explicit = root.getAttribute('data-theme');
    if (explicit === 'dark' || explicit === 'light') return explicit;
    return mq.matches ? 'dark' : 'light';
  }

  function syncButtons() {
    var current = effectiveTheme();
    var next = current === 'dark' ? 'light' : 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
      btn.setAttribute('data-current-theme', current);
      var label = btn.querySelector('.theme-label');
      if (label) label.textContent = current === 'dark' ? 'Dark' : 'Light';
    });
  }

  function toggleTheme() {
    var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('odwaz-theme', next); } catch (e) {}
    syncButtons();
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-theme-toggle]');
    if (btn) toggleTheme();
  });

  if (mq.addEventListener) {
    mq.addEventListener('change', function () {
      if (!root.getAttribute('data-theme')) syncButtons();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncButtons);
  } else {
    syncButtons();
  }
})();
