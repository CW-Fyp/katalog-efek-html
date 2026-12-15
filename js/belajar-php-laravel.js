(function(){
  var $ = function(s){ return document.querySelector(s); };
  var TABS = {
    db: {
      title: '1. Sambungan Pangkalan Data: config/database.php vs .env',
      fPhp: 'config/database.php',
      fLv: '.env',
      php: '<?php\n$pdo = new PDO(\n  "mysql:host=localhost;dbname=kedai;charset=utf8mb4",\n  "root",\n  "",\n  [\n    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_EMULATE_PREPARES => false,\n  ]\n);',
      lv: 'DB_CONNECTION=mysql\nDB_HOST=127.0.0.1\nDB_PORT=3306\nDB_DATABASE=kedai\nDB_USERNAME=root\nDB_PASSWORD=\n\n# Laravel membina sambungan PDO automatik\n# daripada fail .env ini (JANGAN commit .env ke Git!)',
      same: 'Apa yang sama di belakang tabir: Laravel TETAP menggunakan PDO PHP yang sama untuk berhubung dengan MySQL — ia cuma membaca kata laluan dari fail .env supaya rahsia tidak tercampur dalam kod.'
    },
    orm: {
      title: '2. Query Pangkalan Data: PDO Prepare vs Eloquent ORM',
      fPhp: 'pesanan.php',
      fLv: 'PesananController.php',
      php: '$st = $pdo->prepare(\n  "SELECT * FROM pesanan\n   WHERE status = ?\n   ORDER BY created_at DESC\n   LIMIT 20"\n);\n$st->execute(["dibayar"]);\n$senarai = $st->fetchAll(PDO::FETCH_ASSOC);',
      lv: '$senarai = Pesanan::where("status", "dibayar")\n  ->latest()\n  ->take(20)\n  ->get();',
      same: 'Apa yang sama di belakang tabir: Eloquent menterjemahkan rantaian kaedah tersebut kepada SQL PDO prepared statement dengan placeholder ? — jadi suntikan SQL tetap dihalang secara automatik.'
    },
    route: {
      title: '3. Laluan URL (Routing): Fail Fizikal vs routes/web.php',
      fPhp: 'produk.php?id=5',
      fLv: 'routes/web.php',
      php: '// URL: /produk.php?id=5\n$id = (int) ($_GET["id"] ?? 0);\n$st = $pdo->prepare("SELECT * FROM produk WHERE id = ?");\n$st->execute([$id]);\n$produk = $st->fetch();\nif (!$produk) { http_response_code(404); exit; }',
      lv: '// URL bersih: /produk/5\nRoute::get("/produk/{produk}", [ProdukController::class, "show"]);\n\n// Dalam ProdukController:\npublic function show(Produk $produk) {\n  // Route Model Binding automatik beri 404 jika tiada!\n  return view("produk.show", compact("produk"));\n}',
      same: 'Apa yang sama di belakang tabir: Semua permintaan dalam Laravel melalui satu pintu masuk (public/index.php) melalui .htaccess mod_rewrite, lalu dipadankan kepada Controller yang betul.'
    },
    blade: {
      title: '4. Templat Susun Atur: header.php + htmlspecialchars() vs Blade',
      fPhp: 'senarai.php',
      fLv: 'resources/views/senarai.blade.php',
      php: '<?php require "includes/header.php"; ?>\n<h1><?= htmlspecialchars($tajuk, ENT_QUOTES, "UTF-8") ?></h1>\n<ul>\n<?php foreach ($item as $x): ?>\n  <li><?= htmlspecialchars($x["nama"], ENT_QUOTES, "UTF-8") ?></li>\n<?php endforeach; ?>\n</ul>\n<?php require "includes/footer.php"; ?>',
      lv: '@extends("layouts.app")\n\n@section("content")\n  <h1>{{ $tajuk }}</h1>\n  <ul>\n  @foreach ($item as $x)\n    <li>{{ $x->nama }}</li>\n  @endforeach\n  </ul>\n@endsection',
      same: 'Apa yang sama di belakang tabir: Sintaks {{ $tajuk }} dalam Blade dikompilasi kepada fail PHP biasa yang memanggil e($tajuk) — iaitu pembalut htmlspecialchars() untuk mencegah XSS!'
    },
    csrf: {
      title: '5. Validasi Input & Perlindungan CSRF',
      fPhp: 'simpan.php',
      fLv: 'PelangganController.php',
      php: 'csrf_verify($_POST["csrf"] ?? null);\n$nama = trim($_POST["nama"] ?? "");\n$emel = filter_var($_POST["emel"] ?? "", FILTER_VALIDATE_EMAIL);\nif ($nama === "" || !$emel) {\n  flash("Maklumat tidak sah.");\n  header("Location: borang.php");\n  exit;\n}',
      lv: '// Dalam borang Blade: letak @csrf\n$sah = $request->validate([\n  "nama" => ["required", "string", "max:120"],\n  "emel" => ["required", "email", "unique:pelanggan,emel"],\n]);\n\nPelanggan::create($sah);\nreturn redirect()->route("pelanggan.index")->with("ok", "Disimpan!");',
      same: 'Apa yang sama di belakang tabir: Middleware CSRF Laravel menyemak token sesi menggunakan hash_equals() secara automatik, dan validate() melakukan PRG redirect kembali ke borang jika ada ralat.'
    }
  };

  function show(key){
    var t = TABS[key];
    if (!t) return;
    document.querySelectorAll('#lvTabs button').forEach(function(b){
      b.classList.toggle('on', b.dataset.k === key);
    });
    $('#lvTitle').textContent = t.title;
    $('#lvFilePhp').textContent = t.fPhp;
    $('#lvFileLv').textContent = t.fLv;
    $('#lvCodePhp').textContent = t.php;
    $('#lvCodeLv').textContent = t.lv;
    $('#lvSame').textContent = t.same;
  }

  $('#lvTabs').addEventListener('click', function(e){
    var b = e.target.closest('button[data-k]');
    if (b) show(b.dataset.k);
  });

  show('db');

  BL.quiz($('#qz'), [
    ['Apakah fungsi sintaks {{ $nama }} di dalam templat Blade Laravel?', ['Menjalankan SQL terus', 'Memaparkan teks yang di-escape automatik (sama seperti htmlspecialchars()) untuk mencegah XSS', 'Memadam pemboleh ubah', 'Menyimpan fail ke cakera'], 1, 'Blade mengkompilasi {{ ... }} kepada panggilan htmlspecialchars() secara lalai.'],
    ['Di sebalik tabir, apakah teknologi PHP yang digunakan oleh Eloquent ORM untuk menghantar query ke MySQL?', ['PDO Prepared Statements', 'JavaScript Fetch', 'Fail CSV', 'FTP'], 0, 'Eloquent dibina di atas PDO supaya semua nilai input diikat secara selamat daripada suntikan SQL.'],
    ['Dalam seni bina MVC Laravel, di manakah fail templat antaramuka (.blade.php) disimpan?', ['app/Models/', 'resources/views/', 'routes/', 'config/'], 1, 'View (resources/views/) memisahkan paparan HTML daripada logik Controller dan Model.'],
    ['Mengapa fail .env dalam Laravel TIDAK BOLEH dimuat naik (commit) ke repositori Git awam?', ['Saiz fail terlalu besar', 'Ia mengandungi kata laluan pangkalan data, APP_KEY dan kunci rahsia API', 'Git tidak menyokong fail bermula dengan titik', 'Laravel akan rosak jika ada .env'], 1, 'Hanya fail contoh .env.example tanpa rahsia sebenar yang patut disimpan dalam Git.']
  ], 'php-laravel');
})();
