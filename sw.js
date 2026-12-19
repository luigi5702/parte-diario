/* Service worker — Caja Chica INCIMI
 * Guarda solo la "cáscara" de la app (página, íconos, logo) para que abra al instante.
 * Los datos y la app de Apps Script SIEMPRE se cargan en línea (no se guardan aquí).
 * Al cambiar cualquier archivo de este repositorio, sube el número de VERSION. */
const VERSION = 'caja-chica-v7';   // ⚠ Súbelo (v3, v4…) cada vez que cambies archivos de este repositorio: activa el aviso
const ARCHIVOS = [
  './', './index.html', './manifest.webmanifest', './logo-incimi.png', './favicon.ico', './favicon-16.png', './favicon-32.png',
  './apple-touch-icon.png', './icon-48.png', './icon-72.png', './icon-96.png', './icon-144.png', './icon-192.png', './icon-512.png',
  './icon-maskable-192.png', './icon-maskable-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // Google: siempre en línea
  // Red primero (siempre la versión más nueva); si no hay internet, usa la copia guardada
  e.respondWith(
    fetch(e.request)
      .then((r) => { const copia = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copia)); return r; })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html')))
  );
});
