/* Enjin demo 10 tip UX & UI. Dipakai oleh tip-ux.html (Belajar) dan efek.html (Katalog).
   <div class="tux tux-l" data-tux="pulse"></div>  → Sebelum + Selepas + butang Cuba / Ulang
   <div class="demo tux tux-1" data-tux="pulse">   → versi Selepas sahaja, klik terus pada demo */
(function () {
  var RM = matchMedia('(prefers-reduced-motion: reduce)');
  var CEK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
  var MUKA = function (ok) { return '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3c11 0 16 8 16 17s-6 17-16 17S4 29 4 20 9 3 20 3z" fill="' + (ok ? '#0f766e' : '#f97316') + '"/><circle cx="14" cy="17" r="2.6" fill="#fff"/><circle cx="26" cy="17" r="2.6" fill="#fff"/><path d="' + (ok ? 'M12 24c4 6 12 6 16 0' : 'M13 29c4-5 10-5 14 0') + '" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>'; };
  var $ = function (e, s) { return e.querySelector(s); }, $$ = function (e, s) { return [].slice.call(e.querySelectorAll(s)); };

  /* Setiap demo: function (el, baru, T, k) → { cuba, set }. T(fn, ms) = pemasa yang dibatalkan bila Ulang. */
  var D = {
    pulse: function (el, baru) {
      el.innerHTML = '<button type="button" class="tx-b">' + CEK + '<span aria-live="polite">Simpan</span></button>'; var b = el.firstChild, s = $(b, 'span');
      var api = { cuba: function () { b.classList.add('ok'); s.textContent = 'Disimpan'; }, set: function () { b.classList.remove('ok'); s.textContent = 'Simpan'; } };
      b.onclick = function () { b.classList.contains('ok') ? api.set() : api.cuba(); }; return api;
    },
    expand: function (el, baru, T) {
      el.classList.add('kad');
      el.innerHTML = '<button type="button" class="tx-k" aria-expanded="false"><b>Sambal bilis</b><span>Cili kering 20 tangkai, bawang 3 biji, bilis segenggam. Tumis sampai pecah minyak.</span></button>'; var b = el.firstChild;
      var set = function (o) { b.classList.toggle('buka', o); b.classList.remove('hilang'); b.setAttribute('aria-expanded', o); };
      var api = { cuba: function () { if (baru) return set(true); b.classList.add('hilang'); T(function () { set(true); }, 600); }, set: function () { set(false); } };
      b.onclick = function () { b.classList.contains('buka') ? api.set() : api.cuba(); }; return api;
    },
    crossfade: function (el) {
      el.innerHTML = '<button type="button" class="tx-i" aria-label="Salin" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-7A2.5 2.5 0 0 0 4 5.5v8A2.5 2.5 0 0 0 6.5 16H8"/></svg>' + CEK + '</button>'; var b = el.firstChild;
      var set = function (o) { b.classList.toggle('ok', o); b.setAttribute('aria-pressed', o); };
      b.onclick = function () { set(!b.classList.contains('ok')); }; return { cuba: function () { set(true); }, set: function () { set(false); } };
    },
    band: function (el, baru, T, k) {
      el.innerHTML = '<div class="tx-l" tabindex="0" role="group" aria-label="Senarai boleh diseret, guna anak panah atas dan bawah"><ol>' + ['Nasi lemak', 'Roti canai', 'Laksa', 'Mi goreng', 'Satay', 'Cendol', 'Kuih lapis'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div>';
      var l = el.firstChild, o = l.firstChild, y = 0, sy = null, y0, lom = 'cubic-bezier(.2,.8,.2,1)', maks = function () { return l.clientHeight - o.offsetHeight; };
      var letak = function (v, ms) { y = v; o.style.transition = ms && !RM.matches ? 'transform ' + ms * k + 'ms ' + lom : 'none'; o.style.transform = 'translateY(' + v + 'px)'; };
      var had = function (v) { return Math.max(maks(), Math.min(0, v)); }, getah = function (v) { var h = had(v); return baru ? h + (v - h) * .35 : h; };
      l.onpointerdown = function (e) { sy = e.clientY; y0 = y; l.setPointerCapture(e.pointerId); };
      l.onpointermove = function (e) { if (sy !== null) letak(getah(y0 + e.clientY - sy)); };
      l.onpointerup = l.onpointercancel = function () { if (sy === null) return; sy = null; if (y !== had(y)) letak(had(y), 260); };
      var tolak = function (d) { var v = y + d; letak(getah(v), 120); if (baru && v !== had(v)) T(function () { letak(had(y), 260); }, 130 * k); };
      l.onkeydown = function (e) { var d = { ArrowDown: -60, ArrowUp: 60 }[e.key]; if (d) { e.preventDefault(); tolak(d); } };
      return { cuba: function () { letak(maks(), 300); T(function () { tolak(-110); }, 320 * k); }, set: function () { letak(0); } };
    },
    mask: function (el) {
      el.innerHTML = '<button type="button" class="tx-m" aria-label="Gambar pantai, klik untuk buka semula"><svg viewBox="0 0 230 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="230" height="150" fill="#cfe7e4"/><circle cx="168" cy="46" r="24" fill="#f97316"/><path d="M0 92c40-14 78-14 116 0s76 12 114-2v60H0z" fill="#0f766e"/><path d="M0 120c50-12 90-8 130 2s70 6 100-4v32H0z" fill="#0b4a45"/><path d="M52 96l34-46v46zM44 100h52l-8 12H54z" fill="#fff"/></svg></button>'; var b = el.firstChild;
      var set = function () { b.classList.remove('ok'); void b.offsetWidth; }, cuba = function () { b.classList.add('ok'); };
      b.onclick = function () { set(); cuba(); }; return { cuba: cuba, set: set };
    },
    stage: function (el, baru) {
      el.innerHTML = '<div class="tx-g">' + ['Web', 'Kod', 'Reka', 'Data', 'Uji', 'Hos'].map(function (x) { return '<button type="button" aria-pressed="false">' + x + '</button>'; }).join('') + '</div>'; var g = el.firstChild;
      var pilih = function (b) { $$(g, 'button').forEach(function (x) { var o = x === b; x.classList.toggle('pilih', o); x.setAttribute('aria-pressed', o); }); };
      g.onclick = function (e) { var b = e.target.closest('button'); if (b) pilih(b.classList.contains('pilih') ? null : b); };
      return { cuba: function () { g.classList.add('main'); if (baru) pilih(g.children[1]); }, set: function () { g.classList.remove('main'); pilih(null); } };
    },
    freq: function (el, baru, T) {
      var W = ['butang', 'borang', 'bar atas', 'kad', 'kedai', 'menu', 'modal'];
      el.innerHTML = '<div class="tx-s"><input type="text" aria-label="Carian contoh" placeholder="Cari…" autocomplete="off"><ul aria-live="polite"></ul></div>'; var i = $(el, 'input'), u = $(el, 'ul');
      var cari = function () { var q = i.value.trim().toLowerCase(); u.innerHTML = q ? W.filter(function (w) { return w.indexOf(q) === 0; }).slice(0, 3).map(function (w, n) { return '<li style="--i:' + n + '">' + w + '</li>'; }).join('') || '<li>Tiada</li>' : ''; };
      i.oninput = cari; var taip = function (v, ms) { T(function () { i.value = v; cari(); }, ms); };
      return { cuba: function () { taip('b', 100); taip('bu', 1100); taip('b', 2100); taip('k', 3100); }, set: function () { i.value = ''; cari(); } };
    },
    fitts: function (el, baru, T) {
      el.innerHTML = '<div class="tx-f"><button type="button">' + (baru ? 'Teruskan' : 'Terus') + '</button><p aria-live="polite"></p><svg class="kur" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l15 11-7 1-3 7z"/></svg></div>';
      var f = el.firstChild, b = $(f, 'button'), c = $(f, '.kur'), p = $(f, 'p');
      return {
        /* Masa = anggaran rumus Fitts (Shannon): 0.2 + 0.18 × log2(jarak ÷ saiz + 1) */
        cuba: function () {
          var F = f.getBoundingClientRect(), B = b.getBoundingClientRect(), x0 = F.width / 2, y0 = F.height - 30;
          var x = Math.max(B.left - F.left + 10, Math.min(x0, B.right - F.left - 10)), y = B.top - F.top + B.height / 2, d = Math.hypot(x - x0, y - y0), t = .2 + .18 * Math.log2(d / Math.min(B.width, B.height) + 1);
          c.style.transition = RM.matches ? 'none' : 'transform ' + t * 1.6 + 's cubic-bezier(.3,0,.2,1)'; c.style.transform = 'translate(' + (x - x0) + 'px,' + (y - y0) + 'px)';
          T(function () { p.textContent = 'Kira-kira ' + t.toFixed(1) + ' saat'; }, t * 1600);
        }, set: function () { c.style.transition = 'none'; c.style.transform = ''; p.textContent = ''; }
      };
    },
    hick: function (el, baru, T) {
      var A = ['Salin', 'Tukar nama', 'Alih', 'Muat turun', 'Cetak', 'Arkib', 'Kongsi', 'Padam'], S = ['Kongsi', 'Tukar nama', 'Padam'];
      el.innerHTML = '<div class="tx-h"></div>'; var h = el.firstChild;
      var isi = function (L, lagi) { h.classList.toggle('semua', baru && !lagi); h.innerHTML = L.map(function (x) { return '<button type="button">' + x + '</button>'; }).join('') + (lagi ? '<button type="button" data-lagi>Lagi…</button>' : ''); };
      h.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-lagi')) { isi(A); h.firstChild.focus(); return; } $$(h, 'button').forEach(function (x) { x.className = x === b ? 'ok' : ''; }); };
      return { cuba: function () { $$(h, 'button').some(function (b, n, all) { T(function () { all.forEach(function (x) { x.className = ''; }); b.className = b.textContent === 'Kongsi' ? 'ok' : 'im'; }, n * 420); return b.textContent === 'Kongsi'; }); }, set: function () { baru ? isi(S, true) : isi(A); } };
    },
    doherty: function (el, baru, T) {
      el.innerHTML = '<div class="tx-w"><button type="button" class="tx-b"><span>Hantar</span></button><p aria-live="polite"></p></div>'; var b = $(el, 'button'), s = $(b, 'span'), p = $(el, 'p');
      var siap = function (t0, lagi) { b.classList.add('ok'); s.textContent = '✓ Dihantar'; p.innerHTML = Math.round(performance.now() - t0) + ' ms' + (lagi ? '<small>' + lagi + '</small>' : ''); };
      var api = {
        cuba: function () { var t0 = performance.now(); if (b.classList.contains('ok')) return;
          if (!baru) { T(function () { siap(t0, 'Tiada apa berubah sebelum ini'); }, 1400); return; }
          T(function () { siap(t0, 'Pelayan masih menyimpan…'); }, 80); T(function () { var m = $(p, 'small'); if (m) m.textContent = 'Pelayan pun dah siap'; }, 1400); },
        set: function () { b.classList.remove('ok'); s.textContent = 'Hantar'; p.textContent = ''; }
      };
      b.onclick = api.cuba; return api;
    }
  };

  function pasang(host) {
    var buat = D[host.dataset.tux]; if (!buat) return; var k = parseFloat(getComputedStyle(host).getPropertyValue('--k')) || 1, jam = [];
    var T = function (fn, ms) { jam.push(setTimeout(fn, ms)); };
    var satu = function (el, baru) { var a = buat(el, baru, T, k); a.set(); return a; };
    if (host.classList.contains('tux-1')) { host.innerHTML = '<div class="tux-p baru" style="border:0;border-radius:0"><div class="tux-d"></div></div>'; satu($(host, '.tux-d'), true); return; }
    var kata = (host.dataset.kata || '|').split('|');
    host.innerHTML = '<div class="tux-2"><div class="tux-p lama"><header>' + MUKA(0) + '<span>Sebelum<small style="display:block">' + kata[0] + '</small></span></header><div class="tux-d"></div></div><div class="tux-p baru"><header>' + MUKA(1) + '<span>Selepas<small style="display:block">' + kata[1] + '</small></span></header><div class="tux-d"></div></div></div><div class="tux-c"><button type="button">Cuba</button><button type="button">Ulang</button></div>';
    var d = $$(host, '.tux-d'), A = [satu(d[0], false), satu(d[1], true)], b = $$(host, '.tux-c button');
    var main = function () { jam.forEach(clearTimeout); jam = []; A.forEach(function (a) { a.set(); }); void host.offsetWidth; A.forEach(function (a) { a.cuba(); }); };
    b[0].onclick = main; b[1].onclick = function () { jam.forEach(clearTimeout); jam = []; A.forEach(function (a) { a.set(); }); T(main, 350); };
  }
  $$(document, '[data-tux]').forEach(pasang);
})();
