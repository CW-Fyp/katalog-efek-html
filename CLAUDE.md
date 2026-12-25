# CLAUDE.md — Katalog Web (Efek, Reka Bentuk, Teknologi & Templat)

## Ringkasan
Laman statik berbilang page (GitHub Pages + PWA) sebagai katalog peribadi untuk bina website:
- **Efek & Animasi** — 235 efek dalam 21 kategori, demo hidup, tapis ikut beban / GPU / kategori.
- **Reka Bentuk** — 20 gaya visual (pratonton hidup), 16 palet warna, 11 pasangan font, 12 corak susun atur, 8 prinsip.
- **Teknologi** — 62 teknologi (HTML, CSS, Tailwind, Bootstrap, JS, React, PHP, Python, Java…), tapis ikut jenis & cPanel, perbandingan "butang sama 6 cara", 8 stack disyorkan.
- **Pustaka Animasi** — 602 demo hidup (termasuk 65 motion graphic dalam `js/pustaka-motion.js`) (keyframes, easing, butang, kad, loader, teks, 188 latar & corak dalam 10 kumpulan termasuk 10 aurora, 11 motif Nusantara (dengan nota) & motif Islamik, 44 mikro-interaksi) + Penjana corak (warna/saiz) + 210 baris rujukan (sifat CSS ikut kos, Tailwind, Bootstrap, JS API, GSAP, Motion, AOS). Tapis ikut kos C/P/L/H + carian.
- **Panduan** (`panduan.html`) — hukum UX, 10 heuristik, asas UI, tipografi & font, warna + penyemak kontras, motion design, WCAG 2.2, borang, mudah alih, Core Web Vitals, senarai semak 38 perkara (localStorage), penjana skala tulisan.
- **Satu Komponen, 3 Cara** (`banding.html`) — 14 komponen dalam CSS biasa / Tailwind v4 / Bootstrap 5.3, demo iframe, kod, perbandingan saiz.
- **Kit PHP** (`php-kit/`) — `korporat/` (header/footer, borang CSV), `restoran/` (tempahan meja MySQL/PDO + had kapasiti + panel admin + notifikasi + semak.php), `waktu-solat/` (proksi JAKIM), `sql/` (fail SQL rujukan), `demo-restoran.html` (demo localStorage untuk GitHub Pages).
- **Templat** — 103 templat satu-fail dalam 19 kategori, dengan thumbnail, tapisan kategori + tapisan beban (Ringan/Sederhana/Berat) dan lencana beban pada kad. Setiap templat ada blok **"Apa yang digunakan dalam templat ini"** di bawah sekali.
Tiada library, tiada build step. Bahasa Melayu.

- Repo: `CW-Fyp/katalog-efek-html` (branch `main`)
- Live: `https://cw-fyp.github.io/katalog-efek-html/`

## Struktur fail
- `index.html` — hub (pautan ke 4 page).
- `efek.html` — katalog efek (dulu `index.html`). `<section class="cat">` + blok `.ciri`; setiap efek `<article class="fx" data-b data-g data-k data-js data-new>`.
- `reka-bentuk.html` — gaya (HTML statik `.st`), palet/font/layout dijana dari data dalam `js/design.js`.
- `teknologi.html` — data teknologi & perbandingan dalam `js/tech.js`.
- `templat.html` — data templat (senarai `T`) dalam skrip inline; thumbnail di `templates/thumbs/*.jpg` (640×400).
- `templates/*.html` — 103 templat berdiri sendiri (45 asal + 45 baharu v7: korp-*, gov-*, lancar-*, sis-*, dok-*, poster-*, slaid-*, emel-*, alat-*; metadata baharu dalam `tools/tpl_meta2.py`). 6 asal dari folder `D:\Claude Try pages\katalog-ui-demo` (nama pengguna ditukar ke "Aina"); `portfolio-sinematik.html` dari portfolio sebenar pengguna dengan SEMUA maklumat peribadi diganti rekaan ("Nadia Hanis", Teknika Industri, dll.).
- `pustaka.html` + `css/pustaka.css` + `js/pustaka-data.js` (data `window.PK`) + `js/pustaka.js` (renderer; CSS disuntik ke satu `<style>`, keyframes bernama `pk-<nama>`).
- `js/pustaka-bg.js` — `window.PKBG`: corak latar `{g,n,f(a,b,s),k,extra,d}`; `extra` guna placeholder `§` untuk pemilih (BUKAN `&`/`%`). Fungsi dengan parameter muncul dalam Penjana corak. Renderer dalam `js/pustaka.js` (bahagian 3b) juga gabung `PK.bg` lama (aurora + 8 corak asas; yang bertindih dibuang dengan regex `DUP`).
- `banding.html` + `js/banding-data.js` (`window.BANDING`: id, nama, nota, h, css{style,html,js}, tw{html,js}, bs{html,js}). Tailwind dibina tempatan: `TW_FROM=<node_modules dengan tailwindcss v4>/ node tools/build-tw.mjs` → `css/tw-banding.css`. **Jalankan semula bila tukar kelas Tailwind dalam banding-data.js.** Bootstrap 5.3.3 asli disimpan dalam `vendor/bootstrap/` (dari git twbs/bootstrap, lesen MIT) → berfungsi offline.
- `js/pustaka-micro.js` — `window.PKMICRO`: mikro-interaksi, format sama dengan galeri lain (`&` = kelas). Renderer: `gal('#mi', ...)`.
- `js/pustaka-motion.js` — `window.PKMOTION`: 65 motion graphic (kinetic type, loader, SVG/carta, geometri, peralihan & grafik siaran). Format `[nama,kos,css,html,stage]`; `@@` dalam CSS diganti awalan unik `mg<idx>_` untuk nama @keyframes. Renderer: `gal('#mg', D.mgd, 'pmg')`.
- `panduan.html` — kandungan statik + skrip inline (skala tulisan, kontras, senarai semak `panduan-semak-v1`, carian).
- `php-kit/restoran/` — includes/notify.php (e-mel `mail()` + Telegram, pilihan; isi `NOTIFY_EMAIL`/`TELEGRAM_*` dalam config), admin/semak.php (semakan pemasangan: PHP, pdo_mysql, DB, jadual, INSERT+rollback, HTTPS), menu hamburger CSS dalam header.php, butang "Sahkan via WhatsApp" (`wa_no()`); `SELECT … FOR UPDATE` bila pemacu MySQL. config.php (DB_* boleh ditindih dengan env `DB_DSN`, ADMIN_HASH, SLOT_MASA, KAPASITI, MENU), tempah.php (transaksi + semakan kapasiti), admin/ (login/index/logout/_auth), install.sql (MySQL). Diuji dengan `DB_DSN=sqlite:/tmp/rest.db php -S`. Kata laluan admin asal: `tukar-kata-laluan-ini`.
- `php-kit/sql/` — SQL rujukan sahaja (GitHub Pages tak boleh jalan SQL): restoran-1-jadual, restoran-2-contoh-data, restoran-3-pertanyaan, korporat-sebut-harga. Disertakan dalam ZIP.
- `php-kit/demo-restoran.html` — demo aliran tempahan+admin tanpa pelayan (localStorage `demo-restoran-v1`, admin/demo). Logik mesti selari dengan tempah.php.
- `php-kit/waktu-solat/` — proksi `waktu-solat.php?zon=` (cache 7 hari) untuk templates/masjid.html. ZIP: `cd php-kit && zip -qr restoran-php-kit.zip restoran sql README.md -x 'sql/korporat*'`; `zip -qr waktu-solat-php.zip waktu-solat`.
- `GUNA-TEMPLAT.md` + `templates/index.json` (jana: `node tools/tpl_index.mjs` selepas ubah senarai T) — rujukan bila pengguna beri pautan templat untuk projek sebenar.
- `php-kit/homestay/` — salinan projek XAMPP pengguna `C:\xampp\htdocs\homestaybookingsystem` (PHP 8 + MySQL, laluan `/homestaybookingsystem/`); jangan ubah reka bentuk, templat HTML mesti kekal sama rupa.
- `tools/secjs.js` — logik "Salin JS seksyen" (disuntik oleh tpl_info.py melalui `/*SECJS*/`): kumpul id/kelas seksyen, pecah skrip ikut kurungan, tutupan ke depan/belakang untuk pemalar & fungsi.
- `php-kit/korporat/` — index/produk/tentang/hubungi.php + includes/{config,header,footer}.php; `php-kit/korporat-php-kit.zip` (jana semula dengan `cd php-kit && zip -qr korporat-php-kit.zip korporat README.md -x 'korporat/data/*.csv'`). Diuji dengan `php -S` (PHP 8.3).
- `tools/tpl_info.py` — jana/kemas kini blok "Apa yang digunakan" (antara `<!--TPL-INFO-->` dan `<!--/TPL-INFO-->`) dalam setiap templat. Metadata manual (efek, fungsi JS, prestasi, komponen→Tailwind/Bootstrap) dalam dict `M`; juga menyuntik **mod Salin seksyen** (`<style id=tcp-css>` + `<script id=tcp-js>`, buka dengan butang dalam blok info atau `#salin` di URL); teknik CSS/JS dikesan automatik dengan regex. **Templat baru mesti ditambah ke `M`, kemudian jalankan `python3 tools/tpl_info.py`.** Mod salin kini menyalin HTML + CSS seksyen itu sahaja (`secCss()` padankan peraturan dengan seksyen & klonnya; @media/@supports/@keyframes/@property berkaitan disertakan; kelas `.rv` diberi `.in` supaya kelihatan).
- `css/main.css` (UI katalog efek), `css/demos.css` (gaya demo efek), `css/site.css` (nav kongsi + komponen page baru), `css/design.css`.
- `js/site.js` — nav atas kongsi (disuntik), butang Salin, daftar service worker. Semua page muat fail ini.
- `js/main.js`, `js/demos.js` — logik katalog efek & demo.
- `manifest.webmanifest` (dengan shortcuts ke 4 page), `sw.js`, `icons/`, `assets/demo-loop.mp4`.

## Keputusan penting
- Templat = satu fail HTML setiap satu supaya mudah disalin/dimuat naik ke cPanel. Jenama & data rekaan.
- Efek templat ringan sahaja (transform/opacity); kecuali portfolio-sinematik (karusel 3D dll., masih tanpa blur).
- Page Reka Bentuk muat Google Fonts untuk pratonton font (offline → font sistem).
- Service worker v2: halaman network-first (dicache ikut URL), fail lain cache-first; templat/thumbnail dicache bila dibuka. **Naikkan `VERSION` dalam `sw.js` setiap kali kemas kini.**
- Nav atas dijana oleh `js/site.js` — tambah page baru di senarai `pages` dalam fail itu. Nav **melekat (sticky)**; `site.js` ukur tinggi sebenar ke `--navh` (bar tapisan `.filters`/`.bar` melekat di bawahnya) dan `--stick` (untuk `scroll-padding-top` pautan #anchor).

## Status
- v7 (2026-12-09): +45 templat → 90. Korporat 5, Kerajaan 5 (agensi REKAAN + banner "Templat contoh — bukan laman rasmi"; jangan tiru agensi/Jata Negara sebenar), Pelancaran 5, Sistem 5 (POS, inventori, HR, tiket, CRM — data dalam localStorage), Dokumen cetak 5 (A4/80mm, contenteditable, cetak PDF), Poster 5 (SVG + muat turun PNG/SVG, tanpa harga), Pembentangan 5 (enjin slaid `.deck`: ← → / swipe / F skrin penuh / cetak 1 slaid sehelai), E-mel & mesej 5 (jadual 600px, salin HTML; WhatsApp wa.me), Alat pembina Claude 5 (CLAUDE.md, brief, README, prompt, senarai semak). 7 kategori baru dalam `C`. Diuji Playwright 1280 & 390: 0 error JS, tiada limpahan. sw `katalog-v10`. Sumber binaan di luar repo (/tmp/t2) — edit terus fail dalam `templates/` lalu jalankan `python3 tools/tpl_info.py`.
- v6.3 (2026-12-09): `templates/homestay.html` jadi **laman penuh** satu fail: awam + butiran + log masuk/daftar + Tempahan Saya + ulasan + portal admin (#admin: dashboard carta SVG, tempahan, homestay CRUD, pengguna, ulasan, set semula data) + chatbot faham tarikh & nama homestay. Data penuh database.sql dalam `<script id=data>` → localStorage `teratak-demo-db-v1` (sesi `teratak-demo-sesi-v1`). `php-kit/homestay/` = projek PHP asal pengguna (tidak diubah) + `homestay-php-kit.zip`; `php-kit/sql/homestay-database.sql`. **`GUNA-TEMPLAT.md`** = peraturan guna semula templat (sebiji macam asal, maklumat sahaja berubah); setiap templat ada komen `<!--AI-GUNA ...-->` (disuntik tpl_info.py, peta `KIT`); `templates/index.json` dijana `node tools/tpl_index.mjs`. sw `katalog-v9`.
- v6.2 (2026-12-09): templat `homestay.html` (Teratak.my) dari projek XAMPP pengguna `homestaybookingsystem` — versi statik satu fail: data contoh dari database.sql (32 homestay, 152 ulasan, tarikh ditempah akan datang) dalam `<script type=application/json>`, butiran ikut `#h-ID`, semak tarikh bertindih, Tempahan Saya (localStorage `teratak-demo-tempahan`), chatbot Mak Teh versi JS. Nama pengulas dipendekkan (cth "Siti N."). Gambar Unsplash + sandaran emoji (`.ph.noimg`). Panel admin PHP asal tidak dimasukkan. sw `katalog-v8`.
- v6.1 (2026-12-09): header nav sticky di semua page; bar tapisan melekat di bawahnya; sw `katalog-v7`. Diuji 8 page × desktop/mobile.
- v6 (2026-12-09): masjid waktu solat JAKIM ikut zon (+ proksi PHP); Salin JS seksyen (`tools/secjs.js`); kit restoran: notifikasi e-mel/Telegram, WhatsApp sahkan, semak.php, menu mobile, FOR UPDATE; folder `php-kit/sql/`; `demo-restoran.html` (localStorage); 11 motif Nusantara dengan nota; sw `katalog-v6`. Diuji: 7 page + 44 templat desktop/mobile, salin 44/44, demo restoran (kapasiti/admin/WA), kit PHP (kapasiti, semak), offline.
- v5 (2026-12-09): +12 templat (fesyen, kek, raya, harijadi, guaman, jurugambar, kafe, tuisyen, derma, masjid, app-landing, admin-kedai) → 44; kategori baru jemputan/pro/komuniti; page Panduan; Pustaka +24 corak motif (180) + 44 mikro-interaksi; Bootstrap tempatan; salin CSS seksyen sahaja; kit PHP restoran + MySQL; sw `katalog-v5`. Diuji: 7 page + 44 templat desktop/mobile, mod salin 44/44, ujian klik templat baru, kit restoran end-to-end (SQLite), offline.
- v4 (2026-12-09): mod Salin seksyen dalam 32 templat; page `banding.html` (14 komponen × 3 cara); kit PHP korporat; Pustaka latar 20→156 + Penjana corak + 10 aurora; sw `katalog-v4`. Diuji Playwright (page, templat, salin, banding dengan Bootstrap tiruan tempatan) + `php -S`.
- v3 (2026-12-09): page Pustaka Animasi (535 item); +15 templat (laporan-sales, saas-ai, gym, salon, travel, hotel, kahwin, tadika, bengkel, kurier, login, kanban, invois, resume, coming-soon); kategori templat baru "Alat & Borang" (`util`); blok "Apa yang digunakan" pada semua 32 templat; sw `katalog-v3`; shortcut Pustaka dalam manifest. Diuji Playwright: 6 page + 32 templat, desktop & mobile 390, 0 error JS, tiada limpahan; ujian klik templat baru; offline OK.
- v2 (2026-12-09): susun semula berbilang page; +25 efek (Layout, Tema, Borang, Navigasi); page Reka Bentuk, Teknologi, Templat; 11 templat baru. Diuji Playwright desktop 1280 & mobile 390: 0 error JS, tiada limpahan mendatar, semua 5 page dibuka offline.
- v1.1: PWA. v1: 158 efek.

## Isu tertunggak / nota
- Efek label **Baru** paling lancar di Chrome/Edge.
- Status cPanel dalam page Teknologi ialah panduan umum.
- Saiz library dalam jadual ialah anggaran kasar.
- portfolio-sinematik: gambar hero ialah siluet SVG; muzik perlukan fail `audio/music.mp3` sendiri.
- Templat: borang & butang hanya demo (tiada backend), kecuali homestay.html yang simulasi penuh dengan localStorage.
- homestay.html: gambar Unsplash perlukan internet (sandaran emoji); data demo per pelayar; kata laluan demo disimpan teks biasa dalam localStorage (demo sahaja).
- Jumlah item belajar ≈ 1,100+ (184 efek + 747 pustaka + 14 komponen banding + ~188 item panduan); penjana corak boleh hasilkan variasi tanpa had.
- masjid.html: waktu solat dari api.waktusolat.app (data JAKIM); CORS tak dapat diuji di sini → ada proksi PHP & sandaran contoh.
- Salin JS seksyen guna heuristik; jika seksyen bergantung pada elemen luar, ia beri amaran ⚠️ (contoh kafe).
- Kit restoran diuji dengan SQLite; untuk MySQL sebenar buka admin/semak.php di cPanel.
- Motif Nusantara dilukis semula ikut bentuk asas (bukan salinan kain sebenar).
- Kit PHP: php -S tidak baca .htaccess; di cPanel (Apache) folder data/ & includes/ dihalang.
- Kanban simpan data dalam localStorage pelayar sahaja (tiada sync).
- kahwin.html: muzik hanya ikon (tiada fail audio); countdown tetap ke 2027-03-20.
- dashboard-cerah & portfolio-sinematik guna sedikit backdrop-filter (ditanda ⚠️ dalam blok info).
- v7.1 (2026-12-10): +1 templat `lancar-apresiasi` → 91. Berdasarkan struktur/efek laman majlis (starfield, kad bertindan, gimmick LANCAR, flip, 3D, galeri, ucapan) tetapi SEMUA gambar/logo = placeholder `.ph` (gradien + ikon), nama/organisasi/IG direka (Kelab Contoh, Universiti Contoh). Suka & ucapan guna localStorage (bukan pangkalan data). Montage/admin/muzik tidak dimasukkan.
- v8 (2026-12-11): +12 templat → 105. (a) 5 templat acara dalam kategori Pelancaran: `acara-penutupan` (kembang api, sampul anugerah, kredit), `acara-perasmian` (potong reben seret gunting), `acara-konsert` (visualizer, tiket flip), `acara-pameran` (lampu sorot, galeri skrol mendatar), `acara-hackathon` (terminal + hujan matriks). (b) 7 sistem baharu dalam Sistem & Aplikasi Web: `sis-booking`, `sis-push`, `sis-pesanan`, `sis-kewangan`, `sis-perpustakaan`, `sis-kanban`, `sis-hotel` — satu fail, tanpa pangkalan data (localStorage + butang "Skema SQL"), CRUD penuh, eksport CSV. Fail SQL (MySQL/MariaDB) untuk 12 sistem ada di `templates/sql/<nama>.sql` (butang "Skema SQL" dalam setiap sistem; 5 sistem lama dapat butang terapung). (c) Katalog templat: lencana beban pada kad + tapisan Beban + pautan SQL; data dijana `python3 tools/tpl_perf.py` (baca prestasi dari tpl_info.M) — jalankan selepas tambah templat. (d) Pustaka: bahagian "9. Motion Graphic & Motion Design" 65 demo (`js/pustaka-motion.js`, `window.PKMOTION`, kumpulan A–E: kinetic type, loader, SVG/carta/infografik, geometri, peralihan & grafik siaran). Nota: `D.motion` dalam pustaka.js sudah dipakai jadual Framer Motion; senarai baharu = `D.mgd`.
- Tambah templat sistem baharu: sumber penjana ada di luar repo; cara paling mudah salin satu sistem sedia ada (`sis-booking.html` ialah rujukan: sidebar, dialog `#dl`, `S.store/S.form/S.table`, skema SQL dalam `<script type="text/plain" id="sqltxt">`) lalu daftar di `templat.html` (T), `tools/tpl_meta2.py`, jalankan `python3 tools/tpl_info.py`, `python3 tools/tpl_perf.py`, `node tools/tpl_index.mjs`. Selepas tpl_info.py, semak `git status`: ia menukar baris kosong dalam templat lain — `git checkout` fail yang tidak berkaitan.
- v9 (2026-12-11): (a) `makmal-3d.html` + `js/makmal-data.js` (`window.MK={pre,items}`: 48 shader GLSL + 35 demo canvas JS) + `js/makmal.js` + `css/makmal.css`. Satu kanvas WebGL (320x200) merender setiap shader yang kelihatan lalu `drawImage` ke kanvas 2D kad (elak had konteks WebGL). Prelude `MK.pre` beri `T,R,M`, `h21/h22/n2/fbm/pal/rb/rot/smin`, `RM(map,col)` raymarch. Demo JS = kilang `f(ctx,W,H,m)` pulang `draw(t,dt)`. Tambah demo = tambah item dalam `MK.items`. (b) `belajar.html` (+`css/belajar.css`, `js/belajar.js`) dan `belajar-motion.html` (+`css/belajar-motion.css`, `js/belajar-motion.js`): kandungan pembelajaran dalam Bahasa Melayu dengan diagram animasi. Had GitHub Pages disahkan dari dokumen rasmi GitHub; had Netlify/Vercel/Cloudflare sengaja TIDAK dinyatakan angka (semak laman rasmi). (c) +2 templat: `sis-qr-aset` (JejakQR — Tiket / Inventori QR, + `templates/sql/sis-qr-aset.sql`) dan `alat-qr` (Penjana QR & Barcode + tab "Cara ia berfungsi"). Kedua-duanya membenamkan pustaka QR tulisan sendiri (tanpa dependency; `QRL.make/svg/canvas/code128/ean13`), disahkan dengan decode OpenCV (versi 1–29, ECC L/M/Q/H, UTF-8) dan zxing-cpp untuk Code128/EAN-13. (d) Nav `js/site.js` +3 halaman; `sw.js` katalog-v13. Isu tertunggak: kamera BarcodeDetector tidak boleh diuji di headless (diuji laluan mesej tidak disokong sahaja); Safari/Firefox tiada BarcodeDetector → guna input USB/manual.
- v9.1 (2026-12-11): (a) `belajar-iot.html` (+`css/belajar-iot.css`, `js/belajar-iot.js`): IoT & web — simulasi MQTT terbit/langgan, sensor→dashboard (kanvas + JSON + amaran), simulasi ambang pengesan orang CCTV (ilustrasi, bukan model AI), saluran CCTV→kehadiran, perbandingan 5 cara kehadiran, bahagian privasi (PDPA, bukan nasihat undang-undang), keselamatan IoT, kod contoh ESP32 + PHP. (b) `belajar.html` +bahagian "Tonton dahulu" (pemain cerita animasi Kenali Web / Kenali Hosting, `js/belajar-extra.js`, aktor ikut id bergerak antara babak), +bahagian "API dengan lebih mendalam" (API mini dalam halaman: GET/POST/PATCH/DELETE, 200/201/204/400/401/404/422), +jadual hosting cPanel Malaysia (harga dari laman penyedia Dis 2026; WARNING: harga berubah, banyak naik masa pembaharuan). (c) JejakQR PWA: `templates/jejakqr.webmanifest` + `templates/jejakqr-sw.js` (scope templates/, rangkaian dahulu kemudian salinan) + lencana luar talian; diuji luar talian dengan Playwright. Pendaftaran SW senyap gagal jika fail dibuka terus (file://). (d) Nav +IoT; sw.js katalog-v14. Pelajaran: jangan namakan kelas CSS `.in` (bertembung dengan `.sitenav .in`).

## v9.2 (2026-12-11)
- `belajar-sql.html` (+ `css/belajar-sql.css`, `js/belajar-sql.js`): Belajar Pangkalan Data. Enjin SQL mini dalam JS (SELECT, JOIN/LEFT JOIN, WHERE AND/OR/LIKE/IS NULL, GROUP BY + COUNT/SUM/AVG/MIN/MAX, ORDER BY, LIMIT; selain SELECT ditolak), JOIN langkah demi langkah, demo indeks (imbas penuh vs carian terbahagi dua), transaksi, normalisasi. Nav +SQL, kad di index, sw.js katalog-v15.
- `esp32/`: projek mini IoT (DS18B20 + ESP32 → HTTPS POST `baca.php` dengan `X-API-Key` → MySQL/SQLite → `dashboard.php` + `data.php`). `config.php` mesti tidak masuk git (hanya `config.sample.php`). `ujian-setempat.sh` menguji API dengan php -S + SQLite (8 semakan). Nota: folder dinamakan huruf kecil `esp32/`.
- Templat `sis-kehadiran-qr` (HadirQR): kiosk QR/RFID-USB, QR pintu bertukar (hash cyrb53 slice masa, terima slice semasa dan sebelumnya), swafoto + geo-pagar (haversine), ID+PIN, laporan bulanan, pembetulan dengan jejak, cetak lencana. SQL: `templates/sql/sis-kehadiran-qr.sql` (prosedur `sp_imbas`, paparan, contoh PHP HMAC). Templat → 106. Demo pelayar sahaja: pengesahan token/GPS/foto sebenar mesti di pelayan.
- `belajar-iot.html` bahagian 6: jadual cara kehadiran tanpa CCTV diperluas (kiosk telefon, QR bertukar, swafoto+GPS, NFC, PIN, ESP32-CAM, beacon, cap jari) + idea projek lain.
- Isu tertunggak: nama folder `esp32/` (bukan `ESP32/`); `setInsecure()` dalam .ino hanya untuk ujian; HadirQR belum ada versi PHP/MySQL penuh (hanya skema + contoh token).

## v9.3 (2026-12-11): pelajaran visual untuk orang ramai & kanak-kanak
- `mula.html` (laluan belajar), `belajar-anim.html` (9 bahagian: restoran web, DNS, UI/UX permainan sasaran + kontras, robot SEO, corong SME, perjalanan satu klik, baiki reka bentuk, kurier API, kuiz), `makmal-kod.html` (6 misi HTML/CSS, iframe sandbox + semakan DOM), `belajar-uiux.html`, `belajar-seo.html`, `belajar-api.html` (fetch API awam, ada fallback contoh bila rangkaian disekat), `belajar-bisnes.html`.
- `js/belajar-core.js` + `css/belajar-core.css`: Mod Kanak-kanak / Mod Kelas / Bunyi (localStorage `belajar-mod`), lencana & kemajuan (`belajar-progress`), `BL.quiz`, `BL.award`. Semua data hanya dalam pelayar.
- Tag Open Graph pada halaman utama dan halaman belajar; CSS cetak dalam belajar-core.css; `CONTRIBUTING.md`; sw.js katalog-v16.
- Belum dibuat: versi Bahasa Inggeris; panggilan API sebenar belum diuji dalam persekitaran sandbox (hanya fallback); tiada nav "Mula" (nav sudah penuh, dipautkan dari index dan belajar.html); gambar OG khas (og:image) belum ada; video ilustrasi sebenar (hanya animasi CSS/JS).

## v9.4 (2026-12-11)
- Makmal Kod: +4 misi JavaScript (7-10). Keselamatan: iframe `sandbox="allow-scripts"` (tanpa allow-same-origin → asal legap, tiada akses ke induk/storan), CSP meta `default-src 'none'` (tiada rangkaian), semakan melalui postMessage dengan nonce dan semak `e.source`. Diuji: akses induk, localStorage dan fetch semuanya disekat. Had: gelung tidak berkesudahan boleh membekukan tab (amaran dalam halaman). Lencana baharu `js`.
- Video: `video/*.mp4` (restoran-web, buku-alamat-dns, satu-klik; rakaman Playwright, H.264, ~150-300KB, tanpa bunyi) dalam `belajar-anim.html` bahagian video.
- `img/og.jpg` (1200x630) + og:image/twitter:image (summary_large_image) pada semua halaman yang ada og:title; URL mutlak ke GitHub Pages.
- Nav: SQL dan IoT dikeluarkan, +Mula (aktif untuk semua halaman belajar-* dan makmal-kod). SQL/IoT dicapai melalui Mula dan index.
- Belum: Bahasa Inggeris (ditangguh atas arahan pengguna).

## v9.5 (11 Dis 2026)
- Audit 8 saiz skrin (telefon 360/390, iPad tegak/landskap, laptop, FHD/TV, 2K, 4K) atas semua halaman: halaman utama bersih (tiada limpahan/ralat); baki 27 amaran hanya pada templat (hiasan di luar skrin disengajakan + gambar luar disekat sandbox).
- Susun atur: 3 pembungkus `.wrap.bl` digabung jadi 1 (jurang kosong di bawah tajuk hilang, bar chip kini benar-benar melekat); chip nowrap; stage/funnel/label cerita dibetulkan untuk telefon; bar ⚙️ dilipat dan disusun menegak.
- Nav: "Mula" di hadapan. Butang "Topik seterusnya" dan "Kembali ke Mula" di hujung 10 topik (LALUAN dalam js/site.js). Kad laluan di mula.html bergaris + anak panah.
- Video diperlahankan 1.8x (setpts); animasi cerita diperlahankan (masa baca ikut panjang teks); butang ⏸ Jeda/▶ Sambung pada setiap cerita.
- Warna: dua warna sahaja, teal #0f766e + oren #f97316 (+neutral); css/design.css, pustaka.css, makmal.css, tw-banding.css, demos.css dibiarkan kerana ia mempamerkan gaya lain.
- Efek halus (site.js/site.css): bar skrol, muncul bila skrol (.rv), garis bawah nav, kilau tajuk; hormat prefers-reduced-motion.
- Mesra pemula: kotak "3 langkah" (mula, belajar-anim), kartun burung hantu 🦉 (.mascot).
- BM/EN: js/i18n.js (kamus D). Diterjemah: nav, mula.html, butang, tajuk & bab halaman belajar. Teks perenggan dalam pelajaran masih BM. Tambah terjemahan dengan menambah entri dalam D.
- Isu tertunggak: terjemahan EN penuh; lebih banyak ilustrasi kartun; menu atas telefon masih skrol melintang.

## v9.6 (11 Dis 2026)
- EN penuh untuk `mula.html` dan `belajar-anim.html` (HTML, cerita, kuiz) dalam kamus `D` di `js/i18n.js`; halaman lain: menu + tajuk sahaja. Notis kuning muncul bila EN dipilih.
- Kartun tajuk (`.toon`, site.js peta `SC` + site.css): awan, emoji melompat, kapsyen; setiap halaman belajar.
- sw.js katalog-v18, `js/i18n.js` didaftar dalam cache.
- Isu tertunggak: terjemah EN halaman belajar/makmal-kod/uiux/api/sql/seo/bisnes/iot; teks panjang pecah jadi kad lipat.

## v9.7 (12 Dis 2026)
- Nav atas jadi "pulau terapung" (pil gelap, jarak dari tepi, bayang, sticky). `.sitenav` = pembungkus lutsinar; `.sitenav .in` = pil. Pautan aktif di-skrol ke tengah semasa muat, tepi kanan pudar supaya tidak terpotong. sw katalog-v19.

## v9.8 (12 Dis 2026) — Nav dropdown, carian, 6 halaman baharu
- **Nav** (`js/site.js` MENU + `css/site.css`): tajuk besar Utama, Mula, Belajar ▾, Katalog ▾, Templat. Dropdown klik (tutup bila klik luar/Esc). Telefon ≤900px: butang ☰ (jadi X) buka panel akordion. Tiada lagi tatal mendatar. `@view-transition` supaya bar kekal semasa navigasi (Chrome).
- **Carian** (`js/search.js` + `js/search-index.json`): 🔍 / `/` / Ctrl+K. Indeks dijana `python3 tools/build_search.py` (JALANKAN semula bila tambah/ubah halaman, 535 entri).
- **Halaman baharu** (dijana skrip, boleh disunting terus): belajar-html-css (padding, kotak model, px/rem, butang, flexbox), belajar-js, belajar-python (output sebenar), belajar-bahasa (C/C++/C#/Java dll + bahasa lama + hello world), belajar-bar (jenis bar, hamburger, demo hidup), kamus (~95 istilah). CSS kongsi: `css/belajar-pages.css`.
- Tambah halaman baharu = daftar di MENU, `LALUAN`, `sw.js` (naik VERSION; kini katalog-v20), `mula.html`, `js/i18n.js`, kemudian bina semula indeks carian.
- Keputusan: TIADA SPA/muat-semula-lembut (skrip 30 halaman akan redeclare). Tiada kod `reload`; lompat ke atas ialah navigasi halaman penuh biasa.
- Isu tertunggak: EN hanya separa untuk halaman baharu; contoh C#, Swift, Kotlin, COBOL dll tidak dijalankan; view transition hanya Chrome/Edge.

## v9.9 (12 Dis 2026) — Cadangan v9.8 dilaksanakan
- `belajar-c.html` (+js): program sama dalam C, C++, C#; C dan C++ dijalankan sebenar (output tulen), C# ditanda belum dijalankan.
- `sumber-percuma.html` (+js): 12 sumber percuma disemak melalui carian web (MDN, freeCodeCamp, Odin, JavaScript.info, Scrimba, W3Schools, python.org, CS50P/CS50x, Microsoft Learn C#, Google C++, GitHub Docs); setiap kad tanda percuma penuh / sijil berbayar. Harga/syarat luar boleh berubah.
- Nav: Belajar ▸ "C, C++ & C#", Katalog-Mulakan ▸ "Sumber percuma"; LALUAN, mula, sw (katalog-v21) dikemas kini. Indeks carian dibina semula (558 entri).
- EN: ~200 tajuk, ayat pengenalan, chip dan kepala jadual halaman baharu diterjemah. Teks isi (perenggan, kad, kuiz) masih BM; notis EN di tapak memberitahu pengguna.
- Isu tertunggak: terjemahan isi penuh; kamus 84 istilah belum ada EN; sumber luar hanya BI.

## v9.10 + v9.11 (12 Dis 2026)
- v9.10: 8 halaman Belajar: git, terminal, keselamatan (ukur kata laluan), hosting, aksesibiliti (pemeriksa kontras WCAG), algoritma (bubble sort bergerak), framework, ai. Menu "Alat & web".
- v9.11 Katalog > "Rujukan & idea": rujukan-css (16 fungsi + demo), rujukan-js (8 fungsi boleh dijalankan), rujukan-python-php (contoh Python/PHP dijalankan), rujukan-game (game mini Tangkap Bintang + C++ dijalankan + C# Unity tidak dijalankan), efek-ui (12 komponen UI), idea-projek (25 idea, tapis kategori). Pautan silang ke halaman Belajar; kad baharu di index.html.
- SEO/SMO: `python3 tools/build_seo.py` (idempotent, blok `<!--seo-->`): canonical, og:url/image/site_name, twitter card, JSON-LD (WebSite/LearningResource/WebPage), `sitemap.xml`, `robots.txt`. JALANKAN selepas tambah/ubah halaman, bersama `tools/build_search.py`. Kekal tugas manual: hantar sitemap di Google Search Console; imej og tunggal (img/og.jpg) untuk semua halaman.
- SW katalog-v23. Isu tertunggak: EN penuh untuk halaman baharu; C# tidak diuji; og:image khusus per halaman.

## v9.12 (12 Dis 2026) — Kelemahan v9.11 diperbaiki
- **EN**: ~1,800 entri baharu dalam `js/i18n.js` (isi perenggan, kad, kuiz, kamus, chip) — semua halaman Belajar/Rujukan/Idea/Sumber diuji dalam mod EN (`/tmp/t2/en.py`): 0 ralat JS, 0 limpahan, baki teks BM hanya nama/kod. Notis EN dikemas kini. Rujukan teknikal: teks dipadan penuh nod teks; pecahan inline (teks + `<code>`) dipadan sebagai serpihan.
- **Label chip** (`.bar .chip`) dalam 14 halaman dijana tidak lagi dipotong 22 aksara (dibetulkan dalam HTML; pembantu penjana /tmp/p8.py juga).
- **Imej kongsi per bahagian**: `tools/build_og.py` → `img/og/{belajar,rujukan,efek,kamus,sumber,mula}.jpg` (1200x630). `tools/build_seo.py` memetakan ikut awalan halaman (og:image + twitter:image + og:image:alt). Index/templat/halaman lain kekal `img/og.jpg`.
- **Efek**: +1 (Teks isi menyapu, `.x14`) → 184 efek; label dikemas kini (index, menu, README).
- **SEO-PANDUAN.md**: langkah hantar sitemap ke Google Search Console (mesti dibuat pemilik). robots.txt di sub-laluan GitHub Pages tidak dibaca crawler.
- sw katalog-v24. Isu tertunggak: Search Console belum dihantar; nama teknologi/kod kekal BI; efek.html isi sendiri masih BM separa.

## v9.13 (12 Dis 2026)
**Pembahagian: Belajar vs Katalog** (menu `js/site.js` MENU, juga dipakai bar bawah telefon)
- 📘 **Belajar** = faham apa sesuatu itu (penerangan, contoh, kesan, kuiz): Mulakan, Bahasa & kod, **Fungsi & rujukan** (fungsi-python/js/php/html/css + rujukan-css/js/python-php/game), **Ralat (error)** (belajar-ralat, kamus-ralat, ralat-http, belajar-ralat-logik), Alat & web, Reka bentuk & sistem (+ panduan.html), Perniagaan.
- 🧭 **Katalog** = tempat cari idea: **Cari idea** (idea-projek, idea-ralat, efek-ui, templat), Pustaka efek (index, efek, pustaka, makmal-3d), Reka & teknologi.
- index.html dan mula.html ada kotak penerangan "Belajar atau Katalog?". LALUAN (Topik seterusnya) kini ~41 topik.

**Bar bawah (telefon/iPad ≤900px)**: `.bnav` (Mula, Belajar, Katalog, Templat, Cari) + `.bsheet` helaian gelongsor naik; bar atas tinggal logo + bahasa. Sembunyi bila skrol turun. Desktop kekal dropdown.

**Halaman rujukan data-dipacu** (jana dengan `/tmp/rf/engine.py`, kod TIDAK dalam repo; HTML + `css/ref.css` + `js/ref.js` sahaja): carian `#rfq`, chip kumpulan, kiraan `#rfn`.
- fungsi-python (57), fungsi-js (51), fungsi-php (40): hasil SEBENAR dijalankan (Python 3.13, Node 22, PHP 8.3).
- fungsi-html (54) dan fungsi-css (62): demo hidup.
- kamus-ralat (121): 68 mesej sebenar dijalankan (Python/JS/PHP/C/C++/SQLite/sh/Git); selebihnya "mesej tipikal" (hos, pelayar, MySQL, Cloudflare). Setiap kad: Maksud / Punca / Cara betulkan.
- ralat-http (32 kod + senarai semak 500 untuk cPanel), belajar-ralat (jenis, baca mesej, nyahpepijat, demo try/catch), belajar-ralat-logik (12 demo hidup), idea-ralat (14 corak paparan ralat interaktif, Katalog).

**Katalog diperluas**: idea-projek 25 -> 83 (kategori baharu Alat & automasi, Mobil & PWA); efek 184 -> 224 (+40, kelas `.z01`-`.z40` dalam `css/demos.css`, semua tap/hover, satu `@property` bertanda Baru); label 224 dalam index/menu/README/i18n/SEO.
- Nota teknikal: artikel nv7 (scroll-spy) dalam kategori Navigasi mengandungi `<section>` bersarang; guna `\n</section>` (bukan `</section>` pertama) bila menyisip artikel baharu.
- sw.js `katalog-v25`; carian 53 halaman / 737 entri; SEO 52 halaman.

**Isu tertunggak v9.13**
- Halaman baharu (fungsi-*, ralat, idea-ralat) hanya terjemahan EN untuk menu/tajuk hub; kandungan masih BM.
- Mesej "tipikal" dalam kamus ralat tidak dijalankan; ayat boleh berbeza ikut versi.
- efek.html masih tiada terjemahan EN penuh (cadangan #2 daripada pengguna).
- Search Console: pengguna perlu daftar sendiri (lihat SEO-PANDUAN.md).

## v9.13.1 (12 Dis 2026)
- Betulkan bar bawah: dua butang menyala (Templat dikira dalam Katalog; butang halaman semasa kekal putih bila helaian dibuka). Kini satu sahaja; `act()` dalam js/site.js + CSS `:has(.bi.sel)`.
- Tambah fungsi-sql (36, hasil SQLite sebenar) dan fungsi-c (36: 26 C/C++ hasil GCC sebenar + 10 C#/Unity bertanda "dijangka"). Kamus ralat 121 -> 145 (WordPress, cPanel, PHP, MySQL, DNS). sw `katalog-v27`.
- Belum: terjemahan EN kandungan halaman baharu dan efek.html; Search Console (pengguna sendiri).

## v9.14 — Butang "?" istilah + 3 halaman asas
- **Butang "?"** (hanya halaman kumpulan Belajar, bukan Katalog/Kamus): `js/glosari.js` mengimbas teks dan meletak butang "?" selepas kemunculan pertama setiap istilah (maks 3 per blok, 40 per halaman; langkau code/pre/a/button/tajuk/demo). Klik → popover (desktop) atau helaian bawah (<=900px): maksud + "Bayangkan..." + pautan Kamus. Esc/klik luar tutup. Suis "Butang istilah: Hidup/Mati" (localStorage `gq-off`). Dimuat oleh akhir `js/site.js` (lazy, hanya jika menu Belajar aktif).
- **Sumber tunggal istilah**: `js/glosari-data.js` (`window.GLOSARI`, 206 istilah: n, a[alias], m, c[analogi], k, s[slug]). `js/kamus.js` menggabungkan istilah yang belum ada ke Kamus (84 → 221; id `g-slug`). Tambah istilah = edit data ini (dijana skrip luar repo; boleh edit JSON terus).
- **Halaman baharu**: `belajar-asas-komputer.html` (bit/byte interaktif, ASCII, CPU/RAM, fail, stepper URL), `belajar-roadmap.html` (pilih matlamat, senarai semak disimpan, projek, cara cari jawapan), `belajar-regex.html` (penguji regex hidup, contoh e-mel/telefon/tarikh, rakus vs malas). Masing-masing ada kuiz.
- Didaftar: MENU (Mulakan, Alat & web), LALUAN, mula.html, sw.js (katalog-v28), carian (58 halaman, 773 entri), SEO (57 halaman), i18n menu.
- Isu: EN penuh untuk kandungan halaman baharu & butang "?" tiada (istilah dalam BM sahaja). Sebut "Git" dll di dalam `<code>`/tajuk tidak diberi butang (sengaja).

## v9.15 (12 Dis 2026)
- Glosari 206 → 255 istilah (tambah DevTools, GET/POST, .env, JWT, OAuth, ORM, MVC, debounce, Lighthouse, schema markup, conversion, A/B dsb.); Kamus 269 istilah.
- Bahagian "Istilah dalam halaman ini" di hujung setiap halaman Belajar (>=3 istilah): chip yang membuka popover sama.
- Laluan "Hari 1-7" TIDAK dibuat (pengguna tidak pasti; tanya semula jika mahu).
- Tertunggak: terjemahan EN (dirancang esok pagi, 13 Dis): halaman baharu, butang "?" + glosari, idea-projek, efek.

## v9.16
- Betulkan index.html: 2 kad (Fungsi, Belajar Ralat) pecah kerana `<a>` bersarang dalam kad `<a>` (HTML tidak membenarkan). Jangan letak pautan dalam kad berpautan. Semua halaman diimbas: tiada lagi.

## v9.19 / v9.20 (15 Dis 2026)
- **Kemajuan belajar**: `js/belajar-core.js` `BL.finish` tandakan halaman selesai bila kuiz habis dijawab (`belajar-progress`: `d['pg:<fail>']`), tanda ✓ dalam menu (`site.js` `QZ`, kini 41 halaman), widget `#prog` di roadmap & mula, lencana `siap5`.
- **Tersekat?** `kamus-ralat.html#s-cari` + `js/ralat-cari.js`: tampal mesej ralat → padanan IDF 3 teratas.
- **Latihan kod** `latihan.html` + `js/latihan.js`: 33 latihan disemak automatik (Worker JS 1.5s, iframe sandbox HTML/CSS, regex); lencana `latih`, `latih10`.
- **Mod Baca** (butang 📖 dalam kbar, `body.baca`, simpan `belajar-mod`).
- **Semakan automatik** `tools/semak.py` (a dalam a, id berganda, tag tak tutup, pautan/anchor rosak, sw.js, node --check), GitHub Action `.github/workflows/semak.yml`, hook `tools/pasang-hook.sh`. Jalankan sebelum setiap push.
- **12 templat baharu (106 → 118)**: sis-lms-kursus, sis-rekod-pesakit, sis-sewa-hartanah, sis-acara-tiket (4 + SQL, kini 18 SQL), dok-api-docs, biz-linkbio, biz-katering, shop-farmasi, port-fyp-showcase, util-status-changelog, util-borang-wizard, konten-pusat-bantuan. Didaftar dalam `templat.html` (T, PF/SQ), `tools/tpl_meta2.py`, `templates/index.json`; thumbnail 640x400; TPL-INFO disuntik.
- **2 modul belajar**: `belajar-struktur-projek.html`, `belajar-php-sistem.html` (+ js) dalam menu Alat & web, LALUAN, QZ, index, sw.js.
- **Kit PHP 8.2 + MySQL** `php-kit/starter/` + `php-kit/starter-php-kit.zip` (log masuk, daftar, CSRF, PDO, REST generik); belum diuji dengan MySQL hidup.
- Bug dibetulkan: id `b4` berganda (belajar-ralat-logik); menu: Katalog + Templat menyala serentak (`topHere` dalam site.js); limpahan mudah alih LMS & struktur-projek; papan keratan tanpa catch.
- sw.js `katalog-v35`. Ujian: `python3 tools/semak.py`; suite Playwright di /tmp (tidak dalam repo).
- Tertunggak: terjemahan EN (esok): halaman baharu, butang "?", glosari, idea-projek, efek, 12 templat. Ujian PHP kit pada MySQL sebenar. Wizard cadangan templat + pratonton responsif (cadangan).

## v9.21 (15 Dis 2026) — gabung pakej v35 + 6 templat baharu
- Gabung pakej luar (3-way merge supaya v9.20 kekal): +26 templat, 8 modul belajar (erd, bayaran-my, auth-rbac, upload-selamat, cron-backup, php-laravel, ujian-uat, prestasi-cache), halaman `pakej-industri`, `makmal-debug` (6 kes bug), `alat-crud-php`, kit PHP `telegram-borang` & `galeri-upload`, mega-menu 4 lajur + tapis pantas, templat.html: Wizard 3 soalan, pratonton 390/768/1280 + penukar warna :root, kegemaran ★.
- Skrip satu pintu: `python3 tools/sync_catalog.py` (tpl_info, tpl_perf, index.json, kiraan templat/SQL dalam index/templat/README, build_search, build_seo, semak sw.js). JALANKAN selepas tambah templat/halaman. Kiraan "templat" dalam mula.html + i18n masih manual.
- 6 templat baharu (dijana, 144 semuanya): komuniti-sekolah-kelas, shop-kedai-bunga, shop-petshop, biz-futsal-sewa, biz-gerai-menu-qr, korp-kontraktor. Penjana ada di /tmp (bukan repo); fail akhir ialah HTML biasa.
- Nama contoh "Izzat" diganti (bertembung dengan imbasan privasi). Imbasan privasi mesti bersih sebelum push.
- Dibetulkan: kuiz upload-selamat (tag <script> dalam teks soalan memecahkan innerHTML; guna &lt;), limpahan mudah alih (php-laravel, dok-kontrak-freelance, struktur-projek, lms), `site.js` menu: halaman dengan butang atas sendiri tidak menyalakan kumpulan (`topHere`).
- sw.js `katalog-v36`. Tertunggak: terjemahan EN (esok), ujian MySQL/Telegram sebenar untuk kit PHP.

## v9.22 (15 Dis 2026) — Terjemahan EN penuh + 5 laman penuh
- **i18n**: `js/i18n.js` kini ~12,200 entri (≈1 MB), kamus teks tepat BM→EN meliputi semua halaman belajar, butang "?", glosari, kamus ralat, panduan, mula, latihan dsb. 100% rentetan BM asal (8,793) diterjemah; baki rentetan tak diterjemah ialah nama teknikal/kod/jenama. Templat dalaman (`templates/*`) TIDAK diterjemah.
- **Muat malas**: `js/site.js` hanya memuatkan `js/i18n.js` bila `localStorage.lang==='en'` atau bila butang EN ditekan kali pertama (`loadI18n()`); pengguna BM tidak memuat 1 MB. Butang BM semula memulihkan teks asal (i18n.apply).
- **5 laman penuh "hidup"** (kategori baharu `penuh`, dari pakej v36 pengguna): `penuh-kedai` (e-dagang + admin + chatbot), `penuh-restoran` (menu, pesan, tempah meja, KDS dapur), `penuh-klinik` (giliran langsung, portal pesakit/doktor, triage), `penuh-akademi` (kursus, bilik belajar+kuiz, sijil, pengajar), `penuh-hartanah` (carian, banding, kalkulator, portal ejen). Semua satu fail, #hash multi-halaman, data localStorage. Didaftar di `templat.html` (C, T, PF, pilihan wizard), `tools/tpl_meta2.py`; `python3 tools/sync_catalog.py` → 149 templat / 26 SQL. Tampalan mobile: klinik (brand mengecil), hartanah (select Banding).
- Betulkan limpahan mendatar `alat-crud-php.html` (grid `minmax(0,…)`) dan `belajar-upload-selamat.html` (teks keputusan panjang `overflow-wrap`).
- sw `katalog-v37`. Ujian: en.py semua halaman (1366/390), suite regresi, penuh.py (semua laluan hash) + clk.py (klik semua butang, 0 ralat JS).
- Isu tertunggak: rentetan dinamik baharu mesti ditambah ke `D` dalam i18n.js; laman penuh masih BM sahaja; thumbs penuh-* dari pakej.

## v9.23 (15 Dis 2026) — 5 laman penuh baharu (rangka kerja kongsi)
- `penuh-sekolah`, `penuh-bengkel`, `penuh-salun`, `penuh-gim`, `penuh-tuisyen` (katalog kini 154 templat). Kategori `penuh`, thumbs 640x400, didaftar di `templat.html` (T) + `tools/tpl_meta2.py`; `python3 tools/sync_catalog.py`.
- Setiap fail = rangka kerja kongsi (router #hash, log masuk/daftar, CRUD admin + CSV, carta bar, dialog, toast, localStorage; render dalam `#root` supaya blok TPL-INFO kekal) + satu objek `APP` khusus tapak (seed, laluan, tab admin). Sumber penjana di luar repo (/tmp/pn: fw.js, fw.css, site-*.js, build.py) — untuk tapak baharu: salin satu site-*.js dan ubah `APP`; ATAU ubah terus fail penuh-*.html (kod sama).
- Ciri: sekolah (semak keputusan ikut IC, kalendar, pendaftaran 3 langkah), bengkel (anggaran + SST, slot, jejak plat), salun (tempah 4 langkah, slider sebelum/selepas, mata ganjaran), gim (baki tempat langsung, BMI/TDEE, kad ahli), tuisyen (kuiz, yuran + resit, kehadiran).
- Demo: admin@contoh.my / admin123, aina@contoh.my / demo123 (kata laluan dalam localStorage demo sahaja — kit PHP guna password_hash).
- Pepijat dibetulkan semasa ujian: tukar tarikh memadam borang (kini nilai medan dikekalkan semasa render semula).
- Keputusan pengguna: terjemahan EN pernah dihentikan pada v9.22; DISAMBUNG semula v9.47, jadi halaman baharu perlu EN juga. Tiada ZIP dihantar — push terus ke GitHub (ZIP AI lain hanya rujukan).

## v9.24 (15 Dis 2026) — pembetulan audit (ponytail-audit)
- **CSRF kit homestay**: `php-kit/homestay/config.php` kini ada `csrf_token()/csrf_field()/csrf_check()`; `csrf_check()` dipanggil di hujung config.php (disertakan semua halaman) → semua POST disemak; 11 borang POST ada `<?= csrf_field() ?>`. `homestay-php-kit.zip` dijana semula (kekal pautan muat turun): `cd /tmp/x && cp -r php-kit/homestay . && zip -qr homestay-php-kit.zip README.md homestay` (README.md di akar zip diambil dari zip lama).
- **sw.js**: `js/i18n.js` (1 MB) dibuang dari pra-cache (dicache bila EN dipakai); VERSION `katalog-v39`.
- **kamus.js**: hash guna `getElementById` (hash seperti `#1abc` tidak lagi menyebabkan ralat).
- **Ujian dalam repo**: `tools/jalan-ujian.sh` (semak.py + csrf PHP + semua suite Playwright dalam `tools/tests/`; mula pelayan 8770 sementara; flag GAGAL bila Traceback/EXC/pageerror/overflow). Perlu playwright + chromium. JALANKAN PENUH sebelum setiap push.
- **Sumber laman penuh**: `tools/penuh/` (fw.js, fw.css, site-*.js, build.py) menjana 5 laman (sekolah, bengkel, salun, gim, tuisyen) ke `templates/`. Selepas `python3 tools/penuh/build.py` JALANKAN `python3 tools/sync_catalog.py` (suntik semula TPL-INFO).
- `.gitignore`: `__pycache__/`, `*.pyc` (2 fail .pyc dibuang dari git). `php-kit/sql/homestay-database.sql` dibuang (sama dengan `php-kit/homestay/database.sql`).
- Keputusan pengguna: EN dihentikan setakat v9.22; tiada ZIP dihantar (push terus); ujian PENUH setiap kali.

## v9.25 (16 Dis 2026) — semakan ZIP v924 (AI lain) digabung 3 hala
- ZIP `katalog-efek-html-v924` berasas v9.23 (1ae6dff), bukan v9.24: JANGAN tindih terus (akan buang CSRF, sw.js tanpa i18n, kamus.js). Digabung dengan `diff` asas→ZIP + `patch` ke HEAD (fail ZIP berhujung CRLF; dinormalkan ke LF).
- Diterima: 5 laman penuh baharu (`penuh-pelancongan` JelajahNusa, `penuh-kerja` KerjayaMY, `penuh-acara` TiketKita, `penuh-projek` KerjaRuang, `penuh-komuniti` ForumBina) → 159 templat, 15 laman penuh; bahagian sorotan + tapis (Semua/Katalog/Belajar) di `index.html`; `templat.html?cat=penuh&q=`; penukar warna pratonton `#pvCol` kini kemas kini semua pemboleh ubah warna utama; `sync_catalog.py` segerakkan kiraan dalam `js/site.js`.
- Tidak diterima: `sw.js` ZIP (pra-cache i18n.js semula). sw dinaikkan ke `katalog-v40`.
- Pepijat dijumpai & dibetulkan: `penuh-komuniti` melimpah mendatar di 390px pada halaman soalan (`.q-item` grid `64px 1fr` mengembang ikut `<pre>`) → `minmax(0,1fr)`.
- Jurang ujian dibetulkan: `tools/jalan-ujian.sh` tidak menandakan GAGAL untuk output `bad [(...)]` penuh.py; kini ditandakan. Runner hanya papar 4 baris terakhir tiap suite — untuk lihat semua guna `python3 tools/tests/penuh.py <nama>` terus.
- Laporan ZIP sendiri: privasi bersih, tiada skrip luaran, JS sintaks OK. Tiada ZIP dihantar; push terus.

## v9.26 (16 Dis 2026) — sorotan 15 kad + ujian aliran 5 laman penuh baharu
- `index.html`: sorotan "15 Laman Web Penuh" kini ada 15 kad (6 kelihatan; `.spot-x` disembunyi sehingga `.spot-g.all`). Butang `#spotMore` (aria-expanded) tunjuk semua/kurang; pautan kedua "Buka dalam Templat" ke `templat.html?cat=penuh`. Tambah laman penuh baharu = tambah satu `<a class="spot-c spot-x">`.
- `tools/tests/flow2.py`: ujian aliran pelancongan, kerja, acara, projek, komuniti (26 semakan): log masuk salah ditolak, log masuk betul, tindakan utama (tempah, mohon, beli tiket, sebut harga, soalan/jawapan/undi), peranan admin. Penilaian = perubahan data dalam localStorage. Beralih peranan guna butang `button[data-role]` (klik melalui JS kerana bar peranan sentiasa bergerak); selepas log masuk berjaya halaman keluar dari `#masuk`.
- Nota data demo: Aiman (kerja) sudah memohon j1 (guna j3); kod promo rawak ditolak (borang diuji tanpa promo); `min` pada input nombor dihormati.
- `tools/jalan-ujian.sh`: `flow2` didaftar; perkataan ` GAGAL ` dalam output suite kini dianggap kegagalan. sw `katalog-v41`.

## v9.27 (16 Dis 2026) — 7 halaman Belajar baharu dari ZIP AI lain (ZIP 2 digunakan; ZIP 1 ialah subset)
- ZIP 1 (6 halaman) ialah subset ZIP 2 (7 halaman, tambah `laluan-pengajian-kerjaya`); hanya ZIP 2 digabung. Pakej tidak menyentuh `sw.js`/`site.js`/`index.html`, jadi pendaftaran dibuat di sini.
- Halaman baharu (+ `js/<nama>.js`): `belajar-dart` (Dart 3, null safety, simulator Flutter), `fungsi-dart` (42 fungsi/widget), `fungsi-game-csharp` (32 fungsi + makmal Game Feel), `makmal-warna` (kontras WCAG, palet 50-950, buta warna, 148 warna HTML), `bina-produk-ai` (prompt, 12 produk, kalkulator), `kit-cikgu` (5 laluan kerjaya, rubrik 100 markah), `laluan-pengajian-kerjaya` (peralihan tahap, 6 majoring, penasihat).
- Didaftar: `js/site.js` MENU (Mulakan, Bahasa & kod, Fungsi bahasa, Reka bentuk & data, Perniagaan) + LALUAN; `sw.js` FILES (+14 fail, `katalog-v42`; `i18n.js` kekal di luar pra-cache); 7 kad di `index.html` (kumpulan Belajar); `sync_catalog.py` (carian 953 entri, SEO 78 halaman).
- Disemak: privasi bersih, `node --check` semua JS, matematik kontras sepadan pengiraan bebas (17.06, 4.54, 4.48, 21.00), bilangan 148/42/32 sah, 0 limpahan 1366/390.
- Dibetulkan: `bina-produk-ai` menyebut "anggaran pendapatan realistik" tanpa penafian → "contoh" + nota bukan jaminan pendapatan/harga pasaran.
- Tertunggak: halaman baharu BM sahaja (EN dihentikan); angka harga dalam `bina-produk-ai` ialah contoh, bukan hasil kajian pasaran.

## v9.28 — Pembetulan menu rosak
- Pepijat: selepas v9.27 mega menu memaparkan "undefined" dan teks berselerak. Punca: skrip integrasi menyelit 7 entri 2-elemen (`[fail,tajuk]`) ke dalam `MENU` (patutnya 4 elemen) kerana carian anchor terpadan di MENU dahulu, bukan LALUAN.
- Dibetulkan: 7 entri rosak dibuang dari MENU; 7 halaman baharu ditambah ke `LALUAN` (67 topik). `sw.js` → `katalog-v43`.
- Ujian baharu `tools/tests/menu.py` (didaftar dalam `jalan-ujian.sh` sebagai `menu`): tiada teks undefined/null/NaN dalam menu (1366 & 390), semua pautan menu wujud sebagai fail, "Topik seterusnya" sah untuk setiap halaman LALUAN. Disahkan GAGAL pada commit rosak 8143fcc dan LULUS selepas pembetulan.
- Pengajaran: sunting js/site.js melalui skrip mesti dihadkan kepada sub-rentetan MENU atau LALUAN.

## v9.29 — Direktori & rujukan (Katalog)
Lapan halaman baharu (BM sahaja), kumpulan menu "Direktori & rujukan" di Katalog; kad di index.html (dalam `katSet`).
- **Enjin kongsi:** `js/direktori.js` + `css/direktori.css`. Setiap halaman `direktori-*.html` hanya ada `<div id="dir">` dan memuatkan satu fail data `js/dir-<x>.js` yang menetapkan `window.DIR = {cats:[[kunci,label]], items:[[cat,nama,url,penerangan,harga,tag,nota,contoh]]}`. Tambah entri = tambah satu baris.
- **Kod harga:** P percuma, N tanpa kunci (API), K perlu kunci, F percuma + Pro, B berbayar, S semak harga. Penapis "Percuma sahaja" = P/N/K. URL kosong = "Tiada pautan"; URL bukan http = pautan dalaman.
- **Halaman:** `direktori-ui` (59), `direktori-ai` (44, termasuk aitmpl.com), `direktori-aset` (64), `direktori-js` (107, termasuk bahagian Java), `direktori-api` (81, termasuk data Malaysia + contoh titik akhir).
- **`komponen-salin.html`** (22 komponen) dan **`corak-susun-atur.html`** (14 corak + studio token): data `js/komponen-data.js` / `js/corak-data.js`, enjin `js/komponen-salin.js` (iframe sandbox srcdoc dimuat malas, tab HTML/CSS/JS, Salin / Salin semua, butang lebar telefon), `js/corak-token.js` (editor token CSS).
- **`belajar-laman-bagus.html`**: 10 pelajaran dengan togol kurang baik / lebih baik (`css/laman-bagus.css`, `js/laman-bagus.js`).
- **Ujian:** `tools/tests/direktori.py` (daftar dalam jalan-ujian.sh). Ralat "serviceWorker ... sandboxed" dalam iframe ialah bunyi Playwright dan ditapis.
- **PENTING / had:** URL, lesen dan harga dalam direktori sebahagian besarnya daripada pengetahuan model, BUKAN disahkan langsung (sandbox tiada akses ke kebanyakan laman). Dahulu disahkan dengan web: Aceternity, Bencho, transitions.dev, BoardUI, aitmpl.com, data.gov.my, Open-Meteo, JAKIM e-Solat. HorizonX hanya disahkan melalui penyenaraian pihak ketiga; "ObsidianUI" bertembung nama dengan projek lain. Halaman ada amaran "semak sebelum guna".
- **Isu tertunggak:** skrip semak pautan (link checker) dari mesin dengan internet; bahagian Java kecil; belum ada ujian keselamatan untuk proksi PHP (hanya dicadangkan dalam teks).

## v9.30 — Rujukan video (layout, animasi, dashboard) + React/Tailwind/Framer Motion
- 4 video rujukan pengguna: "Unique Web Page Layouts" Pt.3 dan "Creative Web Page Layouts" Pt.4 → `layout-unik.html` (24 layout), "20 Animation Principles" → `prinsip-animasi.html` (20 demo: 11 klasik + 9 UX/psikologi), "Advanced Dashboard UI" (React + framer-motion + Tailwind, dashboard gelap neon) → `dashboard-ui-lanjutan.html` (9 komponen).
- Semua guna enjin `js/komponen-salin.js` (data `window.KOMP`: `js/layout-unik-data.js`, `js/prinsip-data.js`, `js/dashboard-data.js`, `js/rtm-data.js`). Item boleh ada medan `r` = tab "React + Tailwind" (kod mentah, tidak diformat). Hanya potongan StatsCard kelihatan dalam video dashboard; komponen React lain ditulis semula dalam tindanan sama dan BELUM dijalankan dalam projek React sebenar.
- Arahan pengguna: "masukkan tentang react, framer motion, tailwind dalam katalog dan belajar" → Belajar: `belajar-react.html`, `belajar-tailwind.html` (penterjemah kelas→CSS mini dalam JS, bukan Tailwind sebenar; ~60 utiliti), `belajar-framer-motion.html` (demo guna Web Animations API untuk meniru idea); Katalog: `react-tailwind-motion.html` (11 coretan). Pustaka sebenar TIDAK dimuatkan (katalog kekal tanpa pustaka).
- Menu: Katalog > Direktori & rujukan (+4); Belajar > "Alat, ujian & web" (+3). sw `katalog-v46`. Ujian: `tools/tests/direktori.py` (kini 10 halaman) dan `tools/tests/rtm.py`.
- Isu tertunggak: nama layout dalam video dirujuk sebagai kosa kata; demo ditulis semula sendiri. Penterjemah Tailwind tidak meliputi varian (hover:/md:) dalam input.

## v9.31 — Pustaka + pengesahan React sebenar + penambahbaikan
- **Pustaka bahagian 10** "Komponen, Layout & React Stack" (`#s-vid`): `js/pustaka-video.js` memuat 6 fail data `window.KOMP` (komponen, corak, layout-unik, prinsip, dashboard, rtm) berturutan, menjana 100 jubin iframe malas (`sandbox="allow-scripts"`, skala 0.5), butang "Buka penuh" (ke halaman Katalog) dan "Salin HTML" (satu fail penuh). Selepas jubin dimasukkan skrip mencetus semula `input` pada `#q` supaya tapisan `apply()` Pustaka tidak menyembunyikan bahagian sebagai kosong (pepijat yang dijumpai: bahagian `hidden` kerana tapisan jalan sebelum data async dimuat). Bahagian "Rujukan" dinomborkan semula kepada 11. Jumlah demo di tajuk dikemas kini oleh skrip yang sama.
- **Pengesahan React sebenar:** `tools/verifikasi-react.mjs` membundle setiap medan `r` (dashboard-data, rtm-data) dengan esbuild dan merendernya SSR dengan React 19 + framer-motion + lucide-react. Dijalankan dari folder kerja di luar repo yang ada `node_modules` (`cd /tmp/vt && npm i react react-dom framer-motion lucide-react esbuild tailwindcss @tailwindcss/cli && node /laluan/repo/tools/verifikasi-react.mjs /laluan/repo`). Keputusan pertama 11/18; 7 coretan tak lengkap (tiada import/data/komponen default, kelas `glass-card` kustom) dibetulkan → **18/18 lulus**. Tailwind 4 sebenar menjana CSS untuk semua kelas dalam coretan (diuji). node_modules TIDAK dalam repo.
- **Belajar Framer Motion** bahagian 6 "Cuba dengan Motion sebenar": butang memuat `motion@15/dist/motion.js` dari jsDelivr atas permintaan (tiada library dalam repo); jika luar talian, mesej gagal baik. Demo lain kekal WAAPI.
- **Penterjemah Tailwind** (`js/belajar-tailwind.js`): palet sebenar 19 hue × 11 darjah (dijana daripada tailwindcss@3), ~150 corak utiliti, varian `hover: focus: focus-visible: active: first: last: disabled:` + `sm: md: lg: xl: dark:` (pratonton hidup melalui `<style id="tw-st">`, media query ikut tetingkap/tetapan sistem). Dibanding dengan Tailwind v3 sebenar untuk 55 kelas: nilai sepadan (beza hanya perwakilan: hex vs rgb(var), 0 vs 0px).
- Sidebar ikon dashboard: glif `◔` ditukar `↗`.
- **`tools/semak-pautan.py`**: semak semua URL luar dalam `js/dir-*.js` dan `*.html` (HEAD kemudian GET, selari). Lapor MATI (404/410/ralat sambungan) dan SEMAK (403/429/5xx). WAJIB dijalankan di mesin dengan internet; sandbox menyekat hampir semua hos jadi hasil di sini tidak bermakna (logik diuji pada pelayan tempatan: 200 dan 404 betul).
- **Mod pantas ujian:** `tools/jalan-ujian.sh --pantas` (hash, menu, direktori, rtm, pustaka2, lazy, flow2). Sebelum push tetap jalankan penuh. Ujian baharu `tools/tests/pustaka2.py`; `rtm.py` kini menguji varian Tailwind.
- sw `katalog-v47`. Tertunggak: jalankan `semak-pautan.py` di mesin berinternet dan betulkan URL mati; Tailwind mini tiada `space-x/y` (selektor anak), arbitrary value `[...]`; coretan React di Pustaka tidak dipaparkan (hanya HTML/CSS/JS dalam iframe).

## v9.32 — Contoh Vite + Action semak pautan
- `contoh-vite/` (React 19, Tailwind 4, framer-motion, Vite 6): pratonton hidup 18 coretan `r`, dijana oleh `node tools/jana-vite.mjs` ke `src/snip/`. Build lulus dan semua 18 butang dipaparkan tanpa ralat konsol. node_modules/dist tidak dalam repo. Bukan sebahagian laman statik.
- `.github/workflows/semak-pautan.yml`: setiap Isnin (dan manual) menjalankan `tools/semak-pautan.py` di GitHub (ada internet) dan memuat naik `laporan-pautan.txt` sebagai artifak. Laporan pertama belum dilihat.

## v9.33 — 5 templat daripada video rujukan
- Ditambah (164 templat): `dashboard-lanjutan` (dash; sidebar ikon, kad stat, carta, gauge, heatmap hari×jam, pemandu bertapis, log langsung), `layout-scrolly` (land; scrollytelling panel melekat), `dok-panduan-3panel` (dok; 3 panel + scrollspy + carian + tema gelap), `layout-kolaj` (land; tipografi gergasi + kolaj boleh seret), `landing-animasi` (land; 6 prinsip animasi). Fail tunggal, tiada library, data rekaan.
- Didaftar dalam `templat.html` (T), `tools/tpl_meta2.py`, thumbnail 640x400 `templates/thumbs/*.jpg` (tangkapan skrin Playwright), blok TPL-INFO via `tools/tpl_info.py`, `sync_catalog.py`.
- Pepijat dijumpai sewaktu uji: limpahan mendatar (docs mobile 55px: carian/butang bar atas tidak mengecut; kolaj 11px: marquee diputar) dibetulkan; kod scrollspy ada rujukan `io` sebelum ditakrif (dibuang); `font:600 1rem inherit` tidak sah (dibetulkan).

## v9.34 — 20 laman penuh baharu daripada senarai tajuk projek IT (184 templat)
- 20 laman penuh (kategori `penuh`, semua BM, data & jenama rekaan, demo: admin@contoh.my / admin123, aina@contoh.my / demo123): rempuh (pengesan kemalangan), pintas (panggilan penipu), siaga (amaran bencana), teduh (warga emas), prognosys (penyelenggaraan ramalan), tuai (hasil tani), tadika (dashboard tadika), gridguard (anomali grid), risiko (risiko siber PKS), rasapulse (sentimen makanan), hafizmate (Leitner), lexilearn (disleksia), usahawan (LMS), sijilchain (rantaian blok SHA-256), jobmate (RIASEC), danakampus (dana ramai), tender (e-perolehan), smarttailor (padanan jahitan), gigmoney (ramal pendapatan), dokuauto (ekstrak dokumen).
- Tajuk sensitif (kesihatan mental, bunuh diri) dan institusi sebenar sengaja ditinggalkan kerana repo awam.
- **Kit deklaratif** `tools/penuh/kit.js` + `kit.css` (global `K`): `K.site({key,name,icon,hero,feats,data,pages,tabs,stats,chart,init})` membina `window.APP` untuk rangka `fw.js`. Pembantu: `K.rows`, `K.spec` (`*` wajib, `#` nombor, `~` tarikh, `@` textarea, `|` pilihan), `K.list` (carian + chip), `K.quiz`, `K.live` (selang yang berhenti sendiri), `K.sha` (SHA-256 JS tulen, sama dengan Node crypto), `K.line/gauge/donut/prog`, `K.days/avg/sd`. Halaman tanpa `nav` ialah laluan beraguman (cth `belajar/:id`).
- `tools/penuh/build.py` memuat 25 tapak (`site-<k>.js`). **Ia juga membina semula 5 templat lama (sekolah, bengkel, salun, gim, tuisyen) dan membuang TPL-INFO**: selepas build jalankan `git checkout` pada 5 fail itu, kemudian `python3 tools/sync_catalog.py`.
- Ujian baharu `tools/tests/penuh3.py <nama...>` (didaftar dalam `jalan-ujian.sh`, pembolehubah `PENUH3`): lawat setiap laluan nav di 1366 & 390, semak limpahan, hantar setiap borang `data-sub` dengan nilai asal, log masuk admin, lawat tab admin, tambah baris. Probe fungsi tambahan dijalankan secara manual (rempuh amaran 10 saat, pintas skor 100, teduh amaran jatuh, gridguard CSV 2 anomali, sijilchain ubah/pulih/terbit blok, derma danakampus +RM20, padanan smarttailor, dokuauto invois/kontrak).
- Pepijat dibetulkan: gridguard jatuh tidak dikesan (amplitud sin terlalu besar), CSV token kosong jadi 0, prognosys tiada trend (hanyut kini membesar ikut masa), teks textarea tebal, kit.sha mengira semula perdana.
- Had: tiada ujian laluan beraguman automatik (hanya probe manual); ramalan gigmoney/tuai ialah regresi mudah; dokuauto regex untuk format contoh sahaja (tiada OCR); sijilchain bukan blockchain awam; tarikh pertama dalam kontrak dokuauto diambil sebagai tarikh dokumen.

## v9.34.1 — cadangan dilaksanakan + pembaikan
- **Lencana & penapis "✨ Baharu"** dalam `templat.html`: set `BH` (komen `/*BAHARU*/`) senaraikan 25 templat terbaharu (5 daripada v9.33 + 20 laman penuh v9.34). Butang `#bhOnly`, `?baharu=1` dalam URL. Ini berasingan daripada bendera lama "Baru" (elemen ke-8 dalam `T`, 141 templat). **Kemas kini `BH` secara manual bila ada kelompok templat baharu** (buang yang lama).
- `tools/tests/penuh3.py` kini mengumpul pautan beraguman (cth `#/belajar/r0`, `#/sijil/r0`, `#/butiran/r0`, `#/bida/r1`) daripada halaman nav dan melawat maksimum 12 setiap tapak di 1366 & 390: mesti ada kandungan, bukan "tidak dijumpai", tiada limpahan.
- Pepijat dijumpai: halaman `#/bida/:id` TenderPintar memaparkan borang walaupun tender sudah ditutup (penghantaran memang ditolak, tetapi UI mengelirukan) → kini mesej "sudah ditutup". Label tarikh DokuAuto dijelaskan (mula untuk kontrak).
- Tertunggak: kata laluan demo masih teks biasa dalam localStorage (rangka `fw.js` kongsi; menukar akan menjejas 25 tapak); `semak-pautan.py` belum dijalankan di mesin berinternet.

## v9.35 — Kata laluan dicincang + 5 laman penuh yang lebih mendalam (189 templat)
- **Cincang kata laluan** dalam `tools/penuh/fw.js`: SHA-256 JS tulen (`FW.sha`, dipindah dari kit.js; `K.sha` mewakilkan kepadanya), `hash=p=>'s$'+sha(A.key+'|'+p)` (garam ikut tapak). Log masuk menerima hash baharu atau hash lama `old()` dan menaik taraf nilai tersimpan ke `s$…` bila berjaya. Pendaftaran guna hash baharu. Ini masih demo (localStorage), bukan keselamatan sebenar.
- `build.py` kini membina semua 30 tapak termasuk 5 yang lama; TIDAK perlu `git checkout` lagi — jalankan `python3 tools/sync_catalog.py` selepas build untuk suntik semula TPL-INFO.
- 5 laman penuh baharu (kategori `penuh`, BM, rekaan; demo admin@contoh.my / admin123): **hadirpintar** (kiosk token berputar 30 saat atau geo-pagar ≤100 m, lewat/OT, cuti, laporan, slip gaji), **klinikq** (slot tanpa tempahan berganda, nombor giliran, konsol doktor, bil, papan TV langsung), **stokku** (gerakan stok tanpa negatif, PO automatik, terima barang, kiraan stok, margin), **invoisku** (invois SST 8%, bayaran separa, umur hutang, untung rugi), **mejabantuan** (tiket + cadangan artikel, SLA 4/8/24 j, templat balasan, penugasan, laporan).
- Penanda "Baharu" (`BH`) kini 5 laman ini sahaja. Didaftar di `templat.html` (T, PF, BH), `tools/tpl_meta2.py`, `PENUH3` dalam `jalan-ujian.sh`.
- Pengajaran: pengendali `data-sub` tidak menerima butang penghantar (submitter) — guna butang `data-act` bila identiti butang penting (kiosk masuk/keluar). Borang mesti ada nilai lalai supaya `penuh3.py` boleh menghantarnya.
- Pepijat dijumpai & dibetulkan: kiosk Keluar tidak berfungsi (submitter), klinikq `const cur` ditugaskan semula, slot pertama tidak dipilih lalai, tajuk tiket mejabantuan tiada nilai lalai.
- Tertunggak: `semak-pautan.py` hanya boleh dijalankan di mesin berinternet (GitHub Action mingguan menjalankannya); OT kiosk belum diuji dengan masa sebenar; data demo masih teks biasa dalam localStorage.

## v9.36 — 5 laman penuh lagi (194 templat)
- Baharu: **posku** (kaunter POS: troli, diskaun, baki tunai, resit, batal jualan pulihkan stok, tutup hari semak laci), **bilikku** (tempahan bilik: tolak pertindihan/kapasiti/di luar 08:00–18:00, jadual 30 minit, daftar masuk ±15 min, dilepaskan jika lewat, kos dalaman), **asetku** (tag aset, pinjam/pulang, lewat, servis, nilai buku garis lurus, jadual susut), **pelawat** (PintuMasuk: jemputan dengan kod pas 6 aksara, daftar masuk pengawal, senarai hitam nama/plat, siapa di dalam >4 jam, lencana, laporan), **kelabku** (yuran bulanan tanpa berganda, tunggakan, peringatan wa.me, acara berkapasiti, laporan).
- `BH` (Baharu) kini 5 laman ini. Didaftar di `templat.html`, `tools/tpl_meta2.py`, `PENUH3`.
- Pengajaran: JANGAN namakan `data-act` / `FW.ACT` sama dengan rangka (`add`, `csv`, `del`, `edit`, `fill`, `go`, `logout`, `reset`) — `ACT.add` dalam posku menimpa butang tambah admin dan penuh3 gagal. Label `K.spec` tidak boleh ada `:` atau `,` (memecahkan penghuraian).
- Had: daftar masuk bilikku guna jam sebenar pelayar (di luar waktu mesyuarat akan beri mesej "terlalu awal"); pelawat dan kelabku guna nama rekaan sahaja.

## v9.37 — 5 laman penuh + 2 halaman Belajar (199 templat, 96 halaman)
- Baharu: **projekflow** (Kanban dengan kebergantungan tugas: tak boleh mula jika bergantung belum Siap; Gantt SVG dengan laluan kritikal & garis hari ini; beban pasukan; laporan), **rumahsewa** (rumah/penyewa, perjanjian boleh cetak, bayaran YYYY-MM tanpa duplikasi, tunggakan + denda 2%/bulan selepas 6 hari tempoh, aduan baiki berkos, laporan), **kurierku** (tarif berat, COD 1%, AWB, garis masa jejak, rider, gagal 3× → Dipulangkan), **rotaku** (rota mingguan, jana auto, rehat Malam→Pagi ≥11 j, ≤48 j/minggu, ≤6 hari berturut, tiada syif ketika cuti, tukar syif lulus/tolak disemak semula), **soalselidik** (pembina soalan, borang jawab wajib, hasil bar/purata/NPS, CSV).
- Halaman Belajar baharu: `belajar-pwa.html` (penjana manifest, simulator cache-first/network-first/stale-while-revalidate) dan `belajar-demo-ke-sebenar.html` (peta demo → PHP+MySQL, cincang kata laluan, senarai semak). BM sahaja (terjemahan EN dihentikan selepas v9.22). `sw.js` katalog-v48.
- **Pepijat zon waktu (penting):** `today()`/`addDays()` dalam `fw.js` dahulu guna `toISOString()` (UTC) → di UTC+8 tarikh mundur sehari. Kini `FW.ymd(d)` (tarikh tempatan). JANGAN guna `toISOString().slice(0,10)` untuk tarikh tempatan; tiga tapak lama (gigmoney, invoisku, kelabku) dibetulkan. Templat bukan-penuh yang lebih lama belum diaudit.
- BilikKu: daftar masuk kini ada input masa simulasi (`#mj`) supaya demo boleh diuji pada bila-bila masa; tanpa nilai guna jam sebenar.
- Pengajaran: label `K.spec` tidak boleh mengandungi `:` atau `,`; nama ACT rangka dikhaskan (lihat v9.36); kunci jawapan soal selidik ialah `q<idSoalan>`.
- `BH` (Baharu) kini 5 laman ini. Didaftar di `templat.html`, `tools/tpl_meta2.py`, `PENUH3`, thumbnail.
- Had: semua data masih localStorage (demo) — rujuk halaman Belajar "Dari demo ke sistem sebenar"; `semak-pautan.py` hanya di mesin berinternet (Action mingguan).

## v9.38 — 5 laman lagi, kit PHP RumahSewa, audit UTC, mod cetak (204 templat)
- Baharu (kategori `penuh`, BM, rekaan): **tiketacara** (kapasiti, had 6 seorang, promosi AWAL10 hanya ≥14 hari sebelum acara, batal ≥2 hari, imbasan pintu tolak guna semula/salah acara/belum bermula), **kuizku** (pelajaran berkunci ikut urutan, kuiz lulus ≥70%, had 3 cubaan, sijil boleh cetak; pelajar dipilih disimpan dalam sessionStorage), **makmalstok** (kelompok + luput, keluar FEFO, bahan berbahaya perlu kelulusan, kelompok luput tidak dikira), **armadaku** (tolak servis/bertugas/lesen tamat/servis tertunggak 10,000 km atau 6 bulan, odometer tidak boleh mundur, kos per km), **crmringkas** (saluran, Menang perlu aktiviti, Kalah wajib sebab, susulan lewat, ramalan wajaran).
- `php-kit/rumahsewa/` (+ zip): versi sebenar RumahSewa PHP 8.2 + MySQL (password_hash, CSRF, PDO, UNIQUE bulan, zon waktu pelayan). Logik tunggakan diuji dengan SQLite dalam-memori; skema MySQL belum diuji pada pelayan MySQL sebenar.
- Audit UTC: 31 penggunaan `toISOString().slice(0,10)` dalam templat lama ditukar kepada `toLocaleDateString('en-CA')`; cap masa `slice(0,16)` kepada `toLocaleString('sv-SE')`. Baris yang sudah menolak `getTimezoneOffset` tidak disentuh.
- Mod cetak: `kit.css` `@media print` (sembunyi butang/borang, `@page` 14mm) + butang Cetak/PDF pada kurierku, projekflow, rotaku, tiketacara, crmringkas (invois & perjanjian sedia ada).
- Belajar baharu: `belajar-ujian-automatik.html` (Playwright, ujian rapuh, GitHub Actions). `sw.js` katalog-v49.
- Pengajaran: label `K.spec` tidak boleh ada `|` selain `:` dan `,`; pembolehubah modul hilang bila halaman dimuat semula (guna sessionStorage jika perlu kekal); SQLite tanpa jenis lajur membanding "1" dengan 1 sebagai berbeza (artifak ujian, bukan pepijat MySQL).
- `BH` (Baharu) kini 5 laman ini.

## v9.39 — Sistem PHP penuh (php-sistem/)
Permintaan pengguna: bukan demo/landing; mahu laman/sistem penuh yang boleh dimuat naik ke cPanel dan terus digunakan. Pilihan: PHP 8.2 + SQLite, 10 sistem dahulu, demo dikekalkan + pautan "Muat turun sistem PHP".
- Sepuluh sistem: rumahsewa, kurierku, tiketacara, posku, stokku, invoisku, klinikq, hadirpintar, projekflow, crmringkas. ZIP siap dalam `php-sistem/dist/<k>-php.zip` (folder `dist/*/` diabaikan git).
- Seni bina: `_core/` dikongsi (`inc/boot.php` sesi+CSRF automatik+PDO SQLite+skema bila `user_version=0`; `lib.php` pembantu & `crud()`; login/pasang/pengguna/akaun/audit; `assets/app.css|js`) + folder per sistem (`app.php`, `schema.sql`, `seed.php`, `fungsi.php`, halaman, README). `$PUBLIC=true` sebelum `require boot.php` = halaman awam.
- Alat: `tools/php_sistem.py [k]` (gabung+`php -l`+ZIP); `tools/tests/php_sistem_test.py [k]` (pasang, rangkak 1366/390, `php_flows.py` aliran per sistem); `php_shot.py` tangkapan skrin. Ditambah ke `jalan-ujian.sh`.
- Tambah sistem baharu: salin folder sedia ada, tulis `app.php`/`schema.sql`/`fungsi.php`/halaman/`seed.php`, tambah fungsi aliran bernama kunci dalam `php_flows.py`, tambah kunci ke `SISTEM` dalam `tools/tpl_info.py`.
- Peraturan emas: harga/stok/kapasiti dikira di pelayan dalam `tx_segera()` (BEGIN IMMEDIATE, bersarang selamat); ralat jangkaan = `throw new Ralat`.
- Pengajaran: (1) `throw` dalam transaksi membatalkan kemas kini kiraan percubaan PIN → pulangkan keputusan, lempar selepas commit (bug HadirPintar); (2) `PDO::inTransaction()` tidak nampak `BEGIN` mentah → guna bendera static; (3) `strtotime("+-3 days")` tidak sah (seed invois/CRM); (4) `php -S` tidak mematuhi `.htaccess` (perlindungan `data/` hanya boleh disahkan di Apache); (5) ujian tidak boleh bergantung jam (KlinikQ walk-in dilangkau selepas 17:00).
- Terbuka: TiketAcara tiada gateway bayaran; gaji HadirPintar anggaran (tiada KWSP/PCB); 190+ templat penuh lain masih demo; cuti umum perlu dikemas kini tahunan.

## v9.40 — Gerak (pusat kawalan penghantaran 3D)
ZIP pengguna `gerak-dashboard` dimasukkan sebagai templat ke-205 `penuh-gerak` + kit `php-kit/gerak/` (PHP 8.2 + MySQL, 3 peranan) + `php-kit/gerak-php-kit.zip`.
- **Sumber tunggal: `php-kit/gerak/`.** Jangan edit `templates/penuh-gerak.html` terus. Ubah sumber → `python3 tools/gerak_build.py` (bina templat + ZIP) → `python3 tools/sync_catalog.py`.
- Three.js (565 KB) dan fon tidak dibenam: templat merujuk `../php-kit/gerak/`. Aplikasi dibalut `.gerak-app` kerana body asal ialah flex dan bertindih dengan blok TPL-INFO.
- Diubah daripada ZIP asal: nama lalai → "Admin"; folder `gambar/` dibuang; nama kawasan OpenStreetMap ditapis (`nama_tempat()` dalam `api.php`) sebab dipapar terus dalam HTML.
- Ujian: `node php-kit/gerak/ujian/sim.test.js` (dalam `jalan-ujian.sh`), `ujian/e2e.py` (70), `ujian/e2e_server.py` (67, perlu MySQL; MEMADAM jadual DB ujian). Nota lanjut: `php-kit/gerak/README.md`.

## v9.41 — Lima video rujukan → 4 halaman + 2 templat + 2 efek
Pengguna menghantar 5 video; semuanya dibina semula dengan rekaan dan kod sendiri (video asal TIDAK dimuat naik).
- `corak-skrol.html` + `corak-skrol/*.html` (9 corak skrol). Halaman ialah iframe yang diskrol automatik oleh `js/corak-skrol-page.js`; fail yang sama untuk pratonton, "Penuh" dan "Salin".
- `skrin-memuat.html` + `skrin-memuat/*.html` (10 skrin memuat). Kontrak setiap fail: `kemas(peratus)` dan `siap()`; `html[data-siap]` menandakan tamat (dipakai ujian).
- `butiran-ui.html` (`js/butiran-ui.js`): 9 butiran, togol Biasa/Kemas (kelas `.kemas`).
- `sedia-lancar.html` (`js/sedia-lancar.js`): senarai semak 20 perkara, localStorage `sedia-lancar`.
- `efek.html`: + Infinite scroll, + Scrollytelling (226 efek). Templat: `dash-ruai`, `dash-lengkung` (207 templat).
- Ujian baharu dalam `jalan-ujian.sh`: `corak_skrol`, `butiran_ui`, `skrin_memuat`, `dash_baru`.
- Pengajaran: (1) `overflow:hidden` pada induk mematikan `animation-timeline: view()` anak → guna `overflow: clip`; (2) IntersectionObserver dalam iframe asal sama mengira `rootMargin` ikut skrin induk → beri `root: document`; (3) id `#sl` sudah digunakan CSS laman; (4) `.sec code` memberi latar terang pada kod dalam `<pre>` gelap → `all: unset`.

## v9.42 — Tonton sistem PHP, Ruai & Lengkung versi PHP, 404
- **`sistem-php.html`**: 14 sistem PHP penuh + 5 kit. Butang Tonton membuka `pratonton/<k>/`; pautan terus `sistem-php.html#<k>`. Lencana dan tapisan "Ada PHP" dalam `templat.html`, dan blok TPL-INFO, membaca `js/sistem-php-data.js` yang sama.
- **`pratonton/` dijana, jangan edit.** `python3 tools/php_pratonton.py [k]` memasang sistem sebenar pada `php -S`, log masuk, merangkak dan menyimpan HTML yang dijana PHP (token CSRF dibuang, borang dimatikan oleh `pratonton/pratonton.js`). Jalankan semula selepas ubah `php-sistem/` atau `php-kit/`; kit MySQL perlu `mysqld` tempatan (root tanpa kata laluan). Kemudian `sync_catalog.py`.
- **`php-sistem/ruai`, `php-sistem/lengkung`**: rupa sendiri melalui `inc/header.php` (menimpa `_core`) + `assets/tema.css`. Semua POST ke `simpan.php`; borang ialah `dialog_borang()` yang dibuka dengan `?borang=…&rid=…`. `gagal()`/`lama()` mengekalkan input selepas ralat. Lengkung: setiap pertanyaan WAJIB ditapis `user_id`.
- `404.html` guna `<base href="/katalog-efek-html/">`; dikecualikan daripada sitemap dan carian.
- `corak-skrol/zoom.html` ada sandaran JS untuk pelayar tanpa `animation-timeline`.
- **Pepijat dibaiki:** `dashboard-lanjutan` (body flex) menyebabkan blok TPL-INFO duduk di sebelah dan menutup templat. Kini `.dl-app`; ujian `susun_info` memeriksa semua templat pada 1440 & 390.
- Ujian baharu: `sistem_php`, `susun_info`, aliran `ruai`/`lengkung` dalam `php_flows.py`.

## v9.43 — Auto-kemas kini ke cPanel
`tools/cpanel_deploy.sh <folder laman>` dijalankan oleh Cron Jobs cPanel setiap 3 minit (klon di `~/repositories/katalog-efek-html`, log dan rekod dalam `.git/deploy/` klon itu). Push ke `main` → laman cPanel ikut dalam ~3 minit; GitHub Pages juga masih hidup.
- Hanya fail statik + ZIP disalin. Kod PHP dalam `php-kit/` dan `php-sistem/` SENGAJA ditinggalkan (kit galeri tiada log masuk; pemasang Gerak terbuka). Jika halaman baharu memaut ke fail dalam folder itu, tambah dalam skrip; `tools/tests/cpanel_deploy_test.py` menangkap pautan putus.
- Fail yang dipadam dari repo turut dibuang dari laman; fail lain dalam folder laman tidak disentuh. `<base>` 404 ditukar kepada `/`.
- Jangan tulis domain sebenar dalam repo awam ini.
- Keselamatan: blok `# BEGIN katalog` dalam `.htaccess` laman ditulis oleh skrip (baris cPanel dikekalkan): tiada senarai folder, PHP/ini/fail tersembunyi disekat, HTTPS dipaksa, pengepala keselamatan. Tukar peraturan dalam `cpanel_deploy.sh`, bukan di cPanel.

## v9.55 (25 Dis 2026): dua dashboard 3D
- **`dash-gudang-3d`** (Dermaga) dan **`dash-pejabat-3d`** (Anjung), diilhamkan daripada dua video pengguna; jenama, data dan kod sendiri. 212 templat.
- **Three.js** (pilihan pengguna, pengecualian kepada peraturan tanpa library): `templates/pustaka/three-3d.min.js` (esbuild, hanya kelas yang diguna, 150 KB gzip) + `LICENSE-three.txt`. Jika fail tiada (templat dimuat turun sendirian), ia diambil dari jsDelivr. Tanpa WebGL, semua halaman lain tetap berfungsi.
- Bahagian yang sama dalam kedua-dua fail: `pentas()` (kamera, sentuh, pilih, label), `P.padat()` (gabung objek statik: 1182 → 238 lukisan), `borang()`, `csv()`, `muka()`. Ubah di satu fail → salin ke fail satu lagi.
- Gudang: `langkahSim(dt)` tidak bergantung pada 3D (boleh diuji dalam gelung). Status lori `st` 0–5, kedudukan `p` 0–1 pada `LL` (masuk, undur, keluar). Data `localStorage['dermaga-1']`.
- Pejabat: `jawab()` = Aira, dikira daripada data (tiada API). `alih()` = satu-satunya jalan tukar peringkat. Kamera bilik dilukis bergilir (`W.cctv`). Data `localStorage['anjung-1']`.
- Pepijat dijumpai: medan borang bernama `item` bertembung dengan `form.elements.item()` → guna `namedItem()`.
- English: `khas` dalam `en_templat.json` untuk perkataan yang maksudnya berbeza (Tawaran = Deals, Palet = Pallets). Ujian: `tools/tests/dash_3d.py` (desktop, telefon, tanpa WebGL).

## v9.55.1 (25 Dis 2026): notis IndexNow lebih tahan
- Workflow "Maklumkan enjin carian" gagal walaupun laman sudah dikemas kini. Punca (dibuktikan pada 3 pelayan GitHub: 2 disekat, 1 lepas): pelindung anti-bot hosting memberi halaman HTML "semak pelawat" (HTTP 200) kepada sebahagian IP pusat data.
- `tunggu()` mengenali halaman itu, tidak mengulang atau memintasnya, tunggu ~6 minit (cron cPanel 3 minit), kemudian hantar notis. Keadaan lain direkod dalam log. Jalankan workflow secara manual = hantar semua halaman.
- Kegagalan workflow ini tidak menjejaskan laman; ia hanya notis kepada Bing dan rakan. Google guna sitemap.

## v9.54 (24 Dis 2026): SEO untuk enjin carian
- **Alamat rasmi kini `https://kataloghtml.unisoc.cc/`** (arahan pengguna; menggantikan GitHub Pages). `BASE` dalam `tools/build_seo.py`, `tools/tests/seo.py`, `tools/indexnow.py`. Domain ini sahaja dibenarkan dalam repo awam; maklumat peribadi lain kekal dilarang.
- Punca laman tak keluar: Google belum pernah diberitahu (0 halaman diindeks, tiada Search Console). Kini didaftar + tag pengesahan (`SAH`), sitemap, IndexNow (`.github/workflows/indexnow.yml`, kunci awam `<kunci>.txt`).
- `lastmod`/`dateModified` benar: `tools/seo_tarikh.json` (cap isi). Senarai statik dalam `#dir` halaman direktori. 21 tajuk ditulis semula ikut perkataan carian. Butang "Kongsi melalui app lain" (navigator.share). Lihat SEO-PANDUAN.md.

## v9.53 (24 Dis 2026): Add-on Claude yang berguna
- `addon-claude.html` (menu Tips + index.html, 104 halaman): 39 alat dalam 7 tujuan. HTML statik `.ac-k` (`data-h` P/F/B/S = harga; `data-k` pada `.ac-g` = tujuan). Setiap kad: fungsi, bila guna, bila tak perlu, jenis, label harga, laman rasmi. Penapis tujuan + harga + carian dalam skrip kecil di hujung fail.
- Harga/pautan disemak di sumber rasmi 24 Dis 2026: 22 percuma, 14 sebahagian percuma, 2 berbayar (Higgsfield, Claude in Chrome), 1 belum disahkan (Slack: dokumentasi rasmi bercanggah tentang pelan Claude). Pengguna mahu alat berbayar kekal dengan nota "Berbayar".
- 5 alat yang sudah ada dalam `dir-ai.js` (Codex, Playwright MCP, Figma MCP, Gemini CLI, Ollama) dipautkan melalui `direktori-ai.html?cari=<nama>`; `js/direktori.js` kini membaca `?cari=`.
- Tukar harga: ubah `data-h`, kelas `.hg` dan teks label serentak. Ujian: `tools/tests/addon_claude.py`.

## v9.52 — Templat "Layar" (pembentangan kad terbuka)
- **`slaid-kad-buka`**: kad membesar dari tempatnya memenuhi skrin (`ke()`; undur = sebaliknya). Data slaid dalam `<script id="data">`; suntingan disimpan `localStorage['layar-'+pathname]`. Gambar contoh dilukis kod (`LUKIS`: gunung, laut, teh, gua, sawah, bandar); gambar pengguna dikecilkan ke 1920px.
- "Muat turun fail" = `ASAL` (salinan dokumen sebelum skrip berjalan, tanpa blok TPL-INFO) + data baharu, jadi fail itu berfungsi tanpa internet. Nota penceramah = `window.open` yang ditulis terus (berfungsi juga dari `file://`). Teks English data contoh melalui `js` dalam `en_templat.json`. Ujian: `slaid_kad`. sw v62.

## v9.51 — 6 menu bawah, 10 suis, 20 interaksi AI, templat Tekad & Arus
- **Komponen baharu** dalam `js/komponen-data.js` antara `/*MB*/` dan `/*TMB*/`: kategori `bawah` (6 menu bawah telefon) dan `suis` (10 suis). Pautan terus `komponen-salin.html?k=suis`. Halaman Belajar memaparkannya dengan `<div class="kgrid" data-komp="suis">` + `js/komp-demo.js`, jadi kod ada satu sumber sahaja.
- **20 mikro-interaksi AI:** kategori `ai` antara `/*AI*/` dan `/*TAI*/`, halaman `belajar-interaksi-ai.html`. Semuanya simulasi. Pengajaran: iframe `sandbox="allow-scripts"` menyekat penghantaran `<form>` dan `navigator.clipboard`, jadi guna klik/Enter biasa dan sandaran `execCommand`; nilai input ditetapkan dalam JS supaya ikut diterjemah.
- **`belajar-suis.html`** baharu (menu, laman utama, laluan); `belajar-bar.html` ada bahagian 6.
- **Bar bawah laman ini** guna gaya "Warna penuh": ikon garisan SVG, `.bn-p` = jubin mangga yang meluncur (`--k`), termasuk dari halaman sebelumnya (`sessionStorage.bn-k`).
- **`dash-tekad`** (papan tugasan): semua perpindahan status melalui `alih()` supaya butang dan seret ikut peraturan yang sama; peranan ketua = Danish Hakim. **`dash-arus`** (analitik): ganti `bina()` dengan data sebenar. Digit bergolek `no()`/`golek()`; eksport melalui geser atau Enter; mod bentang ←/→/Esc. Ujian: `dash_tekad_arus`, `suis_bar`.
- `i18n.js` kini menterjemah atribut (placeholder, aria-label) pada elemen yang ditambah kemudian. sw v61.

## v9.50 — Mod English ringan ikut halaman, sistem PHP dwibahasa, chatbot lebih faham
- **`js/en/<halaman>.js` DIJANA** oleh `python3 tools/i18n_halaman.py` (enjin `js/i18n.js` + kunci yang dipakai halaman itu sahaja): 30–140 KB menggantikan 1.6 MB. Sumber tetap `js/i18n.js`; itulah yang disunting. **Jalankan semula selepas ubah halaman, `js/` atau `js/i18n.js`** (`--semak` dalam ujian `en_halaman`).
- Teks yang dibina semasa jalan dan tidak ditemui oleh penjana disenaraikan dalam `tools/i18n_paksa.json`; kemas kini dengan `python3 tools/imbas_en.py --paksa`. Kalau masih ada teks BM tertinggal di pelayar, `js/i18n.js` penuh dimuat sekali sebagai sandaran (`window.I18N_KURANG` merekod teksnya).
- `imbas_en.py` kini merekod ayat PENUH melalui `window.I18N_LOG`. Dahulu ~560 ayat di halaman belajar terlepas kerana butang istilah "?" memotong ayat sebelum disemak.
- **PHP dwibahasa:** `php-kit/_bahasa/bahasa.php` (enjin) + `bahasa/en.js` setiap sistem. Bahasa: `?bahasa=en|ms` → kuki → `BAHASA_ASAL` / config `'bahasa'`. Terjemahan paparan sahaja oleh pelayar; data tersimpan dan CSV tidak berubah. Teks baharu dalam PHP: `en_templat.json` (`kit` = ayat tepat, `corak` = ayat dengan `{}`), kemudian `en_templat.py` → `kit_zip.py` → `gerak_build.py` → `git checkout templates/penuh-gerak.html` → `php_sistem.py`. Ujian: `php_bahasa`.
- **Chatbot** (homestay HTML + PHP, penuh-kedai): sinonim (`SAMA`), salah eja (jarak suntingan), soalan susulan (`ingat`), niat baharu. Tambah kata = tambah dalam `SAMA`.
- Pepijat dibaiki: chatbot kit homestay PHP tidak pernah menjawab (CSRF; kini `X-CSRF`); `makmal-warna` harmoni dan skala kosong sejak v9.47 (`cw` tidak ditakrif). sw v60.

## v9.49 — Menu gelap, bar beban, English lengkap (PHP, gambar kecil, carian, chatbot)
- **Menu:** item halaman semasa (`.mi[aria-current]`) pernah jadi hijau gelap atas hijau gelap kerana `:root .sitenav .mi{color}` dalam `tema.css` mengalahkan `site.css`. Bar bawah telefon ada masalah sama. Ujian: `menu_kontras`.
- **Bar beban di kad kategori Efek** (`.nisbah`): dahulu `.meter`, bertembung dengan demo `.meter` dalam `demos.css` lalu kosong. Kini ada petunjuk warna + bilangan ringan/sederhana/berat.
- **Pratonton PHP English:** `pratonton/en/<k>.js` (dijana oleh `tools/en_templat.py`), dimuat oleh `pratonton/pratonton.js` bila `lang=en`. HTML pratonton tidak digandakan. Terjemahan khusus: `khas`/`kekal` dengan kunci `pratonton/<k>`.
- **Gambar kecil English:** `templates-en/thumbs/*.webp`, dijana `python3 tools/thumb_en.py [nama]` (perlu pelayan 8770). Jana semula selepas rupa templat berubah.
- **Carian English:** `includes`/`indexOf` dalam mod EN turut memadan kunci BM bagi perkataan yang baru ditaip (js/i18n.js `carian()`, dan `#tpl-en` dalam templat). `js/search-index-en.json` dijana oleh `build_search.py`.
- **Chatbot English:** homestay dan penuh-kedai melalui `js` dalam `en_templat.json` (soalan EN dipadan, jawapan EN).
- **Glosari + terjemahan:** `GQ.buka()` mencantumkan ayat sebelum diterjemah, `GQ.tanda()` pasang semula "?". Jadi kunci kamus mesti ayat PENUH, bukan serpihan.
- `homestay`: pautan "Log Masuk" kini putih (`#navUser>a`). Ujian baharu: `en_cari`. sw v59.

## v9.48 — English habis: 207 templat, tajuk tab, komen kod, data contoh
- **`templates-en/`** = salinan English 207 templat, DIJANA oleh `tools/en_templat.py` daripada `templates/` (jangan sunting terus). Asal BM tidak disentuh. **Selepas ubah atau tambah templat: `python3 tools/en_templat.py [nama]`**, kemudian `--baki` untuk teks yang belum ada terjemahan. `--semak` (dalam ujian `en_templat`) gagal jika salinan lapuk.
- Kamus: `tools/en_templat.json`. `kamus` = umum (`#` = nombor), `khas` = ikut templat, `kekal` = nama jenama yang tidak diterjemah, `frasa` = ayat yang bercampur tag (`[HTML BM, HTML EN]`), `js` = tukaran terus dalam kod, `dinamik` = teks yang dibina JS.
- Teks yang dibina JS diterjemah semasa dipaparkan oleh `<script id="tpl-en">`; logik dan data disimpan kekal BM. Logik yang membaca teks butang mesti guna `__bm(el)`. Bahagian yang tak perlu diterjemah: `translate="no"`.
- Mod EN: `js/i18n.js` (`pautan()`) menukar `templates/X.html` kepada `templates-en/X.html`; `templat.html` guna `TP()` untuk pratonton, tab baharu dan muat turun.
- `js/komponen-salin.js`: pratonton DAN kod yang disalin ikut bahasa (`I18N.html`, `I18N.skrip`).
- Kekal BM dengan sengaja: nama orang/tempat/jenama, kod SQL, nama fail dan `#laluan`, contoh untuk alat yang menganalisis teks Melayu (penuh-pintas, penuh-rasapulse).
- sw v58.

## v9.47 — Hijau + mangga di semua halaman, mod gelap, interaktif, EN penuh, 8 Peraturan API
- **Warna (pilihan C pengguna):** hijau hutan `#14532d` + kuning mangga `#ffd257`, latar `#f3f8ee`. Papan petak hanya di laman utama; halaman dalaman guna warna yang sama. Semua warna datang dari dua tempat: `css/tema.css` (`--jA` hijau, `--jB` mangga, `--jT` teks, `--jW` kad, `--jP` lembut, `--jG` latar; plus menu, tajuk, kad) dan `css/tema-token.css` (DIJANA oleh `tools/tema.py`).
- **Token `--k<HEX>-<t|b|g|s>`** = warna asal + peranan (teks/latar/garis/tetap). Tambah CSS baharu dengan #hex? Jalankan `python3 tools/tema.py --tukar`. Tukar jenama: ubah `HIJAU`, `KUNING`, `TEPAT` dalam skrip itu + baris atas `css/tema.css` + `tools/build_og.py`.
- **Mod gelap:** `js/tema.js` (dalam `<head>`, sebelum lukis) letak kelas `gelap` pada `<html>`; ikut peranti, butang bulan/matahari menyimpan `localStorage.tema`. Kotak demo kekal cerah (senarai `PULAU` dalam `tools/tema.py`, sama dengan `:is()` dalam `css/tema.css`). JANGAN guna `prefers-color-scheme` dalam CSS halaman: itu punca lama "latar gelap, tulisan tak bertukar".
- **Interaktif:** `js/interaktif.js` (dimuat site.js): jejak bacaan + "Saya faham" (`localStorage.faham`), "Beri saya satu…" (pilih rawak), "Teka dulu" (kamus, tips), besarkan efek dalam kad.
- **EN:** sambung semula atas permintaan pengguna (nota "EN DIHENTIKAN" lama terbatal). `js/i18n.js` kini kenal corak `#` (nombor), `{}` dan `{=}`, ayat bercantum dan teks terpotong. Cari baki: `python3 tools/imbas_en.py > baki.json`. Tajuk tab, komen kod, data contoh dan 207 templat siap dalam v9.48.
- **`belajar-api-baik.html`** (8 Peraturan API): kartun pelayan restoran, 8 demo simulasi, salah/betul, kuiz. Kod PHP: sumber tunggal `tools/api-php/*.php` → `python3 tools/api_php.py` menjalankannya pada pelayan PHP sebenar, menyemak ~40 kes (termasuk 12 bayaran serentak, suntikan SQL, 429, 401/403) dan menjana `js/api-php-data.js`, yang dipakai halaman Belajar DAN Katalog (`komponen-salin.html?k=api`), jadi tiada salinan kedua. Disahkan juga pada PHP 8.2.33.
- **Keluaran baharu (WAJIB):** `python3 tools/versi.py` menaikkan VERSION sw.js dan `?v=NN` pada semua css/js serentak. Sebab: selepas v9.47, pelawat lama dapat HTML baharu + CSS lama dari cache, jadi mod gelap separuh jadi (kad putih, tulisan putih) pada kunjungan pertama. `sw_segar.py` kini menguji kunjungan pertama itu; `versi.py --semak` ada dalam ujian penuh.
- Ujian baharu: `kontras.py` (semua halaman x cerah/gelap x desktop/telefon, WCAG 4.5:1), `tema_api.py`, `api_php.py --semak`. Dibetulkan: `v920.py` menguji alamat salah (semua 404) dan "BAD n" tidak dikira gagal.

## v9.46 — Laman utama "Dam petak" (Build Wide siap) + SEO/SMO
- **Laman utama** (`index.html`, `css/utama.css`, `js/utama.js`, fon `assets/font/grandstander.woff2`, lesen OFL): dua warna sahaja, biru `#0a3a9b` + kuning `#ffc928` (tukar `--a`, `--b` di atas `utama.css`). Papan 15 petak: petak ialah pautan biasa, JS membesarkannya di tempat sendiri (`data-k` = bentuk mula clip-path komputer/telefon, `data-d` huraian, `data-b` teks butang). Petak terakhir diingati (localStorage `utama-petak`). Dipilih melalui 3 pusingan: B Laluan → B3 Dam petak → hero diluluskan.
- Telefon/tablet ≤900px: bar ibu jari `.ibu` ("Mula di petak 1" + "Menu"); "Menu" menunjukkan `.bnav` biasa (`html.menu-on`).
- 3 pilihan utama, kemudian "Lagi" = semua 100 halaman lain ikut kumpulan menu. **Halaman baharu: tambah satu `<a class="hc">` dalam kumpulan yang betul dan betulkan kiraan pada `<summary>`** (ujian `seo` dan `utama` akan gagal jika lupa).
- Carian laman utama guna `window.cariHalaman(q)` dalam `js/search.js` (enjin sama dengan kotak Cari).
- **SEO/SMO**: `tools/build_seo.py` menjana semula semua tag daripada `<title>` + huraian; tajuk ≤60 aksara, huraian 70–170, kedua-duanya unik. `tools/build_og.py` menjana gambar kongsi setiap halaman (`img/og/<halaman>.png`). Baris "Kongsi halaman ini" dijana `js/site.js`. Canonical = GitHub Pages. Templat sengaja tiada canonical/OG dan tiada dalam sitemap, sebab orang memuat turunnya (canonical kita akan merosakkan SEO mereka) dan jenamanya rekaan.
- Halaman baharu: tulis `<title>` + huraian → `build_search.py` → `build_og.py nama` → `build_seo.py`.
- sw v55. Ujian baharu: `tools/tests/utama.py`, `tools/tests/seo.py`.

## v9.45 — Pelawat lama dapat CSS baru
Hosting menghantar CSS dengan max-age 7 hari. `sw.js` menyalin CSS lama dari cache pelayar ke versi baru, jadi menu v9.44 bercelaru untuk pelawat lama. Kini pemasangan guna `cache:'reload'` dan kemas kini belakang guna `cache:'no-cache'`. sw v53. Ujian: `tools/tests/sw_segar.py`.

## v9.44 — 10 Tip UX, menu Tips, susunan menu baharu, 8 penomboran, direktori
- **`tip-ux.html`** (Belajar) dan **`efek.html`** berkongsi enjin `js/tip-ux.js` + `css/tip-ux.css`. `<div class="tux tux-l" data-tux="pulse" data-kata="sebelum|selepas">` = dua kotak + Cuba/Ulang; `class="demo tux tux-1"` = versi Selepas sahaja. `--k` melambatkan demo (3 di Belajar, 1 di Katalog); tip 7 dan 10 sengaja ikut masa sebenar.
- Entri Katalog: `#e-pulse`, `#e-expand`, `#e-crossfade`, `#e-stage` (Komponen UI), `#e-band` (Scroll), `#e-mask` (menggantikan "Wipe (inset) reveal" lama), dan kategori baharu `#ux` Prinsip UX (`#e-freq`, `#e-fitts`, `#e-hick`, `#e-doherty`). Kod dalam `<pre class="code">` dijalankan satu per satu oleh ujian.
- **`tips.html`**: 79 tip, 10 topik. Tambah tip = salin satu `<article class="tp-k">`; kemas kini angka dalam tajuk, meta dan `index.html`. Pautan "Sumber" hanya untuk dakwaan yang disemak (Laws of UX, NN/g, web.dev, W3C).
- **Menu (`MENU` dalam `js/site.js`)**: Mula · Belajar (9 kumpulan) · Katalog (5) · Templat · Tips. Bentuk kumpulan: `[ikon, nama, penerangan, [[href, ikon, nama, penerangan], …]]`. Setiap halaman SEKALI sahaja (kecuali tip-ux); `tip_ux.py` gagal jika ada halaman yang tiada dalam menu atau berulang. "Utama" kini ialah logo. Komputer: kumpulan di kiri, isi di kanan. Telefon: helaian dengan kumpulan boleh dilipat, satu terbuka pada satu masa.
- Pepijat lama dibaiki: React, Tailwind dan Framer Motion terselit dalam entri lain, jadi tidak pernah muncul dalam menu.
- `komponen-salin.html`: kategori Penomboran halaman (8 gaya, 29 komponen). Entri asas lama digantikan.
- Direktori UI: beUI, Liquid Glass UI, EvilCharts, Arc UI, Kobra ditambah; Transitions.dev, BoardUI, Bencho, HorizonX dikemas kini (laman rasmi disemak 22 Dis 2026). Label `F` kini "Sebahagian percuma" di semua direktori.
- Pengajaran: (1) `place-items` pada blok biasa kini dipatuhi Chrome (`justify-self` dalam blok) → anak mengecil, set `place-items: normal`; (2) jangan cari `</section>` pertama dalam `efek.html`, sesetengah demo ada `<section>` sendiri.

