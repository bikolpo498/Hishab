// Offline cache for the app shell. Change VERSION when index.html changes.
const VERSION='hisab-v12';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const same=new URL(r.url).origin===location.origin;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res&&res.status===200&&(same||/fonts\.(googleapis|gstatic)\.com/.test(r.url))){const copy=res.clone();caches.open(VERSION).then(c=>c.put(r,copy));}return res;}).catch(()=>hit);
    return hit||net;
  }));
});
