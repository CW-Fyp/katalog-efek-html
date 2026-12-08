# CLAUDE.md — Katalog Web (Efek, Reka Bentuk, Teknologi & Templat)

## Ringkasan
Laman statik berbilang page (GitHub Pages + PWA) sebagai katalog peribadi untuk bina website:
- **Efek & Animasi** — 183 efek dalam 20 kategori, demo hidup, tapis ikut beban / GPU / kategori.
- **Reka Bentuk** — 20 gaya visual (pratonton hidup), 16 palet warna, 11 pasangan font, 12 corak susun atur, 8 prinsip.
- **Teknologi** — 62 teknologi (HTML, CSS, Tailwind, Bootstrap, JS, React, PHP, Python, Java…), tapis ikut jenis & cPanel, perbandingan "butang sama 6 cara", 8 stack disyorkan.
- **Templat** — 17 templat satu-fail dalam 7 kategori, dengan thumbnail dan tapisan.
Tiada library, tiada build step. Bahasa Melayu.

- Repo: `CW-Fyp/katalog-efek-html` (branch `main`)
- Live: `https://cw-fyp.github.io/katalog-efek-html/`

## Struktur fail
- `index.html` — hub (pautan ke 4 page).
- `efek.html` — katalog efek (dulu `index.html`). `<section class="cat">` + blok `.ciri`; setiap efek `<article class="fx" data-b data-g data-k data-js data-new>`.
- `reka-bentuk.html` — gaya (HTML statik `.st`), palet/font/layout dijana dari data dalam `js/design.js`.
- `teknologi.html` — data teknologi & perbandingan dalam `js/tech.js`.
- `templat.html` — data templat (senarai `T`) dalam skrip inline; thumbnail di `templates/thumbs/*.jpg` (640×400).
- `templates/*.html` — 17 templat berdiri sendiri. 6 asal dari folder `D:\Claude Try pages\katalog-ui-demo` (nama pengguna ditukar ke "Aina"); `portfolio-sinematik.html` dari portfolio sebenar pengguna dengan SEMUA maklumat peribadi diganti rekaan ("Nadia Hanis", Teknika Industri, dll.).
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
- v2 (2026-12-09): susun semula berbilang page; +25 efek (Layout, Tema, Borang, Navigasi); page Reka Bentuk, Teknologi, Templat; 11 templat baru. Diuji Playwright desktop 1280 & mobile 390: 0 error JS, tiada limpahan mendatar, semua 5 page dibuka offline.
- v1.1: PWA. v1: 158 efek.

## Isu tertunggak / nota
- Efek label **Baru** paling lancar di Chrome/Edge.
- Status cPanel dalam page Teknologi ialah panduan umum.
- Saiz library dalam jadual ialah anggaran kasar.
- portfolio-sinematik: gambar hero ialah siluet SVG; muzik perlukan fail `audio/music.mp3` sendiri.
- Templat: borang & butang hanya demo (tiada backend).
