self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
e.respondWith(caches.open('v1').then(c=>fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>c.match(r))))});
