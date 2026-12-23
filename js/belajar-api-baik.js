/* 8 Peraturan API: demo simulasi (tiada rangkaian). Setiap demo: pilihan -> slip permintaan bergerak App -> API -> Server -> balik. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, TEMPO = 1100;
  var esc = function (s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
  var tidur = function (ms) { return new Promise(function (r) { setTimeout(r, RM ? 30 : ms); }); };
  var J = JSON.stringify;
  var IK = {
    app: '<circle cx="24" cy="15" r="9"/><path d="M8 44c0-11 7-17 16-17s16 6 16 17z"/><path class="mk" d="M20.500 14v1M27.500 14v1M20 18.500c2 2.500 6 2.500 8 0"/>',
    api: '<circle cx="21" cy="15" r="9"/><path d="M6 44c0-11 6-17 15-17s15 6 15 17z"/><path d="M29 33l7-7 2.500 2.500-7 8z"/><path d="M31 23h16v3H31z"/><path d="M33.500 22c0-4 2.500-6 5.500-6s5.500 2 5.500 6z"/><path class="mk" d="M17.500 14v1M24.500 14v1M17 18.500c2 2.500 6 2.500 8 0M17 31l4 3 4-3v6l-4-3-4 3z"/>',
    server: '<path d="M12 20a7 7 0 0 1 2-13.500 11 11 0 0 1 20 0A7 7 0 0 1 36 20v5H12z"/><path d="M9 29h30v15H9z"/><path class="mk" d="M15 34h8M15 39h8M32 36.500v.5"/>'
  };
  var orang = function (k, n) { return '<div class="ak-o ak-' + k + '"><svg viewBox="0 0 48 46" aria-hidden="true">' + IK[k] + '</svg><b>' + n + '</b></div>'; };
  var pentas = function (a, b, c) { return '<div class="ak-p"><div class="ak-t"></div>' + orang('app', a) + orang('api', b) + orang('server', c) + '<div class="ak-s" hidden></div></div>'; };
  /* gerak slip ke kedudukan (%): 0 app, 50 api, 100 server */
  var letak = function (s, x) { s.style.left = 'calc(' + x + '% + ' + (50 - x) * 1.1 + 'px)'; };
  function gerak(s, dari, hingga) { s.style.transition = 'none'; letak(s, dari); s.hidden = false; void s.offsetWidth; s.style.transition = RM ? 'none' : 'left ' + TEMPO + 'ms cubic-bezier(.45,.05,.3,1)'; letak(s, hingga); return tidur(TEMPO + 150); }
  function sinar(P, k) { $$('.ak-o', P).forEach(function (o) { o.classList.toggle('on', o.classList.contains('ak-' + k)); }); }

  /* ---- 0. kartun restoran ---- */
  (function () {
    var el = $('#ak-0'), L = [['app', 'Pelanggan (app) mahu nasi lemak.', 'Nasi lemak 1', 0, 50], ['api', 'Pelayan (API) bawa pesanan ke dapur.', 'Nasi lemak 1', 50, 100], ['server', 'Dapur (server) masak.', '', 100, 100], ['api', 'Pelayan bawa hidangan balik.', '🍛', 100, 0], ['app', 'Pelanggan tidak perlu masuk dapur. Itulah API.', '', 0, 0]];
    el.innerHTML = pentas('Pelanggan = app', 'Pelayan = API', 'Dapur = server') + '<p class="ak-n" aria-live="polite">Tekan butang untuk buat pesanan.</p><button type="button" class="bt ak-h">Buat pesanan</button>';
    var P = $('.ak-p', el), s = $('.ak-s', el), n = $('.ak-n', el), b = $('.ak-h', el);
    b.onclick = async function () {
      b.disabled = true;
      for (var i = 0; i < L.length; i++) { var x = L[i]; sinar(P, x[0]); n.textContent = x[1]; s.textContent = x[2]; if (x[2]) await gerak(s, x[3], x[4]); else s.hidden = true; await tidur(x[2] ? 700 : 1700); }
      sinar(P, ''); b.disabled = false; b.textContent = 'Pesan sekali lagi';
    };
  })();

  /* ---- data contoh ---- */
  var RMs = function (s) { return 'RM' + (s / 100).toFixed(2); };
  var baris = function (a, sorot, kosong) { return '<ul class="ak-l">' + a.map(function (x) { return '<li' + (sorot && sorot(x) ? ' class="y"' : '') + '>' + x.t + '</li>'; }).join('') + '</ul>' + (a.length ? '' : '<p>' + kosong + '</p>'); };
  var BJ = [['Baju', 10, '5 Jan', 1], ['Topi', 8, '9 Jan', 2], ['Kasut', 10, '2 Feb', 3], ['Stokin', 6, '11 Feb', 4], ['Jaket', 10, '1 Mac', 5]];

  /* Setiap peraturan: pilih (cip), mula() keadaan, jalan(keadaan, pilihan) -> {q, b, st, r, n, henti}, papar(keadaan) */
  var D = {
    1: {
      pilih: [['buat', 'Buat'], ['baca', 'Baca'], ['ubah', 'Kemas kini'], ['padam', 'Padam']], tajuk: 'Produk dalam server',
      mula: function () { return { p: [{ id: 41, n: 'Baju' }, { id: 42, n: 'Topi' }], id: 42 }; },
      jalan: function (k, p) {
        var i = k.p.findIndex(function (x) { return x.id === 42; }), T = { q: '', st: 404, r: { ralat: 'Produk tiada' }, n: 'Produk 42 sudah dipadam. Tekan Buat untuk tambah yang baharu.' };
        if (p === 'buat') { k.id++; k.p.push({ id: k.id, n: 'Beg' }); k.y = k.id; return { q: 'POST /produk', b: { nama: 'Beg' }, st: 201, r: { id: k.id, nama: 'Beg' }, n: 'POST pada senarai bermaksud buat baharu.' }; }
        var q = { baca: 'GET', ubah: 'PUT', padam: 'DELETE' }[p] + ' /produk/42', b = p === 'ubah' ? { nama: 'Topi merah' } : null; k.y = 42;
        if (i < 0) { T.q = q; T.b = b; return T; }
        if (p === 'baca') return { q: q, st: 200, r: { id: 42, nama: k.p[i].n }, n: 'GET hanya membaca. Data tidak berubah.' };
        if (p === 'ubah') { k.p[i].n = 'Topi merah'; return { q: q, b: b, st: 200, r: { id: 42, nama: 'Topi merah' }, n: 'URL sama, tindakan lain: PUT mengemas kini.' }; }
        k.p.splice(i, 1); return { q: q, st: 204, r: null, n: 'DELETE memadam. 204 bermaksud berjaya, tiada isi.' };
      },
      papar: function (k) { return baris(k.p.map(function (x) { return { t: x.id + ' · ' + x.n, id: x.id }; }), function (x) { return x.id === k.y; }, 'Tiada produk.'); }
    },
    2: {
      pilih: [['ada', 'Dengan kunci'], ['tiada', 'Tanpa kunci']], tajuk: 'Duit yang ditolak', lagi: 'Hantar permintaan',
      mula: function (p) { return { b: [], p: p }; },
      jalan: function (k, p) {
        var u = k.b.length > 0; if (p === 'ada' && u) return { q: 'POST /bayaran', h: 'Idempotency-Key: bayar-0001', b: { jumlah_sen: 2500 }, st: 200, r: { bayaran: 1, ulangan: true }, n: 'Kunci sama pernah dilihat. Server beri jawapan lama, duit tidak ditolak lagi.' };
        k.b.push(1); return { q: 'POST /bayaran', h: p === 'ada' ? 'Idempotency-Key: bayar-0001' : '', b: { jumlah_sen: 2500 }, st: 201, r: { bayaran: k.b.length, ulangan: false }, buruk: u, n: u ? 'Tiada kunci, jadi server sangka ini bayaran baharu. Pelanggan kena bayar dua kali!' : 'Bayaran pertama berjaya. Tekan sekali lagi, seolah-olah butang Bayar tertekan dua kali.' };
      },
      papar: function (k) { return baris(k.b.map(function (_, i) { return { t: 'Bayaran ' + (i + 1) + ' · RM25.00', i: i }; }), function (x) { return x.i === 0; }, 'Belum ada bayaran.') + '<p class="ak-j">' + RMs(k.b.length * 2500) + '</p>'; }
    },
    3: {
      pilih: [['offset', 'Offset'], ['cursor', 'Cursor']], tajuk: 'Senarai, yang terbaharu di atas', extra: 'Tambah barang baharu',
      mula: function (p) { return { d: [9, 8, 7, 6, 5, 4, 3, 2, 1], l: 0, c: null, y: [], lama: [], p: p }; },
      tambah: function (k) { k.d.unshift(k.d[0] + 1); k.y = k.y.slice(); return 'Barang ' + k.d[0] + ' masuk di atas. Sekarang minta halaman seterusnya.'; },
      jalan: function (k, p) {
        var q, a, off = p === 'offset';
        if (off) { q = 'GET /barang?had=3&langkau=' + k.l; a = k.d.slice(k.l, k.l + 3); k.l += 3; }
        else { q = 'GET /barang?had=3' + (k.c ? '&selepas=' + k.c : ''); a = k.d.filter(function (x) { return !k.c || x < k.c; }).slice(0, 3); }
        var ulang = a.filter(function (x) { return k.lama.indexOf(x) > -1; }), akhir = !a.length; k.y = a; k.lama = k.lama.concat(a); if (a.length) k.c = a[a.length - 1];
        if (akhir) { k.l = 0; k.c = null; k.lama = []; }
        return { q: q, st: 200, r: { data: a, seterusnya: akhir ? null : off ? 'langkau=' + k.l : 'selepas=' + k.c }, buruk: ulang.length > 0, n: akhir ? 'Sudah habis. Permintaan berikutnya bermula semula.' : ulang.length ? 'Ada barang yang berulang, kerana kedudukan semua barang sudah beranjak.' : off ? 'Offset: langkau beberapa barang, kemudian ambil tiga.' : 'Cursor: ambil tiga selepas barang terakhir yang dilihat.' };
      },
      papar: function (k) { return '<ul class="ak-l ak-g">' + k.d.map(function (x) { return '<li' + (k.y.indexOf(x) > -1 ? ' class="y"' : '') + '>' + x + '</li>'; }).join('') + '</ul>'; }
    },
    4: {
      pilih: [['', 'Semua saiz'], ['saiz=10', 'Saiz 10']], pilih2: [['', 'Tidak disusun'], ['susun=-tarikh', 'Terbaharu dahulu'], ['susun=nama', 'Ikut nama']], tajuk: 'Barang yang dipulangkan',
      mula: function () { return { a: BJ, y: 0 }; },
      jalan: function (k, p, p2) {
        var a = BJ.filter(function (x) { return !p || x[1] === 10; }); if (p2 === 'susun=-tarikh') a = a.slice().sort(function (m, n) { return n[3] - m[3]; }); if (p2 === 'susun=nama') a = a.slice().sort(function (m, n) { return m[0] < n[0] ? -1 : 1; });
        k.a = a; k.y = 1; var s = [p, p2].filter(Boolean).join('&');
        return { q: 'GET /barang' + (s ? '?' + s : ''), st: 200, r: a.map(function (x) { return x[0]; }), n: s ? 'Server pulangkan yang diminta sahaja, jadi app lebih laju.' : 'Tanpa tapisan, app terima semuanya.' };
      },
      papar: function (k) { return baris(k.a.map(function (x) { return { t: x[0] + ' · saiz ' + x[1] + ' · ' + x[2] }; }), function () { return k.y; }); }
    },
    5: {
      pilih: [['/carts/123/items/321', 'Item dalam troli'], ['/carts/123/items/400', 'Item troli lain'], ['/users/7/carts/123/items/321/warna/2', 'Terlalu dalam']], tajuk: 'Troli dalam server',
      mula: function () { return { y: 0 }; },
      jalan: function (k, p) {
        if (p.length > 25) { k.y = 0; return { q: 'GET ' + p, st: 404, r: { ralat: 'Laluan tiada' }, buruk: 1, henti: 1, n: 'Terlalu panjang. Dua aras sudah cukup, kemudian guna /items/321 terus.' }; }
        if (p.slice(-3) === '400') { k.y = 400; return { q: 'GET ' + p, st: 404, r: { ralat: 'Item tiada dalam troli ini' }, n: 'Item 400 milik troli 200, jadi server menolak.' }; }
        k.y = 321; return { q: 'GET ' + p, st: 200, r: { id: 321, nama: 'Baju' }, n: 'Dibaca dari kiri: troli 123, kemudian item 321 di dalamnya.' };
      },
      papar: function (k) { return '<div class="ak-tr">' + [[123, [[321, 'Baju'], [322, 'Topi']]], [200, [[400, 'Beg']]]].map(function (t) { return '<div><b>Troli ' + t[0] + '</b>' + baris(t[1].map(function (i) { return { t: i[0] + ' · ' + i[1], id: i[0] }; }), function (x) { return x.id === k.y; }) + '</div>'; }).join('') + '</div>'; }
    },
    6: {
      pilih: [[1, '1 permintaan'], [8, '8 sekali gus']], tajuk: 'Had: 5 permintaan setiap 10 saat',
      mula: function () { return { t: [], tolak: 0 }; },
      jalan: function (k, p) {
        var n = +p, kini = Date.now(), lulus = 0; k.t = k.t.filter(function (x) { return kini - x < 10000; });
        for (var i = 0; i < n; i++) if (k.t.length < 5) { k.t.push(kini); lulus++; } k.tolak = n - lulus;
        var tunggu = Math.ceil((10000 - (kini - k.t[0])) / 1000);
        return { q: 'GET /barang' + (n > 1 ? '  × ' + n : ''), slip: n > 1 ? n + ' × GET' : '', st: k.tolak ? 429 : 200, h2: k.tolak ? 'Retry-After: ' + tunggu : '', r: k.tolak ? { ralat: 'Terlalu banyak permintaan' } : { baki: 5 - k.t.length }, henti: !lulus, n: k.tolak ? 'Lebih had, jadi yang selebihnya ditolak. Server kekal laju untuk pengguna lain. Tunggu 10 saat.' : 'Masih dalam had.' };
      },
      papar: function (k) { var h = ''; for (var i = 0; i < 5; i++) h += '<i' + (i < k.t.length ? ' class="y"' : '') + '></i>'; return '<div class="ak-m">' + h + '</div><p>Lulus: <b>' + k.t.length + '</b> · Ditolak: <b>' + k.tolak + '</b></p>'; }
    },
    7: {
      pilih: [['v1', 'App lama (v1)'], ['v2', 'App baharu (v2)'], ['x', 'Ubah v1 terus']], tajuk: 'Skrin app',
      mula: function () { return { t: 'Tiada data lagi.' }; },
      jalan: function (k, p) {
        if (p === 'v1') { k.t = 'Hai, Aina Rahman'; k.y = 1; return { q: 'GET /v1/users/7', st: 200, r: { name: 'Aina Rahman' }, n: 'App lama terus jalan walaupun v2 sudah keluar.' }; }
        if (p === 'v2') { k.t = 'Hai, Aina'; k.y = 1; return { q: 'GET /v2/users/7', st: 200, r: { first: 'Aina', last: 'Rahman' }, n: 'App baharu dapat bentuk baharu di alamat v2.' }; }
        k.t = 'Hai, undefined'; k.y = 0; return { q: 'GET /v1/users/7', st: 200, r: { first: 'Aina', last: 'Rahman' }, buruk: 1, n: 'Bentuk v1 ditukar tanpa versi baharu. App lama cari "name", tiada, lalu rosak.' };
      },
      papar: function (k) { return '<div class="ak-sk' + (k.y ? ' y' : '') + '">' + k.t + '</div>'; }
    },
    8: {
      pilih: [['http', 'Guna HTTP'], ['tiada', 'Tiada token'], ['saya', 'Pesanan sendiri'], ['orang', 'Pesanan orang lain']], tajuk: 'Tiga pintu',
      mula: function () { return { l: [0, 0, 0] }; },
      jalan: function (k, p) {
        var A = 'Authorization: Bearer ab12…';
        if (p === 'http') { k.l = [-1, 0, 0]; return { q: 'GET http://…/orders/1', st: 403, r: { ralat: 'Guna HTTPS' }, henti: 1, n: 'HTTP boleh dibaca orang di tengah jalan. Terima HTTPS sahaja.' }; }
        if (p === 'tiada') { k.l = [1, -1, 0]; return { q: 'GET /orders/1', st: 401, r: { ralat: 'Sila log masuk dahulu' }, henti: 1, n: '401: server tidak tahu siapa awak. Log masuk, kemudian cuba lagi.' }; }
        if (p === 'orang') { k.l = [1, 1, -1]; return { q: 'GET /orders/2', h: A, st: 403, r: { ralat: 'Ini bukan pesanan awak' }, n: '403: server kenal awak, tetapi awak tiada kebenaran. Log masuk semula tidak membantu.' }; }
        k.l = [1, 1, 1]; return { q: 'GET /orders/1', h: A, st: 200, r: { id: 1, barang: 'Baju' }, n: 'Lulus tiga pintu: HTTPS, token dan hak akses.' };
      },
      papar: function (k) { return '<ol class="ak-3">' + ['HTTPS', 'Token: siapa awak?', 'Hak: boleh awak buat ini?'].map(function (t, i) { return '<li class="' + (k.l[i] > 0 ? 'y' : k.l[i] < 0 ? 'x' : '') + '"><i>' + (k.l[i] > 0 ? '✓' : k.l[i] < 0 ? '✕' : i + 1) + '</i><span>' + t + '</span></li>'; }).join('') + '</ol>'; }
    }
  };
  var cip = function (n, a, nm, lb) { return '<div class="lab" role="radiogroup" aria-label="' + lb + '">' + a.map(function (x, i) { return '<label><input type="radio" name="' + nm + n + '" value="' + x[0] + '"' + (i ? '' : ' checked') + '>' + x[1] + '</label>'; }).join('') + '</div>'; };
  Object.keys(D).forEach(function (n) {
    var d = D[n], el = $('#ak-' + n); if (!el) return;
    el.innerHTML = cip(n, d.pilih, 'ak', 'Pilihan demo') + (d.pilih2 ? cip(n, d.pilih2, 'as', 'Susunan') : '') + pentas('App', 'API', 'Server') +
      '<div class="ak-b"><button type="button" class="bt ak-h">Hantar permintaan</button>' + (d.extra ? '<button type="button" class="bt g ak-x">' + d.extra + '</button>' : '') + '</div>' +
      '<div class="ak-k"><div><b>Permintaan</b><pre class="ak-q">Belum dihantar.</pre><b>Balasan <span class="ak-st" hidden></span></b><pre class="ak-r">Menunggu.</pre></div><div><b>' + d.tajuk + '</b><div class="ak-v"></div></div></div><p class="ak-n" aria-live="polite"></p>';
    var nilai = function (nm) { var x = $('input[name=' + nm + n + ']:checked', el); return x ? x.value : ''; };
    var k = d.mula(nilai('ak')), P = $('.ak-p', el), s = $('.ak-s', el), h = $('.ak-h', el), st = $('.ak-st', el), v = $('.ak-v', el), nt = $('.ak-n', el), run = 0;
    var bersih = function () { run++; k = d.mula(nilai('ak')); v.innerHTML = d.papar(k); s.hidden = true; st.hidden = true; $('.ak-q', el).textContent = 'Belum dihantar.'; $('.ak-r', el).textContent = 'Menunggu.'; nt.textContent = ''; h.disabled = false; sinar(P, ''); };
    v.innerHTML = d.papar(k);
    el.addEventListener('change', function () { if (n === '2' || n === '3') bersih(); });
    if (d.extra) $('.ak-x', el).onclick = function () { nt.textContent = d.tambah(k); v.innerHTML = d.papar(k); };
    h.onclick = async function () {
      var R = d.jalan(k, nilai('ak'), nilai('as')), saya = ++run, H = v.innerHTML, V = d.papar(k), hid = function () { return saya === run; };
      h.disabled = true; v.innerHTML = H; st.hidden = true; nt.textContent = ''; $('.ak-r', el).textContent = 'Menunggu.';
      $('.ak-q', el).textContent = R.q + (R.h ? '\n' + R.h : '') + (R.b ? '\n' + J(R.b) : '');
      s.className = 'ak-s'; s.textContent = R.slip || R.q.split(' ')[0]; sinar(P, 'app'); await gerak(s, 0, 50); if (!hid()) return;
      sinar(P, 'api'); await tidur(450); if (!hid()) return;
      if (!R.henti) { await gerak(s, 50, 100); if (!hid()) return; sinar(P, 'server'); await tidur(450); if (!hid()) return; }
      v.innerHTML = V; s.textContent = R.st; s.className = 'ak-s ' + (R.st < 400 && !R.buruk ? 'ok' : 'no'); await gerak(s, R.henti ? 50 : 100, 0); if (!hid()) return;
      sinar(P, 'app'); st.hidden = false; st.textContent = R.st; st.className = 'ak-st ' + (R.st < 400 ? 'ok' : 'no'); $('.ak-r', el).textContent = (R.h2 ? R.h2 + '\n' : '') + (R.r === null ? '(kosong)' : J(R.r)); nt.textContent = R.n; h.disabled = false;
    };
  });

  /* ---- kod PHP (js/api-php-data.js, dijana daripada fail yang diuji) ---- */
  var A = window.API_PHP;
  if (A) $$('[data-php]').forEach(function (d) {
    var x = d.dataset.php === 'mula' ? { f: 'mula.php', kod: A.mula } : A.item[+d.dataset.php - 1];
    d.innerHTML = '<summary>' + (d.dataset.php === 'mula' ? 'Fail asas mula.php (salin sekali sahaja)' : 'Kod PHP 8.2 + SQLite') + '</summary>' + (d.dataset.php === 'mula' ? '' : '<p>Simpan sebagai <code>' + x.f + '</code>, sebelah <a href="#mula">mula.php</a>.</p>') + '<pre class="code">' + esc(x.kod) + '<button type="button" class="copy">Salin</button></pre>' + (x.hasil ? '<p><b>Hasil sebenar bila dijalankan</b></p><pre class="code ak-hs">' + esc(x.hasil) + '</pre>' : '');
    var c = $('.copy', d); c.dataset.copy = x.kod + '\n';
  });
  $$('a[href="#mula"]').forEach(function (a) { a.addEventListener('click', function () { $('#mula').open = true; }); });

  BL.quiz($('#qz'), [
    ['URL mana paling jelas untuk baca produk 42?', ['GET /produk/42', 'GET /ambilProduk?no=42', 'POST /produk/baca/42', 'GET /doProduk'], 0, 'Kata nama dalam URL, tindakan daripada GET.'],
    ['Butang Bayar tertekan dua kali. Apa yang menghalang bayaran berganda?', ['Warna butang', 'Idempotency-Key yang sama', 'Pagination', 'Versi v2'], 1, 'Kunci sama bermaksud permintaan yang sama, jadi kesannya sekali.'],
    ['Senarai sentiasa bertambah di atas. Mana yang tidak mengulang barang?', ['Offset', 'Tiada had', 'Cursor', 'Susun ikut nama'], 2, 'Cursor bermula selepas barang terakhir yang dilihat.'],
    ['Apa maksud kod 429?', ['Belum log masuk', 'Terlalu banyak permintaan', 'Halaman tiada', 'Server rosak'], 1, 'Tunggu ikut Retry-After, kemudian cuba lagi.'],
    ['Aina sudah log masuk, tetapi buka pesanan Badrul. Kod apa?', ['401', '404 sahaja', '200', '403'], 3, '401: belum log masuk. 403: sudah dikenali, tetapi tiada kebenaran.'],
    ['Bila perlu keluarkan v2?', ['Setiap minggu', 'Bila bentuk jawapan berubah dan app lama akan rosak', 'Bila tukar warna laman', 'Tidak pernah'], 1, 'v1 terus jalan supaya app lama tidak rosak.']
  ], 'api8');
})();
