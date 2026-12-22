# Katalog Web — Efek, Reka Bentuk, Teknologi & Templat

Katalog peribadi untuk bina website, dalam Bahasa Melayu. Live: https://cw-fyp.github.io/katalog-efek-html/

| Page | Isi |
|---|---|
| `efek.html` | 235 efek & animasi dalam 21 kategori, demo hidup, tapis ikut beban / GPU / kategori |
| `reka-bentuk.html` | 20 gaya reka bentuk, 16 palet warna, 11 pasangan font, 12 corak susun atur |
| `teknologi.html` | 62 teknologi (HTML, CSS, Tailwind, Bootstrap, JS, React, PHP, Python, Java…) + perbandingan + stack disyorkan |
| `makmal-3d.html` | Makmal 3D & Shader: 83 demo (48 shader GLSL + 35 canvas JS), enjin satu kanvas WebGL (`js/makmal.js`, data `js/makmal-data.js`) |
| `belajar.html` | Belajar Web mendalam: website, internet, DNS, hosting, HTTP/HTTPS, keselamatan, deploy, pilih hosting, kuiz (`js/belajar.js`) |
| `mula.html` | Laluan belajar untuk pemula + lencana + panduan guru |
| `makmal-kod.html` | Makmal HTML/CSS: 6 misi, pratonton hidup, semakan automatik |
| `belajar-uiux.html` `belajar-seo.html` `belajar-api.html` `belajar-bisnes.html` | UI/UX mendalam, SEO & SME, API praktikal, perniagaan asas (alat interaktif + kuiz) |
| `belajar-anim.html` | Belajar melalui animasi: restoran web (HTTP/API), DNS, UI/UX (permainan sasaran, kontras), SEO (robot merangkak), SME (corong jualan) (`js/belajar-anim.js`) |
| `belajar-sql.html` | Belajar Pangkalan Data & SQL: enjin SQL mini (SELECT/JOIN/GROUP BY), JOIN langkah demi langkah, demo indeks, transaksi, normalisasi (`js/belajar-sql.js`) |
| `esp32/` | Projek mini IoT: ESP32 + sensor suhu → `baca.php` → MySQL → dashboard (lihat `esp32/README.md`, ada ujian setempat `ujian-setempat.sh`) |
| `belajar-iot.html` | Belajar IoT & Web: aliran IoT, HTTP vs MQTT (simulasi), sensor→dashboard, perkakasan, kehadiran (RFID/QR/CCTV AI), privasi, keselamatan (`js/belajar-iot.js`) |
| `belajar-struktur-projek.html` | Struktur folder & seni bina website: penjelajah folder interaktif (statik HTML, PHP modular cPanel, REST API), risiko keselamatan dan kuiz (`js/belajar-struktur-projek.js`) |
| `belajar-php-sistem.html` | Bina sistem PHP 8.2 & MySQL: simulasi aliran Request–Response, 5 rukun keselamatan (PDO, password_hash, CSRF, XSS, PRG), ralat cPanel dan Starter Kit (`js/belajar-php-sistem.js`) |
| `belajar-erd.html` `belajar-bayaran-my.html` `belajar-auth-rbac.html` `belajar-upload-selamat.html` `belajar-ujian-uat.html` `belajar-prestasi-cache.html` `belajar-cron-backup.html` `belajar-php-laravel.html` | 8 modul lanjutan sistem & backend: ERD, FPX/Webhook HMAC, Auth/RBAC, upload selamat `finfo_file`, ujian UAT, prestasi/caching, Cron Job & jambatan PHP→Laravel |
| `pakej-industri.html` `makmal-debug.html` `alat-crud-php.html` | Pakej Siap Lancar ikut 7 industri, Makmal Debug interaktif (6 kes bug sebenar) & Penjana CRUD PHP 8.2 daripada skema SQL |
| `belajar-motion.html` | Belajar Motion: 12 prinsip, makmal easing & spring, stagger, peta alat (`js/belajar-motion.js`) |
| `pustaka.html` | Pustaka animasi: 602 demo hidup (termasuk 188 latar & corak, 44 mikro-interaksi, 65 motion graphic) + 210 baris rujukan (Tailwind, Bootstrap, JS API, GSAP, Motion, AOS) |
| `panduan.html` | Panduan UI/UX, WCAG 2.2, motion design, tipografi & font, warna (penyemak kontras), borang, mudah alih, prestasi, senarai semak |
| `banding.html` | Satu komponen, 3 cara: 14 komponen dalam CSS biasa, Tailwind dan Bootstrap, dengan demo hidup |
| `templat.html` | 207 templat satu-fail dalam 19 kategori (Wizard Cadangan, Pratonton Responsif 390px/1280px, Penukar Warna `:root`, Kegemaran ★; 26 sistem ada fail SQL dalam `templates/sql/`) |

Tiada library luar dan tiada proses build: HTML, CSS dan JavaScript biasa.

## Install ke telefon (PWA)

Laman ini ialah PWA: boleh dipasang ke skrin utama telefon tanpa APK, dan boleh dibuka tanpa internet selepas kali pertama.

- **Android (Chrome):** buka laman → menu ⋮ → **Tambah ke skrin utama / Install app**.
- **iPhone (Safari):** buka laman → butang Kongsi → **Add to Home Screen**.

Bila fail dikemas kini, naikkan `VERSION` dalam `sw.js` supaya telefon ambil versi baru.

## Jalankan secara lokal

Buka `index.html` terus dalam browser, atau:

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

## Hidupkan GitHub Pages

1. Pergi ke **Settings → Pages** dalam repo ini.
2. Di bawah **Build and deployment**, pilih **Source: Deploy from a branch**.
3. Pilih branch **main** dan folder **/ (root)**, kemudian **Save**.
4. Selepas 1–2 minit, laman akan hidup di `https://cw-fyp.github.io/katalog-efek-html/`.

## Struktur

```
index.html        Hub utama
efek.html         Katalog efek (setiap efek = <article class="fx">)
reka-bentuk.html  Gaya, palet, font, corak layout (data: js/design.js)
teknologi.html    Katalog teknologi (data: js/tech.js)
templat.html      Galeri templat (thumbnail: templates/thumbs/)
pustaka.html      Pustaka animasi (js/pustaka-data.js, js/pustaka.js, css/pustaka.css)
templates/        207 templat, satu fail setiap satu (+ 26 fail templates/sql/*.sql)
banding.html      Satu komponen 3 cara (js/banding-data.js, css/tw-banding.css)
GUNA-TEMPLAT.md   Peraturan guna templat untuk projek sebenar (sebiji macam asal, maklumat sahaja berubah)
sistem-php.html   Tonton + muat turun 14 sistem PHP penuh dan 5 kit (data: js/sistem-php-data.js, halaman: pratonton/)
php-kit/          6 Kit PHP: starter, telegram-borang, galeri-upload, korporat, restoran, homestay + waktu-solat + ZIP
tools/sync_catalog.py  Skrip penyegerakan automatik (tpl_info, tpl_perf, index.json, kiraan, carian & SEO)
vendor/bootstrap/ Bootstrap 5.3.3 (MIT) untuk pratonton offline
tools/build-tw.mjs Bina css/tw-banding.css (Tailwind v4)
tools/tpl_info.py Jana blok "Apa yang digunakan" dalam setiap templat
css/site.css      Nav kongsi + komponen page baru
js/site.js        Nav kongsi, butang salin, service worker
css/main.css      Gaya katalog: header, senarai kategori, tapisan, kad
css/demos.css     Gaya setiap demo efek
js/main.js        Label, senarai kategori, tapisan, jeda animasi di luar skrin
js/demos.js       Logik demo interaktif (canvas, WebGL, kursor, scroll, UI)
assets/           Video demo kecil (12KB)
manifest.webmanifest  Maklumat PWA (nama, ikon, warna)
sw.js             Service worker (cache offline)
icons/            Ikon app 192/512/maskable/apple/favicon
```

## Tambah efek baru

Salin satu blok `<article class="fx">` dalam kategori yang sesuai dan ubah atributnya:

```html
<article class="fx" data-b="g" data-g="1" data-k="Composite" data-js="1" data-new="1">
  <div class="demo">…demo…</div>
  <div class="info"><h4>Nama efek</h4><p>Penerangan</p><code>kod contoh</code></div>
</article>
```

| Atribut | Nilai |
|---|---|
| `data-b` | `g` ringan, `y` sederhana, `r` berat |
| `data-g` | `1` GPU rendah, `2` sederhana, `3` tinggi |
| `data-k` | Kerja browser: `Composite`, `Paint`, `Layout`, `JS`, … |
| `data-js` | Letak `1` jika perlukan JavaScript |
| `data-new` | Letak `1` jika ciri baru |

Label, kiraan dan senarai kategori dijana sendiri oleh `js/main.js`.

## Belajar vs Katalog (v9.13)
- **Belajar**: fungsi Python/JS/PHP/HTML/CSS, rujukan, ralat (belajar-ralat, kamus-ralat, ralat-http, belajar-ralat-logik), bahasa, alat, reka bentuk.
- **Katalog**: efek (224), pustaka, makmal 3D, reka bentuk, komponen UI, idea projek (83), idea paparan ralat, templat.
