/* skrin-memuat.html: 10 skrin memuat. Setiap satu fail berdiri sendiri dalam skrin-memuat/<id>.html. */
(function () {
  var C = [
    ['rangka', 'Rangka (skeleton)', 'Senarai, suapan dan kad. Pilihan pertama untuk kebanyakan halaman kerana kandungan tidak melompat apabila tiba.'],
    ['cincin', 'Cincin kemajuan', 'Muat naik fail atau jana laporan, apabila peratus sebenar diketahui.'],
    ['air', 'Isian air', 'Persediaan kali pertama atau muat turun. Lebih ceria daripada bar biasa.'],
    ['titik', 'Gelombang titik', 'Sembang dan jawapan AI, apabila masa menunggu tidak diketahui.'],
    ['gumpal', 'Gumpalan', 'Menjana gambar atau idea. Tiada peratus, jadi tulis apa yang sedang dibuat.'],
    ['permainan', 'Permainan kecil', 'Menunggu lebih 10 saat, seperti memproses video. Jangan paksa keluar apabila siap; beri butang.'],
    ['roket', 'Roket', 'Terbitkan laman atau hantar kempen. Sesuai untuk detik yang patut diraikan.'],
    ['teks', 'Teks berselerak', 'Log masuk ke alat teknikal atau laman bertema terminal.'],
    ['orbit', 'Orbit', 'Selaraskan beberapa peranti atau sumber data.'],
    ['tirai', 'Tirai dibuka', 'Bukaan aplikasi atau papan pemuka. Sekali sahaja setiap sesi, bukan setiap halaman.']
  ];
  var kini = 0, $ = function (i) { return document.getElementById(i); }, f = $('sm-f'), L = $('sm-l');
  L.innerHTML = C.map(function (c, i) { return '<button type="button" data-i="' + i + '" aria-pressed="false"><small>' + ('0' + (i + 1)).slice(-2) + '</small>' + c[1] + '</button>'; }).join('');
  var fail = function () { return 'skrin-memuat/' + C[kini][0] + '.html'; };
  function pilih(i) {
    kini = (i + C.length) % C.length; f.src = fail(); f.title = 'Pratonton ' + C[kini][1];
    [].forEach.call(L.children, function (b, k) { b.setAttribute('aria-pressed', String(k === kini)); });
    var b = L.children[kini]; L.scrollTo({ left: b.offsetLeft - L.offsetLeft - (L.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
    $('sm-n').textContent = C[kini][1]; $('sm-d').textContent = C[kini][2]; $('sm-o').href = fail();
  }
  L.onclick = function (e) { var b = e.target.closest('button'); if (b) pilih(+b.getAttribute('data-i')); };
  $('sm-u').onclick = function () { f.src = fail(); };
  $('sm-s').onclick = function () { pilih(kini + 1); };
  $('sm-c').onclick = function () {
    var b = this, siap = function (m) { b.textContent = m; setTimeout(function () { b.textContent = 'Salin kod'; }, 1400); };
    fetch(fail()).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) { return navigator.clipboard.writeText(t); }).then(function () { siap('Disalin ✓'); }, function () { siap('Gagal'); });
  };
  pilih(0);
})();
