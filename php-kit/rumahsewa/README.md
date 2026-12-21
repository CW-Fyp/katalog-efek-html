# RumahSewa PHP 8.2 + MySQL (kit sebenar)

Versi sebenar bagi templat demo `penuh-rumahsewa` (yang hanya guna localStorage). Ini menunjukkan apa yang berubah apabila demo dijadikan sistem: lihat halaman Belajar *Dari demo ke sistem sebenar*.

## Pasang di cPanel
1. MySQL Databases: cipta pangkalan data + pengguna, beri semua keistimewaan.
2. phpMyAdmin: import `database.sql`.
3. Salin `config.sample.php` → `config.php` dan isi (PHP 8.2).
4. Muat naik semua fail, buka `pasang.php` sekali untuk cipta admin, kemudian **padam `pasang.php`**.
5. Hidupkan HTTPS (AutoSSL) dahulu sebelum log masuk.

## Apa yang berbeza daripada demo
| Perkara | Demo | Kit ini |
|---|---|---|
| Kata laluan | SHA-256 + garam dalam pelayar | `password_hash` / `password_verify`, kunci akaun 5 kali salah |
| Peranan | Dalam localStorage | Dalam sesi pelayan |
| Bayaran berganda | Semakan JavaScript | `UNIQUE (penyewa_id, bulan)` dalam MySQL |
| Tarikh | Jam pelayar | `Asia/Kuala_Lumpur` ditetapkan di pelayan |
| Borang | Tiada perlindungan | Token CSRF, PDO prepared statement, output `e()` |

## Had (jujur)
Tiada pengurusan rumah/penyewa (hanya tunggakan dan bayaran), tiada hadkan kadar log masuk ikut IP, tiada log audit, tiada sandaran automatik. Tambah ikut keperluan, dan sediakan backup harian (lihat halaman Belajar Cron & backup).
