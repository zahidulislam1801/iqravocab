/* IQRA VOCAB service worker: fast, offline-capable.
   Place next to index.html.
   - The app page: the saved copy opens at once; a newer copy is fetched in the background for next time.
     The new page is saved only after every file it needs is saved, so going offline half-way never breaks the app.
   - Code and word data (code/, data/): saved copy first; each has a ?v= so a changed file is a new address.
   - Other own files (icons, pictures, manifest): saved copy first, refreshed in the background.
   - Fonts: saved copy first.
   Bump VERSION only if you ever want to force-delete every saved file. */
var VERSION='iq-v9';
var DATA='iqdata';   /* code and word data: saved once per version */
var CORE=['manifest.webmanifest','icon-192.png'];
var FONT_HOSTS=['fonts.googleapis.com','fonts.gstatic.com'];
var NET_WAIT=6000;   /* ms to wait for the network before falling back to the saved copy */
var ASSET=/(?:data\/(?:pack\d\.js|d\/[\w-]+\.json|f\/\w+\.(?:woff2|ttf|otf))|code\/[\w-]+\.js)\?v=\w+/g;
var LATE=/data\/(pack4\.js|d\/|f\/)/;   /* the app opens without these, so a failure here does not hold the page back */

function uniq(a){return a.filter(function(u,i){return a.indexOf(u)===i;});}

/* saves every file named by the page text; rejects if a file needed to open the app cannot be saved */
function saveAssets(text){
  var list=uniq(text.match(ASSET)||[]);
  return caches.open(DATA).then(function(d){
    function save(u){
      var p=d.match(u).then(function(x){return x||d.add(u);});
      return LATE.test(u)?p.catch(function(){}):p;
    }
    return Promise.all(list.map(save)).then(function(){
      /* some data/d/ files are named only inside the packs */
      return list.filter(function(u){return /pack\d/.test(u);}).reduce(function(chain,u){
        return chain.then(function(){return d.match(u);}).then(function(r){return r?r.text():'';}).then(function(p){
          var more=uniq(p.match(ASSET)||[]);list=uniq(list.concat(more));
          return Promise.all(more.map(save));
        });
      },Promise.resolve());
    }).then(function(){return {d:d,list:list};});
  });
}

/* drop older versions of files, but only once the newer one is really saved */
function prune(d,list){
  return d.keys().then(function(keys){
    return Promise.all(list.map(function(u){
      var want=new URL(u,self.registration.scope);
      return d.match(want.href).then(function(have){
        if(!have)return;
        return Promise.all(keys.filter(function(k){var x=new URL(k.url);return x.pathname===want.pathname&&x.search!==want.search;}).map(function(k){return d.delete(k);}));
      });
    }));
  });
}

/* a fetched copy of the page: save its files first, then the page itself */
function commitPage(res){
  return res.text().then(function(t){
    return caches.open(VERSION).then(function(c){
      return c.match('index.html').then(function(h){return h?h.text():'';}).then(function(old){
        if(old===t)return;                     /* same page as the saved one: nothing to do */
        return saveAssets(t).then(function(got){
          return c.put('index.html',new Response(t,{status:200,headers:res.headers})).then(function(){return prune(got.d,got.list);}).then(function(){return old!=='';});
        });
      });
    });
  });
}

/* The page is downloaded once (from './', which is never a redirect) and saved as index.html.
   If a copy is already saved, nothing big is downloaded again. If the files cannot all be saved,
   installing fails on purpose: the old worker and its saved copy stay, and the browser tries again later. */
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){
    var page=c.match('index.html').then(function(h){
      if(h)return;
      return fetch('./',{cache:'no-cache'}).then(function(n){
        if(!n.ok)throw new Error('page '+n.status);
        return commitPage(n);
      });
    });
    return Promise.all([page].concat(CORE.map(function(u){return c.add(u).catch(function(){});})));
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

function picture(r,e){
  return caches.open('iqpdfpics').then(function(c){return c.match(r.url).then(function(h){
    if(h)return h;
    return fetch(r.url,{mode:'cors',credentials:'omit'}).then(function(n){
      if(n.ok)e.waitUntil(c.put(r.url,n.clone()).then(function(){return self.clients.matchAll();}).then(function(l){l.forEach(function(x){x.postMessage({type:'iq-pic',url:r.url});});}).catch(function(){}));
      return n;
    }).catch(function(){
      return fetch(r).catch(function(){return caches.open('iqpics').then(function(o){return o.match(r.url).then(function(x){var a=x&&x.headers.get('x-iq-alias');return a?o.match(a):x;});}).then(function(x){return x||Response.error();});});
    });
  });});
}

self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.protocol!=='http:'&&u.protocol!=='https:')return;
  var same=u.origin===self.location.origin;
  var font=FONT_HOSTS.indexOf(u.hostname)>-1;
  /* word pictures: saved copy first, one store shared with the PDF maker; a changed picture has a new ?v= address */
  var img=/\.(webp|jpe?g|png)$/i.test(u.pathname)&&(same?/\/iqra-media/.test(u.pathname):/(\.pages\.dev|\.github\.io|^cdn\.jsdelivr\.net|^raw\.githubusercontent\.com)$/.test(u.hostname));
  if(img){e.respondWith(picture(r,e));return;}
  if(!same&&!font)return;
  if(same&&/(^|\/)(firebase-messaging-sw|sw)\.js$/.test(u.pathname))return;   /* worker scripts: always straight from the network */
  if(same&&/\/(data\/(pack\d\.js|d\/[\w-]+\.json|f\/\w+\.(?:woff2|ttf|otf))|code\/[\w-]+\.js)$/.test(u.pathname)){   /* code and data: saved copy first */
    e.respondWith(caches.open(DATA).then(function(c){return c.match(r).then(function(h){
      return h||fetch(r).then(function(n){if(n.ok)c.put(r,n.clone()).catch(function(){});return n;}).catch(function(err){
        return c.match(r,{ignoreSearch:true}).then(function(o){if(o)return o;throw err;});   /* offline: any saved version beats nothing */
      });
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
    var net=fetch(r.url,{cache:'no-cache',credentials:'same-origin'});
    var saved=caches.open(VERSION).then(function(c){return c.match('index.html');});
    var id=e.resultingClientId;
    e.waitUntil(net.then(function(n){if(n.ok)return commitPage(n.clone());}).then(function(replaced){   /* tell the open page a newer one is saved */
      if(replaced&&id)return self.clients.get(id).then(function(cl){if(cl)cl.postMessage({type:'iq-updated'});});
    }).catch(function(){}));
    e.respondWith(saved.then(function(h){return h||net;}));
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
