
/* ============================================================
   IQRA VOCAB · Master Admin module
   - Sign in from the bottom of the side menu
   - Edit any text, add quotes / books / words, change progress
   - Everything is saved in this browser; "Backup" can bake it into the file
   ============================================================ */
(function(){'use strict';
var LS='iqra.admin.v1',SS='iqra.admin.sess',LK='iqra.admin.lock';
var MASTERS=[{id:'m1',e:'zahidulislam1801@gmail.com',h:''},{id:'m2',e:'masteradmin@iqravocab.com',h:''},{id:'m3',e:'iqravocab@gmail.com',h:''}];

/* ---------- SHA-256 (pure JS, works on any page, no secure-context needed) ---------- */
var K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function utf8(s){return unescape(encodeURIComponent(s));}
function sha256(str){
  var m=utf8(str),l=m.length,w=new Array(64),i,j;
  var H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  var bytes=[];for(i=0;i<l;i++)bytes.push(m.charCodeAt(i));
  bytes.push(0x80);while(bytes.length%64!==56)bytes.push(0);
  var bl=l*8;for(i=7;i>=0;i--)bytes.push(i>3?0:(bl>>>(i*8))&255);
  for(var o=0;o<bytes.length;o+=64){
    for(i=0;i<16;i++)w[i]=(bytes[o+i*4]<<24)|(bytes[o+i*4+1]<<16)|(bytes[o+i*4+2]<<8)|bytes[o+i*4+3];
    for(i=16;i<64;i++){var a0=w[i-15],a1=w[i-2];
      var s0=((a0>>>7)|(a0<<25))^((a0>>>18)|(a0<<14))^(a0>>>3),s1=((a1>>>17)|(a1<<15))^((a1>>>19)|(a1<<13))^(a1>>>10);
      w[i]=(w[i-16]+s0+w[i-7]+s1)|0;}
    var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
    for(i=0;i<64;i++){
      var S1=((e>>>6)|(e<<26))^((e>>>11)|(e<<21))^((e>>>25)|(e<<7)),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])|0;
      var S0=((a>>>2)|(a<<30))^((a>>>13)|(a<<19))^((a>>>22)|(a<<10)),mj=(a&b)^(a&c)^(b&c),t2=(S0+mj)|0;
      h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;}
    H[0]=(H[0]+a)|0;H[1]=(H[1]+b)|0;H[2]=(H[2]+c)|0;H[3]=(H[3]+d)|0;H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+h)|0;}
  var out='';for(j=0;j<8;j++)out+=('00000000'+(H[j]>>>0).toString(16)).slice(-8);return out;}
function hashCred(email,pw){var x=String(email).trim().toLowerCase()+'|'+pw+'|iqra-admin-v1';for(var i=0;i<3000;i++)x=sha256(x);return x;}

/* ---------- storage ---------- */
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function lsDel(k){try{localStorage.removeItem(k);}catch(e){}}
function empty(){return{u:0,text:{},books:[],addWords:{},quotes:[],admins:[],qpatch:{},qdel:{},wpatch:{},theme:{},rules:{},ann:{},cert:{},mcred:{},vf:{}};}
function norm(o){var e=empty();o=o||{};for(var k in e)if(o[k]!=null)e[k]=o[k];return e;}
var baked=null;try{var bn=document.getElementById('adm-baked');if(bn)baked=norm(JSON.parse(bn.textContent));}catch(e){}
var ST=(function(){var l=null;try{var r=lsGet(LS);if(r)l=norm(JSON.parse(r));}catch(e){}
  if(l&&(!baked||l.u>=baked.u))return l;return baked||empty();})();
function save(){ST.u=Date.now();lsSet(LS,JSON.stringify(ST));queueSync();}
/* both master accounts share one copy of the admin data (adminshared/main). Runs only when a master is the app's own signed-in user,
   so a learner's phone in "admin pass" mode never receives it. Three-way merge: additions and deletions from both phones are kept. */
var BK='iqra.admin.base.v1',syncT=0,syncing=false,again=false,told=false;
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function plain(o){return !!o&&typeof o==='object'&&!Array.isArray(o);}
function byId(a){var o={};a.forEach(function(x){o['#'+((x&&(x.id||x.e))||JSON.stringify(x))]=x;});return o;}
function merge3(b,l,r,lNew){
  if(same(l,r))return l;if(b!==undefined&&same(l,b))return r;if(b!==undefined&&same(r,b))return l;
  if(Array.isArray(l)&&Array.isArray(r)){var m=merge3(Array.isArray(b)?byId(b):undefined,byId(l),byId(r),lNew);return Object.keys(m).map(function(k){return m[k];});}
  if(plain(l)&&plain(r)){var o={};Object.keys(Object.assign({},l,r)).forEach(function(k){var v=merge3(plain(b)?b[k]:undefined,l[k],r[k],lNew);if(v!==undefined)o[k]=v;});return o;}
  if(l===undefined)return r;if(r===undefined)return l;return lNew?l:r;}
window.__IQMERGE=merge3;
function queueSync(){clearTimeout(syncT);syncT=setTimeout(sync,2500);}
function sync(){if(syncing){again=true;return;}syncing=true;
  var V='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
  Promise.all([import(V+'app.js'),import(V+'auth.js'),import(V+'firestore.js')]).then(function(a){
    var app=a[0].getApps().filter(function(p){return p.name==='[DEFAULT]';})[0];if(!app)return;
    var u=a[1].getAuth(app).currentUser,fs=a[2];
    if(!u||!u.emailVerified||!MASTERS.some(function(m){return m.e===String(u.email).toLowerCase();}))return;
    var db=fs.getFirestore(app),ref=fs.doc(db,'adminshared','main'),sent,out;
    return fs.runTransaction(db,function(tx){return tx.get(ref).then(function(s){
      var r=s.exists()?norm(JSON.parse(s.data().json)):null,base=null;sent=norm(JSON.parse(JSON.stringify(ST)));
      try{if(lsGet(LS))base=JSON.parse(lsGet(BK));}catch(e){}
      out=r?merge3(base||undefined,sent,r,(sent.u||0)>=(r.u||0)):sent;out.u=Math.max(sent.u||0,(r&&r.u)||0);
      var j=JSON.stringify(out);if(j.length>300000)throw{code:'too-large'};
      if(!r||!same(out,r))tx.set(ref,{json:j,at:Date.now(),by:u.email});});}).then(function(){
        var fin=merge3(sent,JSON.parse(JSON.stringify(ST)),out,false);Object.assign(ST,norm(fin));var j=JSON.stringify(ST);lsSet(LS,j);
        if(lsGet(LS)===j)lsSet(BK,JSON.stringify(out));});
  }).catch(function(e){if(!told&&e&&e.code&&e.code!=='unavailable'){told=true;try{console.warn('admin sync',e.code);var n=document.createElement('div');n.textContent='Admin data sync failed ('+e.code+')';n.style.cssText='position:fixed;left:12px;right:12px;bottom:90px;z-index:2147483200;background:#3b0d1c;color:#fff;padding:12px;border-radius:14px;text-align:center';document.body.appendChild(n);setTimeout(function(){n.remove();},5000);}catch(_){}}})
  .then(function(){syncing=false;if(again){again=false;queueSync();}});}
setTimeout(sync,8000);document.addEventListener('visibilitychange',function(){if(!document.hidden)queueSync();});
/* master logins: the two built-in ones, unless the master changed them in Settings */
function masters(){var o=ST.mcred||{};return MASTERS.map(function(m){var c=o[m.id];return c&&c.e&&c.h?{id:m.id,e:c.e,h:c.h}:m;});}
function masterByEmail(e){return masters().filter(function(m){return m.e===e;})[0]||null;}

/* ---------- session ---------- */
var ALLP={text:1,progress:1,add:1,unlock:1,cert:1,design:1};
var SESSION=null;
try{var sr=lsGet(SS);if(sr){var so=JSON.parse(sr);
  if(so&&so.role==='master'&&false)SESSION={e:so.e,role:'master',perms:ALLP};
  else if(so&&so.role==='admin'){var ad=ST.admins.filter(function(a){return a.e===so.e;})[0];if(ad)SESSION={e:ad.e,role:'admin',perms:ad.perms||{}};}}}catch(e){}
var EDITING=false,EDITMODE='text';
function can(p){return !!(SESSION&&SESSION.perms&&SESSION.perms[p]);}
/* admin progress edits only live while signed in: originals are logged, then restored on sign-out */
var PK='iqra.admin.prog';
function pLog(){try{var r=lsGet(PK);return r?JSON.parse(r):{};}catch(e){return {};}}
function pNote(id,kind,key,orig){var L=pLog();var b=L[id]=L[id]||{w:{},n:{}};var s=b[kind];if(!(key in s)){s[key]=orig===undefined?null:orig;lsSet(PK,JSON.stringify(L));}}
function pRestore(P){try{var L=pLog();for(var id in L){var F=P.f&&P.f[id];if(!F)continue;
  [['w','w'],['n','notes']].forEach(function(m){var s=L[id][m[0]],t=F[m[1]];if(!t)return;for(var k in s){if(s[k]==null)delete t[k];else t[k]=s[k];}});}
  lsDel(PK);return true;}catch(e){return false;}}
if(!SESSION&&lsGet(PK)){try{var rk='shobdo.v3',rr=lsGet(rk);if(rr){var rp=JSON.parse(rr);if(pRestore(rp))lsSet(rk,JSON.stringify(rp));}else lsDel(PK);}catch(e){}}

/* ---------- hooks used by the app ---------- */
function mkWord(sp,i){
  var w=String(sp.w||'').trim(),ex=(sp.x||[]).filter(Boolean).map(function(sen){
    if(typeof sen==='object')return sen;
    sen=String(sen);var at=w?sen.toLowerCase().indexOf(w.toLowerCase()):-1;
    if(at<0)return{s:[['t',sen]],n:0,l:0};
    return{s:[['t',sen.slice(0,at)],['h',sen.slice(at,at+w.length)],['t',sen.slice(at+w.length)]],n:1,l:0};});
  return{i:i,w:w.toUpperCase(),p:sp.p||'',t:sp.t||'n',d:sp.d||'',b:sp.b||'',x:ex,o:[],ws:[]};}
function patchWord(o,pt){if(!pt)return;if(pt.w!=null)o.w=String(pt.w).toUpperCase();['p','t','d','b'].forEach(function(k){if(pt[k]!=null)o[k]=pt[k];});if(pt.x)o.x=pt.x;}
var IQADM=window.IQADM={
   grant:function(e){SESSION={e:e,role:'master',perms:ALLP,cloud:1};queueSync();},
   revoke:function(){if(SESSION&&SESSION.cloud)SESSION=null;},
  unlocked:function(){return can('unlock');},
  isMaster:function(){return !!(SESSION&&SESSION.role==='master');},
  isAdminEmail:function(e){e=String(e||'').trim().toLowerCase();if(!e)return false;try{if(masters().some(function(m){return String(m.e||'').toLowerCase()===e;}))return true;return (ST.admins||[]).some(function(a){return String(a.e||'').toLowerCase()===e;});}catch(x){return false;}},
  vf:function(){return ST.vf||(ST.vf={});},vfSave:function(v){ST.vf=v;save();},bakeJSON:function(){return JSON.stringify(ST);},
  extendFolders:function(F){
    try{
      for(var id in ST.addWords){var f=F.filter(function(x){return x.id===id&&!x.custom;})[0];if(!f)continue;
        ST.addWords[id].forEach(function(sp){f.words.push(mkWord(sp,f.words.length));});}
      ST.books.forEach(function(bk){var o={id:bk.id,name:bk.name,words:[],quizzes:[],rel:{},added:true};
        (bk.words||[]).forEach(function(sp){o.words.push(mkWord(sp,o.words.length));});F.push(o);});
      for(var fid in ST.wpatch){var ff=F.filter(function(x){return x.id===fid;})[0];if(!ff)continue;
        for(var ix in ST.wpatch[fid]){if(ff.words[ix])patchWord(ff.words[ix],ST.wpatch[fid][ix]);}}
    }catch(e){console.warn('admin extendFolders',e);}},
  extendQuotes:function(MK,MQ){
    try{
      MK.forEach(function(o,i){o._k='k'+i;});MQ.forEach(function(o,i){o._k='q'+i;});
      ST.quotes.forEach(function(q,i){
        MQ.push({q:1,a:q.a||'',k:q.k||'',e:q.e,r:q.r||'',pl:q.pl||'Motivation',s:'\u201c',h:(i*61+200)%360,_k:'c'+i,_c:i});});
      [MK,MQ].forEach(function(arr){for(var i=arr.length-1;i>=0;i--){var o=arr[i],pt=ST.qpatch[o._k];
        if(pt)for(var f in pt)o[f]=pt[f];
        if(ST.qdel[o._k])arr.splice(i,1);}});
    }catch(e){console.warn('quotes',e);}},
  applyRules:function(rule){IQADM._rule=rule;try{for(var k in ST.rules)if(ST.rules[k]!=null&&ST.rules[k]!=='')rule[k]=+ST.rules[k];}catch(e){}}
};

/* ---------- text replacement (applies to every visitor) ---------- */
var shown=new WeakMap(),busy=false;
function skipNode(n){var p=n.parentElement;if(!p)return true;var t=p.tagName;if(t==='SCRIPT'||t==='STYLE'||t==='TEXTAREA'||t==='NOSCRIPT'||t==='TITLE')return true;return !!p.closest('.adm-ui');}
function applyNode(n){
  var v=n.nodeValue;if(!v)return;var t=v.trim();if(!t)return;
  var rec=shown.get(n);
  if(rec){
    if(t===rec.shown){var want=ST.text[rec.o];var tgt=want===undefined?rec.o:want;if(tgt!==t){n.nodeValue=v.replace(t,function(){return tgt;});rec.shown=tgt;if(want===undefined)shown.delete(n);}return;}
    shown.delete(n);
  }
  var rep=ST.text[t];
  if(rep!==undefined&&rep!==t){if(skipNode(n))return;n.nodeValue=v.replace(t,function(){return rep;});shown.set(n,{o:t,shown:rep});}
}
function walk(root){
  if(!root||(!hasText()&&!anyShown))return;
  if(root.nodeType===3){applyNode(root);return;}
  var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
  while((n=tw.nextNode()))list.push(n);list.forEach(applyNode);
}
var anyShown=false;function hasText(){for(var k in ST.text)return true;return false;}
var mo=new MutationObserver(function(recs){
  if(busy)return;busy=true;
  try{recs.forEach(function(r){
    if(r.type==='characterData')applyNode(r.target);
    else r.addedNodes.forEach(function(n){if(n.nodeType===3)applyNode(n);else if(n.nodeType===1&&!(n.classList&&n.classList.contains('adm-ui')))walk(n);});});
    if(EDITING)decorate();slotCheck();
  }catch(e){console.warn(e);}
  mo.takeRecords();busy=false;});
mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
function rewalk(){busy=true;anyShown=true;walk(document.body);mo.takeRecords();busy=false;}
document.addEventListener('DOMContentLoaded',function(){if(hasText())rewalk();slotCheck();});

/* ---------- tiny DOM helper ---------- */
function H(tag,attrs){var e=document.createElement(tag);attrs=attrs||{};
  for(var k in attrs){var v=attrs[k];if(v==null||v===false)continue;
    if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}
  for(var i=2;i<arguments.length;i++){var c=arguments[i];(Array.isArray(c)?c:[c]).forEach(function(x){if(x==null||x===false)return;e.append(x.nodeType?x:document.createTextNode(x));});}
  return e;}
var IC={
  key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M10.8 12.2 20 3M16 7l3 3M14 9l2 2"/></svg>',
  pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  bars:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 20V10M12 20V4M19 20v-7"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  hand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5a1.5 1.5 0 0 1 3 0v5m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4 14.5a1.5 1.5 0 0 1 2.5-1.6L9 16"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 4.6 3.2 8 8 9 4.8-1 8-4.4 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>'
};
function ic(n){return H('span',{class:'adm-ic',html:IC[n]});}
function toast(msg){var t=H('div',{class:'adm-ui adm-toast'},msg);document.body.append(t);setTimeout(function(){t.classList.add('out');},2300);setTimeout(function(){t.remove();},2700);}

/* ---------- styles ---------- */
var css=''+
'.adm-ui,.adm-ui *{box-sizing:border-box}'+
'.adm-ui{font:500 14px/1.45 var(--f-ui,system-ui,sans-serif);color:var(--ink,#111A36)}'+
'.adm-ic{display:inline-flex;width:1.15em;height:1.15em;flex:none}.adm-ic svg{width:100%;height:100%}'+
'.adm-slot{margin:0 14px 18px;display:flex;flex-direction:column;gap:8px;align-items:center}'+
'.adm-mini{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:99px;border:1px solid transparent;background:none;color:var(--ink-3,#76809F);font:600 10px/1 var(--f-ui,sans-serif);letter-spacing:.06em;text-transform:uppercase;opacity:.65;cursor:pointer}'+
'.adm-mini:hover{opacity:1;border-color:var(--line,#DCE1EF)}.adm-mini .adm-ic{width:12px;height:12px}'+
'.adm-who{width:100%;border:1px solid var(--line,#DCE1EF);background:var(--surface-2,#E9EDF7);border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}'+
'.adm-who-t{display:flex;align-items:center;gap:8px}.adm-who-t .adm-ic{color:var(--good,#0E8F63);width:18px;height:18px}'+
'.adm-who-t b{display:block;font:700 13px/1.2 var(--f-display,sans-serif)}.adm-who-t small{display:block;font-size:11px;color:var(--ink-3,#76809F);overflow-wrap:anywhere}'+
'.adm-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:8px 14px;border-radius:12px;border:1px solid var(--line,#DCE1EF);background:var(--surface,#fff);color:var(--ink,#111A36);font:600 14px/1 var(--f-ui,sans-serif);cursor:pointer}'+
'.adm-btn:hover{border-color:var(--brand,#2338C9)}.adm-btn.primary{background:var(--brand,#2338C9);border-color:var(--brand,#2338C9);color:var(--brand-ink,#fff)}'+
'.adm-btn.danger{color:var(--bad,#D0304B)}.adm-btn.sm{min-height:32px;padding:5px 10px;font-size:12.5px;border-radius:10px}.adm-btn.wide{width:100%}'+
'.adm-btn.on{background:var(--brand-soft,#E2E7FF);border-color:var(--brand,#2338C9);color:var(--brand,#2338C9)}'+
'.adm-link{background:none;border:0;color:var(--ink-3,#76809F);font:500 11.5px/1 var(--f-ui,sans-serif);text-decoration:underline;cursor:pointer;padding:2px}'+
'.adm-ov{position:fixed;inset:0;z-index:300;background:rgba(8,12,28,.55);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:14px;overflow:auto}'+
'.adm-card{width:min(440px,100%);max-height:calc(100vh - 28px);overflow:auto;background:var(--surface,#fff);border:1px solid var(--line,#DCE1EF);border-radius:22px;box-shadow:0 30px 80px -20px rgba(0,0,0,.55);padding:18px;display:flex;flex-direction:column;gap:12px}'+
'.adm-card.big{width:min(640px,100%)}.adm-h{display:flex;align-items:center;gap:10px}.adm-h b{flex:1;font:700 1.15rem/1.2 var(--f-display,sans-serif)}'+
'.adm-h .adm-ic.lg{width:26px;height:26px;color:var(--brand,#2338C9)}.adm-x{width:34px;height:34px;border-radius:11px;border:0;background:var(--surface-2,#E9EDF7);color:var(--ink-2,#47537A);display:grid;place-items:center;cursor:pointer}'+
'.adm-x .adm-ic{width:16px;height:16px}'+
'.adm-f{display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;color:var(--ink-2,#47537A);letter-spacing:.02em}'+
'.adm-f input,.adm-f textarea,.adm-f select,.adm-in{width:100%;font:500 15px/1.4 var(--f-ui,sans-serif);color:var(--ink,#111A36);background:var(--bg,#F3F5FB);border:1.5px solid var(--line,#DCE1EF);border-radius:12px;padding:10px 12px}'+
'.adm-f textarea{min-height:84px;resize:vertical}.adm-f input:focus,.adm-f textarea:focus,.adm-f select:focus{outline:none;border-color:var(--brand,#2338C9)}'+
'.adm-f small{font-weight:500;color:var(--ink-3,#76809F);font-size:11.5px;letter-spacing:0}'+
'.adm-pw{position:relative}.adm-pw button{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:34px;height:34px;border:0;background:none;color:var(--ink-3,#76809F);cursor:pointer}'+
'.adm-pw input{padding-right:44px}'+
'.adm-err{min-height:18px;color:var(--bad,#D0304B);font-weight:600;font-size:13px}'+
'.adm-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.adm-row.sp{justify-content:space-between}'+
'.adm-g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:480px){.adm-g2{grid-template-columns:1fr}}'+
'.adm-note{font-size:12.5px;color:var(--ink-2,#47537A);background:var(--amber-soft,#FFF0C7);border-radius:12px;padding:9px 12px}'+
'.adm-note.good{background:var(--good-soft,#D7F4E8);color:var(--good-ink,#065339)}'+
'.adm-sec{font:700 11px/1 var(--f-ui,sans-serif);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3,#76809F);margin-top:4px}'+
'.adm-list{display:flex;flex-direction:column;gap:6px}.adm-item{display:flex;gap:10px;align-items:center;justify-content:space-between;border:1px solid var(--line,#DCE1EF);border-radius:12px;padding:8px 10px;background:var(--surface-2,#E9EDF7)}'+
'.adm-item>div{min-width:0;flex:1;overflow-wrap:anywhere;font-size:13px}.adm-item small{display:block;color:var(--ink-3,#76809F)}'+
'.adm-tabs{display:flex;gap:6px;flex-wrap:wrap}'+
'.adm-bar{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:250;width:max-content;max-width:calc(100vw - 16px);display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center;padding:7px;border-radius:20px;background:var(--surface,#fff);border:1px solid var(--brand-line,#BFC8FA);box-shadow:0 18px 50px -12px rgba(0,0,0,.45)}'+
'.adm-bar .adm-btn{min-height:38px;padding:7px 11px;font-size:13px}.adm-bar .tag{font:700 10px/1 var(--f-ui,sans-serif);letter-spacing:.1em;text-transform:uppercase;color:var(--brand,#2338C9);padding:0 6px}'+
'.adm-seg{display:inline-flex;border:1px solid var(--line,#DCE1EF);border-radius:12px;overflow:hidden}.adm-seg button{border:0;background:var(--surface,#fff);padding:8px 11px;font:600 13px/1 var(--f-ui,sans-serif);color:var(--ink-2,#47537A);display:inline-flex;gap:6px;align-items:center;cursor:pointer;min-height:38px}'+
'.adm-seg button.on{background:var(--brand,#2338C9);color:var(--brand-ink,#fff)}'+
'.adm-fab{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:240;box-shadow:0 12px 30px -10px rgba(0,0,0,.45)}'+
'.adm-hl{position:fixed;z-index:200;pointer-events:none;border:2px solid var(--amber,#E89B00);background:color-mix(in srgb,var(--amber,#E89B00) 18%,transparent);border-radius:6px;display:none}'+
'.adm-hl i{position:absolute;right:-2px;top:-22px;background:var(--amber,#E89B00);color:#000;font:700 10px/1 var(--f-ui,sans-serif);padding:4px 6px;border-radius:6px 6px 0 0;font-style:normal;white-space:nowrap}'+
'html.adm-editing.adm-m-text body{padding-bottom:96px}'+
'html.adm-editing.adm-m-text #app *,html.adm-editing.adm-m-text .mpanel *{text-decoration:underline dotted color-mix(in srgb,var(--amber,#E89B00) 80%,transparent) 1px;text-underline-offset:3px}'+
'html.adm-editing.adm-m-text .adm-ui *,html.adm-editing.adm-m-text .adm-ui{text-decoration:none!important}'+
'html.adm-editing.adm-m-text body{cursor:text}'+
'.adm-banner{flex-basis:100%;text-align:center;font:600 12px/1.3 var(--f-ui,sans-serif);color:var(--ink-2,#47537A);padding:2px 6px 0}'+
'.adm-addcard{grid-column:1/-1;border:2px dashed var(--brand-line,#BFC8FA);background:var(--brand-soft,#E2E7FF);color:var(--brand,#2338C9);border-radius:22px;min-height:84px;display:flex;align-items:center;justify-content:center;gap:10px;font:700 15px/1.2 var(--f-ui,sans-serif);cursor:pointer;padding:14px}'+
'.adm-addcard .adm-ic{width:22px;height:22px}'+
'.adm-toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:400;background:var(--ink,#111A36);color:var(--bg,#fff);padding:10px 16px;border-radius:12px;box-shadow:0 14px 40px -10px rgba(0,0,0,.5);transition:opacity .35s;max-width:calc(100vw - 24px)}.adm-toast.out{opacity:0}'+
'.adm-prog{display:flex;flex-direction:column;gap:8px}.adm-set{border:1px solid var(--line,#DCE1EF);border-radius:14px;padding:10px 12px;background:var(--surface-2,#E9EDF7);display:flex;flex-direction:column;gap:6px}'+
'.adm-set-h{display:flex;align-items:center;gap:10px;justify-content:space-between}.adm-set-h b{font:700 14px/1.2 var(--f-display,sans-serif)}.adm-pct{font:700 13px/1 var(--f-ui,sans-serif);color:var(--brand,#2338C9);min-width:42px;text-align:right}'+
'.adm-set input[type=range]{width:100%;accent-color:var(--brand,#2338C9)}'+
'.adm-wl{display:flex;flex-direction:column;gap:5px;margin-top:4px}.adm-wr{display:flex;align-items:center;gap:8px;justify-content:space-between;font-size:13px;border-top:1px dashed var(--line,#DCE1EF);padding-top:5px}'+
'.adm-lv{display:inline-flex;gap:3px}.adm-lv button{width:28px;height:28px;border-radius:8px;border:1px solid var(--line,#DCE1EF);background:var(--surface,#fff);color:var(--ink-2,#47537A);font:700 12px/1 var(--f-ui,sans-serif);cursor:pointer}'+
'.adm-lv button.on{background:var(--brand,#2338C9);border-color:var(--brand,#2338C9);color:var(--brand-ink,#fff)}'+
'.adm-ck{display:flex;gap:8px;align-items:center;font-size:13.5px;font-weight:600}.adm-ck input{width:18px;height:18px;accent-color:var(--brand,#2338C9)}'+
'@media(max-width:520px){.adm-bar .lbl{display:none}.adm-bar .adm-btn{padding:7px 10px}}';
document.head.append(H('style',{id:'adm-css'},css));

/* ---------- modal helper ---------- */
function modal(title,iconName,body,opts){
  opts=opts||{};var ov=H('div',{class:'adm-ui adm-ov',onmousedown:function(e){if(e.target===ov&&!opts.sticky)close();}});
  function close(){ov.remove();if(opts.onclose)opts.onclose();}
  var icn=ic(iconName||'gear');icn.classList.add('lg');
  var card=H('div',{class:'adm-card'+(opts.big?' big':''),role:'dialog','aria-label':title},
    H('div',{class:'adm-h'},icn,H('b',null,title),H('button',{class:'adm-x',type:'button','aria-label':'Close',onclick:close},ic('x'))),body);
  ov.append(card);document.body.append(ov);return{el:ov,card:card,close:close};}
function field(label,input,hint){return H('label',{class:'adm-f'},label,input,hint?H('small',null,hint):null);}

/* ---------- login ---------- */
function loginModal(){
  var em=H('input',{type:'email',name:'username',id:'adm-login-user',autocomplete:'username',placeholder:'Email',required:true,autocapitalize:'off',spellcheck:'false'});
  var pw=H('input',{type:'password',name:'password',id:'adm-login-pass',autocomplete:'current-password',placeholder:'Password',required:true});
  var eye=H('button',{type:'button','aria-label':'Show password',onclick:function(){pw.type=pw.type==='password'?'text':'password';}},ic('eye'));
  var err=H('div',{class:'adm-err',role:'alert'});
  var form=H('form',{class:'adm-f',style:'gap:12px',autocomplete:'on',onsubmit:function(ev){ev.preventDefault();attempt();}},
    H('div',{class:'adm-note'},'For helper admins. The two master accounts sign in with Google in the app.'),field('Email',em),field('Password',H('div',{class:'adm-pw'},pw,eye)),err,
    H('button',{class:'adm-btn primary wide',type:'submit'},ic('key'),'Sign in'));
  var m=modal('Admin sign in','shield',form);
  setTimeout(function(){em.focus();},50);
  function attempt(){
    var lk=0;try{lk=JSON.parse(lsGet(LK)||'{}');}catch(e){lk={};}
    if(lk.until&&Date.now()<lk.until){err.textContent='Too many attempts. Try again in '+Math.ceil((lk.until-Date.now())/1000)+'s.';return;}
    err.textContent='Checking\u2026';
    setTimeout(function(){
      var e=em.value.trim().toLowerCase(),hh=hashCred(e,pw.value),ok=null;
      var mm=masterByEmail(e);if(false)ok={e:e,role:'master',perms:ALLP};
      else{var ad=ST.admins.filter(function(a){return a.e===e&&a.h===hh;})[0];if(ad)ok={e:e,role:'admin',perms:ad.perms||{}};}
      if(!ok){lk.n=(lk.n||0)+1;if(lk.n>=5){lk={n:0,until:Date.now()+60000};}lsSet(LK,JSON.stringify(lk));
        err.textContent='These credentials are not authorized.';pw.value='';return;}
      lsDel(LK);SESSION=ok;lsSet(SS,JSON.stringify({e:ok.e,role:ok.role}));
      try{if(window.PasswordCredential&&navigator.credentials&&navigator.credentials.store)navigator.credentials.store(new PasswordCredential({id:ok.e,password:pw.value,name:'IQRA VOCAB admin'}));}catch(x){}
      m.close();
      toast(ok.role==='master'?'Welcome, Master Admin':'Signed in');refreshAll();
    },30);
  }
}
function logout(){SESSION=null;lsDel(SS);try{(IQADM._lo||[]).forEach(function(f){f();});}catch(e){}stopEditing();try{var A=window.__IQAPP;if(A&&A.P&&lsGet(PK)){pRestore(A.P);A.persist();}}catch(e){}refreshAll();toast('Signed out');}
function refreshAll(){slotRender();barRender();try{window.__IQAPP&&window.__IQAPP.render();}catch(e){}}

/* ---------- settings: change the master login ---------- */
function settingsModal(){
  if(!SESSION||SESSION.role!=='master'){toast('Only the master admin can open Settings');return;}
  var cur=masterByEmail(SESSION.e);if(!cur){toast('Please sign in again');return;}
  var em=H('input',{type:'email',name:'username',id:'adm-set-user',autocomplete:'username',value:cur.e,required:true,autocapitalize:'off',spellcheck:'false'});
  var op=H('input',{type:'password',name:'current-password',id:'adm-set-old',autocomplete:'current-password',placeholder:'Your password now',required:true});
  var np=H('input',{type:'password',name:'new-password',id:'adm-set-new',autocomplete:'new-password',placeholder:'New password (leave empty to keep it)'});
  var cp=H('input',{type:'password',name:'confirm-password',id:'adm-set-new2',autocomplete:'new-password',placeholder:'Type the new password again'});
  function eye(i){return H('button',{type:'button','aria-label':'Show password',onclick:function(){i.type=i.type==='password'?'text':'password';}},ic('eye'));}
  var err=H('div',{class:'adm-err',role:'alert'});
  var form=H('form',{class:'adm-f',style:'gap:12px',autocomplete:'on',onsubmit:function(ev){ev.preventDefault();apply();}},
    H('div',{class:'adm-note'},'This changes the master login you are signed in with. The other master login keeps working. The change is saved in this browser; to use it on every device, open Admin \u2192 Backup & publish and press \u201cDownload updated app\u201d.'),
    field('Email',em),field('Current password',H('div',{class:'adm-pw'},op,eye(op))),
    field('New password',H('div',{class:'adm-pw'},np,eye(np)),'At least 6 characters. Leave empty to keep the same password.'),
    field('Confirm new password',H('div',{class:'adm-pw'},cp,eye(cp))),err,
    H('button',{class:'adm-btn primary wide',type:'submit'},ic('check'),'Save master login'));
  var m=modal('Settings','gear',form);
  setTimeout(function(){op.focus();},50);
  function apply(){
    var ne=em.value.trim().toLowerCase(),o=op.value,n=np.value,c=cp.value;
    if(!/^\S+@\S+\.\S+$/.test(ne)){err.textContent='Enter a valid email address.';return;}
    if(n&&n.length<6){err.textContent='The new password needs at least 6 characters.';return;}
    if(n&&n!==c){err.textContent='The two new passwords do not match.';return;}
    err.textContent='Checking\u2026';
    setTimeout(function(){
      if(hashCred(cur.e,o)!==cur.h){err.textContent='Your current password is not correct.';op.value='';return;}
      var other=masters().filter(function(x){return x.id!==cur.id&&x.e===ne;})[0]||ST.admins.filter(function(a){return a.e===ne;})[0];
      if(other){err.textContent='That email is already used by another admin login.';return;}
      var pwd=n||o;
      ST.mcred=ST.mcred||{};ST.mcred[cur.id]={e:ne,h:hashCred(ne,pwd)};save();
      SESSION.e=ne;lsSet(SS,JSON.stringify({e:ne,role:'master'}));
      try{if(window.PasswordCredential&&navigator.credentials&&navigator.credentials.store)navigator.credentials.store(new PasswordCredential({id:ne,password:pwd,name:'IQRA VOCAB admin'}));}catch(x){}
      m.close();refreshAll();toast('Master login updated');
    },30);
  }
}

/* ---------- tidy master admin: icons, styles ---------- */
IC.users='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c.4-3.4 3-5.4 6.2-5.4s5.8 2 6.2 5.4"/><path d="M16 4.8a3.2 3.2 0 0 1 0 6.2M18.4 14.9c1.6.7 2.6 2.4 2.8 5.1"/></svg>';
IC.grid='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="2"/><rect x="13" y="13" width="7.5" height="7.5" rx="2"/></svg>';
IC.chat='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.5a7.5 7.5 0 0 1-10.9 6.7L4 20l1.7-4.7A7.5 7.5 0 1 1 20.5 11.5z"/><path d="M8.5 11.5h7M8.5 14.5h4"/></svg>';
IC.award='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5.5"/><path d="M8.7 13.6 7 21l5-2.6 5 2.6-1.7-7.4"/><path d="m12 6.4.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" stroke-width="1.4"/></svg>';
IC.book='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h7"/></svg>';
IC.quote='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17.5c-1.3-1-2-2.6-2-4.6C3 9.2 5.4 6.4 9 5.5l.7 1.6C7.8 7.9 6.9 9.3 6.8 11H9v6.5zM15 17.5c-1.3-1-2-2.6-2-4.6 0-3.7 2.4-6.5 6-7.4l.7 1.6c-1.9.8-2.8 2.2-2.9 3.9H19v6.5z"/></svg>';
IC.palette='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-1.2-1-1.5-1-2.7 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.7 17 3 12 3z"/><circle cx="7.8" cy="11" r="1.1"/><circle cx="10.6" cy="7.2" r="1.1"/><circle cx="15.4" cy="7.4" r="1.1"/></svg>';
IC.send='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 3-9.5 18-2.2-7.8L2 11z"/><path d="m21 3-11.7 10.2"/></svg>';
IC.cloud='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.5 4.5 0 0 1-.5 9z"/><path d="M12 12v5m0 0-2-2m2 2 2-2"/></svg>';
IC.flag='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4.5h11l-1.8 3.5 1.8 3.5H5"/></svg>';
IC.heart='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.4-9-9.3A4.9 4.9 0 0 1 12 7.2a4.9 4.9 0 0 1 9 3.5C19.5 15.6 12 20 12 20z"/></svg>';
IC.quiz='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M9.2 9.3a2.9 2.9 0 1 1 4 2.7c-.8.4-1.2.9-1.2 1.7"/><circle cx="12" cy="16.6" r=".6" fill="currentColor"/></svg>';
(function(){var st=H('style',{id:'adm-neat-css'},'.adm-dock{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.adm-tile{display:flex;flex-direction:column;align-items:flex-start;gap:9px;min-width:0;padding:11px 11px 10px;border-radius:16px;border:1px solid var(--line,#DCE1EF);background:var(--surface,#fff);color:var(--ink,#111A36);text-align:left;cursor:pointer;font:inherit;-webkit-tap-highlight-color:transparent;transition:border-color .2s,box-shadow .2s,transform .12s}\n.adm-tile:hover{border-color:#c8922a;box-shadow:0 10px 20px -14px rgba(176,138,62,.9)}.adm-tile:active{transform:scale(.97)}\n.adm-tile:focus-visible{outline:2px solid #c8922a;outline-offset:2px}\n.adm-tile-i{flex:none;width:34px;height:34px;border-radius:11px;display:grid;place-items:center;color:#3b2604;background:linear-gradient(145deg,#fbeab0,#e3bb55 55%,#c28a22);box-shadow:inset 0 1px 0 rgba(255,246,207,.8),0 6px 12px -8px rgba(120,80,0,.8)}\n.adm-tile-i .adm-ic{width:18px;height:18px}\n.adm-tile b{display:block;font:700 13.5px/1.2 var(--f-display,sans-serif);overflow-wrap:anywhere}\n.adm-tile small{display:block;margin-top:2px;font:500 11px/1.3 var(--f-ui,sans-serif);color:var(--ink-3,#76809F)}\n.adm-who .adm-dock{margin-top:2px}\n.adm-hub-sec{grid-column:1/-1;display:flex;align-items:center;gap:9px;margin:10px 2px 0;font:700 10.5px/1 var(--f-ui,sans-serif);letter-spacing:.13em;text-transform:uppercase;color:var(--ink-3,#76809F)}\n.adm-hub-sec:first-child{margin-top:0}\n.adm-hub-sec::before{content:"";flex:none;width:5px;height:5px;transform:rotate(45deg);background:#c8922a}\n.adm-hub-sec::after{content:"";flex:1;height:1px;background:var(--line,#DCE1EF)}\n.adm-ui .adm-hub .adm-hubb{padding:10px 11px}\n.adm-ui .adm-hub .adm-hubb .adm-ic{width:38px;height:38px;padding:9px}\n.adm-ui .adm-hub .adm-hubb>div{min-width:0}.adm-ui .adm-hub .adm-hubb small{overflow-wrap:anywhere}\n@media(prefers-reduced-motion:reduce){.adm-tile{transition:none}}');document.head.append(st);})();

/* master dock in the side menu: four clear buttons, everything else lives inside the Admin centre */
function dock(){
  function go(fn){return function(){try{window.__IQAPP&&window.__IQAPP.menuSet(false);}catch(e){}fn();};}
  function late(o,k,a){return function(){var x=window[o];if(x&&typeof x[k]==='function')return x[k].apply(x,a||[]);toast('This part is still loading. Try again in a moment.');};}
  function tile(i,t,sub,fn,cls){return H('button',{class:'adm-tile'+(cls?' '+cls:''),type:'button',onclick:go(fn)},H('span',{class:'adm-tile-i'},ic(i)),H('span',null,H('b',null,t),H('small',null,sub)));}
  return H('div',{class:'adm-dock'},
    tile('grid','Admin centre','All tools in one place',hubModal),
    tile('users','Admin access','Who signed in, unlock sets',late('IQUA','open')),
    tile('quiz','Quiz studio','Build quizzes, share links',late('IQQUIZ','open')),
    tile('chat','Support centre','Chats, blocks, people',late('IQSUP','master',['new'])));
}

/* ---------- side-menu slot ---------- */
function slotCheck(){
  var p=document.querySelector('.mdrawer .mpanel');
  if(!p||p.querySelector('.adm-slot'))return;
  var s=H('div',{class:'adm-ui adm-slot'});p.append(s);slotRender();secretArm(p);}
/* the Admin login is no longer shown: tap the menu title "IQRA VOCAB" 7 times, quickly, to open it */
function secretArm(p){var t=p.querySelector('.mtitle');if(!t||t.__iqSecret)return;t.__iqSecret=1;var n=0,t0=0;
  t.style.userSelect='none';t.style.webkitUserSelect='none';t.style.touchAction='manipulation';
  t.addEventListener('click',function(){var now=Date.now();if(now-t0>1800)n=0;t0=now;n++;
    if(n>=7){n=0;if(SESSION)return;try{window.__IQAPP&&window.__IQAPP.menuSet(false);}catch(e){}setTimeout(loginModal,120);}});}
function slotRender(){
  var s=document.querySelector('.adm-slot');if(!s)return;s.replaceChildren();
  if(!SESSION){return;}
  s.append(H('div',{class:'adm-who'},
    H('div',{class:'adm-who-t'},ic('shield'),H('div',null,H('b',null,SESSION.role==='master'?'Master admin':'Admin'),H('small',null,SESSION.e))),
    SESSION.role==='master'?null:H('button',{class:'adm-btn primary wide',type:'button',onclick:function(){try{window.__IQAPP&&window.__IQAPP.menuSet(false);}catch(e){}EDITING?stopEditing():startEditing();slotRender();}},
      ic(EDITING?'check':'pen'),EDITING?'Stop editing':'Edit'),
    SESSION.role==='master'?dock():null,
    H('button',{class:'adm-link',type:'button',onclick:logout},'Log out')));
}

/* ---------- editing mode ---------- */
var hl=null,bar=null,fab=null,banner=null;
function startEditing(){if(!SESSION)return;EDITING=true;EDITMODE='text';document.documentElement.classList.add('adm-editing');setMode('text');barRender();decorate();}
function stopEditing(){EDITING=false;document.documentElement.classList.remove('adm-editing','adm-m-text');if(hl)hl.style.display='none';barRender();document.querySelectorAll('.adm-addcard').forEach(function(x){x.remove();});slotRender();}
function setMode(m){EDITMODE=m;var d=document.documentElement.classList;d.toggle('adm-m-text',EDITING&&m==='text');barRender();if(hl)hl.style.display='none';}
var pnl=null;
function panelAway(e){if(pnl&&!(e.target.closest&&e.target.closest('.adm-mpanel,.adm-mfab')))panelClose();}
function panelClose(){if(pnl){pnl.remove();pnl=null;}document.removeEventListener('pointerdown',panelAway,true);}
function panelOpen(){
  var kids=[];
  function it(icn,label,sub,fn,cls){kids.push(H('button',{class:'adm-mi'+(cls?' '+cls:''),type:'button',onclick:function(){panelClose();fn();}},ic(icn),H('span',null,H('b',null,label),sub?H('small',null,sub):null)));}
  if(!EDITING)it('pen','Edit text','Tap any text in the app to change it',startEditing);
  else{it('check','Stop editing','Finish and return to the normal app',stopEditing,'on');
    it(EDITMODE==='text'?'hand':'pen',EDITMODE==='text'?'Use app':'Edit text',EDITMODE==='text'?'Move between screens':'Change words again',function(){setMode(EDITMODE==='text'?'use':'text');});}
  if(can('add'))it('plus','Add new','Books, words, quotes',addMenu);
  if(can('progress'))it('bars','Progress','Edit learner progress',progressModal);
  if(can('cert'))it('shield','Certificate','Certificate studio',certStudio);
  if(SESSION.role==='master')it('gear','Admin centre','Backup, text changes, admins',hubModal);
  if(SESSION&&SESSION.role==='master'){it('unlock','Unlock sets','Keep sets open on this device',unlockModal);it('gear','Login settings','Change the master email or password',settingsModal);
    if(window.IQSUP&&IQSUP.master)it('shield','Support centre','Chats, blocked list, people',function(){IQSUP.master('new');});}
  kids.push(H('div',{class:'adm-mp-sep'}));
  it('x','Log out',SESSION?SESSION.e:'',logout,'danger');
  pnl=H('div',{class:'adm-ui adm-mpanel',role:'dialog','aria-label':'Settings'},H('div',{class:'adm-mp-h'},'Settings'),kids);
  document.body.append(pnl);document.addEventListener('pointerdown',panelAway,true);}
function masterFab(){
  fab=H('button',{class:'adm-ui adm-btn primary adm-fab adm-mfab',type:'button','aria-label':'Settings','aria-haspopup':'dialog',onclick:function(){if(pnl)panelClose();else panelOpen();}},ic('gear'),H('span',{class:'lbl'},'Settings'));document.body.append(fab);
  if(EDITING){banner=H('div',{class:'adm-ui adm-mban'},EDITMODE==='text'?'Tap any text to change it \u00b7 open Settings \u2192 \u201cUse app\u201d to move between screens':'You can move around now \u00b7 open Settings \u2192 \u201cEdit text\u201d to change words again');document.body.append(banner);}}
function barRender(){panelClose();
  if(bar){bar.remove();bar=null;}if(fab){fab.remove();fab=null;}if(banner){banner.remove();banner=null;}
  if(!SESSION)return;
  if(!EDITING){if(SESSION.role==='master')return;fab=H('button',{class:'adm-ui adm-btn primary adm-fab',type:'button',onclick:startEditing,'aria-label':'Edit this app'},ic('pen'),'Edit');document.body.append(fab);return;}
  var seg=H('div',{class:'adm-seg'},
    H('button',{type:'button',class:EDITMODE==='text'?'on':'',onclick:function(){setMode('text');}},ic('pen'),H('span',{class:'lbl'},'Edit text')),
    H('button',{type:'button',class:EDITMODE==='use'?'on':'',onclick:function(){setMode('use');}},ic('hand'),H('span',{class:'lbl'},'Use app')));
  bar=H('div',{class:'adm-ui adm-bar'},H('span',{class:'tag'},'Admin'),seg,
    can('add')?H('button',{class:'adm-btn',type:'button',onclick:addMenu},ic('plus'),H('span',{class:'lbl'},'Add new')):null,
    can('progress')?H('button',{class:'adm-btn',type:'button',onclick:progressModal},ic('bars'),H('span',{class:'lbl'},'Progress')):null,
    can('cert')?H('button',{class:'adm-btn',type:'button',onclick:certStudio},ic('shield'),H('span',{class:'lbl'},'Certificate')):null,
    SESSION.role==='master'?H('button',{class:'adm-btn',type:'button',onclick:hubModal},ic('gear'),H('span',{class:'lbl'},'Admin')):null,
    H('button',{class:'adm-btn primary',type:'button',onclick:stopEditing},ic('check'),H('span',{class:'lbl'},'Done')));
  bar.append(H('div',{class:'adm-banner'},EDITMODE==='text'?'Tap any text to change it \u00b7 press \u201cUse app\u201d to move between screens':'You can move around the app now \u00b7 press \u201cEdit text\u201d to change words again'));
  document.body.append(bar);
}
/* the "+ add new book" card on the home screen */
function decorate(){
  if(!EDITING||!can('add'))return;
  var f=document.querySelector('.folders');if(!f||f.querySelector('.adm-addcard'))return;
  f.append(H('button',{class:'adm-ui adm-addcard',type:'button',onclick:function(){wordsModal({newBook:true});}},ic('plus'),'Add a new vocabulary book'));
}
/* pick the text under the pointer */
function textAt(x,y){
  var r=null;
  try{if(document.caretRangeFromPoint)r=document.caretRangeFromPoint(x,y);else if(document.caretPositionFromPoint){var p=document.caretPositionFromPoint(x,y);if(p){r=document.createRange();r.setStart(p.offsetNode,p.offset);}}}catch(e){}
  if(!r||r.startContainer.nodeType!==3)return null;
  var n=r.startContainer;if(!n.nodeValue.trim()||skipNode(n))return null;
  var rg=document.createRange();rg.selectNodeContents(n);var rs=rg.getClientRects(),hit=false;
  for(var i=0;i<rs.length;i++){var b=rs[i];if(x>=b.left-3&&x<=b.right+3&&y>=b.top-3&&y<=b.bottom+3){hit=true;break;}}
  if(!hit)return null;return{n:n,box:rg.getBoundingClientRect()};}
function onBlock(e){
  if(!EDITING||EDITMODE!=='text')return;
  var t=e.target;if(t&&t.closest&&t.closest('.adm-ui'))return;
  if(e.type==='touchstart'||e.type==='touchend'||e.type==='touchmove'){e.stopImmediatePropagation();return;}
  e.stopImmediatePropagation();e.preventDefault();
  if(e.type==='click'){var h=textAt(e.clientX,e.clientY);
    if(h&&can('add')&&h.n.parentElement&&h.n.parentElement.closest('.mkcard,.mkmini')){var qo=quoteFromEl(h.n.parentElement);if(qo){quoteEditor(qo);return;}}
    if(h&&can('text'))editText(h.n);else if(h)toast('You do not have permission to edit text');}
}
['click','mousedown','mouseup','pointerdown','pointerup','dblclick','touchstart','touchend','submit','keydown'].forEach(function(t){
  window.addEventListener(t,function(e){if(t==='keydown'){if(!(EDITING&&EDITMODE==='text'))return;if(e.target.closest&&e.target.closest('.adm-ui'))return;if(e.key==='Enter'||e.key===' '){e.stopImmediatePropagation();e.preventDefault();}return;}onBlock(e);},true);});
var raf=0;
window.addEventListener('mousemove',function(e){
  if(!EDITING||EDITMODE!=='text')return;if(raf)return;
  raf=requestAnimationFrame(function(){raf=0;
    if(!hl){hl=H('div',{class:'adm-ui adm-hl'},H('i',null,'Tap to edit'));document.body.append(hl);}
    if(e.target.closest&&e.target.closest('.adm-ui')){hl.style.display='none';return;}
    var h=textAt(e.clientX,e.clientY);
    if(!h){hl.style.display='none';return;}
    var b=h.box;hl.style.cssText='display:block;left:'+(b.left-3)+'px;top:'+(b.top-2)+'px;width:'+(b.width+6)+'px;height:'+(b.height+4)+'px';});},{passive:true});

function editText(n){
  var rec=shown.get(n),cur=n.nodeValue.trim(),orig=rec?rec.o:cur;
  var ta=H('textarea',{rows:Math.min(8,Math.max(3,Math.ceil(cur.length/40))),spellcheck:'true'});ta.value=cur;
  var info=orig!==cur?H('div',{class:'adm-note'},'Original text: ',H('b',null,orig)):null;
  var every=H('small',null,'This change applies everywhere this exact text appears in the app.');
  var m=modal('Edit text','pen',H('div',{class:'adm-f',style:'gap:10px'},info,ta,every,
    H('div',{class:'adm-row'},H('button',{class:'adm-btn sm',type:'button',onclick:function(){ST.text[orig]='\u200b';save();rewalk();m.close();toast('Hidden \u2014 restore it from Admin \u2192 text changes');}},'Hide this text')),
    H('div',{class:'adm-row sp'},
      orig!==cur||ST.text[orig]!==undefined?H('button',{class:'adm-btn danger',type:'button',onclick:function(){delete ST.text[orig];save();rewalk();m.close();toast('Original text restored');}},'Restore original'):H('span'),
      H('div',{class:'adm-row'},H('button',{class:'adm-btn',type:'button',onclick:function(){m.close();}},'Cancel'),
        H('button',{class:'adm-btn primary',type:'button',onclick:doSave},ic('check'),'Save')))));
  setTimeout(function(){ta.focus();ta.select();},50);
  function doSave(){var v=ta.value.trim();if(!v){toast('Text cannot be empty');return;}
    if(v===orig)delete ST.text[orig];else ST.text[orig]=v;save();rewalk();m.close();toast('Saved');}
}

/* ---------- add menu ---------- */
function addMenu(){
  var m=modal('Add new','plus',H('div',{class:'adm-list'},
    H('button',{class:'adm-btn wide',type:'button',style:'justify-content:flex-start',onclick:function(){m.close();quoteEditor(null);}},ic('plus'),'Motivational quote / key'),
    H('button',{class:'adm-btn wide',type:'button',style:'justify-content:flex-start',onclick:function(){m.close();wordsModal({});}},ic('plus'),'Vocabulary words to a book'),
    H('button',{class:'adm-btn wide',type:'button',style:'justify-content:flex-start',onclick:function(){m.close();wordsModal({newBook:true});}},ic('plus'),'A brand new vocabulary book'),
    H('p',{class:'adm-note'},'To change existing words, quotes or labels, use \u201cEdit text\u201d and tap on them.')));
}

/* ---------- quotes ---------- */
function quoteModal(edit){
  var q=edit!=null?ST.quotes[edit]:{};
  var e=H('textarea',{placeholder:'e.g. \u201cThe secret of getting ahead is getting started.\u201d'});e.value=q.e||'';
  var r=H('input',{type:'text',placeholder:'e.g. \u2014 Mark Twain'});r.value=q.r||'';
  var a=H('textarea',{placeholder:'Optional Arabic text',dir:'rtl',style:'font-size:20px'});a.value=q.a||'';
  var k=H('input',{type:'text',placeholder:'Optional one-line key point'});k.value=q.k||'';
  var list=H('div',{class:'adm-list'});
  function drawList(){list.replaceChildren();if(!ST.quotes.length){list.append(H('small',{style:'color:var(--ink-3)'},'No quotes added by you yet.'));return;}
    ST.quotes.forEach(function(x,i){list.append(H('div',{class:'adm-item'},H('div',null,x.e,H('small',null,x.r||'')),
      H('button',{class:'adm-btn sm',type:'button',onclick:function(){m.close();quoteModal(i);}},'Edit'),
      H('button',{class:'adm-btn sm danger',type:'button',onclick:function(){if(confirm('Delete this quote?')){ST.quotes.splice(i,1);save();drawList();toast('Deleted \u2014 refresh to see it gone');}}},'Delete')));});}
  var body=H('div',{class:'adm-f',style:'gap:10px'},field('Quote',e),field('Who said it / reference',r),field('Arabic (optional)',a),field('Key point (optional)',k),
    H('button',{class:'adm-btn primary wide',type:'button',onclick:function(){
      if(!e.value.trim()){toast('Please write the quote first');return;}
      var o={e:e.value.trim(),r:r.value.trim(),a:a.value.trim(),k:k.value.trim()};
      if(edit!=null)ST.quotes[edit]=o;else ST.quotes.push(o);save();m.close();toast('Quote saved \u2014 it will appear in the motivation cards');
    }},ic('check'),edit!=null?'Save changes':'Add this quote'),
    H('div',{class:'adm-sec'},'Quotes you added'),list);
  var m=modal(edit!=null?'Edit quote':'New motivational quote','plus',body);drawList();
}

/* ---------- words / books ---------- */
var POS=[['n','Noun'],['v','Verb'],['adj','Adjective'],['adv','Adverb'],['prep','Preposition']];
function allBooks(){var A=window.__IQAPP;return A?A.FOLDERS:[];}
function wordsModal(o){
  var A=window.__IQAPP;if(!A){toast('The app is still loading');return;}
  var books=A.FOLDERS.map(function(f,i){return{f:f,i:i};}).filter(function(x){return !x.f.custom;});
  var sel=H('select');books.forEach(function(x){sel.append(H('option',{value:x.f.id},x.f.name+' ('+x.f.words.length+' words)'));});
  var nb=H('option',{value:'__new'},'\u2795 New book\u2026');sel.append(nb);
  var nameIn=H('input',{type:'text',placeholder:'Name of the new book'});
  var nameF=field('New book name',nameIn);
  function syncName(){nameF.style.display=sel.value==='__new'?'':'none';}
  sel.addEventListener('change',syncName);
  if(o.newBook)sel.value='__new';else{var cur=A.FOLDERS[A.CUR];if(cur&&!cur.custom)sel.value=cur.id;}syncName();
  var w=H('input',{type:'text',placeholder:'Word',autocapitalize:'off'}),p=H('input',{type:'text',placeholder:'How to say it, e.g. mil YOO'});
  var t=H('select');POS.forEach(function(x){t.append(H('option',{value:x[0]},x[1]));});
  var d=H('input',{type:'text',placeholder:'Meaning in English'}),b=H('input',{type:'text',placeholder:'\u09AC\u09BE\u0982\u09B2\u09BE \u0985\u09B0\u09CD\u09A5'});
  var x1=H('textarea',{placeholder:'Example sentence containing the word',style:'min-height:60px'}),x2=H('textarea',{placeholder:'Second example sentence (optional)',style:'min-height:60px'});
  var cnt=H('div',{class:'adm-note good',style:'display:none'});
  var bulk=H('textarea',{placeholder:'one word per line:\nword | pronunciation | n | English meaning | \u09AC\u09BE\u0982\u09B2\u09BE | example sentence',style:'min-height:120px;font-size:13px'});
  var pending=[];
  function target(){
    if(sel.value==='__new'){var nm=nameIn.value.trim();if(!nm){toast('Please name the new book first');nameIn.focus();return null;}return{newName:nm};}
    return{id:sel.value};}
  function commit(list){
    var tg=target();if(!tg||!list.length)return false;
    if(tg.newName){var id='custom-'+Date.now().toString(36);ST.books.push({id:id,name:tg.newName,words:list});}
    else{
      var bk=ST.books.filter(function(x){return x.id===tg.id;})[0];
      if(bk)bk.words=(bk.words||[]).concat(list);else{ST.addWords[tg.id]=(ST.addWords[tg.id]||[]).concat(list);}
    }
    save();return true;}
  function done(n){m.close();var go=confirm(n+' word'+(n>1?'s':'')+' saved.\n\nThe page must reload once to show the new words. Reload now?');if(go)location.reload();else toast('Saved \u2014 reload the page to see them');}
  function single(){
    if(!w.value.trim()||!d.value.trim()){toast('Word and meaning are needed');return null;}
    return{w:w.value.trim(),p:p.value.trim(),t:t.value,d:d.value.trim(),b:b.value.trim(),x:[x1.value.trim(),x2.value.trim()].filter(Boolean)};}
  var body=H('div',{class:'adm-f',style:'gap:10px'},
    field('Book',sel),nameF,
    H('div',{class:'adm-sec'},'One word'),
    H('div',{class:'adm-g2'},field('Word',w),field('Pronunciation',p)),
    H('div',{class:'adm-g2'},field('Part of speech',t),field('Meaning (English)',d)),
    field('Meaning in Bangla',b),field('Example sentence',x1,'The word is highlighted automatically.'),field('Another example',x2),cnt,
    H('div',{class:'adm-row'},
      H('button',{class:'adm-btn',type:'button',onclick:function(){var s=single();if(!s)return;pending.push(s);cnt.style.display='';cnt.textContent=pending.length+' word(s) ready: '+pending.map(function(z){return z.w;}).join(', ');
        w.value=p.value=d.value=b.value=x1.value=x2.value='';w.focus();}},ic('plus'),'Add & next word'),
      H('button',{class:'adm-btn primary',type:'button',onclick:function(){
        var s=single();var list=pending.slice();if(s)list.push(s);else if(!pending.length)return;
        if(commit(list))done(list.length);}},ic('check'),'Save word(s)')),
    H('div',{class:'adm-sec'},'Or paste many words at once'),
    bulk,
    H('small',null,'Format: word | pronunciation | n / v / adj / adv | English meaning | Bangla meaning | example sentence'),
    H('button',{class:'adm-btn wide',type:'button',onclick:function(){
      var list=[];bulk.value.split(/\n+/).forEach(function(line){if(!line.trim())return;var c=line.split('|').map(function(z){return z.trim();});
        if(!c[0]||!c[3])return;var tt=(c[2]||'n').toLowerCase();if(!POS.some(function(z){return z[0]===tt;}))tt='n';
        list.push({w:c[0],p:c[1]||'',t:tt,d:c[3],b:c[4]||'',x:c[5]?[c[5]]:[]});});
      if(!list.length){toast('No complete lines found (need at least word and meaning)');return;}
      if(commit(list))done(list.length);}},ic('check'),'Save pasted words'),
    H('div',{class:'adm-note'},'New words are added at the end of the book, so existing progress stays untouched. Every 25 words make a new set.'));
  var m=modal(o.newBook?'New vocabulary book':'Add vocabulary words','plus',body,{big:true});
}

/* ---------- progress ---------- */
var INTERVAL=[0,1,3,7,21],LVN=['New','1','2','Secure','Master'];
function dayNum(){return Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);}
function pfOf(id){var P=window.__IQAPP.P;var F=P.f[id]=P.f[id]||{w:{},best:{},notes:{}};F.w=F.w||{};F.best=F.best||{};F.notes=F.notes||{};return F;}
function setLevel(id,i,lv){var F=pfOf(id);pNote(id,'w',i,F.w[i]?JSON.parse(JSON.stringify(F.w[i])):null);if(lv<=0)delete F.w[i];else F.w[i]={b:lv,due:dayNum()+INTERVAL[lv],t:Date.now()};}
function commitProg(host){var A=window.__IQAPP;A.persist();try{A.render();}catch(e){}if(host&&host._hl)host._hl.textContent=host._pct()+'%';}
function progressModal(){
  var A=window.__IQAPP;if(!A){toast('The app is still loading');return;}
  var sel=H('select');A.FOLDERS.forEach(function(f,i){sel.append(H('option',{value:i},f.name));});
  var cur=A.CUR;if(cur>=0)sel.value=cur;
  var host=H('div',{class:'adm-prog'});
  var m=modal('Change progress','bars',H('div',{class:'adm-f',style:'gap:10px'},field('Book',sel),host,
    H('div',{class:'adm-note'},'Move the slider to raise or lower the progress. Open a set to change single words.')),{big:true});
  sel.addEventListener('change',draw);draw();
  function draw(){
    host.replaceChildren();var f=A.FOLDERS[+sel.value];
    if(f.custom){drawBarrons(f);return;}
    var n=f.words.length,pct=function(){var F=pfOf(f.id);return n?Math.round(f.words.reduce(function(a,w){return a+(F.w[w.i]?F.w[w.i].b:0);},0)/(4*n)*100):0;};
    var head=H('div',{class:'adm-set'},H('div',{class:'adm-set-h'},H('b',null,'Whole book \u00b7 '+n+' words'),H('span',{class:'adm-pct'},pct()+'%')),
      H('div',{class:'adm-row'},[0,25,50,75,100].map(function(v){return H('button',{class:'adm-btn sm',type:'button',onclick:function(){
        if(v===0&&!confirm('Set the whole book back to 0%?'))return;
        f.words.forEach(function(w){setLevel(f.id,w.i,Math.round(v/25));});commitProg();draw();}},'Set to '+v+'%');})));
    host.append(head);host._hl=head.querySelector('.adm-pct');host._pct=pct;
    var ns=Math.ceil(n/25);
    for(var s=0;s<ns;s++)host.append(setRow(f,s));
  }
  function setRow(f,s){
    var ws=f.words.slice(s*25,s*25+25);
    function avg(){var F=pfOf(f.id);return Math.round(ws.reduce(function(a,w){return a+(F.w[w.i]?F.w[w.i].b:0);},0)/(4*ws.length)*100);}
    var lab=H('span',{class:'adm-pct'},avg()+'%'),rng=H('input',{type:'range',min:0,max:100,step:25,value:avg()}),wl=H('div',{class:'adm-wl',style:'display:none'});
    rng.addEventListener('input',function(){lab.textContent=rng.value+'%';});
    rng.addEventListener('change',function(){ws.forEach(function(w){setLevel(f.id,w.i,Math.round(+rng.value/25));});commitProg(host);lab.textContent=avg()+'%';rng.value=avg();if(wl.style.display!=='none')drawWords();});
    function drawWords(){wl.replaceChildren();var F=pfOf(f.id);
      ws.forEach(function(w){var lv=F.w[w.i]?F.w[w.i].b:0;var grp=H('div',{class:'adm-lv'});
        for(var k=0;k<=4;k++)(function(k){grp.append(H('button',{type:'button',class:k===lv?'on':'','aria-label':w.w+' level '+k,title:LVN[k],onclick:function(){setLevel(f.id,w.i,k);commitProg(host);drawWords();lab.textContent=avg()+'%';rng.value=avg();}},String(k)));})(k);
        wl.append(H('div',{class:'adm-wr'},H('span',null,w.w.toLowerCase()),grp));});}
    var tog=H('button',{class:'adm-btn sm',type:'button',onclick:function(){var o=wl.style.display==='none';wl.style.display=o?'':'none';tog.textContent=o?'Hide words':'Words';if(o)drawWords();}},'Words');
    return H('div',{class:'adm-set'},H('div',{class:'adm-set-h'},H('b',null,'Set '+(s+1)),H('div',{class:'adm-row'},lab,tog)),rng,wl);}
  var curB='';
  function drawBarrons(f){
    curB=f.id;var F=pfOf(f.id),N=F.notes;
    function wkDone(w){var c=0;for(var d=1;d<=4;d++)if(N['bl:'+w+'-'+d])c++;return c;}
    host.append(H('div',{class:'adm-set'},H('div',{class:'adm-set-h'},H('b',null,'Whole book \u00b7 48 weeks')),
      H('div',{class:'adm-row'},
        H('button',{class:'adm-btn sm',type:'button',onclick:function(){if(!confirm('Clear all weeks?'))return;for(var w=1;w<=48;w++)setWeek(N,w,0,false);commitProg();draw();}},'Clear all'),
        H('button',{class:'adm-btn sm',type:'button',onclick:function(){for(var w=1;w<=48;w++)setWeek(N,w,4,true);commitProg();draw();}},'Complete all'))));
    for(var w=1;w<=48;w++)(function(w){
      var lab=H('span',{class:'adm-pct'},wkDone(w)+'/4'),rng=H('input',{type:'range',min:0,max:4,step:1,value:wkDone(w)}),ck=H('input',{type:'checkbox'});ck.checked=!!N['br:'+w];
      function ap(){setWeek(N,w,+rng.value,ck.checked);commitProg();lab.textContent=wkDone(w)+'/4';}
      rng.addEventListener('input',function(){lab.textContent=rng.value+'/4';});rng.addEventListener('change',ap);ck.addEventListener('change',ap);
      host.append(H('div',{class:'adm-set'},H('div',{class:'adm-set-h'},H('b',null,bwl(w)),lab),rng,H('label',{class:'adm-ck'},ck,'Weekly review done')));
    })(w);
  }
  function setWeek(N,w,lessons,review){
    for(var d=1;d<=4;d++){var q='bl:'+w+'-'+d;pNote(curB,'n',q,N[q]?JSON.parse(JSON.stringify(N[q])):null);}
    pNote(curB,'n','br:'+w,N['br:'+w]?JSON.parse(JSON.stringify(N['br:'+w])):null);
    for(var d=1;d<=4;d++){if(d<=lessons)N['bl:'+w+'-'+d]={s:5,m:5,t:Date.now()};else delete N['bl:'+w+'-'+d];}
    if(review)N['br:'+w]={s:24,t:Date.now()};else delete N['br:'+w];}
}

/* ---------- admin panel ---------- */
function adminModal(){
  var host=H('div',{class:'adm-f',style:'gap:12px'});
  var m=modal('Backup, text changes & admins','gear',host,{big:true});
  var tab='edits';
  function draw(){
    host.replaceChildren();
    var tabs=H('div',{class:'adm-tabs'},[['edits','My text changes'],['backup','Backup & publish'],SESSION.role==='master'?['admins','Other admins']:null].filter(Boolean).map(function(t){
      return H('button',{type:'button',class:'adm-btn sm'+(tab===t[0]?' on':''),onclick:function(){tab=t[0];draw();}},t[1]);}));
    host.append(tabs);
    if(tab==='edits')drawEdits();else if(tab==='backup')drawBackup();else drawAdmins();
    host.append(H('div',{class:'adm-row sp',style:'margin-top:6px'},H('small',null,'Signed in as '+SESSION.e),H('button',{class:'adm-btn sm danger',type:'button',onclick:function(){m.close();logout();}},'Log out')));
  }
  function drawEdits(){
    var keys=Object.keys(ST.text);
    host.append(H('div',{class:'adm-sec'},'Texts you changed ('+keys.length+')'));
    var l=H('div',{class:'adm-list'});
    if(!keys.length)l.append(H('small',{style:'color:var(--ink-3)'},'Nothing changed yet. Switch on \u201cEdit text\u201d and tap any word.'));
    keys.forEach(function(k){l.append(H('div',{class:'adm-item'},H('div',null,H('b',null,ST.text[k]),H('small',null,'was: '+k)),
      H('button',{class:'adm-btn sm danger',type:'button',onclick:function(){delete ST.text[k];save();rewalk();draw();}},'Undo')));});
    host.append(l);
    if(keys.length)host.append(H('button',{class:'adm-btn danger',type:'button',onclick:function(){if(confirm('Undo ALL text changes?')){ST.text={};save();rewalk();draw();}}},'Undo all text changes'));
    
  }
  function download(name,txt,type){var a=H('a',{href:URL.createObjectURL(new Blob([txt],{type:type||'application/json'})),download:name});document.body.append(a);a.click();setTimeout(function(){a.remove();},500);}
  function drawBackup(){
    host.append(H('div',{class:'adm-note'},'Everything you change is saved in this browser. To show your changes to every student, press \u201cDownload updated app\u201d and upload that file in place of your current index.html.'),
      H('button',{class:'adm-btn primary',type:'button',onclick:function(){bake();}},ic('check'),'Download updated app (index.html)'),
      H('button',{class:'adm-btn',type:'button',onclick:function(){download('iqra-admin-backup.json',JSON.stringify(ST,null,1));}},'Save a backup file'),
      H('label',{class:'adm-btn',style:'cursor:pointer'},'Restore from a backup file',H('input',{type:'file',accept:'.json,application/json',style:'display:none',onchange:function(ev){
        var f=ev.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var o=norm(JSON.parse(r.result));if(SESSION.role!=='master')o.admins=ST.admins;ST=o;save();toast('Restored \u2014 reloading');setTimeout(function(){location.reload();},700);}catch(e){toast('That file is not a valid backup');}};r.readAsText(f);}})),
      H('small',null,'Progress of students is not part of this file; only the texts, quotes, books and words you added.'));
  }
  function bake(){
    var url=location.href.split('#')[0].split('?')[0];
    fetch(url,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(src){
      var block='<script type="application/json" id="adm-baked">'+JSON.stringify(ST).replace(/</g,'\\u003c')+'</scr'+'ipt>';
      if(/id="adm-baked"/.test(src))src=src.replace(/<script type="application\/json" id="adm-baked">[\s\S]*?<\/script>/,function(){return block;});
      else src=src.replace('<!'+'--ADM-CORE-->',function(){return block+'<!'+'--ADM-CORE-->';});
      download('index.html',src,'text/html');toast('Downloaded index.html');
    }).catch(function(){alert('The app file could not be read from here (this happens when it is opened straight from a folder).\n\nUse \u201cSave a backup file\u201d instead, or open the app from your website and try again.');});
  }
  function drawAdmins(){
    host.append(H('div',{class:'adm-sec'},'Give someone else admin access'));
    var e=H('input',{type:'email',placeholder:'Their email',autocapitalize:'off'}),p=H('input',{type:'text',placeholder:'A password for them',autocomplete:'on'});
    var ck={};[['text','Edit text'],['progress','Change progress'],['add','Add new content'],['unlock','Everything unlocked'],['cert','Certificates'],['design','Look & rules']].forEach(function(x){ck[x[0]]=H('input',{type:'checkbox',checked:true});});
    host.append(H('div',{class:'adm-g2'},field('Email',e),field('Password',p)),
      H('div',{class:'adm-f'},'Allowed to:',H('div',{class:'adm-row'},[['text','Edit text'],['progress','Change progress'],['add','Add new content'],['unlock','Everything unlocked'],['cert','Certificates'],['design','Look & rules']].map(function(x){return H('label',{class:'adm-ck'},ck[x[0]],x[1]);}))),
      H('button',{class:'adm-btn primary',type:'button',onclick:function(){
        var em=e.value.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(em)){toast('Enter a valid email');return;}if(p.value.length<6){toast('Password needs at least 6 characters');return;}
        if(masterByEmail(em)){toast('That is the master admin');return;}
        var perms={};for(var k in ck)perms[k]=ck[k].checked;
        ST.admins=ST.admins.filter(function(a){return a.e!==em;});ST.admins.push({e:em,h:hashCred(em,p.value),perms:perms});save();toast('Admin added');draw();}},ic('plus'),'Add admin'));
    host.append(H('div',{class:'adm-sec'},'Current admins'));
    var l=H('div',{class:'adm-list'});
    if(!ST.admins.length)l.append(H('small',{style:'color:var(--ink-3)'},'No other admins yet.'));
    ST.admins.forEach(function(a){l.append(H('div',{class:'adm-item'},H('div',null,a.e,H('small',null,Object.keys(a.perms||{}).filter(function(k){return a.perms[k];}).join(', ')||'no permissions')),
      H('button',{class:'adm-btn sm danger',type:'button',onclick:function(){if(confirm('Remove '+a.e+'?')){ST.admins=ST.admins.filter(function(x){return x.e!==a.e;});save();draw();}}},'Remove')));});
    host.append(l);
  }
  draw();
}

/* ================= v2 : theme, announcement, managers, certificate studio ================= */
function applyTheme(){
  var t=ST.theme||{},c='',old=document.getElementById('adm-theme');
  if(t.brand)c+='--brand:'+t.brand+'!important;--brand-line:'+t.brand+'55!important;--brand-soft:'+t.brand+'22!important;--act:'+t.brand+'!important;';
  if(t.bg)c+='--bg:'+t.bg+'!important;';
  if(t.surface)c+='--surface:'+t.surface+'!important;';
  var css2=(c?'html:root:root:root{'+c+'}':'')+(t.logo?'.brand .mark.logo{background:url("'+t.logo+'") center/cover no-repeat!important}.brand .mark.logo>*{opacity:0!important}.mhead .mark,.mhead .mlogo{background:url("'+t.logo+'") center/cover!important}':'');
  if(!css2){if(old)old.remove();return;}
  if(!old){old=H('style',{id:'adm-theme'});document.head.append(old);}old.textContent=css2;}
function applyAnn(){
  var a=ST.ann||{},old=document.querySelector('.adm-ann');
  var gone=false;try{gone=sessionStorage.getItem('adm.ann')===a.text;}catch(e){}
  if(!a.on||!a.text||gone){if(old)old.remove();return;}
  if(old)old.remove();
  var el=H('div',{class:'adm-ui adm-ann',style:'background:'+(a.color||'#2338C9')},H('span',null,a.text),
    H('button',{type:'button','aria-label':'Dismiss',onclick:function(){try{sessionStorage.setItem('adm.ann',a.text);}catch(e){}el.remove();}},ic('x')));
  (document.body||document.documentElement).insertBefore(el,document.body.firstChild);}
function startV2(){applyTheme();applyAnn();}
if(document.body)startV2();else document.addEventListener('DOMContentLoaded',startV2);
document.head.append(H('style',{id:'adm-css2'},
'.adm-ann{display:flex;align-items:center;justify-content:center;gap:10px;color:#fff;padding:9px 14px;font:600 13.5px/1.35 var(--f-ui,sans-serif);text-align:center;margin-inline:calc(-1*clamp(16px,4vw,32px))}'+
'.adm-ann button{border:0;background:rgba(255,255,255,.2);color:#fff;border-radius:8px;width:26px;height:26px;display:grid;place-items:center;cursor:pointer;flex:none}.adm-ann .adm-ic{width:14px;height:14px}'+
'.adm-hub{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:480px){.adm-hub{grid-template-columns:1fr}}'+
'.adm-hubb{display:flex;gap:12px;align-items:center;text-align:left;border:1px solid var(--line,#DCE1EF);background:var(--surface-2,#E9EDF7);border-radius:16px;padding:12px;cursor:pointer;color:var(--ink,#111A36);font:inherit}'+
'.adm-hubb:hover{border-color:var(--brand,#2338C9)}.adm-hubb .adm-ic{width:26px;height:26px;color:var(--brand,#2338C9)}.adm-hubb b{display:block;font:700 14px/1.2 var(--f-display,sans-serif)}.adm-hubb small{display:block;color:var(--ink-3,#76809F);font-size:12px;margin-top:2px}'+
'.adm-ov{z-index:2147483100!important}.adm-bar{z-index:2147483000!important}.adm-fab{z-index:2147483000!important}.adm-toast{z-index:2147483200!important}.adm-hl{z-index:2147482900!important}'+
'html.adm-editing.adm-m-text body>*:not(.adm-ui) *{text-decoration:underline dotted color-mix(in srgb,var(--amber,#E89B00) 80%,transparent) 1px;text-underline-offset:3px}'+
'.adm-cv{width:100%;height:auto;border:1px solid var(--line,#DCE1EF);border-radius:10px;background:#fff;display:block}'+
'.adm-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:14px}@media(max-width:760px){.adm-split{grid-template-columns:1fr}}'+
'.adm-card.xl{width:min(1080px,100%)}.adm-col{display:flex;flex-direction:column;gap:10px;min-width:0}'+
'.adm-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.adm-sw{width:100%;height:40px;padding:2px;border-radius:10px;border:1.5px solid var(--line,#DCE1EF);background:var(--bg,#F3F5FB)}'));

/* ---- shared: reload prompt ---- */
function askReload(msg){if(confirm((msg||'Saved.')+'\n\nReload the app now to show it everywhere?'))location.reload();else toast('Saved — reload to see it everywhere');}
function norm1(s){return String(s||'').replace(/\s+/g,' ').trim();}

/* ---- motivation: click on a motivation card/dialog in edit mode ---- */
function quoteFromEl(el){
  var A=window.__IQAPP;if(!A||!A.POOL)return null;
  var root=el.closest('.mkcard,.mkmini');if(!root)return null;
  var ps=[].map.call(root.querySelectorAll('p'),function(p){return norm1(p.textContent);}).filter(Boolean);
  for(var i=0;i<A.POOL.length;i++){var o=A.POOL[i];
    var e=norm1(ST.text[norm1(o.e)]!==undefined?ST.text[norm1(o.e)]:o.e),a=norm1(o.a);
    if((e&&ps.indexOf(e)>-1)||(e&&ps.indexOf(norm1(o.e))>-1)||(a&&ps.indexOf(a)>-1))return o;}
  return null;}
function quoteEditor(o,after){
  var isNew=!o;o=o||{};
  var a=H('textarea',{dir:'rtl',placeholder:'Arabic (optional)',style:'font-size:22px;min-height:70px'});a.value=o.a||'';
  var e=H('textarea',{placeholder:'The quote / translation',style:'min-height:90px'});e.value=o.e||'';
  var r=H('input',{type:'text',placeholder:'e.g. — Surah Al-Baqarah (2) · Verse 186  or  — Mark Twain'});r.value=o.r||'';
  var k=H('input',{type:'text',placeholder:'One-line key point (shown for verses)'});k.value=o.k||'';
  var pl=H('input',{type:'text',placeholder:'Small label e.g. Ayah 186 / Motivation'});pl.value=o.pl||'';
  var m;
  var del=null;
  if(!isNew)del=H('button',{class:'adm-btn danger',type:'button',onclick:function(){
    if(!confirm('Remove this from the motivation cards?'))return;
    if(o._c!=null){ST.quotes.splice(o._c,1);}else{ST.qdel[o._k]=norm1(o.e).slice(0,60);}
    save();m.close();askReload('Removed.');if(after)after();}},'Remove');
  var body=H('div',{class:'adm-f',style:'gap:10px'},field('Arabic text',a),field('Quote / translation',e),field('Reference or author',r),field('Key point',k),field('Small label',pl),
    H('div',{class:'adm-row sp'},del||H('span'),H('div',{class:'adm-row'},H('button',{class:'adm-btn',type:'button',onclick:function(){m.close();}},'Cancel'),
      H('button',{class:'adm-btn primary',type:'button',onclick:function(){
        if(!e.value.trim()&&!a.value.trim()){toast('Please write something');return;}
        var d={a:a.value.trim(),e:e.value.trim(),r:r.value.trim(),k:k.value.trim()};if(pl.value.trim())d.pl=pl.value.trim();
        if(isNew)ST.quotes.push(d);
        else if(o._c!=null)ST.quotes[o._c]=Object.assign(ST.quotes[o._c],d,{pl:pl.value.trim()||'Motivation'});
        else{ST.qpatch[o._k]=Object.assign(ST.qpatch[o._k]||{},d,{pl:pl.value.trim()||o.pl});}
        /* the same text may also be shown through a text change - drop it so the new text wins */
        if(!isNew){[o.e,o.a,o.r,o.k].forEach(function(t){t=norm1(t);if(t&&ST.text[t]!==undefined)delete ST.text[t];});}
        save();m.close();askReload(isNew?'Quote added.':'Quote saved.');if(after)after();}},ic('check'),'Save'))));
  m=modal(isNew?'New motivational quote':'Edit motivational dialogue','plus',body);}
function quoteManager(){
  var A=window.__IQAPP;if(!A||!A.POOL){toast('The app is still loading');return;}
  var q=H('input',{type:'search',placeholder:'Search quotes and verses…',class:'adm-in'});
  var list=H('div',{class:'adm-list'}),info=H('small',{style:'color:var(--ink-3)'});
  var bulk=H('textarea',{placeholder:'Paste many quotes, one per line:\nQuote text | Author',style:'min-height:90px;font-size:13px'});
  function draw(){list.replaceChildren();var s=q.value.trim().toLowerCase(),n=0,tot=0;
    A.POOL.forEach(function(o){if(!o._k)return;tot++;var hay=((o.e||'')+' '+(o.a||'')+' '+(o.r||'')+' '+(o.k||'')).toLowerCase();if(s&&hay.indexOf(s)<0)return;if(++n>40)return;
      list.append(H('div',{class:'adm-item'},H('div',null,H('b',null,norm1(o.e||o.a).slice(0,140)),H('small',null,(o.r||'')+(o._c!=null?'  ·  added by you':''))),
        H('button',{class:'adm-btn sm',type:'button',onclick:function(){quoteEditor(o,draw);}},'Edit')));});
    info.textContent=n>40?'Showing 40 of '+n+' matches — type to narrow down.':n+' shown · '+tot+' in total';
    var hid=Object.keys(ST.qdel);if(hid.length){list.append(H('div',{class:'adm-sec'},'Removed (tap to bring back)'));
      hid.forEach(function(k){list.append(H('div',{class:'adm-item'},H('div',null,ST.qdel[k]),H('button',{class:'adm-btn sm',type:'button',onclick:function(){delete ST.qdel[k];save();askReload('Restored.');draw();}},'Restore')));});}}
  q.addEventListener('input',draw);
  var m=modal('Motivational quotes & verses','plus',H('div',{class:'adm-f',style:'gap:10px'},
    H('button',{class:'adm-btn primary',type:'button',onclick:function(){quoteEditor(null,draw);}},ic('plus'),'Add a new quote'),
    q,info,list,H('div',{class:'adm-sec'},'Add many at once'),bulk,
    H('button',{class:'adm-btn',type:'button',onclick:function(){var n=0;bulk.value.split(/\n+/).forEach(function(l){if(!l.trim())return;var c=l.split('|');ST.quotes.push({e:c[0].trim(),r:(c[1]||'').trim()?'— '+c[1].trim().replace(/^[—-]\s*/,''):'',a:'',k:''});n++;});if(n){save();askReload(n+' quotes added.');bulk.value='';draw();}}},'Save pasted quotes')),{big:true});
  draw();}

/* ---- word manager (edit anything about any word) ---- */
function exToMark(x){return x.s.map(function(p){return p[0]==='h'?'*'+p[1]+'*':p[0]==='g'?'[['+p[1]+'|'+(p[2]||'')+']]':p[1];}).join('');}
function markToEx(t,old){
  var s=[],re=/\*([^*]+)\*|\[\[([^|\]]+)\|([^\]]*)\]\]/g,last=0,m,hasH=false;
  while((m=re.exec(t))){if(m.index>last)s.push(['t',t.slice(last,m.index)]);if(m[1]!=null){s.push(['h',m[1]]);hasH=true;}else s.push(['g',m[2],m[3]]);last=re.lastIndex;}
  if(last<t.length)s.push(['t',t.slice(last)]);
  return{s:s,n:old?old.n:(hasH?1:0),l:old?old.l:0};}
function wordManager(){
  var A=window.__IQAPP;if(!A){toast('The app is still loading');return;}
  var q=H('input',{type:'search',class:'adm-in',placeholder:'Type a word or a meaning to find it…'});var list=H('div',{class:'adm-list'});
  function draw(){list.replaceChildren();var s=q.value.trim().toLowerCase();if(s.length<2){list.append(H('small',{style:'color:var(--ink-3)'},'Type at least 2 letters.'));return;}var n=0;
    A.FOLDERS.forEach(function(f){if(f.custom)return;f.words.forEach(function(w){if(n>=40)return;
      if((w.w+' '+w.d+' '+w.b).toLowerCase().indexOf(s)<0)return;n++;
      list.append(H('div',{class:'adm-item'},H('div',null,H('b',null,w.w.toLowerCase()),H('small',null,f.name+' · '+norm1(w.d).slice(0,70))),
        H('button',{class:'adm-btn sm',type:'button',onclick:function(){wordEditor(f,w);}},'Edit')));});});
    if(!n)list.append(H('small',{style:'color:var(--ink-3)'},'No word found.'));}
  q.addEventListener('input',draw);
  modal('Edit any word','pen',H('div',{class:'adm-f',style:'gap:10px'},q,list,H('div',{class:'adm-note'},'You can change the spelling, pronunciation, meanings and example sentences of any word. Words you add are found here too.')),{big:true});draw();}
function wordEditor(f,w){
  var wi=H('input',{type:'text'}),p=H('input',{type:'text'}),t=H('select'),d=H('input',{type:'text'}),b=H('input',{type:'text'});
  POS.forEach(function(x){t.append(H('option',{value:x[0]},x[1]));});
  wi.value=w.w;p.value=w.p||'';t.value=w.t||'n';d.value=w.d||'';b.value=w.b||'';
  var exs=H('div',{class:'adm-col'});var boxes=[];
  function addBox(x){var ta=H('textarea',{style:'min-height:64px'});ta.value=x?exToMark(x):'';boxes.push({ta:ta,old:x});exs.append(ta);}
  (w.x||[]).forEach(addBox);
  var m=modal('Edit word','pen',H('div',{class:'adm-f',style:'gap:10px'},
    H('div',{class:'adm-note'},w.w.toLowerCase()+' · '+f.name),
    H('div',{class:'adm-g2'},field('Word',wi),field('Pronunciation',p)),
    H('div',{class:'adm-g2'},field('Part of speech',t),field('Meaning (English)',d)),field('Meaning in Bangla',b),
    H('div',{class:'adm-sec'},'Example sentences'),
    H('small',null,'Put *stars* around the word to highlight it. Write [[word|বাংলা]] for a Bangla hint. Empty a box to remove that example.'),exs,
    H('button',{class:'adm-btn sm',type:'button',onclick:function(){addBox(null);}},ic('plus'),'Another example'),
    H('button',{class:'adm-btn primary',type:'button',onclick:function(){
      var xs=boxes.filter(function(z){return z.ta.value.trim();}).map(function(z){return markToEx(z.ta.value.trim(),z.old);});
      var snap={w:wi.value.trim()||w.w,p:p.value.trim(),t:t.value,d:d.value.trim(),b:b.value.trim(),x:xs};
      (ST.wpatch[f.id]=ST.wpatch[f.id]||{})[w.i]=snap;patchWord(w,snap);save();m.close();toast('Word saved');try{window.__IQAPP.render();}catch(e){}}},ic('check'),'Save word')),{big:true});}

/* ---- books ---- */
function bookManager(){
  var A=window.__IQAPP;var host=H('div',{class:'adm-list'});
  function draw(){host.replaceChildren();
    A.FOLDERS.forEach(function(f){var mine=ST.books.filter(function(b){return b.id===f.id;})[0];
      host.append(H('div',{class:'adm-item'},H('div',null,H('b',null,f.name),H('small',null,(f.custom?'48 weeks':f.words.length+' words')+(mine?' · added by you':''))),
        H('div',{style:'display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end'},addedBtn(f),mine?H('button',{class:'adm-btn sm danger',type:'button',onclick:function(){if(confirm('Delete the book "'+f.name+'" and all its words?')){ST.books=ST.books.filter(function(b){return b.id!==f.id;});save();askReload('Book deleted.');}}},'Delete'):null)));});}
  draw();
  modal('Vocabulary books','plus',H('div',{class:'adm-f',style:'gap:10px'},host,
    H('div',{class:'adm-row'},H('button',{class:'adm-btn primary',type:'button',onclick:function(){wordsModal({newBook:true});}},ic('plus'),'New book'),H('button',{class:'adm-btn',type:'button',onclick:function(){wordsModal({});}},ic('plus'),'Add words')),
    H('div',{class:'adm-note'},'To rename a book, turn on “Edit text” and tap its name.')));}

/* ---- delete what you added: single words and whole sets (every 25 words make a set); a whole book is deleted from its own row ---- */
var ADBASE={};
(function(){var o=IQADM.extendFolders;IQADM.extendFolders=function(F){var r=o.apply(this,arguments);try{for(var id in ST.addWords){var f=F.filter(function(x){return x.id===id&&!x.custom;})[0];if(f)ADBASE[id]=f.words.length-ST.addWords[id].length;}}catch(e){}return r;};})();
/* the leftover 'Demo' test book is deleted from the saved admin data (its words and edits too) */
(function(){var o=IQADM.extendFolders;IQADM.extendFolders=function(F){try{var gone=ST.books.filter(function(b){return b.name==='Demo';});if(gone.length){gone.forEach(function(b){delete ST.addWords[b.id];delete ST.wpatch[b.id];});ST.books=ST.books.filter(function(b){return b.name!=='Demo';});save();}}catch(e){}return o.apply(this,arguments);};})();
function addedOf(f){
  var mine=ST.books.filter(function(b){return b.id===f.id;})[0];
  if(mine)return{arr:mine.words=mine.words||[],base:0,mine:true};
  var a=ST.addWords[f.id];if(!a||!a.length)return null;
  return{arr:a,base:ADBASE[f.id]!=null?ADBASE[f.id]:f.words.length,mine:false};}
function addedBtn(f){var i=addedOf(f);if(!i||!i.arr.length)return null;
  return H('button',{class:'adm-btn sm',type:'button',onclick:function(){addedManager(f);}},'Added words');}
function dropAdded(f,info,from,count){
  info.arr.splice(from,count);
  var wp=ST.wpatch[f.id];
  if(wp){var lo=info.base+from,hi=lo+count,nw={};for(var k in wp){var n=+k;if(n>=lo&&n<hi)continue;nw[n>=hi?n-count:n]=wp[k];}ST.wpatch[f.id]=nw;}
  if(!info.mine&&!info.arr.length)delete ST.addWords[f.id];
  save();}
function addedManager(f){
  var host=H('div',{class:'adm-list'});
  function shiftNote(info,end){return end<info.arr.length?'\n\nWords added after this move up, so learners\' saved progress on those words shifts with them.':'';}
  function delWord(k){var info=addedOf(f);if(!info||!info.arr[k])return;
    if(!confirm('Delete the word "'+String(info.arr[k].w||'').toLowerCase()+'" from "'+f.name+'"?'+shiftNote(info,k+1)))return;
    dropAdded(f,info,k,1);draw();askReload('Word deleted.');}
  function delSet(ks,set){var info=addedOf(f);if(!info||!ks.length)return;
    if(!confirm('Delete the '+ks.length+' word'+(ks.length>1?'s':'')+' you added to Set '+set+' of "'+f.name+'"?'+shiftNote(info,ks[ks.length-1]+1)))return;
    dropAdded(f,info,ks[0],ks.length);draw();askReload('Set deleted.');}
  function draw(){host.replaceChildren();var info=addedOf(f);
    if(!info||!info.arr.length){host.append(H('small',{style:'color:var(--ink-3)'},'No words added by you remain in this book.'));return;}
    var groups={},order=[];
    info.arr.forEach(function(sp,k){var set=Math.floor((info.base+k)/25)+1;if(!groups[set]){groups[set]=[];order.push(set);}groups[set].push(k);});
    order.forEach(function(set){var ks=groups[set];
      host.append(H('div',{class:'adm-item'},H('div',null,H('b',null,'Set '+set),H('small',null,ks.length+' word'+(ks.length>1?'s':'')+' added by you')),
        H('button',{class:'adm-btn sm danger',type:'button',onclick:function(){delSet(ks,set);}},'Delete set')));
      ks.forEach(function(k){var sp=info.arr[k];
        host.append(H('div',{class:'adm-item',style:'margin-left:14px'},H('div',null,H('b',null,String(sp.w||'').toLowerCase()),H('small',null,String(sp.d||'').slice(0,60))),
          H('button',{class:'adm-btn sm danger',type:'button',onclick:function(){delWord(k);}},'Delete')));});});}
  draw();
  modal('Added words \u00b7 '+f.name,'plus',H('div',{class:'adm-f',style:'gap:10px'},host,H('div',{class:'adm-note'},'Only words you added are listed. Every 25 words make a set. Delete a single word, or a whole set of added words.')),{big:true});}

/* ---- appearance ---- */
function appearanceModal(){
  var t=ST.theme=ST.theme||{};
  var br=H('input',{type:'color',class:'adm-sw',value:t.brand||'#2338c9'}),bg=H('input',{type:'color',class:'adm-sw',value:t.bg||'#f3f5fb'}),sf=H('input',{type:'color',class:'adm-sw',value:t.surface||'#ffffff'});
  var prev=H('img',{alt:'',style:'width:64px;height:64px;border-radius:16px;object-fit:cover;border:1px solid var(--line)'});if(t.logo)prev.src=t.logo;else prev.style.display='none';
  var up=H('input',{type:'file',accept:'image/*',style:'display:none',onchange:function(ev){var f=ev.target.files[0];if(!f)return;var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=c.height=256;var x=c.getContext('2d'),s=Math.min(im.width,im.height);x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,256,256);t.logo=c.toDataURL('image/png');prev.src=t.logo;prev.style.display='';save();applyTheme();toast('Logo changed');};im.src=URL.createObjectURL(f);}});
  var m=modal('Colours & logo','gear',H('div',{class:'adm-f',style:'gap:12px'},
    H('div',{class:'adm-g3'},field('Main colour',br),field('Page colour',bg),field('Card colour',sf)),
    H('button',{class:'adm-btn primary',type:'button',onclick:function(){t.brand=br.value;t.bg=bg.value;t.surface=sf.value;save();applyTheme();toast('Colours applied');}},ic('check'),'Apply colours'),
    H('div',{class:'adm-sec'},'App logo'),H('div',{class:'adm-row'},prev,H('label',{class:'adm-btn',style:'cursor:pointer'},'Choose a picture',up)),
    H('button',{class:'adm-btn danger',type:'button',onclick:function(){ST.theme={};save();applyTheme();m.close();toast('Original look restored');}},'Restore original look'),
    H('div',{class:'adm-note'},'Colours apply in light and dark mode. Use a mid-tone main colour so it reads well on both.')));}

/* ---- rules + announcement ---- */
function rulesModal(){
  var r=ST.rules=ST.rules||{},cur=IQADM._rule||{pct:80,min:10,win:30};
  var pct=H('input',{type:'number',min:1,max:100,value:r.pct||cur.pct}),min=H('input',{type:'number',min:1,max:200,value:r.min||cur.min}),win=H('input',{type:'number',min:5,max:200,value:r.win||cur.win});
  var a=ST.ann=ST.ann||{};var on=H('input',{type:'checkbox'});on.checked=!!a.on;var tx=H('textarea',{placeholder:'e.g. New words added this week! Keep going.'});tx.value=a.text||'';var col=H('input',{type:'color',class:'adm-sw',value:a.color||'#2338c9'});
  modal('Rules & announcement','gear',H('div',{class:'adm-f',style:'gap:12px'},
    H('div',{class:'adm-sec'},'Certificate rule for students'),
    H('div',{class:'adm-g3'},field('Score needed (%)',pct),field('Min. answers',min),field('Looks at last answers',win)),
    H('div',{class:'adm-sec'},'Announcement shown to everyone'),
    H('label',{class:'adm-ck'},on,'Show the announcement'),field('Message',tx),field('Colour',col),
    H('button',{class:'adm-btn primary',type:'button',onclick:function(){
      ST.rules={pct:+pct.value||80,min:+min.value||10,win:+win.value||30};ST.ann={on:on.checked,text:tx.value.trim(),color:col.value};save();
      if(IQADM._rule)IQADM.applyRules(IQADM._rule);applyAnn();toast('Saved');}},ic('check'),'Save')));}

/* ---- master: live notification to every user (Firebase, see script #iq-notice) ---- */
IC.bell='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>';
function noticeModal(mode){
  if(window.IQINBOX&&IQINBOX.adminModal&&IQINBOX.adminModal({H:H,field:field,modal:modal,toast:toast,ic:ic,mode:typeof mode==='string'?mode:'notice'}))return;
  var N=window.IQNOTICE;
  if(!N){toast('Notifications are still loading — try again in a moment');return;}
  var ti=H('input',{type:'text',maxlength:'80',placeholder:'Title (optional)'});
  var tx=H('textarea',{maxlength:'400',rows:'3',placeholder:'e.g. Motivation from Hadith is now in the Library. Update your app to see it!'});
  var kind=H('select',null,H('option',{value:'banner'},'Banner at the top'),H('option',{value:'popup'},'Pop-up card'));
  var col=H('input',{type:'color',class:'adm-sw',value:'#2338c9'});
  var dur=H('select',null,[['1 hour',3600e3],['6 hours',216e5],['1 day',864e5],['3 days',3*864e5],['7 days',7*864e5],['Until I remove it',0]].map(function(o){return H('option',{value:String(o[1])},o[0]);}));
  dur.value=String(864e5);
  var acct=H('div',{class:'adm-note',role:'status'},'Checking your cloud sign-in…');
  var live=H('small',{style:'color:var(--ink-3,#76809F)'});
  var err=H('div',{class:'adm-err',role:'alert'});
  var sendB=H('button',{class:'adm-btn primary',type:'button'},ic('check'),'Send to all users');
  function obj(){return{kind:kind.value,title:ti.value,text:tx.value,color:col.value,ms:+dur.value||0};}
  function paintLive(){var c=N.current();
    live.textContent=c&&c.on&&c.text&&(!c.end||c.end>Date.now())?'Live now: “'+c.text.slice(0,70)+(c.text.length>70?'…':'')+'”'+(c.end?' · until '+new Date(c.end).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):' · until removed'):'Nothing is live right now.';}
  function paintAcct(){
    acct.replaceChildren();
    N.who().then(function(em){
      if(em){acct.append('Signed in to the cloud as '+em+'. Only the master Google account is allowed to send. ',H('button',{class:'adm-btn sm',type:'button',style:'margin-top:6px',onclick:function(){N.signOut().then(paintAcct).catch(function(){});}},'Sign out'));}
      else{acct.append('To send, sign in once with the master Google account (the same one named in the Firestore rules). ',H('button',{class:'adm-btn sm',type:'button',style:'margin-top:6px',onclick:function(){
        err.textContent='';N.signIn().then(paintAcct).catch(function(e){explain(e);});}},'Sign in with Google'));}
    }).catch(function(){acct.textContent='Could not reach the cloud service. Check your internet connection.';});
  }
  function explain(e){
    var c=(e&&e.code)||'';err.replaceChildren();
    if(c==='not-signed-in'){err.textContent='Sign in with the master Google account first.';return;}
    if(/permission-denied/.test(c)){
      err.append('The cloud refused this. Add the block below inside your Firestore rules (Firebase console → Firestore → Rules → Publish), and sign in with the Google account named in it.',
        H('pre',{style:'white-space:pre-wrap;user-select:all;font:12px/1.4 ui-monospace,monospace;background:var(--bg,#F3F5FB);border-radius:10px;padding:10px;margin:8px 0 0;color:var(--ink,#111A36)'},N.rules));return;}
    if(/popup/.test(c)){err.textContent='The sign-in window was closed or blocked. Allow pop-ups and try again.';return;}
    err.textContent='Could not send ('+(c||'network')+'). Check your internet connection and try again.';
  }
  sendB.onclick=function(){
    err.textContent='';var o=obj();
    if(!o.text.trim()){err.textContent='Write a message first.';return;}
    sendB.disabled=true;
    N.send(o).then(function(){sendB.disabled=false;toast('Sent — users see it now');paintLive();}).catch(function(e){sendB.disabled=false;explain(e);});};
  var m=modal('Send notification to all users','bell',H('div',{class:'adm-f',style:'gap:12px'},
    H('div',{class:'adm-note'},'Appears on every user’s screen within seconds if the app is open, or the next time they open it. Each person sees it once. No new app file is needed.'),
    acct,field('Title',ti),field('Message',tx),
    H('div',{class:'adm-g2'},field('Style',kind),field('Show for',dur)),field('Colour',col),
    H('div',{class:'adm-row'},sendB,
      H('button',{class:'adm-btn',type:'button',onclick:function(){var o=obj();if(!o.text.trim()){err.textContent='Write a message to preview.';return;}err.textContent='';N.preview({on:true,kind:o.kind,title:o.title,text:o.text,color:o.color});}},ic('eye'),'Preview on this device'),
      H('button',{class:'adm-btn danger',type:'button',onclick:function(){err.textContent='';N.clear().then(function(){toast('Removed for everyone');paintLive();}).catch(explain);}},'Remove current notice')),
    live,err),{big:true,onclose:function(){N.stopPreview();}});
  paintAcct();paintLive();
}

/* ---------- master admin only: send / edit / stop the "Make it yours" contribution invitation ---------- */
function yoursModal(){
  if(!(SESSION&&SESSION.role==='master'))return;
  if(window.IQINBOX&&IQINBOX.yoursAdmin&&IQINBOX.yoursAdmin({H:H,field:field,modal:modal,toast:toast,ic:ic}))return;
  var Y=window.IQYOURS,N=window.IQNOTICE;
  if(!Y||!Y.send||!N){toast('Still loading — try again in a moment');return;}
  var cur=Y.current()||{};
  var ti=H('input',{type:'text',maxlength:'60',placeholder:'Make it yours'}),tx=H('textarea',{maxlength:'160',rows:'3',placeholder:'Be a part of IQRA Vocab'}),cta=H('input',{type:'text',maxlength:'24',placeholder:'Continue'});
  ti.value=cur.title||'Make it yours';tx.value=cur.text||'Be a part of IQRA Vocab';cta.value=cur.cta||'Continue';
  var dur=H('select',null,[['1 day',864e5],['3 days',3*864e5],['7 days',7*864e5],['14 days',14*864e5],['Until I stop it',0]].map(function(o){return H('option',{value:String(o[1])},o[0]);}));dur.value=String(3*864e5);
  var acct=H('div',{class:'adm-note',role:'status'},'Checking your cloud sign-in…'),live=H('small',{style:'color:var(--ink-3,#76809F)'}),err=H('div',{class:'adm-err',role:'alert'});
  var sendB=H('button',{class:'adm-btn primary',type:'button'},ic('check'),'Send to all users');
  var rvOn=!!(cur&&cur.on&&cur.rv);
  var rvB=H('button',{class:'iqact-sw',type:'button',role:'switch','aria-checked':rvOn?'true':'false'},H('span',null,H('b',null,'Also show in the review bar'),H('small',null,'The home review bar shows it once too; tapping it opens the contribution page.')),H('u'));
  rvB.addEventListener('click',function(){rvOn=!rvOn;rvB.setAttribute('aria-checked',rvOn?'true':'false');});
  function obj(){return{title:ti.value,text:tx.value,cta:cta.value,ms:+dur.value||0,rv:rvOn};}
  function paintLive(){var c=Y.current();live.textContent=c&&c.on&&c.text&&(!c.end||c.end>Date.now())?'Live now: “'+c.text.slice(0,70)+(c.text.length>70?'…':'')+'”'+(c.end?' · until '+new Date(c.end).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):' · until stopped'):'Nothing is being sent right now.';}
  function paintAcct(){acct.replaceChildren();N.who().then(function(em){
    if(em){acct.append('Signed in to the cloud as '+em+'. Only the master Google account can send or change this. ',H('button',{class:'adm-btn sm',type:'button',style:'margin-top:6px',onclick:function(){N.signOut().then(paintAcct).catch(function(){});}},'Sign out'));}
    else{acct.append('To send, sign in once with the master Google account. ',H('button',{class:'adm-btn sm',type:'button',style:'margin-top:6px',onclick:function(){err.textContent='';N.signIn().then(paintAcct).catch(explain);}},'Sign in with Google'));}
  }).catch(function(){acct.textContent='Could not reach the cloud service. Check your internet connection.';});}
  function explain(e){var c=(e&&e.code)||'';err.replaceChildren();
    if(c==='not-signed-in'){err.textContent='Sign in with the master Google account first.';return;}
    if(/permission-denied/.test(c)){err.textContent='The cloud refused this. Only the master Google accounts listed in the Firestore rules for notices can send it.';return;}
    if(/popup/.test(c)){err.textContent='The sign-in window was closed or blocked. Allow pop-ups and try again.';return;}
    err.textContent='Could not send ('+(c||'network')+'). Check your internet connection and try again.';}
  sendB.onclick=function(){err.textContent='';var o=obj();if(!o.text.trim()){err.textContent='Write a message first.';return;}sendB.disabled=true;
    Y.send(o).then(function(){sendB.disabled=false;toast('Sent — users see it now');paintLive();}).catch(function(e){sendB.disabled=false;explain(e);});};
  modal('Contribute invitation','bell',H('div',{class:'adm-f',style:'gap:12px'},
    H('div',{class:'adm-note'},'“Make it yours” is no longer shown by itself. It appears only when you send it here, with the words you choose. Each person sees it once; the button opens the contribution page.'),
    acct,field('Title',ti),field('Message',tx),H('div',{class:'adm-g2'},field('Button text',cta),field('Show for',dur)),rvB,
    H('div',{class:'adm-row'},sendB,
      H('button',{class:'adm-btn',type:'button',onclick:function(){var o=obj();if(!o.text.trim()){err.textContent='Write a message to preview.';return;}err.textContent='';Y.preview(o);}},ic('eye'),'Preview on this device'),
      H('button',{class:'adm-btn danger',type:'button',onclick:function(){err.textContent='';Y.stop().then(function(){toast('Stopped for everyone');paintLive();}).catch(explain);}},'Stop sending')),
    live,err),{big:true});
  paintAcct();paintLive();
}

/* ================= Certificate studio ================= */
var SIZES=[['A4 landscape',297,210],['A4 portrait',210,297],['A3 landscape',420,297],['A3 portrait',297,420],['Letter landscape',279.4,215.9],['Letter portrait',215.9,279.4],['Square',250,250],['Wide 16:9',320,180],['ID card',85.6,54],['Custom',0,0]];
var STYLES={
  gold:{n:'Classic gold',bg:['#fffdf6','#f7edd0'],ink:'#2a2113',acc:'#b8892b',acc2:'#e6c15a',font:'serif',border:'ornate'},
  royal:{n:'Royal blue',bg:['#ffffff','#e8eefc'],ink:'#10224f',acc:'#23389c',acc2:'#7b93e8',font:'serif',border:'double'},
  emerald:{n:'Islamic emerald',bg:['#f4fbf6','#d9efe2'],ink:'#0b3b2a',acc:'#0a6b4d',acc2:'#c8a24a',font:'serif',border:'geo'},
  night:{n:'Dark elegant',bg:['#141b34','#0b1022'],ink:'#f3ecd5',acc:'#e6c15a',acc2:'#8f7a2e',font:'serif',border:'double'},
  modern:{n:'Modern gradient',bg:['#ffffff','#eef2ff'],ink:'#111a36',acc:'#2338c9',acc2:'#0dbe76',font:'sans',border:'bar'},
  mono:{n:'Minimal mono',bg:['#ffffff','#ffffff'],ink:'#111111',acc:'#111111',acc2:'#777777',font:'sans',border:'single'},
  parch:{n:'Old parchment',bg:['#f6e9c8','#e9d3a1'],ink:'#3b2a14',acc:'#7a4e1d',acc2:'#a9772f',font:'serif',border:'double'},
  fun:{n:'Bright & fun',bg:['#fff8e6','#ffe6f0'],ink:'#2b1b4a',acc:'#e8590c',acc2:'#7048e8',font:'display',border:'dots'}};
var FONTS={serif:'"Newsreader","Iowan Old Style","Palatino Linotype",Georgia,"Hind Siliguri","Noto Sans Bengali",serif',sans:'"Instrument Sans","Segoe UI",Helvetica,Arial,"Hind Siliguri","Noto Sans Bengali",sans-serif',display:'"Bricolage Grotesque","Segoe UI",Helvetica,Arial,"Hind Siliguri","Noto Sans Bengali",sans-serif'};
function wrapLines(c,text,maxW){var out=[];String(text).split(/\n/).forEach(function(par){var words=par.split(/\s+/),line='';words.forEach(function(w){var t=line?line+' '+w:w;if(c.measureText(t).width>maxW&&line){out.push(line);line=w;}else line=t;});out.push(line);});return out;}
function star(c,x,y,r,n,ratio){c.beginPath();for(var i=0;i<n*2;i++){var a=Math.PI*i/n-Math.PI/2,rr=i%2?r*ratio:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();}
function drawCert(o,logoImg){
  var W=o.W,H2=o.H,cv=document.createElement('canvas');cv.width=W;cv.height=H2;var c=cv.getContext('2d'),S=STYLES[o.style]||STYLES.gold;
  var u=Math.min(W,H2)/100,ink=o.cInk||S.ink,acc=o.cAcc||S.acc,acc2=S.acc2,F=FONTS[o.font||S.font];
  var g=c.createLinearGradient(0,0,W,H2);g.addColorStop(0,o.cBg||S.bg[0]);g.addColorStop(1,o.cBg||S.bg[1]);c.fillStyle=g;c.fillRect(0,0,W,H2);
  /* ghost motif */
  c.save();c.globalAlpha=.06;c.fillStyle=acc;c.font='700 '+(Math.min(W,H2)*.9)+'px "Amiri","Noto Naskh Arabic",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('إقرأ',W/2,H2/2);c.restore();
  var pad=u*5;
  /* borders */
  c.strokeStyle=acc;c.fillStyle=acc;
  if(S.border==='single'||o.border==='single'){c.lineWidth=u*.5;c.strokeRect(pad,pad,W-2*pad,H2-2*pad);}
  if(S.border==='double'){c.lineWidth=u*1.1;c.strokeRect(pad,pad,W-2*pad,H2-2*pad);c.lineWidth=u*.3;c.strokeStyle=acc2;c.strokeRect(pad+u*1.8,pad+u*1.8,W-2*pad-u*3.6,H2-2*pad-u*3.6);}
  if(S.border==='ornate'){c.lineWidth=u*.9;c.strokeRect(pad,pad,W-2*pad,H2-2*pad);c.lineWidth=u*.3;c.strokeStyle=acc2;c.strokeRect(pad+u*1.6,pad+u*1.6,W-2*pad-u*3.2,H2-2*pad-u*3.2);
    [[pad,pad,1,1],[W-pad,pad,-1,1],[pad,H2-pad,1,-1],[W-pad,H2-pad,-1,-1]].forEach(function(k){c.save();c.translate(k[0],k[1]);c.scale(k[2],k[3]);c.fillStyle=acc;c.fillRect(-u*.3,-u*.3,u*9,u*1.6);c.fillRect(-u*.3,-u*.3,u*1.6,u*9);c.beginPath();c.arc(u*4.5,u*4.5,u*1.6,0,7);c.fillStyle=acc2;c.fill();c.restore();});}
  if(S.border==='geo'){c.lineWidth=u*.9;c.strokeRect(pad,pad,W-2*pad,H2-2*pad);var step=u*6,r=u*1.7,y0=pad-u*0,i;c.fillStyle=acc;
    for(i=pad+step/2;i<W-pad;i+=step){star(c,i,pad,r,8,.55);c.fill();star(c,i,H2-pad,r,8,.55);c.fill();}
    for(i=pad+step/2;i<H2-pad;i+=step){star(c,pad,i,r,8,.55);c.fill();star(c,W-pad,i,r,8,.55);c.fill();}
    c.fillStyle=acc2;[[pad,pad],[W-pad,pad],[pad,H2-pad],[W-pad,H2-pad]].forEach(function(p){star(c,p[0],p[1],u*3,8,.55);c.fill();});
    c.lineWidth=u*.3;c.strokeStyle=acc2;c.strokeRect(pad+u*3.2,pad+u*3.2,W-2*pad-u*6.4,H2-2*pad-u*6.4);}
  if(S.border==='bar'){var gg=c.createLinearGradient(0,0,W,0);gg.addColorStop(0,acc);gg.addColorStop(1,acc2);c.fillStyle=gg;c.fillRect(0,0,W,u*3.2);c.fillRect(0,H2-u*3.2,W,u*3.2);c.fillRect(0,0,u*1.2,H2);}
  if(S.border==='dots'){c.fillStyle=acc;var d;for(d=pad;d<W-pad;d+=u*4){c.beginPath();c.arc(d,pad,u*.9,0,7);c.fill();c.beginPath();c.arc(d,H2-pad,u*.9,0,7);c.fill();}c.fillStyle=acc2;for(d=pad;d<H2-pad;d+=u*4){c.beginPath();c.arc(pad,d,u*.9,0,7);c.fill();c.beginPath();c.arc(W-pad,d,u*.9,0,7);c.fill();}}
  var inner=pad+(S.border==='bar'?u*4:u*6),cx=W/2,maxW=W-2*inner,fs=o.fontScale||1;c.textAlign='center';c.textBaseline='alphabetic';
  /* build blocks */
  var blocks=[],tot=0;
  function block(h,fn){blocks.push({h:h,fn:fn});tot+=h;}
  if(o.basmala)block(u*5.5*fs,function(y){c.fillStyle=acc;c.font='600 '+u*4.2*fs+'px "Amiri","Noto Naskh Arabic",serif';c.fillText('بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ',cx,y+u*4*fs);});
  if(logoImg&&o.logo){var lh=Math.min(u*14,H2*.16)*fs;block(lh,function(y){c.drawImage(logoImg,cx-lh/2,y,lh,lh);});}
  if(o.org)block(u*4*fs,function(y){c.fillStyle=ink;c.globalAlpha=.75;c.font='700 '+u*2.7*fs+'px '+F;c.fillText(o.org.toUpperCase(),cx,y+u*3*fs,maxW);c.globalAlpha=1;});
  var hs=u*8*fs;c.font='700 '+hs+'px '+F;var hl=wrapLines(c,o.title||'',maxW);while(hl.length>2&&hs>u*3){hs*=.9;c.font='700 '+hs+'px '+F;hl=wrapLines(c,o.title||'',maxW);}
  block(hl.length*hs*1.08+u*1.5,function(y){c.fillStyle=acc;c.font='700 '+hs+'px '+F;hl.forEach(function(l,i){c.fillText(l,cx,y+hs*.9+i*hs*1.08,maxW);});
    c.fillStyle=acc2;c.fillRect(cx-u*10,y+hl.length*hs*1.08+u*.3,u*20,u*.5);});
  if(o.sub)block(u*4.2*fs,function(y){c.fillStyle=ink;c.globalAlpha=.8;c.font='italic 500 '+u*3.2*fs+'px '+F;c.fillText(o.sub,cx,y+u*3.2*fs,maxW);c.globalAlpha=1;});
  var ns=u*10.5*fs;c.font='700 '+ns+'px '+F;while(c.measureText(o.name||'').width>maxW&&ns>u*3){ns*=.93;c.font='700 '+ns+'px '+F;}
  block(ns*1.35,function(y){c.fillStyle=ink;c.font='700 '+ns+'px '+F;c.fillText(o.name||'',cx,y+ns,maxW);c.fillStyle=acc;c.globalAlpha=.55;c.fillRect(cx-Math.min(maxW*.45,c.measureText(o.name||'').width/2+u*3),y+ns*1.18,Math.min(maxW*.9,c.measureText(o.name||'').width+u*6),u*.35);c.globalAlpha=1;});
  var bs=u*3.3*fs;c.font='500 '+bs+'px '+F;var bl=wrapLines(c,o.body||'',maxW*.9);
  if(o.body)block(bl.length*bs*1.5,function(y){c.fillStyle=ink;c.font='500 '+bs+'px '+F;bl.forEach(function(l,i){c.fillText(l,cx,y+bs+i*bs*1.5,maxW*.92);});});
  if(o.score)block(u*5*fs,function(y){c.fillStyle=acc;c.font='700 '+u*3.6*fs+'px '+F;c.fillText(o.score,cx,y+u*3.8*fs,maxW);});
  /* footer */
  var fh=u*15*fs,avail=H2-2*inner-fh-tot,gap=Math.max(u*1.2,Math.min(u*6,avail/(blocks.length+0.5)));
  var y=inner+Math.max(0,(H2-2*inner-fh-tot-gap*(blocks.length-1))/2);
  blocks.forEach(function(b){b.fn(y);y+=b.h+gap;});
  var fy=H2-inner-fh+u*1.5;c.textBaseline='alphabetic';
  function sig(x,name,role){if(!name&&!role)return;c.strokeStyle=ink;c.globalAlpha=.6;c.lineWidth=u*.25;c.beginPath();c.moveTo(x-u*14*fs,fy+u*7*fs);c.lineTo(x+u*14*fs,fy+u*7*fs);c.stroke();c.globalAlpha=1;
    c.fillStyle=ink;c.font='700 '+u*2.6*fs+'px '+F;c.fillText(name||'',x,fy+u*5.4*fs,u*28*fs);c.globalAlpha=.7;c.font='500 '+u*2.1*fs+'px '+F;c.fillText(role||'',x,fy+u*10*fs,u*28*fs);c.globalAlpha=1;}
  var lx=inner+u*15*fs,rx=W-inner-u*15*fs;
  if(o.date){c.fillStyle=ink;c.font='700 '+u*2.6*fs+'px '+F;c.fillText(o.date,lx,fy+u*5.4*fs,u*28*fs);c.strokeStyle=ink;c.globalAlpha=.6;c.lineWidth=u*.25;c.beginPath();c.moveTo(lx-u*14*fs,fy+u*7*fs);c.lineTo(lx+u*14*fs,fy+u*7*fs);c.stroke();c.globalAlpha=.7;c.font='500 '+u*2.1*fs+'px '+F;c.fillText('Date',lx,fy+u*10*fs);c.globalAlpha=1;}
  sig(o.sig2?cx:rx,o.sig1,o.sig1r);if(o.sig2)sig(rx,o.sig2,o.sig2r);
  if(o.seal){var sx=cx,sr=u*6.2*fs,sy=fy+u*5.6*fs;if(o.sig2){sx=cx;}else sx=cx;
    if(!o.sig2){c.save();c.translate(sx,sy);c.fillStyle=acc;star(c,0,0,sr,16,.88);c.fill();c.fillStyle=acc2;c.beginPath();c.arc(0,0,sr*.74,0,7);c.fill();c.fillStyle=ink==='#f3ecd5'?'#141b34':'#fff';c.font='700 '+sr*.34+'px '+F;c.fillText('IQRA',0,-sr*.04);c.font='700 '+sr*.2+'px '+F;c.fillText('VOCAB',0,sr*.26);c.restore();}}
  if(o.id){c.fillStyle=ink;c.globalAlpha=.5;c.font='500 '+u*1.7*fs+'px '+F;c.textAlign='center';c.fillText('Certificate ID: '+o.id,cx,H2-inner+u*1.2);c.globalAlpha=1;}
  return cv;}
/* minimal PDF writer: one JPEG per page */
function makePdf(pages,wPt,hPt){
  var parts=[],len=0,offs=[];function push(x){var b=typeof x==='string'?new Uint8Array(x.length).map(function(_,i){return x.charCodeAt(i)&255;}):x;parts.push(b);len+=b.length;}
  function obj(n,str){offs[n]=len;push(n+' 0 obj\n'+str+'\nendobj\n');}
  push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');var N=pages.length,kids=[];
  for(var i=0;i<N;i++)kids.push((3+i*3)+' 0 R');
  obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids['+kids.join(' ')+']/Count '+N+'>>');
  for(var k=0;k<N;k++){var pg=pages[k],po=3+k*3,co=po+1,io=po+2;
    obj(po,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+wPt.toFixed(2)+' '+hPt.toFixed(2)+']/Contents '+co+' 0 R/Resources<</XObject<</Im0 '+io+' 0 R>>>>>>');
    var cs='q '+wPt.toFixed(2)+' 0 0 '+hPt.toFixed(2)+' 0 0 cm /Im0 Do Q';obj(co,'<</Length '+cs.length+'>>\nstream\n'+cs+'\nendstream');
    offs[io]=len;push(io+' 0 obj\n<</Type/XObject/Subtype/Image/Width '+pg.w+'/Height '+pg.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+pg.bytes.length+'>>\nstream\n');push(pg.bytes);push('\nendstream\nendobj\n');}
  var total=3+N*3,xr=len;push('xref\n0 '+total+'\n0000000000 65535 f \n');
  for(var j=1;j<total;j++)push(('0000000000'+offs[j]).slice(-10)+' 00000 n \n');
  push('trailer\n<</Size '+total+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF');
  var out=new Uint8Array(len),p=0;parts.forEach(function(b){out.set(b,p);p+=b.length;});return out;}
function dataToBytes(url){var b=atob(url.split(',')[1]),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a;}
function certStudio(){
  var cs=ST.cert=ST.cert||{};
  function V(k,d){return cs[k]!=null?cs[k]:d;}
  var today=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  var sizeSel=H('select');SIZES.forEach(function(s,i){sizeSel.append(H('option',{value:i},s[0]+(s[1]?' ('+s[1]+' × '+s[2]+' mm)':'')));});sizeSel.value=V('size',0);
  var cw=H('input',{type:'number',min:20,max:2000,value:V('cw',297)}),ch=H('input',{type:'number',min:20,max:2000,value:V('ch',210)}),unit=H('select');['mm','cm','in','px'].forEach(function(x){unit.append(H('option',{value:x},x));});unit.value=V('unit','mm');
  var dpi=H('select');[['110','Screen (fast)'],['200','Good'],['300','Print quality']].forEach(function(x){dpi.append(H('option',{value:x[0]},x[1]));});dpi.value=V('dpi','200');
  var styleSel=H('select');for(var k in STYLES)styleSel.append(H('option',{value:k},STYLES[k].n));styleSel.value=V('style','gold');
  var fontSel=H('select');[['','Style default'],['serif','Classic serif'],['sans','Clean sans'],['display','Bold display']].forEach(function(x){fontSel.append(H('option',{value:x[0]},x[1]));});fontSel.value=V('font','');
  var title=H('input',{type:'text',value:V('title','Certificate of Achievement')}),sub=H('input',{type:'text',value:V('sub','This certificate is proudly presented to')});
  var names=H('textarea',{placeholder:'One name per line. Several names make several certificates.',style:'min-height:70px'});names.value=V('names','Student Name');
  var body=H('textarea',{style:'min-height:70px'});body.value=V('body','for outstanding effort and achievement in {book}.');
  var book=H('input',{type:'text',value:V('book','IQRA VOCAB')}),score=H('input',{type:'text',placeholder:'e.g. Score: 92%  (optional)',value:V('score','')});
  var org=H('input',{type:'text',value:V('org','IQRA VOCAB · Learn with passion')}),date=H('input',{type:'text',value:V('date',today)});
  var s1=H('input',{type:'text',placeholder:'Signature name',value:V('s1','')}),s1r=H('input',{type:'text',placeholder:'Title',value:V('s1r','Director')}),s2=H('input',{type:'text',placeholder:'Second signature (optional)',value:V('s2','')}),s2r=H('input',{type:'text',placeholder:'Title',value:V('s2r','')});
  function chk(l,k,d){var i=H('input',{type:'checkbox'});i.checked=V(k,d);return{i:i,el:H('label',{class:'adm-ck'},i,l)};}
  var cB=chk('Bismillah on top','bis',true),cL=chk('Show app logo','logo',true),cS=chk('Show seal','seal',true),cI=chk('Certificate ID','id',true);
  var fscale=H('input',{type:'range',min:70,max:130,step:5,value:V('fs',100)});
  var cInk=H('input',{type:'color',class:'adm-sw',value:V('cink','#000000')}),cAcc=H('input',{type:'color',class:'adm-sw',value:V('cacc','#000000')}),cBg=H('input',{type:'color',class:'adm-sw',value:V('cbg','#ffffff')});
  var useC=chk('Use my own colours below','usec',false);
  /* templates: the exact Master Award and Set Mastery certificates that learners earn */
  var tplSel=H('select');[['custom','Custom design (free layout)'],['master','Master Award certificate'],['set','Set Mastery certificate']].forEach(function(x){tplSel.append(H('option',{value:x[0]},x[1]));});tplSel.value=V('tpl','custom');
  var FL_=(window.__IQAPP&&window.__IQAPP.FOLDERS)||[];
  var tFolder=H('select');FL_.forEach(function(f,i){tFolder.append(H('option',{value:i},f.name));});tFolder.value=V('tfi',0);
  var tNames=H('textarea',{placeholder:'One name per line. Several names make several certificates.',style:'min-height:70px'});tNames.value=V('tnames','Student Name');
  var tInst=H('input',{type:'text',placeholder:'Institution (optional)',value:V('tinst','')});
  var tSets=H('input',{type:'text',placeholder:'e.g. 1, 2, 3',value:V('tsets','1')});
  var tPct=H('input',{type:'number',min:0,max:100,value:V('tpct',96)}),tQn=H('input',{type:'number',min:1,max:500,value:V('tqn',30)}),tStreak=H('input',{type:'number',min:0,max:3650,value:V('tstreak',7)});
  var tPaper=H('input',{type:'text',placeholder:'Optional',value:V('tpaper','')}),tCode=H('input',{type:'text',placeholder:'Optional',value:V('tcode','')});
  var tDate=H('input',{type:'date',value:V('tdate',new Date().toISOString().slice(0,10))});
  var tSetOnly=H('div',{class:'adm-col'},field('Sets / weeks passed (e.g. 1, 2, 3)',tSets),field('Learning streak (days)',tStreak));
  var tMasterOnly=H('div',{class:'adm-g2'},field('Exam paper name',tPaper),field('Exam paper code',tCode));
  var tplBox=H('div',{class:'adm-col'},field('Who receives it (one name per line)',tNames),field('Folder',tFolder),field('Institution',tInst),H('div',{class:'adm-g3'},field('Score %',tPct),field('Questions',tQn),field('Date',tDate)),tSetOnly,tMasterOnly,
    H('div',{class:'adm-note'},'These are the exact certificates learners receive (A4 landscape): same artwork, wording, seal and signature.'));
  function isTpl(){return tplSel.value!=='custom';}
  function tplOpts(n){return{kind:tplSel.value,fi:+tFolder.value,name:n,inst:tInst.value,sets:tSets.value,pct:+tPct.value,n:+tQn.value,streak:+tStreak.value,paper:tPaper.value,code:tCode.value,t:tDate.value?new Date(tDate.value+'T12:00:00').getTime():Date.now()};}
  function tplCanvas(n,K){return window.__IQAPP.IQC.studio(tplOpts(n),K);}
  var logoImg=null,customLogo=V('clogo',null);
  function loadLogo(src,cb){var im=new Image();im.onload=function(){logoImg=im;cb&&cb();};im.onerror=function(){cb&&cb();};im.src=src;}
  function appLogoSrc(){if(customLogo)return customLogo;if(ST.theme&&ST.theme.logo)return ST.theme.logo;var sv=document.querySelector('.brand .mark svg');if(!sv)return null;var x=new XMLSerializer().serializeToString(sv);if(x.indexOf('xmlns=')<0)x=x.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x);}
  var logoUp=H('input',{type:'file',accept:'image/*',style:'display:none',onchange:function(ev){var f=ev.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){customLogo=r.result;loadLogo(customLogo,redraw);};r.readAsDataURL(f);}});
  var cvHost=H('div'),pageInfo=H('small',{style:'color:var(--ink-3)'});var idx=0;
  function dims(){var s=SIZES[+sizeSel.value],w=s[1],h=s[2];
    if(!w){var u=unit.value,f=u==='mm'?1:u==='cm'?10:u==='in'?25.4:25.4/96;w=(+cw.value||100)*f;h=(+ch.value||100)*f;}
    w=Math.max(20,Math.min(w,2000));h=Math.max(20,Math.min(h,2000));
    var d=+dpi.value,pxmm=d/25.4,W=Math.round(w*pxmm),H2=Math.round(h*pxmm),cap=4800;if(Math.max(W,H2)>cap){var q=cap/Math.max(W,H2);W=Math.round(W*q);H2=Math.round(H2*q);}
    return{wmm:w,hmm:h,W:W,H:H2};}
  function nameList(){var l=(isTpl()?tNames:names).value.split(/\n+/).map(function(x){return x.trim();}).filter(Boolean);return l.length?l:[''];}
  function opts(name,i,dm){var b=body.value.replace(/\{name\}/g,name).replace(/\{book\}/g,book.value).replace(/\{score\}/g,score.value).replace(/\{date\}/g,date.value);
    return{W:dm.W,H:dm.H,style:styleSel.value,font:fontSel.value||null,title:title.value,sub:sub.value,name:name,body:b,score:score.value,org:org.value,date:date.value,sig1:s1.value,sig1r:s1r.value,sig2:s2.value,sig2r:s2r.value,
      basmala:cB.i.checked,logo:cL.i.checked,seal:cS.i.checked,id:cI.i.checked?('IQ-'+new Date().getFullYear()+'-'+(1000+i+Math.floor(Math.random()*8999)).toString(36).toUpperCase()):null,fontScale:+fscale.value/100,
      cInk:useC.i.checked?cInk.value:null,cAcc:useC.i.checked?cAcc.value:null,cBg:useC.i.checked?cBg.value:null};}
  var rid=0;
  function redraw(){
    if(isTpl()){var nl0=nameList();if(idx>=nl0.length)idx=0;var my=++rid;
      tplCanvas(nl0[idx],1.5).then(function(cv){if(my!==rid)return;cv.className='adm-cv';cvHost.replaceChildren(cv);}).catch(function(){});
      pageInfo.textContent=(nl0.length>1?'Preview '+(idx+1)+' of '+nl0.length+' — ':'')+'A4 landscape · 297 × 210 mm';persist();return;}
    var dm=dims(),nl=nameList();if(idx>=nl.length)idx=0;var pv={W:Math.min(dm.W,900),H:Math.round(Math.min(dm.W,900)*dm.H/dm.W)};
    var o=opts(nl[idx],idx,pv);o.id=o.id?'IQ-PREVIEW':null;var cv=drawCert(o,logoImg);cv.className='adm-cv';cvHost.replaceChildren(cv);
    pageInfo.textContent=nl.length>1?'Preview '+(idx+1)+' of '+nl.length+' — '+Math.round(dm.wmm)+' × '+Math.round(dm.hmm)+' mm':Math.round(dm.wmm)+' × '+Math.round(dm.hmm)+' mm';
    cs.size=+sizeSel.value;persist();}
  function persist(){cs.tpl=tplSel.value;cs.tfi=+tFolder.value;cs.tnames=tNames.value;cs.tinst=tInst.value;cs.tsets=tSets.value;cs.tpct=tPct.value;cs.tqn=tQn.value;cs.tstreak=tStreak.value;cs.tpaper=tPaper.value;cs.tcode=tCode.value;cs.tdate=tDate.value;cs.cw=+cw.value;cs.ch=+ch.value;cs.unit=unit.value;cs.dpi=dpi.value;cs.style=styleSel.value;cs.font=fontSel.value;cs.title=title.value;cs.sub=sub.value;cs.names=names.value;cs.body=body.value;cs.book=book.value;cs.score=score.value;cs.org=org.value;cs.date=date.value;cs.s1=s1.value;cs.s1r=s1r.value;cs.s2=s2.value;cs.s2r=s2r.value;
    cs.bis=cB.i.checked;cs.logo=cL.i.checked;cs.seal=cS.i.checked;cs.id=cI.i.checked;cs.fs=+fscale.value;cs.cink=cInk.value;cs.cacc=cAcc.value;cs.cbg=cBg.value;cs.usec=useC.i.checked;cs.clogo=customLogo;try{save();}catch(e){}}
  function rawGet(f){return f;}
  function fileName(n,i){return 'certificate-'+(n?n.replace(/[^\wঀ-৿؀-ۿ]+/g,'_'):'blank')+(i!=null?'-'+(i+1):'');}
  function dl(blobOrBytes,name,type){var a=H('a',{href:URL.createObjectURL(blobOrBytes instanceof Blob?blobOrBytes:new Blob([blobOrBytes],{type:type})),download:name});document.body.append(a);a.click();setTimeout(function(){a.remove();},800);}
  function toJpegBytes(cv){return dataToBytes(cv.toDataURL('image/jpeg',.93));}
  function doPng(){if(isTpl()){var nl1=nameList();nl1.forEach(function(n,i){setTimeout(function(){tplCanvas(n,4).then(function(cv){cv.toBlob(function(b){dl(b,fileName(n,nl1.length>1?i:null)+'.png');},'image/png');});},i*500);});toast(nl1.length+' image'+(nl1.length>1?'s':'')+' downloading');return;}
    var dm=dims(),nl=nameList();nl.forEach(function(n,i){setTimeout(function(){drawCert(opts(n,i,dm),logoImg).toBlob(function(b){dl(b,fileName(n,nl.length>1?i:null)+'.png');},'image/png');},i*350);});toast(nl.length+' image'+(nl.length>1?'s':'')+' downloading');}
  function doShare(){var nl=nameList(),dm=isTpl()?null:dims();Promise.all(nl.map(function(n,i){return new Promise(function(res){var fin=function(cv){cv.toBlob(function(b){res({blob:b,name:fileName(n,nl.length>1?i:null)+'.png'});},'image/png');};if(isTpl())tplCanvas(n,4).then(fin);else fin(drawCert(opts(n,i,dm),logoImg));});})).then(function(fl){window.IQSHARE&&window.IQSHARE(fl.filter(function(f){return f.blob;}),'Certificate');});}
  function tplPdf(){var nl=nameList(),pages=[],p=Promise.resolve();nl.forEach(function(n){p=p.then(function(){return tplCanvas(n,3).then(function(cv){pages.push({bytes:toJpegBytes(cv),w:cv.width,h:cv.height});});});});
    p.then(function(){dl(makePdf(pages,841.89,595.28),(nl.length>1?'certificates-'+nl.length:fileName(nl[0]))+'.pdf','application/pdf');toast('PDF downloading');});}
  function doPdf(){if(isTpl()){tplPdf();return;}var dm=dims(),nl=nameList(),pages=nl.map(function(n,i){var cv=drawCert(opts(n,i,dm),logoImg);return{bytes:toJpegBytes(cv),w:cv.width,h:cv.height};});
    dl(makePdf(pages,dm.wmm*72/25.4,dm.hmm*72/25.4),(nl.length>1?'certificates-'+nl.length:fileName(nl[0]))+'.pdf','application/pdf');toast('PDF downloading');}
  function doPrint(){var dm=dims(),nl=nameList();var w=window.open('','_blank');if(!w){toast('Allow pop-ups to print');return;}
    if(isTpl()){Promise.all(nl.map(function(n){return tplCanvas(n,3);})).then(function(cvs){w.document.write('<title>Certificates</title><style>@page{size:297mm 210mm;margin:0}body{margin:0}img{display:block;width:297mm;height:210mm;page-break-after:always}</style>'+cvs.map(function(c){return '<img src="'+c.toDataURL('image/jpeg',.92)+'">';}).join('')+'<script>onload=function(){setTimeout(print,400)}<\/script>');w.document.close();});return;}
    w.document.write('<title>Certificates</title><style>@page{size:'+dm.wmm+'mm '+dm.hmm+'mm;margin:0}body{margin:0}img{display:block;width:'+dm.wmm+'mm;height:'+dm.hmm+'mm;page-break-after:always}</style>'+nl.map(function(n,i){return '<img src="'+drawCert(opts(n,i,dm),logoImg).toDataURL('image/jpeg',.92)+'">';}).join('')+'<script>onload=function(){setTimeout(print,400)}<\/script>');w.document.close();}
  var all=[tplSel,tNames,tFolder,tInst,tSets,tPct,tQn,tStreak,tPaper,tCode,tDate,sizeSel,cw,ch,unit,dpi,styleSel,fontSel,title,sub,names,body,book,score,org,date,s1,s1r,s2,s2r,fscale,cInk,cAcc,cBg,cB.i,cL.i,cS.i,cI.i,useC.i];
  all.forEach(function(el){el.addEventListener('input',function(){if(el===names||el===tNames)idx=0;redraw();});el.addEventListener('change',redraw);});
  var customRow=H('div',{class:'adm-g3'},field('Width',cw),field('Height',ch),field('Unit',unit));
  function syncCustom(){customRow.style.display=SIZES[+sizeSel.value][1]?'none':'';}sizeSel.addEventListener('change',syncCustom);syncCustom();
  var nav=H('div',{class:'adm-row sp'},H('button',{class:'adm-btn sm',type:'button',onclick:function(){var n=nameList().length;idx=(idx-1+n)%n;redraw();}},'‹ Prev'),pageInfo,H('button',{class:'adm-btn sm',type:'button',onclick:function(){var n=nameList().length;idx=(idx+1)%n;redraw();}},'Next ›'));
  var customBox=H('div',{class:'adm-col'},
    field('Page size',sizeSel),customRow,H('div',{class:'adm-g2'},field('Look',styleSel),field('Quality',dpi)),
    field('Who receives it (one name per line)',names),field('Heading',title),field('Line under heading',sub),field('Message  ({name} {book} {score} {date} work here)',body),
    H('div',{class:'adm-g2'},field('Course / book',book),field('Score or note',score)),
    H('div',{class:'adm-g2'},field('Organisation',org),field('Date',date)),
    H('div',{class:'adm-g2'},field('Signature 1',s1),field('Title',s1r)),H('div',{class:'adm-g2'},field('Signature 2',s2),field('Title',s2r)),
    H('div',{class:'adm-g2'},field('Text style',fontSel),field('Text size',fscale)),
    H('div',{class:'adm-row'},cB.el,cL.el,cS.el,cI.el),
    H('div',{class:'adm-row'},H('label',{class:'adm-btn sm',style:'cursor:pointer'},'Use my own logo',logoUp),H('button',{class:'adm-btn sm',type:'button',onclick:function(){customLogo=null;loadLogo(appLogoSrc(),redraw);}},'Use app logo')),
    useC.el,H('div',{class:'adm-g3'},field('Text colour',cInk),field('Accent',cAcc),field('Background',cBg)));
  var left=H('div',{class:'adm-col'},field('Template',tplSel),tplBox,customBox);
  function syncTpl(){var t=isTpl();customBox.style.display=t?'none':'';tplBox.style.display=t?'':'none';tSetOnly.style.display=tplSel.value==='set'?'':'none';tMasterOnly.style.display=tplSel.value==='master'?'':'none';}
  tplSel.addEventListener('change',function(){idx=0;if(tplSel.value==='master'&&+tQn.value===30)tQn.value=120;else if(tplSel.value==='set'&&+tQn.value===120)tQn.value=30;syncTpl();redraw();});syncTpl();
  var right=H('div',{class:'adm-col',style:'position:sticky;top:0;align-self:start'},cvHost,nav,
    H('div',{class:'adm-row'},H('button',{class:'adm-btn primary',type:'button',onclick:doPdf},ic('check'),'Download PDF'),H('button',{class:'adm-btn',type:'button',onclick:doPng},'Picture (PNG)'),H('button',{class:'adm-btn',type:'button',onclick:doShare},'Share'),H('button',{class:'adm-btn',type:'button',onclick:doPrint},'Print')),
    H('div',{class:'adm-note'},'Add several names to make one page each in a single PDF. Nothing is stored about the recipients.'));
  var m=modal('Certificate studio','shield',H('div',{class:'adm-split'},left,right),{big:true});m.card.classList.add('xl');
  var src=appLogoSrc();if(src)loadLogo(src,redraw);else redraw();
  (document.fonts&&document.fonts.ready||Promise.resolve()).then(redraw);
}

/* ---- the hub ---- */
function hubModal(){
  var M=!!(SESSION&&SESSION.role==='master');
  function late(o,k,a){return function(){var x=window[o];if(x&&typeof x[k]==='function')return x[k].apply(x,a||[]);toast('This part is still loading. Try again in a moment.');};}
  function btn(i,t,sub,fn,perm,cls){if(perm&&!can(perm))return null;return H('button',{class:'adm-hubb'+(cls?' '+cls:''),type:'button',onclick:function(){m.close();fn();}},ic(i),H('div',null,H('b',null,t),H('small',null,sub)));}
  var groups=[
    ['People & support',[
      M?btn('users','Admin access','See who signed in, unlock sets for them remotely',late('IQUA','open'),null,'iqua-hubb'):null,
      M?btn('chat','Support centre','Message anyone, blocked list, admins, every user\'s activity',late('IQSUP','master',['new']),null,'iqsup-hubb'):null,
      M?btn('bell','Activity alerts','Who joined and who earned a certificate',late('IQACT','open'),null,'iqact-hubb'):null,
      M?btn('award','Award holders','See every award holder and congratulate them',late('IQACT','holders'),null,'iqact-hubb2'):null,
      M?btn('unlock','Unlock sets on this device','Keep folders or single sets open, even after sign-out',unlockModal):null]],
    ['Messages to learners',[
      M?btn('send','Send notification','Live message to every user, no new file needed',noticeModal):null,
      M?btn('pen','Publish article','Formatted article in everyone\'s notifications',function(){noticeModal('article');}):null,
      M?btn('heart','Contribute invitation','Send or stop the \u201cMake it yours\u201d message',yoursModal):null]],
    ['Learning content',[
      btn('pen','Edit any word','Spelling, meanings, examples',wordManager,'add'),
      btn('book','Vocabulary books','Add or delete books, sets and words',bookManager,'add'),
      btn('quote','Motivational quotes','Add, edit, remove, bulk paste',quoteManager,'add'),
      btn('bars','Progress','Raise or lower any progress',progressModal,'progress')]],
    ['Exams & certificates',[
      btn('shield','Certificate studio','Any size, any style, any person',certStudio,'cert'),
      M?btn('quiz','Quiz studio','Build quizzes and share private links',function(){window.IQQUIZ&&IQQUIZ.open();}):null]],
    ['Look & rules',[
      btn('palette','Colours & logo','Make the app look yours',appearanceModal,'design'),
      btn('flag','Rules & announcement','Certificate score, message to all',rulesModal,'design')]],
    ['Edit & backup',[
      btn('pen','Edit text on screen','Tap any word in the app to change it',startEditing,'text'),
      btn('cloud','Backup, text changes, admins','Publish and manage access',adminModal),
      M?btn('key','Settings','Change the master email and password',settingsModal):null]],
    ['Learners & quizzes',[
      M?btn('users','Learners','Everyone who has joined',late('IQMASTER','users')):null,
      M?btn('quiz','Quiz links','Copy or open quiz and Set Mastery links',late('IQMASTER','links')):null,
      M?btn('unlock','Registration','Open, close or limit new accounts',late('IQJOIN','admin')):null,
      M?btn('unlock','Download Word','Turn the Word button on or off for everyone',late('IQJOIN','wordAdmin')):null]]
  ];
  var kids=[];
  groups.forEach(function(g){var it=g[1].filter(Boolean);if(!it.length)return;kids.push(H('div',{class:'adm-hub-sec'},g[0]));it.forEach(function(b){kids.push(b);});});
  var m=modal('Admin centre','gear',H('div',{class:'adm-f',style:'gap:12px'},H('div',{class:'adm-hub'},kids)),{big:true});}

/* ---------- master admin: keep sets open on this device (stays after sign-out) ---------- */
var UK='iqra.admin.unlock.v1',UFREE=7;   /* the first 7 sets of every folder are always open; only later sets can be locked */
var UL=(function(){try{var o=JSON.parse(lsGet(UK)||'null');return o&&typeof o==='object'&&o.f&&typeof o.f==='object'?o:{f:{}};}catch(e){return{f:{}};}})();
function ulSave(){try{localStorage.setItem(UK,JSON.stringify(UL));return true;}catch(e){return false;}}
function devOpen(id,k){var v=id&&UL.f[id];if(!v)return false;if(v===true)return true;return Array.isArray(v)&&v.indexOf(+k)>-1;}
IC.lock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2.2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
IC.unlock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2.2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>';
(function(){var s=H('style',{id:'adm-ul-css'},
'.adm-ul-top,.adm-ul-h{display:flex;align-items:center;gap:12px}.adm-ul-top{padding:12px 14px;border-radius:14px;border:1.5px solid var(--line,#DCE1EF);background:var(--surface-2,#F6F8FE)}'+
'.adm-ul-t{flex:1;min-width:0}.adm-ul-t b{display:block;font:700 14px/1.25 var(--f-display,sans-serif);color:var(--ink,#111A36);overflow-wrap:anywhere}.adm-ul-t small{display:block;margin-top:2px;font-size:11.5px;line-height:1.3;color:var(--ink-3,#76809F)}'+
'.adm-ul-sw{flex:none;position:relative;width:46px;height:28px;padding:0;border-radius:99px;border:0;cursor:pointer;background:var(--line,#C9D0E4);transition:background .18s;-webkit-tap-highlight-color:transparent}'+
'.adm-ul-sw::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.28);transition:transform .18s}'+
'.adm-ul-sw[aria-checked=true]{background:var(--good,#0DBE76)}.adm-ul-sw[aria-checked=true]::after{transform:translateX(18px)}.adm-ul-sw[aria-checked=mixed]{background:color-mix(in srgb,var(--good,#0DBE76) 45%,var(--line,#C9D0E4))}.adm-ul-sw[aria-checked=mixed]::after{transform:translateX(9px)}'+
'.adm-ul-sw:focus-visible,.adm-ul-c:focus-visible{outline:2px solid var(--brand,#2338C9);outline-offset:2px}'+
'.adm-ul-list{display:flex;flex-direction:column;gap:10px}.adm-ul-f{padding:11px 12px;border-radius:14px;border:1px solid var(--line,#DCE1EF);background:var(--surface,#fff)}'+
'.adm-ul-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:6px;margin-top:10px}'+
'.adm-ul-c{display:inline-flex;align-items:center;justify-content:center;gap:3px;height:34px;padding:0;border-radius:10px;border:1.5px solid var(--line,#DCE1EF);background:var(--surface-2,#F6F8FE);color:var(--ink-2,#47537A);font:700 12.5px/1 var(--f-ui,sans-serif);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .15s,border-color .15s,color .15s}'+
'.adm-ul-c svg{width:11px;height:11px;flex:none}.adm-ul-c:active{transform:scale(.95)}'+
'.adm-ul-c[aria-pressed=true]{background:color-mix(in srgb,var(--good,#0DBE76) 18%,var(--surface,#fff));border-color:var(--good,#0DBE76);color:var(--good-ink,#07804d)}'+
'.adm-ul-lg{font-size:11.5px;color:var(--ink-3,#76809F);margin:0}.adm-ul-st{font-size:12px;font-weight:600;color:var(--good-ink,#07804d);min-height:16px;margin:0}');
document.head.append(s);})();
function ulFolders(){var A=window.__IQAPP,F=(A&&A.FOLDERS)||[];return F.filter(function(f){return f&&f.id&&(f.sets||0)>UFREE;});}
var ulPend=0;
function ulRepaintApp(){if(ulPend)return;ulPend=requestAnimationFrame(function(){ulPend=0;try{window.__IQAPP&&window.__IQAPP.render();}catch(e){}slotRender();});}
function ulCount(f){var v=UL.f[f.id];if(v===true)return f.sets-UFREE;if(!Array.isArray(v))return 0;return v.filter(function(k){return k>=UFREE&&k<f.sets;}).length;}
function unlockModal(){
  if(!SESSION||SESSION.role!=='master'){toast('Only the master admin can change this');return;}
  var F=ulFolders();
  if(!F.length){toast('No folder has locked sets');return;}
  var stat=H('p',{class:'adm-ul-st',role:'status','aria-live':'polite'});
  var allSw=H('button',{class:'adm-ul-sw',type:'button',role:'switch','aria-label':'Keep every set of every folder open on this device'});
  var allSub=H('small',null,'');
  var rows=F.map(function(f){
    var sw=H('button',{class:'adm-ul-sw',type:'button',role:'switch','aria-label':'Keep every set of '+f.name+' open on this device'});
    var sub=H('small',null,'');var chips=[],grid=H('div',{class:'adm-ul-g'});
    for(var k=UFREE;k<f.sets;k++)(function(k){
      var c=H('button',{class:'adm-ul-c',type:'button','aria-pressed':'false','aria-label':(f.custom?bwl(k+1):'Set '+(k+1)),onclick:function(){toggleSet(f,k);}},String(k+1));
      chips[k]=c;grid.append(c);})(k);
    sw.onclick=function(){setFolder(f,ulCount(f)<f.sets-UFREE);};
    return{f:f,sw:sw,sub:sub,chips:chips,el:H('div',{class:'adm-ul-f'},H('div',{class:'adm-ul-h'},H('div',{class:'adm-ul-t'},H('b',null,f.name),sub),sw),grid)};
  });
  function done(msg){ulSave();refresh();ulRepaintApp();stat.textContent=msg||'Saved on this device';}
  function setFolder(f,on){if(on)UL.f[f.id]=true;else delete UL.f[f.id];done(on?f.name+': all sets kept open':f.name+': locks restored');}
  function setAll(on){F.forEach(function(f){if(on)UL.f[f.id]=true;else delete UL.f[f.id];});done(on?'Every set kept open':'All locks restored');}
  function toggleSet(f,k){
    var v=UL.f[f.id],a=v===true?Array.from({length:f.sets-UFREE},function(_,i){return i+UFREE;}):(Array.isArray(v)?v.slice():[]);
    var at=a.indexOf(k);if(at>-1)a.splice(at,1);else a.push(k);
    a.sort(function(x,y){return x-y;});
    if(a.length>=f.sets-UFREE)UL.f[f.id]=true;else if(a.length)UL.f[f.id]=a;else delete UL.f[f.id];
    done((f.custom?bwl(k+1):'Set '+(k+1))+(at>-1?' locked again':' kept open')+' in '+f.name);}
  function refresh(){
    var total=0,open=0;
    rows.forEach(function(r){var n=r.f.sets-UFREE,c=ulCount(r.f);total+=n;open+=c;
      r.sw.setAttribute('aria-checked',c===0?'false':c===n?'true':'mixed');
      r.sub.textContent=c===0?(n+' locked '+(r.f.custom?'weeks':'sets')+' (from '+(UFREE+1)+')'):c===n?'All '+n+' kept open':c+' of '+n+' kept open';
      r.chips.forEach(function(ch,k){if(!ch)return;var on=devOpen(r.f.id,k);ch.setAttribute('aria-pressed',on?'true':'false');
        if(on&&!ch.querySelector('svg'))ch.prepend(ic('unlock').firstChild);if(!on){var s=ch.querySelector('svg');if(s)s.remove();}});});
    allSw.setAttribute('aria-checked',open===0?'false':open===total?'true':'mixed');
    allSub.textContent=open===0?'Locks work normally on this device':open===total?'All sets are open on this device':open+' of '+total+' locked sets are open';
  }
  allSw.onclick=function(){var n=0,t=0;rows.forEach(function(r){n+=ulCount(r.f);t+=r.f.sets-UFREE;});setAll(n<t);};
  var body=H('div',{class:'adm-f',style:'gap:12px'},
    H('div',{class:'adm-note'},'Sets you keep open stay open on this device and browser, even after you sign out. The first '+UFREE+' sets of every folder are always open. Only the master admin can change this.'),
    H('div',{class:'adm-ul-top'},H('div',{class:'adm-ul-t'},H('b',null,'Keep every set open'),allSub),allSw),
    H('p',{class:'adm-ul-lg'},'Switch a whole folder on or off, or tap single sets below to keep them open.'),
    H('div',{class:'adm-ul-list'},rows.map(function(r){return r.el;})),stat);
  refresh();
  var m=modal('Unlock sets on this device','unlock',body,{big:true});
  return m;
}
IQADM.devOpen=devOpen;

/* expose a few things for the test-suite and for the app */
IQADM._st=function(){return ST;};
barRender();
})();

