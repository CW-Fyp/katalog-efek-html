// Service worker Teratak.my
// - Aset statik: cache dahulu
// - Halaman PHP: rangkaian dahulu, jatuh ke cache, kemudian offline.html
// - Gambar: stale-while-revalidate (supaya homestay yang pernah dilihat masih ada gambar ketika offline)
const VERSION = 'teratak-v4';
const BASE = '/homestaybookingsystem/';
const STATIC = [
  BASE + 'offline.html',
  BASE + 'assets/style.css?v=4',
  BASE + 'assets/app.js?v=2',
  BASE + 'assets/chatbot.js?v=4',
  BASE + 'icons/logo.svg',
  BASE + 'icons/icon-192.png',
  BASE + 'icons/icon-512.png',
  BASE + 'manifest.webmanifest',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(STATIC)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Jangan cache API chatbot dan halaman admin
  if (url.pathname.startsWith(BASE + 'api/') || url.pathname.startsWith(BASE + 'admin/')) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match(BASE + 'offline.html')))
    );
    return;
  }

  if (req.destination === 'image' || url.hostname.includes('unsplash') || url.hostname.includes('fonts.')) {
    e.respondWith(
      caches.open(VERSION + '-media').then((c) => c.match(req).then((cached) => {
        const net = fetch(req).then((res) => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => cached);
        return cached || net;
      }))
    );
    return;
  }

  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(VERSION).then((c) => c.put(req, copy));
      return res;
    })));
  }
});
