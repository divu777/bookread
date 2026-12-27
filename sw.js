// Offline shell. Network first, so a new deploy shows up without bumping a version.
const FILES = ['./', 'index.html', 'logic.js', 'vendor/pdf.min.mjs', 'vendor/pdf.worker.min.mjs',
               'manifest.webmanifest', 'icon.png'];

self.addEventListener('install', e =>
  e.waitUntil(caches.open('bookread').then(c => c.addAll(FILES)).then(() => self.skipWaiting())));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open('bookread').then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
