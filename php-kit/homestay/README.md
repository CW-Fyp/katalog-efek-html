# Teratak.my: Homestay Booking System (PHP + MySQL, XAMPP)

## Cara pasang
1. Pastikan **Apache** dan **MySQL** hidup dalam XAMPP Control Panel.
2. Import database (pilih satu):
   - Command Prompt: `C:\xampp\mysql\bin\mysql.exe -u root < C:\xampp\htdocs\homestaybookingsystem\database.sql`
   - atau phpMyAdmin → tab **Import** → pilih `database.sql` → **Go**
3. Buka http://localhost/homestaybookingsystem/

`database.sql` mengandungi data dummy: 32 homestay di 16 negeri, 21 pengguna, ~500 tempahan dan ~150 ulasan.

## Log masuk (berasingan)
| Peranan | Halaman | E-mel | Kata laluan |
|---|---|---|---|
| Pengguna | `/login.php` | `user@homestay.com` | `user123` |
| Admin | `/admin/login.php` | `admin@homestay.com` | `admin123` |

Semua pengguna dummy (cth `faiz@gmail.com`, `aisyah@gmail.com`) juga guna `user123`.
Akaun admin tidak boleh masuk melalui log masuk pengguna, dan sebaliknya. Sesi kedua-duanya berasingan, jadi boleh log masuk serentak.

## Fungsi
- **Laman awam:** hero, carian (destinasi/negeri/tetamu), kategori, pilihan editor, penapis harga/rating/susunan, destinasi ikut negeri, testimoni.
- **Butiran homestay:** galeri + lightbox, kemudahan, kiraan harga langsung, semakan tarikh bertindih, ulasan (hanya tetamu yang pernah menginap), cadangan serupa, butang WhatsApp.
- **Pengguna:** daftar, log masuk, Tempahan Saya (akan datang & sejarah), batal tempahan menunggu.
- **Admin:** dashboard dengan carta (Chart.js), urus tempahan (tapis, cari, halaman, sahkan/batal), urus homestay (tambah/edit/sorok/padam, kemudahan, galeri, pilihan editor), senarai pengguna, urus ulasan.
- **Chatbot "Mak Teh"** (`api/chatbot.php`): jawab soalan lazim dan cari homestay terus dari database ikut lokasi, kategori, bajet, bilangan tetamu dan kemudahan. Tiada API luar diperlukan.
- **PWA:** `manifest.webmanifest`, `sw.js` (offline + cache gambar), `offline.html`, ikon dalam `icons/`. Butang **Pasang App** muncul di Chrome/Edge.

## Tetapan
Sambungan database dalam `config.php` (localhost, root, tiada kata laluan, port 3306). Jika MySQL guna port lain (cth 3307), tukar `DB_PORT`.

## Bahasa
BM dan English. Tekan **English** / **Bahasa Melayu** pada laman, atau buka dengan `?bahasa=en`. Untuk English sebagai bahasa asal, tambah `define('BAHASA_ASAL', 'en');` sebelum baris `require ... bahasa/bahasa.php`. Terjemahan: `bahasa/en.js`. Data yang disimpan tidak diubah.
