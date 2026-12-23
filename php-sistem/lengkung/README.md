# Lengkung (PHP 8.2 + SQLite)

Perancang harian: tugasan, acara, nota dan analitik. Rupa sama seperti templat `dash-lengkung`.

## Pasang di cPanel (3 langkah)
1. **File Manager** → muat naik & ekstrak ZIP ke folder pilihan (cth `public_html/lengkung`). PHP mesti 8.1+ (disyorkan 8.2) dengan sambungan `pdo_sqlite` (lalai di cPanel).
2. Buka `https://domain-anda/lengkung/` → ia terus ke **pasang.php**: isi nama, e-mel, kata laluan (10+ aksara). Tanda "data contoh" jika mahu mencuba. `pasang.php` memadam dirinya selepas siap (jika tidak, padam sendiri).
3. Log masuk. Selesai.

## Ciri & peraturan
- Data setiap pengguna berasingan sepenuhnya (setiap pertanyaan ditapis `user_id`)
- Acara tidak boleh bertindih atau melepasi tengah malam; acara bersebelahan dibenarkan
- Tanda siap menyimpan kemajuan asal, jadi boleh dipulihkan
- Notifikasi dijana daripada tugasan lewat, tugasan hari ini dan acara hari ini
- Analitik 7 hari, kadar siap ikut masa, carian, CSV, tema gelap disimpan ikut akaun

## Keselamatan & data
- Data dalam `data/app.sqlite` (dilindungi `.htaccess` pada Apache/LiteSpeed). **Lebih selamat:** salin `config.sample.php` → `config.php` dan set `data_dir` ke folder di luar `public_html`.
- Kata laluan `password_hash`, kunci akaun selepas 5 kali salah, CSRF pada semua borang, PDO prepared, output dilepas, log aktiviti.
- **Sandaran:** muat turun `data/app.sqlite` berkala (atau Cron cPanel). Hidupkan HTTPS (AutoSSL) sebelum guna sebenar.
- Semua data contoh adalah rekaan.

## Ubah suai
Tetapan dalam `app.php`. Tambah halaman: letak fail `.php` (mula dengan `require __DIR__.'/inc/boot.php';`) dan satu baris dalam `app.php` → `nav`. Logik perniagaan dalam `fungsi.php`, rupa dalam `assets/tema.css`.

## Bahasa
BM dan English. Tekan **English** di halaman log masuk atau menu. English sebagai bahasa asal: `'bahasa' => 'en'` dalam `config.php`.
