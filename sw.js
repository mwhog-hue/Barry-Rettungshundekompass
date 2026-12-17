/* BARRY Kurhessen-Waldeck – Service Worker (Offline-Cache)
   Speichert nur App-Dateien (HTML, Manifest, Icons). Nutzerdaten liegen im
   Browserspeicher (localStorage/IndexedDB) und werden hier NIE angefasst.
   Alle Apps unter mwhog-hue.github.io teilen sich den Cache-Speicher. Deshalb:
   - eigene Caches tragen das Präfix 'BarryKW-' und nur diese werden aufgeräumt;
   - zusätzlich werden ALTE Caches entfernt, die Dateien GENAU DIESER Adresse enthalten
     (z. B. eine frühere BARRY-Version, die hier vorher lag) – Caches anderer Apps bleiben;
   - Antworten kommen nur aus dem eigenen Cache, nie aus fremden. */
const CACHE_PREFIX = 'BarryKW-';   // eigenes Präfix: räumt nie die Caches der Kasseler BARRY auf
const CACHE_VERSION = CACHE_PREFIX + '3.38';   // bei jeder Veröffentlichung hochzählen
const APP_DATEIEN = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.ico',
  './kw-apple-touch-icon.png',
  './kw-favicon-32.png',
  './kw-icon-192.png',
  './kw-icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(APP_DATEIEN.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

/* Gehört ein fremder Cache zu dieser Adresse? (alle Einträge liegen unter dem eigenen Bereich) */
async function gehoertZuDieserAdresse(name){
  try{
    const c = await caches.open(name); const eintraege = await c.keys();
    return eintraege.length > 0 && eintraege.every(r => r.url.startsWith(self.registration.scope));
  }catch(e){ return false; }
}

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const namen = await caches.keys(); let fremdeAltfassung = false;
    for(const n of namen){
      if(n === CACHE_VERSION) continue;
      if(n.startsWith(CACHE_PREFIX)) await caches.delete(n);
      else if(await gehoertZuDieserAdresse(n)){ await caches.delete(n); fremdeAltfassung = true; }
    }
    await self.clients.claim();
    // Lag unter dieser Adresse vorher eine andere App (z. B. eine alte BARRY), offene Fenster einmal neu laden,
    // damit sofort die Nachbarfassung erscheint. Bei normalen Updates wird nichts neu geladen (keine Eingaben verlieren).
    if(fremdeAltfassung){ const fenster = await self.clients.matchAll({ type: 'window' }); fenster.forEach(f => { try{ f.navigate(f.url); }catch(e){} }); }
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !req.url.startsWith(self.registration.scope)) return;
  const eigenerCache = () => caches.open(CACHE_VERSION);
  // 3.33: Versionsprüfung „Inhalt dieses Geräts“ geht immer ins Netz (nicht aus dem Cache)
  if (url.searchParams.has('barry-stand')) return;

  // Seite selbst: zuerst Netz (damit neue Versionen ankommen), offline aus dem eigenen Cache.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(antwort => {
        if (antwort.ok) { const kopie = antwort.clone(); eigenerCache().then(c => c.put('./index.html', kopie)); }
        return antwort;
      }).catch(() => eigenerCache().then(c => c.match('./index.html', { ignoreSearch: true }).then(r => r || c.match('./'))))
    );
    return;
  }

  // Icons, Manifest usw.: zuerst eigener Cache, sonst Netz (und dann nachlegen).
  event.respondWith(
    eigenerCache().then(c => c.match(req, { ignoreSearch: true })).then(treffer => treffer || fetch(req).then(antwort => {
      if (antwort.ok && antwort.type === 'basic') { const kopie = antwort.clone(); eigenerCache().then(c => c.put(req, kopie)); }
      return antwort;
    }))
  );
});
