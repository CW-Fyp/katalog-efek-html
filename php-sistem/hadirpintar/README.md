# HadirPintar (PHP 8.2 + SQLite)

Kehadiran dengan kiosk PIN, cuti dengan baki, laporan bulanan dan slip gaji anggaran.

## Pasang di cPanel (3 langkah)
1. **File Manager** → muat naik & ekstrak ZIP ke folder pilihan (cth `public_html/hadirpintar`). PHP mesti 8.1+ (disyorkan 8.2) dengan sambungan `pdo_sqlite` (lalai di cPanel).
2. Buka `https://domain-anda/hadirpintar/` → ia terus ke **pasang.php**: isi nama, e-mel, kata laluan (10+ aksara). Tanda "data contoh" jika mahu mencuba. `pasang.php` memadam dirinya selepas siap (jika tidak, padam sendiri).
3. Log masuk. Selesai.

## Ciri & peraturan
- Kiosk `kiosk.php`: ID staf + PIN (disimpan sebagai hash); 5 kali salah → kunci 10 minit
- Punch pertama = masuk, kedua = keluar (minimum 1 minit), ketiga ditolak
- Cuti: hujung minggu dan cuti umum tidak dikira; semak baki tahunan dan pertindihan; kelulusan admin
- Pembetulan kehadiran oleh admin wajib ada sebab dan direkod dalam log audit
- Laporan bulanan: lewat, OT, tidak hadir; slip gaji cetak

**Gaji ialah anggaran ringkas** (tiada KWSP/PERKESO/SIP/PCB). Data contoh: staf #1 PIN 1111, #2 PIN 2222, #3 PIN 3333 — tukar semua PIN sebelum guna sebenar. Kemas kini senarai Cuti umum setiap tahun.

## Keselamatan & data
- Data dalam `data/app.sqlite` (dilindungi `.htaccess` pada Apache/LiteSpeed). **Lebih selamat:** salin `config.sample.php` → `config.php` dan set `data_dir` ke folder di luar `public_html`.
- Kata laluan `password_hash`, kunci akaun selepas 5 kali salah, CSRF pada semua borang, PDO prepared, output dilepas, log aktiviti.
- **Sandaran:** muat turun `data/app.sqlite` berkala (atau Cron cPanel). Hidupkan HTTPS (AutoSSL) sebelum guna sebenar.
- Semua data contoh adalah rekaan.

## Ubah suai
Tetapan dalam `app.php`. Tambah halaman: letak fail `.php` (mula dengan `require __DIR__.'/inc/boot.php';`) dan satu baris dalam `app.php` → `nav`. Logik perniagaan dalam `fungsi.php`.

## Bahasa
BM dan English. Tekan **English** di halaman log masuk atau menu. English sebagai bahasa asal: `'bahasa' => 'en'` dalam `config.php`.
