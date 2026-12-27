/* IQRA VOCAB service worker: fast, offline-capable.
   Place next to index.html.
   - The app page: the saved copy opens at once; a newer copy is fetched in the background for next time.
   - Other own files (icons, pictures, manifest): saved copy first, refreshed in the background.
   - Word data and fonts: saved copy first.
   Bump VERSION only if you ever want to force-delete every saved file. */
var VERSION='iq-v8';
var DATA='iqdata';   /* word data: saved once per version */
var CORE=['manifest.webmanifest','icon-192.png','data/owls.webp?v=1'];
var FONT_HOSTS=['fonts.googleapis.com','fonts.gstatic.com'];
var NET_WAIT=6000;   /* ms to wait for the network before falling back to the saved copy */

/* The page is downloaded once (from './', which is never a redirect) and saved as index.html.
   If a copy is already saved, nothing big is downloaded again. */
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){
    var page=c.match('index.html').then(function(h){
      if(h)return;
      return fetch('./',{cache:'no-cache'}).then(function(n){if(n.ok&&!n.redirected)return c.put('index.html',n);});
    }).catch(function(){});
    /* the word-data files named in the saved page are saved too, so the very first visit can open offline */
    var packs=page.then(function(){return c.match('index.html');}).then(function(h){return h?h.text():'';}).then(function(t){
      var list=(t.match(/data\/(?:pack\d\.js|d\/[\w-]+\.json)\?v=\w+/g)||[]).filter(function(u,i,a){return a.indexOf(u)===i;});
      return caches.open(DATA).then(function(d){
        function save(u){return d.match(u).then(function(x){return x||d.add(u);}).catch(function(){});}
        return Promise.all(list.map(save)).then(function(){
          /* some data/d/ files are named only inside the packs */
          return list.filter(function(u){return /pack\d/.test(u);}).reduce(function(chain,u){
            return chain.then(function(){return d.match(u);}).then(function(r){return r?r.text():'';}).then(function(p){
              return Promise.all((p.match(/data\/d\/[\w-]+\.json\?v=\w+/g)||[]).map(save));
            }).catch(function(){});
          },Promise.resolve());
        });
      });
    }).catch(function(){});
    return Promise.all([page,packs].concat(CORE.map(function(u){return c.add(u).catch(function(){});})));
  }).then(function(){return self.skipWaiting();}));
});

self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==VERSION&&k!==DATA&&k.indexOf('iq-')===0;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});

/* the page can ask a waiting worker to take over at once */
self.addEventListener('message',function(e){if(e.data==='skipWaiting'||(e.data&&e.data.type==='SKIP_WAITING'))self.skipWaiting();});

function timeout(ms){return new Promise(function(_,rej){setTimeout(function(){rej(new Error('slow'));},ms);});}

/* network first, saved copy as the fallback; key = the cache key to read/write the saved copy under */
function networkFirst(r,key,wait){
  return caches.open(VERSION).then(function(cache){
    var net=fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(function(n){
      if(n&&n.ok&&n.type!=='opaque')cache.put(key,n.clone()).catch(function(){});
      return n;
    });
    var fast=wait?Promise.race([net,timeout(wait)]):net;
    return fast.catch(function(){
      return cache.match(key,{ignoreSearch:true}).then(function(hit){
        if(hit)return hit;
        return net.catch(function(){return r.mode==='navigate'?cache.match('index.html'):Response.error();});
      });
    });
  });
}

self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.protocol!=='http:'&&u.protocol!=='https:')return;
  var same=u.origin===self.location.origin;
  var font=FONT_HOSTS.indexOf(u.hostname)>-1;
  if(!same&&!font)return;                                   /* Firebase, APIs, auth: never touched */
  if(same&&/(^|\/)(firebase-messaging-sw|sw)\.js$/.test(u.pathname))return;   /* worker scripts: always straight from the network */
  if(same&&/\/data\/(pack\d\.js|d\/[\w-]+\.json)$/.test(u.pathname)){          /* data: saved copy first; a new ?v= replaces it */
    e.respondWith(caches.open(DATA).then(function(c){return c.match(r).then(function(h){
      return h||fetch(r).then(function(n){if(n.ok){var copy=n.clone();c.keys().then(function(ks){ks.forEach(function(k){if(new URL(k.url).pathname===u.pathname)c.delete(k);});c.put(r,copy);});}return n;});
    });}));
    return;
  }
  if(font){                                                  /* fonts: cache first */
    e.respondWith(caches.match(r).then(function(h){
      return h||fetch(r).then(function(n){var c=n.clone();caches.open(VERSION).then(function(x){x.put(r,c);});return n;});
    }));
    return;
  }
  if(r.mode==='navigate'&&/\/(index\.html)?$/.test(u.pathname)){   /* the app page only: saved copy opens at once, refreshed for next time */
    var fresh=networkFirst(r,'index.html',0);       /* open the saved page at once, refresh it for next time */
    e.waitUntil(fresh.catch(function(){}));
    e.respondWith(caches.open(VERSION).then(function(c){return c.match('index.html');}).then(function(h){return h||fresh;}));
    return;
  }
  if(r.mode==='navigate'){e.respondWith(networkFirst(r,r,NET_WAIT));return;}   /* privacy, terms etc. keep their own copy */
  if(r.cache==='no-store'||r.cache==='reload'||r.cache==='no-cache'){   /* the page asked for a fresh copy */
    e.respondWith(networkFirst(r,r,0));
    return;
  }
  var saved=caches.open(VERSION).then(function(c){return c.match(r);});   /* every other own file */
  var update=networkFirst(r,r,0);
  e.waitUntil(update.catch(function(){}));
  e.respondWith(saved.then(function(h){return h||update;}));
});
