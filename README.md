# Katalog Efek & Animasi HTML

Katalog 158 efek dan animasi web dalam 16 kategori. Setiap efek ada demo hidup, penerangan dalam Bahasa Melayu, contoh kod dan label prestasi:

- **Beban**: Ringan / Sederhana / Berat
- **GPU**: Rendah / Sederhana / Tinggi
- **Kerja browser**: Layout / Paint / Composite / JS
- **Perlu JS** atau **CSS/HTML sahaja**, dan label **Baru** untuk ciri yang sokongan browsernya belum penuh

Boleh ditapis ikut beban, GPU dan kategori. Tiada library luar dan tiada proses build: HTML, CSS dan JavaScript biasa.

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
index.html        Semua kategori dan efek (setiap efek = <article class="fx">)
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
