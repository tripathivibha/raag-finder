const C="raag-v48";
const A=["./","index.html","finder.html","parichay.html","mastery.html","taal.html","travelogue.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.map(x=>x!==C&&caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const req=e.request; if(req.method!=="GET")return;
  const isPage = req.mode==="navigate" || (req.headers.get("accept")||"").includes("text/html");
  if(isPage){
    e.respondWith(fetch(req).then(res=>{const cc=res.clone();caches.open(C).then(c=>c.put(req,cc));return res;}).catch(()=>caches.match(req).then(r=>r||caches.match("index.html"))));
  } else {
    e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{const cc=res.clone();caches.open(C).then(c=>c.put(req,cc));return res;})));
  }
});