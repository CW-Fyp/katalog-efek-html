(function(){
  var CASES = [
    {
      id:'sqli', tag:'PHP + MySQL · Keselamatan', title:'Kes 1: Carian Pengguna Terdedah SQL Injection',
      desc:'Kod carian ini berfungsi untuk input biasa, tetapi penyerang boleh mencuri semua rekod dengan menaip \' OR 1=1 --. Klik baris yang berbahaya.',
      lines:[
        '<?php',
        '$emel = $_GET["emel"] ?? "";',
        '$sql = "SELECT id, nama FROM pengguna WHERE emel = \'$emel\'";',
        '$row = $pdo->query($sql)->fetch();',
        'echo htmlspecialchars($row["nama"] ?? "", ENT_QUOTES, "UTF-8");'
      ],
      bugLine: 2,
      opts:[
        ['Guna $pdo->prepare("SELECT id, nama FROM pengguna WHERE emel = ?") diikuti $st->execute([$emel])', true, 'Tepat! Prepared statement memisahkan struktur SQL daripada input pengguna.'],
        ['Tukar $_GET kepada $_POST supaya parameter tidak nampak di URL', false, 'POST masih boleh dimanipulasi penyerang dan tetap terdedah SQL Injection.'],
        ['Guna str_replace(" ", "", $emel) untuk buang ruang kosong', false, 'Penyerang boleh melepasi penapis ruang kosong dengan ulasan SQL (/**/).']
      ]
    },
    {
      id:'xss', tag:'PHP · Keselamatan XSS', title:'Kes 2: Paparan Komen Membenarkan Suntikan Skrip',
      desc:'Pengguna menghantar komen mengandungi <script>alert(1)</script> dan skrip itu berjalan di pelayar pengunjung lain. Klik baris puncanya.',
      lines:[
        '<?php',
        '$komen = trim($_POST["komen"] ?? "");',
        '$st = $pdo->prepare("INSERT INTO komen (teks) VALUES (?)");',
        '$st->execute([$komen]);',
        'echo "<p class=\"komen\">" . $komen . "</p>";'
      ],
      bugLine: 4,
      opts:[
        ['Balut output dengan htmlspecialchars($komen, ENT_QUOTES, "UTF-8")', true, 'Tepat! Aksara < dan > ditukar kepada entiti HTML selamat sebelum dipaparkan.'],
        ['Guna md5($komen) sebelum paparkan komen', false, 'md5() menukar komen kepada hash yang tidak boleh dibaca manusia.'],
        ['Hadkan panjang komen kepada 100 aksara sahaja', false, 'Skrip berbahaya boleh ditulis dalam kurang daripada 40 aksara.']
      ]
    },
    {
      id:'php8', tag:'PHP 8.2 · Ralat Masa Larian', title:'Kes 3: Amaran "Undefined array key" Bila Halaman Dibuka',
      desc:'Setiap kali halaman borang dibuka kali pertama (GET), PHP 8 memaparkan amaran Undefined array key "nama". Klik baris yang menyebabkan amaran itu.',
      lines:[
        '<?php',
        '$nama = trim($_POST["nama"]);',
        'if ($_SERVER["REQUEST_METHOD"] === "POST" && $nama !== "") {',
        '  echo "Hai " . htmlspecialchars($nama, ENT_QUOTES, "UTF-8");',
        '}'
      ],
      bugLine: 1,
      opts:[
        ['Semak dahulu dengan operator ??: $nama = trim($_POST["nama"] ?? "");', true, 'Tepat! Operator ?? memberi nilai lalai kosong jika kunci belum wujud dalam $_POST.'],
        ['Padam seluruh blok if di baris 3', false, 'Membuang blok if tidak menghalang akses $_POST["nama"] di baris 2.'],
        ['Tukar trim() kepada strtolower()', false, 'Akses $_POST["nama"] tetap mencetuskan amaran sebelum fungsi dipanggil.']
      ]
    },
    {
      id:'csrf', tag:'HTML + PHP · Keselamatan CSRF', title:'Kes 4: Borang Padam Akaun Tanpa Perlindungan CSRF',
      desc:'Laman jahat lain boleh memaksa pelayar admin menghantar borang padam pengguna secara diam-diam. Klik baris borang yang tidak lengkap.',
      lines:[
        '<form method="post" action="padam-pengguna.php">',
        '  <input type="hidden" name="id" value="42">',
        '  <button type="submit">Padam Pengguna</button>',
        '</form>'
      ],
      bugLine: 0,
      opts:[
        ['Tambah medan tersembunyi token CSRF sesi dan sahkan dengan hash_equals() di pelayan', true, 'Tepat! Token CSRF unik setiap sesi memastikan permintaan benar-benar datang dari laman anda.'],
        ['Tukar method="post" kepada method="get"', false, 'GET lebih teruk — tindakan padam boleh dipicu hanya melalui tag <img>!'],
        ['Tambah atribut autocomplete="off" pada borang', false, 'autocomplete tidak melindungi borang daripada serangan rentas tapak.']
      ]
    },
    {
      id:'css', tag:'CSS · Susun Atur Telefon', title:'Kes 5: Halaman Melimpah ke Kanan di Telefon 390px',
      desc:'Kad produk nampak elok di desktop 1280px, tetapi di telefon 390px ia menyebabkan tatalan mendatar (horizontal overflow). Klik baris puncanya.',
      lines:[
        '.grid-produk {',
        '  display: grid;',
        '  grid-template-columns: repeat(3, 360px);',
        '  gap: 16px;',
        '}'
      ],
      bugLine: 2,
      opts:[
        ['Tukar kepada repeat(auto-fit, minmax(min(100%, 260px), 1fr))', true, 'Tepat! min(100%, 260px) memastikan lajur tidak pernah melebihi lebar skrin telefon.'],
        ['Tambah overflow-x: hidden pada .grid-produk supaya terpotong', false, 'Itu hanya menyembunyikan kad yang terpotong tanpa membaiki susun atur.'],
        ['Tukar display: grid kepada display: inline', false, 'display: inline merosakkan struktur kad blok.']
      ]
    },
    {
      id:'js', tag:'JavaScript · Privasi & Keselamatan', title:'Kes 6: Data Sensitif Disimpan Terdedah di Pelayar',
      desc:'Kod log masuk ini menyimpan maklumat berbahaya dalam storan pelayar yang boleh dibaca melalui DevTools atau skrip XSS. Klik baris bermasalah.',
      lines:[
        'async function logMasuk(emel, kataLaluan) {',
        '  localStorage.setItem("kataLaluan", kataLaluan);',
        '  const res = await fetch("/api/login.php", {',
        '    method: "POST", body: JSON.stringify({ emel, kataLaluan })',
        '  });',
        '}'
      ],
      bugLine: 1,
      opts:[
        ['Buang baris localStorage.setItem kata laluan; guna kuki sesi HttpOnly dari pelayan', true, 'Tepat! Kata laluan tidak boleh disimpan dalam localStorage; biarkan pelayan mengurus sesi HttpOnly.'],
        ['Tukar nama kunci kepada "pw_rahsia"', false, 'Menukar nama kunci masih boleh dibaca sesiapa dalam tab Application DevTools.'],
        ['Simpan dalam sessionStorage sahaja', false, 'sessionStorage tetap boleh dicapai oleh JavaScript di halaman itu.']
      ]
    }
  ];

  var KEY = 'makmal_debug_v1';
  var solved = {};
  try { solved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  var idx = 0;
  var $ = function(s){ return document.querySelector(s); };

  function save(){ try { localStorage.setItem(KEY, JSON.stringify(solved)); } catch (e) {} }

  function renderTabs(){
    var n = Object.keys(solved).length;
    $('#dbgScore').textContent = 'Diselesaikan: ' + n + ' / ' + CASES.length;
    if (n === CASES.length && window.BL && BL.award) BL.award('debug', 'Pemburu Bug');
    $('#dbgTabs').innerHTML = CASES.map(function(c, i){
      return '<button type="button" class="dbg-tab'+(i===idx?' on':'')+(solved[c.id]?' ok':'')+'" data-i="'+i+'">'+(solved[c.id]?'✓ ':'')+'Kes '+(i+1)+'</button>';
    }).join('');
  }

  function renderCase(){
    var c = CASES[idx];
    $('#dbgTitle').textContent = c.title;
    $('#dbgTag').textContent = c.tag;
    $('#dbgDesc').textContent = c.desc;
    $('#dbgStep2').hidden = !solved[c.id];
    $('#dbgMsg').className = 'dbg-msg';
    $('#dbgLines').innerHTML = c.lines.map(function(ln, i){
      var esc = ln.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      return '<button type="button" class="cline'+(solved[c.id]&&i===c.bugLine?' hit':'')+'" data-l="'+i+'"><span class="lno">'+(i+1)+'</span><code>'+esc+'</code></button>';
    }).join('');
    $('#dbgOpts').innerHTML = c.opts.map(function(o, i){
      return '<button type="button" class="fopt" data-o="'+i+'">'+o[0]+'</button>';
    }).join('');
    renderTabs();
  }

  $('#dbgTabs').addEventListener('click', function(e){
    var b = e.target.closest('.dbg-tab'); if (!b) return;
    idx = +b.dataset.i; renderCase();
  });

  $('#dbgLines').addEventListener('click', function(e){
    var b = e.target.closest('.cline'); if (!b) return;
    var c = CASES[idx], ln = +b.dataset.l;
    document.querySelectorAll('.cline').forEach(function(x){ x.classList.remove('sel','hit','miss'); });
    var msg = $('#dbgMsg');
    if (ln === c.bugLine) {
      b.classList.add('hit');
      $('#dbgStep2').hidden = false;
      msg.className = 'dbg-msg show ok';
      msg.textContent = '✓ Betul! Baris ' + (ln + 1) + ' ialah punca masalah. Sekarang pilih pembetulan terbaik di bawah.';
    } else {
      b.classList.add('miss');
      msg.className = 'dbg-msg show bad';
      msg.textContent = 'Belum tepat — baris ' + (ln + 1) + ' bukan punca utama. Semak input pengguna, SQL, susun atur atau storan.';
    }
  });

  $('#dbgOpts').addEventListener('click', function(e){
    var b = e.target.closest('.fopt'); if (!b) return;
    var c = CASES[idx], o = c.opts[+b.dataset.o];
    document.querySelectorAll('.fopt').forEach(function(x){ x.classList.remove('ok','bad'); });
    b.classList.add(o[1] ? 'ok' : 'bad');
    var msg = $('#dbgMsg');
    msg.className = 'dbg-msg show ' + (o[1] ? 'ok' : 'bad');
    msg.textContent = o[2];
    if (o[1]) { solved[c.id] = 1; save(); renderTabs(); }
  });

  renderCase();
})();
