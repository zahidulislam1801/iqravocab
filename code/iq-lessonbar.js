
/* =====================================================================
   IQ-LESSONBAR · reads the app only through window.__IQAPP and the DOM. No app code is changed.
   1. Lesson card footer: [+ Add example][reference details ...] on ONE line, buttons auto-shrink to fit; one button per
      reference book when a word is in more than one; then Closest / Opposite; extra commentary (Exam ...) last.
   2. Note icon (left of the tag icon, same size) replaces the Add note button; a green dot shows when a note exists.
   3. Fixed bottom bar: New word (red) · Still learning (yellow) · I know this (green), Leitner boxes 0-4
      with the app's own INTERVAL [0,1,3,7,21] days.
   4. Barron's 1100 word cards use the same layout and bar (progress kept in localStorage 'iq.lb.b' / 'iq.lb.bn').
   ===================================================================== */
(function(){'use strict';
if(window.IQLB)return;
const NOTE_IMG='data:image/png;base64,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';
const A=()=>window.__IQAPP,INT=[0,1,3,7,21],LSB='iq.lb.b',LSN='iq.lb.bn';
const DAY=864e5,today=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/DAY);};
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{};}catch(e){return {};}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const h=(tag,a,...kids)=>{const e=document.createElement(tag);for(const k in(a||{})){const v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}kids.flat(9).forEach(c=>c!=null&&c!==false&&e.append(c.nodeType?c:document.createTextNode(c)));return e;};
const nz=x=>(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,'');
const SV={new:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
 learn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>',
 know:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'};
const BOOK='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/></svg>';
const LAB={new:'New word',learn:'Still learning',know:'I know this'};
window.bsl=function(B,n){return B?bwl(n):'Set '+n};
window.bwl=function(n){return n>46?'Bonus Week '+'AB'[n-47]:'Week '+n};
let BD=null;const bdata=()=>{if(BD)return BD;try{BD=JSON.parse(document.getElementById('bdata').textContent);}catch(e){BD=[];}return BD;};

/* Leitner grading: New word -> box 0, due today · Still learning -> box held (one down from box 2+), due tomorrow · I know this -> one box up, next review after INTERVAL[box] days */
function grade(rec,kind){const cur=rec&&rec.b>0?rec.b:0,d=today();let b,due;
  if(kind==='new'){b=0;due=d;}
  else if(kind==='learn'){b=cur>=2?cur-1:cur;due=d+1;}
  else{b=Math.min(4,cur+1);due=d+INT[b];}
  return{b,due,t:Date.now(),m:kind};}

/* one-line footer: shrink the font (down to 10.5px) until every button fits; then drop the word "details" and shrink again (down to 9px) */
function fit(foot){
  if(!foot||!foot.isConnected)return;
  const over=()=>foot.scrollWidth>foot.clientWidth+1||[...foot.children].some(b=>b.scrollWidth>b.clientWidth+1);
  const shrink=min=>{let fs=12.5;foot.style.setProperty('--lb-fs',fs+'px');while(over()&&fs>min){fs-=.5;foot.style.setProperty('--lb-fs',fs+'px');}return !over();};
  foot.classList.remove('short');
  if(shrink(10.5))return;
  foot.classList.add('short');shrink(9);
}
addEventListener('resize',()=>document.querySelectorAll('.lb-foot').forEach(fit));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>document.querySelectorAll('.lb-foot').forEach(fit));

function sizeFoot(card){const m=card.closest('main');if(m)m.classList.add('lb-has');}

/* note icon in the card's top-right tool group, left of the tag icon */
function noteIcon(card,ta,click){
  card._lb={ta,click};
  const dot=h('i',{class:'dot'}),b=h('button',{type:'button',class:'say tgb lb-note','aria-label':'Your note for this word',title:'Note',onclick:click},h('img',{src:NOTE_IMG,alt:'',draggable:'false'}),dot);
  const sync=()=>{dot.hidden=!(ta&&ta.value.trim());};if(ta)ta.addEventListener('input',sync);sync();
  const tgw=card.querySelector('.tgw'),tgb=tgw&&tgw.querySelector('.tgb');
  if(tgb){const r=tgb.getBoundingClientRect();if(r.width>0){b.style.width=r.width+'px';b.style.height=r.height+'px';}
    let g=tgb.parentElement;if(!g.classList.contains('lb-tg')){g=h('div',{class:'lb-tg'});tgb.replaceWith(g);g.append(tgb);}g.insertBefore(b,tgb);}
  else{b.classList.add('abs');card.append(b);}
}

function statusBar(mid,onPick,activeKind){
  [...mid.children].forEach(c=>c.classList.add('lb-orig'));mid.classList.add('lb-mid');
  ['new','learn','know'].forEach(k=>{mid.append(h('button',{type:'button',class:'lb-b '+k+(activeKind===k?' on':''),'aria-label':LAB[k],onclick:()=>onPick(k)},h('span',{class:'c',html:SV[k]}),h('span',{class:'t'},LAB[k])));});
}

/* reference buttons: one per book that contains the word */
const segNode=sg=>sg[0]==='t'?sg[1]:sg[0]==='h'?h('mark',null,sg[1]):h('span',{class:'gw'},sg[1],h('span',{class:'g'},sg[2]));
function refBox(r){
  const w=r.w,ex=(w.x||[]).map(e=>h('div',{class:'ex'},e.s.map(segNode))),nt=(w.o||[]).map(t=>h('div',{class:'note'},t));
  return h('div',{class:'dbox lb-refbox'},h('span',{class:'lab'},'From '+r.name),h('div',{class:'dm'},w.d||''),h('div',{class:'dbn'},w.b||''),ex.length?h('div',{class:'lb-rex'},ex):null,nt);
}
function refButtons(foot,refs){
  const all=[];
  refs.forEach(r=>{const box=refBox(r);
    const b=h('button',{type:'button',class:'lb-refbtn','aria-expanded':'false',onclick:()=>{if(window.__IQFC&&window.__IQFC.open){const bx=refBox(r);bx.classList.add('show');window.__IQFC.open(r.name,'ref',bd=>bd.append(bx));return;}const s=!box.classList.contains('show');all.forEach(o=>{o.box.classList.remove('show');o.b.setAttribute('aria-expanded','false');});if(s){box.classList.add('show');b.setAttribute('aria-expanded','true');}}},
      h('span',{html:BOOK,style:'display:inline-flex'}),h('span',{class:'tx'},r.name),h('span',{class:'dt'},' details'));
    foot.append(b);all.push({b,box});});
  return h('div',{class:'lb-refboxes'},all.map(o=>o.box));
}
function otherRefs(fi0,word){const a=A(),k=nz(word),out=[];
  a.FOLDERS.forEach((F,fi)=>{if(fi===fi0)return;const w=F.words.find(x=>nz(x.w)===k);if(w)out.push({fi,name:F.name,w});});return out;}


/* the note opens as its own card (nothing scrolls); Save writes it into the same note field the app already stores */
let NOTE=null;
function openNote(card,ta){
  if(!ta)return;if(NOTE)NOTE();
  const wEl=card.querySelector('.word'),word=wEl?wEl.textContent.trim():'',prev=document.activeElement,bo=document.body.style.overflow;
  const area=h('textarea',{class:'lbn-area',rows:'7',maxlength:'800',placeholder:'Write what helps you remember this word…','aria-label':'Your note for '+word});area.value=ta.value;
  const count=h('span',{class:'lbn-count'}),upd=()=>{count.textContent=area.value.length+' / 800';};area.addEventListener('input',upd);upd();
  const x=h('button',{type:'button',class:'lbn-x','aria-label':'Close',onclick:()=>close()},'×');
  const save=h('button',{type:'button',class:'lbn-save',onclick:()=>{
    ta.value=area.value.trim()?area.value:'';ta.dispatchEvent(new Event('input',{bubbles:true}));
    save.classList.add('ok');save.textContent='Saved ✓';setTimeout(close,420);}},'Save note');
  const clr=ta.value.trim()?h('button',{type:'button',class:'lbn-clear',onclick:()=>{area.value='';upd();area.focus({preventScroll:true});}},'Clear'):null;
  const hue=card.style.getPropertyValue('--h');
  const box=h('div',{class:'lbn-card',role:'dialog','aria-modal':'true','aria-label':'Note for '+word,style:hue?'--h:'+hue:null},
    h('div',{class:'lbn-h'},h('span',{class:'lbn-ic'},h('img',{src:NOTE_IMG,alt:'',draggable:'false'})),h('div',null,h('small',null,'YOUR NOTE'),h('b',null,word)),x),
    area,h('div',{class:'lbn-f'},count,clr,h('button',{type:'button',class:'lbn-cancel',onclick:()=>close()},'Cancel'),save));
  const scrim=h('div',{class:'lbn-scrim',onclick:()=>close()}),ov=h('div',{class:'lbn-ov'},scrim,box);
  function onk(e){if(e.key==='Escape'){e.stopPropagation();close();}}
  function close(){document.removeEventListener('keydown',onk,true);ov.remove();document.body.style.overflow=bo;NOTE=null;if(prev&&prev.focus)try{prev.focus({preventScroll:true});}catch(e){}}
  document.body.style.overflow='hidden';document.body.append(ov);document.addEventListener('keydown',onk,true);NOTE=close;
  setTimeout(()=>{try{area.focus({preventScroll:true});area.setSelectionRange(area.value.length,area.value.length);}catch(e){}},60);
}

/* ---------- Word Smart 1/2, GRE 333, IBA Q Bank ---------- */
function study(card){
  const a=A(),main=card.closest('main'),exs=card.querySelector(':scope>.exs');if(!exs)return;
  const cx=exs.querySelector(':scope>.cxadd'),ws=card.querySelector(':scope>.gre-ws'),rel=card.querySelector(':scope>.rel');
  const addBtn=cx&&cx.querySelector('.cxbtn'),wsBtn=ws&&ws.querySelector('.gre-wsbtn'),notes=[...exs.querySelectorAll(':scope>.note')];
  const st=a.S.study,i=st&&st.list?st.list[st.idx]:null,cw=i!=null?a.FOLDERS[a.CUR].words.find(x=>x.i===i)||a.FOLDERS[a.CUR].words[i]:null;
  const refs=cw?otherRefs(a.CUR,cw.w):[];
  const foot=h('div',{class:'lb-foot'});if(addBtn)foot.append(addBtn);
  let boxes=null;
  if(wsBtn&&refs.length>=2){boxes=refButtons(foot,refs);ws.classList.add('lb-hide');}   /* several references: one button each */
  else if(wsBtn)foot.append(wsBtn);                                                        /* one reference: the app's own button */
  let last=exs;if(foot.children.length){last.after(foot);last=foot;}
  if(cx){last.after(cx);last=cx;}if(boxes){last.after(boxes);last=boxes;}if(ws){last.after(ws);last=ws;}if(rel)last=rel;
  last.after(h('div',{class:'lb-extra'},notes));
  card.classList.add('lb-on');sizeFoot(card);fit(foot);
  const sbar=main.querySelector(':scope>.navrow.sbar');if(!sbar)return;
  const mid=sbar.querySelector(':scope>.mid'),nb=sbar.querySelector(':scope>.notebtn'),ta=main.querySelector('.notewrap .notearea');
  const orig=mid?[...mid.querySelectorAll(':scope>.btn')]:[];
  if(mid&&orig.length>=2){
    const rec=i!=null?a.P.w[i]:null;
    statusBar(mid,k=>{
      const s=a.S.study;
      if(s&&!s.lk&&s.list){const j=s.list[s.idx],P=a.P;P.w[j]=grade(P.w[j],k);try{a.persist();}catch(e){}}
      (k==='know'?orig[1]:orig[0]).click();   /* the app's own handler: locks, practice count, next card */
    },rec&&rec.m);
  }
  if(nb){nb.classList.add('lb-hide');noteIcon(card,ta,()=>openNote(card,ta));}
}

/* ---------- Barron's 1100 ---------- */
function barron(card){
  const a=A(),S=a.S;
  let x=null;try{x=bdata()[S.bw-1].days[S.bd-1].words[S.bst];}catch(e){}
  if(!x)return;
  const wsref=card.querySelector(':scope>.wsref'),head=card.querySelector(':scope>.head');if(!head)return;
  const mean=wsref?wsref.querySelector(':scope>.mean'):card.querySelector(':scope>.mean');
  const exs=wsref?wsref.querySelector(':scope>.exs'):null,rel=wsref?wsref.querySelector(':scope>.rel'):null;
  const notes=exs?[...exs.querySelectorAll(':scope>.note')]:[];
  const key='b:'+nz(x.w);
  /* references = the books named by the green pills on the card */
  const seen=new Set(),refs=[...head.querySelectorAll('.pill.good')].map(p=>p.textContent.trim()).map(n=>{
    const fi=a.FOLDERS.findIndex(F=>F.name===n);if(fi<0||seen.has(fi))return null;seen.add(fi);
    const w=a.FOLDERS[fi].words.find(z=>nz(z.w)===nz(x.w));return w?{fi,name:n,w}:null;}).filter(Boolean);
  /* the word object that user-added examples are saved to (a Word Smart word if linked, otherwise a stand-in) */
  let rw=null;if(wsref)[0,1].some(fi=>{rw=a.FOLDERS[fi].words.find(w=>nz(w.w)===nz(x.w))||null;return rw;});
  const IQX=window.IQX,pw=rw||{w:x.w,x:[]};
  const done=()=>{const y=window.scrollY;a.render();window.scrollTo(0,y);};
  let last=head;
  if(mean){head.after(mean);last=mean;}
  if(exs){exs.querySelectorAll(':scope>.note').forEach(n=>n.remove());last.after(exs);last=exs;}
  else if(IQX&&!rw){
    const own=IQX.mine(x.w),box=h('div',{class:'lb-exs'},own.map(e=>h('div',{class:'ex cxex'},e.s.map(sg=>sg[0]==='h'?h('mark',null,sg[1]):sg[1]),IQX.delBtn(pw,e,done))));
    last.after(box);last=box;
  }
  const foot=h('div',{class:'lb-foot'});let cx=null,boxes=null;
  if(IQX){cx=IQX.btn(pw,done);const ab=cx.querySelector('.cxbtn');if(ab)foot.append(ab);}
  if(refs.length)boxes=refButtons(foot,refs);
  if(foot.children.length){last.after(foot);last=foot;}
  if(cx){last.after(cx);last=cx;}if(boxes){last.after(boxes);last=boxes;}
  if(rel){last.after(rel);last=rel;}
  last.after(h('div',{class:'lb-extra'},notes));
  if(wsref)wsref.remove();
  card.classList.add('lb-on');sizeFoot(card);fit(foot);
  /* note + status bar, built like the Word Smart ones */
  const nts=lsGet(LSN),ta=h('textarea',{class:'notearea',placeholder:'Your note for this word…',maxlength:'800','aria-label':'Note for this word'});ta.value=nts[key]||'';
  let tm;ta.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{const o=lsGet(LSN),v=ta.value;if(v.trim())o[key]=v;else delete o[key];lsSet(LSN,o);},300);});
  const box=h('div',{class:'notebox'},h('div',{class:'noteinner'},ta));box.inert=true;
  const nb=h('button',{type:'button',class:'notebtn lb-hide','aria-expanded':'false',onclick:()=>{const o=box.classList.toggle('open');box.inert=!o;nb.setAttribute('aria-expanded',String(o));if(o)setTimeout(()=>ta.focus({preventScroll:true}),380);}},'Note');
  const mid=h('div',{class:'mid'});['x','y'].forEach(()=>mid.append(h('button',{class:'btn',type:'button'})));
  const sbar=h('div',{class:'navrow sbar',style:'justify-content:flex-start'},nb,mid),nw=h('div',{class:'notewrap'},box);
  card.after(sbar,nw);
  const marks=lsGet(LSB);
  statusBar(mid,k=>{
    if(!S.bwLk){const o=lsGet(LSB);o[key]=grade(o[key],k);lsSet(LSB,o);}
    const nx=document.querySelector('.ln-arrow.r');if(nx)nx.click();   /* the app's own next-card handler (handles the lock too) */
  },marks[key]&&marks[key].m);
  noteIcon(card,ta,()=>openNote(card,ta));
}

let ra=0,mo=null;
function run(){
  const r=document.getElementById('app')||document.body;
  if(mo)mo.disconnect();
  try{
    r.querySelectorAll('article.wcard.lw:not(.lb-on):not(.lb-bad)').forEach(c=>{
      try{(c.classList.contains('bl')?barron:study)(c);}catch(e){c.classList.add('lb-bad');if(window.console)console.warn('IQLB',e);}
    });
    /* if the app redraws the tag group, put the note icon back */
    r.querySelectorAll('article.wcard.lb-on').forEach(c=>{if(c._lb&&!c.querySelector('.lb-note'))noteIcon(c,c._lb.ta,c._lb.click);});
  }finally{if(mo)mo.observe(r,{childList:true,subtree:true});}
}
const sched=()=>{cancelAnimationFrame(ra);ra=requestAnimationFrame(run);};
function start(){if(!A()){setTimeout(start,200);return;}const r=document.getElementById('app')||document.body;mo=new MutationObserver(sched);mo.observe(r,{childList:true,subtree:true});run();}
window.IQLB={run,grade};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
