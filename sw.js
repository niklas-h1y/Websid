const CACHE='websid-v3';
const CDN='https://cdn.jsdelivr.net/npm/libsidplayfp-wasm@1.1.1/dist/';
const LOCAL=['./','./index.html','./manifest.webmanifest','./icon.svg'];
const ENGINE=[
  CDN+'index.js',
  CDN+'player.js',
  CDN+'libsidplayfp.js',
  CDN+'upstream-versions.js',
  CDN+'songlengths.js',
  CDN+'sidlite/libsidplayfp.js',
  CDN+'sidlite/libsidplayfp.wasm'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await Promise.all(LOCAL.map(url=>cache.add(url).catch(err=>console.warn('Websid precache:',url,err))));
  await Promise.all(ENGINE.map(async url=>{try{const response=await fetch(url,{mode:'cors',cache:'reload'});if(response.ok&&response.type!=='opaque')await cache.put(url,response);}catch(err){console.warn('SID engine will be cached on first use:',url,err);}}));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url),isLocal=url.origin===location.origin,isEngine=url.origin==='https://cdn.jsdelivr.net'&&url.pathname.includes('/npm/libsidplayfp-wasm@1.1.1/');
  if(!isLocal&&!isEngine)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE),cached=await cache.match(event.request);
    if(cached)return cached;
    try{const response=await fetch(event.request);if(response.ok&&response.type!=='opaque')await cache.put(event.request,response.clone());return response;}
    catch(error){if(isLocal){const fallback=await cache.match('./index.html');if(fallback)return fallback;}throw error;}
  })());
});
