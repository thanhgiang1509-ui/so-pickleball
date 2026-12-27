const V='so-pickleball-80537e118e',F=["icon-180.png", "icon-192.png", "icon-512.png", "index.html", "lexend-latin-400-normal.woff2", "lexend-latin-600-normal.woff2", "lexend-latin-700-normal.woff2", "lexend-vietnamese-400-normal.woff2", "lexend-vietnamese-600-normal.woff2", "lexend-vietnamese-700-normal.woff2", "manifest.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./',...F].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('so-pickleball-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('./'))||fetch(e.request)))});
