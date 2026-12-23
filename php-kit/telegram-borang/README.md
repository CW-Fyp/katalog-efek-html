# Kit PHP 8.2: Borang Pertanyaan & Notifikasi Telegram (cPanel)

Kit permulaan PHP 8.2 tanpa pangkalan data untuk borang pertanyaan atau tempahan SME/FYP:
- **Borang responsif** dengan pengesahan CSRF (`hash_equals`), medan honeypot anti-bot, dan **had kadar cubaan sesi** (maksimum 5 penghantaran / 10 minit).
- **Simpanan CSV sandaran** (`data/pertanyaan.csv`) dengan kunci fail `flock()` serta perlindungan daripada *CSV Formula Injection*.
- **Notifikasi Telegram Bot API** (`sendMessage`) menggunakan cURL PHP.
- **Keselamatan Apache/cPanel**: `.htaccess` menyekat akses terus ke `config.php` dan folder `data/`.

## Struktur Fail
```text
telegram-borang/
├── index.php          # Borang pertanyaan responsif + CSRF + status baki cubaan
├── hantar.php         # Validasi, simpan CSV sandaran, hantar Telegram via cURL, PRG redirect
├── config.sample.php  # Templat konfigurasi (salin kepada config.php)
├── .htaccess          # Header keselamatan & sekat fail konfigurasi/log
├── data/
│   └── .htaccess      # Sekat pelayar muat turun data/pertanyaan.csv
└── README.md
```

## Langkah Pemasangan di cPanel
1. Muat naik dan ekstrak fail ZIP ke folder `public_html/pertanyaan/` (atau sub-folder pilihan anda).
2. Salin `config.sample.php` menjadi **`config.php`**.
3. Cipta bot Telegram melalui **@BotFather** (`/newbot`) untuk mendapatkan `telegram_token`.
4. Dapatkan `telegram_chat_id` (hantar satu mesej kepada bot anda, kemudian buka `https://api.telegram.org/bot<TOKEN>/getUpdates` untuk melihat nombor `chat.id`).
5. Masukkan `telegram_token` dan `telegram_chat_id` ke dalam `config.php`.
6. Pastikan PHP 8.2+ dan sambungan `curl` diaktifkan dalam cPanel → *Select PHP Version*.

> **Nota:** Walaupun `telegram_token` belum diisi, borang tetap berfungsi penuh dan menyimpan setiap pertanyaan ke `data/pertanyaan.csv`.

## Ujian Tempatan (Laragon / XAMPP / PHP CLI)
```bash
php -S localhost:8080
```
Kemudian buka `http://localhost:8080/index.php` dalam pelayar anda.

## Bahasa
BM dan English. Tekan **English** / **Bahasa Melayu** pada laman, atau buka dengan `?bahasa=en`. Untuk English sebagai bahasa asal, tambah `define('BAHASA_ASAL', 'en');` sebelum baris `require ... bahasa/bahasa.php`. Terjemahan: `bahasa/en.js`. Data yang disimpan tidak diubah.
