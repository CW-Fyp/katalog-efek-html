/* Service worker khas JejakQR: app boleh dibuka dan digunakan tanpa internet (data disimpan dalam pelayar).
   Naikkan VERSION bila sis-qr-aset.html dikemas kini. */
const VERSION = 'jejakqr-v1';
const FILES = ['./sis-qr-aset.html', './jejakqr.webmanifest', '../icons/icon-192.png', '../icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION && x.startsWith('jejakqr-')).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  /* rangkaian dahulu (versi terbaru), simpan salinan; jika luar talian guna salinan */
  e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(VERSION).then(x => x.put(r, c)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(h => h || caches.match('./sis-qr-aset.html'))));
});
