# CLAUDE.md — Katalog Efek & Animasi HTML

## Ringkasan
Laman statik (GitHub Pages) yang mengumpulkan 158 efek/animasi web dalam 16 kategori, dengan demo hidup, penerangan Bahasa Melayu, dan tapisan ikut **beban**, **GPU** dan **kategori**. Tiada library, tiada build step.

- Repo: `CW-Fyp/katalog-efek-html` (branch `main`)
- Pages (bila dihidupkan): `https://cw-fyp.github.io/katalog-efek-html/`

## Struktur fail
- `index.html` — semua `<section class="cat">` (16 kategori). Setiap kategori ada blok `.ciri` (6 ciri: Apa, Bila guna, Kerja browser, GPU biasa, Perlu JS?, Sokongan). Setiap efek ialah `<article class="fx">` dengan `data-b` (g/y/r), `data-g` (1/2/3), `data-k` (kerja browser), `data-js`, `data-new`. Di hujung ada jadual rujukan Format Fail dan Library.
- `css/main.css` — UI katalog (header, kad kategori, bar tapisan sticky, kad efek, mobile).
- `css/demos.css` — gaya demo, dikelaskan ikut kategori (t*, k*, d*, m*, s*, x*, sc*, u*, c*, n*, v*, md*).
- `js/main.js` — jana label dari `data-*`, statistik, senarai kategori, dropdown, tapisan, `IntersectionObserver` untuk jeda animasi luar skrin, `window.isShown(el)`.
- `js/demos.js` — semua demo interaktif; gelung canvas/WebGL guna `canvasLoop()` dan berhenti bila `isShown()` false.
- `assets/demo-loop.mp4` — video gradient 12KB untuk demo latar video.
- `manifest.webmanifest` — maklumat PWA (nama, ikon, `display: standalone`, warna). Semua laluan relatif (`./`) supaya berfungsi di subfolder GitHub Pages.
- `sw.js` — service worker: cache 13 fail app untuk guna offline. Halaman = network-first, fail lain = cache-first + kemas kini di belakang.
- `icons/` — ikon 192, 512, maskable 512, apple-touch-icon 180, favicon 32.

## Keputusan penting
- HTML/CSS/JS biasa sahaja supaya ringan dan mudah dihos di Pages.
- Label dijana JS dari atribut, supaya tambah efek = salin satu `<article>`.
- Demo hover juga boleh diketik (class `.on`) supaya berfungsi di telefon.
- Semua animasi CSS dijeda (`.off`) dan gelung rAF berhenti bila kad tak kelihatan.
- Hormat `prefers-reduced-motion`.
- Bar tapisan di mobile jadi satu baris boleh geser; kiraan dipapar melalui `data-count`.
- PWA: boleh install ke skrin telefon tanpa APK. **Setiap kali fail berubah, naikkan `VERSION` dalam `sw.js`** (cth. `katalog-v2`) dan tambah fail baru ke senarai `FILES`.

## Status
- v1.1: ditambah PWA (manifest, service worker offline, ikon). Diuji: SW aktif dalam subfolder, 13 fail dicache, page penuh dimuat semasa offline, tiada error.
- v1 siap: 158 efek (105 ringan, 43 sederhana, 10 berat; 8 GPU tinggi). Diuji dengan Playwright (desktop 1200px & mobile 390px), tiada error JS.

## Isu tertunggak / nota
- Efek berlabel **Baru** (scroll-driven, View Transitions, @starting-style, interpolate-size, anchor positioning, animasi dialog/popover) paling lancar di Chrome/Edge; browser lain mungkin papar tanpa animasi.
- Saiz library dalam jadual ialah anggaran kasar (kecil/sederhana/besar).
- Efek kursor tiada kesan di telefon (tiada tetikus).
- GitHub Pages perlu dihidupkan secara manual di Settings → Pages.
