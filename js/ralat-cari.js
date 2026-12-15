/* Pencari ralat: tampal mesej, dapat kad padanan terdekat dengan punca dan penyelesaian. */
(function () {
  var ta = document.getElementById('rcq'), out = document.getElementById('rco'), go = document.getElementById('rcg');
  if (!ta) return;
  var cards = [].slice.call(document.querySelectorAll('#s-2 .rc'));
  var STOP = 'the and for with that this from not are was have has been error cannot could unable failed fail line file call most recent last traceback in at of on to is it be by an or as if no yang dan di ke untuk dengan ini itu ada tidak atau pada dari'.split(' ');
  function tok(s) {
    return (s.toLowerCase().match(/[a-z_][a-z0-9_.:\-]{2,}|\d{3,}/g) || []).filter(function (w) { return STOP.indexOf(w) < 0; });
  }
  var docs = cards.map(function (c) {
    var t = (c.querySelector('h4 code') || {}).textContent || '', r = (c.querySelector('.ro') || {}).textContent || '', m = c.textContent;
    return { c: c, title: tok(t), real: tok(r), all: {}, tt: t.toLowerCase(), rt: r.toLowerCase(), words: tok(m) };
  });
  var df = {};
  docs.forEach(function (d) { var seen = {}; d.words.concat(d.title, d.real).forEach(function (w) { if (!seen[w]) { seen[w] = 1; df[w] = (df[w] || 0) + 1; } d.all[w] = 1; }); });
  var N = docs.length;
  function idf(w) { return Math.log(1 + N / (1 + (df[w] || 0))); }
  function score(q) {
    var qt = tok(q), qs = {}; qt.forEach(function (w) { qs[w] = 1; }); var ks = Object.keys(qs);
    if (!ks.length) return [];
    var tot = ks.reduce(function (a, w) { return a + idf(w); }, 0), ql = q.toLowerCase();
    return docs.map(function (d) {
      var s = 0; ks.forEach(function (w) { if (d.all[w]) s += idf(w) * (d.title.indexOf(w) > -1 || d.real.indexOf(w) > -1 ? 2 : 1); });
      var sc = s / (tot * 2);
      if (d.rt && d.rt.length > 8 && ql.indexOf(d.rt.slice(0, Math.min(d.rt.length, 40)).trim()) > -1) sc += .5;
      d.title.forEach(function (w) { if (qs[w] && /error|exception|fault|denied|undefined|null|[0-9]{3}/.test(w)) sc += .12; });
      return { d: d, s: sc };
    }).filter(function (x) { return x.s > .12; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3);
  }
  function run() {
    var q = ta.value.trim(); out.textContent = '';
    if (q.length < 4) { out.innerHTML = '<p class="rcm">Tampal mesej ralat penuh (atau sebahagian) di atas.</p>'; return; }
    var res = score(q);
    if (!res.length) {
      out.innerHTML = '<p class="rcm"><b>Tiada padanan jelas.</b> Cuba: (1) tampal baris ralat yang paling atas sahaja, (2) buang laluan fail peribadi, (3) lihat <a href="belajar-ralat.html">Belajar ralat</a> untuk cara membaca mesej.</p>';
      return;
    }
    var h = document.createElement('p'); h.className = 'rcm'; h.textContent = 'Padanan terdekat (' + res.length + '):'; out.appendChild(h);
    res.forEach(function (x, i) {
      var pct = Math.min(99, Math.round(x.s * 100)), w = document.createElement('div'); w.className = 'rcw';
      var b = document.createElement('div'); b.className = 'rcb'; b.textContent = (i === 0 ? 'Paling hampir' : 'Mungkin') + ' · keyakinan ' + (pct >= 60 ? 'tinggi' : pct >= 35 ? 'sederhana' : 'rendah') + ' (' + pct + '%)';
      w.appendChild(b); var cl = x.d.c.cloneNode(true); cl.removeAttribute('style'); w.appendChild(cl); out.appendChild(w);
    });
    var n = document.createElement('p'); n.className = 'rcm small'; n.textContent = 'Padanan ini berdasarkan perkataan dan bukan jaminan. Baca "Punca biasa" dan semak sama ada ia sesuai dengan kod anda.'; out.appendChild(n);
  }
  go.onclick = run; ta.onkeydown = function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) run(); };
  document.getElementById('rcx').onclick = function () { ta.value = ''; out.textContent = ''; ta.focus(); };
  [].forEach.call(document.querySelectorAll('.rce button'), function (b) { b.onclick = function () { ta.value = b.dataset.t; run(); }; });
  window.__rcScore = score;
})();
