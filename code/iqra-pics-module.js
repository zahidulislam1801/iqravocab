
/* IQRA PICS মডিউল (মক): লেসন কার্ডে শব্দের ছবি + সাইডবারে "Pictures" + ফোল্ডার-অনুযায়ী ছবির গ্যালারি।
   মূল অ্যাপের কোড বদলায় না। অ্যাপের DOM দেখে নিজে কার্ডে ছবি বসায় (MutationObserver)।
   দরকার: iqra-media-loader.js (আগে লোড), iqra-pics.config.js, iqra-pics.css।
   ভেতরের সব ত্রুটি ধরা হয়, তাই এটা ভাঙলেও অ্যাপ চলে। */
(function () {
  'use strict';
  var C = window.IQRA_PICS_CONFIG || {}, IM = window.IqraMedia;
  if (!IM) return;
  var A = Object.assign({ card: '.wcard', skip: '.fc-front', back: '.fc-back', backHost: '.fc-scroll', head: '.head', word: '.word', ztgl: '.ztgl', setSize: 25, menuBody: '.mdrawer .mbody', menuScrim: '.mdrawer .mscrim', menuAfter: 'learning', folders: function () { var a = window.__IQAPP; return a && a.FOLDERS; }, floatingButton: false }, C.adapter || {});
  var KEY = C.storageKey || 'iqpic_cfg';
  var DEF = { on: true, big: true, pre: false };
  var cfg = load();
  var st = { state: 'loading', total: 0, shown: 0, none: 0, mismatch: 0 };
  var slots = [];                                    // দৃশ্যমান ছবির ঘর (কোনটা কার)

  function load() { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return Object.assign({}, DEF); } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) { } }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in (attrs || {})) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function desk() { try { return !!IM.desktop(); } catch (e) { return false; } }
  /* "বড় পর্দা" = ডেস্কটপ, অথবা ফোনে "Desktop site" চালু (পর্দা ≥ ৯০০px)। মাউস/হোভার ধরা হয় না। */
  function wide() { return innerWidth >= (C.wideMin || 900) || desk(); }
  function slotFor(card) {   // বড় পর্দায় কার্ডের চওড়ার অনুপাতে (≈২৭%), সীমা slotPxDesktop..slotPxMax
    var W = card.clientWidth || 800, lo = C.slotPxDesktop || 220, hi = C.slotPxMax || 340;
    return Math.max(lo, Math.min(hi, Math.round(W * (C.slotRatio || 0.27))));
  }
  function setPx() {
    var w = wide(); document.documentElement.classList.toggle('iqpic-desk', w);
    document.documentElement.style.setProperty('--iqpic-px', (w ? (C.slotPxDesktop || 220) : (C.slotPx || 116)) + 'px');
  }
  setPx();

  /* ---- কার্ড থেকে শব্দ ও ফোল্ডার ---- */
  function ctx(card) {
    if (typeof A.getContext === 'function') { try { var g = A.getContext(card); if (g && g.word) return { word: String(g.word).trim(), folder: (C.folderMap && C.folderMap[g.folderId]) || g.folder || '' }; } catch (e) { } }
    var z = $(A.ztgl, card), w = z ? (z.getAttribute('data-w') || '').trim() : '';
    if (!w) { var we = $(A.word, card); w = we ? (we.textContent || '').trim() : ''; }     // ফলব্যাক: কার্ডে দেখানো শব্দ
    if (!w || /\s{2,}/.test(w) || w.length > 60) return null;
    var fi = z ? parseInt(z.getAttribute('data-fi'), 10) : NaN, FL = A.folders && A.folders(), F = FL && FL[fi];
    var id = F ? F.id : '';
    return { word: w, folder: (C.folderMap && C.folderMap[id]) || '' };
  }

  /* ---- কমন শব্দ: একই শব্দ অনেক ফোল্ডারে থাকলে নিজের ফোল্ডারের ছবি আগে, না পেলে বাকি সব ফোল্ডার একে একে ---- */
  var WJ = null;
  function wordsJson() {
    if (WJ) return WJ;
    var bases = ((IM.idx && IM.idx.bases && IM.idx.bases.site) || C.sites || []).filter(function (x) { return /^https?:\/\//.test(x); });
    if (IM.json && bases.length) {   /* লোডারের দ্রুত পথ: জমা কপি আগে, ধীর মিরর হলে পাশাপাশি পরেরটা */
      WJ = IM.json(bases.map(function (x) { return x.replace(/\/$/, '') + '/manifest/words.json'; }), 'iqm_idx').catch(function (e) { WJ = null; throw e; });
      return WJ;
    }
    var i = 0;
    WJ = new Promise(function (ok, no) {
      (function next() {
        if (i >= bases.length) { WJ = null; return no(new Error('words.json')); }
        var c = window.AbortController ? new AbortController() : null; if (c) setTimeout(function () { c.abort(); }, 20000);
      fetch(bases[i++].replace(/\/$/, '') + '/manifest/words.json', c ? { signal: c.signal } : {}).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(ok, next);
      })();
    });
    return WJ;
  }
  var LC = {};   /* lookup cache: word|folder -> item (lets the picture slot appear synchronously) */
  setTimeout(function () { try { wordsJson().catch(function () { }); } catch (e) { } }, 0);
  function prefetchNext(card) {
    try {
      var z = $(A.ztgl, card), c = ctx(card), FL = A.folders && A.folders(); if (!z || !c || !FL) return;
      var F = FL[parseInt(z.getAttribute('data-fi'), 10)]; if (!F || !F.words) return;
      var lw = c.word.toLowerCase(), idx = -1; F.words.some(function (x, i) { if (String(x.w).toLowerCase() === lw) { idx = i; return true; } });
      if (idx < 0) return;
      var folder = (C.folderMap && C.folderMap[F.id]) || '';
      for (var k = 1; k <= 3; k++) (function (x) {
        if (!x) return; var key = String(x.w).toLowerCase() + '|' + folder;
        if (LC[key] !== undefined) return;
        lookup(x.w, folder).then(function (it) {
          LC[key] = it || null; if (!it) return;
          ['b', 't'].forEach(function (t) { var u = IM.urls(it, t); if (u && u[0]) { var im = new Image(); im.decoding = 'async'; im.src = u[0]; } });
        }, function () { });
      })(F.words[idx + k]);
    } catch (e) { }
  }
  function sameWord(it, word) { return it && String(it.w || '').trim().toLowerCase() === String(word).trim().toLowerCase(); }
  function lookup(word, folderSlug) {
    var w = String(word).trim().toLowerCase();
    return wordsJson().then(function (ws) {
      var hits = ws[w] || [], order = [];
      if (folderSlug) order.push(folderSlug);
      hits.forEach(function (h) { if (order.indexOf(h[0]) < 0) order.push(h[0]); });
      var i = 0, bad = false;
      return (function next() {
        if (i >= order.length || i >= 8) { if (bad) throw new Error('manifest'); return null; }
        return IM.find(w, order[i++]).then(function (it) { return sameWord(it, w) ? it : next(); }, function () { bad = true; return next(); });
      })();
    });
  }

  /* ---- শব্দের ফন্ট ছবির জায়গা বাদ দিয়ে ঠিক মাপে আনা ---- */
  function fit(card) {
    var w = $(A.word, card); if (!w) return;
    var hd = $(A.head, card), row = hd && hd.classList.contains('iqpic-head');
    if (hd) hd.classList.remove('iqpic-stack');
    var size = function () {
      w.style.removeProperty('font-size');
      var cw = w.clientWidth, t = w.firstChild; if (!cw || !t) return 0;
      var r = document.createRange(); r.selectNodeContents(w);
      var b = w.querySelector('.iq-ws'), bw = b ? b.offsetWidth + 12 : 0;
      var nw = w.style.whiteSpace; w.style.whiteSpace = 'nowrap';
      var tw = r.getBoundingClientRect().width - bw; w.style.whiteSpace = nw;
      var fs = parseFloat(getComputedStyle(w).fontSize);
      return tw + bw > cw ? fs * ((cw - bw) / tw) * 0.97 : fs;
    };
    var fs = size();
    /* ছবির পাশে জায়গা খুব কম হলে ছবি উপরে, শব্দ পুরো চওড়ায় */
    if (row && fs && fs < 27) { hd.classList.add('iqpic-stack'); fs = size(); }
    if (fs && fs < parseFloat(getComputedStyle(w).fontSize)) w.style.setProperty('font-size', fs.toFixed(2) + 'px', 'important');
  }
  window.IQPicFit = function (card) { if (card && card.classList.contains('iqpic-has') && !card.classList.contains('iqpic-abs-host')) fit(card); };
  /* বড় পর্দায় ছবি কার্ডের ডানে উপরে (absolute)। ছবির উচ্চতা পর্যন্ত যে ব্লকগুলো ছবির পাশ দিয়ে যায় (হেডওয়ার্ড, অর্থ, উদাহরণ…)
     তাদের ডানে ফাঁকা রেখে সরু করা হয়, ফলে লেখা ছবির আগেই ভেঙে পরের লাইনে যায়। ছবির নিচের ব্লকগুলো পুরো চওড়ায়। */
  /* অ্যাপ কিছু ব্লকে পড়ার সুবিধায় max-width দিয়েছে (যেমন উদাহরণ ≈৬৭%)। বড় পর্দায় ডানে ফাঁকা থাকলে খারাপ দেখায়, তাই যে সীমা সত্যিই কাজ করছে সেটা সরানো হয় (ইনলাইনে, ফেরানো যায়) */
  function widen(card) {
    var list = card._iqpicMW = [], cw = card.clientWidth;
    [].slice.call(card.querySelectorAll('*')).forEach(function (e) {
      if (e.closest(A.ghost || '.ghl') || e.classList.contains('iqpic-slot') || e.closest('.iqpic-slot')) return;
      var cs = getComputedStyle(e), mx = parseFloat(cs.maxWidth);
      if (!(mx > 200) || mx > cw * 0.95 || cs.display === 'inline' || cs.position === 'absolute' || cs.position === 'fixed') return;
      var w = e.getBoundingClientRect().width; if (Math.abs(w - mx) > 1.5) return;   // সীমা সত্যিই বাঁধছে
      e._iqpicMX = e.style.maxWidth || ''; e.style.maxWidth = 'none'; list.push(e);
    });
  }
  function unwiden(card) { (card._iqpicMW || []).forEach(function (e) { e.style.maxWidth = e._iqpicMX || ''; e._iqpicMX = null; }); card._iqpicMW = []; }
  function unnarrow(card) { unwiden(card); (card._iqpicNar || []).forEach(function (k) { k.style.removeProperty('margin-right'); if (k._iqpicMR) k.style.marginRight = k._iqpicMR; k._iqpicMR = null; k.classList.remove('iqpic-nar'); }); card._iqpicNar = []; }
  function layoutWide(card) {
    var s = card._iqpicSlot; if (!s || !s.classList.contains('iqpic-abs')) return;
    var head = $(A.head, card), par = s.parentElement; if (!head || !par) return;
    if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
    var kids = [].slice.call(par.children).filter(function (k) { return k !== s; });
    unnarrow(card); widen(card);
    var px = slotFor(card); card.style.setProperty('--iqpic-px', px + 'px');
    var pr = par.getBoundingClientRect(), hr = head.getBoundingClientRect();
    var top = Math.max(0, hr.top - pr.top), right = Math.max(0, pr.right - hr.right), gap = C.slotGap || 22;
    s.style.top = top + 'px'; s.style.right = right + 'px';
    var bottom = top + px, started = false, shift = px + gap, list = card._iqpicNar = [];
    function narrow(k, cs) { k._iqpicMR = k.style.marginRight || ''; k.classList.add('iqpic-nar'); k.style.setProperty('margin-right', (parseFloat(cs.marginRight) + shift) + 'px', 'important'); list.push(k); }
    function walk(arr, depth) {   // ছবির উচ্চতা পর্যন্ত নামা ব্লক সরু; বড় ব্লক (যেমন উদাহরণের তালিকা) হলে তার ভেতরের এককগুলো আলাদা করে
      for (var i = 0; i < arr.length; i++) {
        var k = arr[i], cs = getComputedStyle(k); if (cs.position === 'absolute' || cs.position === 'fixed' || cs.display === 'none') continue;
        var r = k.getBoundingClientRect(); if (!r.height) continue;
        if (r.top - pr.top >= bottom - 2) return true;
        if (depth < 2 && r.bottom - pr.top > bottom + 24 && k.children.length > 1) { if (walk([].slice.call(k.children), depth + 1)) return true; continue; }
        narrow(k, cs);
      }
      return false;
    }
    walk(kids.slice(kids.indexOf(head)), 0);
    fit(card);
  }
  function fitAll() {
    setPx();
    slots.slice().forEach(function (s) {
      if (!s.card.isConnected) return;
      var isAbs = s.slot.classList.contains('iqpic-abs'), back = s.card.matches(A.back);
      if (!back && isAbs !== wide()) { var c = s.card; detach(c); attach(c); return; }   // ফোন⇄বড় পর্দা বদলালে নতুন করে বসানো
      if (wide()) { if (back) s.card.style.setProperty('--iqpic-px', slotFor(s.card) + 'px'); else layoutWide(s.card); } else fit(s.card);
    });
  }

  /* ---- ছবি দেখানো: ফোনে ঝাপসা→২৫০px; ডেস্কটপে ঝাপসা→৪০০px→৮০০px (~৯০ KB) ---- */
  function showPic(img, it) {
    return IM.show(img, it).then(function () { if (wide()) return IM.open(img, it).catch(function () { }); });
  }

  /* ---- বড় পর্দায় আগাম গরম করা: কার্ডের সেটের (২৫ শব্দ) ৯০ KB ছবিগুলো পরের কার্ডের আগেই ব্রাউজারের ক্যাশে আনা ---- */
  var warmed = {};
  function warm(card) {
    try {
      if (!wide() || C.warmSet === false) return;
      var cn = navigator.connection; if (cn && (cn.saveData || /(^|-)2g$|3g/.test(cn.effectiveType || ''))) return;
      var z = $(A.ztgl, card), c = ctx(card), FL = A.folders && A.folders(); if (!z || !c || !FL) return;
      var F = FL[parseInt(z.getAttribute('data-fi'), 10)]; if (!F || !F.words) return;
      var lw = c.word.toLowerCase(), idx = -1; F.words.some(function (x, i) { if (String(x.w).toLowerCase() === lw) { idx = i; return true; } });
      if (idx < 0) return;
      var n = A.setSize || 25, set = Math.floor(idx / n), key = F.id + ':' + set; if (warmed[key]) return; warmed[key] = 1;
      var list = F.words.slice(set * n, (set + 1) * n).map(function (x) { return x.w; }), folder = (C.folderMap && C.folderMap[F.id]) || '', k = 0;
      (function next() {
        if (k >= list.length) return;
        lookup(list[k++], folder).then(function (it) { var u = it && IM.urls(it, 'm'); if (u && u[0]) { var im = new Image(); im.decoding = 'async'; im.src = u[0]; } }, function () { }).then(function () { setTimeout(next, 250); });
      })();
    } catch (e) { }
  }

  /* ---- ছবির ঘর বসানো / সরানো ---- */
  function detach(card) {
    var s = card._iqpicSlot; if (s) { s.remove(); slots = slots.filter(function (x) { return x.slot !== s; }); }
    card._iqpicSlot = null; card._iqpicW = null; card.classList.remove('iqpic-has');
    var hd = $(A.head, card); if (hd) hd.classList.remove('iqpic-head');
    card.classList.remove('iqpic-abs-host'); card.style.removeProperty('--iqpic-px');
    unnarrow(card);
    if (card._iqpicRO) { try { card._iqpicRO.disconnect(); } catch (e) { } card._iqpicRO = null; }
    var w = $(A.word, card); if (w) { w.style.removeProperty('font-size'); w.classList.remove('iqpic-word'); }
  }
  function attach(card) {
    var c = ctx(card); if (!c) return;
    if (card._iqpicW === c.word && card._iqpicSlot && card._iqpicSlot.isConnected) return;
    detach(card); card._iqpicW = c.word;
    var token = card._iqpicTok = {};
    var LCK = c.word.toLowerCase() + '|' + c.folder; /*iqpic-v2*/
    var build = function (it) {
      if (card._iqpicTok !== token || !cfg.on) return;
      if (!it) { st.none++; paintStatus(); return; }
      /* সুরক্ষা: ছবির শব্দ আর কার্ডের শব্দ হুবহু না মিললে ছবি দেখানো হয় না */
      if (!sameWord(it, c.word)) { st.mismatch++; return; }
      var back = card.matches(A.back), hd0 = $(A.head, card), wd0 = wide() && !back;
      var host = back ? $(A.backHost, card) : (wd0 ? (hd0 && hd0.parentElement) : hd0); if (!host) return;
      var b = el('button', { type: 'button', class: 'iqpic-slot' + (back ? ' iqpic-top' : wd0 ? ' iqpic-abs' : ''), 'data-word': it.w, 'aria-label': 'Picture for ' + c.word }), img = el('img', { alt: it.w });
      b.appendChild(img); if (back) host.insertBefore(b, host.firstChild); else if (wd0 && host.lastElementChild && /(^|\s)ghl(\s|$)/.test(host.lastElementChild.className)) host.insertBefore(b, host.lastElementChild); /* অ্যাপের refBot শেষ সন্তান হিসেবে নিজের বক্স/ghl ধরে নেয়; তাই বোতাম শেষে নয় */ else host.appendChild(b);
      card._iqpicSlot = b; card.classList.add('iqpic-has'); if (!back && !wd0) host.classList.add('iqpic-head');
      if (wd0) card.classList.add('iqpic-abs-host'); if (back && wide()) card.style.setProperty('--iqpic-px', slotFor(card) + 'px'); var wd = $(A.word, card); if (wd) wd.classList.add('iqpic-word');
      slots.push({ card: card, slot: b, img: img, it: it }); st.shown++;
      b.addEventListener('click', function (e) { e.stopPropagation(); openBig(it); });
      showPic(img, it).then(function () { wd0 ? layoutWide(card) : fit(card); }, function () { again(card); });
      if (wd0) {
        layoutWide(card);
        if (window.ResizeObserver) { var ro = card._iqpicRO = new ResizeObserver(function () { if (card._iqpicLay || card._iqpicSz === card.offsetWidth + 'x' + card.offsetHeight) return; card._iqpicLay = requestAnimationFrame(function () { card._iqpicLay = 0; try { layoutWide(card); card._iqpicSz = card.offsetWidth + 'x' + card.offsetHeight; } catch (e) { } }); }); ro.observe(card); }
      } else fit(card);
      warm(card); prefetchNext(card); paintStatus();
    };
    if (LC[LCK] !== undefined) build(LC[LCK]); else lookup(c.word, c.folder).then(function (it) { LC[LCK] = it || null; build(it); }, function () { again(card); });
  }
  /* a failed picture is tried again (2s, 6s, 15s, 40s) and when the internet returns */
  function again(card) { var n = card._iqpicN || 0; if (n > 3 || card._iqpicWait) return; card._iqpicN = n + 1; card._iqpicWait = setTimeout(function () { card._iqpicWait = 0; if (card.isConnected) { card._iqpicW = null; scan(); } }, [2000, 6000, 15000, 40000][n]); }
  addEventListener('online', function () { $$(A.card).forEach(function (c) { c._iqpicN = 0; if (!c._iqpicSlot || !c._iqpicSlot.querySelector('img') || !c._iqpicSlot.querySelector('img').naturalWidth) c._iqpicW = null; }); if (st.state === 'error') boot(); else scan(); });
  function scan() {
    if (st.state !== 'ready' || !cfg.on) return;
    $$(A.card).forEach(function (card) {
      if (A.skip && card.matches(A.skip)) return;
      try { attach(card); } catch (e) { }
    });
  }

  /* ---- বড় ছবি (লোডারের লাইটবক্স: ৮০০px + সেভ/শেয়ার) ---- */
  function openBig(it, force) {
    if (!cfg.big && !force) return;
    IM.lightbox(it);
    setTimeout(function () { var sv = $('[data-a="save"]'); if (!sv) return; sv.parentElement.parentElement.classList.add('iqpic-lb'); for (var e = sv; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).position === 'fixed') { e.style.zIndex = '2147483646'; break; } }, 0);
  }

  /* ---- ফোল্ডার অনুযায়ী ছবির গ্যালারি (শুধু থাম্বনেইল তালিকা) ---- */
  var GAL = null, galObs = null;
  function gallery() {
    if (GAL) return GAL;
    var d = el('div', { class: 'iqpic-gal', hidden: '', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Picture gallery' },
      '<div class="iqpic-gh"><button type="button" class="iqpic-gx" aria-label="Close gallery"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="iqpic-gt"><b>Picture gallery</b><small></small></div></div>' +
      '<div class="iqpic-gc" role="tablist" aria-label="Folders"></div>' +
      '<div class="iqpic-gv" role="group" aria-label="Picture version">' + verButtons() + '</div>' +
      '<div class="iqpic-gs"><input type="search" placeholder="Search a word" aria-label="Search a word" autocomplete="off" autocapitalize="off" spellcheck="false"><select aria-label="Sort pictures"><option value="set">By set</option><option value="az">A to Z</option></select><button type="button" class="iqpic-gbtn" aria-label="Layout options" aria-expanded="false"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg></button></div>' +
      '<div class="iqpic-gp" hidden><h4 class="iqpic-gpt">Layout</h4>' +
      '<div class="iqpic-gr"><span>Columns</span><div class="iqpic-seg" data-k="gc"><button type="button" data-val="auto">Auto</button><button type="button" data-val="1">1</button><button type="button" data-val="2">2</button><button type="button" data-val="3">3</button><button type="button" data-val="4">4</button><button type="button" data-val="5">5</button></div></div>' +
      '<div class="iqpic-gr"><span>Shape</span><div class="iqpic-seg" data-k="gs"><button type="button" data-val="sq">Square</button><button type="button" data-val="wide">Wide</button></div></div>' +
      '<div class="iqpic-gr"><span>Picture</span><div class="iqpic-seg" data-k="gf"><button type="button" data-val="cover">Fill tile</button><button type="button" data-val="contain">Whole</button></div></div>' +
      '<div class="iqpic-gr"><span>Word name</span><div class="iqpic-seg" data-k="gl"><button type="button" data-val="1">Show</button><button type="button" data-val="0">Hide</button></div></div>' +
      '<div class="iqpic-gr"><button type="button" class="iqpic-reset">Reset this version</button></div></div>' +
      '<div class="iqpic-gg" tabindex="-1"></div>');
    document.body.appendChild(d);
    $('.iqpic-gx', d).addEventListener('click', closeGal);
    $('input', d).addEventListener('input', function () { drawGrid(); });
    var sel = $('select', d); try { sel.value = cfg.gsort || 'set'; } catch (e) { }
    sel.addEventListener('change', function () { cfg.gsort = sel.value; save(); drawGrid(); });
    GAL = { el: d, slug: null, items: [] };
    $$('.iqpic-gv button', d).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = parseInt(b.getAttribute('data-v'), 10) || 1; if (v === curVer()) return;
        cfg.gver = v; save(); paintVer(); if (GAL.slug) pickFolder(GAL.slug);
      });
    });
    $('.iqpic-gbtn', d).addEventListener('click', function () { var p = $('.iqpic-gp', d); p.hidden = !p.hidden; this.setAttribute('aria-expanded', String(!p.hidden)); });
    $$('.iqpic-seg button', d).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.parentNode.getAttribute('data-k'), val = b.getAttribute('data-val'), v = curVer();
        if (k === 'gl') cfg.glab = val === '1'; else if (val === 'auto') delete cfg[k + v]; else cfg[k + v] = val;
        save(); styleGrid(); paintOpts();
      });
    });
    $('.iqpic-reset', d).addEventListener('click', function () { var v = curVer(); ['gc', 'gs', 'gf'].forEach(function (k) { delete cfg[k + v]; }); delete cfg.glab; save(); styleGrid(); paintOpts(); });
    paintVer();
    addEventListener('resize', function () { if (!d.hidden) { styleGrid(); paintOpts(); } });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && !d.hidden) closeGal(); });
    return GAL;
  }
  /* ===== PICTURE VERSIONS: one list for the whole app =====
     All six versions come from the mirror manifest and can be loaded. Note for later work (for example the PDF settings):
     when the owner says "put Version 3 here" or "Version 5 here", it means the entry with that number below.
       1 = square picture, full quality (the only one that opens big and can be saved)
       2 = wide picture
       3 = black & white, word label erased      (hidden in the gallery)
       4 = black & white, with the word label
       5 = colour, word label erased             (hidden in the gallery)
       6 = colour, with the word label
     To get a word's picture in any version: IqraPics.version(item, 3).then(function (it) { if (it) IqraMedia.show(img, it); });
     where item is what IqraPics.lookup(word) returns; the result is null when that word has no picture in that version.
     Versions 2 to 6 are small files: show them in place, do not open them in the big view.
     To show a hidden version in the gallery, set its show to true. */
  var VERSIONS = [
    { v: 1, name: 'Square', show: true, expand: true },
    { v: 2, name: 'Wide', show: true, expand: false },
    { v: 3, name: 'B & W plain', show: false, expand: false },
    { v: 4, name: 'B & W', show: true, expand: false },
    { v: 5, name: 'Colour plain', show: false, expand: false },
    { v: 6, name: 'Colour', show: true, expand: false }
  ];
  function verSpec(v) { return VERSIONS.filter(function (x) { return x.v === v; })[0] || null; }
  function verButtons() { return VERSIONS.filter(function (x) { return x.show; }).map(function (x) { return '<button type="button" data-v="' + x.v + '" aria-pressed="false" aria-label="' + x.name + ' pictures"><b>' + x.name + '</b></button>'; }).join(''); }
  function versionStrict(it, v) {  /* looks in every folder that has the word; null = not in the library, error = list not loaded */
    var home = String((it && it._f) || '').split('~')[0], w = String((it && it.w) || '').toLowerCase();
    if (!home || !verSpec(v)) return Promise.resolve(null);
    return wordsJson().then(function (ws) {
      var places = [[home, it.n]];
      (ws[w] || []).forEach(function (h) { if (h[0] !== home) places.push([h[0], h[1]]); });
      var i = 0, bad = null;
      return (function next() {
        if (i >= places.length) { if (bad) throw bad; return null; }
        var p = places[i++];
        return mirrorFolder(p[0]).then(function (r) { var x = v === 1 ? r.m[p[1]] : (r.f.alts || []).filter(function (a) { return a.n === p[1] && a.ver === v; })[0]; return x || next(); }, function (e) { bad = e; return next(); });
      })();
    });
  }
  function versionItem(it, v) { return versionStrict(it, v).catch(function () { return null; }); }
  function curVer() { var s = verSpec(cfg.gver); return s && s.show ? s.v : 2; } /* wide pictures (version 2) by default; in version 2 a word without a wide picture falls back to its square picture, versions 3 to 6 show only their own pictures */
  function paintVer() { if (!GAL) return; $$('.iqpic-gv button', GAL.el).forEach(function (b) { b.setAttribute('aria-pressed', String((parseInt(b.getAttribute('data-v'), 10) || 1) === curVer())); }); styleGrid(); paintOpts(); }
  /* সেটিংস: প্রতিটি ভার্সনের নিজস্ব মান (gc/gs/gf + ভার্সন-নম্বর)। ডিফল্ট: ভার্সন ১ = আগের মতো (স্বয়ংক্রিয় কলাম, বর্গ, ভরাট); ভার্সন ২ = ২ কলাম, চওড়া, পুরো ছবি */
  function eff(k) { var v = curVer(), x = cfg[k + v]; if (x) return String(x); if (k === 'gc') { var pc = window.matchMedia && matchMedia('(min-width:900px)').matches; return v === 2 ? (pc ? '4' : '2') : (pc ? '5' : '3'); } if (k === 'gs') return v === 2 ? 'wide' : 'sq'; return v > 1 ? 'contain' : 'cover'; }
  function styleGrid() {
    if (!GAL) return; var box = $('.iqpic-gg', GAL.el), c = eff('gc');
    box.style.gridTemplateColumns = c === 'auto' ? '' : 'repeat(' + c + ',minmax(0,1fr))';
    [['iqpic-wide', eff('gs') === 'wide'], ['iqpic-contain', eff('gf') === 'contain'], ['iqpic-nolab', cfg.glab === false], ['iqpic-noexp', !verSpec(curVer()).expand]].forEach(function (p) { if (p[1]) box.classList.add(p[0]); else box.classList.remove(p[0]); });
  }
  function paintOpts() {
    if (!GAL) return; var v = curVer(), cur = { gc: eff('gc'), gs: eff('gs'), gf: eff('gf'), gl: cfg.glab === false ? '0' : '1' };
    $$('.iqpic-seg', GAL.el).forEach(function (s) { var k = s.getAttribute('data-k'); $$('button', s).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-val') === cur[k])); }); });
    $('.iqpic-gpt', GAL.el).textContent = 'Layout';
  }
  function closeGal() { if (GAL) { GAL.el.hidden = true; document.documentElement.classList.remove('iqpic-noscroll'); } }
  function openGal() {
    var g = gallery();
    var fs = homeFolders(); if (!fs.length) fs = (IM.idx && IM.idx.folders) || [];
    var chips = $('.iqpic-gc', g.el); chips.innerHTML = '';
    fs.forEach(function (f) {
      var b = el('button', { type: 'button', role: 'tab', 'data-slug': f.slug, 'aria-selected': 'false' }); b.textContent = f.name + ' · ' + f.count;
      b.addEventListener('click', function () { pickFolder(f.slug); });
      chips.appendChild(b);
    });
    g.el.hidden = false; document.documentElement.classList.add('iqpic-noscroll');
    $('.iqpic-gt small', g.el).textContent = st.total + ' pictures in ' + fs.length + ' folders';
    if (!g.slug && fs.length) pickFolder(fs[0].slug); else drawGrid();
  }
  function pickFolder(slug) {
    var g = gallery(); g.slug = slug; g.items = [];
    $$('.iqpic-gc button', g.el).forEach(function (b) { var on = b.dataset.slug === slug; b.setAttribute('aria-selected', String(on)); if (on) b.scrollIntoView({ inline: 'center', block: 'nearest' }); });
    $('.iqpic-gg', g.el).innerHTML = '<p class="iqpic-gm">Loading…</p>';
    var V = curVer();
    var hp = homeItems(slug, V) || IM.folder(slug).then(function (f) { if (V < 2) return f; var w2 = (f.alts || []).filter(function (a) { return a.ver === V; }), have = {}; w2.forEach(function (a) { have[a.n] = 1; }); return Object.assign({}, f, { items: V > 2 ? w2 : w2.concat((f.items || []).filter(function (i) { return !have[i.n]; })) }); });
    hp.then(function (f) {
      if (g.slug !== slug) return;
      g.items = (f.items || []).slice(); g.total = f._home ? f.total : 0; if (!f._home) tagSets(slug, g.items);
      drawGrid();
    }, function () { if (g.slug === slug) $('.iqpic-gg', g.el).innerHTML = '<p class="iqpic-gm">Could not load this folder. Check the internet and try again.</p>'; });
  }
  /* সেট = অ্যাপে প্রতি ২৫ শব্দে এক সেট। অ্যাপের নিজের তালিকায় শব্দের জায়গা দেখে সেট ঠিক করা হয়, না পেলে ছবির ক্রম (n) থেকে */
  var SETN = A.setSize || 25;

  /* home-page folders (all their words, duplicates included) instead of the de-duplicated mirror folders */
  var HFC = null, HFD = {};
  function jsonOf(id) { try { var e = document.getElementById(id); return e ? JSON.parse(e.textContent) : null; } catch (x) { return null; } }
  function homeFolders() {
    if (HFC) return HFC;
    var out = [], F = (A.folders && A.folders()) || [];
    F.forEach(function (f) {
      if (!f || /^uq-/.test(f.id)) return;
      var ws = (f.words || []).map(function (w) { return String(w.w); });
      if (!ws.length) {
        if (f.id === 'barrons-1100') { var bd = jsonOf('bdata'); if (bd) bd.forEach(function (d) { (d.days || []).forEach(function (y) { (y.words || []).forEach(function (w) { ws.push(String(w.w)); }); }); }); }
        else if (f.id === 'live-mcq-hf') { var lm = jsonOf('lmcq-data'); if (lm) lm.forEach(function (o) { ws.push(String(o.w)); }); }
        else if (f.id === 'kaplan-52') { var k5 = jsonOf('k52-data'); if (k5) k5.forEach(function (o) { ws.push(String(o.w)); }); }
      }
      if (ws.length) out.push({ slug: f.id, name: f.name, count: ws.length, words: ws });
    });
    if (out.length > 1) HFC = out;
    return out;
  }
  function mirrorFolder(slug) { return HFD[slug] || (HFD[slug] = IM.folder(slug).then(function (f) { var m = {}; (f.items || []).forEach(function (i) { m[i.n] = i; }); return { f: f, m: m }; }, function (e) { delete HFD[slug]; throw e; })); }
  function homeItems(key, ver) {
    var hf = homeFolders().filter(function (k) { return k.slug === key; })[0];
    if (!hf) return null;
    var pref = (C.folderMap || {})[key];
    return wordsJson().then(function (ws) {
      var picks = [], need = {};
      hf.words.forEach(function (w, i) {
        var k = String(w).trim().toLowerCase(), hits = ws[k]; if (!hits || !hits.length) return;
        var h = (pref && hits.filter(function (x) { return x[0] === pref; })[0]) || hits[0];
        picks.push({ w: k, i: i, h: h }); need[h[0]] = 1;
      });
      return Promise.all(Object.keys(need).map(function (s) { return mirrorFolder(s).then(function (r) { return [s, r]; }, function () { return [s, null]; }); })).then(function (rs) {
        var map = {}; rs.forEach(function (p) { if (p[1]) map[p[0]] = p[1]; });
        var seen = {}, items = [];
        picks.forEach(function (p) {
          var r = map[p.h[0]]; if (!r || seen[p.w]) return;
          var it = (ver || 1) > 1 ? (((r.f.alts || []).filter(function (a) { return a.n === p.h[1] && a.ver === ver; })[0]) || (ver > 2 ? null : r.m[p.h[1]])) : r.m[p.h[1]]; if (!it) return; seen[p.w] = 1;
          var c = Object.assign({}, it); c._pos = p.i; c._set = Math.floor(p.i / SETN) + 1; items.push(c);
        });
        hf.words.forEach(function (w, i) { var k = String(w).trim().toLowerCase(); if (!k || seen[k]) return; seen[k] = 1; items.push({ w: k, _pos: i, _set: Math.floor(i / SETN) + 1, _none: 1 }); }); /* words that have no picture yet still get a tile, so every word of the folder is listed */
        return { items: items, _home: true, total: hf.count };
      });
    });
  }
  function tagSets(slug, items) {
    var F = A.folders && A.folders(), pos = null, id = null;
    for (var k in (C.folderMap || {})) if (C.folderMap[k] === slug) { id = k; break; }
    var fo = F && id && F.filter(function (x) { return x.id === id; })[0];
    if (fo && fo.words && fo.words.length) { pos = {}; fo.words.forEach(function (w, i) { var key = String(w.w).toLowerCase(); if (!(key in pos)) pos[key] = i; }); }
    items.forEach(function (it) {
      var i = pos && (String(it.w).toLowerCase() in pos) ? pos[String(it.w).toLowerCase()] : it.n;
      it._pos = i; it._set = Math.floor((i || 0) / SETN) + 1;
    });
  }
  function nearWord(q, w) {
    var m = q.length > 5 ? 2 : 1; if (w.length < q.length - m) return false;
    var b = w.slice(0, q.length + m), two = null, prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= q.length; i++) {
      var c = [i];
      for (j = 1; j <= b.length; j++) {
        var v = Math.min(prev[j] + 1, c[j - 1] + 1, prev[j - 1] + (q[i - 1] === b[j - 1] ? 0 : 1));
        if (two && j > 1 && q[i - 1] === b[j - 2] && q[i - 2] === b[j - 1]) v = Math.min(v, two[j - 2] + 1);
        c[j] = v;
      }
      two = prev; prev = c;
    }
    return Math.min.apply(null, prev) <= m;
  }
  function drawGrid() {
    var g = gallery(), box = $('.iqpic-gg', g.el), q = $('input', g.el).value.trim().toLowerCase();
    var bySet = ($('select', g.el).value || 'set') === 'set';
    styleGrid();
    var list = g.items.filter(function (it) { return !q || String(it.w).toLowerCase().indexOf(q) >= 0; });
    /* close spelling: only when nothing matches exactly */
    if (!list.length && q.length > 2) list = g.items.filter(function (it) { return nearWord(q, String(it.w).toLowerCase()); });
    list.sort(bySet ? function (a, b) { return (a._pos - b._pos) || String(a.w).localeCompare(String(b.w)); } : function (a, b) { return String(a.w).localeCompare(String(b.w)); });
    if (galObs) galObs.disconnect();
    if (!list.length) { box.innerHTML = '<p class="iqpic-gm">' + (g.items.length ? 'No word matches.' : (curVer() > 1 ? 'No ' + verSpec(curVer()).name + ' pictures in this folder yet.' : 'No pictures in this folder.')) + '</p>'; return; }
    box.innerHTML = '';
    var frag = document.createDocumentFragment();
    galObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; galObs.unobserve(e.target);
        var t = e.target, it = t._it; if (it) IM.show($('img', t), it);
      });
    }, { root: box, rootMargin: '600px 0px' });
    var lastSet = 0;
    list.forEach(function (it) {
      if (bySet && it._set !== lastSet) { lastSet = it._set; var h = el('h3', { class: 'iqpic-sh' }); h.textContent = 'Set ' + lastSet; frag.appendChild(h); }
      var t = el('button', { type: 'button', class: 'iqpic-tile', 'aria-label': it.w }, '<span class="iqpic-ti"><img alt=""></span><b></b>');
      $('b', t).textContent = it.w;
      if (it._none) { t.classList.add('iqpic-none'); t.setAttribute('aria-disabled', 'true'); frag.appendChild(t); return; }
      t._it = it; if (verSpec(curVer()).expand) t.addEventListener('click', function () { openBig(it, true); });
      frag.appendChild(t); galObs.observe(t);
    });
    box.appendChild(frag); box.scrollTop = 0;
    $('.iqpic-gt small', g.el).textContent = list.filter(function (x) { return !x._none; }).length + (q ? ' of ' + g.items.length : '') + ' pictures' + (g.total ? ' \u00b7 ' + g.total + ' words in this folder' : ' in this folder');
  }

  /* ---- সাইডবার: Learning গ্রুপের নিচে "Pictures" ---- */
  var ICON = {
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-8 9"/>',
    zoom: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6M8 11h6"/>',
    down: '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M5 21h14"/>',
    blur: '<circle cx="12" cy="8" r="4" stroke-dasharray="2 3"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'
  };
  function ic(n) { return '<span class="mic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICON[n] + '</svg></span>'; }
  var rows = [], stEl = null, barEl = null, sumEl = null;
  function row(label, sub, key, icon, onChange) {
    var b = el('button', { class: 'mrow', role: 'switch', 'aria-checked': String(!!cfg[key]), type: 'button' }, ic(icon) + '<span class="mt"><b></b><small></small></span><span class="msw"></span>');
    $('b', b).textContent = label; $('small', b).textContent = sub;
    b.addEventListener('click', function () { cfg[key] = !cfg[key]; save(); b.setAttribute('aria-checked', String(!!cfg[key])); onChange && onChange(cfg[key]); paintStatus(); });
    rows.push([b, key]); return b;
  }
  function galleryRow() {
    var b = el('button', { class: 'mrow iqpic-go', type: 'button' }, ic('grid') + '<span class="mt"><b>Picture gallery</b><small>Only the thumbnails, folder by folder</small></span><span class="iqpic-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></span>');
    b.addEventListener('click', function () {
      var sc = $(A.menuScrim); if (sc) sc.click();      // সাইডবার বন্ধ করে গ্যালারি খোলা
      setTimeout(openGal, 260);
    });
    return b;
  }
  function blurRow() {
    var B = window.IqraBlur, b = el('button', { class: 'mrow', role: 'switch', 'aria-checked': String(!!(B && B.isOn())), type: 'button' }, ic('blur') + '<span class="mt"><b>Blur female characters</b><small style="font-weight:300">Also removes female characters from conversation cards</small></span><span class="msw"></span>');
    b.addEventListener('click', function () { if (window.IqraBlur) b.setAttribute('aria-checked', String(window.IqraBlur.toggle())); });
    return b;
  }
  function buildMenu(body) {
    if ($('#iqpic-menu', body)) return;
    var secs = $$('.msec', body), re = new RegExp('^' + A.menuAfter + '$', 'i'), learn = secs.filter(function (s) { return re.test(s.textContent.trim()); })[0];
    var after = learn ? learn.nextElementSibling : null;
    var sec = el('div', { class: 'msec' }); sec.textContent = 'Download';
    var grp = el('div', { class: 'mgrp' });
    rows = [];
    grp.appendChild(row('Show word pictures', 'A picture at the top right of every word card', 'on', 'image', function (v) { v ? scan() : clearAll(); }));
    grp.appendChild(row('Tap for a big picture', 'Tap the picture on a card to see it larger', 'big', 'zoom'));
    grp.appendChild(galleryRow());
    grp.appendChild(blurRow());
    if(!/Electron/.test(navigator.userAgent))grp.appendChild(row('All pictures (small, 15 KB each)', 'About 52 MB, one time', 'pre', 'down', function (v) { preload(v); }));
    barEl = el('div', { class: 'iqpic-bar', hidden: '' }, '<i></i>'); grp.appendChild(barEl);
    var note=el('div',{class:'iqpic-status'});note.innerHTML='<b>Word data:</b> already inside the app.<br><b>Pictures by folder</b> ('+(/Electron/.test(navigator.userAgent)?'clear, about 90 KB':'small, about 15 KB')+'):';grp.appendChild(note);
    var fl=el('div',{style:'display:flex;flex-direction:column;gap:6px;padding:0 4px 8px'});grp.appendChild(fl);grp.addEventListener('iq-fill',function(){fillFolders(fl);});
    stEl = el('div', { class: 'iqpic-status', 'aria-live': 'polite' }); grp.appendChild(stEl);
    var box = el('section', { class: 'mcat', id: 'iqpic-menu', 'data-cat': 'pictures', style: '--c:#0f766e' });
    var head = el('button', { class: 'mcat-h', type: 'button', 'aria-expanded': 'false' },
      '<span class="mcat-ic"><svg viewBox="0 0 24 24">' + ICON.image + '</svg></span><span class="mcat-t"><b>Pictures</b><small></small></span><span class="mcat-chev"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span>');
    sumEl = $('small', head);
    var pane = el('div', { class: 'mcat-p' }, '<div class="mcat-in"></div>'); $('.mcat-in', pane).appendChild(grp);
    head.addEventListener('click', function () {
      var open = !box.hasAttribute('data-open');
      $$('.mcat[data-open]', body).forEach(function (o) { if (o !== box) { o.removeAttribute('data-open'); var h = $('.mcat-h', o); h && h.setAttribute('aria-expanded', 'false'); } });
      if (open) grp.dispatchEvent(new Event('iq-fill'));
      if (open) box.setAttribute('data-open', ''); else box.removeAttribute('data-open');
      head.setAttribute('aria-expanded', String(open));
    });
    box.appendChild(head); box.appendChild(pane);
    if (after && after.parentNode) { after.parentNode.insertBefore(sec, after.nextSibling); after.parentNode.insertBefore(box, sec.nextSibling); }
    else { body.insertBefore(sec, body.firstChild); body.insertBefore(box, sec.nextSibling); }
    paintStatus();
  }
  function fillFolders(fl) {
    var L=(IM.idx&&IM.idx.folders)||[]; if(!L.length||fl.childNodes.length)return;
    L.forEach(function(f){var slug=f.slug||f.id||f,name=f.name||f.title||slug,b=el('button',{class:'mrow',type:'button'}),done=false;
      function say(t){b.innerHTML='<span class="mt"><b></b><small></small></span>';b.querySelector('b').textContent=name;b.querySelector('small').textContent=t;}
      try{done=localStorage.getItem('iq_pics_'+(/Electron/.test(navigator.userAgent)?'m_':'')+slug)==='1';}catch(e){}
      say(done?'Saved on this device':'Tap to download'+(f.count?' · about '+Math.max(1,Math.round(f.count*(/Electron/.test(navigator.userAgent)?90:15)/1024))+' MB':''));
      b.addEventListener('click',function(){if(b.disabled)return;b.disabled=true;say('Downloading…');
        IM.saveFolder(slug,function(n,t){say(n+' of '+t);}).then(function(r){b.disabled=false;if(!r.failed){try{localStorage.setItem('iq_pics_'+(/Electron/.test(navigator.userAgent)?'m_':'')+slug,'1');}catch(e){}say('Saved on this device');}else say(r.failed+' pictures failed. Tap to retry');},function(){b.disabled=false;say('Could not download. Check the internet and tap again');});});
      fl.appendChild(b);});
  }
  function paintStatus() {
    if (sumEl) sumEl.textContent = ['on', 'big', 'pre'].filter(function (k) { return cfg[k]; }).length + ' of 3 switched on';
    if (!stEl || barEl && !barEl.hidden && stEl.dataset.hold) return;
    stEl.innerHTML = st.state === 'ready' ? '<b>Ready.</b> ' + (st.total || 'All') + ' pictures listed · ' + st.shown + ' shown so far' + (st.none ? ' · ' + st.none + ' words have no picture' : '') + (st.mismatch ? ' · ' + st.mismatch + ' skipped (word mismatch)' : '')
      : st.state === 'error' ? '<b>Pictures unavailable.</b> Could not reach the picture list. Check the internet and reload.' : 'Loading the picture list…';
  }
  function preload(on) {
    barEl.hidden = !on; var f = $('i', barEl); f.style.width = '0'; stEl.dataset.hold = '';
    if (!on) { IM.setPreload(false); paintStatus(); return; }
    function fail(msg) {
      cfg.pre = false; save(); IM.setPreload(false); barEl.hidden = true; stEl.dataset.hold = '';
      rows.forEach(function (r) { if (r[1] === 'pre') r[0].setAttribute('aria-checked', 'false'); });
      stEl.innerHTML = '<b>' + msg + '</b>'; paintStatus();
    }
    stEl.dataset.hold = '1'; stEl.innerHTML = 'Saving pictures…';
    IM.setPreload(true, { force: true, onProgress: function (got, total) { try { if (total) f.style.width = Math.min(100, Math.round(got / total * 100)) + '%'; } catch (e) { } } })
      .then(function (r) {
        f.style.width = '100%';
        stEl.innerHTML = r && r.ok ? '<b>Saved on this phone.</b> ' + r.count + ' pictures, ' + r.mb + ' MB' : '<b>Could not save pictures.</b> Try again.';
      }, function () { fail('Could not save pictures. Check the internet and try again.'); });
  }
  function clearAll() { slots.slice().forEach(function (s) { detach(s.card); }); slots = []; $$(A.card).forEach(function (c) { c._iqpicTok = null; }); }

  /* ---- DOM-এ নজর: নতুন কার্ড / সাইডবার এলে ---- */
  var pend = 0;
  function tick() {
    pend = 0;
    try { var body = $(A.menuBody); if (body) buildMenu(body); } catch (e) { }
    try { scan(); } catch (e) { }
  }
  new MutationObserver(function () { if (!pend) pend = requestAnimationFrame(tick); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-w'] });
  addEventListener('resize', fitAll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);

  /* ---- শুরু ---- */
  if (C.mockBadge) { var bd = el('div', { class: 'iqpic-badge' }); bd.textContent = 'MOCK'; document.body.appendChild(bd); }
  var tries = 0;
  function boot() { IM.init(C.sites).then(function () {
    var s = IM.idx && IM.idx.bases && IM.idx.bases.site;
    if (s) { s = s.filter(function (x) { return /^https?:\/\//.test(x) && !/\.pages\.dev(\/|$)/i.test(x); }); IM.idx.bases.site = s.length ? s : C.sites.slice(); }   // ম্যানিফেস্টে https:// ছাড়া বা Cloudflare (pages.dev) ঠিকানা থাকলে বাদ: ছবি শুধু GitHub-নির্ভর পথ থেকে
    var tot = 0; (IM.idx.folders || []).forEach(function (f) { tot += f.count || 0; });
    st.total = tot; st.state = 'ready'; paintStatus(); tick();
  }, function () { st.state = 'error'; paintStatus(); if (tries < 4) setTimeout(boot, 3000 * ++tries); }); }
  boot();
  function audit() {   // কার্ডের শব্দ বনাম ছবির শব্দ: অমিল থাকলে তালিকা
    return slots.filter(function (s) { var c = ctx(s.card); return !c || !sameWord(s.it, c.word); }).map(function (s) { return [s.it.w, ctx(s.card) && ctx(s.card).word]; });
  }
  if (A.floatingButton) {   // সাইডবার না মিললে বিকল্প: ছোট ভাসমান বোতাম
    var fb = el('button', { type: 'button', class: 'iqpic-fab', 'aria-label': 'Picture gallery' }, '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICON.grid + '</svg>');
    fb.addEventListener('click', openGal); document.body.appendChild(fb);
  }
  function selfTest() {   // ইনজেকশনের পর এক কলে পরীক্ষা: কোন অংশ অ্যাপে মিলল
    var cards = $$(A.card).filter(function (c) { return !(A.skip && c.matches(A.skip)); });
    var withCtx = cards.filter(function (c) { return ctx(c); });
    return {
      mediaReady: st.state, folders: ((IM.idx && IM.idx.folders) || []).length, total: st.total,
      cards: cards.length, cardsWithWord: withCtx.length, cardsWithPicture: slots.length,
      headFound: cards.filter(function (c) { return $(A.head, c); }).length, wordFound: cards.filter(function (c) { return $(A.word, c); }).length,
      sidebarFound: !!$(A.menuBody), sidebarRowInstalled: !!$('#iqpic-menu'), floatingButton: !!A.floatingButton,
      appFolders: (A.folders && A.folders() || []).map(function (f) { return f.id; }),
      unmappedAppFolders: (A.folders && A.folders() || []).map(function (f) { return f.id; }).filter(function (id) { return !(C.folderMap && C.folderMap[id]); }),
      mismatches: audit(), noPicture: st.none
    };
  }
  window.IqraPics = { selfTest: selfTest, cfg: cfg, status: st, rescan: tick, audit: audit, lookup: lookup, openGallery: openGal, VERSIONS: VERSIONS, version: versionItem, versionStrict: versionStrict };
})();

