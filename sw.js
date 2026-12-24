// Alles liegt nach dem ersten Öffnen auf dem Gerät. Eine neue Fassung wird im Hintergrund geladen
// und gilt ab dem nächsten Öffnen. Der Lernfortschritt liegt in localStorage und bleibt unberührt.
// Der Anhang ?Version umgeht Zwischenspeicher, die noch alte Dateien ausliefern
const V='englisch-7eb62a7cdd',FILES=["./", "app.js", "atkinson-hyperlegible-latin-400-normal.woff2", "atkinson-hyperlegible-latin-700-normal.woff2", "check.js", "conj.js", "dialogs.js", "gaps.js", "grammar.js", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "level.js", "manifest.webmanifest", "sentences.js", "verbs.js", "voice.js", "why.js", "words.js", "words.json"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(f+'?'+V,{cache:'reload'}).then(r=>{if(!r.ok)throw r.status;return c.put(f,r)})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('englisch-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
