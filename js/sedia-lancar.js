/* sedia-lancar.html: 20 perkara sebelum laman dilancarkan. Tanda disimpan dalam pelayar ini (localStorage). */
(function () {
  // [kumpulan, tajuk, kenapa, cara uji, kod]
  var S = [
    ['Kesan pertama', 'Halaman 404 sendiri', 'Pautan rosak tetap berlaku. Beri jalan pulang, bukan skrin putih pelayan.', 'Buka domain-anda/tiada-halaman-ini.', '# .htaccess (cPanel)\nErrorDocument 404 /404.html'],
    ['Kesan pertama', 'Butang utama nampak tanpa skrol', 'Pelawat patut tahu apa yang perlu dibuat dalam beberapa saat pertama.', 'Buka di telefon. Butang nampak tanpa skrol?', '<h1>Kek hari jadi, siap esok</h1>\n<p>Tempah sebelum 3 petang.</p>\n<a class="btn" href="/tempah">Tempah sekarang</a>'],
    ['Carian & kongsi', 'Tajuk (title) unik setiap halaman', 'Ini teks yang dipapar dalam hasil Google dan tab pelayar.', 'Buka semua halaman dalam tab. Boleh bezakan?', '<title>Tempah kek hari jadi | Kedai Contoh</title>'],
    ['Carian & kongsi', 'Penerangan (meta description) setiap halaman', 'Membantu orang memilih pautan anda. Google boleh memilih teks lain, tetapi beri yang terbaik.', 'Lihat sumber halaman, cari "description".', '<meta name="description" content="Kek dibuat setiap pagi. Tempah sebelum 3 petang, ambil esok.">'],
    ['Carian & kongsi', 'Gambar Open Graph', 'Pautan di WhatsApp dan Facebook muncul dengan gambar, bukan kotak kosong.', 'Hantar pautan kepada diri sendiri di WhatsApp.', '<meta property="og:title" content="Kedai Contoh">\n<meta property="og:image" content="https://contoh.test/og.jpg"> <!-- 1200 x 630, URL penuh -->\n<meta property="og:url" content="https://contoh.test/">'],
    ['Carian & kongsi', 'Favicon sendiri', 'Ikon lalai rangka kerja menunjukkan laman belum siap.', 'Lihat tab pelayar dan tanda buku telefon.', '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png"> <!-- 180 x 180 -->'],
    ['Carian & kongsi', 'robots.txt betul', 'Satu baris yang salah boleh menyekat seluruh laman daripada Google. Fail ini bukan kawalan keselamatan: jangan senaraikan halaman rahsia.', 'Buka domain-anda/robots.txt. Pastikan tiada "Disallow: /".', 'User-agent: *\nDisallow: /admin/\n\nSitemap: https://contoh.test/sitemap.xml'],
    ['Carian & kongsi', 'Peta laman XML', 'Memberitahu enjin carian halaman yang wujud, terutama laman baharu.', 'Hantar di Google Search Console.', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://contoh.test/</loc></url>\n  <url><loc>https://contoh.test/tempah</loc></url>\n</urlset>'],
    ['Telefon & akses', 'Teks alt pada gambar bermakna', 'Dibaca oleh pembaca skrin dan dipapar jika gambar gagal. Gambar hiasan guna alt kosong.', 'Matikan gambar. Masih faham?', '<img src="kek.jpg" alt="Kek coklat dua tingkat dengan strawberi">\n<img src="corak.svg" alt=""> <!-- hiasan -->'],
    ['Telefon & akses', 'Responsif di telefon', 'Uji di telefon sebenar, bukan hanya mengecilkan tetingkap.', 'Cuba lebar 360px. Tiada skrol ke tepi?', '<meta name="viewport" content="width=device-width, initial-scale=1">\n\n.grid { display: grid; gap: 16px;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); }'],
    ['Telefon & akses', 'Butang melekat di telefon (jika sesuai)', 'Berguna untuk tempah atau beli. Jangan guna jika ia menutup kandungan atau borang.', 'Skrol ke bawah sekali. Footer masih boleh dibaca?', '@media (max-width: 640px) {\n  .cta { position: sticky; bottom: 0; padding: 12px;\n         padding-bottom: calc(12px + env(safe-area-inset-bottom)); }\n}'],
    ['Borang & maklum balas', 'Keadaan memuat', 'Tanpa tanda, pengguna menekan dua kali dan menghantar dua pesanan.', 'Perlahankan rangkaian dalam DevTools (Slow 4G), tekan butang.', 'btn.disabled = true; btn.textContent = "Menghantar…";\ntry { await hantar(); }\nfinally { btn.disabled = false; btn.textContent = "Hantar"; }'],
    ['Borang & maklum balas', 'Semakan borang dan mesej ralat', 'Beritahu apa yang salah dan cara betulkan, di sebelah medan itu. Semak semula di pelayan.', 'Hantar borang kosong, dan emel tanpa @.', '<label for="emel">Emel</label>\n<input id="emel" type="email" required aria-describedby="emel-ralat">\n<p id="emel-ralat" role="alert"></p>\n\n// PHP: sentiasa semak semula di pelayan\nif (!filter_var($emel, FILTER_VALIDATE_EMAIL)) $ralat = "Emel tidak sah.";'],
    ['Borang & maklum balas', 'Halaman terima kasih', 'Mengesahkan borang diterima, dan menghalang penghantaran semula apabila halaman dimuat semula.', 'Hantar borang, kemudian tekan refresh.', '// PHP: selepas simpan, alih ke halaman lain\nheader("Location: /terima-kasih", true, 303);\nexit;'],
    ['Undang-undang & percaya', 'Notis privasi', 'Jika anda mengumpul nama, emel atau telefon. Di Malaysia, notis PDPA perlu dalam Bahasa Malaysia dan Inggeris.', 'Pautan ada di footer dan di sebelah borang?', 'Nyatakan: data yang dikumpul, tujuan, dikongsi dengan siapa,\ncara minta akses atau pembetulan, dan cara menghubungi anda.\n\nContoh: templates/dok-pdpa-terma.html dalam katalog ini.'],
    ['Undang-undang & percaya', 'Terma perkhidmatan', 'Penting jika anda menjual, menerima tempahan atau membuka akaun: harga, pulangan, pembatalan.', 'Boleh pelanggan cari polisi pulangan dalam 10 saat?', 'Nyatakan: apa yang dijual, harga dan bayaran,\npembatalan dan pulangan, had tanggungjawab, undang-undang terpakai.'],
    ['Undang-undang & percaya', 'Persetujuan kuki (jika perlu)', 'Perlu jika anda guna kuki penjejakan atau iklan dan pelawat anda dilindungi undang-undang yang mewajibkannya, seperti EU. Muatkan skrip selepas pengguna setuju.', 'Tolak kuki, kemudian semak tab Application: tiada kuki penjejak?', 'if (localStorage.getItem("kuki") === "ya") muatAnalitik();\nbtnSetuju.onclick = () => {\n  localStorage.setItem("kuki", "ya"); muatAnalitik();\n};'],
    ['Undang-undang & percaya', 'Analitik dipasang betul', 'Tanpa data, anda hanya meneka. Rekod tindakan penting, bukan lawatan sahaja.', 'Buka laman, lihat laporan masa nyata.', '// Contoh GA4: rekod tempahan selesai\ngtag("event", "generate_lead", { borang: "tempah" });'],
    ['Undang-undang & percaya', 'Maklumat hubungan sebenar', 'Alamat, telefon dan emel yang berfungsi membuat orang percaya.', 'Telefon dan emel sendiri daripada pautan itu.', '<a href="tel:+60123456789">012-345 6789</a>\n<a href="mailto:hai@contoh.test">hai@contoh.test</a>'],
    ['Telefon & akses', 'Pengendalian ralat dan kebolehcapaian', 'Apabila sesuatu gagal, pengguna perlu tahu. Dan semua orang perlu boleh guna laman anda dengan papan kekunci.', 'Guna laman dengan Tab dan Enter sahaja. Matikan internet dan tekan butang.', '; php.ini (pelayan sebenar)\ndisplay_errors = Off\nlog_errors = On\n\n/* CSS */\n:focus-visible { outline: 2px solid; outline-offset: 3px; }']
  ];
  var KEY = 'sedia-lancar', siap = {}, root = document.getElementById('senarai20');
  try { siap = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* tiada storan */ }
  var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var kum = S.reduce(function (a, s) { if (a.indexOf(s[0]) < 0) a.push(s[0]); return a; }, []);
  root.innerHTML = kum.map(function (k) {
    return '<h3 class="sl-g">' + esc(k) + ' <small></small></h3><ul class="sl-l" data-g="' + esc(k) + '">' + S.map(function (s, i) {
      return s[0] !== k ? '' : '<li data-i="' + i + '"><div class="sl-r"><input type="checkbox" id="sl' + i + '"' + (siap[i] ? ' checked' : '') + '><label for="sl' + i + '"><i>' + (i + 1) + '</i>' + esc(s[1]) + '</label></div>' +
        '<details><summary>Kenapa, cara dan kod</summary><p>' + esc(s[2]) + '</p><p><b>Uji:</b> ' + esc(s[3]) + '</p><div class="sl-c"><pre tabindex="0"><code>' + esc(s[4]) + '</code></pre><button type="button">Salin</button></div></details></li>';
    }).join('') + '</ul>';
  }).join('');
  function kira() {
    var n = S.filter(function (_, i) { return siap[i]; }).length;
    document.getElementById('sl-n').textContent = n === S.length ? 'Semua ' + n + ' siap. Laman anda sedia dilancarkan 🎉' : n + ' daripada ' + S.length + ' siap';
    document.querySelector('#sl-b i').style.transform = 'scaleX(' + n / S.length + ')';
    [].forEach.call(root.querySelectorAll('.sl-l'), function (u) { var c = u.querySelectorAll('input'); u.previousElementSibling.querySelector('small').textContent = [].filter.call(c, function (x) { return x.checked; }).length + '/' + c.length; });
    try { localStorage.setItem(KEY, JSON.stringify(siap)); } catch (e) { /* tiada storan */ }
  }
  root.onchange = function (e) { if (e.target.type !== 'checkbox') return; var i = e.target.closest('li').getAttribute('data-i'); if (e.target.checked) siap[i] = 1; else delete siap[i]; kira(); };
  function salin(b, t) { var a = b.textContent, tamat = function (m) { b.textContent = m; setTimeout(function () { b.textContent = a; }, 1400); }; try { navigator.clipboard.writeText(t).then(function () { tamat('Disalin ✓'); }, function () { tamat('Gagal'); }); } catch (x) { tamat('Gagal'); } }
  root.onclick = function (e) { var b = e.target.closest('.sl-c button'); if (b) salin(b, b.parentNode.querySelector('code').textContent); };
  document.getElementById('sl-p').onclick = function () {
    var baki = S.map(function (s, i) { return siap[i] ? '' : '- ' + s[1] + ' (uji: ' + s[3] + ')'; }).filter(Boolean);
    salin(this, baki.length ? 'Semak laman saya dan lengkapkan perkara berikut. Betulkan satu demi satu, uji, dan beritahu apa yang diubah:\n' + baki.join('\n') : 'Semua 20 perkara sudah siap.');
  };
  document.getElementById('sl-r').onclick = function () { siap = {}; [].forEach.call(root.querySelectorAll('input'), function (x) { x.checked = false; }); kira(); };
  document.getElementById('sl-x').onclick = function () { print(); };
  kira();
})();
