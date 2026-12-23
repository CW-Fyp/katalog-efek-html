# Invoisku (PHP 8.2 + SQLite)

Invois, bayaran separa, umur hutang dan untung rugi ringkas untuk perniagaan kecil.

## Pasang di cPanel (3 langkah)
1. **File Manager** → muat naik & ekstrak ZIP ke folder pilihan (cth `public_html/invoisku`). PHP mesti 8.1+ (disyorkan 8.2) dengan sambungan `pdo_sqlite` (lalai di cPanel).
2. Buka `https://domain-anda/invoisku/` → ia terus ke **pasang.php**: isi nama, e-mel, kata laluan (10+ aksara). Tanda "data contoh" jika mahu mencuba. `pasang.php` memadam dirinya selepas siap (jika tidak, padam sendiri).
3. Log masuk. Selesai.

## Ciri & peraturan
- Nombor invois berjujukan `INV-TAHUN-0001` dikeluarkan semasa dihantar (draf tiada nombor, tiada jurang)
- Invois yang dikeluarkan dikunci: item/diskaun tidak boleh diubah; batal (admin, wajib sebab) mengekalkan nombor
- SST dikira atas jumlah selepas diskaun; kadar dibekukan pada invois (`app.php` → `sst_peratus`)
- Bayaran separa; tidak boleh melebihi baki atau mendahului tarikh invois
- Umur hutang (belum due, 1–30, 31–60, 61+), peringatan WhatsApp, untung tunai, CSV

Kadar SST dan maklumat syarikat dalam `app.php`. Laporan cukai ialah anggaran; rujuk akauntan.

## Keselamatan & data
- Data dalam `data/app.sqlite` (dilindungi `.htaccess` pada Apache/LiteSpeed). **Lebih selamat:** salin `config.sample.php` → `config.php` dan set `data_dir` ke folder di luar `public_html`.
- Kata laluan `password_hash`, kunci akaun selepas 5 kali salah, CSRF pada semua borang, PDO prepared, output dilepas, log aktiviti.
- **Sandaran:** muat turun `data/app.sqlite` berkala (atau Cron cPanel). Hidupkan HTTPS (AutoSSL) sebelum guna sebenar.
- Semua data contoh adalah rekaan.

## Ubah suai
Tetapan dalam `app.php`. Tambah halaman: letak fail `.php` (mula dengan `require __DIR__.'/inc/boot.php';`) dan satu baris dalam `app.php` → `nav`. Logik perniagaan dalam `fungsi.php`.

## Bahasa
BM dan English. Tekan **English** di halaman log masuk atau menu. English sebagai bahasa asal: `'bahasa' => 'en'` dalam `config.php`.
