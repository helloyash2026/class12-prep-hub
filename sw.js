/* Class 12 Study Hub service worker.
   Online: every file comes fresh from the server, so updates show at once.
   Offline: the last copy saved on this phone is used, so the app still opens. */
const CACHE = 'bph-v7';
const CORE = [
  "./",
  "manifest.json",
  "icon-192.png",
  "icon-512.png",
  "style.css",
  "bank.js",
  "bank-extra.js",
  "music.js",
  "bank-extra2.js",
  "formulas.js",
  "examples.js",
  "topics.js",
  "gen.js",
  "gen-lower.js",
  "nc-phy.js",
  "nc-chem.js",
  "nc-math.js",
  "nc-eng.js",
  "nc-arts.js",
  "ex-phy.js",
  "ex-chem1.js",
  "ex-chem2.js",
  "ex-chem3.js",
  "xs-bio.js",
  "xs-com.js",
  "xs-arts.js",
  "xs-more.js",
  "xs-bio2.js",
  "c11.js",
  "c10.js",
  "c9.js",
  "c11x.js",
  "apt.js",
  "xs-cuet.js",
  "ncex-math.js",
  "ncex-eng.js",
  "more2.js",
  "ncex-more.js",
  "ncex-lower.js",
  "repq.js",
  "diagrams.js",
  "view360.js",
  "diagparts.js",
  "hing.js",
  "math.js",
  "tq.js",
  "auth.js",
  "app.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.all(CORE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => null))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('bph-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const OFFLINE_PAGE = '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title>' +
  '<body style="margin:0;display:grid;place-items:center;min-height:100vh;background:#04060f;color:#eaf0ff;font-family:system-ui,sans-serif;text-align:center;padding:24px">' +
  '<div><h1 style="font-size:22px">You are offline</h1><p style="color:#9eabd3">Open the app once with internet, then it works offline too.</p></div></body>';

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.endsWith('/sw.js')) return;
  const nav = req.mode === 'navigate';
  const home = nav && (url.pathname === '/' || url.pathname === '/index.html');
  const key = home ? './' : req;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then((res) => {   // always ask the server first, so updates show at once
      if (res && res.ok && res.type === 'basic' && !res.redirected) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(key, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(key, { ignoreSearch: nav })
      .then((r) => r || (nav ? caches.match('./') : null))
      .then((r) => r || (nav ? new Response(OFFLINE_PAGE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
                             : new Response('', { status: 504, statusText: 'Offline' }))))
  );
});
