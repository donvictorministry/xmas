/* DV Christmas Card - sw.js: offline cache. Change VERSION whenever you upload new files. */
var VERSION='dv-card-v1';
var SHELL=['./','index.html','styles.css','app.js','api.js','qrcode.js','manifest.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==VERSION}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(hit){
    var net=fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(VERSION).then(function(c){c.put(r,cp)})}return res})
      .catch(function(){return hit||(r.mode==='navigate'?caches.match('index.html'):undefined)});
    return hit||net}))});
