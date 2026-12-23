# KurierKu (PHP 8.2 + SQLite)

Sistem kurier kecil: tempahan bungkusan + yuran ikut berat, label cetak, dispatch & rider, jejak awam, COD.

## Pasang di cPanel (3 langkah)
1. **File Manager** → muat naik & ekstrak ZIP ke folder pilihan (cth `public_html/kurierku`). PHP mesti 8.1+ (disyorkan 8.2) dengan sambungan `pdo_sqlite` (lalai di cPanel).
2. Buka `https://domain-anda/kurierku/` → ia terus ke **pasang.php**: isi nama, e-mel, kata laluan (10+ aksara). Tanda "data contoh" jika mahu mencuba. `pasang.php` memadam dirinya selepas siap (jika tidak, padam sendiri).
3. Log masuk. Selesai.

## Ciri & peraturan
- Tempahan dengan yuran ikut berat (jadual dalam `fungsi.php`), nombor AWB unik
- Papan dispatch: status mesti ikut urutan; tidak boleh "Dalam penghantaran" tanpa rider
- 3 kali gagal hantar → bungkusan dipulangkan secara automatik
- Halaman jejak awam (`jejak.php`) dengan nama penerima disamarkan
- COD: jumlah perlu diserahkan rider direkod dan diselaraskan
- Label cetak, laporan + CSV

Halaman awam: `jejak.php?awb=...` (tanpa log masuk).

## Keselamatan & data
- Data dalam `data/app.sqlite` (dilindungi `.htaccess` pada Apache/LiteSpeed). **Lebih selamat:** salin `config.sample.php` → `config.php` dan set `data_dir` ke folder di luar `public_html`.
- Kata laluan `password_hash`, kunci akaun selepas 5 kali salah, CSRF pada semua borang, PDO prepared, output dilepas, log aktiviti.
- **Sandaran:** muat turun `data/app.sqlite` berkala (atau Cron cPanel). Hidupkan HTTPS (AutoSSL) sebelum guna sebenar.
- Semua data contoh adalah rekaan.

## Ubah suai
Tetapan dalam `app.php`. Tambah halaman: letak fail `.php` (mula dengan `require __DIR__.'/inc/boot.php';`) dan satu baris dalam `app.php` → `nav`. Logik perniagaan dalam `fungsi.php`.

## Bahasa
BM dan English. Tekan **English** di halaman log masuk atau menu. English sebagai bahasa asal: `'bahasa' => 'en'` dalam `config.php`.
