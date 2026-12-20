/* Web retirada el 20-12-2026. Este service worker sustituye al anterior para borrar la copia sin conexión
   de esta web y desinstalarse. Solo borra sus propias cachés (anticoag-…): no toca las de otras webs del mismo dominio. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  try{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('anticoag-')).map(k=>caches.delete(k)))}catch(_){}
  try{await self.registration.unregister()}catch(_){}
  try{const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>{try{c.navigate(c.url)}catch(_){}})}catch(_){}
})())});
