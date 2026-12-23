# StokKu (PHP 8.2 + SQLite)

Inventori dengan lejar pergerakan, pembekal, pesanan belian (PO) dan cadangan beli semula.

## Pasang di cPanel (3 langkah)
1. **File Manager** → muat naik & ekstrak ZIP ke folder pilihan (cth `public_html/stokku`). PHP mesti 8.1+ (disyorkan 8.2) dengan sambungan `pdo_sqlite` (lalai di cPanel).
2. Buka `https://domain-anda/stokku/` → ia terus ke **pasang.php**: isi nama, e-mel, kata laluan (10+ aksara). Tanda "data contoh" jika mahu mencuba. `pasang.php` memadam dirinya selepas siap (jika tidak, padam sendiri).
3. Log masuk. Selesai.

## Ciri & peraturan
- Stok = jumlah lejar (tidak boleh diubah terus); baki tidak boleh negatif
- Pelarasan wajib ada sebab; semua pergerakan direkod bersama pengguna dan masa
- PO: Draf → Dihantar → Diterima (stok masuk automatik, kos dikemas kini)
- Cadangan beli: stok + PO belum terima ≤ minimum, dikumpul ikut pembekal; cipta draf PO satu klik
- Nilai stok, laporan, CSV

## Keselamatan & data
- Data dalam `data/app.sqlite` (dilindungi `.htaccess` pada Apache/LiteSpeed). **Lebih selamat:** salin `config.sample.php` → `config.php` dan set `data_dir` ke folder di luar `public_html`.
- Kata laluan `password_hash`, kunci akaun selepas 5 kali salah, CSRF pada semua borang, PDO prepared, output dilepas, log aktiviti.
- **Sandaran:** muat turun `data/app.sqlite` berkala (atau Cron cPanel). Hidupkan HTTPS (AutoSSL) sebelum guna sebenar.
- Semua data contoh adalah rekaan.

## Ubah suai
Tetapan dalam `app.php`. Tambah halaman: letak fail `.php` (mula dengan `require __DIR__.'/inc/boot.php';`) dan satu baris dalam `app.php` → `nav`. Logik perniagaan dalam `fungsi.php`.

## Bahasa
BM dan English. Tekan **English** di halaman log masuk atau menu. English sebagai bahasa asal: `'bahasa' => 'en'` dalam `config.php`.
