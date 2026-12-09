# Guna Templat — Peraturan Output Akhir

> Templat dokumen cetak, poster, slaid, e-mel dan alat (`dok-*`, `poster-*`, `slaid-*`, `emel-*`, `alat-*`) tertakluk peraturan yang sama: hasil akhir sebiji macam asal, tukar maklumat sahaja. Templat kerajaan (`gov-*`) ialah agensi rekaan — jangan guna sebagai laman rasmi sebenar.

Fail ini untuk **AI (Claude atau lain-lain)** dan pembangun yang menerima pautan templat daripada pemilik katalog ini.

> **Peraturan utama:** bila pengguna beri pautan templat (contoh `https://cw-fyp.github.io/katalog-efek-html/templates/homestay.html`),
> hasil akhir mesti **sebiji macam asal**: struktur HTML, CSS, warna, font, animasi, JS, susun atur desktop & mobile, dan fungsi.
> **Yang berubah hanya MAKLUMAT**: nama jenama, logo/teks, alamat, telefon, harga, gambar, senarai produk/bilik/menu dan data contoh.
> Jangan "tambah baik" reka bentuk, tukar susun atur, buang seksyen atau tambah ciri melainkan pengguna minta.

## 1. Ambil fail asli (bukan ringkasan)

- Raw: `https://raw.githubusercontent.com/CW-Fyp/katalog-efek-html/main/templates/<nama>.html`
- Atau: `git clone https://github.com/CW-Fyp/katalog-efek-html` → `templates/<nama>.html`
- Senarai semua templat + pautan raw + kit PHP: [`templates/index.json`](templates/index.json)
- Jangan bina semula dari tangkapan skrin atau ringkasan WebFetch — salin kod asal.

## 2. Bersihkan bahagian katalog

Setiap templat ada tambahan khas katalog yang **mesti dibuang** dalam hasil akhir:

| Buang | Kenapa |
|---|---|
| Komen `<!--AI-GUNA ... -->` di baris 2 | Nota untuk AI sahaja |
| Blok `<!--TPL-INFO-->` … `<!--/TPL-INFO-->` (di hujung `<body>`) | Kotak "Apa yang digunakan" + mod Salin seksyen (`#tcp-css`, `#tcp-js`) |
| Perkataan "(Templat)" dalam `<title>` | Ganti dengan nama sebenar |

## 3. Tukar maklumat sahaja

1. Senaraikan semua maklumat yang pengguna beri (nama, slogan, alamat, telefon, WhatsApp, e-mel, waktu operasi, harga, produk, gambar, media sosial).
2. Ganti teks rekaan dalam HTML **dan** dalam data JS (tatasusunan / JSON seperti `<script id="data" type="application/json">`).
3. Nombor WhatsApp guna format `wa.me/60XXXXXXXXX`.
4. Gambar: guna fail pengguna (letak dalam `img/` dan tukar `src`). Kalau tiada, kekalkan gaya asal (emoji/latar).
5. Warna jenama hanya ditukar jika pengguna minta — tukar pemboleh ubah `:root{--...}` sahaja, bukan setiap peraturan.
6. Maklumat yang pengguna tak beri: **tanya dulu**, jangan reka.
7. Jangan masukkan maklumat peribadi pengguna ke repo awam ini.

## 4. Versi PHP / MySQL (cPanel)

Jika pengguna mahu fungsi sebenar (borang, tempahan, admin):

| Templat | Kit PHP | Pangkalan data |
|---|---|---|
| `restoran` | `php-kit/restoran/` | MySQL (`restoran/install.sql`, rujukan dalam `php-kit/sql/`) |
| `korporat` | `php-kit/korporat/` | Tiada (CSV) |
| `homestay` | `php-kit/homestay/` | MySQL (`homestay/database.sql`, salinan `php-kit/sql/homestay-database.sql`) |

Peraturan PHP: `header.php` & `footer.php` berasingan, PHP 8.2, PDO prepared statement, `htmlspecialchars` untuk output.
Rupa laman PHP mesti sama dengan templat HTML.

## 5. Semak sebelum serah

- Buka asal dan hasil sebelah-menyebelah (desktop 1280px & mobile 390px) — susun atur, animasi dan warna mesti sama.
- 0 error di console, tiada limpahan mendatar, semua butang/borang berfungsi seperti asal.
- Hantar ZIP + screenshot sebelum/selepas + laporan (ringkasan, apa ditukar, error dijumpai, kelebihan, kelemahan, cadangan).
- Cipta/kemas kini `CLAUDE.md` dalam projek baharu.

## 6. Contoh arahan pengguna

> "Guna templat ni https://cw-fyp.github.io/katalog-efek-html/templates/homestay.html untuk Homestay Pak Long, Kuala Kangsar, 3 rumah, harga RM180–RM250, WhatsApp 012-xxxxxxx."

Maksudnya: salin `homestay.html` sebiji, tukar jenama "Teratak.my" → "Homestay Pak Long", ganti data JSON 32 homestay dengan 3 rumah Pak Long, tukar telefon/WhatsApp/e-mel, buang blok katalog, uji, serah ZIP.
