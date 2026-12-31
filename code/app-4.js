
(function(){
'use strict';
const D=JSON.parse(document.getElementById('data').textContent);
const D2=JSON.parse(document.getElementById('data2').textContent);
const SZ=25;
const LOGO_ICON='<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="107 -44 600 600"><rect x="107" y="-44" width="600" height="600" fill="#0a5560"/><g stroke="#e8890c" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"><path d="M407 65V90M298 114L316 132M516 114L498 132M258 212H282M556 212H532" fill="none"/><path d="M376 322V298C376 268 328 252 328 207A79 79 0 0 1 486 207C486 252 438 268 438 298V322Z" fill="none"/></g><path d="M368 190C368 174 376 162 390 156" fill="none" stroke="#e8890c" stroke-width="7" stroke-linecap="round"/><rect x="378" y="342" width="58" height="12" rx="6" fill="#e8890c"/><path d="M387 360H427L421 374Q407 383 393 374Z" fill="#c46c00"/><g fill="#ffffff"><path d="M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z"/><path d="M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z" transform="translate(814 0) scale(-1 1)"/></g></svg>';
/* Word folders. Each folder owns its words, quick-quiz tables, closest/antonym list and its own progress. */
const FOLDERS=[
  {id:'word-smart-1',name:'Word Smart 1',words:D.words,quizzes:D.quizzes,rel:JSON.parse(document.getElementById('rel').textContent)},
  {id:'word-smart-2',name:'Word Smart 2',words:D2.words,quizzes:D2.quizzes,rel:JSON.parse(document.getElementById('rel2').textContent)},
  {id:'barrons-1100',name:"Barron's 1100 Words You Need to Know",words:[],quizzes:[],rel:{},custom:true},
  {id:'gre-333',name:"Barron's 333",words:JSON.parse(document.getElementById('data3').textContent).words,quizzes:[],rel:{}},
  {id:'iba-q-bank',name:'IBA Words!',words:JSON.parse(document.getElementById('data4').textContent).words,quizzes:[],rel:{}},
  {id:'magoosh-1000',name:"Magoosh's 1000",words:JSON.parse(document.getElementById('data5').textContent).words,quizzes:[],rel:JSON.parse(document.getElementById('rel5').textContent)}];
try{IQADM.extendFolders(FOLDERS)}catch(e){}
try{window.IQTXF&&IQTXF(FOLDERS)}catch(e){}
FOLDERS.forEach(f=>{f.sets=f.custom?48:Math.ceil(f.words.length/SZ);});
try{window.__IQREORD&&window.__IQREORD(FOLDERS)}catch(e){}
/* the same word (or its inflected form) in IBA Q Bank and Word Smart 1 / 2 is cross-linked both ways, and closest words / antonyms are exchanged between the linked words */
(function(){const nz=x=>(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,''),fb=FOLDERS.findIndex(f=>f.id==='iba-q-bank');if(fb<0)return;
  const IB=FOLDERS[fb],vow=/[aeiou]/;
  const inf=x=>{const o=[x+'s',x+'es',x+'ed',x+'d',x+'ing',x+'ly'],l=x.slice(-1),c=x.slice(0,-1);
    if(l==='e')o.push(c+'ing');
    if(l==='y')o.push(c+'ies',c+'ied',c+'ily');
    if(!vow.test(l))o.push(x+l+'ed',x+l+'ing');
    return o;};
  const idx=a=>{const m={};a.forEach((w,j)=>{const k=nz(w.w);(m[k]=m[k]||[]).push(j);});return m;};
  const mb=idx(IB.words),seen=new Set(),links=[];
  const add=(fi,j,k)=>{const key=fi+':'+j+':'+k;if(seen.has(key))return;seen.add(key);links.push([fi,j,k]);};
  [0,1].forEach(fi=>{const ws=FOLDERS[fi].words,mw=idx(ws);
    ws.forEach((w,j)=>{const x=nz(w.w);[x].concat(inf(x)).forEach(f=>(mb[f]||[]).forEach(k=>add(fi,j,k)));});
    IB.words.forEach((w,k)=>{inf(nz(w.w)).forEach(f=>(mw[f]||[]).forEach(j=>add(fi,j,k)));});});
  links.forEach(([fi,j,k])=>{const w=FOLDERS[fi].words[j],v=IB.words[k];(w.ws=w.ws||[]).push([fb,k]);(v.ws=v.ws||[]).push([fi,j]);});
  /* closest words and antonyms */
  const nm=(fi,e)=>(typeof e==='number'?FOLDERS[fi].words[e].w:e.w).toLowerCase();
  const obj=(fi,e)=>{if(typeof e!=='number')return e;const T=FOLDERS[fi].words[e];return{w:T.w.toLowerCase(),d:T.d,b:T.b,x:T.x&&T.x[0]?T.x[0].s.map(g=>g[1]).join(''):'',r:FOLDERS[fi].name+' \u00b7 Set '+(Math.floor(e/SZ)+1)+' \u00b7 #'+(e%SZ+1)};};
  const toIba=(fi,e)=>{if(typeof e!=='number')return e;const h=links.find(l=>l[0]===fi&&l[1]===e);return h?h[2]:obj(fi,e);};
  const R=(F,i)=>{const r=F.rel[i]||(F.rel[i]={s:[],a:[]});r.s=r.s||[];r.a=r.a||[];return r;};
  const byK={};links.forEach(l=>(byK[l[2]]=byK[l[2]]||[]).push(l));
  Object.keys(byK).forEach(k=>{k=+k;const mem=byK[k],own=nm(fb,k);
    const ent=mem.map(([fi,j])=>({fi,j,r:FOLDERS[fi].rel[j]||{s:[],a:[]}}));
    const ir=R(IB,k);
    ['s','a'].forEach(t=>{const have=new Set(ir[t].map(e=>nm(fb,e)));
      ent.forEach(m=>(m.r[t]||[]).forEach(e=>{const n=nm(m.fi,e);if(n===own||have.has(n))return;have.add(n);ir[t].push(toIba(m.fi,e));}));});
    if(ent.length>1)ent.forEach(m=>{const mine=R(FOLDERS[m.fi],m.j),me=nm(m.fi,m.j);
      ['s','a'].forEach(t=>{const have=new Set(mine.s.concat(mine.a).map(e=>nm(m.fi,e)));have.add(FOLDERS[m.fi].words[m.j].w.toLowerCase());
        ent.forEach(o=>{if(o.fi===m.fi)return;(o.r[t]||[]).forEach(e=>{const n=nm(o.fi,e);if(have.has(n))return;have.add(n);mine[t].push(obj(o.fi,e));});});});});
  });
})();
/* GRE 333 is cross-linked with every other word folder, both ways: Word Smart 1 / 2 (existing links mirrored) and IBA Q Bank (same word or inflected form) */
(function(){const nz=x=>(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,''),fg=FOLDERS.findIndex(f=>f.id==='gre-333'),fb=FOLDERS.findIndex(f=>f.id==='iba-q-bank');if(fg<0)return;
  const G=FOLDERS[fg].words,vow=/[aeiou]/;
  const inf=x=>{const o=[x+'s',x+'es',x+'ed',x+'d',x+'ing',x+'ly'],l=x.slice(-1),c=x.slice(0,-1);
    if(l==='e')o.push(c+'ing');
    if(l==='y')o.push(c+'ies',c+'ied',c+'ily');
    if(!vow.test(l))o.push(x+l+'ed',x+l+'ing');
    return o;};
  const has=(w,fi,j)=>(w.ws||[]).some(a=>a[0]===fi&&a[1]===j);
  const link=(fi,j,gj)=>{const a=FOLDERS[fi].words[j],g=G[gj];if(!has(g,fi,j))(g.ws=g.ws||[]).push([fi,j]);if(!has(a,fg,gj))(a.ws=a.ws||[]).push([fg,gj]);};
  G.forEach((g,gj)=>(g.ws||[]).slice().forEach(([fi,j])=>link(fi,j,gj)));
  if(fb<0)return;
  const idx=a=>{const m={};a.forEach((w,j)=>{const k=nz(w.w);(m[k]=m[k]||[]).push(j);});return m;};
  const mb=idx(FOLDERS[fb].words),mg=idx(G);
  G.forEach((g,gj)=>{const x=nz(g.w);[x].concat(inf(x)).forEach(f=>(mb[f]||[]).forEach(j=>link(fb,j,gj)));});
  FOLDERS[fb].words.forEach((w,j)=>{inf(nz(w.w)).forEach(f=>(mg[f]||[]).forEach(gj=>link(fb,j,gj)));});
})();
/* Magoosh's 1000: a word that is also in another folder (same word or an inflected form) links to it, so the card shows the reference book, its details, closest words and antonyms. Links run from Magoosh outwards only, so the other folders look exactly as before. */
(function(){const nz=x=>(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,''),fm=FOLDERS.findIndex(f=>f.id==='magoosh-1000');if(fm<0)return;
  const vow=/[aeiou]/;
  const inf=x=>{const o=[x+'s',x+'es',x+'ed',x+'d',x+'ing',x+'ly'],l=x.slice(-1),c=x.slice(0,-1);
    if(l==='e')o.push(c+'ing');
    if(l==='y')o.push(c+'ies',c+'ied',c+'ily');
    if(!vow.test(l))o.push(x+l+'ed',x+l+'ing');
    return o;};
  const idx=a=>{const m={};a.forEach((w,j)=>{const k=nz(w.w);(m[k]=m[k]||[]).push(j);});return m;};
  const M=FOLDERS[fm].words,mm=idx(M);
  const link=(j,fi,k)=>{const w=M[j];w.ws=w.ws||[];if(!w.ws.some(a=>a[0]===fi&&a[1]===k))w.ws.push([fi,k]);};
  FOLDERS.forEach((F,fi)=>{if(fi===fm||F.custom)return;const mo=idx(F.words);
    M.forEach((w,j)=>{const x=nz(w.w);[x].concat(inf(x)).forEach(f=>(mo[f]||[]).forEach(k=>link(j,fi,k)));});
    F.words.forEach((v,k)=>{inf(nz(v.w)).forEach(f=>(mm[f]||[]).forEach(j=>link(j,fi,k)));});});
})();
/* IBA Q Bank: the words of the Synonym / Antonym list that were not in this folder are imported here, copied from the folder that already has them (data in "ibasa-data"). Added after every link above, so no other folder is cross-linked to them. */
(function(){try{const d=JSON.parse(document.getElementById('ibasa-data').textContent),fb=FOLDERS.findIndex(f=>f.id==='iba-q-bank');if(fb<0||!d||!d.imp)return;const nz=x=>(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,''),F=FOLDERS[fb],have=new Set(F.words.map(w=>nz(w.w)));
  d.imp.forEach(o=>{if(have.has(nz(o.w)))return;have.add(nz(o.w));F.words.push(Object.assign({},o,{i:F.words.length,ws:[]}));});F.sets=Math.ceil(F.words.length/SZ);}catch(e){}})();
/* Manhattan's 500: a word that is also in another folder (same word or an inflected form) links to it, so the card shows every reference book at the top, its details, closest words and antonyms. Only those common words take anything from another folder. Links run from Manhattan's 500 outwards only, so the other folders look exactly as before. */
(function(){const nz=x=>(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,''),fm=FOLDERS.findIndex(f=>f.id==='manhattan-500');if(fm<0)return;
  const vow=/[aeiou]/;
  const inf=x=>{const o=[x+'s',x+'es',x+'ed',x+'d',x+'ing',x+'ly'],l=x.slice(-1),c=x.slice(0,-1);
    if(l==='e')o.push(c+'ing');
    if(l==='y')o.push(c+'ies',c+'ied',c+'ily');
    if(!vow.test(l))o.push(x+l+'ed',x+l+'ing');
    return o;};
  const keys=w=>String(w.w).split(/\s+or\s+/i).map(nz).filter(Boolean);
  const idx=a=>{const m={};a.forEach((w,j)=>{keys(w).forEach(k=>{(m[k]=m[k]||[]).push(j);});});return m;};
  const M=FOLDERS[fm].words,mm=idx(M);
  const link=(j,fi,k)=>{const w=M[j];w.ws=w.ws||[];if(!w.ws.some(a=>a[0]===fi&&a[1]===k))w.ws.push([fi,k]);};
  FOLDERS.forEach((F,fi)=>{if(fi===fm||F.custom||F.uq||F.live||F.sc||F.k52||!F.words||!F.words.length)return;const mo=idx(F.words);
    M.forEach((w,j)=>{keys(w).forEach(x=>[x].concat(inf(x)).forEach(f=>(mo[f]||[]).forEach(k=>link(j,fi,k))));});
    F.words.forEach((v,k)=>{keys(v).forEach(x=>inf(x).forEach(f=>(mm[f]||[]).forEach(j=>link(j,fi,k))));});});
  /* closest words and antonyms of the common words, copied from the folders that already have them */
  const nm=(fi,e)=>(typeof e==='number'?FOLDERS[fi].words[e].w:e.w).toLowerCase();
  const obj=(fi,e)=>{if(typeof e!=='number')return e;const T=FOLDERS[fi].words[e];return{w:T.w.toLowerCase(),d:T.d,b:T.b,x:T.x&&T.x[0]?T.x[0].s.map(g=>g[1]).join(''):'',r:FOLDERS[fi].name+' · Set '+(Math.floor(e/SZ)+1)+' · #'+(e%SZ+1)};};
  const own={};M.forEach((w,j)=>keys(w).forEach(k=>{own[k]=j;}));
  const toM=(fi,e)=>{if(typeof e!=='number')return e;const k=nz(FOLDERS[fi].words[e].w);return k in own?own[k]:obj(fi,e);};
  const RL=FOLDERS[fm].rel;
  M.forEach(w=>{if(!w.ws||!w.ws.length)return;
    const me=new Set(keys(w)),out={s:[],a:[]},have={s:new Set(),a:new Set()};
    w.ws.forEach(([fi,k])=>{const T=FOLDERS[fi].words[k],r=FOLDERS[fi].rel[T.i];if(!r)return;
      ['s','a'].forEach(t=>(r[t]||[]).forEach(e=>{const n=nm(fi,e);if(me.has(nz(n))||have[t].has(n))return;have[t].add(n);out[t].push(toM(fi,e));}));});
    if(out.s.length||out.a.length)RL[w.i]=out;});
  /* every book the word is in, for the Vocab Flow header (Barron's 1100 included) */
  try{const bs=new Set();JSON.parse(document.getElementById('bdata').textContent).forEach(W=>W.days.forEach(D=>D.words.forEach(x=>bs.add(nz(x.w)))));
    M.forEach(w=>{const names=[];(w.ws||[]).forEach(([fi])=>{const n=FOLDERS[fi].name;if(names.indexOf(n)<0)names.push(n);});
      if(keys(w).some(k=>[k].concat(inf(k)).some(f=>bs.has(f)))&&names.indexOf("Barron's 1100")<0)names.push("Barron's 1100");
      if(names.length)Object.defineProperty(w,'_refs',{value:names,enumerable:false,writable:true,configurable:true});});}catch(e){}
})();
/* Barron's 800: a word that is also in another folder (same word or an inflected form) links to it, so the card shows every reference book at the top, its details, closest words and antonyms. Only those common words take anything from another folder. Links run from Barron's 800 outwards only, so the other folders look exactly as before. */
(function(){const nz=x=>(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,''),fm=FOLDERS.findIndex(f=>f.id==='barrons-800');if(fm<0)return;
  const vow=/[aeiou]/;
  const inf=x=>{const o=[x+'s',x+'es',x+'ed',x+'d',x+'ing',x+'ly'],l=x.slice(-1),c=x.slice(0,-1);
    if(l==='e')o.push(c+'ing');
    if(l==='y')o.push(c+'ies',c+'ied',c+'ily');
    if(!vow.test(l))o.push(x+l+'ed',x+l+'ing');
    return o;};
  const keys=w=>String(w.w).split(/\s+or\s+/i).map(nz).filter(Boolean);
  const idx=a=>{const m={};a.forEach((w,j)=>{keys(w).forEach(k=>{(m[k]=m[k]||[]).push(j);});});return m;};
  const M=FOLDERS[fm].words,mm=idx(M);
  const link=(j,fi,k)=>{const w=M[j];w.ws=w.ws||[];if(!w.ws.some(a=>a[0]===fi&&a[1]===k))w.ws.push([fi,k]);};
  FOLDERS.forEach((F,fi)=>{if(fi===fm||F.custom||F.uq||F.live||F.sc||F.k52||!F.words||!F.words.length)return;const mo=idx(F.words);
    M.forEach((w,j)=>{keys(w).forEach(x=>[x].concat(inf(x)).forEach(f=>(mo[f]||[]).forEach(k=>link(j,fi,k))));});
    F.words.forEach((v,k)=>{keys(v).forEach(x=>inf(x).forEach(f=>(mm[f]||[]).forEach(j=>link(j,fi,k))));});});
  /* closest words and antonyms of the common words, copied from the folders that already have them */
  const nm=(fi,e)=>(typeof e==='number'?FOLDERS[fi].words[e].w:e.w).toLowerCase();
  const obj=(fi,e)=>{if(typeof e!=='number')return e;const T=FOLDERS[fi].words[e];return{w:T.w.toLowerCase(),d:T.d,b:T.b,x:T.x&&T.x[0]?T.x[0].s.map(g=>g[1]).join(''):'',r:FOLDERS[fi].name+' · Set '+(Math.floor(e/SZ)+1)+' · #'+(e%SZ+1)};};
  const own={};M.forEach((w,j)=>keys(w).forEach(k=>{own[k]=j;}));
  const toM=(fi,e)=>{if(typeof e!=='number')return e;const k=nz(FOLDERS[fi].words[e].w);return k in own?own[k]:obj(fi,e);};
  const RL=FOLDERS[fm].rel;
  M.forEach(w=>{if(!w.ws||!w.ws.length)return;
    const me=new Set(keys(w)),out={s:[],a:[]},have={s:new Set(),a:new Set()};
    w.ws.forEach(([fi,k])=>{const T=FOLDERS[fi].words[k],r=FOLDERS[fi].rel[T.i];if(!r)return;
      ['s','a'].forEach(t=>(r[t]||[]).forEach(e=>{const n=nm(fi,e);if(me.has(nz(n))||have[t].has(n))return;have[t].add(n);out[t].push(toM(fi,e));}));});
    if(out.s.length||out.a.length)RL[w.i]=out;});
  /* every book the word is in, for the Vocab Flow header (Barron's 1100 included) */
  try{const bs=new Set();JSON.parse(document.getElementById('bdata').textContent).forEach(W=>W.days.forEach(D=>D.words.forEach(x=>bs.add(nz(x.w)))));
    M.forEach(w=>{const names=[];(w.ws||[]).forEach(([fi])=>{const n=FOLDERS[fi].name;if(names.indexOf(n)<0)names.push(n);});
      if(keys(w).some(k=>[k].concat(inf(k)).some(f=>bs.has(f)))&&names.indexOf("Barron's 1100")<0)names.push("Barron's 1100");
      if(names.length)Object.defineProperty(w,'_refs',{value:names,enumerable:false,writable:true,configurable:true});});}catch(e){}
})();
let CUR=0;
/* The active folder. W, QZ, SETN and REL always point at it, so every screen works on one folder at a time. */
let W=FOLDERS[0].words,QZ=FOLDERS[0].quizzes,SETN=FOLDERS[0].sets,REL=FOLDERS[0].rel;
const POS={v:'verb',n:'noun',adj:'adjective',adv:'adverb',prep:'preposition'};
const INTERVAL=[0,1,3,7,21];
const GOAL_DEFAULT=25;

/* ---------- helpers ---------- */
function h(tag,props,...kids){
  const el=document.createElement(tag);
  if(props) for(const k in props){
    const v=props[k]; if(v==null||v===false) continue;
    if(k==='class') el.className=v;
    else if(k==='html') el.innerHTML=v;
    else if(k.slice(0,2)==='on') el.addEventListener(k.slice(2),v);
    else el.setAttribute(k,v===true?'':v);
  }
  for(const kid of kids.flat(Infinity)){ if(kid==null||kid===false) continue; el.append(kid.nodeType?kid:document.createTextNode(kid)); }
  if(/(^|\s)(wcard|qcard)(\s|$)/.test(el.className)){
    const ar=h('span',{class:'ghost ar','aria-hidden':'true'},'\u0625\u0642\u0631\u0623');
    /* all ghost letters of a card live in one back layer and one front layer; each layer is faded once, so crossings never get darker */
    const back=[ar,...[...el.children].filter(c=>c.classList.contains('ghost'))];
    const top=back.filter(c=>!c.classList.contains('sm')).map(g=>{const t=g.cloneNode(true);t.classList.add('gt');return t;});
    const layer=(cls,list)=>{const d=document.createElement('div');d.className='ghl'+cls;d.setAttribute('aria-hidden','true');d.append(...list);return d;};
    el.prepend(layer('',back));el.append(layer(' gt',top));
  }
  return el;
}
const ICON={
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  left:'<path d="M19 12H5M12 19l-7-7 7-7"/>', right:'<path d="M5 12h14M12 5l7 7-7 7"/>',
  check:'<path d="M20 6 9 17l-5-5"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>',
  say:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M20 17v4H6.5A2.5 2.5 0 0 1 4 18.5"/>',
  pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  redo:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/>',
  copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  down:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  mix:'<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  chev:'<path d="m6 9 6 6 6-6"/>'
};
const icon=n=>h('span',{html:`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`,style:'display:inline-flex'});
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const setOf=i=>Math.floor(i/SZ);
const setWords=s=>W.slice(s*SZ,s*SZ+SZ);
const lc=w=>w.w.toLowerCase();
const hue=s=>Math.round((s*360/SETN+212)%360);
const mkHue=n=>{try{return MK[((n%MK.length)+MK.length)%MK.length].h;}catch(e){return 230;}};
const strN=s=>{s=String(s||'');let n=0;for(let i=0;i<s.length;i++)n=(n*31+s.charCodeAt(i))>>>0;return n;};
const wHue=w=>mkHue((w&&w.i)|0);
const bnG=b=>{if(P.prefs.bgh===false)return null;b=String(b||'');const i=b.search(/[\u0985-\u09B9\u09DC-\u09DF]/);if(i<0)return null;const r=b.slice(i);let g='';try{if(window.Intl&&Intl.Segmenter)g=new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(r)[Symbol.iterator]().next().value.segment;}catch(e){}if(!g){const m=r.match(/^[\u0985-\u09B9\u09DC-\u09DF](?:\u09CD[\u0995-\u09B9\u09DC-\u09DF])*[\u09BE-\u09CC\u09D7\u0981-\u0983\u09BC]*/);g=m?m[0]:r[0];}return h('span',{class:'ghost bn','aria-hidden':'true'},g);};
const DAY=864e5;
const dayNum=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/DAY);};

/* ---------- storage ---------- */
const store=(()=>{const mem={};return{
  get(k){try{const v=localStorage.getItem(k);return v?JSON.parse(v):(mem[k]||null);}catch(e){return mem[k]||null;}},
  set(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};})();
const ALIAS=['w','best','notes','rot'];
const emptyF=()=>({w:{},best:{},notes:{}});
function blank(){return{v:3,f:Object.fromEntries(FOLDERS.map(f=>[f.id,emptyF()])),prefs:{meanings:true,hints:true,sound:true,bn:false,motiv:true,motivf:true,pron:true,fun:true,fs:0},xp:0,days:[],today:{day:0,n:0},goal:GOAL_DEFAULT,updated:0,resetAt:0};}
function plainOf(o){const r={};for(const k in o)if(!ALIAS.includes(k))r[k]=o[k];return r;}
function migrate(o){
  const p=blank();
  if(o&&o.v===3){
    Object.assign(p,plainOf(o));p.prefs=Object.assign(blank().prefs,o.prefs||{});
    p.f=Object.assign(blank().f,o.f||{});
    for(const id in p.f){const F=p.f[id];F.w=F.w||{};F.best=F.best||{};F.notes=F.notes||{};}
    p.goal=25;return p;
  }
  /* Older saves (one folder only) become Word Smart 1 progress. */
  const f1=p.f[FOLDERS[0].id];
  if(o&&o.v===2){
    f1.w=o.w||{};f1.best=o.best||{};f1.notes=o.notes||{};
    ['xp','days','today','updated','resetAt'].forEach(k=>{if(o[k]!=null)p[k]=o[k];});
    p.prefs=Object.assign(blank().prefs,o.prefs||{});
  }else if(o){
    if(o.box) for(const k in o.box) f1.w[k]={b:o.box[k],due:0,t:Date.now()};
    if(o.best) f1.best=o.best;
    if(o.prefs) Object.assign(p.prefs,o.prefs);
  }
  p.goal=25;return p;
}
const P=migrate(store.get('shobdo.v3')||store.get('shobdo.v2')||store.get('shobdo.v1'));
const ROT=FOLDERS.map(()=>({}));
/* P.w, P.best and P.notes always point at the active folder's own progress. */
function bindFolder(){
  const F=P.f[FOLDERS[CUR].id]=P.f[FOLDERS[CUR].id]||emptyF();
  F.w=F.w||{};F.best=F.best||{};F.notes=F.notes||{};
  P.w=F.w;P.best=F.best;P.notes=F.notes;P.rot=ROT[CUR];
}
bindFolder();
function persist(){P.updated=Date.now();store.set('shobdo.v3',plainOf(P));cloudSchedule();}
window.__IQAPP={openLink:(m,a)=>{if(m==='flash')startFlash();else if(m==='quizlist')go('quizlist');else if(m==='practice'&&(a==='gap'||a==='closest'))startPractice(a);else if(m==='quiz'&&findQuiz(+a))startQuiz(+a);else return false;return true;},lessonCard:(fi,wi)=>{try{const F=FOLDERS[fi];if(!F||fi===2||!F.words||!F.words[wi])return null;const sv={c:CUR,s:S.set,st:S.study,f:S.folder,p:S.prac,q:S.quiz};let node=null;const had=!!(P.f&&P.f[F.id]);try{if(fi!==CUR)useFolder(fi);S.study={list:[F.words[wi].i!=null?F.words[wi].i:wi],idx:0,ref:null,lk:false};const fr=study();node=fr.querySelector('article.wcard');}finally{if(sv.c!==CUR)useFolder(sv.c);if(!had&&P.f&&P.f[F.id]&&F.id!==FOLDERS[CUR].id)delete P.f[F.id];S.set=sv.s;S.study=sv.st;S.folder=sv.f;S.prac=sv.p;S.quiz=sv.q;}return node;}catch(e){return null;}},vfGrade:(i,ok)=>{try{if(!W[i])return;grade(i,ok);addPractice();if(ok)P.xp=(P.xp||0)+10;persist();}catch(e){}},effort:k=>effortData(k),level:()=>level(),streak:()=>streak(),dueIds:()=>dueIds(),todayN:()=>todayN(),chipLabel:()=>chipLabel(),get MK_ICON(){return MK_ICON},get P(){return P},FOLDERS:FOLDERS,get CUR(){return CUR},persist:()=>persist(),render:()=>render(),menuSet:o=>menuSet(o),get POOL(){return POOL},get MK(){return MK},get MQ(){return MQ},get IQC(){return IQC},get S(){return S},get exam(){return EXB},go:(a,b,c)=>go(a,b,c),restore:o=>{try{if(!o||!o.screen)return false;const need={study:'study',practice:'prac',summary:'prac',quiz:'quiz'};let sc=o.screen;if(need[sc]&&!o[need[sc]])sc=o.set!=null?'set':'folder';if(o.folder!=null&&o.folder!==CUR&&FOLDERS[o.folder])useFolder(o.folder);const x=Object.assign({},o);delete x.screen;x.panel=false;go(sc,x);return true;}catch(e){return false;}},openFav:(fi,i)=>{try{if(fi===2){let t=null;BD.forEach(Wk=>Wk.days.forEach((D,di)=>D.words.forEach((x,k)=>{if(!t&&String(x.w).toLowerCase()===String(i).toLowerCase())t={bw:Wk.n,bd:di+1,bst:k};})));if(!t)return false;useFolder(2);go('blesson',{bw:t.bw,bd:t.bd,bst:t.bst,bsc:null,bsaved:false,bq:null,bsel:null,bopts:null,bwLk:IQC.lockedSet(2,t.bw-1)});return true;}if(!FOLDERS[fi]||!FOLDERS[fi].words[i])return false;if(fi!==CUR)useFolder(fi);S.set=setOf(i);S.panel=false;S.study={list:setWords(S.set).map(x=>x.i),idx:i-S.set*SZ,ref:`${FOLDERS[fi].name} · Set ${S.set+1} · #${i-S.set*SZ+1}`,lk:IQC.lockedSet(fi,S.set)};go('study');return true;}catch(e){return false;}}};

/* ---------- progress engine ---------- */
const boxOf=i=>P.w[i]?P.w[i].b:0;
const setMastery=s=>{const ws=setWords(s);return ws.reduce((a,w)=>a+boxOf(w.i),0)/(4*ws.length);};
const isSolid=w=>boxOf(w.i)>=3;
function grade(i,ok,cap){
  try{window.IQG&&IQG.word(FOLDERS[CUR].id,i,ok,!!P.w[i],W[i]&&W[i].w);}catch(e){}
  const r=P.w[i]||{b:0};
  const b=ok?Math.min(cap||4,r.b+1):0;
  P.w[i]={b,due:dayNum()+(ok?INTERVAL[b]:0),t:Date.now()};
}
function dueIds(){const d=dayNum();return Object.keys(P.w).map(Number).filter(i=>P.w[i].due<=d&&i<W.length);}
function touchDay(){
  const d=dayNum();
  if(!P.days.includes(d)){P.days.push(d);P.days=P.days.slice(-400);}
  if(P.today.day!==d) P.today={day:d,n:0};
}
function addPractice(){
  touchDay();P.today.n++;
  if(P.today.n===P.goal) toast('Daily goal reached. Nice work.');
}
function streak(){
  const d=dayNum(),set=new Set(P.days);let c=0,x=set.has(d)?d:d-1;
  while(set.has(x)){c++;x--;}return c;
}
const level=()=>Math.floor(P.xp/250)+1;
function todayN(){return P.today.day===dayNum()?P.today.n:0;}
/* Progress of any folder, read from that folder's own store (not just the active one). */
function folderStats(f){
  if(f.custom)return bStats();
  const pw=(P.f[f.id]||{}).w||{},bx=i=>pw[i]?pw[i].b:0;
  const n=f.words.length,sum=f.words.reduce((a,w)=>a+bx(w.i),0);
  return{n,pct:Math.round(sum/(4*n)*100),secure:f.words.filter(w=>bx(w.i)>=3).length,started:f.words.filter(w=>pw[w.i]).length};
}
function exFix(){var M=window.IQ_EXFIX||{};FOLDERS.forEach(function(f){(f.words||[]).forEach(function(w){var t=!w._fx&&M[String(w.w).toLowerCase()];if(!t)return;var x=w.x||(w.x=[]);if(x.some(function(y){return y.n>0&&!y.l&&iqForm.fits(y,w)}))return;var m=t.match(/^(.*)\{(.*)\}(.*)$/);w._fx=1;x.push({s:[['t',m[1]],['h',m[1]?m[2]:m[2].charAt(0).toUpperCase()+m[2].slice(1)],['t',m[3]]],n:x.length+1});});});}
/* Bangla gloss for hard words inside examples: only words that are headwords in the app, using the app's own Bangla meaning */
var GL=null,GLN=0;function exGloss(){var n=0;FOLDERS.forEach(function(f){n+=(f.words||[]).length});if(n!==GLN){GLN=n;GL=new Map();FOLDERS.forEach(function(f){(f.words||[]).forEach(function(w){var k=String(w.w||'').toLowerCase(),b=String(w.b||'').split(/[;,।(\/]/)[0].trim();if(b&&/^[a-z]{6,}$/.test(k)&&!GL.has(k))GL.set(k,b)})})}
var f=FOLDERS[CUR];(f&&f.words||[]).forEach(function(w){var head=String(w.w||'').toLowerCase();(w.x||[]).forEach(function(x){if(x._gl||!x.s||x.s.some(function(g){return g[0]==='g'}))return;x._gl=1;var c=0,out=[];x.s.forEach(function(g){if(g[0]!=='t'){out.push(g);return}var buf='';String(g[1]).split(/([A-Za-z]+)/).forEach(function(t){var l=t.toLowerCase(),b=c<3&&l!==head&&(GL.get(l)||GL.get(l.replace(/s$/,''))||GL.get(l.replace(/ed$/,''))||GL.get(l.replace(/d$/,'')));if(b){c++;if(buf)out.push(['t',buf]);buf='';out.push(['g',t,b])}else buf+=t});if(buf)out.push(['t',buf])});x.s=out})})}
function useFolder(k){
  exFix();
  if(!FOLDERS[k])k=0;
  CUR=k;const f=FOLDERS[k];
  W=f.words;QZ=f.quizzes;SETN=f.sets;REL=f.rel;
  exGloss();bindFolder();QSRC=buildQSRC();
  S.folder=k;S.set=0;S.study=null;S.prac=null;S.quiz=null;
}

/* ---------- sound & feedback ---------- */
let AC=null;
function tone(ok){
  if(!P.prefs.sound)return;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    const t=AC.currentTime,seq=ok?[[660,0],[880,.09]]:[[220,0],[180,.1]];
    seq.forEach(([f,o])=>{const osc=AC.createOscillator(),g=AC.createGain();osc.type=ok?'sine':'triangle';osc.frequency.value=f;
      g.gain.setValueAtTime(0,t+o);g.gain.linearRampToValueAtTime(.06,t+o+.02);g.gain.exponentialRampToValueAtTime(.0001,t+o+.22);
      osc.connect(g).connect(AC.destination);osc.start(t+o);osc.stop(t+o+.25);});
  }catch(e){}
}
function toast(msg){
  const t=h('div',{class:'toast',role:'status'},msg);document.body.append(t);setTimeout(()=>t.remove(),3200);
}
function confetti(){
  if(P.prefs.fun===false)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const box=h('div',{class:'confetti','aria-hidden':'true'});
  for(let i=0;i<70;i++){
    const c=h('i',{style:`left:${Math.random()*100}%;background:hsl(${Math.round(Math.random()*360)} 85% 58%);--dx:${Math.round((Math.random()-.5)*240)}px;--rot:${Math.round(Math.random()*900-450)}deg;animation-duration:${(1.6+Math.random()*1.6).toFixed(2)}s;animation-delay:${(Math.random()*.4).toFixed(2)}s`});
    box.append(c);
  }
  document.body.append(box);setTimeout(()=>box.remove(),3800);
}

/* ---------- theme ---------- */
function applyTheme(t){const r=document.documentElement;if(t)r.setAttribute('data-theme',t);else r.removeAttribute('data-theme');}
function isDark(){const a=document.documentElement.getAttribute('data-theme');return a?a==='dark':matchMedia('(prefers-color-scheme: dark)').matches;}
const savedTheme=store.get('shobdo.theme'); applyTheme(savedTheme||'light');

/* ---------- cloud sync (per-viewer private data) ---------- */
const C={state:'local',db:null,ref:null,me:null,timer:null,busy:false,dirty:false,msg:'',last:0};
function serialize(){return JSON.parse(JSON.stringify(plainOf(P)));}
function mergeP(a,b){
  const out=JSON.parse(JSON.stringify(plainOf(a)));
  out.resetAt=Math.max(a.resetAt||0,b.resetAt||0);
  out.f=out.f||{};
  FOLDERS.forEach(fo=>{
    const A=out.f[fo.id]=out.f[fo.id]||emptyF(),B=(b.f&&b.f[fo.id])||emptyF();
    for(const k in (B.w||{})){const x=B.w[k];if(!A.w[k]||(x.t||0)>(A.w[k].t||0))A.w[k]=x;}
    for(const k of Object.keys(A.w)) if((A.w[k].t||0)<out.resetAt) delete A.w[k];
    for(const k in (B.best||{})) if(!out.resetAt||(b.updated||0)>=out.resetAt) A.best[k]=Math.max(A.best[k]||0,B.best[k]);
    A.notes=Object.assign({},B.notes||{},A.notes||{});
  });
  out.tags=Object.assign({},b.tags||{},a.tags||{});
  out.xp=Math.max(out.xp||0,b.xp||0);
  out.days=Array.from(new Set([].concat(out.days||[],b.days||[]))).sort((x,y)=>x-y).slice(-400);
  const bt=b.today||{day:0,n:0};
  if(bt.day>out.today.day||(bt.day===out.today.day&&bt.n>out.today.n)) out.today=bt;
  if((b.updated||0)>(out.updated||0)){out.prefs=Object.assign({},out.prefs,b.prefs||{});out.goal=b.goal||out.goal;}
  out.updated=Math.max(out.updated||0,b.updated||0);
  return out;
}
function adopt(m){for(const k of Object.keys(P))delete P[k];Object.assign(P,m);bindFolder();store.set('shobdo.v3',plainOf(P));}
async function cloudInit(){
  try{
    return;
  }catch(e){C.state='error';C.msg=(e&&e.message)||'Could not reach cloud save.';refreshChip();}
}
function cloudSchedule(){
  if(!C.ref)return;
  C.dirty=true;clearTimeout(C.timer);C.state='syncing';refreshChip();
  C.timer=setTimeout(cloudPush,1500);
}
async function cloudPush(){
  if(!C.ref||C.busy||!C.dirty)return;
  C.busy=true;C.dirty=false;
  try{await C.ref.set({p:serialize(),at:Date.now()});C.state='saved';C.last=Date.now();C.msg='';}
  catch(e){C.state='error';C.msg=(e&&e.message)||'Save failed.';C.dirty=true;}
  C.busy=false;
  if(C.dirty&&C.state!=='error') cloudPush();
  refreshChip();
}
function refreshChip(){
  const el=document.getElementById('cloudChip');
  if(el){el.className='cloudchip '+C.state;const l=el.querySelector('.lab');if(l)l.textContent=chipLabel();}
}
const chipLabel=()=>({local:'Saved to this device only',syncing:'Saving…',saved:'Saved to cloud',error:'Sync problem',paused:'Sync paused'})[C.state];

/* ---------- state & render ---------- */
const S={screen:'home',folder:0,set:0,study:null,prac:null,qfilter:'set',quiz:null,panel:false,panelMsg:null,confirmReset:false};
const root=document.getElementById('app');

function detailBox(o,rf){const ex=o.x[0];return h('div',{class:'dbox'},h('div',{class:'dm'},o.d),h('div',{class:'dbn'},o.b),ex?h('div',{class:'dx'},segNodes(ex.s,'mark')):null,o.o&&o.o.length?h('div',{class:'note'},o.o[0]):null,rf?h('div',{class:'rtag'},rf):null);}
function optWrap(btn,o){const box=detailBox(o);const t=h('button',{class:'dtog','aria-expanded':'false','aria-label':'Show details of '+lc(o),title:'Word details',onclick:e=>{e.stopPropagation();const s=box.classList.toggle('show');t.setAttribute('aria-expanded',String(s));t.classList.toggle('on',s);}},icon('info'));return h('div',{class:'optw'},h('div',{class:'optline'},btn,t),box);}
let DEF=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();DEF=e;render();});
window.addEventListener('appinstalled',()=>{DEF=null;render();});
if('serviceWorker' in navigator&&/^https?:/.test(location.protocol)){navigator.serviceWorker.register('sw.js').catch(()=>{});}
function installBtn(){return DEF?h('button',{class:'iconbtn','aria-label':'Install app',title:'Install app',onclick:async()=>{DEF.prompt();try{await DEF.userChoice;}catch(e){}DEF=null;render();}},icon('down')):null;}
function backTarget(){const s=S.screen,rv=S.prac&&S.prac.kind==='review';return({folder:'home',set:'folder',study:'set',flash:'set',practice:rv?'home':'set',summary:rv?'home':'set',quizlist:'folder',settables:'set',quiz:(S.quiz&&S.quiz.from)||'quizlist',examres:'folder',bweek:'folder',blesson:'bweek',bflash:'bweek',breview:'bweek'})[s]||null;}
function backBtn(){const tg=backTarget();return tg?h('button',{class:'iconbtn backbtn','aria-label':'Go back',title:'Back',onclick:()=>go(tg)},icon('left')):null;}
function notesBox(w){
  const ta=h('textarea',{class:'notearea',placeholder:'Your note for this word…',maxlength:'800','aria-label':'Note for this word'});
  ta.value=(P.notes&&P.notes[w.i])||'';let nt;
  ta.addEventListener('input',()=>{P.notes=P.notes||{};const v=ta.value;if(v.trim())P.notes[w.i]=v;else delete P.notes[w.i];clearTimeout(nt);nt=setTimeout(persist,400);});
  const box=h('div',{class:'notebox'},h('div',{class:'noteinner'},ta));box.inert=true;
  const lab=()=>(P.notes&&P.notes[w.i])?'Note saved · edit':'Add note';
  const btn=h('button',{class:'notebtn','aria-expanded':'false',onclick:()=>{const o=box.classList.toggle('open');box.inert=!o;btn.setAttribute('aria-expanded',String(o));btn.lastChild.textContent=o?'Hide note':lab();if(o)setTimeout(()=>ta.focus({preventScroll:true}),380);}},icon('pen'),lab());
  return h('div',{class:'notewrap'},btn,box);
}
function relItem(e,kind){
  const inl=typeof e==='number',o=inl?W[e]:null,name=inl?lc(o):e.w;
  const box=inl?detailBox(o,'Reference: '+FOLDERS[CUR].name+' \u00b7 Set '+(setOf(e)+1)+' \u00b7 #'+(e-setOf(e)*SZ+1)):h('div',{class:'dbox'},h('div',{class:'dm'},e.d),h('div',{class:'dbn'},e.b),h('div',{class:'dx'},e.x),h('div',{class:'rtag'},e.r?'Reference: '+e.r:'Not in your word list'));
  const it=h('div',{class:'rit'});
  const b=h('button',{class:'rchip','aria-expanded':'false',onclick:()=>{const s=box.classList.toggle('show');it.classList.toggle('open',s);b.classList.toggle('on',s);b.setAttribute('aria-expanded',String(s));}},name);
  it.append(b,box);return it;
}
function relBlock(w){
  const r=REL[w.i];if(!r||(!r.s.length&&!r.a.length))return null;
  const grp=(cls,title,arr)=>arr.length?h('div',{class:cls},h('h4',null,title,h('small',null,' Tap each word')),h('div',{class:'rlist'},arr.map(e=>relItem(e,cls)))):null;
  return h('div',{class:'rel'},grp('syn','Closest words',r.s),grp('ant','Antonyms / opposite',r.a));
}
/* Leaving an unfinished quiz (app back button, phone back button, crumbs, logo) first asks whether to finish it now. */
const QG={open:false,pass:false};
function quizGuard(to){
  const sc=S.screen;if(QG.pass||to===sc)return null;
  if(sc==='exam'){
    if(!EX||EX.done)return null;
    return{left:EX.qs.filter((q,i)=>i>=EX.pos&&q.sel==null).length,fin:()=>exQuitNow()};
  }
  if(sc==='practice'){
    const p=S.prac;if(!p||!Object.keys(p.first).length)return null;
    const left=p.queue.length-p.pos-(p.answered!==null?1:0);
    return left>0?{left,fin:()=>go('summary')}:null;
  }
  if(sc==='quiz'){
    const Z=S.quiz;if(!Z||Z.checked)return null;
    const got=Z.assign.filter(Boolean).length;
    return got?{left:Z.q.it.length-got,fin:()=>checkQuiz()}:null;
  }
  if(sc==='blesson'){
    const D=BD[S.bw-1].days[S.bd-1],nW=D.words.length,q=S.bst-nW-2;
    if(q<0||q>=10||(q===0&&S.bsel==null))return null;
    return{left:10-q-(S.bsel!=null?1:0),fin:()=>{S.bst=nW+12;render();window.scrollTo(0,0);}};
  }
  if(sc==='breview'){
    const W=BD[S.bw-1],R=W.rv,pick=S.bpick||{},got=R.items.filter((t,i)=>pick[i]).length;
    if(S.bscore!=null||!got)return null;
    return{left:R.items.length-got,fin:()=>{let sc2=0;R.items.forEach((t,i)=>{if(pick[i]===R.ans[i])sc2++;});S.bscore=sc2;bN()['br:'+W.n]={s:sc2,t:Date.now()};P.xp+=sc2;persist();try{window.IQG&&IQG.test(BID,'br:'+W.n,sc2,R.items.length,null);}catch(e){}if(sc2>=19)setTimeout(confetti,150);render();window.scrollTo(0,0);}};
  }
  return null;
}
function askQuizLeave(g,fromBack){
  if(QG.open){if(fromBack)tmPush();return;}
  QG.open=true;
  const close=()=>{const o=document.getElementById('qgconf');if(o)o.remove();QG.open=false;};
  const stay=()=>{close();if(fromBack)tmPush();};
  const cont=h('button',{class:'btn primary',type:'button',onclick:stay},'Continue');
  const exit=h('button',{class:'btn',type:'button',onclick:()=>{close();QG.pass=true;try{g.fin();}finally{QG.pass=false;}}},'Exit');
  const msg=g.left>0?`You have ${g.left} more word${g.left===1?'':'s'} left. Do you want to finish your exam now?`:'Do you want to finish your exam now?';
  const ov=h('div',{id:'qgconf',class:'exconf',role:'dialog','aria-modal':'true','aria-label':'Finish your exam',onclick:e=>{if(e.target===ov)stay();}},
    h('div',{class:'exconfbox'},h('h3',null,'Leave your exam?'),h('p',null,msg),h('div',{class:'row',style:'justify-content:flex-end;gap:8px'},exit,cont)));
  ov.addEventListener('keydown',e=>e.stopPropagation());
  document.body.append(ov);cont.focus();
}
/* sets / weeks lock: only the first 7 of a folder are open; the next one opens once the set before it has its set mastery certificate (admins are never locked) */
const LKI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const lkBadge=()=>h('span',{class:'lkb','aria-hidden':'true',html:LKI});
function lockGate(screen,e){e=e||{};try{
 if(screen==='set'){const k=e.set!=null?e.set:S.set;if(IQC.lockedSet(S.folder,k)){IQC.lockPop(S.folder,k);return true;}}
 else if(!e.bwLk&&(screen==='bweek'||screen==='blesson'||screen==='bflash'||screen==='breview')){const k=(e.bw!=null?e.bw:S.bw)-1;if(IQC.lockedSet(CUR,k)){IQC.lockPop(CUR,k);return true;}}
}catch(x){}return false;}
function go(screen,extra,fromBack){const g=quizGuard(screen);if(g){askQuizLeave(g,fromBack);return;}if(lockGate(screen,extra))return;Object.assign(S,{screen,bwLk:false},extra||{});if(!fromBack)tmPush();render();window.scrollTo(0,0);}
function render(){
  if(S.panel&&!TM.hadPanel)tmPush();TM.hadPanel=!!S.panel;
  const body=({home,folder,set:hub,study,flash,practice,summary,quizlist,settables,quiz,exam:examScreen,examres:examResScreen,bweek:bWeek,blesson:bLesson,bflash:bflash,breview:bReview,brhub:bHub,bss:bSS,bws:bWS})[S.screen]();
  root.replaceChildren(...[topbar(),body,S.panel?panel():null].filter(Boolean));
  if(window.__iqScr!==S.screen){if(window.__iqScr){const m=root.querySelector('main');if(m){m.classList.add('iq-in');setTimeout(()=>m.classList.remove('iq-in'),260);}}window.__iqScr=S.screen;}
  if(/^(study|blesson|flash|bflash)$/.test(S.screen))try{window.IQG&&IQG.card();}catch(e){}
  document.body.classList.toggle('nohints',!P.prefs.hints);
  document.body.classList.toggle('nopron',P.prefs.pron===false);
  vfScope();
  const nb=document.getElementById('nextBtn'); if(nb) nb.focus({preventScroll:true});
  const fb=document.querySelector('.fb,.lcards.reveal'); if(fb) fb.scrollIntoView({block:fb.classList.contains('lcards')?'start':'nearest',behavior:'smooth'});
  if(SB.open) placePanel();
  keyCheck();
}

/* ---------- colour themes ---------- */
const PALS=[
  {id:'cream',name:'Cream & Maroon',tag:'Premium cream and white, black ink, deep maroon, green and violet accents. The new default',sw:['#F8F2E4','#F4EBD7','#5B1A2E','#1F4A33','#17110B'],bg:'#F8F2E4'},
  {id:'glass-pearl',name:'Glass · Pearl White',tag:'Premium frosted white glass with soft light and graphite ink',sw:['#FFFFFF','#EEF2F9','#0F172A','#C9A24A','#111827'],bg:'#F6F8FC'},
  {id:'glass-aurora',name:'Glass · Aurora Violet',tag:'Midnight glass with violet and indigo glow',sw:['#0F172A','#311042','#A855F7','#6366F1','#F8FAFC'],bg:'#1E1B4B',dk:true},
  {id:'glass-ocean',name:'Glass · Ocean Cyan',tag:'Deep-sea glass with cyan and blue light',sw:['#031525','#073B4C','#22D3EE','#3B82F6','#F0F9FF'],bg:'#0A2C47',dk:true},
  {id:'glass-ember',name:'Glass · Ember Rose',tag:'Wine-dark glass with rose and amber warmth',sw:['#1A0A12','#4A1A14','#FB7185','#F59E0B','#FFF1F2'],bg:'#3A0F2B',dk:true},
  {id:'editorial',name:'Editorial Paper',tag:'Newsprint cream, Playfair headlines, sharp edges and ink shadows',sw:['#F7F4ED','#F3EBD8','#1C1917','#854D0E','#FCFBFA'],bg:'#F7F4ED'},
  {id:'obsidian',name:'Obsidian & Gold',tag:'Ivory page, obsidian ink and gold-leaf Bismillah',sw:['#F7F4EC','#ECEAE4','#1B1B1F','#C9A24A','#151517'],bg:'#F7F4EC'},
  {id:'noir',name:'Noir & Silver',tag:'Graphite letterforms on soft pearl white',sw:['#F4F4F2','#E8EAEE','#5B6370','#34373E','#19191B'],bg:'#F4F4F2'},
  {id:'medina',name:'Medina Green',tag:'Illuminated green with mint calligraphy',sw:['#EFF7F2','#D6EEE2','#0B6B47','#17A673','#0B2A1D'],bg:'#EFF7F2'},
  {id:'olive',name:'Olive & Champagne',tag:'Khaki olive with a champagne shimmer',sw:['#F5F2E4','#ECE8CB','#5A5320','#B9A468','#26230F'],bg:'#F5F2E4'},
  {id:'espresso',name:'Espresso & Bronze',tag:'Roasted brown, latte cream and bronze script',sw:['#F8F2EA','#EEE5DD','#3E2B25','#C08A45','#251A16'],bg:'#F8F2EA'},
  {id:'mashrabiya',name:'Teal Mashrabiya',tag:'Deep teal and gold: mihrab arch with a woven geometric corner border',sw:['#EDF4F4','#D6E7EB','#0E4A5C','#C49A3C','#0A2B33'],bg:'#EDF4F4'},
  {id:'cerulean',name:'Cerulean Script',tag:'Clear cerulean with sky-blue lettering',sw:['#EDF5FB','#D9EAF8','#0A5FA8','#2E93E0','#0A2540'],bg:'#EDF5FB'},
  {id:'pistachio',name:'Pistachio Grove',tag:'Fresh pistachio and olive with scattered letters',sw:['#F6F8E9','#E5EEC6','#4C6A12','#9CC13C','#1E2A0A'],bg:'#F6F8E9'},
  {id:'sapphire',name:'Sapphire & Platinum',tag:'Sapphire ink with cool platinum light',sw:['#F2F5FA','#E0E7F6','#1F3C88','#AEB8C8','#101A33'],bg:'#F2F5FA'},
  {id:'copper',name:'Copper Dusk',tag:'Warm stone, slate and copper with an amber geometric corner border',sw:['#F7F2EC','#E4E8EB','#2E3A44','#CE7A40','#1F2428'],bg:'#F7F2EC'},
  {id:'classic',name:'Classic',tag:'The original IQRA look · follows light / dark',sw:['#F3F5FB','#E2E7FF','#2338C9','#0DBE76','#111A36'],bg:'#F3F5FB'},
  {id:'rose',name:'Rose Quartz',tag:'Soft blush with warm gold',sw:['#FCF4F5','#FBE3EA','#A62B58','#E3A02F','#34121F'],bg:'#FCF4F5'},
  {id:'ocean',name:'Ocean Mist',tag:'Airy sky blue with fresh aqua',sw:['#EFF7FB','#DCF0FA','#0A6D9C','#27C7B0','#0C2433'],bg:'#EFF7FB'},
  {id:'sage',name:'Sage Garden',tag:'Calm green with terracotta',sw:['#F3F7F1','#DCEFE3','#2C6A4C','#B14620','#17291D'],bg:'#F3F7F1'},
  {id:'lavender',name:'Lavender Dusk',tag:'Gentle violet with orchid pink',sw:['#F6F3FD','#E8E1FB','#5A3EC2','#BE2D74','#1E1640'],bg:'#F6F3FD'},
  {id:'sand',name:'Golden Sand',tag:'Warm cream with deep navy',sw:['#FBF7EE','#F9ECCB','#8F5A06','#1F3E86','#2A2110'],bg:'#FBF7EE'},
  {id:'royal',name:'Royal Burgundy',tag:'Ivory and claret with antique gold',sw:['#FAF6EF','#F5E4E8','#7B1E3A','#B8893A','#2B1119'],bg:'#FAF6EF'},
  {id:'regency',name:'Emerald Regency',tag:'Deep emerald on cream with polished brass',sw:['#F5F6EE','#DCEEE5','#0C5A44','#A9792A','#0F2A22'],bg:'#F5F6EE'},
  {id:'lapis',name:'Lapis & Gold',tag:'Illuminated manuscript: lapis blue, gold leaf, parchment',sw:['#F8F2E3','#E1E7F7','#1B3C8C','#B38A2E','#121B36'],bg:'#F8F2E3'},
  {id:'matcha',name:'Matcha Latte',tag:'Soft moss green with warm caramel',sw:['#F4F5EA','#E3EBCB','#566B2B','#9E5C1A','#222A14'],bg:'#F4F5EA'},
  {id:'mist',name:'Misty Slate',tag:'Cool grey-blue with a gentle coral',sw:['#F1F4F6','#DDEBF0','#3C6674','#E8836A','#16242C'],bg:'#F1F4F6'},
  {id:'peach',name:'Peach Cloud',tag:'Warm peach cream with dusty teal',sw:['#FFF6F0','#FCE5DA','#A94A33','#1F7A76','#33190F'],bg:'#FFF6F0'},
  {id:'metro',name:'Metro Burst',tag:'City blue and sage with bright orange sparks',sw:['#F2F5F9','#8AA89D','#476BAC','#F89B13','#F75829'],bg:'#F2F5F9'},
  {id:'jade',name:'Arctic Jade',tag:'Frosted jade with sunlit amber',sw:['#EFF8F6','#D9F0EC','#0F6E66','#E0A21E','#0C2A27'],bg:'#EFF8F6'}
];
let THEMEROW=null;
let PAL=store.get('shobdo.pal');
if(PAL===null||PAL===undefined)PAL='cream';
if(!PALS.some(p=>p.id===PAL))PAL='';
function setPal(id){
  PAL=id||'';
  const r=document.documentElement,m=document.querySelector('meta[name="theme-color"]');
  if(PAL){
    r.setAttribute('data-pal',PAL);{const _dk=PALS.find(p=>p.id===PAL).dk?'dark':'light';applyTheme(_dk);store.set('shobdo.theme',_dk);}store.set('shobdo.pal',PAL);
    if(m)m.setAttribute('content',PALS.find(p=>p.id===PAL).bg);
  }else{
    const _wd=PALS.find(p=>p.id===r.getAttribute('data-pal'));r.removeAttribute('data-pal');applyTheme(_wd&&_wd.dk?'light':(store.get('shobdo.theme')||null));if(_wd&&_wd.dk)store.set('shobdo.theme','light');store.set('shobdo.pal','');
    if(m)m.setAttribute('content','#0DBE76');
  }
  themeSync();
}
/* day / night switch that keeps the chosen colour theme: night uses the common dark look, day returns to the chosen theme */
function setMode(t){
  const r=document.documentElement,m=document.querySelector('meta[name="theme-color"]'),p=PALS.find(x=>x.id===PAL);
  if(p){
    if((t==='dark')!==!!p.dk){r.removeAttribute('data-pal');if(m)m.setAttribute('content','#0DBE76');}
    else{r.setAttribute('data-pal',PAL);if(m)m.setAttribute('content',p.bg);}
  }else{setPal('');}
  applyTheme(t);store.set('shobdo.theme',t);
}
if(PAL){setPal(PAL);const _q=PALS.find(p=>p.id===PAL);if(_q&&_q.dk){if(savedTheme==='light')setMode('light');}else if(savedTheme==='dark')setMode('dark');}
function themeSync(){
  if(!THEMEROW)return;
  const p=PALS.find(x=>x.id===PAL);
  THEMEROW.lab.textContent=p?p.name:'Classic · follows light / dark';
  THEMEROW.dots.replaceChildren(...(p?p.sw.slice(1,5):['#2338C9','#0DBE76','#E89B00']).map(c=>h('i',{style:'background:'+c})));
}
function themeRow(){
  const lab=h('small',null,''),dots=h('span',{class:'mtd','aria-hidden':'true'});
  const b=h('button',{class:'mrow mtheme','aria-haspopup':'dialog',onclick:()=>{menuSet(false);setTimeout(openThemes,260);}},
    h('span',{class:'mt'},h('b',null,'Colour theme'),lab),dots,icon('right'));
  THEMEROW={lab,dots};themeSync();return b;
}

/* Four demo pages per theme, drawn on a 320 x 400 canvas and scaled to fit. */
const TP_NAMES=['Home','Practice','Word card','Motivation'];
function tpRing(hu,n,on){
  let a='';const c=22,r=18;
  for(let i=0;i<n;i++){
    const a0=(i*360/n-90+7)*Math.PI/180,a1=((i+1)*360/n-90-7)*Math.PI/180;
    a+=`<path d="M${(c+r*Math.cos(a0)).toFixed(1)} ${(c+r*Math.sin(a0)).toFixed(1)}A${r} ${r} 0 0 1 ${(c+r*Math.cos(a1)).toFixed(1)} ${(c+r*Math.sin(a1)).toFixed(1)}" fill="none" stroke-width="4" stroke-linecap="round" stroke="hsl(${hu} 70% 64%)" stroke-opacity="${i<on?(0.45+0.55*i/n).toFixed(2):'.18'}"/>`;
  }
  return `<svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">${a}</svg>`;
}
function tpPage(j){
  const top=`<div class="tp-top"><span class="tp-mark logo">${LOGO_ICON}</span><b>IQRA VOCAB</b><i></i><i></i></div>`;
  if(j===0)return `${top}
    <div class="tp-card tp-hero"><small>WORD SMART 1 · SET 3</small><div class="tp-big">62<sup>%</sup></div>
      <div class="tp-meter"><i style="width:62%"></i></div>
      <div class="tp-stats"><span><b>12</b>streak</span><span><b>18</b>secure</span><span><b>340</b>XP</span></div>
      <div class="tp-btn">Continue learning</div></div>
    <div class="tp-sec">Your sets</div>
    <div class="tp-tiles">${[[212,25],[250,14],[290,6]].map((t,i)=>`<div class="tp-tile">${tpRing(t[0],12,Math.round(t[1]/25*12))}<b>Set ${i+1}</b><small>${t[1]} / 25</small></div>`).join('')}</div>
    <div class="tp-tiles">${[[330,3],[10,0],[50,0]].map((t,i)=>`<div class="tp-tile">${tpRing(t[0],12,Math.round(t[1]/25*12))}<b>Set ${i+4}</b><small>${t[1]} / 25</small></div>`).join('')}</div>`;
  if(j===1)return `${top}
    <div class="tp-row"><span class="tp-pill">Fill the gaps</span><small>7 / 25</small></div>
    <div class="tp-meter"><i style="width:28%"></i></div>
    <div class="tp-card"><small>PICK THE WORD THAT FITS</small><p class="tp-q">The detective’s <span class="tp-slot"></span> gaze missed nothing.</p></div>
    <div class="tp-opt"><b>A</b>voracious</div>
    <div class="tp-opt ok"><b>B</b>penetrating<i>✓</i></div>
    <div class="tp-opt"><b>C</b>lethargic</div>
    <div class="tp-opt"><b>D</b>ephemeral</div>
    <div class="tp-nav"><span class="tp-rb">←</span><div><b>Correct</b><small>+10 XP · streak 4</small></div><span class="tp-btn sm">Next →</span></div>`;
  if(j===2)return `${top}
    <div class="tp-card tp-wc"><span class="tp-gh">m</span>
      <div class="tp-row"><span class="tp-pill">noun</span><span class="tp-pips"><i class="on"></i><i class="on"></i><i></i><i></i></span></div>
      <div class="tp-word">milieu</div><div class="tp-pr">/ mil YOO /</div>
      <div class="tp-mean"><small>ENGLISH MEANING</small><p>environment; surroundings</p></div>
      <div class="tp-mean"><small>বাংলা অর্থ</small><p class="tp-bn">পরিবেশ</p></div>
      <div class="tp-ex">She thrived in the <mark>milieu</mark> of the busy newsroom.</div></div>
    <div class="tp-row"><span class="tp-ghostbtn">Still learning</span><span class="tp-btn sm">✓ I know this</span></div>`;
  return `<div class="tp-card tp-mk"><span class="tp-gh">94</span>
      <div class="tp-row"><span class="tp-eye"><i></i>Reminder 5 / 101</span><span class="tp-pill">Ayah 5</span></div>
      <div class="tp-ar" lang="ar" dir="rtl">فَإِنَّ مَعَ الْعُسْرِ يُسْرًا</div>
      <p class="tp-en">Indeed, with hardship comes ease.</p>
      <p class="tp-ref">— Surah Ash-Sharh (94) · Verse 5</p>
      <div class="tp-key"><b>${MK_ICON}</b><span>Hardship is accompanied by ease.</span></div>
      <div class="tp-btn">Continue learning</div></div>`;
}
let PALOV=null;
function openThemes(){
  if(PALOV)return;
  const prev=document.activeElement;
  let cur=Math.max(0,PALS.findIndex(p=>p.id===(PAL||'classic')));
  const slides=PALS.map((p,i)=>h('section',{class:'tg-slide','data-pal':p.id,'aria-label':p.name+' preview'},
    h('div',{class:'tg-in'},
      h('div',{class:'tg-name'},h('span',{class:'tg-kick'},`Theme ${i+1} of ${PALS.length}`),h('h3',null,p.name),h('p',null,p.tag),
        h('div',{class:'tg-sw','aria-hidden':'true'},p.sw.map(c=>h('i',{style:'background:'+c})))),
      h('div',{class:'tg-grid'},TP_NAMES.map((nm,j)=>h('figure',{class:'tp-fig'},
        h('div',{class:'tp-box'},h('div',{class:'tp-in',html:tpPage(j)})),h('figcaption',null,nm)))))));
  const track=h('div',{class:'tg-track',tabindex:'0','aria-label':'Swipe left or right to preview each theme'},slides);
  const count=h('span',{class:'tg-count'},'');
  const dots=PALS.map((p,i)=>h('button',{class:'tg-dot','aria-label':p.name,onclick:()=>slideTo(i)}));
  const prevB=h('button',{class:'tg-arrow','aria-label':'Previous theme',onclick:()=>slideTo(cur-1)},icon('left'));
  const nextB=h('button',{class:'tg-arrow','aria-label':'Next theme',onclick:()=>slideTo(cur+1)},icon('right'));
  const useB=h('button',{class:'btn primary tg-use',onclick:()=>{
    const p=PALS[cur];if((PAL||'classic')===p.id)return;
    setPal(p.id==='classic'?'':p.id);closeThemes();render();toast(p.id==='classic'?'Classic look restored':p.name+' applied');}},'');
  const ov=h('div',{class:'tgov','data-pal':PALS[cur].id,role:'dialog','aria-modal':'true','aria-label':'Choose a colour theme'},
    h('header',{class:'tg-h'},
      h('button',{class:'iconbtn tg-x','aria-label':'Close themes',onclick:()=>closeThemes()},icon('x')),
      h('div',{class:'tg-t'},h('b',null,'Colour themes'),h('small',null,'Swipe left or right to compare')),count),
    track,
    h('footer',{class:'tg-f'},
      h('div',{class:'tg-nav'},prevB,h('div',{class:'tg-dots'},dots),nextB),
      useB));
  function fit(){track.querySelectorAll('.tp-box').forEach(b=>{const s=b.clientWidth/320;b.firstChild.style.transform=`scale(${s})`;});}
  function sync(i){
    cur=i;const p=PALS[i];
    ov.setAttribute('data-pal',p.id);count.textContent=`${i+1} / ${PALS.length}`;
    dots.forEach((d,k)=>{d.classList.toggle('on',k===i);if(k===i)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current');});
    prevB.disabled=i===0;nextB.disabled=i===PALS.length-1;
    const act=(PAL||'classic')===p.id;useB.disabled=act;useB.textContent=act?'✓ Currently in use':'Use '+p.name;
    const m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',p.bg);
  }
  function slideTo(i){
    i=Math.max(0,Math.min(PALS.length-1,i));
    const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({left:i*track.clientWidth,behavior:rm?'auto':'smooth'});
  }
  let raf=0;
  track.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
    const i=Math.round(track.scrollLeft/track.clientWidth);if(i!==cur&&i>=0&&i<PALS.length)sync(i);});},{passive:true});
  function kd(e){
    e.stopPropagation();
    if(e.key==='Escape')closeThemes();
    else if(e.key==='ArrowRight'){e.preventDefault();slideTo(cur+1);}
    else if(e.key==='ArrowLeft'){e.preventDefault();slideTo(cur-1);}
    else if(e.key==='Enter'&&!e.target.closest('button')){e.preventDefault();useB.click();}
    else if(e.key==='Tab'){
      const f=[...ov.querySelectorAll('button:not([disabled]):not([hidden]),[tabindex="0"]')];
      if(!f.length)return;const a=f.indexOf(document.activeElement);
      if(e.shiftKey&&a<=0){e.preventDefault();f[f.length-1].focus();}
      else if(!e.shiftKey&&a===f.length-1){e.preventDefault();f[0].focus();}
    }
  }
  function onResize(){fit();track.scrollLeft=cur*track.clientWidth;}
  PALOV={ov,kd,prev,onResize};
  document.addEventListener('keydown',kd,true);window.addEventListener('resize',onResize);
  document.body.append(ov);document.body.style.overflow='hidden';
  fit();track.scrollLeft=cur*track.clientWidth;sync(cur);
  requestAnimationFrame(()=>{ov.classList.add('show');fit();useB.disabled?track.focus({preventScroll:true}):useB.focus({preventScroll:true});});
}
function closeThemes(){
  if(!PALOV)return;
  const{ov,kd,prev,onResize}=PALOV;PALOV=null;
  document.removeEventListener('keydown',kd,true);window.removeEventListener('resize',onResize);
  const m=document.querySelector('meta[name="theme-color"]');
  if(m){const p=PALS.find(x=>x.id===PAL);m.setAttribute('content',p?p.bg:'#0DBE76');}
  ov.classList.remove('show');document.body.style.overflow='';
  setTimeout(()=>ov.remove(),240);
  if(prev&&document.body.contains(prev)&&prev.focus){try{prev.focus({preventScroll:true});}catch(e){}}
}

/* ---------- motivational keys ---------- */
const MK=JSON.parse(document.getElementById('mk').textContent);
const MK_ICON='<svg viewBox="0 0 48 48" width="32" height="32" fill="#0A0A0F" aria-hidden="true"><rect x="3.5" y="40" width="41" height="2.4" rx="1.2"/><path fill-rule="evenodd" d="M15 27h18v13H15zM21 40v-7a3 3 0 0 1 6 0v7z"/><rect x="13" y="25.4" width="22" height="1.7" rx=".85"/><path d="M14 25.4C14 18 20 15 24 10.6 28 15 34 18 34 25.4z"/><rect x="23.5" y="6.2" width="1" height="4.6"/><path d="M25.7 2.6a2.5 2.5 0 1 0 0 3.6 2 2 0 1 1 0-3.6z"/><rect x="6" y="19" width="4" height="21"/><rect x="4.7" y="24.4" width="6.6" height="1.5" rx=".5"/><path d="M6 19l2-6.4 2 6.4z"/><rect x="7.7" y="9.6" width=".6" height="3.2"/><circle cx="8" cy="8.6" r="1"/><rect x="38" y="19" width="4" height="21"/><rect x="36.7" y="24.4" width="6.6" height="1.5" rx=".5"/><path d="M38 19l2-6.4 2 6.4z"/><rect x="39.7" y="9.6" width=".6" height="3.2"/><circle cx="40" cy="8.6" r="1"/></svg>';
let KOV=null,KLAST=0;
/* ---------- 100 motivational quotes, mixed with the verses; Friday specials ---------- */
const MQ=JSON.parse(document.getElementById('mq').textContent).map((x,i)=>({q:1,a:'',k:'',e:x.e,r:x.r,pl:'Motivation',s:'\u201c',h:(i*137+30)%360}));
try{IQADM.extendQuotes(MK,MQ)}catch(e){}
const POOL=MK.concat(MQ);
/* Friday window (device clock): from FRI_FROM o'clock up to FRI_TO o'clock, 12 hours */
const FRI_FROM=6,FRI_TO=18;
const FRI=[[["en","Jumma Mubarak!"],["en","Have a blessed and rewarding Friday."]],[["en","Don't forget to read Surah Al-Kahf!"],["en","For Nur and protection throughout the week."]],[["en","The earlier you arrive for Jumma, the greater the reward."]],[["en","Jumma Day is perfume day!"],["en","Which perfume do you like the most?"]],[["en","Every sadaqah is a powerful saving!"]],[["en","Send abundance of Durood upon Prophet Muhammad."],["en","Peace be upon him."],["en","Sallallahu A'laihi wa Sallam"],["ar","صلى الله عليه و سلم"],["en","May Allah reward Muhammad, the reward that is worthy of his noble status."],["ar","جزى الله عنا محمدا ما هو أهله"],["en","Jazallahu A'nna Muhammadan Ma Hua Ahluhu"]],[["en","Keep your tongue moist with Istighfar this afternoon."]],[["en","Don't miss the golden hour of Dua between Asr and Maghrib."]],[["en","Do you know the Sunnah of Jumma day?"],["en","Perform Ghusl (Bath)"],["en","Use Miswak"],["en","Apply perfume (Attar)"]]].map(f=>({f,a:'',e:'',r:'',k:'',pl:'Jumma Mubarak',s:'\u062c',h:152}));
const isFri=()=>{const d=new Date(),H=d.getHours();return d.getDay()===5&&H>=FRI_FROM&&H<FRI_TO;};
const keyItem=id=>id<POOL.length?POOL[id]:FRI[id-POOL.length];
/* Normal days: verses + quotes in one shuffled deck. Friday: verses only, shuffled with the nine Friday lines, two of them before every verse. */
function keyDeck(){
  if(!isFri())return{m:0,deck:shuffle(POOL.map((_,i)=>i))};
  const v=shuffle(MK.map((_,i)=>i)),dk=[];let q=[],ls=-1;
  const nx=()=>{if(!q.length){q=shuffle(FRI.map((_,i)=>POOL.length+i));if(q[0]===ls)q.push(q.shift());}return ls=q.shift();};
  for(let i=0;i<v.length;i++){dk.push(nx(),nx(),v[i]);}
  return{m:2,deck:dk};
}
const keyOk=d=>!!(d&&Array.isArray(d.deck)&&d.i<d.deck.length&&d.n===POOL.length&&d.m===(isFri()?2:0));
function mkBody(k){
  if(k.f)return h('div',{class:'mkfl'},k.f.map(([c,t],i)=>c==='ar'?h('div',{class:'mkar'},h('p',{lang:'ar',dir:'rtl'},t)):h('p',{class:i?'mken':'mken mkfh'},t)));
  if(k.q)return[h('div',{class:'mkar'},h('p',{class:'mkqt'},k.e)),h('p',{class:'mkref'},k.r)];
  return[h('div',{class:'mkar'},h('p',{lang:'ar',dir:'rtl'},k.a)),
    h('p',{class:'mken'},k.e),
    h('p',{class:'mkref'},k.r),
    h('div',{class:'mkkey'},h('b',{html:MK_ICON}),h('span',null,k.k))];
}
function mkMiniKids(m){
  if(m.f)return m.f.map(([c,t],i)=>c==='ar'?h('p',{class:'mkm-ar',lang:'ar',dir:'rtl'},t):h('p',{class:i?'mkm-en':'mkm-key'},t));
  if(m.q)return[h('p',{class:'mkm-en'},m.e),h('p',{class:'mkm-ref'},m.r)];
  return[h('p',{class:'mkm-ar',lang:'ar',dir:'rtl'},m.a),h('p',{class:'mkm-en'},m.e),h('p',{class:'mkm-ref'},m.r),h('p',{class:'mkm-key'},m.k)];
}
/* One shuffled deck of all 101 verses and 100 quotes, remembered on this device, so none repeats until every one has been seen. */
function nextKey(){
  let d=store.get('iqra.keys')||{};
  if(!keyOk(d)){
    const last=Array.isArray(d.deck)?d.deck[d.deck.length-1]:-1;
    const nd=keyDeck(),dk=nd.deck;if(!nd.m&&dk[0]===last)dk.push(dk.shift());
    d={deck:dk,i:0,m:nd.m,n:POOL.length};
  }
  const k=keyItem(d.deck[d.i]);d.i++;store.set('iqra.keys',d);return k;
}
/* Picks where in a run of n cards or questions a key may appear: about 12 in 100 (three in a set of 25),
   spread out so two never sit side by side, and never on the very first screens. */
function keySlots(n,rate,lo){
  const hi=n-1,out=new Set();if(hi<lo)return out;
  const e=Math.round(n*rate*1000)/1000,fl=Math.floor(e);
  const k=Math.min(fl+(Math.random()<e-fl?1:0),hi-lo+1);if(!k)return out;
  const span=(hi-lo+1)/k;
  for(let j=0;j<k;j++){
    const a=lo+Math.floor(j*span),b=Math.max(a,lo+Math.floor((j+1)*span)-1-(k>1&&j<k-1?1:0));
    out.add(a+Math.floor(Math.random()*(b-a+1)));
  }
  return out;
}
function keyCheck(){
  if(KOV||PALOV||MENU.open)return;
  const fl=(S.screen==='flash'||S.screen==='bflash')&&S.flash;
  if(!(fl?P.prefs.motivf:P.prefs.motiv))return;
  let memo=null,pos=-1,hit=false;
  if(fl){
    const o=S.flash;pos=o.idx;memo=o._kd||(o._kd={});hit=pos>0&&pos%10===0;
  }else if(S.screen==='study'&&S.study){
    const o=S.study;pos=o.idx;memo=o._kd||(o._kd={});hit=pos>0&&pos%10===0;
  }else if(S.screen==='practice'&&S.prac&&S.prac.answered===null&&(S.prac.view==null||S.prac.view===S.prac.pos)){
    const o=S.prac;pos=o.pos;memo=o._kd||(o._kd={});hit=pos>0&&pos%10===0;
  }else if(S.screen==='blesson'&&S.bw&&S.bd){
    const id=S.bw+'-'+S.bd,n=BD[S.bw-1].days[S.bd-1].words.length;pos=S.bst;
    if(!S._lk||S._lk.id!==id||Date.now()-S._lk.t>18e5)S._lk={id,t:Date.now(),d:{}};
    memo=S._lk.d;hit=pos===n+2;
  }
  if(!memo||!hit||memo[pos])return;
  memo[pos]=1;
  const scr=S.screen;
  setTimeout(()=>{if(S.screen===scr&&!MENU.open&&!PALOV&&(fl?P.prefs.motivf:P.prefs.motiv))showKey();},380);
}
function showKey(kk){
  if(KOV)return;
  const k=kk||nextKey();if(!kk)KLAST=Date.now();
  const prev=document.activeElement;
  const goB=h('button',{class:'mkgo',onclick:()=>close()},kk?'Close':'Continue learning',kk?null:icon('right'));
  const x=h('button',{class:'mkx','aria-label':'Close',onclick:()=>close()},icon('x'));
  const shB=window.IQQC?h('button',{class:'mkshare',type:'button',title:'Share','aria-label':'Share this '+(k.hd?'hadith':k.q?'quote':k.f?'reminder':'verse')+' as a card',onclick:e=>{e.stopPropagation();IQQC.open(k);}},h('span',{html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/></svg>',style:'display:inline-flex'}),'Share'):null;
  const drag=h('div',{class:'mkdrag'},h('i',{class:'mkgrab','aria-hidden':'true'}),
    h('div',{class:'mktop'},h('span',{class:'mkeye'},h('i'),kk?(k.hd?'Hadith':k.q?'Quote':k.f?'Jumma reminder':'Verse details'):(k.f?'Jumma Mubarak':'A moment to breathe')),h('span',{class:'mkpill'},k.pl),x));
  const card=h('article',{class:'mkcard',style:`--h:${k.h}`},
    h('span',{class:'mkghost','aria-hidden':'true'},String(k.s)),
    drag,
    mkBody(k),
    h('div',{class:'mkact'},shB,goB));
  const ov=h('div',{class:'mkov',role:'dialog','aria-modal':'true','aria-label':'A moment of motivation'},
    h('div',{class:'mkscrim',onclick:()=>close()}),card);
  let y0=null,dy=0;
  drag.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;y0=e.clientY;dy=0;card.style.transition='none';try{drag.setPointerCapture(e.pointerId);}catch(_){}});
  drag.addEventListener('pointermove',e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);card.style.transform=`translateY(${dy}px)`;});
  const end=()=>{if(y0==null)return;y0=null;card.style.transition='';if(dy>90)close();else card.style.transform='';};
  drag.addEventListener('pointerup',end);drag.addEventListener('pointercancel',end);
  function kd(e){
    e.stopPropagation();
    if(e.key==='Escape'){close();}
    else if(e.key==='Enter'&&!e.target.closest('button')){e.preventDefault();close();}
    else if(e.key==='Tab'){
      const f=[...ov.querySelectorAll('button')];const a=f.indexOf(document.activeElement);
      if(e.shiftKey&&a<=0){e.preventDefault();f[f.length-1].focus();}
      else if(!e.shiftKey&&a===f.length-1){e.preventDefault();f[0].focus();}
    }
  }
  function close(){
    if(KOV!==ov)return;KOV=null;
    document.removeEventListener('keydown',kd,true);
    ov.classList.add('out');document.body.style.overflow='';
    setTimeout(()=>ov.remove(),240);
    if(prev&&document.body.contains(prev)&&prev.focus){try{prev.focus({preventScroll:true});}catch(_){}}
  }
  KOV=ov;document.addEventListener('keydown',kd,true);
  document.body.append(ov);document.body.style.overflow='hidden';
  requestAnimationFrame(()=>goB.focus({preventScroll:true}));
}

/* ---------- side menu ---------- */
const MENU={open:false,el:null,rows:[],seg:[]};
const MSQ='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>';
function menuBtn(extra){return h('button',{class:'iconbtn menubtn'+(extra?' in':'')+(MENU.open?' open':''),'aria-label':MENU.open?'Close menu':'Open menu','aria-expanded':String(MENU.open),onclick:()=>menuSet(!MENU.open)},h('span',{html:MSQ,style:'display:inline-flex'}));}
function applyFs(){const z=[1,1.1,1.2][P.prefs.fs||0]||1;const a=document.getElementById('app');if(a)a.style.zoom=z===1?'':String(z);}
const MIC={
  tag:'<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.6" cy="7.6" r="1.3"/>',
  book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  lang:'<path d="M5 8l6 6"/><path d="M4 14l6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="M22 22l-5-10-5 10"/><path d="M14 18h6"/>',
  bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3h6c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2z"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v4"/>',
  sound:'<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/>',
  spark:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  cards:'<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/>',
  star:'<path d="M12 2l3 6.6 7 .9-5.2 4.9 1.4 7.1L12 18l-6.2 3.5 1.4-7.1L2 9.5l7-.9z"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  pal:'<path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 1.6-2.1-.4-1.1.3-2.4 1.6-2.4H17a4 4 0 0 0 4-4A9 9 0 0 0 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/>',
  size:'<path d="M4 7V5h16v2"/><path d="M9 19h6"/><path d="M12 5v14"/>',
  font:'<path d="M4 20l6-16 6 16"/><path d="M6.5 14h7"/><path d="M17 20h4"/>'
};
const mic=n=>h('span',{class:'mic','aria-hidden':'true',html:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${MIC[n]}</svg>`});
function menuBuild(){
  const prefRow=(label,sub,key,ic)=>mrow(label,sub,()=>!!P.prefs[key],v=>{P.prefs[key]=v;persist();render();},ic);
  function mrow(label,sub,get,set,ic){
    const b=h('button',{class:'mrow',role:'switch','aria-checked':String(!!get()),onclick:()=>{set(!get());b.setAttribute('aria-checked',String(!!get()));}},
      ic?mic(ic):null,h('span',{class:'mt'},h('b',null,label),sub?h('small',null,sub):null),h('span',{class:'msw'}));
    MENU.rows.push([b,get]);return b;
  }
  const sec=t=>h('div',{class:'msec'},t);
  const navIc=(b,n)=>{b.prepend(mic(n));return b;};
  const sizes=['Normal','Large','Larger'];
  const seg=h('div',{class:'mseg',role:'group','aria-label':'Text size'},sizes.map((n,i)=>{
    const b=h('button',{'aria-pressed':String((P.prefs.fs||0)===i),onclick:()=>{P.prefs.fs=i;persist();applyFs();menuSync();}},h('span',{style:`font-size:${.82+i*.14}rem`},'Aa'),h('small',null,n));
    MENU.seg.push([b,i]);return b;}));
  const el=h('div',{class:'mdrawer',hidden:true,role:'dialog','aria-modal':'true','aria-label':'Menu'},
    h('div',{class:'mscrim',onclick:()=>menuSet(false)}),
    h('aside',{class:'mpanel',tabindex:'-1'},
      h('div',{class:'mhead'},menuBtn(true),h('div',{class:'mtitle'},h('b',null,'IQRA VOCAB'),h('small',null,'Study settings'))),
      h('div',{class:'mbody'},
        window.IQPROF?IQPROF.menuSlot():null,
        sec('Library'),
        h('div',{class:'mgrp'},navIc(TG.menuBtn(),'tag'),MKS.menuBtn()),
        sec('Learning'),
        h('div',{class:'mgrp'},
          prefRow('Meaning under each word','Small English meaning below every choice','meanings','book'),
          prefRow('Bangla meaning too','Adds the Bangla meaning under each choice','bn','lang'),
          prefRow('Bangla hints in sentences','Small Bangla notes inside example sentences','hints','bulb'),
          prefRow('Show pronunciation','The sounds-like text under each word','pron','mic')),
        sec('Appearance'),
        h('div',{class:'mgrp'},
          mrow('Dark mode','Easier on the eyes at night',isDark,v=>{const t=v?'dark':'light';setMode(t);render();},'moon'),
          navIc(themeRow(),'pal'),
          h('div',{class:'mfs'},h('div',{class:'mfh'},mic('size'),h('b',null,'Text size')),seg),
          navIc(vfMenuBtn(),'font'),
          mrow('Bangla ghost letter','A faint Bangla letter at the left edge of the cards',()=>P.prefs.bgh!==false,v=>{P.prefs.bgh=v;persist();render();},'lang')),
        sec('Sound and motivation'),
        h('div',{class:'mgrp'},
          prefRow('Sound effects','Soft tones for right and wrong answers','sound','sound'),
          prefRow('Motivation cards','A short motivation after every 10 words while learning and practising','motiv','spark'),
          prefRow('Motivation in flash cards','A short motivation after every 5 flash cards','motivf','cards'),
          prefRow('Celebration effects','Confetti when you finish well','fun','star')),
        sec('Your data'),
        h('div',{class:'mgrp'},window.IQPROF?IQPROF.backupRow():null)),
      h('footer',{class:'mcredit'},h('span',null,'With gratitude to'),
        h('div',{class:'mlogos'},[['data:image/png;base64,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',200,200],['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAAC2CAIAAAATElV4AAAZ8klEQVR42u2deXyU5bXHz3me931n3tkyM9kTouwu7IKIiq1VrtXKpbal1t5qa3vVsrlrpYgiiq2KvSpYrRuX3orVVtFaa12wFVQsAhEIsmOiFCQEss6SmXmf59w/3iQGWUJCvL1kzu8/dUjkme/nnPP8nvOcB5UmYLG6W4KXgMVgsRgsFoPFYjFYLAaLxWCxWAwWi8FiMVgsFoPFYrBYDBaLxWB9uSIiIu77YLC6W1KgFEha81IwWN0WrBBg25ryhvo6KQUpxUvCYHUHV0CIYBnGe9On1mzfIg1JWgFnRQbrKIUotNLHDR4ajuauvnzCtrfflFIicMnFYHVD0AIgKpn4Q9nc/MmMyasff8jhkovB6o6ghQCYf/IQccJgG6j+8V+tmD6tsaGBSy4G62jJUlr7vV7/kFPS6Yw3EnXe/NOqaZdWf7xVGpLZYrCOam8IAOGhIzMAoJQRjphbKtZNvbRy+VJpSNIauORisLoWtADA36s3eX2gFDkO+IN2Y+3Wm69a/8dFQgoE4HKeweoiWFY4IgJB0goQQSmyPH4pdt936+qH71MIXM4zWF2UYXmEYXye9bTWQtiBQP2CeStm3ZBsbpZSMFsMVpciF+AXai+ttS8cSb/yx5U3/TRWX89sMVidllaKtIYvsAWglLIiEfrH31ded3ld9W5mi8Hq3K4w3VjnxJtQHmSVtKNkKCw3rCm/+rKaTyrZ4mKwOgFWcvcuSMRBGgc1F0g5IhAyq7ZW3PCTmqrKllNFFoPVoRq3bDC1Ooyp0MLWzqq111y2a/NGKdk+ZbAOvy5CZIiaKj4UUhzeryLloC/gqd654ZZJNVUfc9xisA6TBjUKrN+1K7VpneG1OzTZSSn0Bz2f7Vh7w09qPq2SktlisA6+GyQA2L38bVlbA9I8ktMbUg76A9Y/qyqmT6mv2SOlJNIMFmu/eCWkaHacva+/5DFMfcQ9fqQcEQzJLRVrZl6TSCYlYjaf+TBYB3JFiLhzxXuZitXos6EzBhU5jhGKwMp31txzmwMggMFitWKFCCml/rnoSS9pfYA12nEWVY4ZjiZefnbjc79Fkb3GKYO1P1daCyE+XvJqeuUy6Q9Al7DQWts+32eLnmxwD3yyMiEyWPslQSlFY339zscfsE2z6+OkicDjEdU7dr2/1AWNwcpqodYaccNjD8iqreC14Si2dQQgHdW4diVB57Mpg9WjwpVSwpDblvy1afHvrGDOURroRCQNI7VzR4YApWSwsre0koasrtxedd9Mn2l0yzVCFKhTzbolZBGDlZVUSdFQX/fRzGvshlptebBbym1qaUPlVJi9VMXj8TUzr5WbK9AfgO44RUZEpZSZV2AK0EpnIV1ZDZa7DYwnkx/OmEbv/12GcrqxN0ER+U8YLLP1zoXIZqoEQjweK58+NfPuEiMn0o1UoXJUIKfwjK+54YvByiKsBFCGqPyuW5xlr5s5EVJOt1ElpROP2Wd+raD/AK01CsFgZRFYKMSGp59KvfGSFc3tRqoAEZ1MczDS/z+vlpC911pFVkKlhRTVn1RWL3zYDoR0N/Z8IgghErFY8VU3FvcbqFSWhqssBQsJNEDloic8DbVkmN0YVaQ0UnW1wYsvH/T9H2mlEbPTashKsIhISFG3p7pp2RLD5+u2Vk8UQojkvr32RT8YcdMdQmtChCwGy8i6v7HWIOTeNato7x4MBrqlrQWlxHRzIpUO/+SaYVN/ZiLqlllIwGBlTyIEAIhXbTO1oqP/7hEFoNPQkC4qLZsy/YQLvwlEmrKdqmwEy/3CdTrTDVBJielUIp32jb94yOQbo0XFWmlAZKqyMmK5paWUdHQHwyiljjWlcgvKrr11wPnflADKUdnZyMBgucU7AICvrPc+RKtrXQeIAkWqoQ5Hf2XYLXcX9O6jtVaATFV2RywhACA64tRPI/mQSoCQnbMbUAjSiVhD6JIrhl47w7YsN1Bx8st2uwERtdJ5pb2CZ5+ficVQyM5RpZ1EJlN04+zRN99hm5ZSmgMVg9WaDQEE0cAfT00VlmAqCUdojgshVCah6LjbfzXk+z8mpRRR1hrrDNbB447SlFtSOmDGvXENwsl0zBYKzKQTwuh7z6MnnD9BOQqE5N0fg3UwtpTue9bX+tz1UAKkyGTgMDkRUZBKEvSeeX+/s87h3R+D1RFbjhow7ht97pqXQCHSzXAIXCRAIpEovnH2gH+7QDkOU8VgdcSWlMpx+p89rv+9jyX8ORCPHQgNStnc1BC+bPKgb39fOw5Kg6E5orVVOtuHlZNS0pCfbd208Y4bxaZ1ZiisqfV9ACkp1qRHnjlm3kKPkJpddQarc2xpJaVsbGhcP/f2xGuLbZ9PSUMTSeUkLXvoEy8U9e2Xzc1VnAq7XG9JpXQoJzR6zoOFN81pEqZMxKMoRSKZd9mkor79lFJMFUesrsYtIiSNUjZUVb17901vbP6guOyE6Qv/iqaRVsoQXLNzxOqSNBEIiQBrEzW3WIn5Yc+sVPW1T94Vb05YUiqeLMoRqwtylLIMmc5k7n52/i+ee9TRyrZ9WqlUvGnUSac8Om3OqIFDHa0RuH5nsI48UAEYAj+q2jLtkdvfXvOuFchBRNIaAQ0p44mmoNc/54c3X3PRjwAgo7TkeovBOryUVqaUALDg9eduXnBvbWOtHQgppYgI3Yd0iISUGeU4yfglZ094cPLswnBu2lFSCA5dDNbBSnUgrcmUoqah9obH5zy95AXh9VqGtV8thYitU0mFEM2NDQPK+s2bMvv8kV/R5L4FxqGLwWqf/rQWQgiEJeXvTnt01uZPtvgCYQ1EWgOiBhKA5JqkiEiEBIBoCBlPJQ3En0/86e2XXmdImXaUwSc8DFb79Jd2Mncueui+5x/LkLa9PqUUtDwiR9T6mhwBAFC7fwkohCadbmo8d+RXH55654ll/TJKC3bksxwsIiIiQ4qPPtky7de3vf3he1YgRwhU7S6BIaAAAERFGgAMFIpa1gjdoVeAppDxeENBOO9XV8689NxvcUWf1WARgNtB/MSrv5++8L7axjo7EFJauWOGBAFhy8cQMZ1KWqbHECKRTvm8PqUcDSAAoXUyqZQynUnrVGrSBf9xzxXTc/whTovZCBYRIUJNfe3NT/3id2+9YJge07QcrbD1/Yi2aIQI2nF6RfIfnHxHwOu74oGfVe7+1BcIO6RAk0DU0HKJzI1tyab6YQOH/WbaXWNOOkUREZFADl1Z4LxrIk06oxyBuPyjVb97aYGwvLbHq7TC/eNZ64qITCY1bsTYCWPGnTP8jLfve+7fx/xboqmOiIRoiWtERACaNBH5cqJrqzaOm3Hpgy8+JRENIdijBwA5a9YdPb1OFwLRkFJp6ld6/IgTT1mxcfWevZ9ZHlsg6gOu6Gggw/Ss2rK2fNv6rw45rVd+8cVfGW8Y5jvr/pHSjmVaqt2YbiTUpE3Tymj91+VvVnyy+cxBIyOBkKM1Zvct+x4LliYiIlPKyt07ps6/rbq+5rQThxtCnnRc/++O/ca+WMOqLes0gNe0NBECSEB33+cWUoZpbdi+4ZWVbw/vc1LvorKvDj1t1IAh71V8sLe2xuP1tU2/FYgteVYIr9e3blvFi8vfHFBy/Ill/VrnxiOD1eMClcBFf3vxe/dc+4/1K15dvXT1lnUj+p2cn5Mb8gUuOuPrg44bsHLz2j17PzO9tls0ISACut4VEXm8vuq6vc8tfdnv8Y05acSA0t4XnXHelp2VGz/+yLC8AgUBQesDAQTg/pGapvrn3n451pz8yuBTLdPMaJWdJVdPA0sTEYApxY6aXZPm33rnoofiyrH9QcM0N1Ru+v2yv/gta9TAYYg46PiBE8desLtu74fbKhSCZVmkqf0jcpq0ZZqK4NX3X9++e8dZg0eX5hZecvYERLl03T/SSlnSJADtFvKIBOT+EcMwl5a/s/SjlaNPGF4cyVNEWRi3ehRYbRXV02+9+IN7r1u+/gNvMEcKobUCTV6vL5Fp/svyNz7YWjGk98CiSH7IF/jO2AsGlvRetenDffv2mF4bW6t4/DzHoemxyzeVL1nzflluUf/SPucMP31E30Hvrv+gPhkzpCQgd2uJiIjoku21fdt3Vv5h2St5OdGR/QfpFpeVwTo2DQVDik/37Jw0b+Zdz8xrclK2z+8eJ7dEFCIppOXxbaza9PtlrxhCnjpwmBRiSJ8TJ469YHfDvjVb12lAj2kBEQG1jP8nQIGmx7dj+/qq2r0/HPftjNaDju8/fvS5f1j2Srw5KYVw54sIgLZ57pq0aXmT6dRLy14hgrOHna6zLG71BB/L9agE4tNvLZ6+cO7OPTvtQI7rMrQFHhcRAeCeJ2eUoxKxc0456/4rbx3Rb5D7c575+5+mL7hvR/WnnmAOEGjSAtFAGU/GvKZ188SrbvjWf/q8fsswtu+quuHxOa+veVcIqYkAUAO55b92/QgAAPAYVizeGA2Gtz+1NBwIKp1FbB3zYBEAEEmBU399+yMvLpCBoMe0QGvXZ9LtwlWba+d66FLIRLLR7w1On3jlTRMneS0LAHbs2fXzhXMX/e1FME2fx9ZKNccbhw8YOn/yrLGDR7u/8cX3Xrv60Vk7a3ZZvpBwjfi2V3rRxRc1gJQyGW8syMmbfsnkayZcDiA4Yh17EUsgXjb3+kVLnpceW2kFTgaIwOP1Wl4i7TZXuQ+PIGBbUJFCasdJJ2Jjh57+q6tmjD5heFvomrHwvk92Vlq+0HXf/NGt37865AsAQCqdvvW3cx94aYGWwrZspRxBoLFdwY8IRBIFADQ3NZw76quPXX13v5LjFWXdmyc9AiwgAZhxMuXb1mdUBlHs2le9tGLF6+XvbP/ndrA8tmVr7Wi3YGrdx7kQCEBDyHiiyW/7b/nOVTd8+wq/7QOAHXt3z312/vjTzz9v5FkOkYG46dNtk+bPXLrmHU8wggCaNAAKgNYriK4BBkKK5lQKlbrluz+dfen1pmlmlJLZdxGj55wV4gH7rvpY47NL/3z/C09s3/mxFQgJAFIaEHTrvq8tP0ohM9rJxJpGDxr5X1fefuagkW0/xNFkCFz0t5euf+zOmsZa2x9SykECQiAACdgeLFPKWKyhNK/k4SmzLzrjvGxuBuw5YLkdoe1LL7fnuLquZvp/37vwjefRMG2v7bS2M7hHyESkERBAggCJyXjMtrw3fOsn0783NWD7ACCeTPzsqV8+8penhWVZpqWVEoAKSLTO2m75aUJohHRT/biRZz92zS/6Fh+X5X1aPbm7gYiU1pYhAeCFd16d9fSDH1VuNP1BKaR7Au36BG6fDAIoACmE1jodbxw+YOi8ybNyfIErH5rxwYZV3lAYNCl3+9kKFhARtrRnJdLNoNX0iZPuuOw608jS9JctYLXhRUCGEI3x2C+f+/W8l3+bSCVsf5B0S7Ryvc2WRmRAQDCETMSb/L6AaRj1jXW2L6hJo3ZjGyK0Fv9EhGhKGY81lOaVPjLtzgljxmkirYl74bOlH6vtNs7KzWtn/M/9S1YtFR7bY3nIvZCDnz+vq5GAwBTSUUoBeaShlGrJaO2fDidCIYioOdZw3uhzf3P1nD5FZRmlBPLtnWwCyw1dmsiUQhM98eozs5+d/1n1LtsfIgFaayQgAeBuG9t1vCABtDfNqaUjXhgikWoWWt968ZTbL73WkAanvywFqzV0aYEoBf6z5rPZTz/w1JLFBOSzfVppBdTqzrfsHEXLRqDFv2/dfqIQMhFvKC0o/c2UO8ePGcdXwRisL2bG11YtnbFw7oeb11j+oDQMpZQbttwqqs2pJyBBAAgCW9Lf+aPPffTqu3sX9eL0x2DtJ00ERIYUsWTivxY/OffFJ2OxBo8/CAC63aWd9k6VIY1kKik03XbJlJn/ca0hJae/ngaWWzDh0f8QrQ3DkALXbFs/Y+Hcv37wFpge27IVaAAkItFmiwmRjjWUFvR6ZMrsCWecl1FKa+rwyleHL427d6wZrP8vVEnxpaSe599/bfbTD27cWWkYZquf3lKvOyp90ehxj159d34w0r2/1NEkelwmPfbAcqmq3rN369Ythtlt76O6PTZBX6Bq96d3PTO/vHKjaZhEGhARMJVJXzBi7O0/uM69adg2hI0Q0O3Gamlq3i8UZRynrq7uMMEqk07379dv6JDBPe+U+hgDi4gEwt59teePv7B81SrLtnV3vGTZvqi3La9lWqlM2h0I0vafLMOMNye11gLxSJbMvZZ/mKtgiKgdJxrNXfL668OHD1OqR+0rj7Hh0kopaRrPPPv78hUrcvLzHcfp9l+hiZqdtGhJtZ/HkZSTMU2zs7u/w3/eMIzaPdXzHn74v598gnrWg/fH5NTydDoDAEKIL+PLONR9wPbNqJ0KsR1+xu/3d+Encyrs/lS4e3f118ePryhfHczNdd2BY+tbcXeCRBSrre1/8smv/fmVvn1697AHf4+xpI6ImqC4uOgvf3rpW9/9biwWa2poUEpJKaWU4v/xlD0XJvf/03Gcprr6eCLx7YsvfvPVV/v17dPznpE+tu2G195487EnHl/2zru1e6oBEU3T4/GYptlSLf2rI1mbR0VEmUwmlUpBJgOIBcUl55x99uWX/+jr48YBgKN64HHQMWyQAoCL15atW5e+8+7y95dXrF//cWVl3b59oBRIaXm9pmm2fbWuvmySsLW5T2udyWTSzc2gNBhGQUF+/379Txk+fMyYMWPPPOP4444DAHfxe+Rx0LF9pKOUQhRG68O5aUdVVn68/qMNK1Z+sObDNZs2bfqsereTTAKi9HgsyzIMw51X5Hru3VNMCLdRFInIcZx0Oq1SKQAwbbu4uHjQSSefMmLE6WPGnHzSib17924jyFGaiGTPnafVE84KW1MeGsZ+fvyemr0bNm5ctXr16vLydesrdny6o6mhHpQGKaVler1eIUSX02VbAZ5sblbpNDgOCBGMRMp6lQ0fNnTkyJGnjjr1hIEDC/Jy2xkZ0DKQsoce4/Q0sNrnx7Z8J4Rof+yTaG7etm3bh2vWrquo+KSqcsPmzdu3b0/H46bP5/V6O4uXlDKdTqdiMeHx9u/b9+STT+rTp+/gwYNHnTKif7/+Ptv7eUzVpFpHGmVVX00P73l3iRFCGHK/LzWWSKxdu+5PL7/8/OLFldu22sHgkbtiiBhvbMwvKr5owoSJE79z2qhROaFQ+w84SrvtWciXKXq83EjmDqxCxDbOamvrnliw4M6757QM7DuCZoRkMjl18pQbr7/u+LKy9gUTuZedeYJyVoF1kGBGRETuHZ6fz7ztnl/+IhiJuDXQYTJgrLHxwvHj/7x4MQBkHNVWvDNJDNYX95UCoWZf7aljTttTU2Oa5mGCFiI6mczfl7w1ZvSpGUcZBj/je+jNcrb//YUQUkbC4ZKSkkwmc5jYg4hKKX8gkJefl22VOIPVFddAa7JMIxyOUNs1r0P7GgG/3+e1AYCTH4PVgdyKPi83Coe1TN3GvXA4Eo1GXb+cl47B6lgF+QUdxDYAUio3GrW9Hq2JC3YG68jAKizsMGuC1kVFRdDjeqcYrC9Rhfn5R5A1qaysjMFisDqhosJC6HCjR7pXaSmvFYPVCUWiUdPj6aDlQQg3FbIYrCNyHAAgHA4HAgF1CMcBAZVSls9X2GEpxmKw2oOVEwoFA8FDRiwEpVQwGCzIz4fsfn2JweqECCASjgSDQcdxDgWN647m5+UxWAzWkUYsrcG2PeGcnENFLPc8JxyOhHJyiMFisI40YpEGgPz8fDjEQ3CIqJUqLi42pdCavQYGqzNywTpkHeY4pSUlwCYWg9WZiEUAUFhYCKQP86HioiLYf3oWi8HqGKyCvDw4xMVRIgLEkpJiXisGq3MFfEsqPER3MhGhx1NSXMJbQgarM1wBAEBeXp55iLlIWmuPZbHtzmB12nEAgGg0170K9oWYhIhaa9tru7Y7944yWJ0DKzc36oJ14AeUUpFwOCcnh9eKweq0wuEcv99/IFiI6DhOQWFBwO9np4HB6uTGEMBv+yLhyIHn0IhIjlNQUGAakntHGazOpUIiMAxZkJ+vD7haiIiglNu7rA978ZDFYB1k39fiOBwQsVwTq7S0FNoPu2UxWEeUCokAIDcaPfC4kIhASrd3lPMgg9UVsPILDtH5LkRpcQmvEoPVReXnF4CUXzDftdZer7e4uIgjFoPVlfodAArzC8T+4xvcTqycnJxINOr+M68Vg9VpsAry8wzDaG9lIaKjnGgk4g7BYqwYrK4oNy/P4/EQ7WdWqYwTjURDwWDPG5rNYP1fhCwACIVC7l2d/SKZ1oUFBUIgd2IxWJ3nCgAA/D5/bjT6xfFrRCW9SoF7RxmsrjoO4PN53VOd/VoYCEpL+AI0g9XV4l1pLYWI5ubCFx8Vo14lbGIxWF2PWAQAubnR9o9rEpHweEoYLAbrKFWYV9BmVrkmVjAQzM3NBXZHGayjUUFRYXsXVCkVCAZcsNgdZbC6rqLCwvYRy1FOTiiUm5tL7I4yWEej/Ly89nd1tNL5+QW2x+IWPwar6xtDAIhEInbrXR23xa+kuBjYxGKwjgYsAhjQv3+f3r1TqZRw45PWfLOewTpasBxHBQP+C79xoUomhZSICETuBWgGi8E6iuUQggimTppU2KtXKpUCADCMEm7xY7COPmgprY8/rmzOnXelYjEA8Nh2YWEBsInFYHVDQlTqih9ffu31Nzbu3ev3+4uKihmszorfrzro3lAope+/95dNTY1/fOGFfJ47ymB14/ZQCuOpxx8755xzPKbJdXun11Dx4MNDyO0jFQgEwDtCrrG6NydCxlFMFUcsFkcsFoPFYjFYLAaLxWCxWAwWi8FiMVgsFoPFYrBYDBaLxWCxGCwWg8ViMVgsBovFYLFYDBbrX6P/Bef67v3ZLziRAAAAAElFTkSuQmCC',200,182],['data:image/png;base64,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',200,200],['data:image/png;base64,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',200,200]].map((l,i)=>h('img',{src:l[0],width:l[1],height:l[2],alt:'Alma mater logo '+(i+1)}))),
        h('a',{href:'mailto:iqravocab@gmail.com'},'iqravocab@gmail.com'))));
  document.body.append(el);MENU.el=el;
}
function menuSync(){
  try{IQPROF.paint();}catch(e){}
  MENU.rows.forEach(([b,g])=>b.setAttribute('aria-checked',String(!!g())));
  MENU.seg.forEach(([b,i])=>b.setAttribute('aria-pressed',String((P.prefs.fs||0)===i)));
  themeSync();
}
function menuSet(o){
  MENU.open=o;if(o&&!MENU.el)menuBuild();
  const el=MENU.el;
  document.querySelectorAll('.menubtn').forEach(b=>{b.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close menu':'Open menu');});
  if(o){menuSync();el.hidden=false;document.body.style.overflow='hidden';
    requestAnimationFrame(()=>requestAnimationFrame(()=>{el.classList.add('show');const pn=el.querySelector('.mpanel');if(pn)pn.focus({preventScroll:true});}));}
  else{el.classList.remove('show');document.body.style.overflow='';
    setTimeout(()=>{if(!MENU.open)el.hidden=true;},320);
    const tb=document.querySelector('.top .menubtn');if(tb)tb.focus({preventScroll:true});}
}
document.addEventListener('keydown',e=>{
  if(!MENU.open)return;
  if(e.key==='Escape'){e.stopPropagation();menuSet(false);}
  else if(['Enter','ArrowLeft','ArrowRight'].includes(e.key)&&e.target.closest&&e.target.closest('.mdrawer'))e.stopPropagation();
},true);

/* ---------- shared bits ---------- */
function topbar(){
  const crumbs=[];
  const btn=(t,f)=>h('button',{onclick:f},t);
  const sep=()=>crumbs.push(h('span',{class:'sep'},'/'));
  const here=t=>crumbs.push(h('span',{class:'here'},t));
  if(S.screen!=='home'){
    sep();
    if(S.screen==='review'||(S.prac&&S.prac.kind==='review'&&(S.screen==='practice'||S.screen==='summary'))){here('Daily review');}
    else{
      const fname=(FOLDERS[S.folder]||FOLDERS[0]).name;
      crumbs.push(S.screen==='folder'?h('span',{class:'here'},fname):h('button',{class:'cf',onclick:()=>go('folder')},fname));
      if(S.screen[0]==='b'&&S.screen!=='bweek'||S.screen==='bweek'){sep();crumbs.push(S.screen==='bweek'?h('span',{class:'here'},bwl(S.bw)):btn(bwl(S.bw),()=>go('bweek')));if(S.screen==='blesson'){sep();here('Day '+S.bd);}if(S.screen==='breview'){sep();here('Review');}}
      const own=S.screen==='quiz'&&S.quiz&&S.quiz.from==='settables';
      const inSetCtx=['set','study','flash','practice','summary','settables'].includes(S.screen)||own;
      if(S.screen!=='folder'){
        if(inSetCtx){sep();crumbs.push(S.screen==='set'?h('span',{class:'here'},`Set ${S.set+1}`):btn(`Set ${S.set+1}`,()=>go('set')));}
        const kind=S.prac?S.prac.kind:'';
        if(S.screen==='quiz'){
          sep();crumbs.push(btn('Match tables',()=>go(own?'settables':'quizlist')));
          sep();here(S.quiz?(S.quiz.q.short||`Table ${S.quiz.n}`):'');
        }else{
          const sub={study:'Study',flash:'Flash cards',bflash:'Flash cards',practice:kind==='closest'?'Closest meaning':'Fill the gaps',summary:'Results',quizlist:'Match tables',settables:'Match tables',exam:'Quiz',examres:'Quiz results'}[S.screen];
          if(sub){sep();here(sub);}
        }
      }
    }
  }
  return h('header',{class:'top'+(SB.active?' searching':'')},h('div',{class:'top-in'},
    h('div',{class:'row lg',style:'gap:6px;flex-wrap:nowrap;min-width:0'},
      menuBtn(),backBtn(),
      h('button',{class:'brand',onclick:()=>go('home'),'aria-label':'IQRA VOCAB home'},h('span',{class:'mark logo',html:LOGO_ICON}),h('span',{class:'bname'},'IQRA VOCAB')),
      h('div',{class:'crumbs'},crumbs)),
    h('div',{class:'tools'},
      SB.wrap,
      h('button',{class:'iconbtn',id:'themeBtn','aria-label':'Switch light and dark theme',onclick:()=>{const t=isDark()?'light':'dark';setMode(t);render();}},icon(isDark()?'sun':'moon')),installBtn(),S.screen==='home'&&window.IQPROF?(window.IQINBOX?IQINBOX.btn():IQPROF.avatarBtn()):null)));
}
function ring(s,size){
  const ws=setWords(s),c=size/2,r=size/2-5,nn=ws.length;let arcs='';
  ws.forEach((w,i)=>{
    const a0=(i*360/nn-90+2.2)*Math.PI/180,a1=((i+1)*360/nn-90-2.2)*Math.PI/180;
    arcs+=`<path class="seg b${boxOf(w.i)}" d="M${(c+r*Math.cos(a0)).toFixed(2)} ${(c+r*Math.sin(a0)).toFixed(2)}A${r} ${r} 0 0 1 ${(c+r*Math.cos(a1)).toFixed(2)} ${(c+r*Math.sin(a1)).toFixed(2)}"/>`;
  });
  return h('span',{html:`<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">${arcs}</svg>`,style:'display:block;line-height:0'});
}
function segNodes(segs,mode){
  return segs.map(sg=>{
    if(sg[0]==='t') return sg[1];
    if(sg[0]==='h'){
      if(mode==='blank') return h('span',{class:'slot',role:'img','aria-label':'blank'});
      if(mode==='reveal') return h('span',{class:'slot filled'},sg[1]);
      return h('mark',null,sg[1]);
    }
    return h('span',{class:'gw'},sg[1],h('span',{class:'g'},sg[2]));
  });
}
const ghost=(w,small)=>h('span',{class:'ghost'+(small?' sm':''),'aria-hidden':'true'},lc(w)[0]);
const pips=w=>h('span',{class:'pips','aria-label':`Mastery ${boxOf(w.i)} of 4`},[1,2,3,4].map(n=>h('i',{class:boxOf(w.i)>=n?'on':''})));
function speak(w){try{const u=new SpeechSynthesisUtterance(lc(w));u.lang='en-US';u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
function navBtn(kind,label,off,fn,id){
  return h('button',{class:'nb '+kind,disabled:off,id:id||null,'aria-label':label,onclick:fn},
    h('span',{class:'ar','aria-hidden':'true'},kind==='prev'?'\u2190':'\u2192'),h('small',null,label));
}
/* ---------- learning cards: semi-transparent side arrows + swipe (replace the Previous / Next buttons) ---------- */
function lnPage(main,canPrev,onPrev,onNext){
  const slide=(d,f)=>()=>{f();const c=document.querySelector('main .wcard');if(c)c.classList.add(d>0?'ln-r':'ln-l');};
  const prev=slide(-1,onPrev),next=slide(1,onNext);
  const ar=(c,l,d,f,off)=>h('button',{class:'ln-arrow '+c,type:'button','aria-label':l,disabled:off,onclick:f},
    h('span',{html:`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`,style:'display:inline-flex'}));
  const nav=h('div',{class:'ln-nav'},ar('l','Previous word','m15 18-6-6 6-6',prev,!canPrev),ar('r','Next word','m9 18 6-6-6-6',next,false));
  nav._ln={prev:canPrev?prev:null,next};
  const fr=document.createDocumentFragment();fr.append(main,nav);return fr;
}
let lnX=0,lnY=0,lnT=0,lnOn=false;
document.addEventListener('touchstart',e=>{
  lnOn=false;
  if(e.touches.length!==1||!document.querySelector('.ln-nav')||S.panel||MENU.open||VFM||BPOP)return;
  if(e.target.closest&&e.target.closest('textarea,input,select,.wpv,.wpop'))return;
  const t=e.touches[0];lnX=t.clientX;lnY=t.clientY;lnT=Date.now();lnOn=true;
},{passive:true});
document.addEventListener('touchcancel',()=>{lnOn=false;},{passive:true});
document.addEventListener('touchend',e=>{
  if(!lnOn)return;lnOn=false;
  const n=document.querySelector('.ln-nav');if(!n||!n._ln)return;
  const t=e.changedTouches[0],dx=t.clientX-lnX,dy=t.clientY-lnY;
  if(Math.abs(dx)>56&&Math.abs(dx)>Math.abs(dy)*1.6&&Date.now()-lnT<700){const f=dx<0?n._ln.next:n._ln.prev;if(f)f();}
},{passive:true});
function toggle(label,key){
  return h('button',{class:'tgl','aria-pressed':String(!!P.prefs[key]),onclick:()=>{P.prefs[key]=!P.prefs[key];persist();render();}},h('span',{class:'sw'}),label);
}
function goalRing(n,goal,size){
  const r=size/2-7,C2=2*Math.PI*r,pct=Math.min(1,n/goal);
  return h('div',{class:'goal',style:`width:${size}px;height:${size}px`},
    h('span',{html:`<svg viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="9"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--brand)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C2*pct).toFixed(1)} ${C2.toFixed(1)}"/></svg>`}),
    h('div',{class:'c'},h('div',null,String(n),h('small',null,`of ${goal}`))));
}

/* ---------- cloud panel ---------- */
function backupCode(){return 'SHOBDO3:'+btoa(unescape(encodeURIComponent(JSON.stringify(serialize()))));}
function parseCode(t){
  t=(t||'').trim();
  const v3=t.startsWith('SHOBDO3:');
  if(!v3&&!t.startsWith('SHOBDO2:'))throw new Error('That is not a IQRA VOCAB backup code.');
  const o=JSON.parse(decodeURIComponent(escape(atob(t.slice(8)))));
  if(!o||(v3?(o.v!==3||typeof o.f!=='object'):(o.v!==2||typeof o.w!=='object')))throw new Error('The backup code is damaged.');
  return o;
}
function panel(){
  const close=()=>{S.panel=false;render();};
  const connected=C.state==='saved'||C.state==='syncing'||(C.state==='error'&&C.ref);
  const ta=h('textarea',{id:'restoreBox',placeholder:'Paste a backup code here',spellcheck:'false','aria-label':'Backup code'});
  const fi=document.createElement('input');fi.type='file';fi.accept='.txt';fi.style.display='none';fi.addEventListener('change',async()=>{const f=fi.files[0];if(f){ta.value=await f.text();say('File loaded. Now tap Restore from code.');}});
  const say=(m,cls)=>{S.panelMsg={m,cls};const el=document.getElementById('panelMsg');if(el){el.textContent=m;el.className='msg '+(cls||'');}};
  const sheet=h('div',{class:'sheet',role:'dialog','aria-modal':'true','aria-label':'Cloud save and backup',onclick:e=>e.stopPropagation()},
    h('div',{class:'row',style:'justify-content:space-between;flex-wrap:nowrap'},h('h2',null,'Your progress'),h('button',{class:'iconbtn',onclick:close,'aria-label':'Close'},icon('x'))),
    window.__GD?window.__GD.panel(h,icon):connected?h('div',{class:'who'},h('img',{src:C.me?C.me.avatarUrl:'',alt:''}),h('div',null,h('b',null,C.me&&C.me.name?C.me.name:'Signed in to Claude'),
      h('span',null,C.state==='error'?(C.msg||'Sync problem. Your progress is safe in this browser.'):C.state==='syncing'?'Saving your progress…':'Progress is saved privately to your account. Only you can read it.')))
    :h('div',{class:'who'},h('div',{style:'font-size:1.6rem;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--surface);color:var(--ink-3)'},icon('cloud')),
      h('div',null,h('b',null,'Saved to this device only'),h('span',null,'Use the backup below to move your progress to another device.'))),
    (connected&&!window.__GD)?h('div',{class:'row'},h('button',{class:'btn soft',onclick:async()=>{C.dirty=true;C.busy=false;await cloudPush();say(C.state==='saved'?'Saved just now.':'Could not save: '+C.msg,C.state==='saved'?'okk':'err');}},icon('cloud'),'Save now')):null,
    h('hr'),
    h('div',{class:'stack',style:'gap:10px'},h('h3',{style:'font-size:1.1rem'},'Backup and move between devices'),
      h('p',{class:'msg',style:'margin:0'},'Copy your backup code, or save it as a file, and paste it on another device to restore.'),
      h('div',{class:'row'},
        h('button',{class:'btn',onclick:async()=>{const code=backupCode();try{await navigator.clipboard.writeText(code);say('Backup code copied.','okk');}catch(e){ta.value=code;ta.select();say('Select the code in the box and copy it.');}}},icon('copy'),'Copy code'),
        h('button',{class:'btn',onclick:()=>{try{const bl=new Blob([backupCode()],{type:'text/plain'}),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='iqra-vocab-progress.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);say('Backup file saved.','okk');}catch(e){ta.value=backupCode();say('Copy the code from the box instead.');}}},icon('down'),'Save as file'),h('button',{class:'btn',onclick:()=>fi.click()},icon('plus'),'Open file'),fi),
      ta,
      h('div',{class:'row'},h('button',{class:'btn primary',onclick:()=>{
        try{const o=migrate(parseCode(ta.value)),cur=plainOf(P);o.resetAt=0;cur.resetAt=0;adopt(mergeP(cur,o));persist();say('Restored. Words with newer activity were kept.','okk');setTimeout(render,50);}
        catch(e){say(e.message||'Could not read that code.','err');}
      }},'Restore from code'))),
    h('div',{id:'panelMsg',class:'msg '+(S.panelMsg?S.panelMsg.cls||'':''),role:'status'},S.panelMsg?S.panelMsg.m:''),
    h('hr'),
    S.confirmReset
      ?h('div',{class:'row'},h('span',{class:'msg'},'This clears all progress in both folders on this device.'),h('button',{class:'btn dangerbtn',onclick:()=>{const keep=P.prefs;adopt(Object.assign(blank(),{prefs:keep,resetAt:Date.now()}));persist();S.confirmReset=false;S.panel=false;render();toast('Progress cleared.');}},'Yes, clear everything'),h('button',{class:'btn ghost',onclick:()=>{S.confirmReset=false;render();}},'Keep it'))
      :h('div',{class:'row'},h('button',{class:'btn ghost',onclick:()=>{S.confirmReset=true;render();}},'Reset all progress')));
  return h('div',{class:'veil',onclick:close},sheet);
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.panel){S.panel=false;render();}});

/* ---------- home ---------- */
const FORD_K='iq.folderOrder';
let FEDIT=false;
/* home folder order: Word Smart 1 and 2 stay first and fixed; the rest follow the saved order */
function folderOrder(){
  const def=[3,2].concat(FOLDERS.map((f,i)=>i).filter(i=>i>3)).filter(i=>i<FOLDERS.length);
  let sv=[];try{sv=JSON.parse(localStorage.getItem(FORD_K)||'[]');}catch(e){}
  sv=(Array.isArray(sv)?sv:[]).filter((x,i,a)=>Number.isInteger(x)&&x>1&&x<FOLDERS.length&&a.indexOf(x)===i);
  return [0,1].concat(sv,def.filter(i=>sv.indexOf(i)<0));
}
function setFEdit(on){
  FEDIT=!!on;
  const g=document.querySelector('.folders');if(g)g.classList.toggle('editing',FEDIT);
  document.querySelectorAll('.fdone').forEach(b=>{b.hidden=!FEDIT;});
  document.querySelectorAll('.fhint').forEach(e=>{e.textContent=FEDIT?'drag to rearrange':'tap a folder to open it';});
}
function folderCard(f,k){
  const st=folderStats(f),R=34,C2=2*Math.PI*R;
  return h('button',{class:'folder'+(k<2?' fixed':''),'data-k':String(k),onclick:()=>{if(FEDIT)return;useFolder(k);go('folder',{folder:k});},'aria-label':`${f.name}, ${st.n} words, ${st.pct||0}% learned`},
    h('span',{class:'fring',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(st.pct),'aria-label':`${f.name} learning progress`},
      h('span',{html:`<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="${R}" fill="none" stroke="var(--surface-2)" stroke-width="7"/>${st.pct>0?`<circle cx="40" cy="40" r="${R}" fill="none" stroke="var(--brand)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C2*st.pct/100).toFixed(1)} ${C2.toFixed(1)}"/>`:''}</svg>`}),
      h('span',{class:'fpct'},`${st.pct}%`)),
    h('span',{class:'fname'},f.name),
    h('span',{class:'fsub'},`${st.n} words`));
}
/* press and hold a folder to rearrange: Word Smart 1 and 2 stay put, the others can be dragged */
(function(){
  const HOLD=900,MV=8;
  let tm=null,dr=null,lastSwap=0;
  const any=e=>e.target&&e.target.closest?e.target.closest('.folders>.folder'):null;
  const tiles=()=>[...document.querySelectorAll('.folders>.folder')];
  const save=()=>{try{localStorage.setItem(FORD_K,JSON.stringify(tiles().map(t=>+t.dataset.k).filter(k=>k>1)));}catch(e){}};
  const inner=(r,x,y)=>{const mx=r.width*.25,my=r.height*.25;return x>r.left+mx&&x<r.right-mx&&y>r.top+my&&y<r.bottom-my;};
  function flip(fn,skip){
    const els=tiles().filter(t=>t!==skip),b=els.map(t=>t.getBoundingClientRect());
    fn();
    els.forEach((t,i)=>{const a=t.getBoundingClientRect(),dx=b[i].left-a.left,dy=b[i].top-a.top;if(!dx&&!dy)return;
      t.style.transition='none';t.style.translate=dx+'px '+dy+'px';t.getBoundingClientRect();t.style.transition='translate .2s ease';t.style.translate='0 0';});
  }
  function place(e){
    const t=dr.el;t.style.translate='0 0';
    let r=t.getBoundingClientRect();
    if(Date.now()-lastSwap>140){
      const o=tiles().find(x=>x!==t&&!x.classList.contains('fixed')&&inner(x.getBoundingClientRect(),e.clientX,e.clientY));
      if(o){const ts=tiles();lastSwap=Date.now();flip(()=>{if(ts.indexOf(t)<ts.indexOf(o))o.after(t);else o.before(t);},t);r=t.getBoundingClientRect();}
    }
    t.style.translate=(e.clientX-dr.gx-r.left)+'px '+(e.clientY-dr.gy-r.top)+'px';
  }
  function end(){
    clearTimeout(tm);tm=null;
    if(dr&&dr.on&&dr.el.isConnected){const t=dr.el;t.classList.remove('dragging');t.style.transition='translate .18s ease';t.style.translate='0 0';setTimeout(()=>{t.style.transition='';},220);save();}
    dr=null;
  }
  document.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    const t=any(e);if(!t)return;
    const sx=e.clientX,sy=e.clientY;
    if(FEDIT){if(!t.classList.contains('fixed'))dr={el:t,sx,sy,on:false};return;}
    clearTimeout(tm);
    tm=setTimeout(()=>{tm=null;setFEdit(true);if(!t.classList.contains('fixed'))dr={el:t,sx,sy,on:false};if(navigator.vibrate){try{navigator.vibrate(18);}catch(x){}}},HOLD);
    dr={hold:true,sx,sy};
  },true);
  document.addEventListener('pointermove',e=>{
    if(!dr)return;
    if(dr.hold){if(Math.hypot(e.clientX-dr.sx,e.clientY-dr.sy)>MV){clearTimeout(tm);tm=null;dr=null;}return;}
    if(!dr.on){if(Math.hypot(e.clientX-dr.sx,e.clientY-dr.sy)<=MV)return;
      const r=dr.el.getBoundingClientRect();dr.gx=dr.sx-r.left;dr.gy=dr.sy-r.top;dr.on=true;dr.el.classList.add('dragging');}
    place(e);
  },true);
  ['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,()=>{if(dr&&dr.hold){clearTimeout(tm);tm=null;dr=null;return;}end();},true));
  document.addEventListener('touchmove',e=>{if(dr&&!dr.hold&&e.cancelable)e.preventDefault();},{passive:false});
  document.addEventListener('contextmenu',e=>{if(any(e))e.preventDefault();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&FEDIT)setFEdit(false);});
})();
/* ---------- home calendar ---------- */
const CAL_M=['January','February','March','April','May','June','July','August','September','October','November','December'];
const CAL_D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const CAL_W=['Su','Mo','Tu','We','Th','Fr','Sa'];
let CALV=null,CALX=false,CALSET=null;
let CALSW=false;
document.addEventListener('pointerdown',e=>{if(CALX&&CALSET&&e.target.closest&&!e.target.closest('.cal')){CALSET(false);CALSW=true;setTimeout(()=>{CALSW=false;},450);}},true);
document.addEventListener('click',e=>{if(CALSW){CALSW=false;e.stopPropagation();e.preventDefault();}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&CALX&&CALSET)CALSET(false);});
function calendar(){
  const now=new Date(),ty=now.getFullYear(),tm=now.getMonth(),td=now.getDate(),sk=streak();
  if(!CALV)CALV={y:ty,m:tm};
  const title=h('b',{class:'cal-t',id:'calT'}),yr=h('small',{class:'cal-y'});
  const grid=h('div',{class:'cal-g',role:'list','aria-labelledby':'calT'});
  const sum=h('span',{class:'cal-sum'});
  const todayB=h('button',{class:'cal-today','aria-label':'Back to the current month',onclick:()=>{CALV={y:ty,m:tm};paint();}},'Today');
  const step=n=>{let m=CALV.m+n,y=CALV.y;if(m<0){m=11;y--;}else if(m>11){m=0;y++;}CALV={y,m};paint();};
  const prevB=h('button',{'aria-label':'Previous month',onclick:()=>step(-1)},icon('left'));
  const nextB=h('button',{'aria-label':'Next month',onclick:()=>step(1)},icon('right'));
  function paint(){
    const{y,m}=CALV,set=new Set(P.days),first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();
    const cells=[];let studied=0;
    title.textContent=CAL_M[m];yr.textContent=String(y);
    for(let i=0;i<first;i++)cells.push(h('span',{class:'cal-c cal-em','aria-hidden':'true'}));
    for(let d=1;d<=n;d++){
      const on=set.has(Math.floor(Date.UTC(y,m,d)/DAY)),isT=y===ty&&m===tm&&d===td;
      if(on)studied++;
      cells.push(h('span',{class:'cal-c'+(on?' cal-on':'')+(isT?' cal-now':''),role:'listitem','aria-label':`${d} ${CAL_M[m]} ${y}`+(isT?', today':'')+(on?', studied':''),'aria-current':isT?'date':null},String(d)));
    }
    grid.replaceChildren(...cells);
    sum.textContent=studied?`${studied} study day${studied===1?'':'s'} in ${CAL_M[m]}`:`No study days in ${CAL_M[m]} yet`;
    todayB.hidden=(y===ty&&m===tm);
  }
  const side=h('div',{class:'cal-side'},
    h('span',{class:'eyebrow'},'Today'),
    h('div',{class:'cal-day'},String(td)),
    h('div',{class:'cal-dow'},CAL_D[now.getDay()]),
    h('div',{class:'cal-my'},`${CAL_M[tm]} ${ty}`),
    h('span',{class:'pill amber'},icon('flame'),`${sk} day${sk===1?'':'s'} streak`));
  const studiedSet=new Set(P.days);
  const days=[-3,-2,-1,0,1,2,3].map(o=>{
    const dt=new Date(ty,tm,td+o),y=dt.getFullYear(),m=dt.getMonth(),d=dt.getDate();
    const on=studiedSet.has(Math.floor(Date.UTC(y,m,d)/DAY)),isT=o===0;
    return h('span',{class:'cal-d'+(on?' cal-don':'')+(isT?' cal-dnow':'')+(o>0?' cal-dfut':''),role:'listitem','aria-label':`${CAL_D[dt.getDay()]} ${d} ${CAL_M[m]} ${y}`+(isT?', today':'')+(on?', studied':''),'aria-current':isT?'date':null},
      h('small',null,CAL_W[dt.getDay()]),h('b',null,String(d)));
  });
  const full=h('div',{class:'cal-full',id:'calFull',hidden:!CALX},side,
    h('div',{class:'cal-main'},
      h('div',{class:'cal-h'},h('div',{class:'cal-ttl'},title,yr),h('div',{class:'cal-nav'},todayB,prevB,nextB)),
      h('div',{class:'cal-wd','aria-hidden':'true'},CAL_W.map(w=>h('span',null,w))),
      grid,
      h('div',{class:'cal-f'},h('span',{class:'cal-leg'},h('i',{class:'cal-ks'}),'Studied',h('i',{class:'cal-kt'}),'Today'),sum)));
  const tg=h('button',{class:'cal-tg'+(CALX?' open':''),'aria-controls':'calFull','aria-expanded':String(CALX),'aria-label':CALX?'Collapse calendar':'Expand full calendar',onclick:()=>calSet(!CALX)},icon('chev'));
  const calSet=v=>{
    CALX=v;full.hidden=!CALX;tg.classList.toggle('open',CALX);sec.classList.toggle('calx',CALX);
    tg.setAttribute('aria-expanded',String(CALX));tg.setAttribute('aria-label',CALX?'Collapse calendar':'Expand full calendar');
  };
  CALSET=calSet;
  const sec=h('section',{class:'card cal'+(CALX?' calx':''),'aria-label':'Calendar'},
    h('div',{class:'cal-strip'},h('div',{class:'cal-days',role:'list','aria-label':'Last 3 days, today and next 3 days'},days),tg),
    full);
  paint();return sec;
}
/* ---------- study time: clock, stats and exit prompt ---------- */
const TM={start:Date.now(),sess:{l:0,p:0,f:0,q:0},last:Date.now(),tick:Date.now(),dirty:0,ask:null,exiting:false,guard:false,stat:null};
try{const _r=JSON.parse(sessionStorage.getItem('iq.sess')||'null');if(_r&&_r.sess&&_r.start){TM.start=_r.start;Object.assign(TM.sess,_r.sess);}}catch(e){}
const tmKeepSess=()=>{try{sessionStorage.setItem('iq.sess',JSON.stringify({start:TM.start,sess:TM.sess}));}catch(e){}};
const TM_CAT=[
  {k:'l',name:'Learning',sub:'Study cards',ic:'book',col:'var(--brand)'},
  {k:'p',name:'Practicing',sub:'Fill the gaps, closest meaning, reviews',ic:'pen',col:'var(--act)'},
  {k:'f',name:'Flash cards',sub:'Flip and recall',ic:'layers',col:'var(--amber)'},
  {k:'q',name:'Quiz',sub:'Match tables and weekly review',ic:'grid',col:'#8B5CF6'}];
const pad2=n=>String(n).padStart(2,'0');
const tmKey=d=>`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
const tmZero=()=>({l:0,p:0,f:0,q:0});
const tmRec=k=>{const T=P.time||(P.time={});return T[k]||(T[k]=tmZero());};
const tmDay=k=>{const r=(P.time||{})[k];return r?{l:r.l||0,p:r.p||0,f:r.f||0,q:r.q||0}:tmZero();};
const tmSum=a=>a.reduce((x,y)=>({l:x.l+y.l,p:x.p+y.p,f:x.f+y.f,q:x.q+y.q}),tmZero());
const tmTot=r=>r.l+r.p+r.f+r.q;
const tmMonth=(y,m)=>tmSum(Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>tmDay(tmKey(new Date(y,m,i+1)))));
const tmWkStart=d=>{const x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x;};
const tmWeek=d=>{const a=tmWkStart(d);return tmSum(Array.from({length:7},(_,i)=>{const x=new Date(a);x.setDate(a.getDate()+i);return tmDay(tmKey(x));}));};
const tmYear=y=>tmSum(Array.from({length:12},(_,m)=>tmMonth(y,m)));
function tmFmt(sec){
  sec=Math.round(sec);if(sec<60)return sec+' sec';
  const m=Math.floor(sec/60);if(m<60)return m+' min';
  const hr=Math.floor(m/60),mm=m%60;return hr+' h'+(mm?' '+pad2(mm)+' min':'');
}
function tmShort(sec){
  const m=Math.floor(sec/60);if(m<60)return m+'m';
  return Math.floor(m/60)+'h '+pad2(m%60)+'m';
}
const tmClock=d=>`${d.getHours()%12||12}:${pad2(d.getMinutes())} ${d.getHours()<12?'AM':'PM'}`;
const tmSess=()=>tmTot(TM.sess);
function tmCat(){
  const sc=S.screen;
  if(sc==='study')return 'l';
  if(sc==='flash'||sc==='bflash')return 'f';
  if(sc==='practice')return 'p';
  if(sc==='quiz'||sc==='exam'||sc==='breview')return 'q';
  if(sc==='blesson'){try{return S.bst<BD[S.bw-1].days[S.bd-1].words.length+2?'l':'p';}catch(e){return 'l';}}
  return null;
}
function tmSave(){tmKeepSess();if(!TM.dirty)return;TM.dirty=0;try{store.set('shobdo.v3',plainOf(P));}catch(e){}}
function tmTick(){
  const now=Date.now(),dt=Math.min(2,(now-TM.tick)/1000);TM.tick=now;if(TM.ask)TM.last=now;
  clockPaint();
  if(document.visibilityState!=='visible'||TM.ask||now-TM.last>12e4)return;
  const c=tmCat();if(!c)return;
  tmRec(tmKey(new Date(now)))[c]+=dt;TM.sess[c]+=dt;
  if(++TM.dirty>=15)tmSave();
}

/* the clock card, shown beside the calendar line */
const CLK={};
function clockPaint(){
  if(!CLK.hh||!CLK.hh.isConnected)return;
  const d=new Date(),H=d.getHours();
  CLK.hh.textContent=String(H%12||12);CLK.mm.textContent=pad2(d.getMinutes());
  CLK.ss.textContent=pad2(d.getSeconds());CLK.ap.textContent=H<12?'AM':'PM';
}
const tmSvg=(inner,cls)=>h('span',{html:`<svg class="${cls||'i'}" viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`,style:'display:inline-flex'});
const TM_CLOCK_IC='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
function clockCard(){
  CLK.hh=h('span');CLK.mm=h('span');CLK.ss=h('span',{class:'clk-ss'});CLK.ap=h('span',{class:'clk-ap'});CLK.td=h('span',{class:'clk-td'},'Tap for stats');
  const el=h('button',{class:'card clk','aria-label':'Time spent learning. Open statistics',title:'Time spent learning',onclick:()=>tmOpen()},
    h('span',{class:'clk-row'},h('b',{class:'clk-t'},CLK.hh,h('i',{class:'clk-c'},':'),CLK.mm),h('span',{class:'clk-sa'},CLK.ap,CLK.ss)),
    CLK.td);
  clockPaint();return h('div',{class:'clkcol'},el);
}
function calRow(){return h('div',{class:'calwrap'},h('div',{class:'iqra-ar notranslate',lang:'ar',dir:'rtl',translate:'no'},'\u0627\u0642\u0631\u0623 \u0628\u0627\u0633\u0645 \u0631\u0628\u0643 \u0627\u0644\u0630\u064a \u062e\u0644\u0642'),h('div',{class:'calrow'},calendar(),clockCard()),window.IQR?null:h('div',{class:'mktk rvtk','data-ph':'1','aria-hidden':'true'}));}
/* home strip: one verse at a time, each part slides in from the left and out to the right */
const TK={box:null,last:null,run:false,fresh:true};
const tkSurah=k=>String(k.r).split('\u00b7')[0];
function tkSpread(dk){
  for(let i=1;i<dk.length;i++){
    if(tkSurah(keyItem(dk[i]))!==tkSurah(keyItem(dk[i-1])))continue;
    for(let j=i+1;j<dk.length;j++){
      if(tkSurah(keyItem(dk[j]))!==tkSurah(keyItem(dk[i-1]))&&(j+1>=dk.length||tkSurah(keyItem(dk[i]))!==tkSurah(keyItem(dk[j+1])))){[dk[i],dk[j]]=[dk[j],dk[i]];break;}
    }
  }
  return dk;
}
function tkPeek(){
  let d=TK.fresh?null:store.get('iqra.tick');TK.fresh=false;d=d||{};
  if(!keyOk(d)){
    const nd=keyDeck();
    d={deck:nd.m?nd.deck:tkSpread(nd.deck),i:0,m:nd.m,n:POOL.length};store.set('iqra.tick',d);
  }
  return keyItem(d.deck[d.i]);
}
function tkAdvance(){const d=store.get('iqra.tick');if(d&&Array.isArray(d.deck)){d.i++;store.set('iqra.tick',d);}}
function tkStage(c,t,mx,box){
  const el=h('div',{class:'mktl '+c},h('span',c==='ar'?{lang:'ar',dir:'rtl'}:null,t));
  box.replaceChildren(el);
  const sp=el.firstChild;let f=mx*.75;sp.style.fontSize=f+'px';
  while(f>8&&sp.offsetHeight>box.clientHeight-4){f-=.5;sp.style.fontSize=f+'px';}
  return el;
}
function mkTicker(){
  const box=h('div',{class:'mktk mkai',role:'button',tabindex:'0','aria-label':'Islamic motivation bar. Tap for details',onclick:()=>tkTap(),onkeydown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tkTap();}}});
  TK.box=box;box.classList.toggle('fri',isFri());
  tkAttach(0);tkGuard(box);
  return box;
}
/* safety net: if the animated bar has not drawn anything after 5 s, show the current verse / quote as plain text instead of an empty card */
function tkGuard(b){setTimeout(()=>{try{if(!b.isConnected||b.querySelector('.axln'))return;const k=tkPeek();if(!k)return;const t=k.q?String(k.e):String(k.e)+' \u2014 '+String(k.r||'').split('\u00b7')[0].replace(/^[\u2014\s]+/,'').trim();tkStage('en',t,16,b);}catch(e){}},5000);}
/* the bar is driven by the Islamic AI engine (script #iq-islamic-ai): it hands over the app's own verses, quotes and Jumma lines through these hooks */
const TKH={peek:()=>tkPeek(),advance:()=>tkAdvance(),isFri:()=>isFri(),open:k=>showKey(k),cur:k=>{TK.cur=k;}};
function tkAttach(n){
  const b=TK.box;if(!b||!b.isConnected&&n>0)return;
  if(window.IQAI){window.IQAI.attach(b,TKH);return;}
  if(n<150)setTimeout(()=>{if(TK.box===b)tkAttach(n+1);},80);
}
function tkTap(){if(window.IQAI&&window.IQAI.tap())return;showKey(TK.cur||tkPeek());}
async function tkRun(){}

/* statistics sheet: daily, weekly, monthly, yearly */
function tmClose(){if(TM.stat){TM.stat.el.remove();TM.stat=null;}}
function tmOpen(){
  tmClose();tmSave();tmPush();
  const st={tab:'d',date:new Date()};st.date.setHours(12,0,0,0);
  const body=h('div',{class:'tm-body'});
  const tabs=h('div',{class:'tm-tabs',role:'tablist'},[['d','Daily'],['w','Weekly'],['m','Monthly'],['y','Yearly']].map(([k,l])=>h('button',{role:'tab',class:'tm-tab','data-k':k,onclick:()=>{st.tab=k;paint();}},l)));
  const per=h('b',{class:'tm-per'});
  const prev=h('button',{class:'tm-nav','aria-label':'Previous',onclick:()=>move(-1)},icon('left'));
  const next=h('button',{class:'tm-nav','aria-label':'Next',onclick:()=>move(1)},icon('right'));
  const move=n=>{
    const d=new Date(st.date);
    if(st.tab==='d')d.setDate(d.getDate()+n);else if(st.tab==='w')d.setDate(d.getDate()+7*n);else if(st.tab==='m'){d.setDate(1);d.setMonth(d.getMonth()+n);}else{d.setDate(1);d.setFullYear(d.getFullYear()+n);}
    st.date=d;paint();
  };
  function paint(){
    const t=new Date();t.setHours(12,0,0,0);
    const d=st.date,y=d.getFullYear(),m=d.getMonth();
    tabs.querySelectorAll('.tm-tab').forEach(b=>{const on=b.dataset.k===st.tab;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on));});
    let tot,label,sub,bars,atEnd,activeDays=0;
    if(st.tab==='d'){
      tot=tmDay(tmKey(d));
      const same=tmKey(d)===tmKey(t);
      label=same?'Today':d.toLocaleDateString('en-GB',{weekday:'long'});
      sub=`${d.getDate()} ${CAL_M[m]} ${y}`;
      bars=Array.from({length:7},(_,i)=>{const x=new Date(d);x.setDate(d.getDate()-6+i);return{r:tmDay(tmKey(x)),lab:CAL_W[x.getDay()],sel:i===6,go:()=>{st.date=x;paint();}};});
      atEnd=tmKey(d)>=tmKey(t);
    }else if(st.tab==='w'){
      const a=tmWkStart(d),e=new Date(a);e.setDate(a.getDate()+6);
      tot=tmWeek(d);
      label=tmKey(tmWkStart(t))===tmKey(a)?'This week':'Week of '+a.getDate()+' '+CAL_M[a.getMonth()];
      bars=Array.from({length:7},(_,i)=>{const x=new Date(a);x.setDate(a.getDate()+i);const r=tmDay(tmKey(x));if(tmTot(r)>0)activeDays++;return{r,lab:CAL_W[x.getDay()],sel:tmKey(x)===tmKey(t),go:()=>{st.date=x;st.tab='d';paint();}};});
      sub=(activeDays?`${activeDays} active day${activeDays===1?'':'s'} · avg ${tmFmt(tmTot(tot)/activeDays)} a day`:'No study days yet')+` · ${a.getDate()} ${CAL_M[a.getMonth()]} – ${e.getDate()} ${CAL_M[e.getMonth()]}`;
      atEnd=tmKey(a)>=tmKey(tmWkStart(t));
    }else if(st.tab==='m'){
      tot=tmMonth(y,m);label=`${CAL_M[m]} ${y}`;
      const n=new Date(y,m+1,0).getDate();
      bars=Array.from({length:n},(_,i)=>{const x=new Date(y,m,i+1),r=tmDay(tmKey(x));if(tmTot(r)>0)activeDays++;return{r,lab:[1,5,10,15,20,25,n].includes(i+1)?String(i+1):'',sel:false,go:()=>{st.date=x;st.tab='d';paint();}};});
      sub=activeDays?`${activeDays} active day${activeDays===1?'':'s'} · avg ${tmFmt(tmTot(tot)/activeDays)} a day`:'No study days yet';
      atEnd=y===t.getFullYear()&&m>=t.getMonth()||y>t.getFullYear();
    }else{
      tot=tmYear(y);label=String(y);
      bars=Array.from({length:12},(_,i)=>{const r=tmMonth(y,i);if(tmTot(r)>0)activeDays++;return{r,lab:CAL_M[i][0],sel:false,go:()=>{st.date=new Date(y,i,1,12);st.tab='m';paint();}};});
      sub=activeDays?`${activeDays} active month${activeDays===1?'':'s'} · avg ${tmFmt(tmTot(tot)/activeDays)} a month`:'No study months yet';
      atEnd=y>=t.getFullYear();
    }
    per.textContent=label;next.disabled=atEnd;
    const total=tmTot(tot),mx=Math.max(1,...bars.map(b=>tmTot(b.r)));
    const chart=h('div',{class:'tm-chart',role:'img','aria-label':'Study time chart'},bars.map(b=>{
      const v=tmTot(b.r),ht=v>0?Math.max(4,v/mx*100):0;
      return h('button',{class:'tm-col'+(b.sel?' sel':''),title:v?tmFmt(v):'No study time','aria-label':`${b.lab||''} ${v?tmFmt(v):'none'}`,onclick:b.go},
        h('span',{class:'tm-stack'},h('span',{class:'tm-fill',style:`height:${ht}%`},['q','f','p','l'].filter(k=>b.r[k]>0).map(k=>h('i',{style:`flex:${b.r[k]} 1 0;background:${TM_CAT.find(c=>c.k===k).col}`})))),
        h('small',null,b.lab));
    }));
    const rows=TM_CAT.map(c=>{const v=tot[c.k],pc=total?Math.round(v/total*100):0;
      return h('div',{class:'tm-row'},
        h('span',{class:'tm-ic',style:`--c:${c.col}`},icon(c.ic)),
        h('div',{class:'tm-rt'},h('div',{class:'tm-rl'},h('b',null,c.name),h('span',null,v>0?tmFmt(v):'0 min')),
          h('div',{class:'tm-meter'},h('i',{style:`width:${pc}%;background:${c.col}`})),h('small',null,c.sub+(total?` · ${pc}%`:''))));});
    const sess=tmSess();
    body.replaceChildren(
      h('div',{class:'tm-hero'},h('span',{class:'tm-big'},total>0?tmFmt(total):'0 min'),h('span',{class:'tm-sub'},st.tab==='d'?(total>0?'learning time':'No learning time recorded'):sub)),
      chart,...rows,
      h('div',{class:'tm-sess'},tmSvg(TM_CLOCK_IC),h('div',null,h('b',null,'This session'),h('span',null,`Opened ${tmClock(new Date(TM.start))} · ${sess>=1?tmFmt(sess)+' of learning':'no learning yet'}`))));
  }
  const card=h('div',{class:'tmc',role:'dialog','aria-modal':'true','aria-label':'Study time statistics'},
    h('div',{class:'tm-h'},h('div',null,h('span',{class:'eyebrow'},'Study time'),h('h3',null,'How long you have learned')),
      h('button',{class:'wpx','aria-label':'Close',onclick:tmClose},icon('x'))),
    tabs,h('div',{class:'tm-pn'},prev,per,next),body);
  const el=h('div',{class:'wpv',onclick:e=>{if(e.target===el)tmClose();}},card);
  TM.stat={el};document.body.append(el);paint();
  const cb=card.querySelector('.wpx');if(cb)cb.focus({preventScroll:true});
}

/* exit prompt: asks before the app closes, with the time spent */
function tmAskExit(){
  if(TM.ask)return;tmClose();tmSave();
  const now=new Date(),sess=tmSess(),today=tmTot(tmDay(tmKey(now))),sk=streak(),mins=sess/60;
  const head=sess<60?'Heading out already?':mins<10?'Leaving so soon?':mins<30?'Nice session. Leaving now?':'Great focus. Ready to leave?';
  const line=sess<60?'You have not started learning yet this session. Even five minutes keeps your streak alive.'
    :mins<10?'A short session still moves words toward long-term memory.'
    :mins<30?'Solid work. Spaced review will bring these words back at the right time.'
    :'You earned a break. Your words will be waiting for you.';
  const chips=TM_CAT.filter(c=>TM.sess[c.k]>=1).map(c=>h('span',{class:'tm-chip',style:`--c:${c.col}`},h('i'),`${c.name} ${tmFmt(TM.sess[c.k])}`));
  const mk=nextKey();
  const keep=h('button',{class:'btn primary',onclick:()=>{closeAsk();tmPush();}},icon('book'),'Keep learning');
  const out=h('button',{class:'btn',onclick:tmDoExit},'Exit app');
  const card=h('div',{class:'tmc tm-exit',role:'alertdialog','aria-modal':'true','aria-label':'Leave the app?'},
    h('span',{class:'tm-eico'},tmSvg(TM_CLOCK_IC)),
    h('h3',null,head),
    h('p',{class:'tm-spent'},sess>=60?['You have spent ',h('b',null,tmFmt(sess)),' learning vocabulary this session.']:['You have spent ',h('b',null,'under a minute'),' learning vocabulary this session.']),
    today>=30?h('p',{class:'tm-today'},`${tmFmt(today)} today${sk?` · ${sk} day streak`:''}`):null,
    chips.length?h('div',{class:'tm-chips'},chips):null,
    h('p',{class:'tm-line'},line),
    h('div',{class:'mkmini',style:`--h:${mk.h}`},mkMiniKids(mk)),
    h('div',{class:'tm-times'},
      h('div',null,h('small',null,'App opened'),h('b',null,tmClock(new Date(TM.start)))),
      h('span',{class:'tm-arrow','aria-hidden':'true'},icon('right')),
      h('div',null,h('small',null,'Exit time'),h('b',null,tmClock(now)))),
    h('div',{class:'tm-act'},keep,out));
  const el=h('div',{class:'wpv',onclick:e=>{if(e.target===el){closeAsk();tmPush();}}},card);
  function closeAsk(){el.remove();TM.ask=null;TM.tick=TM.last=Date.now();}
  TM.ask={el};document.body.append(el);keep.focus({preventScroll:true});
}
function tmPush(){try{history.pushState({iq:1},'');TM.depth=(TM.depth||0)+1;}catch(e){}}
function tmDoExit(){
  TM.exiting=true;tmSave();
  const _n=(TM.depth||0)+1;TM.depth=0;
  try{history.go(-_n);}catch(e){}
  setTimeout(()=>{try{window.close();}catch(e){}},200);
  setTimeout(()=>{if(TM.ask){TM.ask.el.remove();TM.ask=null;}TM.exiting=false;tmPush();},900);
}
function tmInit(){
  setInterval(tmTick,1000);
  ['pointerdown','keydown','touchstart','scroll','wheel'].forEach(ev=>addEventListener(ev,()=>{TM.last=Date.now();},{capture:true,passive:true}));
  ['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>{if(!TM.depth&&!TM.ask&&!TM.exiting)tmPush();},{capture:true,passive:true}));
  addEventListener('popstate',()=>{
    if(TM.exiting)return;
    TM.depth=Math.max(0,(TM.depth||0)-1);
    if(TM.ask)return;
    if(TM.stat){tmClose();return;}
    if(document.documentElement.classList.contains('gra-open'))return; /* engine pages step back by themselves */
    if(window.__iqTour&&window.__iqTour()){tmPush();return;} /* open app tour closes first */
    if(S.panel){S.panel=false;render();return;}
    if(S.screen!=='home'){go(backTarget()||'folder',null,true);return;}
    tmAskExit();
  });
  addEventListener('beforeunload',e=>{tmSave();if(!TM.exiting&&tmSess()>=60){e.preventDefault();e.returnValue='';}});
  addEventListener('pagehide',tmSave);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')tmSave();else TM.tick=Date.now();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(TM.stat)tmClose();}});
}
tmInit();
function home(){
  const due=dueIds(),sk=streak(),lv=level(),into=P.xp%250;
  return h('main',{class:'wrap'},
    calRow(),
    h('section',{class:'hero hero-home'},
      h('div',{class:'hero-copy'},
        h('span',{class:'eyebrow'},'IQRA VOCAB \u00b7 LEARN WITH PASSION')),
      h('div',{class:'card today'},
        h('div',{class:'toprow'},goalRing(todayN(),P.goal,84),
          h('div',{class:'stack',style:'gap:8px;min-width:0'},
            h('div',{style:'font:700 1.25rem/1.2 var(--f-display)'},todayN()>=P.goal?'Goal reached':`${P.goal-todayN()} word${P.goal-todayN()===1?'':'s'} to go`),
            h('div',{class:'chiprow'},
              h('span',{class:'pill amber'},icon('flame'),`${sk} day${sk===1?'':'s'}`),
              h('span',{class:'pill brand',title:`${into}/250 XP`},icon('bolt'),`Level ${lv}`)))),
        h('div',{class:'due'},
          h('div',{title:FOLDERS[CUR].name},h('b',null,String(due.length)),h('span',null,' due \u00b7 '+FOLDERS[CUR].name)),
          h('button',{class:'btn primary',disabled:!due.length,onclick:()=>startReview()},'Start review')))),
    mkTicker(),
    h('div',{class:'sec-title hsec'},h('h2',null,'Your vocabulary books'),h('span',{class:'eyebrow fhint'},FEDIT?'drag to rearrange':'tap a folder to open it'),h('button',{class:'fdone',type:'button',hidden:!FEDIT,onclick:()=>setFEdit(false)},'Done')),
    h('div',{class:'folders'+(FEDIT?' editing':'')},folderOrder().map(k=>folderCard(FOLDERS[k],k))));
}

/* ---------- folder (sets and practices live here) ---------- */
function randomTables0(){
  /*rex-hook*/if(false&&(FOLDERS[CUR]||{}).id==='iba-q-bank'&&window.IQREX){
    const rxOpen=S.rxOpen||(S.rxOpen={});
    const rxPb=(tp,txt)=>h('button',{class:'btn primary rex-pb',type:'button',onclick:()=>IQREX.open(tp)},txt);
    const rxSub=(key,label,btns)=>{
      const on=!!rxOpen[key];
      const sb=h('div',{class:'mtbox'+(on?' open':'')},h('div',{class:'mtinner'},h('div',{class:'row rex-sub',style:'flex-wrap:nowrap;gap:8px'},btns)));
      sb.inert=!on;
      const st=h('button',{class:'mttog'+(on?' on':''),type:'button','aria-expanded':String(on),onclick:()=>{rxOpen[key]=!rxOpen[key];sb.classList.toggle('open',rxOpen[key]);sb.inert=!rxOpen[key];st.setAttribute('aria-expanded',String(rxOpen[key]));st.classList.toggle('on',rxOpen[key]);}},
        icon('book'),label,h('span',{class:'mtchev'},icon('chev')));
      return h('section',{class:'mtwrap rex-subwrap'},st,sb);};
    const box=h('div',{class:'mtbox'+(S.mtOpen?' open':'')},h('div',{class:'mtinner'},h('div',{class:'mtpanel'},
      rxSub('iba','IBA Based Ques.',[rxPb('ant','Practice Antonym'),rxPb('syn','Practice Synonym')]),
      rxSub('uni','Uni. Ad. Ques.',[rxPb('uni','Practice Questions')]),
      rxSub('job','Other Job Ques.',[rxPb('job','Practice Questions')]))));
    box.inert=!S.mtOpen;
    const t=h('button',{class:'mttog'+(S.mtOpen?' on':''),'aria-expanded':String(!!S.mtOpen),onclick:()=>{S.mtOpen=!S.mtOpen;box.classList.toggle('open',S.mtOpen);box.inert=!S.mtOpen;t.setAttribute('aria-expanded',String(S.mtOpen));t.classList.toggle('on',S.mtOpen);}},
      icon('book'),'Real Exam Ques.',h('span',{class:'mtchev'},icon('chev')));
    return h('section',{class:'mtwrap'},t,box);
  }/*rex-hook-end*/
  const box=h('div',{class:'mtbox'+(S.mtOpen?' open':'')},h('div',{class:'mtinner'},h('div',{class:'mtpanel'},
    h('p',null,QZ.length?`All ${QZ.length} Quick Quiz tables, mixed across every set. Each set also has its own tables made from its words only.`:'Tables made from the words of each set. Open a set to pick its tables, or try a random one from any set.'),
    h('div',{class:'row'},
      h('button',{class:'btn primary',onclick:()=>QZ.length?startQuiz(QZ[Math.floor(Math.random()*QZ.length)].n,'quizlist'):greRandomTable()},icon('mix'),'Random table'),
      QZ.length?h('button',{class:'btn',onclick:()=>go('quizlist')},icon('grid'),`All ${QZ.length} tables`):null))));
  box.inert=!S.mtOpen;
  const t=h('button',{class:'mttog'+(S.mtOpen?' on':''),'aria-expanded':String(!!S.mtOpen),onclick:()=>{S.mtOpen=!S.mtOpen;box.classList.toggle('open',S.mtOpen);box.inert=!S.mtOpen;t.setAttribute('aria-expanded',String(S.mtOpen));t.classList.toggle('on',S.mtOpen);}},
    icon('grid'),'Table matching',h('span',{class:'mtchev'},icon('chev')));
  return h('section',{class:'mtwrap'},t,box);
}
/* ===================== QUIZ (timed exam) ===================== */
ICON.bulb='<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 11.7c.6.5 1 1.3 1 2.1V17h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>';
ICON.hint='<path d="M9.2 16.5c0-1.2-.6-2-1.4-3a5.9 5.9 0 1 1 8.4 0c-.8 1-1.4 1.8-1.4 3zM9.6 19.2h4.8M10.6 21.8h2.8M10.4 9.4l1.6 2.3 1.6-2.3M12 11.7v4.8M12 .7v1.2M4.3 4.3l.9.9M19.7 4.3l-.9.9M2 10h1.2M20.8 10H22"/>';
ICON.clock='<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>';
const EXK='shobdo.examcfg',EXH='shobdo.exams';
const EXT={gap:'Fill in the blank',mean:'Closest meaning',syn:'Closest word',ant:'Antonym',dw:'Meaning to word',bw:'Bangla to word',wb:'Word to Bangla',db:'Definition to Bangla',bd:'Bangla to meaning',sm:'Meaning in context',rep:'Replace the word',opp:'Opposite in context',spell:'Spelling'};
/* extra question forms used by the Master exam: stem field (s) -> option field (o); w = word, d = English meaning, b = Bengali meaning, m = sentence with the word marked */
const MQT={dw:{s:'d',o:'w',p:'Which word matches this meaning?'},bw:{s:'b',o:'w',p:'Which word has this Bengali meaning?'},wb:{s:'w',o:'b',p:'Which Bengali meaning matches this word?'},db:{s:'d',o:'b',p:'Which Bengali meaning matches this definition?'},bd:{s:'b',o:'d',p:'Which meaning matches this Bengali?'},sm:{s:'m',o:'d',p:'What does the highlighted word mean in this sentence?'},rep:{s:'m',o:'w',p:'Which word can best replace the highlighted word in this sentence?'},opp:{s:'m',o:'w',p:'Which word is opposite in meaning to the highlighted word?'}};
Object.assign(EXT,{dw:'Word from meaning',bw:'Word from Bengali',wb:'Bengali meaning',db:'Meaning in Bengali',bd:'Bengali to meaning',sm:'Meaning in context',rep:'Replace the word',opp:'Opposite in context'});
const mqF=(w,k)=>k==='d'?w.d:k==='b'?w.b:lc(w);
function mqStem(q,w,sm){
  const k=MQT[q.type].s;
  if(k==='w')return sm?h('div',null,h('div',{class:'row',style:'gap:8px'},h('b',{class:'exword sm'},lc(w)),(w.p?h('span',{class:'pron'},`/ ${w.p} /`):null))):
    h('div',null,h('div',{class:'row',style:'margin-bottom:8px'},(w.t?h('span',{class:'pill brand'},POS[w.t]||w.t):null),h('button',{class:'say',onclick:()=>speak(w),'aria-label':'Hear the word'},icon('say'),'Listen')),h('div',{class:'exword'},lc(w)),(w.p?h('div',{class:'pron'},`/ ${w.p} /`):null));
  const c='exsent'+(sm?' sm':'');
  if(k==='m')return h('p',{class:c},segNodes(w.x[q.ex].s,'mark'));
  return h('p',{class:c+(k==='b'?' bn':'')},mqF(w,k));
}
function mqOpt(q,o){const k=MQT[q.type].o;return k==='w'?h('span',{class:'t'},h('b',{class:'cw'},lc(o))):h('span',{class:'t'+(k==='b'?' bn':'')},mqF(o,k));}
const mqTxt=(q,id)=>mqF(W[id],MQT[q.type].o);
function mqHint(q,w){
  const m=MQT[q.type],rest=['b','d'].find(k=>k!==m.s&&k!==m.o),ex=w.x.find(x=>x.n>0&&!x.l&&x.s.filter(g=>g[0]==='h').length===1),pos=w.t?`${POS[w.t]||w.t} · `:'';
  if(rest==='b')return h('span',null,h('b',null,pos),h('mark',{class:'bn'},bn1(w)||'—'));
  if(rest==='d')return h('span',null,h('b',null,pos),h('mark',null,w.d));
  if(ex&&m.s!=='m')return h('span',null,h('b',null,'In a sentence: '),segNodes(ex.s,'mark'));
  return h('span',null,h('b',null,pos),h('mark',null,lc(w)));
}
const PACE={relaxed:{n:'Relaxed',w:40,g:60},standard:{n:'Standard',w:30,g:45},fast:{n:'Fast',w:20,g:30}};
let EX=null,EX_ID=0;
const relNum=(i,k)=>((REL[i]||{})[k]||[]).filter(x=>typeof x==='number'&&W[x]);
const bn1=w=>(w.b||'').split(';')[0].trim();
const hintAtOf=lim=>lim/3;
function lkdSet(x){try{return !!IQC.lockedSet(CUR,x);}catch(e){return false;}}   /* a locked set / week is never part of a quiz */
function exCfg(){
  const raw=store.get(EXK),c=raw||{};
  let sets=(Array.isArray(c.sets)?c.sets:[]).filter(x=>Number.isInteger(x)&&x>=0&&x<SETN&&!lkdSet(x));
  if(!raw&&!sets.length) sets=[0];
  const n=parseInt(c.n,10);
  return{sets,n:n>0?n:20,pace:PACE[c.pace]?c.pace:'standard',types:Object.assign({gap:true,mean:true,syn:true,ant:true,dw:true,bw:true,wb:true,sm:true,rep:true,opp:true,db:true,bd:true},c.types||{})};
}
const exSent=w=>w.x.map((x,i)=>i).filter(i=>{const x=w.x[i];return x.n>0&&!x.l&&x.s.filter(g=>g[0]==='h').length===1});
function exPairs(w,k){const out=[];relNum(w.i,k).forEach(a=>{if(!W[a]||a===w.i)return;exSent(w).forEach(e=>{if(!window.iqPairOk||iqPairOk(w,W[a],w.x[e]))out.push({a,e})})});return out}
const exRel=(w,k)=>relNum(w.i,k).filter(a=>W[a]&&(!window.iqPairOk||iqPairOk(w,W[a])));
function exAvail(w,T){
  const a=[];
  if(T.gap&&w.x.some(x=>x.n>0&&!x.l&&x.s.filter(g=>g[0]==='h').length===1)) a.push('gap');
  if(T.mean) a.push('mean');
  if(T.syn&&exRel(w,'s').length) a.push('syn');
  if(T.ant&&exRel(w,'a').length) a.push('ant');
  if(T.dw&&w.d) a.push('dw');
  if(w.b){if(T.bw) a.push('bw');if(T.wb) a.push('wb');}
  if(w.d&&w.b){if(T.db) a.push('db');if(T.bd) a.push('bd');}
  if(T.sm&&exSent(w).length) a.push('sm');
  if(T.rep&&exPairs(w,'s').length) a.push('rep');
  if(T.opp&&exPairs(w,'a').length) a.push('opp');
  return a;
}
function exEligible(cfg){
  const seen=new Set();
  return cfg.sets.flatMap(s=>setWords(s)).filter(w=>!seen.has(w.i)&&seen.add(w.i)&&exAvail(w,cfg.types).length);
}
function exDistract(stem,ans,n,trap){
  const out=[];
  if(trap){const t=shuffle(relNum(stem.i,'s').filter(i=>i!==ans.i))[0];if(t!=null)out.push(W[t]);}
  const bad=new Set([stem.i,ans.i].concat(relNum(stem.i,'s'),relNum(stem.i,'a')));
  const ok=x=>{
    if(bad.has(x.i)||x.t!==ans.t)return false;
    if(lc(x).slice(0,5)===lc(stem).slice(0,5)||lc(x).slice(0,5)===lc(ans).slice(0,5))return false;
    const rs=relNum(x.i,'s').concat(relNum(x.i,'a'));
    if(rs.includes(stem.i)||rs.includes(ans.i))return false;
    return simDef(stem.d,x.d)<.5&&simDef(ans.d,x.d)<.5;
  };
  return out.concat(shuffle(W.filter(ok)).slice(0,n-out.length));
}
window.iqForm=(function(){
var IRR={},PL={criterion:'criteria',phenomenon:'phenomena',analysis:'analyses',thesis:'theses',crisis:'crises',hypothesis:'hypotheses',simulacrum:'simulacra',stimulus:'stimuli',minutia:'minutiae',soliloquy:'soliloquies'};
'run ran run,begin began begun,sing sang sung,ring rang rung,drink drank drunk,swim swam swum,give gave given,take took taken,forsake forsook forsaken,write wrote written,drive drove driven,ride rode ridden,rise rose risen,speak spoke spoken,break broke broken,choose chose chosen,freeze froze frozen,steal stole stolen,wear wore worn,tear tore torn,bear bore borne,swear swore sworn,know knew known,grow grew grown,throw threw thrown,blow blew blown,fly flew flown,draw drew drawn,see saw seen,go went gone,eat ate eaten,fall fell fallen,hide hid hidden,bite bit bitten,get got got,forget forgot forgotten,keep kept kept,sleep slept slept,weep wept wept,creep crept crept,sweep swept swept,leave left left,feel felt felt,deal dealt dealt,mean meant meant,lose lost lost,hold held held,find found found,bind bound bound,grind ground ground,wind wound wound,stand stood stood,understand understood understood,withstand withstood withstood,bring brought brought,buy bought bought,think thought thought,seek sought sought,fight fought fought,catch caught caught,teach taught taught,sell sold sold,tell told told,say said said,pay paid paid,lay laid laid,make made made,build built built,send sent sent,spend spent spent,bend bent bent,lend lent lent,lead led led,feed fed fed,flee fled fled,bleed bled bled,breed bred bred,meet met met,sit sat sat,win won won,dig dug dug,cling clung clung,fling flung flung,sting stung stung,swing swung swung,strike struck struck,stick stuck stuck,hang hung hung,shine shone shone,cut cut cut,put put put,set set set,shut shut shut,hit hit hit,let let let,cast cast cast,cost cost cost,hurt hurt hurt,spread spread spread,shed shed shed,split split split,forgo forwent forgone,forego forewent foregone,gainsay gainsaid gainsaid,hew hewed hewn,strew strewed strewn,browbeat browbeat browbeaten,undertake undertook undertaken,overthrow overthrew overthrown'.split(',').forEach(function(r){var a=r.split(' ');IRR[a[0]]=[a[1],a[2]];});
var STRESS=/^(embed|abet|abhor|acquit|admit|allot|annul|aver|befit|begin|commit|compel|concur|confer|control|defer|demur|deter|emit|equip|excel|expel|impel|incur|infer|inter|occur|omit|outwit|patrol|permit|prefer|propel|rebel|rebut|recur|refer|regret|remit|repel|submit|transfer|transmit|upset)$/;
function dbl(b){return STRESS.test(b)||/^([^aeiou]*|[^aeiou]*qu)[aeiou][bdgklmnprtz]$/.test(b);}
function add(b,s){
 if(/\s/.test(b))return b;
 var ir=IRR[b];
 if(ir&&s==='ed')return ir[0];
 if(ir&&s==='en')return ir[1];
 if(s==='en')s='ed';
 if(s==='s')return PL[b]||(/(s|x|z|ch|sh)$/.test(b)?b+'es':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ies':b+'s');
 if(s==='ly')return /[^aeiou]y$/.test(b)?b.slice(0,-1)+'ily':/[^aeiou]le$/.test(b)?b.slice(0,-1)+'y':/ic$/.test(b)?b+'ally':b+'ly';
 if(s==='ing'&&/ie$/.test(b))return b.slice(0,-2)+'ying';
 if(s==='ed'&&/e$/.test(b))return b+'d';
 if(s==='ed'&&/[^aeiou]y$/.test(b))return b.slice(0,-1)+'ied';
 if(s==='ing'&&/[^eoy]e$/.test(b))return b.slice(0,-1)+s;
 if(/ic$/.test(b))return b+'k'+s;
 return dbl(b)?b+b.slice(-1)+s:b+s;
}
function fits(x,w){var h=(x&&x.s||[]).filter(function(g){return g[0]==='h'})[0];if(!h)return false;var f=String(h[1]||'').toLowerCase(),head=String(w.w||'').toLowerCase().split(' or ')[0];return f===head||['ing','ed','en','s','ly'].some(function(s){return add(head,s)===f||((s==='ing'||s==='ed')&&(f===head+s||f===head+head.slice(-1)+s));});}
/* a headword that is already inflected (reprimanded, enduring) is never inflected a second time */
function done(w,s){var v=s==='ed'||s==='en'||s==='ing';
 if(/^(embed|shred|bring|sting|cling|fling|spring|string|swing|sling|wring)$/.test(w))return false;
 return /^(ed|en|ing|s|ly)$/.test(s)&&(/[^e]ed$/.test(w)&&w.length>=5||/ing$/.test(w)&&w.length>=6&&s!=='ly'||v&&/([^siua]s|less|ness|ous|ive|ful|ress)$/.test(w)&&!/(press|dress)$/.test(w));}
var form=function(ex,ans,o){var lo=function(v){return String(v||'').toLowerCase()},h=(ex&&ex.s||[]).filter(function(g){return g[0]==='h'})[0],f=h?lo(h[1]):'',head=lo(ans.w).split(' or ')[0],w=lo(o.w);
if(!f||o.i===ans.i)return f||w;
if(o.t&&ans.t&&o.t!==ans.t)return w;
if(f===head)return w;
var S=['ing','ed','en','s','ly'];for(var i=0;i<S.length;i++){var s=S[i];if(add(head,s)===f||((s==='ing'||s==='ed')&&(f===head+s||f===head+head.slice(-1)+s)))return done(w,s)?w:add(w,s);}return w;};
form.fits=fits;
/* a sentence whose word can be rebuilt for every option is preferred, so the right answer does not stand out */
form.use=function(x,w){return fits(x,w)||!(w.x||[]).some(function(y){return y.n>0&&!y.l&&y.s.filter(function(g){return g[0]==='h'}).length===1&&fits(y,w);});};
return form;})();
function exQ(w,type,pc){
  const lim=type==='gap'?pc.g:pc.w;
  const q={wid:w.i,type,limit:lim,hintAt:hintAtOf(lim),sel:null,spent:0,hint:false,timedOut:false};
  if(/^(dw|bw|wb|sm|rep|opp|db|bd)$/.test(type)){
    const L=type==='rep'?exPairs(w,'s'):type==='opp'?exPairs(w,'a'):null,
      it=L?shuffle(L)[0]:type==='sm'?{e:shuffle(exSent(w))[0]}:{};
    const q2={wid:w.i,type,limit:lim,hintAt:hintAtOf(lim),sel:null,spent:0,hint:false,timedOut:false,ex:it.e};
    if(L){const ans=W[it.a];q2.ans=ans.i;q2.opts=shuffle([ans].concat(exDistract(w,ans,4,type==='opp').filter(x=>x.i!==w.i&&x.i!==ans.i))).map(x=>x.i);return q2}
    const k=MQT[type].o,n=k==='w'?4:3,diff=x=>k==='b'?x.b&&x.b!==w.b:k==='d'?x.d&&x.d!==w.d:true;
    let ds=distractors(w,n+6,true).filter(diff).slice(0,n);
    if(ds.length<n)ds=ds.concat(shuffle(W.filter(x=>x&&x.i!==w.i&&diff(x)&&!ds.includes(x))).slice(0,n-ds.length));
    q2.ans=w.i;q2.opts=shuffle([w].concat(ds)).map(x=>x.i);return q2;
  }
  if(type==='gap'){
    const cand=w.x.map((x,i)=>[x,i]).filter(([x])=>x.n>0&&!x.l&&x.s.filter(g=>g[0]==='h').length===1&&iqForm.use(x,w));
    q.ex=cand[Math.floor(Math.random()*cand.length)][1];
    q.ans=w.i;q.opts=shuffle([w].concat(distractors(w,4,true))).map(x=>x.i);
  }else if(type==='mean'){
    q.ans=w.i;q.opts=shuffle([w].concat(distractors(w,3,true))).map(x=>x.i);
  }else{
    const a=W[shuffle(exRel(w,type==='syn'?'s':'a'))[0]];
    q.ans=a.i;q.opts=shuffle([a].concat(exDistract(w,a,4,type==='ant'))).map(x=>x.i);
  }
  return q;
}
function exMisspell(word){
  const w=String(word).toLowerCase(),set=new Set(),V={a:'e',e:'a',i:'e',o:'a',u:'o'};
  for(let i=1;i<w.length;i++){const c=w[i],head=w.slice(0,i),tail=w.slice(i+1);
    if(V[c])set.add(head+V[c]+tail);
    else{set.add(head+c+c+tail);if(w[i-1]===c)set.add(head+tail);}
    if(i<w.length-1&&c!==w[i+1])set.add(head+w[i+1]+c+w.slice(i+2));}
  set.delete(w);return shuffle([...set]).slice(0,4);
}
function exAddSpell(out,pc){
  if(out.length<10)return out;
  const n=Math.min(2,Math.max(1,Math.round(out.length/40)));
  shuffle(out.map((q,i)=>i).filter(i=>/^[a-z]{5,}$/i.test(W[out[i].wid].w))).slice(0,n).forEach(i=>{
    const w=W[out[i].wid],right=String(w.w).toLowerCase(),sp=shuffle([right].concat(exMisspell(right)));
    out[i]={wid:w.i,type:'spell',limit:pc.w,hintAt:1e9,sel:null,spent:0,hint:false,timedOut:false,sp,ans:sp.indexOf(right),opts:sp.map((s,k)=>k)};});
  return out;
}
function exBuild(words,cfg){
  const T=cfg.types,types=T.gap&&T.mean&&T.syn&&T.ant?Object.assign({},T,{dw:1,bw:1,wb:1,sm:1,rep:1,opp:1}):T;
  const pc=PACE[cfg.pace],cnt={gap:0,mean:0,syn:0,ant:0,dw:0,bw:0,wb:0,sm:0,rep:0,opp:0,db:0,bd:0},out=[],used={};
  for(const w of words){
    let av=exAvail(w,types);if(!av.length)continue;
    const fresh=av.filter(k=>!(used[w.i]||{})[k]);if(fresh.length)av=fresh;
    const m=Math.min(...av.map(k=>cnt[k]));
    const type=shuffle(av.filter(k=>cnt[k]===m))[0];
    cnt[type]++;(used[w.i]=used[w.i]||{})[type]=1;out.push(exQ(w,type,pc));
  }
  return exAddSpell(out,pc);
}
/* ---------- V Flow exam style: only HOW the same quiz / mastery exam is shown (the classic screen or V Flow). Questions, timers, hints, scoring, results, reports and certificates are always the app's own. ---------- */
const EXSK='iqra.exstyle';
const exVfPref=()=>true;
const exVfOn=()=>exVfPref()&&!!(window.IQVFLOW&&window.IQVFLOW.exam);
function exStyleSeg(){return h('span',{hidden:true,'aria-hidden':'true',style:'display:none'});}
/* what the V Flow exam screen reads from, and calls into, the running exam */
const EXB={
  live:()=>!!(EX&&!EX.done),
  snap:()=>{
    const q=EX.qs[EX.pos],now=Date.now(),el=Math.max(0,(now-EX.qStart)/1000);
    let left=Math.max(0,q.limit-el);if(EX.master)left=Math.max(0,(EX.master.end-now)/1000);
    if(EX.tend)left=Math.max(0,(EX.tend-now)/1000);
    return{pos:EX.pos,n:EX.qs.length,el,left,total:!!EX.tend,master:!!(EX.master||EX.tend),clock:EX.master||EX.tend?IQC.clock(left):String(Math.ceil(left)),frac:q.limit?Math.max(0,Math.min(1,left/q.limit)):0,title:EX.master?`${EX.master.lbl||'Master'} \u00b7 ${EX.master.name}`:'Quiz'};
  },
  q:i=>EX&&EX.qs[i],
  sels:()=>EX.qs.map(q=>q.sel!=null),
  words:()=>{const seen=new Set(),out=[];EX.qs.forEach(q=>{if(!seen.has(q.wid)&&W[q.wid]){seen.add(q.wid);out.push(W[q.wid]);}});return out;},
  word:id=>W[id],
  pick:id=>exPick(id),
  hint:i=>{const q=EX.qs[i==null?EX.pos:i];if(q)q.hint=true;},
  hintNode:i=>exHintNode(EX.qs[i]),
  hold:()=>{if(EX&&!EX.done)EX.hold=true;},
  next:()=>exNext(false),
  quit:()=>exQuitNow(),
  classic:()=>{if(!EX||EX.done)return;EX.vf=false;EX.qStart=Date.now();EX.last=EX.qStart;render();}
};
function exRun(words,cfg){
  const qs=exBuild(shuffle(words),cfg);
  if(!qs.length){toast('Pick at least one set first.');return;}
  clearInterval(EX_ID);
  EX={cfg,qs,pos:0,done:false,refs:{},onlyWrong:false,last:Date.now(),qStart:Date.now(),vf:exVfOn()};
  if(cfg.total){EX.qs.forEach(q=>{q.limit=cfg.total;});EX.tend=EX.qStart+cfg.total*1000;}
  if(cfg.first){const got=cfg.first.map(a=>a.i);
    const head=cfg.first.map(a=>({wid:a.i,type:'mean',limit:cfg.total||PACE[cfg.pace].w,hintAt:1e9,sel:a.sel,spent:a.spent,hint:false,timedOut:false,ans:a.i,opts:a.opts}));
    EX.qs=head.concat(EX.qs.filter(q=>got.indexOf(q.wid)<0)).slice(0,Math.max(qs.length,head.length+1));
    EX.pos=Math.min(head.length,EX.qs.length-1);if(EX.tend)EX.tend-=cfg.elapsed*1000;delete cfg.first;delete cfg.elapsed;}
  EX_ID=setInterval(exTick,100);
  go('exam');
}
function startExam(){
  const cfg=exCfg(),pool=exEligible(cfg),n=Math.min(cfg.n,pool.length);
  if(!n){toast('Pick at least one set first.');return;}
  exRun(shuffle(pool).slice(0,n),cfg);
}
function exTick(){
  if(!EX||EX.done||S.screen!=='exam'){clearInterval(EX_ID);EX_ID=0;return;}
  const R=EX.refs,now=Date.now(),dt=now-EX.last;EX.last=now;
  if(document.hidden||dt>1500||EX.hold){EX.qStart+=dt;if(EX.tend)EX.tend+=dt;return;}
  const q=EX.qs[EX.pos],el=(now-EX.qStart)/1000;let left=Math.max(0,q.limit-el);
  if(EX.master)left=Math.max(0,(EX.master.end-now)/1000);
  if(EX.tend)left=Math.max(0,(EX.tend-now)/1000);
  if(R.num){
    const st=EX.master?(left<=300?'danger':left<=900?'warn':''):(left<=5?'danger':left<=10?'warn':'');
    R.num.textContent=EX.master||EX.tend?IQC.clock(left):String(Math.ceil(left));
    R.fill.style.width=(left/q.limit*100)+'%';
    R.timer.className='extimer '+st;R.bar.className='exbar '+st;
    if(!q.hint&&R.bulb&&R.bulb.hidden&&el>=q.hintAt)R.bulb.hidden=false;
  }
  if(left<=0){if(EX.master||EX.tend)exQuitNow();else if(!(EX.vf&&window.IQVFLOW&&IQVFLOW.explain&&IQVFLOW.explain()))exNext(true);}
}
function exPick(id){
  if(!EX||EX.done)return;
  const q=EX.qs[EX.pos],R=EX.refs;q.sel=id;if(EX.vf)return;
  R.opts.forEach(([i,b])=>{const on=i===id;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',String(on));});
  R.nl.textContent=EX.pos+1>=EX.qs.length?'Finish':'Next';
}
function exNext(auto){
  if(!EX||EX.done)return;
  const q=EX.qs[EX.pos];
  q.spent=Math.min(q.limit,(Date.now()-EX.qStart)/1000);q.timedOut=!!auto||(q.sel==null&&q.spent>=q.limit);EX.hold=false;
  if(EX.pos+1>=EX.qs.length){exFinish();return;}
  EX.pos++;EX.qStart=Date.now();EX.last=EX.qStart;render();
}
function exQuit(){
  if(!EX||EX.done||document.getElementById('exconf'))return;
  const close=()=>{const o=document.getElementById('exconf');if(o)o.remove();};
  const ok=h('button',{class:'btn primary',type:'button',onclick:()=>{close();exQuitNow();}},'End quiz');
  const no=h('button',{class:'btn ghost',type:'button',onclick:close},'Keep going');
  const ov=h('div',{id:'exconf',class:'exconf',role:'dialog','aria-modal':'true','aria-label':'End the quiz',onclick:e=>{if(e.target===ov)close();}},
    h('div',{class:'exconfbox'},h('h3',null,'End the quiz now?'),h('p',null,'Unanswered questions will count as wrong.'),h('div',{class:'row',style:'justify-content:flex-end;gap:8px'},no,ok)));
  document.body.append(ov);no.focus();
}
function exQuitNow(){
  if(!EX||EX.done)return;
  const q=EX.qs[EX.pos];q.spent=Math.min(q.limit,(Date.now()-EX.qStart)/1000);
  EX.qs.forEach((x,i)=>{if(i>EX.pos)x.unreached=true;});
  exFinish();
}
function exFinish(){
  clearInterval(EX_ID);EX_ID=0;EX.done=true;
  const N=EX.qs.length;EX.right=EX.qs.filter(q=>q.sel===q.ans).length;try{if(!(typeof isB==="function"&&isB()))iqMissSave(CUR,EX.qs)}catch(e){console.warn("miss",e)}
  const H=store.get(EXH)||[];if(!EX.master){H.unshift({t:Date.now(),n:N,r:EX.right,s:EX.cfg.sets.length});
  store.set(EXH,H.slice(0,20));}
  try{window.IQG&&!EX.qs.some(function(q){return q.unreached;})&&IQG.test(EX.master?EX.master.fid:FOLDERS[CUR].id,EX.master?'m'+EX.master.k:'ex:'+EX.cfg.sets.slice().sort(function(a,b){return a-b;}).join(','),EX.right,N,EX,!EX.qs.some(function(q){return q.sel!=null;}));}catch(e){}const pct=EX.right/N;tone(pct>=.6);if(pct>=.8)confetti();
  go('examres');
}
function exCaret(R){
  if(!R||!R.bulb||!R.hint||!R.hint.parentElement)return;
  const m=R.hint.parentElement.getBoundingClientRect(),b=R.bulb.getBoundingClientRect();
  if(b.width)R.hint.style.setProperty('--cx',Math.round(b.left+b.width/2-m.left-5)+'px');
}
addEventListener('resize',()=>{if(typeof EX!=='undefined'&&EX&&EX.refs&&EX.refs.hint&&!EX.refs.hint.hidden)exCaret(EX.refs);});
function exHintNode(q){const n=exHintText(q);try{window.IQPG&&IQPG.hint(n,q,lc(W[q.wid]),FOLDERS[CUR]&&FOLDERS[CUR].id);}catch(e){}return n;}
function exHintText(q){
  const w=W[q.wid];
  if(MQT[q.type])return mqHint(q,w);
  if(q.type==='mean'){
    const ex=w.x.find(x=>x.n>0&&!x.l&&x.s.filter(g=>g[0]==='h').length===1)||w.x[0];
    if(ex)return h('span',null,h('b',null,'In a sentence: '),segNodes(ex.s,'mark'));
  }
  return h('span',null,h('b',null,w.t?`${POS[w.t]||w.t} \u00b7 `:''),h('mark',{class:'bn'},bn1(w)||'\u2014'));
}
const exTxt=(q,id)=>MQT[q.type]?mqTxt(q,id):q.type==='mean'?W[id].d:lc(W[id]);
document.addEventListener('keydown',e=>{
  if(S.screen!=='exam'||!EX||EX.done||EX.vf||e.metaKey||e.ctrlKey||e.altKey)return;
  if(/^(input|textarea|select)$/i.test(e.target.tagName))return;
  const q=EX.qs[EX.pos],k=e.key.toLowerCase();
  let idx=-1;if(k.length===1){idx='12345'.indexOf(k);if(idx<0)idx='abcde'.indexOf(k);}
  if(idx>=0&&idx<q.opts.length){e.preventDefault();exPick(q.opts[idx]);}
  else if(k==='enter'||k==='arrowright'){e.preventDefault();exNext(false);}
});
function examScreen(){
  if(!EX||EX.done){queueMicrotask(()=>go('folder'));return h('main',{class:'wrap'});}
  if(EX.vf){
    EX.refs={opts:[]};
    queueMicrotask(()=>{
      if(!EX||EX.done||!EX.vf||S.screen!=='exam')return;
      let ok=false;try{ok=!!(window.IQVFLOW&&window.IQVFLOW.exam&&window.IQVFLOW.exam());}catch(e){}
      if(!ok&&!(window.IQVFLOW&&window.IQVFLOW.exam))EXB.classic();
    });
    return h('main',{class:'wrap'},h('section',{class:'card',style:'padding:20px;display:grid;gap:12px;text-align:center;justify-items:center'},
      h('h2',null,'Your quiz is open in V Flow'),h('p',{style:'color:var(--ink-2)'},'If it did not open, tap below. The clock keeps running.'),
      h('div',{class:'row',style:'justify-content:center;gap:8px'},
        h('button',{class:'btn primary',type:'button',onclick:()=>{try{window.IQVFLOW.exam();}catch(e){}}},'Open V Flow quiz'))));
  }
  const q=EX.qs[EX.pos],w=W[q.wid],N=EX.qs.length,last=EX.pos+1>=N,R=EX.refs={opts:[]};
  const prompt=MQT[q.type]?MQT[q.type].p:{gap:'Choose the word that best completes the sentence',mean:'Which meaning is closest to this word?',syn:'Choose the word closest in meaning to',ant:'Choose the word most nearly opposite in meaning to'}[q.type];
  const stem=MQT[q.type]?mqStem(q,w):q.type==='gap'?h('p',{class:'exsent'},segNodes(w.x[q.ex].s,'blank')):
    h('div',null,h('div',{class:'row',style:'margin-bottom:8px'},(w.t?h('span',{class:'pill brand'},POS[w.t]||w.t):null),h('button',{class:'say',onclick:()=>speak(w),'aria-label':'Hear the word'},icon('say'),'Listen')),
      h('div',{class:'exword'},lc(w)),(w.p?h('div',{class:'pron'},`/ ${w.p} /`):null));
  const opts=q.opts.map((id,k)=>{
    const o=W[id],on=q.sel===id;
    const b=h('button',{class:'copt'+(on?' sel':''),'aria-pressed':String(on),onclick:()=>exPick(id)},
      h('span',{class:'k'},'ABCDE'[k]),
      MQT[q.type]?mqOpt(q,o):q.type==='mean'?h('span',{class:'t'},o.d):h('span',{class:'t'},h('b',{class:'cw'},q.type==='gap'?iqForm(w.x[q.ex],w,o):lc(o)),(q.type==='syn'&&P.prefs.meanings)?h('span',{class:'om'},o.d):null,(q.type==='syn'&&P.prefs.bn&&o.b)?h('span',{class:'ob'},o.b):null));
    R.opts.push([id,b]);return b;
  });
  R.num=h('b',null,EX.master?IQC.clock((EX.master.end-Date.now())/1000):EX.tend?IQC.clock((EX.tend-Date.now())/1000):String(q.limit));
  R.timer=h('span',{class:'extimer',role:'timer','aria-label':'Time left'},icon('clock'),R.num);
  R.fill=h('i');R.bar=h('div',{class:'exbar'},R.fill);
  R.bulb=h('button',{class:'exhbtn'+(q.hint?' on':''),type:'button',hidden:q.hint?null:true,'aria-label':'Hint',title:'Hint','aria-expanded':String(!!q.hint),'aria-pressed':String(!!q.hint),html:'<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="hbg" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0" stop-color="#FFF3B8"/><stop offset="0.55" stop-color="#FFD24D"/><stop offset="1" stop-color="#F5A300"/></linearGradient></defs><path d="M12 2.4a6.6 6.6 0 0 0-3.95 11.9c.7.55 1.15 1.3 1.15 2.1v.6h5.6v-.6c0-.8.45-1.55 1.15-2.1A6.6 6.6 0 0 0 12 2.4z" fill="url(#hbg)" stroke="#FFE9A0" stroke-width=".6"/><path d="M10.1 8.8l1.9 2.4 1.9-2.4M12 11.2v4.6" fill="none" stroke="#9A5B00" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/><rect x="9.2" y="17.7" width="5.6" height="1.7" rx=".85" fill="#C9CFEA"/><rect x="10.1" y="20" width="3.8" height="1.6" rx=".8" fill="#9AA3CC"/><path d="M19.2 2.6l.55 1.5 1.5.55-1.5.55-.55 1.5-.55-1.5-1.5-.55 1.5-.55z" fill="#fff"/></svg>',onclick:()=>{q.hint=true;const open=R.hint.hidden;R.hint.hidden=!open;if(open)exCaret(R);R.bulb.classList.toggle('on',open);R.bulb.setAttribute('aria-pressed',String(open));R.bulb.setAttribute('aria-expanded',String(open));}});
  R.hint=h('div',{class:'exhint','aria-live':'polite',hidden:q.hint?null:true},h('span',{class:'hk'},'Hint'),exHintNode(q));
  if(q.hint)requestAnimationFrame(()=>exCaret(R));
  R.nl=h('span',null,q.sel==null?'Skip':(last?'Finish':'Next'));
  if(q.sel!=null&&last)R.nl.textContent='Finish';
  return h('main',{class:'wrap'},
    h('div',{class:'exhead'},
      h('div',{class:'row'},h('span',{class:'pill brand'},`Question ${EX.pos+1} / ${N}`),h('span',{class:'pill'},EXT[q.type]),EX.master?h('span',{class:'pill amber'},`${EX.master.lbl||'Master'} \u00b7 ${EX.master.name}`):null),h('div',{class:'row',style:'gap:8px;flex-wrap:nowrap'},R.timer,h('span',{style:'display:inline-flex;width:40px;height:40px;align-items:center;justify-content:center'},R.bulb))),
    R.hint,R.bar,
    h('div',{class:'pbar',style:'margin-block:10px 14px'},h('div',{class:'meter'},h('i',{style:`width:${Math.round(EX.pos/N*100)}%`})),h('small',null,`${EX.pos} answered`)),
    h('article',{class:'card qcard'},
      h('div',{class:'prompt'},prompt),stem,
      h('div',{class:'opts',role:'group','aria-label':'Answer choices'},opts)),
    h('div',{class:'exfoot'},
      h('button',{class:'btn ghost',onclick:exQuit},'End quiz'),
      h('button',{class:'btn primary',onclick:()=>exNext(false)},R.nl,icon('right'))),
    IQC.bypassBtn());
}
function exReviewItem(q,i){
  const w=W[q.wid],ok=q.sel===q.ans;
  const st=q.sel==null?(q.unreached?'Not reached':q.timedOut?'Time up':'Skipped'):ok?'Correct':'Wrong';
  const cls=ok?'ok':q.sel==null?'skip':'no';
  const lab={gap:'',mean:'Closest meaning to',syn:'Closest word to',ant:'Opposite of'}[q.type];
  const A=W[q.type==='gap'||q.type==='mean'||q.sp?q.wid:q.ans];
  const stem=MQT[q.type]?mqStem(q,w,true):q.type==='gap'?h('p',{class:'exsent sm'},segNodes(w.x[q.ex].s,'reveal')):
    h('div',null,lab?h('span',{class:'eyebrow'},lab):null,h('div',{class:'row',style:'gap:8px'},h('b',{class:'exword sm'},lc(w)),(w.p?h('span',{class:'pron'},`/ ${w.p} /`):null)));
  const T=id=>q.sp?q.sp[id]:q.type==='gap'?iqForm(w.x[q.ex],w,W[id]):exTxt(q,id);
  return h('article',{class:'card exrev '+cls},
    h('div',{class:'row',style:'justify-content:space-between'},
      h('div',{class:'row',style:'gap:8px'},h('span',{class:'pill'},`Q${i+1}`),h('span',{class:'pill'},EXT[q.type]),q.hint?h('span',{class:'pill amber'},icon('bulb'),'Hint used'):null),
      h('span',{class:'pill '+(ok?'good':q.sel==null?'amber':'bad')},icon(ok?'check':'x'),st)),
    stem,
    h('div',{class:'exans'},
      h('span',{class:'eyebrow'},'You'),h('span',null,q.sel==null?'\u2014':T(q.sel)),
      ok?null:h('span',{class:'eyebrow'},'Answer'),ok?null:h('b',null,T(q.ans))),
    h('div',{class:'exnote'},h('b',null,lc(A)),` \u2014 ${A.d}`,h('span',{class:'bn'},A.b)));
}
const fmtT=sec=>{sec=Math.round(sec);return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');};
function examResScreen(){
  if(!EX||!EX.done){queueMicrotask(()=>go('folder'));return h('main',{class:'wrap'});}
  const N=EX.qs.length,right=EX.right,pct=Math.round(right/N*100);
  const verdict=pct>=90?'Outstanding':pct>=75?'Strong result':pct>=60?'Solid \u2014 a little more practice':'Keep going \u2014 review the missed words';
  const spent=EX.qs.reduce((a,q)=>a+q.spent,0),hints=EX.qs.filter(q=>q.hint).length,blank=EX.qs.filter(q=>q.sel==null).length;
  const missed=EX.qs.filter(q=>q.sel!==q.ans).map(q=>W[q.wid]);
  const types=Object.keys(EXT).map(k=>{
    const L=EX.qs.filter(q=>q.type===k);if(!L.length)return null;
    const r=L.filter(q=>q.sel===q.ans).length;
    return h('div',{class:'extype'},h('span',null,EXT[k]),h('div',{class:'meter'},h('i',{style:`width:${Math.round(r/L.length*100)}%`})),h('b',null,`${r}/${L.length}`));
  });
  const rf=EX.rf||'all',rk=q=>q.sel==null?1:q.sel!==q.ans?0:2,RF={wrong:['Wrong',q=>rk(q)===0],blank:['Unanswered',q=>rk(q)===1],all:['All',()=>true],done:['Answered only',q=>rk(q)!==1]};
  const list=EX.qs.map((q,i)=>[q,i]).filter(([q])=>RF[rf][1](q)).sort((a,b)=>rk(a[0])-rk(b[0])||a[1]-b[1]);
  return h('main',{class:'wrap'},
    IQC.masterBanner(),
    h('section',{class:'card exres'},
      h('div',null,h('div',{class:'exscore'},String(right),h('small',null,` / ${N}`)),h('span',{class:'pill '+(pct>=60?'good':'amber')},`${pct}%`)),
      h('div',{class:'stack',style:'gap:14px'},
        h('h1',{style:'font-size:clamp(1.6rem,4vw,2.2rem)'},verdict),
        h('div',{class:'stats'},
          h('div',null,h('b',null,fmtT(spent)),h('span',null,'time used')),
          h('div',null,h('b',null,fmtT(spent/N)),h('span',null,'avg per question')),
          h('div',null,h('b',null,String(hints)),h('span',null,'hints used')),
          h('div',null,h('b',null,String(blank)),h('span',null,'unanswered'))),
        h('div',{class:'extypes'},types),
        h('div',{class:'exbtns'},
          h('div',{class:'exbr'},
            h('button',{class:'btn primary',onclick:()=>exRun(EX.qs.map(q=>W[q.wid]),EX.cfg)},icon('redo'),'Retake these words'),
            h('button',{class:'btn',onclick:()=>{S.mtOpen=false;go('folder',{qOpen:true});}},icon('clock'),'New quiz')),
          h('div',{class:'exbr'},
            missed.length?h('button',{class:'btn',onclick:()=>newSession('review',missed)},icon('mix'),`Practise ${missed.length} missed`):null,
            h('button',{class:'btn ghost',onclick:()=>go('folder')},'Back to folder')),
          IQC.resRow()))),
    h('div',{class:'sec-title'},h('h2',null,'Review'),
      h('div',{class:'row',style:'flex-wrap:wrap;gap:6px'},Object.keys(RF).map(k=>h('button',{class:'qzmini','aria-pressed':String(rf===k),style:rf===k?'outline:2px solid currentColor':'',onclick:()=>{EX.rf=k;render();}},`${RF[k][0]} (${EX.qs.filter(RF[k][1]).length})`)))),
    h('div',{class:'stack'},list.length?list.map(([q,i])=>exReviewItem(q,i)):h('p',{style:'color:var(--ink-2)'},'No mistakes. Every answer was right.')));
}
function quizPanel(){
  const cfg=exCfg();
  const save=()=>store.set(EXK,{sets:cfg.sets,n:cfg.n,pace:cfg.pace,types:cfg.types});
  const chips=[],tEl={},pEl={};
  const nin=h('input',{class:'qzin',type:'number',inputmode:'numeric',min:'1','aria-label':'Number of questions'});
  const stat=h('span',{style:'color:var(--ink-3);font-size:.88rem'});
  const note=h('p',{class:'qznote'});
  const sum=h('b'),sub=h('small'),go_=h('button',{class:'btn primary',onclick:()=>{save();startExam();}},icon('bolt'),'Start quiz');
  const last=(store.get(EXH)||[])[0];
  const sync=()=>{
    chips.forEach((b,s)=>b.setAttribute('aria-pressed',String(cfg.sets.includes(s))));
    Object.keys(tEl).forEach(k=>tEl[k].setAttribute('aria-pressed',String(!!cfg.types[k])));
    Object.keys(pEl).forEach(k=>pEl[k].setAttribute('aria-pressed',String(cfg.pace===k)));
    const avail=exEligible(cfg).length,n=Math.min(cfg.n,avail),pc=PACE[cfg.pace];
    if(document.activeElement!==nin)nin.value=String(cfg.n);
    stat.textContent=cfg.sets.length?`of ${avail} word${avail===1?'':'s'} in ${cfg.sets.length} set${cfg.sets.length===1?'':'s'}`:'choose at least one set';
    const ne=Object.keys(cfg.types).filter(k=>cfg.types[k]).length||1;
    const est=n*(pc.w+(cfg.types.gap?(pc.g-pc.w)/ne:0));
    sum.textContent=n?`${n} question${n===1?'':'s'} \u00b7 about ${est<90?Math.round(est)+' sec':Math.round(est/60)+' min'}`:'No questions yet';
    sub.textContent=cfg.n>avail&&avail?`Only ${avail} words available, so the quiz will have ${avail}.`:'Each question has its own timer and moves on by itself.';
    note.textContent=`${pc.w} s per question, ${pc.g} s for fill in the blank. A hint bulb appears after one third of each question's time: ${+hintAtOf(pc.w).toFixed(1)} s, or ${+hintAtOf(pc.g).toFixed(1)} s for fill in the blank. Antonyms appear only for words that have one.`;
    go_.disabled=!n;
  };
  const setN=v=>{cfg.n=Math.max(1,v|0);save();nin.value=String(cfg.n);sync();};
  nin.addEventListener('input',()=>{const v=parseInt(nin.value,10);cfg.n=v>0?Math.min(v,999):1;save();sync();});
  nin.addEventListener('blur',()=>{nin.value=String(cfg.n);});
  const setChips=Array.from({length:SETN},(_,s)=>{
    const lk=lkdSet(s);
    const b=h('button',{class:'qzset'+(lk?' lkd':''),style:`--h:${hue(s)}`,'aria-pressed':'false','aria-disabled':lk?'true':null,title:lk?'Locked':`${setWords(s).length} words`,onclick:()=>{
      if(lk){toast('Locked. It opens when the set before it earns its mastery certificate.');return;}
      const k=cfg.sets.indexOf(s);if(k>=0)cfg.sets.splice(k,1);else{cfg.sets.push(s);cfg.sets.sort((a,b)=>a-b);}save();sync();}},h('i'),`Set ${s+1}`,lk?h('span',{class:'lkmark','aria-hidden':'true'},'\u{1F512}'):null);
    chips.push(b);return b;
  });
  const typeBtns=Object.keys(EXT).map(k=>{
    const b=h('button',{class:'qztype','aria-pressed':'true',onclick:()=>{
      const on=Object.keys(cfg.types).filter(x=>cfg.types[x]);
      if(cfg.types[k]&&on.length===1){toast('Keep at least one question type.');return;}
      cfg.types[k]=!cfg.types[k];save();sync();}},EXT[k]);
    tEl[k]=b;return b;
  });
  const paceBtns=Object.keys(PACE).map(k=>{
    const b=h('button',{'aria-pressed':'false',onclick:()=>{cfg.pace=k;save();sync();}},PACE[k].n);
    pEl[k]=b;return b;
  });
  const panel=h('div',{class:'mtpanel qz'},
    h('div',null,
      h('div',{class:'qzl'},h('span',null,'1 \u00b7 Choose sets'),h('div',{class:'row'},
        last?h('span',{class:'pill'},`Last ${last.r}/${last.n}`):null,
        h('button',{class:'qzmini',onclick:()=>{cfg.sets=Array.from({length:SETN},(_,i)=>i).filter(i=>!lkdSet(i));save();sync();}},'All'),
        h('button',{class:'qzmini',onclick:()=>{cfg.sets=[];save();sync();}},'None'))),
      h('div',{class:'qzsets'},setChips)),
    h('div',null,
      h('div',{class:'qzl'},h('span',null,'2 \u00b7 How many questions')),
      h('div',{class:'qzrow'},nin,stat,
        h('div',{class:'row',style:'gap:6px'},[10,20,30,50].map(v=>h('button',{class:'qzmini',onclick:()=>setN(v)},String(v))),
          h('button',{class:'qzmini',onclick:()=>setN(Math.max(1,exEligible(cfg).length))},'Max'))),
      ),
    h('div',null,
      h('div',{class:'qzl'},h('span',null,'3 \u00b7 Pace')),
      h('div',{class:'qzrow'},h('div',{class:'qzseg',role:'group','aria-label':'Pace'},paceBtns)),note),
    h('div',null,
      h('div',{class:'qzl'},h('span',null,'4 \u00b7 Question types')),
      h('div',{class:'qztypes'},typeBtns)),
    h('div',{class:'qzgo'},h('div',null,sum,sub),go_),window.IQQL&&IQQL.adminRow?IQQL.adminRow(cfg,CUR):null);
  const box=h('div',{class:'mtbox'+(S.qOpen?' open':'')},h('div',{class:'mtinner'},panel));
  box.inert=!S.qOpen;sync();
  return box;
}
function randomTables(){
  const sec=randomTables0(),t=sec.children[0],box=sec.children[1],qbox=quizPanel();
  const qt=h('button',{class:'mttog'+(S.qOpen?' on':''),'aria-expanded':String(!!S.qOpen),onclick:()=>{
    S.qOpen=!S.qOpen;qbox.classList.toggle('open',S.qOpen);qbox.inert=!S.qOpen;
    qt.setAttribute('aria-expanded',String(S.qOpen));qt.classList.toggle('on',S.qOpen);
    if(S.qOpen&&S.mtOpen){S.mtOpen=false;box.classList.remove('open');box.inert=true;t.setAttribute('aria-expanded','false');t.classList.remove('on');}
  }},icon('clock'),'Quiz',h('span',{class:'mtchev'},icon('chev')));
  t.addEventListener('click',()=>{
    if(S.mtOpen&&S.qOpen){S.qOpen=false;qbox.classList.remove('open');qbox.inert=true;qt.setAttribute('aria-expanded','false');qt.classList.remove('on');}
  });
  const row=h('div',{class:'mtrow'},t);
  sec.insertBefore(row,box);
  return [sec,h('div',{class:'sec-title'},h('div',{class:'pdfh'},(window.IQUQ&&IQUQ.head(null,h('h2',null,'All sets')))||h('h2',null,'All sets'),IQPDF.button({k:'ws',fi:CUR}),qt)),qbox];
}
function setQuizBtn(s){
  let box=null,on=false;
  const t=h('button',{class:'mttog',type:'button','aria-expanded':'false',onclick:()=>{
    if(!box){const c=exCfg();store.set(EXK,{sets:[s],n:c.n,pace:c.pace,types:c.types});box=quizPanel();
      const pn=box.querySelector('.mtpanel');if(pn&&pn.firstElementChild)pn.firstElementChild.style.display='none';
      box.inert=true;const m=t.closest('main'),hh=m&&m.querySelector('.hub-head');if(hh)hh.after(box);else if(m)m.prepend(box);}
    on=!on;box.classList.toggle('open',on);box.inert=!on;t.setAttribute('aria-expanded',String(on));t.classList.toggle('on',on);
  }},icon('clock'),'Quiz',h('span',{class:'mtchev'},icon('chev')));
  return t;
}
/* ---------- effort share, plan and techniques: read by the folder screen tips (IQ-FI) ---------- */
function effortData(k){
  try{
    const f=FOLDERS[k];if(!f)return null;
    /* how important a word is in each list (Barron's 333 words matter most), so the effort % shows what to do, not how big the list is */
    const EFW={'gre-333':15,'kaplan-52':8,'live-mcq-hf':8,'barrons-800':5,'iba-q-bank':5,'word-smart-1':5,'word-smart-2':5,'barrons-1100':1.5};
    const rows=FOLDERS.map(x=>{const w=EFW[x.id]||1;try{const s=folderStats(x),l=Math.max(0,s.n-s.secure);return{n:s.n,left:l,lw:l*w,nw:s.n*w,w,st:s};}catch(e){return{n:0,left:0,lw:0,nw:0,w,st:{n:0,secure:0,started:0,pct:0}};}});
    const me=rows[k],tot=rows.reduce((a,r)=>a+r.lw,0),totN=rows.reduce((a,r)=>a+r.nw,0);
    const share=tot>0?Math.round(me.lw/tot*100):(totN>0?Math.round(me.nw/totN*100):0);
    const why=me.w>=5?'Top priority: study this first and revise it often.':(me.w>=1.5?'Important: study it steadily every week.':'Useful: keep a calm, steady daily pace.');
    const st=me.st,u=f.custom?'day':'set';
    const phase=st.started===0?0:(st.pct<40?1:(st.pct<80?2:3));
    const plan=[
      ['Start',f.custom?'Open Week 1 and do one day of lessons at a time, then stop.':'Open Set 1 and study its cards slowly. Do one set a day, then stop.'],
      ['Build','Study the next '+u+', then practise the previous one. About '+Math.min(me.left,25)+' new words a day is enough.'],
      ['Strengthen','Practise Weak words first, then open the next '+u+'. Close the gaps before adding more.'],
      ['Polish','Review only weak words, retake quizzes and keep the 1, 3, 7 and 21 day returns on time.']][phase];
    return{share,why,left:me.left,tot,plan,
      daily:me.left>0?me.left+' words are not secure yet. Finish about '+Math.min(me.left,25)+' a day to clear this folder in '+Math.ceil(me.left/25)+' days.':'Every word here is secure. Only keep reviewing.',
      effort:share>=50?'Give it the biggest part of your study time.':'Spend about that share of your study time here.',
      tech:[['Context first:','meet each word inside its sentence before its definition.'],['Learn five at once:','use Closest meaning so each wrong option teaches another word.'],['Active recall:','flip the Flash Cards and say the meaning aloud before you look.'],['Spaced return:','misses come back soon, known words return after 1, 3, 7 and 21 days. Do not skip them.']]};
  }catch(e){return null;}
}
function folder(){
  if((FOLDERS[S.folder]||{}).custom)return bHome();
  const f=FOLDERS[S.folder]||FOLDERS[0],st=folderStats(f);
  let cont=0;for(let s=0;s<SETN;s++){if(setMastery(s)<.95){cont=s;break;}}
  const prog=st.started>0;
  return h('main',{class:'wrap'},
    h('section',{class:'hero hero-folder'},
      h('div',{class:'card today fcard'},
        h('div',{class:'stack',style:'gap:10px'},
          h('span',{class:'eyebrow'},f.name),
          h('div',{class:'fbig'},h('b',null,`${st.pct}%`),h('span',null,'learning progress')),
          h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(st.pct),'aria-label':`${f.name} learning progress`},h('i',{style:`width:${st.pct}%`})),
          h('div',{class:'fcap'},`${st.secure} of ${st.n} words secure`)),
        h('button',{class:'linkbtn',onclick:()=>go('set',{set:cont})},`${prog?'Continue':'Open'} Set ${cont+1}  \u2192`),
        h('div',{class:'stats'},
          h('div',null,h('b',null,String(st.secure)),h('span',null,'secure words')),
          h('div',null,h('b',null,String(st.started)),h('span',null,'words started')),
          h('div',null,h('b',null,String(SETN)),h('span',null,'sets of 25'))))),
    IQC.pair(),
    randomTables(),
    h('div',{class:'sets'},Array.from({length:SETN},(_,s)=>{
      const n=setWords(s).length,pct=Math.round(setMastery(s)*100);
      const lk=IQC.lockedSet(S.folder,s);
      return h('button',{class:'tile'+(lk?' lkd':''),style:`--h:${hue(s)}`,onclick:()=>go('set',{set:s}),'aria-label':`Set ${s+1}, ${pct}% secure`+(lk?', locked':'')},
        h('span',{class:'ringbox'},ring(s,76),h('span',{class:'num'},String(s+1))),
        h('span',{class:'meta'},h('b',null,`Set ${s+1}`),h('span',null,`${n} words \u00b7 ${pct}%`)),lk?lkBadge():null);
    })));
}

/* ---------- set hub ---------- */
const vfIcon=()=>h('span',{html:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor"/></svg>',style:'display:inline-flex'});
function hub(){
  const s=S.set,ws=setWords(s);
  const weak=ws.filter(w=>boxOf(w.i)<2);
  const nTables=setTableDefs(s).length;
  const weakBtn=kind=>h('button',{class:'btn',title:`Weak words only (${weak.length})`,'aria-label':`Weak words only (${weak.length})`,disabled:weak.length===0||weak.length===ws.length,onclick:()=>startPractice(kind,'weak')},icon('redo'),`Weak (${weak.length})`);
  const vfBtn=kind=>h('button',{class:'btn vfpr',type:'button',title:'Practise in Vocab Flow style','aria-label':'V Flow practice',onclick:()=>{try{if(window.IQVFLOW&&IQVFLOW.practice){IQVFLOW.practice({fi:CUR,set:s,kind});return;}}catch(e){}toast('V Flow is not ready yet.');}},vfIcon(),'V Flow');
  return h('main',{class:'wrap'},
    h('section',{class:'hub-head',style:`--h:${hue(s)}`},
      h('span',{class:'ringbox'},ring(s,112),h('span',{class:'num'},String(s+1))),
      h('div',{class:'stack',style:'gap:10px'},
        h('span',{class:'eyebrow'},`Words ${s*SZ+1} to ${s*SZ+ws.length}`),
        h('div',{class:'pdfh iqsb'},h('h1',{class:'iq-hrow'},`Set ${s+1}`,h('button',{type:'button',class:'iq-genv','aria-label':'Generate V-card',onclick:()=>window.IQGENV(ws,CUR,'Set '+(s+1))}),h('button',{type:'button',class:'iqpg-go','aria-label':'Picture practice',title:'Picture practice',onclick:()=>window.IQPG&&IQPG.play(ws,FOLDERS[CUR].id,'Set '+(s+1)),html:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5L6 20"/></svg>'})),window.IQPDF?IQPDF.button({k:'ws',fi:CUR,fixed:true,sel:[s]}):(window.IQWS?IQWS.button({k:'ws',fi:CUR,fixed:true,sel:[s]}):null),setQuizBtn(s)),
        h('div',{class:'row'},h('span',{class:'pill brand'},`${Math.round(setMastery(s)*100)}% secure`),h('span',{class:'pill'},`${ws.filter(w=>P.w[w.i]).length} of ${ws.length} started`))),
      h('div',{class:'toggles iqc-hp'},...IQC.setBoxes(s))),
    h('section',{class:'steps four'},
      h('article',{class:'card step'},h('span',{class:'n'},'1'),h('h3',null,'Study the cards'),
        h('p',null,'English and Bangla meaning, examples with Bangla hints for harder words, and usage notes.'),
        h('div',{class:'actions duo'},h('button',{class:'btn primary',onclick:()=>startStudy(0)},icon('book'),'Start studying'),h('button',{class:'btn soft',onclick:()=>startFlash()},icon('layers'),'Flash Cards'))),
      h('article',{class:'card step'},h('span',{class:'n'},'2'),h('h3',null,'Fill the gaps'),
        h('p',null,'GRE-style sentences with five choices. Each choice shows its English meaning.'),
        h('div',{class:'actions duo duo2'},h('button',{class:'btn primary',title:`Practice all ${ws.length}`,'aria-label':`Practice all ${ws.length}`,onclick:()=>startPractice('gap','all')},icon('pen'),`Practice ${ws.length}`),weakBtn('gap'))),
      h('article',{class:'card step hl'},h('span',{class:'n'},'3'),h('h3',null,'Closest meaning'),
        h('p',null,'Pick the meaning closest to the word. The answer opens all five words so you learn them together.'),
        h('div',{class:'actions duo duo2'},h('button',{class:'btn primary',title:`Practice all ${ws.length}`,'aria-label':`Practice all ${ws.length}`,onclick:()=>startPractice('closest','all')},icon('layers'),`Practice ${ws.length}`),weakBtn('closest'))),
      h('article',{class:'card step'},h('span',{class:'n'},'4'),h('h3',null,'Match the tables'),
        h('p',null,`${nTables} table${nTables===1?'':'s'} made only from the ${ws.length} words of this set, with the meanings from your Quick Quiz tables.`),
        h('div',{class:'actions'},h('button',{class:'btn primary',onclick:()=>go('settables')},icon('grid'),'Choose a table')))),
    h('div',{class:'sec-title'},h('h2',null,'Words in this set'),h('span',{class:'eyebrow'},'tap a word to open its card')),
    h('div',{class:'chips'},ws.map((w,i)=>h('button',{class:'chip',onclick:()=>startStudy(i)},
      h('span',{class:'dots'},[1,2,3,4].map(n=>h('i',{class:boxOf(w.i)>=n?'on':''}))),h('span',{class:'w'},lc(w))))),
    h('section',{class:'card how'},
      h('div',null,h('b',null,'Context first'),h('span',null,'A word sticks when you meet it inside a sentence, not on its own.')),
      h('div',null,h('b',null,'Learn five at once'),h('span',null,'In Closest meaning, every wrong option teaches you another word from the set.')),
      h('div',null,h('b',null,'Misses return'),h('span',null,'A missed word is asked again soon. A word you know comes back after 1, 3, 7, then 21 days.'))));
}

/* ---------- flash cards ---------- */
function startFlash(){S.flash={list:setWords(S.set).map(w=>w.i),idx:0,flipped:false};go('flash');}
function fcDeck(st,o){
  let n=st.list.length;st.rate=st.rate||{};
  const chev=d=>h('span',{html:`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`,style:'display:inline-flex'});
  const bar=h('i'),cnt=h('small'),tally=h('span',{class:'fc-tally','aria-live':'polite'});
  const tallyUpd=()=>{let g=0,l=0;for(const k in st.rate){if(st.rate[k])g++;else l++;}tally.textContent='\u2713 '+g+'   \u21BB '+l;};
  const stage=h('div',{class:'fc-stage'});
  let cardEl=null;
  const sync=()=>{
    if(!cardEl)return;
    cardEl.classList.toggle('flipped',st.flipped);
    cardEl.querySelector('.fc-front').setAttribute('aria-hidden',String(st.flipped));
    cardEl.querySelector('.fc-back').setAttribute('aria-hidden',String(!st.flipped));
  };
  const flip=()=>{st.flipped=!st.flipped;sync();};
  const upd=()=>{
    bar.style.width=Math.round((st.idx+1)/n*100)+'%';
    cnt.textContent=`${st.idx+1} / ${n}`;tallyUpd();
    prevB.disabled=st.idx===0;nextB.disabled=st.idx>=n-1;
  };
  const mount=dir=>{
    const it=st.list[st.idx];
    st.flipped=false;
    const c=h('div',{class:'fc-card'+(dir?(dir>0?' in-r':' in-l'):''),role:'group','aria-label':'Flash card '+(st.idx+1)+' of '+n,onclick:e=>{if(e.target.closest&&e.target.closest('button,a,.rel,.hw,textarea,input'))return;flip();}},o.front(it),o.back(it));
    if(cardEl)cardEl.replaceWith(c);else stage.prepend(c);
    cardEl=c;sync();upd();
    const sc=c.querySelector('.fc-scroll');if(sc)sc.scrollTop=0;
  };
  const step=d=>{const j=st.idx+d;if(j<0||j>=n)return;st.idx=j;mount(d);keyCheck();};
  const prevB=h('button',{class:'fc-arrow l','aria-label':'Previous card',onclick:e=>{e.stopPropagation();step(-1);}},chev('m15 18-6-6 6-6'));
  const nextB=h('button',{class:'fc-arrow r','aria-label':'Next card',onclick:e=>{e.stopPropagation();step(1);}},chev('m9 18 6-6-6-6'));
  stage.append(prevB,nextB);
  let tx=0,ty=0,tt=0;
  stage.addEventListener('touchstart',e=>{const t=e.changedTouches[0];tx=t.clientX;ty=t.clientY;tt=Date.now();},{passive:true});
  stage.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;if(Math.abs(dx)>56&&Math.abs(dx)>Math.abs(dy)*1.6&&Date.now()-tt<700)step(dx<0?1:-1);},{passive:true});
  mount(0);
  st.act={step,flip};
  const shuffle=h('button',{class:'btn',onclick:()=>{const a=st.list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}st.list=a;st.idx=0;st.rate={};reopen();}},icon('mix'),'Shuffle');
  const restart=h('button',{class:'btn',onclick:()=>{st.list=o.reset();st.idx=0;st.rate={};n=st.list.length;reopen();}},icon('redo'),'Restart');
  const rate=v=>{st.rate[st.idx]=v;tallyUpd();if(st.idx<n-1)step(1);else finish();};
  const rateRow=h('div',{class:'fc-rate'},
    h('button',{class:'btn fc-again',onclick:e=>{e.stopPropagation();rate(0);}},'\u21BB Still learning'),
    h('button',{class:'btn primary fc-got',onclick:e=>{e.stopPropagation();rate(1);}},'\u2713 Got it'));
  const doneBox=h('div',{class:'fc-done'});doneBox.style.display='none';
  function reopen(){stage.style.display='';rateRow.style.display='';doneBox.style.display='none';mount(0);}
  function finish(){
    let g=0;const miss=[];st.list.forEach((it,i)=>{if(st.rate[i]===1)g++;else miss.push(it);});
    doneBox.replaceChildren(
      h('div',{class:'fc-done-n'},g+' / '+n),
      h('h3',null,miss.length?'Deck finished':'Perfect round'),
      h('p',null,miss.length?`You knew ${g} cards. ${miss.length} still need another look.`:'You knew every card in this deck.'),
      miss.length?h('button',{class:'btn primary',onclick:()=>{st.list=miss;n=miss.length;st.rate={};st.idx=0;reopen();}},'Review '+miss.length+' missed'):null,
      h('button',{class:'btn',onclick:()=>{st.list=o.reset();n=st.list.length;st.rate={};st.idx=0;reopen();}},'Restart all'));
    stage.style.display='none';rateRow.style.display='none';doneBox.style.display='';
  }
  const logo=h('span',{class:'fc-logo','aria-hidden':'true',html:'<svg viewBox="0 0 48 48" width="30" height="30" fill="none"><rect x="8" y="7" width="26" height="33" rx="6" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2" transform="rotate(-9 21 23)"/><rect x="14" y="9" width="26" height="33" rx="6" fill="var(--surface)" stroke="var(--brand)" stroke-width="2.4"/><path d="M28.5 16 22 27h5l-2 8 8.5-12.5h-5.2z" fill="var(--amber)"/></svg>'});
  tallyUpd();
  return h('main',{class:'wrap'},
    h('div',{class:'fc-head'},logo,h('b',{class:'fc-title'},'Flash cards'),tally),
    h('div',{class:'pbar'},h('div',{class:'meter'},bar),cnt),
    stage,
    rateRow,
    doneBox,
    h('p',{class:'fc-tip'},'Tap to flip \u00B7 swipe or use the arrows \u00B7 rate each card'),
    h('div',{class:'fc-tools'},shuffle,restart));
}
/* flash cards: the lesson card's bookmark (same button, same saved list) in place of the Tag button */
const fcStar=mk=>{try{const b=mk(),o=JSON.parse(b.dataset.iqf);return window.IQB?IQB.button(o.b,o.i,o.s,o.m):null;}catch(e){return null;}};
function flash(){
  const st=S.flash&&S.flash.list?S.flash:(S.flash={list:setWords(S.set).map(w=>w.i),idx:0,flipped:false});
  const say=w=>h('button',{class:'say',onclick:e=>{e.stopPropagation();speak(w);},'aria-label':'Hear the word'},icon('say'),'Listen');
  const front=i=>{const w=W[i];return h('div',{class:'card wcard fc-face fc-front',style:`--h:${wHue(w)}`},
    ghost(w),
    TG.line(CUR,w.w),
    h('div',{class:'fc-mid'},
      greTag(w),(w.t?h('span',{class:'pill brand'},POS[w.t]||w.t):null),
      h('div',{class:'word'+(lc(w).length>9?' long':'')},lc(w)),
      (w.p?h('div',{class:'pron'},`/ ${w.p} /`):null),
      TG.rowB(CUR,w.w,say(w),fcStar(()=>IQV.ws(w,CUR)))),
    h('div',{class:'fc-hint'},icon('redo'),'Tap the card to see the meaning'));};
  const back=i=>{const w=W[i];return h('div',{class:'card wcard fc-face fc-back',style:`--h:${wHue(w)}`},
    ghost(w),bnG(w.b),
    h('div',{class:'fc-scroll'},
      TG.line(CUR,w.w),
      h('div',{class:'head'},
        h('div',{class:'stack',style:'gap:6px'},
          greTag(w),h('div',{class:'row'},(w.t?h('span',{class:'pill brand'},POS[w.t]||w.t):null),pips(w)),
          h('div',{class:'word'},lc(w)),(w.p?h('div',{class:'pron'},`/ ${w.p} /`):null)),
        TG.rowB(CUR,w.w,say(w),fcStar(()=>IQV.ws(w,CUR)))),
      h('div',{class:'mean'},
        h('div',null,h('span',{class:'lab'},'English meaning'),h('div',{class:'en'},w.d)),
        h('div',null,h('span',{class:'lab',style:'font-family:var(--f-ui)'},'বাংলা অর্থ'),h('div',{class:'bnv'},w.b))),
      h('div',{class:'exs'},ctxLab(w),
        w.x.map(x=>h('div',{class:'ex'},segNodes(x.s,'mark'))),
        w.o.map(t=>h('div',{class:'note'},t))),
      greWs(w),relBlock(w)));};
  return fcDeck(st,{front,back,reset:()=>setWords(S.set).map(w=>w.i)});
}
/* Barron's: one day (5 words + idiom) or one whole week (20 words) as a deck */
function bFlashItems(wn,dn){
  const Wk=BD[wn-1];
  if(dn)return Wk.days[dn-1].words.map(x=>({k:'w',x})).concat([{k:'i',I:Wk.days[dn-1].id}]);
  return [].concat(...Wk.days.map((D,di)=>D.words.map(x=>({k:'w',x,day:di+1}))));
}
function startBFlash(wn,dn){S.flash={list:bFlashItems(wn,dn),idx:0,flipped:false};go('bflash',{bw:wn,bd:dn||0});}
function bflash(){
  const wn=S.bw,dn=S.bd;
  const st=S.flash&&S.flash.list?S.flash:(S.flash={list:bFlashItems(wn,dn),idx:0,flipped:false});
  const hu=bHue(wn);
  const say=t=>h('button',{class:'say',onclick:e=>{e.stopPropagation();bSay(t);},'aria-label':'Hear it'},icon('say'),'Listen');
  const wInfo=it=>{const x=it.x,refs=bRefs(x.w),r0=refs[0]&&refs[0].w;return{x,refs,pos:r0?(POS[r0.t]||r0.t):null,pr:r0?r0.p:x.p};};
  const front=it=>{
    if(it.k==='i')return h('div',{class:'card wcard fc-face fc-front',style:`--h:${mkHue(strN(it.I.i))}`},
      h('span',{class:'ghost','aria-hidden':'true'},it.I.i[0]),
      h('div',{class:'fc-mid'},h('span',{class:'pill brand'},'Idiom'),h('div',{class:'word',style:'font-size:clamp(1.9rem,8vw,3rem)'},it.I.i),say(it.I.i)),
      h('div',{class:'fc-hint'},icon('redo'),'Tap the card to see the meaning'));
    const q=wInfo(it);
    return h('div',{class:'card wcard fc-face fc-front',style:`--h:${mkHue(strN(q.x.w))}`},
      h('span',{class:'ghost','aria-hidden':'true'},q.x.w[0]),
      TG.line(2,q.x.w),
      h('div',{class:'fc-mid'},
        h('div',{class:'row',style:'justify-content:center'},q.pos?h('span',{class:'pill brand'},q.pos):null,it.day?h('span',{class:'pill'},'Day '+it.day):null),
        h('div',{class:'word'+(q.x.w.length>9?' long':'')},q.x.w.toLowerCase()),
        q.pr?h('div',{class:'pron'},`/ ${q.pr} /`):null,
        TG.rowB(2,q.x.w,say(q.x.w),fcStar(()=>IQV.bw(q.x,q.refs,BD[wn-1].days[(it.day||dn||1)-1])))),
      h('div',{class:'fc-hint'},icon('redo'),'Tap the card to see the meaning'));
  };
  const back=it=>{
    if(it.k==='i')return h('div',{class:'card wcard fc-face fc-back',style:`--h:${mkHue(strN(it.I.i))}`},
      h('span',{class:'ghost','aria-hidden':'true'},it.I.i[0]),bnG(it.I.b),
      h('div',{class:'fc-scroll'},
        h('div',{class:'head'},h('div',{class:'stack',style:'gap:6px'},h('div',{class:'row'},h('span',{class:'pill brand'},'Idiom')),h('div',{class:'word',style:'font-size:clamp(1.7rem,7vw,2.4rem)'},it.I.i)),say(it.I.i)),
        h('div',{class:'mean'},h('div',null,h('span',{class:'lab'},'Meaning'),h('div',{class:'en'},it.I.m)),h('div',null,h('span',{class:'lab',style:'font-family:var(--f-ui)'},'বাংলা অর্থ'),h('div',{class:'bnv'},it.I.b))),
        h('p',{class:'ex gw',html:bGl(it.I.x)})));
    const q=wInfo(it);
    return h('div',{class:'card wcard fc-face fc-back',style:`--h:${mkHue(strN(q.x.w))}`},
      h('span',{class:'ghost','aria-hidden':'true'},q.x.w[0]),bnG(q.x.b),
      h('div',{class:'fc-scroll'},
        TG.line(2,q.x.w),
        h('div',{class:'head'},
          h('div',{class:'stack',style:'gap:6px'},
            h('div',{class:'row'},q.pos?h('span',{class:'pill brand'},q.pos):null,it.day?h('span',{class:'pill'},'Day '+it.day):null,q.refs.map(r=>h('span',{class:'pill good'},icon('check'),bRefLabel(r)))),
            h('div',{class:'word'},q.x.w.toLowerCase()),q.pr?h('div',{class:'pron'},`/ ${q.pr} /`):null),
          TG.rowB(2,q.x.w,say(q.x.w),fcStar(()=>IQV.bw(q.x,q.refs,BD[wn-1].days[(it.day||dn||1)-1])))),
        h('div',{class:'mean'},h('div',null,h('span',{class:'lab'},'English meaning'),h('div',{class:'en'},q.x.d)),h('div',null,h('span',{class:'lab',style:'font-family:var(--f-ui)'},'বাংলা অর্থ'),h('div',{class:'bnv'},q.x.b))),
        bWsBlock(q.x)));
  };
  return fcDeck(st,{front,back,reset:()=>bFlashItems(wn,dn)});
}

/* ---------- tags (user labels for words: category / exam name) ---------- */
const TG=(()=>{
  const SVG='<svg class="i tg2" viewBox="0 0 566 566" aria-hidden="true"><g stroke="none"><g transform="translate(54 0)"><path fill="#a30a04" d="M64.00 1.50L213.67 1.50A67.00 67.00 0 0 1 260.90 20.98L492.40 251.07A61.00 61.00 0 0 1 492.53 337.47L338.40 491.60A60.50 60.50 0 0 1 252.91 491.67L20.50 260.05A68.00 68.00 0 0 1 0.50 211.88L0.50 65.00A63.50 63.50 0 0 1 64.00 1.50Z"/><path fill="#d80800" d="M64.00 25.50L213.67 25.50A43.00 43.00 0 0 1 243.98 38.00L475.48 268.10A37.00 37.00 0 0 1 475.56 320.50L321.43 474.63A36.50 36.50 0 0 1 269.85 474.67L37.44 243.05A44.00 44.00 0 0 1 24.50 211.88L24.50 65.00A39.50 39.50 0 0 1 64.00 25.50Z"/></g><g transform="translate(0 54)"><path fill="#c39215" d="M64.00 1.50L213.67 1.50A67.00 67.00 0 0 1 260.90 20.98L492.40 251.07A61.00 61.00 0 0 1 492.53 337.47L338.40 491.60A60.50 60.50 0 0 1 252.91 491.67L20.50 260.05A68.00 68.00 0 0 1 0.50 211.88L0.50 65.00A63.50 63.50 0 0 1 64.00 1.50Z"/><path fill="#ffe53c" d="M64.00 25.50L213.67 25.50A43.00 43.00 0 0 1 243.98 38.00L475.48 268.10A37.00 37.00 0 0 1 475.56 320.50L321.43 474.63A36.50 36.50 0 0 1 269.85 474.67L37.44 243.05A44.00 44.00 0 0 1 24.50 211.88L24.50 65.00A39.50 39.50 0 0 1 64.00 25.50Z"/><path fill="#f2cb2c" d="M350 446L321.43 474.63A36.5 36.5 0 0 1 269.85 474.67L37.44 243.05A44 44 0 0 1 24.5 211.88L24.5 154.5L298 428Q316 446 340 446Z"/><circle cx="128.9" cy="130.2" r="58.9" fill="#c39215"/><circle cx="128.9" cy="130.2" r="35.2" fill="#fff"/></g></g></svg>';
  const norm=s=>String(s||'').replace(/\s+/g,' ').trim().slice(0,30);
  const store_=()=>P.tags||(P.tags={});
  const key=(fi,w)=>fi+':'+String(w).trim().toLowerCase();
  const get=(fi,w)=>{const a=store_()[key(fi,w)];return Array.isArray(a)?a:[];};
  const all=()=>{const m=new Map();Object.values(store_()).forEach(a=>(a||[]).forEach(t=>{const k=t.toLowerCase();if(!m.has(k))m.set(k,t);}));return [...m.values()].sort((a,b)=>a.localeCompare(b));};
  function put(fi,w,arr){const t=store_(),k=key(fi,w);if(arr.length)t[k]=arr;else delete t[k];persist();refresh();}
  function bi(fi,w){const f=FOLDERS[fi],k=String(w).trim().toLowerCase(),o=f&&f.words.find(x=>x.w.toLowerCase()===k);return o&&o.tg?o.tg:[];}
  function fill(el){const a=get(+el.dataset.fi,el.dataset.w),b=bi(+el.dataset.fi,el.dataset.w);el.textContent='';a.forEach(t=>el.append(h('span',{class:'tgc'},t)));el.hidden=!a.length;}
  function refresh(){document.querySelectorAll('.ztgl').forEach(fill);}
  function line(fi,w){const el=h('div',{class:'ztgl','data-fi':String(fi),'data-w':w});fill(el);return el;}
  function btn(fi,w){return h('button',{class:'say tgb',type:'button','aria-label':'Add or edit tags for this word',title:'Tags',onclick:e=>{e.stopPropagation();edit(fi,w);}},h('span',{html:SVG,style:'display:inline-flex'}));}
  /* tag button immediately to the left of the Listen block */
  /* Listen shows only its speaker icon, the same size as the tag button */
  const icOnly=b=>{if(!b)return b;[...b.childNodes].forEach(n=>{if(n.nodeType===3)n.remove();});b.classList.add('tgic');b.setAttribute('title','Listen');return b;};
  const wrap=(fi,w,sayc)=>{icOnly(sayc.querySelector('.say'));return h('div',{class:'tgw'},btn(fi,w),sayc);};
  const row=(fi,w,sayb)=>h('div',{class:'tgr'},btn(fi,w),icOnly(sayb));
  let OV=null;
  function shut(){if(!OV)return;document.removeEventListener('keydown',OV.kd,true);OV.el.remove();OV=null;document.body.style.overflow='';}
  function shell(title,sub,body){
    shut();
    const kd=e=>{if(e.key==='Escape'){e.stopPropagation();shut();}};
    const el=h('div',{class:'ztgov',role:'dialog','aria-modal':'true','aria-label':title},
      h('div',{class:'tgscrim',onclick:shut}),
      h('div',{class:'tgpanel'},
        h('div',{class:'tgtop'},h('div',null,h('b',null,title),sub?h('small',null,sub):null),h('button',{class:'tgx',type:'button','aria-label':'Close',onclick:shut},icon('x'))),
        body));
    document.body.append(el);document.body.style.overflow='hidden';
    document.addEventListener('keydown',kd,true);OV={el,kd};
    return el;
  }
  function edit(fi,w){
    const body=h('div',{class:'tgbody'});
    const inp=h('input',{type:'text',class:'tgin',maxlength:'30',placeholder:'New tag, e.g. GRE, SAT, BCS, Daily',autocomplete:'on',enterkeyhint:'done','aria-label':'New tag'});
    const add=()=>{const t=norm(inp.value);if(!t)return;const cur=get(fi,w).slice();const ex=all().find(x=>x.toLowerCase()===t.toLowerCase())||t;if(!cur.some(x=>x.toLowerCase()===ex.toLowerCase()))cur.push(ex);put(fi,w,cur);inp.value='';draw();inp.focus();};
    inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();add();}});
    const draw=()=>{
      const cur=get(fi,w),cl=cur.map(t=>t.toLowerCase()),every=all();
      body.textContent='';
      body.append(h('div',{class:'tgadd'},inp,h('button',{class:'btn primary',type:'button',onclick:add},'Add')));
      body.append(h('div',{class:'tglab'},every.length?'Tap a tag to add or remove it':'No tags yet. Type one above.'));
      body.append(h('div',{class:'tgchips'},every.map(t=>{const on=cl.includes(t.toLowerCase());return h('button',{type:'button',class:'tgchip'+(on?' on':''),'aria-pressed':String(on),onclick:()=>{put(fi,w,on?cur.filter(x=>x.toLowerCase()!==t.toLowerCase()):cur.concat(t));draw();}},on?icon('check'):null,t);})));
    };
    draw();
    const el=shell('Tags',String(w).toLowerCase(),body);
    setTimeout(()=>{try{inp.focus({preventScroll:true});}catch(_){}},60);
    return el;
  }
  function lookup(){
    const m={};
    FOLDERS.forEach((fo,fi)=>fo.words.forEach(w=>{const k=key(fi,w.w);if(!m[k])m[k]={fi,w,i:w.i};}));
    bEntries().forEach(e=>{const k=key(2,e.w.w);if(!m[k])m[k]={fi:2,w:e.w,i:e.w.i};});
    return m;
  }
  function collect(){
    const by=new Map();
    Object.entries(store_()).forEach(([k,a])=>(a||[]).forEach(t=>{const l=t.toLowerCase();if(!by.has(l))by.set(l,{name:t,keys:[]});by.get(l).keys.push(k);}));
    return [...by.values()].sort((a,b)=>a.name.localeCompare(b.name));
  }
  function overview(){
    const body=h('div',{class:'tgbody'});
    const showList=()=>{
      const L=collect();body.textContent='';
      if(!L.length){body.append(h('p',{class:'tgempty'},'No tags yet. Tap the tag icon beside Listen on any word to add one.'));return;}
      body.append(h('div',{class:'tglab'},`${L.length} ${L.length===1?'tag':'tags'}`));
      body.append(h('div',{class:'tglist'},L.map(t=>h('button',{type:'button',class:'tgrow',onclick:()=>showTag(t)},h('b',null,t.name),h('span',{class:'tgn'},String(t.keys.length)),icon('right')))));
      sub(`All tags used`);
    };
    let subEl=null;
    const sub=s=>{if(subEl)subEl.textContent=s;};
    const showTag=t=>{
      const lk=lookup();body.textContent='';
      body.append(h('button',{type:'button',class:'tgback',onclick:showList},icon('left'),'All tags'));
      body.append(h('div',{class:'tglab'},`${t.name} · ${t.keys.length} ${t.keys.length===1?'word':'words'}`));
      body.append(h('div',{class:'tglist'},t.keys.map(k=>{
        const e=lk[k],fi=+k.split(':')[0],txt=k.slice(k.indexOf(':')+1);
        if(!e)return h('div',{class:'tgword'},h('b',null,txt));
        return h('button',{type:'button',class:'tgword',onclick:()=>{shut();if(!SIDX)buildIndex();openWord(e.fi,e.i);}},
          h('span',{class:'tgwt'},h('b',null,e.w.w.toLowerCase()),e.w.t?h('em',null,POS[e.w.t]||e.w.t):null),
          h('span',{class:'tgwm'},e.w.d||''),h('span',{class:'tgwf'},FOLDERS[fi].name));
      })));
    };
    const el=shell('Tags','All tags used',body);
    subEl=el.querySelector('.tgtop small');
    showList();
    return el;
  }
  /* tags are word folders listed like Favorites. tag > one folder per book > its words. tagSheet() = all tags (side menu); tagSheet('GRE') = the folders under GRE; tagSheet('GRE',3) = the GRE words of book 3 (opened from a lesson card). The top-right button goes one level up. */
  let TS=null;
  const FOLDER_IC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
  function tagSheet(name,fi0){
    if(TS)TS();
    let cur=String(name||'').trim(),sel=(fi0==null||fi0===''||isNaN(+fi0))?null:+fi0,view=!cur?'tags':sel==null?'folders':'words';
    const ov=h('div',{class:'iqb-ov iqtg-ov',role:'dialog','aria-modal':'true','aria-label':'Tags'}),card=h('div',{class:'iqb-card'});
    const close=()=>{TS=null;ov.remove();document.removeEventListener('keydown',onk,true);};
    const onk=e=>{if(e.key==='Escape'){e.stopPropagation();close();}};
    const toast=m=>{const t=h('div',{class:'iqb-toast',role:'status'},m);document.body.append(t);setTimeout(()=>t.remove(),2200);};
    const xb=()=>h('button',{class:'iqb-x',type:'button','aria-label':'Close',onclick:close},icon('x'));
    const up=(lab,fn)=>h('button',{class:'iqb-x iqtg-folders',type:'button','aria-label':lab,title:lab,onclick:fn,html:FOLDER_IC});
    const rowKey=(fn,lab)=>({role:'button',tabindex:'0','aria-label':lab,onclick:fn,onkeydown:ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();fn();}}});
    const go=()=>h('div',{class:'iqb-ac'},h('span',{class:'iqb-mini iqtg-go','aria-hidden':'true'},icon('right')));
    const nw=n=>n+(n===1?' word':' words');
    function paint(){
      const L=collect(),t=cur?L.find(x=>x.name.toLowerCase()===cur.toLowerCase()):null,keys=t?t.keys:[];
      const byF=new Map();keys.forEach(k=>{const f=+k.split(':')[0];byF.set(f,(byF.get(f)||0)+1);});
      if(view==='words'&&sel!=null&&sel!=='all'&&!byF.has(sel))view=byF.size?'folders':'tags';
      if(view==='folders'&&!t)view='tags';
      if(view==='tags'){
        const sys=[];
        if(window.IQLM&&window.IQLM.open)sys.push(['lm-trow','Live MCQ H.F.',(window.IQLM.entries||[]).length,()=>{close();setTimeout(window.IQLM.open,60);}]);
        if(window.IQK52&&window.IQK52.open)sys.push(['k52-trow','Kaplan 52',(window.IQK52.entries||[]).length,()=>{close();setTimeout(window.IQK52.open,60);}]);
        const n=sys.length+L.length;
        card.replaceChildren(...[
          h('div',{class:'iqb-h'},h('div',null,h('b',null,'Tags'),h('small',null,n+(n===1?' tag':' tags'))),xb()),
          n?h('div',{class:'iqb-list'},sys.map(r=>h('div',Object.assign({class:'iqb-row iqtg-row '+r[0]},rowKey(r[3],'Open '+r[1])),h('div',{class:'iqb-w'},h('b',null,r[1]),h('span',null,nw(r[2]))),go())).concat(L.map(x=>h('div',Object.assign({class:'iqb-row iqtg-row'},rowKey(()=>{cur=x.name;sel=null;view='folders';paint();},'Open the tag '+x.name)),h('div',{class:'iqb-w'},h('b',null,x.name),h('span',null,nw(x.keys.length))),go())))):
            h('p',{class:'iqb-empty'},'No tags yet. Tap the tag icon beside Listen on any word to add one.')].filter(Boolean));
      }else if(view==='folders'){
        const fs=[...byF.keys()].sort((a,b)=>a-b);
        card.replaceChildren(...[
          h('div',{class:'iqb-h'},h('div',null,h('b',null,t.name),h('small',null,nw(keys.length)+' \u00b7 '+fs.length+(fs.length===1?' folder':' folders'))),h('div',{class:'iqtg-hr'},up('All tags',()=>{cur='';view='tags';paint();}),xb())),
          h('div',{class:'iqb-list'},(fs.length>1?[h('div',Object.assign({class:'iqb-row iqtg-row'},rowKey(()=>{sel='all';view='words';paint();},'All words of '+t.name)),h('div',{class:'iqb-w'},h('b',null,'All folders'),h('span',null,nw(keys.length))),go())]:[]).concat(fs.map(f=>h('div',Object.assign({class:'iqb-row iqtg-row'},rowKey(()=>{sel=f;view='words';paint();},'Open '+FOLDERS[f].name)),h('div',{class:'iqb-w'},h('b',null,FOLDERS[f].name),h('span',null,nw(byF.get(f)))),go()))))].filter(Boolean));
      }else{
        const lk=lookup(),pick=keys.filter(k=>sel==='all'||+k.split(':')[0]===sel);
        const rows=pick.map(k=>{
          const e=lk[k],txt=k.slice(k.indexOf(':')+1);
          if(!e)return h('div',{class:'iqb-row'},h('div',{class:'iqb-w'},h('b',null,txt)));
          const open=()=>{close();if(!SIDX)buildIndex();openWord(e.fi,e.i);};
          return h('div',Object.assign({class:'iqb-row iqtg-row'},rowKey(open,'Open '+e.w.w)),
            h('div',{class:'iqb-w'},h('b',null,e.w.w.toLowerCase()),e.w.p?h('i',null,'/ '+e.w.p+' /'):null,h('span',null,e.w.d||''),h('span',{class:'bn'},e.w.b||''),sel==='all'?h('span',{class:'iqtg-from'},FOLDERS[e.fi].name):null),
            go());});
        const copy=async()=>{const txt=pick.map(k=>{const e=lk[k];return e?e.w.w.toLowerCase()+' \u2014 '+(e.w.d||'')+(e.w.b?' \u2014 '+e.w.b:''):k.slice(k.indexOf(':')+1);}).join('\n');try{await navigator.clipboard.writeText(txt);toast('Copied '+pick.length+' words');}catch(e){toast('Could not copy');}};
        card.replaceChildren(...[
          h('div',{class:'iqb-h'},h('div',null,h('b',null,cur),h('small',null,(sel==='all'?'All folders':FOLDERS[sel].name)+' \u00b7 '+nw(pick.length))),h('div',{class:'iqtg-hr'},up('Folders under this tag',()=>{view='folders';paint();}),xb())),
          rows.length?h('div',{class:'iqb-list'},rows):h('p',{class:'iqb-empty'},'No words are under this tag any more.'),
          rows.length?h('div',{class:'iqb-foot'},h('button',{type:'button',class:'iqb-btn',onclick:copy},'Copy list')):null].filter(Boolean));
      }
    }
    TS=close;paint();
    ov.append(h('div',{class:'iqb-scrim',onclick:close}),card);document.body.append(ov);document.addEventListener('keydown',onk,true);
  }
  function menuBtn(){
    return h('button',{class:'mrow mtg','aria-haspopup':'dialog',onclick:()=>{menuSet(false);setTimeout(()=>tagSheet(''),180);}},
      h('span',{class:'mt'},h('b',null,'Tags'),h('small',null,'See every tag you added and the words under each')));
  }
  const rowB=(fi,w,sayb,star)=>star?h('div',{class:'tgr'},star,icOnly(sayb)):row(fi,w,sayb);
  return {line,btn,wrap,row,rowB,menuBtn,refresh,get,sheet:tagSheet};
})();
window.IQTAG={open:(n,fi)=>TG.sheet(n,fi),all:()=>TG.sheet('')};

/* ---------- motivation keys: side menu > Library > Motivation keys. Three folders: Quranic Motivation (the verses), Other motivation (the quotes), Motivation from Hadith (empty for now; fill HADITH with items shaped like the quotes). Every folder lists its keys serially; tap one to open it as a full card. ---------- */
const MKS=(()=>{
  let CL=null;
  const KEY_IC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>';
  const FOLDER_IC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
  const HD=JSON.parse(document.getElementById('hd200').textContent);
  /* 200 hadith; a long hadith is split into parts, each part is its own card (Part 1 of 2 ...) */
  const HADITH=[];HD.forEach((o,gi)=>{const n=o.p.length;o.p.forEach((t,i)=>HADITH.push({q:1,hd:1,a:'',k:'',e:t,r:o.r+(n>1?' · Part '+(i+1)+' of '+n:''),pl:o.q?'Hadith Qudsi':'Hadith',s:'“',h:(gi*137+30)%360,g:o.n}));});
  /* the same hadith, whole, for the motivation bar */
  window.IQHD=HD.map((o,gi)=>({n:o.n,t:o.t,p:o.p,r:o.r,pl:o.q?'Hadith Qudsi':'Hadith',h:(gi*137+30)%360}));
  const KF=[
    {id:'quran',t:'Quranic Motivation',one:'verse',many:'verses',list:()=>MK,empty:''},
    {id:'other',t:'Other motivation',one:'quote',many:'quotes',list:()=>MQ,empty:''},
    {id:'hadith',t:'Motivation from Hadith',one:'hadith',many:'hadith',list:()=>HADITH,count:()=>HD.length,empty:'This folder is empty for now. Motivation from Hadith will be added here.'}
  ];
  const cnt=f=>{const n=f.count?f.count():f.list().length;return n?n+' '+(n===1?f.one:f.many):'Empty for now';};
  function open(id){
    if(CL)CL();
    let cur=String(id||'');
    const ov=h('div',{class:'iqmk-ov',role:'dialog','aria-modal':'true','aria-label':'Motivation keys'}),card=h('div',{class:'iqb-card'});
    const close=()=>{CL=null;ov.remove();document.removeEventListener('keydown',onk,true);};
    const onk=e=>{if(e.key==='Escape'&&!KOV){e.stopPropagation();close();}};
    const xb=()=>h('button',{class:'iqb-x',type:'button','aria-label':'Close',onclick:close},icon('x'));
    const up=(lab,fn)=>h('button',{class:'iqb-x',type:'button','aria-label':lab,title:lab,onclick:fn,html:FOLDER_IC});
    const rowKey=(fn,lab)=>({role:'button',tabindex:'0','aria-label':lab,onclick:fn,onkeydown:ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();fn();}}});
    const go=()=>h('div',{class:'iqb-ac'},h('span',{class:'iqb-mini iqmk-go','aria-hidden':'true'},icon('right')));
    const peek=k=>{showKey(k);if(KOV)KOV.style.zIndex='170';};
    const item=(k,i)=>h('div',Object.assign({class:'iqmk-it',style:'--h:'+(k.h==null?230:k.h)},rowKey(()=>peek(k),'Open '+(k.hd?'hadith ':k.q?'quote ':'verse ')+(i+1))),
      h('span',{class:'iqmk-no','aria-hidden':'true'},String(k.g||i+1)),
      h('div',{class:'iqmk-tx'},mkMiniKids(k)));
    function paint(){
      const f=KF.find(x=>x.id===cur);
      if(!f){
        card.replaceChildren(
          h('div',{class:'iqb-h'},h('div',null,h('b',null,'Motivation keys'),h('small',null,KF.length+' folders')),xb()),
          h('div',{class:'iqb-list'},KF.map(x=>h('div',Object.assign({class:'iqb-row iqmk-row'},rowKey(()=>{cur=x.id;paint();},'Open '+x.t)),
            h('span',{class:'iqmk-fi','aria-hidden':'true',html:FOLDER_IC}),
            h('div',{class:'iqb-w'},h('b',null,x.t),h('span',null,cnt(x))),go()))));
        return;
      }
      const L=f.list();
      card.replaceChildren(
        h('div',{class:'iqb-h'},h('div',null,h('b',null,f.t),h('small',null,L.length?cnt(f)+' \u00b7 tap a card to open':'Empty for now')),h('div',{class:'iqmk-hr'},up('All folders',()=>{cur='';paint();}),xb())),
        L.length?h('div',{class:'iqb-list'},L.map(item)):h('p',{class:'iqb-empty'},f.empty));
    }
    CL=close;paint();
    ov.append(h('div',{class:'iqb-scrim',onclick:close}),card);document.body.append(ov);document.addEventListener('keydown',onk,true);
  }
  function menuBtn(){
    return h('button',{class:'mrow mtg mmk','aria-haspopup':'dialog',onclick:()=>{menuSet(false);setTimeout(()=>open(''),180);}},
      h('span',{class:'mic','aria-hidden':'true',html:KEY_IC}),
      h('span',{class:'mt'},h('b',null,'Motivation keys'),h('small',null,'Quranic, other and Hadith motivation, in folders')));
  }
  return {open,menuBtn};
})();
window.IQMKS={open:id=>MKS.open(id||'')};


/* ---------- your own example sentences: a word inside "quotes" is highlighted like every other example ---------- */
const IQX=(()=>{
  const KEY='iqra.cx',key=w=>String(w||'').trim().toLowerCase();
  const load=()=>{const o=store.get(KEY);return o&&typeof o==='object'?o:{};};
  const parse=(text,word)=>{
    text=String(text||'').replace(/\s+/g,' ').trim();
    const segs=[];let n=0,last=0,m;const re=/["\u201C\u201D]([^"\u201C\u201D]+)["\u201C\u201D]/g;
    while((m=re.exec(text))){
      if(m.index>last)segs.push(['t',text.slice(last,m.index)]);
      segs.push(['h',m[1].trim()]);n++;last=m.index+m[0].length;
    }
    if(last<text.length)segs.push(['t',text.slice(last)]);
    if(!n&&text){
      const k=key(word),stem=k.slice(0,Math.max(4,k.length-3)).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      const r=stem?new RegExp('\\b('+stem+')\\w*','i').exec(text):null;
      if(r){segs.length=0;if(r.index>0)segs.push(['t',text.slice(0,r.index)]);segs.push(['h',r[0]]);n=1;const rest=text.slice(r.index+r[0].length);if(rest)segs.push(['t',rest]);}
    }
    return {s:segs,n,l:0,c:1,t:text};
  };
  const mine=word=>(load()[key(word)]||[]).map(t=>parse(t,word));
  const applyAll=()=>{const o=load();for(const k in o)for(const t of o[k]){const e=parse(t,k);for(const F of FOLDERS)for(const w of F.words)if(key(w.w)===k&&Array.isArray(w.x))w.x.push(e);}};
  const add=(word,text)=>{
    const clean=String(text||'').replace(/\s+/g,' ').trim();
    const e=parse(clean,word.w);if(!e.s.length)return -1;
    const o=load(),k=key(word.w);(o[k]=o[k]||[]).push(clean);store.set(KEY,o);
    let idx=-1;
    for(const F of FOLDERS)for(const w of F.words)if(key(w.w)===k&&Array.isArray(w.x)){w.x.push(e);if(w===word)idx=w.x.length-1;}
    if(idx<0&&Array.isArray(word.x)){word.x.push(e);idx=word.x.length-1;}
    return idx;
  };
  const del=(word,e)=>{
    const k=key(word.w),o=load(),a=o[k]||[],i=a.indexOf(e.t);
    if(i>=0){a.splice(i,1);if(a.length)o[k]=a;else delete o[k];store.set(KEY,o);}
    const cut=w=>{if(Array.isArray(w.x)){const j=w.x.findIndex(x=>x.c&&x.t===e.t);if(j>=0)w.x.splice(j,1);}};
    for(const F of FOLDERS)for(const w of F.words)if(key(w.w)===k)cut(w);
    cut(word);
  };
  const delBtn=(word,e,done)=>{
    let armed=false,tm=0;
    const b=h('button',{type:'button',class:'cxdel','aria-label':'Delete this example',title:'Delete this example',onclick:ev=>{
      ev.stopPropagation();
      if(!armed){armed=true;b.textContent='Delete?';b.classList.add('on');tm=setTimeout(()=>{armed=false;b.textContent='\u00D7';b.classList.remove('on');},3000);return;}
      clearTimeout(tm);del(word,e);done();
    }},'\u00D7');
    return b;
  };
  const form=(word,done)=>{
    const ta=h('textarea',{class:'cxta',rows:'3',maxlength:'400',placeholder:'Type a sentence. Put the word in quotes to highlight it, e.g. She felt "nostalgia" for home.','aria-label':'New example sentence'});
    const err=h('div',{class:'cxerr',role:'alert'});
    const box=h('div',{class:'cxform',hidden:true},ta,err,h('div',{class:'cxrow'},
      h('button',{type:'button',class:'btn primary',onclick:()=>{const i=add(word,ta.value);if(i<0){err.textContent='Write a sentence first.';return;}ta.value='';err.textContent='';box.hidden=true;done(i);}},'Save example'),
      h('button',{type:'button',class:'btn ghost',onclick:()=>{ta.value='';err.textContent='';box.hidden=true;}},'Cancel')));
    return box;
  };
  const btn=(word,done)=>{
    const f=form(word,done);
    return h('div',{class:'cxadd'},h('button',{type:'button',class:'btn soft cxbtn',onclick:()=>{f.hidden=!f.hidden;if(!f.hidden)f.querySelector('textarea').focus();}},icon('plus'),'Add example'),f);
  };
  return {parse,mine,applyAll,add,del,delBtn,form,btn};
})();
window.IQX=IQX;IQX.applyAll();
/* ---------- study ---------- */
function startStudy(i){S.study={list:setWords(S.set).map(w=>w.i),idx:i};go('study');}
function study(){
  const st=S.study,n=st.list.length;
  if(st.idx>=n){
    return h('main',{class:'wrap'},h('div',{class:'card sum',style:'grid-template-columns:1fr'},
      h('span',{class:'eyebrow'},'Cards finished'),h('h2',{style:'font-size:2rem'},'Now test yourself.'),
      h('p',{style:'margin:0;color:var(--ink-2);max-width:56ch'},'Questions turn recognition into recall. That is where a word really moves into memory.'),
      h('div',{class:'row cf-main'},h('button',{class:'btn primary',onclick:()=>startPractice('gap','all')},icon('pen'),'Fill the gaps'),h('button',{class:'btn soft',onclick:()=>startPractice('closest','all')},icon('layers'),'Closest meaning'),h('button',{class:'btn vfpr',type:'button',title:'Practise in Vocab Flow style','aria-label':'V Flow practice',onclick:()=>{try{if(window.IQVFLOW&&IQVFLOW.practice){IQVFLOW.practice({fi:CUR,set:S.set,kind:'mix'});return;}}catch(e){}toast('V Flow is not ready yet.');}},vfIcon(),'V Flow')),
      h('div',{class:'row cf-sub'},h('button',{class:'btn',onclick:()=>startStudy(0)},icon('redo'),'Review cards again'),h('button',{class:'btn ghost',onclick:()=>go('set')},'Back to set'))));
  }
  const w=W[st.list[st.idx]],nbt=notesBox(w),lkp=()=>{if(!st.lk)return false;IQC.lockPop(CUR,setOf(w.i));return true;};
  return lnPage(h('main',{class:'wrap'},
    h('div',{class:'pbar'},h('div',{class:'meter'},h('i',{style:`width:${Math.round((st.idx+1)/n*100)}%`})),h('small',null,`${st.idx+1} / ${n}`)),
    h('article',{class:'card wcard lw'+(st.ref?' hasref':''),style:`--h:${wHue(w)}`},
      ghost(w),bnG(w.b),st.ref?h('span',{class:'wref',title:'Found via search'},icon('search'),st.ref):null,
      TG.line(CUR,w.w),
      h('div',{class:'head'},
        h('div',{class:'stack',style:'gap:8px'},
          greTag(w),h('div',{class:'row'},(w.t?h('span',{class:'pill brand'},POS[w.t]||w.t):null),pips(w)),
          h('div',{class:'word'},lc(w)),(w.p?h('div',{class:'pron'},`/ ${w.p} /`):null)),
        TG.wrap(CUR,w.w,h('div',{class:'sayc'},h('button',{class:'say',onclick:()=>speak(w),'aria-label':'Hear the word'},icon('say'),'Listen'),IQV.ws(w,CUR)))),
      h('div',{class:'mean'},
        h('div',null,h('span',{class:'lab'},'English meaning'),h('div',{class:'en'},w.d)),
        h('div',null,h('span',{class:'lab',style:'font-family:var(--f-ui)'},'বাংলা অর্থ'),h('div',{class:'bnv'},w.b))),
      h('div',{class:'exs'},ctxLab(w),
        w.x.map(x=>h('div',{class:'ex'+(x.c?' cxex':'')},segNodes(x.s,'mark'),x.c?IQX.delBtn(w,x,()=>{const y=window.scrollY;render();window.scrollTo(0,y);}):null)),
        IQX.btn(w,()=>{const y=window.scrollY;render();window.scrollTo(0,y);}),
        w.o.map(t=>h('div',{class:'note'},t))),greWs(w),relBlock(w)),
    h('div',{class:'navrow sbar',style:'justify-content:flex-end'},
      nbt.firstChild,
      h('div',{class:'mid'},
        h('button',{class:'btn',onclick:()=>{if(lkp())return;if(!P.w[w.i]){P.w[w.i]={b:0,due:dayNum(),t:Date.now()};persist();}st.idx++;render();}},'Still learning'),
        h('button',{class:'btn primary',onclick:()=>{if(lkp())return;if(boxOf(w.i)<1){P.w[w.i]={b:1,due:dayNum()+1,t:Date.now()};}addPractice();persist();st.idx++;render();}},icon('check'),'I know this'))),nbt),
    st.idx>0,()=>{if(lkp())return;st.idx--;render();window.scrollTo(0,0);},()=>{if(lkp())return;st.idx++;render();window.scrollTo(0,0);});
}

/* ---------- practice engine ---------- */
const STOP=new Set('a an the of to or and in on for with by at as is be one who that it its from into not very more most than something someone'.split(' '));
const toks=s=>new Set((s.toLowerCase().match(/[a-z]+/g)||[]).filter(x=>x.length>2&&!STOP.has(x)).map(x=>x.replace(/(ing|ed|es|s|ly)$/,'')));
function simDef(a,b){const A=toks(a),B=toks(b);if(!A.size||!B.size)return 0;let c=0;A.forEach(x=>{if(B.has(x))c++;});return c/Math.min(A.size,B.size);}
function distractors(w,n,strict){
  const syn=new Set(relNum(w.i,'s'));
  const base=x=>x.i!==w.i&&!syn.has(x.i)&&!lc(x).startsWith(lc(w).slice(0,5))&&!lc(w).startsWith(lc(x).slice(0,5))&&(!strict||simDef(w.d,x.d)<.5);
  const inSet=setWords(setOf(w.i)).filter(base);
  const look=shuffle(W.filter(x=>x&&base(x)&&x.t===w.t&&lc(x).slice(0,2)===lc(w).slice(0,2))).slice(0,1);
  let out=look.concat(shuffle(inSet.filter(x=>x.t===w.t&&!look.includes(x)))).slice(0,n);
  if(out.length<n) out=out.concat(shuffle(W.filter(x=>base(x)&&x.t===w.t&&setOf(x.i)!==setOf(w.i)&&!out.includes(x))).slice(0,n-out.length));
  if(out.length<n) out=out.concat(shuffle(inSet.filter(x=>!out.includes(x))).slice(0,n-out.length));
  return out;
}
function buildQ(wid,kind){
  const w=W[wid];
  const type=kind==='closest'?'closest':kind==='review'?(Math.random()<.5?'closest':'gap'):'gap';
  if(type==='closest') return {wid,type,opts:shuffle([w].concat(distractors(w,4,true))).map(x=>x.i)};
  const cand=w.x.map((x,i)=>[x,i]).filter(([x])=>x.n>0&&!x.l&&x.s.filter(g=>g[0]==='h').length===1&&iqForm.use(x,w));
  const rot=P.rot[wid]||0;P.rot[wid]=rot+1;
  const q={wid,type:cand.length?'gap':'def',ex:cand.length?cand[rot%cand.length][1]:-1};
  q.opts=shuffle([w].concat(distractors(w,4,false))).map(x=>x.i);
  return q;
}
function newSession(kind,list,label){
  try{if(window.IQVFLOW&&IQVFLOW.practice&&IQVFLOW.practice({fi:CUR,set:S.set||0,kind:(kind==='gap'||kind==='closest')?kind:'mix',ids:list.map(w=>w.i),review:kind==='review'}))return;}catch(e){}
  list=shuffle(list);
  S.prac={kind,label,queue:list.map(w=>({wid:w.i,retry:0})),pos:0,first:{},streak:0,best:0,answered:null,xp:0,flag:{},gain:0,celebrated:false,view:0,snaps:{}};
  S.prac.q=buildQ(S.prac.queue[0].wid,kind);
  go('practice');
}
function startPractice(kind,mode){
  if(kind==='gap'||kind==='closest')window.__IQPRAC=kind;
  const ws=setWords(S.set);
  let list=mode==='weak'?ws.filter(w=>boxOf(w.i)<2):ws.slice();
  if(!list.length) list=ws.slice();
  newSession(kind,list);
}
function startReview(){
  const ids=shuffle(dueIds()).slice(0,20);
  if(!ids.length)return;
  newSession('review',ids.map(i=>W[i]));
}
function answer(choice){
  const p=S.prac;if(p.answered!==null||(p.view!=null&&p.view!==p.pos))return;
  const it=p.queue[p.pos],ok=choice===it.wid;
  p.answered=choice;p.gain=0;
  if(!(it.wid in p.first)){
    p.first[it.wid]=ok;grade(it.wid,ok);addPractice();
    if(ok){p.gain=10+(p.streak+1)%5===0?15:10;}
  }else if(ok){grade(it.wid,true,1);p.gain=3;}
  if(ok){p.streak++;p.best=Math.max(p.best,p.streak);P.xp+=p.gain;p.xp+=p.gain;}
  else{
    p.streak=0;
    if(it.retry<2){p.queue.splice(Math.min(p.queue.length,p.pos+4),0,{wid:it.wid,retry:it.retry+1});}
  }
  p.snaps[p.pos]={q:p.q,answered:choice,gain:p.gain,streak:p.streak};
  tone(ok);persist();render();
}
function prevQ(){
  const p=S.prac,vi=p.view==null?p.pos:p.view;
  if(vi<=0)return;
  p.view=vi-1;render();window.scrollTo(0,0);
}
function nextQ(){
  const p=S.prac,vi=p.view==null?p.pos:p.view;
  if(vi<p.pos){p.view=vi+1;render();window.scrollTo(0,0);return;}
  if(p.answered===null)return;
  p.pos++;
  if(p.pos>=p.queue.length){go('summary');return;}
  p.answered=null;p.q=buildQ(p.queue[p.pos].wid,p.kind);p.view=p.pos;render();
}
function contBar(sn,ok,it,last,vi,live){
  const ans=sn.answered!==null;
  return h('div',{class:'contbar '+(!ans?'idle':ok?'ok':'no')},
    navBtn('prev','Previous word',vi===0,prevQ),
    h('div',{class:'cbmid','aria-live':'polite'},ans?[
      h('b',null,icon(ok?'check':'x'),ok?iqSay(1):iqSay(0)),
      h('small',null,ok?(sn.gain?`+${sn.gain} XP${sn.streak>1?` \u00b7 streak ${sn.streak}`:''}`:'Back on track'):(it.retry<2?'This word returns in a few questions':'Added to your weak list'))]:null),
    navBtn('next',last?'See results':'Next word',live&&!ans,nextQ,live&&ans?'nextBtn':null));
}
function qrEx(w){const x=(w.x||[]).filter(e=>e&&e.s).slice(0,2);return x.length?h('div',{class:'qrx'},h('span',{class:'lab'},'Quick revision'),...x.map(e=>h('p',null,segNodes(e.s,'reveal')))):null;}
function practice(){
  const p=S.prac,vi=p.view==null?p.pos:p.view,live=vi===p.pos;
  const sn=live?{q:p.q,answered:p.answered,gain:p.gain,streak:p.streak}:p.snaps[vi];
  const q=sn.q,w=W[q.wid],ans=sn.answered,it=p.queue[vi];
  const ok=ans===q.wid,last=vi+1>=p.queue.length;
  const head=h('div',null,
    h('div',{class:'pbar'},h('div',{class:'meter'},h('i',{style:`width:${Math.round((vi+(ans!==null?1:0))/p.queue.length*100)}%`})),h('small',null,`${vi+1} / ${p.queue.length}`)),
    h('div',{class:'qhead'},
      h('div',{class:'row'},h('span',{class:'pill'},p.kind==='review'?`Set ${setOf(q.wid)+1}`:`Set ${S.set+1}`),it.retry?h('span',{class:'pill amber'},it.retry===1?'Second try':'Third try'):null,p.kind==='review'?h('span',{class:'pill brand'},'Review'):null),
      h('span',{class:'pill streak'+(sn.streak?' good':'')},`Streak ${sn.streak}`)));
  if(q.type==='closest') return h('main',{class:'wrap'},head,closestCard(p,q,w,ans,ok,it),contBar(sn,ok,it,last,vi,live));
  const sentence=q.type==='gap'
    ?h('div',{class:'sent'},segNodes(w.x[q.ex].s,ans!==null?'reveal':'blank'))
    :h('div',{class:'sent'},ans!==null?h('span',{class:'slot filled'},lc(w)):h('span',{class:'slot'}),' means ',h('span',{class:'deftext',style:'display:inline;margin:0'},`"${w.d}"`));
  const showMeaning=ans!==null||(P.prefs.meanings&&q.type==='gap');
  const opts0=q.opts.map((id,k)=>{
    const o=W[id];let cls='opt';
    if(ans!==null){cls+=id===q.wid?' ok':(id===ans?' no':' dim');}
    const wantBn=(ans!==null&&(id===q.wid||id===ans))||(P.prefs.bn&&q.type==='gap');
    return h('button',{class:cls,disabled:ans!==null,onclick:()=>answer(id),'aria-label':`${k+1}. ${lc(o)}`},
      h('span',{class:'k'},ans!==null&&id===q.wid?icon('check'):ans!==null&&id===ans?icon('x'):String(k+1)),
      h('span',null,h('span',{class:'ow'},lc(o),h('small',null,POS[o.t]||o.t)),
        showMeaning?h('span',{class:'om'},o.d):null,wantBn?h('span',{class:'ob'},o.b):null));
  });
  const opts=opts0.map((b,k)=>optWrap(b,W[q.opts[k]]));
  let fb=null;
  if(ans!==null){
    const chosen=W[ans];
    fb=h('section',{class:'fb '+(ok?'ok':'no')},
      greTag(w),h('div',{class:'fbw'},h('span',{class:'word'},lc(w)),(w.t?h('span',{class:'pill brand'},POS[w.t]||w.t):null),(w.p?h('span',{class:'pron',style:'font-style:italic;color:var(--ink-2)'},`/ ${w.p} /`):null),
        h('div',{class:'sayc'},h('button',{class:'say',onclick:()=>speak(w),'aria-label':'Hear the word'},icon('say'),'Listen'),IQV.ws(w,CUR))),
      h('div',{class:'fbm'},
        h('div',null,h('span',{class:'lab'},'English meaning'),h('p',null,w.d)),
        h('div',null,h('span',{class:'lab'},'বাংলা অর্থ'),h('p',{class:'bnv'},w.b))),
      qrEx(w),
      ok?null:h('div',{class:'chosen'},'You chose ',h('b',null,lc(chosen)),': ',chosen.d,' · ',h('span',{class:'bn'},chosen.b)),
      w.o.length?h('div',{class:'note'},w.o[0]):null,greWs(w));
  }
  return h('main',{class:'wrap'},head,
    h('article',{class:'card qcard',style:`--h:${hue(setOf(w.i))}`},
      ans!==null?ghost(w):null,ans!==null?bnG(w.b):null,
      h('div',{class:'prompt'},q.type==='gap'?'Choose the word that best completes the sentence':'Choose the word that matches this meaning'),
      sentence,
      h('div',{class:'opts',role:'group','aria-label':'Choices'},opts),fb),
    contBar(sn,ok,it,last,vi,live));
}
function closestCard(p,q,w,ans,ok,it){
  const answered=ans!==null;
  const chips=answered?q.opts.map((id,k)=>{const isOk=id===q.wid,isNo=id===ans&&!isOk;return optWrap(h('div',{class:'copt done '+(isOk?'ok':isNo?'no':'dim'),'aria-label':(isOk?'Correct: ':isNo?'Your choice: ':'')+W[id].d},h('span',{class:'k'},isOk?icon('check'):isNo?icon('x'):String(k+1)),h('span',{class:'t'},h('b',{class:'cw'},lc(W[id])),' · ',W[id].d)),W[id]);}):null;
  const flag=id=>{
    if(!P.w[id])P.w[id]={b:0,due:dayNum(),t:Date.now()};else P.w[id]={b:0,due:dayNum(),t:Date.now()};
    p.flag[id]=1;persist();render();
  };
  const options=(answered?[q.wid]:q.opts).map((id,k)=>{
    const o=W[id];
    if(!answered) return h('button',{class:'copt',onclick:()=>answer(id),'aria-label':`${k+1}. ${o.d}`},h('span',{class:'k'},String(k+1)),h('span',{class:'t'},o.d));
    const isOk=id===q.wid,isNo=id===ans&&!isOk;
    const ex=o.x[0];
    return h('article',{class:'lcard '+(isOk?'ok':isNo?'no':''),style:`--h:${hue(setOf(o.i))};animation-delay:${k*50}ms`},
      ghost(o,true),
      h('div',{class:'lh'},h('span',{class:'lw'},lc(o)),h('span',{class:'pill '+(isOk?'good':isNo?'bad':'')},isOk?'Closest meaning':isNo?'Your choice':'Also worth knowing'),h('span',{class:'lp'},o.p?h('span',{class:'pron-x'},`/ ${o.p} /  `):null,POS[o.t]||o.t)),
      h('div',{class:'lm'},o.d),h('div',{class:'lb'},o.b),
      ex?h('div',{class:'lx'},segNodes(ex.s,'mark')):null,greWs(o),
      h('div',{class:'lrow'},
        h('span',{class:'lsmall'},isOk?'This is the meaning you were looking for.':`This meaning belongs to ${lc(o)}, not ${lc(w)}.`),
        h('div',{class:'row',style:'gap:8px'},
          h('div',{class:'sayc'},h('button',{class:'mini',onclick:()=>speak(o),'aria-label':`Hear ${lc(o)}`},icon('say'),'Listen'),IQV.ws(o,CUR,true)),
          (isOk&&ok)?null:h('button',{class:'mini'+(p.flag[id]?' on':''),disabled:!!p.flag[id],onclick:()=>flag(id)},icon(p.flag[id]?'check':'plus'),p.flag[id]?'In your review':'Review later'))));
  });
  return h('article',{class:'card qcard',style:`--h:${hue(setOf(w.i))}`},
    ghost(w),
    h('div',{class:'prompt'},'Which meaning is closest to this word?'),
    h('div',{class:'cm-word'},
      greTag(w),h('div',{class:'row'},(w.t?h('span',{class:'pill brand'},POS[w.t]||w.t):null),pips(w),h('button',{class:'say',onclick:()=>speak(w),'aria-label':'Hear the word'},icon('say'),'Listen')),
      h('div',{class:'word'},lc(w)),(w.p?h('div',{class:'pron'},`/ ${w.p} /`):null)),
    answered?h('div',null,h('div',{class:'opts',role:'group','aria-label':'Your answer'},chips),h('div',{class:'sub-h'},'Study the correct word'),h('div',{class:'lcards reveal'},options)):h('div',{class:'opts',role:'group','aria-label':'Meanings'},options));
}
function summary(){
  const p=S.prac,ids=Object.keys(p.first).map(Number);
  const right=ids.filter(i=>p.first[i]).length,tot=ids.length,pct=tot?Math.round(right/tot*100):0;
  const missed=ids.filter(i=>!p.first[i]).map(i=>W[i]);
  const C2=2*Math.PI*58;
  const msg=pct>=90?'Excellent. These words are getting secure.':pct>=70?'Solid. A second pass will lock them in.':'A useful start. Review the cards, then go again.';
  if(pct>=80&&!p.celebrated){p.celebrated=true;setTimeout(confetti,150);}
  const again=p.kind==='review'?()=>startReview():()=>startPractice(p.kind,missed.length?'weak':'all');
  return h('main',{class:'wrap'},
    h('section',{class:'card sum'},
      h('div',{class:'donut'},h('span',{html:`<svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="58" fill="none" stroke="var(--surface-2)" stroke-width="14"/><circle cx="70" cy="70" r="58" fill="none" stroke="var(--brand)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${(C2*pct/100).toFixed(1)} ${C2.toFixed(1)}"/></svg>`}),
        h('div',{class:'c'},h('div',null,`${pct}%`,h('small',null,`${right} of ${tot} first try`)))),
      h('div',{class:'stack',style:'gap:12px'},
        h('span',{class:'eyebrow'},p.kind==='review'?'Daily review':`Set ${S.set+1} · ${p.kind==='closest'?'Closest meaning':'Fill the gaps'}`),
        h('h2',{style:'font-size:1.9rem'},msg),
        h('div',{class:'gain'},h('span',{class:'pill brand'},icon('bolt'),`+${p.xp} XP`),h('span',{class:'pill'},`Best streak ${p.best}`),h('span',{class:'pill amber'},icon('flame'),`${streak()} day streak`)),
        h('div',{class:'row'},
          h('button',{class:'btn primary',onclick:again},icon('redo'),p.kind==='review'?'Review more':missed.length?'Practice weak words':'Go again'),
          p.kind==='review'?null:h('button',{class:'btn soft',onclick:()=>startPractice(p.kind==='closest'?'gap':'closest','all')},icon(p.kind==='closest'?'pen':'layers'),p.kind==='closest'?'Fill the gaps':'Closest meaning'),
          p.kind==='review'?null:h('button',{class:'btn',onclick:()=>go('settables')},icon('grid'),'Match tables'),
          h('button',{class:'btn ghost',onclick:()=>p.kind==='review'?go('home'):go('set')},p.kind==='review'?'Home':'Back to set')))),
    missed.length?h('div',{class:'sec-title'},h('h2',null,'Words to revisit'),h('span',{class:'eyebrow'},`${missed.length} missed on the first try`)):null,
    h('div',{class:'missed'},missed.map(w=>h('div',{class:'mrow'},h('b',null,lc(w)),h('span',null,w.d,' · ',h('span',{class:'bn'},w.b))))));
}

/* ---------- matching tables ---------- */
const LET='abcdefghijklmnopqrstuvwxyz';
/* For every word: the first Quick Quiz table that holds it and the meaning that table gives it. */
function buildQSRC(){const m={};QZ.forEach(q=>{const dm={};q.df.forEach(d=>{dm[d.l]=d.d;});q.it.forEach(it=>{if(it.v>=0&&!(it.v in m))m[it.v]={n:q.n,d:dm[it.k]};});});return m;}
let QSRC=buildQSRC();
/* Tables built from one set only: words in A to Z order, split into tables of 8 or 9, plus one table with the whole set. */
function setTableDefs(s){
  const pool=setWords(s).map(w=>{const o=QSRC[w.i];return{w:lc(w),b:w.b,v:w.i,d:o?o.d:w.d,src:o?o.n:0};}).sort((a,b)=>a.w.localeCompare(b.w));
  const n=pool.length,k=Math.max(1,Math.ceil(n/9)),base=Math.floor(n/k),extra=n%k,defs=[];
  let at=0;
  for(let i=0;i<k;i++){const sz=base+(i<extra?1:0);defs.push({key:`s${s+1}-${i+1}`,title:`Set ${s+1} \u00b7 Table ${i+1}`,short:`Table ${i+1}`,words:pool.slice(at,at+sz)});at+=sz;}
  if(k>1)defs.push({key:`s${s+1}-all`,title:`Set ${s+1} \u00b7 All ${n} words`,short:`All ${n} words`,words:pool.slice()});
  try{window.IQMW&&IQMW.tables&&IQMW.tables(s,defs,setWords(s),lc);}catch(e){}
  return defs;
}
function buildSetQuiz(def){
  const texts=[];def.words.forEach(it=>{if(!texts.includes(it.d))texts.push(it.d);});
  const df=shuffle(texts).map((d,i)=>({l:LET[i],d})),lk={};df.forEach(x=>{lk[x.d]=x.l;});
  return{n:def.key,title:def.title,short:def.short,own:true,it:def.words.map(it=>({w:it.w,k:lk[it.d],b:it.b,v:it.v,src:it.src})),df,alt:[]};
}
function findQuiz(n){
  if(typeof n==='string'){const m=/^s(\d+)-(.+)$/.exec(n);if(!m)return null;const def=setTableDefs(+m[1]-1).find(d=>d.key===n);return def?buildSetQuiz(def):null;}
  return QZ.find(x=>x.n===n)||null;
}
/* All 86 Quick Quiz tables, mixed across sets */
function quizlist(){
  return h('main',{class:'wrap'},
    h('div',{class:'sec-title',style:'margin-top:26px'},h('h2',null,'Match tables'),h('span',{class:'eyebrow'},`all ${QZ.length} tables`)),
    h('p',{style:'color:var(--ink-2);margin:0 0 16px;max-width:60ch'},'Pair each word with its meaning, exactly like your Quick Quiz pages. These tables mix words from every set. Some meanings are shared by two words. Each word is tagged with its set.'),
    h('div',{class:'row',style:'margin-bottom:16px'},h('button',{class:'btn primary',onclick:()=>startQuiz(QZ[Math.floor(Math.random()*QZ.length)].n,'quizlist')},icon('mix'),'Random table')),
    h('div',{class:'qtiles'},QZ.map(q=>{
      const b=P.best[q.n];
      return h('button',{class:'qt',onclick:()=>startQuiz(q.n,'quizlist')},
        h('b',null,`Table ${q.n}`),
        h('span',{class:'rng'},`${q.it[0].w.toLowerCase()} to ${q.it[q.it.length-1].w.toLowerCase()}`),
        h('div',{class:'row'},h('span',{class:'pill'},`${q.it.length} words`),b!=null?h('span',{class:'pill good'},`Best ${b}/${q.it.length}`):null));
    })));
}
/* Tables inside one set: only the words of that set */
function settables(){
  const s=S.set,defs=setTableDefs(s),ws=setWords(s),miss=ws.filter(w=>!QSRC[w.i]);
  return h('main',{class:'wrap'},
    h('div',{class:'sec-title',style:'margin-top:26px'},h('h2',null,`Set ${s+1} match tables`),h('span',{class:'eyebrow'},`only the ${ws.length} words of this set`)),
    h('p',{style:'color:var(--ink-2);margin:0 0 16px;max-width:60ch'},'Every table is made from the words of this set alone, with the same meanings your Quick Quiz tables give them. Tap a word, then its meaning.'),
    miss.length?h('p',{class:'note',style:'margin:0 0 16px'},`${miss.length===1?'This word is':'These words are'} not in your Quick Quiz tables, so ${miss.length===1?'its meaning comes':'their meanings come'} from the word card: ${miss.map(w=>lc(w)).join(', ')}.`):null,
    h('div',{class:'qtiles'},defs.map(d=>{
      const b=P.best[d.key],n=d.words.length;
      return h('button',{class:'qt',onclick:()=>startQuiz(d.key,'settables')},
        h('b',null,d.short),
        h('span',{class:'rng'},`${d.words[0].w} to ${d.words[n-1].w}`),
        h('div',{class:'row'},h('span',{class:'pill'},`${n} words`),b!=null?h('span',{class:'pill good'},`Best ${b}/${n}`):null));
    })));
}
function startQuiz(n,from){
  const q=findQuiz(n);if(!q)return;
  S.quiz={n,q,from:from||(S.quiz&&S.quiz.from)||'quizlist',assign:q.it.map(()=>null),sel:null,checked:false};
  go('quiz');
}
function isCorrect(q,i,a){
  const v=a[i];if(!v)return false;if(v===q.it[i].k)return true;
  for(const g of q.alt){if(g.includes(i)){const keys=g.map(j=>q.it[j].k);if(keys.includes(v))return !g.filter(j=>j!==i).map(j=>a[j]).includes(v);}}
  return false;
}
function pickW(i){
  const Z=S.quiz;if(Z.checked)return;
  if(Z.sel&&Z.sel.t==='d'){Z.assign[i]=Z.sel.v;Z.sel=null;}
  else if(Z.sel&&Z.sel.t==='w'&&Z.sel.v===i){Z.sel=null;}
  else Z.sel={t:'w',v:i};
  render();
}
function pickD(l){
  const Z=S.quiz;if(Z.checked)return;
  if(Z.sel&&Z.sel.t==='w'){Z.assign[Z.sel.v]=l;Z.sel=null;}
  else if(Z.sel&&Z.sel.t==='d'&&Z.sel.v===l){Z.sel=null;}
  else Z.sel={t:'d',v:l};
  render();
}
function checkQuiz(){
  const Z=S.quiz,q=Z.q;Z.checked=true;
  const score=q.it.filter((_,i)=>isCorrect(q,i,Z.assign)).length;
  Z.score=score;P.best[q.n]=Math.max(P.best[q.n]||0,score);
  q.it.forEach((it,i)=>{if(it.v>=0&&isCorrect(q,i,Z.assign)&&boxOf(it.v)<3)grade(it.v,true,3);});
  P.xp+=score*2;touchDay();persist();try{window.IQG&&IQG.quiz(FOLDERS[CUR].id,'t'+q.n,score,q.it.length,Z);}catch(e){}render();
  if(score===q.it.length)setTimeout(confetti,150);
  const r=document.getElementById('qresult');if(r)r.scrollIntoView({block:'start',behavior:'smooth'});
}
function quiz(){
  const Z=S.quiz,q=Z.q,done=Z.checked,title=q.title||`Table ${q.n}`;
  const matched=Z.assign.filter(Boolean).length;
  const tagsFor=l=>Z.assign.map((a,i)=>a===l?i+1:null).filter(x=>x);
  const dText=l=>q.df.find(d=>d.l===l).d;
  const left=h('div',{class:'mcol'},h('h3',null,'Words'),q.it.map((it,i)=>{
    const a=Z.assign[i],good=done&&isCorrect(q,i,Z.assign);
    let cls='mw';if(a)cls+=' paired';if(Z.sel&&Z.sel.t==='w'&&Z.sel.v===i)cls+=' sel';if(done)cls+=good?' ok':' bad';
    const tag=!q.own&&it.v>=0?`Set ${setOf(it.v)+1}`:null;
    const row=h('button',{class:cls,onclick:()=>pickW(i),disabled:done,'aria-label':`Word ${i+1} ${it.w}`},
      h('span',{class:'no'},String(i+1)),
      h('span',{class:'t'},it.w.toLowerCase(),tag?h('span',{class:'inset'},tag):null),
      h('span',{class:'asg'},done&&!good?icon('x'):done&&good?icon('check'):(a||'')));
    if(!done) return row;
    const ans=q.it[i].k;
    return h('div',{class:'mwrap'},row,h('div',{class:'mans'},
      good?h('span',null,'Meaning: ',h('b',null,dText(ans))):h('span',null,h('span',{class:'wrong'},a?`You chose ${a}. ${dText(a)}`:'Not matched'),' \u2192 correct: ',h('b',null,`${ans}. ${dText(ans)}`)),
      h('span',{class:'bn'},it.b),
      q.own?h('span',{class:'lsmall'},it.src?`Quick Quiz Table ${it.src}`:'Meaning from the word card'):null));
  }));
  const right=h('div',{class:'mcol'},h('h3',null,'Meanings'),q.df.map(d=>{
    const tg=tagsFor(d.l);let cls='md';if(Z.sel&&Z.sel.t==='d'&&Z.sel.v===d.l)cls+=' sel';
    return h('button',{class:cls,onclick:()=>pickD(d.l),disabled:done,'aria-label':`Meaning ${d.l}`},
      h('span',{class:'no'},d.l),h('span',{class:'t'},d.d),h('span',{class:'tags'},tg.map(n=>h('i',null,String(n)))));
  }));
  const result=done?h('section',{class:'card sum',id:'qresult',style:'margin-top:16px'},
    h('div',{class:'stack',style:'gap:8px'},h('span',{class:'eyebrow'},`${title} \u00b7 result`),h('h2',{style:'font-size:1.8rem'},`${Z.score} of ${q.it.length} correct`),
      h('p',{style:'margin:0;color:var(--ink-2)'},'Each word below shows its correct meaning and its Bangla meaning.'))):null;
  const hasShared=q.it.length>q.df.length;
  return h('main',{class:'wrap'},
    h('div',{class:'sec-title',style:'margin-top:24px'},h('h2',null,title),h('span',{class:'eyebrow'},done?'checked':'tap a word, then its meaning')),
    hasShared?h('p',{style:'margin:0 0 6px;color:var(--ink-2);font-size:.92rem'},'In this table some meanings belong to two words, so one meaning can be used twice.'):null,
    result,
    h('div',{class:'mt'},left,right),
    h('div',{class:'stickybar'},
      h('span',{style:'font-weight:600;font-variant-numeric:tabular-nums'},done?`${Z.score} / ${q.it.length}`:`${matched} of ${q.it.length} matched`),
      h('div',{class:'row'},
        done?[h('button',{class:'btn',onclick:()=>startQuiz(q.n)},icon('redo'),'Try again'),h('button',{class:'btn primary',onclick:()=>go(Z.from||'quizlist')},'More tables',icon('right'))]
            :[h('button',{class:'btn ghost',onclick:()=>{Z.assign=q.it.map(()=>null);Z.sel=null;render();},disabled:!matched},'Clear'),
              h('button',{class:'btn primary',onclick:checkQuiz,disabled:!matched},icon('check'),'Check answers')])));
}

/* ---------- search: words, English meanings, Bangla meanings of the word list ---------- */
const SB={sc:new Set(),q:'',sel:0,flat:[],open:false,active:false,wrap:null,input:null,panel:null,clear:null,sico:null};
const isBn=t=>/[\u0980-\u09FF]/.test(t);
const nzL=t=>String(t==null?'':t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').toLowerCase().replace(/[\u200c\u200d]/g,'').replace(/[\u2018\u2019]/g,"'");
const tokE=t=>t.match(/[a-z]+/g)||[];
function stem(t){
  if(t.length<4)return t;
  if(/ies$|ied$/.test(t))return t.slice(0,-3)+'y';
  let r=t.replace(/(ing|ed|es|ly|s)$/,'');if(r.length<3)r=t;
  r=r.replace(/e$/,'');
  return r.replace(/([^aeiou])\1$/,'$1');
}
function lev(a,b,max,pre){
  /* typo distance: swapped neighbours count as one; pre=true compares with the start of a longer word */
  if(pre?b.length<a.length-max:Math.abs(a.length-b.length)>max)return max+1;
  const n=pre?Math.min(b.length,a.length+max):b.length;
  let two=null,prev=Array.from({length:n+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    const cur=[i];let mn=i;
    for(let j=1;j<=n;j++){
      let c=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
      if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c=Math.min(c,two[j-2]+1);
      cur[j]=c;if(c<mn)mn=c;
    }
    if(mn>max)return max+1;two=prev;prev=cur;
  }
  return pre?Math.min(...prev):prev[n];
}
const sentencesOf=w=>w.x.map(x=>x.s.map(sg=>sg[1]).join(''));
let SIDX=null,EIDX={};
const bEntries=()=>{const out=[];BD.forEach(Wk=>Wk.days.forEach((D,di)=>D.words.forEach((x,k)=>out.push({fi:2,w:{i:(Wk.n-1)*20+di*5+k,w:x.w,p:x.p||'',t:'',d:x.d||'',b:x.b||'',x:[],o:[],_bw:Wk.n,_bd:di+1,_k:k}}))));return out;};
const ALLN=()=>FOLDERS.reduce((a,f)=>a+f.words.length,0)+BD.reduce((a,Wk)=>a+Wk.days.reduce((c,D)=>c+D.words.length,0),0);
const relEntries=()=>{const out=[],seen=new Set();FOLDERS.forEach((fo,fi)=>{const rl=fo.rel||{};Object.keys(rl).forEach(k=>{['s','a'].forEach(t=>(rl[k][t]||[]).forEach(e=>{if(typeof e==='number'||!e||!e.w)return;const key=fi+':'+nzL(e.w);if(seen.has(key))return;seen.add(key);const hi=+k;out.push({fi,w:{i:hi,w:e.w,p:'',t:'',d:e.d||'',b:e.b||'',x:e.x?[{s:[['t',e.x]],n:1,l:0}]:[],o:[],_rel:fo.words[hi]?fo.words[hi].w:''}});}));});});return out;};
let WARM=null;
const idxKey=x=>JSON.stringify([x.fi,x.w]);
const idxSrc=()=>[].concat(...FOLDERS.map((fo,fi)=>fo.words.map(w=>({fi,w}))),relEntries(),bEntries());
function idxOne({fi,w}){
  const spl=/[\s;,()\u0964\-]+/;
    const wn=nzL(w.w),forms=new Set(),gb=[];
    w.x.forEach(x=>x.s.forEach(sg=>{if(sg[0]==='h')forms.add(nzL(sg[1]));else if(sg[0]==='g')gb.push(nzL(sg[2]));}));
    forms.delete(wn);
    const dn=nzL(w.d),bn=nzL(w.b),ex=nzL(sentencesOf(w).join(' | ')+' | '+(w.o||[]).join(' | ')),dtok=tokE(dn),extok=tokE(ex);
    return{w,fi,wn,wstem:stem(wn),wparts:wn.split(/[\s\-']+/).filter(Boolean),forms:[...forms],
      d:dn,dseg:dn.split(/[;,]/).map(x=>x.trim()).filter(Boolean),dtok,dstem:new Set(dtok.map(stem)),
      b:bn,bseg:bn.split(/[;,\u0964]/).map(x=>x.trim()).filter(Boolean),btok:bn.split(spl).filter(Boolean),
      extok,exstem:new Set(extok.map(stem)),gb:gb.join(' | '),ptok:tokE(nzL(w.p)),
      hay:[wn,stem(wn),[...forms].join(' '),dn,dtok.map(stem).join(' '),bn,ex,extok.map(stem).join(' '),gb.join(' | '),nzL(w.p)].join('\n')};
}
function buildIndex(){
  /* built from the data as it is now; words prepared earlier and unchanged since are reused */
  SIDX=idxSrc().map(x=>{const c=WARM&&WARM.get(idxKey(x));return c?Object.assign({},c,x):idxOne(x);});WARM=null;
  EIDX={};SIDX.forEach(e=>{if(!e.w._rel)EIDX[e.fi+':'+e.w.i]=e;});
}
function scoreTok(e,tk){
  let s=0,f='',m=null;
  const up=(v,fl,mm)=>{if(v>s){s=v;f=fl;m=mm==null?null:mm;}};
  if(isBn(tk)){
    if(e.bseg.includes(tk))up(700,'bn');
    else if(e.btok.includes(tk))up(640,'bn');
    else if(e.bseg.some(x=>x.startsWith(tk)))up(600,'bn');
    else if(e.btok.some(x=>x.startsWith(tk)))up(540,'bn');
    else if(e.b.includes(tk))up(470,'bn');
    if(!s&&e.gb.includes(tk))up(150,'bg');
    return{s,f,m};
  }
  const L=tk.length,st=stem(tk);
  if(e.wn===tk)up(1000,'word');
  else if(e.forms.includes(tk))up(950,'form',tk);
  else if(e.wn.startsWith(tk))up(900-Math.min(60,e.wn.length-L),'word');
  else if(e.wparts.some(x=>x===tk||x.startsWith(tk)))up(840,'word');
  if(L>=4&&st.length>=3&&st===e.wstem)up(870,'form');
  if(L>=3){
    const fm=e.forms.find(x=>x.startsWith(tk));if(fm)up(800,'form',fm);
    if(e.wn.includes(tk))up(700,'word');
  }
  if(e.dseg.includes(tk))up(640,'en');
  if(e.dtok.includes(tk))up(600,'en');
  if(L>=3){
    if(st.length>=3&&e.dstem.has(st))up(560,'en');
    if(e.dtok.some(x=>x.startsWith(tk)))up(500,'en');
    if(e.extok.includes(tk)||(st.length>=3&&e.exstem.has(st)))up(180,'ex');
    if(e.ptok.includes(tk))up(120,'pron');
  }
  if(L>=5&&e.d.includes(tk))up(300,'en');
  return{s,f,m};
}
const ESTOP=new Set('a an the of to or and in on for with by at as is be it its who that not'.split(' '));
const BSTOP=new Set(['\u0995\u09B0\u09BE','\u09B9\u0993\u09AF\u09BC\u09BE','\u0995\u09B0\u09C7','\u09B9\u09AF\u09BC','\u098F\u09AC\u0982','\u0993','\u09AC\u09BE','\u09AF\u09C7','\u098F\u0995\u099F\u09BF','\u09B9\u09AF\u09BC\u09C7','\u09A5\u09C7\u0995\u09C7']);
function parseQuery(raw){
  const q=nzL(raw).replace(/[^\p{L}\p{M}\s'\-]/gu,' ').replace(/\s+/g,' ').trim();
  let toks=q?q.split(' ').map(t=>t.replace(/^[-']+|[-']+$/g,'')).filter(Boolean):[];
  const keep=toks.filter(t=>!(isBn(t)?BSTOP.has(t):ESTOP.has(t)));
  if(keep.length)toks=keep;
  return{q,toks};
}
const phrase=(t,q)=>isBn(q)?t.includes(q):(' '+t.replace(/[;,()]/g,' ').replace(/\s+/g,' ')+' ').includes(' '+q+' ');
function rank(list,q,toks){
  const rows=[];
  /* quick pre-check: skip a word that cannot match before the full scoring */
  const need=toks.map(tk=>[tk,isBn(tk)?tk:stem(tk)]);
  for(const e of list){
    if(!need.every(([a,b])=>e.hay.includes(a)||e.hay.includes(b)))continue;
    let sum=0,best=null,ok=true;
    for(const tk of toks){const r=scoreTok(e,tk);if(!r.s){ok=false;break;}sum+=r.s;if(!best||r.s>best.s)best=r;}
    if(!ok)continue;
    let sc=sum/toks.length;
    if(toks.length>1){if(e.wn===q)sc+=300;else{if(phrase(e.d,q))sc+=140;if(phrase(e.b,q))sc+=140;}}
    sc-=best.f==='en'?Math.min(30,e.d.length/8):best.f==='bn'?Math.min(30,e.b.length/6):0;
    rows.push({e,s:sc,f:best.f,m:best.m});
  }
  const ord=(a,b)=>b.s-a.s||a.e.wn.length-b.e.wn.length||a.e.fi-b.e.fi||a.e.w.i-b.e.w.i;
  rows.sort(ord);
  let fuzzy=[];
  if(toks.length===1&&!isBn(toks[0])&&toks[0].length>=3&&!rows.some(r=>r.f==='word'||r.f==='form')){
    const tk=toks[0],mx=tk.length>=6?2:1,have=new Set(rows.map(r=>r.e));
    for(const e of list){
      if(have.has(e)||(tk.length<5&&e.wn[0]!==tk[0]))continue;
      let d=lev(tk,e.wn,mx),part=0;for(const fm of e.forms)d=Math.min(d,lev(tk,fm,mx));
      const pd=lev(tk,e.wn,mx,true);if(pd<d){d=pd;part=1;}
      if(d<=mx)fuzzy.push({e,s:400-d*50-part*20+(e.wn[0]===tk[0]?5:0)+([...e.wn].sort().join('')===[...tk].sort().join('')?10:0),f:'fuzzy',m:e.wn});
    }
    fuzzy.sort(ord);const seen=new Set();fuzzy=fuzzy.filter(r=>{seen.add(r.e.wn);return seen.size<=8;}).slice(0,20);
  }
  return{rows,fuzzy};
}
function runSearch(raw){
  if(!SIDX)buildIndex();
  const {q,toks}=parseQuery(raw);
  if(!toks.length)return{q,toks,rows:[],fuzzy:[]};
  return Object.assign({q,toks},rank(SIDX,q,toks));
}
/* Web Worker: the matching runs in the background so typing and scrolling never wait for it.
   It is built from the same functions as above, and the page does the work itself if a worker cannot run. */
const SW_={w:null,dead:false,sent:null,n:0,cb:{}};
function searchWorker(){
  if(SW_.w||SW_.dead)return SW_.w;
  try{
    const src=['const isBn='+isBn,'const phrase='+phrase,''+stem,''+lev,''+scoreTok,''+rank,
      "let L=[];onmessage=function(ev){const m=ev.data;if(m.list){L=m.list;return;}const R=rank(L,m.q,m.toks);const slim=r=>[r.e.n,r.s,r.f,r.m];postMessage({id:m.id,rows:R.rows.map(slim),fuzzy:R.fuzzy.map(slim)});};"].join(';\n');
    const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));
    SW_.w=new Worker(url);
    SW_.w.onmessage=ev=>{const d=ev.data,c=SW_.cb[d.id];delete SW_.cb[d.id];if(c)c(d);};
    SW_.w.onerror=()=>{SW_.dead=true;SW_.w=null;const c=Object.values(SW_.cb);SW_.cb={};c.forEach(x=>x(null));};
  }catch(e){SW_.dead=true;SW_.w=null;}
  return SW_.w;
}
function sendList(W){
  if(SW_.sent!==SIDX){W.postMessage({list:SIDX.map((e,n)=>Object.assign({},e,{n,w:{i:e.w.i}}))});SW_.sent=SIDX;}
}
/* prepare the search in small slices after the app has opened, so the first search does not freeze the screen */
function warmSearch(pass){
  if(SIDX)return;
  const src=idxSrc();let i=0;WARM=WARM||new Map();
  const step=()=>{
    if(SIDX)return;
    const t=performance.now();while(i<src.length&&performance.now()-t<12){const x=src[i++],k=idxKey(x);if(!WARM.has(k))WARM.set(k,idxOne(x));}
    if(i<src.length){setTimeout(step,30);return;}
    searchWorker();
    /* some word lists arrive later: look again twice and prepare only what is new */
    if(pass<3)setTimeout(()=>warmSearch(pass+1),8000);
  };
  step();
}
function searchLater(raw,done){
  if(!SIDX)buildIndex();
  const {q,toks}=parseQuery(raw),W=toks.length&&searchWorker();
  if(!W){done(runSearch(raw));return;}
  const list=SIDX;
  try{
    sendList(W);
    const id=++SW_.n,back=r=>({e:list[r[0]],s:r[1],f:r[2],m:r[3]});
    SW_.cb[id]=d=>done(d?{q,toks,rows:d.rows.map(back),fuzzy:d.fuzzy.map(back)}:runSearch(raw));
    W.postMessage({id,q,toks});
  }catch(e){SW_.dead=true;done(runSearch(raw));}
}
function markText(text,toks){
  const ns=String(text).normalize('NFC'),low=nzL(ns);
  if(low.length!==ns.length)return[ns];
  const rg=[],esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  toks.forEach(tk=>{
    if(isBn(tk)){let i=low.indexOf(tk);while(i>=0){rg.push([i,i+tk.length]);i=low.indexOf(tk,i+tk.length);}return;}
    const tryPat=(pat,ext)=>{
      const re=new RegExp('(^|[^a-z])('+esc(pat)+')([a-z]*)','g');let m,found=false;
      while((m=re.exec(low))){const a=m.index+m[1].length;rg.push([a,a+m[2].length+(ext?m[3].length:0)]);found=true;if(m[0].length===0)re.lastIndex++;}
      return found;
    };
    if(tryPat(tk,false))return;
    const st=stem(tk);
    if(st.length>=3&&st!==tk&&tryPat(st,true))return;
    const i=low.indexOf(tk);if(i>=0)rg.push([i,i+tk.length]);
  });
  if(!rg.length)return[ns];
  rg.sort((a,b)=>a[0]-b[0]);
  const mg=[rg[0].slice()];
  for(let k=1;k<rg.length;k++){const l=mg[mg.length-1];if(rg[k][0]<=l[1])l[1]=Math.max(l[1],rg[k][1]);else mg.push(rg[k].slice());}
  const out=[];let at=0;
  mg.forEach(([a,b])=>{if(a>at)out.push(ns.slice(at,a));out.push(h('mark',null,ns.slice(a,b)));at=b;});
  if(at<ns.length)out.push(ns.slice(at));
  return out;
}
function snippet(w,r,toks){
  const has=(t,tk)=>{const n=nzL(t);return n.includes(tk)||(!isBn(tk)&&stem(tk).length>=3&&n.includes(stem(tk)));};
  let t=null;
  if(r.f==='ex'){
    const pool=sentencesOf(w).concat(w.o||[]);
    t=pool.find(x=>toks.every(tk=>has(x,tk)))||pool.find(x=>toks.some(tk=>has(x,tk)));
  }else if(r.f==='bg'){
    for(const x of w.x){for(const sg of x.s){if(sg[0]==='g'&&toks.some(tk=>has(sg[2],tk))){t=sg[1]+' \u2014 '+sg[2];break;}}if(t)break;}
  }
  if(!t)return null;
  const n=nzL(t);let at=0;
  if(n.length===t.length){const ix=toks.map(tk=>n.indexOf(tk)).filter(i=>i>=0);if(ix.length)at=Math.max(0,Math.min(...ix)-50);}
  const cut=t.slice(at,at+130);
  return h('div',{class:'sr-x'},at>0?'\u2026':'',markText(cut,toks),at+130<t.length?'\u2026':'');
}
const GROUPS=[['Words',['word','form']],['English meaning',['en']],['\u09AC\u09BE\u0982\u09B2\u09BE \u0985\u09B0\u09CD\u09A5',['bn']],['Close spellings',['fuzzy']],['In examples and notes',['ex','bg','pron']]];
const WHY={form:'Form of this word',fuzzy:'Close spelling',ex:'In an example or note',bg:'Bangla hint in an example',pron:'Pronunciation'};
const PAGE=40;
function resultRow(r,idx,toks){
  const w=r.e.w,bs=r.e.fi===2,s=bs?0:setOf(w.i),fo=FOLDERS[r.e.fi],hu=bs?bHue(w._bw):Math.round((s*360/fo.sets+212)%360);
  let why=WHY[r.f]||null;if(r.f==='form'&&r.m)why='Form: '+r.m;
  const sn=(r.f==='ex'||r.f==='bg')?snippet(w,r,toks):null;
  return h('div',{class:'sres'+(idx===SB.sel?' on':''),role:'option',id:'sr'+idx,'aria-selected':String(idx===SB.sel),'data-i':String(idx),style:`--h:${hu}`},
    h('div',{class:'sr-top'},
      h('span',{class:'sr-w'},markText(lc(w),toks)),
      h('span',{class:'sr-pos'},POS[w.t]||w.t||''),
      r.s>=1000?h('span',{class:'pill good'},'Exact'):null,
      why?h('span',{class:'pill amber'},why):null,
      bs?h('span',{class:'sr-set bs'},`Barron\u2019s 1100 \u00b7 ${bwl(w._bw)} \u00b7 Day ${w._bd}`):h('span',{class:'sr-set'},w._rel?`Listed under \u201c${w._rel.toLowerCase()}\u201d \u00b7 ${fo.name} \u00b7 Set ${s+1}`:`${fo.name} \u00b7 Set ${s+1} \u00b7 word ${w.i-s*SZ+1}`)),
    h('div',{class:'sr-d'},markText(w.d,toks)),
    h('div',{class:'sr-b bn'},markText(w.b,toks)),
    sn);
}
const rkey=k=>typeof k==='number'?'0:'+k:String(k);
const recent=()=>(store.get('iqra.recentw')||[]).map(rkey).filter(k=>EIDX[k]).slice(0,5);
function addRecent(fi,i){const k=fi+':'+i;store.set('iqra.recentw',[k].concat(recent().filter(x=>x!==k)).slice(0,5));}
function updateSearch(){
  const val=SB.input.value,seq=SB.seq=(SB.seq||0)+1;SB.busy=!!val.trim();
  if(!SB.busy){paintSearch(val,null);return;}
  searchLater(val,R=>{if(seq!==SB.seq||SB.input.value!==val)return;SB.busy=false;paintSearch(val,R);
    if(SB.keepY!=null){SB.panel.scrollTop=SB.keepY;SB.keepY=null;}
    if(SB.enter){SB.enter=false;const r=SB.flat[0];if(r&&SB.open)openWord(r.e.fi,r.e.w.i);}});
}
function paintSearch(val,R){
  if(val!==SB.q)SB.limit=PAGE;const MAXSHOW=SB.limit||PAGE;SB.q=val;SB.wrap.classList.toggle('has',!!val.trim());
  const pn=SB.panel,kids=[];SB.flat=[];SB.sel=0;
  if(!val.trim()){
    const rc=recent();
    rc.forEach(k=>{const r={e:EIDX[k],s:0,f:'recent'};kids.push(resultRow(r,SB.flat.length,[]));SB.flat.push(r);});
  }else{
    const by={},allr=R.rows.concat(R.fuzzy),cnt=Array.from({length:FOLDERS.length},()=>0);
    allr.forEach(r=>{cnt[r.e.fi]++;});
    const rowsF=allr.filter(r=>!SB.sc.size||SB.sc.has(r.e.fi));
    rowsF.forEach(r=>{(by[r.f]=by[r.f]||[]).push(r);});
    let shown=0;const total=rowsF.length;
    /* no spelling match: show the closest words above the meaning matches */
    const near=!rowsF.some(r=>r.f==='word'||r.f==='form');
    (near?[...GROUPS].sort((a,b)=>(b[1][0]==='fuzzy')-(a[1][0]==='fuzzy')):GROUPS).forEach(([title,fs])=>{
      const list=[].concat(...fs.map(f=>by[f]||[]));
      if(fs.length>1)list.sort((a,b)=>b.s-a.s);
      if(!list.length||shown>=MAXSHOW)return;
      kids.push(h('div',{class:'sgrp'},title,h('span',null,String(list.length))));
      list.slice(0,MAXSHOW-shown).forEach(r=>{kids.push(resultRow(r,SB.flat.length,R.toks));SB.flat.push(r);shown++;});
    });
    if(!allr.length){
      kids.push(h('div',{class:'sempty'},h('p',{style:'margin:0'},`No match in all ${ALLN()} words for “${val.trim()}”. Try fewer letters, or search the English or Bangla meaning.`)));
    }else{
      const chips=[['All',null,allr.length,'All folders'],['WS 1',0,cnt[0],'Word Smart 1'],['WS 2',1,cnt[1],'Word Smart 2'],["Barron's 333",3,cnt[3],"Barron's 333"],['IBA Words!',4,cnt[4],'IBA Words!'],['Magoosh',5,cnt[5],"Magoosh's 1000"],...(()=>{const mi=FOLDERS.findIndex(f=>f.id==='manhattan-500');return mi>=0?[['Manhattan',mi,cnt[mi],"Manhattan's 500"]]:[];})(),...(()=>{const bi=FOLDERS.findIndex(f=>f.id==='barrons-800');return bi>=0?[["Barron's 800",bi,cnt[bi],"Barron's 800"]]:[];})(),['Barron\u2019s',2,cnt[2],'Barron\u2019s 1100']];
      const top=[h('div',{class:'shead'},h('span',null,`${total} match${total===1?'':'es'}${!SB.sc.size?' in all folders':''}`),total>shown?h('span',null,`showing the first ${shown}`):null),
        h('div',{class:'sfil'},chips.map(([t,k,n,ti])=>h('button',{class:'sch'+((k===null?!SB.sc.size:SB.sc.has(k))?' on':''),type:'button',title:ti,'aria-pressed':String(k===null?!SB.sc.size:SB.sc.has(k)),'data-k':String(k)},t,h('span',null,String(n)))))];
      if(!total)top.push(h('div',{class:'sempty'},h('p',{style:'margin:0'},'No match in the selected folders. Pick another above.')));
      kids.unshift(...top);
      if(total>shown)kids.push(h('button',{class:'sch',type:'button',style:'display:block;margin:10px auto;min-height:44px;padding:0 22px',onclick:e=>{e.stopPropagation();SB.keepY=SB.panel.scrollTop;SB.limit=MAXSHOW+PAGE*2;updateSearch();}},`Show more (${total-shown} left)`));
    }
  }
  pn.replaceChildren(...kids);pn.scrollTop=0;pn.hidden=!SB.open||!kids.length;
  SB.input.setAttribute('aria-activedescendant',SB.flat.length?'sr0':'');
}
function moveSel(d){
  if(!SB.flat.length)return;
  const old=document.getElementById('sr'+SB.sel);if(old){old.classList.remove('on');old.setAttribute('aria-selected','false');}
  SB.sel=(SB.sel+d+SB.flat.length)%SB.flat.length;
  const el=document.getElementById('sr'+SB.sel);
  if(el){el.classList.add('on');el.setAttribute('aria-selected','true');el.scrollIntoView({block:'nearest'});SB.input.setAttribute('aria-activedescendant','sr'+SB.sel);}
}
const isMobile=()=>matchMedia('(max-width:760px)').matches;
function placePanel(){
  const hd=document.querySelector('.top');if(!hd||!SB.panel)return;
  const hr=hd.getBoundingClientRect(),r=SB.wrap.getBoundingClientRect(),pn=SB.panel;
  pn.style.top=(hr.bottom+6)+'px';
  pn.style.maxHeight=`calc(100dvh - ${Math.round(hr.bottom+16)}px)`;
  if(isMobile()){pn.style.left='8px';pn.style.right='8px';pn.style.width='auto';}
  else{const wd=Math.min(660,innerWidth-24);pn.style.width=wd+'px';pn.style.left=Math.max(12,Math.min(innerWidth-wd-12,r.right-wd))+'px';pn.style.right='auto';}
}
function openSearch(){
  if(!SIDX)buildIndex();
  if(isMobile()&&!SB.active){SB.active=true;const hd=document.querySelector('.top');if(hd)hd.classList.add('searching');}
  SB.open=true;SB.input.setAttribute('aria-expanded','true');
  placePanel();updateSearch();
}
function closeSearch(blur){
  SB.sc.clear();SB.open=false;SB.panel.hidden=true;SB.input.setAttribute('aria-expanded','false');
  if(SB.active){SB.active=false;const hd=document.querySelector('.top');if(hd)hd.classList.remove('searching');}
  if(blur)SB.input.blur();
}
function openWord(fi,i){
  if(!EIDX[fi+':'+i])return;
  addRecent(fi,i);
  SB.input.value='';SB.wrap.classList.remove('has');
  closeSearch(true);
  if(fi===2){const b=EIDX[fi+':'+i].w;useFolder(2);go('blesson',{bw:b._bw,bd:b._bd,bst:b._k,bsc:null,bsaved:false,bq:null,bsel:null,bopts:null,bwLk:IQC.lockedSet(2,b._bw-1)});return;}
  if(fi!==CUR)useFolder(fi);
  S.set=setOf(i);
  S.study={list:setWords(S.set).map(x=>x.i),idx:i-S.set*SZ,ref:`${FOLDERS[fi].name} \u00b7 Set ${S.set+1} \u00b7 #${i-S.set*SZ+1}`,lk:IQC.lockedSet(fi,S.set)};
  go('study');
}
function initSearch(){
  setTimeout(()=>warmSearch(1),3500);
  const input=h('input',{type:'search',class:'sinput',placeholder:'Search a word, English or \u09ac\u09be\u0982\u09b2\u09be meaning',autocomplete:'on',autocapitalize:'off',autocorrect:'off',spellcheck:'false',enterkeyhint:'search',role:'combobox','aria-label':`Search all ${ALLN()} words in all three folders by spelling, English meaning or Bangla meaning`,'aria-expanded':'false','aria-controls':'sresults','aria-autocomplete':'list'});
  const sico=h('button',{class:'sico','aria-label':'Search a word with English or Bangla meaning',type:'button',onclick:()=>{if(!SB.open)openSearch();input.focus();}},icon('search'));
  const clear=h('button',{class:'sclear','aria-label':'Clear search',type:'button',onclick:()=>{if(input.value){input.value='';input.focus();updateSearch();}else closeSearch(true);}},icon('x'));
  const wrap=h('div',{class:'sbox',role:'search'},sico,input,clear,h('kbd',{class:'skbd','aria-hidden':'true'},'/'));
  const panel=h('div',{class:'spanel',id:'sresults',role:'listbox','aria-label':'Search results',hidden:true});
  Object.assign(SB,{wrap,input,panel,clear,sico});
  document.body.append(panel);
  input.addEventListener('focus',()=>{if(!SB.open)openSearch();});
  let wait=0;const flush=()=>{if(wait){clearTimeout(wait);wait=0;updateSearch();}};
  input.addEventListener('input',()=>{if(!SB.open){openSearch();return;}clearTimeout(wait);wait=setTimeout(()=>{wait=0;updateSearch();},70);});
  input.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key.indexOf('Arrow')===0)flush();
    if(e.key==='Enter'&&SB.busy){e.preventDefault();SB.enter=true;return;}
    if(e.key==='ArrowDown'){e.preventDefault();moveSel(1);}
    else if(e.key==='ArrowUp'){e.preventDefault();moveSel(-1);}
    else if(e.key==='Enter'){const r=SB.flat[SB.sel];if(r){e.preventDefault();openWord(r.e.fi,r.e.w.i);}}
    else if(e.key==='Escape'){e.preventDefault();closeSearch(true);}
  });
  panel.addEventListener('mousedown',e=>e.preventDefault());
  panel.addEventListener('click',e=>{const ch=e.target.closest&&e.target.closest('.sch');if(ch){const k=ch.dataset.k;if(k==='null')SB.sc.clear();else{const n=+k;SB.sc.has(n)?SB.sc.delete(n):SB.sc.add(n);}updateSearch();return;}const row=e.target.closest&&e.target.closest('.sres');if(row){const r=SB.flat[+row.dataset.i];if(r)openWord(r.e.fi,r.e.w.i);}});
  document.addEventListener('pointerdown',e=>{if(SB.open&&!wrap.contains(e.target)&&!panel.contains(e.target))closeSearch(false);});
  addEventListener('resize',()=>{if(SB.open)placePanel();});
  document.addEventListener('keydown',e=>{
    if(e.key!=='/'||e.metaKey||e.ctrlKey||e.altKey)return;
    const tag=(e.target&&e.target.tagName)||'';if(tag==='TEXTAREA'||tag==='INPUT')return;
    e.preventDefault();input.focus();
  });
}

/* ===== Barron's 1100 Words You Need to Know (weekly plan folder) ===== */
const BD=JSON.parse(document.getElementById('bdata').textContent);
const BID='barrons-1100',BLET='abcdefghijklmnopqrstuvwx';
const bN=()=>{const F=P.f[BID]=P.f[BID]||emptyF();F.notes=F.notes||{};return F.notes;};
const bLes=(w,d)=>bN()['bl:'+w+'-'+d];
const bRv=w=>{const x=bN()['br:'+w];return x==null?null:x.s;};
const bWk=w=>[1,2,3,4].filter(d=>bLes(w,d)).length+(bRv(w)!=null?1:0);
const bHue=w=>Math.round(((w-1)*360/BD.length+212)%360);
function bStats(){let l=0,sec=0,r=0;BD.forEach(W=>{for(let d=1;d<=4;d++){const x=bLes(W.n,d);if(x){l++;if(x.s+x.m>=8)sec++;}}if(bRv(W.n)!=null)r++;});return{n:960,pct:Math.round((l+r)/240*100),secure:sec*5,started:l*5,l,r};}
const bSay=t=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}};
const bShuf=a=>shuffle(a);
function bRing(w,size){const c=size/2,r=c-5,dn=bWk(w);let a='';for(let i=0;i<5;i++){const a0=(i*72-90+4)*Math.PI/180,a1=((i+1)*72-90-4)*Math.PI/180;a+=`<path class="seg ${i<dn?'b4':''}" d="M${(c+r*Math.cos(a0)).toFixed(1)} ${(c+r*Math.sin(a0)).toFixed(1)}A${r} ${r} 0 0 1 ${(c+r*Math.cos(a1)).toFixed(1)} ${(c+r*Math.sin(a1)).toFixed(1)}"/>`;}return h('span',{html:`<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">${a}</svg>`});}
const bGl=s=>(s||'').replace(/\s*\(([^()]*[\u0980-\u09FF][^()]*)\)/g,(m,b)=>`<span class="g">${b}</span>`);
/* ---- GRE 333: words that are also in Word Smart 1 or 2 ---- */
const greRefs=w=>((w&&w.ws)||[]).map(([fi,j])=>({fi,w:FOLDERS[fi].words[j]}));
const ctxLab=w=>w&&w.lbl?h('span',{class:'ctxlab'},'Read the word in context'):null;
/* IBA Q Bank only: reference capsules for a word are drawn from the whole app (display only, no data is changed) */
let IBXN=null;
function ibaXNames(w,have){
  const F=FOLDERS[CUR];
  if(!IBXN){
    const nz=x=>(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,''),vow=/[aeiou]/;
    const inf=x=>{const o=[x+'s',x+'es',x+'ed',x+'d',x+'ing',x+'ly'],l=x.slice(-1),c=x.slice(0,-1);if(l==='e')o.push(c+'ing');if(l==='y')o.push(c+'ies',c+'ied',c+'ily');if(!vow.test(l))o.push(x+l+'ed',x+l+'ing');return o;};
    const eq={},fl={},src=[];
    FOLDERS.forEach((G,fi)=>{if(G.custom||G.uq||G.live||G.sc||G.k52||!G.words||!G.words.length)return;src.push([G.name,G.words.map(v=>v.w),G.words]);});
    try{const bw=[];BD.forEach(W=>W.days.forEach(D=>D.words.forEach(x=>bw.push(x.w))));if(bw.length)src.push(["Barron's 1100",bw]);}catch(e){}
    src.forEach(([nm,ws],si)=>{ws.forEach(t=>{const k=nz(t);if(!k)return;(eq[k]=eq[k]||new Set()).add(si);inf(k).forEach(f=>(fl[f]=fl[f]||new Set()).add(si));});});
    IBXN={eq,fl,src,cache:new Map()};
  }
  const nz2=(w.w||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,'');
  let hit=IBXN.cache.get(nz2);
  if(!hit){
    const vow=/[aeiou]/,l=nz2.slice(-1),c=nz2.slice(0,-1),o=[nz2,nz2+'s',nz2+'es',nz2+'ed',nz2+'d',nz2+'ing',nz2+'ly'];
    if(l==='e')o.push(c+'ing');if(l==='y')o.push(c+'ies',c+'ied',c+'ily');if(!vow.test(l))o.push(nz2+l+'ed',nz2+l+'ing');
    const s=new Set();o.forEach(f=>{if(IBXN.eq[f])IBXN.eq[f].forEach(i=>s.add(i));});if(IBXN.fl[nz2])IBXN.fl[nz2].forEach(i=>s.add(i));
    hit=[...s].sort((a,b)=>a-b).map(i=>IBXN.src[i][0]);IBXN.cache.set(nz2,hit);
  }
  const own=new Set();IBXN.src.forEach(s=>{if(s[2]&&s[2].indexOf(w)>=0)own.add(s[0]);});
  return hit.filter(n=>!have.includes(n)&&!own.has(n)&&!(F&&F.name&&F.name.indexOf(n)===0));
}
function greTag(w){
  const r=greRefs(w);
  let nl=[...new Set(r.map(x=>bRefLabel(x)))];
  nl=nl.concat(ibaXNames(w,nl));
  if(!nl.length)return null;
  if(!w.tg){if(nl.length>1)return h('span',{class:'gretags gsep'},nl.map(n=>h('span',{class:'pill good gretag',title:'This word is also in '+n},icon('check'),n)));const nms=nl.join(', ');return h('span',{class:'pill good gretag',title:'This word is also in '+nms},icon('check'),nms);}
  return h('span',{class:'gretags'},nl.map(n=>h('span',{class:'pill good gretag',title:'This word is also in '+n},icon('check'),n)));
}
function greWs(w){
  const r=greRefs(w);if(!r.length)return null;
  const ib=r.every(x=>FOLDERS[x.fi].id==='iba-q-bank'),wsOnly=r.every(x=>x.fi<2),nm=ib?'IBA Words!':wsOnly?'Word Smart':[...new Set(r.map(x=>bRefLabel(x)))].join(', ');
  const box=h('div',{class:'dbox gre-wsbox'},(()=>{const df=r.filter(x=>bNorm(x.w.w)!==bNorm(w.w)).map(x=>x.w.w.toLowerCase()).join(', '),sf=df?' \u00b7 '+df:'';return ib?bWsBlock({w:w.w},r,'From IBA Words!'+sf):(!wsOnly?bWsBlock({w:w.w},r,'From '+nm+sf):(w.lbl?bWsBlock({w:w.w},r,'From Word Smart'+sf):bWsBlock({w:w.w})));})());
  const lab=h('span',null,nm+' details');
  const b=h('button',{class:'notebtn gre-wsbtn',type:'button','aria-expanded':'false',onclick:e=>{e.stopPropagation();const s=box.classList.toggle('show');b.setAttribute('aria-expanded',String(s));lab.textContent=s?'Hide '+nm+' details':nm+' details';}},icon('book'),lab);
  return h('div',{class:'gre-ws',onclick:e=>e.stopPropagation()},b,box);
}
function greRandomTable(){const op=Array.from({length:SETN},(_,i)=>i).filter(i=>!IQC.lockedSet(CUR,i)),s=op[Math.floor(Math.random()*op.length)],ds=setTableDefs(s);S.set=s;startQuiz(ds[Math.floor(Math.random()*ds.length)].key,'settables');}
/* ---- Word Smart cross-reference for Barron's words ---- */
const bNorm=x=>(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,'');
let BREF=null;
function bRefs(word){
  if(!BREF){BREF={};[0,1].forEach(fi=>FOLDERS[fi].words.forEach(w=>{const k=bNorm(w.w);(BREF[k]=BREF[k]||[]).push({fi,w});}));}
  return BREF[bNorm(word)]||[];
}
let BLINK=null;
const bLinked=()=>{if(BLINK==null){BLINK=0;BD.forEach(W=>W.days.forEach(D=>D.words.forEach(x=>{if(bRefs(x.w).length)BLINK++;})));}return BLINK;};
const bRefLabel=r=>FOLDERS[r.fi].name;
/* Barron's words that are also in GRE 333 / IBA Q Bank (tags only) */
let BXREF=null;
function bXRefs(word){
  if(!BXREF){BXREF={};[3,4].forEach(fi=>{if(FOLDERS[fi])FOLDERS[fi].words.forEach(w=>{const k=bNorm(w.w);(BXREF[k]=BXREF[k]||[]).push({fi,w});});});}
  return BXREF[bNorm(word)]||[];
}
function bRelItem(e,fi){
  const inl=typeof e==='number',o=inl?FOLDERS[fi].words[e]:null,name=inl?o.w.toLowerCase():e.w;
  const box=inl?detailBox(o,'Reference: '+FOLDERS[fi].name+' \u00b7 Set '+(Math.floor(e/SZ)+1)+' \u00b7 #'+(e%SZ+1)):h('div',{class:'dbox'},h('div',{class:'dm'},e.d),h('div',{class:'dbn'},e.b),h('div',{class:'dx'},e.x),h('div',{class:'rtag'},e.r?'Reference: '+e.r:'Not in Word Smart list'));
  const it=h('div',{class:'rit'});
  const b=h('button',{class:'rchip','aria-expanded':'false',onclick:()=>{const s=box.classList.toggle('show');it.classList.toggle('open',s);b.classList.toggle('on',s);b.setAttribute('aria-expanded',String(s));}},name);
  it.append(b,box);return it;
}
function bWsBlock(x,rf,eb){
  const refs=rf||bRefs(x.w);if(!refs.length)return null;
  const seen=new Set(),exs=[],notes=[],syn=[],ant=[],sn=new Set(),an=new Set();
  refs.forEach(({fi,w})=>{
    w.x.forEach(e=>{const k=e.s.map(g=>g[1]).join('');if(!seen.has(k)){seen.add(k);exs.push({e,w,fi});}});
    (w.o||[]).forEach(t=>{if(!notes.includes(t))notes.push(t);});
    const r=FOLDERS[fi].rel[w.i];if(!r)return;
    const add=(arr,list,set)=>arr.forEach(e=>{const nm=typeof e==='number'?FOLDERS[fi].words[e].w.toLowerCase():e.w;if(!set.has(nm)){set.add(nm);list.push([e,fi]);}});
    add(r.s,syn,sn);add(r.a,ant,an);
  });
  const grp=(cls,title,arr)=>arr.length?h('div',{class:cls},h('h4',null,title,h('small',null,' Tap each word')),h('div',{class:'rlist'},arr.map(([e,fi])=>bRelItem(e,fi)))):null;
  return h('div',{class:'wsref'},
    h('span',{class:'eyebrow'},eb||'From Word Smart'),
    h('div',{class:'mean'},refs.map(({w})=>[h('div',null,h('span',{class:'lab'},'English meaning'),h('div',{class:'en'},w.d)),h('div',null,h('span',{class:'lab',style:'font-family:var(--f-ui)'},'\u09ac\u09be\u0982\u09b2\u09be \u0985\u09b0\u09cd\u09a5'),h('div',{class:'bnv'},w.b))]).slice(0,1)),
    exs.length?h('div',{class:'exs'},exs.map(({e,w,fi})=>h('div',{class:'ex'},bSeg(e.s,w,fi))),notes.map(t=>h('div',{class:'note'},t))):null,
    (syn.length||ant.length)?h('div',{class:'rel',style:'margin-top:0'},grp('syn','Closest words',syn),grp('ant','Antonyms / opposite',ant)):null);
}
/* ---- tappable highlighted words + detail card ---- */
function bInfoWs(w,fi){
  const r=FOLDERS[fi].rel[w.i]||{s:[],a:[]},nm=e=>typeof e==='number'?FOLDERS[fi].words[e].w.toLowerCase():e.w;
  return{w:w.w.toLowerCase(),p:w.p,pos:POS[w.t]||w.t,d:w.d,b:w.b,refs:bRefs(w.w),syn:r.s.map(nm),ant:r.a.map(nm)};
}
function bInfoDay(x){
  const refs=bRefs(x.w);
  return refs.length?bInfoWs(refs[0].w,refs[0].fi):{w:x.w.toLowerCase(),p:x.p,pos:null,d:x.d,b:x.b,refs:[],syn:[],ant:[]};
}
function bSeg(segs,w,fi){
  return segs.map(sg=>{
    if(sg[0]==='t')return sg[1];
    if(sg[0]==='h')return h('span',{class:'hw',role:'button',tabindex:'0','aria-label':`Details of ${sg[1]}`,onclick:()=>bPop(bInfoWs(w,fi)),onkeydown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();bPop(bInfoWs(w,fi));}}},sg[1]);
    return h('span',{class:'gw'},sg[1],h('span',{class:'g'},sg[2]));
  });
}
let BPOP=null;
function bClosePop(){if(BPOP){BPOP.remove();BPOP=null;}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')bClosePop();});
function bPop(o){
  bClosePop();
  const hu=S.bw?bHue(S.bw):230;
  const chips=(arr,cls)=>arr.length?h('div',{class:'wpc'},h('span',{class:'wpl '+cls},cls==='s'?'Closest':'Opposite'),arr.slice(0,6).map(n=>h('span',{class:'mc '+cls},n))):null;
  const card=h('div',{class:'wpop',style:`--h:${hu}`,role:'dialog','aria-modal':'true','aria-label':`Details of ${o.w}`},
    h('span',{class:'ghost-l','aria-hidden':'true'},o.w[0]),
    h('div',{class:'wph'},h('div',null,h('div',{class:'wpw'},o.w),o.p?h('div',{class:'wpp'},`/ ${o.p} /`):null),
      h('button',{class:'wpx','aria-label':'Close',onclick:bClosePop},icon('x'))),
    h('div',{class:'row',style:'gap:6px'},o.pos?h('span',{class:'pill brand'},o.pos):null,o.refs.concat(bXRefs(o.w)).map(r=>h('span',{class:'pill good'},icon('check'),bRefLabel(r)))),
    h('div',{class:'wpm'},h('div',null,h('span',{class:'lab'},'English meaning'),h('div',{class:'en'},o.d)),h('div',null,h('span',{class:'lab',style:'font-family:var(--f-ui)'},'\u09ac\u09be\u0982\u09b2\u09be \u0985\u09b0\u09cd\u09a5'),h('div',{class:'bnv'},o.b))),
    chips(o.syn,'s'),chips(o.ant,'a'),
    h('div',{class:'row',style:'gap:8px'},h('div',{class:'sayc'},h('button',{class:'say',onclick:()=>bSay(o.w)},icon('say'),'Listen'),IQV.bi(o,(S.bw&&S.bd&&BD[S.bw-1]&&BD[S.bw-1].days[S.bd-1])||null))));
  BPOP=h('div',{class:'wpv',onclick:e=>{if(e.target===BPOP)bClosePop();}},card);
  document.body.append(BPOP);
  const x=card.querySelector('.wpx');if(x)x.focus({preventScroll:true});
}
function bNext(){for(const W of BD)for(let d=1;d<=4;d++)if(!bLes(W.n,d))return[W.n,d];return null;}
function bHome(){
  const st=bStats(),nx=bNext(),f=FOLDERS[S.folder],bqz=IQC.bq();
  return h('main',{class:'wrap'},
    h('section',{class:'hero hero-folder'},
      h('div',{class:'card today fcard'},
        h('div',{class:'stack',style:'gap:10px'},h('span',{class:'eyebrow'},f.name),
          h('div',{class:'fbig'},h('b',null,`${st.pct}%`),h('span',null,'plan complete')),
          h('div',{class:'meter'},h('i',{style:`width:${st.pct}%`})),
          h('div',{class:'fcap'},`${st.l} of 192 lessons \u00b7 ${st.r} of 48 weekly reviews`)),
        nx?h('button',{class:'linkbtn',onclick:()=>go('blesson',{bw:nx[0],bd:nx[1],bst:0})},`${st.l?'Continue':'Start'} ${bwl(nx[0])} \u00b7 Day ${nx[1]}  \u2192`):null,
        h('div',{class:'stats'},h('div',null,h('b',null,String(st.started)),h('span',null,'words studied')),h('div',null,h('b',null,String(st.secure)),h('span',null,'words secure')),h('div',null,h('b',null,String(bLinked())),h('span',null,'also in Word Smart')))))
    ,IQC.pair(),h('div',{class:'sec-title'},h('div',{class:'pdfh'},(window.IQUQ&&IQUQ.head(null,h('h2',null,'Weekly plan')))||h('h2',null,'Weekly plan'),IQPDF.button({k:'bar'}),bqz.btn)),bqz.panel,
    h('div',{class:'sets'},BD.map(W=>{const lk=IQC.lockedSet(CUR,W.n-1);return h('button',{class:'tile'+(lk?' lkd':''),style:`--h:${bHue(W.n)}`,onclick:()=>go('bweek',{bw:W.n}),'aria-label':`${bwl(W.n)}, ${bWk(W.n)} of 5 days done`+(lk?', locked':'')},
      h('span',{class:'ringbox'},bRing(W.n,76),h('span',{class:'num'},String(W.n))),
      h('span',{class:'meta'},h('b',null,bwl(W.n)),h('span',null,`${bWk(W.n)} of 5 done`)),lk?lkBadge():null);})));
}
/* ---- lesson tracker: one progress bar across Learn, Fill the gap and Definitions ---- */
function bTrack(W,D,idx,title,fin){
  const nW=D.words.length,tot=nW+12,ph=[['Learn',nW+2,0],['Fill the gap',5,nW+2],['Definitions',5,nW+7]];
  const done=fin?tot:idx,pct=Math.round(done/tot*100),curPh=ph.findIndex(p=>idx<p[2]+p[1]);
  return h('section',{class:'btrk',style:`--h:${bHue(W.n)}`,'aria-label':`Progress ${pct} percent`},
    h('div',{class:'bt-top'},h('div',null,h('span',{class:'ey'},`${bwl(W.n)} · Day ${S.bd}`),h('h3',null,title)),
      h('div',{class:'bt-pct'},pct+'%',h('small',null,fin?'Complete':`Step ${Math.min(idx+1,tot)} of ${tot}`))),
    h('div',{class:'bt-bar',role:'progressbar','aria-valuemin':'0','aria-valuemax':String(tot),'aria-valuenow':String(done)},
      ph.map((p,k)=>{const f=Math.max(0,Math.min(1,(done-p[2])/p[1]));return h('div',{class:'bt-seg'+(!fin&&k===curPh?' cur':''),style:`flex:${p[1]}`},h('i',{style:`width:${Math.round(f*100)}%`}));})),
    h('div',{class:'bt-labs'},ph.map((p,k)=>h('span',{class:(!fin&&k===curPh)||fin?'on':'',style:`flex:${p[1]}`},p[0]))));
}
function bWeek(){
  const W=BD[S.bw-1],dn=bWk(W.n),pct=Math.round(dn/5*100),nxd=[1,2,3,4].find(d=>!bLes(W.n,d))||(bRv(W.n)==null?5:0);
  const first=b=>(b||'').split(/[;,]/)[0].trim();
  const day=(D,i)=>{const x=bLes(W.n,i+1),sc=x?x.s+x.m:0,nx=nxd===i+1;
    return h('div',{class:'bday'+(x?' done':'')+(nx?' next':'')},
      h('span',{class:'bnode'},x?icon('check'):String(i+1)),
      h('button',{class:'bdc hasfc',onclick:()=>go('blesson',{bw:W.n,bd:i+1,bst:0,bsc:null,bsaved:false})},
        h('div',{class:'bdc-top'},h('div',null,h('span',{class:'ey'},`Day ${i+1} · 5 words + idiom`),h('h3',null,D.t||'Lesson')),
          x?h('span',{class:'pill good'},icon('check'),`${sc}/10`):h('span',{class:'pill '+(nx?'brand':'')},nx?'Up next':'New')),
        h('div',{class:'bdw'},D.words.map(w=>h('span',null,h('b',null,w.w.toLowerCase(),bRefs(w.w).length?h('em',null,'WS'):null),h('small',{class:'bn'},first(w.b))))),
        x?h('div',{class:'bdp'},h('div',{class:'meter'},h('i',{style:`width:${sc*10}%`})),h('small',null,`Sentences ${x.s}/5 · Definitions ${x.m}/5`))
          :h('span',{class:'bdcta'},nx?'Start this lesson':'Open lesson',icon('right'))),
      h('button',{class:'btn soft bfc',onclick:()=>startBFlash(W.n,i+1),'aria-label':`Flash cards for day ${i+1}`},icon('layers'),'Flash Cards'));};
  const rv=bRv(W.n),rn=nxd===5;
  return h('main',{class:'wrap'},
    h('section',{class:'hub-head',style:`--h:${bHue(W.n)}`},h('span',{class:'ringbox'},bRing(W.n,112),h('span',{class:'num'},String(W.n))),
      h('div',{class:'stack',style:'gap:10px'},h('span',{class:'eyebrow'},'20 words · 4 idioms'),h('div',{class:'pdfh'},h('h1',null,bwl(W.n)),window.IQWS?IQWS.button({k:'bar',fixed:true,sel:[W.n-1]}):null),h('div',{class:'row'},h('span',{class:'pill brand'},`${dn} of 5 days done`))),
      h('div',{class:'toggles iqc-hp'},...IQC.setBoxes(S.bw-1))),
    h('section',{class:'bwk-prog',style:`--h:${bHue(W.n)}`},
      h('div',{class:'row2'},h('span',null,`Week progress · ${dn} of 5 steps`),h('b',null,pct+'%')),
      h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(pct)},h('i',{style:`width:${pct}%`}))),
    h('div',{class:'btl'},
      W.days.map(day),
      h('div',{class:'bday rev'+(rv!=null?' done':'')+(rn?' next':'')},
        h('span',{class:'bnode'},rv!=null?icon('check'):'5'),
        h('button',{class:'bdc hasfc',onclick:()=>go('brhub',{bw:W.n,bpick:{},bscore:null})},
          h('div',{class:'bdc-top'},h('div',null,h('span',{class:'ey'},'Day 5 · 24 matches'),h('h3',null,'Weekly review'),h('p',{style:'margin-top:6px'},'Match every word and idiom from this week to its meaning.')),
            rv!=null?h('span',{class:'pill good'},icon('check'),`${rv}/24`):h('span',{class:'pill brand'},rn?'Up next':'Start')),
          rv!=null?h('div',{class:'bdp'},h('div',{class:'meter'},h('i',{style:`width:${Math.round(rv/24*100)}%`})),h('small',null,`${Math.round(rv/24*100)}% correct`)):h('span',{class:'bdcta'},'Start the review',icon('right'))),
        h('button',{class:'btn soft bfc',onclick:()=>startBFlash(W.n,0),'aria-label':'Flash cards for the 20 words of this week'},icon('layers'),'Flash Cards'))));
}
function bRefTags(x,refs,cnt){const a=[h('span',{class:'pill brand gretag'},cnt)].concat(refs.concat(bXRefs(x.w)).map(r=>h('span',{class:'pill good gretag'},icon('check'),bRefLabel(r)))).concat(ibaXNames(x,refs.concat(bXRefs(x.w)).map(r=>bRefLabel(r)).concat(["Barron's 1100"])).map(n=>h('span',{class:'pill good gretag',title:'This word is also in '+n},icon('check'),n)));return h('div',{class:'gts'},a);}
function bLesson(){
  const W=BD[S.bw-1],D=W.days[S.bd-1],words=D.words,nW=words.length,st=S.bst,tot=nW+2;
  if(st>=tot) return bApply(W,D);
  let body;
  if(st<nW){const x=words[st],refs=bRefs(x.w),r0=refs[0]&&refs[0].w,pr=r0?r0.p:x.p;
    body=h('article',{class:'card wcard lw bl',style:`--h:${mkHue(strN(x.w))}`},h('span',{class:'ghost'},x.w[0]),bnG(x.b),
      TG.line(2,x.w),
      h('div',{class:'head'},h('div',{class:'stack',style:'gap:8px'},bRefTags(x,refs,`Word ${st+1} of ${nW}`),h('div',{class:'row'},r0?h('span',{class:'pill brand'},POS[r0.t]||r0.t):null,r0?pips(r0):h('span',{class:'pips'},[1,2,3,4].map(()=>h('i',null)))),h('div',{class:'word'},x.w.toLowerCase()),h('div',{class:'pron'},pr?`/ ${pr} /`:'')),
        TG.wrap(2,x.w,h('div',{class:'sayc'},h('button',{class:'say bsay',onclick:()=>bSay(x.w),'aria-label':'Hear the word'},icon('say'),'Listen'),IQV.bw(x,refs,D)))),
      refs.length?bWsBlock(x):h('div',{class:'mean'},h('div',null,h('span',{class:'lab'},'English meaning'),h('div',{class:'en'},x.d)),h('div',null,h('span',{class:'lab',style:'font-family:var(--f-ui)'},'\u09ac\u09be\u0982\u09b2\u09be \u0985\u09b0\u09cd\u09a5'),h('div',{class:'bnv'},x.b))));
  }else if(st===nW){
    const stems=words.map(x=>x.w.slice(0,Math.max(4,x.w.length-3)).toLowerCase());
    const re=new RegExp('\\b('+stems.join('|')+')\\w*','gi');
    const txt=D.p.replace(re,m=>{const k=stems.findIndex(t=>m.toLowerCase().startsWith(t));return k<0?m:`<span class="hw" role="button" tabindex="0" data-k="${k}">${m}</span>`;});
    body=h('article',{class:'card wcard',style:`--h:${bHue(W.n)}`},h('span',{class:'eyebrow'},'Read it in context'),h('h2',{style:'font-size:1.6rem'},D.t),
      h('p',{class:'ex gw',html:bGl(txt),onclick:e=>{const bt=e.target.closest&&e.target.closest('.hw');if(bt)bPop(bInfoDay(words[+bt.dataset.k]));}}),
      h('p',{style:'margin:0;color:var(--ink-3);font-size:.82rem'},'Tap a highlighted word to see its meaning.'));
  }else{const I=D.id;
    body=h('article',{class:'card wcard',style:`--h:${bHue(W.n)}`},bnG(I.b),h('span',{class:'eyebrow'},'Today\u2019s idiom'),h('div',{class:'word',style:'font-size:2rem'},I.i),
      h('div',{class:'mean'},h('div',null,h('span',{class:'lab'},'Meaning'),h('div',{class:'en'},I.m)),h('div',null,h('span',{class:'lab',style:'font-family:var(--f-ui)'},'\u09ac\u09be\u0982\u09b2\u09be \u0985\u09b0\u09cd\u09a5'),h('div',{class:'bnv'},I.b))),
      h('p',{class:'ex gw',html:bGl(I.x)}));
  }
  return lnPage(h('main',{class:'wrap'},
    bTrack(W,D,st,st<nW?`Learn · word ${st+1} of ${nW}`:st===nW?'Read it in context':'Today\u2019s idiom'),
    body),
    st>0,()=>{if(S.bwLk){IQC.lockPop(CUR,S.bw-1);return;}S.bst--;render();window.scrollTo(0,0);},
    ()=>{if(S.bwLk){IQC.lockPop(CUR,S.bw-1);return;}S.bst++;S.bq=null;S.bsel=null;S.bopts=null;if(S.bst===tot)S.bsc={s:0,m:0};render();window.scrollTo(0,0);});
}
/* ---------- Barron's practice helpers: word details on every option, full sentence after a miss ---------- */
function bDetailBox(x,showWord){
  const refs=bRefs(x.w),r0=refs[0]&&refs[0].w,ex=r0&&r0.x&&r0.x[0];
  return h('div',{class:'dbox'},
    showWord?h('div',{class:'dw'},x.w.toLowerCase()+(x.p?'  / '+x.p+' /':'')):null,
    h('div',{class:'dm'},x.d),h('div',{class:'dbn'},x.b),
    ex?h('div',{class:'dx'},segNodes(ex.s,'mark')):null);
}
function bOptWrap(btn,x,showWord){
  const box=bDetailBox(x,showWord);
  const t=h('button',{class:'dtog','aria-expanded':'false','aria-label':'Show details of '+x.w.toLowerCase(),title:'Word details',onclick:e=>{e.stopPropagation();const s=box.classList.toggle('show');t.setAttribute('aria-expanded',String(s));t.classList.toggle('on',s);}},icon('info'));
  return h('div',{class:'optw'},h('div',{class:'optline'},btn,t),box);
}
function bFull(sen,ans,w){
  const word=ans.split(' or ')[0];
  const txt=sen.replace(/_{4,}/,`<span class="hw" role="button" tabindex="0" aria-label="Details of ${word}">${word}</span>`);
  const open=()=>bPop(bInfoDay(w));
  return h('div',{class:'fsent'},h('span',{class:'lab'},'Full sentence'),
    h('p',{class:'sent gw',html:bGl(txt),onclick:e=>{if(e.target.closest&&e.target.closest('.hw'))open();},onkeydown:e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('.hw')){e.preventDefault();open();}}}),
    h('small',{class:'fsh'},'Tap the highlighted word to see its details.'));
}
function bApply(W,D){
  const words=D.words,q=S.bst-words.length-2;
  if(!S.bsc)S.bsc={s:0,m:0};
  if(q>=10){
    const sc=S.bsc,tot=sc.s+sc.m,pct=tot*10,C2=2*Math.PI*58;
    if(!S.bsaved){S.bsaved=true;bN()['bl:'+W.n+'-'+S.bd]={s:sc.s,m:sc.m,t:Date.now()};persist();try{window.IQG&&IQG.lesson(BID,'bl:'+W.n+'-'+S.bd,sc.s+sc.m,10,sc,words.map(function(x){return x.w;}));}catch(e){}if(tot>=8)setTimeout(confetti,150);}
    return h('main',{class:'wrap'},bTrack(W,D,words.length+12,'Lesson complete',true),h('section',{class:'card sum'},
      h('div',{class:'donut'},h('span',{html:`<svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="58" fill="none" stroke="var(--surface-2)" stroke-width="14"/><circle cx="70" cy="70" r="58" fill="none" stroke="var(--brand)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${(C2*pct/100).toFixed(1)} ${C2.toFixed(1)}"/></svg>`}),h('div',{class:'c'},h('div',null,pct+'%',h('small',null,`${tot} of 10`)))),
      h('div',{class:'stack',style:'gap:12px'},h('span',{class:'eyebrow'},`${bwl(W.n)} \u00b7 Day ${S.bd}`),
        h('h2',{style:'font-size:1.9rem'},tot>=9?'Excellent. These words are getting secure.':tot>=7?'Solid. A second pass will lock them in.':'A useful start. Review the cards, then go again.'),
        h('div',{class:'gain'},h('span',{class:'pill good'},`Sentences ${sc.s}/5`),h('span',{class:'pill brand'},`Definitions ${sc.m}/5`),h('span',{class:'pill amber'},icon('flame'),`${streak()} day streak`)),
        h('div',{class:'row'},
          S.bd<4?h('button',{class:'btn primary',onclick:()=>go('blesson',{bw:W.n,bd:S.bd+1,bst:0,bsc:null,bsaved:false})},icon('right'),'Next lesson'):h('button',{class:'btn primary',onclick:()=>go('brhub',{bw:W.n,bpick:{},bscore:null})},icon('right'),'Weekly review'),
          h('button',{class:'btn',onclick:()=>go('blesson',{bw:W.n,bd:S.bd,bst:0,bsc:null,bsaved:false})},icon('redo'),'Study again'),
          h('button',{class:'btn ghost',onclick:()=>go('bweek')},'Back to week')))));
  }
  const isS=q<5,i=isS?q:q-5;
  if(!S.bopts||S.boq!==q){S.boq=q;S.bsel=null;S.bopts=bShuf([0,1,2,3,4]);}
  const right=isS?D.sa[i].k:BLET.indexOf(D.dl[i].trim().toLowerCase());
  const pick=k=>{if(S.bsel!=null)return;S.bsel=k;const ok=k===right;if(ok){S.bsc[isS?'s':'m']++;P.xp+=10;}(S.bsc.r=S.bsc.r||[])[q]=ok?1:0;addPractice();tone(ok);persist();render();};
  const done=S.bsel!=null,ok=S.bsel===right;let head,opts;
  if(isS){const a=D.sa[i];
    const sent=D.s[i].replace(/_{4,}/,done?`<span class="slot filled${ok?'':' wrongfill'}">${a.a.split(' or ')[0]}</span>`:'<span class="slot"></span>');
    head=[h('div',{class:'prompt'},'Choose the word that completes the sentence'),h('p',{class:'sent gw',html:bGl(sent)})];
    opts=S.bopts.map((k,n)=>bOptWrap(h('button',{class:'opt'+(done?(k===right?' ok':k===S.bsel?' no':' dim'):''),disabled:done,onclick:()=>pick(k)},h('span',{class:'k'},String.fromCharCode(65+n)),h('div',null,h('div',{class:'ow'},words[k].w.toLowerCase()),(done||P.prefs.meanings)?h('span',{class:'om'},words[k].d):null,P.prefs.bn&&words[k].b?h('span',{class:'ob'},words[k].b):null)),words[k]));
  }else{const w=words[i];
    head=[h('div',{class:'prompt'},'Pick the definition that matches'),h('div',{class:'cm-word'},h('div',{class:'word'},w.w.toLowerCase()),h('div',{class:'pron'},w.p?`/ ${w.p} /`:''))];
    const inv={};D.dl.forEach((l,j)=>{inv[BLET.indexOf(l.trim().toLowerCase())]=j;});
    opts=S.bopts.map((k,n)=>{const ow=words[inv[k]],btn=h('button',{class:'copt'+(done?' done '+(k===right?'ok':k===S.bsel?'no':'dim'):''),disabled:done,onclick:()=>pick(k)},h('span',{class:'k'},String.fromCharCode(65+n)),h('span',{class:'t'},(D.df[k]||{}).x,(P.prefs.bn&&ow&&ow.b)?h('span',{class:'ob'},ow.b):null));return (done&&ow)?bOptWrap(btn,ow,true):btn;});
  }
  const rw=isS?words[D.sa[i].k]:words[i];
  return h('main',{class:'wrap'},
    bTrack(W,D,words.length+2+q,`${isS?'Fill the gap':'Definitions'} · question ${i+1} of 5`),
    h('article',{class:'card qcard bq',style:`--h:${bHue(W.n)}`},
      h('div',{class:'bq-top'},h('span',{class:'bq-chip'},icon(isS?'pen':'layers'),isS?'Fill the gap':'Pick the definition'),
        h('div',{class:'bq-dots','aria-label':'Results so far'},Array.from({length:10},(_,n)=>{const r=(S.bsc.r||[])[n];return h('i',{class:r===1?'ok':r===0?'no':n===q?'cur':''});}))),
      ...head,h('div',{class:'opts'},opts),
      done?h('div',{class:'fb '+(ok?'ok':'no')},h('h3',null,icon(ok?'check':'x'),ok?iqSay(1):iqSay(0)),
        h('div',{class:'fbm'},h('div',null,h('span',{class:'lab'},'English'),h('p',null,rw.d)),h('div',null,h('span',{class:'lab'},'\u09ac\u09be\u0982\u09b2\u09be'),h('p',{class:'bnv'},rw.b))),(!ok&&isS)?bFull(D.s[i],D.sa[i].a,words[right]):null):null),
    done?h('div',{class:'contbar '+(ok?'ok':'no')},h('div',{class:'cbmid'},h('b',null,icon(ok?'check':'x'),ok?iqSay(1):iqSay(0))),
      navBtn('next',q===9?'See results':'Next',false,()=>{S.bst++;S.bopts=null;S.bsel=null;render();window.scrollTo(0,0);},'nextBtn')):null);
}
let BSH=null;
function bCloseSheet(){if(BSH){BSH.remove();BSH=null;}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')bCloseSheet();});
const bPlain=t=>(t||'').replace(/\s*\([^()]*\)\s*$/,'').trim();
function bSheet(R,L,pick,i,onPick){
  bCloseSheet();
  const used=l=>{const k=R.items.findIndex((t,j)=>j!==i&&pick[j]===l);return k<0?null:bPlain(R.items[k]);};
  const list=h('div',{class:'bsh-l',role:'listbox','aria-label':'Meanings'});
  const draw=q=>{
    const n=(q||'').trim().toLowerCase(),rows=L.filter(l=>!n||(l+' '+R.dx[l]).toLowerCase().includes(n));
    list.replaceChildren(...(rows.length?rows.map(l=>{const u=used(l);
      return h('button',{class:'bso'+(pick[i]===l?' on':'')+(u?' is-used':''),role:'option','aria-selected':String(pick[i]===l),onclick:()=>{bCloseSheet();onPick(l);}},
        h('span',{class:'lt'},l),h('span',{class:'tx',html:bGl(R.dx[l])}),u&&pick[i]!==l?h('span',{class:'used',title:'Already chosen for '+u},'used: '+u):(pick[i]===l?icon('check'):null));
    }):[h('div',{class:'bsh-e'},'No meaning matches “'+q+'”.')]));
  };
  const inp=h('input',{type:'search',placeholder:'Filter the meanings…','aria-label':'Filter the meanings',autocomplete:'on',spellcheck:'false',oninput:e=>draw(e.target.value)});
  const card=h('div',{class:'bsheet',role:'dialog','aria-modal':'true','aria-label':'Choose a meaning'},
    h('div',{class:'bsh-h'},h('div',null,h('span',{class:'ey'},`Item ${i+1} of ${R.items.length} · choose the meaning`),h('h3',{html:bGl(R.items[i])})),
      h('button',{class:'wpx','aria-label':'Close',onclick:bCloseSheet},icon('x'))),
    h('label',{class:'bsh-s'},icon('search'),inp),list);
  draw('');
  BSH=h('div',{class:'wpv bsv',onclick:e=>{if(e.target===BSH)bCloseSheet();}},card);
  document.body.append(BSH);
  const cur=list.querySelector('.bso.on');if(cur)cur.scrollIntoView({block:'center'});
}
/* ===== Weekly review hub: Sensible Sentences, Word Search, Match review ===== */
(function(){const st=document.createElement('style');st.id='rvz-css';st.textContent=`
.rvz-top{position:relative;overflow:hidden;isolation:isolate;text-align:left;align-items:stretch}.rvz-top .row2,.rvz-hubtop .row2{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.rvz-top h2,.rvz-top p,.rvz-top .eyebrow{text-align:left}.rvz-top>*:not(.ghost){position:relative;z-index:1}.rvz-top .ghost{--gs:190px}
.rvz-hubtop{padding:20px 20px 18px;gap:10px;margin:16px 0 14px;display:flex;flex-direction:column}.rvz-hubtop h2{margin:0;font:800 clamp(1.7rem,6vw,2.3rem)/1.1 var(--f-display);letter-spacing:-.02em}.rvz-hubtop p{margin:0;color:var(--ink-2);line-height:1.5}
.rvz-opt{position:relative;overflow:hidden;isolation:isolate;display:grid;grid-template-columns:54px 1fr auto;gap:14px;align-items:center;text-align:left;width:100%;padding:16px;margin:0 0 12px;border-radius:26px;border:1.5px solid var(--line);background:var(--surface);color:inherit;font:inherit;cursor:pointer;box-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 18px 40px -26px rgba(17,26,54,.4);transition:transform .2s cubic-bezier(.2,.8,.2,1),border-color .2s}
.rvz-opt>*:not(.ghost){position:relative;z-index:1}.rvz-opt .ghost{--gs:130px;right:-.02em;bottom:-.25em}
.rvz-opt:hover{border-color:hsl(var(--h) 70% 55%)}.rvz-opt:active{transform:scale(.985)}
.rvz-opt .ic{width:54px;height:54px;border-radius:18px;display:grid;place-items:center;color:#fff;font:800 1.45rem/1 var(--f-display);background:linear-gradient(145deg,hsl(var(--h) 82% 64%),hsl(var(--h) 72% 44%));box-shadow:0 10px 20px -10px hsl(var(--h) 80% 40%)}
.rvz-opt h3{margin:0 0 3px;font:800 1.15rem/1.2 var(--f-display);letter-spacing:-.01em}.rvz-opt p{margin:0;color:var(--ink-2);font-size:.86rem;line-height:1.4}.rvz-opt .pill{margin-top:8px}
.rvz-opt .arr{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--surface-2);color:var(--ink-2);font-weight:800}
.rvz-nav{display:flex;gap:6px;margin:12px 0 0;padding:4px;border-radius:16px;background:var(--surface-2)}.rvz-nav button{flex:1 1 0;min-width:0;padding:9px 6px;border-radius:12px;border:0;background:transparent;font:700 .78rem/1.2 var(--f-ui);color:var(--ink-2);cursor:pointer;transition:background .2s,color .2s}.rvz-nav button.on{background:var(--surface);color:var(--ink);box-shadow:0 2px 8px -3px rgba(17,26,54,.35)}
.rvz-q{position:relative;overflow:hidden;isolation:isolate;display:grid;gap:12px;padding:18px;margin:0 0 14px}.rvz-q>*:not(.ghost){position:relative;z-index:1}.rvz-q .ghost{--gs:150px}
.rvz-q .rvz-s{margin:0;font:500 1.14rem/2 var(--f-read);overflow-wrap:anywhere}
.rvz-slot{display:inline-block;min-width:5.4em;margin-inline:.2em;padding:0 .55em;text-align:center;font-weight:700;line-height:1.45;color:var(--ink);background:var(--amber-soft);border-bottom:2.5px solid var(--amber);border-radius:8px 8px 0 0}
.rvz-slot.ok{background:var(--good-soft);border-color:var(--good)}.rvz-slot.no{background:var(--bad-soft);border-color:var(--bad)}
.rvz-q .opt.rvzsel{border-color:var(--brand);background:var(--brand-soft)}.rvz-q .opt.rvzdim{opacity:.55}.rvz-q .opt.ok{border-color:var(--good);background:var(--good-soft)}.rvz-q .opt.no{border-color:var(--bad);background:var(--bad-soft)}.rvz-q .opt .ow{font-size:1.25rem!important;line-height:1.3!important}
button.btn.rvzchk{min-height:34px!important;padding:5px 14px!important;font-size:.84rem!important;border-radius:11px!important;width:auto}
.rvz-fb{display:flex;gap:10px;align-items:flex-start;padding:11px 13px;border-radius:14px;font-size:.93rem;line-height:1.45;animation:rvzrise .35s ease both}.rvz-fb.good{background:var(--good-soft);color:var(--good-ink)}.rvz-fb.bad{background:var(--bad-soft);color:var(--bad-ink)}.rvz-fb b{font-weight:800}
@keyframes rvzrise{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.rvz-sh{margin:18px 4px 8px;font:800 1.05rem/1.3 var(--f-display)}
.rvzw{position:relative;overflow:hidden;isolation:isolate;display:grid;gap:8px;padding:16px 16px 14px;border-radius:20px;border:1px solid color-mix(in srgb,hsl(var(--h) 70% 55%) 35%,var(--line));background:linear-gradient(155deg,color-mix(in srgb,hsl(var(--h) 80% 60%) 12%,var(--surface)),var(--surface) 70%);box-shadow:0 14px 30px -20px hsl(var(--h) 70% 35%/.6);animation:rvzrise .4s ease both;text-align:left}
.rvzw>*:not(.ghost){position:relative;z-index:1}.rvzw .ghost{--gs:120px;right:-.02em;bottom:-.22em}
.rvzw-word{font:800 1.6rem/1.05 var(--f-display);letter-spacing:-.02em;color:var(--ink)}.rvzw-p{font:500 .85rem var(--f-ui);color:var(--ink-3)}
.rvzw-bn{font:600 1.18rem/1.55 var(--f-bn);color:var(--brand)}.rvzw-en{font:italic 400 1.02rem/1.5 var(--f-read);color:var(--ink-2)}
.rvzw-l{font:700 .64rem/1 var(--f-ui);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3)}
.rvzw-ch{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.rvzw-ch .c{padding:3px 10px;border-radius:999px;font:600 .78rem var(--f-ui);background:var(--surface-2);color:var(--ink-2)}
.rvzw-s{font:600 .74rem var(--f-ui);color:var(--ink-3)}.rvzw-ex{font:italic 400 .95rem/1.5 var(--f-read);color:var(--ink-2)}
.rvz-idm{border-bottom:2px dotted var(--brand);background:color-mix(in srgb,var(--amber) 35%,transparent);cursor:pointer;border-radius:3px;padding:0 2px;font-weight:700}
.rvz-drop{overflow:hidden;max-height:0;opacity:0;transform:translateY(-6px);transition:max-height .45s cubic-bezier(.3,.7,.2,1),opacity .3s,transform .35s}.rvz-drop.open{opacity:1;transform:none}
.rvz-ws{margin:0;font:400 1.14rem/2.15 "Times New Roman",Times,serif;overflow-wrap:anywhere}.rvz-ws .g{font-size:.82em}
.rvz-ws input{font:inherit;font-size:16px;font-family:"Times New Roman",Times,serif;width:7.8em;max-width:44vw;padding:1px 8px;border-radius:10px;border:2px solid var(--line);background:var(--surface);color:var(--ink);text-align:center;margin:0 2px;transition:border-color .25s,background .25s}
.rvz-ws input:focus{outline:none;border-color:var(--brand)}.rvz-ws input.ok{border-color:var(--good);background:var(--good-soft)}.rvz-ws input.no{border-color:var(--bad);background:var(--bad-soft)}
.rvz-n{display:inline-flex;align-items:center;justify-content:center;width:1.45em;height:1.45em;border-radius:50%;background:var(--brand);color:var(--brand-ink);font:800 .72em var(--f-ui);margin-right:3px;vertical-align:middle}
.rvz-hw{border:0;cursor:pointer;font:inherit;font-weight:700;color:inherit;padding:0 4px;border-radius:5px;background:color-mix(in srgb,var(--good) 28%,transparent);border-bottom:2px solid var(--good)}.rvz-hw.fix{background:color-mix(in srgb,var(--amber) 38%,transparent);border-color:var(--amber)}
.rvz-bm{font:600 .86em var(--f-bn);color:var(--brand);margin:0 .35em 0 .15em}
.rvz-clue{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--line)}.rvz-clue:first-child{border-top:0}.rvz-clue .t{flex:1;min-width:0;font:600 .95rem/1.35 var(--f-ui)}.rvz-clue .t small{display:block;font:600 .72rem var(--f-ui);color:var(--ink-3);margin-top:2px}
.rvz-i{width:30px;height:30px;border-radius:50%;border:1.5px solid var(--brand-line);background:var(--brand-soft);color:var(--brand);font:italic 700 .95rem/1 var(--f-read);cursor:pointer;display:grid;place-items:center}.rvz-i[aria-expanded=true]{background:var(--brand);color:var(--brand-ink)}
.rvz-chips{display:flex;flex-wrap:wrap;gap:6px;padding:4px 0 12px 40px}.rvz-chips span{padding:4px 11px;border-radius:999px;background:var(--surface-2);font:700 .86rem var(--f-display);color:var(--ink)}
.rvz-st{font:700 .8rem var(--f-ui)}.rvz-st.ok{color:var(--good)}.rvz-st.no{color:var(--bad)}
.rvz-ans{position:relative;overflow:hidden;isolation:isolate;display:grid;grid-template-columns:auto 1fr;gap:4px 12px;align-items:center;width:100%;text-align:left;padding:14px 16px;margin-bottom:10px;border-radius:20px;border:1.5px solid var(--line);background:var(--surface);color:inherit;font:inherit;cursor:pointer;transition:transform .15s,border-color .2s}
.rvz-ans>*:not(.ghost){position:relative;z-index:1}.rvz-ans .ghost{--gs:90px;right:-.02em;bottom:-.25em}.rvz-ans:active{transform:scale(.99)}.rvz-ans.ok{border-color:var(--good)}.rvz-ans.no{border-color:var(--amber)}
.rvz-ans .w{font:800 1.3rem/1.1 var(--f-display);letter-spacing:-.01em}.rvz-ans .b{grid-column:2;font:600 1.05rem/1.4 var(--f-bn);color:var(--brand)}.rvz-ans .m{grid-column:2;font:700 .72rem var(--f-ui);color:var(--ink-3)}
.rvz-res{text-align:center;display:grid;gap:8px;padding:22px 18px}.rvz-res .big{font:800 2.6rem/1 var(--f-display);color:var(--act-text,var(--brand))}
@media (prefers-reduced-motion:reduce){.rvz-drop,.rvzw,.rvz-fb{transition:none;animation:none}}
`;document.head.appendChild(st);})();
let BSS_=null;const BSS=()=>BSS_||(BSS_=JSON.parse(document.getElementById('bssdata').textContent));
let BWS_=null;window.BWSD=()=>BWS_||(BWS_=JSON.parse(document.getElementById('bwsdata').textContent));
const bHasSS=n=>!!BSS()[n];
function bHintFind(word){const lw=String(word).toLowerCase().trim(),stem=lw.slice(0,Math.max(4,lw.length-3));let best=null;
 for(const W of BD)for(let i=0;i<W.days.length;i++)for(const x of W.days[i].words){const hw=x.w.toLowerCase(),xs=hw.slice(0,Math.max(4,hw.length-3));
  if(hw===lw)return{x,W,i};if(!best&&(lw.startsWith(xs)||hw.startsWith(stem)))best={x,W,i};}
 return best;}
const rvzLab=t=>h('div',{class:'rvzw-l'},t);
function rvzWord(word,hue){const f=bHintFind(word),card=h('div',{class:'rvzw',style:'--h:'+hue});
 if(!f){card.append(h('div',{class:'rvzw-word'},word),h('div',{class:'rvzw-s'},'No further details are available for this word.'));return card;}
 const x=f.x,info=bInfoDay(x)||{};
 card.append(h('span',{class:'ghost','aria-hidden':'true'},x.w[0]),
  h('div',{class:'rvzw-ch'},h('span',{class:'rvzw-word'},x.w.toLowerCase()),info.pos?h('span',{class:'pill brand'},info.pos):null),
  x.p?h('div',{class:'rvzw-p'},'/ '+x.p+' /'):null,
  h('div',null,rvzLab('\u09ac\u09be\u0982\u09b2\u09be \u0985\u09b0\u09cd\u09a5'),h('div',{class:'rvzw-bn'},x.b)),
  h('div',null,rvzLab('English meaning'),h('div',{class:'rvzw-en'},x.d)));
 if(info.syn&&info.syn.length)card.append(h('div',{class:'rvzw-ch'},rvzLab('Closest'),info.syn.slice(0,6).map(n=>h('span',{class:'c'},n))));
 if(info.ant&&info.ant.length)card.append(h('div',{class:'rvzw-ch'},rvzLab('Opposite'),info.ant.slice(0,6).map(n=>h('span',{class:'c'},n))));
 card.append(h('div',{class:'rvzw-s'},'Studied in '+bwl(f.W.n)+' \u00b7 Day '+(f.i+1)));return card;}
/* ---- idiom engine ---- */
let BIDM=null;const IDSTOP=new Set(['to','a','an','the','in','on','of','for','with','at','and','or','one\u2019s','one\'s','ones','someone\u2019s','someone','somebody','your','you','oneself','something','by','from']);
const rvzBn=/\s*\((?:[^()]|\([^()]*\))*[\u0980-\u09ff](?:[^()]|\([^()]*\))*\)/g;
function bIdms(){if(BIDM)return BIDM;BIDM=[];BD.forEach(W=>W.days.forEach((D,i)=>{if(!D.id)return;const t=D.id.i.replace(rvzBn,'').toLowerCase().replace(/[^a-z\u2019' -]/g,' ').trim();
 const core=t.split(/\s+/).filter(x=>x&&!IDSTOP.has(x));if(core.length)BIDM.push({k:W.n+'-'+i,t,core,id:D.id,W,i});}));return BIDM;}
function bIdmIn(text){const toks=[],re=/[A-Za-z\u2019'-]+/g;let m;while((m=re.exec(text)))toks.push({w:m[0].toLowerCase(),s:m.index,e:m.index+m[0].length});
 const hits=[];bIdms().forEach(d=>{let p=0,first=-1,last=-1,ok=true;for(const c of d.core){let f=-1;for(let j=p;j<Math.min(toks.length,(first<0?toks.length:first+d.core.length+5));j++){if(toks[j].w.startsWith(c.slice(0,Math.max(3,Math.min(c.length,4))))){f=j;break;}}if(f<0){ok=false;break;}if(first<0)first=f;last=f;p=f+1;}
  if(ok&&last-first<d.core.length+5)hits.push({d,s:toks[first].s,e:toks[last].e,n:d.core.length});});
 hits.sort((a,b)=>b.n-a.n||a.s-b.s);const used=[];return hits.filter(x=>{if(used.some(u=>x.s<u.e&&x.e>u.s))return false;used.push(x);return true;}).sort((a,b)=>a.s-b.s);}
const rvzEsc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
function bIdmHtml(text){const hs=bIdmIn(text);let o='',p=0;hs.forEach(x=>{o+=rvzEsc(text.slice(p,x.s))+'<span class="rvz-idm" role="button" tabindex="0" data-idm="'+x.d.k+'">'+rvzEsc(text.slice(x.s,x.e))+'</span>';p=x.e;});return o+rvzEsc(text.slice(p));}
function rvzIdiom(key,hue){const d=bIdms().find(x=>x.k===key),card=h('div',{class:'rvzw',style:'--h:'+hue});if(!d){card.append('No details available.');return card;}
 card.append(h('span',{class:'ghost','aria-hidden':'true'},'\u201c'),h('div',{class:'rvzw-ch'},h('span',{class:'rvzw-word'},d.id.i.replace(rvzBn,'')),h('span',{class:'pill brand'},'Idiom')),
  h('div',null,rvzLab('Meaning'),h('div',{class:'rvzw-en',style:'font-style:normal'},d.id.m)),h('div',null,rvzLab('\u09ac\u09be\u0982\u09b2\u09be \u0985\u09b0\u09cd\u09a5'),h('div',{class:'rvzw-bn'},d.id.b)),
  d.id.x?h('div',null,rvzLab('In context'),h('div',{class:'rvzw-ex gw',html:bGl(d.id.x)})):null,h('div',{class:'rvzw-s'},'Idiom from '+bwl(d.W.n)+' \u00b7 Day '+(d.i+1)));return card;}
function rvzDrop(after,card,key){let nx=after.nextElementSibling;const same=nx&&nx.classList.contains('rvz-drop')&&nx.dataset.k===key;
 document.querySelectorAll('.rvz-drop.open[data-t="d"]').forEach(d=>{d.style.maxHeight='0px';d.classList.remove('open');setTimeout(()=>d.remove(),420);});
 if(same)return false;if(nx&&nx.classList.contains('rvz-drop')&&nx.dataset.t==='d')nx.remove();
 const d=h('div',{class:'rvz-drop'},card);d.dataset.k=key;d.dataset.t='d';after.after(d);requestAnimationFrame(()=>{d.classList.add('open');d.style.maxHeight=d.scrollHeight+'px';});return true;}
if(!window.__bxBound){window.__bxBound=1;
 const go1=t=>{const blk=t.closest('p')||t.parentNode;rvzDrop(blk,rvzIdiom(t.dataset.idm,S.bw?bHue(S.bw):230),'i'+t.dataset.idm);};
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.rvz-idm');if(t)go1(t);});
 document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('rvz-idm')){e.preventDefault();go1(e.target);}});}
/* ---- navigation between the three review activities ---- */
const BSTG={ss:['bss','Sensible Sentences'],ws:['bws','Word Search'],rv:['breview','Match review']};
function bStageNav(cur){return h('div',{class:'rvz-nav',role:'tablist'},['ss','ws','rv'].map(k=>h('button',{type:'button',role:'tab',class:k===cur?'on':'','aria-selected':k===cur?'true':'false',onclick:()=>{if(k!==cur){window.scrollTo(0,0);go(BSTG[k][0]);}}},BSTG[k][1])));}
const rvzTop=(W,ghost,title,sub,extra)=>h('section',{class:'rvtop rvz-top',style:`--h:${bHue(W.n)}`},h('span',{class:'ghost','aria-hidden':'true'},ghost),h('span',{class:'eyebrow'},`${bwl(W.n)} \u00b7 Weekly review`),h('h2',{style:'margin:0;font:800 1.7rem/1.15 var(--f-display);letter-spacing:-.02em'},title),sub?h('p',null,sub):null,extra);
function bHub(){
 const W=BD[S.bw-1],n=W.n,N=bN(),SD=BSS()[n],WD=BWSD()[n],hue=bHue(n);
 const bs=N['bs:'+n],bw=N['bw:'+n],br=N['br:'+n];
 const opts=[
  {k:'ss',n:'1',g:'S',t:'Sensible Sentences',d:'Pick the word that makes sense in each sentence.',pill:SD?(bs?`Best ${bs.s} / ${SD.q.length}`:`${SD.q.length} sentences`):null,done:!!bs,go:()=>go('bss')},
  {k:'ws',n:'2',g:'W',t:'Word Search',d:'Read the story and fill every blank from the clues.',pill:WD?(bw?`Best ${bw.s} / ${WD.a.length}`:`${WD.a.length} blanks`):null,done:!!bw,go:()=>go('bws')},
  {k:'rv',n:'3',g:'M',t:'Match review',d:'Match every word and idiom with its meaning.',pill:br?`Best ${br.s} / ${W.rv.items.length}`:`${W.rv.items.length} items`,done:!!br,go:()=>go('breview')}].filter(o=>o.pill);
 const done=opts.filter(o=>o.done).length;
 return h('main',{class:'wrap'},
  h('section',{class:'card wcard rvz-hubtop',style:`--h:${hue}`},h('span',{class:'ghost','aria-hidden':'true'},'R'),h('span',{class:'eyebrow'},`${bwl(n)} \u00b7 Day 5`),h('h2',null,'Weekly review'),h('p',null,'Lock in this week\u2019s words with three short activities. Do them in any order.'),
   h('div',{class:'row2'},h('span',null,`${done} of ${opts.length} completed`),h('b',null,Math.round(done/opts.length*100)+'%')),h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(Math.round(done/opts.length*100))},h('i',{style:`width:${Math.round(done/opts.length*100)}%`}))),
  opts.map(o=>h('button',{class:'rvz-opt',type:'button',style:`--h:${hue}`,onclick:()=>{window.scrollTo(0,0);o.go();}},h('span',{class:'ghost','aria-hidden':'true'},o.g),h('span',{class:'ic'},o.n),
   h('div',null,h('h3',null,o.t),h('p',null,o.d),h('span',{class:'pill '+(o.done?'good':'')},o.done?icon('check'):null,o.pill)),h('span',{class:'arr'},'\u203a'))),
  h('div',{class:'row',style:'margin-top:6px'},h('button',{class:'btn ghost',type:'button',onclick:()=>go('bweek')},'Back to week')));}
/* ---- Sensible Sentences ---- */
function bSS(){
 const W=BD[S.bw-1],SD=BSS()[W.n];if(!SD)return h('main',{class:'wrap'},h('p',null,'No Sensible Sentences for this week.'),h('button',{class:'btn',onclick:()=>go('brhub')},'Review'));
 const hue=bHue(W.n),T=(S.bss&&S.bss.w===W.n)?S.bss:(S.bss={w:W.n,pick:{},chk:{}});const N=SD.q.length,done=Object.keys(T.chk).length,sc=Object.values(T.chk).filter(x=>x).length,fin=done===N,pct=Math.round(done/N*100);
 if(fin&&!T.saved){T.saved=true;const o=bN()['bs:'+W.n];if(!o||sc>o.s)bN()['bs:'+W.n]={s:sc,t:Date.now()};P.xp+=sc;persist();try{window.IQG&&IQG.test(BID,'bs:'+W.n,sc,N,T);}catch(e){}if(sc>=N-1)setTimeout(confetti,150);}
 const card=(q,i)=>{const pk=T.pick[i],ck=i in T.chk,ok=T.chk[i],right=q.a;let body,opts,fb=null;
  const cls=(k,v)=>'opt'+(ck?(v===right?' ok':v===pk?' no':' rvzdim'):(pk===v?' rvzsel':''));
  if(q.t==='c'){const w=ck?q.o[right].w:(pk!=null?q.o[pk].w:'\u00a0');
   body=h('p',{class:'rvz-s',html:bIdmHtml(q.pre)+' <span class="rvz-slot'+(ck?(ok?' ok':' no'):'')+'">'+rvzEsc(ck?(pk!=null?q.o[pk].w:w):w)+'</span>'+(/^[.,;:!?)\u2019\u201d'"]/.test(q.post)?'':' ')+bIdmHtml(q.post)});
   opts=q.o.map((o,k)=>h('button',{class:cls(k,k),type:'button',disabled:ck,onclick:()=>{T.pick[i]=k;render();}},h('span',{class:'k'},String.fromCharCode(65+k)),h('div',{class:'ow'},o.w)));
   if(ck){const wr=q.o[right].w,idm=/\s/.test(wr)?bIdms().find(d=>d.core.every(c=>wr.toLowerCase().includes(c.slice(0,4)))):null;
    fb=[h('div',{class:'rvz-fb '+(ok?'good':'bad')},h('span',null,ok?'\u2713':'\u2717'),h('span',null,h('b',null,ok?'Correct. ':'Not quite. '),'The word that makes sense is ',h('b',null,wr),'.')),idm?rvzIdiom(idm.k,hue):rvzWord(wr.split(' ')[0],hue)];}}
  else{body=h('p',{class:'rvz-s',html:bIdmHtml(q.s)});
   opts=[['Makes sense',1,'Y'],['Does not make sense',0,'N']].map(([t,v,l])=>h('button',{class:cls(0,v),type:'button',disabled:ck,onclick:()=>{T.pick[i]=v;render();}},h('span',{class:'k'},l),h('div',{class:'ow'},t)));
   if(ck){const hs=bIdmIn(q.s);fb=[h('div',{class:'rvz-fb '+(ok?'good':'bad')},h('span',null,ok?'\u2713':'\u2717'),h('span',null,h('b',null,ok?'Correct. ':'Not quite. '),right?'This sentence makes sense.':'This sentence does not make sense.',hs.length?' Tap the highlighted expression to review it.':'')),...hs.map(x=>rvzIdiom(x.d.k,hue))];}}
  const head=(q.t==='y'&&(i===0||SD.q[i-1].t!=='y'))?h('div',{class:'rvz-sh'},'Do these sentences make sense? Explain why.'):null;
  return [head,h('article',{class:'card rvz-q',style:`--h:${hue}`},h('span',{class:'ghost','aria-hidden':'true'},String(i+1)),h('span',{class:'eyebrow'},`Sentence ${i+1} of ${N}`),body,h('div',{class:'stack',style:'gap:8px'},opts),
   ck?null:h('div',null,h('button',{class:'btn primary rvzchk',type:'button',onclick:()=>{if(pk==null)return;T.chk[i]=(pk===right);tone(pk===right);render();}},icon('check'),'Check answer')),fb)];};
 return h('main',{class:'wrap'},bStageNav('ss'),
  rvzTop(W,'S','Sensible Sentences',SD.h[1]+' '+SD.h[2],[h('div',{class:'row2'},h('span',null,fin?`Score ${sc} / ${N}`:`${done} of ${N} checked`),h('b',null,pct+'%')),h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(pct)},h('i',{style:`width:${pct}%`}))]),
  SD.q.map(card),
  fin?h('section',{class:'card rvz-q rvz-res',style:`--h:${hue}`},h('span',{class:'ghost','aria-hidden':'true'},'\u2713'),h('div',{class:'big'},`${sc} / ${N}`),h('p',{style:'margin:0'},sc>=N-1?'Excellent. These words are secure.':'Tap a highlighted word or idiom above to review it, then try again.'),
   h('div',{class:'row',style:'gap:8px;flex-wrap:wrap;justify-content:center'},h('button',{class:'btn',type:'button',onclick:()=>{S.bss=null;render();window.scrollTo(0,0);}},icon('redo'),'Try again'),h('button',{class:'btn primary',type:'button',onclick:()=>go('bws')},icon('right'),'Word Search'),h('button',{class:'btn ghost',type:'button',onclick:()=>go('brhub')},'Review hub'))):
  h('div',{class:'row',style:'margin-top:4px'},h('button',{class:'btn ghost',type:'button',onclick:()=>go('brhub')},'Review hub')));}
/* ---- Word Search ---- */
const bwNorm=t=>String(t||'').toLowerCase().replace(/[^a-z\u00c0-\u024f ]/g,'').replace(/\s+/g,' ').trim();
function bWS(){
 const W=BD[S.bw-1],D=BWSD()[W.n];if(!D)return h('main',{class:'wrap'},h('p',null,'No Word Search for this week.'),h('button',{class:'btn',onclick:()=>go('brhub')},'Review'));
 const hue=bHue(W.n),T=(S.bws&&S.bws.w===W.n)?S.bws:(S.bws={w:W.n,v:{},c:{},done:false});
 const parts=D.x.split('\0'),N=D.a.length,filled=()=>Object.values(T.v).filter(x=>bwNorm(x)).length,right=()=>D.a.filter((a,i)=>bwNorm(T.v[i])===bwNorm(a)).length;
 const ord=n=>n+(n===1?'st':n===2?'nd':n===3?'rd':'th');
 const chk1=i=>{if(!bwNorm(T.v[i]))return;T.c[i]=bwNorm(T.v[i])===bwNorm(D.a[i])?'ok':'no';tone(T.c[i]==='ok');render();};
 const submit=()=>{D.a.forEach((a,i)=>{T.c[i]=bwNorm(T.v[i])===bwNorm(a)?'ok':'no';});T.done=true;const s=right(),o=bN()['bw:'+W.n];if(!o||s>o.s)bN()['bw:'+W.n]={s,t:Date.now()};P.xp+=s;persist();try{window.IQG&&IQG.test(BID,'bw:'+W.n,s,N,T);}catch(e){}if(s===N)setTimeout(confetti,150);render();window.scrollTo(0,0);};
 const openWord=a=>{const f=bHintFind(a);if(f)bPop(bInfoDay(f.x));};
 let story=h('p',{class:'rvz-ws gw'});
 parts.forEach((pt,i)=>{story.append(h('span',{html:bGl(pt)}));if(i>=N)return;
  if(!T.done){const inp=h('input',{type:'text',autocomplete:'off',autocapitalize:'none',spellcheck:'false','aria-label':'Blank '+(i+1),value:T.v[i]||'',class:T.c[i]||''});
   inp.addEventListener('input',()=>{T.v[i]=inp.value;delete T.c[i];inp.className='';const f=document.getElementById('bwsprog');if(f)f.textContent=filled()+' of '+N+' filled';const m=document.getElementById('bwsmeter');if(m)m.style.width=Math.round(filled()/N*100)+'%';});
   inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();chk1(i);}});story.append(h('span',{class:'rvz-n'},String(i+1)),inp);}
  else{const f=bHintFind(D.a[i]),bn=f?f.x.b.split(/[;,]/)[0].trim():'';story.append(h('button',{class:'rvz-hw'+(T.c[i]==='ok'?'':' fix'),type:'button','aria-label':'Details of '+D.a[i],onclick:()=>openWord(D.a[i])},D.a[i]));if(bn)story.append(h('span',{class:'rvz-bm'},'('+bn+')'));}});
 const clueRow=(a,i)=>{const dn=D.d[i],row=h('div',{class:'rvz-clue'},h('span',{class:'rvz-n',style:'margin:0'},String(i+1)),
   h('div',{class:'t'},'A word from the '+ord(dn)+' Day',T.done?h('small',{class:'rvz-st '+T.c[i]},T.c[i]==='ok'?'Correct':'Answer: '+a):(T.c[i]?h('small',{class:'rvz-st '+T.c[i]},T.c[i]==='ok'?'\u2713 Correct':'\u2717 Try again'):null)),
   h('button',{class:'rvz-i',type:'button','aria-label':'Show the words of the '+ord(dn)+' Day','aria-expanded':'false',onclick:e=>{const b=e.currentTarget,open=b.getAttribute('aria-expanded')==='true';
     const nx=row.nextElementSibling;if(nx&&nx.classList.contains('rvz-drop')&&nx.dataset.t==='c'){nx.style.maxHeight='0px';nx.classList.remove('open');setTimeout(()=>nx.remove(),420);}
     b.setAttribute('aria-expanded',open?'false':'true');if(open)return;
     const ws=dn>=1&&dn<=W.days.length?W.days[dn-1].words.map(x=>x.w.toLowerCase()):W.days.flatMap(d=>d.words.map(x=>x.w.toLowerCase()));
     const d=h('div',{class:'rvz-drop'},h('div',{class:'rvz-chips'},ws.map(w=>h('span',null,w))));d.dataset.t='c';row.after(d);requestAnimationFrame(()=>{d.classList.add('open');d.style.maxHeight=d.scrollHeight+'px';});}},'i'),
   !T.done?h('button',{class:'btn rvzchk',type:'button',onclick:()=>chk1(i)},'Check'):null);return row;};
 const sc=right(),pct=T.done?Math.round(sc/N*100):Math.round(filled()/N*100);
 return h('main',{class:'wrap'},bStageNav('ws'),
  rvzTop(W,'W','Word Search',D.in,[h('div',{class:'row2'},h('span',{id:'bwsprog'},T.done?`Score ${sc} / ${N}`:`${filled()} of ${N} filled`),h('b',null,T.done?pct+'%':'')),h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(pct)},h('i',{id:'bwsmeter',style:`width:${pct}%`}))]),
  h('article',{class:'card rvz-q',style:`--h:${hue}`},h('span',{class:'eyebrow'},'Clues'),h('div',null,D.a.map(clueRow))),
  h('article',{class:'card rvz-q',style:`--h:${hue}`},h('span',{class:'ghost','aria-hidden':'true'},'\u201c'),h('h3',{style:'margin:0;font:700 1.35rem/1.25 "Times New Roman",Times,serif'},D.t),story,T.done?h('small',{style:'color:var(--ink-3)'},'Tap any highlighted word to see its details.'):null),
  T.done?[h('section',{class:'card rvz-q rvz-res',style:`--h:${hue}`},h('span',{class:'ghost','aria-hidden':'true'},'\u2713'),h('div',{class:'big'},`${sc} / ${N}`),h('p',{style:'margin:0'},sc===N?'Perfect. All '+N+' words are secure.':'Review the words below, then try again.')),
   h('div',{class:'rvz-sh'},'The words of this story'),
   D.a.map((a,i)=>{const f=bHintFind(a),bn=f?f.x.b.split(/;/)[0].trim():'';return h('button',{class:'rvz-ans '+(T.c[i]==='ok'?'ok':'no'),type:'button',style:`--h:${hue}`,onclick:()=>openWord(a)},h('span',{class:'ghost','aria-hidden':'true'},a[0]),h('span',{class:'rvz-n',style:'margin:0'},String(i+1)),h('span',{class:'w'},a),bn?h('span',{class:'b'},bn):null,h('span',{class:'m'},T.c[i]==='ok'?'You got it right':'You wrote \u201c'+(T.v[i]||'nothing')+'\u201d'));}),
   h('div',{class:'row',style:'gap:8px;flex-wrap:wrap;margin-top:6px'},h('button',{class:'btn',type:'button',onclick:()=>{S.bws=null;render();window.scrollTo(0,0);}},icon('redo'),'Try again'),h('button',{class:'btn ghost',type:'button',onclick:()=>go('brhub')},'Review hub'))]:
  h('div',{class:'row',style:'gap:8px;flex-wrap:wrap'},h('button',{class:'btn primary',type:'button',onclick:()=>{if(filled()<1)return;submit();}},icon('check'),'Submit story'),h('button',{class:'btn ghost',type:'button',onclick:()=>go('brhub')},'Review hub')));}

function bReview(){
  const W=BD[S.bw-1],R=W.rv,L=Object.keys(R.dx).sort(),pick=S.bpick||(S.bpick={}),fin=S.bscore!=null,N=R.items.length;
  const got=R.items.filter((t,i)=>pick[i]).length,pct=fin?Math.round(S.bscore/N*100):Math.round(got/N*100);
  const chk=()=>{let s=0;R.items.forEach((t,i)=>{if(pick[i]===R.ans[i])s++;});S.bscore=s;bN()['br:'+W.n]={s,t:Date.now()};P.xp+=s;persist();try{window.IQG&&IQG.test(BID,'br:'+W.n,s,N,null);}catch(e){}if(s>=19)setTimeout(confetti,150);render();window.scrollTo(0,0);};
  const card=(t,i)=>{const p=pick[i],ok=fin&&p===R.ans[i];
    const open=()=>bSheet(R,L,pick,i,l=>{pick[i]=l;render();});
    return h('div',{class:'rvc'+(p&&!fin?' set':'')+(fin?(ok?' ok fin':' no fin'):'')},
      h('div',{class:'rvh'},h('span',{class:'rvn'},String(i+1)),h('div',{class:'rvt gw',html:bGl(t)})),
      h('button',{class:'rvpick'+(p?' has':''),disabled:fin,'aria-label':p?`Change meaning for ${t}`:`Choose meaning for ${t}`,onclick:open},
        p?[h('span',{class:'lt'},p),h('span',{class:'tx',html:bGl(R.dx[p])})]:[icon('plus'),'Choose the meaning'],
        fin?null:h('span',{class:'chev',html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'})),
      fin&&!ok?h('div',{class:'rvans'},h('b',null,R.ans[i]),h('span',{html:bGl(R.dx[R.ans[i]])})):null);};
  return h('main',{class:'wrap'},bStageNav('rv'),
    h('section',{class:'rvtop rvz-top',style:`--h:${bHue(W.n)}`},h('span',{class:'ghost','aria-hidden':'true'},'M'),
      h('span',{class:'eyebrow'},`${bwl(W.n)} · Day 5`),h('h2',null,'Weekly review'),
      h('p',null,'Tap each word or idiom and pick its meaning from the list.'),
      h('div',{class:'row2'},h('span',null,fin?`Score ${S.bscore} / ${N}`:`${got} of ${N} matched`),h('b',null,pct+'%')),
      h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(pct)},h('i',{style:`width:${pct}%`})),
      fin?h('div',{class:'row'},h('span',{class:'pill '+(S.bscore>=19?'good':'amber')},S.bscore>=19?'Excellent review':'Keep going — try again')):null),
    h('div',{class:'rvgrid'},R.items.map(card)),
    h('div',{class:'rvbar'},
      h('div',null,h('b',null,fin?`${S.bscore} of ${N} correct`:got===N?'All matched — ready to check':`${N-got} left to match`),h('small',null,fin?'Review the red cards, then try again.':'You can change any answer before checking.')),
      h('div',{class:'row',style:'gap:8px;flex-wrap:nowrap'},
        fin?h('button',{class:'btn',onclick:()=>{S.bscore=null;S.bpick={};render();window.scrollTo(0,0);}},icon('redo'),'Try again'):h('button',{class:'btn primary',onclick:chk},icon('check'),'Check answers'),
        h('button',{class:'btn ghost',onclick:()=>go('brhub')},'Hub'))));
}

/* ---------- Change Font: Bangla / main word / sentence fonts for learning, practice and flash cards ---------- */
const VF_TAIL={bn:'"Hind Siliguri","Noto Sans Bengali","Nirmala UI",sans-serif',word:'"Bricolage Grotesque","Segoe UI",system-ui,sans-serif',sent:'"Newsreader","Iowan Old Style",Georgia,serif'};
const VF_STACK={
  bn:[{id:'',name:'App default',note:'Previous default · the original IQRA look',fam:null},
    {id:'nsb',name:'Noto Serif Bengali',note:'Classic book serif',fam:'"VF Noto Serif Bengali"'},
    {id:'hasan',name:'Hasan Uttaradhikar',note:'Bold hand-lettered style · Default',fam:'"VF Hasan Uttaradhikar"'}],
  word:[{id:'',name:'App default',note:'Previous default · the original IQRA look',fam:null},
    {id:'ragnar',name:'Ragnar Gothic',note:'Blackletter-style headline · Default',fam:'"VF Ragnar Gothic"',ls:'0'},
],
  sent:[{id:'',name:'App default',note:'Previous default · the original IQRA look',fam:null},
    {id:'lit',name:'Literata',note:'Made for e-book reading · Default',fam:'"VF Literata"'},
    {id:'ebg',name:'EB Garamond',note:'Classic book Garamond',fam:'"VF EB Garamond"'},
]
};
/* Fonts the user adds themselves are kept on this device (IndexedDB) and join the list they were added from. */
const VF_DB='iqra-vf-fonts';
function vfDb(){return new Promise((res,rej)=>{try{const r=indexedDB.open(VF_DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('f',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);}catch(e){rej(e);}});}
function vfDbDo(mode,fn){return vfDb().then(db=>new Promise((res,rej)=>{const tx=db.transaction('f',mode),rq=fn(tx.objectStore('f'));tx.oncomplete=()=>res(rq&&rq.result);tx.onerror=()=>rej(tx.error);}));}
function vfRegister(rec){
  const fam='VF Custom '+rec.id,ff=new FontFace(fam,rec.data,{weight:'100 900'}),g=VF_STACK[rec.g]?rec.g:'bn';
  return ff.load().then(()=>{document.fonts.add(ff);if(!VF_STACK[g].some(f=>f.id===rec.id))VF_STACK[g].push({id:rec.id,name:rec.name,note:'Added by you',fam:'"'+fam+'"',custom:true,ff});});
}
const VF_SCREENS=['study','flash','bflash','practice','summary','blesson','breview','brhub','bss','bws'];
const VFK='iqra.vf';
const vfZ=x=>{x=+x;return x>=70&&x<=150?Math.round(x):100;};
const VF_DEF={bn:'hasan',word:'ragnar',sent:'lit'};
const vfGet=()=>{const v=store.get(VFK)||{},p=k=>v[k]===undefined?VF_DEF[k]:v[k];return{bn:p('bn'),word:p('word'),sent:p('sent'),zb:vfZ(v.zb),zw:vfZ(v.zw),zs:vfZ(v.zs)};};
const vfFind=(g,id)=>VF_STACK[g].find(f=>f.id===id)||VF_STACK[g].find(f=>f.id==='');
const vfFam=(g,id)=>{const f=vfFind(g,id);return (f.fam?f.fam+',':'')+VF_TAIL[g];};
function vfVars(){
  const v=vfGet(),r=document.documentElement,st=r.style;
  const b=vfFind('bn',v.bn),w=vfFind('word',v.word),s=vfFind('sent',v.sent);
  if(b.fam)st.setProperty('--vf-bn',vfFam('bn',v.bn));else st.removeProperty('--vf-bn');
  if(s.fam)st.setProperty('--vf-sent',vfFam('sent',v.sent));else st.removeProperty('--vf-sent');
  if(w.fam){st.setProperty('--vf-word',vfFam('word',v.word));st.setProperty('--vf-ls',w.ls||'-.02em');r.setAttribute('data-vfw','1');}
  else{st.removeProperty('--vf-word');st.removeProperty('--vf-ls');r.removeAttribute('data-vfw');}
  ['zb','zw','zs'].forEach(k=>{if(v[k]!==100){st.setProperty('--vf-'+k,String(v[k]/100));r.setAttribute('data-v'+k,'1');}else{st.removeProperty('--vf-'+k);r.removeAttribute('data-v'+k);}});
}
vfDbDo('readonly',s=>s.getAll()).then(a=>Promise.all((a||[]).map(r=>vfRegister(r).catch(()=>{})))).then(()=>{try{vfScope();}catch(_){}}).catch(()=>{});
function vfScope(){
  vfVars();
  const el=document.documentElement;
  if(VF_SCREENS.includes(S.screen))el.setAttribute('data-vf','1');else el.removeAttribute('data-vf');
}
function vfMenuBtn(){
  return h('button',{class:'mrow mvf','aria-haspopup':'dialog',onclick:()=>{menuSet(false);setTimeout(vfOpen,180);}},
    h('span',{class:'mt'},h('b',null,'Change Font'),h('small',null,'Bangla, main word and sentence fonts. Applies to learning, practice and flash cards only')),
    h('span',{class:'mvfa','aria-hidden':'true'},'Aa'));
}
let VFM=null,VFS=null;
function vfCloseSheet(){if(VFS){VFS.remove();VFS=null;}if(VFM)VFM.firstChild.classList.remove('vfpk');}
function vfClose(){vfCloseSheet();if(VFM){VFM.remove();VFM=null;}}
document.addEventListener('keydown',e=>{
  if(!VFM)return;
  e.stopPropagation();
  if(e.key==='Escape'){if(VFS)vfCloseSheet();else vfClose();}
},true);
function vfSheet(g,title,cur,onPick){
  vfCloseSheet();
  const sample={bn:'বিশিষ্ট; খ্যাতনামা — প্রচুর পরিমাণে থাকা',word:'eminent',sent:'The eminent author received the Nobel Prize.'}[g];
  const list=h('div',{class:'bsh-l',role:'listbox','aria-label':title});
  VF_STACK[g].forEach((f,k)=>{
    const sel=f.id===cur;
    const ob=h('button',{class:'bso vfo'+(sel?' on':''),role:'option','aria-selected':String(sel),onclick:()=>{vfCloseSheet();onPick(f.id);}},
      h('span',{class:'lt'},String.fromCharCode(65+k)),
      h('span',{class:'tx'},h('b',null,f.name),h('small',null,f.note),h('span',{class:'vfsm '+g,style:'font-family:'+vfFam(g,f.id)},sample)),
      sel?icon('check'):null);
    if(!f.custom){list.append(ob);return;}
    list.append(h('div',{class:'vfrow'},ob,h('button',{class:'vfdel',type:'button','aria-label':'Remove '+f.name,title:'Remove this font',onclick:()=>{
      vfDbDo('readwrite',s=>s.delete(f.id)).catch(()=>{});
      const at=VF_STACK[g].findIndex(x=>x.id===f.id);if(at>=0)VF_STACK[g].splice(at,1);
      if(f.ff){try{document.fonts.delete(f.ff);}catch(_){}}
      vfCloseSheet();if(cur===f.id)onPick('');toast('Font removed');}},icon('x'))));
  });
  {
    const inp=h('input',{type:'file',accept:'.ttf,.otf,.woff,.woff2',hidden:true});
    inp.addEventListener('change',()=>{const fl=inp.files&&inp.files[0];if(!fl)return;
      fl.arrayBuffer().then(buf=>{const rec={id:'c'+Date.now().toString(36),g,name:fl.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').trim()||'My font',data:buf};
        return vfRegister(rec).then(()=>vfDbDo('readwrite',s=>s.put(rec))).then(()=>{vfCloseSheet();onPick(rec.id);toast('Font added');});
      }).catch(()=>toast('This font file could not be used'));});
    list.append(h('button',{class:'bso vfo vfadd',type:'button',onclick:()=>inp.click()},h('span',{class:'lt'},'+'),h('span',{class:'tx'},h('b',null,'Add another font'),h('small',null,'Choose a font file (.ttf, .otf, .woff, .woff2) from this device'))),inp);
  }
  const card=h('div',{class:'bsheet',role:'dialog','aria-modal':'true','aria-label':title},
    h('div',{class:'bsh-h'},h('div',null,h('span',{class:'ey'},'Choose a font'),h('h3',null,title)),h('button',{class:'wpx','aria-label':'Close',onclick:vfCloseSheet},icon('x'))),list);
  VFS=h('div',{class:'wpv bsv vfv vfs',onclick:e=>{if(e.target===VFS)vfCloseSheet();}},card);
  document.body.append(VFS);
  if(VFM)VFM.firstChild.classList.add('vfpk');
  {const dw=document.querySelector('.vfdw');if(dw)VFS.style.setProperty('--vfy',Math.round(dw.getBoundingClientRect().bottom)+'px');}
  const c=list.querySelector('.bso.on');if(c)c.scrollIntoView({block:'center'});
}
function vfOpen(){
  vfClose();
  const saved=vfGet(),d=Object.assign({},saved);
  const demo=h('div',{class:'vfd'},
    h('div',{class:'tag'},h('span',null,'Live preview')),
    h('div',{class:'dwr'},h('div',{class:'dw'},'eminent'),h('span',{class:'pill brand'},'adjective')),
    h('div',{class:'de'},'famous and respected; outstanding'),
    h('div',{class:'db'},'বিশিষ্ট; খ্যাতনামা'),
    h('p',{class:'dx gw',html:'A young man who has read the life story of every <span class="hw">eminent</span><span class="g">বিশিষ্ট</span> athlete may be learning all there is to know in a very limited area.'}));
  const G=[['bn','অ','Bangla font','Meanings, Bangla words inside sentences, and all other Bangla text'],
    ['word','Aa','Main vocabulary font','The big word on cards, answer choices and results'],
    ['sent','Ab','Sentence font','Example sentences, sentence making and English meanings']];
  const pk={},Z={bn:'zb',word:'zw',sent:'zs'};
  const saveBtn=h('button',{class:'btn primary',onclick:()=>{store.set(VFK,{bn:d.bn,word:d.word,sent:d.sent,zb:d.zb,zw:d.zw,zs:d.zs});vfScope();toast('Fonts saved');vfClose();}},icon('check'),'Save settings');
  const paint=()=>{
    const w=vfFind('word',d.word);
    demo.style.setProperty('--f-bn',vfFam('bn',d.bn));
    demo.style.setProperty('--f-read',vfFam('sent',d.sent));
    demo.style.setProperty('--dword',vfFam('word',d.word));
    demo.style.setProperty('--dls',w.ls||'-.03em');
    demo.style.setProperty('--zb',String(d.zb/100));demo.style.setProperty('--zw',String(d.zw/100));demo.style.setProperty('--zs',String(d.zs/100));
    G.forEach(([g])=>{const f=vfFind(g,d[g]),k=Z[g];pk[g].n.textContent=f.name;pk[g].s.textContent=f.note;
      pk[g].r.value=String(d[k]);pk[g].r.style.setProperty('--p',((d[k]-70)/80*100)+'%');pk[g].v.textContent=d[k]+'%';});
    const same=['bn','word','sent','zb','zw','zs'].every(k=>d[k]===saved[k]);
    saveBtn.disabled=same;
  };
  const groups=G.map(([g,badge,title,sub],i)=>{
    const n=h('b',null),s=h('small',null),v=h('b',{class:'vfz-v','aria-hidden':'true'}),
      r=h('input',{type:'range',min:'70',max:'150',step:'5',class:'vfz-r','aria-label':title+' size'});
    r.addEventListener('input',()=>{d[Z[g]]=+r.value;paint();});
    pk[g]={n,s,r,v};
    const b=h('button',{class:'rvpick has vfpick','aria-label':'Choose '+title,onclick:()=>vfSheet(g,title,d[g],id=>{d[g]=id;paint();})},
      h('span',{class:'lt'},badge),h('span',{class:'tx'},n,s),h('span',{class:'chev',html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'}));
    return h('div',{class:'vfg'},h('span',{class:'ey'},`${i+1} \u00b7 ${title}`),h('p',{class:'vfs'},sub),b,
      h('div',{class:'vfz'},h('span',{class:'vfz-a s','aria-hidden':'true'},'A'),r,h('span',{class:'vfz-a l','aria-hidden':'true'},'A'),v));
  });
  const card=h('div',{class:'vfm',role:'dialog','aria-modal':'true','aria-label':'Change Font'},
    h('div',{class:'vfm-h'},h('div',null,h('span',{class:'ey'},'Study settings'),h('h3',null,'Change Font'),h('p',null,'Used only in vocabulary learning, practice and flash cards. The rest of the app stays as it is.')),
      h('button',{class:'wpx','aria-label':'Close',onclick:vfClose},icon('x'))),
    h('div',{class:'vfm-b'},h('div',{class:'vfdw'},demo),h('div',{class:'vfpanel'},h('p',{class:'vfhint'},'Your changes appear in the card above'),groups)),
    h('div',{class:'vfm-f'},saveBtn,h('button',{class:'btn ghost',onclick:()=>{d.bn=VF_DEF.bn;d.word=VF_DEF.word;d.sent=VF_DEF.sent;d.zb=d.zw=d.zs=100;paint();}},icon('redo'),'Reset to default')));
  VFM=h('div',{class:'wpv vfv',onclick:e=>{if(e.target===VFM)vfClose();}},card);
  document.body.append(VFM);paint();
  const x=card.querySelector('.wpx');if(x)x.focus({preventScroll:true});
}

/* ---------- keyboard ---------- */
document.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||S.panel)return;
  const tag=(e.target&&e.target.tagName)||'';if(tag==='TEXTAREA'||tag==='INPUT')return;
  if(S.screen==='practice'&&S.prac){
    const p=S.prac,vi=p.view==null?p.pos:p.view,live=vi===p.pos,canNext=!live||p.answered!==null;
    const onNav=!!(e.target&&e.target.closest&&e.target.closest('.nb'));
    if(live&&/^[1-5]$/.test(e.key)&&p.answered===null){const id=p.q.opts[+e.key-1];if(id!=null){e.preventDefault();answer(id);}}
    else if(e.key==='Enter'&&canNext&&!onNav){e.preventDefault();nextQ();}
    else if(e.key==='ArrowRight'&&canNext&&!onNav){nextQ();}
    else if(e.key==='ArrowLeft'&&!onNav){prevQ();}
  }else if(S.screen==='study'&&S.study){
    const st=S.study;
    if(st.lk&&((e.key==='ArrowRight'&&st.idx<st.list.length)||(e.key==='ArrowLeft'&&st.idx>0))){IQC.lockPop(CUR,S.set);}
    else if(e.key==='ArrowRight'&&st.idx<st.list.length){st.idx++;render();}
    else if(e.key==='ArrowLeft'&&st.idx>0){st.idx--;render();}
  }else if((S.screen==='flash'||S.screen==='bflash')&&S.flash&&S.flash.act){
    const a=S.flash.act,onBtn=!!(e.target&&e.target.closest&&e.target.closest('button'));
    if(e.key==='ArrowRight'){e.preventDefault();a.step(1);}
    else if(e.key==='ArrowLeft'){e.preventDefault();a.step(-1);}
    else if((e.key===' '||e.key==='Enter'||e.key==='ArrowUp'||e.key==='ArrowDown')&&!onBtn){e.preventDefault();a.flip();}
  }
});

/* ===== Mistake notebook / Certificate and progress report (per folder) ===== */
const IQC=(()=>{'use strict';

const KEY='iqc.v1';
const A={rule:{pct:80,min:10,win:30},dev:{n:'',r:'Developer, IQRA Vocab app',p:'Dhaka, Bangladesh'},
 streak:()=>streak(),xp:()=>P.xp|0,level:()=>level(),word:i=>{const m=MS()[i];return m&&m.s}};
const F={d:'"Cinzel","Cormorant Garamond","Palatino Linotype",Georgia,serif',s:'"Cormorant Garamond","GFS Baskerville","Palatino Linotype",Georgia,serif',
 sc:'"Great Vibes","Snell Roundhand","Apple Chancery","Lucida Handwriting","Segoe Script","Brush Script MT",cursive',u:'"Instrument Sans","Segoe UI",system-ui,sans-serif',bn:'"Hind Siliguri","Noto Sans Bengali","Nirmala UI",sans-serif'};
const NAVY='#10234a',GOLD='#b08a3e',GRN='#0DBE76';
let D,cur=null;
const WN=()=>{try{return(window.IQPROF&&IQPROF.name())||D.who.n}catch(e){return D.who.n}},WI=()=>{try{return(window.IQPROF&&IQPROF.has()&&IQPROF.inst())||D.who.i}catch(e){return D.who.i}};
const load=()=>{let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}D=Object.assign({log:{},sess:[],miss:{},mst:{},who:{n:'',i:''}},o||{})};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
/* ---------- folder scope: every folder keeps its own answers, mistakes and quiz history ---------- */
const FI=()=>FOLDERS[CUR],FID=()=>FI().id,isB=()=>!!FI().custom,UNIT=()=>isB()?'Week':'Set',NS=()=>FI().sets;
const MS=()=>D.miss[FID()]||(D.miss[FID()]={});
const LGS=()=>D.log[FID()]||(D.log[FID()]={});
const snap=o=>({w:String(o.w||'').toLowerCase(),p:o.p||'',t:o.t?(POS[o.t]||o.t):'',d:o.d||'',b:o.b||''});
/* Barron's lessons and weekly reviews are already stored by the app, so a week's accuracy is read from them (plus any quiz answers) */
function bDer(s){const w=s+1,a=[],put=(c,n)=>{for(let k=0;k<n;k++)a.push(k<c?1:0)};for(let d=1;d<=4;d++){const x=bLes(w,d);if(x){put(x.s|0,5);put(x.m|0,5)}}const r=bRv(w);if(r!=null)put(r|0,24);return a}
const logOf=s=>{const q=LGS()[s]||[];return isB()?bDer(s).concat(q):q};
function rec(w,ok){const s=Math.floor(w/SZ),L=LGS(),a=L[s]=L[s]||[];a.push(ok?1:0);if(a.length>60)a.shift();if(cur){cur.n++;if(ok)cur.c++}}
function ms(w,ok,o){const M=MS(),m=M[w];if(!ok){const x=m||{n:0,r:0};x.n++;x.r=0;x.t=Date.now();if(o)x.s=snap(o);M[w]=x}else if(m&&++m.r>=2)delete M[w]}
function sess(l){cur={t:Date.now(),l,c:0,n:0,f:FID()};D.sess.unshift(cur);D.sess.length=Math.min(D.sess.length,60)}
const weak=sc=>{const M=MS();return Object.keys(M).map(Number).filter(i=>M[i].s&&(sc==null||sc.includes(Math.floor(i/SZ)))).sort((a,b)=>M[b].n-M[a].n||M[b].t-M[a].t)};
const acc=s=>{const a=logOf(s).slice(-A.rule.win),n=a.length,c=a.reduce((x,y)=>x+y,0);return n?{c,n,p:Math.round(100*c/n)}:((window.IQADM&&IQADM.unlocked())?{c:0,n:0,p:0}:null)};
try{IQADM.applyRules(A.rule)}catch(e){}
const pass=a=>a&&((window.IQADM&&IQADM.unlocked())||(a.n>=A.rule.min&&a.p>=A.rule.pct));
const dataSets=()=>Array.from({length:NS()},(_,s)=>s).filter(s=>acc(s));
function agg(ss){let c=0,n=0;ss.forEach(s=>{const a=acc(s);if(a){c+=a.c;n+=a.n}});return{c,n,p:n?Math.round(100*c/n):0}}

const SIG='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';
/* ---------- tiny helpers ---------- */
const E=(t,a,...k)=>{const e=document.createElement(t);for(const x in a||{}){if(x==='html')e.innerHTML=a[x];else if(x.startsWith('on'))e.addEventListener(x.slice(2),a[x]);else e.setAttribute(x,a[x])}k.flat().forEach(c=>c!=null&&e.append(c.nodeType?c:document.createTextNode(c)));return e};
const IC={book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H18v14H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5M9 9l5 5m0-5-5 5"/></svg>',
 cert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 9h8M8 12.5h4M15 17l1.5 4 1.5-1.5 2 .5-1-4"/></svg>',
 pdf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16"/></svg>',
 retry:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/></svg>',x:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 img:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 9"/></svg>',
 crown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/><path d="M5 19h14"/></svg>'};
const ico=(k)=>E('span',{html:IC[k],style:'display:inline-flex'});
const setsTxt=ss=>{const u=UNIT();return ss.length===1?u+' '+(ss[0]+1):u+'s '+ss.map(s=>s+1).join(', ').replace(/, (\d+)$/,' & $1')};
const ord=n=>n+(n%100>=11&&n%100<=13?'th':['th','st','nd','rd'][n%10]||'th');
const dateTxt=(x,sh)=>{const d=x?new Date(x):new Date();return ord(d.getDate())+' '+d.toLocaleDateString('en-GB',{month:sh?'short':'long'})+' '+d.getFullYear()};
const certId=(n,ss)=>{let h=7;(n+ss.join(',')).split('').forEach(c=>h=(h*31+c.charCodeAt(0))>>>0);const d=new Date();return 'IQ-'+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+h.toString(36).toUpperCase().padStart(6,'0').slice(0,6)};

/* ---------- the two boxes ---------- */
const lbl=s=>UNIT()+' '+(s+1);
const CARET='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
function retryIds(ids){const l=ids.slice(0,30).map(i=>isB()?bqData().W[i]:W[i]).filter(Boolean);if(!l.length)return;if(isB())bqRetry(l);else newSession('review',l,'Weak words')}
function mistBox(sc,full){
 const wk=weak(sc),last=wk[0]!=null&&A.word(wk[0])?A.word(wk[0]).w:'',b=E('div',{class:'iqc-box iqc-mist'});
 const retry=E('button',{class:'iqc-b p',type:'button',onclick:()=>retryIds(wk)},ico('retry'),'Retry'+(wk.length?' ('+wk.length+')':''));retry.disabled=!wk.length;
 const pdf=E('button',{class:'iqc-b',type:'button','aria-label':'Mistake notebook PDF',onclick:()=>openPanel('mist',null,sc)},ico('pdf'),'PDF');pdf.disabled=!wk.length;
 const row=E('div',{class:'iqc-row'},retry,pdf);
 if(full){const tg=E('button',{class:'iqc-b','aria-expanded':'false',type:'button',onclick:()=>{const w=tg.closest('.iqc-wrap'),o=w.classList.toggle('open');tg.setAttribute('aria-expanded',String(o))}},'List');tg.disabled=!wk.length;row.append(tg)}
 b.append(E('div',{class:'iqc-hd'},E('span',{class:'iqc-ic',html:IC.book}),E('b',null,'Mistake notebook')),
  E('div',{class:'iqc-sm'},wk.length?wk.length+' weak word'+(wk.length>1?'s':'')+(last?' \u00b7 most missed: '+last:''):'No mistakes yet. Wrong answers are collected here automatically.'),row);
 return b}
function ddBtn(ds){
 const dd=E('div',{class:'iqc-dd'}),bt=E('button',{class:'iqc-b iqc-ddb',type:'button','aria-haspopup':'listbox','aria-expanded':'false'},ico('cert'),E('span',null,'Progress report'),E('span',{html:CARET,style:'display:inline-flex'}));
 const menu=E('div',{class:'iqc-menu',role:'listbox','aria-label':'Progress report for'});
 const item=(t,sub,fn)=>E('button',{type:'button',role:'option',onclick:()=>{dd.classList.remove('open');bt.setAttribute('aria-expanded','false');fn()}},t,sub?E('em',null,sub):null);
 menu.append(item('All '+UNIT().toLowerCase()+'s',null,()=>openPanel('report',null)),...ds.map(s=>{const a=acc(s);return item(lbl(s),a.p+'%',()=>openPanel('report',[s]))}));
 bt.addEventListener('click',()=>{if(!ds.length){openPanel('report',null);return}const o=dd.classList.toggle('open');bt.setAttribute('aria-expanded',String(o))});
 dd.append(bt,menu);return dd}
function certBox(sc){
 const b=E('div',{class:'iqc-box iqc-cert'}),hd=E('div',{class:'iqc-hd'},E('span',{class:'iqc-ic',html:IC.cert}),E('b',null,'Certificate & progress report'));b.append(hd);
 if(sc==null){
  const ds=dataSets(),ok=ds.filter(s=>pass(acc(s)));
  if(ok.length)b.append(E('div',{class:'iqc-sm'},'Certificate ready for'),E('div',{class:'iqc-row iqc-gs'},ok.map(s=>E('button',{class:'iqc-g',type:'button','aria-label':'Certificate for '+lbl(s),onclick:()=>openPanel('cert',[s])},lbl(s)))));
  else b.append(E('div',{class:'iqc-sm'},'Score '+A.rule.pct+'% or more in a '+UNIT().toLowerCase()+' to unlock its certificate.'));
  b.append(ddBtn(ds));
 }else{
  const a=acc(sc),ok=pass(a);
  b.append(E('div',{class:'iqc-sm'},ok?'Certificate unlocked \u00b7 '+a.p+'%':(a?'Now '+a.p+'% \u00b7 unlocks at '+A.rule.pct+'%':'Unlocks at '+A.rule.pct+'% accuracy')));
  const row=E('div',{class:'iqc-row'});
  if(ok)row.append(E('button',{class:'iqc-g',type:'button',onclick:()=>openPanel('cert',[sc])},ico('cert'),'Get certificate'));
  const pr=E('button',{class:'iqc-b',type:'button',onclick:()=>openPanel('report',[sc])},ico('pdf'),'Progress report');pr.disabled=!a;row.append(pr);b.append(row);
 }
 return b}
function listEl(){const wk=weak(null),M=MS();
 return E('div',{class:'iqc-list'},wk.slice(0,40).map(i=>{const w=A.word(i);return w&&E('span',{class:'iqc-chipw'},w.w,E('i',null,'\u00d7'+M[i].n),E('button',{'aria-label':'Remove '+w.w,type:'button',onclick:e=>{delete M[i];save();const old=e.target.closest('.iqc-wrap'),nw=pair();if(old.classList.contains('open'))nw.classList.add('open');old.replaceWith(nw)}},'\u2715'))}))}
function pair(){const w=E('section',{class:'iqc-wrap','aria-label':'Progress report, mistake notebook and certificate'});w.append(E('div',{class:'iqc-pair iqc-slim'},lhsBox(),rhsBox()));return w}
const repage=()=>{document.querySelectorAll('.iqc-lhs').forEach(o=>o.replaceWith(lhsBox(o.dataset.s===undefined?null:[+o.dataset.s])))};
/* ---------- floating card ---------- */
let FL=null;
function floatCard(cls){
 if(FL)FL.close();
 let ov;const key=e=>{if(e.key==='Escape')close()},close=()=>{document.removeEventListener('keydown',key);if(ov)ov.remove();ov=null;if(FL===api)FL=null};
 const body=E('div',{class:'iqc-cd '+(cls||'')});ov=E('div',{class:'iqc-fl',role:'dialog','aria-modal':'true'},E('div',{class:'iqc-fsc',onclick:close}),body);
 document.addEventListener('keydown',key);document.body.append(ov);const api={body,close};FL=api;return api}
const cdHead=(ic,t,f)=>E('div',{class:'iqc-cdh'},E('span',{class:'iqc-ic',html:IC[ic]}),E('h3',null,t),E('button',{class:'iqc-x',type:'button','aria-label':'Close',html:IC.x,onclick:f.close}));
/* ---------- left card: progress report + mistake notebook (each button does only its own job) ---------- */
function lhsBox(sc){
 const wk=weak(sc),b=E('div',{class:'iqc-box iqc-lhs'});if(sc)b.dataset.s=sc[0];
 let rp;if(sc){rp=E('button',{class:'iqc-b iqc-rp',type:'button',onclick:()=>openPanel('report',sc)},ico('cert'),E('span',null,'Progress report'));rp.disabled=!acc(sc[0])}else rp=ddBtn(dataSets());
 b.append(rp,E('button',{class:'iqc-b iqc-mb',type:'button','aria-haspopup':'dialog',onclick:()=>openMist(sc)},ico('book'),E('span',null,'Mistake notebook'),wk.length?E('i',{class:'iqc-cnt'},String(wk.length)):null));
 return b}
function openMist(sc){
 const f=floatCard('iqc-mf');let open=false;
 const draw=()=>{
  const wk=weak(sc),M=MS(),last=wk[0]!=null&&A.word(wk[0])?A.word(wk[0]).w:'';
  const retry=E('button',{class:'iqc-b p',type:'button',onclick:()=>{f.close();retryIds(wk)}},ico('retry'),'Retry'+(wk.length?' ('+wk.length+')':''));retry.disabled=!wk.length;
  const pdf=E('button',{class:'iqc-b',type:'button',onclick:()=>{f.close();openPanel('mist',null,sc)}},ico('pdf'),'PDF');pdf.disabled=!wk.length;
  const lst=E('button',{class:'iqc-b','aria-expanded':String(open),type:'button',onclick:()=>{open=!open;draw()}},'List');lst.disabled=!wk.length;
  const kids=[cdHead('book','Mistake notebook',f),
   E('div',{class:'iqc-sm'},wk.length?wk.length+' weak word'+(wk.length>1?'s':'')+(last?' \u00b7 most missed: '+last:''):'No mistakes yet. Wrong answers are collected here automatically.'),
   E('div',{class:'iqc-row'},retry,pdf,lst)];
  if(open&&wk.length)kids.push(E('div',{class:'iqc-list'},wk.slice(0,40).map(i=>{const w=A.word(i);return w&&E('span',{class:'iqc-chipw'},w.w,E('i',null,'\u00d7'+M[i].n),E('button',{'aria-label':'Remove '+w.w,type:'button',onclick:()=>{delete M[i];save();repage();if(!weak(sc).length)open=false;draw()}},'\u2715'))})));
  f.body.replaceChildren(...kids)};
 draw()}
/* ---------- right card: certificate (inside a set it opens the set certificate tool straight away) ---------- */
function rhsBox(sc){
 const b=E('div',{class:'iqc-box iqc-rhs'}),dd=E('div',{class:'iqc-dd'}),direct=sc!=null,
  bt=E('button',{class:'iqc-g iqc-gc',type:'button'},ico('cert'),E('span',null,'Get certificate'),direct?null:E('span',{html:CARET,style:'display:inline-flex'}));
 if(direct)bt.addEventListener('click',()=>openSetMastery(sc));
 else{
  bt.setAttribute('aria-haspopup','menu');bt.setAttribute('aria-expanded','false');
  const menu=E('div',{class:'iqc-menu',role:'menu','aria-label':'Get certificate'});
  const item=(ic,t,sub,fn,cls)=>E('button',{type:'button',role:'menuitem',class:cls||'',onclick:()=>{dd.classList.remove('open');bt.setAttribute('aria-expanded','false');fn()}},E('span',{class:'iqc-mi'},ico(ic),t),sub?E('em',null,sub):null);
  menu.append(item('cert','Set Mastery',null,openSetMulti),item('crown','Master Award',MR().award?'Earned':null,openMaster,'iqc-mst'));
  bt.addEventListener('click',()=>{const o=dd.classList.toggle('open');bt.setAttribute('aria-expanded',String(o))});
  dd.append(menu)}
 dd.prepend(bt);b.append(dd);return b}
/* ---------- Master award: a hidden two-hour exam over the whole book ---------- */
const MSEC=3000;
const QTX=()=>FID()==='iba-q-bank'?'meanings, Bangla, fill the gap in context, meaning in context'+(Object.values(FI().rel||{}).some(r=>(r.s||[]).concat(r.a||[]).some(e=>typeof e==='number'))?', closest words, antonyms':'')+' and more':'meanings, Bangla, fill the gap, synonyms, antonyms and more';
const MSETD={"word-smart-1":[["Marigold","Z7UBJ"],["Meghna","S4YNV"],["Leopard","QYGL6"],["Lotus","E8XXZ"],["Peacock","UW7QQ"],["Kingfisher","3MYVU"],["Dolphin","SWP3Z"],["Orchid","4SGEY"],["Neem","8EPWT"],["Tiger","M7G4X"],["Tulsi","NA29H"],["Skylark","XKX6Z"],["Doyel","A3N6V"],["Bamboo","VAC78"],["Jasmine","69YPG"],["Padma","6WTDP"],["Jamuna","A9ZBV"],["Elephant","WXDY8"],["Teesta","4J2ZK"],["Banyan","6KSE8"]],"word-smart-2":[["Tulip","8QBUX"],["Rose","67W3F"],["Karnaphuli","YR44T"],["Kushiyara","5W7PS"],["Surma","4CN73"],["Nightingale","52UU4"],["Otter","6C5YQ"],["Panther","B96BK"],["Heron","WCM8B"],["Bonsai","R79AY"],["Daisy","S2DMZ"],["Lily","BKJ2U"],["Jackfruit","VJ95Z"],["Falcon","9CSYA"],["Swallow","EW4FJ"],["Aloe","E23YJ"],["Gazelle","33JF6"],["Ganges","XY46W"],["Mango","PTU2B"],["Deer","PGP6K"]],"barrons-1100":[["Cuckoo","3PEQ8"],["Amazon","QRY68"],["Krishnachura","9S5PC"],["Cactus","F29BH"],["Tigris","9TATU"],["Shapla","YYM9B"],["Parrot","DUE7K"],["Shiuli","PXUG7"],["Fox","UYAV2"],["Danube","HFF3E"],["Lynx","EWC5L"],["Sandalwood","V8CFC"],["Sparrow","YLBQ6"],["Bokul","PK4ES"],["Hornbill","V4L5H"],["Bison","7MHMZ"],["Teak","YEG42"],["Nile","KSA5D"],["Fern","5H6JQ"],["Cheetah","2UX96"]],"gre-333":[["Mekong","5SQU7"],["Crane","EDVH4"],["Rhine","Q9CLG"],["Eagle","GRL99"],["Olive","5H6KK"],["Ivy","E57MR"],["Lavender","HMEZ5"],["Panda","K5GUP"],["Pelican","46UEM"],["Peony","S872H"],["Wolf","B95CS"],["Euphrates","JLS2K"],["Indus","SZ7Q5"],["Basil","3YPS3"],["Flamingo","S9EEZ"],["Sunflower","NSYY2"],["Giraffe","7VAHY"],["Koala","D363R"],["Hasnahena","U3N4T"],["Mint","96FH5"]],"iba-q-bank":[["Hilsa","2XQL2"],["Sundari","UT2AR"],["Rupsha","B6KKW"],["Shonalu","LSDHC"],["Chandan","5UPEZ"],["Bulbul","8JBHG"],["Mayna","KMDTW"],["Shaluk","QBM5D"],["Koel","V3KGF"],["Gojari","4B93Q"],["Shimul","BFJE7"],["Palash","35TBA"],["Hijal","7WMJE"],["Kamini","CGJ4F"],["Chameli","4GRQ5"],["Dhutura","Z746F"],["Gandhoraj","TPRT2"],["Sarus","W2U6F"],["Pangolin","PLPBQ"],["Gharial","M8RER"]],"magoosh-1000":[["Cardamom", "NASDU"], ["Osprey", "RZVSP"], ["Lychee", "YJ2VG"], ["Beaver", "TZ9P3"], ["Cypress", "X75DH"], ["Meadowlark", "W9EK5"], ["Mongoose", "M92S8"], ["Hibiscus", "FA7YW"], ["Narwhal", "TE7TU"], ["Sequoia", "46NNG"], ["Pomelo", "662W2"], ["Ibis", "8T8Z7"], ["Tamarind", "W7BCZ"], ["Dahlia", "8KXQP"], ["Alder", "87ZZR"], ["Wren", "8ZZXE"], ["Starling", "B2DF7"], ["Jacaranda", "Y6A4C"], ["Bobcat", "BVNM2"], ["Camellia", "NQRC4"]],"manhattan-500":[["Wisteria","77S2P"],["Zinnia","GXFBN"],["Heliotrope","XQ3UD"],["Magnolia","EW6VZ"],["Cormorant","J9HNZ"],["Pelargonium","LZZX6"],["Oleander","MFAK7"],["Kestrel","9M863"],["Lapwing","M6TTD"],["Gentian","8YTXY"],["Foxglove","DGYS7"],["Marmot","MX4CZ"],["Narcissus","TBCBB"],["Primrose","BM3E8"],["Sparrowhawk","RRT2U"],["Dragonfly","87M9A"],["Chrysanthemum","AKF8H"],["Begonia","XX4KU"],["Hummingbird","ZA38N"],["Aster","DCAXZ"]],"barrons-800":[["Kadamba","9D86W"],["Tamal","C9PPD"],["Bakul","KY5MY"],["Madhabi","VWYCL"],["Rajanigandha","L7QGA"],["Fishtail","MQKKE"],["Monal","RT5WU"],["Jacana","SA845"],["Teal","4KBCV"],["Egret","3X563"],["Pintail","E8BZX"],["Kingcobra","UZ9PC"],["Rohu","9V6CE"],["Koi","2FBL5"],["Pangas","9DUC9"],["Shoal","RHTFZ"],["Sambar","Q4BYV"],["Chital","AETW7"],["Clouded","4A5J8"],["Hoolock","MTH2C"]]};
['Shapla','Shimul','Kadam','Palash','Sundarban','Surma','Karnaphuli','Ilish','Shalik','Mango','Jackfruit','Sajek','Kuakata','Bakul','Gandharaj','Koel','Deer','Falcon','Cedar','Coral'].forEach((n,i)=>Object.keys(MSETD).forEach((f,j)=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',R=(i+1)*7919+(j+1)*104729;let c='';for(let k=0;k<5;k++)c+=A[(R*(k+3)*31+k*k*17)%A.length];MSETD[f].push([n,c])}));
Object.keys(MSETD).forEach((f,j)=>{const L=MSETD[f],B=L.map(x=>x[0]),seen=new Set(L.map(x=>x[1])),R=(a=>()=>(a=(a*48271)%2147483647))(1000+j),A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';for(let i=0;L.length<100;i++){let c;do{c='';for(let k=0;k<5;k++)c+=A[R()%A.length]}while(seen.has(c));seen.add(c);L.push([B[i%B.length]+' '+(2+Math.floor(i/B.length)),c])}});
const MSETF=()=>MSETD[FID()]||MSETD['word-smart-1'];
window.__IQAWARDS=()=>{const o=[];Object.entries(D.sms||{}).forEach(([f,a])=>Object.entries(a).forEach(([k,v])=>{if(v&&v.award)o.push({f,set:+k,pct:v.award.pct,t:v.award.t})}));Object.entries(D.mst||{}).forEach(([f,v])=>{if(v&&v.award)o.push({f,set:null,pct:v.award.pct,t:v.award.t})});return o.sort((a,b)=>b.t-a.t)};
const MR=()=>{const m=D.mst||(D.mst={});return m[FID()]||(m[FID()]={used:[],tries:[],award:null})};
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mSeed=()=>{let h=2166136261;(FID()+'|master'+(MR().round||'')+(MRD||'')).split('').forEach(c=>{h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0});return h};
/* the words of the active folder only (Barron's: its weeks) */
function mGroups(){if(isB()){const B=bqData();return Array.from({length:BD.length},(_,k)=>{const a=[];for(let i=k*SZ;i<k*SZ+SZ;i++)if(B.W[i])a.push(i);return a})}return Array.from({length:NS()},(_,k)=>setWords(k).map(w=>w.i))}
const MPN=100,MPX=20,MPC={};
let MRD=0,SRD=0;
window.iqPairOk=(function(){const X=new Set(["abject>hapless~while most people would quickly recover from a stu", "adroit>consummate~she was a master networker adroit at shifting conv", "advocate>pleader~the general was sure to advocate that we give the ", "amnesty>reprisal~the government offered a six month amnesty to undo", "antecedent>precursor~as i remember she said my uncle is taking my fathe", "austere>ascetic~i saw an austere expression on her face", "austere>ascetic~the smiths house was austere there was no furnitur", "caustic>acerbic~never use caustic household chemicals to clean you", "caustic>acerbic~the caustic detergent ate right through henry s la", "chronic>inveterate~chronic budgetary issues have resulted in roads ri", "chronic>inveterate~dj s chronic back pains often kept her from soccer", "chronic>inveterate~the doctor told him his condition was chronic and ", "coerce>allow~the elusive fugitive was coerced by his attorney i", "cursory>facile~even a cursory examination by the border patrol re", "discern>discriminate~when we could discern the city lights we knew we w", "disinterested>equitable~i hope this will excuse me from the charge of bein", "distinguish>discriminate~lou s uneventful career as a dogcatcher was not di", "engender>instigate~smiles engender smiles", "exalt>laud~diamante felt exalted when he woke up to discover ", "exalt>tout~cleaning out a septic tank is not an exalted task", "gravity>sobriety~the newsanchor s nervous giggling was entirely ina", "hermetic>impervious~the president led a hermetic existence in the whit", "incessant>perennial~the noise from the city street was incessant there", "incorrigible>intractable~the ever cheerful annie is an incorrigible optimis", "infer>extrapolate~she hadn t heard the score but the silence in the ", "integrate>coalesce~marisol s school offered an integrated history and", "legacy>bequest~to be a legacy at a college sorority is to be the ", "malleable>docile~gold is malleable and does not fracture as it is t", "manifest>palpable~lee has been sick for a very long time but it was ", "manifest>patent~rebecca manifested alarm when we told her that the", "obscure>abstruse~even the most famous of actors was once an obscure", "obscure>abstruse~some contemporary poets apparently believe that th", "obscure>opaque~space telescopes are making our obscure planets ev", "obscure>opaque~the comedy nightclub was filled with obscure comed", "partisan>adherent~i wish they made these things able to withstand th", "partisan>proponent~the audience was very partisan and refused to list", "perennial>incessant~mr lorenzo is a perennial favorite of students at ", "perennial>incessant~this variety of oregano is perennial", "perennial>unremitting~see you in september is a perennial summertime hit", "perennial>unremitting~the food menu changes daily but the macadamia nut ", "profuse>replete~my teacher said i had done a good job but his prai", "purported>ostensible~the heiress is purported to have been kidnapped by", "reprimand>criticism~when ed arrived late he knew that the grocer would", "retort>repartee~he refused to retort to the rash question about hi", "stipulate>arrange~we repudiated the contract because it did not stip", "surmise>opinion~edna had surmised that she would be charged a nomi", "tout>exalt~people were touting tickets outside the stadium", "tout>laud~there were hundreds of taxis at the airport all to", "transient>peripatetic~the child s smile was transient it disappeared as ", "wanton>gratuitous~a hedonist lives a wanton life in the relentless u"]),B=new Set('accost>hook acrimonious>pernicious advocate>pleader affluent>bayou affluent>confluent affluent>effluent aloof>upstage amnesty>assessment anomaly>likeness antipathy>inclination antipathy>loathsome antipathy>loveliness antithesis>same apathy>indifferent arbiter>nonchalance arbitrary>desultory attest>conceal aversion>care avid>mercenary begrudge>covet belligerent>disagreement belligerent>discord bulwark>achilles\'_heel chagrin>discourage clique>congregation cognizant>apprehensive cognizant>sentient complicity>refusal concomitant>unrelated condescend>bend condescend>comply condescend>degrade condescend>descend condescend>patronize connoisseur>virtuoso construe>complicate construe>obscure consummate>dextrous countenance>admit countenance>agitation countenance>alarm countenance>discomposure countenance>nervousness countenance>profile criterion>haphazard criterion>precedent criterion>subjective culminate>collapses culminate>pinnacle culminate>tumble debilitate>enervate deem>regards demur>aboveboard demur>forthright demur>honest demur>nondeceptive denote>conceal despondent>lugubrious dextrous>consummate discrete>contiguous disseminate>garner distinguish>discern docile>obdurate dormant>static ebullient>abject ebullient>wistful effigy>lampoon effigy>shrine effigy>tribute elicit>badger elicit>cover elicit>deduce emigrate>expatriate eminent>preeminent emissary>receiver equanimity>choleric exhort>brake expatriate>emigrate expatriate>relegate expatriate>transport explicit>recondite expunge>bear flagrant>covert galvanize>confront galvanize>stun genocide>protection genocide>reassurance genocide>sustenance genre>brand genre>disparate genre>diversity genre>heterogeneous hapless>abject harbinger>antecedent harbinger>vestige heinous>abomination hyperbole>metaphor impervious>hermetic impunity>imprisonment inadvertent>negligent incipient>moribund incumbent>relinquishment indigenous>expatriate indigent>impoverish indolent>lethargy indolent>sloth inert>phlegmatic ingenuous>ironic ingratiate>control ingratiate>keep_in_line inherent>native_indispensable innocuous>insidious intractable>incorrigible inveterate>debutante inveterate>expert inveterate>gauche juxtapose>nonadjacent juxtapose>perpend laconic>extended lampoon>honesty lampoon>rage lampoon>truth largess>parsimonious loath>avid lucid>recondite maudlin>austere mendacious>veracity metamorphosis>vicissitude milieu>null mollify>compose moribund>affected moribund>incipient munificent>parsimonious myriad>heap myriad>scruple myriad>volume noisome>congenial nostalgia>wistful nuance>null nuance>subtle nuance>vary nullify>ratify obscure>clear obsequious>abject obsequious>complacent obtuse>erudite odious>abomination ostensible>imitative ostensible>profound ostensible>though_genuine parable>gossip parable>rumour paradox>corroboration paragon>awful paragon>bad parsimonious>largess penitent>contrite pensive>distracting postulate>tenet precipitate>discharge precocious>underdeveloped prevail>capitulate profligate>lewd profound>facile proponent>partisan quandary>snap rampant>teem redress>adjust redress>atone redress>deprivation redress>deregulate redress>disorganize redress>equalize redress>forfeiture redress>mismanage redress>regulate relinquish>usurp replete>profuse reprimand>citation repugnant>revulsion reticent>phlegmatic revere>blasphemy rife>sluggish rife>unaccepted rife>unload ruminate>mediate ruminate>nibble sedentary>activated segregate>assimilate spate>careful spate>cautious stagnation>vicissitude staunch>generous stymie>preempt subjugate>victory subtle>flagrant supplication>coerce supplication>wrest surmise>measurement surmise>null temperate>abstinent transient>itinerant unconscionable>devilish vacillate>change veneer>interior vestige>null vestige>tincture vicissitude>metamorphosis vitiate>perverse volition>compulsion voracious>apathetic wistful>nonchalant'.split(' '));return function(w,a,x){if(!w||!a)return false;const k=String(w.w).toLowerCase(),v=String(a.w).toLowerCase();if(B.has((k+'>'+v).replace(/ /g,'_')))return false;if(w.t&&a.t&&w.t!==a.t)return false;if(!x)return true;const t=' '+x.s.map(g=>g[1]).join('').toLowerCase().replace(/[^a-z]+/g,' ')+' ';if(X.has((k+'>'+v).replace(/ /g,'_')+'~'+t.trim().slice(0,50)))return false;return !t.includes(' '+v+' ')}})();
function mPapers(){const id=FID()+'|'+(MR().round|0);if(MPC[id])return MPC[id];let all=[];for(MRD=0;MRD<12&&all.length<MSETF().length;MRD++){delete MPC[id];all=all.concat(mDeal())}MRD=0;return MPC[id]=all.slice(0,MSETF().length)}
function mDeal(){const id=FID()+'|'+(MR().round|0);if(MPC[id])return MPC[id];
 const B=isB()?bqData():{W,REL},Wd=B.W,Rd=B.REL,R=rng(mSeed()),pool={},
  sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
  rn=(i,k)=>[...new Set(((Rd[i]||{})[k]||[]).filter(x=>typeof x==='number'&&x!==i&&Wd[x]))],
  add=o=>(pool[o.t]||(pool[o.t]=[])).push(o);
 /* every distinct question of this folder only: one item per word and question form (and per sentence / synonym / antonym) */
 mGroups().flat().forEach(i=>{const w=Wd[i];if(!w)return;
  (w.x||[]).forEach((x,e)=>{if(x.n>0&&!x.l&&x.s.filter(g=>g[0]==='h').length===1){if(iqForm.use(x,w))add({w:i,t:'gap',e});add({w:i,t:'sm',e});const S1=rn(i,'s'),A1=rn(i,'a');if(S1.length&&iqPairOk(w,Wd[S1[e%S1.length]],x))add({w:i,t:'rep',e,a:S1[e%S1.length]});if(A1.length&&iqPairOk(w,Wd[A1[e%A1.length]],x))add({w:i,t:'opp',e,a:A1[e%A1.length]})}});
  if(w.d){add({w:i,t:'mean'});add({w:i,t:'dw'})}
  if(w.b){add({w:i,t:'bw'});add({w:i,t:'wb'})}
  
  rn(i,'s').filter(a=>iqPairOk(w,Wd[a])).forEach(a=>add({w:i,t:'syn',a}));rn(i,'a').filter(a=>iqPairOk(w,Wd[a])).forEach(a=>add({w:i,t:'ant',a}))});
 const N=Math.max(8,Math.min(MSETF().length,Math.floor(Object.values(pool).reduce((a,p)=>a+p.length,0)/(MPN*1.15))));
 /* the questions of a paper are split evenly over the question forms */
 const T=Object.keys(pool).sort(),k={},cap={};let tot=0;
 T.forEach(t=>{k[t]=0;cap[t]=Math.floor(pool[t].length/N)});
 while(tot<MPN){const c=T.filter(t=>k[t]<cap[t]);if(!c.length)break;const m=Math.min(...c.map(t=>k[t])),p=c.filter(t=>k[t]===m);k[p[Math.floor(R()*p.length)]]++;tot++}
 /* choose the questions, spreading them over as many different words as possible */
 const used={},chosen=[];
 T.forEach(t=>{sh(pool[t]).sort((a,b)=>(used[a.w]||0)-(used[b.w]||0)).slice(0,k[t]*N).forEach(o=>{used[o.w]=(used[o.w]||0)+1;chosen.push(o)})});
 /* deal them out: every question goes to exactly one paper, and a word appears at most once in a paper where possible */
 const P=Array.from({length:N},()=>[]),has=P.map(()=>new Set()),room=P.map(()=>Object.assign({},k)),left=P.map(()=>tot),byW={};
 chosen.forEach(o=>(byW[o.w]||(byW[o.w]=[])).push(o));
 sh(Object.keys(byW)).sort((a,b)=>byW[b].length-byW[a].length).forEach(wi=>byW[wi].forEach(o=>{
  let c=P.map((_,p)=>p).filter(p=>room[p][o.t]>0&&!has[p].has(o.w));
  if(!c.length)c=P.map((_,p)=>p).filter(p=>room[p][o.t]>0);
  const best=Math.max(...c.map(p=>left[p]));c=c.filter(p=>left[p]===best);const p=c[Math.floor(R()*c.length)];
  P[p].push(o);has[p].add(o.w);room[p][o.t]--;left[p]--}));
 /* 20 extra questions per paper, taken from the hidden set-mastery papers of this folder; the 100 questions above are never touched */
 const XR=rng(mSeed()^0x7f4a7c15),NSx=mGroups().length,kOf=o=>o.t+'|'+o.w+'|'+(o.e==null?'':o.e)+'|'+(o.a==null?'':o.a),usedX=new Set();
 P.forEach(pp=>{const have=new Set(pp.map(kOf)),hw=new Set(pp.map(o=>o.w)),add=[];
  for(let n=0;n<6000&&add.length<MPX;n++){
   const sp=sPapers(Math.floor(XR()*NSx));if(!sp.length)continue;
   const pa=sp[Math.floor(XR()*sp.length)];if(!pa.length)continue;
   const o=pa[Math.floor(XR()*pa.length)],kk=kOf(o);
   if(have.has(kk))continue;
   if(n<2000&&(hw.has(o.w)||usedX.has(kk)))continue;
   if(n<4000&&hw.has(o.w))continue;
   have.add(kk);hw.add(o.w);usedX.add(kk);add.push(o)}
  add.forEach(o=>pp.push(o))});
 return MPC[id]=P}
const mWordsN=()=>mGroups().flat().length;
function mQ(it){const w=W[it.w],t=it.t,m=MQT[t],q={wid:w.i,type:t,limit:MSEC,hintAt:5,sel:null,spent:0,hint:false,timedOut:false};
 if(t==='syn'||t==='ant'){const a=W[it.a];q.ans=a.i;q.opts=shuffle([a].concat(exDistract(w,a,4,t==='ant'))).map(x=>x.i);return q}
 q.ans=w.i;
 if(t==='gap'){q.ex=it.e;q.opts=shuffle([w].concat(distractors(w,4,true))).map(x=>x.i);return q}
 if(!m){q.opts=shuffle([w].concat(distractors(w,3,true))).map(x=>x.i);return q}
 if(m.s==='m')q.ex=it.e;
 if(t==='rep'||t==='opp'){const a=W[it.a];q.ans=a.i;q.opts=shuffle([a].concat(exDistract(w,a,4,t==='opp').filter(x=>x.i!==w.i&&x.i!==a.i))).map(x=>x.i);return q}
 const k=m.o,n=k==='w'?4:3,diff=x=>k==='b'?x.b&&x.b!==w.b:k==='d'?x.d&&x.d!==w.d:true;
 let ds=distractors(w,n+6,true).filter(diff).slice(0,n);
 if(ds.length<n)ds=ds.concat(shuffle(W.filter(x=>x&&x.i!==w.i&&diff(x)&&!ds.includes(x))).slice(0,n-ds.length));
 q.opts=shuffle([w].concat(ds)).map(x=>x.i);return q}
window.iqMissStart=function(){const L=iqMiss();if(!L.length)return;const f=L[0].f;if(f!==CUR)useFolder(f);
 const qs=[];L.filter(o=>o.f===f).slice(0,10).forEach(o=>{try{const q=mQ(o);q.limit=60;qs.push(q)}catch(e){console.warn(e)}});if(!qs.length)return;
 mBegin(qs,0);go('exam')};
const mname=()=>FI().name.replace(/\s+words you need to know$/i,'');
function mPick(code){const R=MR(),P=mPapers();code=String(code||'').trim().toLowerCase();let k=-1;
 if(code){k=MSETF().findIndex(s=>s[1].toLowerCase()===code);if(k<0||k>=P.length)return{err:'No exam paper has the code “'+code+'”.'}}
 else{let free=P.map((_,i)=>i).filter(i=>!R.used.includes(i));if(!free.length){R.used=[];R.round=(R.round|0)+1;return mPick('')}k=free[Math.floor(Math.random()*free.length)]}
 return{k,ids:P[k]}}
const mPersist=()=>{try{if(EX&&EX.master&&!EX.done){D.run={fid:EX.master.fid,m:EX.master,qs:EX.qs,pos:EX.pos};save()}}catch(e){}};
const mCfg=()=>Object.assign({},exCfg(),{sets:Array.from({length:NS()},(_,i)=>i),pace:'fast',types:{gap:true,mean:true,syn:true,ant:true}});
function mBegin(qs,pos,m){clearInterval(EX_ID);EX={cfg:mCfg(),qs,pos,done:false,refs:{},onlyWrong:false,last:Date.now(),qStart:Date.now(),master:m,vf:exVfOn()};EX_ID=setInterval(exTick,100)}
function mStart(code,pre){
 const r=pre||mPick(code);if(r.err){toast(r.err);return false}
 if(isB())bqEnter();
 try{const qs=sSpread(shuffle(r.ids)).map(mQ);
  const R=MR(),nu=[];if(!R.used.includes(r.k)){R.used.push(r.k);nu.push(['M',r.k])}
  mBegin(qs,0,{k:r.k,name:MSETF()[r.k][0],code:MSETF()[r.k][1],end:Date.now()+MSEC*1000,fid:FID(),nu});mPersist();go('exam')}
 finally{if(S.screen!=='exam')bqLeave()}
 return true}
const mSaved=s=>{const r=D.run;return r&&r.fid===FID()&&r.m&&r.qs&&r.qs.length&&(s==='multi'?!!r.m.sets:s==null?r.m.set==null&&!r.m.sets:r.m.set===s)?r:null};
function mResume(s){const r=mSaved(s);if(!r)return;if(isB())bqEnter();mBegin(r.qs,Math.min(r.pos|0,r.qs.length-1),r.m);try{if(r.m.end<=Date.now()){exQuitNow();return}go('exam')}finally{if(S.screen!=='exam'&&S.screen!=='examres')bqLeave()}}
const clock=s=>{s=Math.max(0,Math.ceil(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
function mJudge(){const N=EX.qs.length,right=EX.qs.filter(q=>q.sel===q.ans).length,hints=EX.qs.filter(q=>q.hint).length,thr=hints?90:80,pct=100*right/N,ok=pct>=thr,ms=EX.master.sets,R=ms?null:EX.master.set!=null?SR(EX.master.set):MR();
 const r={t:Date.now(),set:EX.master.set,sets:EX.master.sets,k:EX.master.k,name:EX.master.name,code:EX.master.code,right,n:N,hints,thr,pct:Math.round(pct*10)/10,ok,tt:(ms||EX.master.set!=null)?undefined:Math.max(0,Math.min(MSEC,Math.round((Date.now()-(EX.master.end-MSEC*1000))/1000)))};
 EX.mres=r;(ms?ms.map(x=>SR(x)):[R]).forEach(R=>{R.tries.unshift(r);R.tries.length=Math.min(R.tries.length,20);if(ok&&(!R.award||r.pct>R.award.pct))R.award=Object.assign({},r)});D.run=null;save()}
/* a sample of the Master certificate, shown until the award is earned, so it is clear what is being worked towards */
function mDemo(){const pv=E('div',{class:'iqc-pv'}),box=E('div',{class:'iqc-demo'},E('div',{class:'iqc-demo-t'},'This is the certificate you will earn'),pv,E('div',{class:'iqc-sm',style:'text-align:center'},'Sample · yours will carry your own name, score and date.'));
 pv.style.setProperty('--ar',841.89/595.28);
 (async()=>{try{await fontsReady();const d={name:WN()||'Your Name Here',inst:WI()||'',fname:mname(),sets:NS(),words:mWordsN(),unit:UNIT(),rec:{t:Date.now(),pct:96,n:MPN+MPX,right:115,name:'Sample',code:'XXXXX'},id:'IQM-SAMPLE',demo:true};pv.replaceChildren(draw('master',d,0,1.5))}catch(e){box.remove()}})();
 return box}
/* Start master exam: a short generating popup, then a popup that reveals the set name and code, then the exam */
function mLaunch(code,f0,sk){
 const r=Array.isArray(sk)?mPickMulti(sk):sk==null?mPick(code):sPick(sk,code);if(r.err){toast(r.err);return}
 f0.close();
 const f=floatCard('iqc-ms'),dur=3000+Math.random()*1000,t0=performance.now(),
  ring=E('div',{class:'iqc-mgr',html:'<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="iqmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecd089"/><stop offset="1" stop-color="#b08a3e"/></linearGradient></defs><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(176,138,62,.22)" stroke-width="7"/><circle class="arc" cx="50" cy="50" r="42" fill="none" stroke="url(#iqmg)" stroke-width="7" stroke-linecap="round" stroke-dasharray="263.9" stroke-dashoffset="263.9" transform="rotate(-90 50 50)"/><circle class="orb" cx="50" cy="50" r="48" fill="none" stroke="#c9a24a" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="26 276"/></svg><b>0%</b>'}),
  arc=ring.querySelector('.arc'),pc=ring.querySelector('b');
 f.body.replaceChildren(E('div',{class:'iqc-mg',role:'status','aria-live':'polite'},E('span',{class:'iqc-mgi',html:IC.crown}),E('h3',null,'Generating your unique exam set'),ring,E('div',{class:'iqc-sm'},'Preparing your questions…')));
 const reveal=()=>{
  if(FL!==f)return;
  const g=floatCard('iqc-ms');
  g.body.replaceChildren(cdHead('crown','Your exam set is ready',g),
   E('p',{class:'iqc-mgt'},'Your unique set is ',E('b',null,'“'+(r.name||MSETF()[r.k][0])+'”'),' and your unique set code is ',E('b',null,'“'+(r.code||MSETF()[r.k][1])+'”'),'.'),
   E('button',{class:'iqc-b p iqc-big',type:'button',onclick:()=>{if(sk==null?mStart('',r):sStart(r))g.close()}},ico('cert'),'Start exam'));
 };
 const tick=now=>{
  if(FL!==f)return;
  const x=Math.min(1,(now-t0)/dur),e=x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
  arc.style.strokeDashoffset=String(263.9*(1-e));pc.textContent=Math.round(e*100)+'%';
  if(x<1)requestAnimationFrame(tick);else setTimeout(reveal,450);
 };
 requestAnimationFrame(tick);
}
function openMaster(){
 const f=floatCard('iqc-ms'),R=MR(),P=mPapers(),lo=Math.min(...P.map(a=>a.length)),hi=Math.max(...P.map(a=>a.length)),nm=mname(),sv=mSaved();
 const kids=[cdHead('crown','Master of “'+nm+'”',f),
  E('ul',{class:'iqc-rules'},
   E('li',null,'Master examination · you have to face '+(lo===hi?lo:lo+'–'+hi)+' multiple-choice questions drawn from all '+NS()+' '+UNIT().toLowerCase()+'s of '+nm+', which may take around 1 hour 20 minutes.'),
   E('li',null,'You receive a random unique set for the exam, and that set will not repeat for you.'),
   E('li',null,'A hint bulb appears 5 seconds after each question appears.'),
   E('li',null,'Pass mark: 80% without any hint, or 90% if you open any hint.')),
  E('div',{class:'iqc-stat'+(R.award?' ok':'')},R.award?'★ Awarded · '+R.award.pct+'% · '+dateTxt(R.award.t):(R.tries[0]?'Last attempt: '+R.tries[0].pct+'% (needed '+R.tries[0].thr+'%). Try again with another paper.':'Not earned yet. Pass the master exam to unlock the certificate.'))];
 if(!R.award)kids.splice(2,0,mDemo());
 if(R.award)kids.push(E('div',{class:'iqc-row'},E('button',{class:'iqc-g iqc-gold',type:'button',onclick:()=>{f.close();openPanel('master',null,null,{fmt:'pdf'})}},ico('pdf'),'Save PDF'),E('button',{class:'iqc-g iqc-gold',type:'button',onclick:()=>{f.close();openPanel('master',null,null,{fmt:'photo'})}},ico('img'),'Save photo')));
 if(sv){kids.push(E('button',{class:'iqc-b p iqc-big',type:'button',onclick:()=>{f.close();mResume()}},ico('retry'),'Resume exam · '+clock((sv.m.end-Date.now())/1000)+' left'))}
 else kids.push(exStyleSeg(),E('button',{class:'iqc-b p iqc-big',type:'button',onclick:()=>mLaunch('',f)},ico('cert'),'Start master exam'),E('div',{class:'iqc-sm',style:'text-align:center'},'The exam starts at once and the clock keeps running.'));
 f.body.replaceChildren(...kids)}
function masterBanner(){
 if(EX&&EX.bypass&&!EX.master&&bpOk())return E('section',{class:'iqc-res ok'},E('h2',null,'\u2605 Admin bypass \u2014 certificate unlocked'),E('p',null,'All questions were bypassed at once. Score set to '+EX.bp.x.p+'%. Nothing was saved to scores, answers or statistics.'),
  E('div',{class:'iqc-row'},E('button',{class:'iqc-g iqc-gold iqc-big',type:'button',onclick:()=>openPanel('cert',EX.cfg.sets.slice(),null,Object.assign({fmt:'pdf'},bpo()))},ico('cert'),'Get your '+setsTxt(EX.cfg.sets)+' certificate')));
 if(!EX||!EX.master||!EX.mres)return null;const r=EX.mres;if(r.bypass&&!bpOk())return null;
 const ms=EX.master.sets,sk=EX.master.set,sl=ms?setsTxt(ms):sk!=null?lbl(sk):null,k=[E('h2',null,sl!=null?(r.ok?'★ '+sl+' mastery — '+(r.bypass?'unlocked by admin bypass':'passed'):sl+' mastery exam not passed this time'):r.ok?'★ Master of “'+mname()+'” — '+(r.bypass?'unlocked by admin bypass':'awarded'):'Master exam not passed this time'),
  E('p',null,r.bypass?'Admin bypass · all questions were bypassed at once. Nothing was saved to scores, answers or statistics.':r.right+' of '+r.n+' correct · '+r.pct+'% · paper “'+r.name+'” (code '+r.code+')'),
  E('p',null,r.bypass?'Paper “'+r.name+'” (code '+r.code+') · score set to '+r.pct+'%':(r.hints?r.hints+' hint'+(r.hints>1?'s':'')+' used, so 90% was needed':'No hint used, so 80% was needed')+(r.ok?' — you passed.':' — you scored '+r.pct+'%.'))];
 if(r.ok)k.push(E('div',{class:'iqc-row'},E('button',{class:'iqc-g iqc-gold iqc-big',type:'button',onclick:()=>sl!=null?openPanel('cert',ms?ms.slice():[sk],null,Object.assign({fmt:'pdf'},bpo())):openPanel('master',null,null,Object.assign({fmt:'pdf'},bpo()))},ico(sl!=null?'cert':'crown'),sl!=null?'Get your '+sl+' certificate':'Get your Master certificate')));
 return E('section',{class:'iqc-res '+(r.ok?'ok':'no')},k)}
/* third row of the exam result page: certificate (locked unless THIS exam was a passed mastery exam) and a fresh mastery exam */
function resRow(){
 const m=EX&&EX.master,r=EX&&EX.mres,bo=bpOk(),ok=bo||!!(m&&r&&r.ok&&!r.bypass),ms=m&&m.sets,sk=m&&m.set,sl=ms?setsTxt(ms):sk!=null?lbl(sk):(bo&&!m?setsTxt(EX.cfg.sets):null),
  LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.2" fill="currentColor" fill-opacity=".18"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  cert=E('button',{class:'btn exgold'+(ok?'':' locked'),type:'button','aria-disabled':String(!ok),onclick:()=>{
   if(!ok){toast('Certificate locked. Only a new set mastery exam, passed, unlocks it.');return}
   sl!=null?openPanel('cert',ms?ms.slice():sk!=null?[sk]:EX.cfg.sets.slice(),null,Object.assign({fmt:'pdf'},bpo())):openPanel('master',null,null,Object.assign({fmt:'pdf'},bpo()))}},
   ico('cert'),E('span',null,'Certificate'),ok?null:E('i',{class:'exlk',html:LOCK,'aria-label':'Locked',role:'img'})),
  again=E('button',{class:'btn',type:'button',onclick:()=>{
   const nf={close(){}};
   if(ms)mLaunch('',nf,ms.slice());else if(sk!=null)mLaunch('',nf,sk);else if(m)mLaunch('',nf);else openSetMulti()}},ico('crown'),E('span',null,'Retake another set mastery exam'));
 return E('div',{class:'exbr3'},E('div',{class:'exbr'},cert,again),
  E('p',{class:'exlknote'+(ok?' ok':'')},ok?(bo?'Admin bypass. This certificate is unlocked for your admin session only; nothing was saved to learner records.':'Passed. Your certificate is unlocked.'):'The certificate stays locked. \u201cRetake these words\u201d will not unlock it; only passing a new set\u2019s mastery exam awards it.'))}
/* ---------- Set mastery exam: 30 questions from a hidden paper of the set, same flow as the Master award ---------- */
const SSEC=1200,SPN=40,SPC={},SMC={};
const SR=k=>{const a=D.sms||(D.sms={}),f=a[FID()]||(a[FID()]={});return f[k]||(f[k]={used:[],tries:[],award:null})};
const sAward=k=>{const f=(D.sms||{})[FID()],r=f&&f[k];return r&&r.award||null};
/* ---------- lock: the first FREE_N sets (weeks) of every folder are open; each next one opens when the set before it has its set mastery award ---------- */
const FREE_N=7,LKSVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const awardOf=(fi,k)=>{const f=(D.sms||{})[(FOLDERS[fi]||{}).id],r=f&&f[k];return !!(r&&r.award)};
const lockedSet=(fi,k)=>{if(window.IQADM&&IQADM.unlocked())return false;k=+k;if(k>=FREE_N&&window.IQADM&&IQADM.devOpen&&IQADM.devOpen((FOLDERS[fi]||{}).id,k))return false;return k>=FREE_N&&!awardOf(fi,k-1)};
function lockPop(fi,k){
 const f=floatCard('iqc-ms'),B=!!(FOLDERS[fi]||{}).custom,u=B?'week':'set',pk=(()=>{let j=FREE_N-1;while(j<k-1&&awardOf(fi,j))j++;return j})();
 f.body.replaceChildren(cdHead('cert',bsl(B,k+1)+' is locked',f),
  E('div',{class:'iqc-mg'},E('span',{class:'iqc-mgi',html:LKSVG}),
   E('p',{class:'iqc-mgt'},pk===k-1?'You have to earn set mastery score in the previous '+u+' to unlock this '+u+'.':'You have to earn set mastery score in the previous '+u+'s, starting with '+bsl(B,pk+1)+', to unlock this '+u+'.'),
   E('p',{class:'iqc-mgt'},E('b',null,'Ready for set mastery exam?'))),
  E('button',{class:'iqc-b p iqc-big',type:'button',onclick:()=>{
   if(CUR!==fi)useFolder(fi);
   const sv=mSaved(pk);if(sv){f.close();mResume(pk);return}
   mLaunch('',f,pk)}},ico('cert'),'Start exam'),
  E('div',{class:'iqc-sm',style:'text-align:center'},'Pass the '+bsl(B,pk+1)+' mastery exam to unlock '+bsl(B,pk+2)+'.'))}
const examSets=()=>Array.from({length:NS()},(_,s)=>s).filter(s=>sAward(s));
const eAgg=ss=>{let c=0,n=0;ss.forEach(s=>{const a=sAward(s);if(a){c+=a.right;n+=a.n}});return{c,n,p:n?Math.round(100*c/n):0}};
const sSeed=k=>{let h=2166136261;(FID()+'|set|'+k+(SR(k).round||'')+(SRD||'')).split('').forEach(c=>{h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0});return h};
const sNameBank=()=>{const a=[];Object.keys(MSETD).forEach(f=>MSETD[f].forEach(x=>{if(!a.includes(x[0]))a.push(x[0])}));return a};
/* deal the questions of one set into N hidden papers: every question goes to exactly one paper, spread evenly over the question forms */
function dealer(pool,N,PN,R){
 const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
  T=Object.keys(pool).sort(),k={},cap={};let tot=0;
 T.forEach(t=>{k[t]=0;cap[t]=Math.floor(pool[t].length/N)});
 while(tot<PN){const c=T.filter(t=>k[t]<cap[t]);if(!c.length)break;const m=Math.min(...c.map(t=>k[t])),p=c.filter(t=>k[t]===m);k[p[Math.floor(R()*p.length)]]++;tot++}
 const used={},chosen=[];
 T.forEach(t=>{sh(pool[t]).sort((a,b)=>(used[a.w]||0)-(used[b.w]||0)).slice(0,k[t]*N).forEach(o=>{used[o.w]=(used[o.w]||0)+1;chosen.push(o)})});
 const P=Array.from({length:N},()=>[]),has=P.map(()=>new Set()),room=P.map(()=>Object.assign({},k)),left=P.map(()=>tot),byW={};
 chosen.forEach(o=>(byW[o.w]||(byW[o.w]=[])).push(o));
 sh(Object.keys(byW)).sort((a,b)=>byW[b].length-byW[a].length).forEach(wi=>byW[wi].forEach(o=>{
  let c=P.map((_,p)=>p).filter(p=>room[p][o.t]>0&&!has[p].has(o.w));
  if(!c.length)c=P.map((_,p)=>p).filter(p=>room[p][o.t]>0);
  const best=Math.max(...c.map(p=>left[p]));c=c.filter(p=>left[p]===best);const p=c[Math.floor(R()*c.length)];
  P[p].push(o);has[p].add(o.w);room[p][o.t]--;left[p]--}));
 return P}
/* the words of this set only; 6 to 10 hidden papers of 30 questions (as many as the set's questions allow) */
function sPapers(k){const id=FID()+'|'+k+'|'+(SR(k).round|0);if(SPC[id])return SPC[id];let all=[],cap=40;for(SRD=0;SRD<150&&all.length<cap;SRD++){delete SPC[id];const d=sDeal(k).filter(p=>p.length);if(!d.length)break;all=all.concat(d);if(!SRD){const L=SPL[id];if(L)cap=Math.max(40,Math.min(150,Math.floor([].concat(...Object.values(L)).length/2.5)))}}SRD=0;return SPC[id]=all.slice(0,cap).map((p,i)=>sWordFirst(k,p,i))}
const SPL={};
function sWordFirst(k,p,n){const pool=SPL[FID()+'|'+k+'|'+(SR(k).round|0)];if(!pool)return p;const all=[].concat(...Object.values(pool)),WT=['gap','rep','opp','syn','ant','dw','bw'],key=o=>o.e!=null?o.w+'#'+o.e:[o.w,o.t,o.a].join(),cnt={},out=[],has=new Set(),take=o=>{if(o&&out.length<p.length&&!has.has(key(o))&&(cnt[o.w]||0)<Math.max(2,Math.ceil(SPN/((mGroups()[k]||[]).length||1)))&&!(/^(db|bd)$/.test(o.t)&&(cnt.easy||0)>=4)){if(o.t==='db'||o.t==='bd')cnt.easy=(cnt.easy||0)+1;cnt[o.w]=(cnt[o.w]||0)+1;has.add(key(o));out.push(o)}};
 (mGroups()[k]||[]).forEach(w=>{const a=all.filter(o=>o.w===w),b=a.filter(o=>WT.includes(o.t)),c=b.length?b:a;if(c.length)take(c[n%c.length])});
 p.forEach(take);all.forEach(take);const R=rng(sSeed(k)+n);for(let i=out.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function sDeal(k){const id=FID()+'|'+k+'|'+(SR(k).round|0);if(SPC[id])return SPC[id];
 const B=isB()?bqData():{W,REL},Wd=B.W,Rd=B.REL,pool={},
  rn=(i,t)=>[...new Set(((Rd[i]||{})[t]||[]).filter(x=>typeof x==='number'&&x!==i&&Wd[x]))],
  add=o=>(pool[o.t]||(pool[o.t]=[])).push(o);
 (mGroups()[k]||[]).forEach(i=>{const w=Wd[i];if(!w)return;
  (w.x||[]).forEach((x,e)=>{if(x.n>0&&!x.l&&x.s.filter(g=>g[0]==='h').length===1){if(iqForm.use(x,w))add({w:i,t:'gap',e});add({w:i,t:'sm',e});const S1=rn(i,'s'),A1=rn(i,'a');if(S1.length&&iqPairOk(w,Wd[S1[e%S1.length]],x))add({w:i,t:'rep',e,a:S1[e%S1.length]});if(A1.length&&iqPairOk(w,Wd[A1[e%A1.length]],x))add({w:i,t:'opp',e,a:A1[e%A1.length]})}});
  if(w.d){add({w:i,t:'mean'});add({w:i,t:'dw'})}
  if(w.b){add({w:i,t:'bw'});add({w:i,t:'wb'})}
  
  rn(i,'s').filter(a=>iqPairOk(w,Wd[a])).forEach(a=>add({w:i,t:'syn',a}));rn(i,'a').filter(a=>iqPairOk(w,Wd[a])).forEach(a=>add({w:i,t:'ant',a}))});
 const T=Object.keys(pool),fit=n=>T.reduce((a,t)=>a+Math.floor(pool[t].length/n),0);
 let N=0;for(let n=14;n>=6&&!N;n--)if(fit(n)>=SPN)N=n;
 for(let n=5;n>=1&&!N;n--)if(fit(n)>=SPN)N=n;
 if(!N)N=1;
 SPL[id]=pool;return SPC[id]=dealer(pool,N,SPN,rng(sSeed(k)))}
/* hidden name and code of every paper of the set */
function sMeta(k){const id=FID()+'|'+k+'|'+(SR(k).round|0);if(SMC[id])return SMC[id];
 const N=sPapers(k).length,R=rng(sSeed(k)^0x5bd1e995),b=sNameBank(),AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',seen=new Set();
 for(let i=b.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
 return SMC[id]=Array.from({length:N},(_,i)=>{let c;do{c='';for(let j=0;j<5;j++)c+=AL[Math.floor(R()*AL.length)]}while(seen.has(c));seen.add(c);return[b[i%b.length],c]})}
function sPick(k,code){const R=SR(k),P=sPapers(k),M=sMeta(k);code=String(code||'').trim().toLowerCase();let p=-1;
 if(code){p=M.findIndex(m=>m[1].toLowerCase()===code);if(p<0)return{err:'No exam paper has the code “'+code+'”.'}}
 else{let free=M.map((_,i)=>i).filter(i=>!R.used.includes(i));if(!free.length){R.used=[];R.round=(R.round|0)+1;return sPick(k,'')}p=free[Math.floor(Math.random()*free.length)]}
 return{k:p,set:k,ids:P[p],name:M[p][0],code:M[p][1]}}
function mPickMulti(ss){const pk=ss.map(k=>sPick(k,'')),bad=pk.find(x=>x.err);if(bad)return{err:bad.err};
 if(pk.some(x=>!x.ids.length))return{err:'A chosen '+UNIT().toLowerCase()+' has no exam questions yet.'};
 return{k:pk[0].k,sets:ss.slice(),picks:pk.map(x=>({set:x.set,k:x.k})),ids:[].concat(...pk.map(x=>x.ids)),name:pk.map(x=>x.name).join(' + '),code:pk.map(x=>x.code).join(' + ')}}
/* each word of the chosen set(s) gets at least one question */
function sCover(ids,sets){const Wd=(isB()?bqData():{W}).W,out=ids.slice();
 const gapOf=i=>{const x=Wd[i]&&Wd[i].x||[];const c=x.map((v,e)=>[v,e]).filter(([v])=>v.n>0&&!v.l&&v.s.filter(g=>g[0]==='h').length===1&&iqForm.use(v,Wd[i]));return c.length?c[Math.floor(Math.random()*c.length)][1]:null};
 const words=sets.flatMap(k=>mGroups()[k]||[]).filter(i=>Wd[i]),cnt={};out.forEach(o=>cnt[o.w]=(cnt[o.w]||0)+1);
 words.forEach(i=>{if(cnt[i])return;const e=gapOf(i),w=Wd[i],q=e!=null?{w:i,t:'gap',e}:w.d?{w:i,t:'mean'}:w.b?{w:i,t:'wb'}:null;if(!q)return;
  let at=-1;for(let j=0;j<out.length;j++)if(cnt[out[j].w]>1){at=j;if(/^(bw|wb|dw)$/.test(out[j].t))break;}
  if(at<0)out.push(q);else{cnt[out[at].w]--;out[at]=q;}cnt[i]=1;});
 let n=0;return out.map(o=>{if((o.t==='dw'||o.t==='bw')&&n++%2===0){const e=gapOf(o.w);if(e!=null)return{w:o.w,t:'gap',e};}return o;});}
function sSpread(a){const q=a.slice(),o=[];while(q.length){const last=o.slice(-3).map(x=>x.w);let i=q.findIndex(x=>!last.includes(x.w));o.push(q.splice(i<0?0:i,1)[0])}return o}
function sStart(r){
 if(!r.ids.length){toast('This '+UNIT().toLowerCase()+' has no exam questions yet.');return false}
 if(isB())bqEnter();
 try{const qs=sSpread(shuffle(sCover(r.ids,r.sets||[r.set]))).map(mQ);const nu=[];(r.sets?r.picks:[{set:r.set,k:r.k}]).forEach(x=>{const R=SR(x.set);if(!R.used.includes(x.k)){R.used.push(x.k);nu.push(['S',x.set,x.k])}});
  mBegin(qs,0,r.sets?{k:r.k,sets:r.sets,lbl:setsTxt(r.sets),name:r.name,code:r.code,end:Date.now()+SSEC*1000*r.sets.length,fid:FID(),nu}:{k:r.k,set:r.set,lbl:lbl(r.set),name:r.name,code:r.code,end:Date.now()+SSEC*1000,fid:FID(),nu});mPersist();go('exam')}
 finally{if(S.screen!=='exam')bqLeave()}
 return true}
/* a sample of the set certificate, shown until it is earned */
function sDemo(k){const pv=E('div',{class:'iqc-pv'}),box=E('div',{class:'iqc-demo'},E('div',{class:'iqc-demo-t'},'This is the certificate you will earn'),pv,E('div',{class:'iqc-sm',style:'text-align:center'},'Sample · yours will carry your own name, score and date.'));
 pv.style.setProperty('--ar',841.89/595.28);
 (async()=>{try{await fontsReady();pv.replaceChildren(draw('cert',{name:WN()||'Your Name Here',inst:WI()||'',sets:[].concat(k),c:0,n:0,p:0,x:{c:29,n:30,p:97},streak:A.streak(),id:'IQ-SAMPLE',fname:FI().name,unit:UNIT(),locked:false,demo:true},0,1.5))}catch(e){box.remove()}})();
 return box}
window.__IQOSM=function(k){openSetMastery(k)};
function openSetMastery(k){
 const f=floatCard('iqc-ms'),R=SR(k),P=sPapers(k),aw=sAward(k),sv=mSaved(k),u=lbl(k),nw=(mGroups()[k]||[]).length,
  lo=Math.min(...P.map(a=>a.length)),hi=Math.max(...P.map(a=>a.length));
 if(!hi){f.body.replaceChildren(cdHead('cert',u+' mastery',f),E('div',{class:'iqc-sm'},'No exam questions are available for this '+UNIT().toLowerCase()+' yet.'));return}
 const kids=[cdHead('cert',u+' mastery',f),
  E('ul',{class:'iqc-rules'},
   E('li',null,'Mastery exam · '+(lo===hi?lo:lo+'–'+hi)+' multiple-choice questions in various categories ('+QTX()+') drawn from the '+nw+' words of '+u+', which may take around '+Math.round(SSEC/60)+' minutes.'),
   E('li',null,'You receive a random hidden paper for the exam, and that paper will not repeat for you until the others have been used.'),
   E('li',null,'A hint bulb appears 5 seconds after each question appears.'),
   E('li',null,'Pass mark: 80% without any hint, or 90% if you open any hint. Passing unlocks the '+u+' certificate.')),
  E('div',{class:'iqc-stat'+(aw?' ok':'')},aw?'★ Passed · '+aw.pct+'% · '+dateTxt(aw.t):(R.tries[0]?'Last attempt: '+R.tries[0].pct+'% (needed '+R.tries[0].thr+'%). Try again with another paper.':'Not passed yet. Pass the exam to unlock this certificate.'))];
 if(!aw)kids.splice(2,0,sDemo(k));
 if(aw)kids.push(E('div',{class:'iqc-row'},E('button',{class:'iqc-g iqc-gold',type:'button',onclick:()=>{f.close();openPanel('cert',[k],null,{fmt:'pdf'})}},ico('pdf'),'Save PDF'),E('button',{class:'iqc-g iqc-gold',type:'button',onclick:()=>{f.close();openPanel('cert',[k],null,{fmt:'photo'})}},ico('img'),'Save photo')));
 if(sv){kids.push(E('button',{class:'iqc-b p iqc-big',type:'button',onclick:()=>{f.close();mResume(k)}},ico('retry'),'Resume exam · '+clock((sv.m.end-Date.now())/1000)+' left'))}
 else kids.push(exStyleSeg(),E('button',{class:'iqc-b p iqc-big',type:'button',onclick:()=>mLaunch('',f,k)},ico('cert'),'Start mastery exam'),E('div',{class:'iqc-sm',style:'text-align:center'},'The exam starts at once and the clock keeps running.'));
 f.body.replaceChildren(...kids)}
function openSetMulti(){
 const f=floatCard('iqc-ms'),u=UNIT(),ul=u.toLowerCase(),sv=mSaved('multi'),sel=[],
  ok=Array.from({length:NS()},(_,k)=>k).filter(k=>Math.max(...sPapers(k).map(a=>a.length))>0&&!lockedSet(CUR,k));
 if(!ok.length){f.body.replaceChildren(cdHead('cert','Set mastery',f),E('div',{class:'iqc-sm'},'No exam questions are available yet.'));return}
 const demoBox=E('div'),info=E('div',{class:'iqc-sm',style:'text-align:center'}),list=E('div',{class:'iqc-sets',style:'display:none'}),
  tog=E('button',{class:'iqc-b iqc-big',type:'button','aria-haspopup':'true','aria-expanded':'false',onclick:()=>{const o=list.style.display==='none';list.style.display=o?'':'none';tog.setAttribute('aria-expanded',String(o))}});
 ok.forEach(k=>list.append(E('button',{type:'button','data-k':String(k),'aria-pressed':'false',class:sAward(k)?'ok':'',onclick:()=>{const x=sel.indexOf(k);x<0?sel.push(k):sel.splice(x,1);sel.sort((a,b)=>a-b);upd()}},lbl(k),sAward(k)?E('em',null,'\u2605'):null)));
 function upd(){
  tog.replaceChildren(sel.length?setsTxt(sel):'Choose '+ul+'s',E('span',{html:CARET,style:'display:inline-flex'}));
  [...list.children].forEach(b=>b.setAttribute('aria-pressed',String(sel.includes(+b.dataset.k))));
  demoBox.replaceChildren(sDemo(sel.length?sel.slice():[ok[0]]));
  if(!sel.length){info.textContent='Choose one or more '+ul+'s. Every '+ul+' you add brings its own questions and about '+Math.round(SSEC/60)+' more minutes.';return}
  const lo=sel.reduce((a,k)=>a+Math.min(...sPapers(k).map(x=>x.length)),0),hi=sel.reduce((a,k)=>a+Math.max(...sPapers(k).map(x=>x.length)),0);
  info.textContent=setsTxt(sel)+' \u00b7 '+(lo===hi?lo:lo+'\u2013'+hi)+' questions \u00b7 about '+Math.round(SSEC*sel.length/60)+' minutes'}
 const kids=[cdHead('cert',u+' mastery',f),
  E('ul',{class:'iqc-rules'},
   E('li',null,'Mastery exam \u00b7 multiple-choice questions in various categories ('+QTX()+') drawn from the '+ul+'s you choose, about '+Math.round(SSEC/60)+' minutes for each '+ul+'.'),
   E('li',null,'For every '+ul+' you choose you receive a random hidden paper, and that paper will not repeat for you until the others have been used.'),
   E('li',null,'A hint bulb appears 5 seconds after each question appears.'),
   E('li',null,'Pass mark: 80% without any hint, or 90% if you open any hint. Passing unlocks the certificate of every '+ul+' you chose.')),
  demoBox];
 upd();
 if(sv)kids.push(E('button',{class:'iqc-b p iqc-big',type:'button',onclick:()=>{f.close();mResume('multi')}},ico('retry'),'Resume exam \u00b7 '+clock((sv.m.end-Date.now())/1000)+' left'));
 else kids.push(tog,list,exStyleSeg(),E('button',{class:'iqc-b p iqc-big',type:'button',onclick:()=>{if(!sel.length){toast('Choose at least one '+ul+' first.');if(list.style.display==='none')tog.click();return}mLaunch('',f,sel.slice())}},ico('cert'),'Start mastery exam'),info,E('div',{class:'iqc-sm',style:'text-align:center'},'The exam starts at once and the clock keeps running.'));
 f.body.replaceChildren(...kids)}
const setBoxes=s=>[lhsBox([s]),rhsBox(s)];
document.addEventListener('pointerdown',e=>{document.querySelectorAll('.iqc-dd.open').forEach(d=>{if(!d.contains(e.target)){d.classList.remove('open');const b=d.querySelector('button');if(b)b.setAttribute('aria-expanded','false')}})});
/* ---------- drawing (units = pt, scaled by K) ---------- */
/* ---------- Master of <book> certificate ---------- */
const NAVY2='#0a1733',GOLD2='#c9a24a';
function guil(c,cx,cy,rho,n,col,lw,al){c.save();c.strokeStyle=col;c.lineWidth=lw;c.globalAlpha=al;for(let i=0;i<n;i++){const a=i*2*Math.PI/n;c.beginPath();c.arc(cx+rho*Math.cos(a),cy+rho*Math.sin(a),rho,0,7);c.stroke()}c.restore()}
function wave(c,x0,y0,x1,y1,A,f,ph,st,lw){c.save();c.strokeStyle=st;c.lineWidth=lw;c.beginPath();const L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L;for(let s=0;s<=L;s+=.7){const o=A*Math.sin(s*f+ph),X=x0+ux*s-uy*o,Y=y0+uy*s+ux*o;s?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke();c.restore()}
function leaf(c,x,y,rot,s,fill){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=fill;c.beginPath();c.moveTo(-8*s,0);c.quadraticCurveTo(0,-4.4*s,8*s,0);c.quadraticCurveTo(0,4.4*s,-8*s,0);c.fill();c.strokeStyle='rgba(90,60,5,.35)';c.lineWidth=.35;c.beginPath();c.moveTo(-7*s,0);c.lineTo(7*s,0);c.stroke();c.restore()}
function wreath(c,cx,cy,r,n,sz,fill){[-1,1].forEach(sd=>{for(let i=0;i<n;i++){const t=i/(n-1),a=Math.PI/2+sd*(.28+t*2.5),px=cx+r*Math.cos(a),py=cy+r*Math.sin(a),tg=a+sd*Math.PI/2*-1+(sd<0?Math.PI:0),s=sz*(1-.38*t);leaf(c,px,py,a-sd*Math.PI/2+(sd<0?0:Math.PI)+sd*.62,s,fill);leaf(c,cx+(r+3.2*s)*Math.cos(a+sd*.03),cy+(r+3.2*s)*Math.sin(a+sd*.03),a-sd*Math.PI/2+(sd<0?0:Math.PI)-sd*.62,s*.8,fill)}})}
function arcT(c,s,cx,cy,r,mid,ls,bot){const w=[...s].map(ch=>c.measureText(ch).width),tot=w.reduce((a,b)=>a+b,0)+ls*(s.length-1);let a=bot?mid+tot/2/r:mid-tot/2/r;c.textAlign='center';[...s].forEach((ch,i)=>{const h=(w[i]+(i<s.length-1?ls:0))/r,m=bot?a-w[i]/2/r:a+w[i]/2/r;c.save();c.translate(cx+r*Math.cos(m),cy+r*Math.sin(m));c.rotate(bot?m-Math.PI/2:m+Math.PI/2);c.fillText(ch,0,0);c.restore();a+=bot?-h:h})}
function mseal(c,x,y,r,txt,sub,top,bot){c.save();c.translate(x,y);
 [-1,1].forEach(s=>{c.fillStyle=NAVY2;c.beginPath();c.moveTo(s*8,r-8);c.lineTo(s*31,r+30);c.lineTo(s*18,r+26);c.lineTo(s*9,r+36);c.lineTo(s*-3,r+4);c.closePath();c.fill();c.strokeStyle=gold(c,-r,0,r,r);c.lineWidth=1;c.stroke();c.fillStyle='rgba(236,208,137,.55)';c.fillRect(s*(s<0?14:14)-3,r+16,0,0)});
 c.shadowColor='rgba(60,40,0,.35)';c.shadowBlur=9;c.shadowOffsetY=3;c.fillStyle=gold(c,-r,-r,r,r);c.beginPath();for(let i=0;i<96;i++){const a=i*Math.PI/48,q=i%2?r*.945:r;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fill();c.shadowColor='transparent';
 const g2=c.createRadialGradient(-r*.3,-r*.35,2,0,0,r);g2.addColorStop(0,'#fff3c4');g2.addColorStop(.55,'#d6ae56');g2.addColorStop(1,'#a67c25');c.fillStyle=g2;c.beginPath();c.arc(0,0,r*.9,0,7);c.fill();
 c.strokeStyle='rgba(255,248,220,.9)';c.lineWidth=.9;c.beginPath();c.arc(0,0,r*.86,0,7);c.stroke();
 c.fillStyle=NAVY2;c.beginPath();c.arc(0,0,r*.76,0,7);c.fill();c.strokeStyle=gold(c,-r,-r,r,r);c.lineWidth=1.1;c.beginPath();c.arc(0,0,r*.7,0,7);c.stroke();c.lineWidth=.5;c.beginPath();c.arc(0,0,r*.44,0,7);c.stroke();
 c.fillStyle='#ecd089';c.font='600 4.6px '+F.d;arcT(c,top,0,0,r*.6,-Math.PI/2,1.2,false);arcT(c,bot,0,0,r*.6,Math.PI/2,1.2,true);
 [[-1],[1]].forEach(([s])=>{c.fillStyle='#ecd089';c.beginPath();c.arc(s*r*.6,0,1.1,0,7);c.fill()});
 c.fillStyle=gold(c,-r*.4,-r*.4,r*.4,r*.4);c.textAlign='center';c.font='700 '+(r*.3)+'px '+F.d;c.fillText(txt,0,r*.09);c.font='600 4.4px '+F.d;c.fillStyle='#ecd089';sp(c,sub,0,r*.27,1.6,'c');
 c.restore()}
function fitT(c,t,font,max,px,min){while(px>min){c.font=font(px);if(c.measureText(t).width<=max)break;px-=1}c.font=font(px);return px}
/* ---------- verification QR on every certificate: it opens the public page of IQRA VOCAB that shows the verified result ---------- */
const MQ_URL='https://iqravocab.pages.dev/';/* the QR on every certificate opens this public page: MQ_URL?verify=<authentication code> */
/* ---------- QR encoder (no external libraries) ---------- */
const mqUtf8=s=>new TextEncoder().encode(s);
/* ---- QR code: Reed-Solomon over GF(256) ---- */
const MQ_EXP=new Uint8Array(512),MQ_LOG=new Uint8Array(256);(()=>{let x=1;for(let i=0;i<255;i++){MQ_EXP[i]=x;MQ_LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(let i=255;i<512;i++)MQ_EXP[i]=MQ_EXP[i-255]})();
const mqGmul=(a,b)=>a&&b?MQ_EXP[MQ_LOG[a]+MQ_LOG[b]]:0;
function mqRsGen(n){let g=[1];for(let i=0;i<n;i++){const r=new Array(g.length+1).fill(0);for(let j=0;j<g.length;j++){r[j]^=g[j];r[j+1]^=mqGmul(g[j],MQ_EXP[i])}g=r}return g}
function mqRsRem(data,n){const g=mqRsGen(n),r=new Array(n).fill(0);for(const d of data){const f=d^r.shift();r.push(0);for(let i=0;i<n;i++)r[i]^=mqGmul(g[i+1],f)}return r}
const mqQrRaw=v=>{let r=(16*v+128)*v+64;if(v>=2){const a=Math.floor(v/7)+2;r-=(25*a-10)*a-55;if(v>=7)r-=36}return r>>3};
function mqQrBase(v){const n=v*4+17,m=[],f=[];for(let i=0;i<n;i++){m.push(new Uint8Array(n));f.push(new Uint8Array(n))}
 const set=(x,y,d)=>{if(x>=0&&y>=0&&x<n&&y<n){m[y][x]=d?1:0;f[y][x]=1}};
 for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 [[3,3],[n-4,3],[3,n-4]].forEach(([x,y])=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(x+dx,y+dy,d!==2&&d!==4)}});
 if(v>1){const a=Math.floor(v/7)+2,st=v===32?26:Math.ceil((v*4+4)/(a*2-2))*2,p=[6];for(let q=n-7;p.length<a;q-=st)p.splice(1,0,q);
  p.forEach((x,i)=>p.forEach((y,j)=>{if((i===0&&j===0)||(i===0&&j===a-1)||(i===a-1&&j===0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(x+dx,y+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}))}
 if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1f25);const bits=v<<12|r;for(let i=0;i<18;i++){const b=(bits>>i)&1,a=n-11+i%3,c=Math.floor(i/3);set(a,c,b);set(c,a,b)}}
 mqQrFmt(m,f,n,0);return{n,m,f}}
function mqQrFmtBits(mask,ecl){const d=mask|((ecl|0)<<3);let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);return(d<<10|r)^0x5412}
function mqQrFmt(m,f,n,mask,ecl){const bits=mqQrFmtBits(mask,ecl),set=(x,y,d)=>{m[y][x]=d?1:0;f[y][x]=1},bt=i=>(bits>>i)&1;
 for(let i=0;i<=5;i++)set(8,i,bt(i));set(8,7,bt(6));set(8,8,bt(7));set(7,8,bt(8));for(let i=9;i<15;i++)set(14-i,8,bt(i));
 for(let i=0;i<8;i++)set(n-1-i,8,bt(i));for(let i=8;i<15;i++)set(8,n-15+i,bt(i));set(8,n-8,1)}
const MQ_MASK=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
function mqQrPenalty(m,n){let p=0,dark=0;
 for(let d=0;d<2;d++)for(let a=0;a<n;a++){let run=1,h=0;for(let b=0;b<n;b++){const c=d?m[b][a]:m[a][b];if(b){const q=d?m[b-1][a]:m[a][b-1];if(c===q)run++;else{if(run>=5)p+=run-2;run=1}}
   h=((h<<1)&0x7ff)|c;if(b>=10&&(h===0x5d||h===0x5d0))p+=40}if(run>=5)p+=run-2}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(m[y][x])dark++;if(x<n-1&&y<n-1&&m[y][x]===m[y][x+1]&&m[y][x]===m[y+1][x]&&m[y][x]===m[y+1][x+1])p+=3}
 p+=(Math.ceil(Math.abs(dark*20-n*n*10)/(n*n))-1)*10;return p}
/* ---- certificate QR: plain text (byte mode), the lightest error correction (level L) and the smallest version that holds it, so the code stays simple and easy to scan ---- */
const MQ_ECL=[0,7,10,15,20,26,18,20,24,30,18,20,24,26,30],MQ_BLL=[0,1,1,1,1,1,2,2,2,2,4,4,4,4,4];
function mqQrBytes(text){const by=Array.from(mqUtf8(text)),dcap=x=>mqQrRaw(x)-MQ_ECL[x]*MQ_BLL[x];
 let v=1;while(v<=14&&4+(v<10?8:16)+8*by.length>dcap(v)*8)v++;if(v>14)throw new Error('qr size');
 const bits=[],put=(x,l)=>{for(let i=l-1;i>=0;i--)bits.push((x>>>i)&1)};put(4,4);put(by.length,v<10?8:16);by.forEach(b=>put(b,8));
 const cap=dcap(v)*8;put(0,Math.min(4,cap-bits.length));while(bits.length%8)bits.push(0);const dc=[];for(let i=0;i<bits.length;i+=8){let x=0;for(let j=0;j<8;j++)x=x<<1|bits[i+j];dc.push(x)}
 for(let pd=0xec;dc.length<dcap(v);pd^=0xec^0x11)dc.push(pd);
 const nb=MQ_BLL[v],ec=MQ_ECL[v],raw=mqQrRaw(v),sb=Math.floor(raw/nb),ns=nb-raw%nb,blocks=[];let k=0;
 for(let i=0;i<nb;i++){const len=sb-ec+(i<ns?0:1),d=dc.slice(k,k+len);k+=len;blocks.push({d,e:mqRsRem(d,ec)})}
 const all=[];for(let i=0;i<sb-ec+1;i++)blocks.forEach(b=>{if(i<b.d.length)all.push(b.d[i])});for(let i=0;i<ec;i++)blocks.forEach(b=>all.push(b.e[i]));
 const B=mqQrBase(v),n=B.n;let best=null,bp=1e9;
 for(let mk=0;mk<8;mk++){const m=B.m.map(r=>r.slice()),f=B.f;let i=0;
  for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<n;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?n-1-vert:vert;if(!f[y][x]){let bit=0;if(i<all.length*8)bit=(all[i>>3]>>(7-(i&7)))&1;i++;if(MQ_MASK[mk](x,y))bit^=1;m[y][x]=bit}}}
  const f2=f.map(r=>r.slice());mqQrFmt(m,f2,n,mk,1);const pn=mqQrPenalty(m,n);if(pn<bp){bp=pn;best=m}}
 return{n,m:best,v}}
function mqRR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
/* ---------- authentication code and the simple certificate QR (the one printed on the certificate) ---------- */
const AUTH_AL='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',CQP=72,CQG=16;
const authTaken=c=>Object.keys(D.au||{}).some(k=>D.au[k]===c);
/* a fresh random 6-character code that no issued certificate uses yet */
function newAuth(){let c;do{c='';while(c.length<6){const u=new Uint8Array(1);crypto.getRandomValues(u);if(u[0]<252)c+=AUTH_AL[u[0]%36]}}while(authTaken(c));return c}
/* the code of an earned certificate is made once and kept, so every download of that certificate carries the same code */
function authFor(key){const a=D.au||(D.au={});if(!a[key]){a[key]=newAuth();save()}return a[key]}
function cqText(d){if(!d||!(d.auth||d.demo))return null;
 return MQ_URL+'?verify='+(d.demo?'XXXXXX':d.auth)}
function mqPlaque(c,cx,cy,d){const t=cqText(d);if(!t)return;let q;try{q=mqQrBytes(t)}catch(e){return}
 const P=CQP,x=cx-P/2,y=cy-P/2;
 c.save();c.shadowColor='rgba(40,28,0,.3)';c.shadowBlur=7;c.shadowOffsetY=2.5;c.fillStyle=NAVY2;mqRR(c,x,y,P,P,7);c.fill();c.restore();
 c.save();c.strokeStyle=gold(c,x,y,x+P,y+P);c.lineWidth=1.4;mqRR(c,x+1.4,y+1.4,P-2.8,P-2.8,5.8);c.stroke();c.lineWidth=.45;mqRR(c,x+3.6,y+3.6,P-7.2,P-7.2,4);c.stroke();c.restore();
 const I=P-10,ix=x+5,iy=y+5;c.fillStyle='#fffdf7';mqRR(c,ix,iy,I,I,2.6);c.fill();
 const u=I/(q.n+4),ox=ix+2*u,oy=iy+2*u;c.fillStyle=NAVY2;c.beginPath();
 for(let r=0;r<q.n;r++)for(let k=0;k<q.n;k++)if(q.m[r][k])c.rect(ox+k*u,oy+r*u,u+.04,u+.04);c.fill();
 c.fillStyle=GOLD2;c.font='600 4.6px '+F.d;sp(c,'SCAN TO VERIFY',cx,cy+P/2+10,2.2,'c')}
/* the public record behind the QR code of a certificate (what anyone sees after scanning it) */
function pubDoc(d){if(!d||!d.auth)return null;const S=d.kind==='S',r=d.rec||{},aw=S?(d.sets||[]).map(k=>sAward(k)).filter(Boolean):[];
 return{auth:d.auth,k:S?'S':'M',n:d.name,inst:d.inst||'',book:d.fname,lab:S?(d.stx||setsTxt(d.sets||[])):'',pct:S?d.x.p:r.pct,right:S?d.x.c:r.right,nq:S?d.x.n:r.n,hints:r.hints|0,tt:r.tt==null?null:r.tt,t:S&&aw.length?Math.max.apply(null,aw.map(a=>a.t)):(r.t||Date.now()),cid:d.id||'',fid:d.fid||''}}
(function(){if(document.getElementById('iqc-qr-css'))return;const s=document.createElement('style');s.id='iqc-qr-css';s.textContent='.iqc-qrn{grid-column:1/-1;text-align:center;font-size:.8rem;color:var(--ink-2)}';document.head.append(s)})();
function masterPage(c,d){const W=841.89,H=595.28,r=d.rec||{pct:0,n:0,right:0,name:'',code:'',t:Date.now()};
 c.fillStyle=NAVY2;c.fillRect(0,0,W,H);
 /* banknote-style guilloche band in the dark margin */
 [[0,1],[1,.5]].forEach(([ph,al])=>{const st='rgba(236,208,137,'+(.55*al+.1)+')';wave(c,10,15.5,W-10,15.5,3,.42,ph*Math.PI,st,.55);wave(c,10,H-15.5,W-10,H-15.5,3,.42,ph*Math.PI,st,.55);wave(c,15.5,10,15.5,H-10,3,.42,ph*Math.PI,st,.55);wave(c,W-15.5,10,W-15.5,H-10,3,.42,ph*Math.PI,st,.55)});
 c.strokeStyle=gold(c,0,0,W,H);c.lineWidth=1.2;c.strokeRect(7,7,W-14,H-14);
 /* ivory panel */
 const pg=c.createRadialGradient(W/2,H/2,30,W/2,H/2,520);pg.addColorStop(0,'#fffef9');pg.addColorStop(.6,'#fbf3dc');pg.addColorStop(1,'#efdfb4');c.fillStyle=pg;c.fillRect(24,24,W-48,H-48);
 c.save();c.beginPath();c.rect(24,24,W-48,H-48);c.clip();
 /* watermark rosettes + logo */
 [[170,34,'#0a5560',.05],[132,28,'#b08a3e',.07],[96,24,'#0a5560',.05],[62,18,'#b08a3e',.07]].forEach(([rr,n,col,al])=>guil(c,W/2,H/2+8,rr*.5,n,col,.45,al*1.6));
 drawLogo(c,W/2-150,H/2-142,300,.05,'#0a5560');
 [[24,24],[W-24,24],[24,H-24],[W-24,H-24]].forEach(([x,y])=>{[78,60,44].forEach((rr,i)=>guil(c,x,y,rr*.5,22-i*3,'#b08a3e',.45,.42))});
 c.restore();
 /* inner gold rules */
 c.strokeStyle=gold(c,0,0,W,H);c.lineWidth=1.8;c.strokeRect(32,32,W-64,H-64);c.lineWidth=.6;c.strokeRect(37,37,W-74,H-74);c.strokeStyle=NAVY2;c.lineWidth=.4;c.strokeRect(41,41,W-82,H-82);
 /* corner fleurons */
 [[32,32,1,1],[W-32,32,-1,1],[32,H-32,1,-1],[W-32,H-32,-1,-1]].forEach(([x,y,a,b])=>{c.save();c.translate(x,y);c.scale(a,b);c.fillStyle=NAVY2;c.beginPath();c.moveTo(0,0);c.lineTo(46,0);c.quadraticCurveTo(24,12,12,24);c.quadraticCurveTo(12,12,0,46);c.closePath();c.fill();c.strokeStyle=gold(c,0,0,46,46);c.lineWidth=.9;[9,16,23].forEach(rr=>{c.beginPath();c.arc(0,0,rr,0,Math.PI/2);c.stroke()});c.fillStyle='#ecd089';c.beginPath();c.moveTo(40,40);c.lineTo(34,40);c.lineTo(40,34);c.fill();c.beginPath();c.arc(34,34,2.2,0,7);c.fill();c.restore()});
 /* crest: wreath around the app mark */
 const cx=W/2;c.save();wreath(c,cx,76,29,11,1,gold(c,cx-40,50,cx+40,110));c.restore();
 c.fillStyle='#fff';c.beginPath();c.arc(cx,76,21,0,7);c.fill();c.strokeStyle=gold(c,cx-21,55,cx+21,97);c.lineWidth=1.4;c.beginPath();c.arc(cx,76,21,0,7);c.stroke();drawLogo(c,cx-15,61,30);
 c.fillStyle=NAVY2;c.font='700 12px '+F.d;sp(c,'IQRA VOCAB',cx,121,7,'c');c.fillStyle=GOLD;c.font='600 6.6px '+F.d;sp(c,'LEARN WITH PASSION',cx,132,4.2,'c');
 /* heading */
 c.fillStyle=NAVY2;c.font='700 33px '+F.d;sp(c,'CERTIFICATE OF MASTERY',cx,173,6.5,'c');
 c.fillStyle=GOLD;c.font='600 8px '+F.d;sp(c,'THE SUPREME HONOUR OF THE IQRA VOCAB PROGRAMME',cx,190,4.6,'c');rule(c,cx,203,360);
 T(c,'This certificate is conferred, with the highest honour and distinction, upon',cx,226,'italic 500 14.5px '+F.s,'#4a5675');
 let fs=60;c.font=fs+'px '+F.sc;while(c.measureText(d.name).width>560&&fs>26){fs-=2;c.font=fs+'px '+F.sc}
 T(c,d.name||'Name of the Master',cx,281,fs+'px '+F.sc,NAVY);c.strokeStyle=gold(c,cx-200,0,cx+200,0);c.lineWidth=.9;c.beginPath();c.moveTo(cx-200,291);c.lineTo(cx+200,291);c.stroke();
 let y=310;if(d.inst){T(c,d.inst,cx,y,'italic 600 14px '+F.s,'#33405f');y+=22}else y+=8;
 c.font='500 13.4px '+F.s;const bl=wrap(c,'who has triumphed in the Master Examination \u2014 a '+(r.n||120)+'-question trial across all '+d.sets+' '+d.unit.toLowerCase()+'s and '+d.words+' words of '+d.fname+' (paper \u201c'+r.name+'\u201d, code '+r.code+') \u2014 with a distinguished score of '+r.pct+'%,',650);
 bl.forEach((l,i)=>T(c,l,cx,y+i*17,'500 13.4px '+F.s,'#2c3756'));y+=bl.length*17+3;
 T(c,'and is hereby proclaimed',cx,y,'italic 600 13px '+F.s,'#8a6414');
 const tt='MASTER OF '+d.fname.toUpperCase();const px=fitT(c,tt,p=>'700 '+p+'px '+F.d,600,36,18);
 c.font='700 '+px+'px '+F.d;const tg=c.createLinearGradient(cx-300,0,cx+300,0);[[0,'#9c7420'],[.22,'#d9b04a'],[.5,'#8a6414'],[.78,'#d9b04a'],[1,'#9c7420']].forEach(([o,k])=>tg.addColorStop(o,k));c.fillStyle=tg;sp(c,tt,cx,404,Math.max(2,px*.14),'c');
 rule(c,cx,417,300);
 c.font='italic 500 12.2px '+F.s;wrap(c,'in recognition of exceptional command of the English language, steadfast discipline, and a devotion to knowledge worthy of the very first word revealed \u2014 \u201cIqra\u201d, Read.',560).forEach((l,i)=>T(c,l,cx,436+i*14.5,'italic 500 12.2px '+F.s,'#4a5675'));
 /* date, seal, signature */
 sp0(c,'DATE OF AWARD',78,492);T(c,dateTxt(r.t),78,512,'700 15px '+F.s,NAVY2,'left');T(c,'Certificate No. '+d.id,78,527,'500 9.4px '+F.u,'#6a7595','left');T(c,'Issued digitally by IQRA Vocab',78,539,'500 8.6px '+F.u,'#6a7595','left');
 const gl=cx-(66+CQG+CQP)/2;
 mseal(c,gl+33,500,33,r.pct+'%','SCORE','MASTER AWARD','IQRA VOCAB');
 if(d.rec)mqPlaque(c,gl+66+CQG+CQP/2,500,d);
 signature(c,W-150,500,92);
 if(d.demo){c.save();c.translate(W/2,H/2);c.rotate(-.5);c.font='700 92px '+F.d;c.fillStyle='rgba(10,23,51,.13)';c.textAlign='center';c.fillText('SAMPLE',0,26);c.restore()}else if(!d.rec){c.save();c.translate(W/2,H/2);c.rotate(-.5);c.font='700 70px '+F.d;c.fillStyle='rgba(176,40,40,.16)';c.textAlign='center';c.fillText('NOT EARNED',0,20);c.restore()}}
const LG={o:'M407 65V90M298 114L316 132M516 114L498 132M258 212H282M556 212H532',b:'M376 322V298C376 268 328 252 328 207A79 79 0 0 1 486 207C486 252 438 268 438 298V322Z',g:'M368 190C368 174 376 162 390 156',c:'M387 360H427L421 374Q407 383 393 374Z',k:'M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z'};
function drawLogo(c,x,y,s,al,tint){c.save();c.globalAlpha=al||1;if(tint){c.translate(x,y);c.scale(s/600,s/600);c.translate(-107,44);c.lineCap=c.lineJoin='round';c.strokeStyle=c.fillStyle=tint;c.lineWidth=20;c.stroke(new Path2D(LG.o));c.stroke(new Path2D(LG.b));c.lineWidth=7;c.stroke(new Path2D(LG.g));c.fillRect(378,342,58,12);c.fill(new Path2D(LG.c));const k=new Path2D(LG.k);c.fill(k);c.translate(814,0);c.scale(-1,1);c.fill(k);c.restore();return}const r=s*.22;c.beginPath();c.roundRect?c.roundRect(x,y,s,s,r):c.rect(x,y,s,s);c.fillStyle='#0a5560';c.fill();c.clip();c.translate(x,y);c.scale(s/600,s/600);c.translate(-107,44);
 c.lineCap=c.lineJoin='round';c.strokeStyle='#e8890c';c.lineWidth=20;c.stroke(new Path2D(LG.o));c.stroke(new Path2D(LG.b));c.lineWidth=7;c.stroke(new Path2D(LG.g));c.fillStyle='#e8890c';c.fillRect(378,342,58,12);c.fillStyle='#c46c00';c.fill(new Path2D(LG.c));
 c.fillStyle='#fff';const bk=new Path2D(LG.k);c.fill(bk);c.translate(814,0);c.scale(-1,1);c.fill(bk);c.restore()}
function sp(c,s,x,y,ls,al){const w=[...s].map(ch=>c.measureText(ch).width),t=w.reduce((a,b)=>a+b,0)+ls*(s.length-1);let X=al==='c'?x-t/2:al==='r'?x-t:x;c.textAlign='left';[...s].forEach((ch,i)=>{c.fillText(ch,X,y);X+=w[i]+ls})}
function wrap(c,t,mw){const o=[];let l='';for(const w of t.split(' ')){const n=l?l+' '+w:w;if(c.measureText(n).width>mw&&l){o.push(l);l=w}else l=n}if(l)o.push(l);return o}
const T=(c,s,x,y,f,col,al)=>{c.font=f;c.fillStyle=col;c.textAlign=al||'center';c.fillText(s,x,y)};
let SIGI=null;const sigP=new Promise(r=>{const i=new Image();i.onload=()=>{SIGI=i;r()};i.onerror=r;i.src='data:image/png;base64,'+SIG});
function signature(c,x,y,w){if(SIGI)c.drawImage(SIGI,x-w/2,y-w*SIGI.height/SIGI.width,w,w*SIGI.height/SIGI.width);c.strokeStyle=NAVY;c.lineWidth=.8;c.beginPath();c.moveTo(x-w/2-8,y+3);c.lineTo(x+w/2+8,y+3);c.stroke();
 {const nOk=A.dev.n&&!/Rakib|[\u0980-\u09FF]/i.test(A.dev.n),L=[nOk?A.dev.n:'',A.dev.r,A.dev.p].map(v=>String(v||'').trim()).filter(Boolean),U=[];L.forEach(v=>{const lv=v.toLowerCase();if(U.some(u=>u.toLowerCase().includes(lv)))return;for(let i=U.length-1;i>=0;i--){if(lv.includes(U[i].toLowerCase()))U.splice(i,1)}U.push(v)});U.forEach((v,i)=>T(c,v,x,y+19+i*13,(i===0?'700 12px ':'500 10.5px ')+F.s,i===0?NAVY:'#4a5675'))}}
function gold(c,x0,y0,x1,y1){const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#ecd089');g.addColorStop(.5,'#b08a3e');g.addColorStop(1,'#d9b45f');return g}
function frame(c,W,H){c.strokeStyle=NAVY;c.lineWidth=3.2;c.strokeRect(16,16,W-32,H-32);c.strokeStyle=gold(c,0,0,W,H);c.lineWidth=1.5;c.strokeRect(23,23,W-46,H-46);c.strokeStyle=NAVY;c.lineWidth=.6;c.strokeRect(38,38,W-76,H-76);c.fillStyle=GOLD;
 for(let x=46;x<W-46;x+=7)[30.5,H-30.5].forEach(y=>{c.beginPath();c.arc(x,y,1,0,7);c.fill()});for(let y=46;y<H-46;y+=7)[30.5,W-30.5].forEach(x=>{c.beginPath();c.arc(x,y,1,0,7);c.fill()});
 [[16,16,1,1],[W-16,16,-1,1],[16,H-16,1,-1],[W-16,H-16,-1,-1]].forEach(([x,y,a,b])=>{c.save();c.translate(x,y);c.scale(a,b);c.fillStyle=NAVY;c.fillRect(0,0,38,38);c.strokeStyle=gold(c,0,0,38,38);c.lineWidth=1.1;[10,17,24].forEach(r=>{c.beginPath();c.arc(0,0,r,0,Math.PI/2);c.stroke()});c.fillStyle='#d9b45f';c.beginPath();c.moveTo(38,38);c.lineTo(32,38);c.lineTo(38,32);c.fill();c.restore()})}
function rule(c,x,y,w){c.strokeStyle=gold(c,x-w/2,y,x+w/2,y);c.lineWidth=1;c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-7,y);c.moveTo(x+7,y);c.lineTo(x+w/2,y);c.stroke();c.fillStyle=GOLD;c.beginPath();c.moveTo(x,y-4);c.lineTo(x+4,y);c.lineTo(x,y+4);c.lineTo(x-4,y);c.fill()}
function seal(c,x,y,r,pct){c.save();c.translate(x,y);c.fillStyle=NAVY;[[-1,1],[1,1]].forEach(([s])=>{c.beginPath();c.moveTo(s*8,r-6);c.lineTo(s*30,r+46);c.lineTo(s*17,r+40);c.lineTo(s*7,r+50);c.lineTo(s*-4,r+8);c.fill()});
 c.fillStyle=gold(c,-r,-r,r,r);c.beginPath();for(let i=0;i<64;i++){const a=i*Math.PI/32,q=i%2?r*.93:r;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.fill();c.strokeStyle='#fff8dc';c.lineWidth=1;c.beginPath();c.arc(0,0,r*.8,0,7);c.stroke();c.strokeStyle=NAVY;c.lineWidth=.7;c.beginPath();c.arc(0,0,r*.72,0,7);c.stroke();
 T(c,pct+'%',0,5,'700 25px '+F.d,NAVY);T(c,'ACCURACY',0,r*.5,'600 6.5px '+F.d,NAVY);c.restore()}
function certPage(c,d){const W=841.89,H=595.28,g=c.createRadialGradient(W/2,H/2,40,W/2,H/2,540);g.addColorStop(0,'#fffdf6');g.addColorStop(1,'#f3ead3');c.fillStyle=g;c.fillRect(0,0,W,H);
 drawLogo(c,W/2-210,H/2-215,420,.07,'#0a5560');frame(c,W,H);drawLogo(c,W/2-17,52,34);c.fillStyle=NAVY;c.font='600 12.5px '+F.d;sp(c,'IQRA VOCAB',W/2,106,6,'c');
 c.fillStyle=GOLD;c.font='600 6.8px '+F.d;sp(c,'LEARN WITH PASSION',W/2,118,4,'c');
 c.fillStyle=NAVY;c.font='600 46px '+F.d;sp(c,'CERTIFICATE',W/2,170,9,'c');c.fillStyle=GOLD;c.font='600 14px '+F.d;sp(c,'OF ACHIEVEMENT',W/2,192,8,'c');rule(c,W/2,205,300);
 T(c,'This certificate is proudly presented to',W/2,230,'italic 500 15px '+F.s,'#4a5675');
 let fs=60;c.font=fs+'px '+F.sc;while(c.measureText(d.name).width>560&&fs>26){fs-=2;c.font=fs+'px '+F.sc}T(c,d.name||'Name of the Learner',W/2,292,fs+'px '+F.sc,NAVY);
 c.strokeStyle=GOLD;c.lineWidth=.8;c.beginPath();c.moveTo(W/2-190,304);c.lineTo(W/2+190,304);c.stroke();
 if(d.inst)T(c,d.inst,W/2,324,'italic 600 15px '+F.s,'#33405f');
 c.font='500 14.5px '+F.s;c.fillStyle='#2c3756';wrap(c,'for outstanding achievement in English vocabulary through the IQRA Vocab programme, having passed the mastery exam of '+(d.stx||setsTxt(d.sets))+' of '+d.fname+' with a score of '+d.x.p+'% ('+d.x.c+' of '+d.x.n+' questions correct) and a current learning streak of '+d.streak+' day'+(d.streak===1?'':'s')+'.',560).forEach((l,i)=>T(c,l,W/2,352+i*19,'500 14.5px '+F.s,'#2c3756'));
 const gl=W/2-(72+CQG+CQP)/2;
 seal(c,gl+36,468,36,d.x.p);if(d.demo||(d.auth&&!d.locked))mqPlaque(c,gl+72+CQG+CQP/2,468,d);
 sp0(c,'DATE OF ISSUE',120,452);T(c,dateTxt(d.dt),120,473,'700 16px '+F.s,NAVY,'left');T(c,'Certificate No. '+d.id,120,490,'500 10px '+F.u,'#6a7595','left');T(c,'Issued digitally by IQRA Vocab',120,503,'500 9px '+F.u,'#6a7595','left');
 signature(c,W-170,478,92);if(d.locked){c.save();c.translate(W/2,H/2);c.rotate(-.5);c.font='700 70px '+F.d;c.fillStyle='rgba(176,40,40,.16)';c.textAlign='center';c.fillText('NOT UNLOCKED',0,20);c.restore()}if(d.demo){c.save();c.translate(W/2,H/2);c.rotate(-.5);c.font='700 70px '+F.d;c.fillStyle='rgba(16,35,74,.09)';c.textAlign='center';c.fillText('SAMPLE',0,20);c.restore()}}
const sp0=(c,s,x,y)=>{c.fillStyle=GOLD;c.font='600 8px '+F.d;sp(c,s,x,y,3,'l')};
function head(c,W,sub,pg){c.fillStyle=NAVY;c.fillRect(0,0,W,86);c.fillStyle=gold(c,0,86,W,86);c.fillRect(0,86,W,3);drawLogo(c,34,22,44);c.fillStyle='#fff';c.font='700 18px '+F.d;sp(c,'IQRA VOCAB',90,50,4,'l');c.fillStyle='#e8c872';c.font='600 8px '+F.d;sp(c,sub,90,66,3,'l');T(c,dateTxt(),W-34,50,'600 11px '+F.u,'#fff','right')}
function foot(c,W,H,pg,n){c.strokeStyle='#d8dcea';c.lineWidth=.6;c.beginPath();c.moveTo(34,H-40);c.lineTo(W-34,H-40);c.stroke();T(c,'Generated on '+dateTxt(),34,H-24,'500 8.5px '+F.u,'#76809f','left');T(c,'iqravocab@gmail.com',W/2,H-24,'600 8.5px '+F.u,'#33405f');T(c,'Page '+(pg+1)+' / '+n,W-34,H-24,'500 8.5px '+F.u,'#76809f','right')}
function box(c,x,y,w,h,r,fill,line){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);if(fill){c.fillStyle=fill;c.fill()}if(line){c.strokeStyle=line;c.lineWidth=.8;c.stroke()}}
function who(c,d,y){box(c,34,y,527,48,8,'#f6f8fd','#dfe4f1');T(c,'LEARNER',48,y+17,'600 7.5px '+F.d,GOLD,'left');T(c,d.name||'—',48,y+37,'700 17px '+F.s,NAVY,'left');T(c,'INSTITUTION',330,y+17,'600 7.5px '+F.d,GOLD,'left');T(c,d.inst||'—',330,y+37,'600 14px '+F.s,'#33405f','left')}
function reportPage(c,d){const W=595.28,H=841.89;c.fillStyle='#fff';c.fillRect(0,0,W,H);drawLogo(c,W/2-170,H/2-175,340,.06,'#0a5560');head(c,W,'LEARNING PROGRESS REPORT');who(c,d,106);T(c,d.fname,34,166,'600 9.5px '+F.u,'#76809f','left');
 const k=[[d.streak,'DAY STREAK',GRN],[d.done,d.unit.toUpperCase()+'S COMPLETED',NAVY],[d.all.p+'%','OVERALL ACCURACY',GOLD],['Lv '+A.level(),A.xp()+' XP',NAVY]];k.forEach(([v,l,col],i)=>{const x=34+i*133;box(c,x,170,121,62,10,'#fff','#dfe4f1');T(c,String(v),x+60,203,'700 25px '+F.d,col);T(c,l,x+60,221,'600 6.8px '+F.d,'#76809f')});
 T(c,'ACCURACY BY '+d.unit.toUpperCase(),34,262,'700 9.5px '+F.d,NAVY,'left');const rows=d.rows;rows.slice(0,12).forEach((r,i)=>{const col=i%2,row=(i/2|0),x=34+col*270,y=278+row*30;T(c,d.unit+' '+(r.s+1),x,y+11,'700 10.5px '+F.u,NAVY,'left');box(c,x+50,y+3,138,10,5,'#eef1f8');box(c,x+50,y+3,Math.max(5,138*r.a.p/100),10,5,r.a.p>=A.rule.pct?GRN:'#e8890c');T(c,r.a.p+'%',x+195,y+12,'700 10.5px '+F.u,'#33405f','left');T(c,r.a.c+'/'+r.a.n,x+228,y+12,'500 8.5px '+F.u,'#76809f','left')});
 if(rows.length>12)T(c,'+ '+(rows.length-12)+' more '+d.unit.toLowerCase()+'s',561,262,'italic 9.5px '+F.s,'#76809f','right');
 if(!rows.length)T(c,'No quiz answers recorded yet.',34,292,'italic 12px '+F.s,'#76809f','left');
 let y=470;T(c,'RECENT QUIZ SCORES',34,y,'700 9.5px '+F.d,NAVY,'left');d.sess.slice(0,7).forEach((s,i)=>{const yy=y+12+i*21;if(i%2)box(c,34,yy-3,527,21,4,'#f6f8fd');T(c,dateTxt(s.t,1),44,yy+11,'500 10px '+F.u,'#4a5675','left');T(c,s.l,170,yy+11,'600 10.5px '+F.u,NAVY,'left');T(c,s.c+' / '+s.n,430,yy+11,'600 10.5px '+F.u,'#33405f','left');T(c,(s.n?Math.round(100*s.c/s.n):0)+'%',552,yy+11,'700 10.5px '+F.u,s.n&&100*s.c/s.n>=A.rule.pct?'#07935a':'#b86b00','right')});
 if(!d.sess.length)T(c,'No quizzes yet.',44,y+28,'italic 12px '+F.s,'#76809f','left');
 y=640;T(c,'NEEDS ATTENTION',34,y,'700 9.5px '+F.d,NAVY,'left');let x=34,yy=y+10;d.weak.slice(0,8).forEach(i=>{const w=A.word(i);if(!w)return;c.font='600 10.5px '+F.u;const tw=c.measureText(w.w.toLowerCase()).width+22;if(x+tw>561){x=34;yy+=24}box(c,x,yy,tw,19,9.5,'#fdf1e0');T(c,w.w.toLowerCase(),x+tw/2,yy+13,'600 10.5px '+F.u,'#8a4f00');x+=tw+6});
 if(!d.weak.length)T(c,'No weak words — excellent work.',34,y+24,'italic 12px '+F.s,'#07935a','left');
 signature(c,W-100,H-112,66);T(c,'Certificate status: '+(d.unlocked?'UNLOCKED':'locked (pass a set mastery exam)'),34,H-96,'600 9px '+F.u,d.unlocked?'#07935a':'#b86b00','left');foot(c,W,H,0,1)}
const PER=13;
function mistPages(d){const n=Math.max(1,Math.ceil(d.weak.length/PER));return Array.from({length:n},(_,p)=>c=>{const W=595.28,H=841.89;c.fillStyle='#fff';c.fillRect(0,0,W,H);drawLogo(c,W/2-170,H/2-175,340,.06,'#0a5560');head(c,W,'MISTAKE NOTEBOOK · WEAK WORDS');who(c,d,106);
 T(c,d.weak.length+' word'+(d.weak.length===1?'':'s')+' to revise',34,184,'700 13px '+F.s,NAVY,'left');T(c,d.fname,561,184,'600 9.5px '+F.u,'#76809f','right');
 d.weak.slice(p*PER,p*PER+PER).forEach((id,i)=>{const w=A.word(id);if(!w)return;const y=196+i*45;if(i%2)box(c,34,y-2,527,45,6,'#f6f8fd');
  T(c,w.w.toLowerCase(),44,y+16,'700 15px '+F.s,NAVY,'left');T(c,(w.p||'')+(w.t?'  ·  '+w.t:''),44,y+30,'italic 500 9.5px '+F.s,'#76809f','left');
  c.font='500 10.5px '+F.u;const l=wrap(c,w.d||'',300).slice(0,2);l.forEach((t,j)=>T(c,t,170,y+14+j*12,'500 10.5px '+F.u,'#2c3756','left'));
  if(w.b)T(c,w.b.length>34?w.b.slice(0,33)+'…':w.b,170,y+14+l.length*12+1,'500 10px '+F.bn,'#8a4f00','left');
  T(c,'missed ×'+MS()[id].n,552,y+16,'700 10px '+F.u,'#c0392b','right')});foot(c,W,H,p,n)})}
/* ---------- build pages / pdf ---------- */
function model(st){const ss=st.sets.slice().sort((a,b)=>a-b),pool=ss.length?ss:dataSets(),a=agg(ss.length?ss:dataSets());
 return{name:st.name.trim(),inst:st.inst.trim(),sets:ss,c:a.c,n:a.n,p:a.p,x:eAgg(ss),all:agg(pool),streak:A.streak(),id:certId(st.name.trim(),ss),fname:FI().name,unit:UNIT(),
  locked:!(ss.length&&((window.IQADM&&IQADM.unlocked())||ss.every(s=>sAward(s)))),done:dataSets().filter(s=>pass(acc(s))).length,unlocked:examSets().length>0,
  rows:pool.map(s=>({s,a:acc(s)})).filter(r=>r.a),sess:D.sess.filter(x=>x.f===FID()),weak:weak(st.scope)}}

const SPEC={master:{w:841.89,h:595.28,n:'Master-Award'},cert:{w:841.89,h:595.28,n:'Certificate'},report:{w:595.28,h:841.89,n:'Progress-Report'},mist:{w:595.28,h:841.89,n:'Mistake-Notebook'}};
function painters(mode,d){return mode==='master'?[c=>masterPage(c,d)]:mode==='cert'?[c=>certPage(c,d)]:mode==='report'?[c=>reportPage(c,d)]:mistPages(d)}
function mmodel(st){const R=MR(),r=R.award,dt=new Date(r?r.t:Date.now());
 return{name:st.name.trim(),inst:st.inst.trim(),fid:FID(),fname:mname(),sets:NS(),words:mWordsN(),unit:UNIT(),rec:r,id:'IQM-'+dt.getFullYear()+String(dt.getMonth()+1).padStart(2,'0')+String(dt.getDate()).padStart(2,'0')+'-'+certId(st.name.trim(),['m',r?r.t:0]).slice(-6)}}
/* Master Admin only: true while the Master Admin is signed in (a sign-out ends every bypass privilege) */
const isMA=()=>!!(window.IQADM&&IQADM.isMaster&&IQADM.isMaster());
const mid=(name,t)=>{const dt=new Date(t);return 'IQM-'+dt.getFullYear()+String(dt.getMonth()+1).padStart(2,'0')+String(dt.getDate()).padStart(2,'0')+'-'+certId(name,['m',t]).slice(-6)};
const mdl=st=>{
 const bp=st.bp&&isMA()?st.bp:null;
 if(st.mode==='master'){const d=mmodel(st);d.kind='M';
  if(bp&&bp.rec){d.rec=bp.rec;d.id=mid(d.name,bp.rec.t);d.auth=bp.auth}
  else if(d.rec)d.auth=authFor('m|'+d.fid+'|'+d.rec.t);
  return d}
 const d=model(st);d.kind='S';d.fid=FID();d.dt=Date.now();
 if(bp){d.x=bp.x;d.locked=!d.sets.length}
 if(!d.locked){const aw=d.sets.map(k=>sAward(k)),real=!bp&&aw.length&&aw.every(Boolean),u=a=>Array.from(new Set(a.filter(Boolean))).join(' + ');
  d.rec={t:d.dt,pct:d.x.p,n:d.x.n,right:d.x.c,name:bp?bp.name:u(aw.map(a=>a&&a.name))||'\u2014',code:bp?bp.code:u(aw.map(a=>a&&a.code))||'\u2014',hints:bp?0:aw.reduce((a,b)=>a+(b?b.hints|0:0),0),thr:null};
  d.auth=real?authFor('s|'+d.fid+'|'+d.sets.join(',')+'|'+aw.map(a=>a.t).join(',')):bp?bp.auth:(st.eph||(st.eph=newAuth()))}
 return d};
async function makePhoto(mode,d,prog){await fontsReady();const cv=draw(mode,d,0,4.5),bl=await new Promise(r=>cv.toBlob(r,'image/png'));cv.width=cv.height=0;prog&&prog(1);if(!bl)throw new Error('png');return bl}
function draw(mode,d,i,K){const s=SPEC[mode],cv=document.createElement('canvas');cv.width=Math.round(s.w*K);cv.height=Math.round(s.h*K);const c=cv.getContext('2d');c.scale(K,K);c.textBaseline='alphabetic';painters(mode,d)[i](c);return cv}
function PdfW(){const enc=new TextEncoder(),o=[];let n=0;this.alloc=()=>++n;this.put=(i,d,s)=>{o[i]={d,s:s==null?null:typeof s==='string'?enc.encode(s):s}};
 this.build=root=>{const p=[],x=[];let f=0;const add=v=>{const b=typeof v==='string'?enc.encode(v):v;p.push(b);f+=b.length};add('%PDF-1.5\n%\xE2\xE3\xCF\xD3\n');for(let i=1;i<=n;i++){const q=o[i];x[i]=f;if(q.s){add(i+' 0 obj\n<<'+q.d+'/Length '+q.s.length+'>>\nstream\n');add(q.s);add('\nendstream\nendobj\n')}else add(i+' 0 obj\n<<'+q.d+'>>\nendobj\n')}
  const xo=f;let t='xref\n0 '+(n+1)+'\n0000000000 65535 f \n';for(let i=1;i<=n;i++)t+=String(x[i]).padStart(10,'0')+' 00000 n \n';add(t+'trailer\n<</Size '+(n+1)+'/Root '+root+' 0 R/Info 3 0 R>>\nstartxref\n'+xo+'\n%%EOF');return new Blob(p,{type:'application/pdf'})}}
async function fontsReady(){if(!document.getElementById('iqc-fonts'))document.head.append(E('link',{id:'iqc-fonts',rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500;1,600&family=Great+Vibes&family=Hind+Siliguri:wght@500&display=swap'}));
 try{await Promise.race([Promise.all(['600 20px Cinzel','700 20px Cinzel','500 20px "Cormorant Garamond"','700 20px "Cormorant Garamond"','italic 500 20px "Cormorant Garamond"','20px "Great Vibes"','500 14px "Hind Siliguri"'].map(f=>document.fonts.load(f,'Aa অ'))),new Promise(r=>setTimeout(r,8000))])}catch(e){}await sigP}
async function makePdf(mode,d,prog){await fontsReady();const s=SPEC[mode],np=painters(mode,d).length,pdf=new PdfW(),cat=pdf.alloc(),pg=pdf.alloc(),inf=pdf.alloc(),kids=[];
 for(let i=0;i<np;i++){const cv=draw(mode,d,i,3),bl=await new Promise(r=>cv.toBlob(r,'image/jpeg',.94)),im=pdf.alloc(),ct=pdf.alloc(),pp=pdf.alloc();kids.push(pp+' 0 R');
  pdf.put(im,'/Type/XObject/Subtype/Image/Width '+cv.width+'/Height '+cv.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode',new Uint8Array(await bl.arrayBuffer()));
  pdf.put(ct,'','q '+s.w+' 0 0 '+s.h+' 0 0 cm /Im0 Do Q');pdf.put(pp,'/Type/Page/Parent '+pg+' 0 R/MediaBox[0 0 '+s.w+' '+s.h+']/Resources<</XObject<</Im0 '+im+' 0 R>>>>/Contents '+ct+' 0 R');cv.width=cv.height=0;prog&&prog((i+1)/np)}
 pdf.put(cat,'/Type/Catalog/Pages '+pg+' 0 R');pdf.put(pg,'/Type/Pages/Count '+np+'/Kids['+kids.join(' ')+']');
 const dt=new Date().toISOString().replace(/[-:T]/g,'').slice(0,14);pdf.put(inf,'/Title('+(s.n+' - IQRA Vocab').replace(/[()\\]/g,'')+')/Author(IQRA Vocab)/Producer(IQRA Vocab)/CreationDate(D:'+dt+')');return pdf.build(cat)}
/* ---------- overlay ---------- */
let openOv=null;
function openPanel(mode,preset,scope,opt){if(openOv)return;try{if((mode==='cert'||mode==='master')&&window.IQQL&&IQQL.certGate&&IQQL.certGate())return;}catch(e){}const st={mode,page:0,scope:scope==null?null:scope,name:WN(),inst:WI(),sets:preset?preset.slice():(mode==='cert'?examSets():dataSets().filter(s=>pass(acc(s)))),busy:false,url:null,fmt:(opt&&opt.fmt)||'pdf',bp:(opt&&opt.bypass)||null};if(!st.sets.length&&!preset&&mode!=='cert')st.sets=dataSets();
 const pv=E('div',{class:'iqc-pv'}),pn=E('span'),nav=E('div',{class:'iqc-nav'}),stt=E('div',{class:'iqc-stt'}),fn=E('div',{class:'iqc-fn'}),gen=E('button',{class:'iqc-btn p',type:'button'},ico('pdf'),'Generate PDF'),sv=E('div',{style:'display:none;gap:8px;grid-template-columns:1fr 1fr'});
 const ring=E('div',{class:'iqc-ring',html:'<svg viewBox="0 0 46 46"><circle cx="23" cy="23" r="19" fill="none" stroke="#e1e6f3" stroke-width="4"/><circle id="iqa" cx="23" cy="23" r="19" fill="none" stroke="#0DBE76" stroke-width="4" stroke-linecap="round" stroke-dasharray="119.4" stroke-dashoffset="119.4" transform="rotate(-90 23 23)"/></svg><b>0%</b>'});
 const mk=()=>E('div',{class:'iqc-ov',role:'dialog','aria-modal':'true','aria-label':'Certificate and reports'});const ov=mk();ov._bp=!!st.bp;
 const close=()=>{if(st.url)URL.revokeObjectURL(st.url);ov.remove();openOv=null;document.removeEventListener('keydown',key)},key=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',key);
 const nm=E('input',{id:'iqn',type:'text',autocomplete:'name',maxlength:'60',placeholder:'e.g. Md. Zakirul Islam Hasib',value:st.name}),ins=E('input',{id:'iqi',type:'text',maxlength:'70',placeholder:'e.g. University of Dhaka',value:st.inst});
 const seg=E('div',{class:'iqc-seg',role:'group'},[['cert','Certificate'],['report','Progress report'],['mist','Mistake notebook']].map(([k,l])=>E('button',{type:'button','data-k':k,onclick:()=>{st.mode=k;st.page=0;refresh()}},l)));
 const fseg=E('div',{class:'iqc-seg',role:'group','aria-label':'File format'},[['pdf','PDF'],['photo','Photo \u00b7 high resolution']].map(([k,l])=>E('button',{type:'button','data-k':k,onclick:()=>{st.fmt=k;refresh()}},l)));
 const setsBox=E('div',{class:'iqc-sets'}),setsF=E('div',{class:'iqc-f'},E('label',null,UNIT()+'s included in the certificate'),setsBox),idf=E('div',{class:'iqc-f'},E('label',{for:'iqn'},'Name of the certificate holder'),nm),inf=E('div',{class:'iqc-f'},E('label',{for:'iqi'},'Institution'),ins);
 let t0;const sched=()=>{clearTimeout(t0);t0=setTimeout(preview,160)};
 nm.addEventListener('input',()=>{st.name=nm.value;if(!st.bp){D.who.n=st.name;save()}reset();sched()});ins.addEventListener('input',()=>{st.inst=ins.value;if(!st.bp){D.who.i=st.inst;save()}reset();sched()});
 function reset(){fn.textContent='';sv.style.display='none';gen.style.display=''}
 async function preview(){await fontsReady();const d=mdl(st);const s=SPEC[st.mode];pv.style.setProperty('--ar',s.w/s.h);const cv=draw(st.mode,d,Math.min(st.page,painters(st.mode,d).length-1),1.5);pv.replaceChildren(cv);const np=painters(st.mode,d).length;nav.style.display=np>1?'flex':'none';pn.textContent='Page '+(st.page+1)+' / '+np;
  const a=agg(st.sets);if(st.mode==='cert'){const ok=!d.locked&&st.name.trim();stt.className='iqc-stt '+(d.locked?'no':'ok');stt.textContent=d.locked?(st.sets.length?'Locked · pass the mastery exam of '+setsTxt(st.sets.slice().sort((x,y)=>x-y))+' first. You need 80%, or 90% if you open any hint.':'Locked · pass a set mastery exam first. Open a set and tap the certificate button.'):(st.bp&&isMA()?'Unlocked by admin bypass \u00b7 this session only':'Unlocked · '+d.x.p+'% in the mastery exam of '+setsTxt(st.sets))+(st.name.trim()?'':' · enter the holder’s name');gen.disabled=!ok}
  else if(st.mode==='master'){stt.className='iqc-stt '+(d.rec?'ok':'no');stt.textContent=d.rec?(st.bp&&isMA()?'Unlocked by admin bypass \u00b7 this session only \u00b7 ':'Master award earned \u00b7 ')+d.rec.pct+'%'+(st.name.trim()?'':' \u00b7 enter the holder\u2019s name'):'Pass the master exam first to unlock this certificate.';gen.disabled=!(d.rec&&st.name.trim())}else if(st.mode==='mist'){stt.className='iqc-stt';stt.textContent=d.weak.length?d.weak.length+' weak words will be listed, most missed first.':'No weak words yet.';gen.disabled=!d.weak.length}else{stt.className='iqc-stt';stt.textContent='Streak, sets completed, accuracy by set, recent quiz scores and weak words.';gen.disabled=false}}
 function refresh(){[...seg.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===st.mode)));
  const phm=st.mode==='cert'||st.mode==='master';[...fseg.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===st.fmt)));fseg.style.display=phm?'':'none';seg.style.display='none';
  ov.querySelector('h2').textContent={master:'Master Award certificate',cert:'Set mastery certificate',report:'Progress report',mist:'Mistake notebook'}[st.mode]||'Certificate & reports';gen.replaceChildren(ico(phm&&st.fmt==='photo'?'img':'pdf'),'Generate '+(phm&&st.fmt==='photo'?'photo':'PDF'));
  idf.firstChild.textContent={report:'Name of the progress report holder',mist:'Name of the learner'}[st.mode]||'Name of the certificate holder';setsF.style.display=(st.mode==='mist'||st.mode==='master'||(st.bp&&isMA()))?'none':'';setsF.firstChild.textContent=st.mode==='cert'?UNIT()+'s included in the certificate':UNIT()+'s included';
  setsBox.replaceChildren(...(st.mode==='cert'?examSets():dataSets().length?dataSets():[]).map(s=>{const a=st.mode==='cert'?{p:sAward(s).pct}:acc(s),b=E('button',{type:'button','aria-pressed':String(st.sets.includes(s)),class:(st.mode==='cert'||pass(a))?'ok':'',onclick:()=>{const k=st.sets.indexOf(s);k<0?st.sets.push(s):st.sets.splice(k,1);refresh()}},UNIT()+' '+(s+1),E('em',null,a.p+'%'));return b}));if(st.mode==='cert'?!examSets().length:!dataSets().length)setsBox.textContent=st.mode==='cert'?'No set exam passed yet.':'No quiz answers yet.';
  reset();preview()}
 gen.addEventListener('click',async()=>{if(st.busy)return;if(st.bp&&!isMA()){fn.textContent='The admin session has ended.';refresh();return}st.busy=true;gen.disabled=true;const b=ring.querySelector('b'),arc=ring.querySelector('#iqa');ov.classList.add('iqc-busy');fn.textContent='Preparing…';
  try{const ph=(st.mode==='cert'||st.mode==='master')&&st.fmt==='photo',prg=p=>{b.textContent=Math.round(p*100)+'%';arc.style.strokeDashoffset=String(119.4*(1-p))},dd=mdl(st),blob=await (ph?makePhoto(st.mode,dd,prg):makePdf(st.mode,dd,prg));if(st.url)URL.revokeObjectURL(st.url);st.url=URL.createObjectURL(blob);const vs=(st.mode==='master'||st.mode==='cert')&&window.IQVER?await IQVER.publish(pubDoc(dd)).catch(()=>'queued'):'ok';
   const nmx=(st.name.trim()||'IQRA').replace(/[^\w\u0980-\u09FF]+/g,'_').replace(/^_+|_+$/g,'').slice(0,40),file=(st.mode==='cert'?'Cert_IQRA_':st.mode==='master'?'Cert_IQRA_Master_':'IQRA-'+SPEC[st.mode].n+'-')+nmx+(ph?'.png':'.pdf'),mime=ph?'image/png':'application/pdf';fn.textContent=file+' · '+(blob.size/1024|0)+' KB';gen.style.display='none';sv.style.display='grid';const fl=[new File([blob],file,{type:mime})];
   sv.replaceChildren(...[E('a',Object.assign({class:'iqc-btn p',href:st.url,download:file,style:'text-decoration:none'},{}),ico(ph?'img':'pdf'),ph?'Save photo':'Save PDF'),
    E('button',{class:'iqc-btn',type:'button',onclick:()=>{window.IQSHARE&&window.IQSHARE(fl.map(f=>({blob:f,name:f.name})),file)}},'Share'),
    vs==='signin'?E('div',{class:'iqc-qrn'},'Sign in with Google so that anyone who scans the QR code on this certificate can verify it online.'):vs==='queued'?E('div',{class:'iqc-qrn'},'Online verification switches on by itself as soon as you are online.'):null,vs==='signin'?E('button',{class:'iqc-btn',type:'button',style:'grid-column:1/-1',onclick:()=>{window.IQVER&&IQVER.signIn().then(()=>IQVER.publish(pubDoc(dd))).then(r=>{if(r==='ok')toast('Online verification is on for this certificate')}).catch(()=>toast('Sign-in did not finish'))}},'Sign in to switch on online verification'):null,
    ].filter(Boolean))}
  catch(e){fn.textContent='Could not create the PDF. Please try again.'}finally{st.busy=false;gen.disabled=false;ov.classList.remove('iqc-busy')}});
 nav.append(E('button',{type:'button',onclick:()=>{if(st.page>0){st.page--;preview()}}},'‹ Prev'),pn,E('button',{type:'button',onclick:()=>{st.page++;preview()}},'Next ›'));
 const panel=E('div',{class:'iqc-pn'},E('div',{class:'iqc-top'},E('h2',null,'Certificate & reports'),E('button',{class:'iqc-x',type:'button','aria-label':'Close',html:IC.x,onclick:close})),
  E('div',{class:'iqc-body'},E('div',{class:'iqc-stage'},pv,nav),E('div',{class:'iqc-ctl'},seg,fseg,idf,inf,setsF,stt,E('div',{class:'iqc-gen'},gen,ring),sv,fn)));
 ov.append(E('div',{class:'iqc-sc',onclick:close}),panel);document.body.append(ov);openOv=ov;refresh()}

/* ---------- Barron's quiz: the same quiz engine as the Word Smart folders, fed with Barron's words ---------- */
const BQ={on:false,sv:null,cs:null};let BQD=null;
function bqData(){
 if(BQD)return BQD;
 const Wd=[],R2={},idx={};let nx=BD.length*SZ;
 BD.forEach(wk=>wk.days.forEach((Dy,di)=>{
  Dy.words.forEach((x,k)=>{const i=(wk.n-1)*SZ+di*5+k;Wd[i]={i,w:x.w,p:x.p||'',d:x.d,b:x.b,x:[],o:[]};idx[bNorm(x.w)]=i});
  (Dy.sa||[]).forEach((a,j)=>{const wd=Wd[(wk.n-1)*SZ+di*5+a.k],sen=Dy.s[j],m=sen&&/_{4,}/.exec(sen);
   if(wd&&m)wd.x.push({n:1,l:0,s:[['t',sen.slice(0,m.index)],['h',String(a.a).split(' or ')[0]],['t',sen.slice(m.index+m[0].length)]]})})}));
 const ext={};
 const get=(name,d,b)=>{const k=bNorm(name);if(idx[k]!=null)return idx[k];if(ext[k]!=null)return ext[k];ext[k]=nx;Wd[nx]={i:nx,w:name.toUpperCase(),p:'',d:d||'',b:b||'',x:[],o:[]};return nx++};
 BD.forEach(wk=>wk.days.forEach((Dy,di)=>Dy.words.forEach((x,k)=>{
  const refs=bRefs(x.w);if(!refs.length)return;const r0=refs[0],rl=FOLDERS[r0.fi].rel[r0.w.i];if(!rl)return;
  const i=(wk.n-1)*SZ+di*5+k,conv=e=>{if(typeof e==='number'){const o=FOLDERS[r0.fi].words[e];return o?get(o.w,o.d,o.b):null}return e&&e.w?get(e.w,e.d,e.b):null};
  const s=(rl.s||[]).map(conv).filter(v=>v!=null&&v!==i),a=(rl.a||[]).map(conv).filter(v=>v!=null&&v!==i);
  if(s.length||a.length)R2[i]={s:[...new Set(s)],a:[...new Set(a)]}})));
 return BQD={W:Wd,REL:R2};
}
function bqEnter(){if(BQ.on)return;const B=bqData();BQ.sv={W,REL,SETN};W=B.W;REL=B.REL;SETN=BD.length;BQ.cs=store.get(EXK);store.set(EXK,store.get(EXK+'.bq'));BQ.on=true}
function bqLeave(){if(!BQ.on)return;store.set(EXK+'.bq',store.get(EXK));store.set(EXK,BQ.cs);W=BQ.sv.W;REL=BQ.sv.REL;SETN=BQ.sv.SETN;BQ.on=false;BQ.sv=null}
function bqRetry(l){bqEnter();try{exRun(l,exCfg())}finally{if(S.screen!=='exam')bqLeave()}}
function bqPanel(){
 bqEnter();let box;try{box=quizPanel()}finally{bqLeave()}
 ['click','input','change','focusout'].forEach(ev=>{box.addEventListener(ev,()=>bqEnter(),true);box.addEventListener(ev,()=>{if(S.screen!=='exam'&&S.screen!=='examres')bqLeave()})});
 const fix=()=>{const tw=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){const v=n.nodeValue,r=v.replace(/^Set (\d+)$/,(m,n)=>bwl(+n)).replace(/Choose sets/,'Choose weeks').replace(/\bin (\d+) sets\b/,'in $1 weeks').replace(/\bin 1 set\b/,'in 1 week').replace(/at least one set/,'at least one week');if(r!==v)n.nodeValue=r}};
 fix();new MutationObserver(fix).observe(box,{childList:true,subtree:true,characterData:true});return box}
function bq(){
 const box=bqPanel();
 const t=h('button',{class:'mttog'+(S.qOpen?' on':''),'aria-expanded':String(!!S.qOpen),onclick:()=>{S.qOpen=!S.qOpen;box.classList.toggle('open',S.qOpen);box.inert=!S.qOpen;t.setAttribute('aria-expanded',String(S.qOpen));t.classList.toggle('on',S.qOpen)}},icon('clock'),'Quiz',h('span',{class:'mtchev'},icon('chev')));
 return{btn:t,panel:box}}
/* ---------- hooks: wrapped, never replaced ---------- */
const _grade=grade;grade=function(i,ok,cap){if(cap===undefined){try{rec(i,ok);ms(i,ok,W[i]);save()}catch(e){}}return _grade.apply(this,arguments)};
const _ns=newSession;newSession=function(k,l,t){if(BQ.on){bqRetry(l);return}try{sess(t||'Practice');save()}catch(e){}return _ns.apply(this,arguments)};
const _cq=checkQuiz;checkQuiz=function(){let r=[],ttl='';try{const Z=S.quiz,q=Z&&Z.q;if(Z&&!Z.checked&&q){ttl=q.title||('Table '+q.n);r=q.it.map((it,i)=>[it.v,isCorrect(q,i,Z.assign),it.v>=0?W[it.v]:null])}}catch(e){}
 const o=_cq.apply(this,arguments);try{if(r.length){sess('Table \u00b7 '+ttl.replace(/^Table /,''));r.forEach(([v,ok,w])=>{if(v>=0&&w){rec(v,ok);ms(v,ok,w)}});cur=null;save()}}catch(e){}return o};
const _exf=exFinish;exFinish=function(){try{if(EX&&!EX.done){let c=0,n=0;EX.qs.forEach(q=>{if(q.unreached)return;const ok=q.sel===q.ans;n++;if(ok)c++;if(!EX.master)rec(q.wid,ok);ms(q.wid,ok,W[q.wid])});D.sess.unshift({t:Date.now(),l:EX.master?(EX.master.set!=null||EX.master.sets?'Set exam':'Master exam'):'Quiz',c,n,f:FID()});D.sess.length=Math.min(D.sess.length,60);cur=null;save();if(EX.master)mJudge()}}catch(e){}return _exf.apply(this,arguments)};
const _exp=exPick;exPick=function(){const r=_exp.apply(this,arguments);mPersist();return r};
const _exn=exNext;exNext=function(){const r=_exn.apply(this,arguments);mPersist();return r};
const _bap=bApply;bApply=function(Wk,Dy){let r=null;try{const q=S.bst-Dy.words.length-2;if(q>=10&&!S.bsaved&&S.bsc)r=(S.bsc.r||[]).slice()}catch(e){}
 const o=_bap.apply(this,arguments);try{if(r)r.forEach((v,q)=>{if(v==null)return;const k=q<5?Dy.sa[q].k:q-5,x=Dy.words[k];if(x)ms((Wk.n-1)*SZ+(S.bd-1)*5+k,v===1,x)});save()}catch(e){}return o};
const _rd=render;render=function(){if(BQ.on&&S.screen!=='exam'&&S.screen!=='examres')bqLeave();return _rd.apply(this,arguments)};
/* ---------- Master Admin quiz bypass ----------
   Works only while the Master Admin is signed in. It ends the quiz at once and unlocks the matching certificate for this admin session. It never calls the
   code that records answers, scores, mistakes, quiz history or awards, and it gives back the exam paper the quiz had marked as used. */
const bpOk=()=>!!(EX&&EX.bypass&&EX.bp&&isMA());
const bpo=()=>bpOk()?{bypass:EX.bp}:{};
function bypassNow(P,tc){
 if(!EX||EX.done||!isMA())return;
 clearInterval(EX_ID);EX_ID=0;
 const N=EX.qs.length,m=EX.master,t=Date.now(),q=EX.qs[EX.pos];
 P=P==null?100:P;const C=Math.round(P*N/100);
 q.spent=Math.min(q.limit,((tc||t)-EX.qStart)/1000);EX.qs.forEach((x,i)=>{if(i>EX.pos)x.unreached=true});
 EX.done=true;EX.bypass=true;EX.right=EX.qs.filter(x=>x.sel===x.ans).length;
 EX.bp={auth:newAuth(),t,n:N,x:{c:C,n:N,p:P}};
 if(m){
  (m.nu||[]).forEach(e=>{const R=e[0]==='M'?MR():SR(e[1]),k=e[0]==='M'?e[1]:e[2],i=R.used.indexOf(k);if(i>=0)R.used.splice(i,1)});
  D.run=null;save();
  EX.bp.name=m.name;EX.bp.code=m.code;
  EX.mres={t,set:m.set,sets:m.sets,k:m.k,name:m.name,code:m.code,right:C,n:N,hints:0,thr:80,pct:P,ok:true,bypass:true};
  if(m.set==null&&!m.sets)EX.bp.rec={t,pct:P,n:N,right:C,name:m.name,code:m.code,hints:0,thr:80}}
 go('examres')}
/* the Master Admin sets the score percentage the certificate will show, then every question is bypassed */
function bypassAsk(){
 if(!isMA()||!EX||EX.done)return;
 const tc=Date.now(),f=floatCard('iqc-ms'),inp=E('input',{type:'number',inputmode:'decimal',min:'0',max:'100',step:'0.1',value:'100',id:'iqbp',autocomplete:'on'}),
  msg=E('div',{class:'iqc-sm',style:'color:#b02828;min-height:1em',role:'alert'}),
  go=()=>{const v=parseFloat(String(inp.value).replace(',','.'));if(!(v>=0&&v<=100)){msg.textContent='Enter a percentage from 0 to 100.';return}f.close();if(EX&&!EX.done)bypassNow(Math.round(v*10)/10,tc)};
 f.body.replaceChildren(cdHead('crown','Score for the certificate',f),
  E('p',{class:'iqc-mgt'},'Set the score percentage this certificate will show. All remaining questions are bypassed and nothing is saved to the learner\u2019s records.'),
  E('div',{class:'iqc-f'},E('label',{for:'iqbp'},'Score obtained (%)'),inp),msg,
  E('button',{class:'iqc-b p iqc-big',type:'button',onclick:go},ico('crown'),'Bypass and issue certificate'),
  E('button',{class:'iqc-b iqc-big',type:'button',onclick:f.close},'Cancel'));
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}});
 setTimeout(()=>{try{inp.focus();inp.select()}catch(e){}},60)}
function bypassBtn(){if(!isMA()||!EX||EX.done)return null;
 return E('div',{class:'iqc-bp'},E('button',{class:'iqc-bpb',type:'button',onclick:bypassAsk},ico('crown'),'Bypass All Questions (Admin)'))}
/* signing out ends every bypass privilege at once: the certificate locks again and the normal learner rules apply */
if(window.IQADM)(IQADM._lo=IQADM._lo||[]).push(()=>{if(EX&&EX.bypass){EX.bypass=false;EX.bp=null;if(EX.mres&&EX.mres.bypass)EX.mres=null}if(openOv&&openOv._bp){const x=openOv.querySelector('.iqc-x');if(x)x.click()}});
(function(){if(document.getElementById('iqc-bp-css'))return;const s=document.createElement('style');s.id='iqc-bp-css';s.textContent='.iqc-bp{display:flex;justify-content:center;margin:14px 0 4px}.iqc-bpb{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:14px;border:1.5px dashed #b08a3e;background:color-mix(in srgb,#ecd089 22%,transparent);color:var(--ink,#10234a);font:700 .9rem/1.2 var(--f-ui,inherit);cursor:pointer}.iqc-bpb:hover{background:color-mix(in srgb,#ecd089 40%,transparent)}.iqc-bpb svg{width:18px;height:18px}';document.head.append(s)})();
/* start loading the certificate fonts (the curly name font) early, so they are ready when a certificate is drawn */
setTimeout(()=>{try{fontsReady()}catch(e){}},1500);
load();
/* ---------- Certificate studio (admin): the same Master Award and Set Mastery certificates a learner earns ---------- */
const STA={},stAuth=k=>STA[k]||(STA[k]=newAuth());
async function studioCanvas(o,K){await fontsReady();
 const fi=Math.min(Math.max(+o.fi||0,0),FOLDERS.length-1),f=FOLDERS[fi],B=!!f.custom,unit=B?'Week':'Set',t=o.t||Date.now(),name=String(o.name||'').trim(),inst=String(o.inst||'').trim(),
  pct=Math.max(0,Math.min(100,+o.pct||0)),nq=Math.max(1,Math.round(+o.n||1)),right=Math.round(pct*nq/100),
  nw=B?BD.reduce((a,w)=>a+w.days.reduce((b,d)=>b+d.words.length,0),0):f.words.length;
 if(o.kind==='master'){const dt=new Date(t),pp=(MSETD[f.id]||MSETD['word-smart-1'])[0];
  return draw('master',{name,inst,fid:f.id,fname:f.name.replace(/\s+words you need to know$/i,''),sets:f.sets,words:nw,unit,
   rec:{t,pct,n:nq,right,name:o.paper||pp[0],code:o.code||pp[1]},kind:'M',auth:stAuth(['m',fi,name,t,pct,nq].join('|')),
   id:'IQM-'+dt.getFullYear()+String(dt.getMonth()+1).padStart(2,'0')+String(dt.getDate()).padStart(2,'0')+'-'+certId(name,['m',t]).slice(-6)},0,K||3)}
 const ss=[...new Set(String(o.sets||'1').split(/[^0-9]+/).filter(Boolean).map(x=>+x-1).filter(x=>x>=0&&x<f.sets))].sort((a,b)=>a-b);if(!ss.length)ss.push(0);
 const stx=ss.length===1?unit+' '+(ss[0]+1):unit+'s '+ss.map(s=>s+1).join(', ').replace(/, (\d+)$/,' & $1');
 const sx={c:right,n:nq,p:Math.round(pct)},sk=Math.max(0,Math.round(+o.streak||0));
 return draw('cert',{name,inst,sets:ss,stx,x:sx,streak:sk,id:certId(name,ss),fname:f.name,unit,locked:false,dt:t,kind:'S',fid:f.id,rec:{t,pct:sx.p,n:nq,right,name:'\u2014',code:'\u2014',hints:0,thr:null},auth:stAuth(['s',fi,name,t,pct,nq,ss.join(',')].join('|'))},0,K||3)}
return{pair,setBoxes,bq,open:openPanel,masterBanner,resRow,bypassBtn,clock,lockedSet,lockPop,studio:studioCanvas};

})();
applyFs();
initSearch();
touchDay();
render();
window.__IQQLB={mastery:function(fid,sets){var k=-1,i;for(i=0;i<FOLDERS.length;i++)if(FOLDERS[i]&&FOLDERS[i].id===fid)k=i;if(k<0)return{ok:false};useFolder(k);
  var s=sets&&sets.length?sets[0]:Math.floor(Math.random()*SETN);if(!(s>=0&&s<SETN))return{ok:false};if(!window.__IQOSM)return{ok:false};window.__IQOSM(s);return{ok:true,set:s};},start:function(fid,sets,o){var k=-1,i,s;for(i=0;i<FOLDERS.length;i++){if(FOLDERS[i]&&FOLDERS[i].id===fid){k=i;break;}}
  if(k<0)return{ok:false,why:'folder'};useFolder(k);o=o||{};var ok=[];
  if(sets&&sets.length){sets.forEach(function(x){if(Number.isInteger(x)&&x>=0&&x<SETN&&ok.indexOf(x)<0)ok.push(x);});}else{for(s=0;s<SETN;s++)ok.push(s);}
  ok.sort(function(a,b){return a-b;});
  if(!ok.length){try{render();}catch(e){}return{ok:false,why:'sets'};}
  var cfg={sets:ok,n:o.n>0?Math.min(o.n,999):20,pace:(o.pace&&PACE[o.pace])?o.pace:'standard',types:Object.assign({gap:true,mean:true,syn:true,ant:true},o.types||{}),total:o.total||0};
  var pool=exEligible(cfg);if(!pool.length){try{render();}catch(e){}return{ok:false,why:'empty'};}
  var n=cfg.total?cfg.n:Math.min(cfg.n,pool.length);/* every scan = a new paper: words not yet asked (or asked longest ago) come first */
  var key='iq.qr.seen.'+fid+'.'+ok.join('-'),m={};try{m=JSON.parse(localStorage.getItem(key))||{};}catch(e){}
  var r=(m._r||0)+1,paper=shuffle(pool).sort(function(a,b){return(m[a.i]||0)-(m[b.i]||0);}).slice(0,n);
  var more=shuffle(pool).sort(function(a,b){return exAvail(b,cfg.types).length-exAvail(a,cfg.types).length;});
  while(paper.length<n)paper=paper.concat(more.slice(0,n-paper.length));
  /* questions already answered on the quiz site's quick-start page */
  var first=(o.first||[]).filter(function(a){return W[a.i]&&W[a.i].w===a.w&&a.opts.every(function(x){return W[x];});}).slice(0,n-1);
  if(first.length){cfg.first=first;cfg.elapsed=o.elapsed||0;var got=first.map(function(a){return a.i;});
    paper=paper.filter(function(w){return got.indexOf(w.i)<0;}).slice(0,n-first.length).concat(first.map(function(a){return W[a.i];}));}
  paper.forEach(function(w){m[w.i]=r;});m._r=r;try{localStorage.setItem(key,JSON.stringify(m));}catch(e){}
  exRun(shuffle(paper),cfg);return{ok:true,n:n};}};
window.__IQGD={C:C,P:function(){return P;},serialize:serialize,mergeP:mergeP,migrate:migrate,plainOf:plainOf,adopt:adopt,persist:persist,render:render,toast:toast,refreshChip:refreshChip,pausedOk:true};
cloudInit();
})();

