// Keeps a copy on the phone, so the app still opens if this page is ever offline or removed.
const C='founder-os-1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-full.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(!r.ok)throw 0;return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
