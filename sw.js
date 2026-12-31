const CACHE='city-guide-v133';
const ASSETS=['./','./index.html','./privacy.html','./app.js','./style.css','./encyclopedia.html','./book/index.json','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./assets/logo.jpg','./assets/banner.jpg','./assets/village.jpg','./assets/skyline.jpg','./assets/mosque.jpg','./assets/road.jpg','./assets/eid.jpg','./fonts/cairo-arabic.woff2','./fonts/cairo-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skipWaiting')self.skipWaiting()});
// شبكة أولاً لكل حاجة: أي فتح أو تحديث يجيب أحدث نسخة من النت، والكاش احتياطي لو مفيش نت
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return; // sheet requests always go straight to network
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
