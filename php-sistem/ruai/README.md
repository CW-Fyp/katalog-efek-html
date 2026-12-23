# Ruai (PHP 8.2 + SQLite)

Pengurusan studio kecil: projek, temu janji, mesej pasukan dan invois. Rupa sama seperti templat `dash-ruai`.

## Pasang di cPanel (3 langkah)
1. **File Manager** → muat naik & ekstrak ZIP ke folder pilihan (cth `public_html/ruai`). PHP mesti 8.1+ (disyorkan 8.2) dengan sambungan `pdo_sqlite` (lalai di cPanel).
2. Buka `https://domain-anda/ruai/` → ia terus ke **pasang.php**: isi nama, e-mel, kata laluan (10+ aksara). Tanda "data contoh" jika mahu mencuba. `pasang.php` memadam dirinya selepas siap (jika tidak, padam sendiri).
3. Log masuk. Selesai.

## Ciri & peraturan
- Projek dikongsi satu pasukan: nama tidak boleh berulang, tarikh akhir projek baharu tidak boleh lampau
- Projek yang ada invois tidak boleh dipadam
- Temu janji peribadi: satu masa satu temu janji; pengguna lain tidak nampak
- Mesej antara pengguna sistem (kira belum dibaca). Tambah rakan di menu **Pengguna**
- Invois bernombor `INV-TAHUN-0001` berjujukan, jumlah disimpan dalam sen, cetak/PDF, CSV. Hanya admin boleh membatalkan bayaran

## Keselamatan & data
- Data dalam `data/app.sqlite` (dilindungi `.htaccess` pada Apache/LiteSpeed). **Lebih selamat:** salin `config.sample.php` → `config.php` dan set `data_dir` ke folder di luar `public_html`.
- Kata laluan `password_hash`, kunci akaun selepas 5 kali salah, CSRF pada semua borang, PDO prepared, output dilepas, log aktiviti.
- **Sandaran:** muat turun `data/app.sqlite` berkala (atau Cron cPanel). Hidupkan HTTPS (AutoSSL) sebelum guna sebenar.
- Semua data contoh adalah rekaan.

## Ubah suai
Tetapan dalam `app.php`. Tambah halaman: letak fail `.php` (mula dengan `require __DIR__.'/inc/boot.php';`) dan satu baris dalam `app.php` → `nav`. Logik perniagaan dalam `fungsi.php`, rupa dalam `assets/tema.css`.

## Bahasa
BM dan English. Tekan **English** di halaman log masuk atau menu. English sebagai bahasa asal: `'bahasa' => 'en'` dalam `config.php`.
