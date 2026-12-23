# RumahSewa (PHP 8.2 + SQLite)

Sistem tuan rumah yang siap pasang: rumah, penyewa, bayaran + resit, tunggakan dengan denda & WhatsApp, aduan & kos baiki, perjanjian boleh cetak, laporan tahunan + CSV, pengguna & log aktiviti.

## Pasang di cPanel (3 langkah)
1. **File Manager** → muat naik & ekstrak ZIP ke folder pilihan (cth `public_html/rumahsewa`). PHP mesti 8.1+ (disyorkan 8.2) dengan sambungan `pdo_sqlite` (lalai di cPanel).
2. Buka `https://domain-anda/rumahsewa/` → ia terus ke **pasang.php**: isi nama, e-mel, kata laluan (10+ aksara). Tanda "data contoh" jika mahu mencuba. Fail `pasang.php` memadam dirinya selepas siap (jika tidak, padam sendiri).
3. Log masuk. Selesai. Tambah rumah → penyewa → rekod bayaran.

## Keselamatan & data
- Data dalam `data/app.sqlite` (dilindungi `.htaccess`). **Lebih selamat:** salin `config.sample.php` → `config.php` dan set `data_dir` ke folder di luar `public_html`.
- Kata laluan `password_hash`, kunci akaun 5 kali salah, CSRF pada semua borang, PDO prepared, output dilepas (`e()`).
- **Sandaran:** muat turun `data/app.sqlite` berkala, atau gunakan Cron cPanel (lihat halaman Belajar *Cron, backup & log*).
- Hidupkan HTTPS (AutoSSL) sebelum guna sebenar.

## Ubah suai
- Peratus denda & tempoh rahmat: `app.php`. Tambah halaman: letak fail `.php` (mula dengan `require __DIR__.'/inc/boot.php';`) dan satu baris dalam `app.php` → `nav`.
- Perjanjian dalam `perjanjian.php` ialah templat contoh; semak dengan peguam.

## Bahasa
BM dan English. Tekan **English** di halaman log masuk atau menu. English sebagai bahasa asal: `'bahasa' => 'en'` dalam `config.php`.
