const C='miqat-v1';
const A=['./','index.html','app.css?v=1','js/core.js?v=1','js/data.js?v=1','js/cust.js?v=1','js/admin.js?v=1','js/acc.js?v=1','js/boot.js?v=1','manifest.json','img/icon.png','img/mark.png','img/kaaba_night.jpg','img/kaaba_day.jpg','img/tawaf.jpg','img/flight.jpg','img/bus.jpg','img/medina.jpg','img/passport.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
