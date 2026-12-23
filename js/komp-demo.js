/* Pratonton komponen dalam halaman Belajar. <div class="kgrid" data-komp="suis"></div> ; kod dari js/komponen-data.js (sumber tunggal). */
(function () {
  var D = window.KOMP; if (!D) return;
  var en = function () { return window.I18N && I18N.en(); };
  function doc(i) { return '<!DOCTYPE html><html lang="ms"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>' + D.base + i.c + '</style><body>' + (en() ? I18N.html(i.h) : i.h) + (i.j ? '<script>' + (en() ? I18N.skrip(i.j) : i.j) + '<\/script>' : ''); }
  function lukis() {
    document.querySelectorAll('[data-komp]').forEach(function (g) {
      var k = g.dataset.komp;
      g.innerHTML = D.items.filter(function (i) { return i.k === k; }).map(function (i) { return '<article class="kcard"><header><h3>' + i.n.split(': ')[1] + '</h3><p>' + i.d + '</p></header><div class="kview"><iframe loading="lazy" sandbox="allow-scripts" title="Pratonton ' + i.n + '" style="height:' + i.t + 'px"></iframe></div></article>'; }).join('');
      var L = D.items.filter(function (i) { return i.k === k; });
      g.querySelectorAll('iframe').forEach(function (f, n) { f.srcdoc = doc(L[n]); });
    });
  }
  lukis(); var dulu = en(); addEventListener('bahasa', function () { if (en() !== dulu) { dulu = en(); lukis(); } });
})();
