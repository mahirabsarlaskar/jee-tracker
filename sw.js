const CACHE='jee-v5',FILES=['./','index.html','styles.css','redesign.css','syllabus.js','db.js','app.js','timer.js','stats.js','analytics.js','settings.js','manifest.json','icon-192.png','icon-512.png'];
self.oninstall=e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
// Network first, so updates you upload appear; the saved copy is used offline.
self.onfetch=e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(registration.scope))return;
 e.respondWith(fetch(r.url,{cache:'no-cache',signal:AbortSignal.timeout(4000)}).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;})
 .catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())));};
self.onnotificationclick=e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(c=>c[0]?c[0].focus():clients.openWindow('./')));};
