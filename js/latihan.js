/* Latihan kod dengan semakan automatik (JS, HTML, CSS, Regex). Semua berjalan dalam pelayar. */
(function () {
  'use strict';
  var J = function (id, t, a, fn, k, tests, h, s) { return { id: 'js-' + id, t: t, a: a, fn: fn, k: k, tests: tests, h: h, s: s }; };
  var EX = {
    js: [
      J('tambah', 'Tambah dua nombor', 'Tulis fungsi <code>tambah(a, b)</code> yang memulangkan jumlah a dan b.', 'tambah', 'function tambah(a, b) {\n  // tulis di sini\n}', [[[1, 2], 3], [[-5, 5], 0], [[2.5, 2.5], 5]], 'Guna kata kunci return dan tanda +.', 'function tambah(a, b) {\n  return a + b;\n}'),
      J('genap', 'Genap atau ganjil', 'Tulis <code>genapGanjil(n)</code>: pulangkan teks "genap" atau "ganjil".', 'genapGanjil', 'function genapGanjil(n) {\n  \n}', [[[4], 'genap'], [[7], 'ganjil'], [[0], 'genap']], 'Operator % memberi baki bahagi. n % 2 === 0 bermaksud genap.', 'function genapGanjil(n) {\n  return n % 2 === 0 ? "genap" : "ganjil";\n}'),
      J('jumlah', 'Jumlah tatasusunan', 'Tulis <code>jumlah(arr)</code> yang menambah semua nombor dalam tatasusunan.', 'jumlah', 'function jumlah(arr) {\n  \n}', [[[[1, 2, 3]], 6], [[[]], 0], [[[10, -4]], 6]], 'Mulakan dengan let j = 0, kemudian gelung dan tambah setiap nilai.', 'function jumlah(arr) {\n  let j = 0;\n  for (const n of arr) j += n;\n  return j;\n}'),
      J('terbesar', 'Nombor terbesar', 'Tulis <code>terbesar(arr)</code> yang memulangkan nombor paling besar. Jangan guna Math.max jika mahu cabaran.', 'terbesar', 'function terbesar(arr) {\n  \n}', [[[[3, 9, 2]], 9], [[[-1, -5, -3]], -1], [[[7]], 7]], 'Simpan nilai terbesar setakat ini, bandingkan dengan setiap item.', 'function terbesar(arr) {\n  let m = arr[0];\n  for (const n of arr) if (n > m) m = n;\n  return m;\n}'),
      J('terbalik', 'Terbalikkan teks', 'Tulis <code>terbalik(teks)</code>: "kod" menjadi "dok".', 'terbalik', 'function terbalik(teks) {\n  \n}', [[['kod'], 'dok'], [['a'], 'a'], [[''], '']], 'split(""), reverse(), join("") adalah satu cara.', 'function terbalik(teks) {\n  return teks.split("").reverse().join("");\n}'),
      J('vokal', 'Kira huruf vokal', 'Tulis <code>kiraVokal(teks)</code>: bilangan a, e, i, o, u (abaikan huruf besar/kecil).', 'kiraVokal', 'function kiraVokal(teks) {\n  \n}', [[['Belajar'], 3], [['rhythm'], 0], [['AEIOU'], 5]], 'Tukar ke huruf kecil dahulu, kemudian gelung dan semak includes.', 'function kiraVokal(teks) {\n  let n = 0;\n  for (const c of teks.toLowerCase()) if ("aeiou".includes(c)) n++;\n  return n;\n}'),
      J('fizz', 'FizzBuzz', 'Tulis <code>fizzbuzz(n)</code>: "FizzBuzz" jika boleh dibahagi 15, "Fizz" jika 3, "Buzz" jika 5, jika tidak pulangkan n sendiri.', 'fizzbuzz', 'function fizzbuzz(n) {\n  \n}', [[[3], 'Fizz'], [[5], 'Buzz'], [[15], 'FizzBuzz'], [[7], 7]], 'Semak 15 dahulu sebelum 3 dan 5.', 'function fizzbuzz(n) {\n  if (n % 15 === 0) return "FizzBuzz";\n  if (n % 3 === 0) return "Fizz";\n  if (n % 5 === 0) return "Buzz";\n  return n;\n}'),
      J('diskaun', 'Harga selepas diskaun', 'Tulis <code>hargaDiskaun(harga, peratus)</code>. Contoh: 200 dengan 10% menjadi 180.', 'hargaDiskaun', 'function hargaDiskaun(harga, peratus) {\n  \n}', [[[200, 10], 180], [[50, 0], 50], [[80, 25], 60]], 'harga - harga * peratus / 100', 'function hargaDiskaun(harga, peratus) {\n  return harga - harga * peratus / 100;\n}'),
      J('palindrom', 'Palindrom', 'Tulis <code>palindrom(teks)</code> yang memulangkan true jika teks sama bila dibaca terbalik (abaikan huruf besar/kecil).', 'palindrom', 'function palindrom(teks) {\n  \n}', [[['Kodok'], true], [['kod'], false], [['A'], true]], 'Tukar ke huruf kecil, terbalikkan, bandingkan dengan asal.', 'function palindrom(teks) {\n  const t = teks.toLowerCase();\n  return t === t.split("").reverse().join("");\n}'),
      J('genaparr', 'Tapis nombor genap', 'Tulis <code>tapisGenap(arr)</code> yang memulangkan tatasusunan baharu dengan nombor genap sahaja.', 'tapisGenap', 'function tapisGenap(arr) {\n  \n}', [[[[1, 2, 3, 4]], [2, 4]], [[[1, 3]], []], [[[8]], [8]]], 'Kaedah filter menerima fungsi yang memulangkan true/false.', 'function tapisGenap(arr) {\n  return arr.filter(n => n % 2 === 0);\n}'),
      J('perkataan', 'Kira perkataan', 'Tulis <code>kiraPerkataan(teks)</code>. Ruang berlebihan tidak dikira sebagai perkataan.', 'kiraPerkataan', 'function kiraPerkataan(teks) {\n  \n}', [[['saya suka kod'], 3], [['  hai   dunia '], 2], [[''], 0]], 'trim() kemudian split(/\\s+/). Jaga kes teks kosong.', 'function kiraPerkataan(teks) {\n  const t = teks.trim();\n  return t ? t.split(/\\s+/).length : 0;\n}'),
      J('dup', 'Buang pendua', 'Tulis <code>buangDuplikat(arr)</code>: pulangkan tatasusunan tanpa nilai berulang, susunan asal dikekalkan.', 'buangDuplikat', 'function buangDuplikat(arr) {\n  \n}', [[[[1, 2, 2, 3, 1]], [1, 2, 3]], [[['a', 'a']], ['a']], [[[]], []]], 'new Set(arr) membuang pendua; [...set] menukarnya kembali.', 'function buangDuplikat(arr) {\n  return [...new Set(arr)];\n}'),
      J('purata', 'Betulkan kod: purata', '<b>Betulkan kod ini.</b> Fungsi purata memberi NaN. Cari kesilapan dalam gelung.', 'purata', 'function purata(arr) {\n  let j = 0;\n  for (let i = 0; i <= arr.length; i++) {\n    j += arr[i];\n  }\n  return j / arr.length;\n}', [[[[2, 4, 6]], 4], [[[10]], 10], [[[1, 2]], 1.5]], 'Indeks tatasusunan bermula dari 0 dan berakhir pada length - 1. Lihat syarat i <= ...', 'function purata(arr) {\n  let j = 0;\n  for (let i = 0; i < arr.length; i++) {\n    j += arr[i];\n  }\n  return j / arr.length;\n}'),
      J('kategori', 'Betulkan kod: kategori umur', '<b>Betulkan kod ini.</b> Fungsi sepatutnya memulangkan "kanak-kanak" (di bawah 13), "remaja" (13 hingga 17) atau "dewasa".', 'kategori', 'function kategori(u) {\n  if (u = 13) return "kanak-kanak";\n  if (u < 18) return "remaja";\n  return "dewasa";\n}', [[[5], 'kanak-kanak'], [[13], 'remaja'], [[17], 'remaja'], [[30], 'dewasa']], '= ialah tugasan, bukan perbandingan. Dan 13 sendiri termasuk remaja.', 'function kategori(u) {\n  if (u < 13) return "kanak-kanak";\n  if (u < 18) return "remaja";\n  return "dewasa";\n}'),
      J('hingga', 'Betulkan kod: jumlah 1 hingga n', '<b>Betulkan kod ini.</b> <code>jumlahSehingga(5)</code> sepatutnya 15 (1+2+3+4+5).', 'jumlahSehingga', 'function jumlahSehingga(n) {\n  let j = 0;\n  for (let i = 1; i < n; i++) j += i;\n  return j;\n}', [[[5], 15], [[1], 1], [[10], 55]], 'n sendiri perlu dimasukkan. Lihat tanda perbandingan dalam gelung.', 'function jumlahSehingga(n) {\n  let j = 0;\n  for (let i = 1; i <= n; i++) j += i;\n  return j;\n}')
    ],
    html: [
      { id: 'h-tajuk', t: 'Tajuk dan perenggan', a: 'Tulis satu <code>&lt;h1&gt;</code> berteks "Selamat Datang" dan satu <code>&lt;p&gt;</code> perenggan.', k: '<!-- tulis di sini -->\n', c: [['Ada h1 "Selamat Datang"', function (d) { var e = d.querySelector('h1'); return !!e && e.textContent.trim() === 'Selamat Datang'; }], ['Ada perenggan p yang tidak kosong', function (d) { var e = d.querySelector('p'); return !!e && e.textContent.trim().length > 0; }]], h: 'Tag dibuka dan ditutup: <h1>teks</h1>.', s: '<h1>Selamat Datang</h1>\n<p>Ini laman pertama saya.</p>' },
      { id: 'h-senarai', t: 'Senarai bertitik', a: 'Buat senarai <code>&lt;ul&gt;</code> dengan tepat 3 item <code>&lt;li&gt;</code>.', k: '', c: [['Ada ul', function (d) { return !!d.querySelector('ul'); }], ['Ul ada 3 li', function (d) { return d.querySelectorAll('ul > li').length === 3; }]], h: 'li ditulis dalam ul.', s: '<ul>\n  <li>Satu</li>\n  <li>Dua</li>\n  <li>Tiga</li>\n</ul>' },
      { id: 'h-pautan', t: 'Pautan', a: 'Buat pautan <code>&lt;a&gt;</code> ke <code>https://contoh.com</code> dengan teks "Lawati".', k: '', c: [['Ada a dengan href betul', function (d) { var a = d.querySelector('a'); return !!a && a.getAttribute('href') === 'https://contoh.com'; }], ['Teks pautan "Lawati"', function (d) { var a = d.querySelector('a'); return !!a && a.textContent.trim() === 'Lawati'; }]], h: '<a href="...">teks</a>', s: '<a href="https://contoh.com">Lawati</a>' },
      { id: 'h-gambar', t: 'Gambar dengan teks alt', a: 'Letak <code>&lt;img&gt;</code> dengan <code>src</code> dan teks alternatif <code>alt</code> yang tidak kosong. Alt penting untuk pembaca skrin.', k: '', c: [['Ada img dengan src', function (d) { var i = d.querySelector('img'); return !!i && !!i.getAttribute('src'); }], ['Alt tidak kosong', function (d) { var i = d.querySelector('img'); return !!i && (i.getAttribute('alt') || '').trim().length > 0; }]], h: 'img tidak perlu tag penutup.', s: '<img src="kucing.jpg" alt="Kucing tidur di atas sofa">' },
      { id: 'h-borang', t: 'Borang e-mel', a: 'Buat <code>&lt;form&gt;</code> dengan <code>&lt;label&gt;</code>, satu <code>&lt;input type="email"&gt;</code> dan satu <code>&lt;button&gt;</code>.', k: '', c: [['Ada form', function (d) { return !!d.querySelector('form'); }], ['Ada label', function (d) { return !!d.querySelector('form label'); }], ['Ada input type email', function (d) { return !!d.querySelector('form input[type="email"]'); }], ['Ada button', function (d) { return !!d.querySelector('form button'); }]], h: 'Letak semua dalam satu form.', s: '<form>\n  <label>E-mel <input type="email"></label>\n  <button>Hantar</button>\n</form>' },
      { id: 'h-jadual', t: 'Jadual 2 kali 2', a: 'Buat <code>&lt;table&gt;</code> dengan satu baris pengepala (dua <code>&lt;th&gt;</code>) dan satu baris data (dua <code>&lt;td&gt;</code>).', k: '', c: [['Ada table', function (d) { return !!d.querySelector('table'); }], ['Ada 2 th', function (d) { return d.querySelectorAll('th').length === 2; }], ['Ada 2 td', function (d) { return d.querySelectorAll('td').length === 2; }]], h: 'tr = baris, th = tajuk lajur, td = sel data.', s: '<table>\n  <tr><th>Nama</th><th>Umur</th></tr>\n  <tr><td>Aina</td><td>12</td></tr>\n</table>' }
    ],
    css: [
      { id: 'c-warna', t: 'Warna tajuk', a: 'Jadikan <code>h1</code> berwarna merah.', html: '<h1>Tajuk</h1><p>Perenggan</p>', k: 'h1 {\n  \n}', c: [['h1 berwarna merah', function (d, w) { return w.getComputedStyle(d.querySelector('h1')).color === 'rgb(255, 0, 0)'; }]], h: 'Sifat color. Nilai: red.', s: 'h1 {\n  color: red;\n}' },
      { id: 'c-kad', t: 'Kad bersudut bulat', a: 'Untuk <code>.kad</code>: padding 20px dan sudut bulat (border-radius) 12px.', html: '<div class="kad">Saya ialah kad</div>', k: '.kad {\n  background: #eef;\n  \n}', c: [['padding 20px', function (d, w) { return w.getComputedStyle(d.querySelector('.kad')).paddingTop === '20px'; }], ['border-radius 12px', function (d, w) { return w.getComputedStyle(d.querySelector('.kad')).borderTopLeftRadius === '12px'; }]], h: 'padding: 20px; border-radius: 12px;', s: '.kad {\n  background: #eef;\n  padding: 20px;\n  border-radius: 12px;\n}' },
      { id: 'c-flex', t: 'Susun dengan flexbox', a: 'Untuk <code>.baris</code>: guna <code>display: flex</code>, <code>justify-content: center</code> dan jarak <code>gap: 16px</code>.', html: '<div class="baris"><span>A</span><span>B</span><span>C</span></div>', k: '.baris {\n  \n}', c: [['display flex', function (d, w) { return w.getComputedStyle(d.querySelector('.baris')).display === 'flex'; }], ['justify-content center', function (d, w) { return w.getComputedStyle(d.querySelector('.baris')).justifyContent === 'center'; }], ['gap 16px', function (d, w) { return w.getComputedStyle(d.querySelector('.baris')).columnGap === '16px'; }]], h: 'Tiga sifat dalam satu blok.', s: '.baris {\n  display: flex;\n  justify-content: center;\n  gap: 16px;\n}' },
      { id: 'c-butang', t: 'Reka butang', a: 'Untuk <code>.btn</code>: latar biru <code>#2563eb</code>, teks putih, padding 10px 20px.', html: '<button class="btn">Beli</button>', k: '.btn {\n  \n}', c: [['latar #2563eb', function (d, w) { return w.getComputedStyle(d.querySelector('.btn')).backgroundColor === 'rgb(37, 99, 235)'; }], ['teks putih', function (d, w) { return w.getComputedStyle(d.querySelector('.btn')).color === 'rgb(255, 255, 255)'; }], ['padding 10px 20px', function (d, w) { var s = w.getComputedStyle(d.querySelector('.btn')); return s.paddingTop === '10px' && s.paddingLeft === '20px'; }]], h: 'background-color, color, padding.', s: '.btn {\n  background: #2563eb;\n  color: #fff;\n  padding: 10px 20px;\n}' },
      { id: 'c-teks', t: 'Teks besar di tengah', a: 'Untuk <code>p.besar</code>: saiz teks 24px, penjajaran tengah dan huruf tebal.', html: '<p class="besar">Salam dunia</p>', k: '.besar {\n  \n}', c: [['font-size 24px', function (d, w) { return w.getComputedStyle(d.querySelector('.besar')).fontSize === '24px'; }], ['text-align center', function (d, w) { return w.getComputedStyle(d.querySelector('.besar')).textAlign === 'center'; }], ['font-weight tebal (700)', function (d, w) { return parseInt(w.getComputedStyle(d.querySelector('.besar')).fontWeight, 10) >= 700; }]], h: 'font-size, text-align, font-weight.', s: '.besar {\n  font-size: 24px;\n  text-align: center;\n  font-weight: bold;\n}' },
      { id: 'c-betul', t: 'Betulkan CSS ini', a: '<b>Betulkan kod ini.</b> Tajuk sepatutnya biru dan bersaiz 30px, tetapi tidak berfungsi. Ada dua kesilapan.', html: '<h1>Tajuk</h1>', k: 'h1 {\n  colour: blue;\n  font-size 30px;\n}', c: [['h1 berwarna biru', function (d, w) { return w.getComputedStyle(d.querySelector('h1')).color === 'rgb(0, 0, 255)'; }], ['font-size 30px', function (d, w) { return w.getComputedStyle(d.querySelector('h1')).fontSize === '30px'; }]], h: 'Ejaan sifat Inggeris ialah color. Dan setiap sifat perlukan titik bertindih (:).', s: 'h1 {\n  color: blue;\n  font-size: 30px;\n}' }
    ],
    regex: [
      { id: 'r-digit', t: 'Satu atau lebih digit', a: 'Tulis corak yang padan <b>seluruh</b> teks jika ia hanya digit (sekurang-kurangnya satu).', y: ['7', '2026', '00'], n: ['abc', '12a', ''], h: '\\d bermaksud digit, + bermaksud satu atau lebih.', s: '\\d+' },
      { id: 'r-pos', t: 'Poskod Malaysia', a: 'Tepat 5 digit.', y: ['06010', '50000'], n: ['1234', '123456', '5000a'], h: '\\d{5}', s: '\\d{5}' },
      { id: 'r-hex', t: 'Warna hex', a: 'Bermula #, kemudian 3 atau 6 aksara hex (0-9, a-f, huruf besar atau kecil).', y: ['#fff', '#0f766e', '#ABCDEF'], n: ['fff', '#ff', '#ggg', '#12345'], h: '[0-9a-fA-F] ialah set aksara hex. (?:...){2} atau pilihan | membantu.', s: '#(?:[0-9a-fA-F]{3}){1,2}' },
      { id: 'r-emel', t: 'E-mel mudah', a: 'Sesuatu, @, sesuatu, titik, sesuatu. Tanpa ruang.', y: ['aina@contoh.com', 'a.b@c.my'], n: ['aina@', '@contoh.com', 'aina contoh.com', 'a b@c.com'], h: '[^\\s@]+ ialah satu atau lebih aksara bukan ruang dan bukan @. Titik perlu \\.', s: '[^\\s@]+@[^\\s@]+\\.[^\\s@]+' },
      { id: 'r-tel', t: 'Telefon mudah alih Malaysia', a: '01 + satu digit, tanda sempang, kemudian 7 atau 8 digit. Contoh 012-3456789.', y: ['012-3456789', '019-12345678'], n: ['03-12345678', '0123456789', '012-345'], h: '01\\d-\\d{7,8}', s: '01\\d-\\d{7,8}' },
      { id: 'r-tarikh', t: 'Tarikh DD/MM/YYYY', a: 'Dua digit, /, dua digit, /, empat digit.', y: ['25/12/2026', '01/01/2027'], n: ['5/6/26', '25-12-2026', '2026/12/25'], h: '\\d{2}\\/\\d{2}\\/\\d{4}', s: '\\d{2}\\/\\d{2}\\/\\d{4}' }
    ]
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
  var total = 0; Object.keys(EX).forEach(function (k) { total += EX[k].length; });
  var mark = function (ok, t, extra) { return '<li class="' + (ok ? 'y' : 'n') + '">' + (ok ? '✓ ' : '✗ ') + t + (extra ? '<small>' + extra + '</small>' : '') + '</li>'; };

  function runJS(code, ex, cb) {
    var T = ex.tests.map(function (t) { return [t[0]]; });
    var src = 'self.onmessage=function(ev){var T=ev.data,R=[];try{' + code + '\n;var F=typeof ' + ex.fn + '==="function"?' + ex.fn + ':null;if(!F){postMessage({err:"Fungsi ' + ex.fn + ' tidak ditemui. Pastikan namanya tepat."});return}for(var i=0;i<T.length;i++){try{var g=F.apply(null,JSON.parse(JSON.stringify(T[i][0])));R.push({g:g===undefined?"__undef__":g})}catch(e){R.push({e:String(e)})}}postMessage({R:R})}catch(e){postMessage({err:String(e)})}}';
    var w, url, done = false, tm;
    try { url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); w = new Worker(url); } catch (e) { cb({ err: 'Pelayar tidak menyokong pelari kod: ' + e.message }); return; }
    function fin(r) { if (done) return; done = true; clearTimeout(tm); w.terminate(); URL.revokeObjectURL(url); cb(r); }
    w.onmessage = function (e) { fin(e.data); };
    w.onerror = function (e) { fin({ err: 'Ralat sintaks: ' + (e.message || 'kod tidak sah') }); e.preventDefault(); };
    tm = setTimeout(function () { fin({ err: 'Terlalu lama (>1.5s). Adakah gelung anda tidak berhenti?' }); }, 1500);
    w.postMessage(T);
  }
  function checkJS(ex, code, out, pass) {
    runJS(code, ex, function (r) {
      if (r.err) { out.innerHTML = '<ul class="ltr">' + mark(false, esc(r.err)) + '</ul>'; return pass(false); }
      var all = true, h = '';
      ex.tests.forEach(function (t, i) {
        var g = r.R[i], gv = g.e ? g.e : (g.g === '__undef__' ? undefined : g.g), ok = !g.e && JSON.stringify(gv) === JSON.stringify(t[1]);
        if (!ok) all = false;
        h += mark(ok, '<code>' + ex.fn + '(' + t[0].map(function (a) { return esc(JSON.stringify(a)); }).join(', ') + ')</code>', ok ? '' : 'jangkaan ' + esc(JSON.stringify(t[1])) + ', dapat ' + (g.e ? esc(g.e) : esc(gv === undefined ? 'undefined (lupa return?)' : JSON.stringify(gv))));
      });
      out.innerHTML = '<ul class="ltr">' + h + '</ul>'; pass(all);
    });
  }
  function frame(html, css) {
    var f = document.createElement('iframe'); f.setAttribute('sandbox', 'allow-same-origin'); f.style.cssText = 'position:absolute;left:-9999px;width:600px;height:400px;visibility:hidden';
    f.srcdoc = '<!doctype html><meta charset="utf-8"><style>' + (css || '') + '</style><body>' + html; document.body.appendChild(f); return f;
  }
  function checkDOM(ex, code, out, pass, isCss) {
    var f = frame(isCss ? ex.html : code, isCss ? code : '');
    f.onload = function () {
      var d = f.contentDocument, w = f.contentWindow, all = true, h = '';
      ex.c.forEach(function (c) { var ok = false; try { ok = !!c[1](d, w); } catch (e) { ok = false; } if (!ok) all = false; h += mark(ok, c[0]); });
      f.remove(); out.innerHTML = '<ul class="ltr">' + h + '</ul>'; pass(all);
    };
  }
  function checkRx(ex, code, out, pass) {
    var re; try { re = new RegExp('^(?:' + code + ')$'); } catch (e) { out.innerHTML = '<ul class="ltr">' + mark(false, 'Corak tidak sah: ' + esc(e.message)) + '</ul>'; return pass(false); }
    var all = true, h = '';
    ex.y.forEach(function (s) { var ok = re.test(s); if (!ok) all = false; h += mark(ok, 'Mesti padan: <code>' + esc(s) + '</code>'); });
    ex.n.forEach(function (s) { var ok = !re.test(s); if (!ok) all = false; h += mark(ok, 'Tidak boleh padan: <code>' + (s === '' ? '(kosong)' : esc(s)) + '</code>'); });
    out.innerHTML = '<ul class="ltr">' + h + '</ul>'; pass(all);
  }
  function card(kind, ex, n) {
    var c = document.createElement('article'); c.className = 'ltc'; var did = window.BL && BL.isDone('lt:' + ex.id);
    var rx = kind === 'regex';
    c.innerHTML = '<h4><span class="ltn">' + n + '</span>' + ex.t + '<b class="ltok"' + (did ? '' : ' hidden') + '>✓ Lulus</b></h4><p>' + ex.a + '</p>' + (kind === 'css' ? '<p class="lth">HTML tetap: <code>' + esc(ex.html) + '</code></p>' : '') +
      (rx ? '<input class="ltin" type="text" spellcheck="false" autocomplete="off" aria-label="Corak regex" placeholder="Tulis corak regex di sini">' : '<textarea class="ltin" spellcheck="false" rows="' + Math.min(10, Math.max(4, (ex.k || '').split('\n').length + 2)) + '" aria-label="Kod anda"></textarea>') +
      '<div class="ltb"><button type="button" class="btn lg">▶ Semak</button><button type="button" class="btn lh">💡 Petunjuk</button><button type="button" class="btn ls" disabled title="Dibuka selepas 2 cubaan">👀 Jawapan</button><button type="button" class="btn lr">↺ Set semula</button></div><div class="lto" aria-live="polite"></div><div class="ltx" hidden></div>';
    var inp = $('.ltin', c), out = $('.lto', c), tries = 0, ok0 = ex.k !== undefined ? ex.k : '';
    inp.value = ok0;
    try { var sv = localStorage.getItem('lt-code:' + ex.id); if (sv !== null && !did) inp.value = sv; } catch (e) { }
    inp.oninput = function () { try { localStorage.setItem('lt-code:' + ex.id, inp.value); } catch (e) { } };
    inp.onkeydown = function (e) {
      if (e.key === 'Tab' && !rx) { e.preventDefault(); var s = inp.selectionStart; inp.value = inp.value.slice(0, s) + '  ' + inp.value.slice(inp.selectionEnd); inp.selectionStart = inp.selectionEnd = s + 2; }
      if (e.key === 'Enter' && (e.ctrlKey || rx)) { e.preventDefault(); $('.lg', c).click(); }
    };
    var pass = function (ok) {
      tries++;
      if (ok) {
        out.insertAdjacentHTML('beforeend', '<p class="ltp">🎉 Tahniah, semua semakan lulus!</p>'); $('.ltok', c).hidden = false;
        if (window.BL) { var first = BL.done('lt:' + ex.id); BL.award('latih'); if (BL.nDone('lt:') >= 10) BL.award('latih10'); if (first) { window.dispatchEvent(new CustomEvent('latihan-done')); } }
      } else if (tries >= 2) { $('.ls', c).disabled = false; $('.ls', c).title = ''; }
    };
    $('.lg', c).onclick = function () {
      out.innerHTML = '<p class="lth">Menyemak…</p>'; var code = inp.value;
      if (kind === 'js') checkJS(ex, code, out, pass); else if (kind === 'html') checkDOM(ex, code, out, pass, false); else if (kind === 'css') checkDOM(ex, code, out, pass, true); else checkRx(ex, code, out, pass);
    };
    $('.lh', c).onclick = function () { var x = $('.ltx', c); x.hidden = false; x.innerHTML = '<b>Petunjuk:</b> ' + esc(ex.h); };
    $('.ls', c).onclick = function () { var x = $('.ltx', c); x.hidden = false; x.innerHTML = '<b>Satu cara penyelesaian:</b><pre class="cd">' + esc(ex.s) + '</pre><small>Cuba taip sendiri dahulu sebelum menyalin. Banyak cara lain juga betul.</small>'; };
    $('.lr', c).onclick = function () { inp.value = ok0; out.textContent = ''; $('.ltx', c).hidden = true; try { localStorage.removeItem('lt-code:' + ex.id); } catch (e) { } };
    return c;
  }
  [].forEach.call(document.querySelectorAll('.lt'), function (box) {
    var k = box.dataset.g; (EX[k] || []).forEach(function (ex, i) { box.appendChild(card(k, ex, i + 1)); });
  });
  var pe = $('#ltprog');
  function prog() { if (!pe || !window.BL) return; var n = 0; Object.keys(EX).forEach(function (k) { EX[k].forEach(function (e) { if (BL.isDone('lt:' + e.id)) n++; }); }); var p = Math.round(n / total * 100); pe.innerHTML = '<div class="pgt"><b>Latihan lulus</b><span>' + n + ' / ' + total + ' (' + p + '%)</span></div><div class="pgb"><i style="width:' + p + '%"></i></div>'; pe.className = 'progw'; }
  prog(); window.addEventListener('latihan-done', prog);
  window.LATIHAN = { total: total, EX: EX };
})();
