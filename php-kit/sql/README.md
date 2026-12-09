# Folder SQL (rujukan)

Fail SQL untuk kit PHP, disediakan siap sebagai **rujukan**. GitHub Pages tidak boleh menjalankan PHP atau MySQL, jadi fail ini tidak berjalan di laman katalog — ia untuk disalin ke **cPanel → phpMyAdmin → tab SQL**.

| Fail | Guna | Wajib? |
|---|---|---|
| `restoran-1-jadual.sql` | Cipta jadual `tempahan` (sama dengan `restoran/install.sql`) | Ya, sekali |
| `restoran-2-contoh-data.sql` | 5 tempahan contoh untuk cuba panel admin (tanda `[contoh]`) | Pilihan |
| `restoran-3-pertanyaan.sql` | Semua SELECT/INSERT/UPDATE yang dipakai `tempah.php` & `admin/` + contoh laporan bulanan | Rujukan |
| `homestay-database.sql` | Pangkalan data penuh kit homestay (jadual + data contoh) — sama dengan `homestay/database.sql` | Ya, untuk kit homestay |
| `korporat-sebut-harga.sql` | Jadual sebut harga jika mahu tukar kit korporat dari CSV ke MySQL | Pilihan |

Urutan: `restoran-1` → (pilihan) `restoran-2` → buka `admin/semak.php` untuk pastikan semua ✅.

Mahu cuba aliran tempahan tanpa pelayan? Buka `../demo-restoran.html` (guna localStorage pelayar sebagai ganti MySQL).
