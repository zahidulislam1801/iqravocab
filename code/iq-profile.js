
(function(){'use strict';
if(window.IQPROF)return;
/* ---------------- tiny helpers ---------------- */
const el=(t,a,...k)=>{const e=document.createElement(t);for(const n in(a||{})){const v=a[n];if(v==null||v===false)continue;if(n==='class')e.className=v;else if(n==='html')e.innerHTML=v;else if(n.slice(0,2)==='on')e.addEventListener(n.slice(2),v);else e.setAttribute(n,v===true?'':v);}k.flat(9).forEach(c=>c!=null&&c!==false&&e.append(c.nodeType?c:document.createTextNode(c)));return e;};
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}};
const A=()=>window.__IQAPP||{};          /* the app's own functions, reached through its public hook */
const call=(n,...a)=>{try{const f=A()[n];return typeof f==='function'?f(...a):undefined;}catch(e){return undefined;}};
const toast=m=>{const t=el('div',{class:'iqx-toast',role:'status'},m);document.body.append(t);setTimeout(()=>t.remove(),3400);};
const IC={
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7"/></svg>',
 pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
 cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>',
 save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v11"/><path d="m8 10 4 4 4-4"/><path d="M4 15v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16"/></svg>',
 sh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15m0 0-6-6m6 6 6-6"/></svg>',
 img:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-4.6-4.6a1.5 1.5 0 0 0-2.1 0L6 19.5"/></svg>'
};

/* ======================================================================
   SHARE  (window.IQSHARE) — used by every card / certificate / report maker
   files = [{blob,name}] ; tries the phone's share sheet, then copies the picture, then saves it
   ====================================================================== */
function saveBlob(b,n){const u=URL.createObjectURL(b),a=el('a',{href:u,download:n});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6000);}
async function toPng(b){if(b.type==='image/png')return b;const u=URL.createObjectURL(b);try{const im=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u;});const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);return await new Promise(r=>c.toBlob(r,'image/png'));}finally{URL.revokeObjectURL(u);}}
async function share(files,title){
  files=[].concat(files).filter(f=>f&&f.blob);if(!files.length)return 'none';
  try{
    const fl=files.map(f=>new File([f.blob],f.name,{type:f.blob.type||'application/octet-stream'}));
    if(navigator.canShare&&navigator.canShare({files:fl})){
      try{await navigator.share({files:fl,title:title||fl[0].name});return 'shared';}catch(e){if(e&&e.name==='AbortError')return 'cancel';}
    }
  }catch(e){}
  const f0=files[0];
  if(files.length===1&&/^image\//.test(f0.blob.type||'')&&navigator.clipboard&&window.ClipboardItem){
    try{const p=await toPng(f0.blob);await navigator.clipboard.write([new ClipboardItem({'image/png':p})]);toast('Picture copied. Paste it into any chat or post to share it.');return 'copied';}catch(e){}
  }
  files.forEach((f,i)=>setTimeout(()=>saveBlob(f.blob,f.name),i*300));
  toast('Sharing is not available in this browser, so the file was saved to your device instead.');return 'saved';
}
window.IQSHARE=share;window.IQX_toast=toast;

/* ======================================================================
   PROFILE
   ====================================================================== */
const KEY='iqra.profile.v1';      /* stored only in this browser; never part of the progress save, the cloud save or the backup code */
const get=()=>lsGet(KEY,null);
const has=()=>{const p=get();return !!(p&&(p.name||p.nick));};
const LV=['Newcomer','Explorer','Learner','Reader','Scholar','Wordsmith','Linguist','Orator','Sage','Grand Master'];
const TIER=[['#e6a468','#9a5524'],['#e6a468','#9a5524'],['#4fe0b0','#0e8a62'],['#4fe0b0','#0e8a62'],['#f6cd62','#b07a14'],['#f6cd62','#b07a14'],['#a894ff','#5a38d6'],['#a894ff','#5a38d6'],['#ff9fc0','#c0306a'],['#5fd8ff','#1f6fd1']];
const lvNow=()=>{const l=call('level');return typeof l==='number'&&l>0?l:1;};
const xpNow=()=>{const p=A().P;return p&&p.xp|0||0;};
function info(){const lv=lvNow(),xp=xpNow(),into=xp%250,i=Math.min(lv-1,LV.length-1);return{lv,xp,into,title:LV[i],pct:into/250,a:TIER[i][0],b:TIER[i][1],streak:(()=>{const s=call('streak');return typeof s==='number'?s:0;})()};}
const nick=()=>{const p=get();return p?(p.nick||(p.name||'').trim().split(/\s+/)[0]||''):'';};
const fullName=()=>{const p=get();return p?(p.name||p.nick||''):'';};
const instName=()=>{const p=get();return p?(p.inst||''):'';};
const initials=()=>{const n=(nick()||fullName()).trim();return n?n[0].toUpperCase():'';};
function avatar(extra){const p=get(),a=el('span',{class:'pf-av'+(extra?' '+extra:'')});
  if(p&&p.photo)a.append(el('img',{src:p.photo,alt:'',referrerpolicy:'no-referrer'}));
  else if(initials())a.append(initials());
  else a.append(el('span',{html:IC.user,style:'display:contents'}));
  return a;}
function tint(node){if(!has()){node.style.setProperty('--pf-a','var(--act,#2338C9)');node.style.setProperty('--pf-b','var(--brand,#2338C9)');return node;}const i=info();node.style.setProperty('--pf-a',i.a);node.style.setProperty('--pf-b',i.b);return node;}
function openMenu(){call('menuSet',true);}
function avatarBtn(){
  const b=el('button',{class:'pf-top',type:'button','aria-label':has()?'Open your profile':'Create your profile',title:has()?(nick()||'Profile'):'Create your profile',onclick:()=>{if(has())openMenu();else openEditor();}},avatar());
  return tint(b);}
/* the card at the top of the side menu */
function ring(i,size,empty){
  const r=37,C=2*Math.PI*r,id='pfg'+Math.random().toString(36).slice(2,7);
  return el('span',{html:`<svg class="pf-ring" viewBox="0 0 84 84" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${i.a}"/><stop offset="1" stop-color="${i.b}"/></linearGradient></defs><circle cx="42" cy="42" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="5"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="url(#${id})" stroke-width="5" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-(empty?0:Math.max(.03,i.pct)))).toFixed(1)}"/></svg>`,style:'display:contents'});
}
const G_SVG='<svg class="pf-gg" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.3 0 11.7-2.1 15.6-5.7l-7.5-5.8c-2.2 1.5-5 2.3-8.1 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
const SI={
 flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c.5 3.2 4 5 4 9a4 4 0 0 1-8 0c0-1.6.7-2.7 1.6-3.7C10.4 9.6 11.6 7 12 3z"/><path d="M12 21a2.5 2.5 0 0 1-2.5-2.5c0-1.4 1.2-2 2.5-3.5 1.3 1.5 2.5 2.1 2.5 3.5A2.5 2.5 0 0 1 12 21z"/></svg>',
 up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/></svg>',
 cloud:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.4 9.2 4.8 4.8 0 0 0 7 19z"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3 6.6 7 .9-5.2 4.9 1.4 7.1L12 18l-6.2 3.5 1.4-7.1L2 9.5l7-.9z"/></svg>'
};
const sLS=k=>{try{return localStorage.getItem(k)||'';}catch(e){return '';}};
const gOn=()=>sLS('gsync.on')==='1';
function greet(){const hr=new Date().getHours();return hr<5?'Burning the midnight oil':hr<12?'Good morning':hr<17?'Good afternoon':hr<22?'Good evening':'Good night';}
function agoTxt(t){const s=Math.max(0,Math.round((Date.now()-t)/1000));if(s<60)return 'just now';if(s<3600)return Math.round(s/60)+' min ago';if(s<86400)return Math.round(s/3600)+' h ago';return Math.round(s/86400)+' d ago';}
function insight(i,signed){
  const left=250-i.into;
  if(i.xp===0)return ['spark','Learn your first word to earn XP and start climbing.'];
  if(left<=40)return ['up','Only '+left+' XP to Level '+(i.lv+1)+'. One short practice does it.'];
  if(i.streak>=7)return ['flame',i.streak+'-day streak. You are building a real habit.'];
  if(i.streak>=2)return ['flame',i.streak+'-day streak. Study today to keep it alive.'];
  if(!signed)return ['cloud','Sign in to keep this progress safe on every device.'];
  const hr=new Date().getHours();
  return ['spark',hr<12?'A fresh morning is a great time for new words.':hr<18?'A few words now will make tonight easier.':'A quick review before bed helps memory stick.'];
}
function gSign(){try{if(window.IQWELCOME&&IQWELCOME.signIn)return IQWELCOME.signIn();}catch(e){}toast('Sign-in is not available right now.');}
function card(){
  const i=info(),signed=gOn(),mail=sLS('gsync.mail');
  if(!has()){
    return el('div',{class:'pf-card empty pf-empty pf-v2'},
      el('div',{class:'pf-row'},
        el('div',{class:'pf-ringwrap'},ring(i,84,true),avatar()),
        el('div',{class:'pf-id'},el('span',{class:'pf-eye'},greet()),el('p',{class:'pf-name'},'Make it yours'),el('p',{class:'pf-lead'},'Sign in with Google and your name, photo and email fill in by themselves.'))),
      el('button',{class:'pf-cta pf-gcta',type:'button',onclick:()=>gSign()},el('span',{html:G_SVG,style:'display:inline-flex'}),'Continue with Google'),
      el('button',{class:'pf-alt',type:'button',onclick:()=>openEditor()},'Or set it up by hand'));
  }
  const p=get(),nm=nick()||fullName(),ins=insight(i,signed);
  const sub=(signed&&mail)?mail:(p.inst||(p.name&&p.nick&&p.name!==p.nick?p.name:''));
  const last=+sLS('gsync.last')||0;
  const sync=signed
    ?el('span',{class:'pf-chip ok'},el('span',{html:SI.ok,style:'display:inline-flex'}),'Synced'+(last?' \u00b7 '+agoTxt(last):''))
    :el('button',{class:'pf-chip warn',type:'button','aria-label':'Sign in with Google to sync',onclick:()=>gSign()},el('span',{html:SI.cloud,style:'display:inline-flex'}),'Not synced \u00b7 Sign in');
  return el('div',{class:'pf-card pf-v2'},
    el('span',{class:'pf-ghost','aria-hidden':'true'},String(i.lv)),
    el('button',{class:'pf-edit',type:'button','aria-label':'Edit profile',title:'Edit profile',html:IC.pen,onclick:()=>openEditor()}),
    el('div',{class:'pf-row'},
      el('div',{class:'pf-ringwrap'},ring(i,84),avatar(),el('span',{class:'pf-lv','aria-label':'Level '+i.lv},String(i.lv))),
      el('div',{class:'pf-id'},el('span',{class:'pf-eye'},greet()),el('p',{class:'pf-name'},nm),(sub?el('span',{class:'pf-inst'},sub):null))),
    el('div',{class:'pf-chips'},el('span',{class:'pf-chip rank'},el('span',{html:SI.star,style:'display:inline-flex'}),i.title),sync),
    el('p',{class:'pf-ins'},el('span',{html:SI[ins[0]],style:'display:inline-flex'}),el('span',null,ins[1])),
    el('div',{class:'pf-xp'},el('div',{class:'pf-bar',role:'progressbar','aria-valuemin':'0','aria-valuemax':'250','aria-valuenow':String(i.into),'aria-label':'Progress to the next level'},el('i',{style:'--w:'+Math.round(i.pct*100)+'%'})),
      el('div',{class:'pf-xpt'},el('span',null,el('b',null,i.into),' / 250 XP'),el('span',null,(250-i.into)+' XP to Level '+(i.lv+1)))),
    el('div',{class:'pf-stats'},
      el('div',{class:'pf-st'},el('b',null,String(i.lv)),el('small',null,'Level')),
      el('div',{class:'pf-st'},el('b',null,i.xp.toLocaleString('en')),el('small',null,'Total XP')),
      el('div',{class:'pf-st'},el('b',null,String(i.streak)),el('small',null,'Day streak'))));
}
function paint(){
  document.querySelectorAll('.pf-slot').forEach(s=>{const c=card();s.replaceChildren(c);tint(c);});
  document.querySelectorAll('.mbk-sub').forEach(s=>{try{s.textContent=call('chipLabel')||'Save and restore your progress';}catch(e){}});
}
function menuSlot(){const s=el('div',{class:'pf-slot'});const c=card();s.append(c);tint(c);return s;}
function backupRow(){
  let sub='Save a copy of your progress, or restore one';
  const b=el('button',{class:'mrow mbk',type:'button','aria-haspopup':'dialog',onclick:()=>{call('menuSet',false);setTimeout(()=>{try{const S=A().S;S.panel=true;S.panelMsg=null;S.confirmReset=false;call('render');}catch(e){}},200);}},
    el('span',{class:'mic','aria-hidden':'true',html:IC.save}),
    el('span',{class:'mt'},el('b',null,'Backup and restore'),el('small',{class:'mbk-sub'},sub)));
  return b;
}
function repaintApp(){call('render');paint();}

/* ---------- editor ---------- */
let EDIT=null;
function photoFromFile(f){
  return new Promise((res,rej)=>{
    const u=URL.createObjectURL(f),im=new Image();
    im.onload=()=>{try{const S=360,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');const m=Math.min(im.naturalWidth,im.naturalHeight),sx=(im.naturalWidth-m)/2,sy=(im.naturalHeight-m)/2;x.fillStyle='#fff';x.fillRect(0,0,S,S);x.drawImage(im,sx,sy,m,m,0,0,S,S);res(c.toDataURL('image/jpeg',.86));}catch(e){rej(e);}finally{URL.revokeObjectURL(u);}};
    im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('That picture could not be opened.'));};im.src=u;});
}
function openEditor(){
  if(EDIT)return;
  const old=get()||{};
  const d={name:old.name||'',nick:old.nick||'',email:old.email||'',inst:old.inst||'',photo:old.photo||''};
  const prev=document.activeElement;
  const err=el('p',{class:'pf-err',role:'alert'});
  const big=()=>{const a=el('span',{class:'pf-av pf-big'});if(d.photo)a.append(el('img',{src:d.photo,alt:''}));else{const t=(d.nick||d.name||'').trim();if(t)a.append(t[0].toUpperCase());else a.append(el('span',{html:IC.user,style:'display:contents'}));}return a;};
  const ph=el('div',{class:'pf-ph'});
  const file=el('input',{type:'file',accept:'image/*',style:'display:none',onchange:async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{d.photo=await photoFromFile(f);err.textContent='';drawPh();}catch(x){err.textContent=x.message||'That picture could not be used.';}e.target.value='';}});
  function drawPh(){ph.replaceChildren(big(),el('div',{class:'pf-acts'},
    el('button',{class:'pf-mini',type:'button',onclick:()=>file.click()},el('span',{html:IC.cam,style:'display:inline-flex'}),d.photo?'Change photo':'Add a photo'),
    d.photo?el('button',{class:'pf-mini ghost',type:'button',onclick:()=>{d.photo='';drawPh();}},'Remove photo'):null));}
  const inp=(key,type,ph1,ac,max)=>{const i=el('input',{type,placeholder:ph1,value:d[key],autocomplete:ac,maxlength:max||80,spellcheck:'false',oninput:e=>{d[key]=e.target.value;if(key==='nick'||key==='name'){const a=ph.querySelector('.pf-big');if(a&&!d.photo){const t=(d.nick||d.name||'').trim();a.textContent='';if(t)a.append(t[0].toUpperCase());else a.append(el('span',{html:IC.user,style:'display:contents'}));}}}});return i;};
  const field=(label,input,hint,cls)=>el('div',{class:'pf-f'+(cls?' '+cls:'')},el('label',null,label),input,hint?el('small',null,hint):null);
  const save=el('button',{class:'pf-save',type:'button',onclick:()=>{
    const v={name:d.name.trim(),nick:d.nick.trim(),email:d.email.trim(),inst:d.inst.trim(),photo:d.photo};
    if(!v.name&&!v.nick){err.textContent='Please tell us your name, or what we should call you.';return;}
    if(v.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)){err.textContent='That email address does not look right.';return;}
    v.created=old.created||Date.now();v.edited=Date.now();
    if(!lsSet(KEY,v)){err.textContent='This browser would not let us save the profile (storage is full or blocked).';return;}
    try{window.dispatchEvent(new Event('iq:profilesaved'));}catch(e){}close();repaintApp();toast('Profile saved. Your certificates and reports will now be filled in for you.');}},el('span',{html:IC.check,style:'display:inline-flex;width:18px'}),'Save profile');
  const del=el('button',{class:'pf-del',type:'button',onclick:()=>{if(!del.classList.contains('arm')){del.classList.add('arm');del.textContent='Tap again to erase';setTimeout(()=>{if(del.isConnected){del.classList.remove('arm');del.textContent='Erase';}},3000);return;}try{localStorage.removeItem('gsync.prof.'+localStorage.getItem('gsync.mail'));localStorage.removeItem(KEY);}catch(e){}close();repaintApp();toast('Profile erased from this device.');}},'Erase');
  const sheet=el('div',{class:'pf-sheet',role:'dialog','aria-modal':'true','aria-label':'Your profile'},
    el('div',{class:'pf-hd'},el('div',null,el('h3',null,old.name||old.nick?'Edit your profile':'Create your profile'),el('small',null,'Private to this device')),el('button',{class:'pf-x',type:'button','aria-label':'Close',html:IC.x,onclick:()=>close()})),
    el('div',{class:'pf-bd'},
      ph,file,
      field('What should we call you?',inp('nick','text','Nickname, e.g. Zahid','nickname',30),null,'nick'),
      field('Full name',inp('name','text','e.g. Md. Zakirul Islam Hasib','name',60)),
      field('Email',inp('email','email','you@example.com','email',80)),
      field('Education institution',inp('inst','text','e.g. University of Dhaka','organization',70)),
      el('div',{class:'pf-foot'},err,save)));
  const ov=el('div',{class:'pf-ov'},el('div',{class:'pf-scrim',onclick:()=>close()}),sheet);
  tint(sheet);drawPh();
  function onKey(e){
    if(e.key==='Escape'){e.stopPropagation();e.preventDefault();close();return;}
    if(e.key==='Tab'){const f=[...sheet.querySelectorAll('button:not([disabled]),input:not([type=file])')];if(!f.length)return;const k=f.indexOf(document.activeElement);if(e.shiftKey&&k<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&k===f.length-1){e.preventDefault();f[0].focus();}e.stopPropagation();return;}
    e.stopPropagation();
  }
  function close(){window.removeEventListener('keydown',onKey,true);ov.remove();EDIT=null;if(!document.querySelector('.mdrawer.show'))document.body.style.overflow=bo;if(prev&&prev.focus&&document.body.contains(prev))try{prev.focus({preventScroll:true});}catch(e){}}
  const bo=document.body.style.overflow;document.body.style.overflow='hidden';
  ['touchstart','touchend','touchcancel'].forEach(n=>ov.addEventListener(n,e=>e.stopPropagation(),{passive:true}));
  document.body.append(ov);window.addEventListener('keydown',onKey,true);EDIT=close;
  setTimeout(()=>{const f=sheet.querySelector('.pf-f.nick input');if(f)f.focus({preventScroll:true});},120);
}

window.IQPROF={get,has,nick,name:fullName,inst:instName,avatarBtn,menuSlot,backupRow,paint,openEditor,info,avatar};

/* ======================================================================
   WELCOME BAR
   ====================================================================== */
const LAST='iqra.welcome.v1';
const nm=n=>n?', '+n:'';
const pl=(n,w)=>n+' '+w+(n===1?'':'s');
function messages(c){
  const n=c.n,M=[];
  const add=(id,w,t,s,cond)=>{if(cond===undefined||cond)M.push({id,w,t,s});};
  /* time of day */
  const hr=c.hr,morn=hr>=5&&hr<12,aft=hr>=12&&hr<17,eve=hr>=17&&hr<21,night=hr>=21||hr<5;
  add('m1',2,`Good morning${nm(n)}.`,'A fresh day, a fresh page. Begin with one word.',morn);
  add('m2',2,`Rise and shine${nm(n)}.`,'A morning mind holds new words the best.',morn);
  add('m3',2,`Early bird${nm(n)}.`,'The first words of the day are the ones that stay.',morn);
  add('m4',2,`Assalamu alaikum${nm(n)}.`,'May your morning be easy and full of barakah.',morn);
  add('a1',2,`Good afternoon${nm(n)}.`,'Pick up right where you left off.',aft);
  add('a2',2,`Welcome back${nm(n)}.`,'Ten calm minutes keep the momentum alive.',aft);
  add('a3',2,`A little pause${nm(n)}.`,'Give your words a few quiet minutes today.',aft);
  add('e1',2,`Good evening${nm(n)}.`,'End the day with a word worth keeping.',eve);
  add('e2',2,`You made time today${nm(n)}.`,'That alone is a win. Now make it count.',eve);
  add('e3',2,`Assalamu alaikum${nm(n)}.`,'Settle in. Tonight there is no hurry.',eve);
  add('n1',2,`Studying late${nm(n)}?`,'A few words, then a good rest.',night);
  add('n2',2,`Late night${nm(n)}.`,'Keep it light. Sleep locks memory in.',night);
  add('n3',2,`Still up${nm(n)}?`,'Short and sweet tonight. Future you says thanks.',night);
  /* any time */
  add('g1',1,`Welcome back${nm(n)}.`,'Good to have you here again.');
  add('g2',1,`Glad you are back${nm(n)}.`,'Every visit counts, even the short ones.');
  add('g3',1,`Here we are again${nm(n)}.`,'Small steps, taken daily, build a big vocabulary.');
  add('g4',1,`Right on time${nm(n)}.`,'Your words have been waiting patiently.');
  add('g5',1,`Shall we${nm(n)}?`,'One word at a time. That is all it takes.');
  add('g6',1,`Nice to have you${nm(n)}.`,'Learning sticks best as a habit. You are building one.');
  add('g7',1,`Ready when you are${nm(n)}.`,'No pressure, only progress.');
  add('g8',1,`You came back${nm(n)}.`,'That is the hardest part. The rest is easy.');
  add('g9',1,`Hello again${nm(n)}.`,'Language grows in the quiet moments you give it.');
  add('g10',1,`Welcome${nm(n)}.`,'Curiosity brought you here. Let it lead the way.');
  /* context */
  const s=c.streak;
  add('s1',4,`Day ${s} in a row${nm(n)}.`,'Quiet consistency is doing its work.',s>=2&&s<7);
  add('s2',4,`${s} days straight${nm(n)}.`,'That is not luck. That is a habit taking root.',s>=3&&s<14);
  add('s3',4,`${s} days and counting${nm(n)}.`,'A full week of showing up. Truly well done.',s>=7&&s<30);
  add('s4',4,`${s}-day streak${nm(n)}.`,'That is real discipline. Keep the chain unbroken.',s>=14&&s<30);
  add('s5',5,`${s} days${nm(n)}.`,'This has become part of who you are. Respect.',s>=30);
  add('d1',3,`${pl(c.due,'word')} due for review${nm(n)}.`,'A quick revisit now makes them stay for good.',c.due>0);
  add('d2',3,`Your review is ready${nm(n)}.`,`${pl(c.due,'word')} waiting. A few minutes is all it takes.`,c.due>0);
  add('x1',4,`${250-c.into} XP to Level ${c.lv+1}${nm(n)}.`,'One short session could take you there.',c.into>=190);
  add('t1',4,`Today's goal is done${nm(n)}.`,'Anything more is a lovely bonus.',c.goalMet);
  add('r1',5,`Good to see you again${nm(n)}.`,'No catching up needed. Just begin with one word.',c.gap>=3&&c.gap<7);
  add('r2',5,`We missed you a little${nm(n)}.`,'Pick up gently from where you stopped.',c.gap>=3&&c.gap<7);
  add('r3',6,`Welcome back${nm(n)}.`,'It has been a while. Your progress waits right here.',c.gap>=7);
  add('r4',6,`Your seat was kept warm${nm(n)}.`,'Let us ease back in, one word at a time.',c.gap>=7);
  add('f1',6,`Jumma Mubarak${nm(n)}.`,'May your day be full of barakah.',c.fri);
  add('f2',6,`Jumma Mubarak${nm(n)}!`,'Seeking knowledge is a blessing on this blessed day.',c.fri);
  add('w1',9,`Welcome${nm(n)}.`,'Let us start with one word and see where it goes.',c.first);
  add('l1',2,`Assalamu alaikum${nm(n)}.`,'Peace be upon you. Ready for a new word?');
  add('l2',2,`Welcome${nm(n)}!`,'আজ নতুন একটি শব্দ দিয়ে শুরু হোক।');
  add('l3',1,`Ahlan wa sahlan${nm(n)}.`,'A warm Arabic welcome. Your words await.');
  add('l4',1,`Bienvenue${nm(n)}.`,'That is welcome in French.');
  add('l5',1,`Bienvenido${nm(n)}.`,'That is welcome in Spanish.');
  return M;
}

function context(){
  const now=new Date(),last=lsGet(LAST,null);
  const day=t=>{const d=new Date(t);return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5);};
  const i=info();
  const dueIds=call('dueIds'),tn=call('todayN'),goal=(A().P||{}).goal;
  return{n:nick(),hr:now.getHours(),streak:i.streak,due:Array.isArray(dueIds)?dueIds.length:0,lv:i.lv,into:i.into,
    goalMet:typeof tn==='number'&&typeof goal==='number'&&goal>0&&tn>=goal,fri:now.getDay()===5,
    first:!last,gap:last?Math.max(0,day(now.getTime())-day(last.t)):0,last};
}
function pick(c){
  const M=messages(c),recent=(c.last&&c.last.ids)||[];
  let pool=M.filter(m=>!recent.includes(m.id));if(!pool.length)pool=M;
  const tot=pool.reduce((a,m)=>a+m.w,0);let r=Math.random()*tot;
  for(const m of pool){r-=m.w;if(r<=0)return m;}return pool[pool.length-1];
}
const LOGO='<svg viewBox="0 0 600 600" aria-hidden="true"><rect width="600" height="600" fill="#0a5560"/><g transform="translate(-107,44)" fill="none" stroke="#e8890c" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="20" d="M407 65V90M298 114L316 132M516 114L498 132M258 212H282M556 212H532"/><path stroke-width="20" d="M376 322V298C376 268 328 252 328 207A79 79 0 0 1 486 207C486 252 438 268 438 298V322Z"/><path stroke-width="7" d="M368 190C368 174 376 162 390 156"/><rect x="378" y="342" width="58" height="12" rx="6" fill="#e8890c" stroke="none"/><path d="M387 360H427L421 374Q407 383 393 374Z" fill="#c46c00" stroke="none"/><path fill="#fff" stroke="none" d="M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z"/><path fill="#fff" stroke="none" transform="translate(814,0) scale(-1,1)" d="M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z"/></g></svg>';
let WB=null;
function welcome(){
  if(WB)return;
  const c=context(),m=pick(c);
  const ids=((c.last&&c.last.ids)||[]).concat(m.id).slice(-8);
  lsSet(LAST,{t:Date.now(),ids});
  const icon=el('span',{class:'wb-i'});
  icon.innerHTML=LOGO;
  const hold=2600+Math.min(1600,(m.t.length+m.s.length)*18),total=560+hold;
  const gh=el('span',{class:'wb-g','aria-hidden':'true',lang:'ar'},'\u0627\u0642\u0631\u0623');
  const pr=el('i',{class:'wb-p','aria-hidden':'true'});pr.style.animationDuration=total+'ms';
  const bar=el('div',{class:'wb',role:'status','aria-live':'polite',title:'Tap, or swipe left or right, to dismiss'},gh,icon,el('div',{class:'wb-t'},el('b',null,m.t),el('small',null,m.s)),pr);
  WB=bar;tint(bar);
  let done=false;const out=()=>{if(done)return;done=true;bar.classList.remove('in');setTimeout(()=>{bar.remove();WB=null;},2300);};
  /* a swipe to either side sends it away; a tap tucks it back up */
  const fling=dir=>{if(done)return;done=true;bar.classList.remove('drag');bar.classList.add('fly');bar.style.transform='translate(calc(-50% + '+(dir*115)+'vw),0)';bar.style.opacity='0';setTimeout(()=>{bar.remove();WB=null;},340);};
  let sx=0,sy=0,dx=0,pid=-1,drag=false,moved=false;
  bar.addEventListener('pointerdown',e=>{if(done||(e.pointerType==='mouse'&&e.button!==0))return;sx=e.clientX;sy=e.clientY;dx=0;pid=e.pointerId;drag=true;moved=false;});
  bar.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==pid||done)return;const x=e.clientX-sx,y=e.clientY-sy;
    if(!moved&&Math.abs(x)>8&&Math.abs(x)>Math.abs(y)*1.15){moved=true;bar.classList.add('drag');try{bar.setPointerCapture(pid);}catch(_){}}
    if(moved){dx=x;bar.style.transform='translate(calc(-50% + '+dx+'px),0)';bar.style.opacity=String(Math.max(.2,1-Math.abs(dx)/280));}});
  const up=()=>{if(!drag)return;drag=false;if(!moved)return;bar.classList.remove('drag');bar._sw=Date.now();
    if(Math.abs(dx)>64)fling(dx>0?1:-1);else{bar.style.transform='';bar.style.opacity='';}};
  bar.addEventListener('pointerup',up);bar.addEventListener('pointercancel',up);
  bar.addEventListener('click',()=>{if(Date.now()-(bar._sw||0)<400)return;bar.classList.add('fast');out();});
  document.body.append(bar);
  requestAnimationFrame(()=>requestAnimationFrame(()=>bar.classList.add('in')));
  setTimeout(out,total);
}
function start(){
  const go=()=>{try{welcome();}catch(e){}};
  const when=()=>{if(document.hidden){document.addEventListener('visibilitychange',function f(){if(!document.hidden){document.removeEventListener('visibilitychange',f);setTimeout(go,500);}});}else setTimeout(go,650);};
  if(document.readyState==='complete')when();else window.addEventListener('load',when,{once:true});
}
start();
})();
