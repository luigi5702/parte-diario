/* Service worker mínimo de la página puente "Parte Diario".
   Guarda solo la página puente y sus íconos; la app de Apps Script
   (script.google.com) siempre se carga en línea y no se toca aquí. */
const CACHE = 'parte-diario-v8';            // v8: avisos del equipo (notificaciones)
const ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'maskable-192.png', 'maskable-512.png', 'apple-touch-icon.png', 'icon-32.png', 'icon-48.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((claves) =>
      Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // no intervenir en Apps Script
  // Red primero; si no hay señal, usar la copia guardada
  e.respondWith(
    fetch(e.request)
      .then((resp) => {
        const copia = resp.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia));
        return resp;
      })
      .catch(() => caches.match(e.request))
  );
});

// Avisos: al tocar la notificación se abre (o enfoca) la app y se va al lugar del aviso
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const datos = Object.assign({ tipo: 'pd-avisos-ir' }, e.notification.data || {});
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((lista) => {
      const propia = lista.find((c) => new URL(c.url).origin === self.location.origin);
      if (propia) { propia.postMessage(datos); return propia.focus(); }
      const url = new URL('./', self.location.href);
      url.searchParams.set('aviso', JSON.stringify({ id: datos.id, ira: datos.ira, obra: datos.obra }));
      return self.clients.openWindow(url.href);
    })
  );
});
