/* corak-skrol.html: 9 corak skrol. Setiap kad ialah iframe ke corak-skrol/<id>.html yang diskrol automatik.
   Fail yang sama digunakan untuk pratonton, "Penuh" dan "Salin". */
(function () {
  // [id, nama, satu baris, bila guna, elak bila, enjin, mod auto]
  var C = [
    ['sticky', 'Sticky', 'Tajuk melekat, kemudian ditolak tajuk seterusnya', 'Senarai panjang berkumpulan: menu, kenalan, jadual.', 'Tajuk terlalu tinggi, ia akan menutup kandungan di telefon. Pastikan tiada induk dengan overflow: hidden.', 'CSS'],
    ['snap', 'Scroll snap', 'Panel berhenti tepat pada tempatnya', 'Karusel, galeri, slaid skrin penuh.', 'Kandungan lebih tinggi daripada skrin. Guna proximity, bukan mandatory, supaya pengguna tidak tersekat.', 'CSS', 'panel'],
    ['triggered', 'Scroll triggered', 'Muncul sekali apabila masuk skrin', 'Kad ciri, statistik, testimoni.', 'Kandungan penting di bahagian paling atas. Ia patut nampak serta-merta.', 'JS ringan'],
    ['infinite', 'Infinite scroll', 'Muat lagi sebelum sampai hujung', 'Suapan sosial, galeri gambar, senarai penemuan.', 'Kedai dan hasil carian: pengguna mahu kembali ke tempat tadi dan sampai ke footer. Beri butang "Muat lagi".', 'JS'],
    ['driven', 'Scroll driven', 'Kemajuan animasi ikut kedudukan skrol', 'Bar kemajuan bacaan, header mengecil.', 'Maklumat penting. Ia hiasan sahaja, dan pelayar lama perlukan sandaran.', 'CSS moden'],
    ['zoom', 'Zoom on scroll', 'Gambar membesar semasa melintasi skrin', 'Gambar produk atau tempat yang jadi tumpuan.', 'Setiap gambar dalam halaman. Pilih satu atau dua sahaja.', 'CSS moden'],
    ['parallax', 'Parallax', 'Latar belakang bergerak lebih perlahan', 'Hero laman pelancongan, acara, permainan.', 'Halaman kerja dan borang. Gerakan boleh memeningkan, jadi hormati prefers-reduced-motion.', 'JS'],
    ['horizontal', 'Horizontal scroll', 'Skrol menegak menggerakkan trek ke tepi', 'Garis masa, portfolio, langkah proses.', 'Lebih daripada 5 hingga 6 kad. Pengguna rasa terperangkap.', 'CSS + JS'],
    ['scrollytelling', 'Scrollytelling', 'Babak kekal, langkah bertukar', 'Terangkan proses, data atau cerita produk.', 'Pengguna yang mahu jawapan cepat. Sediakan ringkasan di atas.', 'CSS + JS']
  ];
  var LEBAR = 390, TINGGI = 560, root = document.getElementById('cs'), diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.innerHTML = C.map(function (c, i) {
    return '<article class="cs-k" id="cs-' + c[0] + '"><header><h3>' + c[1] + '</h3><p>' + c[2] + '</p></header>' +
      '<div class="cs-v"><iframe data-i="' + i + '" title="Pratonton ' + c[1] + '" scrolling="yes" tabindex="-1"></iframe></div>' +
      '<div class="cs-b"><button type="button" data-a="cuba" aria-pressed="false">✋ Cuba</button><a href="corak-skrol/' + c[0] + '.html" target="_blank" rel="noopener">Penuh ↗</a><button type="button" data-a="salin">📋 Salin</button></div>' +
      '<div class="cs-t"><span class="cs-e">' + c[5] + '</span><p><b>Guna bila:</b> ' + c[3] + '</p><p><b>Elak bila:</b> ' + c[4] + '</p></div></article>';
  }).join('');

  var S = [].map.call(root.querySelectorAll('iframe'), function (f, i) { return { f: f, mod: C[i][6], nampak: false, cuba: false, arah: 1, henti: 0, y: 0 }; });
  function skala() { S.forEach(function (s) { var w = s.f.parentNode.clientWidth; s.f.style.transform = 'scale(' + w / LEBAR + ')'; s.f.parentNode.style.height = Math.round(TINGGI * w / LEBAR) + 'px'; }); }
  addEventListener('resize', skala); skala();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { var i = +e.target.getAttribute('data-i'), s = S[i]; s.nampak = e.isIntersecting; if (s.nampak && !s.f.getAttribute('src')) s.f.src = 'corak-skrol/' + C[i][0] + '.html'; });
  }, { rootMargin: '80px' });
  S.forEach(function (s) { io.observe(s.f); });

  var main = !diam, lalu = 0, bt = document.getElementById('cs-main');
  function label() { bt.textContent = main ? '⏸ Jeda semua' : '▶ Main semua'; bt.setAttribute('aria-pressed', String(main)); }
  bt.onclick = function () { main = !main; label(); }; label();
  requestAnimationFrame(function gerak(t) {
    var dt = Math.min(50, t - lalu); lalu = t;
    if (main) S.forEach(function (s) {
      var w = s.f.contentWindow, d = w && w.document && w.document.scrollingElement;
      if (!s.nampak || s.cuba || !d || !s.f.getAttribute('src') || t < s.henti) return;
      var had = d.scrollHeight - d.clientHeight; if (had < 5) return;
      if (s.mod === 'panel') {                       // snap: satu panel pada satu masa
        var n = Math.round(d.scrollTop / d.clientHeight) + s.arah, akhir = Math.round(had / d.clientHeight);
        if (n < 0 || n > akhir) { s.arah = -s.arah; n += 2 * s.arah; }
        w.scrollTo({ top: n * d.clientHeight, behavior: 'smooth' }); s.henti = t + 1700; return;
      }
      s.y += s.arah * dt * .16;
      if (s.y >= had || s.y <= 0) { s.y = Math.max(0, Math.min(had, s.y)); s.arah = s.y > 0 ? -1 : 1; s.henti = t + 1100; }
      w.scrollTo(0, s.y);
    });
    requestAnimationFrame(gerak);
  });

  root.onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.closest('.cs-k'), s = S[[].indexOf.call(root.children, k)];
    if (b.getAttribute('data-a') === 'cuba') {
      s.cuba = !s.cuba; k.classList.toggle('cuba', s.cuba); b.setAttribute('aria-pressed', String(s.cuba)); b.textContent = s.cuba ? '↺ Auto' : '✋ Cuba';
      s.f.tabIndex = s.cuba ? 0 : -1; if (!s.cuba) s.y = s.f.contentWindow.scrollY; return;
    }
    var asal = '📋 Salin', siap = function (m) { b.textContent = m; setTimeout(function () { b.textContent = asal; }, 1500); };
    fetch('corak-skrol/' + k.id.slice(3) + '.html').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (x) { return navigator.clipboard.writeText(x); }).then(function () { siap('Disalin ✓'); }, function () { siap('Gagal'); });
  };
})();
