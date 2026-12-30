// Große Dateien kommen aus dem Speicher, index.html und bon.js werden bei Internet aktualisiert
const C='haushaltsbuch-2',GROSS=['tesseract.min.js','worker.min.js','tesseract-core.wasm.js','deu.traineddata.gz','pdf.min.js','pdf.worker.min.js','icon-180.png','icon-512.png'],KLEIN=['./','bon.js','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll([...KLEIN,...GROSS])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('haushaltsbuch-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(registration.scope))return;
 const f=u.pathname.split('/').pop(),netz=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
 e.respondWith(GROSS.includes(f)?caches.match(e.request,{ignoreSearch:true}).then(r=>r||netz()):netz().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
