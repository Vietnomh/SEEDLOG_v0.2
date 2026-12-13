const CACHE='seedlog-v27-cache';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./qrcode.min.js','./jsqr.js'];

self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
 self.skipWaiting();
});

self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));
 self.clients.claim();
});

self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin!==location.origin||url.pathname.startsWith('/api/')||url.pathname.endsWith('/firebase-applet-config.json'))return;
 const isHtml=e.request.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('.html');
 if(isHtml){
  e.respondWith(
   fetch(e.request,{cache:'no-store'}).then(res=>{
    const copy=res.clone();
    caches.open(CACHE).then(c=>c.put(e.request,copy));
    return res;
   }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html')))
  );
  return;
 }
 e.respondWith(
  caches.match(e.request).then(cached=>cached||fetch(e.request).then(res=>{
   const copy=res.clone();
   caches.open(CACHE).then(c=>c.put(e.request,copy));
   return res;
  }))
 );
});