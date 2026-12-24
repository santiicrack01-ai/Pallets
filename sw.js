const C='bodega-v11',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
// zxing.js va aparte: si faltara ese archivo, la app se instala y actualiza igual
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>c.add('./zxing.js').catch(()=>{}))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(m=>m||fetch(e.request).catch(()=>caches.match('./index.html'))))});
