/* Service worker: la web funciona sin conexión. La página se pide primero a la red (3 s como máximo) para que llegue siempre la última versión de las reglas; si no hay red, sale de la caché. */
const V='anticoag-2026-12-10';
const CORE=["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png", "./fonts/schibsted-grotesk-latin-400-normal.woff2", "./fonts/schibsted-grotesk-latin-500-normal.woff2", "./fonts/schibsted-grotesk-latin-700-normal.woff2", "./fonts/schibsted-grotesk-latin-800-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const fromNet=req=>new Promise((ok,ko)=>{const t=setTimeout(()=>ko(new Error('lenta')),3000);fetch(req).then(r=>{clearTimeout(t);ok(r)},err=>{clearTimeout(t);ko(err)})});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==self.location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(fromNet(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('./index.html',cp))}return res}).catch(()=>caches.match('./index.html').then(m=>m||fetch(r))));
    return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
