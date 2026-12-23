# Gerak: papan pemuka operasi penghantaran

Peta bandar 3D langsung, 9 halaman admin + 1 halaman rider. HTML/CSS/JS biasa (tiada build, tiada CDN) + PHP 8.2 ke atas + MySQL/MariaDB.

## Dua mod
| Mod | Buka | Data | Log masuk |
|---|---|---|---|
| Demo | `index.html` | Dalam pelayar, hilang bila dimuat semula | Tiada |
| Server | `index.php` | MySQL, kekal | admin / staf hab / rider |

## Pasang di cPanel
1. Cipta pangkalan data + pengguna MySQL (beri ALL PRIVILEGES).
2. Muat naik semua fail (termasuk `.htaccess`, fail tersembunyi) ke folder subdomain.
3. **Terus** buka `pasang.php` dan isi borang. Sesiapa yang buka dahulu boleh jadi admin. Pemasang terkunci selepas ada admin.
4. Log masuk sebagai admin. Lawatan pertama mengisi data permulaan.
5. Tetapan → Akaun pengguna untuk staf hab dan rider.
6. Guna sebenar: kelajuan 1×, matikan "Pesanan contoh".
- Sambungan PHP: `pdo_mysql`, `mbstring`.
- `ujian/` tidak perlu dimuat naik (tiada dalam ZIP).

## Struktur
| Fail | Isi |
|---|---|
| `index.php`, `login.php`, `logout.php`, `pasang.php` | Halaman server; rangka dalam `header.php` + `footer.php` |
| `api.php` | Semua bacaan/tindakan. **Kebenaran peranan diperiksa di sini** |
| `lib/asas.php` | DB, skema jadual, sesi, CSRF, log masuk |
| `lib/enjin.php` | Peraturan operasi (salinan `js/sim.js`) |
| `lib/peta.php` | Graf jalan, laluan grid dan A* |
| `js/api.js` | Mod server: baca setiap 2 saat, tindakan POST, halaman rider, Tetapan server |
| `js/osm.js` | Ambil peta daripada OpenStreetMap (Overpass) atau fail JSON |
| `js/config.js` | Jenama, hab, kawasan, produk, upah, janji minit (data permulaan) |
| `js/sim.js` | Enjin demo dan penjana data permulaan |
| `js/map3d.js` | Peta 3D (bandar rekaan dan peta sebenar) |
| `js/ui.js`, `js/app.js`, `js/pages/*` | Komponen, rangka aplikasi, satu fail setiap halaman |
| `css/style.css` | Semua gaya |
| `vendor/three.min.js` | Three.js 0.188 (MIT), dibungkus esbuild (global `THREE`) |

## Tambah halaman baru
`js/pages/nama.js` dengan `page('nama', {...})`, ikon dalam `js/icons.js`, `<script>` dalam `index.html` **dan** senarai skrip `index.php`. Untuk hab/rider, tambah dalam senarai halaman peranan di `js/api.js`.

## Keputusan penting
- Server ialah sumber kebenaran; pelayar kemas kini dahulu kemudian POST.
- Masa bergerak hanya apabila ada permintaan (tiada cron), had 180 minit simulasi setiap permintaan.
- Semua baca/tulis melalui `dengan_enjin()` (kunci MySQL + transaksi).
- Rider yang ada akaun mesti sahkan sendiri "sudah sampai"; rider tanpa akaun selesai automatik.
- Data permulaan dijana di pelayar admin (`?a=benih`), tidak disalin ke PHP.
- Import peta membuang pesanan belum siap dan pesanan lama. Tiada butang kembali ke bandar rekaan.
- `esc()` untuk semua teks pengguna; prepared statement; CSRF; 5 gagal log masuk / 10 minit.

## Ujian (jalankan semua setiap kali ubah)
- `node ujian/sim.test.js` (7): logik JS.
- `python3 ujian/e2e.py` (70): mod demo dalam pelayar.
- `GERAK_DB=... GERAK_DBU=... GERAK_DBP=... python3 ujian/e2e_server.py` (67): mod server, termasuk enjin PHP. **MEMADAM semua jadual dalam DB itu. Guna DB ujian sahaja.**
- `ujian/peta-contoh.json` ialah data rekaan format Overpass, bukan peta sebenar.

## Pepijat yang pernah berlaku
- Pesanan berhenti selepas sehari: stok tersangkut. Kini ditambah pada `RESTOCK`.
- Papan sembunyikan pesanan paling lama kerana had 14 kad.
- Dialog kosong bila ditutup/dibuka pantas (acara `close` lewat).
- Kotak carian bertindih bila nama kawasan panjang (`.sbtn` min-width).
- Ujian enjin menulis tanpa kunci aplikasi → deadlock. Kini guna `GET_LOCK` yang sama.
- Ujian enjin kadang gagal "barisan menimbun" kerana mewarisi keadaan ujian terdahulu. Kini semua rider ditetapkan bertugas dahulu.

## Isu tertunggak
- Belum diuji: Overpass sebenar, telefon fizikal, cPanel sebenar, PHP 8.2/8.4/8.5 (diuji pada 8.3).
- Tiada GPS: pergerakan rider disimulasikan mengikut masa; jam simulasi bermula 12:00, bukan jam sebenar.
- Peraturan wujud dua kali (`js/sim.js` dan `lib/enjin.php`): ubah kedua-duanya.
- Di peta sebenar laluan boleh jadi jauh: jika rider tak cukup (atau bateri rendah), pesanan menimbun pada waktu puncak.
- Hanya admin boleh cipta pesanan. Tiada bayaran dalam talian.

## Bahasa
BM dan English. Tekan **English** / **Bahasa Melayu** pada laman, atau buka dengan `?bahasa=en`. Untuk English sebagai bahasa asal, tambah `define('BAHASA_ASAL', 'en');` sebelum baris `require ... bahasa/bahasa.php`. Terjemahan: `bahasa/en.js`. Data yang disimpan tidak diubah.
