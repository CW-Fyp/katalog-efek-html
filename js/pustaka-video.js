/* Pustaka bahagian 10: jubin iframe lazy daripada set data KOMP halaman Katalog. */
(function () {
  var root = document.getElementById('vid'); if (!root) return;
  var SETS = [['komponen-data.js', 'komponen-salin.html', 'Komponen UI siap salin'], ['corak-data.js', 'corak-susun-atur.html', 'Corak susun atur'], ['layout-unik-data.js', 'layout-unik.html', 'Layout web unik'], ['prinsip-data.js', 'prinsip-animasi.html', '20 prinsip animasi'], ['dashboard-data.js', 'dashboard-ui-lanjutan.html', 'Dashboard UI gelap'], ['rtm-data.js', 'react-tailwind-motion.html', 'React, Tailwind & Framer Motion']];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var W = 620, SC = 0.5, total = 0, all = [];
  function doc(D, i) { return '<!DOCTYPE html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>' + D.base + (i.c || '') + '</style></head><body>' + i.h + (i.j ? '<script>' + i.j.replace(/<\/script/gi, '<\\/script') + '<\/script>' : '') + '</body></html>'; }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var f = e.target; io.unobserve(f); var x = all[+f.getAttribute('data-x')]; f.srcdoc = doc(x.D, x.i); } }); }, { rootMargin: '200px' }) : null;
  function load(k) {
    if (k >= SETS.length) { var n = document.getElementById('vn'); if (n) n.textContent = total; var bs = document.querySelectorAll('#tot b'); if (bs.length >= 3) { [0, 2].forEach(function (q) { bs[q].textContent = (parseInt(bs[q].textContent, 10) || 0) + total; }); } var q = document.getElementById('q'); if (q) q.dispatchEvent(new Event('input')); return; }
    var sc = document.createElement('script'); sc.src = 'js/' + SETS[k][0] + (window.VF || '');
    sc.onload = function () {
      var D = window.KOMP; window.KOMP = null; if (!D) return load(k + 1);
      var h = '<h3 class="sub">' + esc(SETS[k][2]) + ' <small>' + D.items.length + '</small></h3><div class="tiles vt" data-set="' + k + '">';
      D.items.forEach(function (i) {
        var idx = all.push({ D: D, i: i }) - 1; total++;
        h += '<div class="tile gl" data-k="' + esc((i.n + ' ' + i.d).toLowerCase()) + '" data-c="C"><div class="stg vstg" style="height:' + Math.round((i.t || 200) * SC) + 'px"><iframe sandbox="allow-scripts" loading="lazy" title="' + esc(i.n) + '" data-x="' + idx + '" style="width:' + W + 'px;height:' + (i.t || 200) + 'px;transform:scale(' + SC + ');transform-origin:0 0;border:0;background:#fff;pointer-events:none"></iframe></div><div class="meta"><b>' + esc(i.n) + '</b><div class="row"><a class="copy" href="' + SETS[k][1] + '">Buka penuh</a><button class="copy" data-v="' + idx + '">Salin HTML</button></div></div></div>';
      });
      root.insertAdjacentHTML('beforeend', h + '</div>');
      [].forEach.call(root.querySelectorAll('.tiles[data-set="' + k + '"] iframe'), function (f) { if (io) io.observe(f); else f.srcdoc = doc(all[+f.getAttribute('data-x')].D, all[+f.getAttribute('data-x')].i); });
      load(k + 1);
    };
    sc.onerror = function () { load(k + 1); };
    document.body.appendChild(sc);
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-v]'); if (!b) return; var x = all[+b.getAttribute('data-v')], o = b.textContent;
    var t = '<!DOCTYPE html>\n<html lang="ms">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' + x.i.n + '</title>\n<style>\n' + x.D.base + (x.i.c || '') + '\n</style>\n</head>\n<body>\n' + x.i.h + '\n' + (x.i.j ? '<script>\n' + x.i.j + '\n<\/script>\n' : '') + '</body>\n</html>\n';
    try { navigator.clipboard.writeText(t).then(function () { b.textContent = 'Disalin ✓'; setTimeout(function () { b.textContent = o; }, 1400); }); } catch (er) { b.textContent = 'Gagal'; }
  });
  load(0);
})();
