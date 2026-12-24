/* Jarvis hors ligne. Le réseau d'abord, la copie gardée si le réseau manque ou traîne. VERSION change à chaque fabrication du site. */
const VERSION = "jarvis-e98b5878ea", FICHIERS = ["./","chess.js","courses.html","dashboard.html","echecs.html","echecs.svg","entrainement.html","favicon-32.png","finances.html","icon-180.png","icon-192.png","icon-512-maskable.png","icon-512.png","logo.svg","manifest.webmanifest","mini.js","ouvertures.json","problemes.json","quetes.html","stockfish-18-lite-single.js"];
/* Gros fichiers et polices : la copie d'abord, ils ne changent qu'avec la version. */
const lourd = u => /\.(wasm|json)$/.test(u.pathname) || /^fonts\.(googleapis|gstatic)\.com$/.test(u.host);
const garder = async (req, r) => { if (r.ok || r.type === "opaque") { const c = await caches.open(VERSION); await c.put(req, r.clone()).catch(() => {}) } return r };

self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(c => Promise.allSettled(FICHIERS.map(f => c.add(new Request(f, { cache: "no-cache" })))))) });
/* Les autres applis de la même adresse ont leurs propres copies : on n'efface que les anciennes de Jarvis. */
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(n => n.startsWith("jarvis-") && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const req = e.request, u = new URL(req.url); if (req.method !== "GET" || u.origin !== location.origin && !lourd(u)) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION), copie = () => c.match(req, { ignoreSearch: u.origin === location.origin });
    if (lourd(u)) return await copie() || garder(req, await fetch(req));
    const reseau = fetch(req, { cache: "no-cache" }).then(r => garder(req, r)); reseau.catch(() => {});
    const trop = new Promise(ok => setTimeout(ok, 4000)).then(copie);
    try { return await Promise.race([reseau, trop.then(r => r || reseau)]) } catch (x) { const r = await copie(); if (r) return r; throw x }
  })());
});
