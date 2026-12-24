/*
 * Service worker English Dojo: cache-first untuk semua aset statis, jatuh ke index.html untuk navigasi offline.
 * Hanya dimuat lewat js/pwa.js di https atau localhost. Semua jalur relatif terhadap lokasi berkas ini.
 *
 * SETIAP KALI berkas di ASSETS berubah (termasuk konten), jalankan `node tools/bump-cache.js`.
 * Skrip itu menaikkan CACHE_VERSION dan memperbarui ASSETS_HASH; tools/check-pwa.js gagal bila lupa.
 */
const CACHE_PREFIX = 'english-dojo-';
const CACHE_VERSION = 'english-dojo-v5';
const ASSETS_HASH = '9de93df4043b';

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './js/core.js',
  './js/storage.js',
  './js/content.js',
  './content/placement.js',
  './content/unit1.js',
  './content/unit2.js',
  './content/unit3.js',
  './content/unit4.js',
  './content/unit5.js',
  './js/tts.js',
  './js/leitner.js',
  './js/ui.js',
  './js/prefs.js',
  './js/charts.js',
  './js/speech.js',
  './js/steps/basic.js',
  './js/steps/vocab.js',
  './js/steps/listen.js',
  './js/steps/write.js',
  './js/steps/speak.js',
  './js/views/home.js',
  './js/views/placement.js',
  './js/views/session.js',
  './js/views/cards.js',
  './js/views/assessment.js',
  './js/views/progress.js',
  './js/views/settings.js',
  './js/views/pages.js',
  './js/app.js',
  './js/pwa.js'
];

self.addEventListener('install', (event) => {
  // Tidak memanggil skipWaiting: versi baru menunggu sampai pengguna menekan "Muat ulang".
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // tidak pernah menyentuh jaringan luar

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    // Hash (#/rute) tidak ikut permintaan; query diabaikan agar index.html?x tetap cocok.
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      return await fetch(req);
    } catch (e) {
      if (req.mode === 'navigate') {
        const shell = await cache.match('./index.html');
        if (shell) return shell;
      }
      return Response.error();
    }
  })());
});
