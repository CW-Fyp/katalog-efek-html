# Kit PHP untuk cPanel

Dua kit + satu alat:

| Kit | Isi | Pangkalan data |
|---|---|---|
| `korporat/` | Laman syarikat 4 page, borang sebut harga | Tiada (simpan ke CSV) |
| `restoran/` | Laman restoran, menu, **tempahan meja dengan had kapasiti**, **panel admin**, notifikasi e-mel/Telegram, semakan pemasangan | MySQL (PDO) |
| `homestay/` | Laman tempahan homestay penuh (Teratak.my): carian, butiran, log masuk/daftar, Tempahan Saya, ulasan, portal admin (Chart.js), chatbot Mak Teh, PWA | MySQL (`homestay/database.sql`) |
| `rumahsewa/` | Versi SEBENAR templat `penuh-rumahsewa`: log masuk `password_hash`, CSRF, PDO, tunggakan + denda, bayaran dengan `UNIQUE` supaya tiada duplikasi | MySQL (`rumahsewa/database.sql`) |
| `waktu-solat/` | Proksi + cache waktu solat JAKIM (untuk templat masjid) | Tiada (cache fail) |

Muat turun: `korporat-php-kit.zip`, `restoran-php-kit.zip`, `homestay-php-kit.zip`, `rumahsewa-php-kit.zip`, `waktu-solat-php.zip`.

**Fail SQL rujukan** ada dalam folder [`sql/`](sql/) (jadual, data contoh, semua pertanyaan yang dipakai PHP). Ia tidak berjalan di GitHub Pages — salin ke phpMyAdmin di cPanel.

**Kenapa MySQL tetapi ada demo HTML?** GitHub Pages hanya boleh hos fail statik (HTML/CSS/JS), tiada PHP atau SQL. Jadi kit sebenar guna **PHP + MySQL di cPanel**, manakala `demo-restoran.html` meniru aliran yang sama (tempah → had kapasiti → admin tukar status → pautan WhatsApp) menggunakan **localStorage** pelayar supaya boleh dicuba terus di GitHub Pages.

---

# Kit 1: Korporat — header.php & footer.php berasingan

Templat `korporat.html` yang ditukar menjadi laman PHP berbilang page. Header dan footer ditulis **sekali** sahaja, jadi bila tambah page baru cuma perlu muat naik fail page itu (dan `config.php` jika menu berubah).

> GitHub Pages tidak boleh jalankan PHP. Muat turun folder `korporat/` (atau `korporat-php-kit.zip`) dan muat naik ke cPanel.

## Struktur

```
korporat/
├── index.php            Laman utama (hero, statistik, 3 produk, kenapa kami, proses)
├── produk.php           Semua produk + tapis ikut jenis (?jenis=PENGEDAP)
├── tentang.php          Contoh page tambahan (cara tambah page baru)
├── hubungi.php          Borang sebut harga (semak input, CSRF, honeypot, simpan CSV)
├── includes/
│   ├── config.php       Nama syarikat, telefon, menu (NAV), senarai PRODUK, fungsi e()
│   ├── header.php       <head>, bar atas, menu (aktif ikut page), buka <main>
│   ├── footer.php       Tutup <main>, footer, skrip
│   └── .htaccess        Halang fail include dibuka terus
├── css/style.css        Gaya dari templat + menu mobile
├── js/main.js           Animasi ringan (count-up, reveal, bayang nav)
├── data/.htaccess       Folder pertanyaan.csv — tidak boleh dibuka orang luar
└── .htaccess            Tiada senarai folder, index.php sebagai laman utama
```

## Cara muat naik ke cPanel

1. cPanel → **File Manager** → `public_html` (atau folder subdomain).
2. Upload `korporat-php-kit.zip` → klik kanan → **Extract**. Pindahkan isi folder `korporat/` ke tempat yang awak mahu.
3. Buka domain awak. Siap.
4. Pastikan folder `data/` boleh ditulis (biasanya 755 sudah cukup di cPanel).

## Cara tambah page baru

1. Salin `tentang.php` → namakan contohnya `kerjaya.php`, tukar `$pageTitle` dan kandungan.
2. Tambah satu baris dalam `NAV` di `includes/config.php`:
   `'kerjaya.php' => 'Kerjaya',`
3. Muat naik `kerjaya.php` dan `includes/config.php` sahaja. Header & footer semua page terus ada menu baru.

Setiap page ikut corak yang sama:

```php
<?php
$pageTitle = 'Tajuk page';
require __DIR__ . '/includes/header.php';
?>
  ... HTML kandungan page ...
<?php require __DIR__ . '/includes/footer.php'; ?>
```

## Versi PHP: 8.2 atau 8.5?

- **Pendapat saya: guna PHP 8.2 di cPanel** untuk kit ini. Ia versi yang paling biasa di hosting awak, stabil, dan semua kod di sini serasi.
- Kod ini juga **diuji dan berjalan di PHP 8.3**, dan tidak guna ciri yang dibuang dalam 8.4/8.5 (contohnya `fputcsv` diberi parameter `escape` secara jelas untuk elak amaran *deprecated* 8.4+).
- Jika mahu cuba 8.5 (lebih laju sedikit, sokongan keselamatan lebih lama), boleh tukar di cPanel → **Select PHP Version / MultiPHP Manager**. Jika ada masalah, tukar balik ke 8.2.

## Borang hubungi

- Input disemak di pelayan (nama, telefon, e-mel), bukan di pelayar sahaja.
- Token **CSRF** (sesi) dan medan **honeypot** untuk tolak bot mudah.
- Semua output guna `e()` (`htmlspecialchars`) untuk elak XSS.
- Pertanyaan disimpan ke `data/pertanyaan.csv` (dibuka dengan Excel). Nilai yang bermula dengan `= + - @` diberi `'` di depan untuk elak *CSV injection*.
- Untuk hantar e-mel juga: buang komen pada baris `mail(...)` dalam `hubungi.php`. Untuk e-mel yang lebih pasti sampai, guna SMTP (contohnya PHPMailer) dengan akaun e-mel cPanel.

## Data rekaan

Nama syarikat, alamat, telefon dan e-mel ialah rekaan. Tukar dalam `includes/config.php` dan `hubungi.php`.


---

# Kit 2: Restoran + tempahan MySQL

```
restoran/
├── index.php          Laman utama (hero, kisah, menu bertab, galeri)
├── menu.php           Menu penuh (data dari MENU dalam config.php)
├── tempah.php         Borang tempahan → semak input → semak kapasiti slot → INSERT
├── install.sql        Cipta jadual `tempahan` (jalankan sekali di phpMyAdmin)
├── includes/
│   ├── config.php     DB_*, ADMIN_USER/ADMIN_HASH, SLOT_MASA, KAPASITI, MENU, db(), e(), csrf_*()
│   ├── notify.php     Notifikasi tempahan baru (e-mel mail() + Telegram bot), pilihan
│   ├── header.php     <head> + menu (aktif ikut page) + menu hamburger mobile (CSS sahaja)
│   └── footer.php     Footer + data menu ke JS (json_encode)
├── admin/
│   ├── login.php      Log masuk (password_verify, had 5 cubaan setiap sesi)
│   ├── index.php      Senarai tempahan ikut tarikh, ringkasan slot, tukar status, butang "Sahkan via WhatsApp"
│   ├── semak.php      Semakan pemasangan: versi PHP, pdo_mysql, sambungan DB, jadual, uji INSERT (rollback), HTTPS
│   ├── logout.php
│   └── _auth.php      Sesi selamat + wajib log masuk
├── css/style.css · js/main.js
└── .htaccess          Halang install.sql/README, tiada senarai folder
```

## Cara pasang di cPanel

1. **MySQL Databases** → cipta pangkalan data (contoh `akaun_restoran`) dan pengguna, beri **ALL PRIVILEGES**.
2. **phpMyAdmin** → pilih pangkalan data → tab **SQL** → tampal isi `install.sql` → Go.
3. Muat naik isi folder `restoran/` ke `public_html` (atau subdomain).
4. Edit `includes/config.php`:
   - `DB_DSN`, `DB_USER`, `DB_PASS` ikut langkah 1.
   - **Tukar kata laluan admin.** Kata laluan asal ialah `tukar-kata-laluan-ini`. Jana hash baru:
     `php -r "echo password_hash('kata-laluan-baru', PASSWORD_DEFAULT);"` (atau guna mana-mana fail PHP sekali guna), kemudian tampal ke `ADMIN_HASH`.
   - `SLOT_MASA`, `KAPASITI` (tetamu maksimum setiap slot), `MAKS_KUMPULAN`, dan `MENU`.
   - Pilihan: `NOTIFY_EMAIL` (+ `MAIL_FROM` dengan domain anda) dan/atau `TELEGRAM_TOKEN` + `TELEGRAM_CHAT` untuk notifikasi tempahan baru.
5. Buka `domain-anda/admin/` → log masuk → klik **🩺 Semak pemasangan**. Semua baris patut ✅ (MySQL disambung, jadual wujud, INSERT berjaya). Ini cara sahkan kit berfungsi dengan MySQL sebenar di cPanel.

## Notifikasi

- **E-mel**: guna `mail()` cPanel. Isi `NOTIFY_EMAIL`. Tetapkan `MAIL_FROM` kepada alamat di domain anda (contoh `noreply@domain-anda.com`) supaya tidak masuk spam.
- **Telegram** (percuma, segera ke telefon): cipta bot dengan @BotFather → dapat token; hantar mesej ke bot, kemudian buka `https://api.telegram.org/bot<TOKEN>/getUpdates` untuk dapat `chat.id`.
- **WhatsApp**: hantar automatik memerlukan WhatsApp Business API berbayar, jadi kit guna pautan `wa.me` — admin klik **💬 Sahkan via WhatsApp** dan mesej pengesahan sudah siap ditaip.
- Kegagalan notifikasi hanya ditulis ke `error_log`; tempahan tetap disimpan.

## Keselamatan yang sudah ada

- Semua SQL guna **prepared statement** (PDO, `EMULATE_PREPARES` dimatikan) → elak SQL injection.
- Semua output guna `e()` (`htmlspecialchars`) → elak XSS. Data menu ke JS guna `json_encode(... JSON_HEX_TAG)`.
- **CSRF token** pada borang tempahan, log masuk dan kemas kini status. Honeypot untuk bot mudah.
- Semakan kapasiti dalam **transaksi** dengan `SELECT … FOR UPDATE` (MySQL) supaya dua tempahan serentak tidak melebihi had.
- Admin: `password_hash/password_verify`, `session_regenerate_id` selepas log masuk, kuki `HttpOnly` (dan `Secure` bila HTTPS), had cubaan, `noindex`.
- Ralat pangkalan data ditulis ke log pelayan (`error_log`), bukan dipapar kepada pelawat.

## Diuji

Diuji dengan `php -S` (PHP 8.3) menggunakan **SQLite** sebagai ganti MySQL (pembolehubah persekitaran `DB_DSN=sqlite:...`), kerana MySQL tiada dalam persekitaran ujian. SQL yang digunakan (SELECT/INSERT/UPDATE asas, `COALESCE`, `SUM`) sama untuk MySQL. Selepas pasang di cPanel, buka `admin/semak.php` — ia menguji sambungan MySQL, jadual dan INSERT sebenar (dibatalkan dengan rollback).

## Had & cadangan

- WhatsApp automatik perlukan API berbayar; kit guna pautan `wa.me` (klik sekali oleh admin).
- Untuk ramai admin, tukar `ADMIN_USER/ADMIN_HASH` kepada jadual `pengguna` dalam MySQL.

---

# Alat: waktu-solat (proksi JAKIM)

`waktu-solat/waktu-solat.php` — letak di folder sama dengan `masjid.html`. Templat masjid cuba API `api.waktusolat.app` terus dari pelayar; jika disekat (CORS/rangkaian), ia memanggil `waktu-solat.php?zon=SGR01` yang mengambil data dan menyimpan cache 7 hari dalam `cache/`. Lihat `waktu-solat/README.md`.

---

# Kit 3: Homestay (Teratak.my) — PHP + MySQL

Projek penuh yang menjadi asal templat `templates/homestay.html`. Rupa sama; versi PHP menyimpan ke MySQL.

**Pasang (XAMPP / cPanel):**
1. Import `homestay/database.sql` (phpMyAdmin → Import). Ia mencipta pangkalan data `homestay_db` dengan 32 homestay, 22 pengguna, 517 tempahan, 152 ulasan. Di cPanel, buang baris `CREATE DATABASE`/`USE` dahulu dan pilih pangkalan data cPanel anda (nama berawalan akaun).
2. Edit `config.php`: `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`, `APP_PHONE`, `APP_WHATSAPP`.
3. **Laluan folder:** kit dibina untuk `/homestaybookingsystem/`. Jika dipasang di laluan lain (cth akar domain `/`), tukar teks `/homestaybookingsystem/` dalam: `config.php` (`base_url`, `safe_next`), `sw.js` (`BASE`), `manifest.webmanifest`, `offline.html`, `.htaccess`, `assets/app.js`, `assets/chatbot.js`.
4. Log masuk demo: pengguna `user@homestay.com` / `user123`, admin `admin@homestay.com` / `admin123` di `/admin/login.php`. **Tukar kata laluan admin sebelum guna sebenar.**

Butiran chatbot: `homestay/docs/PANDUAN-CHATBOT.md`. SQL kit: `homestay/database.sql`.
Versi tanpa pelayan (semua fungsi, data dalam localStorage): `templates/homestay.html`.

## Bahasa
BM dan English. Tekan **English** / **Bahasa Melayu** pada laman, atau buka dengan `?bahasa=en`. Untuk English sebagai bahasa asal, tambah `define('BAHASA_ASAL', 'en');` sebelum baris `require ... bahasa/bahasa.php`. Terjemahan: `bahasa/en.js`. Data yang disimpan tidak diubah.
