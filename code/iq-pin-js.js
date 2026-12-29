
(function(){'use strict';
if(window.IQPIN)return;
/* ---------- storage keys ---------- */
const PK='iqra.pin.v1',PRK='iqra.profile.v1',FLASH='iqra.pin.flash';
const PROTECT=['shobdo.v3','iqc.v1','iqr.miss','iqr.snap'];   /* progress stores that the reset rewrites */
const MIN=4,MAX=24;
/* ---------- helpers ---------- */
const el=(t,a,...k)=>{const e=document.createElement(t);for(const n in(a||{})){const v=a[n];if(v==null||v===false)continue;if(n==='class')e.className=v;else if(n==='html')e.innerHTML=v;else if(n.slice(0,2)==='on')e.addEventListener(n.slice(2),v);else e.setAttribute(n,v===true?'':v);}k.flat(9).forEach(c=>c!=null&&c!==false&&e.append(c.nodeType?c:document.createTextNode(c)));return e;};
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}};
const A=()=>window.__IQAPP||{};
const toast=m=>{try{if(window.IQX_toast)return window.IQX_toast(m);}catch(e){}const t=el('div',{style:'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:520;background:#111A36;color:#fff;padding:12px 18px;border-radius:14px;font:600 .9rem/1.3 system-ui;max-width:90vw'},m);document.body.append(t);setTimeout(()=>t.remove(),3400);};
const IC={
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>',
 warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20z"/><path d="M12 10v5M12 18h.01"/></svg>',
 reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7"/></svg>',
 trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
 tick:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
};
/* ---------- state ---------- */
const prof=()=>lsGet(PRK,null)||{};
const nick=()=>String(prof().nick||'').trim();
const pinRec=()=>{const r=lsGet(PK,null);return r&&r.h&&r.s?r:null;};
const hasPin=()=>!!pinRec();
const ready=()=>!!nick()&&hasPin();
/* ---------- PIN hashing (SHA-256 when the browser allows it) ---------- */
const hex=b=>Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('');
const canSubtle=()=>!!(window.crypto&&crypto.subtle&&crypto.subtle.digest&&window.TextEncoder);
async function hashPin(pin,salt,algo){
  const s=salt+'|'+pin+'|iqra';
  if(algo==='s2'){if(!canSubtle())return null;return hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));}
  let a=2166136261,b=5381;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a^=c;a=Math.imul(a,16777619)>>>0;b=(Math.imul(b,33)^c)>>>0;}
  return a.toString(16)+'-'+b.toString(16);
}
const rnd=n=>{const u=new Uint32Array(n);if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(u);else for(let i=0;i<n;i++)u[i]=Math.floor(Math.random()*4294967296);return u;};
async function savePin(pin){
  const salt=hex(rnd(4).buffer),algo=canSubtle()?'s2':'f1',k=pin.length>=6?3:2;
  const h=await hashPin(pin,salt,algo);
  return lsSet(PK,{v:1,a:algo,s:salt,h,n:pin.length,k,t:pin.slice(-k),d:Date.now()});
}
let fails=0,lockUntil=0;
async function checkPin(pin){
  const r=pinRec();if(!r)return{ok:false,msg:'No PIN has been set yet.'};
  const now=Date.now();if(now<lockUntil)return{ok:false,msg:'Too many wrong tries. Please wait '+Math.ceil((lockUntil-now)/1000)+' seconds.'};
  const h=await hashPin(pin,r.s,r.a);
  if(h!=null&&h===r.h){fails=0;return{ok:true};}
  fails++;
  if(fails>=5){fails=0;lockUntil=Date.now()+30000;return{ok:false,msg:'Wrong PIN. Too many tries, please wait 30 seconds.'};}
  return{ok:false,msg:'Wrong PIN. '+(5-fails)+' '+(5-fails===1?'try':'tries')+' left.'};
}
function pinProblem(p){
  if(p.length<MIN)return 'Use at least '+MIN+' characters.';
  if(p.length>MAX)return 'Use at most '+MAX+' characters.';
  if(/\s/.test(p))return 'Please do not use spaces.';
  return '';
}
function hintText(){const r=pinRec();if(!r)return '';const k=r.k||2,n=r.n||k;return 'Your PIN has '+n+' characters and ends with  '+'•'.repeat(Math.max(0,n-k))+r.t;}
/* ---------- modal shell ---------- */
let MODAL=null;
function modal(title,eyebrow,opts){
  opts=opts||{};if(MODAL)MODAL.close();
  const bd=el('div',{class:'iqpin-bd'});
  const h3=el('h3',null,title),sm=el('small',null,eyebrow||''),em=el('span',{html:opts.icon||IC.shield});
  const steps=el('div',{class:'iqpin-steps',hidden:true});
  const sheet=el('div',{class:'iqpin-sheet',role:'dialog','aria-modal':'true','aria-label':title},
    el('div',{class:'iqpin-ghost','aria-hidden':'true',html:IC.shield}),
    el('div',{class:'iqpin-hd'},el('div',{class:'iqpin-em'},em),el('div',{class:'tx'},sm,h3),el('button',{class:'iqpin-x',type:'button','aria-label':'Close',html:IC.x,onclick:()=>m.close()})),steps,bd);
  const ov=el('div',{class:'iqpin-ov'+(opts.tone?' '+opts.tone:'')},el('div',{class:'iqpin-scrim',onclick:()=>m.close()}),sheet);
  const bo=document.body.style.overflow;document.body.style.overflow='hidden';
  /* keep the dialog inside the visible area when the phone keyboard opens */
  const vv=window.visualViewport;
  function fit(){if(!vv)return;ov.style.bottom='auto';ov.style.top=vv.offsetTop+'px';ov.style.height=vv.height+'px';sheet.style.maxHeight=Math.max(200,vv.height-8)+'px';const a=document.activeElement;if(a&&sheet.contains(a)&&/^(INPUT|TEXTAREA)$/.test(a.tagName))a.scrollIntoView({block:'center'});}
  if(vv){vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);}
  ov.addEventListener('focusin',()=>{setTimeout(fit,60);setTimeout(fit,350);});
  function onKey(e){if(e.key==='Escape'){e.stopPropagation();e.preventDefault();m.close();return;}if(e.target&&e.target.closest&&e.target.closest('.iqpin-sheet'))e.stopPropagation();}
  const m={ov,bd,sheet,
    title:t=>{h3.textContent=t;},sub:t=>{sm.textContent=t;},icon:i=>{em.innerHTML=i;},
    tone:t=>{ov.classList.remove('danger','brand');if(t)ov.classList.add(t);},
    steps(cur,total){steps.hidden=false;steps.replaceChildren(...Array.from({length:total},(_,i)=>el('i',{class:i<cur-1?'on':i===cur-1?'cur':''})));},
    set(nodes){bd.style.animation='none';void bd.offsetWidth;bd.style.animation='';bd.replaceChildren(...[].concat(nodes).filter(Boolean));sheet.scrollTop=0;},
    shake(){sheet.classList.remove('shake');void sheet.offsetWidth;sheet.classList.add('shake');try{navigator.vibrate&&navigator.vibrate([20,40,20]);}catch(e){}},
    close(){window.removeEventListener('keydown',onKey,true);if(vv){vv.removeEventListener('resize',fit);vv.removeEventListener('scroll',fit);}ov.remove();document.body.style.overflow=bo;if(MODAL===m)MODAL=null;if(opts.onClose)try{opts.onClose();}catch(e){}}};
  ['touchstart','touchend','touchcancel'].forEach(n=>ov.addEventListener(n,e=>e.stopPropagation(),{passive:true}));
  document.body.append(ov);window.addEventListener('keydown',onKey,true);MODAL=m;return m;
}
const card=(kind,icon,head,text)=>el('div',{class:'iqpin-card '+kind},el('span',{class:'ic',html:icon}),el('div',null,el('b',null,head),el('span',{class:'t'},text)));
const btn=(cls,label,fn,icon)=>el('button',{class:'iqpin-btn '+cls,type:'button',onclick:fn},icon?el('span',{html:icon,style:'display:inline-flex'}):null,label);
function strength(p){
  if(p.length<MIN)return 0;
  let c=0;if(/[a-z]/.test(p))c++;if(/[A-Z]/.test(p))c++;if(/\d/.test(p))c++;if(/[^A-Za-z0-9]/.test(p))c++;
  let s=1;if(p.length>=6&&c>=2)s=2;if(p.length>=8&&c>=3)s=3;if(p.length>=10&&c>=3||p.length>=8&&c===4)s=4;return s;
}
function pwField(label,note,ac,meter){
  const inp=el('input',{type:'password',autocomplete:ac||'on',maxlength:MAX+8,spellcheck:'false',autocapitalize:'off','aria-label':label,placeholder:'••••'});
  const eye=el('button',{class:'iqpin-eye',type:'button',onclick:()=>{const s=inp.type==='password';inp.type=s?'text':'password';eye.textContent=s?'Hide':'Show';}},'Show');
  let mt=null,ml=null;
  if(meter){ml=el('b',null,'');mt=el('div',{class:'iqpin-meter'},el('i'),el('i'),el('i'),el('i'),ml);
    inp.addEventListener('input',()=>{const s=strength(inp.value);mt.className='iqpin-meter'+(s?' s'+s:'');ml.textContent=inp.value?(['Too short','Weak','Okay','Good','Strong'][s]):'';});}
  const wrap=el('div',{class:'iqpin-f'},el('label',null,label),el('div',{class:'iqpin-in'},el('span',{html:IC.lock,style:'display:contents'}),inp,eye),mt,note?el('small',null,note):null);
  return{wrap,inp};
}
function textField(label,note,attrs){
  const inp=el('input',Object.assign({type:'text',spellcheck:'false'},attrs||{}));
  return{wrap:el('div',{class:'iqpin-f'},el('label',null,label),el('div',{class:'iqpin-in plain'},el('span',{html:IC.user,style:'display:contents'}),inp),note?el('small',null,note):null),inp};
}
function openBackup(){try{const b=window.IQPROF&&IQPROF.backupRow&&IQPROF.backupRow();if(b){if(MODAL)MODAL.close();b.click();return;}}catch(e){}toast('Open the side menu and tap Backup and restore.');}
const OFFLINE_NOTE='IQRA VOCAB works offline. Your progress lives only on this device, so it can be lost if the browser data is cleared or the device is lost, unless you keep a backup file.';
const WHY_NOTE='This PIN protects your data from being reset by someone else. It is asked every time progress is reset.';
function afterProfileChange(){try{window.IQPROF&&IQPROF.paint&&IQPROF.paint();}catch(e){}try{A().render&&A().render();}catch(e){}paintSecs();}
function doneView(m,title,text,cb){
  m.steps(0,0);m.sheet.querySelector('.iqpin-steps').hidden=true;m.title('Saved');m.sub('All set');m.tone(null);
  let fin=false;const end=()=>{if(fin)return;fin=true;m.close();if(cb)try{cb();}catch(e){}};
  m.set([el('div',{class:'iqpin-done'},el('div',{class:'ck',html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'}),el('h4',null,title),el('p',null,text)),el('div',{class:'iqpin-foot'},btn('pri','Continue',end))]);
  setTimeout(end,2600);
}
/* ---------- set / change nickname + PIN ---------- */
function openSetup(o){
  o=o||{};if(MODAL&&MODAL.kind==='setup')return;
  const change=hasPin()&&!!nick();
  const m=modal(change?'Change your PIN':'Nickname and PIN',change?'Needs your current PIN':'Protects your data',{icon:IC.lock});m.kind='setup';
  function form(){
    const needNick=!nick(),needPin=!hasPin();
    const nkF=textField('Nickname (optional)','Used in greetings and on your profile.',{maxlength:30,placeholder:'e.g. Zahid',autocomplete:'nickname','aria-label':'Nickname',value:nick()}),nk=nkF.inp;
    const cur=change?pwField('Current PIN',null,'current-password'):null;
    const p1=(needPin||change)?pwField(change?'New PIN':'Choose a PIN','At least '+MIN+' characters. Letters, numbers and symbols all work; mixing them makes it stronger.','new-password',true):null;
    const p2=(needPin||change)?pwField('Repeat the PIN',null,'new-password'):null;
    const err=el('p',{class:'iqpin-err',role:'alert'});
    const fail=(t,f)=>{err.textContent=t;m.shake();if(f)f.focus();};
    let hint=null;
    const hintBtn=change?el('button',{class:'iqpin-link',type:'button',onclick:()=>{if(hint){hint.remove();hint=null;return;}hint=el('p',{class:'iqpin-ok'},hintText());hintBtn.after(hint);}},'Forgot your current PIN? Show hint'):null;
    const save=btn('pri',change?'Save new PIN':'Save and continue',null,IC.shield);
    save.onclick=async()=>{
      err.textContent='';
      const n=nk.value.trim();
      if(change){const r=await checkPin(cur.inp.value);if(!r.ok){fail(r.msg||'That is not your current PIN.',cur.inp);return;}}
      if(p1){
        const pr=pinProblem(p1.inp.value);if(pr){fail(pr,p1.inp);return;}
        if(p1.inp.value!==p2.inp.value){fail('The two PINs do not match.',p2.inp);return;}
        if(change&&await hashPin(p1.inp.value,pinRec().s,pinRec().a)===pinRec().h){fail('The new PIN is the same as the current one.');return;}
      }
      save.disabled=true;
      try{
        if(!change&&n){const p=prof();p.nick=n;if(!lsSet(PRK,p)){err.textContent='This browser would not let us save (storage is full or blocked).';save.disabled=false;return;}}
        if(p1&&!(await savePin(p1.inp.value))){err.textContent='This browser would not let us save the PIN (storage is full or blocked).';save.disabled=false;return;}
      }catch(e){err.textContent='Could not save. Please try again.';save.disabled=false;return;}
      afterProfileChange();
      doneView(m,change?'PIN changed':'You are protected','Your progress can now only be reset with your PIN. '+(change?'':'Keep a backup file as well, in case this device is cleared.'),o.onDone);
    };
    m.title(change?'Change your PIN':'Nickname and PIN');m.sub(change?'Needs your current PIN':'Almost there');
    m.set([
      needNick&&!change?nkF.wrap:null,cur?cur.wrap:null,hintBtn,p1?p1.wrap:null,p2?p2.wrap:null,
      card('warn',IC.warn,'Keep a backup',OFFLINE_NOTE),
      el('button',{class:'iqpin-link',type:'button',onclick:openBackup},'Open Backup and restore'),
      err,el('div',{class:'iqpin-foot'},o.reason==='profile'||change?null:btn('','Not now',()=>m.close()),save)]);
    setTimeout(()=>{const f=m.bd.querySelector('input');if(f)f.focus({preventScroll:true});},180);
  }
  if(!change&&(o.reason==='gate'||o.reason==='first'||o.reason==='reset')){
    const rs=o.reason==='reset';
    m.sub(rs?'Before you reset':'Welcome');m.title(rs?'Set a PIN first':'Secure your progress');
    m.set([
      el('div',{class:'iqpin-hero'},el('div',{class:'big'},el('span',{html:IC.lock})),el('h4',null,rs?'A PIN is needed to reset':'Two quick steps to begin'),
        el('p',null,rs?'Resetting progress is protected by your PIN, so nobody else can wipe your data.':'Before you open any folder, set a nickname and a PIN. Everything else in your profile is optional.')),
      el('div',{class:'iqpin-rows'},
        el('div',{class:'iqpin-row'},el('span',{class:'iqpin-num'},'1'),el('div',null,el('b',null,'Your nickname (optional)'),el('span',{class:'t'},'How the app greets you.'))),
        el('div',{class:'iqpin-row'},el('span',{class:'iqpin-num'},'2'),el('div',null,el('b',null,'Your PIN'),el('span',{class:'t'},WHY_NOTE))),
        el('div',{class:'iqpin-row'},el('span',{class:'iqpin-num'},'3'),el('div',null,el('b',null,'A backup file'),el('span',{class:'t'},'Because the app is offline, a saved backup is your safety net.')))),
      card('warn',IC.warn,'This app is offline',OFFLINE_NOTE),
      el('div',{class:'iqpin-foot'},o.reason==='gate'?null:btn('','Later',()=>m.close()),btn('pri',hasPin()?'Set nickname':'Set nickname & PIN',form,IC.arrow)),
      el('button',{class:'iqpin-link',type:'button',onclick:openBackup},'Open Backup and restore')]);
  }else form();
}
/* ---------- reset: data helpers ---------- */
const SZ=(()=>{const F=(A().FOLDERS||[]).filter(f=>!f.custom&&f.sets&&f.words&&f.words.length);for(const c of [25,20,30,10,50,15,40,5]){if(F.every(f=>Math.ceil(f.words.length/f.sets)===c))return c;}return 25;})();
const unit=f=>f.custom?'Week':'Set';
const wl=f=>(f.live&&window.IQLM&&IQLM.live)||(f.k52&&window.IQK52&&IQK52.live)||(f.gsc&&window.IQGSC&&IQGSC.arr)||(f.sc&&window.IQSC&&IQSC.arr)||(f.uq&&window.IQUQ&&IQUQ.arrOf(f))||f.words||[];
const wid=(f,k)=>{const w=wl(f)[k];return w&&w.i!=null?w.i:k;};
function rangeIds(f,s){const out=[];for(let k=s*SZ;k<Math.min(wl(f).length,(s+1)*SZ);k++)out.push(wid(f,k));return out;}
function setHas(f,s){
  const P=A().P,pf=(P&&P.f&&P.f[f.id])||{},n=pf.notes||{},b=pf.best||{};
  if(f.custom){if(n['br:'+(s+1)]!=null)return true;for(let d=1;d<=4;d++)if(n['bl:'+(s+1)+'-'+d])return true;return false;}
  const w=pf.w||{};if(rangeIds(f,s).some(i=>w[i]))return true;
  return Object.keys(b).some(k=>k.indexOf('s'+(s+1)+'-')===0);
}
const folders=()=>(A().FOLDERS||[]).map((f,i)=>({f,i}));
/* ---------- reset: the engine (writes storage, then reloads so the app starts clean) ---------- */
let LOCK=false;
window.addEventListener('beforeunload',e=>{if(LOCK){e.stopImmediatePropagation();}},true);
function performReset(plan){
  try{A().persist&&A().persist();}catch(e){}
  const orig=Storage.prototype.setItem;
  LOCK=true;
  Storage.prototype.setItem=function(k){if(LOCK&&PROTECT.indexOf(k)>-1)return;return orig.apply(this,arguments);};
  const put=(k,v)=>orig.call(localStorage,k,JSON.stringify(v));
  const now=Date.now();
  const P=lsGet('shobdo.v3',null)||{v:3,f:{}},D=lsGet('iqc.v1',null),M=lsGet('iqr.miss',null),SN=lsGet('iqr.snap',null);
  P.f=P.f||{};
  const dropNotes=n=>{for(const k of Object.keys(n||{}))if(/^b[lr]:/.test(k))delete n[k];return n;};
  let msg;
  if(plan.type==='full'){
    for(const id of Object.keys(P.f)){const F=P.f[id]||{};F.w={};F.best={};F.notes=dropNotes(F.notes||{});P.f[id]=F;}
    P.xp=0;P.days=[];P.today={day:0,n:0};delete P.time;P.updated=now;P.resetAt=now;
    if(D){D.log={};D.miss={};D.mst={};D.sms={};D.sess=[];}
    if(M)for(const k of Object.keys(M))M[k]={};
    if(SN)for(const k of Object.keys(SN))SN[k]={};
    msg='All progress has been reset.';
  }else{
    const f=plan.f,id=f.id,all=plan.sets.length===f.sets;
    const F=P.f[id]=P.f[id]||{w:{},best:{},notes:{}};F.w=F.w||{};F.best=F.best||{};F.notes=F.notes||{};
    const Lg=D&&D.log&&D.log[id],Mi=D&&D.miss&&D.miss[id],Sm=D&&D.sms&&D.sms[id],Mr=M&&M[id],Sn=SN&&SN[id];
    for(const s of plan.sets){
      const ids=rangeIds(f,s);
      if(f.custom){for(let d=1;d<=4;d++)delete F.notes['bl:'+(s+1)+'-'+d];delete F.notes['br:'+(s+1)];}
      else{ids.forEach(i=>{delete F.w[i];});for(const k of Object.keys(F.best))if(k.indexOf('s'+(s+1)+'-')===0)delete F.best[k];}
      if(Lg)delete Lg[s];if(Sm)delete Sm[s];
      ids.forEach(i=>{if(Mi)delete Mi[i];if(Mr)delete Mr[i];if(Sn)delete Sn[i];});
    }
    if(all){
      if(f.custom)dropNotes(F.notes);else{F.w={};F.best={};}
      if(D){if(D.log)delete D.log[id];if(D.miss)delete D.miss[id];if(D.mst)delete D.mst[id];if(D.sms)delete D.sms[id];if(Array.isArray(D.sess))D.sess=D.sess.filter(x=>x&&x.f!==id);}
      if(M)delete M[id];if(SN)delete SN[id];
    }
    P.updated=now;
    msg=(all?'Everything in ':plan.sets.length+' '+unit(f).toLowerCase()+(plan.sets.length>1?'s':'')+' of ')+f.name+' has been reset.';
  }
  if(M)put('iqr.miss',M);if(SN)put('iqr.snap',SN);if(D)put('iqc.v1',D);
  put('shobdo.v3',P);
  try{orig.call(localStorage,FLASH,msg);}catch(e){}
  try{window.onbeforeunload=null;}catch(e){}
  location.reload();
}
/* ---------- reset: the dialog ---------- */
function makeCode(){
  const L='ABCDEFGHJKLMNPQRSTUVWXYZ',N='23456789',u=rnd(8);let a=[];
  const nd=2+(u[0]%2);
  for(let i=0;i<5;i++)a.push(i<nd?N[u[i+1]%N.length]:L[u[i+1]%L.length]);
  for(let i=a.length-1;i>0;i--){const j=rnd(1)[0]%(i+1);[a[i],a[j]]=[a[j],a[i]];}
  return a.join('');
}
function holdBtn(label,onDone){
  const fl=el('i',{class:'fl'}),b=el('button',{class:'iqpin-hold',type:'button','aria-label':label+'. Press and hold for one second.'},fl,el('span',{html:IC.trash},label));
  const DUR=1100;let t0=0,raf=0,on=false;
  const tick=()=>{if(!on)return;const p=Math.min(1,(performance.now()-t0)/DUR);fl.style.transform='scaleX('+p+')';if(p>=1){on=false;b.disabled=true;try{navigator.vibrate&&navigator.vibrate(40);}catch(e){}onDone();return;}raf=requestAnimationFrame(tick);};
  const start=()=>{if(on||b.disabled)return;on=true;t0=performance.now();raf=requestAnimationFrame(tick);};
  const stop=()=>{if(!on)return;on=false;cancelAnimationFrame(raf);fl.style.transition='transform .25s';fl.style.transform='scaleX(0)';setTimeout(()=>{fl.style.transition='';},260);};
  b.addEventListener('pointerdown',e=>{e.preventDefault();start();});
  ['pointerup','pointerleave','pointercancel','blur','keyup'].forEach(n=>b.addEventListener(n,stop));
  b.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();start();}});
  b.addEventListener('contextmenu',e=>e.preventDefault());
  return b;
}
function ringSvg(p){const r=18,C=2*Math.PI*r;return '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="'+r+'" fill="none" stroke="var(--line,#dde1ee)" stroke-width="4"/>'+(p>0?'<circle cx="22" cy="22" r="'+r+'" fill="none" stroke="var(--good,#0DBE76)" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+(C*p).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 22 22)"/>':'')+'</svg>';}
function resetFlow(){
  if(!hasPin()){openSetup({reason:'reset',onDone:resetFlow});return;}
  const m=modal('What do you want to reset?','Step 1',{tone:'danger',icon:IC.reset});
  const st={plan:null,fi:null,sel:new Set(),code:'',okCode:false,okPin:false};
  const tot=()=>st.plan&&st.plan.type==='sets'?6:4;
  const step=(n,t)=>{m.sub('Step '+n+' of '+tot()+' · '+t);m.steps(n,tot());};
  const back=fn=>btn('','Back',fn);
  const cancel=()=>btn('','Cancel',()=>m.close());
  const lead=t=>el('p',{class:'iqpin-lead'},t);
  function chooseView(){
    m.title('What do you want to reset?');m.sub('Step 1 · Choose');m.steps(1,4);st.plan=null;st.okCode=false;st.okPin=false;
    m.set([
      card('warn',IC.warn,'This cannot be undone','Resetting erases learning progress on this device. Save a backup first if you may want it back.'),
      el('button',{class:'iqpin-opt',type:'button',onclick:()=>{st.plan={type:'full'};codeView();}},el('span',{class:'ic',html:IC.reset}),el('div',null,el('b',null,'Reset full app progress'),el('small',null,'Every folder, set, score, mistake, XP and streak'))),
      el('button',{class:'iqpin-opt',type:'button',onclick:()=>{st.plan={type:'sets'};folderView();}},el('span',{class:'ic b',html:IC.list}),el('div',null,el('b',null,'Choose what to reset'),el('small',null,'Pick a folder, then one or more of its sets'))),
      el('div',{class:'iqpin-foot'},cancel())]);
  }
  function folderView(){
    st.plan={type:'sets'};step(2,'Folder');m.title('Choose a folder');
    m.set([lead('Select the folder that holds the progress you want to reset.'),
      el('div',{class:'iqpin-list'},folders().map(({f,i})=>{
        let n=0;const tn=f.sets||0;for(let s=0;s<tn;s++)if(setHas(f,s))n++;
        return el('button',{class:'iqpin-opt',type:'button',onclick:()=>{st.fi=i;st.sel=new Set();setsView();}},
          el('span',{class:'ring'},el('span',{html:ringSvg(tn?n/tn:0),style:'display:contents'}),n?String(n):'0'),
          el('div',null,el('b',null,f.name),el('small',null,tn+' '+unit(f).toLowerCase()+'s · '+(n?n+' with progress':'no progress yet'))));
      })),
      el('div',{class:'iqpin-foot'},back(chooseView))]);
  }
  function setsView(){
    const f=A().FOLDERS[st.fi],n=f.sets||0,u=unit(f).toLowerCase();step(3,unit(f)+'s');m.title(f.name);
    const next=el('button',{class:'iqpin-btn pri',type:'button',disabled:true,onclick:()=>{st.plan={type:'sets',f,sets:[...st.sel].sort((a,b)=>a-b)};codeView();}},'Next');
    const withP=[];for(let s=0;s<n;s++)if(setHas(f,s))withP.push(s);
    const chips=[],pills=[];
    const paint=()=>{chips.forEach(([c,s])=>c.classList.toggle('on',st.sel.has(s)));
      pills[0].classList.toggle('on',st.sel.size===n);pills[1].classList.toggle('on',withP.length>0&&st.sel.size===withP.length&&withP.every(s=>st.sel.has(s)));
      next.textContent=st.sel.size?'Next · '+st.sel.size+' selected':'Next';next.disabled=!st.sel.size;};
    const mk=s=>{const cb=el('input',{type:'checkbox'});const c=el('label',{class:'iqpin-chip'},cb,el('span',{class:'bx',html:IC.tick}),el('span',null,unit(f)+' '+(s+1)),setHas(f,s)?el('i',{class:'dot',title:'Has progress'}):null);
      cb.onchange=()=>{if(st.sel.has(s))st.sel.delete(s);else st.sel.add(s);paint();};chips.push([c,s]);return c;};
    const pill=(t,fn)=>{const p=el('button',{class:'iqpin-pill',type:'button',onclick:fn},t);pills.push(p);return p;};
    const tools=el('div',{class:'iqpin-tools'},
      pill('Select all',()=>{if(st.sel.size===n)st.sel.clear();else for(let k=0;k<n;k++)st.sel.add(k);paint();}),
      withP.length?pill('With progress ('+withP.length+')',()=>{const all=withP.every(s=>st.sel.has(s))&&st.sel.size===withP.length;st.sel.clear();if(!all)withP.forEach(s=>st.sel.add(s));paint();}):(pills.push(el('span')),null),
      el('button',{class:'iqpin-pill',type:'button',onclick:()=>{st.sel.clear();paint();}},'Clear'));
    const grid=el('div',{class:'iqpin-grid'},Array.from({length:n},(_,s)=>mk(s)));
    paint();
    m.set([tools,el('div',{class:'iqpin-legend'},el('i'),'has progress'),grid,el('div',{class:'iqpin-foot'},back(folderView),next)]);
  }
  function codeView(){
    step(st.plan.type==='sets'?4:2,'Human check');m.title('Type the code');st.okCode=false;st.okPin=false;
    st.code=makeCode();
    const strike='<svg class="strike" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 62 C60 20 110 90 170 48 S260 30 300 55" fill="none" stroke="#f7d98e" stroke-width="1.4"/><path d="M0 30 C70 80 130 10 200 58 S270 70 300 25" fill="none" stroke="#9fb4ff" stroke-width="1"/></svg>';
    const tiles=st.code.split('').map((c,i)=>el('i',{style:'transform:rotate('+((i%2?1:-1)*(2+i))+'deg) translateY('+(((i%3)-1)*3)+'px)'},c));
    const plate=el('div',{class:'iqpin-plate','aria-label':'Code: '+st.code.split('').join(' ')},el('div',{class:'lb'},el('span',{html:IC.shield,style:'display:inline-flex'}),'Verification code'),el('div',{class:'iqpin-code'},tiles),el('span',{html:strike,style:'display:contents'}));
    const inp=el('input',{type:'text',maxlength:5,autocomplete:'off',autocapitalize:'characters',spellcheck:'false','aria-label':'Type the code shown above',placeholder:'• • • • •'});
    inp.oninput=()=>{inp.value=inp.value.toUpperCase().replace(/[^A-Z0-9]/g,'');err.textContent='';};
    const err=el('p',{class:'iqpin-err',role:'alert'});
    const nw=el('button',{class:'iqpin-link',type:'button',style:'align-self:center',onclick:()=>codeView()},'↻ Show a new code');
    const go=()=>{if(inp.value!==st.code){err.textContent='That code does not match. Here is a new one.';m.shake();setTimeout(()=>{if(MODAL===m)codeView();},800);return;}st.okCode=true;pinView();};
    inp.onkeydown=e=>{if(e.key==='Enter')go();};
    m.set([lead('To confirm you are a person and not a robot, type the code shown below.'),plate,nw,el('div',{class:'iqpin-f iqpin-codein'},el('div',{class:'iqpin-in plain'},inp)),err,
      el('div',{class:'iqpin-foot'},back(()=>st.plan.type==='sets'?setsView():chooseView()),btn('pri','Next',go,IC.arrow))]);
    setTimeout(()=>inp.focus({preventScroll:true}),180);
  }
  function pinView(){
    if(!st.okCode){codeView();return;}
    step(st.plan.type==='sets'?5:3,'Your PIN');m.title('Enter your PIN');st.okPin=false;
    const pw=pwField('App PIN',null,'current-password'),err=el('p',{class:'iqpin-err',role:'alert'});let hint=null;
    const pips=el('div',{class:'iqpin-pips'});
    const paintPips=()=>{const left=Math.max(0,5-fails);pips.replaceChildren(...Array.from({length:5},(_,i)=>el('i',{class:i<left?'':'off'})),el('span',null,left+' of 5 tries left'));};paintPips();
    const hb=el('button',{class:'iqpin-link',type:'button',onclick:()=>{if(hint){hint.remove();hint=null;return;}hint=el('p',{class:'iqpin-ok'},hintText());hb.after(hint);}},'Forgot your PIN? Show hint');
    const nx=btn('pri','Next',null,IC.arrow);
    const go=async()=>{err.textContent='';nx.disabled=true;const r=await checkPin(pw.inp.value);nx.disabled=false;paintPips();if(!r.ok){err.textContent=r.msg;m.shake();pw.inp.value='';pw.inp.focus();return;}st.okPin=true;confirmView();};
    nx.onclick=go;pw.inp.onkeydown=e=>{if(e.key==='Enter')go();};
    m.set([lead('Enter the PIN you set in your profile to continue.'),pw.wrap,pips,hb,err,el('div',{class:'iqpin-foot'},back(codeView),nx)]);
    setTimeout(()=>pw.inp.focus({preventScroll:true}),180);
  }
  function confirmView(){
    if(!st.okCode||!st.okPin){pinView();return;}
    const full=st.plan.type==='full',f=st.plan.f,tn=full?4:6;step(tn,'Final check');m.title('Final check');
    const X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',Ok=IC.tick;
    let erase,keep;
    if(full){
      erase=['Word progress in every folder','Quiz scores and mistake lists','Set awards (later sets lock again)','XP, streak and study time'];
      keep=['Your profile, PIN and settings','Notes, tags and favourites'];
    }else{
      const all=st.plan.sets.length===f.sets,u=unit(f).toLowerCase();
      const lab=all?'all of '+f.name:(st.plan.sets.length>8?st.plan.sets.length+' '+u+'s':u+(st.plan.sets.length>1?'s ':' ')+st.plan.sets.map(s=>s+1).join(', '))+' in '+f.name;
      erase=['Word progress in '+lab,'Quiz scores and mistakes for '+(all?'that folder':'them'),'Set awards for '+(all?'that folder':'them')];
      keep=['Every other folder and set','XP, streak, profile, PIN and settings'];
    }
    const li=(t,i)=>el('li',null,el('span',{html:i,style:'display:contents'}),t);
    const done=()=>{if(!st.okCode||!st.okPin)return;performReset(st.plan);};
    m.set([lead('Last step. This will be erased:'),
      el('div',{class:'iqpin-recp'},el('h5',{class:'e'},'Will be erased'),el('ul',{class:'e'},erase.map(t=>li(t,X))),el('h5',{class:'k'},'Stays safe'),el('ul',{class:'k'},keep.map(t=>li(t,Ok)))),
      el('p',{class:'iqpin-lead',style:'text-align:center;font-size:.8rem'},'Press and hold the red button for one second. The app reloads when it is done.'),
      el('div',{class:'iqpin-foot'},cancel(),holdBtn('Hold to erase',done))]);
  }
  chooseView();
}
/* ---------- profile editor: App PIN section ---------- */
function paintSec(sec){
  const has=hasPin(),pill=sec.querySelector('.hd .pill'),acts=sec.querySelector('.acts'),line=sec.querySelector('.ln');
  pill.textContent=has?'Active':'Not set';pill.className='pill'+(has?'':' no');
  acts.replaceChildren(el('button',{type:'button',onclick:()=>openSetup({reason:'profile'})},has?'Change PIN':'Set app PIN'),has?el('button',{class:'g',type:'button',onclick:()=>{line.textContent=line.textContent?'':hintText();}},'Forgot? Show hint'):null);
  if(!has)line.textContent='';
}
function paintSecs(){document.querySelectorAll('.iqpin-sec').forEach(paintSec);}
function decorateEditor(){
  const sheet=document.querySelector('.pf-sheet');if(!sheet||sheet.querySelector('.iqpin-sec'))return;
  const anchor=sheet.querySelector('.pf-priv')||sheet.querySelector('.pf-foot');if(!anchor||!anchor.parentNode)return;
  const sec=el('div',{class:'iqpin-sec'},el('div',{class:'hd'},el('span',{class:'ti',html:IC.lock}),el('div',null,el('b',null,'App PIN'),el('small',null,'Guards your progress')),el('span',{class:'pill'})),
    el('p',null,'Protects your progress from being reset by someone else. It is asked whenever progress is reset.'),
    el('p',{class:'ln iqpin-ok'}),el('div',{class:'acts'}));
  anchor.parentNode.insertBefore(sec,anchor);paintSec(sec);
}
/* ---------- side menu: Reset progress button (just below Backup) ---------- */
function decorateMenu(){
  const bk=document.querySelector('.mdrawer .mrow.mbk')||Array.from(document.querySelectorAll('.mdrawer .mpanel button')).find(b=>/backup/i.test(b.textContent));
  if(!bk||!bk.parentNode||bk.parentNode.querySelector('.iqpin-rowbtn'))return;
  const b=el('button',{class:'mrow iqpin-rowbtn',type:'button','aria-haspopup':'dialog',onclick:()=>{try{A().menuSet&&A().menuSet(false);}catch(e){}setTimeout(resetFlow,200);}},
    el('span',{class:'mic','aria-hidden':'true',html:IC.reset}),
    el('span',{class:'mt'},el('b',null,'Reset progress'),el('small',null,'Clear everything or only some sets · PIN needed')));
  bk.insertAdjacentElement('afterend',b);
}
/* ---------- gate: no folder without nickname + PIN ---------- */
let rc=0,rv=false;const readyC=()=>{const t=Date.now();if(t-rc>1200){rv=ready();rc=t;}return rv;};
document.addEventListener('click',e=>{
  const t=e.target&&e.target.closest&&e.target.closest('.folders .folder');
  /* first-entry gate removed: the PIN is now asked on the first click of Reset progress */
},true);
let raf=0;
function onMut(){decorateMenu();decorateEditor();}
try{new MutationObserver(onMut).observe(document.body,{childList:true,subtree:true});}catch(e){}
addEventListener('storage',e=>{if(e.key===PK||e.key===PRK){rc=0;paintSecs();}});
/* ---------- start-up ---------- */
function boot(){
  decorateMenu();decorateEditor();
  try{const f=localStorage.getItem(FLASH);if(f){localStorage.removeItem(FLASH);setTimeout(()=>toast(f),900);}}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.IQPIN={ready,hasPin,openSetup,resetFlow,checkPin};
})();
