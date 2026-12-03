/* Client-side page search over assets/search-index.json. */
(function () {
  var input = document.getElementById('q');
  var out = document.getElementById('results');
  var count = document.getElementById('scount');
  var empty = document.getElementById('empty');
  if (!input || !out) return;

  var data = [];
  fetch('/assets/search-index.json', { credentials: 'same-origin' })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (d) { data = Array.isArray(d) ? d : []; })
    .catch(function () { count.textContent = 'Index unavailable.'; });

  function terms(q) {
    return q.toLowerCase().split(/\s+/).filter(function (t) { return t.length > 1; });
  }

  function score(item, ts) {
    var hay = (item.t + ' ' + item.d + ' ' + (item.b || '') + ' ' + item.p).toLowerCase();
    var s = 0;
    ts.forEach(function (t) {
      if (hay.indexOf(t) === -1) return;
      if (item.t.toLowerCase().indexOf(t) > -1) s += 6;
      if (item.p.toLowerCase().indexOf(t) > -1) s += 3;
      s += 1;
    });
    return ts.every(function (t) { return hay.indexOf(t) > -1; }) ? s : 0;
  }

  function render() {
    var q = input.value.trim();
    out.textContent = '';
    if (q.length < 2) { count.textContent = ''; if (empty) empty.hidden = true; return; }
    var ts = terms(q);
    var hits = data.map(function (i) { return { i: i, s: score(i, ts) }; })
      .filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return b.s - a.s || a.i.t.length - b.i.t.length; })
      .slice(0, 15);
    count.textContent = hits.length ? hits.length + ' page' + (hits.length === 1 ? '' : 's') : 'No match';
    if (empty) empty.hidden = hits.length > 0;
    hits.forEach(function (x) {
      var a = document.createElement('a');
      a.href = x.i.p;
      var t = document.createElement('span'); t.className = 'rt'; t.textContent = x.i.t;
      var d = document.createElement('div'); d.className = 'rd'; d.textContent = x.i.d;
      var k = document.createElement('div'); k.className = 'rk'; k.textContent = x.i.p;
      a.appendChild(t); a.appendChild(d); a.appendChild(k);
      out.appendChild(a);
    });
  }

  var t;
  input.addEventListener('input', function () { clearTimeout(t); t = setTimeout(render, 120); });
  input.focus();
})();
