# TiketAcara (PHP 8.2 + SQLite)

Jualan tiket acara: halaman awam beli tiket, kod promosi, imbas di pintu, laporan.

## Pasang di cPanel (3 langkah)
1. **File Manager** → muat naik & ekstrak ZIP ke folder pilihan (cth `public_html/tiketacara`). PHP mesti 8.1+ (disyorkan 8.2) dengan sambungan `pdo_sqlite` (lalai di cPanel).
2. Buka `https://domain-anda/tiketacara/` → ia terus ke **pasang.php**: isi nama, e-mel, kata laluan (10+ aksara). Tanda "data contoh" jika mahu mencuba. `pasang.php` memadam dirinya selepas siap (jika tidak, padam sendiri).
3. Log masuk. Selesai.

## Ciri & peraturan
- Had kapasiti dan 6 tiket seorang (ikut telefon); kunci transaksi elak jual berlebihan serentak
- Kod promosi `AWAL10` hanya untuk pembelian ≥ 14 hari sebelum acara (boleh ubah di Kod promosi)
- Imbas pintu: kod palsu / acara lain / sudah digunakan / acara belum bermula ditolak
- Pembatalan hingga 2 hari sebelum acara (`app.php` → `batal_hari`)
- Halaman awam: `acara.php`, `beli.php`, `tiket.php`

**Penting:** versi ini tidak memproses bayaran dalam talian. Sambungkan HitPay/Billplz (webhook mengesahkan bayaran sebelum tiket dikeluarkan) sebelum menjual tiket berbayar.

## Keselamatan & data
- Data dalam `data/app.sqlite` (dilindungi `.htaccess` pada Apache/LiteSpeed). **Lebih selamat:** salin `config.sample.php` → `config.php` dan set `data_dir` ke folder di luar `public_html`.
- Kata laluan `password_hash`, kunci akaun selepas 5 kali salah, CSRF pada semua borang, PDO prepared, output dilepas, log aktiviti.
- **Sandaran:** muat turun `data/app.sqlite` berkala (atau Cron cPanel). Hidupkan HTTPS (AutoSSL) sebelum guna sebenar.
- Semua data contoh adalah rekaan.

## Ubah suai
Tetapan dalam `app.php`. Tambah halaman: letak fail `.php` (mula dengan `require __DIR__.'/inc/boot.php';`) dan satu baris dalam `app.php` → `nav`. Logik perniagaan dalam `fungsi.php`.

## Bahasa
BM dan English. Tekan **English** di halaman log masuk atau menu. English sebagai bahasa asal: `'bahasa' => 'en'` dalam `config.php`.
