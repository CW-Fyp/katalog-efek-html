/* Interaktif halaman dalaman: jejak bacaan + "Saya faham", pilih rawak, mod Teka, besarkan efek. Dimuat oleh js/site.js. */
(function () {
  var fail = location.pathname.split('/').pop() || 'index.html', RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var kepala = document.querySelector('.pg-head, header.top'); if (!kepala) return;
  var baca = function () { try { return JSON.parse(localStorage.getItem('faham') || '{}') || {}; } catch (e) { return {}; } };
  var ke = function (el, tengah) { el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: tengah ? 'center' : 'start' }); };
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; if (t === 'button') e.type = 'button'; return e; };

  /* 1. Jejak bacaan (halaman belajar yang ada tiga bahagian atau lebih) */
  var S = [].slice.call(document.querySelectorAll('.wrap .sec')).filter(function (s) { return s.querySelector('h2'); });
  if (S.length > 2 && document.querySelector('.topnav') && !document.querySelector('.dir-grid')) {
    var J = el('div', 'jejak'), P = el('p'), O = el('ol'), B = [];
    P.setAttribute('aria-live', 'polite'); J.append(P, O); kepala.append(J);
    var set = function () { return (baca()[fail] || []).filter(function (i) { return i < S.length; }); };
    var lukis = function () {
      var d = set(), k = S.findIndex(function (_, i) { return d.indexOf(i) < 0; });
      P.textContent = d.length === S.length ? 'Siap! Semua bahagian sudah difahami.' : d.length + ' daripada ' + S.length + ' bahagian difahami';
      [].forEach.call(O.children, function (li, i) { li.className = d.indexOf(i) > -1 ? 'sudah' : i === k ? 'kini' : ''; });
      B.forEach(function (b, i) { var y = d.indexOf(i) > -1; b.setAttribute('aria-pressed', y); b.textContent = y ? '✓ Sudah faham' : 'Saya faham'; });
    };
    S.forEach(function (s, i) {
      if (!s.id) s.id = 'bhg-' + (i + 1);
      var li = el('li'), no = s.querySelector('h2 .n'), a = el('a', '', no ? no.textContent.trim() : '•'); a.href = '#' + s.id; a.title = (s.querySelector('h2').textContent || '').replace(/^\s*\d+\s*/, ''); a.setAttribute('aria-label', a.title); li.append(a); O.append(li);
      var b = el('button', 'faham'); B.push(b); s.append(b);
      b.onclick = function () {
        var L = baca(), d = set(), y = d.indexOf(i) < 0;
        L[fail] = y ? d.concat(i) : d.filter(function (x) { return x !== i; });
        try { localStorage.setItem('faham', JSON.stringify(L)); } catch (e) { }
        lukis(); if (!y) return;
        if (!RM && b.animate) b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], 260);
        if (S[i + 1]) setTimeout(function () { ke(S[i + 1]); }, 320);
      };
    });
    lukis();
    /* cip dalam bar menyala ikut bahagian yang sedang dibaca */
    var cip = [].slice.call(document.querySelectorAll('.bar a.chip[href^="#"]'));
    if (cip.length && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) cip.forEach(function (c) { c.classList.toggle('kini', c.hash === '#' + e.target.id); }); }); }, { rootMargin: '-35% 0px -60% 0px' });
      S.forEach(function (s) { io.observe(s); });
    }
  }

  /* 2 & 3. Pilih rawak + mod Teka */
  var R = { 'tips.html': ['.tp-k', 'Beri saya satu tip', 1], 'kamus.html': ['.crd .it', 'Beri saya satu istilah', 1], 'efek.html': ['.fx', 'Beri saya satu efek'], 'templat.html': ['.tg .tp', 'Pilihkan satu templat'], 'idea-projek.html': ['.crd .it', 'Pilihkan satu idea'], 'pustaka.html': ['.tile', 'Pilihkan satu animasi'], 'reka-bentuk.html': ['.dgrid .st', 'Pilihkan satu gaya'], 'panduan.html': ['.gs article, .gs .cd, .gs .it', 'Beri saya satu panduan'] }[fail];
  if (!R && document.querySelector('.dir-grid')) R = ['.dcard', 'Pilihkan satu'];
  if (R) {
    var A = el('div', 'alat'), r = el('button', '', R[1]), akhir; kepala.append(A); A.append(r);
    r.onclick = function () {
      var K = [].filter.call(document.querySelectorAll(R[0]), function (x) { return x.offsetParent && x !== akhir; }); if (!K.length) return;
      if (akhir) akhir.classList.remove('terpilih');
      akhir = K[Math.floor(Math.random() * K.length)]; akhir.classList.add('terpilih'); ke(akhir, true);
    };
    if (R[2]) {
      var t = el('button', '', 'Teka dulu'), H = document.documentElement; t.setAttribute('aria-pressed', 'false'); A.append(t);
      var kad = function () { return document.querySelectorAll(R[0]); };
      t.onclick = function () {
        var on = H.classList.toggle('teka'); t.setAttribute('aria-pressed', on);
        var kt = window.I18N && localStorage.getItem('lang') === 'en' ? 'Tap to see' : 'Tekan untuk lihat';
        kad().forEach(function (k) { k.classList.add('tk-i'); k.classList.remove('buka'); k.dataset.teka = kt; if (on) k.tabIndex = 0; else k.removeAttribute('tabindex'); });
      };
      document.addEventListener('click', function (e) { var k = e.target.closest('.tk-i'); if (k && H.classList.contains('teka') && !e.target.closest('a')) k.classList.toggle('buka'); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('tk-i')) e.target.classList.toggle('buka'); });
    }
  }

  /* 4. Besarkan demo efek dalam kadnya sendiri */
  document.querySelectorAll('.fx').forEach(function (f) {
    if (!f.querySelector('.demo')) return;
    var b = el('button', 'bsr', '⤢'); b.setAttribute('aria-label', 'Besarkan demo'); b.title = 'Besarkan demo'; b.setAttribute('aria-expanded', 'false'); f.append(b);
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.bsr'); if (!b) return; var f = b.closest('.fx'), on = !f.classList.contains('besar');
    document.querySelectorAll('.fx.besar').forEach(function (x) { x.classList.remove('besar'); x.querySelector('.bsr').setAttribute('aria-expanded', 'false'); });
    f.classList.toggle('besar', on); b.setAttribute('aria-expanded', on); dispatchEvent(new Event('resize')); if (on) f.scrollIntoView({ block: 'nearest' });
  });
})();
