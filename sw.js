/* Tallentaa sovelluksen laitteeseen. Uusi versio tulee käyttöön seuraavalla avauksella. */
const V='kuntosali-4fef02d361',F=["./", "manifest.webmanifest", "app.css", "data.js", "art.js", "anim.js", "tech.js", "nutri.js", "app.js", "foods.js", "geist.woff2", "icon-192.png", "icon-512.png", "icon-180.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kuntosali-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
