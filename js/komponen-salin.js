/* Renderer kongsi untuk komponen-salin.html dan corak-susun-atur.html. Data: window.KOMP = {kat, base, items:[{n,k,d,h,c,j,t}]} */
(function () {
  var D = window.KOMP, A = window.API_PHP, root = document.getElementById('dir');
  if (!D || !root) return;
  var EN = function (s) { return window.I18N && I18N.en() ? I18N.html(s) : s; };
  var ES = function (s) { return window.I18N && I18N.en() ? I18N.skrip(s) : s; };
  addEventListener('bahasa', function () { draw(); });
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  if (A) { D.kat.push(['api', 'API PHP']); A.item.forEach(function (x, n) { D.items.push({ n: x.n, d: x.d, k: 'api', r: x.kod, m: A.mula, o: x.hasil, l: 'belajar-api-baik.html#s-' + (n + 1) }); }); }
  var cat = (location.search.match(/[?&]k=(\w+)/) || [])[1], q = '', t; if (!D.kat.some(function (c) { return c[0] === cat; })) cat = 'semua';
  var cnt = {}; D.items.forEach(function (i) { cnt[i.k] = (cnt[i.k] || 0) + 1; });
  root.innerHTML = '<div class="dir-tools"><input type="search" id="dq" placeholder="Cari komponen…" aria-label="Cari" autocomplete="off"><div class="dir-chips" id="dc"></div><div class="dir-meta"><span id="dn"></span></div></div><div class="kgrid" id="dg"></div>';
  var chips = '<button class="chip' + (cat === 'semua' ? ' on' : '') + '" data-c="semua">Semua <small>' + D.items.length + '</small></button>';
  D.kat.forEach(function (c) { chips += '<button class="chip' + (cat === c[0] ? ' on' : '') + '" data-c="' + c[0] + '">' + esc(c[1]) + ' <small>' + (cnt[c[0]] || 0) + '</small></button>'; });
  document.getElementById('dc').innerHTML = chips;
  (function (c) { c.scrollLeft = c.querySelector('.on').offsetLeft - c.offsetLeft - 60; })(document.getElementById('dc'));
  var doc = function (i) { return '<!DOCTYPE html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>' + D.base + (i.c || '') + '</style></head><body>' + EN(i.h) + (i.j ? '<script>' + ES(i.j).replace(/<\/script/gi, '<\\/script') + '<\/script>' : '') + '</body></html>'; };
  var full = function (i) { return '<!DOCTYPE html>\n<html lang="ms">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' + i.n + '</title>\n<style>\n' + D.base.replace(/\}/g, '}\n') + pretty(i.c || '', 'c') + '</style>\n</head>\n<body>\n' + EN(i.h).replace(/></g, '>\n<') + '\n' + (i.j ? '<script>\n' + pretty(ES(i.j), 'j') + '\n<\/script>\n' : '') + '</body>\n</html>\n'; };
  var brk = function (s, ch) { var o = '', q = '', n = 0; for (var x = 0; x < s.length; x++) { var c = s[x]; if (q) { if (c === q && s[x - 1] !== '\\') q = ''; } else if (c === '"' || c === "'") q = c; else if (c === '(') n++; else if (c === ')') n--; o += c; if (!q && !n && c === ch) o += '\n'; } return o; };
  var pretty = function (s, k) { return 'rmo'.indexOf(k) > -1 ? s : k === 'h' ? s.replace(/></g, '>\n<') : k === 'c' ? brk(brk(s.replace(/\{/g, '{\n'), ';').replace(/\}/g, '\n}'), '}').replace(/\n\n/g, '\n') : brk(brk(s, ';'), '{'); };
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } }); }, { rootMargin: '200px' }) : null;
  function load(f) { if (f.getAttribute('data-ok')) return; f.setAttribute('data-ok', 1); f.srcdoc = doc(D.items[+f.getAttribute('data-i')]); }
  /* snippet PHP: tiada pratonton (kod pelayan), ada hasil sebenar dan pautan ke halaman Belajar */
  function kadPhp(i, k) {
    return '<article class="kcard" data-i="' + k + '"><header><h3>' + esc(i.n) + '</h3><p>' + esc(i.d) + ' <a href="' + i.l + '">Lihat demo dalam Belajar</a></p></header><div class="ktabs" role="tablist">' + [['r', 'PHP'], ['m', 'mula.php'], ['o', 'Hasil']].map(function (x, n) { return '<button role="tab" aria-selected="' + (n === 0) + '" data-t="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '<span class="sp"></span><button class="kcp" data-a="tab">Salin</button></div><pre class="kcode" tabindex="0"><code>' + esc(i.r) + '</code></pre></article>';
  }
  function card(i, k) {
    if (i.l) return kadPhp(i, k);
    var tabs = [['h', 'HTML', i.h], ['c', 'CSS', i.c]]; if (i.j) tabs.push(['j', 'JS', i.j]); if (i.r) tabs.push(['r', 'React + Tailwind', i.r]);
    return '<article class="kcard" data-i="' + k + '"><header><h3>' + esc(i.n) + '</h3><p>' + esc(i.d) + '</p></header>' +
      '<div class="kview"><div class="kbtns" role="group" aria-label="Lebar pratonton"><button data-w="360" aria-pressed="false" title="Lebar telefon">📱</button><button data-w="100%" aria-pressed="true" title="Lebar penuh">🖥</button></div>' +
      '<iframe sandbox="allow-scripts" title="Pratonton ' + esc(i.n) + '" data-i="' + k + '" style="height:' + (i.t || 200) + 'px"></iframe></div>' +
      '<div class="ktabs" role="tablist">' + tabs.map(function (x, n) { return '<button role="tab" aria-selected="' + (n === 0) + '" data-t="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '<span class="sp"></span><button class="kcp" data-a="tab">Salin</button><button class="kcp" data-a="all">Salin semua</button></div>' +
      '<pre class="kcode" tabindex="0"><code>' + esc(pretty(EN(i.h), 'h')) + '</code></pre></article>';
  }
  function draw() {
    var r = D.items.map(function (i, k) { return [i, k]; }).filter(function (x) {
      var i = x[0]; if (cat !== 'semua' && i.k !== cat) return false;
      return !q || (i.n + ' ' + i.d).toLowerCase().indexOf(q) >= 0;
    });
    var g = document.getElementById('dg');
    g.innerHTML = r.length ? r.map(function (x) { return card(x[0], x[1]); }).join('') : '<div class="dir-empty">Tiada padanan.</div>';
    document.getElementById('dn').textContent = r.length + ' daripada ' + D.items.length;
    [].forEach.call(g.querySelectorAll('iframe'), function (f) { io ? io.observe(f) : load(f); });
  }
  document.getElementById('dc').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; cat = b.getAttribute('data-c'); [].forEach.call(this.children, function (x) { x.classList.toggle('on', x === b); }); draw(); };
  document.getElementById('dq').oninput = function () { var v = this.value; clearTimeout(t); t = setTimeout(function () { q = v.trim().toLowerCase(); draw(); }, 120); };
  document.getElementById('dg').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; var c = b.closest('.kcard'); if (!c) return; var i = D.items[+c.getAttribute('data-i')];
    if (b.hasAttribute('data-w')) { var f = c.querySelector('iframe'); f.style.width = b.getAttribute('data-w') === '100%' ? '100%' : b.getAttribute('data-w') + 'px'; [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); return; }
    if (b.hasAttribute('data-t')) { var k = b.getAttribute('data-t'); [].forEach.call(b.parentNode.querySelectorAll('[role=tab]'), function (x) { x.setAttribute('aria-selected', x === b); }); c.querySelector('code').textContent = pretty(k === 'h' ? EN(i[k]) : i[k], k); return; }
    var a = b.getAttribute('data-a'); if (!a) return;
    var cur = c.querySelector('[role=tab][aria-selected=true]').getAttribute('data-t');
    var txt = a === 'all' ? full(i) : pretty((cur === 'h' ? EN(i[cur]) : i[cur]) || '', cur), o = b.textContent;
    var ok = function () { b.textContent = 'Disalin ✓'; setTimeout(function () { b.textContent = o; }, 1400); };
    try { navigator.clipboard.writeText(txt).then(ok, function () { b.textContent = 'Tidak dapat salin'; }); } catch (x) { b.textContent = 'Tidak dapat salin'; }
  };
  draw();
})();
