# Kit PHP — header.php & footer.php berasingan (untuk cPanel)

Templat `korporat.html` yang ditukar menjadi laman PHP berbilang page. Header dan footer ditulis **sekali** sahaja, jadi bila tambah page baru cuma perlu muat naik fail page itu (dan `config.php` jika menu berubah).

> GitHub Pages tidak boleh jalankan PHP. Muat turun folder `korporat/` (atau `korporat-php-kit.zip`) dan muat naik ke cPanel.

## Struktur

```
korporat/
├── index.php            Laman utama (hero, statistik, 3 produk, kenapa kami, proses)
├── produk.php           Semua produk + tapis ikut jenis (?jenis=PENGEDAP)
├── tentang.php          Contoh page tambahan (cara tambah page baru)
├── hubungi.php          Borang sebut harga (semak input, CSRF, honeypot, simpan CSV)
├── includes/
│   ├── config.php       Nama syarikat, telefon, menu (NAV), senarai PRODUK, fungsi e()
│   ├── header.php       <head>, bar atas, menu (aktif ikut page), buka <main>
│   ├── footer.php       Tutup <main>, footer, skrip
│   └── .htaccess        Halang fail include dibuka terus
├── css/style.css        Gaya dari templat + menu mobile
├── js/main.js           Animasi ringan (count-up, reveal, bayang nav)
├── data/.htaccess       Folder pertanyaan.csv — tidak boleh dibuka orang luar
└── .htaccess            Tiada senarai folder, index.php sebagai laman utama
```

## Cara muat naik ke cPanel

1. cPanel → **File Manager** → `public_html` (atau folder subdomain).
2. Upload `korporat-php-kit.zip` → klik kanan → **Extract**. Pindahkan isi folder `korporat/` ke tempat yang awak mahu.
3. Buka domain awak. Siap.
4. Pastikan folder `data/` boleh ditulis (biasanya 755 sudah cukup di cPanel).

## Cara tambah page baru

1. Salin `tentang.php` → namakan contohnya `kerjaya.php`, tukar `$pageTitle` dan kandungan.
2. Tambah satu baris dalam `NAV` di `includes/config.php`:
   `'kerjaya.php' => 'Kerjaya',`
3. Muat naik `kerjaya.php` dan `includes/config.php` sahaja. Header & footer semua page terus ada menu baru.

Setiap page ikut corak yang sama:

```php
<?php
$pageTitle = 'Tajuk page';
require __DIR__ . '/includes/header.php';
?>
  ... HTML kandungan page ...
<?php require __DIR__ . '/includes/footer.php'; ?>
```

## Versi PHP: 8.2 atau 8.5?

- **Pendapat saya: guna PHP 8.2 di cPanel** untuk kit ini. Ia versi yang paling biasa di hosting awak, stabil, dan semua kod di sini serasi.
- Kod ini juga **diuji dan berjalan di PHP 8.3**, dan tidak guna ciri yang dibuang dalam 8.4/8.5 (contohnya `fputcsv` diberi parameter `escape` secara jelas untuk elak amaran *deprecated* 8.4+).
- Jika mahu cuba 8.5 (lebih laju sedikit, sokongan keselamatan lebih lama), boleh tukar di cPanel → **Select PHP Version / MultiPHP Manager**. Jika ada masalah, tukar balik ke 8.2.

## Borang hubungi

- Input disemak di pelayan (nama, telefon, e-mel), bukan di pelayar sahaja.
- Token **CSRF** (sesi) dan medan **honeypot** untuk tolak bot mudah.
- Semua output guna `e()` (`htmlspecialchars`) untuk elak XSS.
- Pertanyaan disimpan ke `data/pertanyaan.csv` (dibuka dengan Excel). Nilai yang bermula dengan `= + - @` diberi `'` di depan untuk elak *CSV injection*.
- Untuk hantar e-mel juga: buang komen pada baris `mail(...)` dalam `hubungi.php`. Untuk e-mel yang lebih pasti sampai, guna SMTP (contohnya PHPMailer) dengan akaun e-mel cPanel.

## Data rekaan

Nama syarikat, alamat, telefon dan e-mel ialah rekaan. Tukar dalam `includes/config.php` dan `hubungi.php`.
