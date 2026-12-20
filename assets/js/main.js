(function () {
  // mobile menu
  var t = document.querySelector('.nav-toggle'), m = document.getElementById('menu');
  if (t && m) t.addEventListener('click', function () {
    var o = m.classList.toggle('open'); t.setAttribute('aria-expanded', o);
  });

  // gallery filters
  var btns = document.querySelectorAll('.filters button');
  var figs = Array.prototype.slice.call(document.querySelectorAll('.gallery figure'));
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var f = b.getAttribute('data-filter');
      figs.forEach(function (g) { g.hidden = !(f === 'all' || g.getAttribute('data-cat') === f); });
    });
  });

  // lightbox
  var lb = document.getElementById('lightbox');
  if (!lb || !figs.length) return;
  var li = lb.querySelector('img'), lp = lb.querySelector('p'), cur = 0;
  function visible() { return figs.filter(function (g) { return !g.hidden; }); }
  function show(g) {
    var v = visible(); cur = v.indexOf(g);
    li.src = g.getAttribute('data-full'); li.alt = g.querySelector('img').alt;
    lp.textContent = g.getAttribute('data-caption');
    lb.classList.add('open'); lb.querySelector('.lb-close').focus();
  }
  function step(d) { var v = visible(); if (v.length) show(v[(cur + d + v.length) % v.length]); }
  function close() { lb.classList.remove('open'); li.src = ''; }
  figs.forEach(function (g) {
    g.tabIndex = 0;
    g.addEventListener('click', function () { show(g); });
    g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); show(g); } });
  });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (ev) { if (ev.target === lb) close(); });
  document.addEventListener('keydown', function (ev) {
    if (!lb.classList.contains('open')) return;
    if (ev.key === 'Escape') close(); else if (ev.key === 'ArrowLeft') step(-1); else if (ev.key === 'ArrowRight') step(1);
  });
})();
