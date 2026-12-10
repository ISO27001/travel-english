const CACHE='audit-english-v2.4';
const ASSETS=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
const scope=self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(new URL(a,scope),{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')e.waitUntil(self.skipWaiting());});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('audit-english-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!u.href.startsWith(scope))return;
if(u.pathname===new URL('version.json',scope).pathname){e.respondWith(fetch(r,{cache:'no-store'}));return;}
if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const n=await fetch(r,{cache:'no-cache'});if(n.ok){await c.put(new URL('index.html',scope),n.clone());return n;}}catch{}return await c.match(new URL('index.html',scope))||new Response('Offline-Paket nicht verfuegbar',{status:503});})());return;}
e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(r)||fetch(r);})());});
