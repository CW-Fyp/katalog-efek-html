# Panduan SEO: hantar sitemap ke Google (langkah manual)

Langkah ini mesti dibuat oleh pemilik laman kerana ia memerlukan log masuk akaun Google. Kod laman sudah sedia (`sitemap.xml`, `robots.txt`, canonical, Open Graph, JSON-LD).

## 1. Google Search Console
1. Buka https://search.google.com/search-console dan log masuk.
2. Tambah **Property** jenis *URL prefix*: `https://cw-fyp.github.io/katalog-efek-html/`
3. Sahkan pemilikan. Cara paling mudah untuk GitHub Pages: pilih **HTML tag**, salin tag `<meta name="google-site-verification" ...>`, tampal dalam `<head>` `index.html`, push, kemudian tekan *Verify*. (Atau muat naik fail HTML pengesahan ke akar repo.)
4. Menu **Sitemaps** → masukkan `sitemap.xml` → *Submit*. Status "Success" bermaksud Google sudah baca senarai halaman.
5. Guna **URL inspection** pada halaman utama → *Request indexing* untuk mempercepat.

## 2. Nota jujur tentang robots.txt
GitHub Pages projek berada di sub-laluan (`/katalog-efek-html/`). Crawler hanya membaca `robots.txt` di akar domain (`cw-fyp.github.io/robots.txt`), jadi fail kita tidak akan dibaca. Ia tidak merosakkan apa-apa; sitemap yang dihantar melalui Search Console tetap berfungsi. Jika kelak guna domain sendiri, `robots.txt` akan berkesan.

## 3. Pilihan: Bing
https://www.bing.com/webmasters → *Import from Google Search Console* (paling mudah selepas langkah 1).

## 4. Semak imej kongsi
Setiap halaman ada gambar kongsi sendiri: `img/og/<halaman>.png` (1200x630, dijana `python3 tools/build_og.py`). WhatsApp dan Facebook menyimpan pratonton lama. Tampal URL ke https://developers.facebook.com/tools/debug/ dan tekan *Scrape Again* untuk memaksa muat semula.

## 5. Selepas tambah halaman
```
python3 tools/build_search.py
python3 tools/build_og.py nama-halaman   # tanpa .html; semua halaman jika kosong
python3 tools/build_seo.py
```
Indeksasi mengambil masa beberapa hari hingga minggu; ini normal.

## 6. Satu alamat rasmi
Canonical semua halaman menunjuk ke GitHub Pages. Salinan di domain lain tidak dikira pendua, tetapi Google akan memaparkan alamat GitHub Pages. Untuk menukar alamat rasmi, ubah `BASE` dalam `tools/build_seo.py` dan jalankan semula.
