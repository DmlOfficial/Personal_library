const CACHE='library-v1';
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html'])));
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Use the newest copy when online, the saved copy when offline
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(
    fetch(e.request).then(res=>{
      if(res.ok){
        const copy=res.clone();
        e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)));
      }
      return res;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html')))
  );
});
