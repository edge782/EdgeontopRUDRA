const V='edgeontop-v2',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r})
  .catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});

/* notification tap: app kholo aur chart pe wahi area mark karwao */
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const d=e.notification.data;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
  const c=cs.find(x=>x.url.startsWith(self.registration.scope));
  if(c){if(d)c.postMessage({shot:d});return c.focus()}
  return self.clients.openWindow(d?'./#shot='+encodeURIComponent(JSON.stringify(d)):'./');
 }));
});
