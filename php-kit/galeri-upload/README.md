# Kit PHP 8.2: Galeri Imej & Muat Naik Selamat (cPanel)

Kit permulaan PHP 8.2 untuk membina muat naik gambar dan galeri responsif tanpa kerentanan *web shell*:
- **Pengesahan MIME sebenar** melalui `finfo_file()` (`FILEINFO_MIME_TYPE`) + `getimagesize()` — hanya `image/jpeg`, `image/png`, dan `image/webp`.
- **Had saiz 2 MB** untuk mengelakkan penuh ruang cakera pelayan.
- **Nama fail rawak** (`bin2hex(random_bytes(16))`) + sambungan daripada peta senarai putih (nama fail asal tidak pernah digunakan).
- **Padam fail selamat** melalui `POST` + token CSRF (`hash_equals`) + `basename()` + regex ketat + pengesahan `realpath()`.
- **Pertahanan folder `uploads/.htaccess`**: mematikan enjin PHP (`php_flag engine off`), menyekat `.php`/`.phtml`/`.svg`, dan mematikan penyenaraian direktori (`Options -Indexes`).

## Struktur Fail
```text
galeri-upload/
├── index.php          # Galeri responsif + borang muat naik + butang padam (CSRF)
├── upload.php         # Semakan CSRF, had 2MB, finfo_file(), getimagesize(), nama rawak
├── padam.php          # Padam melalui POST + CSRF + semakan basename() & realpath()
├── .htaccess          # Header keselamatan & sekat fail dokumentasi/log
├── uploads/
│   └── .htaccess      # Matikan pelaksanaan PHP & skrip dalam folder uploads/
└── README.md
```

## Langkah Pemasangan di cPanel
1. Muat naik dan ekstrak fail ZIP ke `public_html/galeri/` (atau folder pilihan anda).
2. Pastikan PHP 8.2+ dan sambungan **`fileinfo`** aktif dalam cPanel → *Select PHP Version*.
3. Pastikan folder `uploads/` boleh ditulis oleh PHP (biasanya keizinan `0755`).
4. **Penting untuk sistem produksi:** Jika galeri ini hanya untuk admin, tambah semakan log masuk (`require_login()`) di bahagian atas `index.php`, `upload.php`, dan `padam.php`.

## Ujian Tempatan (Laragon / XAMPP / PHP CLI)
```bash
php -S localhost:8081
```
Buka `http://localhost:8081/index.php` dan uji cuba muat naik fail `.jpg` sah serta fail `.php` atau `.txt` yang ditukar nama kepada `.jpg` — semakan `finfo_file()` akan menolak fail palsu serta-merta.

## Bahasa
BM dan English. Tekan **English** / **Bahasa Melayu** pada laman, atau buka dengan `?bahasa=en`. Untuk English sebagai bahasa asal, tambah `define('BAHASA_ASAL', 'en');` sebelum baris `require ... bahasa/bahasa.php`. Terjemahan: `bahasa/en.js`. Data yang disimpan tidak diubah.
