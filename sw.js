/* कुटुंब सर्वेक्षण — ऑफलाईन कॅश. नवीन आवृत्ती टाकल्यावर VERSION बदला. */
const VERSION = 'mmpks-2.0.0';
const CORE = ['./', './index.html', './app.js', './config.js', './wards.js', './manifest.webmanifest',
  './assets/mmp-logo-96.png', './assets/mmp-logo-256.webp', './assets/icon-192.png', './assets/morya-pratishthan.png',
  './assets/shivrajyabhishek-350.webp', './assets/mayur.webp', './assets/aboli.webp',
  './assets/fonts/mukta-devanagari-400-normal.woff2', './assets/fonts/mukta-devanagari-600-normal.woff2',
  './assets/fonts/mukta-latin-400-normal.woff2', './assets/fonts/mukta-latin-600-normal.woff2',
  './assets/fonts/tiro-devanagari-marathi-devanagari-400-normal.woff2', './assets/fonts/tiro-devanagari-marathi-latin-400-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  const key = req.mode === 'navigate' ? './index.html' : req;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(key, { ignoreSearch: req.mode === 'navigate' || /config\.js$/.test(url.pathname) });
    const net = fetch(req).then(res => { if (res && res.ok) cache.put(key, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const res = await net;
    return res || new Response('ऑफलाईन', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }));
});
