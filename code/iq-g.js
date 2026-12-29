
(function(){'use strict';
if(window.__IQG1)return;window.__IQG1=1;
var root=document.documentElement;
/* 1 · reveal animation bug: words stayed invisible after the effect finished */
function hookFx(){var o=window.IQFXR;if(!o||o.__g)return;var w=function(box,done){return o(box,function(){try{[].forEach.call(box.querySelectorAll('.iqr-w'),function(s){s.style.opacity='';s.style.visibility='';});}catch(e){}if(done)done();});};w.__g=1;window.IQFXR=w;}
/* 2 · remember how many extra examples a card has (blank ones are dropped) */
function hookFill(){var q=window.IQ28;if(!q||!q.fill||q.fill.__g)return;var o=q.fill;var w=function(card,items){var r=o.apply(this,arguments);try{if(Array.isArray(r)){r=r.filter(function(it){return Array.isArray(it)?it.some(function(sg){return String((sg&&sg[1])||'').trim();}):!!it;});if(card&&card.dataset)card.dataset.iqgN=r.length;}}catch(e){}return r;};w.__g=1;q.fill=w;}
function hooks(){hookFx();hookFill();}
function fix(card){
 var ex=card.querySelector('.exs .ex'),st;
 if(ex&&card.__iqgEx!==ex){card.__iqgEx=ex;st=getComputedStyle(ex);card.style.setProperty('--iqg-fs',st.fontSize);card.style.setProperty('--iqg-ff',st.fontFamily);card.style.setProperty('--iqg-lh',st.lineHeight);card.style.setProperty('--iqg-fw',st.fontWeight);}
 var mb=card.querySelector('.lm-more .tx'),n=parseInt(card.dataset.iqgN,10);
 if(mb&&n){var t=n===1?'See more 1 example':'See more '+n+' examples';if(mb.textContent!==t)mb.textContent=t;}
 var k=card.querySelector('.iqk-panel:not(.iqg-keyc)'),gd=card.querySelector('.wp-gd'),kc=card.querySelector('.iqg-keyc');
 if(k&&gd&&!kc){kc=k.cloneNode(true);kc.hidden=false;kc.removeAttribute('inert');kc.classList.add('iqg-show','iqg-keyc','in');
  [].forEach.call(kc.querySelectorAll('[id]'),function(x){x.removeAttribute('id');});gd.after(kc);}
 else if(kc&&gd&&gd.nextElementSibling!==kc)gd.after(kc);
 var word=(card.querySelector('.head .word')||{}).textContent||'';
 var g0=card.querySelector('.iqg-glance');if(g0)g0.remove();
}
/* 3 · Closest words / Antonym : one open at a time, one word detail at a time */
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
 var rb=t.closest('.relbtn'),ch=t.closest('.rchip.g28c');if(!rb&&!ch)return;
 var rc=(rb||ch).closest('.relcols');if(!rc)return;
 setTimeout(function(){
  if(rb){if(rb.getAttribute('aria-expanded')==='true')[].forEach.call(rc.querySelectorAll('.relbtn[aria-expanded="true"]'),function(o){if(o!==rb)o.click();});}
  else{var open=ch.getAttribute('aria-expanded')==='true';
   [].forEach.call(rc.querySelectorAll('.rit'),function(r){r.classList.remove('iqg-open');});
   if(open){var r=ch.closest('.rit');if(r)r.classList.add('iqg-open');
    [].forEach.call(rc.querySelectorAll('.rchip[aria-expanded="true"]'),function(o){if(o!==ch)o.click();});}}
 },0);},true);
/* 4 · the lesson design (cream) is the one design; dark = the same design in night colours */
var mine=false,intended=null,lastSet=null,capLS=null;
function lsPal(){try{return localStorage.getItem('vc.shobdo.pal');}catch(e){return null;}}
function cardVis(){var c=document.querySelector('article.wcard');return !!(c&&c.offsetParent!==null&&c.querySelector('.iqb-star,.say.tgic,.vfl-wb'));}
function lock(){
 var vis=cardVis(),th=root.getAttribute('data-theme'),pal=root.getAttribute('data-pal');
 root.classList.toggle('iqg-nohdr',vis);
 if(vis){
  if(!mine){mine=true;intended={pal:pal,theme:th};capLS=lsPal();}
  else{if(th!==lastSet.theme)intended.theme=th;if(pal!==lastSet.pal)intended.pal=pal;}
  if(pal!=='cream')root.setAttribute('data-pal','cream');
  if(th!=='light')root.setAttribute('data-theme','light');
  lastSet={pal:'cream',theme:'light'};
  root.classList.toggle('iqg-night',intended.theme==='dark');
  if(root.classList.contains('v56-hdr'))root.classList.remove('v56-hdr');
  if(root.classList.contains('mcw-open')&&!root.classList.contains('v56-lesson'))root.classList.add('v56-lesson');
 }else if(mine){mine=false;root.classList.remove('iqg-night');
  var cur=lsPal(),wantP=(cur!==capLS&&cur)?cur:intended.pal;
  if(intended.theme)root.setAttribute('data-theme',intended.theme);
  if(intended.theme==='dark'){root.removeAttribute('data-pal');}
  else if(wantP)root.setAttribute('data-pal',wantP);else root.removeAttribute('data-pal');}
}
/* Light / dark chosen from the 4-square menu: flip the real app theme, keep the lesson design */
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var it=t.closest('.v56-it[data-s*="Switch light"]');if(!it||!mine)return;
 e.stopImmediatePropagation();e.preventDefault();var sh=document.querySelector('.v56-sheet');if(sh)sh.classList.remove('on');
 root.setAttribute('data-theme',intended.theme||'light');if(intended.theme==='dark')root.removeAttribute('data-pal');
 var bt=document.querySelector('header [aria-label^="Switch light"]');if(bt)bt.click();
 setTimeout(function(){var nt=null;try{nt=JSON.parse(localStorage.getItem('shobdo.theme'));}catch(x){}if(nt!=='dark'&&nt!=='light')nt=root.getAttribute('data-theme');intended.theme=nt;if(nt==='light'&&(!intended.pal||intended.pal===null))intended.pal=root.getAttribute('data-pal')||'cream';lastSet={pal:root.getAttribute('data-pal'),theme:root.getAttribute('data-theme')};run();},120);},true);

/* G2b · "PDF version" row inside the existing Create PDF tool: the Master PDF engine layouts become choices here */
var lastSpec=null;
document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('.pdfb');if(b&&b._iqs)lastSpec=b._iqs;},true);
function pdfVer(){
 var P=document.querySelector('.vc-panel[aria-label="Create PDF"]');if(!P||P.querySelector('.iqg-ver'))return;
 var ob=P.querySelector('.vc-fine[aria-label="PDF Options"]');if(!ob||!lastSpec||!window.IQMPDF||!window.IQMPDF.openLayout)return;
 var V=[['Classic','current',-1],['Studio','one word per page',4],['Reference','full dossier',5],['Compact','tight entries',3],['Quick table','word · meaning · example',0],['Two columns','two narrow tables',1],['Boxes','a box per word',2]];
 var w=document.createElement('div');w.className='iqg-ver';
 w.innerHTML='<div class="iqg-vt">PDF version</div><div class="iqg-vr"></div><div class="iqg-vn">Classic is the PDF you see here. Other versions come from the Master PDF engine and open in its own preview.</div>';
 var r=w.querySelector('.iqg-vr');
 V.forEach(function(v){var c=document.createElement('button');c.type='button';c.className='iqg-vc'+(v[2]<0?' on':'');c.innerHTML='<b>'+v[0]+'</b><small>'+v[1]+'</small>';
  c.onclick=function(){if(v[2]<0)return;var spec=lastSpec,x=P.querySelector('.vc-x');
   if(x)x.click();setTimeout(function(){var ok=false;try{ok=window.IQMPDF.openLayout(spec,v[2]);}catch(er){}
    if(!ok){var m=document.createElement('div');m.className='iqg-toast';m.textContent='This version is not available for this book yet.';document.body.append(m);setTimeout(function(){m.remove()},2600);}},60);};
  r.append(c);});
 ob.parentNode.insertBefore(w,ob);
}

/* G2c · Back / the engine's X: close the Master PDF engine (restoring the options it borrowed) and keep the app page under it */
(function(){var o=window.__iqBack;window.__iqBack=function(e){try{if(window.__mpdfPop&&window.__mpdfPop())return true;}catch(x){}return o?o(e):false;};})();

/* G2d · notice (bell): the share icon on a word notice opens the V-card tool (the card's own "save as card" button) */
document.addEventListener('click',function(e){var s=e.target&&e.target.closest&&e.target.closest('.iqi-shr');if(!s)return;var c=s.closest('.iqi-c'),v=c&&c.querySelector('.vcdl');if(!v)return;e.stopImmediatePropagation();e.preventDefault();v.click();},true);

/* G3 · Misc list pages: share (V-card tool) button on every item + the top bar slides away while scrolling down */
var SHI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/></svg>';
function miShare(card){
 if(card.querySelector('.iqg-sh'))return;var h1=card.querySelector('.mi-h1'),bk=card.querySelector('.mi-bk');if(!h1||!bk)return;
 var b=document.createElement('button');b.type='button';b.className='iqg-sh';b.setAttribute('aria-label','Share as V-card');b.title='Share as card';b.innerHTML=SHI;
 b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();
  var w=(card.querySelector('.lw')||{}).textContent||'',m=(card.querySelector('.lm')||{}).textContent||'',hue=+(card.style.getPropertyValue('--h')||200)||200;
  var root=document.querySelector('.mi-root header,.mi-root .brand')||null;
  var fol=((document.querySelector('.mi-tc .tc-s,.mi-tc small,.mi-tc .sub')||{}).textContent||'').split('·')[0].trim()||'IQRA VOCAB';
  var done=false;
  try{
   var lmE=card.querySelector('.mi-cv .lm'),en='';if(lmE){var cc=lmE.cloneNode(true);cc.querySelectorAll('.mi-tg').forEach(function(z){z.remove();});en=cc.textContent.trim();}
   if(/^উচ্চারণ/.test(en))en='';
   var bn=((card.querySelector('.mi-cv .lb')||{}).textContent||'').trim(),ar=card.querySelector('.iqg-ar');if(ar)bn=ar.textContent.replace(/^→\s*/,'').trim();
   var ex=[];card.querySelectorAll('.lx').forEach(function(z){var n0=z.childNodes[0],t=(n0&&n0.nodeType===3?n0.textContent:z.textContent).trim();if(t&&!/^English Meaning/.test(t))ex.push({s:[['t',t]],n:1,l:0});});
   var wd={w:w.trim(),p:'',t:'',d:en,b:bn,x:ex},old=window.__MN;
   if(window.IQV&&IQV.ws){window.__MN={fi:function(){return 99999;},name:fol,ref:'IQRA VOCAB'};var vb;try{vb=IQV.ws(wd,99999,false);}finally{window.__MN=old;}if(vb){vb.click();done=true;}}
  }catch(er){done=false;}
  if(!done){try{window.IQQC.open({q:1,e:m.trim()||w.trim(),r:'— '+w.trim(),pl:fol,h:hue});}catch(er){}}
 },true);
 h1.insertBefore(b,bk);
}
function miMerge(card){
 var lm=card.querySelector('.mi-cv .lm')||card.querySelector('.lm'),lb=card.querySelector('.mi-cv .lb')||card.querySelector('.lb');if(!lm||!lb)return;
 card.querySelectorAll('.lx').forEach(function(z){if(z.dataset.iqgMg)return;
  var t=(z.textContent||'').replace(/\s+/g,' ').trim();
  var m=/^English Meaning:\s*(.+?)\s*Bangla Meaning:\s*(.+)$/.exec(t);if(!m)return;
  lm.append(document.createTextNode(' '+m[1].trim()));lb.append(document.createTextNode(' '+m[2].trim()));z.style.display='none';z.dataset.iqgMg='1';
 });
}
function miScan(){document.querySelectorAll('article.mi-lc').forEach(miShare);document.querySelectorAll('article.mi-lc,article.mi-fc').forEach(miMerge);}
var lastY=new WeakMap();
document.addEventListener('scroll',function(e){var tc=document.querySelector('.mi-tc');if(!tc)return;var t=e.target===document?document.scrollingElement:e.target;if(!t||t.nodeType!==1)return;
 var y=t.scrollTop,p=lastY.get(t)||0,d=y-p;if(Math.abs(d)<8)return;lastY.set(t,y);
 tc.classList.toggle('iqg-th',d>0&&y>140);},true);

/* G3b · Spelling Check cards: the English syllables go into separate boxes, Bangla sound and meaning sit apart */
function spSplit(card){
 if(card.dataset.iqgSp)return;var lm=card.querySelector('.mi-cv .lm');if(!lm)return;
 var t=(lm.textContent||'').replace(/\s+/g,' ').trim();
 var m=/^উচ্চারণ:\s*([^()=·]+?)\s*\(([^()]+)\)\s*·\s*অর্থ:\s*(.+)$/.exec(t);
 card.dataset.iqgSp='1';if(!m)return;
 var parts=m[1].trim().split(/\s+/);if(parts.length<1||parts.length>8)return;
 var box=document.createElement('div');box.className='iqg-sp';
 var row=document.createElement('div');row.className='iqg-syl';
 parts.forEach(function(p){var s=document.createElement('span');s.textContent=p;row.append(s);});
 var snd=document.createElement('span');snd.className='iqg-snd';snd.textContent=m[2].trim();row.append(snd);
 var tt=card.querySelector('.mi-title'),lw=tt&&tt.querySelector('.lw');
 if(lw&&!tt.querySelector('.iqg-ar')){var ar=document.createElement('span');ar.className='iqg-ar';ar.textContent='→ '+m[3].trim();lw.parentNode.insertBefore(ar,lw.nextSibling);}
 box.append(row);
 lm.style.display='none';lm.parentNode.insertBefore(box,lm);
}

/* G3c · MCQ lesson lists (Misc): tap an option = instant answer with a short animation; floating counter (read / correct) */
var CNT={};var cntKey='';
function mcqKey(){var t=document.querySelector('.mi-tc');return t?(t.textContent||'').slice(0,60):'';}
function mcqPrep(card){
 if(card.dataset.iqgQ)return;card.dataset.iqgQ='1';
 var ok=card.querySelector('.mi-so.ok');if(!ok)return;
 var k=card.getAttribute('data-k')||'';
 if(CNT[cntKey]&&CNT[cntKey][k]){card.classList.add('iqg-done');return;}
 card.classList.add('iqg-q');ok.classList.remove('ok');ok.setAttribute('data-iqg-ok','1');
}
function mcqReveal(card){var o=card.querySelector('[data-iqg-ok]');if(o){o.classList.add('ok');o.removeAttribute('data-iqg-ok');}card.classList.remove('iqg-q');card.classList.add('iqg-done');}
var RX={};
function rxSet(){var t=document.querySelector('article.rex-qc .pill.brand');return t?(t.textContent||'').split('·')[0].trim():'';}
document.addEventListener('click',function(e){var o=e.target&&e.target.closest&&e.target.closest('article.rex-qc .copt');if(!o)return;setTimeout(function(){try{var card=document.querySelector('article.rex-qc');if(!card||!card.querySelector('.copt.ok'))return;var no=!!card.querySelector('.copt.no');var pl=card.querySelector('.pill.brand');var q=pl?pl.textContent:Math.random();var k=rxSet();(RX[k]=RX[k]||{})[q]=no?0:1;mcqCounter();}catch(x){}},450);},true);
function mcqCounter(){
 var has=document.querySelector('article.mi-lq')||document.querySelector('article.rex-qc');var c=document.querySelector('.iqg-cnt');
 if(!has){if(c)c.remove();return;}
 var m=document.querySelector('article.mi-lq')?(CNT[cntKey]||{}):(RX[rxSet()]||{}),r=0,ok=0;for(var k in m){r++;if(m[k])ok++;}
 if(!c){c=document.createElement('div');c.className='iqg-cnt';c.setAttribute('aria-live','polite');(document.querySelector('article.mi-lq')&&document.querySelector('.mi-root')||document.body).append(c);}
 c.classList.toggle('rx',!document.querySelector('article.mi-lq'));c.innerHTML='<span><b>'+r+'</b> read</span><i></i><span class="g"><b>'+ok+'</b> correct</span><i></i><span class="r"><b>'+(r-ok)+'</b> wrong</span>';
}
document.addEventListener('click',function(e){
 var ow=e.target&&e.target.closest&&e.target.closest('article.mi-lq .mi-ow');
 if(ow){var card=ow.closest('article.mi-lq');if(!card.classList.contains('iqg-q'))return;
  var okEl=card.querySelector('[data-iqg-ok]'),sel=ow.querySelector('.mi-so');
  var right=okEl&&sel===okEl;cntKey=mcqKey();(CNT[cntKey]=CNT[cntKey]||{})[card.getAttribute('data-k')||Math.random()]=right?1:0;
  sel.classList.add(right?'iqg-right':'iqg-wrong');mcqReveal(card);mcqCounter();return;}
 var pill=e.target&&e.target.closest&&e.target.closest('article.mi-lq .mi-cp');
 if(pill){var c2=pill.closest('article.mi-lq');if(c2&&c2.classList.contains('iqg-q')){mcqReveal(c2);}}
},true);

/* G4 · GRE Analogy cards: tapping an option checks it at once (the "Check answer" button is not needed) */
document.addEventListener('click',function(e){
 var o=e.target&&e.target.closest&&e.target.closest('article.gra-qc .copt');if(!o||e.target.closest('.gra-i'))return;
 var card=o.closest('article.gra-qc');var chk=document.querySelector('.lb-b.know');if(!chk)return;
 setTimeout(function(){try{var k=document.querySelector('.lb-b.know');if(k&&/check/i.test(k.textContent)&&document.querySelector('article.gra-qc .copt.sel'))k.click();}catch(x){}},160);
},true);

/* G4b · analogy explanation: the Bangla meanings in (brackets) become small chips */
function refBot(){
 document.querySelectorAll('article.wcard').forEach(function(c){
  var h=c.querySelector(':scope>.head');if(!h)return;
  var tags=[].slice.call(h.querySelectorAll('.gretag')).filter(function(x){return !x.closest('.iqg-ref')&&!x.classList.contains('bx-btn')&&!x.classList.contains('qb-star');});
  var box=c.querySelector(':scope>.iqg-ref');
  if(!tags.length&&!box)return;
  if(!box){box=document.createElement('div');box.className='iqg-ref';var lab=document.createElement('span');lab.className='iqg-rl';lab.textContent='Reference';box.appendChild(lab);}
  tags.forEach(function(t){box.appendChild(t);});
  var anchor=c.querySelector(':scope>.qb-ex')||c.querySelector(':scope>.gre-ws');
  var last=c.lastElementChild;
  if(box.parentNode!==c){
   var gh=c.querySelector(':scope>.ghl.gt');if(gh)c.insertBefore(box,gh);else c.appendChild(box);}
 });
}
function graBr(){
 document.querySelectorAll('article.gra-qc *').forEach(function(l){
  if(l.children.length||!/^\s*analogy logic\s*$/i.test(l.textContent))return;var P=l.parentElement;if(!P||P.dataset.iqgBr)return;P.dataset.iqgBr='1';
  var w=document.createTreeWalker(P,NodeFilter.SHOW_TEXT,null),nodes=[],n;while((n=w.nextNode()))if(n.parentElement!==l&&/\([^()]+\)/.test(n.nodeValue))nodes.push(n);
  nodes.forEach(function(t){var fr=document.createDocumentFragment(),s=t.nodeValue,re=/\(([^()]+)\)/g,i=0,m;
   while((m=re.exec(s))){if(m.index>i)fr.append(s.slice(i,m.index));var c=document.createElement('span');c.className='iqg-br';c.textContent=m[1];fr.append(c);i=re.lastIndex;}
   if(i<s.length)fr.append(s.slice(i));t.parentNode.replaceChild(fr,t);});
  /* English terms in the logic text get their own style (plain-text nodes only) */
  var w2=document.createTreeWalker(P,NodeFilter.SHOW_TEXT,null),tn=[],q;while((q=w2.nextNode()))if(q.parentElement!==l&&!q.parentElement.classList.contains('iqg-br')&&/[A-Za-z]{3}/.test(q.nodeValue))tn.push(q);
  tn.forEach(function(t){var s=t.nodeValue,re=/[A-Za-z][A-Za-z'’-]*/g,i=0,m,fr=document.createDocumentFragment();
   while((m=re.exec(s))){if(m.index>i)fr.append(s.slice(i,m.index));var e=document.createElement('b');e.className='iqg-en';e.textContent=m[0];fr.append(e);i=re.lastIndex;}
   if(i<s.length)fr.append(s.slice(i));t.parentNode.replaceChild(fr,t);});
 });
}

/* G6 · GRE / 501 question card: Note + V-card collapse into one options button (no overlap) */
var OPI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>';
var OPN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>',OPV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 9"/></svg>';
function graOpt(){
 document.querySelectorAll('article.gra-qc,article.rex-qc').forEach(function(c){
  if(c.querySelector('.iqg-opt'))return;
  var n=c.querySelector('.lb-note'),v=c.querySelector('.vcdl');if(!n&&!v)return;
  var b=document.createElement('button');b.type='button';b.className='iconbtn iqg-opt';b.setAttribute('aria-label','Options');b.innerHTML=OPI;
  b.addEventListener('click',function(e){
   e.stopPropagation();e.preventDefault();
   var old=c.querySelector('.iqg-opm');if(old){old.remove();return;}
   var m=document.createElement('div');m.className='iqg-opm';
   function row(label,el,ic){if(!el)return;var r=document.createElement('button');r.type='button';r.innerHTML='<i>'+ic+'</i><span>'+label+'</span>';r.addEventListener('click',function(ev){ev.stopPropagation();ev.preventDefault();m.remove();el.click();});m.append(r);}
   row('Take a note',n,OPN);row('Make a V-card',v,OPV);
   c.append(m);
   setTimeout(function(){document.addEventListener('click',function f(ev){document.removeEventListener('click',f,true);if(!m.contains(ev.target)&&!b.contains(ev.target))m.remove();},true);},0);
  },true);
  c.append(b);
 });
}

/* G6 · Vocab Flow: Video button in Word Flow / Review Bar too (it renders the classic look; labelled so) */
function vflVid(){
 document.querySelectorAll('.vfl-genbtn .vfl-gentxt').forEach(function(t){
  var on=document.querySelector('.vfl-sty.on');var nm=on?(on.textContent||''):'';var other=/Word Flow|Review Bar/i.test(nm);
  var want='Video';if(t.textContent!==want)t.textContent=want;
 });
}

/* G7 · long explanations: clamp with See more / See less (text itself is never cut) */
function seeMore(){
 document.querySelectorAll('.mi-ans:not([data-iqgc]),.gra-lp:not([data-iqgc])').forEach(function(e){
  if(!e.offsetParent)return;e.setAttribute('data-iqgc','1');
  if(e.scrollHeight<=260)return;
  e.classList.add('iqg-clamp');
  var b=document.createElement('button');b.type='button';b.className='iqg-more';b.textContent='See more';
  b.addEventListener('click',function(ev){ev.stopPropagation();ev.preventDefault();var o=e.classList.toggle('iqg-clamp');b.textContent=o?'See more':'See less';});
  e.parentNode.insertBefore(b,e.nextSibling);
 });
}

/* G7 · Analogy technique card in Misc: shown as a flowing guideline, not as a pile of boxes */
function miGuide(){
 document.querySelectorAll('article.mi-lc:not([data-iqgg])').forEach(function(c){
  c.setAttribute('data-iqgg','1');var w=c.querySelector('.lw');
  if(w&&/technique|how to solve|solving/i.test(w.textContent)&&c.querySelectorAll('.lx').length>5){c.classList.add('iqg-guide');
   c.querySelectorAll('.lx').forEach(function(z){
    var n0=z.firstChild;if(!n0||n0.nodeType!==3)return;var t=n0.textContent.trim(),m;
    if((m=/^(Step\s*-?\s*\d+)\s*:?\s*(.*)$/i.exec(t))){var sb=document.createElement('span');sb.className='iqg-sb';sb.textContent=m[1].replace(/\s*-\s*/,' ').replace(/\s+/g,' ');n0.textContent=' '+m[2];z.insertBefore(sb,n0);z.classList.add('iqg-stp');}
    else if(/^(Explanation|Solution|Example)\s*:?$/i.test(t)){z.classList.add('iqg-hd');n0.textContent=t.replace(/:?$/,'');}
    else if(/^[a-e]\)/i.test(t)||/^FISH|::/.test(t))z.classList.add('iqg-eq');
   });}
 });
}

/* G7 · the "See more N examples / Add example" row sits right under the examples (before synonyms) */
function exFoot(){
 document.querySelectorAll('.wcard .lb-foot.lm-wrap').forEach(function(f){
  var x=f.previousElementSibling;
  if(x&&x.classList.contains('lb-extra')&&x.previousElementSibling&&x.previousElementSibling.classList.contains('exs')){f.parentNode.insertBefore(f,x);}
 });
}
var raf=0;function run(){raf=0;try{miGuide();seeMore();graOpt();vflVid();graBr();refBot();if(document.querySelector('article.gra-qc'))document.querySelectorAll('.lb-b.know').forEach(function(b){b.classList.toggle('iqg-chk',/check/i.test(b.textContent));});cntKey=mcqKey();document.querySelectorAll('article.mi-lq').forEach(mcqPrep);mcqCounter();document.querySelectorAll('article.mi-lc').forEach(spSplit);miScan();pdfVer();hooks();[].forEach.call(document.querySelectorAll('article.wcard'),fix);lock();}catch(e){}}
function q(){if(!raf)raf=requestAnimationFrame(run);}
new MutationObserver(q).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','data-pal','data-theme','hidden','aria-expanded']});
hooks();run();
})();
;(function(){try{if(localStorage.getItem('vc.gv.hl')==null)localStorage.setItem('vc.gv.hl','0');}catch(e){}})();
;(function(){
 var last=new WeakMap(),pend=0,HID=false;
 function set(h){if(h===HID)return;HID=h;document.documentElement.classList.toggle('iqg-hide',h);}
 document.addEventListener('scroll',function(e){
  var t=e.target===document?(document.scrollingElement||document.documentElement):e.target;
  if(!t||t.nodeType!==1)return;
  if(!t.closest||!(t.closest('.mi-root,.gra-root')||t===document.scrollingElement))return;
  var y=t.scrollTop,p=last.get(t);last.set(t,y);if(p==null)return;
  var d=y-p;if(Math.abs(d)<6)return;
  if(d>0&&y>90)set(true);else if(d<0)set(false);
 },true);
 // reset when the page changes (new screen starts with header visible)
 var lastRoot=null;setInterval(function(){var r=document.querySelector('.mi-root,.gra-root');if(r!==lastRoot){lastRoot=r;set(false);}},400);
})();

