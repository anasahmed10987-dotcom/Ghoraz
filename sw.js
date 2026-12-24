const C='ghoraz-v1';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const save=res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(save).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
  }else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(save)));
});
