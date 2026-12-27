/* Service worker: primero la red y, sin conexión, la última copia guardada.
   El audio en vivo y los sitios externos no se guardan. */
const CACHE='radio-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||r.destination==='audio'||r.headers.has('range'))return;
  const clave=u.origin+u.pathname;
  e.respondWith(
    fetch(r).then(res=>{
      if(res.status===200){const copia=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(clave,copia)))}
      return res;
    }).catch(()=>caches.match(clave).then(m=>m||Response.error()))
  );
});
