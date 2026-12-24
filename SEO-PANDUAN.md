# Panduan SEO: supaya laman keluar di Google dan Bing

Alamat rasmi: `https://kataloghtml.unisoc.cc/`. Salinan GitHub Pages menunjuk (canonical) ke alamat ini, jadi hanya satu alamat bersaing dalam carian.

## Yang berjalan sendiri
- `tools/build_seo.py`: tajuk, huraian, canonical, Open Graph, Twitter, JSON-LD, `sitemap.xml`, `robots.txt`. Dipanggil oleh `sync_catalog.py`.
- `lastmod` / `dateModified` hanya berubah bila **isi** halaman berubah (`tools/seo_tarikh.json`).
- Halaman `direktori-*` ada senarai HTML statik untuk enjin carian; JS menggantikannya dengan kad.
- `.github/workflows/indexnow.yml`: selepas push, Bing dan enjin IndexNow lain diberitahu tentang halaman yang berubah.

## Google Search Console
- Property jenis *URL prefix* untuk alamat rasmi. Tag pengesahan ada dalam `index.html` (dijana dari `SAH` dalam `build_seo.py`; jangan buang).
- **Sitemaps** → `sitemap.xml`. Google membacanya semula sendiri.
- Selepas beberapa minggu, buka **Performance** untuk lihat perkataan yang orang cari, kemudian kemaskan `<title>` halaman berkaitan.

## Nota jujur
- Pengindeksan mengambil beberapa hari hingga beberapa minggu. Tiada kod yang boleh menjamin kedudukan pertama.
- Pautan dari laman lain (portfolio, media sosial, forum) sangat membantu laman baharu.
- Versi English ditukar oleh JS pada alamat yang sama, jadi Google hanya mengindeks versi Bahasa Melayu.

## Selepas tambah halaman
`python3 tools/build_og.py nama-halaman` kemudian `python3 tools/sync_catalog.py`. Tajuk 20–60 aksara, huraian 70–170, unik.

## Semak gambar kongsi
WhatsApp dan Facebook menyimpan pratonton lama. Tampal URL ke https://developers.facebook.com/tools/debug/ dan tekan *Scrape Again*.
