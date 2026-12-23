# PosKu (PHP 8.2 + SQLite)

Kaunter jualan kedai kecil: troli pantas, imbas kod bar, resit, stok automatik, tutup hari.

## Pasang di cPanel (3 langkah)
1. **File Manager** → muat naik & ekstrak ZIP ke folder pilihan (cth `public_html/posku`). PHP mesti 8.1+ (disyorkan 8.2) dengan sambungan `pdo_sqlite` (lalai di cPanel).
2. Buka `https://domain-anda/posku/` → ia terus ke **pasang.php**: isi nama, e-mel, kata laluan (10+ aksara). Tanda "data contoh" jika mahu mencuba. `pasang.php` memadam dirinya selepas siap (jika tidak, padam sendiri).
3. Log masuk. Selesai.

## Ciri & peraturan
- Harga SENTIASA dibaca semula dari pangkalan data di pelayan (klien tidak boleh ubah harga)
- Stok ditolak dalam transaksi berkunci; tidak boleh jual melebihi stok atau produk tidak aktif
- Tunai: baki dikira; QR/Kad: jumlah tepat
- Batal jualan (admin, wajib sebab) memulangkan stok
- Tutup hari: kira tunai laci, beza wajib nota; selepas tutup tiada jualan/batal
- Laporan produk terlaris, untung kasar, CSV

Pengimbas kod bar USB berfungsi seperti papan kekunci: fokus pada kotak carian di kaunter dan imbas.

## Keselamatan & data
- Data dalam `data/app.sqlite` (dilindungi `.htaccess` pada Apache/LiteSpeed). **Lebih selamat:** salin `config.sample.php` → `config.php` dan set `data_dir` ke folder di luar `public_html`.
- Kata laluan `password_hash`, kunci akaun selepas 5 kali salah, CSRF pada semua borang, PDO prepared, output dilepas, log aktiviti.
- **Sandaran:** muat turun `data/app.sqlite` berkala (atau Cron cPanel). Hidupkan HTTPS (AutoSSL) sebelum guna sebenar.
- Semua data contoh adalah rekaan.

## Ubah suai
Tetapan dalam `app.php`. Tambah halaman: letak fail `.php` (mula dengan `require __DIR__.'/inc/boot.php';`) dan satu baris dalam `app.php` → `nav`. Logik perniagaan dalam `fungsi.php`.

## Bahasa
BM dan English. Tekan **English** di halaman log masuk atau menu. English sebagai bahasa asal: `'bahasa' => 'en'` dalam `config.php`.
