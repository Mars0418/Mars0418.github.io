const CACHE_NAME='italia-winter-pwa-v2';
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
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(OFFLINE_URLS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
async function cacheAll(){const cache=await caches.open(CACHE_NAME);await Promise.all(OFFLINE_URLS.map(url=>cache.add(url).catch(()=>null)));}
self.addEventListener('message',event=>{if(event.data?.type==='CACHE_ALL')event.waitUntil(cacheAll().then(()=>event.source?.postMessage({type:'CACHED'})));if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
  if(request.mode==='navigate'){event.respondWith(fetch(request).then(response=>{const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put('./index.html',copy));return response;}).catch(()=>caches.match('./index.html')));return;}
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}return response;}).catch(()=>Response.error())));
});

