# Starter Kit PHP 8.2 + MySQL (Laragon / XAMPP / cPanel)

Kit ini direka sebagai **rangka kerja permulaan bersih (tanpa framework berat)** untuk belajar dan membina sistem web sebenar seperti pengurusan tempahan, portal pelajar, inventori atau projek FYP.

## Struktur Folder

```text
php-starter-kit/
├── .htaccess               # Header keselamatan & sekat senarai direktori
├── index.php               # Dashboard KPI & 5 rekod terkini
├── login.php               # Log masuk selamat (password_verify + session_regenerate_id)
├── register.php            # Pendaftaran akaun (password_hash)
├── logout.php              # Tamat sesi & padam kuki sesi
├── rekod.php               # Contoh CRUD penuh (Cipta, Baca, Sunting, Padam + Carian)
├── api/
│   └── rekod.php           # Endpoint REST API JSON (GET / POST)
├── assets/
│   └── style.css           # Penggayaan bersih responsif
├── config/
│   ├── .htaccess           # Sekat akses pelayar ke folder config/
│   └── database.php        # Sambungan PDO MySQL (utf8mb4)
├── includes/
│   ├── auth.php            # Konfigurasi kuki sesi & pengawal log masuk
│   ├── csrf.php            # Penjana & pengesah token CSRF
│   ├── helpers.php         # e() untuk escape XSS, redirect(), flash()
│   ├── header.php          # Susun atur kepala dikongsi
│   └── footer.php          # Susun atur kaki dikongsi
└── database/
    └── install.sql         # Skema jadual pengguna & rekod
```

## Cara Pasang (Komputer Tempatan: Laragon / XAMPP)

1. Salin folder `php-starter-kit/` ke dalam `C:\laragon\www\` atau `C:\xampp\htdocs\`.
2. Buka **phpMyAdmin**, cipta pangkalan data baharu bernama `katalog_starter`.
3. Pilih pangkalan data tersebut → klik tab **Import** → pilih `database/install.sql` → klik **Go**.
4. Semak `config/database.php` (lalai: host `127.0.0.1`, user `root`, kata laluan kosong).
5. Buka `http://localhost/php-starter-kit/register.php`, daftar akaun pertama anda, dan log masuk!

## Cara Pasang di cPanel (Hosting Kongsi)

1. Di cPanel → **MySQL Databases**, cipta pangkalan data + pengguna + berikan **All Privileges**.
2. Buka **phpMyAdmin** → import `database/install.sql`.
3. Muat naik semua fail ke `public_html/` (atau sub-folder seperti `public_html/sistem/`).
4. Kemas kini `$DB_NAME`, `$DB_USER`, `$DB_PASS` dalam `config/database.php`.
5. Padam folder `database/` di pelayan selepas import selesai.
6. Aktifkan **AutoSSL** supaya semua sesi berjalan di atas HTTPS.

## Bahasa
BM dan English. Tekan **English** / **Bahasa Melayu** pada laman, atau buka dengan `?bahasa=en`. Untuk English sebagai bahasa asal, tambah `define('BAHASA_ASAL', 'en');` sebelum baris `require ... bahasa/bahasa.php`. Terjemahan: `bahasa/en.js`. Data yang disimpan tidak diubah.
