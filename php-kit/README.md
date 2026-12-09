# Kit PHP untuk cPanel

Dua kit:

| Kit | Isi | Pangkalan data |
|---|---|---|
| `korporat/` | Laman syarikat 4 page, borang sebut harga | Tiada (simpan ke CSV) |
| `restoran/` | Laman restoran, menu, **tempahan meja dengan had kapasiti**, **panel admin** | MySQL (PDO) |

Muat turun: `korporat-php-kit.zip`, `restoran-php-kit.zip`.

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
│   ├── header.php     <head> + menu (aktif ikut page)
│   └── footer.php     Footer + data menu ke JS (json_encode)
├── admin/
│   ├── login.php      Log masuk (password_verify, had 5 cubaan setiap sesi)
│   ├── index.php      Senarai tempahan ikut tarikh, ringkasan slot, tukar status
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
5. Buka `domain-anda/admin/` untuk lihat tempahan.

## Keselamatan yang sudah ada

- Semua SQL guna **prepared statement** (PDO, `EMULATE_PREPARES` dimatikan) → elak SQL injection.
- Semua output guna `e()` (`htmlspecialchars`) → elak XSS. Data menu ke JS guna `json_encode(... JSON_HEX_TAG)`.
- **CSRF token** pada borang tempahan, log masuk dan kemas kini status. Honeypot untuk bot mudah.
- Semakan kapasiti dalam **transaksi** supaya dua tempahan serentak kurang berisiko melebihi had.
- Admin: `password_hash/password_verify`, `session_regenerate_id` selepas log masuk, kuki `HttpOnly` (dan `Secure` bila HTTPS), had cubaan, `noindex`.
- Ralat pangkalan data ditulis ke log pelayan (`error_log`), bukan dipapar kepada pelawat.

## Diuji

Diuji dengan `php -S` (PHP 8.3) menggunakan **SQLite** sebagai ganti MySQL (pembolehubah persekitaran `DB_DSN=sqlite:...`), kerana MySQL tiada dalam persekitaran ujian. SQL yang digunakan (SELECT/INSERT/UPDATE asas, `COALESCE`, `SUM`) sama untuk MySQL. Uji sekali lagi di cPanel selepas memasang `install.sql`.

## Had & cadangan

- Belum hantar notifikasi automatik (WhatsApp/e-mel). Butang telefon di admin membuka WhatsApp kepada pelanggan.
- Untuk ramai admin, tukar `ADMIN_USER/ADMIN_HASH` kepada jadual `pengguna` dalam MySQL.
