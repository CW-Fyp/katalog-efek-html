(function(){
  var $ = function(s){ return document.querySelector(s); };
  var ARCH = {
    html: {
      title: 'projek-statik/ (GitHub Pages / cPanel)',
      files: [
        {p:'index.html', lvl:0, role:'Halaman Utama', desc:'Pintu masuk pertama yang dibuka pelayan apabila pengunjung menaip alamat domain anda.', risk:'Jangan namakan sebagai Utama.HTML atau home.html kerana pelayan Linux mencari index.html huruf kecil.', code:'<!DOCTYPE html>\n<html lang="ms">\n<head><link rel="stylesheet" href="css/style.css"></head>\n<body><main>...</main><script src="js/app.js"><\/script></body>\n</html>'},
        {p:'css/style.css', lvl:1, role:'Penggayaan', desc:'Simpan pemboleh ubah warna dalam :root supaya satu suntingan mengubah keseluruhan tema laman.', risk:'Menulis beratus gaya inline menyukarkan penyelenggaraan bila halaman bertambah.', code:':root { --brand: #0f766e; --bg: #faf9f6; }\nbody { background: var(--bg); font-family: system-ui, sans-serif; }'},
        {p:'js/app.js', lvl:1, role:'Interaksi Pelayar', desc:'Urus menu mobile, borang, penapis dan animasi di pihak pelayar.', risk:'Semua fail JS boleh dilihat sesiapa melalui F12 — jangan simpan kata laluan atau kunci API rahsia di sini.', code:'document.querySelector("#menuBtn")?.addEventListener("click", () => {\n  document.body.classList.toggle("nav-open");\n});'},
        {p:'img/', lvl:1, role:'Media & Aset', desc:'Simpan gambar WebP yang dimampatkan (<150KB) supaya laman laju di telefon.', risk:'Gambar mentah 4-5MB melambatkan laman dan menurunkan skor SEO.', code:'<img src="img/produk-1.webp" alt="Kopi tempatan" width="600" height="400" loading="lazy">'}
      ]
    },
    php: {
      title: 'sistem-php/ (cPanel / Laragon / XAMPP)',
      files: [
        {p:'.htaccess', lvl:0, role:'Konfigurasi Apache', desc:'Halang penyenaraian direktori (Options -Indexes), sekat fail sensitif dan tambah header keselamatan.', risk:'Kesilapan sintaks dalam .htaccess boleh mencetuskan ralat 500 pada seluruh laman.', code:'Options -Indexes\n<FilesMatch "\\.(sql|env|log)$">\n  Require all denied\n</FilesMatch>'},
        {p:'config/database.php', lvl:1, role:'Sambungan MySQL (PDO)', desc:'Satu fail berpusat untuk sambungan PDO utf8mb4 dengan mod ralat pengecualian.', risk:'Jangan muat naik kata laluan sebenar ke GitHub awam. Sekat folder config/ dengan .htaccess.', code:'<?php\n$pdo = new PDO(\n  "mysql:host=127.0.0.1;dbname=sistem_db;charset=utf8mb4",\n  $user, $pass,\n  [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_EMULATE_PREPARES => false]\n);'},
        {p:'includes/header.php', lvl:1, role:'Komponen Kongsi', desc:'Navigasi dan <head> diletakkan sekali sahaja lalu dipanggil oleh semua halaman PHP.', risk:'Tanpa includes/, menukar satu pautan menu memerlukan suntingan berpuluh fail.', code:'<?php require_once __DIR__ . "/helpers.php"; ?>\n<!DOCTYPE html><html lang="ms"><head><title><?= e($pageTitle ?? "Sistem") ?></title></head><body>'},
        {p:'includes/csrf.php', lvl:1, role:'Perlindungan Borang', desc:'Jana token rawak dalam sesi dan sahkan setiap borang POST dengan hash_equals().', risk:'Borang ubah/padam tanpa CSRF boleh dieksploitasi oleh laman web luar.', code:'function csrf_token(): string {\n  return $_SESSION["_csrf"] ??= bin2hex(random_bytes(32));\n}'},
        {p:'rekod.php', lvl:0, role:'Halaman CRUD', desc:'Kendalikan senarai, tambah, sunting dan padam data dengan PDO prepared statements dan corak PRG.', risk:'Jangan gabung $_POST terus dalam SQL atau papar data tanpa htmlspecialchars().', code:'$st = $pdo->prepare("INSERT INTO rekod (tajuk, kategori) VALUES (?, ?)");\n$st->execute([$tajuk, $kategori]);'},
        {p:'database/install.sql', lvl:1, role:'Skema Pangkalan Data', desc:'Diimport sekali ke phpMyAdmin untuk membina jadual, indeks dan kunci asing.', risk:'Padam atau sekat folder database/ selepas import ke pelayan produksi.', code:'CREATE TABLE rekod (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  tajuk VARCHAR(160) NOT NULL\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;'}
      ]
    },
    api: {
      title: 'sistem-api/ (Web + Mobile + IoT)',
      files: [
        {p:'api/rekod.php', lvl:0, role:'Endpoint REST JSON', desc:'Terima GET/POST dan balas JSON berstruktur bersama kod status HTTP tepat (200/201/401/422).', risk:'Sentiasa semak sesi atau kunci API sebelum membenarkan perubahan data.', code:'header("Content-Type: application/json; charset=utf-8");\necho json_encode(["status" => "berjaya", "data" => $rows]);'},
        {p:'public/app.js', lvl:1, role:'Pengguna API (Frontend)', desc:'Memanggil API dengan fetch() dan memaparkan ralat rangkaian dengan jelas.', risk:'Sentiasa semak res.ok sebelum memanggil res.json().', code:'const res = await fetch("api/rekod.php");\nif (!res.ok) throw new Error("Ralat: " + res.status);\nconst data = await res.json();'},
        {p:'config/.env.example', lvl:1, role:'Templat Persekitaran', desc:'Menyenaraikan nama pemboleh ubah tanpa mendedahkan kata laluan sebenar.', risk:'Fail .env sebenar wajib berada dalam .gitignore.', code:'DB_HOST=127.0.0.1\nDB_NAME=app_db\nAPI_SECRET=tukar_kunci_panjang'}
      ]
    }
  };
  var cur = 'html', idx = 0;
  function render(){
    var a = ARCH[cur];
    $('#spTitle').textContent = a.title;
    $('#spTree').innerHTML = a.files.map(function(f,i){
      return '<button type="button" class="sp-btn'+(f.lvl?' sp-ind':'')+(i===idx?' on':'')+'" data-i="'+i+'">'+(f.p.slice(-1)==='/'?'📁':'📄')+' '+f.p+'</button>';
    }).join('');
    var f = a.files[idx];
    $('#spRole').textContent = f.role;
    $('#spName').textContent = f.p;
    $('#spDesc').textContent = f.desc;
    $('#spRisk').innerHTML = '<b>Perhatian:</b> ' + f.risk;
    $('#spCode').textContent = f.code;
  }
  $('#spTabs').addEventListener('click', function(e){
    var b = e.target.closest('.sp-tab'); if (!b) return;
    cur = b.dataset.a; idx = 0;
    document.querySelectorAll('.sp-tab').forEach(function(x){ x.classList.toggle('on', x === b); });
    render();
  });
  $('#spTree').addEventListener('click', function(e){
    var b = e.target.closest('.sp-btn'); if (!b) return;
    idx = +b.dataset.i; render();
  });
  render();

  BL.quiz($('#qz'), [
    ['Di manakah fail konfigurasi pangkalan data (database.php) patut dilindungi di cPanel?', ['Dalam folder js/ supaya cepat', 'Di luar public_html atau dalam config/ yang disekat .htaccess', 'Dalam folder img/', 'Di dalam HTML utama'], 1, 'Sekat akses pelayar terus kepada fail rahsia menggunakan .htaccess atau simpan di luar public_html.'],
    ['Mengapa header.php dan footer.php diasingkan dalam includes/?', ['Supaya fail lebih besar', 'Menukar navigasi hanya perlu sunting satu fail sahaja', 'Wajib untuk CSS berfungsi', 'Menggantikan MySQL'], 1, 'Pemisahan komponen kongsi mengelakkan pengulangan kod di setiap halaman.'],
    ['Seni bina manakah paling sesuai untuk portfolio ringkas tanpa pangkalan data?', ['Laman statik HTML/CSS/JS', 'Kluster mikroservis', 'Pelayan permainan 3D', 'Aplikasi desktop C++'], 0, 'Laman statik percuma dihoskan di GitHub Pages dan sangat pantas.']
  ], 'struktur-projek');
})();
