/* butiran-ui.html: 9 butiran UI, togol Biasa / Kemas (kelas .kemas pada kad). */
(function () {
  var ik = function (p, w, isi) { return '<svg viewBox="0 0 24 24" fill="' + (isi ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
  var RUMAH = '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', CARI = '<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>', LOCENG = '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>', ORANG = '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7z"/>';
  var ikon = function (w, isi) { return ik(RUMAH, w[0]) + ik(CARI, w[1]) + ik(LOCENG, w[2], isi) + ik(ORANG, w[3], isi); };
  // [nama, demo HTML, label biasa, label kemas, kenapa, kod biasa, kod kemas]
  var B = [
    ['Sudut sepusat', '<div class="d-sudut"><i></i></div>', 'dalam 32px', 'dalam 14px', 'Sudut dalam = sudut luar tolak jarak. Jika kedua-duanya sama, celah di penjuru nampak tebal.', '.luar  { border-radius: 32px; padding: 18px; }\n.dalam { border-radius: 32px; }', '.luar  { --r: 32px; --p: 18px;\n         border-radius: var(--r); padding: var(--p); }\n.dalam { border-radius: calc(var(--r) - var(--p)); }'],
    ['Pusat optik', '<div class="d-main"><svg viewBox="0 0 24 24"><path d="M5 3l16 9-16 9z" fill="currentColor"/></svg></div>', 'pusat kotak', 'anjak 8%', 'Berat segi tiga berada di sebelah kiri. Pusat matematik nampak senget, jadi anjakkan sedikit ke kanan.', '.main { display: grid; place-items: center; }', '.main { display: grid; place-items: center; }\n.main svg { translate: 8% 0; }'],
    ['Digit sejajar', '<div class="d-digit"><b>1,181</b><b>1,111</b><b>8,808</b></div>', 'lebar berbeza', 'lebar sama', 'Dalam jadual dan jam, setiap digit patut sama lebar supaya lajur lurus dan angka tidak bergoyang.', 'td { text-align: right; }', 'td { text-align: right;\n     font-variant-numeric: tabular-nums; }'],
    ['Teks seimbang', '<p class="d-teks">Bina laman yang tenang, mudah dan jelas</p>', '1 perkataan tertinggal', 'baris seimbang', 'Satu perkataan yang tertinggal di baris akhir nampak seperti tersilap.', 'h2 { max-width: 12em; }', 'h2 { max-width: 12em; text-wrap: balance; }\np  { text-wrap: pretty; }'],
    ['Garis halus', '<div class="d-garis"><i></i><span><u></u><u></u></span></div>', 'pepejal · 1 bayang', '8% · 2 bayang', 'Garis gelap dan bayang tebal bersaing dengan isi. Garis lut sinar dengan dua bayang lembut nampak lebih asli.', '.kad { border: 2px solid #444;\n       box-shadow: 0 10px 24px #0006; }', '.kad { border: 1px solid rgb(0 0 0 / .08);\n       box-shadow: 0 1px 2px  rgb(0 0 0 / .06),\n                   0 8px 24px rgb(0 0 0 / .08); }'],
    ['Garisan ikon', '<div class="d-ikon"><div class="a">' + ikon([1, 3.2, 1, 1], 1) + '</div><div class="b">' + ikon([1.75, 1.75, 1.75, 1.75]) + '</div></div>', '1 · 3.2 · isi', '1.75 semua', 'Ambil ikon daripada satu set sahaja, dengan tebal garisan yang sama.', '<!-- campuran beberapa set -->\n<svg stroke-width="1">…\n<svg stroke-width="3.2">…\n<svg fill="currentColor">…', '.ikon { fill: none; stroke: currentColor;\n        stroke-width: 1.75;\n        width: 20px; height: 20px; }'],
    ['Keadaan kosong', '<div class="d-kosong"><div class="a">Tiada data</div><div class="b"><b>Belum ada projek</b><small>Projek anda akan muncul di sini.</small><em>+ Projek baharu</em></div></div>', 'jalan mati', 'langkah seterusnya', 'Terangkan apa yang sepatutnya ada, dan beri satu butang untuk bermula.', '<p>Tiada data</p>', '<h3>Belum ada projek</h3>\n<p>Projek anda akan muncul di sini.</p>\n<a class="btn" href="/projek/baharu">+ Projek baharu</a>'],
    ['Tindakan utama', '<div class="d-aksi"><b>Terbitkan projek?</b><div><em class="x">Batal</em><em>Terbit</em></div></div>', '2 utama', '1 utama', 'Dua butang berwarna sama membuat pengguna berhenti berfikir. Hanya satu patut menonjol.', '<button class="utama">Batal</button>\n<button class="utama">Terbit</button>', '<button class="biasa">Batal</button>\n<button class="utama">Terbit</button>'],
    ['Fokus kelihatan', '<div class="d-fokus"><label>Emel</label><span>aina@contoh.test</span><div><em class="x">Batal</em><em class="f">Simpan</em></div></div>', 'cincin: tiada', 'cincin: 2px', 'Pengguna papan kekunci perlu nampak di mana mereka berada. Tekan Tab pada laman anda untuk menguji.', '*:focus { outline: none; }  /* jangan */', ':focus-visible {\n  outline: 2px solid #c2410c;\n  outline-offset: 3px;\n}']
  ];
  var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }, g = document.getElementById('bu');
  g.innerHTML = B.map(function (b, i) {
    return '<article class="bu-k" data-i="' + i + '"><h3>' + b[0] + '</h3><div class="bu-d" aria-hidden="true">' + b[1] + '</div>' +
      '<div class="bu-l"><span></span><button type="button" data-a="tukar" aria-pressed="false">Tukar</button></div><p>' + b[4] + '</p>' +
      '<div class="bu-c"><pre tabindex="0"><code></code></pre><button type="button" data-a="salin" aria-label="Salin kod ' + b[0] + '">Salin</button></div></article>';
  }).join('');
  var K = [].slice.call(g.children), T = [].slice.call(document.querySelectorAll('#bu-t button'));
  function set(k, on) {
    var b = B[+k.getAttribute('data-i')]; k.classList.toggle('kemas', on);
    k.querySelector('.bu-l span').textContent = (on ? '✓ ' : '✗ ') + b[on ? 3 : 2];
    k.querySelector('[data-a=tukar]').setAttribute('aria-pressed', String(on)); k.querySelector('code').innerHTML = esc(b[on ? 6 : 5]);
    var n = K.filter(function (x) { return x.classList.contains('kemas'); }).length;
    T[0].setAttribute('aria-pressed', String(n === 0)); T[1].setAttribute('aria-pressed', String(n === K.length));
  }
  K.forEach(function (k) { set(k, false); });
  T.forEach(function (t, i) { t.onclick = function () { K.forEach(function (k) { set(k, i === 1); }); }; });
  g.onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; var k = b.closest('.bu-k');
    if (b.getAttribute('data-a') === 'tukar') return set(k, !k.classList.contains('kemas'));
    var siap = function (m) { b.textContent = m; setTimeout(function () { b.textContent = 'Salin'; }, 1400); };
    try { navigator.clipboard.writeText(k.querySelector('code').textContent).then(function () { siap('Disalin ✓'); }, function () { siap('Gagal'); }); } catch (x) { siap('Gagal'); }
  };
})();
