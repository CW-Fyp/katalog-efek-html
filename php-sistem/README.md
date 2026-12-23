# Sistem PHP penuh (PHP 8.2 + SQLite)

Dua belas sistem yang boleh terus digunakan, bukan demo. Setiap satu ialah ZIP berdiri sendiri (`dist/<nama>-php.zip`): muat naik ke cPanel, ekstrak, buka `pasang.php`, cipta admin, log masuk.

| Sistem | Fungsi | Peraturan utama (disemak di pelayan) |
|---|---|---|
| RumahSewa | Tuan rumah: penyewa, bayaran + resit, tunggakan & denda, aduan | Tiada bayaran bertindih/masa depan; rumah berpenyewa tidak boleh disewa semula |
| KurierKu | Kurier: tempahan, dispatch, jejak awam, COD | Status ikut urutan; perlu rider; 3 kali gagal → dipulangkan; nama disamar di halaman awam |
| TiketAcara | Jualan tiket + imbas pintu | Kapasiti & had 6 seorang (transaksi berkunci); kod promo ikut tarikh; tiket digunakan sekali |
| PosKu | Kaunter jualan | Harga dari DB (bukan klien); stok tak boleh negatif; tutup hari mengunci jualan |
| StokKu | Inventori + PO | Stok daripada lejar; pelarasan wajib sebab; PO Draf→Dihantar→Diterima |
| Invoisku | Invois, bayaran, umur hutang | Nombor berjujukan; invois dikunci; bayaran tak boleh melebihi baki |
| KlinikQ | Giliran & temujanji (tiada rekod perubatan) | Satu pesakit seorang doktor; slot tak bertindih; papan paparan tanpa nama |
| HadirPintar | Kehadiran PIN, cuti, slip gaji | Kunci PIN; baki cuti & pertindihan; pembetulan wajib sebab |
| ProjekFlow | Tugas, kebergantungan, Gantt | Tiada kitaran; tak boleh mula sebelum dep siap; laluan kritikal |
| CRMRingkas | Pelanggan, saluran jualan, susulan | Menang perlu aktiviti & nilai; Kalah perlu sebab; pendua ditolak |
| Ruai | Studio: projek, temu janji, mesej pasukan, invois | Projek berinvois tak boleh dipadam; nombor invois berjujukan; hanya admin batal bayaran |
| Lengkung | Perancang harian setiap pengguna | Acara tak bertindih; data setiap pengguna berasingan |

## Bahasa (BM + English)
Setiap sistem ada kedua-dua bahasa. Tekan **English** / **Bahasa Melayu** di halaman log masuk atau menu. Untuk jadikan English bahasa asal, salin `config.sample.php` ke `config.php` dan buka komen `'bahasa' => 'en'`.
Terjemahan ada dalam `bahasa/en.js`. Data yang anda simpan tidak diubah. Perkataan data yang sama dengan label antara muka (contoh kategori "Lain-lain") akan dipapar dalam English. Eksport CSV kekal BM.

## Seni bina
`_core/` dikongsi (auth, CSRF, pengguna, log audit, UI responsif, cetak) + folder setiap sistem (`app.php`, `schema.sql`, `seed.php`, `fungsi.php`, halaman). `python3 tools/php_sistem.py [nama]` menggabung, memeriksa sintaks (`php -l`) dan mencipta ZIP. `python3 tools/tests/php_sistem_test.py [nama]` memasang ke pelayan PHP sementara dan menguji dengan Playwright (rangkak semua halaman pada 1366px & 390px + aliran perniagaan).

## Sebelum guna sebenar
HTTPS · `data_dir` di luar `public_html` (`config.php`) · sandaran `data/app.sqlite` · tukar semua PIN/kata laluan contoh · semak peraturan undang-undang/cukai (gaji, SST, privasi pesakit) dengan pakar. TiketAcara belum memproses bayaran dalam talian.
