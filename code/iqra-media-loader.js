
/* Iqra media loader — মূল ভোকাব অ্যাপে বসানোর জন্য।
   ছবির পথ: ১) GitHub Pages  ২) jsDelivr  ৩) raw.githubusercontent  ৪) Google Drive (Cloudflare থাকলে সবার আগে)। একটি ব্যর্থ হলে পরেরটা চেষ্টা হয়।
   ঐচ্ছিক: IqraMedia.setPreload(true) = সব ছোট ছবি ওয়াই-ফাইয়ে আগেই নামিয়ে রাখা; setPreload(false) = বন্ধ। কমপ্যাক্ট প্যাক (GitHub Release/Drive) সব পথ ব্যর্থ হলে শেষ ভরসা।
   ব্যবহার (সবচেয়ে সহজ): HTML-এ <div data-iqra-word="accolade" data-iqra-folder="Word Smart 1" style="width:120px;height:120px"></div> রাখুন, তারপর IqraMedia.init([সাইট]).then(IqraMedia.auto)।
  নিচেরটা হাতে নিয়ন্ত্রণের জন্য:
     IqraMedia.init(["https://iqra-media.pages.dev","https://USER.github.io/iqra-media"]).then(function(){
       IqraMedia.folder("word-smart-1").then(function(f){ f.items.forEach(function(it){ IqraMedia.show(imgEl, it) }) })
     })
     imgEl-তে চাপলে: IqraMedia.open(imgEl, it)  (মাঝারি ছবি)   IqraMedia.share(it) / IqraMedia.save(it)  (পূর্ণ ছবি) */
(function (g) {
  var IM = { idx: null, sites: [] }, LS = g.localStorage, TIMEOUT = 12000;
  function get(k) { try { return LS.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { LS.setItem(k, v); } catch (e) {} }
  function order(list, key) { var p = parseInt(get(key) || "0", 10) || 0; if (p >= list.length) p = 0; return list.map(function (u, i) { return [u, i]; }).sort(function (a, b) { return (a[1] === p ? -1 : b[1] === p ? 1 : a[1] - b[1]); }); }
  function mname(u) { var i = u.indexOf("/manifest/"); return i < 0 ? u : u.slice(i); }
  function cget(n) { try { var v = localStorage.getItem("iqm_j:" + n); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function cput(n, j) { try { localStorage.setItem("iqm_j:" + n, JSON.stringify(j)); } catch (e) { } }
  var HEDGE = 2500;   // একটি পথ এতক্ষণে সাড়া না দিলে পরেরটাও একসাথে চেষ্টা; যে আগে আসে সেটাই
  function race(n, start) {
    return new Promise(function (ok, no) {
      var i = 0, dead = 0, done = false, h = null;
      function next() {
        clearTimeout(h); if (done || i >= n) return;
        start(i++, function (v) { if (!done) { done = true; clearTimeout(h); ok(v); } },
                   function () { if (done) return; if (++dead >= n) { done = true; clearTimeout(h); no(new Error("fail")); } else next(); });
        if (i < n) h = setTimeout(next, HEDGE);
      }
      if (!n) no(new Error("fail")); else next();
    });
  }
  var JF = {};
  function netJson(urls, key, name) {
    if (JF[name]) return JF[name];
    var o = order(urls, key).sort(function (a, b) { return (HAVE[abs(b[0])] || 0) - (HAVE[abs(a[0])] || 0); });
    var p = JF[name] = race(o.length, function (k, ok, no) {
      var u = o[k], c = new AbortController(), t = setTimeout(function () { c.abort(); }, TIMEOUT);
      fetch(u[0], { signal: c.signal }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (j) { clearTimeout(t); set(key, String(u[1])); cput(name, j); ok(j); }).catch(function () { clearTimeout(t); no(); });
    });
    p.then(function () { delete JF[name]; }, function () { delete JF[name]; });
    return p;
  }
  function fetchJson(urls, key) {   // জমা কপি থাকলে সাথে সাথে সেটা, পেছনে নতুন কপি আনা (পরের বার কাজে লাগে)
    var name = mname(urls[0]), c = cget(name);
    if (c) { netJson(urls, key, name).catch(function () { }); return Promise.resolve(c); }
    return netJson(urls, key, name).catch(function () { throw new Error("not found on any path"); });
  }
  IM.json = fetchJson;
  IM.init = function (sites) {
    IM.sites = sites;
    return fetchJson(sites.map(function (s) { return s.replace(/\/$/, "") + "/manifest/index.json"; }).concat(window.Capacitor ? ["pics/manifest/index.json"] : []), "iqm_idx").then(function (j) { IM.idx = j; if (IM.preloaded()) setTimeout(function () { IM.preload().catch(function () { }); }, 3000); return j; });
  };
  IM.folder = function (slug) {
    var bases = (IM.idx && IM.idx.bases.site) || IM.sites;
    return fetchJson(bases.map(function (b) { return b + "/manifest/" + slug + ".json"; }).concat(window.Capacitor ? ["pics/manifest/" + slug + ".json"] : []), "iqm_idx").then(function (j) { (j.items || []).forEach(function (i) { i._f = j.slug || slug; }); (j.alts || []).forEach(function (i) { i._f = (j.slug || slug) + "~v" + i.ver; }); return j; });
  };
  IM.versions = function (folderJson, n) {   /* একই শব্দের সব সংস্করণ: [মূল, ২য়, ৩য়] (যেগুলো আছে) */
    var m = (folderJson.items || []).filter(function (i) { return i.n === n; }), x = (folderJson.alts || []).filter(function (i) { return i.n === n; }).sort(function (p, q) { return p.ver - q.ver; });
    return m.concat(x);
  };
  /* tier: b = ঝাপসা (~৩ KB), t = মোবাইল থাম্বনেইল (২৫০px, ~১৫ KB), td = ডেস্কটপ থাম্বনেইল (৪০০px, ~৫০ KB), m = মাঝারি (৮০০px), f = পূর্ণ। b,t,td থাকে iqra-media-তে; m,f থাকে ছবি-রেপোতে। */
  /* pictures already saved on this device: a saved big picture also serves the small places */
  var HAVE = {};
  function abs(u) { try { return new URL(u, location.href).href; } catch (e) { return u; } }
  if (g.caches) g.caches.open("iqpdfpics").then(function (c) { return c.keys(); }).then(function (k) { k.forEach(function (r) { HAVE[r.url] = 1; }); }).catch(function () { });
  if (navigator.serviceWorker) navigator.serviceWorker.addEventListener("message", function (e) { if (e.data && e.data.type === "iq-pic") HAVE[e.data.url] = 1; });
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () { });
  IM.have = function (u) { HAVE[abs(u)] = 1; };
  IM.urls = function (it, tier) {
    var b = IM.idx.bases, p = it[tier], list;
    var q = it.v ? "?v=" + it.v : "";      // ছবি বদলালে v বদলায় → পুরনো জমা (cache) ছবি আর দেখায় না
    if (tier === "b" || tier === "t" || tier === "td") { list = b.site.map(function (x) { return x + "/" + p + q; }); if (tier === "b" && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) list.unshift("pics/" + p); if (it.d && tier !== "b") list.push("https://drive.google.com/thumbnail?id=" + it.d + "&sz=w" + (tier === "td" ? 400 : 250)); }
    else { list = (b.img[it.s] || []).map(function (x) { return x + "/" + p + q; }); if (it.d) list.push(tier === "m" ? "https://drive.google.com/thumbnail?id=" + it.d + "&sz=w800" : b.drive + it.d); }
    if (tier === "t" || tier === "td") list = IM.urls(it, "m").filter(function (u) { return HAVE[abs(u)]; }).concat(list);
    return list;
  };
  /* ডেস্কটপ কি? বড় পর্দা + মাউস + ধীর নেটওয়ার্ক/ডেটা-সেভার বন্ধ হলে ডেস্কটপ থাম্বনেইল (400px) আসবে; নাহলে মোবাইলেরটা (250px) */
  IM.desktop = function () {
    try {
      var c = navigator.connection || {};
      if (c.saveData || /(^|-)2g$|3g/.test(c.effectiveType || "")) return false;
      return g.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine)").matches;
    } catch (e) { return false; }
  };
  function whenVisible(el) {
    return new Promise(function (ok) {
      if (!g.IntersectionObserver || el._eager) return ok();
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); ok(); } }, { rootMargin: "1200px" });
      io.observe(el);
    });
  }
  function loadInto(img, urls, key, rank) {
    var o = order(urls, key).sort(function (a, b) { return (HAVE[abs(b[0])] || 0) - (HAVE[abs(a[0])] || 0); });
    return race(o.length, function (k, ok, no) {
      var u = o[k], t = new Image(), timer = setTimeout(function () { t.onload = t.onerror = null; no(); }, TIMEOUT);
      t.onload = function () { clearTimeout(timer); ok(u); };
      t.onerror = function () { clearTimeout(timer); no(); };
      t.src = u[0];
    }).then(function (u) {
      set(key, String(u[1])); if (rank === undefined || (img._rank || 0) <= rank) { img._rank = rank || 0; img.src = u[0]; } return u[0];
    }, function () { throw new Error("picture did not load"); });
  }
  /* ---- কমপ্যাক্ট প্যাক: সব ১৫ KB থাম্বনেইল এক ফাইলে (GitHub Release → Google Drive)। শেষ ভরসা + ঐচ্ছিক "আগেই নামিয়ে রাখা" ---- */
  var PK = null, PKP = null, PKC = null, PKFAIL = 0, OU = {}, NETFAIL = 0;
  IM.packLoader = /Electron/.test(navigator.userAgent) ? function(){ return fetch('pictures.pack').then(function(r){ if(!r.ok) throw new Error('pack'); return r.arrayBuffer(); }); } : null;   // অ্যান্ড্রয়েড অ্যাপ চাইলে নিজের ডাউনলোডার দিতে পারে: function(url, onProgress) → Promise<ArrayBuffer> (Drive-এর CORS সমস্যা এড়াতে)
  function parsePack(buf) {
    var dv = new DataView(buf); if (buf.byteLength < 8 || dv.getUint32(0) !== 0x49515031) throw new Error("pack is damaged");
    var hl = dv.getUint32(4), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, hl)));
    return { v: h.v, map: h.items, buf: buf, base: 8 + hl };
  }
  function pcache() { return g.caches ? g.caches.open("iqm-pack") : Promise.reject(new Error("no cache")); }
  function pkey(v) { return "https://iqm.local/pack/" + v; }
  function readCache() {      // শুধু ফোনে জমা থাকা প্যাক (নেটওয়ার্ক নয়)
    if (PK) return Promise.resolve(PK);
    if (PKC) return PKC;
    var want = IM.idx && IM.idx.pack && IM.idx.pack.v;
    PKC = pcache().then(function (c) { return c.keys().then(function (ks) {
      var k = ks.filter(function (r) { return want ? r.url === pkey(want) : true; })[0] || ks[0];
      return k ? c.match(k).then(function (r) { return r.arrayBuffer(); }).then(function (b) { PK = parsePack(b); return PK; }) : null;
    }); }).catch(function () { return null; }).then(function (p) { PKC = null; return p; });
    return PKC;
  }
  function dl(url, onProgress) {
    if (IM.packLoader) return IM.packLoader(url, onProgress);
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 180000);
    return fetch(url, { signal: c.signal }).then(function (r) {
      if (!r.ok) throw new Error("http"); var total = +r.headers.get("content-length") || 0;
      if (!r.body || !onProgress) return r.arrayBuffer();
      var rd = r.body.getReader(), parts = [], got = 0;
      return (function pump() { return rd.read().then(function (x) {
        if (x.done) { var out = new Uint8Array(got), o = 0; parts.forEach(function (p) { out.set(p, o); o += p.length; }); return out.buffer; }
        parts.push(x.value); got += x.value.length; onProgress(got, total); return pump(); }); })();
    }).then(function (b) { clearTimeout(t); return b; }, function (e) { clearTimeout(t); throw e; });
  }
  IM.pack = function (onProgress) {    // এক সময়ে একটাই ডাউনলোড (single-flight): একসাথে অনেক কার্ড চাইলেও একবারই নামে
    if (PK) return Promise.resolve(PK);
    if (PKP) return PKP;
    if (Date.now() - PKFAIL < 60000) return Promise.reject(new Error("pack failed for now"));
    var p = IM.idx && IM.idx.pack; if (!p) return Promise.reject(new Error("no pack"));
    var urls = []; if (p.g) urls.push(p.g); if (p.d) urls.push("https://drive.google.com/uc?export=download&id=" + p.d);
    PKP = readCache().then(function (c) { if (c) return c; var i = 0;
      return new Promise(function (ok, no) { (function next() {
        if (i >= urls.length) return no(new Error("pack not found anywhere"));
        dl(urls[i++], onProgress).then(function (b) { var q = parsePack(b); PK = q;
          pcache().then(function (c2) { return c2.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return c2["delete"](k); })); }).then(function () { return c2.put(pkey(q.v), new Response(b)); }); }).catch(function () { });
          ok(q); }).catch(next);
      })(); });
    }).then(function (q) { PKP = null; return q; }, function (e) { PKP = null; PKFAIL = Date.now(); throw e; });
    return PKP;
  };
  function fromPack(it, cacheOnly) {   // প্যাক থেকে এই ছবির blob-URL; সাইজ না মিললে নেয় না (ভুল/পুরনো ছবি মিশবে না)
    var k = it._f + "|" + it.n; if (OU[k]) return Promise.resolve(OU[k]);
    return (cacheOnly ? readCache() : IM.pack()).then(function (p) {
      var e = p && p.map[k]; if (!e || e[1] !== it.z[0]) return null;
      return (OU[k] = URL.createObjectURL(new Blob([p.buf.slice(p.base + e[0], p.base + e[0] + e[1])], { type: "image/webp" })));
    });
  }
  IM.preloaded = function () { return get("iqm_pre") === "1"; };
  IM.preload = function (o) {          // ঐচ্ছিক: সব ছোট ছবি একবারে নামিয়ে রাখা (~৫০ MB)। ডিফল্টে শুধু ওয়াই-ফাই, ডেটা-সেভার বন্ধ থাকলে
    o = o || {}; var c = navigator.connection || {};
    if (!o.force && c.saveData) return Promise.resolve({ skipped: "data saver is on" });
    if (!o.force && c.type && c.type !== "wifi" && c.type !== "ethernet") return Promise.resolve({ skipped: "not on Wi-Fi" });
    return IM.pack(o.onProgress).then(function (p) { return { ok: true, count: Object.keys(p.map).length, mb: Math.round(p.buf.byteLength / 1048576) }; });
  };
  IM.setPreload = function (on, o) { set("iqm_pre", on ? "1" : "0"); return on ? IM.preload(o) : Promise.resolve({ off: true }); };
  var WIN=/Electron/.test(navigator.userAgent), BOX=WIN?'iqm-folders-m':'iqm-folders', TIER=WIN?'m':'t';
  IM.saved=fromFolder;
  function fkey(it){return 'https://iqm.local/f/'+encodeURIComponent(it._f+'|'+it.n);}
  function fromFolder(it){if(!g.caches)return Promise.resolve(null);return g.caches.open(BOX).then(function(c){return c.match(fkey(it));}).then(function(r){return r?r.blob():null;}).then(function(b){return b?URL.createObjectURL(b):null;}).catch(function(){return null;});}
  IM.saveFolder=function(slug,prog){return IM.folder(slug).then(function(j){var L=(j.items||[]).slice(),total=L.length,n=0,failed=0;return g.caches.open(BOX).then(function(c){
    function one(){var it=L.shift();if(!it)return Promise.resolve();var u=[].concat(IM.urls(it,TIER)).map(function(x){return Array.isArray(x)?x[0]:x;}),i=0;
      function get(){if(i>=u.length)return Promise.reject();return fetch(u[i++]).then(function(r){if(!r.ok)throw 0;return r;}).catch(get);}
      return c.match(fkey(it)).then(function(h){return h||get().then(function(r){return c.put(fkey(it),r);});}).catch(function(){failed++;}).then(function(){n++;prog&&prog(n,total);return one();});}
    return Promise.all([one(),one(),one(),one()]).then(function(){return {total:total,failed:failed};});});});};
  IM.show = function (img, it) {
    var self=this;return fromFolder(it).then(function(u){if(u){img.alt=it.w;img._rank=1;img.src=u;}else return showNet.call(self,img,it);});
  };
  function showNet(img, it) {           // ঝাপসা → (মোবাইল: ২৫০px / ডেস্কটপ: ৪০০px, পর্দায় আসার সময়)
    img.alt = it.w; img.decoding = "async"; img.loading = img._eager ? "eager" : "lazy";
    var tier = (IM.desktop() && it.td && !img._small) ? "td" : "t";   // ছোট ঘরে (Quick revision) ২৫০px-ই যথেষ্ট
    function net() { return loadInto(img, IM.urls(it, tier), "iqm_" + tier, tier === "td" ? 2 : 1).catch(function (e) { if (tier === "td") return loadInto(img, IM.urls(it, "t"), "iqm_t", 1); throw e; }); }
    function viaPack(co) { return fromPack(it, co).then(function (u) { if (!u) throw new Error("not in the pack"); if ((img._rank || 0) <= 1) { img._rank = 1; img.src = u; } }); }
    return loadInto(img, IM.urls(it, "b"), "iqm_b", 0).then(function () { img.style.filter = "blur(2px)"; return whenVisible(img); }, function () { return whenVisible(img); })
      .then(function () {
        var first = (WIN || (tier === "t" && (NETFAIL >= 3 || IM.preloaded()))) ? viaPack(true).catch(function () { return net(); }) : null;   // জমা থাকা প্যাক থাকলে আগে সেটা: একটাও অনুরোধ লাগে না
        return (first || net()).then(function () { NETFAIL = 0; }, function (e) {
          NETFAIL++; return viaPack(false);        // সব নেটওয়ার্ক-পথ ব্যর্থ: কমপ্যাক্ট প্যাক (শেষ ভরসা)
        });
      })
      .then(function () { img.style.filter = ""; }, function () { img.style.filter = ""; });
  }
  IM.open = function (img, it) { return (WIN?fromFolder(it):Promise.resolve(null)).then(function(u){ if(u){img._rank=3;img.src=u;return u;} return loadInto(img, IM.urls(it, "m"), "iqm_m", 3); }); };
  IM.blob = function (it) {                 // পূর্ণ ছবি (সেভ/শেয়ারের জন্য); CORS না থাকা পথ বাদ
    var o = order(IM.urls(it, "f"), "iqm_f"), i = 0;
    return new Promise(function (ok, no) {
      (function next() {
        if (i >= o.length) return no(new Error("full picture did not load"));
        var u = o[i++];
        fetch(u[0]).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { if (!b.size) throw 0; set("iqm_f", String(u[1])); ok(b); }).catch(next);
      })();
    });
  };
  function fname(it) { var e = (it.f.match(/\.(\w+)$/) || [0, "webp"])[1]; return it.w + (it.ver > 1 ? "_V" + it.ver : "") + "." + e; }
  IM.save = function (it) {
    return IM.blob(it).catch(function (e) { if (it.d) { window.open("https://drive.google.com/uc?export=download&id=" + it.d, "_blank"); } throw e; }).then(function (b) { var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = fname(it); document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000); });
  };
  IM.share = function (it) {
    return IM.blob(it).then(function (b) {
      var f = new File([b], fname(it), { type: b.type || "image/webp" });
      if (navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f], title: it.w });
      return IM.save(it);
    });
  };
  /* ---- শুধু শব্দ দিয়ে ছবি খোঁজা ---- */
  var FC = {}, WORDS = null;
  function slugify(x) { return String(x || "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase(); }
  function folderCached(slug) { return FC[slug] || (FC[slug] = IM.folder(slug).catch(function (e) { delete FC[slug]; throw e; })); }
  IM.find = function (word, folder) {        // শব্দ (+ঐচ্ছিক ফোল্ডার) → আইটেম বা null
    var w = String(word || "").trim().toLowerCase();
    if (!w) return Promise.resolve(null);
    var p = WORDS ? Promise.resolve(WORDS) : fetchJson((((IM.idx && IM.idx.bases.site) || IM.sites)).map(function (b) { return b + "/manifest/words.json"; }), "iqm_idx").then(function (j) { WORDS = j; return j; });
    return p.then(function (ws) {
      var hits = ws[w] || [], fs = folder ? slugify(folder) : "";
      var h = (fs && hits.filter(function (x) { return x[0] === fs; })[0]) || (fs ? null : hits[0]);
      if (!h) return null;
      return folderCached(h[0]).then(function (f) { return f.items.filter(function (i) { return i.n === h[1]; })[0] || null; });
    });
  };
  /* ---- লাইটবক্স (ট্যাপে মাঝারি ছবি + সেভ/শেয়ার) ---- */
  var LB = null;
  function lightbox() {
    if (LB) return LB;
    var d = document.createElement("div");
    d.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.88);display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;z-index:99999;padding:10px";
    d.className = "iqf-lb"; d.innerHTML = '<img style="max-width:96vw;max-height:78vh"><div class="iqf-lbb"><button data-a="save" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="m7.5 11 4.5 4.5 4.5-4.5"/><path d="M5 19h14"/></svg><span>Save</span></button><button data-a="share" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5.5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="18.5" r="2.6"/><path d="m8.3 10.7 7.4-4M8.3 13.3l7.4 4"/></svg><span>Share</span></button><button data-a="close" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg><span>Close</span></button></div><small></small>';
    d.addEventListener("click", function (e) { if (e.target === d || (e.target.closest && e.target.closest('[data-a="close"]'))) d.style.display = "none"; });
    d.querySelector('[data-a="save"]').onclick = function () { var b = this; b.disabled = true; IM.save(d._it).then(function () { b.disabled = false; }, function () { b.disabled = false; }); };
    d.querySelector('[data-a="share"]').onclick = function () { var b = this; b.disabled = true; IM.share(d._it).then(function () { b.disabled = false; }, function () { b.disabled = false; }); };
    document.body.appendChild(d); LB = d; return d;
  }
  IM.lightbox = function (it) {
    var d = lightbox(); d._it = it; d.style.display = "flex";
    d.querySelector("small").textContent = it.w + " · Full picture " + Math.round(it.z[2] / 1024) + " KB";
    var im = d.querySelector("img"); im.removeAttribute("src"); im._rank = 0; im.style.filter = ""; im.style.transition = "none"; im.style.opacity = "0"; var shown = function () { im.style.transition = "opacity .22s ease"; im.style.opacity = "1"; }; IM.open(im, it).then(shown, function () { IM.show(im, it).then(shown, shown); });
  };
  /* ---- স্বয়ংক্রিয়: <div data-iqra-word="accolade" data-iqra-folder="Word Smart 1"></div> ---- */
  function hydrate(el) {
    if (el._iq) return; el._iq = 1;
    var im = document.createElement("img"); im.style.cssText = "width:100%;height:100%;object-fit:cover;cursor:pointer;background:#222"; el.appendChild(im);
    IM.find(el.getAttribute("data-iqra-word"), el.getAttribute("data-iqra-folder")).then(function (it) {
      if (!it) { el.setAttribute("data-iqra-state", "missing"); im.remove(); return; }
      el.setAttribute("data-iqra-state", "ok"); IM.show(im, it); im.onclick = function () { IM.lightbox(it); };
    }, function () { el.setAttribute("data-iqra-state", "error"); im.remove(); el._iq = 0; });
  }
  IM.auto = function (root) {
    root = root || document;
    var run = function () { [].forEach.call(root.querySelectorAll("[data-iqra-word]"), hydrate); };
    run();
    if (!IM._mo && g.MutationObserver) { IM._mo = new MutationObserver(run); IM._mo.observe(document.body, { childList: true, subtree: true }); }
  };
  g.IqraMedia = IM;
})(window);

