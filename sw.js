const CACHE='tchop-dabord-v3';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/','/index.html','/menus.html','/livraison.html','/contact.html','/styles.css','/app.js','/statique.js','/produits.js','/logo.svg','/logo-sombre.svg','/plat.svg','/assets/fond-cuisine.jpg','/icon-192.png']))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/')||u.pathname.endsWith('.mp4'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(e.request)));});
