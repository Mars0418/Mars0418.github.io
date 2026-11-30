const CACHE_NAME='italia-winter-pwa-design-20261130';
const OFFLINE_URLS=[
  "./",
  "./index.html",
  "./app.js",
  "./data.js",
  "./styles.css",
  "./assets/bologna.jpg",
  "./assets/castle.jpg",
  "./assets/florence.jpg",
  "./assets/food-carbonara.jpg",
  "./assets/food-coffee.jpg",
  "./assets/food-cotoletta.jpg",
  "./assets/food-credits.js",
  "./assets/food-gelato.jpg",
  "./assets/food-lampredotto.jpg",
  "./assets/food-maritozzo.jpg",
  "./assets/food-mortadella.jpg",
  "./assets/food-panzerotto.jpg",
  "./assets/food-pizza-al-taglio.jpg",
  "./assets/food-ribollita.jpg",
  "./assets/food-risotto.jpg",
  "./assets/food-schiacciata.jpg",
  "./assets/food-suppli.jpg",
  "./assets/food-tagliatelle.jpg",
  "./assets/food-tortellini.jpg",
  "./assets/hero.jpg",
  "./assets/leaflet.css",
  "./assets/leaflet.js",
  "./assets/milan.jpg",
  "./assets/pantheon.jpg",
  "./assets/ponte.jpg",
  "./assets/rome.jpg",
  "./assets/streets.js",
  "./assets/trevi.jpg",
  "./assets/uffizi.jpg",
  "./assets/vatican.jpg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./manifest.webmanifest"
];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(OFFLINE_URLS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('italia-winter-pwa-')&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('message',event=>{
 if(event.data?.type==='CACHE_ALL')event.waitUntil((async()=>{
  try{const cache=await caches.open(CACHE_NAME);const checks=await Promise.all(OFFLINE_URLS.map(url=>cache.match(url)));if(checks.some(r=>!r))await cache.addAll(OFFLINE_URLS);event.source?.postMessage({type:'CACHED'});}
  catch{event.source?.postMessage({type:'CACHE_FAILED'});}
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url),base=new URL(self.registration.scope);
 if(request.method!=='GET'||url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE_NAME);
  const cached=await cache.match(request.mode==='navigate'?'./index.html':request);
  return cached||fetch(request);
 })());
});
