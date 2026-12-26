// network first, cached page when offline; API calls are never cached
self.addEventListener('install',e=>e.waitUntil(caches.open('kb1').then(c=>c.addAll(['/','/manifest.json']))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).pathname.startsWith('/api'))return;
 e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open('kb1').then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))});
