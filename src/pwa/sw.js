/* Kampioenen service worker. CACHE wordt bij elke build vervangen (build.py), zodat een nieuwe versie altijd herkend wordt.
   Opgeslagen carrières en het trainersprofiel staan in IndexedDB/localStorage en worden hier nooit aangeraakt. */
var CACHE='kampioenen-__VERSION__';
var CORE=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-512-maskable.png','./icons/apple-touch-icon.png','./icons/icon.svg'];
var FONTS='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@500;600;700&family=Roboto+Condensed:wght@400;500;700;800&display=swap';
self.addEventListener('install', function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(CORE.map(function(u){ return new Request(u, {cache:'reload'}); })).then(function(){ return fetch(FONTS, {mode:'cors'}).then(function(r){ return fontCss(c, r); }).catch(function(){}); }); })); });
/* lettertypes: de css en de bestanden die erin staan meteen in de cache */
function fontCss(c, r){ if(!r || !r.ok) return; return r.clone().text().then(function(css){ var urls=(css.match(/url\((https:[^)]+)\)/g)||[]).map(function(u){ return u.slice(4,-1); }); return c.put(FONTS, r).then(function(){ return Promise.all(urls.map(function(u){ return fetch(u, {mode:'cors'}).then(function(fr){ if(fr.ok) return c.put(u, fr); }).catch(function(){}); })); }); }); }
self.addEventListener('activate', function(e){ e.waitUntil(caches.keys().then(function(keys){ return Promise.all(keys.filter(function(k){ return k.indexOf('kampioenen-')===0 && k!==CACHE; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener('message', function(e){ if(e.data==='skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', function(e){ var req=e.request; if(req.method!=='GET') return; var url=new URL(req.url);
  /* de pagina zelf: eerst het netwerk, zonder de HTTP-cache van de browser (die hield na een update tot 10 minuten de oude versie vast), anders de cache */
  if(req.mode==='navigate'){ e.respondWith(fetch(req.url, {cache:'no-cache', credentials:'same-origin'}).then(function(r){ var cp=r.clone(); caches.open(CACHE).then(function(c){ c.put('./index.html', cp); }); return r; }).catch(function(){ return caches.match('./index.html', {ignoreSearch:true}).then(function(r){ return r || caches.match('./'); }); })); return; }
  /* lettertypes van Google: uit de cache, op de achtergrond bijwerken */
  if(url.host==='fonts.googleapis.com' || url.host==='fonts.gstatic.com'){ e.respondWith(caches.open(CACHE).then(function(c){ return c.match(req).then(function(hit){ var net=fetch(req).then(function(r){ if(r.ok) c.put(req, r.clone()); return r; }).catch(function(){ return hit; }); return hit || net; }); })); return; }
  /* eigen bestanden (iconen, manifest): uit de cache, anders het netwerk */
  if(url.origin===location.origin){ e.respondWith(caches.match(req, {ignoreSearch:true}).then(function(hit){ return hit || fetch(req); })); } });
