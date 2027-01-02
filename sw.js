var CACHE='mu-elghandour-honey-v8-logoimages5';
var CORE=['./','index.html','manifest.json','upgrade-config.js','images/asal-aashab-gabali.jpg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
 var req=e.request;if(req.method!=='GET')return;
 var url=new URL(req.url);if(url.origin!==location.origin)return;
 if(url.pathname.indexOf('upgrade-config.js')>=0){e.respondWith(fetch(req).then(function(res){if(res&&res.ok){var cl=res.clone();caches.open(CACHE).then(function(c){c.put(req,cl);});}return res;}).catch(function(){return caches.match(req);}));return;}
 e.respondWith(caches.match(req).then(function(hit){
  var net=fetch(req).then(function(res){if(res&&res.ok){var cl=res.clone();caches.open(CACHE).then(function(c){c.put(req,cl);});}return res;}).catch(function(){return hit;});
  return hit||net;
 }));
});
