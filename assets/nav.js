/* Mobile navigation toggle + current-page marking. Additive only. */
(function () {
  var btn = document.getElementById('navtoggle');
  var nav = document.getElementById('sitenav');
  if (!btn || !nav) return;

  function close() {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Open menu');
  }

  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A' && window.matchMedia('(max-width: 768px)').matches) close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { close(); btn.focus(); }
  });

  document.addEventListener('click', function (e) {
    if (!nav.classList.contains('open')) return;
    if (!nav.contains(e.target) && !btn.contains(e.target)) close();
  });

  // mark the current section in the nav without touching markup
  var here = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
    var href = a.getAttribute('href') || '';
    if (href === '/' || href.charAt(0) !== '/') return;
    var root = href.replace(/\.html$/, '').replace(/\/+$/, '');
    if (here === root || here.indexOf(root + '/') === 0) {
      a.setAttribute('aria-current', 'page');
      a.style.color = 'var(--neon-cyan)';
    }
  });
})();
