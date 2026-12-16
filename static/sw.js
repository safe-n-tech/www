/*
  Service worker Safe N Tech : rend le site installable (Android/iOS) et consultable hors ligne.

  Stratégie « réseau d'abord » : on sert toujours la version en ligne quand le réseau répond,
  pour que les publications du CMS apparaissent immédiatement. Chaque réponse réussie est
  gardée en cache et resservie seulement si le réseau est indisponible.
  Hors ligne, une page jamais visitée affiche /offline.html.

  Pour forcer le nettoyage du cache chez tous les visiteurs, incrémenter CACHE_VERSION.
*/
const CACHE_VERSION = 'v1';
const CACHE_NAME = 'safe-n-tech-' + CACHE_VERSION;
const OFFLINE_URL = '/offline.html';
const PRECACHE = [OFFLINE_URL, '/', '/icons/app/icon-192.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith('safe-n-tech-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Uniquement notre propre domaine (pas d'analytics ni de CDN), et jamais l'interface du CMS.
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/admin')) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === 'navigate') {
          return caches.match(OFFLINE_URL);
        }
        return Response.error();
      })
  );
});
