# CLAUDE.md — Katalog Web (Efek, Reka Bentuk, Teknologi & Templat)

## Ringkasan
Laman statik berbilang page (GitHub Pages + PWA) sebagai katalog peribadi untuk bina website:
- **Efek & Animasi** — 183 efek dalam 20 kategori, demo hidup, tapis ikut beban / GPU / kategori.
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
- Jumlah item belajar ≈ 1,100+ (183 efek + 747 pustaka + 14 komponen banding + ~188 item panduan); penjana corak boleh hasilkan variasi tanpa had.
- masjid.html: waktu solat dari api.waktusolat.app (data JAKIM); CORS tak dapat diuji di sini → ada proksi PHP & sandaran contoh.
- Salin JS seksyen guna heuristik; jika seksyen bergantung pada elemen luar, ia beri amaran ⚠️ (contoh kafe).
- Kit restoran diuji dengan SQLite; untuk MySQL sebenar buka admin/semak.php di cPanel.
- Motif Nusantara dilukis semula ikut bentuk asas (bukan salinan kain sebenar).
- Kit PHP: php -S tidak baca .htaccess; di cPanel (Apache) folder data/ & includes/ dihalang.
- Kanban simpan data dalam localStorage pelayar sahaja (tiada sync).
- kahwin.html: muzik hanya ikon (tiada fail audio); countdown tetap ke 2027-03-20.
- dashboard-cerah & portfolio-sinematik guna sedikit backdrop-filter (ditanda ⚠️ dalam blok info).
- v7.1 (2026-12-10): +1 templat `lancar-apresiasi` → 91. Berdasarkan struktur/efek laman majlis (starfield, kad bertindan, gimmick LANCAR, flip, 3D, galeri, ucapan) tetapi SEMUA gambar/logo = placeholder `.ph` (gradien + ikon), nama/organisasi/IG direka (Kelab Contoh, Universiti Contoh). Suka & ucapan guna localStorage (bukan pangkalan data). Montage/admin/muzik tidak dimasukkan.
- v8 (2026-12-11): +12 templat → 103. (a) 5 templat acara dalam kategori Pelancaran: `acara-penutupan` (kembang api, sampul anugerah, kredit), `acara-perasmian` (potong reben seret gunting), `acara-konsert` (visualizer, tiket flip), `acara-pameran` (lampu sorot, galeri skrol mendatar), `acara-hackathon` (terminal + hujan matriks). (b) 7 sistem baharu dalam Sistem & Aplikasi Web: `sis-booking`, `sis-push`, `sis-pesanan`, `sis-kewangan`, `sis-perpustakaan`, `sis-kanban`, `sis-hotel` — satu fail, tanpa pangkalan data (localStorage + butang "Skema SQL"), CRUD penuh, eksport CSV. Fail SQL (MySQL/MariaDB) untuk 12 sistem ada di `templates/sql/<nama>.sql` (butang "Skema SQL" dalam setiap sistem; 5 sistem lama dapat butang terapung). (c) Katalog templat: lencana beban pada kad + tapisan Beban + pautan SQL; data dijana `python3 tools/tpl_perf.py` (baca prestasi dari tpl_info.M) — jalankan selepas tambah templat. (d) Pustaka: bahagian "9. Motion Graphic & Motion Design" 65 demo (`js/pustaka-motion.js`, `window.PKMOTION`, kumpulan A–E: kinetic type, loader, SVG/carta/infografik, geometri, peralihan & grafik siaran). Nota: `D.motion` dalam pustaka.js sudah dipakai jadual Framer Motion; senarai baharu = `D.mgd`.
- Tambah templat sistem baharu: sumber penjana ada di luar repo; cara paling mudah salin satu sistem sedia ada (`sis-booking.html` ialah rujukan: sidebar, dialog `#dl`, `S.store/S.form/S.table`, skema SQL dalam `<script type="text/plain" id="sqltxt">`) lalu daftar di `templat.html` (T), `tools/tpl_meta2.py`, jalankan `python3 tools/tpl_info.py`, `python3 tools/tpl_perf.py`, `node tools/tpl_index.mjs`. Selepas tpl_info.py, semak `git status`: ia menukar baris kosong dalam templat lain — `git checkout` fail yang tidak berkaitan.
