const key='acida-nyc-v3-'+self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./icon.png','./firma.png','./CormorantGaramond_400Regular.ttf','./CormorantGaramond_400Regular_Italic.ttf','./app.webmanifest']))));
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET' && e.request.url.startsWith(self.registration.scope))
 e.respondWith(fetch(e.request).catch(()=>caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true}))));
});
