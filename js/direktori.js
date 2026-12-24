/* Enjin direktori kongsi. Data: window.DIR = {cats:[[kunci,label]], items:[[kat,nama,url,huraian,harga,tag,nota]]}
   harga: P percuma/sumber terbuka · N percuma tanpa kunci · K percuma, perlu kunci/akaun · F sebahagian percuma · B berbayar · S semak sendiri */
(function () {
  var D = window.DIR, root = document.getElementById('dir');
  if (!D || !root) return;
  var H = { P: 'Percuma', N: 'Tanpa kunci', K: 'Perlu kunci', F: 'Sebahagian percuma', B: 'Berbayar', S: 'Semak harga' };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var cat = 'semua', q = '', free = false, t;
  var CN = {}; D.cats.forEach(function (c) { CN[c[0]] = c[1]; });
  var cnt = {}; D.items.forEach(function (i) { cnt[i[0]] = (cnt[i[0]] || 0) + 1; });
  root.innerHTML = '<div class="dir-tools"><input type="search" id="dq" placeholder="Cari nama, kegunaan atau tag…" aria-label="Cari" autocomplete="off">' +
    '<div class="dir-chips" id="dc"></div><div class="dir-meta"><span id="dn"></span>' +
    '<label><input type="checkbox" id="df"> Percuma sahaja</label></div></div><div class="dir-grid" id="dg" aria-live="polite"></div>';
  var chips = '<button class="chip on" data-c="semua">Semua <small>' + D.items.length + '</small></button>';
  D.cats.forEach(function (c) { chips += '<button class="chip" data-c="' + c[0] + '">' + esc(c[1]) + ' <small>' + (cnt[c[0]] || 0) + '</small></button>'; });
  document.getElementById('dc').innerHTML = chips;
  function ok(i) {
    if (cat !== 'semua' && i[0] !== cat) return false;
    if (free && 'PNK'.indexOf(i[4]) < 0) return false;
    if (!q) return true;
    var s = (i[1] + ' ' + i[3] + ' ' + (i[5] || []).join(' ') + ' ' + (CN[i[0]] || '') + ' ' + (i[6] || '')).toLowerCase();
    return q.split(/\s+/).every(function (w) { return s.indexOf(w) >= 0; });
  }
  function card(i) {
    var ext = /^https?:/.test(i[2] || '');
    var link = i[2] ? '<a class="go" href="' + esc(i[2]) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer">Buka laman ↗' : '>Buka halaman →') + '</a>' : '<span class="nolink">Tiada pautan</span>';
    return '<article class="dcard"><h3><span>' + esc(i[1]) + '</span><span class="hg ' + i[4] + '">' + H[i[4]] + '</span></h3><p>' + esc(i[3]) + '</p>' +
      (i[7] ? '<div class="ex">' + esc(i[7]) + '</div>' : '') +
      (i[5] && i[5].length ? '<div class="tg">' + i[5].map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' : '') +
      (i[6] ? '<div class="nota">' + esc(i[6]) + '</div>' : '') +
      '<div class="ft">' + link + '<small class="nolink">' + esc(CN[i[0]] || '') + '</small></div></article>';
  }
  function draw() {
    var r = D.items.filter(ok);
    document.getElementById('dg').innerHTML = r.length ? r.map(card).join('') : '<div class="dir-empty">Tiada padanan. Cuba kata kunci lain atau pilih “Semua”.</div>';
    document.getElementById('dn').textContent = r.length + ' daripada ' + D.items.length + ' entri';
  }
  document.getElementById('dc').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; cat = b.getAttribute('data-c');
    [].forEach.call(this.children, function (x) { x.classList.toggle('on', x === b); }); draw();
  };
  document.getElementById('dq').oninput = function () { var v = this.value; clearTimeout(t); t = setTimeout(function () { q = v.trim().toLowerCase(); draw(); }, 120); };
  document.getElementById('df').onchange = function () { free = this.checked; draw(); };
  /* Pautan terus daripada halaman lain: direktori-ai.html?cari=Ollama */
  var c0 = new URLSearchParams(location.search).get('cari');
  if (c0) { document.getElementById('dq').value = c0; q = c0.trim().toLowerCase(); setTimeout(function () { root.scrollIntoView(); }, 0); }
  draw();
})();
