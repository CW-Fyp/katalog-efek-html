# CLAUDE.md — Katalog Web (Efek, Reka Bentuk, Teknologi & Templat)

## Ringkasan
Laman statik berbilang page (GitHub Pages + PWA) sebagai katalog peribadi untuk bina website:
- **Efek & Animasi** — 183 efek dalam 20 kategori, demo hidup, tapis ikut beban / GPU / kategori.
- **Reka Bentuk** — 20 gaya visual (pratonton hidup), 16 palet warna, 11 pasangan font, 12 corak susun atur, 8 prinsip.
- **Teknologi** — 62 teknologi (HTML, CSS, Tailwind, Bootstrap, JS, React, PHP, Python, Java…), tapis ikut jenis & cPanel, perbandingan "butang sama 6 cara", 8 stack disyorkan.
- **Pustaka Animasi** — 529 demo hidup (keyframes, easing, butang, kad, loader, teks, 180 latar & corak dalam 9 kumpulan termasuk 10 aurora & motif nusantara/Islamik, 44 mikro-interaksi) + Penjana corak (warna/saiz) + 210 baris rujukan (sifat CSS ikut kos, Tailwind, Bootstrap, JS API, GSAP, Motion, AOS). Tapis ikut kos C/P/L/H + carian.
- **Panduan** (`panduan.html`) — hukum UX, 10 heuristik, asas UI, tipografi & font, warna + penyemak kontras, motion design, WCAG 2.2, borang, mudah alih, Core Web Vitals, senarai semak 38 perkara (localStorage), penjana skala tulisan.
- **Satu Komponen, 3 Cara** (`banding.html`) — 14 komponen dalam CSS biasa / Tailwind v4 / Bootstrap 5.3, demo iframe, kod, perbandingan saiz.
- **Kit PHP** (`php-kit/`) — `korporat/` (header/footer, borang CSV) dan `restoran/` (tempahan meja MySQL/PDO + had kapasiti + panel admin).
- **Templat** — 44 templat satu-fail dalam 11 kategori, dengan thumbnail dan tapisan. Setiap templat ada blok **"Apa yang digunakan dalam templat ini"** di bawah sekali.
Tiada library, tiada build step. Bahasa Melayu.

- Repo: `CW-Fyp/katalog-efek-html` (branch `main`)
- Live: `https://cw-fyp.github.io/katalog-efek-html/`

## Struktur fail
- `index.html` — hub (pautan ke 4 page).
- `efek.html` — katalog efek (dulu `index.html`). `<section class="cat">` + blok `.ciri`; setiap efek `<article class="fx" data-b data-g data-k data-js data-new>`.
- `reka-bentuk.html` — gaya (HTML statik `.st`), palet/font/layout dijana dari data dalam `js/design.js`.
- `teknologi.html` — data teknologi & perbandingan dalam `js/tech.js`.
- `templat.html` — data templat (senarai `T`) dalam skrip inline; thumbnail di `templates/thumbs/*.jpg` (640×400).
- `templates/*.html` — 32 templat berdiri sendiri. 6 asal dari folder `D:\Claude Try pages\katalog-ui-demo` (nama pengguna ditukar ke "Aina"); `portfolio-sinematik.html` dari portfolio sebenar pengguna dengan SEMUA maklumat peribadi diganti rekaan ("Nadia Hanis", Teknika Industri, dll.).
- `pustaka.html` + `css/pustaka.css` + `js/pustaka-data.js` (data `window.PK`) + `js/pustaka.js` (renderer; CSS disuntik ke satu `<style>`, keyframes bernama `pk-<nama>`).
- `js/pustaka-bg.js` — `window.PKBG`: corak latar `{g,n,f(a,b,s),k,extra,d}`; `extra` guna placeholder `§` untuk pemilih (BUKAN `&`/`%`). Fungsi dengan parameter muncul dalam Penjana corak. Renderer dalam `js/pustaka.js` (bahagian 3b) juga gabung `PK.bg` lama (aurora + 8 corak asas; yang bertindih dibuang dengan regex `DUP`).
- `banding.html` + `js/banding-data.js` (`window.BANDING`: id, nama, nota, h, css{style,html,js}, tw{html,js}, bs{html,js}). Tailwind dibina tempatan: `TW_FROM=<node_modules dengan tailwindcss v4>/ node tools/build-tw.mjs` → `css/tw-banding.css`. **Jalankan semula bila tukar kelas Tailwind dalam banding-data.js.** Bootstrap 5.3.3 asli disimpan dalam `vendor/bootstrap/` (dari git twbs/bootstrap, lesen MIT) → berfungsi offline.
- `js/pustaka-micro.js` — `window.PKMICRO`: mikro-interaksi, format sama dengan galeri lain (`&` = kelas). Renderer: `gal('#mi', ...)`.
- `panduan.html` — kandungan statik + skrip inline (skala tulisan, kontras, senarai semak `panduan-semak-v1`, carian).
- `php-kit/restoran/` — config.php (DB_* boleh ditindih dengan env `DB_DSN`, ADMIN_HASH, SLOT_MASA, KAPASITI, MENU), tempah.php (transaksi + semakan kapasiti), admin/ (login/index/logout/_auth), install.sql (MySQL). Diuji dengan `DB_DSN=sqlite:/tmp/rest.db php -S`. Kata laluan admin asal: `tukar-kata-laluan-ini`.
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
- Nav atas dijana oleh `js/site.js` — tambah page baru di senarai `pages` dalam fail itu.

## Status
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
- Templat: borang & butang hanya demo (tiada backend).
- Jumlah item belajar ≈ 1,100+ (183 efek + 739 pustaka + 14 komponen banding + ~188 item panduan); penjana corak boleh hasilkan variasi tanpa had.
- Mod salin: JS seksyen tidak dipisahkan (butang Salin JS menyalin semua JS templat).
- masjid.html: waktu solat ialah contoh statik; laman sebenar perlu data e-Solat JAKIM ikut zon.
- Kit restoran diuji dengan SQLite, belum dengan MySQL sebenar; uji di cPanel.
- Motif songket/batik/houndstooth ialah tafsiran SVG ringkas, bukan motif warisan tepat.
- Kit PHP: php -S tidak baca .htaccess; di cPanel (Apache) folder data/ & includes/ dihalang.
- Kanban simpan data dalam localStorage pelayar sahaja (tiada sync).
- kahwin.html: muzik hanya ikon (tiada fail audio); countdown tetap ke 2027-03-20.
- dashboard-cerah & portfolio-sinematik guna sedikit backdrop-filter (ditanda ⚠️ dalam blok info).
