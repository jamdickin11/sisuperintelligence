/* Adds a copy button to every code block and to the .md twin link. */
(function () {
  function copy(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text, done); });
    } else { fallback(text, done); }
  }
  function fallback(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta); done();
  }

  Array.prototype.forEach.call(document.querySelectorAll('pre.code'), function (pre) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'copybtn'; b.textContent = 'Copy';
    b.style.cssText = 'float:right;margin:-6px -6px 6px 10px;background:rgba(0,229,255,.08);border:1px solid rgba(0,229,255,.25);color:var(--neon-cyan);border-radius:6px;padding:2px 9px;font:inherit;font-size:.72rem;cursor:pointer';
    b.addEventListener('click', function () {
      copy(pre.textContent, function () {
        b.textContent = 'Copied';
        setTimeout(function () { b.textContent = 'Copy'; }, 1600);
      });
    });
    pre.insertBefore(b, pre.firstChild);
  });

  var md = document.querySelector('.mdlink');
  if (md) {
    var m = document.createElement('button');
    m.type = 'button'; m.textContent = 'Copy URL';
    m.style.cssText = 'margin-left:6px;background:none;border:0;color:var(--text-secondary);font:inherit;font-size:.72rem;text-decoration:underline;cursor:pointer';
    m.addEventListener('click', function () {
      copy(md.href, function () {
        m.textContent = 'Copied';
        setTimeout(function () { m.textContent = 'Copy URL'; }, 1600);
      });
    });
    md.parentNode.insertBefore(m, md.nextSibling);
  }
})();
