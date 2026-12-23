/* Service worker: simpan fail dalam cache supaya app boleh dibuka tanpa internet.
   Setiap keluaran: python3 tools/versi.py (tukar VERSION dan ?v= pada semua css/js serentak). */
const VERSION = 'katalog-v57';
const FILES = [
  './css/tema-token.css', './css/tema.css', './js/tema.js', './js/interaktif.js', './belajar-api-baik.html', './css/belajar-api-baik.css', './js/belajar-api-baik.js', './js/api-php-data.js', './css/utama.css', './js/utama.js', './assets/font/grandstander.woff2', './tip-ux.html', './tips.html', './js/tip-ux.js', './css/tip-ux.css', './belajar-bayaran-my.html', './belajar-prestasi-cache.html', './belajar-pwa.html', './belajar-ujian-automatik.html', './js/belajar-ujian-automatik.js', './belajar-demo-ke-sebenar.html', './js/belajar-pwa.js', './js/belajar-demo-ke-sebenar.js', './belajar-upload-selamat.html', './belajar-ujian-uat.html', './pakej-industri.html', './direktori-ui.html', './js/pustaka-video.js', './belajar-react.html', './belajar-tailwind.html', './belajar-framer-motion.html', './react-tailwind-motion.html', './js/belajar-react.js', './js/belajar-tailwind.js', './js/belajar-framer-motion.js', './js/rtm-data.js', './layout-unik.html', './prinsip-animasi.html', './dashboard-ui-lanjutan.html', './js/layout-unik-data.js', './js/prinsip-data.js', './js/dashboard-data.js', './direktori-ai.html', './direktori-aset.html', './direktori-js.html', './direktori-api.html', './komponen-salin.html', './corak-susun-atur.html', './corak-skrol.html', './js/corak-skrol-page.js', './404.html', './sistem-php.html', './js/sistem-php.js', './js/sistem-php-data.js', './skrin-memuat.html', './js/skrin-memuat.js', './skrin-memuat/rangka.html', './skrin-memuat/cincin.html', './skrin-memuat/air.html', './skrin-memuat/titik.html', './skrin-memuat/gumpal.html', './skrin-memuat/permainan.html', './skrin-memuat/roket.html', './skrin-memuat/teks.html', './skrin-memuat/orbit.html', './skrin-memuat/tirai.html', './butiran-ui.html', './js/butiran-ui.js', './sedia-lancar.html', './js/sedia-lancar.js', './corak-skrol/sticky.html', './corak-skrol/snap.html', './corak-skrol/triggered.html', './corak-skrol/infinite.html', './corak-skrol/driven.html', './corak-skrol/zoom.html', './corak-skrol/parallax.html', './corak-skrol/horizontal.html', './corak-skrol/scrollytelling.html', './belajar-laman-bagus.html', './css/direktori.css', './css/laman-bagus.css', './js/direktori.js', './js/dir-ui.js', './js/dir-ai.js', './js/dir-aset.js', './js/dir-js.js', './js/dir-api.js', './js/komponen-data.js', './js/komponen-salin.js', './js/corak-data.js', './js/corak-token.js', './js/laman-bagus.js', './belajar-erd.html', './belajar-php-laravel.html', './belajar-cron-backup.html', './belajar-auth-rbac.html', './alat-crud-php.html', './makmal-debug.html', './js/belajar-upload-selamat.js', './js/belajar-cron-backup.js', './js/belajar-ujian-uat.js', './js/belajar-php-laravel.js', './js/belajar-erd.js', './js/belajar-auth-rbac.js', './js/belajar-bayaran-my.js', './js/alat-crud-php.js', './js/belajar-prestasi-cache.js', './js/pakej-industri.js', './js/makmal-debug.js', './belajar-struktur-projek.html', './js/belajar-struktur-projek.js', './belajar-php-sistem.html', './js/belajar-php-sistem.js', './belajar-asas-komputer.html', './js/belajar-asas-komputer.js', './belajar-roadmap.html', './js/belajar-roadmap.js', './belajar-regex.html', './js/belajar-regex.js', './js/glosari.js', './js/glosari-data.js', './latihan.html', './js/latihan.js', './js/ralat-cari.js', './fungsi-sql.html', './js/fungsi-sql.js', './fungsi-c.html', './js/fungsi-c.js', './fungsi-python.html', './js/fungsi-python.js', './fungsi-js.html', './js/fungsi-js.js', './fungsi-php.html', './js/fungsi-php.js', './fungsi-html.html', './js/fungsi-html.js', './fungsi-css.html', './js/fungsi-css.js', './kamus-ralat.html', './js/kamus-ralat.js', './ralat-http.html', './js/ralat-http.js', './belajar-ralat.html', './js/belajar-ralat.js', './belajar-ralat-logik.html', './js/belajar-ralat-logik.js', './idea-ralat.html', './js/idea-ralat.js', './css/ref.css', './js/ref.js', './', './index.html', './efek.html', './reka-bentuk.html', './teknologi.html', './templat.html', './pustaka.html', './banding.html', './panduan.html', './makmal-3d.html', './belajar.html', './belajar-motion.html', './belajar-html-css.html', './belajar-js.html', './belajar-python.html', './belajar-bahasa.html', './belajar-bar.html', './kamus.html', './rujukan-css.html', './js/rujukan-css.js', './rujukan-js.html', './js/rujukan-js.js', './rujukan-python-php.html', './js/rujukan-python-php.js', './rujukan-game.html', './js/rujukan-game.js', './efek-ui.html', './js/efek-ui.js', './idea-projek.html', './js/idea-projek.js', './belajar-git.html', './js/belajar-git.js', './belajar-terminal.html', './js/belajar-terminal.js', './belajar-keselamatan.html', './js/belajar-keselamatan.js', './belajar-hosting.html', './js/belajar-hosting.js', './belajar-aksesibiliti.html', './js/belajar-aksesibiliti.js', './belajar-algoritma.html', './js/belajar-algoritma.js', './belajar-framework.html', './js/belajar-framework.js', './belajar-ai.html', './js/belajar-ai.js', './belajar-c.html', './sumber-percuma.html', './js/belajar-c.js', './js/sumber-percuma.js', './css/belajar-pages.css', './js/belajar-html-css.js', './js/belajar-js.js', './js/belajar-python.js', './js/belajar-bahasa.js', './js/belajar-bar.js', './js/kamus.js', './js/search.js', './js/search-index.json', './belajar-iot.html', './belajar-sql.html', './belajar-anim.html', './mula.html', './makmal-kod.html', './belajar-uiux.html', './belajar-api.html', './belajar-seo.html', './belajar-bisnes.html', './css/belajar-core.css', './js/belajar-core.js', './js/mula.js', './js/makmal-kod.js', './js/belajar-uiux.js', './js/belajar-api.js', './js/belajar-seo.js', './js/belajar-bisnes.js',  './css/belajar-anim.css', './js/belajar-anim.js', './css/belajar-sql.css', './js/belajar-sql.js', './css/belajar-iot.css', './js/belajar-iot.js', './js/belajar-extra.js',
  './belajar-dart.html', './js/belajar-dart.js', './fungsi-dart.html', './js/fungsi-dart.js', './fungsi-game-csharp.html', './js/fungsi-game-csharp.js', './makmal-warna.html', './js/makmal-warna.js', './bina-produk-ai.html', './js/bina-produk-ai.js', './kit-cikgu.html', './js/kit-cikgu.js', './laluan-pengajian-kerjaya.html', './js/laluan-pengajian-kerjaya.js',
  './manifest.webmanifest',
  './css/main.css', './css/demos.css', './css/site.css', './css/design.css', './css/pustaka.css', './css/makmal.css', './css/belajar.css', './css/belajar-motion.css', './js/makmal-data.js', './js/makmal.js', './js/belajar.js', './js/belajar-motion.js',
  './js/main.js', './js/demos.js', './js/site.js', './js/design.js', './js/tech.js', './js/pustaka-data.js', './js/pustaka.js', './js/pustaka-bg.js', './js/pustaka-micro.js', './js/banding-data.js', './css/tw-banding.css', './vendor/bootstrap/bootstrap.min.css', './vendor/bootstrap/bootstrap.bundle.min.js',
  './assets/demo-loop.mp4',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png'
];

/* 'reload' & 'no-cache': jangan salin CSS/JS lama dari cache pelayar (hosting boleh menyuruh simpan 7 hari). */
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(/\.\/(css|js)\/.*\.(css|js)$/.test(f) ? f + '?v=' + VERSION.split('-v')[1] : f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Halaman: cuba internet dulu (dapat versi terbaru), simpan salinan; jika offline guna salinan.
   Fail lain (CSS, JS, gambar, templat): guna cache dulu (laju), kemas kini cache di belakang.
   Templat & thumbnail dicache bila pertama kali dibuka. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(fetch(req)
      .then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./index.html'))));
    return;
  }

  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok && res.status === 200) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit || caches.match(req, { ignoreSearch: true }));
    return hit || net;
  }));
});
