/* offline copy: every file of one build is stored together, so versions never mix.
   __VERSION__ and __FILES__ are filled in by vite.config.js */
const PREFIX='frostpine-',CACHE=PREFIX+'7658072fd878',FILES=["./","assets/GLTFLoader-DPN8p8SR.js","assets/RGBELoader-CmkcMQHv.js","assets/authors-CPIwqLyI.js","assets/barlow-condensed-latin-500-normal-DLARx6nb.woff2","assets/barlow-condensed-latin-700-normal-BiX1y-Li.woff2","assets/barlow-condensed-latin-800-italic-BR5gTf96.woff2","assets/index-BWfj0004.css","assets/index-CtvZEO1w.js","icons/apple-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
// other sites on the same address keep their own caches: only ours are removed
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='update')self.skipWaiting();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(async c=>
    await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})||fetch(e.request)));
});
