
/* ============================================================================================
   IQRA quiz links (window.IQQL)
   · every lesson PDF carries a small QR on page 1: it opens  https://iqravocab.pages.dev/?q=<folder>:<sets>
   · the link is self-contained (no database): folder id + set numbers, e.g.  ?q=word-smart-1:1-5,8
     optional extras written by an admin:  &n=30 (questions)  &p=fast (pace)  &t=gms (question types g m s a)
   · opening it shows: sign in (result is saved to the profile) or continue without signing in.
     A learner who is already signed in goes straight to the quiz.
   · a learner who came through such a link must be signed in to download a certificate
   ============================================================================================ */
(function(){'use strict';
if(window.IQQL)return;
var BASE='https://iqraquiz.pages.dev/',SS='iq.ql',PWA='iq.pwa';
var TY={g:'gap',m:'mean',s:'syn',a:'ant',d:'dw',b:'bw',w:'wb',c:'sm',r:'rep',o:'opp',x:'db',y:'bd'},PACES={relaxed:1,standard:1,fast:1};
function ls(){try{return localStorage}catch(e){return null}}
function ss(){try{return sessionStorage}catch(e){return null}}
function app(){return window.__IQAPP||null}
function gd(){return window.__GD||null}
function signed(){try{return !!(gd()&&gd().isOn())}catch(e){return false}}
function native(){try{return !!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())}catch(e){return false}}
function standalone(){try{return !!(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}catch(e){return false}}
function android(){return /Android/i.test(navigator.userAgent||'')}
try{if((standalone()||native())&&ls())ls().setItem(PWA,'1')}catch(e){}

/* ---------------- sets <-> text ("1-5,8,10-12", 1-based) ---------------- */
function rangesOf(a){a=a.slice().sort(function(x,y){return x-y});var o=[],i=0;
  while(i<a.length){var j=i;while(j+1<a.length&&a[j+1]===a[j]+1)j++;o.push(j>i?(a[i]+1)+'-'+(a[j]+1):String(a[i]+1));i=j+1}
  return o.join(',')}
function parseRanges(t){var out=[];if(!t||t==='*')return out;
  String(t).split(',').forEach(function(p){var m=/^(\d{1,3})(?:-(\d{1,3}))?$/.exec(p);if(!m)return;
    var a=+m[1],b=m[2]?+m[2]:a;if(a<1||b<a||b-a>400)return;for(var i=a;i<=b;i++)if(out.indexOf(i-1)<0)out.push(i-1)});
  return out.sort(function(x,y){return x-y})}
function link(fid,sets,o){var q='?q='+fid;
  if(sets&&sets.length)q+=':'+rangesOf(sets);
  o=o||{};
  if(o.n&&o.n>0&&o.n!==20)q+='&n='+(o.n|0);
  if(o.pace&&PACES[o.pace]&&o.pace!=='standard')q+='&p='+o.pace;
  if(o.types){var t='',all=true;for(var k in TY){if(o.types[TY[k]]!==false)t+=k;else all=false}if(!all&&t)q+='&t='+t}
  return BASE+q}
function fh(id){return Array.from(id).reduce(function(a,c){return(a*31+c.charCodeAt(0))%17576},7)}
function a3(n){return String.fromCharCode(97+(n/676|0),97+(n/26|0)%26,97+n%26)}
function code(fid,set){var h=fh(fid);return a3(h)+a3((set*7919+h*13)%17576)}
function decode(c){if(!/^[a-z]{6}$/.test(c||''))return'';var v=function(t){return(t.charCodeAt(0)-97)*676+(t.charCodeAt(1)-97)*26+t.charCodeAt(2)-97},h=v(c.slice(0,3)),A=app(),f=A&&A.FOLDERS&&A.FOLDERS.filter(function(x){return x&&x.id&&fh(x.id)===h})[0];if(!f)return'';
  var inv=1;while(inv*7919%17576!==1)inv+=2;var n=((v(c.slice(3))-h*13)%17576+17576)%17576*inv%17576;return n>0&&n<1000?f.id+':'+n:''}
function parse(search){var u;try{u=new URLSearchParams(search)}catch(e){return null}
  var q=u.get('q');if(!q&&u.get('s'))q=decode(u.get('s'))||'?';if(!q)return null;
  var m=/^([a-z0-9][a-z0-9-]{0,40})(?::([0-9,\-]{1,160}))?$/.exec(q);if(!m)return{bad:true};
  var P={fid:m[1],sets:m[2]?parseRanges(m[2]):[],all:!m[2]},n=parseInt(u.get('n'),10);
  if(n>0)P.n=Math.min(n,999);
  var p=u.get('p');if(p&&PACES[p])P.pace=p;
  var t=u.get('t');if(t&&/^[gmsadbwcroxy]{1,12}$/.test(t)){P.types={gap:false,mean:false,syn:false,ant:false,dw:false,bw:false,wb:false,sm:false,rep:false,opp:false,db:false,bd:false};t.split('').forEach(function(c){P.types[TY[c]]=true})}
  if(u.get('x')==='m')P.mx=true;
  if(u.get('app')==='0')P.noapp=true;
  return P}
/* the address printed inside a lesson PDF: spec = the PDF button's spec, sets = 0-based set numbers */
function pdfUrl(spec,sets){var A=app();if(!A||!A.FOLDERS)return '';
  var fid=spec.k==='bar'?'barrons-1100':((A.FOLDERS[spec.fi]||{}).id);if(!fid)return '';
  var f=A.FOLDERS.filter(function(x){return x&&x.id===fid})[0],total=f&&f.sets;
  return link(fid,null)}   /* lesson PDFs print only the common link */

/* ---------------- QR (same encoder the certificates use) ---------------- */
/* ---------- QR encoder (no external libraries) ---------- */
const qlUtf8=s=>new TextEncoder().encode(s);
/* ---- QR code: Reed-Solomon over GF(256) ---- */
const QL_EXP=new Uint8Array(512),QL_LOG=new Uint8Array(256);(()=>{let x=1;for(let i=0;i<255;i++){QL_EXP[i]=x;QL_LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(let i=255;i<512;i++)QL_EXP[i]=QL_EXP[i-255]})();
const qlGmul=(a,b)=>a&&b?QL_EXP[QL_LOG[a]+QL_LOG[b]]:0;
function qlRsGen(n){let g=[1];for(let i=0;i<n;i++){const r=new Array(g.length+1).fill(0);for(let j=0;j<g.length;j++){r[j]^=g[j];r[j+1]^=qlGmul(g[j],QL_EXP[i])}g=r}return g}
function qlRsRem(data,n){const g=qlRsGen(n),r=new Array(n).fill(0);for(const d of data){const f=d^r.shift();r.push(0);for(let i=0;i<n;i++)r[i]^=qlGmul(g[i+1],f)}return r}
const qlQrRaw=v=>{let r=(16*v+128)*v+64;if(v>=2){const a=Math.floor(v/7)+2;r-=(25*a-10)*a-55;if(v>=7)r-=36}return r>>3};
function qlQrBase(v){const n=v*4+17,m=[],f=[];for(let i=0;i<n;i++){m.push(new Uint8Array(n));f.push(new Uint8Array(n))}
 const set=(x,y,d)=>{if(x>=0&&y>=0&&x<n&&y<n){m[y][x]=d?1:0;f[y][x]=1}};
 for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 [[3,3],[n-4,3],[3,n-4]].forEach(([x,y])=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(x+dx,y+dy,d!==2&&d!==4)}});
 if(v>1){const a=Math.floor(v/7)+2,st=v===32?26:Math.ceil((v*4+4)/(a*2-2))*2,p=[6];for(let q=n-7;p.length<a;q-=st)p.splice(1,0,q);
  p.forEach((x,i)=>p.forEach((y,j)=>{if((i===0&&j===0)||(i===0&&j===a-1)||(i===a-1&&j===0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(x+dx,y+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}))}
 if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1f25);const bits=v<<12|r;for(let i=0;i<18;i++){const b=(bits>>i)&1,a=n-11+i%3,c=Math.floor(i/3);set(a,c,b);set(c,a,b)}}
 qlQrFmt(m,f,n,0);return{n,m,f}}
function qlQrFmtBits(mask,ecl){const d=mask|((ecl|0)<<3);let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);return(d<<10|r)^0x5412}
function qlQrFmt(m,f,n,mask,ecl){const bits=qlQrFmtBits(mask,ecl),set=(x,y,d)=>{m[y][x]=d?1:0;f[y][x]=1},bt=i=>(bits>>i)&1;
 for(let i=0;i<=5;i++)set(8,i,bt(i));set(8,7,bt(6));set(8,8,bt(7));set(7,8,bt(8));for(let i=9;i<15;i++)set(14-i,8,bt(i));
 for(let i=0;i<8;i++)set(n-1-i,8,bt(i));for(let i=8;i<15;i++)set(8,n-15+i,bt(i));set(8,n-8,1)}
const QL_MASK=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
function qlQrPenalty(m,n){let p=0,dark=0;
 for(let d=0;d<2;d++)for(let a=0;a<n;a++){let run=1,h=0;for(let b=0;b<n;b++){const c=d?m[b][a]:m[a][b];if(b){const q=d?m[b-1][a]:m[a][b-1];if(c===q)run++;else{if(run>=5)p+=run-2;run=1}}
   h=((h<<1)&0x7ff)|c;if(b>=10&&(h===0x5d||h===0x5d0))p+=40}if(run>=5)p+=run-2}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(m[y][x])dark++;if(x<n-1&&y<n-1&&m[y][x]===m[y][x+1]&&m[y][x]===m[y+1][x]&&m[y][x]===m[y+1][x+1])p+=3}
 p+=(Math.ceil(Math.abs(dark*20-n*n*10)/(n*n))-1)*10;return p}
/* ---- certificate QR: plain text (byte mode), the lightest error correction (level L) and the smallest version that holds it, so the code stays simple and easy to scan ---- */
const QL_ECL=[0,7,10,15,20,26,18,20,24,30,18,20,24,26,30],QL_BLL=[0,1,1,1,1,1,2,2,2,2,4,4,4,4,4];
function qlQrBytes(text){const by=Array.from(qlUtf8(text)),dcap=x=>qlQrRaw(x)-QL_ECL[x]*QL_BLL[x];
 let v=1;while(v<=14&&4+(v<10?8:16)+8*by.length>dcap(v)*8)v++;if(v>14)throw new Error('qr size');
 const bits=[],put=(x,l)=>{for(let i=l-1;i>=0;i--)bits.push((x>>>i)&1)};put(4,4);put(by.length,v<10?8:16);by.forEach(b=>put(b,8));
 const cap=dcap(v)*8;put(0,Math.min(4,cap-bits.length));while(bits.length%8)bits.push(0);const dc=[];for(let i=0;i<bits.length;i+=8){let x=0;for(let j=0;j<8;j++)x=x<<1|bits[i+j];dc.push(x)}
 for(let pd=0xec;dc.length<dcap(v);pd^=0xec^0x11)dc.push(pd);
 const nb=QL_BLL[v],ec=QL_ECL[v],raw=qlQrRaw(v),sb=Math.floor(raw/nb),ns=nb-raw%nb,blocks=[];let k=0;
 for(let i=0;i<nb;i++){const len=sb-ec+(i<ns?0:1),d=dc.slice(k,k+len);k+=len;blocks.push({d,e:qlRsRem(d,ec)})}
 const all=[];for(let i=0;i<sb-ec+1;i++)blocks.forEach(b=>{if(i<b.d.length)all.push(b.d[i])});for(let i=0;i<ec;i++)blocks.forEach(b=>all.push(b.e[i]));
 const B=qlQrBase(v),n=B.n;let best=null,bp=1e9;
 for(let mk=0;mk<8;mk++){const m=B.m.map(r=>r.slice()),f=B.f;let i=0;
  for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<n;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?n-1-vert:vert;if(!f[y][x]){let bit=0;if(i<all.length*8)bit=(all[i>>3]>>(7-(i&7)))&1;i++;if(QL_MASK[mk](x,y))bit^=1;m[y][x]=bit}}}
  const f2=f.map(r=>r.slice());qlQrFmt(m,f2,n,mk,1);const pn=qlQrPenalty(m,n);if(pn<bp){bp=pn;best=m}}
 return{n,m:best,v}}
var QC={};
function matrix(text){if(QC[text])return QC[text];var r=qlQrBytes(text);QC[text]={n:r.n,m:r.m};return QC[text]}

/* ---------------- small UI kit ---------------- */
var css=document.createElement('style');css.id='iq-ql-css';
css.textContent='.ql-ov{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(10,16,34,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);padding:0;font-family:inherit;animation:qlF .2s ease}'+
'@media(min-width:560px){.ql-ov{align-items:center;padding:20px}}'+
'.ql-card{box-sizing:border-box;width:100%;max-width:440px;background:var(--card,#fff);color:var(--ink,#111A36);border-radius:26px 26px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom,0px));box-shadow:0 -10px 40px rgba(10,16,34,.25);animation:qlU .28s cubic-bezier(.2,.8,.2,1)}'+
'@media(min-width:560px){.ql-card{border-radius:26px;padding-bottom:22px}}'+
'.ql-card h3{margin:0 0 6px;font-size:1.28rem;line-height:1.25;font-weight:800;letter-spacing:-.01em}'+
'.ql-card p{margin:0 0 14px;font-size:.95rem;line-height:1.5;color:var(--ink-2,#46506f)}'+
'.ql-chip{display:flex;flex-direction:column;gap:2px;margin:0 0 14px;padding:12px 14px;border-radius:16px;background:color-mix(in srgb,#0DBE76 10%,var(--card,#fff));border:1px solid color-mix(in srgb,#0DBE76 28%,transparent)}'+
'.ql-chip b{font-size:1rem}.ql-chip span{font-size:.86rem;color:var(--ink-2,#46506f)}'+
'.ql-btn{box-sizing:border-box;width:100%;display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;margin:0 0 10px;padding:12px 16px;border-radius:16px;border:1.5px solid color-mix(in srgb,var(--ink,#111A36) 16%,transparent);background:transparent;color:inherit;font:inherit;font-weight:700;font-size:1rem;cursor:pointer}'+
'.ql-btn.p{background:#0DBE76;border-color:#0DBE76;color:#fff}'+
'.ql-btn:disabled{opacity:.6}.ql-btn small{display:block;font-weight:500;font-size:.78rem;opacity:.85}'+
'.ql-btn .t{display:flex;flex-direction:column;align-items:center;line-height:1.25}'+
'.ql-note{margin:4px 0 0;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,#E8A100 14%,var(--card,#fff));font-size:.84rem;line-height:1.45;color:var(--ink,#111A36)}'+
'.ql-err{margin:0 0 10px;font-size:.88rem;color:#C62828}'+
'.qlad{margin:12px 0 0;padding:12px;border-radius:16px;border:1px dashed color-mix(in srgb,#0DBE76 55%,transparent);background:color-mix(in srgb,#0DBE76 6%,transparent)}'+
'.qlad h4{margin:0 0 8px;font-size:.92rem;font-weight:800}'+
'.qlad .r{display:flex;flex-wrap:wrap;gap:8px}'+
'.qlad button{font:inherit;font-size:.86rem;font-weight:700;padding:9px 12px;border-radius:12px;border:1px solid color-mix(in srgb,var(--ink,#111A36) 18%,transparent);background:var(--card,#fff);color:inherit;cursor:pointer}'+
'.qlad input{box-sizing:border-box;width:100%;margin:8px 0 0;padding:9px 10px;border-radius:10px;border:1px solid color-mix(in srgb,var(--ink,#111A36) 18%,transparent);background:var(--card,#fff);color:inherit;font:inherit;font-size:.8rem}'+
'.qlad canvas{display:block;margin:10px auto 0;border-radius:10px;background:#fff}'+
'@keyframes qlF{from{opacity:0}to{opacity:1}}@keyframes qlU{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}';
document.head.appendChild(css);

function E(t,a,k){var e=document.createElement(t);if(a)for(var x in a){if(x==='class')e.className=a[x];else if(x==='text')e.textContent=a[x];else if(x.slice(0,2)==='on')e.addEventListener(x.slice(2),a[x]);else e.setAttribute(x,a[x])}
  (k||[]).forEach(function(c){if(c!=null)e.appendChild(typeof c==='string'?document.createTextNode(c):c)});return e}
function sheet(title,text){var ov=E('div',{class:'ql-ov',role:'dialog','aria-modal':'true','aria-label':title}),card=E('div',{class:'ql-card'});
  card.appendChild(E('h3',{text:title}));if(text)card.appendChild(E('p',{text:text}));ov.appendChild(card);document.body.appendChild(ov);
  var prev=document.body.style.overflow;document.body.style.overflow='hidden';
  return{ov:ov,card:card,add:function(n){card.appendChild(n);return n},close:function(){ov.remove();document.body.style.overflow=prev}}}
function btn(label,sub,cls,fn){var b=E('button',{class:'ql-btn'+(cls?' '+cls:''),type:'button',onclick:fn},[E('span',{class:'t'},[E('span',{text:label}),sub?E('small',{text:sub}):null])]);return b}

/* ---------------- opening a quiz link ---------------- */
function folderOf(fid){var A=app();if(!A||!A.FOLDERS)return null;return A.FOLDERS.filter(function(f){return f&&f.id===fid})[0]||null}
function setsText(P,f){if(P.all||!P.sets.length)return 'All sets';var s=P.sets.map(function(x){return x+1});
  return (f&&f.custom?'Week':'Set')+(s.length>1?'s ':' ')+rangesOf(P.sets)}
function cleanUrl(){try{history.replaceState(history.state,'',location.pathname+location.hash)}catch(e){}}
function begin(P){var B=window.__IQQLB;if(!B)return {ok:false,why:'app'};
  var r=B.start(P.fid,P.all?null:P.sets,{n:P.n,pace:P.pace,types:P.types,total:P.total,first:P.first,elapsed:P.elapsed});if(r.ok)cleanUrl();return r}
function failSheet(why){var s=sheet('This quiz link cannot be opened',why==='sets'?'The sets in this link are locked or no longer exist.':(why==='empty'?'There are no questions in these sets yet.':'The link is not valid or the book is no longer available.'));
  s.add(btn('Open IQRA VOCAB',null,'p',function(){s.close();cleanUrl()}))}
function startNow(P,done){var r=begin(P);if(!r.ok)failSheet(r.why);if(done)done(r)}

function installed(){var t=new Promise(function(res){setTimeout(function(){res(false)},1200)});
  var q=new Promise(function(res){try{if(navigator.getInstalledRelatedApps){navigator.getInstalledRelatedApps().then(function(l){res(!!(l&&l.length))},function(){res(false)})}else res(false)}catch(e){res(false)}});
  return Promise.race([q,t]).then(function(v){if(v)return true;try{return !!(ls()&&ls().getItem(PWA)==='1')}catch(e){return false}})}
function webUrl(P,noapp){var u=link(P.fid,P.all?null:P.sets,{n:P.n,pace:P.pace,types:P.types});return noapp?u+(u.indexOf('?')>=0?'&':'?')+'app=0':u}
function appUrl(P){var u=webUrl(P,false),q=u.slice(u.indexOf('?')),fb=webUrl(P,true);
  return 'intent://quiz'+q+'#Intent;scheme=iqravocab;S.browser_fallback_url='+encodeURIComponent(fb)+';end'}
/* installed-app choice: only Android browsers, only when the app is known to be installed */
function appChoice(P,cont){
  if(native()||standalone()||!android()||P.noapp)return cont();
  installed().then(function(yes){if(!yes)return cont();
    var s=sheet('Continue in the app?','IQRA VOCAB is installed on this phone. Where do you want to take this quiz?');
    s.add(btn('Open in the app','Best experience',' p',function(){s.close();cleanUrl();location.href=appUrl(P)}));
    s.add(btn('Continue in the browser',null,'',function(){s.close();cont()}))})}

function land(P){
  if(!P)return;
  if(P.bad){failSheet('link');return}
  var f=folderOf(P.fid);if(!f){failSheet('link');return}
  try{ss()&&ss().setItem(SS,'1')}catch(e){}
  /* quiz site quick start: the light page outside this frame has already asked the first questions */
  var L=null;try{L=window.parent!==window&&window.parent.__IQLITE}catch(e){}
  if(L&&!P.mx){L.ready({signed:signed,connect:function(){var g=gd();return g&&g.connect?g.connect():Promise.reject()},
    start:function(first,sec){P.n=P.n||(P.sets.length===1?40:25);P.total=P.n===25?720:P.n>=40?1200:P.n*29;P.first=first;P.elapsed=sec;return !!begin(P).ok}});return}
  var chip=function(){return E('div',{class:'ql-chip'},[E('b',{text:f.name||'Quiz'}),E('span',{text:setsText(P,f)+(P.n?' \u00b7 '+P.n+' questions':'')})])};
  var pick=function(){P.n=P.n||(P.sets.length===1?40:25);P.total=P.n>=40?1200:P.n*29;if(P.n===25)P.total=720;startNow(P)};   /* the link decides the size */
  var go=function(){if(P.mx){var B=window.__IQQLB;cleanUrl();if(!B||!B.mastery(P.fid,P.sets).ok)failSheet('sets');return}appChoice(P,pick)};
  if(signed()){go();return}                       /* already signed in: no login screen */
  var s=sheet('Attend the quiz','Choose how you want to take it.');
  s.card.insertBefore(chip(),s.card.children[2]||null);
  var err=E('p',{class:'ql-err',hidden:''});
  var bs=btn('Sign in with Google','Your result is saved to your profile and you can download your certificate','p',function(){
    bs.disabled=true;err.hidden=true;
    var g=gd();if(!g||!g.connect){bs.disabled=false;err.textContent='Sign-in is not ready yet. Please try again.';err.hidden=false;return}
    Promise.resolve(g.connect()).then(function(){
      if(signed()){s.close();go()}else{bs.disabled=false;err.textContent='Sign-in did not finish. Try again, or continue without signing in.';err.hidden=false}
    },function(){bs.disabled=false;err.textContent='Sign-in did not finish. Try again, or continue without signing in.';err.hidden=false})});
  var bg=btn('Continue without signing in','Your result is not saved to a profile','',function(){s.close();go()});
  s.add(bs);s.add(bg);s.add(err);
  s.add(E('div',{class:'ql-note',text:'Certificates can be downloaded only by signed-in learners. If you want one, sign in before you start.'}))}

/* ---------------- certificates: signed-in only, for people who arrived through a quiz link ---------------- */
function certGate(){
  var from=false;try{from=!!(ss()&&ss().getItem(SS)==='1')}catch(e){}
  if(!from||signed())return false;
  var s=sheet('Sign in to download your certificate','Certificates are available only to signed-in learners. Sign in with Google and your results stay in your profile.');
  var err=E('p',{class:'ql-err',hidden:''});
  s.add(btn('Sign in with Google',null,'p',function(){
    var g=gd();if(!g||!g.connect){err.textContent='Sign-in is not ready yet. Please try again.';err.hidden=false;return}
    Promise.resolve(g.connect()).then(function(){if(signed()){s.close();try{ss().removeItem(SS)}catch(e){}var t=E('div',{class:'vc-toast',role:'status',text:'Signed in. Tap the certificate button again.'});document.body.appendChild(t);setTimeout(function(){t.remove()},3200)}else{err.textContent='Sign-in did not finish. Please try again.';err.hidden=false}})}));
  s.add(btn('Not now',null,'',function(){s.close()}));s.add(err);
  return true}

/* ---------------- admin: build a link for the sets chosen in the quiz panel ---------------- */
function isAdmin(){try{if(!window.IQADM)return false;
  if(IQADM.isMaster()||IQADM.unlocked())return true;
  /* an admin's e-mail signed in as an ordinary Google user is enough, no admin-centre login needed */
  return !!(signed()&&IQADM.isAdminEmail&&IQADM.isAdminEmail(ls()&&ls().getItem('gsync.mail')))}catch(e){return false}}
function drawQr(cv,text,px){var q=matrix(text),n=q.n,u=Math.floor(px/(n+8))||1,W=u*(n+8);cv.width=cv.height=W;var c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,W,W);c.fillStyle='#0b1220';
  for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(q.m[y][x])c.fillRect((x+4)*u,(y+4)*u,u,u);cv.style.width=cv.style.height=Math.round(W/(window.devicePixelRatio||1))+'px'}
function adminRow(cfg,k){
  if(!isAdmin())return null;var A=app(),f=A&&A.FOLDERS&&A.FOLDERS[k];if(!f||!f.id)return null;
  var out=E('input',{type:'text',readonly:'',placeholder:'The link appears here','aria-label':'Quiz link'}),cv=E('canvas',{hidden:''}),cur='';
  var make=function(whole){
    var o={n:cfg.n,pace:cfg.pace,types:cfg.types};
    if(!whole&&!cfg.sets.length){out.value='Choose at least one set first.';cur='';cv.hidden=true;return ''}
    cur=link(f.id,whole?null:cfg.sets,o);out.value=cur;return cur};
  var copy=function(txt){try{navigator.clipboard.writeText(txt).then(function(){out.select()},function(){out.select();document.execCommand('copy')})}catch(e){out.select();try{document.execCommand('copy')}catch(x){}}};
  var row=E('div',{class:'r'},[
    E('button',{type:'button',text:'Copy link (chosen sets)',onclick:function(){var u=make(false);if(u)copy(u)}}),
    E('button',{type:'button',text:'Copy link (whole folder)',onclick:function(){var u=make(true);if(u)copy(u)}}),
    E('button',{type:'button',text:'Share',onclick:function(){var u=cur||make(false);if(!u)return;if(navigator.share){navigator.share({title:'IQRA VOCAB quiz',text:'Attend this quiz on IQRA VOCAB',url:u}).catch(function(){})}else copy(u)}}),
    E('button',{type:'button',text:'Show QR',onclick:function(){var u=cur||make(false);if(!u)return;cv.hidden=false;drawQr(cv,u,200)}})]);
  return E('div',{class:'qlad'},[E('h4',{text:'Share this quiz (admin)'}),row,out,cv])}

/* ---------------- boot ---------------- */
function boot(){
  var P=parse(location.search);if(P)setTimeout(function(){land(P)},350);
  try{var C=window.Capacitor,AP=C&&C.Plugins&&C.Plugins.App;
    if(AP&&AP.addListener)AP.addListener('appUrlOpen',function(ev){try{var u=String(ev&&ev.url||''),i=u.indexOf('?');if(i<0)return;var Q=parse(u.slice(i));if(Q)land(Q)}catch(e){}});
    if(AP&&AP.getLaunchUrl)AP.getLaunchUrl().then(function(r){var u=r&&r.url;if(!u)return;var i=u.indexOf('?');if(i<0)return;var Q=parse(u.slice(i));if(Q&&Q.fid)setTimeout(function(){land(Q)},500)}).catch(function(){})}catch(e){}
}
window.IQQL={code:code,link:link,parse:parse,pdfUrl:pdfUrl,matrix:matrix,adminRow:adminRow,certGate:certGate,land:land,rangesOf:rangesOf};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

