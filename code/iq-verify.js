
/* ============================================================================================
   ONLINE CERTIFICATE VERIFICATION  (window.IQVER)
   · The QR code on every certificate (Set Mastery and Master Award) opens
         <app address>?verify=<authentication code>
     which shows a public, premium "Verified" page with the result and the award holder.
   · When a learner generates a certificate, the app records its data once under  verify/{code}.
     The server (Firestore rules) checks every record before it is accepted: the learner is signed in with a verified
     Google account, the score matches the correct answers, the pass mark is reached, the time is stamped by the server
     (it cannot be back-dated), and a recorded certificate can never be changed afterwards (only the master admin can delete it). Certificates issued by the master admin (admin bypass) are recorded the same way.
     Anyone may read one code at a time; nobody may list them.
   · If the learner is offline or not signed in, the record waits on the device and is recorded as soon as possible.
   · Needs the rule block for  verify/{code}  shown in Admin centre > Activity alerts (IQACT.rules): paste it once.
   ============================================================================================ */
(function(){'use strict';
if(window.IQVER)return;
var CFG={apiKey:"AIzaSyDNgKIh4CYkbCMbbvsyhb0aCPG4fsSAixs",authDomain:"iqravocab-c3e63.firebaseapp.com",projectId:"iqravocab-c3e63",storageBucket:"iqravocab-c3e63.firebasestorage.app",messagingSenderId:"1058920337301",appId:"1:1058920337301:web:b60a671fedd24fa041309c"};
var BASE='https://www.gstatic.com/firebasejs/10.12.2/';
/* "gsync." keys stay on this device (they are never copied into the cloud sync) */
var VP='gsync.vpend';

var ls=function(k){try{return localStorage.getItem(k);}catch(e){return null;}};
var lw=function(k,v){try{localStorage.setItem(k,v);}catch(e){}};
var J=function(s,d){try{var v=JSON.parse(s);return v==null?d:v;}catch(e){return d;}};
function mk(tag,a){var e=document.createElement(tag);a=a||{};for(var k in a){var v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}
  for(var i=2;i<arguments.length;i++){var c=arguments[i];(Array.isArray(c)?c:[c]).forEach(function(x){if(x==null||x===false)return;e.append(x.nodeType?x:document.createTextNode(String(x)));});}return e;}
function dtxt(t){return new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});}
function dur(s){if(s==null)return '\u2014';var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+' h ':'')+m+' min '+String(x).padStart(2,'0')+' s';}
function clean(o){var r={};Object.keys(o).forEach(function(k){var v=o[k];if(v===undefined||v===null||(typeof v==='number'&&!isFinite(v)))return;r[k]=v;});return r;}
function tmo(p,ms){return new Promise(function(res,rej){var t=setTimeout(function(){rej(new Error('timeout'));},ms);p.then(function(v){clearTimeout(t);res(v);},function(e){clearTimeout(t);rej(e);});});}
var TT=0;
function toast(m){var t=mk('div',{class:'hcv-toast',role:'status'},m);document.body.append(t);setTimeout(function(){t.classList.add('in');},20);clearTimeout(TT);TT=setTimeout(function(){t.classList.remove('in');setTimeout(function(){t.remove();},320);},3000);}

/* ---------- Firebase (the app's shared default project) ---------- */
var fb=null,fbP=null;
function load(){
  if(fb)return Promise.resolve(fb);
  if(fbP)return fbP;
  fbP=Promise.all([import(BASE+'firebase-app.js'),import(BASE+'firebase-auth.js'),import(BASE+'firebase-firestore.js')]).then(function(a){
    var app=a[0].getApps().length?a[0].getApp():a[0].initializeApp(CFG);
    fb={au:a[1],fs:a[2],auth:a[1].getAuth(app),db:a[2].getFirestore(app)};return fb;
  }).catch(function(e){fbP=null;throw e;});
  return fbP;}
function user(){return load().then(function(f){
  if(f.auth.currentUser&&f.auth.currentUser.email)return f.auth.currentUser;
  return new Promise(function(res){var un=f.au.onAuthStateChanged(f.auth,function(u){try{un();}catch(e){}res(u&&u.email?u:null);});});});}
function signIn(){return load().then(function(f){return window.IQAUTH.signIn(f.au,f.auth);}).then(function(r){return r.user;});}

/* ============================================================================================
   1 · publishing the verified record of a certificate  (verify/{code})
   ============================================================================================ */
function qGet(){var o=J(ls(VP),{});return o&&typeof o==='object'?o:{};}
function qAdd(d){var o=qGet();o[d.auth]=d;var k=Object.keys(o);if(k.length>30)delete o[k[0]];lw(VP,JSON.stringify(o));}
function qDel(a){var o=qGet();delete o[a];lw(VP,JSON.stringify(o));}
function writeVerify(u,d){return load().then(function(f){
  var now=Date.now(),ref=f.fs.doc(f.db,'verify',d.auth),data=clean({auth:d.auth,k:d.k,n:String(d.n||'').slice(0,80),inst:String(d.inst||'').slice(0,80),book:String(d.book||'').slice(0,80),lab:String(d.lab||'').slice(0,60),
    pct:+d.pct||0,right:+d.right||0,nq:+d.nq||0,hints:d.hints|0,tt:d.tt,t:+d.t||now,cid:String(d.cid||'').slice(0,40),fid:String(d.fid||'').slice(0,40),uid:u.uid,u:now,v:1,at:f.fs.serverTimestamp()});
  /* a recorded certificate is final: if the code is already there, there is nothing more to do */
  return f.fs.getDoc(ref).then(function(s){return s&&s.exists();},function(){return false;}).then(function(there){if(there)return;return f.fs.setDoc(ref,data);});});}
/* 'ok' (published) · 'signin' (kept until the learner signs in) · 'queued' (kept until the cloud answers) */
function publish(d){
  if(!d||!d.auth)return Promise.resolve('ok');
  if(ls('gsync.on')!=='1'){qAdd(d);return Promise.resolve('signin');}
  return tmo(user().then(function(u){
    if(!u){qAdd(d);return 'signin';}
    return writeVerify(u,d).then(function(){qDel(d.auth);return 'ok';});
  }),5000).catch(function(){qAdd(d);return 'queued';});}
function flush(){
  var o=qGet(),ks=Object.keys(o);if(!ks.length)return;
  user().then(function(u){if(!u)return;var p=Promise.resolve();
    ks.forEach(function(k){p=p.then(function(){return writeVerify(u,o[k]).then(function(){qDel(k);}).catch(function(){});});});}).catch(function(){});}

/* ============================================================================================
   2 · the public verification page (opened by scanning the QR code on a certificate)
   ============================================================================================ */
function showVerify(code0){
  if(!document.getElementById('iqv-fonts'))document.head.append(mk('link',{id:'iqv-fonts',rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500;1,700&display=swap'}));
  var ov=mk('div',{class:'hcv',role:'dialog','aria-modal':'true','aria-label':'Certificate verification'}),inn=mk('div',{class:'hcv-in'});
  ov.append(mk('i',{class:'hcv-glow','aria-hidden':'true'}),inn);document.body.append(ov);
  function close(){ov.remove();try{var u=new URL(location.href);u.searchParams.delete('verify');history.replaceState(null,'',u.pathname+u.search+(/verify=/.test(u.hash)?'':u.hash));}catch(e){}}
  function norm(x){return String(x||'').toUpperCase().replace(/[^A-Z0-9]/g,'');}
  function link(c){var b='';try{b=location.origin+location.pathname;}catch(e){}return b+'?verify='+c;}
  function brand(){return mk('div',{class:'hcv-brand'},mk('b',null,'IQRA VOCAB'),mk('small',null,'LEARN WITH PASSION'));}
  function again(){var inp=mk('input',{type:'text',maxlength:'12',placeholder:'Enter another code',autocapitalize:'characters',spellcheck:'false','aria-label':'Authentication code'});
    var go=function(){check(inp.value);};inp.addEventListener('keydown',function(e){if(e.key==='Enter')go();});
    return mk('div',{class:'hcv-chk'},inp,mk('button',{type:'button',onclick:go},'Check'));}
  function foot(c){
    var kids=[];
    if(c)kids.push(mk('div',{class:'hcv-acts'},
      mk('button',{type:'button',onclick:function(){var u=link(c);if(navigator.share){navigator.share({title:'IQRA VOCAB certificate',url:u}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){toast('Link copied');},function(){});}}},'Share this proof'),
      mk('button',{type:'button',class:'g',onclick:close},'Open IQRA VOCAB')));
    else kids.push(mk('div',{class:'hcv-acts'},mk('button',{type:'button',class:'g',onclick:close},'Open IQRA VOCAB')));
    kids.push(mk('div',{class:'hcv-small'},'Check another certificate'),again(),mk('div',{class:'hcv-foot'},'Verified by IQRA Vocab\u2019s authentication system \u00b7 iqravocab@gmail.com'));
    return kids;}
  function frame(kids,c){inn.replaceChildren.apply(inn,[brand()].concat(kids,foot(c)));ov.scrollTop=0;}
  function ring(p){
    var R=52,C=2*Math.PI*R,svg='<svg viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="hcvg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b08a3e"/><stop offset="1" stop-color="#f6e3a1"/></linearGradient></defs>'+
      '<circle cx="64" cy="64" r="'+R+'" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="9"/>'+
      '<circle class="hcv-arc" cx="64" cy="64" r="'+R+'" fill="none" stroke="url(#hcvg)" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+C.toFixed(1)+'" transform="rotate(-90 64 64)" style="--to:'+(C*(1-Math.max(0,Math.min(100,p))/100)).toFixed(1)+'"/></svg>';
    return mk('div',{class:'hcv-ring',html:svg},mk('div',null,mk('b',null,(Math.round(p*10)/10)+'%'),mk('small',null,'SCORE')));}
  function tile(k,v){return mk('div',{class:'hcv-t'},mk('b',null,String(v)),mk('span',null,k));}
  function rowv(k,v){return mk('div',{class:'hcv-r'},mk('span',null,k),mk('b',null,String(v==null||v===''?'\u2014':v)));}
  function paint(st,d,c){
    if(st==='load')return frame([mk('div',{class:'hcv-msg'},mk('i',{class:'hcv-sp'}),mk('b',null,'Checking certificate'),mk('span',null,c))]);
    if(st==='bad')return frame([mk('div',{class:'hcv-msg no'},mk('b',null,'Enter the 6-character code'),mk('span',null,'The authentication code is printed on the certificate, beside the QR code.'))]);
    if(st==='no')return frame([mk('div',{class:'hcv-msg no'},mk('div',{class:'hcv-badge no','aria-hidden':'true'},'\u2717'),mk('b',null,'No certificate found'),mk('span',null,'Nothing is recorded under the code '+c+'. It may be mistyped, or the certificate may not be genuine.'))]);
    if(st==='err')return frame([mk('div',{class:'hcv-msg no'},mk('b',null,'Could not check right now'),mk('span',null,'Please check your internet connection and try again.'),mk('button',{type:'button',class:'hcv-retry',onclick:function(){check(c);}},'Try again'))]);
    var M=d.k==='M',code=d.auth||c,tiles=[tile('Correct',d.nq?d.right+' / '+d.nq:'\u2014'),tile('Hints used',d.hints|0)];
    if(M&&d.tt!=null)tiles.push(tile('Exam time',dur(d.tt)));
    tiles.push(tile('Awarded',d.t?dtxt(d.t):'\u2014'));
    frame([
      mk('div',{class:'hcv-seal'},mk('i',{class:'hcv-badge','aria-hidden':'true'},'\u2713'),mk('h1',null,'Verified'),mk('p',{class:'hcv-sub'},'Genuine IQRA VOCAB certificate \u00b7 authenticity confirmed')),
      mk('div',{class:'hcv-card'},
        mk('div',{class:'hcv-aw'},M?'Master Award':'Set Mastery'+(d.lab?' \u00b7 '+d.lab:'')),
        mk('div',{class:'hcv-rule','aria-hidden':'true'},mk('i'),mk('b',null,'\u2726'),mk('i')),
        mk('div',{class:'hcv-pre'},'Awarded to'),mk('div',{class:'hcv-nm'},d.n||'\u2014'),d.inst?mk('div',{class:'hcv-in2'},d.inst):null,
        mk('div',{class:'hcv-book'},d.book||''),
        mk('div',{class:'hcv-res'},ring(+d.pct||0),mk('div',{class:'hcv-tiles'},tiles))),
      mk('div',{class:'hcv-det'},mk('div',{class:'hcv-dh'},'Certificate details'),rowv('Award holder',d.n),rowv('Book',d.book),rowv('Award',M?'Master Award':'Set Mastery'+(d.lab?' \u00b7 '+d.lab:'')),rowv('Result',(d.pct!=null?d.pct+'%':'')+(d.nq?' ('+d.right+' of '+d.nq+' correct)':'')),rowv('Certificate no.',d.cid),mk('div',{class:'hcv-r hcv-cd'},mk('span',null,'Authentication code'),mk('code',null,code)),(d.at&&d.at.toMillis?rowv('Recorded online',dtxt(d.at.toMillis())):null))
    ],code);}
  function check(raw){
    var c=norm(raw);if(c.length!==6){paint('bad');return;}
    paint('load',null,c);
    load().then(function(f){return f.fs.getDoc(f.fs.doc(f.db,'verify',c));}).then(function(s){if(s&&s.exists())paint('ok',s.data()||{},c);else paint('no',null,c);}).catch(function(){paint('err',null,c);});}
  check(code0);
}

/* ---------- styles ---------- */
function css(){
  if(document.getElementById('iq-ver-css'))return;
  var s=mk('style',{id:'iq-ver-css'});
  s.textContent=[
  '.hcv{position:fixed;inset:0;z-index:2147482000;overflow:auto;background:radial-gradient(120% 80% at 50% -10%,#1d3a7c 0%,#0e1c42 48%,#070d20 100%);color:#f3ecd5;font:500 .95rem/1.45 var(--f-ui,system-ui,sans-serif);padding:max(18px,env(safe-area-inset-top)) 16px 30px;-webkit-font-smoothing:antialiased}',
  '.hcv-glow{position:fixed;inset:-20% -10% auto -10%;height:60%;background:radial-gradient(50% 60% at 50% 30%,rgba(224,194,106,.22),transparent 70%);pointer-events:none;animation:hcvg 7s ease-in-out infinite alternate}',
  '@keyframes hcvg{from{opacity:.55;transform:scale(1)}to{opacity:1;transform:scale(1.08)}}',
  '.hcv-in{position:relative;width:min(100%,480px);margin:0 auto;display:grid;gap:16px;justify-items:center;text-align:center}',
  '.hcv-brand{display:grid;gap:4px;margin-top:6px}.hcv-brand b{font:700 1.08rem/1 "Cinzel","Cormorant Garamond",Georgia,serif;letter-spacing:.36em;padding-left:.36em;color:#fff}.hcv-brand small{font:600 .58rem/1 var(--f-ui,system-ui);letter-spacing:.34em;padding-left:.34em;color:#d9b84f}',
  '.hcv-seal{display:grid;gap:6px;justify-items:center;animation:hcvu .7s .05s both}',
  '.hcv-badge{position:relative;width:78px;height:78px;border-radius:50%;display:grid;place-items:center;font:800 2.4rem/1 var(--f-ui,system-ui);font-style:normal;color:#10234a;background:linear-gradient(135deg,#b08a3e,#f6e3a1 55%,#c9a24d);box-shadow:0 0 0 7px rgba(217,184,79,.16),0 0 0 14px rgba(217,184,79,.07),0 16px 34px -8px rgba(217,184,79,.6);animation:hcvp .8s cubic-bezier(.2,1.4,.4,1) both}',
  '.hcv-badge.no{background:linear-gradient(135deg,#8c2a3a,#e0707f);color:#fff;box-shadow:0 0 0 7px rgba(224,112,127,.16)}',
  '@keyframes hcvp{from{transform:scale(.3) rotate(-30deg);opacity:0}to{transform:none;opacity:1}}@keyframes hcvu{from{transform:translateY(14px);opacity:0}to{transform:none;opacity:1}}',
  '.hcv h1{margin:6px 0 0;font:700 2rem/1 "Cinzel","Cormorant Garamond",Georgia,serif;letter-spacing:.2em;padding-left:.2em;background:linear-gradient(180deg,#fff7da,#e0c26a);-webkit-background-clip:text;background-clip:text;color:transparent}',
  '.hcv-sub{margin:0;color:#b9c4e6;font-size:.84rem;letter-spacing:.02em}',
  '.hcv-card{position:relative;width:100%;box-sizing:border-box;border-radius:22px;padding:22px 18px 18px;background:linear-gradient(165deg,rgba(255,255,255,.12),rgba(255,255,255,.03));border:1px solid rgba(217,184,79,.6);box-shadow:0 30px 60px -26px rgba(0,0,0,.8),inset 0 0 0 5px rgba(7,13,32,.6),inset 0 0 0 6px rgba(217,184,79,.28);animation:hcvu .7s .2s both;overflow:hidden}',
  '.hcv-card:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.1) 50%,transparent 65%);transform:translateX(-120%);animation:hcvs2 4.5s 1.1s ease-in-out infinite;pointer-events:none}@keyframes hcvs2{to{transform:translateX(120%)}}',
  '.hcv-aw{font:700 .72rem/1.3 var(--f-ui,system-ui);letter-spacing:.26em;text-transform:uppercase;color:#e0c26a}',
  '.hcv-rule{display:flex;align-items:center;gap:10px;margin:12px 20px 10px;color:#d9b84f}.hcv-rule i{flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(217,184,79,.7))}.hcv-rule i:last-child{transform:scaleX(-1)}.hcv-rule b{font-size:.8rem}',
  '.hcv-pre{font:italic 500 .95rem/1 "Cormorant Garamond",Georgia,serif;color:#aab5d8}',
  '.hcv-nm{margin:8px 0 2px;font:italic 700 2rem/1.1 "Cormorant Garamond","Palatino Linotype",Georgia,serif;color:#fff;overflow-wrap:anywhere}',
  '.hcv-in2{color:#cdd5ee;font-size:.88rem}.hcv-book{margin-top:8px;font:700 .8rem/1.3 var(--f-ui,system-ui);letter-spacing:.08em;color:#f0d98a;text-transform:uppercase;overflow-wrap:anywhere}',
  '.hcv-res{display:grid;grid-template-columns:132px 1fr;gap:14px;align-items:center;margin-top:18px;text-align:left}',
  '.hcv-ring{position:relative;width:132px;height:132px}.hcv-ring svg{width:100%;height:100%;display:block}.hcv-ring>div{position:absolute;inset:0;display:grid;place-content:center;text-align:center}.hcv-ring b{font:700 1.5rem/1 "Cinzel",Georgia,serif;color:#fff3cf}.hcv-ring small{font:600 .56rem/1 var(--f-ui,system-ui);letter-spacing:.22em;color:#aab5d8;margin-top:4px}',
  '.hcv-arc{animation:hcva 1.5s .5s cubic-bezier(.3,.7,.2,1) forwards}@keyframes hcva{to{stroke-dashoffset:var(--to)}}',
  '.hcv-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}.hcv-t{display:grid;gap:2px;border-radius:12px;padding:9px 10px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1)}.hcv-t b{font:700 .9rem/1.15 var(--f-ui,system-ui);color:#fff;overflow-wrap:anywhere}.hcv-t span{font:600 .6rem/1 var(--f-ui,system-ui);letter-spacing:.14em;text-transform:uppercase;color:#aab5d8}',
  '.hcv-det{width:100%;box-sizing:border-box;text-align:left;border-radius:18px;padding:12px 16px 6px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);animation:hcvu .7s .35s both}',
  '.hcv-dh{font:700 .68rem/1 var(--f-ui,system-ui);letter-spacing:.2em;text-transform:uppercase;color:#d9b84f;padding-bottom:6px}',
  '.hcv-r{display:flex;justify-content:space-between;align-items:baseline;gap:14px;font-size:.88rem;border-top:1px solid rgba(255,255,255,.1);padding:8px 0}.hcv-r span{color:#aab5d8;flex:none}.hcv-r b{text-align:right;color:#fff;overflow-wrap:anywhere}',
  '.hcv-cd code{font:700 1.02rem/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.2em;color:#f6e3a1;background:rgba(217,184,79,.12);border:1px dashed rgba(217,184,79,.55);border-radius:8px;padding:5px 9px}',
  '.hcv-msg{display:grid;gap:8px;justify-items:center;padding:34px 8px;color:#cdd5ee}.hcv-msg b{color:#fff;font-size:1.15rem}.hcv-msg.no{color:#f2c6cd}.hcv-msg span{max-width:34ch}',
  '.hcv-sp{width:30px;height:30px;border-radius:50%;border:3px solid rgba(255,255,255,.18);border-top-color:#d9b84f;animation:hcvr .8s linear infinite}@keyframes hcvr{to{transform:rotate(360deg)}}',
  '.hcv-retry,.hcv-chk button,.hcv-acts button{font:700 .9rem/1 var(--f-ui,system-ui);cursor:pointer;border-radius:12px}',
  '.hcv-retry{margin-top:6px;padding:11px 18px;border:1px solid #d9b84f;background:transparent;color:#f0d98a}',
  '.hcv-acts{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:10px}.hcv-acts button{padding:13px 10px;border:1px solid #d9b84f;background:transparent;color:#f0d98a}.hcv-acts button.g{border:0;background:linear-gradient(135deg,#b08a3e,#f6e3a1);color:#10234a}',
  '.hcv-small{font:600 .7rem/1 var(--f-ui,system-ui);letter-spacing:.16em;text-transform:uppercase;color:#8f9bc4;margin-top:4px}',
  '.hcv-chk{width:100%;display:flex;gap:8px}.hcv-chk input{flex:1;min-width:0;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.07);color:#fff;font:600 .95rem/1 var(--f-ui,system-ui);letter-spacing:.14em;text-transform:uppercase}.hcv-chk input::placeholder{color:#7d89b3;letter-spacing:.04em;text-transform:none}.hcv-chk button{padding:0 18px;border:1px solid #d9b84f;background:transparent;color:#f0d98a}',
  '.hcv-foot{color:#8f9bc4;font-size:.72rem}',
  '.hcv-toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,16px);opacity:0;z-index:2147483000;background:#10234a;color:#fff;padding:10px 16px;border-radius:12px;font:600 .85rem/1.3 var(--f-ui,system-ui);transition:.28s;pointer-events:none}.hcv-toast.in{opacity:1;transform:translate(-50%,0)}',
  '@media(max-width:420px){.hcv-res{grid-template-columns:1fr;justify-items:center}.hcv-tiles{width:100%}.hcv-nm{font-size:1.7rem}}',
  '@media(prefers-reduced-motion:reduce){.hcv *,.hcv-glow{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important}}'
  ].join('\n');
  document.head.append(s);}

window.IQVER={publish:publish,signIn:signIn,verify:showVerify,flush:flush};

function boot(){
  css();
  var q='';try{q=new URLSearchParams(location.search).get('verify')||'';}catch(e){}
  if(!q){var m=/[#&]verify=([A-Za-z0-9]+)/.exec(location.hash||'');q=m?m[1]:'';}
  if(q)showVerify(q);
  window.addEventListener('iq:signin',function(){setTimeout(flush,1500);});
  window.addEventListener('online',function(){setTimeout(flush,800);});
  setInterval(function(){if(!document.hidden)flush();},5*60*1000);
  if(ls('gsync.on')==='1')setTimeout(flush,6000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
