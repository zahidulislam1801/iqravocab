

/* =====================================================================
   VOCAB FLOW (demo) - Word Smart 1, Set 1 only.
   Reads the app's own word list (window.__IQAPP.FOLDERS) - nothing is copied or invented.
   Fonts come from the app's own "Change Font" system (window.__IQAPP.vf).
   To enable another folder/set later, change CFG below.
   ===================================================================== */
(function(){'use strict';
if(window.IQVFLOW)return;
var CFG={setSize:25,step:5};   /* no folder or set is hard-wired: the folder is the one on screen, the set is the one you pick */
var POS={v:'verb',n:'noun',adj:'adjective',adv:'adverb',prep:'preposition'};
var SPEEDS=[0.5,0.75,1,1.25,1.5,2,3];
var SVG={
 play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4.4" height="15" rx="1.4"/><rect x="13.6" y="4.5" width="4.4" height="15" rx="1.4"/></svg>',
 vid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor"/></svg>',
 prev:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5.5h2.2v13H6z"/><path d="M19 6.1v11.8a.8.8 0 0 1-1.24.66L9.2 12.66a.8.8 0 0 1 0-1.32l8.56-5.9A.8.8 0 0 1 19 6.1z"/></svg>',
 next:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.8 5.5H18v13h-2.2z"/><path d="M5 6.1v11.8a.8.8 0 0 0 1.24.66l8.56-5.9a.8.8 0 0 0 0-1.32L6.24 5.44A.8.8 0 0 0 5 6.1z"/></svg>',
 redo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 12a8.5 8.5 0 1 0 2.7-6.2"/><path d="M3.5 4v4.6H8"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
 chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
 rot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="14" height="10" rx="2.4"/><path d="M20.5 8.5v4.2M20.5 12.7l-2.2-2M20.5 12.7l2-2"/></svg>',
 fs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>',
 dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16"/></svg>',
 film:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>'
};
/* adapter: every host-specific name lives in window.IQVFLOW_CFG (see vflow.config.js) */
var HX=Object.assign({api:null,root:'#app',screen:'folder',mount:'#app .mtrow',mountBarrons:'#app .sec-title .pdfh',barronsId:'barrons-1100',barronsData:'bdata',fab:true,mountSet:'#app .iqc-rhs',setScreen:'set',wrapWhen:'.mcw-open-btn',weekScreen:'bweek',weekKey:'bw',wordScreens:['study','blesson'],wordSel:'#app .wcard .head .word'},window.IQVFLOW_CFG||{});
function A(){try{return (typeof HX.api==='function'?HX.api():window.__IQAPP)||null;}catch(e){return null;}}
function h(tag,a){var e=document.createElement(tag);for(var k in(a||{})){var v=a[k];if(v==null||v===false)continue;
  if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}
 for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;if(Array.isArray(c)){c.forEach(function(d){e.append(d.nodeType?d:document.createTextNode(d));});continue;}e.append(c.nodeType?c:document.createTextNode(c));}
 return e;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lc(w){return String(w.w||'').toLowerCase();}
/* the other books a word also belongs to (shown briefly at the top middle) */
function refsOf(w){
 if(w._refs)return w._refs;
 var a=A(),out=[];if(!a||!w.ws)return out;
 w.ws.forEach(function(r){var f=a.FOLDERS[r[0]];if(f&&out.indexOf(f.name)<0)out.push(f.name);});
 return out;}
/* Barron's 1100: each week (20 words) is one set. Built from the app's own Barron's data; a word that is also in Word Smart uses the Word Smart details, like the app does. */
var BARR=null;
function vExFor(word,D){
 if(!D||!D.p)return [];
 var txt=D.p.replace(/\s*\([^()]*[\u0980-\u09FF][^()]*\)/g,''),stem=word.slice(0,Math.max(4,word.length-3)).toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 var re=new RegExp('\\b('+stem+')\\w*','i'),parts=txt.match(/[^.!?]+[.!?]+["\u201D\u2019)]*|[^.!?]+$/g)||[],out=[];
 for(var i=0;i<parts.length;i++){var sn=parts[i].trim();if(!sn)continue;var m=re.exec(sn);if(!m)continue;
  var segs=[];if(m.index>0)segs.push(['t',sn.slice(0,m.index)]);segs.push(['h',m[0]]);var rest=sn.slice(m.index+m[0].length);if(rest)segs.push(['t',rest]);
  out.push({s:segs,n:1,l:0});if(out.length>=2)break;}
 try{if(window.IQX&&IQX.mine)out=out.concat(IQX.mine(word)||[]);}catch(e){}
 return out;}
function barronsFolder(){
 if(BARR)return BARR;
 var a=A(),el=document.getElementById(HX.barronsData);if(!a||!el)return null;
 var bd;try{bd=JSON.parse(el.textContent);}catch(e){return null;}
 var norm=function(x){return String(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,'');};
 var ws={},xr={};
 [0,1].forEach(function(fi){a.FOLDERS[fi].words.forEach(function(w){var k=norm(w.w);(ws[k]=ws[k]||[]).push({fi:fi,w:w});});});
 [3,4].forEach(function(fi){if(a.FOLDERS[fi])a.FOLDERS[fi].words.forEach(function(w){var k=norm(w.w);(xr[k]=xr[k]||[]).push({fi:fi,w:w});});});
 var groups=[],all=[],n=0;
 bd.forEach(function(W){var g=[];
  W.days.forEach(function(D){D.words.forEach(function(x){
   var k=norm(x.w),m=(ws[k]||[])[0],refs=[];
   (ws[k]||[]).concat(xr[k]||[]).forEach(function(r){var nm=a.FOLDERS[r.fi].name;if(refs.indexOf(nm)<0)refs.push(nm);});
   var o=m?Object.assign({},m.w):{w:x.w,p:x.p||'',t:'',d:x.d,b:x.b,x:vExFor(x.w,D),o:[]};
   o.i=n++;o._refs=refs;g.push(o);all.push(o);});});
  groups.push(g);});
 BARR={id:'barrons-1100',name:"Barron's 1100",words:all,groups:groups,sets:groups.length,setSize:20,unit:'Week',virt:true};
 return BARR;}
function unitOf(){var f=folder();return (f&&f.unit)||'Set';}
function toast(m){var t=h('div',{class:'vc-toast',role:'status'},m);(document.fullscreenElement||document.body).append(t);setTimeout(function(){t.remove();},3200);}
var LS='iqra.vflow';
function lsGet(k,d){try{var v=JSON.parse(localStorage.getItem(LS)||'{}');return v[k]===undefined?d:v[k];}catch(e){return d;}}
function lsSet(k,v){try{var o=JSON.parse(localStorage.getItem(LS)||'{}');o[k]=v;localStorage.setItem(LS,JSON.stringify(o));}catch(e){}}

/* ---------------- the app's real data ---------------- */
var CUR_FI=null;
function folderAt(fi){var a=A();return a&&a.FOLDERS?a.FOLDERS[fi]||null:null;}
function folder(){var a=A();if(!a)return null;var f=folderAt(CUR_FI!=null?CUR_FI:a.CUR);if(f&&f.custom&&f.id===HX.barronsId)return barronsFolder()||f;return f;}
function setCountOf(f){return f?Math.max(1,f.sets||Math.ceil((f.words||[]).length/CFG.setSize)):0;}
function setWords(si){var f=folder();if(!f||!f.words)return[];if(si==null)si=SEL.set!=null?SEL.set:0;if(f.groups)return (f.groups[si]||[]).slice();return f.words.slice(si*CFG.setSize,si*CFG.setSize+CFG.setSize);}
function setLocked(si){var a=A();try{var fi=CUR_FI!=null?CUR_FI:a.CUR;if(a&&a.quiz&&a.quiz.locked)return !!a.quiz.locked(fi,si);return !!(a&&a.IQC&&a.IQC.lockedSet&&a.IQC.lockedSet(fi,si));}catch(e){return false;}}
function folderSlug(){var f=folder();return String((f&&f.id)||'folder').replace(/[^a-z0-9]+/gi,'-').toLowerCase();}
function folderName(){var f=folder();return (f&&f.name)||'Vocabulary';}
function hueOf(w){try{var MK=A().MK;return MK[(((w.i|0)%MK.length)+MK.length)%MK.length].h;}catch(e){return 230;}}
function bnGhostLetter(b){try{if(A().P.prefs.bgh===false)return null;}catch(e){}
 b=String(b||'');var i=b.search(/[\u0985-\u09B9\u09DC-\u09DF]/);if(i<0)return null;var r=b.slice(i),g='';
 try{if(window.Intl&&Intl.Segmenter)g=new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(r)[Symbol.iterator]().next().value.segment;}catch(e){}
 if(!g){var m=r.match(/^[\u0985-\u09B9\u09DC-\u09DF](?:\u09CD[\u0995-\u09B9\u09DC-\u09DF])*[\u09BE-\u09CC\u09D7\u0981-\u0983\u09BC]*/);g=m?m[0]:r[0];}
 return g;}
function pickExample(w){var xs=w.x||[],i;for(i=0;i<xs.length;i++)if(xs[i].n>0&&!xs[i].l&&xs[i].s&&xs[i].s.length)return xs[i];
 for(i=0;i<xs.length;i++)if(xs[i].s&&xs[i].s.length)return xs[i];return null;}

/* ---------------- history (Android back button closes the demo first) ---------------- */
var pushed=0,skipPop=0,ovScreen=null;
function pushH(){if(pushed)return;try{if(!ovScreen)ovScreen=(A()&&A().S&&A().S.screen)||null;history.pushState({vfl:1},'');pushed=1;}catch(e){}}
function popH(){if(!pushed)return;pushed=0;skipPop++;try{history.back();}catch(e){skipPop--;}}
/* The app has its own popstate handler that runs first (it would step back to the home screen).
   After it, we close our overlay and put the app back on the screen it was on. */
window.addEventListener('popstate',function(){
 var keepH=false;
 if(skipPop>0)skipPop--;
 else if(GEN){pushed=0;closeGen(true);keepH=true;}
 else if(STAGE&&ST&&ST.exam&&XB()&&XB().live()){pushed=0;examLeave();keepH=true;}   /* Back during an exam asks first; it never leaves silently */
 else if(SHEET||STAGE){pushed=0;if(STAGE)exitStage(true);else closeSheet(true);}
 else return;
 var a=A();
 if(a&&ovScreen&&a.S.screen!==ovScreen){try{a.go(ovScreen,null,true);}catch(e){}}
 if(keepH&&(STAGE||SHEET))pushH();
 if(!SHEET&&!STAGE&&!GEN&&!pushed){ovScreen=null;document.body.classList.remove('vfl-on');}
});

/* =====================================================================
   1. THE BUTTON (folder homepage, right of "Table matching")
   ===================================================================== */
var raf0=0;
function mountBtn(){
 var a=A();if(!a||!a.S)return;
 var ex=document.querySelector('.vfl-btn[data-vfl="folder"]');
 var f=a.FOLDERS[a.CUR],isB=!!(f&&f.id===HX.barronsId);
 var on=a.S.screen===HX.screen&&f&&((f.words&&f.words.length>0)||isB);
 /* folder page: Vocab Flow sits under the certificate button, on the right of Progress report / Mistake notebook (same as inside a set) */
 var rhs=(on&&!isB)?document.querySelector(HX.root+' .iqc-pair.iqc-slim>.iqc-rhs'):null;
 if(rhs){
  document.querySelectorAll('.mtrow.vfl-wrap').forEach(function(r){r.classList.remove('vfl-wrap');});
  rhs.parentNode.classList.add('vfl-fpair');
  if(ex&&ex.parentNode===rhs)return;
  if(ex)ex.remove();
  var fb=h('button',{type:'button','data-vfl':'folder',class:'vfl-btn vfl-fbtn','aria-label':'Vocab Flow: animated vocabulary slideshow',title:'Vocab Flow',onclick:function(){CUR_FI=a.CUR;openSheet({});}},
   h('span',{class:'vfl-ico',html:SVG.vid}),'Vocab Flow');
  rhs.append(fb);return;
 }
 var row=on?document.querySelector(isB?HX.mountBarrons:HX.mount):null,fab=false;
 if(on&&!row&&HX.fab){row=document.body;fab=true;}   /* no known button row on this folder screen: float the button instead */
 if(!row){if(ex)ex.remove();return;}
 /* a row that already holds another button (Magoosh: Table matching + Confusing words) sends Vocab Flow to its own line on a phone */
 var nl=!isB&&!fab&&!!(HX.wrapWhen&&row.querySelector(HX.wrapWhen));
 if(ex&&ex.parentNode===row){ex.classList.toggle('vfl-nl',nl);row.classList.toggle('vfl-wrap',nl);return;}
 if(ex)ex.remove();
 var b=h('button',{type:'button','data-vfl':'folder',class:'vfl-btn'+(isB?' vfl-bbtn':'')+(fab?' vfl-fab':'')+(nl?' vfl-nl':''),'aria-label':'Vocab Flow: animated vocabulary slideshow',title:'Vocab Flow',onclick:function(){CUR_FI=a.CUR;openSheet({});}},
   h('span',{class:'vfl-ico',html:SVG.vid}),'Vocab Flow');
 row.append(b);row.classList.toggle('vfl-wrap',nl);
}
/* inside a set: a Vocab Flow button below the certificate button, for that set only */
function mountSetBtn(){
 var a=A();if(!a||!a.S)return;
 var ex=document.querySelector('.vfl-btn[data-vfl="set"]');
 var f=a.FOLDERS[a.CUR],si=a.S.set,isB=!!(f&&f.id===HX.barronsId);
 if(isB&&a.S.screen===HX.weekScreen&&a.S[HX.weekKey]!=null)si=a.S[HX.weekKey]-1;   /* Barron's: a week is its set */
 var on=((a.S.screen===HX.setScreen&&!isB)||(isB&&a.S.screen===HX.weekScreen))&&si!=null&&si>=0&&f&&((f.words&&f.words.length>0)||isB);
 var host=on?document.querySelector(HX.mountSet):null;
 if(!host){if(ex)ex.remove();return;}
 if(ex&&(ex.parentNode===host||ex.classList.contains('iq4-vfc'))&&ex._fi===a.CUR&&ex._si===si)return;
 if(ex)ex.remove();
 var b=h('button',{type:'button','data-vfl':'set',class:'vfl-btn vfl-sbtn','aria-label':'Vocab Flow for this set',title:'Vocab Flow for this set',onclick:function(){CUR_FI=a.CUR;openSheet({set:si});}},
   h('span',{class:'vfl-ico',html:SVG.vid}),'Vocab Flow');
 b._fi=a.CUR;b._si=si;host.append(b);
}
/* a small Vocab Flow button beside the main word of every lesson card */
function mountWordBtns(){
 var a=A();if(!a||!a.S)return;
 if((HX.wordScreens||[]).indexOf(a.S.screen)<0)return;
 document.querySelectorAll(HX.wordSel).forEach(function(el){
  if(el.querySelector(':scope>.vfl-wb'))return;
  var b=h('button',{type:'button',class:'vfl-wb','aria-label':'Vocab Flow for this word',title:'Vocab Flow for this word',html:SVG.vid,
    onclick:function(e){e.stopPropagation();e.preventDefault();openWordFlow(el);}});
  ['pointerdown','mousedown','touchstart'].forEach(function(ev){b.addEventListener(ev,function(e){e.stopPropagation();},{passive:true});});
  el.append(b);});
}
function mountAll(){mountBtn();mountSetBtn();mountWordBtns();}
function boot(){vsLoad();var root=document.querySelector(HX.root);if(!root||!A()){setTimeout(boot,250);return;}
 new MutationObserver(function(){cancelAnimationFrame(raf0);raf0=requestAnimationFrame(mountAll);}).observe(root,{childList:true,subtree:true});mountAll();}

/* =====================================================================
   2. SET PICKER (same button + list pattern as Quiz / Worksheet, one set only)
      + COMPACT 5-WORD RANGE SELECTOR + FLOATING START DOCK
   ===================================================================== */
var SHEET=null,SEL={set:null,ia:0,ib:0,fi:null};
function bounds(total){var b=[0],k=CFG.step;for(var v=k;v<total;v+=k)b.push(v);b.push(total);return b;}
function lockBody(on){document.body.style.overflow=on?'hidden':'';}
function closeSheet(fromBack){if(!SHEET)return;if(ANF)ANF.destroy();if(SHEET.pv)SHEET.pv.stop();SHEET.ov.remove();SHEET=null;if(!STAGE&&!GEN){lockBody(false);document.body.classList.remove('vfl-on');if(!fromBack)popH();}}
/* compact two-ball range selector (shared by the set sheet and the video panel) */
function makeRange(words,sel,onChange){
 var total=words.length,B=bounds(total),steps=B.length-1;
 var rail=h('div',{class:'vfl-rail'}),fill=h('div',{class:'vfl-fill'});rail.append(fill);
 var ticks=[],labs=[];
 B.forEach(function(v,k){var p=v/total*100;
   var t=h('i',{class:'vfl-tick',style:'left:'+p+'%'});rail.append(t);ticks.push(t);
   if(k>0){var l=h('span',{class:'vfl-lab',style:'left:'+p+'%'},String(v));rail.append(l);labs.push(l);}});
 var hA=h('div',{class:'vfl-h a',role:'slider',tabindex:'0','aria-label':'First word of the flow'},h('b'));
 var hB=h('div',{class:'vfl-h b',role:'slider',tabindex:'0','aria-label':'Last word of the flow'},h('b'));
 rail.append(hA,hB);
 var slider=h('div',{class:'vfl-slider'},rail);
 var cur=h('b',{class:'vfl-cur2'}),sub=h('span',{class:'vfl-cursub'});
 var allBtn=h('button',{type:'button',class:'qzmini',onclick:function(){sel.ia=0;sel.ib=steps;sync();onChange&&onChange();}},'All');
 var el=h('div',{class:'vfl-range'},h('div',{class:'vfl-rh'},h('div',null,cur,sub),allBtn),slider);
 function posOf(k){return B[k]/total*100;}
 var drag=null;
 function valAt(x){var r=rail.getBoundingClientRect();return clamp((x-r.left)/r.width,0,1)*total;}
 function nearestIdx(v){var bi=0,bd=1e9;for(var k=0;k<B.length;k++){var d=Math.abs(B[k]-v);if(d<bd){bd=d;bi=k;}}return bi;}
 function place(e,pct,smooth){e.classList.toggle('snap',!!smooth);e.style.left=pct+'%';}
 function paintFill(pa,pb){fill.style.left=pa+'%';fill.style.width=Math.max(0,pb-pa)+'%';}
 function buzz(){try{if(navigator.vibrate)navigator.vibrate(5);}catch(e){}}
 function onMove(x){
   var v=valAt(x),k;
   if(drag.which==='a'){v=Math.min(v,B[sel.ib-1]);k=Math.min(nearestIdx(v),sel.ib-1);
     if(k!==sel.ia){sel.ia=k;buzz();text();onChange&&onChange();}
     place(hA,v/total*100,false);paintFill(v/total*100,posOf(sel.ib));hA.firstChild.textContent=B[sel.ia]+1;}
   else{v=Math.max(v,B[sel.ia+1]);k=Math.max(nearestIdx(v),sel.ia+1);
     if(k!==sel.ib){sel.ib=k;buzz();text();onChange&&onChange();}
     place(hB,v/total*100,false);paintFill(posOf(sel.ia),v/total*100);hB.firstChild.textContent=B[sel.ib];}
 }
 slider.addEventListener('pointerdown',function(e){
   e.preventDefault();
   var r=rail.getBoundingClientRect(),px=e.clientX,ax=r.left+r.width*posOf(sel.ia)/100,bx=r.left+r.width*posOf(sel.ib)/100;
   var which=Math.abs(px-ax)<Math.abs(px-bx)||(Math.abs(px-ax)===Math.abs(px-bx)&&px<ax)?'a':'b';
   drag={which:which,id:e.pointerId};
   try{slider.setPointerCapture(e.pointerId);}catch(x){}
   (which==='a'?hA:hB).classList.add('drag');
   onMove(e.clientX);
 });
 slider.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;onMove(e.clientX);});
 function end(){if(!drag)return;(drag.which==='a'?hA:hB).classList.remove('drag');drag=null;sync();onChange&&onChange(true);}
 slider.addEventListener('pointerup',end);slider.addEventListener('pointercancel',end);slider.addEventListener('lostpointercapture',end);
 [[hA,'a'],[hB,'b']].forEach(function(p){p[0].addEventListener('keydown',function(e){var d=(e.key==='ArrowRight'||e.key==='ArrowUp')?1:(e.key==='ArrowLeft'||e.key==='ArrowDown')?-1:0;if(!d)return;e.preventDefault();
   if(p[1]==='a')sel.ia=clamp(sel.ia+d,0,sel.ib-1);else sel.ib=clamp(sel.ib+d,sel.ia+1,steps);sync();onChange&&onChange(true);});});
 function text(){
   var a0=B[sel.ia],b0=B[sel.ib],n=b0-a0;
   cur.textContent='#'+(a0+1)+' \u2192 #'+b0;
   sub.textContent=n+' word'+(n===1?'':'s')+' \u00b7 '+lc(words[a0])+' to '+lc(words[b0-1]);
   labs.forEach(function(l,k){var v=B[k+1];l.classList.toggle('in',v>a0&&v<=b0);});
   ticks.forEach(function(t,k){var v=B[k];t.style.opacity=(v>=a0&&v<=b0)?1:.45;});
 }
 function sync(){
   place(hA,posOf(sel.ia),true);place(hB,posOf(sel.ib),true);paintFill(posOf(sel.ia),posOf(sel.ib));
   hA.firstChild.textContent=B[sel.ia]+1;hB.firstChild.textContent=B[sel.ib];
   hA.setAttribute('aria-valuemin','1');hA.setAttribute('aria-valuemax',String(B[sel.ib-1]+1));hA.setAttribute('aria-valuenow',String(B[sel.ia]+1));
   hB.setAttribute('aria-valuemin',String(B[sel.ia+1]));hB.setAttribute('aria-valuemax',String(total));hB.setAttribute('aria-valuenow',String(B[sel.ib]));
   text();}
 return {el:el,sync:sync,B:B};
}
/* ---------------- small UI parts shared by the settings panels ---------------- */
function makeSwitch(label,hint,get,set){
 if(vfOff('feat','sw:'+label))return document.createComment('');
 var b=h('button',{class:'vc-sw',type:'button',role:'switch','aria-checked':String(!!get()),title:hint||null,onclick:function(){set(!get());b.setAttribute('aria-checked',String(!!get()));}},h('b',null,label),h('i'));
 vfEye(b,'feat','sw:'+label,null);
 return b;}
function makeSlider(label,min,max,step,get,set,fmt,after){
 if(vfOff('feat','sl:'+label))return document.createComment('');
 var out=h('span',{class:'vc-resout'}),r=h('input',{type:'range',class:'vc-range',min:String(min),max:String(max),step:String(step),value:String(get()),'aria-label':label});
 var upd=function(){out.textContent=fmt(+r.value);r.style.setProperty('--p',((+r.value-min)/(max-min)*100)+'%');};
 r.addEventListener('input',function(){set(+r.value);upd();});r.addEventListener('change',function(){after&&after();});upd();
 var wrap=h('div',{class:'vfl-slrow'},h('div',{class:'vc-reshead'},h('label',null,label),out),r);
 wrap.set=function(v){r.value=String(v);upd();};
 vfEye(wrap,'feat','sl:'+label,null);
 return wrap;}
function makeAcc(title,sub,body,open){
 var wrap=h('section',{class:'vfl-acc'+(open?' open':'')}),subEl=h('small',null,sub||'');
 var hd=h('button',{type:'button',class:'vfl-acch','aria-expanded':String(!!open),onclick:function(){var o=!wrap.classList.contains('open');wrap.classList.toggle('open',o);hd.setAttribute('aria-expanded',String(o));bd.inert=!o;}},
   h('span',{class:'t'},h('b',null,title),subEl),h('span',{class:'c',html:SVG.chev}));
 var bd=h('div',{class:'vfl-accb'},h('div',null,body));bd.inert=!open;
 wrap.append(hd,bd);wrap.setSub=function(t){subEl.textContent=t;};wrap.setOpen=function(o){wrap.classList.toggle('open',o);hd.setAttribute('aria-expanded',String(o));bd.inert=!o;};return wrap;}

/* ---------------- the design controls (theme, fonts, sentence, ghost letters, presentation) ---------------- */
function makeDesign(ctx){
 var mode=ctx.mode,root=h('div',{class:'vfl-design'}),openMap={theme:true},openAn=null;
 var change=function(kind,delay){vsSave();if(ctx.onChange)ctx.onChange(kind);};
 function render(){
  root.textContent='';
  VF_REDRAW=render;
   /* 1 theme */
  var grid=h('div',{class:'vfl-themes',role:'radiogroup','aria-label':'Theme'});
  vfShow('theme',THEMES,function(t){return t.id;}).forEach(function(t){
   var sw=t.sw||[hsl2hex(t.hue,t.sat,t.L1),hsl2hex(t.hue+10,t.sat+6,t.L2),t.brand];
   var b=h('button',{type:'button',class:'vfl-th'+(VS.theme===t.id?' on':''),role:'radio','aria-checked':String(VS.theme===t.id),title:t.note,
     onclick:function(){VS.theme=t.id;[].forEach.call(grid.children,function(c){c.classList.remove('on');c.setAttribute('aria-checked','false');});b.classList.add('on');b.setAttribute('aria-checked','true');themeAcc.setSub(t.name);change('theme');}},
    h('span',{class:'sw',style:'background:linear-gradient(135deg,'+sw[0]+','+sw[1]+')'},h('i',{style:'background:'+sw[2]})),h('span',{class:'nm'},t.name));
   vfEye(b,'theme',t.id,THEMES.map(function(x){return x.id;}));grid.append(b);});
  var themeAcc=makeAcc('Theme',themeById(VS.theme).name,h('div',null,grid,h('p',{class:'vc-note'},'Every word gets its own background shade inside the theme you pick. Light themes only.')),openMap.theme);
  /* 2 fonts and sizes */
  var fbox=h('div',{class:'vfl-fonts'});
  ROLES.forEach(function(r){
   var curName=h('span',{class:'fn'}),sample=h('span',{class:'fs'},r.sample);
   var list=h('div',{class:'vfl-flist'}),listWrap=h('div',{class:'vfl-listwrap2'},h('div',null,list));listWrap.inert=true;
   function paint(){var id=VS.fonts[r.k];sample.style.fontFamily=fontFam(r.g,id);curName.textContent=fontFind(r.g,id).name;
    list.textContent='';fontStack()[r.g].forEach(function(f){var on=f.id===id;
     list.append(vfEye(h('button',{type:'button',class:'vfl-fo'+(on?' on':''),onclick:function(){VS.fonts[r.k]=f.id;paint();toggle(false);fonts.setSub(fontSub());change('fonts');}},
       h('span',{class:'a',style:'font-family:'+fontFam(r.g,f.id)},f.name+'  '+(r.k==='bn'?'\u0985\u09AC':'Aa')),h('small',null,f.note||'')),'font',r.g+':'+f.id,fontStack()[r.g].map(function(x){return r.g+':'+x.id;})));});
    var add=h('label',{class:'vfl-fo add'},'+ Add a font file',h('input',{type:'file',accept:'.ttf,.otf,.woff,.woff2',hidden:true,onchange:function(e){var f=e.target.files&&e.target.files[0];if(!f)return;vflAddFontFile(f,r.g).then(function(rec){VS.fonts[r.k]=rec.id;paint();fonts.setSub(fontSub());change('fonts');toast('Added '+rec.name);}).catch(function(){toast('That font file could not be read');});}}));
    list.append(add);}
   function toggle(o){var on=o==null?!listWrap.classList.contains('open'):o;listWrap.classList.toggle('open',on);listWrap.inert=!on;btn.classList.toggle('on',on);}
   var btn=h('button',{type:'button',class:'vfl-fbtn',onclick:function(){toggle();}},h('span',{class:'l'},h('b',null,r.label),h('small',null,r.hint)),h('span',{class:'v'},curName,sample),h('span',{class:'c',html:SVG.chev}));
   var sl=makeSlider(r.label+' size',SIZE_MIN,SIZE_MAX,5,function(){return VS.sizes[r.k];},function(v){VS.sizes[r.k]=v;},function(v){return v+'%';},function(){fonts.setSub(fontSub());change('sizes');});
   var rs=h('button',{type:'button',class:'vfl-mini',onclick:function(){VS.sizes[r.k]=100;sl.set(100);fonts.setSub(fontSub());change('sizes');}},'100%');
   fbox.append(h('div',{class:'vfl-frole'},btn,listWrap,h('div',{class:'vfl-szrow'},sl,rs)));
   paint();});
  (function(){
   var psl=makeSlider('Part of speech size',SIZE_MIN,SIZE_MAX,5,function(){return VS.sizes.pos;},function(v){VS.sizes.pos=v;},function(v){return v+'%';},function(){fonts.setSub(fontSub());change('sizes');});
   var prs=h('button',{type:'button',class:'vfl-mini',onclick:function(){VS.sizes.pos=100;psl.set(100);fonts.setSub(fontSub());change('sizes');}},'100%');
   fbox.append(h('div',{class:'vfl-frole'},h('p',{class:'vc-note',style:'margin:2px 0 6px'},'Part of speech \u00b7 the small noun / verb / adjective tag'),h('div',{class:'vfl-szrow'},psl,prs)));
   var rsl=makeSlider('Pronunciation size',SIZE_MIN,SIZE_MAX,5,function(){return VS.sizes.pron||100;},function(v){VS.sizes.pron=v;},function(v){return v+'%';},function(){fonts.setSub(fontSub());change('sizes');});
   var rrs=h('button',{type:'button',class:'vfl-mini',onclick:function(){VS.sizes.pron=100;rsl.set(100);fonts.setSub(fontSub());change('sizes');}},'100%');
   fbox.append(h('div',{class:'vfl-frole'},h('p',{class:'vc-note',style:'margin:2px 0 6px'},'Pronunciation \u00b7 the / respelling / under the word'),h('div',{class:'vfl-szrow'},rsl,rrs)));
  })();
  fbox.append(h('button',{type:'button',class:'vfl-mini wide',onclick:function(){vsReset('fonts');render();change('fonts');}},'Reset fonts and sizes'));
  function fontSub(){var F=fontCfg();return F.names.word+' \u00b7 '+F.pct.w+'% / '+F.pct.e+'% / '+F.pct.b+'% / '+F.pct.s+'% \u00b7 POS '+F.pct.p+'% \u00b7 Pron '+F.pct.r+'%';}
  var fonts=makeAcc('Fonts and sizes',fontSub(),h('div',null,fbox,h('p',{class:'vc-note'},'These choices belong to Vocab Flow only. They never change your lesson cards. Sizes go from '+SIZE_MIN+'% to '+SIZE_MAX+'%; a meaning that would run off the screen is shrunk just enough to stay readable.')),openMap.fonts);
  /* 3 sentence */
  var sBody=h('div',{class:'vfl-sw'},
    h('div',{class:'vc-sws vfl-sws'},
      makeSwitch('Show example sentence','Show the example sentence',function(){return VS.keep.ex;},function(v){VS.keep.ex=v;change('keep');}),
      makeSwitch('Highlighter','Highlights the finished sentence, in the style chosen below',function(){return VS.hl;},function(v){VS.hl=v;change('hl');})),
    makeSlider('Text speed',50,200,5,function(){return Math.round(VS.type*100);},function(v){VS.type=v/100;},function(v){return (v/100).toFixed(2).replace(/0$/,'')+'\u00d7';},function(){change('type');}),
    hlStyleBox(change),
    saBox(change),
    h('p',{class:'vc-note'},'The sentence appears quickly and without sound; then the marker reads it with the highlighter sound. The marker colour changes from word to word.'));
  var sent=makeAcc('Example sentence',VS.keep.ex?(VS.hl?'With highlighter':'No highlighter'):'Hidden',sBody,openMap.sent);
  /* 4 ghost letters and logo */
  var gBody=h('div',null,h('div',{class:'vc-sws vfl-sws'},
    makeSwitch('English ghost letter','The big faint first letter',function(){return VS.ghost.en;},function(v){VS.ghost.en=v;change('ghost');}),
    makeSwitch('Bangla ghost letter','The big faint Bangla letter',function(){return VS.ghost.bn;},function(v){VS.ghost.bn=v;change('ghost');})),
    h('p',{class:'vc-note'},'The Arabic ghost letter and the faint app-logo watermark are always part of the design. In a generated video the IQRA VOCAB corner logo is always added too.'));
  var ghost=makeAcc('Ghost letters','English and Bangla letters',gBody,openMap.ghost);
   /* 4b animation studio: install animation styles or a package; a floating window shows each one live */
   var anS=makeAnimStudio(function(){anAcc.setSub(animSummary());change('anim');},root);
   var anAcc=makeAcc('Animation studio',animSummary(),anS.el,openMap.anim);anAcc.classList.add('ans-acc');
   anAcc.querySelector('.vfl-acch').addEventListener('click',function(){if(anAcc.classList.contains('open'))anS.onOpen();else anS.onClose();});
   openAn=function(){anAcc.setOpen(true);openMap.anim=true;anS.onOpen();try{anAcc.scrollIntoView({behavior:'smooth',block:'start'});}catch(e){}};
  /* 5 presentation */
  var spd=h('div',{class:'vc-seg',role:'group','aria-label':'Playback speed'});
  SPEEDS.forEach(function(s){var b=h('button',{class:'vc-chip sm',type:'button','aria-pressed':String(VS.speed===s),onclick:function(){VS.speed=s;lsSet('speed',s);[].forEach.call(spd.children,function(c,i){c.setAttribute('aria-pressed',String(SPEEDS[i]===s));});change('speed');}},fmtSpeed(s));spd.append(b);});
  var keepSw=h('div',{class:'vc-sws vfl-sws'});
  [['pron','Pronunciation'],['pos','Part of speech'],['ref','References (top middle)'],['no','Word number'],['en','English meaning'],['bn','Bangla meaning']].forEach(function(k){keepSw.append(makeSwitch(k[1],null,function(){return VS.keep[k[0]];},function(v){VS.keep[k[0]]=v;change('keep');}));});
  var opt=h('div',{class:'vc-sws vfl-sws'},
    makeSwitch('Sound effects','Soft synthesised sounds, no internet needed',function(){return VS.sound!==false;},function(v){VS.sound=v;if(v){sndInit();sndVolume();snd('toggle',{on:true});}else sndStopAll();change('sound');}),
    makeSwitch('Scene transitions','A soft colour sweep between words',function(){return VS.trans;},function(v){VS.trans=v;change('trans');}));
  if(mode==='show'){opt.append(
    makeSwitch('Full screen','Start in full screen',function(){return VS.fsStart;},function(v){VS.fsStart=v;change('fs');}),
    makeSwitch('Landscape','Start in landscape',function(){return VS.landStart;},function(v){VS.landStart=v;change('fs');}));}
  var lySeg=h('div',{class:'vc-seg',role:'group','aria-label':'Meanings layout'});
  [['side','Side by side'],['stack','Stacked']].forEach(function(o){var bt=h('button',{class:'vc-chip sm',type:'button','aria-pressed':String((VS.meanLayout||'side')===o[0]),onclick:function(){VS.meanLayout=o[0];[].forEach.call(lySeg.children,function(c,i){c.setAttribute('aria-pressed',String(['side','stack'][i]===o[0]));});layAcc.setSub(o[1]);change('layout');}},o[1]);lySeg.append(bt);});
  var layAcc=makeAcc('Meanings layout',(VS.meanLayout==='stack'?'Stacked':'Side by side'),h('div',null,h('p',{class:'vc-note',style:'margin:2px 0 8px'},'Word details (the button beside a word): choose how English and Bangla sit when the word moves up.'),lySeg,h('p',{class:'vc-note',style:'margin-top:8px'},'Side by side: two columns, more room for examples. Stacked: English above Bangla, as before.')),openMap.lay);
  var pBody=h('div',null,h('div',{class:'vfl-lbl'},'Playback speed'),spd,
    makeSlider('Sound volume',0,100,5,function(){return VS.volume==null?70:VS.volume;},function(v){VS.volume=v;sndVolume();},function(v){return v+'%';},function(){snd('pop');change('volume');}),
    makeSlider('Reading time (how long meanings stay)',50,250,5,function(){return Math.round(VS.hold*100);},function(v){VS.hold=v/100;},function(v){return (v/100).toFixed(2).replace(/0$/,'')+'\u00d7';},function(){change('hold');}),
    opt,h('div',{class:'vfl-lbl'},'Items to show'),keepSw);
  /* sound studio: pick the sound for typing, highlighting and motion; tapping a choice plays it */
  var studio=h('div',{class:'vfl-studio'});
  [['hl','Highlighter sound'],['motion','Motion sounds (sliding, whoosh, wipes)']].forEach(function(cat){
   var row=h('div',{class:'vfl-stl',role:'radiogroup','aria-label':cat[1]});var pw=h('div',{class:'vfl-pool'});function showPool(){pw.style.display=sndSel(cat[0])==='random'?'':'none';}
   vfShow('snd_'+cat[0],SND_PACKS[cat[0]],function(o){return o[0];}).forEach(function(o){
    var b=h('button',{type:'button',class:'vfl-stb',role:'radio','aria-checked':String(sndSel(cat[0])===o[0]),title:o[2],onclick:function(){
      VS.snd=VS.snd||{};VS.snd[cat[0]]=o[0];[].forEach.call(row.children,function(c){c.setAttribute('aria-checked','false');});b.setAttribute('aria-checked','true');
      showPool();studioAcc.setSub(sndSummary());change('snd');sndPreview(cat[0]);}},h('b',null,o[1]),h('small',null,o[2]));vfEye(b,'snd_'+cat[0],o[0],SND_PACKS[cat[0]].map(function(x){return x[0];}));
    row.append(b);});
   var pg=h('div',{class:'vfl-stl'});
    SND_PACKS[cat[0]].filter(function(o){return o[0]!=='auto'&&o[0]!=='random'&&o[0]!=='off'&&!vfOff('snd_'+cat[0],o[0]);}).forEach(function(o){
     var mx0=function(){VS.snd=VS.snd||{};VS.snd.mix=VS.snd.mix||{};if(!Array.isArray(VS.snd.mix[cat[0]]))VS.snd.mix[cat[0]]=[];return VS.snd.mix[cat[0]];};
     var cb=h('button',{type:'button',class:'vfl-stb',role:'checkbox','aria-checked':String(mx0().indexOf(o[0])>=0),title:o[2],onclick:function(){var m=mx0(),i=m.indexOf(o[0]);if(i>=0)m.splice(i,1);else m.push(o[0]);cb.setAttribute('aria-checked',String(i<0));change('snd');}},h('b',null,o[1]));pg.append(cb);});
    pw.append(h('div',{class:'vfl-lbl'},'Random mix: tick the sounds that may roll (none ticked = all)'),pg);
    studio.append(h('div',{class:'vfl-lbl'},cat[1]),row,pw);showPool();});
  function sndName(c){var o=SND_PACKS[c].filter(function(x){return x[0]===sndSel(c);})[0];return o?o[1]:'';}
  function sndSummary(){return sndName('hl')+' \u00b7 '+sndName('motion');}
  studio.append(h('p',{class:'vc-note'},'Tap a sound to hear it. Choices are used in the show and in generated videos. Sound effects must be on.'));
  var studioAcc=makeAcc('Sound studio',sndSummary(),studio,openMap.studio);
  var pres=makeAcc('Presentation',fmtSpeed(VS.speed)+' \u00b7 transitions '+(VS.trans?'on':'off'),pBody,openMap.pres);
  [[themeAcc,'theme'],[fonts,'fonts'],[layAcc,'lay'],[sent,'sent'],[ghost,'ghost'],[anAcc,'anim'],[studioAcc,'studio'],[pres,'pres']].forEach(function(p){if(vfOff('feat','sec:'+p[1]))return;vfEye(p[0].querySelector('.vfl-acch'),'feat','sec:'+p[1],null);
   p[0].querySelector('.vfl-acch').addEventListener('click',function(){openMap[p[1]]=p[0].classList.contains('open');});root.append(p[0]);});if(vfMaster())root.prepend(vfAdminBar(render));
 }
 render();
 return {el:root,refresh:render,openStudio:function(){if(openAn)openAn();}};
}

/* the small live preview used in the settings panel (same renderer that makes the video) */
function makePreview(getInfo){
 var cv=h('canvas',{width:252,height:336,'aria-label':'Preview'}),moment=2,tok=0,timer=0;
 var capT=h('b',null,'Preview'),capS=h('small',null,'Tap to see another moment');
 var api={};
 var sb=h('button',{type:'button',class:'vfl-pvanim','aria-label':'Open the animation studio',onclick:function(e){e.stopPropagation();if(api.onStudio)api.onStudio();}},h('span',{html:SVG.spark,style:'display:inline-flex'}),'Animation studio');
 var box=h('div',{class:'vfl-pv',onclick:function(){moment=(moment+1)%3;redraw();}},h('div',{class:'vfl-pvc'},cv),h('div',{class:'vfl-pvt'},capT,capS,sb));
 function redraw(){clearTimeout(timer);timer=setTimeout(async function(){
   var my=++tok,info=getInfo();if(!info||!info.list.length)return;
   box.classList.add('busy');
   try{await renderPreview({list:info.list.slice(0,1),off:info.off,ratio:{w:3,h:4}},cv,moment);}catch(e){}
   if(my===tok)box.classList.remove('busy');
   capT.textContent=themeById(VS.theme).name;capS.textContent=['Word and meanings','Typed sentence','Word and meanings'][moment]+' \u00b7 tap for another';
 },240);}
 api.el=box;api.redraw=redraw;api.stop=function(){tok++;clearTimeout(timer);};return api;
}

/* =====================================================================
   THE SETTINGS PANEL (opens first, before the slideshow starts)
   ===================================================================== */
function openSheet(opt){
 if(SHEET||STAGE)return;
 if(opt!==undefined)SEL.only=(opt&&opt.set!=null)?opt.set:null;
 var a=A(),f=folder();
 if(!a||!f||!f.words||!f.words.length){toast('This folder has no vocabulary list yet');return;}
 if(SEL.fi!==CUR_FI){SEL.set=null;SEL.fi=CUR_FI;}
 var only=SEL.only;
 if(only!=null&&setLocked(only)){SEL.only=null;toast(unitOf()+' '+(only+1)+' is locked. Unlock it in the app to use it here.');return;}
 pushH();lockBody(true);document.body.classList.add('vfl-on');
 var nSets=setCountOf(f);
 var note=h('p',{class:'vfl-note'},'Choose a set to begin.');
 /* set picker: a button like Quiz / Worksheet that opens a list, one set only */
 var chips=[],chipBox=h('div',{class:'qzsets vfl-setlist',role:'listbox','aria-label':'Choose a set'});
 var setLbl=h('span',{class:'vfl-setlbl'},'Choose a set');
 var setBtn=h('button',{type:'button',class:'mttog vfl-setbtn','aria-haspopup':'listbox','aria-expanded':'false',onclick:function(){toggleList();}},
   h('span',{class:'vfl-seti',html:SVG.film}),setLbl,h('span',{class:'mtchev',html:SVG.chev}));
 var listWrap=h('div',{class:'vfl-listwrap'},h('div',null,chipBox));listWrap.inert=true;
 function toggleList(open){var on=open==null?!listWrap.classList.contains('open'):open;listWrap.classList.toggle('open',on);listWrap.inert=!on;setBtn.classList.toggle('on',on);setBtn.setAttribute('aria-expanded',String(on));}
 var RG=null,words=[],B=[0,CFG.step],total=0,steps=1;
 var rangeHost=h('div');
 var wrap=h('div',{class:'vfl-rangewrap'},h('div',null,rangeHost));wrap.inert=true;
 var sumB=h('b'),sumS=h('small');
 function updSum(){
   if(SEL.set==null){sumB.textContent='Choose a set';sumS.textContent='Then pick the words';return;}
   var a0=B[SEL.ia],b0=B[SEL.ib],n=b0-a0;sumB.textContent=n+' word'+(n===1?'':'s')+' ready';sumS.textContent='#'+(a0+1)+' to #'+b0+' \u00b7 about '+Math.max(1,Math.round(n*20/60/(VS.speed||1)))+' min';}
 function useSet(si,keep){
   SEL.set=si;words=setWords(si);total=words.length;B=bounds(total);steps=B.length-1;
   if(!keep||SEL.ib>steps||SEL.ib<=SEL.ia){SEL.ia=0;SEL.ib=steps;}
   RG=makeRange(words,SEL,function(final){updSum();if(final)pv.redraw();});
   rangeHost.textContent='';rangeHost.append(RG.el);
   sync();pv.redraw();
 }
 for(var s=0;s<nSets;s++)(function(s){
   var lk=setLocked(s),n=setWords(s).length;
   var c=h('button',{type:'button',role:'option',class:'qzset'+(lk?' lkd':''),style:'--h:'+((s*360/nSets+212)%360|0),'aria-selected':'false','aria-disabled':lk?'true':null,title:lk?'Locked set':n+' words',
     onclick:function(){
       if(lk){note.className='vfl-note warn';note.textContent=unitOf()+' '+(s+1)+' is locked. Unlock it in the app to use it here.';return;}
       toggleList(false);useSet(s,false);
     }},h('i'),unitOf()+' '+(s+1),lk?h('span',{class:'vfl-lk','aria-hidden':'true'},'\u{1F512}'):null);
   chips.push(c);chipBox.append(c);})(s);
 var go=h('button',{type:'button',class:'btn primary vfl-start',onclick:function(){startFlow();}},h('span',{class:'vfl-pl',html:SVG.play}),h('span',null,'Start Vocab Flow'));
 var gen=h('button',{type:'button',class:'vfl-genbtn','aria-label':'Generate video',title:'Generate video',onclick:function(){openGen({from:'sheet'});}},h('span',{html:SVG.film}),h('span',{class:'vfl-gentxt'},'Video'));
 function sync(){
   chips.forEach(function(c,i){c.setAttribute('aria-selected',String(SEL.set===i));c.classList.toggle('on',SEL.set===i);});
   var open=SEL.set!=null;wrap.classList.toggle('open',open);wrap.inert=!open;go.disabled=!open;gen.disabled=!open;
   setLbl.textContent=open?unitOf()+' '+(SEL.set+1)+' \u00b7 '+total+' words':'Choose a set';
   note.className='vfl-note';note.textContent=open?'Drag the balls to pick the words (steps of '+CFG.step+').':'Choose a set to begin.';
   if(RG)RG.sync();updSum();
 }
 var pv=makePreview(function(){if(SEL.set==null)return null;var r=selectedRange();return {list:r.list,off:r.a};});
 var design=makeDesign({mode:'show',onChange:function(k){updSum();pv.redraw();}});
  pv.onStudio=function(){design.openStudio();};
 var styleBox=makeStyleBox(function(){gen.style.display=vstyleOf()==='classic'?'':'none';});gen.style.display=vstyleOf()==='classic'?'':'none';
 var wordsAcc=makeAcc('Words',only!=null?unitOf()+' '+(only+1):folderName(),h('div',null,only!=null?null:setBtn,only!=null?null:listWrap,note,wrap),true);
 var x=h('button',{type:'button',class:'vfl-x','aria-label':'Close',onclick:function(){closeSheet();},html:SVG.x});
 var dock=h('div',{class:'vfl-dock'},h('div',{class:'vfl-dsum'},sumB,sumS),gen,go);
 var sheet=h('div',{class:'vfl-sheet',role:'dialog','aria-modal':'true','aria-label':'Vocab Flow settings'},
   h('div',{class:'vfl-head'},h('span',{class:'vfl-ico',html:SVG.vid}),h('div',null,h('h3',null,'Vocab Flow'),h('small',null,folderName()+(only!=null?' \u00b7 '+unitOf()+' '+(only+1):'')+' \u00b7 set it up, then press Start')),x),
   pv.el,
   h('div',{class:'qz vfl-body'},styleBox.el,wordsAcc,design.el),
   dock);
 var ov=h('div',{class:'vfl-ov',onclick:function(e){if(e.target===ov)closeSheet();}},sheet);
 overlayHost().append(ov);SHEET={ov:ov,sync:sync,pv:pv};
 if(only!=null)useSet(only,SEL.set===only);
 else if(SEL.set!=null&&!setLocked(SEL.set))useSet(SEL.set,true);else{SEL.set=null;sync();}
 document.addEventListener('keydown',escSheet,true);
 function escSheet(e){if(!SHEET){document.removeEventListener('keydown',escSheet,true);return;}if(e.key==='Escape'&&!STAGE&&!GEN){e.stopPropagation();closeSheet();}}
}
function overlayHost(){return document.fullscreenElement||document.body;}

/* the same design controls, opened over a running show (changes apply to the show straight away) */
function openDesign(){
 if(!STAGE||!ST||ST.design)return;
 var was=ST.playing;setPlaying(false);
 var timer=0;
 var design=makeDesign({mode:'live',onChange:function(){clearTimeout(timer);timer=setTimeout(function(){if(ST){ST.prm=prmFromVS();ST.speed=VS.speed;if(ST.els.spd)ST.els.spd.textContent=fmtSpeed(ST.speed);rebuildHere(true);}},320);}});
 var x=h('button',{type:'button',class:'vfl-x','aria-label':'Close',onclick:function(){close();},html:SVG.x});
 var sheet=h('div',{class:'vfl-sheet vfl-live',role:'dialog','aria-modal':'true','aria-label':'Design'},
   h('div',{class:'vfl-head'},h('span',{class:'vfl-ico',html:SVG.vid}),h('div',null,h('h3',null,'Design'),h('small',null,'Changes show on the card behind')),x),
   h('div',{class:'qz vfl-body'},design.el),
   h('div',{class:'vfl-dock'},h('div',{class:'vfl-dsum'},h('b',null,'Looks right?'),h('small',null,'Close to keep watching')),h('button',{type:'button',class:'btn primary vfl-start',onclick:function(){close();}},h('span',null,'Done'))));
 var ov=h('div',{class:'vfl-ov live',onclick:function(e){if(e.target===ov)close();}},sheet);
 STAGE.append(ov);ST.design={ov:ov};
 function close(){if(!ST||!ST.design)return;clearTimeout(timer);ST.design.ov.remove();ST.design=null;ST.prm=prmFromVS();rebuildHere(true);}
}

/* =====================================================================
   VOCAB FLOW FOR ONE WORD (the small button beside a lesson card's main word).
   Uses the current Vocab Flow settings. One screen for the word with its first example,
   then one screen for every other example, then one for every context the card has.
   When the last screen ends the show closes by itself and the lesson card is there again.
   ===================================================================== */
function ctxSegs(text,word){
 text=String(text||'').replace(/\s+/g,' ').trim();if(!text)return [];
 var k=String(word||'').trim().toLowerCase(),esc=function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');},pat;
 if(!k)return [['t',text]];
 if(/[\s-]/.test(k))pat=k.split(/[\s-]+/).map(esc).join('[\\s-]');else pat=esc(k.slice(0,Math.max(4,k.length-3)));
 var re=new RegExp('\\b('+pat+')[\\w\\u00C0-\\u024F]*','gi'),segs=[],last=0,m;
 while((m=re.exec(text))){if(m.index>last)segs.push(['t',text.slice(last,m.index)]);segs.push(['h',m[0]]);last=m.index+m[0].length;if(m[0].length===0)re.lastIndex++;}
 if(last<text.length)segs.push(['t',text.slice(last)]);
 return segs;}
function wordOfCard(el){
 var a=A(),card=el.closest('.wcard')||el.closest('article')||document,z=card.querySelector('.ztgl[data-fi][data-w]'),fi=null,w=null,f,list,nm;
 function find(F,nm){var ws=(F&&F.words)||[],i;for(i=0;i<ws.length;i++)if(lc(ws[i])===nm)return ws[i];return null;}
 function fold(i){var F=folderAt(i);if(F&&F.custom&&F.id===HX.barronsId)return barronsFolder()||F;return F;}
 if(z){fi=+z.getAttribute('data-fi');nm=String(z.getAttribute('data-w')||'').toLowerCase();w=find(fold(fi),nm);}
 if(!w){var st=a.S&&a.S.study;fi=a.CUR;f=fold(fi);
  if(st&&st.list&&f&&f.words&&el.closest('.lw')){var cand=f.words[st.list[st.idx]];
   var shown=String(el.firstChild&&el.firstChild.nodeValue||el.textContent||'').trim().toLowerCase();
   if(cand&&(!shown||lc(cand)===shown))w=cand;}}
 if(!w){fi=a.CUR;var shown2=String(el.firstChild&&el.firstChild.nodeValue||el.textContent||'').trim().toLowerCase();w=find(fold(fi),shown2);}
 return w?{w:w,fi:fi,card:card}:null;}
function setIdxOf(w,fi){
 var F=folderAt(fi);if(F&&F.custom&&F.id===HX.barronsId)F=barronsFolder()||F;
 if(F&&F.groups){for(var g=0;g<F.groups.length;g++)if(F.groups[g].some(function(x){return x===w||lc(x)===lc(w);}))return g;return 0;}
 return Math.max(0,Math.floor((w.i|0)/CFG.setSize));}
function wordEntries(w,card){
 var head=lc(w),items=[],xs=(w.x||[]).filter(function(x){return x&&x.s&&x.s.length;});
 xs.forEach(function(x,i){items.push({s:x.s,label:xs.length>1?'Example '+(i+1)+' of '+xs.length:'Example'});});
 var info=null,list=[];
 try{var cw=card&&card.querySelector('.iqx-cw');info=cw&&cw.__info;}catch(e){}
 try{if(info&&window.IQCTX&&IQCTX.items)list=IQCTX.items(info.w,info.b)||[];}catch(e){list=[];}
 var segsOf=function(it){if(!it)return [];if(Array.isArray(it.segs)&&it.segs.length)return it.segs;if(Array.isArray(it.s)&&it.s.length)return it.s;return ctxSegs(it.text||it.t||'',head);};
 var ctx=list.map(function(it){return {s:segsOf(it),note:it&&(it.note||it.nt||it.exam)||''};}).filter(function(c){return c.s.length;});
 ctx.forEach(function(c,i){items.push({s:c.s,note:typeof c.note==='string'?c.note:'',label:'Context '+(i+1)+(ctx.length>1?' of '+ctx.length:'')});});
 var notes=(w.o||[]).filter(function(n){return typeof n==='string'&&n.trim();});
 return [Object.assign({},w,{_items:items,_notes:notes,_lbl:[xs.length?xs.length+' example'+(xs.length>1?'s':''):'',ctx.length?ctx.length+' context'+(ctx.length>1?'s':''):''].filter(Boolean).join(' \u00b7 ')||'Meaning'})];}
function openWordFlow(el){
 if(SHEET||STAGE||GEN)return;
 var a=A();if(!a)return;
 var r=wordOfCard(el);if(!r){toast('This word could not be opened in Vocab Flow');return;}
 CUR_FI=r.fi;
 var list=wordEntries(r.w,r.card);if(!list.length)return;
 VS.seed=1+Math.floor(Math.random()*997);vsSave();
 sndInit();
 openStage(list,0,{single:true,setIdx:setIdxOf(r.w,r.fi)});
 if(VS.fsStart)toggleFs();
 if(VS.landStart)toggleLand();
}
function selectedRange(){
 var words=setWords(SEL.set),B=bounds(words.length);
 var a0=B[SEL.ia],b0=B[SEL.ib];
 if(SEL.set==null||b0<=a0||b0>words.length){a0=0;b0=words.length;}
 return {a:a0,b:b0,list:words.slice(a0,b0)};
}
/* =====================================================================
   V FLOW EXAM STYLE. The app's own quiz or mastery exam (same questions, timers, hints,
   scoring, result page, reports and certificates) shown in the V Flow look.
   Nothing here decides a result: it reads the running exam, passes the learner's choices
   back to it, and never shows a right answer. A hint bulb appears 5 seconds after each
   question appears. The exam clock is the app's own and never pauses.
   ===================================================================== */
function XB(){try{var a=A();return a&&a.exam?a.exam:null;}catch(e){return null;}}
var EXMAP={
 gap:{t:'gap',f:'w',l:'Fill in the blank'},
 spell:{t:'dw',f:'w',l:'Choose the correct spelling'},
 mean:{t:'wd',f:'d',l:'Choose the English meaning'},
 syn:{t:'wd',f:'w',l:'Choose the closest word in meaning'},
 ant:{t:'wd',f:'w',l:'Choose the word most nearly opposite'},
 dw:{t:'dw',f:'w',l:'Which word matches this meaning?'},
 bw:{t:'bw',f:'w',l:'Which word has this Bangla meaning?'},
 wb:{t:'wb',f:'b',l:'Which Bangla meaning matches this word?'},
 db:{t:'dw',f:'b',l:'Which Bangla meaning matches this definition?'},
 bd:{t:'bw',f:'d',l:'Which meaning matches this Bangla?'},
 sm:{t:'sm',f:'d',l:'What does the highlighted word mean here?'},
 rep:{t:'sm',f:'w',l:'Which word can replace the highlighted word?'},
 opp:{t:'sm',f:'w',l:'Which word is opposite to the highlighted word?'}};
function exOptText(f,o){return f==='w'?lc(o):f==='d'?String(o.d||''):String(o.b||'');}
function exNextLabel(q,last){return q.sel==null?'Skip':(last?'Finish':'Next');}
function openExam(){
 if(STAGE&&ST&&ST.exam)return true;
 if(SHEET||STAGE||GEN)return false;
 var b=XB();if(!b||!b.live())return false;
 var ws=b.words();if(!ws.length)return false;
 var a=A();if(a)CUR_FI=a.CUR;
 VS.seed=1+Math.floor(Math.random()*997);vsSave();
 sndInit();
 openStage(ws,0,{practice:{kind:'exam',set:0},exam:true});
 pvEnter();
 if(VS.landStart)toggleLand();
 return true;
}
function startExamQuiz(){
 var b=XB();if(!ST||!ST.exam||ST.q)return;
 if(!b||!b.live()){exitStage();return;}
 var s=b.snap(),byId={},i,q;
 for(i=0;i<s.n;i++){q=b.q(i);if(!q)continue;[q.wid].concat(q.opts||[]).forEach(function(id){if(!byId[id]){var w=b.word(id);if(w)byId[id]=w;}});}
 ST.phase='quiz';ST.done=false;ST.ready=false;ST.building=false;
 ST.q={list:ST.list,byId:byId,qs:[],idx:0,correct:0,wrong:0,skipped:0,attempted:0,log:[],locked:false,timers:[],anims:[],fx:[],root:null,scene:'',
   hist:{cats:[],msgs:[],fx:[],styles:[],wrongMsgs:[],revA:[],revB:[]},sessions:1,wrongIds:[]};
 ST.ex={shown:-1};
 setSegs(s.n);qSetNav();setPlaying(true);
 ST.exTick=setInterval(examPoll,200);
 examRender(s.pos,true);
}
var EXCLK='<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>';
/* the classic hint bulb (same drawing as the classic exam screen) */
var EXBULB='<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="xhbg" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0" stop-color="#FFF3B8"/><stop offset="0.55" stop-color="#FFD24D"/><stop offset="1" stop-color="#F5A300"/></linearGradient></defs><path d="M12 2.4a6.6 6.6 0 0 0-3.95 11.9c.7.55 1.15 1.3 1.15 2.1v.6h5.6v-.6c0-.8.45-1.55 1.15-2.1A6.6 6.6 0 0 0 12 2.4z" fill="url(#xhbg)" stroke="#FFE9A0" stroke-width=".6"/><path d="M10.1 8.8l1.9 2.4 1.9-2.4M12 11.2v4.6" fill="none" stroke="#9A5B00" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/><rect x="9.2" y="17.7" width="5.6" height="1.7" rx=".85" fill="#C9CFEA"/><rect x="10.1" y="20" width="3.8" height="1.6" rx=".8" fill="#9AA3CC"/><path d="M19.2 2.6l.55 1.5 1.5.55-1.5.55-.55 1.5-.55-1.5-1.5-.55 1.5-.55z" fill="#fff"/></svg>';
/* =====================================================================
   QUIZ MOTION KIT. One set of fast, smooth motions shared by the quiz, the timed exam and the reviews.
   Answers arrive from BOTH sides in one motion (six patterns, never the same one twice running), cards
   open in ten different ways, and everything leaves quickly. Motion only: no answer, score or timer is decided here.
   ===================================================================== */
var QSLO=1.4;   /* quiz, practice and exam motion runs this many times slower than before (1 = the old speed) */
var QM={out:'cubic-bezier(.16,1,.3,1)',spring:'cubic-bezier(.34,1.45,.5,1)',io:'cubic-bezier(.65,0,.25,1)','in':'cubic-bezier(.5,0,.8,.4)'};
function qmPick(n,key){var last=ST[key]==null?-1:ST[key],v;do{v=Math.floor(Math.random()*n);}while(v===last&&n>1);ST[key]=v;return v;}
/* the answer buttons: from both sides at once */
function qmOptsIn(opts,base){
 try{
  var bs=[].slice.call(opts.children),n=bs.length;if(!n)return;
  /* 16 ways in, in 7 families (both sides, from the right, from the left, drop down, float up, from the centre, from the corners); never the same way or the same family twice in a row */
  var FAM=[0,0,0,0,0,0,1,2,3,4,3,5,5,6,6,5],calm=pvPref().calm,m,lf=ST.qmFam==null?-1:ST.qmFam,tries=0;
  do{m=calm?[0,9,11][Math.floor(Math.random()*3)]:qmPick(16,'qmO');tries++;}while((FAM[m]===lf||(calm&&tries<2&&m===ST.qmO0))&&tries<12);
  ST.qmFam=FAM[m];ST.qmO0=m;
  var W=Math.max(40,Math.min(150,(opts.clientWidth||320)*.34)),H=Math.max(36,Math.min(110,(opts.clientHeight||300)*.3)),mid=(n-1)/2,T='translate';
  bs.forEach(function(b,k){
   var side=k%2?1:-1,dl=base+k*56,d=480,e=QM.out,f,X,Y=0,sc=side;
   if(m===1)side=k<mid?-1:(k>mid?1:side);else if(m===8)side=(k%4<2)?-1:1;
   X=side*W;
   switch(m){
    case 0:f=[{opacity:0,transform:T+'X('+X+'px) scale(.96)'},{opacity:1,transform:'none'}];break;
    case 1:X*=1.2;f=[{opacity:0,transform:T+'X('+X+'px)'},{opacity:1,transform:'none'}];dl=base+Math.min(k,n-1-k)*74;break;
    case 2:f=[{opacity:0,transform:T+'X('+X+'px) rotate('+(side*3)+'deg)',filter:'blur(7px)'},{opacity:1,transform:'none',filter:'blur(0)'}];e=QM.spring;break;
    case 3:f=[{opacity:1,clipPath:'inset(0 '+(side<0?'100%':'0')+' 0 '+(side<0?'0':'100%')+' round 16px)'},{opacity:1,clipPath:'inset(0 0 0 0 round 16px)'}];d=560;e=QM.io;break;
    case 4:f=[{opacity:0,transform:'perspective(700px) '+T+'X('+(X*.6)+'px) rotateY('+(side*30)+'deg) scale(.95)'},{opacity:1,transform:'none'}];break;
    case 5:f=[{opacity:0,transform:T+'X('+(X*1.6)+'px)'},{opacity:1,transform:T+'X('+(-side*9)+'px)',offset:.7},{opacity:1,transform:'none'}];d=620;break;
    case 6:side=1;f=[{opacity:0,transform:T+'X('+(W*1.7)+'px)'},{opacity:1,transform:'none'}];dl=base+k*70;d=520;break;                      /* all from the right */
    case 7:side=-1;f=[{opacity:0,transform:T+'X('+(-W*1.7)+'px)'},{opacity:1,transform:'none'}];dl=base+k*70;d=520;break;                    /* all from the left */
    case 8:side=0;f=[{opacity:0,transform:T+'Y('+(-H*1.6)+'px) scale(.96)'},{opacity:1,transform:T+'Y(7px)',offset:.62},{opacity:1,transform:T+'Y(-3px)',offset:.82},{opacity:1,transform:'none'}];d=640;dl=base+k*80;break;   /* drop down and settle */
    case 9:side=0;f=[{opacity:0,transform:T+'Y('+(H*1.3)+'px) scale(.97)',filter:'blur(5px)'},{opacity:1,transform:'none',filter:'blur(0)'}];dl=base+k*70;d=560;break;   /* float up */
    case 10:side=0;f=[{opacity:0,transform:T+'Y('+(-H*1.8)+'px) rotate('+(k%2?4:-4)+'deg)'},{opacity:1,transform:'none'}];e=QM.spring;dl=base+(n-1-k)*70;d=600;break;   /* rain: the last one lands first */
    case 11:side=0;f=[{opacity:0,transform:'scale(.78)'},{opacity:1,transform:'scale(1.03)',offset:.7},{opacity:1,transform:'none'}];dl=base+Math.abs(k-mid)*70;d=520;break;   /* bloom from the middle */
    case 12:side=0;f=[{opacity:0,transform:'perspective(700px) rotateX(-70deg) '+T+'Y(-12px)',transformOrigin:'top center'},{opacity:1,transform:'none',transformOrigin:'top center'}];dl=base+k*80;d=560;break;   /* flip down */
    case 13:side=k%2?1:-1;f=[{opacity:0,transform:T+'('+(side*W*.8)+'px,'+(side<0?-H:H)+'px) scale(.94)'},{opacity:1,transform:'none'}];dl=base+k*60;break;   /* from opposite corners */
    case 14:side=1;f=[{opacity:0,transform:T+'(' +(W*1.4)+'px,'+(-H*.5)+'px) skewX(-12deg)'},{opacity:1,transform:'none'}];dl=base+(n-1-k)*65;d=540;break;   /* slides in from the top right, bottom first */
    default:side=0;f=[{opacity:0,transform:'rotate('+(k%2?-8:8)+'deg) scale(.6)'},{opacity:1,transform:'none'}];e=QM.spring;dl=base+k*65;d=560;   /* spin up */
   }
   dl=base+(dl-base)*.7;d=Math.min(d,440);
   qAnim(b,f,{d:d,delay:dl,ease:e,fill:'backwards'});
   var ob=b.classList.contains('vfl-opt')?b:b.querySelector('.vfl-opt'),sd=side||1;
   var kk=b.querySelector('.k');if(kk)qAnim(kk,[{transform:'scale(.4)',opacity:0},{transform:'none',opacity:1}],{d:240,delay:dl+60,ease:QM.out,fill:'backwards'});
   qLater(dl,function(){snd('optTick',{i:k,side:side});});
  });
  qLater(base,function(){snd('slide',{dir:1});});
 }catch(e){}}
/* the question card: ten ways to arrive, never the same one twice running */
function qmCardIn(card,delay){
 try{
  var r='round 22px',C=[
   [{opacity:0,transform:'translateY(26px) scale(.97)'},{opacity:1,transform:'none'}],
   [{opacity:0,transform:'translateX(46px)'},{opacity:1,transform:'none'}],
   [{opacity:0,transform:'translateX(-46px)'},{opacity:1,transform:'none'}],
   [{opacity:0,transform:'perspective(700px) rotateX(-16deg) translateY(18px)'},{opacity:1,transform:'none'}],
   [{opacity:0,filter:'blur(10px)',transform:'scale(1.05)'},{opacity:1,filter:'blur(0)',transform:'none'}],
   [{opacity:1,clipPath:'inset(0 100% 0 0 '+r+')'},{opacity:1,clipPath:'inset(0 0 0 0 '+r+')'}],
   [{opacity:1,clipPath:'inset(0 50% 0 50% '+r+')'},{opacity:1,clipPath:'inset(0 0 0 0 '+r+')'}],                    /* opens from the middle to both sides */
   [{opacity:1,clipPath:'circle(0% at 50% 50%)'},{opacity:1,clipPath:'circle(150% at 50% 50%)'}],
   [{opacity:0,transform:'rotate(-3deg) translateY(30px) scale(.96)'},{opacity:1,transform:'none'}],
   [{opacity:0,transform:'perspective(800px) rotateY(24deg) scale(.96)'},{opacity:1,transform:'none'}]];
  var v=qmPick(C.length,'qmC');
  qAnim(card,C[v],{d:(v>=5&&v<=7)?620:520,delay:delay==null?60:delay,ease:(v>=5&&v<=7)?QM.io:QM.out,fill:'backwards'});
 }catch(e){}}
/* progress dots appear one after another */
function qmDots(dots){
 try{[].forEach.call(dots.children,function(d,k){qAnim(d,[{opacity:0,transform:'scale(0)'},{opacity:1,transform:'none'}],{d:300,delay:140+Math.min(k,26)*14,ease:QM.spring,fill:'backwards'});});}catch(e){}}
/* a little pop for a number or mark that just changed */
function qmPop(el,amt){
 try{if(el)qAnim(el,[{transform:'scale(1)'},{transform:'scale('+(amt||1.5)+')',offset:.4},{transform:'scale(1)'}],{d:380,ease:QM.spring});}catch(e){}}
/* the touch ripple on an answer */
function qmRipple(b,e){
 try{
  if(!b||!b.animate||reducedNow())return;
  var r=b.getBoundingClientRect(),x=(e&&e.clientX)?e.clientX-r.left:r.width/2,y=(e&&e.clientY)?e.clientY-r.top:r.height/2,d=Math.max(r.width,r.height)*1.7;
  var i=h('i',{class:'vfl-rip','aria-hidden':'true'});i.style.cssText='left:'+x+'px;top:'+y+'px;width:'+d+'px;height:'+d+'px';
  b.append(i);
  var a=i.animate([{transform:'translate(-50%,-50%) scale(0)',opacity:.3},{transform:'translate(-50%,-50%) scale(1)',opacity:0}],{duration:520,easing:'cubic-bezier(.2,.7,.3,1)'});
  a.onfinish=function(){if(i.parentNode)i.remove();};
 }catch(er){}}
/* the card and the answers leave: the card lifts away, the answers slide out to both sides */
function qmOut(card,opts,root){
 var n=0;
 try{
  var bs=opts?[].slice.call(opts.children):[];n=bs.length;
  if(card)qAnim(card,[{opacity:1,transform:'none',filter:'blur(0)'},{opacity:0,transform:'translateY(-16px) scale(.97)',filter:'blur(4px)'}],{d:200,ease:QM['in'],fill:'forwards'});
  bs.forEach(function(b,k){qAnim(b,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+((k%2?1:-1)*40)+'px) scale(.96)'}],{d:190,delay:k*22,ease:QM['in'],fill:'forwards'});});
  if(root){[].forEach.call(root.querySelectorAll('.ex-foot,.ex-prog'),function(e){qAnim(e,[{opacity:1},{opacity:0}],{d:160,fill:'forwards'});});}
 }catch(e){}
 return 205+Math.max(0,n-1)*22;}
/* a number that counts up */
function qmCount(el,to,suffix,d,delay){
 try{
  if(!el)return;
  if(reducedNow()||!to){el.textContent=to+suffix;return;}
  el.textContent='0'+suffix;var t0=0;
  var step=function(ts){if(!ST||!ST.q||!el.isConnected)return;if(!t0)t0=ts;var p=(ts-t0-delay)/d;if(p<0){requestAnimationFrame(step);return;}p=Math.min(1,p);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suffix;if(p<1)requestAnimationFrame(step);};
  requestAnimationFrame(step);
 }catch(e){el.textContent=to+suffix;}}
/* how a question arrives (8 ways) and how it leaves (6 ways); a way is never used twice in a row */
var EXIN=[
 [{opacity:0,transform:'translateY(28px) scale(.97)'},{opacity:1,transform:'none'}],
 [{opacity:0,transform:'translateX(44px)'},{opacity:1,transform:'none'}],
 [{opacity:0,transform:'perspective(700px) rotateX(-16deg) translateY(20px)'},{opacity:1,transform:'none'}],
 [{opacity:0,filter:'blur(10px)',transform:'scale(1.05)'},{opacity:1,filter:'blur(0)',transform:'none'}],
 [{opacity:0,transform:'translateX(-44px)'},{opacity:1,transform:'none'}],
 [{opacity:0,transform:'perspective(800px) rotateY(24deg) scale(.96)'},{opacity:1,transform:'none'}],
 [{opacity:0,transform:'translateY(-30px) scale(1.03)'},{opacity:1,transform:'none'}],
 [{opacity:0,clipPath:'inset(0 100% 0 0 round 22px)'},{opacity:1,clipPath:'inset(0 0 0 0 round 22px)'}]];
var EXOPT=[
 [{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],
 [{opacity:0,transform:'translateX(-26px)'},{opacity:1,transform:'none'}],
 [{opacity:0,transform:'translateX(26px)'},{opacity:1,transform:'none'}],
 [{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}]];
var EXOUT=[
 [{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-22px) scale(.98)'}],
 [{opacity:1,transform:'none'},{opacity:0,transform:'translateX(-48px)'}],
 [{opacity:1,transform:'none'},{opacity:0,transform:'translateX(48px)'}],
 [{opacity:1,filter:'blur(0)',transform:'none'},{opacity:0,filter:'blur(6px)',transform:'scale(.92)'}],
 [{opacity:1,transform:'none'},{opacity:0,transform:'perspective(700px) rotateX(12deg) translateY(26px)'}],
 [{opacity:1,transform:'none'},{opacity:0,transform:'perspective(800px) rotateY(-22deg) translateX(-26px)'}]];
function exVar(n,key){var last=ST[key]==null?-1:ST[key],v;do{v=Math.floor(Math.random()*n);}while(v===last&&n>1);ST[key]=v;return v;}
function examRender(i,animate){
 var Q=ST&&ST.q,b=XB();if(!Q||!b||!b.live())return;
 var q=b.q(i);if(!q)return;
 var w=Q.byId[q.wid],m=EXMAP[q.type]||EXMAP.mean;
 if(!w){examClose();b.classic();return;}   /* a word the V Flow screen cannot show: carry on in the classic screen, same exam */
 var vq={wid:q.wid,type:m.t,ex:(q.ex==null?-1:q.ex)};
 Q.idx=i;Q.cur=vq;Q.scene='question';Q.locked=false;
 qTheme(w);
 var lay=pvLay(i),s=b.snap(),root=qMount('qq qv'+lay+' exm'+(s.master?' exmas':' exqz')),sels=b.sels(),last=i+1>=s.n;
 var dots=h('div',{class:'qh-dots'});sels.forEach(function(a,k){dots.append(h('i',{class:(k===i?'cur':(a?'dn':''))}));});
 /* the clock: one question's seconds in a quiz, the whole exam's time in Set Mastery and Master Award */
 var tm=h('span',{class:'ex-tm',role:'timer','aria-label':'Time left'},h('i',{class:'ex-ck',html:EXCLK}),h('b',null,s.clock),s.master?null:h('small',null,'s'));
 var hint=h('div',{class:'ex-pop','aria-live':'polite',hidden:q.hint?null:true},h('span',{class:'hk'},'Hint'),b.hintNode(i));
 var bulb=h('button',{type:'button',class:'exhbtn ex-bulb'+(q.hint?' on':''),'aria-label':'Hint',title:'Hint','aria-expanded':String(!!q.hint),hidden:q.hint?null:true,html:EXBULB,
   onclick:function(){var bb=XB();if(!bb||!bb.live())return;bb.hint(i);var open=hint.hidden;hint.hidden=!open;bulb.classList.toggle('on',open);pvHintToggle(open,bulb);bulb.setAttribute('aria-expanded',String(open));}});
 /* the bulb has its own fixed slot at the side, and its hint floats over the card: nothing else ever moves */
 var head=h('div',{class:'ex-hd'},h('span',{class:'ex-qn'},'Question '+(i+1)+' / '+s.n),h('div',{class:'ex-hr'},s.master?null:expSwitch(),tm,h('span',{class:'ex-slot'},bulb)),hint);
 var bar=s.master?null:h('div',{class:'ex-bar',role:'presentation'},h('i'));   /* a thin line above, only where each question has its own time */
 var card=h('div',{class:'vfl-qcard'},h('div',{class:'qlabel'},m.l),stemDom(vq,w));
 var opts=h('div',{class:'vfl-opts',role:'group','aria-label':'Answer choices'}),fcls={w:'ow',d:'oe',b:'ob'}[m.f],btns=[];
 (q.opts||[]).forEach(function(id,k){
   var o=Q.byId[id],on=q.sel===id;
   var bt=h('button',{type:'button',class:'vfl-opt '+fcls+(on?' sel':''),'data-wid':String(id),'aria-pressed':String(on),onclick:function(e){qmRipple(bt,e);examPick(id);}},
     h('span',{class:'k'},String.fromCharCode(65+k)),h('span',{class:'t'},q.sp?q.sp[id]:o?(m.t==='gap'&&window.iqForm?iqForm(w.x[vq.ex],w,o):exOptText(m.f,o)):''));
   btns.push([id,bt]);opts.append(bt);});
 var nxt=h('button',{type:'button',class:'ex-btn',onclick:function(){examNext();}},exNextLabel(q,last));
 var foot=h('div',{class:'ex-foot'},h('button',{type:'button',class:'ex-btn',onclick:function(){examLeave();}},'End quiz'),nxt);
 var inner=h('div',{class:'vfl-qin'},bar,head,h('div',{class:'ex-prog'},dots),h('div',{class:'qbody'},card,opts),foot);
 root.append(inner);
 ST.ex={shown:i,root:root,tm:tm,fill:bar?bar.firstChild:null,bulb:bulb,btns:btns,nxt:nxt,last:last,st:'',lock:false,hintAt:(q.hintAt!=null?q.hintAt:5)};
 setTitles('Question '+(i+1)+' / '+s.n,s.title);
 ST.els.seg.forEach(function(sg,k){sg.classList.toggle('done',k<i);sg.firstChild.style.width=k<i?'100%':'0';});
 qFit();
 examPoll(true);
 if(animate!==false){
   snd('card');
   qAnim(head,[{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'none'}],{d:360,ease:QM.out,fill:'backwards'});
   if(bar)qAnim(bar,[{opacity:0,transform:'scaleX(.2)',transformOrigin:'left'},{opacity:1,transform:'scaleX(1)',transformOrigin:'left'}],{d:480,fill:'backwards'});
   qmDots(dots);
   qmCardIn(card,60);
   qmOptsIn(opts,230);
   var fk=foot.children;
   if(fk[0])qAnim(fk[0],[{opacity:0,transform:'translateX(-28px)'},{opacity:1,transform:'none'}],{d:420,delay:480,ease:QM.out,fill:'backwards'});
   if(fk[1])qAnim(fk[1],[{opacity:0,transform:'translateX(28px)'},{opacity:1,transform:'none'}],{d:420,delay:480,ease:QM.out,fill:'backwards'});
 }
}
function examPick(id){
 var b=XB(),X=ST&&ST.ex;if(!b||!b.live()||!X||!X.btns||X.lock)return;
 X.lock=true;b.pick(id);
 X.btns.forEach(function(p){var on=p[0]===id;p[1].classList.toggle('sel',on);p[1].setAttribute('aria-pressed',String(on));p[1].classList.add('lk');});
 if(X.nxt)X.nxt.classList.add('lk');
 snd('select');
 try{X.btns.forEach(function(p,ix){if(p[0]===id)qAnim(p[1],[{transform:'scale(1)'},{transform:'scale(1.03)',offset:.45},{transform:'scale(1)'}],{d:300,ease:QM.spring});else qAnim(p[1],[{opacity:1,transform:'none'},{opacity:.5,transform:'translateX('+(ix%2?8:-8)+'px) scale(.98)'}],{d:240,ease:QM.out});});}catch(e){}
 setTimeout(function(){if(!examExplain())examAdvance(X);},260);   /* a short beat to see the choice, then the next question arrives by itself */
}
/* practice quiz only: after an answer (or time out) the next screen is the explanation card; it moves on by itself or with Continue */
function expOn(){try{return localStorage.getItem('iq-explain')!=='0';}catch(e){return window.__iqExp!==false;}}
function expSwitch(){
 var t=h('button',{type:'button',class:'iqex-sw',role:'switch','aria-checked':String(expOn())},h('span',null,'Explanation'),h('i'));
 t.addEventListener('click',function(e){e.stopPropagation();var on=!expOn();window.__iqExp=on;try{localStorage.setItem('iq-explain',on?'1':'0');}catch(_){}t.setAttribute('aria-checked',String(on));});
 return t;}
function examExplain(){
 var b=XB(),X=ST&&ST.ex;if(!b||!b.live()||!X||!X.root||!expOn())return false;
 var s=b.snap();if(s.master)return false;
 if(X.exp)return true;
 var q=b.q(s.pos),w=q&&b.word(q.wid),a=q&&b.word(q.ans);if(!w||!a)return false;
 X.exp=true;X.lock=true;b.hold();
 var opt=function(id){var n=X.btns.filter(function(p){return p[0]===id;})[0];return n?n[1].querySelector('.t').textContent:'';};
 var ok=q.sel===q.ans,show=function(){
  if(!ST||ST.ex!==X||!X.root||!X.root.isConnected)return;
  var top=h('div',{class:'iqex-v '+(ok?'ok':'no')},h('span',{class:'iqex-m'},ok?'\u2713':'\u2717'),h('div',null,
    h('h3',null,ok?'Correct':q.sel==null?'Time is up':'Not quite'),
    (q.sel!=null&&!ok)?h('p',{class:'was'},opt(q.sel)):null,h('p',{class:'right'},opt(q.ans))));
  var pic=h('div',{class:'vfl-qcard iqex-pic'});
  var cards=(a===w?[w]:[w,a]).map(function(x){return h('div',{class:'vfl-qcard iqex-c'},h('b',null,lc(x)),h('p',null,x.d||''),x.b?h('p',{class:'bn'},x.b):null);});
  var fill=h('i'),done=false,auto=null;
  var go=h('button',{type:'button',class:'iqex-go'},fill,h('span',null,s.pos+1>=s.n?'Finish':'Continue'));
  var next=function(){if(done||!ST||ST.ex!==X)return;done=true;go.disabled=true;if(auto){auto.onfinish=null;auto.cancel();}
    try{ov.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX(-40px)'}],{duration:reducedNow()?1:240,easing:QM['in'],fill:'forwards'});}catch(e){}
    setTimeout(function(){if(ST&&ST.ex===X)examGo();},reducedNow()?20:240);};
  go.addEventListener('click',next);
  var ov=h('div',{class:'iqex-ov'},h('div',{class:'iqex-top'},expSwitch()),top,pic,cards,go);
  /* touching or scrolling the card to read it stops the automatic move */
  var stay=function(e){if(go.contains(e.target)||!auto)return;auto.onfinish=null;auto.cancel();auto=null;};
  ov.addEventListener('pointerdown',stay);ov.addEventListener('wheel',stay,{passive:true});
  X.root.append(ov);snd('card');
  qmCardIn(top,0);cards.forEach(function(c,i){qmCardIn(c,220+i*120);});qmCardIn(pic,110);
  try{auto=fill.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:8000,fill:'forwards'});auto.onfinish=next;}catch(e){}
  try{var P=window.IqraPics,M=window.IqraMedia,word=String(w.w).toLowerCase();
   if(P&&M&&!(P.cfg&&P.cfg.on===false))P.lookup(word,'').then(function(it){if(!it||String(it.w||'').toLowerCase()!==word)return;return window.IqraV2?window.IqraV2(it):it;}).then(function(it){
    if(!it||!ov.isConnected)return;var im=h('img',{alt:'',decoding:'async'});pic.append(im);return M.show(im,it);}).catch(function(){pic.textContent='';});}catch(e){}
 };
 var ms=0;try{ms=qmOut(X.root.querySelector('.vfl-qcard'),X.root.querySelector('.vfl-opts'),X.root);}catch(e){}
 setTimeout(show,Math.round(ms*QSLO*(reducedNow()?.35:1)/Math.max(.25,ST.speed||1))+15);
 return true;}
function examAdvance(X){
 if(!ST||ST.ex!==X||!X.root)return;
 var b=XB();if(!b||!b.live())return;
 var k=reducedNow()?.35:1,sp=Math.max(.25,ST.speed||1);
 var card=X.root.querySelector('.vfl-qcard'),opts=X.root.querySelector('.vfl-opts');
 var ms=qmOut(card,opts,X.root);
 setTimeout(function(){if(ST&&ST.ex===X)examGo();},Math.round(ms*QSLO*k/sp)+15);
}
function examNext(){   /* Skip (button, Enter or right arrow): leaves the same way an answer does */
 var b=XB(),X=ST&&ST.ex;if(!b||!b.live()||!X||X.lock)return;
 X.lock=true;if(X.nxt)X.nxt.classList.add('lk');
 snd('confirm');examAdvance(X);
}
function examGo(){
 var b=XB();if(!b||!b.live())return;
 b.next();examPoll();
}
function examPoll(soft){
 if(!ST||!ST.exam)return;
 var b=XB();
 if(!b||!b.live()){examClose();return;}
 var s=b.snap(),X=ST.ex;if(!X)return;
 if(s.pos!==X.shown){if(!soft)examRender(s.pos,true);return;}
 if(X.tm&&X.tm.children[1])X.tm.children[1].textContent=s.clock;
 if(X.fill)X.fill.style.width=(s.frac*100).toFixed(1)+'%';
 var st=s.total?(s.left<=60?'danger':s.left<=180?'warn':''):s.master?(s.left<=300?'danger':s.left<=900?'warn':''):(s.left<=5?'danger':s.left<=10?'warn':'');
 if(X.root&&X.st!==st){X.root.classList.remove('exw','exd');if(st)X.root.classList.add(st==='danger'?'exd':'exw');X.st=st;}
 if(X.bulb&&X.bulb.hidden&&s.el>=X.hintAt){X.bulb.hidden=false;pvHintOn(X);}   /* the hint bulb: when this question's hint time is reached */
}
function examClose(){
 if(!ST||!ST.exam||ST.exClosing)return;
 ST.exClosing=true;
 var a=A();try{if(a&&a.S&&a.S.screen)ovScreen=a.S.screen;}catch(e){}   /* the app goes back to the screen it is on now (the result page) */
 var X=ST.ex,st=ST,fin=function(){if(ST===st&&ST.exam)exitStage(false);};
 try{
  if(X&&X.root&&X.root.animate&&!reducedNow()){
   X.root.animate([{opacity:1,transform:'none',filter:'blur(0)'},{opacity:0,transform:'scale(1.04)',filter:'blur(6px)'}],{duration:260,easing:'cubic-bezier(.5,0,.8,.4)',fill:'forwards'});
   setTimeout(fin,250);return;}
 }catch(e){}
 fin();
}
function examLeave(){
 if(!STAGE||!ST||!ST.exam||STAGE.querySelector('.ex-conf'))return;
 var b=XB();if(!b||!b.live())return;
 var close=function(){var o=STAGE&&STAGE.querySelector('.ex-conf');if(o)o.remove();};
 var no=h('button',{type:'button',class:'ex-btn',onclick:close},'Keep going');
 var yes=h('button',{type:'button',class:'ex-btn pri',onclick:function(){close();var bb=XB();if(bb&&bb.live())bb.quit();examPoll();}},'End quiz');
 var ov=h('div',{class:'ex-conf',role:'dialog','aria-modal':'true','aria-label':'End the quiz',onclick:function(e){if(e.target===ov)close();}},
   h('div',{class:'ex-box'},h('h3',null,'End the quiz now?'),h('p',null,'Unanswered questions will count as wrong.'),h('div',{class:'ex-row'},no,yes)));
 STAGE.append(ov);no.focus();
}
/* V Flow practice: the quiz of Vocab Flow (same look, sounds, feedback and word recaps) started straight from a set page, with no slideshow before it */
function startPracticeQuiz(){
 if(!ST||!ST.practice||ST.q)return;
 ST.phase='ask';ST.done=false;ST.ready=false;ST.building=false;
 var Q=qNewSession(ST.list);
 if(!Q.qs.length){toast('This set has no questions for this practice yet');exitStage();return;}
 qSetNav();setPlaying(true);qBeginQuiz();
}
function openPractice(o){
 if(SHEET||STAGE||GEN)return false;
 var a=A();if(!a)return false;
 CUR_FI=(o&&o.fi!=null)?o.fi:a.CUR;
 var f=folder();if(!f||!f.words||!f.words.length){toast('This folder has no vocabulary list yet');return false;}
 var si=(o&&o.set!=null)?(o.set|0):0,list;
 if(o&&o.ids&&o.ids.length){var want={};o.ids.forEach(function(i){want[i]=1;});list=f.words.filter(function(w){return w&&want[w.i];});}
 else{
  if(setLocked(si)){toast(unitOf()+' '+(si+1)+' is locked. Unlock it in the app to use it here.');return false;}
  list=setWords(si);}
 if(!list.length)return false;
 VS.seed=1+Math.floor(Math.random()*997);vsSave();
 sndInit();
 openStage(list,0,{practice:{kind:(o&&o.kind)||'mix',set:si,review:!!(o&&o.review)}});
 pvEnter();
 if(VS.landStart)toggleLand();
 return true;
}
function startFlow(){
 var r=selectedRange();if(!r.list.length)return;
 if(ANF)ANF.destroy();
 if(SHEET){if(SHEET.pv)SHEET.pv.stop();SHEET.ov.remove();SHEET=null;}
 VS.seed=1+Math.floor(Math.random()*997);vsSave();
 sndInit();                                   /* the Start tap is the user gesture the phone needs before any sound */
 var sty=vstyleOf();
 if(sty==='flow')openStage(r.list.map(wordEntriesSeq),r.a,{seq:true});
 else openStage(r.list,r.a,sty==='bar'?{vstyle:'bar'}:undefined);
 if(VS.fsStart)toggleFs();
 if(VS.landStart)toggleLand();
}

/* =====================================================================
   VOCAB FLOW SETTINGS - independent of every other screen of the app.
   Fonts, sizes, themes, ghost letters and the rest are stored under their own key
   ("iqra.vflow"), so nothing here can change, or be changed by, the lesson cards.
   ===================================================================== */
var VS_DEF={vstyle:'classic',theme:'cream',
 fonts:{word:'ragnar',en:'lit',bn:'hasan',sent:'lit'},
 sizes:{word:100,en:100,bn:100,sent:100,pos:100,pron:100},
 ghost:{en:true,bn:true},snd:{key:'bubble',hl:'auto',motion:'airy',mix:{key:[],hl:[],motion:[]}},sa:{mode:'off',picks:[]},anim:{mode:'off',picks:[],pack:'calm',shuffle:false},hl:true,hlStyle:'marker',meanLayout:'side',avr:0,type:1,hold:1,trans:true,speed:1,seed:1,sound:true,volume:70,
 keep:{pron:true,pos:true,no:true,en:true,bn:true,ex:true,ref:true},
 fsStart:false,landStart:false,logoPos:'br',pos:{x:0,y:0}};
var VS=null;
function vsLoad(){
 var s=lsGet('vs',null),o=JSON.parse(JSON.stringify(VS_DEF));
 if(s&&typeof s==='object'){
  ['theme','hl','hlStyle','meanLayout','avr','type','hold','trans','speed','seed','sound','volume','fsStart','landStart','logoPos','vstyle'].forEach(function(k){if(s[k]!==undefined)o[k]=s[k];});
  ['fonts','sizes','ghost','keep','snd','anim','pos','sa'].forEach(function(k){if(s[k]&&typeof s[k]==='object')Object.keys(o[k]).forEach(function(q){if(s[k][q]!==undefined)o[k][q]=s[k][q];});});
 }
 if(s&&typeof s==='object'&&s.hlStyle===undefined&&o.snd.hl==='glide')o.snd.hl='auto';   /* saved before highlight styles existed: "Match the style" sounds exactly like the old marker voice for the marker style */
 var leg=lsGet('speed',null);if(s==null&&leg)o.speed=leg;
 if(!Array.isArray(o.anim.picks))o.anim.picks=[];VS=o;vfApplyDefaults();return o;}
function vsSave(){lsSet('vs',VS);}
function vsReset(part){
 var d=JSON.parse(JSON.stringify(VS_DEF));
 if(part==='fonts'){VS.fonts=d.fonts;VS.sizes=d.sizes;}
 else if(part==='sentence'){VS.hl=d.hl;VS.hlStyle=d.hlStyle;VS.type=d.type;}
 else if(part==='ghost'){VS.ghost=d.ghost;}
  else if(part==='anim'){VS.anim=d.anim;}
 else if(part==='present'){VS.meanLayout=d.meanLayout;VS.hold=d.hold;VS.trans=d.trans;VS.speed=d.speed;VS.keep=d.keep;VS.sound=d.sound;VS.volume=d.volume;VS.fsStart=d.fsStart;VS.landStart=d.landStart;}
 else{VS=d;vfApplyDefaults();}
 vsSave();}
var SIZE_MIN=40,SIZE_MAX=300;

/* ---------------- the font engine (a copy of the sidebar's, with its own choices and its own "add a font") ---------------- */
var VF_TAIL_C={bn:'"Hind Siliguri","Noto Sans Bengali","Nirmala UI",sans-serif',word:'"Bricolage Grotesque","Segoe UI",system-ui,sans-serif',sent:'"Newsreader","Iowan Old Style",Georgia,serif'};
var VFL_CUSTOM={bn:[],word:[],sent:[]};
var ROLES=[
 {k:'word',g:'word',label:'Main word',sample:'milieu',hint:'The big headword'},
 {k:'en',g:'sent',label:'English meaning',sample:'environment; surroundings',hint:'The English definition'},
 {k:'bn',g:'bn',label:'Bangla meaning',sample:'\u09AA\u09B0\u09BF\u09AC\u09C7\u09B6; \u09AA\u09B0\u09BF\u09AA\u09BE\u09B0\u09CD\u09B6\u09CD\u09AC\u09BF\u0995 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE',hint:'The Bangla meaning'},
 {k:'sent',g:'sent',label:'Example sentence',sample:'A caring community is the proper milieu.',hint:'The sentence that is typed'}];
function fontStack(){
 var a=A(),base=null;try{base=a&&a.vf&&a.vf.stack?a.vf.stack():null;}catch(e){}
 var out={};
 ['bn','word','sent'].forEach(function(g){
  var list=base&&base[g]?base[g].map(function(f){return{id:f.id,name:f.name,note:f.note||'',fam:f.fam||null,ls:f.ls};}):[{id:'',name:'App default',note:'The original IQRA look',fam:null}];
  VFL_CUSTOM[g].forEach(function(f){if(!list.some(function(x){return x.id===f.id;}))list.push(f);});
  out[g]=vfShow('font',list,function(f){return g+':'+f.id;});});
 return out;}
function fontFind(g,id){var s=fontStack()[g];return s.filter(function(f){return f.id===id;})[0]||s.filter(function(f){return f.id==='';})[0]||s[0];}
function fontFam(g,id){var f=fontFind(g,id);return (f.fam?f.fam+',':'')+VF_TAIL_C[g];}
function fontCfg(){
 var F=VS.fonts,S=VS.sizes,w=fontFind('word',F.word);
 return {word:fontFam('word',F.word),ls:w&&w.fam?(w.ls||'-.02em'):'-.03em',en:fontFam('sent',F.en),bn:fontFam('bn',F.bn),sent:fontFam('sent',F.sent),
  zw:S.word/100,ze:S.en/100,zb:S.bn/100,zs:S.sent/100,zp:(S.pos||100)/100,zpr:(S.pron||100)/100,
  names:{word:fontFind('word',F.word).name,en:fontFind('sent',F.en).name,bn:fontFind('bn',F.bn).name,sent:fontFind('sent',F.sent).name},
  pct:{w:S.word,e:S.en,b:S.bn,s:S.sent,p:S.pos||100,r:S.pron||100}};}
function applyFontVars(el,F){F=F||fontCfg();
 el.style.setProperty('--f-bn',F.bn);el.style.setProperty('--f-read',F.sent);
 el.style.setProperty('--vfl-word',F.word);el.style.setProperty('--vfl-ls',F.ls);el.style.setProperty('--vfl-en',F.en);el.style.setProperty('--vfl-sent',F.sent);}
function loadFonts(F){
 var list=['700 40px '+F.word,'500 24px '+F.bn,'500 24px '+F.en,'500 24px '+F.sent,'700 24px '+F.sent];
 var ps=list.map(function(f){try{return document.fonts.load(f,'Abc \u0985\u09AC');}catch(e){return Promise.resolve();}});
 var t=new Promise(function(r){setTimeout(r,2500);});
 return Promise.race([Promise.all(ps),t]);}
/* fonts the user adds inside Vocab Flow stay on this device (their own IndexedDB, not the sidebar's) */
var VFL_DB='iqra-vflow-fonts';
function vflDb(){return new Promise(function(res,rej){try{var r=indexedDB.open(VFL_DB,1);r.onupgradeneeded=function(){r.result.createObjectStore('f',{keyPath:'id'});};r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};}catch(e){rej(e);}});}
function vflDbDo(mode,fn){return vflDb().then(function(db){return new Promise(function(res,rej){var tx=db.transaction('f',mode),rq=fn(tx.objectStore('f'));tx.oncomplete=function(){res(rq&&rq.result);};tx.onerror=function(){rej(tx.error);};});});}
function vflRegister(rec){
 var fam='VFL Custom '+rec.id,ff=new FontFace(fam,rec.data,{weight:'100 900'});
 return ff.load().then(function(){document.fonts.add(ff);var g=VFL_CUSTOM[rec.g]?rec.g:'sent';if(!VFL_CUSTOM[g].some(function(x){return x.id===rec.id;}))VFL_CUSTOM[g].push({id:rec.id,name:rec.name,note:'Added by you',fam:'"'+fam+'"',custom:true});});}
function vflAddFontFile(file,g){
 return file.arrayBuffer().then(function(buf){
  var rec={id:'u'+Date.now().toString(36),name:file.name.replace(/\.[^.]+$/,'').slice(0,28)||'My font',g:g,data:buf};
  return vflRegister(rec).then(function(){return vflDbDo('readwrite',function(s){return s.put(rec);});}).then(function(){return rec;});});}
try{vflDbDo('readonly',function(s){return s.getAll();}).then(function(a){return Promise.all((a||[]).map(function(r){return vflRegister(r).catch(function(){});}));}).catch(function(){});}catch(e){}

/* ---------------- themes (all light) ---------------- */
function hsl2hex(h,s,l){h=((h%360)+360)%360;s/=100;l/=100;var a=s*Math.min(l,1-l),f=function(n){var k=(n+h/30)%12,c=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(255*c).toString(16).padStart(2,'0');};return '#'+f(0)+f(8)+f(4);}
function hex2rgba(hex,a){var x=hex.replace('#','');return 'rgba('+parseInt(x.slice(0,2),16)+','+parseInt(x.slice(2,4),16)+','+parseInt(x.slice(4,6),16)+','+a+')';}
var THEMES=[
 {id:'classic',name:'Classic',note:'The current Vocab Flow look',sw:['#FFFFFF','#2338C9','#0DBE76']},
 {id:'cream',name:'Cream & Maroon',note:'Soft cream, maroon and gold',hue:40,sat:52,L1:97,L2:92,span:[0,8,-6,14,-10,18],ink:'#17110B',ink2:'#46392B',ink3:'#77684F',brand:'#7A2638',act:'#5B1A2E'},
 {id:'ivory',name:'Heritage Ivory',note:'Warm paper and old gold',hue:42,sat:62,L1:97,L2:92,span:[0,10,-8,18,-14,24],ink:'#1F2740',ink2:'#4D5470',ink3:'#7C8097',brand:'#9A6A12',act:'#7A2E3A'},
 {id:'mint',name:'Mint Garden',note:'Fresh, calm and green',hue:152,sat:44,L1:97,L2:91,span:[0,12,-10,22,-16,30],ink:'#13342A',ink2:'#456357',ink3:'#7A958A',brand:'#0B7A5A',act:'#0B7A5A'},
 {id:'ocean',name:'Ocean Mist',note:'Cool blue-grey sea light',hue:205,sat:58,L1:97,L2:91,span:[0,10,-10,20,-18,28],ink:'#10314C',ink2:'#46637E',ink3:'#7C93A8',brand:'#1769A6',act:'#1769A6'},
 {id:'rose',name:'Rose Quartz',note:'Soft blush and berry',hue:346,sat:64,L1:97,L2:92,span:[0,10,-8,16,-14,24],ink:'#44202B',ink2:'#6F4552',ink3:'#9D8089',brand:'#B83A63',act:'#B83A63'},
 {id:'lavender',name:'Lavender Haze',note:'Gentle violet evening light',hue:262,sat:62,L1:97,L2:92,span:[0,12,-10,20,-16,28],ink:'#28224D',ink2:'#554F7C',ink3:'#8683A6',brand:'#6A4BD0',act:'#6A4BD0'},
 {id:'peach',name:'Sunrise Peach',note:'Warm apricot morning',hue:24,sat:78,L1:97,L2:92,span:[0,8,-8,14,-12,20],ink:'#45250F',ink2:'#6F4E39',ink3:'#9D8473',brand:'#C9631D',act:'#C9631D'},
 {id:'sage',name:'Sage Paper',note:'Quiet olive and cream',hue:92,sat:32,L1:96,L2:90,span:[0,12,-10,20,-16,28],ink:'#26351F',ink2:'#4F5F46',ink3:'#7F8C76',brand:'#5E8730',act:'#5E8730'}];
/* highlighter colours: yellow first; if yellow would be hard to read, or would vanish against this background, the next suitable colour is used */
var MARKER_PREF=['#FFE066','#FFD23F','#9FE8C5','#9ED8FF','#FFB3C7','#CDB8FF','#FFC38A'];
function hexRgb(x){x=x.replace('#','');return [parseInt(x.slice(0,2),16),parseInt(x.slice(2,4),16),parseInt(x.slice(4,6),16)];}
function lumOf(hex){var c=hexRgb(hex).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);});return .2126*c[0]+.7152*c[1]+.0722*c[2];}
function contrastOf(a,b){var l1=lumOf(a),l2=lumOf(b);if(l1<l2){var t=l1;l1=l2;l2=t;}return (l1+.05)/(l2+.05);}
function mixHex(a,b,k){var x=hexRgb(a),y=hexRgb(b);return '#'+[0,1,2].map(function(i){return Math.round(x[i]*(1-k)+y[i]*k).toString(16).padStart(2,'0');}).join('');}
function pickMarkers(bgHex,inkHex){
 var ok=MARKER_PREF.filter(function(c){var bl=mixHex(bgHex,c,.62);return contrastOf(inkHex,bl)>=4.6&&contrastOf(bl,bgHex)>=1.14;});
 if(!ok.length)ok=[MARKER_PREF[2]];
 var first=ok[0],second=ok.filter(function(c){return c!==first;})[0]||first;
 return [first,second];}
var MARKERS=['#FFE066','#9FE8C5','#FFB3C7','#9ED8FF','#CDB8FF','#FFC38A'];
function themeById(id){var v=vfShow('theme',THEMES,function(t){return t.id;});return v.filter(function(t){return t.id===id;})[0]||v[0]||THEMES[0];}
/* every colour the slideshow AND the video use for one word comes from here, so the two always agree */
function themeTokens(id,wi,hue){
 var t=themeById(id),k=((wi|0)%6+6)%6,T={};
 T.id=t.id;T.k=k;
 if(t.id==='classic'){
  var pk0=pickMarkers('#FFFFFF','#111A36');T.mark=pk0[0];T.mk2=pk0[1];
  T.hue=hue;T.a='#FFFFFF';T.b='#FFFFFF';T.ang=160;
  T.g1=hsl2hex(hue,85,60);T.g1a=.14;T.g2=hsl2hex(hue,85,60);T.g2a=.07;
  T.orb1=hue;T.orb2=(hue+40)%360;T.orbS=90;T.orbL=62;
  T.v={'--ink':'#111A36','--ink-2':'#47537A','--ink-3':'#76809F','--line':'#DCE1EF','--brand':'#2338C9','--brand-line':'#BFC8FA','--brand-soft':'#E2E7FF','--surface':'#FFFFFF','--surface-2':'#E9EDF7','--act':'#0DBE76','--act-hi':'#22D08A','--act-deep':'#09A263','--act-soft':'#E0F8EC','--act-line':'#A8E8CB','--act-text':'#08894F','--amber':'#E89B00','--amber-soft':'#FFF0C7','--bg':'#F3F5FB'};
  T.stage='#F3F5FB';T.wipe='#E2E7FF';T.brand='#2338C9';
  return T;}
 var h=t.hue+t.span[k],s=t.sat;
 T.hue=h;T.a=hsl2hex(h,s,t.L1);T.b=hsl2hex(h+10,Math.min(95,s+6),t.L2);T.ang=160;
 T.g1=hsl2hex(h+24,Math.min(95,s+26),82);T.g1a=.55;T.g2=hsl2hex(h-22,Math.min(95,s+20),84);T.g2a=.42;
 T.orb1=(h+26)%360;T.orb2=(h-26+360)%360;T.orbS=Math.min(95,s+14);T.orbL=78;
 var bh=(function(hex){var x=hex.replace('#','');var r=parseInt(x.slice(0,2),16)/255,g=parseInt(x.slice(2,4),16)/255,b=parseInt(x.slice(4,6),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,H=0;if(d){if(mx===r)H=((g-b)/d)%6;else if(mx===g)H=(b-r)/d+2;else H=(r-g)/d+4;}return (H*60+360)%360;})(t.brand);
 var pk=pickMarkers(mixHex(hsl2hex(h,s,t.L1),hsl2hex(h+10,Math.min(95,s+6),t.L2),.5),t.ink);T.mark=pk[0];T.mk2=pk[1];
 T.v={'--ink':t.ink,'--ink-2':t.ink2,'--ink-3':t.ink3,'--line':hsl2hex(h,Math.round(s*.55),86),'--brand':t.brand,'--brand-line':hsl2hex(bh,48,80),'--brand-soft':hsl2hex(bh,70,94),
  '--surface':hsl2hex(h,Math.round(s*.4),99),'--surface-2':hsl2hex(h,Math.round(s*.75),95),'--act':t.act,'--act-hi':t.act,'--act-deep':t.act,'--act-soft':hsl2hex(bh,60,94),'--act-line':hsl2hex(bh,45,78),'--act-text':t.brand,
  '--amber':T.mk2,'--amber-soft':T.mk2,'--bg':hsl2hex(h,Math.round(s*.7),95)};
 T.stage='linear-gradient(170deg,'+hsl2hex(h,Math.round(s*.7),96)+','+hsl2hex(h+8,Math.round(s*.8),92)+')';
 T.wipe=hsl2hex(bh,55,86);T.brand=t.brand;
 return T;}
function tokBgCss(T){
 return 'radial-gradient(ellipse 90% 70% at 100% 0%,'+hex2rgba(T.g1,T.g1a)+' 0%,'+hex2rgba(T.g1,0)+' 62%),'
  +'radial-gradient(ellipse 60% 50% at 0% 100%,'+hex2rgba(T.g2,T.g2a)+' 0%,'+hex2rgba(T.g2,0)+' 70%),'
  +'linear-gradient('+T.ang+'deg,'+T.a+','+T.b+')';}
function applyTheme(stageEl,T){
 for(var k in T.v)stageEl.style.setProperty(k,T.v[k]);
 stageEl.style.setProperty('--vh',T.hue);
 stageEl.style.background=T.stage.indexOf('gradient')>=0?T.stage:T.stage;}

/* the book-and-light mark of the app icon, used as the subtle centre watermark (same shapes as the Progress Report watermark) */
var WM_SVG='<svg viewBox="107 -44 600 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"><path d="M407 65V90M298 114L316 132M516 114L498 132M258 212H282M556 212H532"/><path d="M376 322V298C376 268 328 252 328 207A79 79 0 0 1 486 207C486 252 438 268 438 298V322Z"/></g><path d="M368 190C368 174 376 162 390 156" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><rect x="378" y="342" width="58" height="12" rx="6" fill="currentColor"/><path d="M387 360H427L421 374Q407 383 393 374Z" fill="currentColor"/><g fill="currentColor"><path d="M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z"/><path d="M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z" transform="translate(814 0) scale(-1 1)"/></g></svg>';
var WM_P={rays:'M407 65V90M298 114L316 132M516 114L498 132M258 212H282M556 212H532',bulb:'M376 322V298C376 268 328 252 328 207A79 79 0 0 1 486 207C486 252 438 268 438 298V322Z',glint:'M368 190C368 174 376 162 390 156',cap:'M387 360H427L421 374Q407 383 393 374Z',wing:'M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z'};

/* =====================================================================
   3. THE SLIDESHOW ENGINE
   One master clock (ST.t). Every animation is a paused Web Animation whose
   currentTime is set from that clock, so Pause/Resume/Restart/Next/Previous
   and every playback speed are exact, and nothing keeps running in the background.
   ===================================================================== */
var STAGE=null,ST=null,GEN=null;
var KEEP_ALL={pron:true,pos:true,no:true,en:true,bn:true,ex:true,ref:true,ghost:true};
function prmFromVS(){var o=prmBase();if(ST&&ST.single)o.keep.no=false;return o;}
function prmBase(){return {hold:VS.hold,type:VS.type,keep:Object.assign({},VS.keep),fonts:fontCfg(),theme:VS.theme,
 ghost:{ar:true,en:VS.ghost.en!==false,bn:VS.ghost.bn!==false},wm:true,hl:VS.hl,hlStyle:VS.hlStyle,meanLayout:VS.meanLayout,trans:VS.trans,anim:animCfg(),sa:JSON.parse(JSON.stringify(VS.sa||{mode:'off',picks:[]})),seed:VS.seed||1};}
function newState(list,offset){
 return {list:list,off:offset,idx:0,t:0,dur:1,playing:false,speed:VS.speed||1,anims:[],reg:[],ticks:[],ready:false,tok:0,raf:0,last:0,els:{},ro:null,done:false,cw:0,ch:0,
   prm:prmFromVS(),land:false,capture:false,phase:'show',q:null,fs:false,fi:CUR_FI,setIdx:SEL.set,seed:VS.seed||1};
}
function setSegs(n){
 var box=ST.els.segBox;box.textContent='';var seg=[];
 for(var i=0;i<n;i++){var s=h('div',{class:'vfl-seg'},h('i'));seg.push(s);box.append(s);}
 ST.els.seg=seg;return seg;}
function setTitles(a,b){if(!ST)return;ST.els.title.textContent=a;ST.els.sub.textContent=b;}
function itemSeek(dir){var T=ST.itemT||[],t=ST.t,k;
 if(dir>0){for(k=0;k<T.length;k++)if(T[k]>t+400){ST.t=T[k];apply();return true;}return false;}
 for(k=T.length-1;k>=0;k--)if(T[k]<t-1500){ST.t=T[k];apply();return true;}
 ST.t=0;apply();return true;}
function ctlPrev(){if(!ST)return;if(ST.phase==='show'){snd('nav',{dir:-1});if(ST.single){if(ST.seq&&ST.idx>0&&ST.t<1500){go(ST.idx-1);return;}itemSeek(-1);return;}go(ST.idx-1);}}
function ctlNext(){if(!ST)return;if(ST.phase==='show'){snd('nav',{dir:1});if(ST.single){if(!itemSeek(1)){if(ST.seq)go(ST.idx+1);else exitStage();}return;}go(ST.idx+1);}else qNext();}
function ctlRestart(){if(!ST)return;snd('tick');if(ST.phase==='show')go(ST.idx);else qReplay();}
function openStage(list,offset,opt){
 pushH();lockBody(true);document.body.classList.add('vfl-on');
 ST=newState(list,offset);
 if(opt&&opt.single){ST.single=true;ST.setIdx=opt.setIdx||0;ST.prm.keep.no=false;}
 if(opt&&opt.practice){ST.practice=opt.practice;ST.setIdx=opt.practice.set||0;}
 if(opt&&opt.exam)ST.exam=true;
 if(opt&&opt.seq){ST.single=true;ST.seq=true;ST.prm.keep.no=false;}
 if(opt&&opt.vstyle==='bar')ST.vstyle='bar';
 var title=h('b'),sub=h('small');
 var btnPlay=h('button',{type:'button',class:'vfl-cb main','aria-label':'Pause',onclick:function(){fsoKick();toggle();},html:SVG.pause});
 var btnPrev=h('button',{type:'button',class:'vfl-cb','aria-label':'Previous word',onclick:function(){fsoKick();ctlPrev();},html:SVG.prev});
 var btnNext=h('button',{type:'button',class:'vfl-cb','aria-label':'Next word',onclick:function(){fsoKick();ctlNext();},html:SVG.next});
 var btnRe=h('button',{type:'button',class:'vfl-cb','aria-label':'Restart this word',onclick:function(){ctlRestart();},html:SVG.redo});
 var spd=h('button',{type:'button',class:'vfl-speed','aria-label':'Playback speed',onclick:function(e){e.stopPropagation();togglePop('speed');}},fmtSpeed(ST.speed));
 var gearB=h('button',{type:'button',class:'vfl-roundbtn sm','aria-label':'Settings',title:'Speed, fonts, video',onclick:function(e){e.stopPropagation();togglePop();},html:SVG.gear});
 var exit=h('button',{type:'button',class:'vfl-roundbtn','aria-label':'Exit Vocab Flow',onclick:function(){if(ST&&ST.exam){examLeave();return;}exitStage();},html:SVG.back});
 /* the coordinated pair of player controls: landscape + full screen */
 var rotB=h('button',{type:'button',class:'vfl-pb','aria-label':'Landscape view',title:'Landscape',onclick:function(e){e.stopPropagation();toggleLand();},html:SVG.rot});
 var fsB=h('button',{type:'button',class:'vfl-pb','aria-label':'Full screen',title:'Full screen',onclick:function(e){e.stopPropagation();toggleFs();},html:SVG.fs});
 var pair=h('div',{class:'vfl-pair'},rotB,fsB);
 var layer=h('div',{class:'vfl-layer'});
 var pulse=h('div',{class:'vfl-pulse'});
 var card=h('article',{class:'card wcard lw vfl-card',onclick:function(e){
   if(e.target.closest('button,a,.vfl-opt,.vfl-qb'))return;closePop();
   if(ST&&(ST.fs||document.fullscreenElement)){if(ST.fsoOn)fsoHide();else fsoShow();return;}
   if(ST&&ST.phase==='show')toggle();}},layer,pulse);
 var cwrap=h('div',{class:'vfl-cwrap'},card,pair);
 /* auto-hiding overlay used in full screen: previous / pause / next, close in the corner */
 var fsRot=h('button',{type:'button',class:'vfl-roundbtn glass','aria-label':'Landscape view',onclick:function(){fsoKick();toggleLand();},html:SVG.rot});
 var fsX=h('button',{type:'button',class:'vfl-roundbtn glass vfl-fsx','aria-label':'Close full screen',onclick:function(){exitFsOnly();},html:SVG.x});
 var fsPrev=h('button',{type:'button',class:'vfl-cb glass','aria-label':'Previous word',onclick:function(){fsoKick();ctlPrev();},html:SVG.prev});
 var fsPlay=h('button',{type:'button',class:'vfl-cb main','aria-label':'Pause',onclick:function(){fsoKick();toggle();},html:SVG.pause});
 var fsNext=h('button',{type:'button',class:'vfl-cb glass','aria-label':'Next word',onclick:function(){fsoKick();ctlNext();},html:SVG.next});
 var fso=h('div',{class:'vfl-fso','aria-hidden':'true'},h('div',{class:'vfl-fsot'},fsRot,fsX),h('div',{class:'vfl-fsob'},fsPrev,fsPlay,fsNext));
 ['pointerdown','touchstart'].forEach(function(ev){fso.addEventListener(ev,function(){if(ST){ST.fsoPress=true;clearTimeout(ST.fsoTimer);}},{passive:true});});
 ['pointerup','pointercancel','touchend','touchcancel'].forEach(function(ev){fso.addEventListener(ev,function(){if(ST){ST.fsoPress=false;fsoKick();}},{passive:true});});
 var segBox=h('div',{class:'vfl-segs'});
 var stage=h('div',{class:'vfl-stage',role:'dialog','aria-modal':'true','aria-label':'Vocab Flow slideshow',onclick:function(e){if(ST&&ST.pop&&!e.target.closest('.vfl-pop,.vfl-speed,.vfl-roundbtn'))closePop();}},
   h('div',{class:'vfl-top'},exit,h('div',{class:'vfl-prog'},title,sub),spd,gearB),
   segBox,
   h('div',{class:'vfl-mid'},cwrap),
   h('div',{class:'vfl-ctl'},btnRe,btnPrev,btnPlay,btnNext),
   fso);
 applyFontVars(stage);
 document.body.append(stage);
 STAGE=stage;
 if(ST.vstyle==='bar')stage.classList.add('vrb');
 if(ST.exam)stage.classList.add('vfl-exam');if(ST.practice||ST.exam)pvDock(stage);
 attachMove(card);
 Object.assign(ST.els,{card:card,layer:layer,title:title,sub:sub,btnPlay:btnPlay,fsPlay:fsPlay,segBox:segBox,pulse:pulse,btnNext:btnNext,btnPrev:btnPrev,fsPrev:fsPrev,fsNext:fsNext,spd:spd,rot:rotB,fsB:fsB,fsRot:fsRot,fso:fso,cwrap:cwrap});
 setSegs(list.length);
 document.addEventListener('keydown',stageKeys,true);
 document.addEventListener('visibilitychange',onVis);
 window.addEventListener('resize',onWinResize);
 if(window.ResizeObserver){var tmr=0;ST.ro=new ResizeObserver(function(){clearTimeout(tmr);tmr=setTimeout(function(){
   if(!ST)return;
   if(ST.phase!=='show'){qRelayout();return;}
   if(!ST.ready||ST.building)return;if(Math.abs(layer.clientWidth-ST.cw)>2||Math.abs(layer.clientHeight-ST.ch)>2){rebuildHere();}},160);});ST.ro.observe(card);}
 applyLandClass();
 if(ST.exam)requestAnimationFrame(function(){startExamQuiz();});else if(ST.practice)requestAnimationFrame(function(){startPracticeQuiz();});else go(0,true);
}
/* ---------- auto-hiding player overlay (full screen) ---------- */
function fsoShow(){if(!ST||!ST.els.fso)return;ST.fsoOn=true;ST.els.fso.classList.add('show');ST.els.fso.setAttribute('aria-hidden','false');fsoKick();}
function fsoHide(){if(!ST||!ST.els.fso)return;ST.fsoOn=false;clearTimeout(ST.fsoTimer);ST.els.fso.classList.remove('show');ST.els.fso.setAttribute('aria-hidden','true');}
function fsoKick(){if(!ST||!ST.fsoOn)return;clearTimeout(ST.fsoTimer);if(ST.fsoPress)return;ST.fsoTimer=setTimeout(function(){if(ST&&!ST.fsoPress)fsoHide();},3200);}
function fmtSpeed(s){return (s===Math.round(s)?s:String(s))+'\u00d7';}
function setSpeed(s){snd('tick');ST.speed=s;VS.speed=s;vsSave();lsSet('speed',s);if(ST.els.spd)ST.els.spd.textContent=fmtSpeed(s);if(ST.popEl)paintPop();}
function stageKeys(e){if(!STAGE||GEN||document.body.querySelector('.vfv'))return;
 if(STAGE.querySelector('.vfl-oi-ov')){if(e.key==='Escape'||e.key==='Enter'){e.stopPropagation();e.preventDefault();closeOptInfo();}else if(e.key===' ')e.preventDefault();return;}
 if(ST&&ST.exam){   /* exam style: Escape asks to end, 1-5 choose, Enter / right arrow moves on; nothing here can pause the exam clock */
   var busy=!!STAGE.querySelector('.ex-conf');
   if(e.key==='Escape'){e.stopPropagation();e.preventDefault();if(ST.pop){closePop();return;}if(busy){var cb=STAGE.querySelector('.ex-conf .ex-btn');if(cb)cb.click();}else examLeave();}
   else if(!busy&&/^[1-5]$/.test(e.key)&&ST.ex&&ST.ex.btns){e.stopPropagation();e.preventDefault();var pk=ST.ex.btns[+e.key-1];if(pk)examPick(pk[0]);}
   else if(!busy&&(e.key==='Enter'||e.key==='ArrowRight')){e.stopPropagation();e.preventDefault();examNext();}
   return;}
 if(e.key==='Escape'){e.stopPropagation();if(ST.pop){closePop();return;}exitStage();}
 else if(e.key===' '||e.key==='k'){e.preventDefault();e.stopPropagation();toggle();}
 else if(e.key==='f'||e.key==='F'){e.stopPropagation();toggleFs();}
 else if(/^[1-6]$/.test(e.key)&&ST.phase==='quiz'){e.stopPropagation();qKey(+e.key);}
 else if(e.key==='Enter'&&ST.phase==='quiz'&&ST.q&&ST.q.scene==='recap'){e.stopPropagation();qContinue();}
 else if(e.key==='ArrowRight'){e.stopPropagation();ctlNext();}
 else if(e.key==='ArrowLeft'){e.stopPropagation();ctlPrev();}}
function onVis(){if(document.hidden&&ST&&ST.playing&&!ST.exam)setPlaying(false);}
function setPlaying(p){
 if(!ST)return;ST.playing=!!p&&!ST.done;
 [ST.els.btnPlay,ST.els.fsPlay].forEach(function(b){if(!b)return;b.innerHTML=ST.playing?SVG.pause:SVG.play;b.setAttribute('aria-label',ST.playing?'Pause':'Play');});
 cancelAnimationFrame(ST.raf);ST.raf=0;
 if(!ST.playing)sndPause();
 if(ST.phase==='show'){if(ST.playing){ST.last=performance.now();ST.raf=requestAnimationFrame(loop);}}
 else qPlayState(ST.playing);
}
function toggle(){if(!ST)return;if(ST.done){return;}snd('toggle',{on:!ST.playing});var p=ST.els.pulse;p.innerHTML=ST.playing?SVG.pause:SVG.play;p.classList.remove('go');void p.offsetWidth;p.classList.add('go');setPlaying(!ST.playing);}
function loop(now){
 if(!ST||!ST.playing)return;
 var dt=Math.min(64,now-ST.last);ST.last=now;
 if(ST.ready){
   ST.t+=dt*ST.speed;
   try{if(window.__iqfPic&&__iqfPic.hold(ST,dt*ST.speed,(typeof SND==='undefined'?null:SND),(typeof sndEnabled==='function'&&sndEnabled()))){ST.t=(ST.picT||1800);apply();ST.raf=requestAnimationFrame(loop);return;}}catch(e){}
   if(ST.t>=ST.dur){ST.t=ST.dur;apply();wordEnded();return;}
   apply();
 }
 ST.raf=requestAnimationFrame(loop);
}
function wordEnded(){
 if(ST.idx<ST.list.length-1){go(ST.idx+1,false,true);}else if(ST.single&&!ST.seq){exitStage();}else startAsk();
}
function finish(){
 setPlaying(false);ST.done=true;try{window.IQG&&IQG.flow(ST);}catch(e){}
 ST.els.seg.forEach(function(s){s.classList.add('done');});
 var n=ST.list.length;
 var card=h('div',{class:'vfl-donecard'},
   h('div',{class:'vfl-ico',html:SVG.check}),h('h3',null,'Flow complete'),
   h('p',null,'You watched '+n+' word'+(n===1?'':'s')+' ('+(ST.off+1)+' to '+(ST.off+n)+') of '+unitOf()+' '+((ST.setIdx||0)+1)+'.'+(ST.q&&ST.q.attempted?' Quiz: '+ST.q.correct+' of '+ST.q.attempted+' correct.':'')),
   h('div',{class:'row'},
     h('button',{type:'button',class:'btn primary',onclick:function(){d.remove();ST.done=false;go(0);}},'Watch again'),
     h('button',{type:'button',class:'btn',onclick:function(){d.remove();openGen({from:'stage'});}},'Make video'),
     h('button',{type:'button',class:'btn',onclick:function(){exitStage();}},'Back')));
 var d=h('div',{class:'vfl-done'},card);
 STAGE.append(d);ST.els.doneEl=d;
}
function teardownAnims(){
 if(!ST)return;
 ST.anims.forEach(function(a){try{a.cancel();}catch(e){}});ST.anims=[];ST.reg=[];ST.ticks=[];
}
function go(i,first,auto){
 if(!ST)return;
 if(i<0)i=0;
 if(i>=ST.list.length){if(ST.single&&!ST.seq){exitStage();return;}finish();return;}
 if(ST.els.doneEl){ST.els.doneEl.remove();ST.els.doneEl=null;}
 if(ST.phase!=='show')qLeave();
 ST.done=false;ST.idx=i;ST.t=0;ST.ready=false;
 try{window.__iqfPic&&__iqfPic.reset(ST,(typeof CUR_FI==='undefined'?-1:CUR_FI),i);}catch(e){}
 var tok=++ST.tok;
 setPlaying(false);
 updateUI();
 ST.building=true;
 build(i,tok).then(function(){
   if(!ST||tok!==ST.tok)return;
   ST.building=false;ST.ready=true;apply();setPlaying(true);
 });
}
function rebuildHere(keepPaused){
 if(!ST)return;
 if(ST.phase!=='show'){qApplyDesign();return;}var t=ST.t,was=keepPaused===true?false:ST.playing,tok=++ST.tok;ST.ready=false;ST.building=true;setPlaying(false);
 if(STAGE)applyFontVars(STAGE,ST.prm&&ST.prm.fonts);
 build(ST.idx,tok).then(function(){if(!ST||tok!==ST.tok)return;ST.building=false;ST.t=Math.min(t,ST.dur);ST.ready=true;apply();setPlaying(was);});
}
function updateUI(){
 var n=ST.list.length,w=ST.list[ST.idx];
 if(ST.single&&!ST.seq){setTitles(lc(w),w._lbl||'Details');
  ST.els.seg.forEach(function(s,i){s.classList.toggle('done',i<ST.idx);if(i>ST.idx)s.firstChild.style.width='0';});return;}
 setTitles('Word '+(ST.idx+1)+' / '+n,'#'+(ST.off+ST.idx+1)+' of '+unitOf()+' '+((ST.setIdx||0)+1)+' \u00b7 '+lc(w));
 ST.els.seg.forEach(function(s,i){s.classList.toggle('done',i<ST.idx);if(i>ST.idx)s.firstChild.style.width='0';});
}
function applyPos(){
 var L=ST.els&&ST.els.layer;if(!L||!L.firstElementChild)return;
 var p=VS.pos||{x:0,y:0},cw=ST.cw||L.clientWidth,ch=ST.ch||L.clientHeight,key=Math.round(p.x*cw)+','+Math.round(p.y*ch);
 var c=L.children,i,e;
 for(i=0;i<c.length;i++){e=c[i];
   if(e.__vp===key)continue;
   if(/vfl-(orb|wm|wipe)/.test(e.className))continue;
   e.style.translate=key==='0,0'?'':(Math.round(p.x*cw)+'px '+Math.round(p.y*ch)+'px');e.__vp=key;}}
function attachMove(card){
 var tm=0,st=null,mv=null,swallow=false;
 function stop(){clearTimeout(tm);tm=0;st=null;}
 function cancelOn(e){return e.target&&e.target.closest&&e.target.closest('button,a,input,.vfl-pop');}
 card.addEventListener('pointerdown',function(e){
   if(!ST||ST.phase!=='show'||cancelOn(e)||(e.button&&e.button!==0))return;
   st={x:e.clientX,y:e.clientY,id:e.pointerId};
   clearTimeout(tm);tm=setTimeout(function(){
     if(!st||!ST)return;
     var p=VS.pos||{x:0,y:0};mv={x0:st.x,y0:st.y,ox:p.x,oy:p.y,id:st.id};tm=0;
     card.classList.add('vfl-mv');try{card.setPointerCapture(mv.id);}catch(_){}
     try{navigator.vibrate&&navigator.vibrate(18);}catch(_){}
   },3000);});
 card.addEventListener('pointermove',function(e){
   if(mv&&e.pointerId===mv.id){
     var cw=ST.cw||card.clientWidth,ch=ST.ch||card.clientHeight;
     VS.pos={x:Math.max(-.45,Math.min(.45,mv.ox+(e.clientX-mv.x0)/cw)),y:Math.max(-.45,Math.min(.45,mv.oy+(e.clientY-mv.y0)/ch))};
     applyPos();e.preventDefault();return;}
   if(st&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>10)stop();});
 function up(){stop();if(mv){mv=null;card.classList.remove('vfl-mv');vsSave();swallow=true;setTimeout(function(){swallow=false;},350);}}
 card.addEventListener('pointerup',up);card.addEventListener('pointercancel',up);
 card.addEventListener('click',function(e){if(swallow){e.stopPropagation();e.preventDefault();}},true);
 card.addEventListener('contextmenu',function(e){if(mv||tm)e.preventDefault();});
}
function apply(){
 var t=ST.t,an=ST.anims,i,a;
 applyPos();
 for(i=0;i<an.length;i++){a=an[i];
   if(t<a._s){if(a._st===0)continue;a._st=0;}
   else if(t>a._e){if(a._st===2)continue;a._st=2;}
   else a._st=1;
   a.currentTime=t;}
 for(i=0;i<ST.ticks.length;i++)ST.ticks[i](t);
 var seg=ST.els.seg[ST.idx];if(seg){var p=(Math.round(t/ST.dur*1000)/10);if(seg._p!==p){seg._p=p;seg.firstChild.style.width=p+'%';}}
}
function exitStage(fromBack){
 if(!ST)return;
 var wasSingle=!!((ST.single&&!ST.seq)||ST.practice);
 if(ST.exTick){clearInterval(ST.exTick);ST.exTick=0;}
 cancelAnimationFrame(ST.raf);ST.tok++;teardownAnims();qCleanup();sndStopAll();clearTimeout(ST.fsoTimer);
 if(ST.ro)ST.ro.disconnect();
 leaveLand();
 try{if(document.fullscreenElement){ST.fsUser=false;document.exitFullscreen();}}catch(e){}
 closePop();
 document.removeEventListener('keydown',stageKeys,true);document.removeEventListener('visibilitychange',onVis);window.removeEventListener('resize',onWinResize);
 STAGE.remove();STAGE=null;ST=null;
 if(wasSingle){lockBody(false);document.body.classList.remove('vfl-on');if(!fromBack)popH();return;}   /* one word: straight back to the lesson card */
 /* back to the previous screen: the set / range selector */
 openSheet();
}

/* ---------------- settings popover: speed, fonts, landscape, video ---------------- */
function closePop(){if(!ST||!ST.popEl)return;ST.popEl.remove();ST.popEl=null;ST.pop=null;}
function togglePop(kind){if(!ST)return;if(ST.popEl){closePop();return;}ST.pop=kind||'all';ST.popEl=h('div',{class:'vfl-pop',role:'dialog','aria-label':'Settings'});STAGE.append(ST.popEl);paintPop();}
function paintPop(){
 var p=ST.popEl;if(!p)return;p.textContent='';
 var F=fontCfg();
 var chips=h('div',{class:'vfl-spdrow',role:'radiogroup','aria-label':'Playback speed'},SPEEDS.map(function(s){return h('button',{type:'button',class:'vfl-spd'+(s===ST.speed?' on':''),role:'radio','aria-checked':String(s===ST.speed),onclick:function(e){e.stopPropagation();setSpeed(s);}},fmtSpeed(s));}));
 p.append(h('div',{class:'vfl-pl2'},h('span',null,'Playback speed'),h('small',null,'Everything follows it')),chips,
  h('button',{type:'button',class:'vfl-prow',onclick:function(){closePop();openDesign();}},
    h('span',{class:'ri'},'Aa'),h('span',{class:'rt'},h('b',null,'Design, fonts and themes'),h('small',null,themeById(VS.theme).name+' \u00b7 '+F.names.word+' \u00b7 '+F.pct.w+'/'+F.pct.e+'/'+F.pct.b+'/'+F.pct.s+'/'+F.pct.p+'%')),h('span',{class:'rc',html:SVG.chev})),
  h('button',{type:'button',class:'vfl-prow',onclick:function(e){e.stopPropagation();VS.sound=!(VS.sound!==false);vsSave();if(VS.sound){sndInit();sndVolume();snd('toggle',{on:true});}else sndStopAll();paintPop();}},
    h('span',{class:'ri'},VS.sound!==false?'\u266A':'\u00D7'),h('span',{class:'rt'},h('b',null,VS.sound!==false?'Sound effects: on':'Sound effects: off'),h('small',null,'Volume is in Design settings')),h('span',{class:'rc',html:SVG.chev})),
  h('button',{type:'button',class:'vfl-prow',onclick:function(){closePop();toggleFs();}},
    h('span',{class:'ri',html:SVG.fs}),h('span',{class:'rt'},h('b',null,ST.fs?'Leave full screen':'Full screen'),h('small',null,'A cleaner, more immersive view')),h('span',{class:'rc',html:SVG.chev})),
  h('button',{type:'button',class:'vfl-prow',onclick:function(){closePop();toggleLand();}},
    h('span',{class:'ri',html:SVG.rot}),h('span',{class:'rt'},h('b',null,ST.land?'Back to portrait':'Landscape view'),h('small',null,'Uses the phone\u2019s own rotation when it can')),h('span',{class:'rc',html:SVG.chev})),
  h('button',{type:'button',class:'vfl-prow',onclick:function(){closePop();setPlaying(false);openGen({from:'stage'});}},
    h('span',{class:'ri',html:SVG.film}),h('span',{class:'rt'},h('b',null,'Generate video'),h('small',null,'Save these words as a real video file')),h('span',{class:'rc',html:SVG.chev})));
if(ST.single||ST.practice)[].slice.call(p.querySelectorAll('.vfl-prow')).forEach(function(r){if(/Generate video/.test(r.textContent))r.remove();});
 var pp=VS.pos||{x:0,y:0};
 if(Math.abs(pp.x)>.001||Math.abs(pp.y)>.001)p.append(h('button',{type:'button',class:'vfl-prow',onclick:function(){VS.pos={x:0,y:0};vsSave();var L=ST.els.layer;if(L)[].forEach.call(L.children,function(e){e.style.translate='';e.__vp=null;});paintPop();}},
   h('span',{class:'rt'},h('b',null,'Reset text position'),h('small',null,'Put the text back in the middle'))));
}

/* ---------------- full screen ---------------- */
function toggleFs(){
 if(!ST||!STAGE)return;
 if(ST.pfs){pfsOff();return;}
 if(document.fullscreenElement){exitFsOnly();return;}
 var fb=function(){if(ST&&!ST.fs){ST.fsUser=false;pfsOn();}};
 try{ST.fsUser=true;var f=STAGE.requestFullscreen||STAGE.webkitRequestFullscreen;if(!f){fb();return;}Promise.resolve(f.call(STAGE)).catch(fb);}
 catch(e){fb();}
}
function exitFsOnly(){if(!ST)return;ST.fsUser=false;if(ST.pfs){pfsOff();return;}try{if(document.fullscreenElement)document.exitFullscreen();}catch(e){}}
function pfsOn(){if(!ST||!STAGE||ST.fs)return;ST.pfs=true;ST.fs=true;STAGE.classList.add('fs','pfs');fsAnim('in');snd('expand');fsoShow();pvSync();}
function pfsOff(){if(!ST||!STAGE||!ST.pfs)return;ST.pfs=false;ST.fs=false;STAGE.classList.remove('fs','pfs');fsoHide();fsAnim('out');snd('collapse');pvSync();}
/* the entrance / exit of full screen, one of three coordinated styles per session */
function fsAnim(kind){
 if(!ST||!ST.els.card)return;var c=ST.els.card,v=(ST.seed||0)%3,cls='vfl-fsa-'+kind+'-'+v;
 c.classList.remove('vfl-fsa-in-0','vfl-fsa-in-1','vfl-fsa-in-2','vfl-fsa-out-0','vfl-fsa-out-1','vfl-fsa-out-2');
 void c.offsetWidth;c.classList.add(cls);setTimeout(function(){c.classList.remove(cls);},700);}

/* ---------------- landscape: native rotation when supported, a rotated landscape layout otherwise ---------------- */
function isLandVp(){return window.innerWidth>window.innerHeight*1.05;}
function applyLandClass(){
 if(!STAGE||!ST)return;
 var wantRot=ST.land&&!isLandVp()&&!ST.lockOk;
 STAGE.classList.toggle('land',ST.land&&(isLandVp()||wantRot)||isLandVp());
 STAGE.classList.toggle('rot',wantRot);
 if(ST.els.rot)ST.els.rot.classList.toggle('on',!!ST.land);
}
function onWinResize(){applyLandClass();}
function toggleLand(){
 if(!ST||!STAGE)return;
 if(ST.land){leaveLand();applyLandClass();return;}
 ST.land=true;ST.lockOk=false;applyLandClass();
 var done=function(){applyLandClass();};
 try{
  var p=STAGE.requestFullscreen?STAGE.requestFullscreen():(STAGE.webkitRequestFullscreen?STAGE.webkitRequestFullscreen():null);
  Promise.resolve(p).then(function(){return screen.orientation&&screen.orientation.lock?screen.orientation.lock('landscape'):Promise.reject();})
   .then(function(){ST.lockOk=true;},function(){ST.lockOk=false;}).then(done,done)
   .then(function(){setTimeout(function(){if(ST&&ST.land&&!isLandVp()){ST.lockOk=false;
     /* the phone did not rotate: leave fullscreen (it would block our own rotated layout) and use the rotated landscape layout */
     if(document.fullscreenElement&&document.exitFullscreen){ST.fsIgnore=true;Promise.resolve(document.exitFullscreen()).catch(function(){}).then(function(){setTimeout(function(){if(ST)ST.fsIgnore=false;},400);applyLandClass();});}
     applyLandClass();}},800);});
 }catch(e){done();}
 setTimeout(done,350);
}
function leaveLand(){
 if(!ST)return;
 var was=ST.land;ST.land=false;
 try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock();}catch(e){}
 try{if(!ST.fsUser&&document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen();}catch(e){}
 if(STAGE){STAGE.classList.remove('rot');if(!isLandVp())STAGE.classList.remove('land');}
 ST.lockOk=false;if(ST.els&&ST.els.rot)ST.els.rot.classList.remove('on');
}
document.addEventListener('fullscreenchange',function(){
 if(!ST||!STAGE)return;
 var on=document.fullscreenElement===STAGE;
 if(on){ST.fs=true;STAGE.classList.add('fs');fsAnim('in');snd('expand');fsoShow();return;}
 if(ST.fsIgnore)return;
 var was=ST.fs;ST.fs=false;ST.fsUser=false;STAGE.classList.remove('fs');fsoHide();if(was){fsAnim('out');snd('collapse');}
 if(ST.land){ST.land=false;ST.lockOk=false;try{screen.orientation.unlock();}catch(e){}}
 applyLandClass();
});

/* =====================================================================
   ANIMATION STUDIO
   29 installable animation styles. A style is an entrance for the headword, a matching emphasis
   and a matching exit for the meaning card. They are written with the same keyframe helper (K)
   as the original animations, so the slideshow, the live preview and the generated video all play
   exactly the same motion. With the studio off, nothing here runs and the original mix is used.
   ===================================================================== */
SVG.spark='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
var AN_E='cubic-bezier(.2,.8,.2,1)',AN_S='cubic-bezier(.2,1.25,.35,1)',AN_IO='cubic-bezier(.65,0,.2,1)';
function anF(t,o,e){var f={t:t};for(var k in o)f[k]=o[k];if(e)f.ease=e;return f;}
/* the whole headword, from one look to another */
function anW(c,from,to,dur,ease){c.add(c.wi,[anF(600,from,ease||AN_E),anF(600+dur,to)],'both');}
/* every letter, staggered so the entrance always finishes before the emphasis starts */
function anC(c,fromFn,to,dur,stag,ease){
  var n=Math.max(1,c.chars.length),st=Math.max(18,Math.min(stag,Math.floor((1150-dur)/n)));
  c.chars.forEach(function(ch,k){var s=600+k*st;c.add(ch,[anF(s,fromFn(k,n),ease||AN_E),anF(s+dur,to)],'both');});
  return st;}
function anSnd(c,kind,st,dur,mk){c.chars.forEach(function(x,k){c.E(600+k*st+Math.round(dur*.45),kind,mk?mk(k):undefined);});}
function anPk(k){return {i:k};}
function anBrand(b){return /^#[0-9a-f]{6}$/i.test(String(b||'').trim())?String(b).trim():'#2338C9';}
function anInk(b){return /^#[0-9a-f]{6}$/i.test(String(b||'').trim())?String(b).trim():'#111A36';}

var AN_STYLES=[
 /* ---- smooth ---- */
 {id:'fade',n:'Soft Fade',d:'Gently appears',g:'Smooth',e:0,o:8,s:1,i:function(c){anW(c,{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0px)'},900);}},
 {id:'rise',n:'Blur Rise',d:'Floats up out of a blur',g:'Smooth',e:2,o:3,s:2,i:function(c){anW(c,{opacity:0,transform:'translateY(60px)',filter:'blur(10px)'},{opacity:1,transform:'translateY(0px)',filter:'blur(0px)'},1000);}},
 {id:'drop',n:'Soft Drop',d:'Settles from above',g:'Smooth',e:1,o:7,s:2,i:function(c){var y=-Math.round(Math.max(60,c.fs*1.7));
   c.add(c.wi,[anF(600,{opacity:0,transform:'translateY('+y+'px)'},'cubic-bezier(.5,0,.9,.4)'),anF(1000,{opacity:1,transform:'translateY(6px)'},'ease-out'),anF(1180,{opacity:1,transform:'translateY(0px)'})],'both');
   c.E(600,'whoosh',{dir:0,len:.4,vol:.045});c.E(1000,'drop');}},
 {id:'slideL',n:'Slide from Left',d:'Glides in from the left',g:'Smooth',e:3,o:6,s:1,i:function(c){anW(c,{opacity:0,transform:'translateX('+(-Math.round(c.cw*.55))+'px)'},{opacity:1,transform:'translateX(0px)'},900);c.E(600,'whoosh',{dir:1,len:.5,vol:.05});}},
 {id:'slideR',n:'Slide from Right',d:'Glides in from the right',g:'Smooth',e:3,o:6,s:1,i:function(c){anW(c,{opacity:0,transform:'translateX('+Math.round(c.cw*.55)+'px)'},{opacity:1,transform:'translateX(0px)'},900);c.E(600,'whoosh',{dir:-1,len:.5,vol:.05});}},
 {id:'zoomIn',n:'Zoom In',d:'Grows into place',g:'Smooth',e:1,o:5,s:2,i:function(c){anW(c,{opacity:0,transform:'scale(.55)'},{opacity:1,transform:'scale(1)'},800,'cubic-bezier(.2,1.15,.3,1)');}},
 {id:'zoomOut',n:'Focus Pull',d:'Big and blurry, then sharp',g:'Smooth',e:0,o:5,s:2,i:function(c){anW(c,{opacity:0,transform:'scale(1.9)',filter:'blur(16px)'},{opacity:1,transform:'scale(1)',filter:'blur(0px)'},1000);}},
 /* ---- letters ---- */
 {id:'typewriter',n:'Typewriter',d:'One letter at a time',g:'Letters',e:2,o:4,s:1,q:1,i:function(c){var st=anC(c,function(){return {opacity:0};},{opacity:1},40,95,'linear');anSnd(c,'key',st,40,null);}},
 {id:'cascade',n:'Letter Cascade',d:'Letters rise in a ripple',g:'Letters',e:5,o:3,s:2,q:1,i:function(c){var st=anC(c,function(){return {opacity:0,transform:'translateY(40px)'};},{opacity:1,transform:'translateY(0px)'},650,70);anSnd(c,'pluck',st,650,anPk);}},
 {id:'rain',n:'Letter Rain',d:'Letters drop and bounce',g:'Letters',e:3,o:7,s:2,q:1,i:function(c){
   var n=Math.max(1,c.chars.length),st=Math.max(18,Math.min(70,Math.floor(500/n))),y=-Math.round(Math.max(40,c.fs*1.6));
   c.chars.forEach(function(ch,k){var s=600+k*st;
     c.add(ch,[anF(s,{opacity:0,transform:'translateY('+y+'px)'},'cubic-bezier(.5,0,.9,.5)'),anF(s+360,{opacity:1,transform:'translateY(6px)'},'ease-out'),anF(s+500,{opacity:1,transform:'translateY(-4px)'},'ease-in-out'),anF(s+620,{opacity:1,transform:'translateY(0px)'})],'both');
     c.E(s+360,'pluck',{i:k,base:440});});}},
 {id:'wave',n:'Wave',d:'A rolling wave of letters',g:'Letters',e:5,o:8,s:1,q:1,i:function(c){
   var n=Math.max(1,c.chars.length),st=Math.max(18,Math.min(65,Math.floor(500/n))),up=-Math.round(c.fs*.22);
   c.chars.forEach(function(ch,k){var s=600+k*st;
     c.add(ch,[anF(s,{opacity:0,transform:'translateY(30px)'},AN_E),anF(s+350,{opacity:1,transform:'translateY('+up+'px)'},'ease-in-out'),anF(s+650,{opacity:1,transform:'translateY(0px)'})],'both');
     c.E(s+300,'pluck',{i:k});});}},
 {id:'flipX',n:'Flip Letters',d:'Letters flip upright',g:'Letters',e:0,o:2,s:2,q:1,i:function(c){var st=anC(c,function(){return {opacity:0,transform:'perspective(500px) rotateX(-95deg) translateY(30px)'};},{opacity:1,transform:'perspective(500px) rotateX(0deg) translateY(0px)'},650,75,'cubic-bezier(.2,.9,.3,1.2)');anSnd(c,'pluck',st,650,anPk);}},
 {id:'spin',n:'Spin In',d:'Letters twirl into place',g:'Letters',e:4,o:5,s:2,i:function(c){anC(c,function(){return {opacity:0,transform:'rotate(-180deg) scale(.2)'};},{opacity:1,transform:'rotate(0deg) scale(1)'},700,60,AN_S);}},
 {id:'scatter',n:'Scatter & Gather',d:'Letters fly in from everywhere',g:'Letters',e:2,o:4,s:0,i:function(c){
   anC(c,function(){var a=Math.round((c.rnd()-.5)*c.cw*.7),b=Math.round((c.rnd()-.5)*c.cw*.5),r=Math.round((c.rnd()-.5)*160);return {opacity:0,transform:'translate('+a+'px,'+b+'px) rotate('+r+'deg) scale(.4)'};},{opacity:1,transform:'translate(0px,0px) rotate(0deg) scale(1)'},900,25);}},
 {id:'blurFocus',n:'Blur Focus',d:'Letters sharpen one by one',g:'Letters',e:0,o:5,s:2,i:function(c){anC(c,function(){return {opacity:0,transform:'scale(1.3)',filter:'blur(14px)'};},{opacity:1,transform:'scale(1)',filter:'blur(0px)'},750,55);}},
 {id:'stretch',n:'Stretch Pop',d:'Letters stretch, then snap',g:'Letters',e:1,o:7,s:2,q:1,i:function(c){var st=anC(c,function(){return {opacity:0,transform:'scale(.4,2.2)'};},{opacity:1,transform:'scale(1,1)'},650,55,'cubic-bezier(.25,1.5,.4,1)');anSnd(c,'pluck',st,650,anPk);}},
 /* ---- playful ---- */
 {id:'bounce',n:'Bounce Drop',d:'Falls and bounces',g:'Playful',e:1,o:7,s:2,q:1,i:function(c){var y=-Math.round(Math.max(70,c.fs*2.2)),f=c.fs;
   c.add(c.wi,[anF(600,{opacity:0,transform:'translateY('+y+'px)'},'cubic-bezier(.5,0,.9,.4)'),anF(900,{opacity:1,transform:'translateY(0px)'},'cubic-bezier(.2,.7,.4,1)'),anF(1060,{opacity:1,transform:'translateY('+(-Math.round(f*.32))+'px)'},'cubic-bezier(.6,0,.8,.4)'),anF(1220,{opacity:1,transform:'translateY(0px)'},'cubic-bezier(.2,.7,.4,1)'),anF(1310,{opacity:1,transform:'translateY('+(-Math.round(f*.1))+'px)'},'ease-in'),anF(1390,{opacity:1,transform:'translateY(0px)'})],'both');
   c.E(600,'whoosh',{dir:0,len:.4,vol:.045});c.E(900,'drop');c.E(1220,'drop');}},
 {id:'elastic',n:'Elastic Pop',d:'Springs into place',g:'Playful',e:4,o:5,s:2,q:1,i:function(c){
   c.add(c.wi,[anF(600,{opacity:0,transform:'scale(0)'},'cubic-bezier(.2,.9,.3,1)'),anF(900,{opacity:1,transform:'scale(1.22)'},'ease-in-out'),anF(1100,{opacity:1,transform:'scale(.92)'},'ease-in-out'),anF(1260,{opacity:1,transform:'scale(1.04)'},'ease-in-out'),anF(1400,{opacity:1,transform:'scale(1)'})],'both');c.E(700,'pop');}},
 {id:'swing',n:'Swing In',d:'Swings down and settles',g:'Playful',e:4,o:7,s:2,i:function(c){var y=-Math.round(c.fs*.9);
   c.add(c.wi,[anF(600,{opacity:0,transform:'translateY('+y+'px) rotate(-18deg)'},'cubic-bezier(.2,.9,.3,1)'),anF(1000,{opacity:1,transform:'translateY(0px) rotate(7deg)'},'ease-in-out'),anF(1250,{opacity:1,transform:'translateY(0px) rotate(-3deg)'},'ease-in-out'),anF(1450,{opacity:1,transform:'translateY(0px) rotate(0deg)'})],'both');}},
 {id:'jelly',n:'Jelly',d:'Squishy and bouncy',g:'Playful',e:1,o:5,s:2,q:1,i:function(c){
   c.add(c.wi,[anF(600,{opacity:0,transform:'scale(.2,.2)'},'ease-out'),anF(800,{opacity:1,transform:'scale(1.4,.62)'},'ease-in-out'),anF(980,{opacity:1,transform:'scale(.84,1.22)'},'ease-in-out'),anF(1130,{opacity:1,transform:'scale(1.08,.94)'},'ease-in-out'),anF(1260,{opacity:1,transform:'scale(.98,1.02)'},'ease-in-out'),anF(1380,{opacity:1,transform:'scale(1,1)'})],'both');c.E(800,'pop');}},
 {id:'tumble',n:'Tumble',d:'Rolls in from the side',g:'Playful',e:4,o:7,s:0,i:function(c){
   c.add(c.wi,[anF(600,{opacity:0,transform:'translate('+(-Math.round(c.cw*.45))+'px,'+Math.round(c.fs*.5)+'px) rotate(-200deg) scale(.5)'},'cubic-bezier(.2,1,.3,1)'),anF(1400,{opacity:1,transform:'translate(0px,0px) rotate(0deg) scale(1)'})],'both');c.E(600,'whoosh',{dir:1,len:.5,vol:.05});}},
 {id:'skew',n:'Skew Slide',d:'Slides in with a lean',g:'Playful',e:3,o:6,s:1,i:function(c){anW(c,{opacity:0,transform:'translateX('+Math.round(c.cw*.7)+'px) skewX(-28deg)'},{opacity:1,transform:'translateX(0px) skewX(0deg)'},850);c.E(600,'whoosh',{dir:-1,len:.5,vol:.05});}},
 /* ---- reveal ---- */
 {id:'maskUp',n:'Mask Reveal',d:'Rises out of a hidden edge',g:'Reveal',e:2,o:4,s:1,i:function(c){anW(c,{clipPath:'inset(100% 0% 0% 0%)',transform:'translateY(30px)'},{clipPath:'inset(-20% -6% -20% -6%)',transform:'translateY(0px)'},900);}},
 {id:'wipeR',n:'Wipe Right',d:'Wiped into view',g:'Reveal',e:3,o:4,s:1,i:function(c){anW(c,{clipPath:'inset(-12% 100% -12% 0%)',transform:'translateX(0px)'},{clipPath:'inset(-12% -6% -12% -6%)',transform:'translateX(0px)'},1000,'cubic-bezier(.6,0,.2,1)');}},
 {id:'iris',n:'Iris Open',d:'Opens like a camera iris',g:'Reveal',e:0,o:0,s:0,i:function(c){anW(c,{clipPath:'circle(0% at 50% 50%)',transform:'scale(1.1)'},{clipPath:'circle(150% at 50% 50%)',transform:'scale(1)'},950);}},
 {id:'split',n:'Split Open',d:'Opens from the middle',g:'Reveal',e:1,o:1,s:1,i:function(c){anW(c,{clipPath:'inset(0% 50% 0% 50%)',transform:'scale(1.12)'},{clipPath:'inset(-12% -6% -12% -6%)',transform:'scale(1)'},900,'cubic-bezier(.2,.9,.2,1)');}},
 {id:'slowCine',n:'Slow Cinema',d:'A slow, filmy fade-in',g:'Reveal',e:6,o:5,s:2,i:function(c){anW(c,{opacity:0,transform:'scale(1.18)',filter:'blur(14px)'},{opacity:1,transform:'scale(1)',filter:'blur(0px)'},1100,'cubic-bezier(.3,.6,.2,1)');}},
 {id:'glitch',n:'Glitch Snap',d:'Flickers into place',g:'Reveal',e:4,o:6,s:0,i:function(c){var L='linear';
   c.add(c.wi,[anF(600,{opacity:0,transform:'translateX(0px) skewX(0deg)'},L),anF(640,{opacity:1,transform:'translateX(-16px) skewX(-12deg)'},L),anF(700,{opacity:.2,transform:'translateX(12px) skewX(10deg)'},L),anF(760,{opacity:1,transform:'translateX(-7px) skewX(-5deg)'},L),anF(830,{opacity:.5,transform:'translateX(5px) skewX(3deg)'},L),anF(900,{opacity:1,transform:'translateX(0px) skewX(0deg)'})],'both');
   c.E(640,'tick');c.E(760,'tick');}},
 {id:'glow',n:'Glow Reveal',d:'Appears in a soft glow',g:'Reveal',e:6,o:8,s:2,i:function(c){var b=c.brand;
   c.add(c.wi,[anF(600,{opacity:0,transform:'scale(.92)',textShadow:'0 0 0px '+b+'00'},AN_E),anF(1100,{opacity:1,transform:'scale(1.02)',textShadow:'0 0 34px '+b},'ease-in-out'),anF(1550,{opacity:1,transform:'scale(1)',textShadow:'0 0 0px '+b+'00'})],'both');}}
];
/* emphasis: a short accent on the headword (1.7 s to 2.8 s) */
var AN_EM=[
 function(c){c.add(c.wi,[anF(1700,{textShadow:'0 0 0px '+c.brand+'00'},'ease-out'),anF(2200,{textShadow:'0 0 26px '+c.brand},'ease-in'),anF(2800,{textShadow:'0 0 0px '+c.brand+'00'})]);
   c.add(c.wi,[anF(1700,{color:c.ink},'ease-out'),anF(2200,{color:c.brand},'ease-in'),anF(2800,{color:c.ink})]);},
 function(c){c.add(c.wi,[anF(1700,{transform:'scale(1)'},'cubic-bezier(.2,.9,.3,1)'),anF(2050,{transform:'scale(1.16)'},'cubic-bezier(.4,0,.2,1)'),anF(2450,{transform:'scale(.98)'},'ease-out'),anF(2700,{transform:'scale(1)'})]);},
 function(c){if(c.hl)c.add(c.hl,[anF(1700,{opacity:1,transform:'scaleX(0)'},'cubic-bezier(.5,0,.2,1)'),anF(2300,{opacity:1,transform:'scaleX(1)'})]);},
 function(c){c.add(c.wi,[anF(1700,{color:c.ink,transform:'scale(1)'},'ease-out'),anF(2150,{color:c.brand,transform:'scale(1.07)'},'ease-in-out'),anF(2800,{color:c.ink,transform:'scale(1)'})]);
   if(c.hl)c.add(c.hl,[anF(1900,{opacity:0}),anF(2150,{opacity:.7}),anF(2800,{opacity:0})]);},
 function(c){c.add(c.wi,[anF(1700,{transform:'rotate(0deg) scale(1)'},'ease-out'),anF(1950,{transform:'rotate(-3deg) scale(1.06)'},'ease-in-out'),anF(2300,{transform:'rotate(2.4deg) scale(1.06)'},'ease-in-out'),anF(2650,{transform:'rotate(0deg) scale(1)'})]);},
 function(c){c.chars.forEach(function(ch,k){var s=1700+k*60;c.add(ch,[anF(s,{transform:'translateY(0px)'},'cubic-bezier(.3,0,.4,1)'),anF(s+200,{transform:'translateY('+(-Math.round(c.fs*.16))+'px)'},'cubic-bezier(.6,0,.4,1)'),anF(s+420,{transform:'translateY(0px)'})]);c.E(s+100,'pluck',{i:k,base:659});});},
 function(c){c.chars.forEach(function(ch,k){var s=1700+k*55;c.add(ch,[anF(s,{color:c.ink},'ease-out'),anF(s+260,{color:c.brand},'ease-in'),anF(s+560,{color:c.ink})]);});}
];
/* exit: how the meaning card leaves (c.t0 .. c.t0 + c.D) */
var AN_OUT=[
 function(c){c.add(c.grp,[anF(c.t0,{clipPath:'circle(150% at 50% 28%)',opacity:1},AN_IO),anF(c.t0+c.D,{clipPath:'circle(0% at 50% 28%)',opacity:.4})]);},
 function(c){c.add(c.grp,[anF(c.t0,{clipPath:'inset(0% 0% 0% 0%)',opacity:1},AN_IO),anF(c.t0+c.D,{clipPath:'inset(0% 50% 0% 50%)',opacity:0})]);},
 function(c){c.grp.style.transformOrigin='50% 0%';c.add(c.grp,[anF(c.t0,{transform:'perspective(900px) rotateX(0deg) translateY(0px)',opacity:1},'cubic-bezier(.6,0,.8,.4)'),anF(c.t0+c.D,{transform:'perspective(900px) rotateX(-78deg) translateY(-50px)',opacity:0})]);},
 function(c){c.add(c.grp,[anF(c.t0,{transform:'translateY(0px) scale(1)',filter:'blur(0px)',opacity:1},'cubic-bezier(.5,0,.9,.5)'),anF(c.t0+c.D,{transform:'translateY(70px) scale(.72)',filter:'blur(12px)',opacity:0})]);},
 function(c){c.add(c.grp,[anF(c.t0,{clipPath:'inset(0% 0% 0% 0%)',opacity:1},AN_IO),anF(c.t0+c.D,{clipPath:'inset(0% 0% 100% 0%)',opacity:.6})]);},
 function(c){c.grp.style.transformOrigin='50% 30%';c.add(c.grp,[anF(c.t0,{transform:'scale(1)',filter:'blur(0px)',opacity:1},'cubic-bezier(.5,0,.9,.4)'),anF(c.t0+c.D,{transform:'scale(1.4)',filter:'blur(14px)',opacity:0})]);},
 function(c){c.add(c.grp,[anF(c.t0,{transform:'translateX(0px) skewX(0deg)',opacity:1},'cubic-bezier(.6,0,.9,.5)'),anF(c.t0+c.D,{transform:'translateX('+(-Math.round(c.cw*1.1))+'px) skewX(14deg)',opacity:.2})]);},
 function(c){c.add(c.grp,[anF(c.t0,{transform:'translateY(0px) rotate(0deg)',opacity:1},'cubic-bezier(.6,0,.9,.4)'),anF(c.t0+c.D,{transform:'translateY('+Math.round(c.ch*.7)+'px) rotate(5deg)',opacity:0})]);},
 function(c){c.add(c.grp,[anF(c.t0,{transform:'translateY(0px)',opacity:1},'ease-in-out'),anF(c.t0+c.D,{transform:'translateY(-16px)',opacity:0})]);}
];
function anEm(i,c){var f=AN_EM[i];if(f)f(c);}
function anOut(i,c){var f=AN_OUT[i];if(f)f(c);}
var AN_BY={};AN_STYLES.forEach(function(s){AN_BY[s.id]=s;});
var AN_GROUPS=['Smooth','Letters','Playful','Reveal'];
var AN_PACKS=[
 {id:'calm',n:'Calm Reader',d:'Soft, slow and easy on the eyes',ids:['fade','rise','blurFocus','zoomOut','slowCine','iris']},
 {id:'type',n:'Typewriter Desk',d:'Letters arrive one by one',ids:['typewriter','cascade','flipX','wave','wipeR']},
 {id:'pop',n:'Playful Pop',d:'Bouncy and cheerful',ids:['bounce','elastic','jelly','swing','stretch','tumble']},
 {id:'cine',n:'Cinematic',d:'Reveals, masks and light',ids:['maskUp','iris','split','slowCine','glow','wipeR']},
 {id:'magic',n:'Letter Magic',d:'Every letter has its own move',ids:['cascade','rain','spin','scatter','blurFocus','flipX','wave']},
 {id:'bold',n:'Fast & Bold',d:'Quick, punchy and direct',ids:['slideL','slideR','skew','drop','glitch','zoomIn']},
 {id:'clean',n:'Clean Minimal',d:'Quiet, simple motion',ids:['fade','rise','drop','slideL','zoomIn']},
 {id:'all',n:'All-Star Mix',d:'Every style, in turn',ids:null}];
function animPack(id){return AN_PACKS.filter(function(p){return p.id===id;})[0]||null;}
function animAllIds(){return AN_STYLES.filter(function(s){return !vfOff('anim',s.id);}).map(function(s){return s.id;});}
/* the styles the show will use right now ([] means: keep the original mix) */
function animIdsOf(a){a=a||VS.anim;if(!a||a.mode==='off')return [];
  var ids=a.mode==='pack'?(function(){var p=animPack(a.pack);return p?(p.ids||animAllIds()):[];})():(a.picks||[]);
  return ids.filter(function(id){return !!AN_BY[id]&&!vfOff('anim',id);});}
function animCfg(){var ids=animIdsOf();return ids.length?{ids:ids,shuffle:!!VS.anim.shuffle}:null;}
/* which style a given word gets: in turn, or shuffled (the same every time for the same word, so the show and the video agree) */
function animFor(i,vi,P){var c=P&&P.anim;if(!c||!c.ids||!c.ids.length)return null;
  var n=c.ids.length,k=c.shuffle?((((vi+1)*2654435761)+(P.seed|0)*977)>>>0)%n:((i%n)+n)%n;
  return AN_BY[c.ids[k]]||null;}
function animSummary(){var a=VS.anim||{};
  if(a.mode==='pick'){var n=animIdsOf().length;return n?(n+' installed'+(a.shuffle&&n>1?' \u00b7 shuffled':'')):'None installed \u00b7 original mix';}
  if(a.mode==='pack'){var p=animPack(a.pack);return (p?p.n:'Package')+' package'+(a.shuffle?' \u00b7 shuffled':'');}
  return 'Original mix';}
/* the word shown in the live preview: the one playing, or the first of the chosen range */
function animSample(){
  try{if(ST&&ST.list&&ST.list[ST.idx])return ST.list[ST.idx];}catch(e){}
  try{if(SEL.set!=null){var r=selectedRange();if(r.list.length)return r.list[0];}}catch(e){}
  return null;}

/* ---------------- the floating live preview ---------------- */
var ANF=null;
function anPlay(el,frames,fill,list){
  var t0=frames[0].t,t1=frames[frames.length-1].t,D=Math.max(1,t1-t0);
  var kf=frames.map(function(f){var o={offset:Math.min(1,Math.max(0,(f.t-t0)/D))};for(var k in f){if(k==='t')continue;if(k==='ease')o.easing=f[k];else o[k]=f[k];}return o;});
  try{var a=el.animate(kf,{duration:D,delay:t0,fill:fill||'forwards',easing:'linear'});list.push(a);}catch(e){}}
function anFloat(owner,getSample){
  if(ANF&&ANF.el.isConnected){ANF.owner=owner;ANF.getSample=getSample;return ANF;}
  var S={owner:owner,getSample:getSample,ids:[],idx:0,note:'',anims:[],timer:0,mini:false,gone:false,seq:0};
  var title=h('b',null,'Live preview'),subt=h('small',null,'');
  var mb=h('button',{type:'button',class:'anf-b anf-mb','aria-label':'Minimise the live preview',onclick:function(){S.mini=!S.mini;el.classList.toggle('mini',S.mini);if(S.mini)clear();else run();},html:SVG.chev});
  var xb=h('button',{type:'button',class:'anf-b','aria-label':'Close the live preview',onclick:function(){S.destroy();},html:SVG.x});
  var head=h('div',{class:'anf-h'},h('span',{class:'anf-grip','aria-hidden':'true'},h('i'),h('i'),h('i'),h('i')),h('div',{class:'anf-t'},title,subt),mb,xb);
  var stage=h('div',{class:'anf-stage'});
  var count=h('span',{class:'anf-n'});
  var pb=h('button',{type:'button',class:'anf-b','aria-label':'Previous animation',onclick:function(){step(-1);},html:SVG.prev});
  var nb=h('button',{type:'button',class:'anf-b','aria-label':'Next animation',onclick:function(){step(1);},html:SVG.next});
  var foot=h('div',{class:'anf-f'},pb,count,nb);
  var el=h('div',{class:'anf',role:'region','aria-label':'Animation live preview'},head,stage,foot);
  S.el=el;
  /* drag by the header */
  head.addEventListener('pointerdown',function(e){
    if(e.target.closest('button'))return;
    var r=el.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
    el.style.left=r.left+'px';el.style.top=r.top+'px';el.style.right='auto';el.style.bottom='auto';el.classList.add('drag');
    try{head.setPointerCapture(e.pointerId);}catch(x){}
    function mv(ev){el.style.left=clamp(ev.clientX-dx,4,Math.max(4,window.innerWidth-el.offsetWidth-4))+'px';el.style.top=clamp(ev.clientY-dy,4,Math.max(4,window.innerHeight-el.offsetHeight-4))+'px';}
    function up(){head.removeEventListener('pointermove',mv);head.removeEventListener('pointerup',up);head.removeEventListener('pointercancel',up);el.classList.remove('drag');}
    head.addEventListener('pointermove',mv);head.addEventListener('pointerup',up);head.addEventListener('pointercancel',up);
    e.preventDefault();});
  function clear(){clearTimeout(S.timer);S.anims.forEach(function(a){try{a.cancel();}catch(e){}});S.anims=[];}
  function sample(){var s=null;try{s=S.getSample&&S.getSample();}catch(e){}
    return s&&s.w?s:{w:'milieu',d:'environment; surroundings',b:'\u09AA\u09B0\u09BF\u09AC\u09C7\u09B6',i:0};}
  function labels(){var n=S.ids.length,st=n?AN_BY[S.ids[S.idx%n]]:null;
    subt.textContent=st?st.n:'';count.textContent=n?((S.idx%n)+1)+' / '+n:'\u2014';
    pb.disabled=nb.disabled=n<2;}
  function step(d){var n=S.ids.length;if(n<2)return;S.idx=(S.idx+d+n)%n;run();}
  function run(){
    clear();stage.textContent='';
    if(S.gone||S.mini)return;
    if(!S.owner||!S.owner.isConnected){S.destroy();return;}
    labels();
    var n=S.ids.length,st=n?AN_BY[S.ids[S.idx%n]]:null;
    if(!st){stage.append(h('div',{class:'anf-ph'},S.note||'Tap an animation to watch it here.'));return;}
    var smp=sample(),w=String(smp.w||'').toLowerCase(),F=fontCfg(),T=themeTokens(VS.theme,smp.i|0,hueOf(smp));
    var ink=anInk(T.v['--ink']),brand=anBrand(T.v['--brand']);
    var card=h('div',{class:'anf-card'});card.style.background=tokBgCss(T);
    for(var kv in T.v)card.style.setProperty(kv,T.v[kv]);
    applyFontVars(card,F);
    var wi=h('span',{class:'vfl-wi anf-wi'}),hl=h('span',{class:'vfl-hl'});wi.append(hl);
    var chars=splitInto(wi,w,'en');
    var ul=h('span',{class:'anf-ul'}),word=h('div',{class:'anf-word'},wi,ul);
    var grp=h('div',{class:'anf-grp'},smp.d?h('div',{class:'e'},smp.d):null,smp.b?h('div',{class:'b'},smp.b):null);
    card.append(word,grp);stage.append(card);
    var W=stage.clientWidth||188,H=stage.clientHeight||128;
    wi.style.fontSize='44px';var ww=textW(wi)||200,fs=Math.round(clamp(44*(W-24)/ww,18,48));wi.style.fontSize=fs+'px';
    var c={add:function(e2,fr,fill){anPlay(e2,fr,fill,S.anims);},wi:wi,wordEl:word,chars:chars,fs:fs,cw:W,ch:H,ink:ink,brand:brand,hl:hl,rnd:rng(23+S.idx*7),E:function(){},grp:grp,t0:4300,D:850};
    anPlay(word,[anF(500,{opacity:0}),anF(540,{opacity:1})],'forwards',S.anims);
    st.i(c);anEm(st.e,c);
    anPlay(ul,[anF(1900,{opacity:0,transform:'scaleX(0)'},AN_E),anF(1910,{opacity:1,transform:'scaleX(0)'},AN_E),anF(2500,{opacity:1,transform:'scaleX(1)'})],'forwards',S.anims);
    anPlay(word,[anF(2900,{opacity:1,transform:'translateY(0px)'},'ease-in'),anF(3300,{opacity:0,transform:'translateY(-12px)'})],'forwards',S.anims);
    anPlay(grp,[anF(3100,{opacity:0,transform:'translateY(12px)'},AN_E),anF(3700,{opacity:1,transform:'translateY(0px)'})],'both',S.anims);
    anOut(st.o,c);
    var my=++S.seq;
    S.timer=setTimeout(function(){if(my!==S.seq||S.gone)return;if(S.ids.length>1)S.idx=(S.idx+1)%S.ids.length;run();},5600);
  }
  S.setList=function(ids,note){S.ids=(ids||[]).slice();S.idx=0;S.note=note||'';S.seq++;labels();if(!S.mini)run();};
  S.destroy=function(){if(S.gone)return;S.gone=true;clear();clearInterval(S.wd);el.remove();if(ANF===S)ANF=null;if(S.onGone)S.onGone();};
  S.wd=setInterval(function(){if(!S.owner||!S.owner.isConnected)S.destroy();},700);
  overlayHost().append(el);
  ANF=S;return S;}

/* ---------------- the Animation studio panel ---------------- */
function makeAnimStudio(changed,owner){
  var root=h('div',{class:'ans'}),body=h('div',{class:'ans'}),prevId=null,cards={},countEl=null;
  var modes=[['off','Original mix'],['pick','Choose animations'],['pack','Packages']];
  var seg=h('div',{class:'ans-seg',role:'group','aria-label':'Animation mode'});
  function paintSeg(){[].forEach.call(seg.children,function(b,i){b.setAttribute('aria-pressed',String(modes[i][0]===VS.anim.mode));});}
  modes.forEach(function(m){seg.append(h('button',{type:'button',class:'vc-chip sm','aria-pressed':'false',onclick:function(){
    if(VS.anim.mode===m[0])return;VS.anim.mode=m[0];paintSeg();paint();changed();
    if(m[0]==='off'){if(ANF&&ANF.el.isConnected)ANF.setList([],'The original mix plays as before. Choose animations or a package to preview them here.');}
    else api.onOpen();},},m[1]));});
  function fl(){return anFloat(owner,animSample);}
  function playSet(){var f=fl(),a=VS.anim,ids=animIdsOf();
    if(a.mode==='pack'){var p=animPack(a.pack);f.setList(ids,p?p.n+' package':'');}
    else f.setList(ids,'Tap an animation to watch it here.');}
  function playOne(id){var f=fl();f.setList([id],'');}
  function shuffleSw(){return h('div',{class:'vc-sws vfl-sws',style:'grid-template-columns:1fr'},makeSwitch('Shuffle the order','Off: the styles take turns in order. On: every word gets a random one of them.',function(){return !!VS.anim.shuffle;},function(v){VS.anim.shuffle=v;changed();}));}
  function syncCards(){var picks=VS.anim.picks||[];
    Object.keys(cards).forEach(function(id){var c=cards[id],on=picks.indexOf(id)>=0;
      c.el.classList.toggle('on',on);c.el.classList.toggle('prev',prevId===id);
      c.inst.setAttribute('aria-pressed',String(on));c.lab.textContent=on?'Installed':'Install';});
    if(countEl)countEl.textContent=picks.length+' of '+AN_STYLES.length+' installed';}
  function toggle(id){var p=(VS.anim.picks||[]).slice(),k=p.indexOf(id);if(k>=0)p.splice(k,1);else p.push(id);
    VS.anim.picks=AN_STYLES.map(function(s){return s.id;}).filter(function(x){return p.indexOf(x)>=0;});   /* keep the library order */
    prevId=id;syncCards();changed();playOne(id);}
  function card(s){
    var lab=h('span',null,'Install');
    var inst=h('button',{type:'button',class:'ans-inst','aria-pressed':'false',onclick:function(){toggle(s.id);}},h('span',{html:SVG.check,style:'display:inline-flex'}),lab);
    var el=h('div',{class:'ans-card'},h('button',{type:'button',class:'ans-main',onclick:function(){prevId=s.id;syncCards();playOne(s.id);}},h('b',null,s.n),h('small',null,s.d)),inst);
    cards[s.id]={el:el,inst:inst,lab:lab};return el;}
  function paint(){
    body.textContent='';cards={};countEl=null;var a=VS.anim;
    if(a.mode==='off'){body.append(h('p',{class:'ans-note'},'Every word gets its own entrance, emphasis and exit from the original mix, as before. Choose \u201CChoose animations\u201D to install the styles you like, or pick a ready-made package.'));return;}
    if(a.mode==='pack'){
      var wrap=h('div',{class:'ans-packs',role:'radiogroup','aria-label':'Animation package'});
      AN_PACKS.forEach(function(p){var names=(p.ids||animAllIds()).map(function(i){return AN_BY[i].n;});
        var b=h('button',{type:'button',class:'ans-pack',role:'radio','aria-checked':String(a.pack===p.id),onclick:function(){
          a.pack=p.id;[].forEach.call(wrap.children,function(x){x.setAttribute('aria-checked','false');});b.setAttribute('aria-checked','true');changed();playSet();}},
          h('b',null,p.n),h('small',null,p.d+' \u00b7 '+names.length+' animations'),h('span',{class:'in'},names.join(' \u00b7 ')));
        wrap.append(b);});
      body.append(wrap,shuffleSw(),h('p',{class:'ans-note'},'A package plays as one set across your words. The floating window shows each animation of the package in turn.'));
      return;}
    countEl=h('b');
    body.append(h('div',{class:'ans-bar'},countEl,
      h('button',{type:'button',class:'ans-mini pri',onclick:function(){playSet();}},'\u25B6 Play installed'),
      h('button',{type:'button',class:'ans-mini',onclick:function(){a.picks=animAllIds();syncCards();changed();playSet();}},'All'),
      h('button',{type:'button',class:'ans-mini',onclick:function(){a.picks=[];syncCards();changed();playSet();}},'Clear')),shuffleSw());
    AN_GROUPS.forEach(function(g){var grid=h('div',{class:'ans-grid'});
      AN_STYLES.filter(function(s){return s.g===g&&!vfOff('anim',s.id);}).forEach(function(s){grid.append(vfEye(card(s),'anim',s.id,AN_STYLES.map(function(x){return x.id;}),paint));});
      body.append(h('div',{class:'ans-grp'},g),grid);});
    body.append(h('p',{class:'ans-note'},'Tap a name to watch it in the floating window. Tap Install to add it to your show: one installed style plays on every word, several take turns word by word. With nothing installed, the original mix is used.'));
    syncCards();}
  root.append(seg,body);paintSeg();paint();
  var api={el:root,
    onOpen:function(){var f=fl();if(VS.anim.mode==='off')f.setList([],'The original mix plays as before. Choose animations or a package to preview them here.');else playSet();},
    onClose:function(){if(ANF&&ANF.owner===owner)ANF.destroy();}};
  return api;}

/* ---------------- helpers for building timelines ---------------- */
function K(el,frames,fill){
 if(!el)return null;
 var t0=frames[0].t,t1=frames[frames.length-1].t,D=Math.max(1,t1-t0);
 ST.reg.push({el:el,frames:frames,fill:fill||'forwards'});
 if(ST.noWaapi)return null;
 var kf=frames.map(function(f){var o={offset:Math.min(1,Math.max(0,(f.t-t0)/D))};for(var k in f){if(k==='t')continue;if(k==='ease')o.easing=f[k];else o[k]=f[k];}return o;});
 var a;
 try{a=el.animate(kf,{duration:D,delay:t0,fill:fill||'forwards',easing:'linear'});}catch(e){return null;}
 a.pause();a._s=t0;a._e=t0+D;a._st=-1;ST.anims.push(a);return a;}
function rng(seed){var a=(seed>>>0)||1;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function splitInto(parent,text,mode,clsFn){
 var chars=[];String(text).split(/(\s+)/).forEach(function(tok){
   if(!tok)return;if(/^\s+$/.test(tok)){parent.append(document.createTextNode(' '));return;}
   var w=document.createElement('span');w.className='vfl-w'+(clsFn?clsFn(tok):'');
   var parts=mode==='bn'?tok.match(/[\u0985-\u09B9\u09DC-\u09DF\u09CE](?:\u09CD[\u0995-\u09B9\u09DC-\u09DF])*[\u09BC\u09BE-\u09CC\u09D7\u0981-\u0983\u09CD]*|[\s\S]/gu)||[]:Array.from(tok);
   parts.forEach(function(p){var s=document.createElement('span');s.className='vfl-c';s.textContent=p;w.append(s);chars.push(s);});
   parent.append(w);});
 return chars;}
/* the stressed syllable of a pronunciation (written in capitals) gets the accent colour, as an aid to memory */
function stressCls(tok){return /^[A-Z\u00C0-\u024F\u02C8\u02CC'\-]{2,}$/.test(tok)?' st':'';}
function fontsReady(){
 if(!document.fonts||!document.fonts.ready)return Promise.resolve();
 var p=new Promise(function(r){setTimeout(r,1400);});
 return Promise.race([document.fonts.ready,p]);}
function textW(el){var r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect().width;}
function nextFrame(){return new Promise(function(r){if(ST&&ST.noRaf){setTimeout(r,16);return;}requestAnimationFrame(function(){r();});});}
/* a person's typing rhythm: runs of quick keys, a lift between words, longer stops at commas and full stops, the odd hesitation */
function humanTimes(text,rnd){
 var out=new Array(text.length),acc=0,wf=1;
 for(var q=0;q<text.length;q++){
   var c=text[q],pv=q?text[q-1]:'',d;
   if(c===' '){
     d=45+rnd()*85;
     if(/[.!?]/.test(pv))d+=300+rnd()*260;else if(/[,;:\u2014]/.test(pv))d+=140+rnd()*170;
     wf=Math.exp((rnd()-.5)*.9);
     if(rnd()<.05)d+=160+rnd()*260;
   }else{
     d=(40+rnd()*42)*wf;
     if(q===0||pv===' ')d+=18+rnd()*30;
     if(c===pv)d*=.78;
     if(/[A-Z]/.test(c))d+=28;
     if(/[.,;:!?'"]/.test(c))d+=20+rnd()*30;
   }
   acc+=d;out[q]=acc;}
 return out;}

/* ---------------- build one word's timeline ---------------- */
async function build(i,tok){
 if(ST&&ST.vstyle==='bar')return buildRB(i,tok);
 if(ST&&ST.single)return buildSingle(i,tok);
 var L=ST.els.layer,card=ST.els.card,w=ST.list[i];
 var P=ST.prm||prmFromVS(),KP=P.keep||KEEP_ALL,F=P.fonts||fontCfg(),G=P.ghost||{ar:true,en:true,bn:true};
 teardownAnims();L.innerHTML='';
 card.querySelectorAll(':scope>.ghl').forEach(function(n){n.remove();});
 await loadFonts(F);
 if(!ST||tok!==ST.tok)return;
 var hue=hueOf(w),vi=(w.i|0);
 /* theme: every colour of this word comes from one place, shared with the video renderer */
 var TK=themeTokens(P.theme||'classic',vi,hue);
 var stageEl=card.closest('.vfl-stage');if(stageEl){applyTheme(stageEl,TK);stageEl.style.setProperty('--vt-wipe',TK.wipe);}
 card.style.background=tokBgCss(TK);card.style.setProperty('--h',TK.hue);
 ST.themeTok=TK;
 /* the card's own ghost layers (same markup the app builds for every lesson card), each one switchable */
 var lb=null,lt=null;
 var ghosts=[];
 if(G.ar)ghosts.push(h('span',{class:'ghost ar','aria-hidden':'true'},'\u0625\u0642\u0631\u0623'));
 if(G.en)ghosts.push(h('span',{class:'ghost','aria-hidden':'true'},lc(w)[0]||'?'));
 var bg=bnGhostLetter(w.b);if(G.bn&&bg)ghosts.push(h('span',{class:'ghost bn','aria-hidden':'true'},bg));
 if(ghosts.length){
  var topc=ghosts.map(function(g){var c=g.cloneNode(true);c.classList.add('gt');return c;});
  lb=h('div',{class:'ghl','aria-hidden':'true'},ghosts);lt=h('div',{class:'ghl gt','aria-hidden':'true'},topc);
  card.prepend(lb);card.append(lt);
 }
 /* elements */
 var cs=getComputedStyle(card),brand=(cs.getPropertyValue('--brand')||'#0A6D9C').trim(),ink=(cs.getPropertyValue('--ink')||'#111A36').trim();
 var head=lc(w),pos=POS[w.t]||w.t||'';
 var orb1=h('div',{class:'vfl-orb o1'}),orb2=h('div',{class:'vfl-orb o2'});
 orb1.style.setProperty('--oh',TK.orb1);orb2.style.setProperty('--oh',TK.orb2);orb1.style.setProperty('--os',TK.orbS+'%');orb2.style.setProperty('--os',TK.orbS+'%');orb1.style.setProperty('--ol',TK.orbL+'%');orb2.style.setProperty('--ol',TK.orbL+'%');
 var wmEl=h('div',{class:'vfl-wm','aria-hidden':'true',html:WM_SVG});
 var darkBg=lumOf(TK.a)<.35;if(darkBg)wmEl.style.color='#FFFFFF';
 var meta=(KP.no||(KP.pos&&pos))?h('div',{class:'vfl-meta'},KP.no?h('span',{class:'vfl-no'},'#'+(ST.off+i+1)):null,(KP.pos&&pos)?h('span',{class:'pill brand'},pos):null):null;
 L.style.setProperty('--vfl-posz',String(F.zp||1));
 var refNames=KP.ref!==false?[folderName()+' \u00b7 '+unitOf()+' '+((ST.setIdx||0)+1)].concat(refsOf(w).filter(function(n){return n!==folderName();})):[];
 var refEl=refNames.length?h('div',{class:'vfl-refs','aria-label':'Also in'},refNames.map(function(n,k){return k===0?h('span',{class:'pill brand vfl-rf'},n):h('span',{class:'pill good vfl-rf'},'\u2713 '+n);})):null;
 var wi=h('div',{class:'vfl-wi'}),wordEl=h('div',{class:'vfl-word'},wi);
 var hl=h('span',{class:'vfl-hl'});wi.append(hl);
 var wchars=splitInto(wi,head,'en');
 var uline=h('span',{class:'vfl-ul'});wordEl.append(uline);
 var pron=null,pchars=[];if(w.p&&KP.pron){pron=h('div',{class:'pron'});pchars=splitInto(pron,'/ '+w.p+' /','en',stressCls);wordEl.append(pron);}
 var col=h('div',{class:'vfl-col'}),enEl=null,bnEl=null,echars=[],bchars=[];
 if(KP.en&&w.d){enEl=h('div',{class:'vfl-en'});echars=splitInto(enEl,w.d,'en');col.append(enEl);}
 if(KP.bn&&w.b){bnEl=h('div',{class:'vfl-bn'});bchars=splitInto(bnEl,w.b,'bn');col.append(bnEl);}
 /* sentence */
 var xs=KP.ex?pickExample(w):null;
 var lineEl=h('div',{class:'vfl-line'}),exEl=h('div',{class:'vfl-ex'});
 var nodes=[],caret=h('span',{class:'vfl-cur','aria-hidden':'true'}),glosses=[],marks=[];
 var totalCh=0;
 if(xs){xs.s.forEach(function(sg){
   var kind=sg[0],txt=String(sg[1]||'');if(!txt)return;
   var typed=document.createTextNode(''),un=h('span',{class:'vfl-un'},txt),n={typed:typed,un:un,full:txt,k:0,mark:null,start:totalCh,gloss:null};
   if(kind==='h'){var m=h('mark',{class:'pend'});m.append(typed,un);exEl.append(m);n.mark=m;marks.push(m);}
   else if(kind==='g'){var gw=h('span',{class:'gw'});gw.append(typed,un);var g=h('span',{class:'g'},sg[2]||'');gw.append(g);exEl.append(gw);n.gloss=g;glosses.push({g:g,n:n});}
   else{exEl.append(typed,un);}
   totalCh+=txt.length;nodes.push(n);});}
 /* C-phase */
 var fly=h('div',{class:'vfl-fly'}),fa=h('span',{class:'vfl-fa'},''),fb=h('span',{class:'vfl-fb vfl-wi'},head),fu=h('span',{class:'vfl-fu'});fly.append(fa,fb,fu);
 var cbox=h('div',{class:'vfl-cbox'}),cen=null,cbn=null,cdiv=null,cpron=null;
 var sd=(P.seed|0)+0,vIn=(vi+sd)%12,vEm=(vi*5+1+sd*3)%8,vLay=(vi+2+sd)%6,vOut=(vi*4+3+sd*2)%9,vArc=((vi>>1)+sd)%2,vWipe=(vi+sd)%5;
  var AS=animFor(i,vi,P);if(AS){vIn=-1;vEm=-1;vOut=-1;}   /* Animation studio: one of the installed styles replaces the original mix for this word */
 cbox.className='vfl-cbox l'+vLay;
 var labelled=(vLay===2||vLay===4);
 if(KP.en&&w.d){cen=h('div',{class:'vfl-cen'});if(labelled)cen.append(h('span',{class:'lab'},'English'),document.createTextNode(w.d));else cen.textContent=w.d;cbox.append(cen);}
 if(vLay===3&&cen&&KP.bn&&w.b){cdiv=h('div',{class:'vfl-div'});cbox.append(cdiv);}
 if(KP.bn&&w.b){cbn=h('div',{class:'vfl-cbn'});if(labelled)cbn.append(h('span',{class:'lab'},'\u09AC\u09BE\u0982\u09B2\u09BE'),document.createTextNode(w.b));else cbn.textContent=w.b;cbox.append(cbn);}
 if(w.p&&KP.pron){cpron=h('div',{class:'vfl-cpron pron'});splitInto(cpron,'/ '+w.p+' /','en',stressCls);}
 var cgroup=h('div',{class:'vfl-cgroup'},fly,cpron,cbox);
 var sparks=[],ring=null;
 if(vEm===4){for(var q0=0;q0<10;q0++)sparks.push(h('div',{class:'vfl-sp s'+(q0%3)}));}
 if(vEm===5)ring=h('div',{class:'vfl-ring'});
 var wipe=P.trans!==false?h('div',{class:'vfl-wipe'}):null;
 L.append(orb1,orb2);if(wmEl)L.append(wmEl);if(meta)L.append(meta);if(refEl)L.append(refEl);L.append(wordEl,col,lineEl,exEl);sparks.forEach(function(s){L.append(s);});if(ring)L.append(ring);L.append(cgroup);if(wipe)L.append(wipe);
 /* measure after layout and after fonts */
 var cw=L.clientWidth,ch=L.clientHeight;
 var px=Math.round(clamp(Math.min(cw,ch*.64)*.062,16,30)),inner=cw-2*px;
 L.style.setProperty('--px',px+'px');L.style.setProperty('--lx',Math.round(px*.62)+'px');
 wi.style.fontSize='100px';exEl.style.fontSize='16px';
 await nextFrame();await fontsReady();
 if(!ST||tok!==ST.tok)return;
 ST.cw=L.clientWidth;ST.ch=L.clientHeight;cw=ST.cw;ch=ST.ch;
 var wide=cw/ch>1.3;var u=wide?Math.min(cw,ch*.9):Math.min(cw,ch*.64);
 var low=wide&&ch<420;if(low)u=Math.min(cw*.55,380);   /* phone on its side: size by width so the text stays readable; the fit loops below shrink whatever does not fit */
 px=Math.round(clamp(u*.062,16,30));inner=cw-2*px;
 L.style.setProperty('--px',px+'px');L.style.setProperty('--lx',Math.round(px*.62)+'px');
 var zw=F.zw||1,ze=F.ze||1,zb=F.zb||1,zs=F.zs||1;
 if(refEl){var rw=0;[].forEach.call(refEl.children,function(c){rw+=c.offsetWidth+6;});
   /* top middle; only dropped below the number / part-of-speech tag when the two would touch */
   refEl.style.top=(meta&&(cw-rw)/2<meta.offsetLeft+meta.offsetWidth+10?Math.round(20+meta.offsetHeight+10):20)+'px';}
 var margin=Math.round(Math.min(cw,ch)*.1+px*.3),maxB=ch-margin;      /* nothing may run lower than this */
 /* ---- the main word ---- */
 wi.style.fontSize='100px';
 var w100=textW(wi)||600;
 var fitW=inner*.97/(w100/100);                                         /* the word itself must always fit */
 var fit=(inner*.56)/(w100/100);
 var fsA=clamp(Math.min(u*.15*zw,62*zw,fit*Math.max(1,zw*.9),fitW),18,300);
 wi.style.fontSize=fsA+'px';
 var wordW=textW(wi);
 var pronFs=clamp(u*.042*zs,11,28)*(F.zpr||1);if(pron)pron.style.fontSize=pronFs+'px';
 var yo=Math.max(0,Math.round((ch-u*1.5)*.5));
 var topA=Math.max(Math.round(ch*.15)+yo,low&&meta?meta.offsetTop+meta.offsetHeight+10:0),gapA=Math.round(clamp(u*.045,10,20));
 wordEl.style.top=topA+'px';
 uline.style.top=Math.round(fsA*.98)+'px';uline.style.width=Math.round(Math.max(36,wordW*.46))+'px';
 if(pron)pron.style.marginTop=Math.round(fsA*.12+4)+'px';
 var dx=Math.round((cw-wordW)/2-px);
 /* ---- English + Bangla meaning beside the word; shrunk to fit, or placed under the word when it cannot fit beside it ---- */
 var colTop=topA+Math.round(fsA*.1),colX=px+wordW+gapA,colW=cw-px-colX;
 var fsEn=clamp(u*.043*ze,11,60),fsBn=clamp(u*.052*zb,12,72),stackedA=false;
 function setA(k){if(enEl){enEl.style.fontSize=(fsEn*k)+'px';enEl.style.lineHeight='1.4';}if(bnEl){bnEl.style.fontSize=(fsBn*k)+'px';bnEl.style.lineHeight='1.45';}}
 function fitsA(){return colTop+col.offsetHeight<=maxB&&col.scrollWidth<=col.clientWidth+1;}
 col.style.left=colX+'px';col.style.top=colTop+'px';col.style.width=colW+'px';setA(1);
 var kA=1,minColW=Math.max(96,inner*.3);
 if(colW<minColW)stackedA=true;
 else{while(!fitsA()&&kA>.32){kA-=.06;setA(kA);}if(!fitsA())stackedA=true;}
 if(stackedA){
   kA=1;setA(1);
   var wordH=Math.round(fsA*1.06+(pron?pronFs*1.4+fsA*.12+8:0));
   colTop=topA+wordH+10;colX=px;colW=inner;
   col.style.left=colX+'px';col.style.top=colTop+'px';col.style.width=colW+'px';
   while(!fitsA()&&kA>.32){kA-=.06;setA(kA);}
 }
 /* ---- sentence block ---- */
 var lineX=Math.round(px*.62),exW=Math.min(cw-lineX-18-px-2,Math.round(u*2.1));
 var fsEx=clamp(u*.047*zs,11,64);
 var topB=Math.round(ch*.2)+yo;
 exEl.style.cssText+=';top:'+topB+'px;width:'+exW+'px;font-size:'+fsEx+'px;line-height:2.02';
 var kX=1,exH=exEl.getBoundingClientRect().height;
 while(xs&&topB+exH>maxB&&kX>.34){kX-=.06;exEl.style.fontSize=(fsEx*kX)+'px';exH=exEl.getBoundingClientRect().height;}
 var fsExUsed=fsEx*kX;
  if(xs){var bT=Math.round(ch*.12)+Math.round(yo*.5),freeB=Math.max(0,maxB-bT-exH);topB=bT+Math.round(freeB*.42);exEl.style.top=topB+'px';}   /* balanced: the sentence sits in the free space, never too high, too low or off screen */
 /* ---- phase C ---- */
 fb.style.fontSize='100px';var fb100=textW(fb)||600;
 var fsC=clamp(Math.min(u*.2*zw,84*zw,(inner*.92)/(fb100/100)*Math.max(1,zw*.9),inner*.97/(fb100/100)),22,320);
 var fsEnC=clamp(u*.05*ze,12,64),fsBnC=clamp(u*.062*zb,13,76);
 var fy=Math.round(ch*.1)+yo;
 var cpFs=clamp(u*.045*zs,11,30)*(F.zpr||1);if(cpron)cpron.style.fontSize=cpFs+'px';
 function layoutC(kc,kw){
   var fs=fsC*kw;fb.style.fontSize=fs+'px';
   if(cen){cen.style.fontSize=(fsEnC*kc)+'px';cen.style.lineHeight='1.4';}
   if(cbn){cbn.style.fontSize=(fsBnC*kc)+'px';cbn.style.lineHeight='1.45';}
   var top=fy+Math.round(fs*1.1)+(cpron?Math.round(cpFs*1.5+8):0)+22;
   cbox.style.top=top+'px';return top;}
 var kc=1,kw=1,cTop=layoutC(kc,kw);
 while(cTop+cbox.offsetHeight>maxB&&kc>.3){kc-=.06;cTop=layoutC(kc,kw);}
 while(cTop+cbox.offsetHeight>maxB&&kw>.42){kw-=.08;cTop=layoutC(kc,kw);}
 fsC=fsC*kw;fa.style.fontSize=fsExUsed+'px';
 var wC=textW(fb);
 var fx=Math.round((cw-wC)/2);
 fu.style.top=Math.round(fsC*1.0)+'px';fu.style.width=Math.round(Math.max(40,wC*.34))+'px';fu.style.left=Math.round((wC-Math.max(40,wC*.34))/2)+'px';
 if(cpron){cpron.style.top=(fy+Math.round(fsC*1.08))+'px';}
 /* decorative orbs */
 var orbR=Math.round(Math.max(cw,ch)*.5);
 [orb1,orb2].forEach(function(o){o.style.width=o.style.height=orbR+'px';});
 orb1.style.left=Math.round(cw*.62)+'px';orb1.style.top=Math.round(-orbR*.3)+'px';
 orb2.style.left=Math.round(-orbR*.35)+'px';orb2.style.top=Math.round(ch-orbR*.55)+'px';
 if(wmEl){var ws=Math.round(Math.min(cw,ch)*.74);wmEl.style.width=wmEl.style.height=ws+'px';wmEl.style.left=Math.round((cw-ws)/2)+'px';wmEl.style.top=Math.round((ch-ws)/2)+'px';}
 /* sparkles / ring around the word at emphasis time */
 var cx=cw/2,cy=topA+fsA*.5;
 sparks.forEach(function(s){s.style.left=(cx-4)+'px';s.style.top=(cy-4)+'px';});
 if(ring){var rd=Math.round(Math.max(wordW,fsA*2)*.9);ring.style.width=ring.style.height=rd+'px';ring.style.left=Math.round(cx-rd/2)+'px';ring.style.top=Math.round(cy-rd/2)+'px';}
 /* straight highlighter bars, one per line of the sentence (behind the text) */
 var hlBars=[],hlLines=[],hlX=null;
 if(xs&&nodes.length&&P.hl!==false){
   var er=exEl.getBoundingClientRect();
   nodes.forEach(function(n){if(!n.un.firstChild)return;runsOfText(n.un.firstChild,er).forEach(function(r){
     var ln=hlLines.filter(function(l){return Math.abs(l.y-r.y)<=3;})[0];
     if(ln){ln.x0=Math.min(ln.x0,r.x);ln.x1=Math.max(ln.x1,r.r);}else hlLines.push({y:r.y,h:r.h,x0:r.x,x1:r.r});});});
   hlLines.sort(function(a,b){return a.y-b.y;});
   var hcol=hex2rgba(TK.mark,.62);
   var hlSty=hlResolve(P,vi,0);
    if(hlSty==='marker'){hlLines.forEach(function(l){var b=h('div',{class:'vfl-hlbar'});b.style.cssText='left:'+Math.round(l.x0-5)+'px;top:'+Math.round(l.y+l.h*.04)+'px;width:'+Math.round(l.x1-l.x0+10)+'px;height:'+Math.round(l.h*.92)+'px;background:'+hcol;exEl.appendChild(b);hlBars.push(b);});}
    else hlX=hlStyleMake(exEl,hlLines,TK,hlSty,vi*131+(P.seed|0));
 }
 /* measure what we need from the laid-out sentence */
 var lr=L.getBoundingClientRect();
 exH=exEl.getBoundingClientRect().height;
 var mk=marks[0],mkRect=null;
 if(mk){var rr=mk.getClientRects()[0];if(rr)mkRect={x:rr.left-lr.left,y:rr.top-lr.top,w:rr.width,h:rr.height,txt:mk.textContent};}
 function xOf(c){return c.getBoundingClientRect().left-lr.left;}
 if(meta&&ST.logoPos==='tl'){meta.style.left='auto';meta.style.right=px+'px';}   /* keep the badge clear of a top-left logo */
 if(xs&&nodes.length)lineEl.style.height=Math.min(ch-16,topB+exH+40)+'px';
 /* ---- video export: record the laid-out scene before any animation touches it ---- */
 if(ST.capture){ST.scene=captureScene(card,L,lb,lt,lr);ST.typed=xs&&nodes.length?captureTyped(nodes,exEl,lr,fsExUsed):null;ST.hue=TK.hue;ST.brandCol=brand;ST.scene.tk=TK;}
 var rnd=rng(vi*7919+13);
 /* ====================== TIMELINE ====================== */
 var EASE='cubic-bezier(.2,.8,.2,1)',INOUT='cubic-bezier(.65,0,.2,1)';
 var HOLD=P.hold||1;
 var EV=[],hlSpans=[];function E(t,k,a){EV.push({t:t,k:k,a:a||{}});}
 E(150,'whoosh',{dir:1,len:.7,vol:.035,up:1});
 /* PHASE A */
 [lb,lt].forEach(function(lay){if(!lay)return;var ar=lay.querySelector('.ghost.ar');
   K(ar,[{t:150,opacity:0,transform:'translate('+(-cw*.95)+'px,'+(ch*.8)+'px) rotate(-16deg) scale(1.4)',ease:'cubic-bezier(.16,.84,.3,1)'},{t:1700,opacity:1,transform:'translate(0px,0px) rotate(0deg) scale(1)'}],'both');
   var en=lay.querySelector('.ghost:not(.ar):not(.bn)');
   K(en,[{t:1500,opacity:0,transform:'translateY(60px) scale(.92)',ease:EASE},{t:2700,opacity:1,transform:'translateY(0px) scale(1)'}],'both');
   var bn=lay.querySelector('.ghost.bn');
   if(bn)K(bn,[{t:4600,opacity:0,transform:'translateX(-50px)',ease:EASE},{t:5600,opacity:1,transform:'translateX(0px)'}],'both');});
 /* slow drifting light behind everything */
 var DUR_PRE=60000;
 K(orb1,[{t:0,opacity:0,transform:'translate(0px,0px)',ease:'ease-out'},{t:900,opacity:.9,transform:'translate(0px,0px)',ease:'ease-in-out'},{t:9000,opacity:.9,transform:'translate('+(-cw*.12)+'px,'+(ch*.06)+'px)',ease:'ease-in-out'},{t:18000,opacity:.9,transform:'translate('+(cw*.05)+'px,'+(ch*.12)+'px)',ease:'linear'},{t:DUR_PRE,opacity:.9,transform:'translate('+(cw*.05)+'px,'+(ch*.12)+'px)'}]);
 K(orb2,[{t:0,opacity:0,transform:'translate(0px,0px)',ease:'ease-out'},{t:1200,opacity:.8,transform:'translate(0px,0px)',ease:'ease-in-out'},{t:10000,opacity:.8,transform:'translate('+(cw*.14)+'px,'+(-ch*.07)+'px)',ease:'ease-in-out'},{t:19000,opacity:.8,transform:'translate('+(-cw*.04)+'px,'+(-ch*.12)+'px)',ease:'linear'},{t:DUR_PRE,opacity:.8,transform:'translate('+(-cw*.04)+'px,'+(-ch*.12)+'px)'}]);
 if(wmEl)K(wmEl,[{t:0,opacity:0,ease:'ease-out'},{t:900,opacity:darkBg?.085:.07}]);
 if(meta)K(meta,[{t:1400,opacity:0,transform:'translateY(-8px)',ease:EASE},{t:2000,opacity:1,transform:'translateY(0px)'}]);
 /* references: shown briefly at the top middle, then gone */
 if(refEl){K(refEl,[{t:2100,opacity:0,transform:'translateY(-8px)',ease:EASE},{t:2650,opacity:1,transform:'translateY(0px)',ease:'linear'},{t:5000,opacity:1,transform:'translateY(0px)',ease:'ease-in'},{t:5550,opacity:0,transform:'translateY(-10px)'}]);E(2150,'tick');}
 /* word entrance: twelve different ways */
 var Y0=topA+fsA*1.7;
 K(wordEl,[{t:500,opacity:0},{t:540,opacity:1}]);
 var wt=[];
 var T0='translate('+dx+'px,0px)';
 if(vIn===0){wt=[{t:600,transform:'translate('+dx+'px,'+(-Y0)+'px)',ease:'cubic-bezier(.55,0,.9,.4)'},{t:1050,transform:'translate('+dx+'px,10px)',ease:'cubic-bezier(.2,.7,.3,1)'},{t:1250,transform:'translate('+dx+'px,-5px)',ease:'ease-in-out'},{t:1450,transform:T0}];}
 else if(vIn===1){wt=[{t:600,transform:'translate('+dx+'px,70px)',ease:'cubic-bezier(.16,1,.3,1)'},{t:1500,transform:T0}];}
 else if(vIn===3){wt=[{t:600,transform:'translate('+(dx+cw*1.1)+'px,0px)',ease:'cubic-bezier(.16,1,.3,1)'},{t:1500,transform:T0}];}
 else if(vIn===6){wt=[{t:600,transform:'translate('+(dx-cw*.35)+'px,'+(ch*.18)+'px) rotate(-26deg) scale(.55)',ease:'cubic-bezier(.2,1.1,.3,1)'},{t:1550,transform:'translate('+dx+'px,0px) rotate(0deg) scale(1)'}];}
 else{wt=[{t:600,transform:T0},{t:1450,transform:T0}];}
 if(vIn===6){wt.push({t:2700,transform:'translate('+dx+'px,0px) rotate(0deg) scale(1)',ease:INOUT});wt.push({t:3600,transform:'translate(0px,0px) rotate(0deg) scale(1)'});}
 else{wt.push({t:2700,transform:T0,ease:INOUT});wt.push({t:3600,transform:'translate(0px,0px)'});}
 K(wordEl,wt,'both');
 if(vIn===1)K(wi,[{t:600,opacity:0,filter:'blur(16px)',ease:EASE},{t:1500,opacity:1,filter:'blur(0px)'}],'both');
 if(vIn===3)K(wi,[{t:600,transform:'skewX(-22deg)',ease:'cubic-bezier(.2,.9,.3,1.3)'},{t:1500,transform:'skewX(0deg)'}],'both');
 if(vIn===4)K(wi,[{t:600,opacity:0,transform:'scale(2.8)',filter:'blur(14px)',ease:'cubic-bezier(.2,1.3,.4,1)'},{t:1400,opacity:1,transform:'scale(1)',filter:'blur(0px)'}],'both');
 if(vIn===5)K(wi,[{t:600,clipPath:'inset(0% 50% 0% 50%)',transform:'scale(1.12)',ease:'cubic-bezier(.2,.9,.2,1)'},{t:1500,clipPath:'inset(-12% -6% -12% -6%)',transform:'scale(1)'}],'both');
 if(vIn===7)K(wi,[{t:600,opacity:0,transform:'scale(.4,2.4)',ease:'cubic-bezier(.25,1.5,.4,1)'},{t:1500,opacity:1,transform:'scale(1,1)'}],'both');
 if(vIn===10)K(wi,[{t:600,opacity:0,transform:'rotate(-160deg) scale(.15)',ease:'cubic-bezier(.2,1.2,.3,1)'},{t:1500,opacity:1,transform:'rotate(0deg) scale(1)'}],'both');
 if(vIn===2)wchars.forEach(function(c,k){var s=650+k*75;K(c,[{t:s,opacity:0,transform:'perspective(500px) rotateX(-95deg) translateY(30px)',ease:'cubic-bezier(.2,.9,.3,1.2)'},{t:s+650,opacity:1,transform:'perspective(500px) rotateX(0deg) translateY(0px)'}],'both');});
 if(vIn===8)wchars.forEach(function(c,k){var s=620+k*60;K(c,[{t:s,opacity:0,transform:'translateY(54px) scale(.8)',filter:'blur(8px)',ease:'cubic-bezier(.16,1,.3,1)'},{t:s+700,opacity:1,transform:'translateY(0px) scale(1)',filter:'blur(0px)'}],'both');});
 if(vIn===9){var riseEnd=620+wchars.length*55+700;
   K(wi,[{t:600,clipPath:'inset(-20% -10% 20% -10%)',ease:'linear'},{t:riseEnd,clipPath:'inset(-20% -10% 20% -10%)',ease:'linear'},{t:riseEnd+60,clipPath:'inset(-30% -10% -30% -10%)'}],'both');
   wchars.forEach(function(c,k){var s=620+k*55;K(c,[{t:s,opacity:0,transform:'translateY('+(fsA*.95)+'px)',ease:EASE},{t:s+700,opacity:1,transform:'translateY(0px)'}],'both');});}
 if(vIn===11)wchars.forEach(function(c,k){var s=600+k*70;K(c,[{t:s,opacity:0,transform:'translateY('+(-fsA*1.6)+'px)',ease:'cubic-bezier(.5,0,.9,.5)'},{t:s+380,opacity:1,transform:'translateY(6px)',ease:'ease-out'},{t:s+520,opacity:1,transform:'translateY(-4px)',ease:'ease-in-out'},{t:s+640,opacity:1,transform:'translateY(0px)'}],'both');});
  var ANC=AS?{add:K,wi:wi,wordEl:wordEl,chars:wchars,fs:fsA,cw:cw,ch:ch,ink:anInk(ink),brand:anBrand(brand),hl:hl,rnd:rnd,E:E,grp:cgroup,t0:0,D:850}:null;
  if(AS)AS.i(ANC);
 /* sounds for the entrance: matched to how the word arrives */
 if(vIn===0){E(600,'whoosh',{dir:0,len:.4,vol:.045});E(1050,'drop');}
 else if(vIn===3||vIn===6){E(600,'whoosh',{dir:vIn===3?-1:1,len:.5,vol:.05});}
 else if(vIn===2)wchars.forEach(function(c,k){E(650+k*75+300,'pluck',{i:k});});
 else if(vIn===8)wchars.forEach(function(c,k){E(620+k*60+250,'pluck',{i:k});});
 else if(vIn===9)wchars.forEach(function(c,k){E(620+k*55+300,'pluck',{i:k});});
 else if(vIn===11)wchars.forEach(function(c,k){E(600+k*70+380,'pluck',{i:k,base:440});});
 else if(!(AS&&AS.q))E(600,'swell');
 /* the accent underline that anchors the word */
 K(uline,[{t:1900,opacity:0,transform:'scaleX(0)',ease:EASE},{t:1910,opacity:1,transform:'scaleX(0)',ease:EASE},{t:2500,opacity:1,transform:'scaleX(1)'}]);
 /* emphasis: eight kinds */
 if(vEm===0){K(hl,[{t:1700,opacity:1,transform:'scaleX(0)',ease:'cubic-bezier(.5,0,.2,1)'},{t:2300,opacity:1,transform:'scaleX(1)'}]);}
 else if(vEm===1){K(wi,[{t:1700,textShadow:'0 0 0px '+brand+'00',ease:'ease-out'},{t:2200,textShadow:'0 0 26px '+brand,ease:'ease-in'},{t:2800,textShadow:'0 0 0px '+brand+'00'}]);
   K(wi,[{t:1700,color:ink,ease:'ease-out'},{t:2200,color:brand,ease:'ease-in'},{t:2800,color:ink}]);}
 else if(vEm===2){K(wi,[{t:1700,transform:'scale(1)',ease:'cubic-bezier(.2,.9,.3,1)'},{t:2050,transform:'scale(1.16)',ease:'cubic-bezier(.4,0,.2,1)'},{t:2450,transform:'scale(.98)',ease:'ease-out'},{t:2700,transform:'scale(1)'}]);}
 else if(vEm===3){K(wi,[{t:1700,color:ink,transform:'scale(1)',ease:'ease-out'},{t:2150,color:brand,transform:'scale(1.07)',ease:'ease-in-out'},{t:2800,color:ink,transform:'scale(1)'}]);
   K(hl,[{t:1900,opacity:0},{t:2150,opacity:.7},{t:2800,opacity:0}]);}
 else if(vEm===4){
   K(wi,[{t:1700,transform:'scale(1)',ease:'cubic-bezier(.2,.9,.3,1)'},{t:2000,transform:'scale(1.1)',ease:'ease-in-out'},{t:2500,transform:'scale(1)'}]);
   sparks.forEach(function(s,k){var ang=(k/sparks.length)*Math.PI*2+rnd()*.5,R=Math.max(wordW,fsA*2)*(.55+rnd()*.3),ex=Math.cos(ang)*R,ey=Math.sin(ang)*R*.8;
     K(s,[{t:1650+k*20,opacity:0,transform:'translate(0px,0px) scale(.2)',ease:'cubic-bezier(.2,.8,.2,1)'},{t:1900+k*20,opacity:1,transform:'translate('+(ex*.8)+'px,'+(ey*.8)+'px) scale(1)',ease:'ease-in'},{t:2650+k*20,opacity:0,transform:'translate('+ex+'px,'+ey+'px) scale(.3)'}]);});}
 else if(vEm===5){
   K(wi,[{t:1700,transform:'rotate(0deg) scale(1)',ease:'ease-out'},{t:1950,transform:'rotate(-3deg) scale(1.06)',ease:'ease-in-out'},{t:2300,transform:'rotate(2.4deg) scale(1.06)',ease:'ease-in-out'},{t:2650,transform:'rotate(0deg) scale(1)'}]);
   K(ring,[{t:1700,opacity:.75,transform:'scale(.45)',ease:'cubic-bezier(.2,.8,.2,1)'},{t:2600,opacity:0,transform:'scale(1.7)'}]);}
 else if(vEm===6){wchars.forEach(function(c,k){var s=1700+k*70;K(c,[{t:s,transform:'translateY(0px)',ease:'cubic-bezier(.3,0,.4,1)'},{t:s+200,transform:'translateY('+(-fsA*.16)+'px)',ease:'cubic-bezier(.6,0,.4,1)'},{t:s+420,transform:'translateY(0px)'}]);});}
 else if(vEm===7){wchars.forEach(function(c,k){var s=1700+k*60;K(c,[{t:s,color:ink,ease:'ease-out'},{t:s+260,color:brand,ease:'ease-in'},{t:s+560,color:ink}]);});}
  if(AS)anEm(AS.e,ANC);
 E(1900,'draw');
 if(vEm===4)E(1700,'chime');else if(vEm===5){E(1700,'pop');E(1800,'shimmer');}
 else if(vEm===6)wchars.forEach(function(c,k){E(1700+k*70+100,'pluck',{i:k,base:659});});
 else if(vEm===7)wchars.forEach(function(c,k){E(1700+k*60+130,'pluck',{i:k,base:659});});
 else E(vEm===0?2000:1950,'pop');
 E(2700,'slide',{dir:-1});
 if(pron)K(pron,[{t:1700,opacity:0,transform:'translateY(8px)',ease:EASE},{t:2300,opacity:1,transform:'translateY(0px)'}]);
 var enEnd=4200;
 if(enEl)K(enEl,[{t:3300,opacity:0,transform:'translateX(-34px)',clipPath:'inset(-8px 100% -8px -8px)',ease:EASE},{t:enEnd,opacity:1,transform:'translateX(0px)',clipPath:'inset(-8px -8px -8px -8px)'}]);
 if(bnEl)K(bnEl,[{t:4400,opacity:0,transform:'translateY(36px)',ease:EASE},{t:5200,opacity:1,transform:'translateY(0px)'}]);
 E(3300,'reveal',{dir:-1});E(4400,'rise');
 var enl=(KP.en?(w.d||'').length:0)+(KP.bn?(w.b||'').length:0);
 var tB0=5200+clamp(1200+enl*14,2000,3600)*HOLD;
 /* PHASE B: Telegram-style dust, then the line, then the typing, then the marker */
 var all=wchars.concat(pchars,echars,bchars);
 var minX=1e9,maxX=-1e9;var xs2=all.map(function(c){var x=xOf(c);if(x<minX)minX=x;if(x>maxX)maxX=x;return x;});
 var span=Math.max(1,maxX-minX);
 all.forEach(function(c,k){
   var d=tB0+((xs2[k]-minX)/span)*520+rnd()*240,dur=650+rnd()*450;
   var ddx=26+rnd()*120,ddy=-(10+rnd()*95),rot=(rnd()-.5)*80,sc=.3+rnd()*.5;
   K(c,[{t:d,opacity:1,transform:'translate(0px,0px) rotate(0deg) scale(1)',ease:'cubic-bezier(.35,.1,.7,1)'},{t:d+dur,opacity:0,transform:'translate('+ddx+'px,'+ddy+'px) rotate('+rot+'deg) scale('+sc+')'}]);});
 if(meta)K(meta,[{t:tB0,opacity:1,transform:'translateY(0px)',ease:'ease-in'},{t:tB0+500,opacity:0,transform:'translateY(-14px)'}]);
 K(hl,[{t:tB0,opacity:1,ease:'ease-in'},{t:tB0+300,opacity:0}]);
 K(uline,[{t:tB0,opacity:1,ease:'ease-in'},{t:tB0+350,opacity:0}]);
 if(bnEl)K(bnEl,[{t:tB0+600,opacity:1,ease:'ease-in'},{t:tB0+950,opacity:0}]);
 E(tB0,'dust');
 var tDustEnd=tB0+1250;
 var tLine=tB0+700,tType0=0,tEnd=0,tC0,T=[],tHl0=0,tHl1=0;
 if(xs&&nodes.length){
   var lineH=Math.min(ch-16,topB+exH+40);
   lineEl.style.height=lineH+'px';
   K(lineEl,[{t:tLine,opacity:0,transform:'scaleY(0)',ease:'cubic-bezier(.3,.7,.2,1)'},{t:tLine+120,opacity:1,transform:'scaleY(.08)',ease:'cubic-bezier(.3,.7,.2,1)'},{t:tLine+950,opacity:1,transform:'scaleY(1)'}]);
   K(exEl,[{t:tLine+700,opacity:0},{t:tLine+720,opacity:1}]);
   E(tLine,'draw');
   tType0=tLine+1050;
   /* natural typing */
   var all2='';nodes.forEach(function(n){all2+=n.full;});
   T=humanTimes(all2,rng(vi*104729+7));
   var acc=T.length?T[T.length-1]:1;
   var scale=Math.min(1,12000/Math.max(1,acc))/(P.type||1);
   for(var q=0;q<T.length;q++)T[q]=tType0+T[q]*scale;
   var SAk=saPick(vi,P);
   if(SAk==='words'){T=[];var wc0=0,inw0=false,wd0=Math.max(45,Math.min(120,1500/Math.max(1,all2.split(/\s+/).length)))/(P.type||1);
     for(var qw=0;qw<all2.length;qw++){var sp0=/\s/.test(all2[qw]);if(!sp0&&!inw0){inw0=true;wc0++;}if(sp0)inw0=false;T.push(tType0+Math.max(0,wc0-1)*wd0);}}
   else if(SAk!=='type'){for(var qs0=0;qs0<T.length;qs0++)T[qs0]=tType0+40;}
   tEnd=T.length?T[T.length-1]:tType0;
   if(SAk==='type'){for(var qe=0;qe<T.length;qe++){var chE=all2[qe];if(/\s/.test(chE))E(T[qe],'space');else E(T[qe],'key');}}
   else if(SAk==='words'){for(var qe2=0;qe2<T.length;qe2++){if(qe2===0||/\s/.test(all2[qe2-1]))0;}}
   else{var sd0=SA_DUR[SAk]||1000;tEnd=tType0+sd0;exEl.style.transformOrigin='0 0';
     if(SAk==='fade')K(exEl,[{t:tType0,opacity:0,transform:'translateY(18px)',filter:'blur(8px)',ease:EASE},{t:tType0+sd0,opacity:1,transform:'translateY(0px)',filter:'blur(0px)'}],'both');
     else if(SAk==='rise')K(exEl,[{t:tType0,opacity:0,transform:'translateY(46px)',filter:'blur(10px)',ease:EASE},{t:tType0+sd0,opacity:1,transform:'translateY(0px)',filter:'blur(0px)'}],'both');
     else if(SAk==='slide')K(exEl,[{t:tType0,opacity:0,transform:'translateX('+((vi%2?1:-1)*cw*.4)+'px)',ease:'cubic-bezier(.16,1,.3,1)'},{t:tType0+sd0,opacity:1,transform:'translateX(0px)'}],'both');
     else if(SAk==='wipe')K(exEl,[{t:tType0,opacity:1,clipPath:'inset(-10% 100% -10% -4%)',ease:'cubic-bezier(.6,0,.2,1)'},{t:tType0+sd0,opacity:1,clipPath:'inset(-10% -4% -10% -4%)'}],'both');
     else K(exEl,[{t:tType0,opacity:0,transform:'scale(.92)',filter:'blur(10px)',ease:EASE},{t:tType0+sd0,opacity:1,transform:'scale(1)',filter:'blur(0px)'}],'both');
     }
   glosses.forEach(function(g){var ti=T[g.n.start+g.n.full.length-1]||tType0;K(g.g,[{t:ti,opacity:0,transform:'scale(.6)',ease:'cubic-bezier(.2,1.4,.4,1)'},{t:ti+320,opacity:1,transform:'scale(1)'}]);});
   /* the highlighter: a straight marker slides along each line in turn, behind the text */
   tHl0=tEnd+420;tHl1=tEnd;
   if(hlX){var rrx=hlX.run(tHl0,Math.max(.07,fsExUsed*.0075));rrx.spans.forEach(function(sp0){hlSpans.push(sp0);});tHl1=rrx.end;}
    else if(hlBars.length){
     /* one marker, moving at a steady pace from the first character to the last: line 1 left to right, then line 2, and so on */
     var ct=tHl0,sn1=hlSndId('marker'),v=Math.max(.07,fsExUsed*.0075);                      /* px per ms: a calm reading pace (about three words a second) */
     hlBars.forEach(function(b,k){var ln=hlLines[k],d=Math.max(160,(ln.x1-ln.x0)/v);
       K(b,[{t:ct,opacity:0,transform:'scaleX(0)',ease:'linear'},{t:ct+1,opacity:1,transform:'scaleX(0)',ease:'linear'},{t:ct+d,opacity:1,transform:'scaleX(1)'}]);
       hlSpans.push({t0:ct,t1:ct+d,st:'marker',sn:sn1});ct+=d+(k<hlBars.length-1?220:0);});
     tHl1=ct;}
   /* the typer: driven by the master clock, so Pause stops it exactly */
   var lastC=-1;
   ST.ticks.push(function(t){
     var lo=0,hi=T.length;while(lo<hi){var mid=(lo+hi)>>1;if(T[mid]<=t)lo=mid+1;else hi=mid;}
     var c=lo;
     if(c!==lastC){lastC=c;var left=c,last=null;
       for(var z=0;z<nodes.length;z++){var n=nodes[z],k=Math.min(left,n.full.length);
         if(k!==n.k){n.k=k;n.typed.nodeValue=n.full.slice(0,k);n.un.textContent=n.full.slice(k);}
         if(n.mark)n.mark.classList.toggle('pend',k===0);
         if(k>0)last=n;left-=k;}
       var tn=last||nodes[0];if(tn.typed.parentNode)tn.typed.parentNode.insertBefore(caret,tn.un);}
     var typing=t>=tType0-200&&t<=tEnd+250;
     var blink=typing||(Math.floor(t/430)%2===0);
     caret.style.opacity=(SAk!=='type'||t<tType0-250||t>tEnd+1250||t>=tC0-50)?0:(blink?1:0);
   });
   tC0=Math.max(tEnd+1100*HOLD,tHl1+(hlBars.length||hlX?900*HOLD:0));
 }else{tC0=tDustEnd+300;}
 /* PHASE C */
 var fT=1500;
 var s0,mx,my;
 if(mkRect){s0=Math.max(.2,fsExUsed/fsC);mx=mkRect.x;my=mkRect.y+mkRect.h/2-fsExUsed*.5;fa.textContent=mkRect.txt;}
 else{s0=clamp(fsA/fsC,.2,1);mx=px;my=topA;}
 var fl=[{t:tC0,opacity:0,transform:'translate('+mx+'px,'+my+'px) scale('+s0+')',ease:'linear'},{t:tC0+80,opacity:1,transform:'translate('+mx+'px,'+my+'px) scale('+s0+')',ease:'cubic-bezier(.5,0,.15,1)'}];
 if(vArc){var mxm=(mx+fx)/2,mym=Math.min(my,fy)-ch*.09,sm=((s0+1)/2)*1.1;
   fl[1].ease='cubic-bezier(.45,0,.55,1)';fl.push({t:tC0+80+(fT-80)*.5,opacity:1,transform:'translate('+mxm+'px,'+mym+'px) scale('+sm+')',ease:'cubic-bezier(.2,.8,.3,1)'});}
 fl.push({t:tC0+fT,opacity:1,transform:'translate('+fx+'px,'+fy+'px) scale(1)'});
 K(fly,fl);
 K(fu,[{t:tC0+fT-100,opacity:0,transform:'scaleX(0)',ease:EASE},{t:tC0+fT-90,opacity:1,transform:'scaleX(0)',ease:EASE},{t:tC0+fT+550,opacity:1,transform:'scaleX(1)'}]);
 if(cpron)K(cpron,[{t:tC0+fT-200,opacity:0,transform:'translateY(8px)',ease:EASE},{t:tC0+fT+400,opacity:1,transform:'translateY(0px)'}]);
 if(mkRect){
   var same=mkRect.txt.toLowerCase()===head;
   if(!same){K(fa,[{t:tC0+250,opacity:1,ease:'linear'},{t:tC0+750,opacity:0}]);K(fb,[{t:tC0+250,opacity:0,ease:'linear'},{t:tC0+750,opacity:1}]);}
   else{K(fa,[{t:tC0,opacity:1},{t:tC0+1,opacity:0}]);}
   if(mk)K(mk,[{t:tC0,opacity:1,ease:'linear'},{t:tC0+120,opacity:0}]);
 }else{K(fa,[{t:tC0,opacity:0},{t:tC0+1,opacity:0}]);}
 if(xs&&nodes.length){
   K(exEl,[{t:tC0+80,opacity:1,transform:'translateY(0px)',filter:'blur(0px)',ease:'ease-in-out'},{t:tC0+1050,opacity:0,transform:'translateY(-14px)',filter:'blur(6px)'}]);
   K(lineEl,[{t:tC0+100,opacity:1,transform:'scaleY(1)',ease:'cubic-bezier(.6,0,.3,1)'},{t:tC0+1100,opacity:0,transform:'scaleY(0)'}]);
 }
 var fromL=-(cw+40),fromR=cw+40;
 var enIn=tC0+1050,bnIn=tC0+1550;
 E(tC0,'whoosh',{dir:0,up:1,len:.55,vol:.05});E(tC0+fT,'land');E(enIn,'slide',{dir:-1});E(bnIn,'slide',{dir:1});
 if(cen)K(cen,[{t:enIn,opacity:0,transform:'translateX('+fromL+'px)',ease:'cubic-bezier(.16,1,.3,1)'},{t:enIn+80,opacity:1,transform:'translateX('+(fromL*.96)+'px)',ease:'cubic-bezier(.16,1,.3,1)'},{t:enIn+900,opacity:1,transform:'translateX(0px)'}]);
 if(cdiv)K(cdiv,[{t:tC0+1750,opacity:0,transform:'scaleX(0)',ease:'cubic-bezier(.2,.8,.2,1)'},{t:tC0+1760,opacity:1,transform:'scaleX(0)',ease:'cubic-bezier(.2,.8,.2,1)'},{t:tC0+2350,opacity:1,transform:'scaleX(1)'}]);
 if(cbn)K(cbn,[{t:bnIn,opacity:0,transform:'translateX('+fromR+'px)',ease:'cubic-bezier(.16,1,.3,1)'},{t:bnIn+80,opacity:1,transform:'translateX('+(fromR*.96)+'px)',ease:'cubic-bezier(.16,1,.3,1)'},{t:bnIn+900,opacity:1,transform:'translateX(0px)'}]);
 var holdC=clamp(2000+enl*10,2600,4400)*HOLD;
 var tCe=tC0+2450+holdC,exitD=850;ST.picT=tC0+2250;
 E(tCe,'exit',{kind:AS?(AS.s||0):[0,1,2,2,0,2,1,2,0][vOut],dir:vOut===6?-1:0});
 if(vOut===0)K(cgroup,[{t:tCe,clipPath:'circle(150% at 50% 28%)',opacity:1,ease:'cubic-bezier(.7,0,.3,1)'},{t:tCe+exitD,clipPath:'circle(0% at 50% 28%)',opacity:.4}]);
 else if(vOut===1)K(cgroup,[{t:tCe,clipPath:'inset(0% 0% 0% 0%)',opacity:1,ease:'cubic-bezier(.7,0,.3,1)'},{t:tCe+exitD,clipPath:'inset(0% 50% 0% 50%)',opacity:0}]);
 else if(vOut===2){cgroup.style.transformOrigin='50% 0%';K(cgroup,[{t:tCe,transform:'perspective(900px) rotateX(0deg) translateY(0px)',opacity:1,ease:'cubic-bezier(.6,0,.8,.4)'},{t:tCe+exitD,transform:'perspective(900px) rotateX(-78deg) translateY(-50px)',opacity:0}]);}
 else if(vOut===3)K(cgroup,[{t:tCe,transform:'translateY(0px) scale(1)',filter:'blur(0px)',opacity:1,ease:'cubic-bezier(.5,0,.9,.5)'},{t:tCe+exitD,transform:'translateY(70px) scale(.72)',filter:'blur(12px)',opacity:0}]);
 else if(vOut===4)K(cgroup,[{t:tCe,clipPath:'inset(0% 0% 0% 0%)',opacity:1,ease:'cubic-bezier(.7,0,.3,1)'},{t:tCe+exitD,clipPath:'inset(0% 0% 100% 0%)',opacity:.6}]);
 else if(vOut===5){cgroup.style.transformOrigin='50% 30%';K(cgroup,[{t:tCe,transform:'scale(1)',filter:'blur(0px)',opacity:1,ease:'cubic-bezier(.5,0,.9,.4)'},{t:tCe+exitD,transform:'scale(1.4)',filter:'blur(14px)',opacity:0}]);}
 else if(vOut===6)K(cgroup,[{t:tCe,transform:'translateX(0px) skewX(0deg)',opacity:1,ease:'cubic-bezier(.6,0,.9,.5)'},{t:tCe+exitD,transform:'translateX('+(-cw*1.1)+'px) skewX(14deg)',opacity:.2}]);
 else if(vOut===7)K(cgroup,[{t:tCe,transform:'translateY(0px) rotate(0deg)',opacity:1,ease:'cubic-bezier(.6,0,.9,.4)'},{t:tCe+exitD,transform:'translateY('+(ch*.7)+'px) rotate(5deg)',opacity:0}]);
 else if(vOut===8)K(cgroup,[{t:tCe,clipPath:'circle(150% at 15% 85%)',opacity:1,ease:'cubic-bezier(.7,0,.3,1)'},{t:tCe+exitD,clipPath:'circle(0% at 15% 85%)',opacity:.4}]);
 if(AS){ANC.t0=tCe;ANC.D=exitD;anOut(AS.o,ANC);}
 /* a soft colour sweep joins one word to the next (it covers the screen exactly at the seam) */
 var tail=wipe?520:350;
 ST.dur=tCe+exitD+tail;
 if(wipe){E(1,'wipe',{dir:vWipe%2?1:-1});E(ST.dur-560,'wipe',{dir:vWipe%2?-1:1});}
 if(wipe){
   var zero,full;
   if(vWipe===0){full='translateX('+(cw+2)+'px)';var out='translateX('+(-(cw+2))+'px)';zero='translateX(0px)';
     K(wipe,[{t:0,transform:zero,ease:INOUT},{t:650,transform:full}],'both');
     K(wipe,[{t:ST.dur-560,transform:out,ease:INOUT},{t:ST.dur-60,transform:zero}]);}
   else if(vWipe===1){full='translateY('+(ch+2)+'px)';var out2='translateY('+(-(ch+2))+'px)';zero='translateY(0px)';
     K(wipe,[{t:0,transform:zero,ease:INOUT},{t:650,transform:out2}],'both');
     K(wipe,[{t:ST.dur-560,transform:full,ease:INOUT},{t:ST.dur-60,transform:zero}]);}
   else if(vWipe===2){
     K(wipe,[{t:0,clipPath:'circle(75% at 50% 50%)',ease:INOUT},{t:700,clipPath:'circle(0% at 50% 50%)'}],'both');
     K(wipe,[{t:ST.dur-600,clipPath:'circle(0% at 50% 50%)',ease:INOUT},{t:ST.dur-60,clipPath:'circle(75% at 50% 50%)'}]);}
   else if(vWipe===3){
     K(wipe,[{t:0,transform:'translate(0px,0px)',ease:INOUT},{t:700,transform:'translate('+(cw+2)+'px,'+(ch+2)+'px)'}],'both');
     K(wipe,[{t:ST.dur-580,transform:'translate('+(-(cw+2))+'px,'+(-(ch+2))+'px)',ease:INOUT},{t:ST.dur-60,transform:'translate(0px,0px)'}]);}
   else{
     K(wipe,[{t:0,clipPath:'inset(0% 0% 0% 0%)',ease:INOUT},{t:700,clipPath:'inset(100% 0% 0% 0%)'}],'both');
     K(wipe,[{t:ST.dur-580,clipPath:'inset(0% 0% 100% 0%)',ease:INOUT},{t:ST.dur-60,clipPath:'inset(0% 0% 0% 0%)'}]);}
 }
 ST.marks={tB0:tB0,tType0:tType0,tEnd:tEnd,tHl1:tHl1,tC0:tC0,tCe:tCe};
 if(ST.typed){ST.typed.T=T;ST.typed.tType0=tType0;ST.typed.tEnd=tEnd;ST.typed.tC0=tC0;}
 ST.nodesRef=nodes;
 EV.sort(function(a,b){return a.t-b.t;});ST.sfxEv=EV;ST.hlSpans=hlSpans;if(!ST.capture)ST.ticks.push(sfxMake(EV,hlSpans));
}

/* =====================================================================
   ONE-WORD SHOW (the small button on a lesson card)
   One continuous screen: the word, pronunciation and meanings appear, then glide up and stay,
   while every example and every context arrives below them, one after another, each in its own way.
   ===================================================================== */
/* =====================================================================
   HIGHLIGHT STYLES. "Marker" is the original straight highlighter and is left exactly as it was.
   Every other style is made only from plain boxes (solid colour, opacity, transform, blur), so the live
   show and the exported video draw them the same way. A style is planned per line of the sentence.
   ===================================================================== */
var HL_STYLES=[
 ['marker','Marker','A straight marker sweeps across the sentence'],
 ['pencil','Pencil underline','A hand-drawn graphite line, stroke by stroke'],
 ['wash','Colour wash','The colour shifts gradually as it sweeps'],
 ['glow','Soft glow','A light travels with the reading'],
 ['smoke','Smoke','Soft wisps drift up from the words'],
 ['neon','Neon line','A bright, glowing underline'],
 ['aurora','Aurora','Soft colours flow into each other'],
 ['sparkle','Sparkle trail','A marker with twinkling stars']];
/* the sound that goes with each style when the highlighter sound is "Match the style" */
var HL_SND={marker:'glide',pencil:'chalk',ink:'ink',wash:'brush',glow:'silk',smoke:'smoke',neon:'felt',aurora:'ink',dots:'glide',sparkle:'glide'};
function hlResolve(P,vi,k){
 var id=(P&&P.hlStyle)||'marker',i,HV=vfShow('hlstyle',HL_STYLES,function(x){return x[0];});
 if(id==='random'){var r=rng((((vi|0)+1)*2654435761+((k|0)+3)*40503)>>>0);r();return HV[Math.floor(r()*HV.length)][0];}
 for(i=0;i<HV.length;i++)if(HV[i][0]===id)return id;
 return HV.length?HV[0][0]:'marker';}
function hlStyleMake(host,lines,TK,style,seed){
 var R=rng((((seed|0)*7919+11)>>>0)||1),prep=[];
 var mark=TK.mark||'#FFE066',mk2=TK.mk2||mark,brand=TK.brand||'#2338C9',V=TK.v||{};
 var ink2=V['--ink-2']||'#47537A',hue=TK.hue==null?210:TK.hue,c3=hsl2hex(hue+48,82,80);
 var smoke=mixHex(ink2,'#FFFFFF',.55),stops=[mark,mk2===mark?c3:mk2,c3];
 function pal(t){t=Math.max(0,Math.min(1,t));var p=t*(stops.length-1),i=Math.min(stops.length-2,Math.floor(p));return mixHex(stops[i],stops[i+1],p-i);}
 function rn(v){return Math.round(v*10)/10;}
 function pxs(v){return rn(v)+'px';}
 function box(cls,css){var e=h('div',{class:cls});e.style.cssText='position:absolute;opacity:0;pointer-events:none;'+css;host.appendChild(e);return e;}
 function bar(css){return box('vfl-hlbar',css);}                 /* behind the text */
 function over(css){return box('vfl-hlx','z-index:2;'+css);}     /* above the text */
 var SW='cubic-bezier(.4,0,.2,1)';
 function sweep(e,t0,d,op,ease,rot){var r=rot?'rotate('+rot+'deg) ':'';K(e,[{t:t0,opacity:0,transform:r+'scaleX(0)',ease:'linear'},{t:t0+1,opacity:op,transform:r+'scaleX(0)',ease:ease||'linear'},{t:t0+d,opacity:op,transform:r+'scaleX(1)'}],'both');}
 function travel(e,t0,d,W,fade,flt){var f=flt?{filter:flt}:{};
  function fr(t,o,x,ez){var q={t:t,opacity:o,transform:'translateX('+x+'px)',ease:ez};if(flt)q.filter=flt;return q;}
  K(e,[fr(t0,0,0,'linear'),fr(t0+1,1,0,'linear'),fr(t0+d,1,W,'ease-out'),fr(t0+d+(fade||260),0,W)],'both');}
 lines.forEach(function(l){
  var W=l.x1-l.x0,H=l.h,go=null,q;
  if(style==='pencil'){
   /* a hand-drawn line made of short strokes, each a little off the last, with a graphite tip that leads it */
   var n=Math.max(3,Math.min(14,Math.round(W/(H*1.9)))),sw=(W+6)/n,th=Math.max(2,H*.055),segs=[];
   for(q=0;q<n;q++){
    var jy=(R()-.5)*H*.05,rot=Math.round((R()-.5)*110)/100;
    segs.push({q:q,rot:rot,sec:0,e:bar('left:'+pxs(l.x0-3+q*sw)+';top:'+pxs(l.y+H*.93+jy)+';width:'+pxs(sw+1.5)+';height:'+pxs(th)+';border-radius:'+pxs(th)+';background:'+hex2rgba(ink2,.78))});
    if(R()<.8)segs.push({q:q,rot:-rot,sec:1,e:bar('left:'+pxs(l.x0-3+q*sw+sw*R()*.3)+';top:'+pxs(l.y+H*.93+th*1.7+jy*.5)+';width:'+pxs(sw*(.62+R()*.35))+';height:'+pxs(th*.7)+';border-radius:'+pxs(th)+';background:'+hex2rgba(ink2,.42))});
   }
   var tip=over('transform-origin:50% 50%;left:'+pxs(l.x0-3-th*1.3)+';top:'+pxs(l.y+H*.93+th*.5-th*1.3)+';width:'+pxs(th*2.6)+';height:'+pxs(th*2.6)+';border-radius:50%;background:'+hex2rgba(ink2,.5));
   go=function(ct,d){
    segs.forEach(function(s){var a=ct+s.q/n*d+(s.sec?d*.09:0),bb=a+d/n*(s.sec?1.15:1),r='rotate('+s.rot+'deg) ';
     K(s.e,[{t:a,opacity:0,transform:r+'scaleX(0)',ease:'linear'},{t:a+1,opacity:1,transform:r+'scaleX(0)',ease:'linear'},{t:bb,opacity:1,transform:r+'scaleX(1)'}],'both');});
    travel(tip,ct,d,Math.round(W+6),200);};
  }
  else if(style==='ink'){
   var th2=Math.max(3,H*.11);
   var ib=bar('left:'+pxs(l.x0-4)+';top:'+pxs(l.y+H*.9)+';width:'+pxs(W+8)+';height:'+pxs(th2)+';border-radius:'+pxs(th2)+';background:'+hex2rgba(brand,.88));
   var cap=over('transform-origin:50% 50%;left:'+pxs(l.x1+4-th2*.9)+';top:'+pxs(l.y+H*.9-th2*.4)+';width:'+pxs(th2*1.8)+';height:'+pxs(th2*1.8)+';border-radius:50%;background:'+hex2rgba(brand,.95));
   go=function(ct,d){
    K(ib,[{t:ct,opacity:0,transform:'scaleX(0)',ease:'linear'},{t:ct+1,opacity:1,transform:'scaleX(0)',ease:'cubic-bezier(.3,.1,.3,1)'},{t:ct+d,opacity:1,transform:'scaleX(1)'}],'both');
    K(cap,[{t:ct+d-80,opacity:0,transform:'scale(0)',ease:'cubic-bezier(.2,1.5,.4,1)'},{t:ct+d+280,opacity:1,transform:'scale(1)'}],'both');};
  }
  else if(style==='wash'){
   /* the colour changes gradually along the line: one gradient is swept in, then a second one melts in over it */
   var S=Math.max(4,Math.min(12,Math.round(W/(H*2.2)))),sw2=(W+10)/S,A=[],B=[];
   for(q=0;q<S;q++){
    var rad=q===0?'4px 0 0 4px':(q===S-1?'0 4px 4px 0':'0');
    var geo='left:'+pxs(l.x0-5+q*sw2)+';top:'+pxs(l.y+H*.04)+';width:'+pxs(sw2+1)+';height:'+pxs(H*.92)+';border-radius:'+rad+';background:';
    A.push(bar(geo+hex2rgba(pal(q/(S-1)),.6)));B.push(bar(geo+hex2rgba(pal((q/(S-1)+.5)%1),.6)));
   }
   go=function(ct,d){
    for(var z=0;z<S;z++){var a=ct+z/S*d,m=ct+d+z*70;
     K(A[z],[{t:a,opacity:0,transform:'scaleX(0)',ease:'linear'},{t:a+1,opacity:1,transform:'scaleX(0)',ease:'linear'},{t:a+d/S,opacity:1,transform:'scaleX(1)',ease:'linear'},{t:m,opacity:1,transform:'scaleX(1)',ease:'ease-in-out'},{t:m+900,opacity:0,transform:'scaleX(1)'}],'both');
     K(B[z],[{t:m,opacity:0,transform:'scaleX(1)',ease:'ease-in-out'},{t:m+900,opacity:1,transform:'scaleX(1)'}],'both');}};
  }
  else if(style==='glow'){
   var halo=bar('left:'+pxs(l.x0-H*.5)+';top:'+pxs(l.y-H*.15)+';width:'+pxs(W+H)+';height:'+pxs(H*1.3)+';border-radius:'+pxs(H)+';background:'+hex2rgba(mixHex(mark,'#FFFFFF',.2),.72));
   var core=bar('left:'+pxs(l.x0-2)+';top:'+pxs(l.y+H*.95)+';width:'+pxs(W+4)+';height:'+pxs(Math.max(2,H*.05))+';border-radius:3px;background:'+hex2rgba(brand,.55));
   var orb=over('transform-origin:50% 50%;left:'+pxs(l.x0-H*.9)+';top:'+pxs(l.y-H*.2)+';width:'+pxs(H*1.8)+';height:'+pxs(H*1.5)+';border-radius:50%;background:'+hex2rgba(mixHex(brand,'#FFFFFF',.45),.6));
   go=function(ct,d){
    var f1='blur('+Math.round(H*.28)+'px)',f2='blur('+Math.round(H*.4)+'px)';
    K(halo,[{t:ct,opacity:0,transform:'scaleX(0)',filter:f1,ease:'linear'},{t:ct+1,opacity:.85,transform:'scaleX(0)',filter:f1,ease:'linear'},{t:ct+d,opacity:.85,transform:'scaleX(1)',filter:f1,ease:'ease-in-out'},{t:ct+d+700,opacity:.5,transform:'scaleX(1)',filter:f1}],'both');
    sweep(core,ct,d,1,SW);
    travel(orb,ct,d,Math.round(W),320,f2);};
  }
  else if(style==='smoke'){
   var base=bar('left:'+pxs(l.x0-6)+';top:'+pxs(l.y+H*.1)+';width:'+pxs(W+12)+';height:'+pxs(H*.85)+';border-radius:'+pxs(H*.4)+';background:'+hex2rgba(smoke,.36));
   var nW=Math.max(4,Math.min(20,Math.round(W/(H*1.1)))),wsp=[];
   for(q=0;q<nW;q++){
    var x=(q+.5)/nW*W+(R()-.5)*(W/nW)*.6,sz=H*(.8+R()*.9);
    wsp.push({x:x,dx:rn((R()-.35)*H*1.6),dy:rn(-(H*(.5+R()*.8))),rot:Math.round((R()-.5)*120),
     e:bar('transform-origin:50% 50%;left:'+pxs(l.x0+x-sz/2)+';top:'+pxs(l.y+H*.5-sz*.4+(R()-.3)*H*.2)+';width:'+pxs(sz)+';height:'+pxs(sz*.8)+';border-radius:50%;background:'+hex2rgba(R()<.5?smoke:mixHex(brand,'#FFFFFF',.72),.5))});
   }
   go=function(ct,d){
    var fb='blur('+Math.round(H*.22)+'px)';
    K(base,[{t:ct,opacity:0,transform:'scaleX(0)',filter:fb,ease:'linear'},{t:ct+1,opacity:.9,transform:'scaleX(0)',filter:fb,ease:'linear'},{t:ct+d,opacity:.9,transform:'scaleX(1)',filter:fb,ease:'ease-out'},{t:ct+d+900,opacity:.6,transform:'scaleX(1)',filter:fb}],'both');
    wsp.forEach(function(w){var ta=ct+w.x/W*d;
     K(w.e,[{t:ta,opacity:0,transform:'translate(0px,0px) scale(.5) rotate(0deg)',filter:'blur(3px)',ease:'ease-out'},
      {t:ta+380,opacity:.7,transform:'translate('+rn(w.dx*.3)+'px,'+rn(w.dy*.35)+'px) scale(.95) rotate('+rn(w.rot*.3)+'deg)',filter:'blur(9px)',ease:'ease-in'},
      {t:ta+1700,opacity:0,transform:'translate('+w.dx+'px,'+w.dy+'px) scale(1.9) rotate('+w.rot+'deg)',filter:'blur(18px)'}],'both');});};
  }
  else if(style==='neon'){
   var th3=Math.max(2.5,H*.07);
   var nc=bar('left:'+pxs(l.x0-3)+';top:'+pxs(l.y+H*.92)+';width:'+pxs(W+6)+';height:'+pxs(th3)+';border-radius:'+pxs(th3)+';background:'+hex2rgba(mixHex(brand,'#FFFFFF',.3),1));
   var nh=bar('left:'+pxs(l.x0-6)+';top:'+pxs(l.y+H*.92-th3*2.2)+';width:'+pxs(W+12)+';height:'+pxs(th3*5.4)+';border-radius:'+pxs(th3*3)+';background:'+hex2rgba(brand,.6));
   var spk=over('transform-origin:50% 50%;left:'+pxs(l.x0-3-th3*1.7)+';top:'+pxs(l.y+H*.92+th3/2-th3*1.7)+';width:'+pxs(th3*3.4)+';height:'+pxs(th3*3.4)+';border-radius:50%;background:rgba(255,255,255,.95)');
   go=function(ct,d){
    var fh='blur('+Math.round(th3*2.6)+'px)';
    sweep(nc,ct,d,1,SW);
    K(nh,[{t:ct,opacity:0,transform:'scaleX(0)',filter:fh,ease:'linear'},{t:ct+1,opacity:.9,transform:'scaleX(0)',filter:fh,ease:'linear'},{t:ct+d,opacity:.9,transform:'scaleX(1)',filter:fh,ease:'linear'},{t:ct+d+120,opacity:.4,transform:'scaleX(1)',filter:fh,ease:'linear'},{t:ct+d+240,opacity:1,transform:'scaleX(1)',filter:fh,ease:'linear'},{t:ct+d+520,opacity:.7,transform:'scaleX(1)',filter:fh}],'both');
    travel(spk,ct,d,Math.round(W+6),180);};
  }
  else if(style==='aurora'){
   var ao=l.x0-5,aw=W+10;
   var a1=bar('left:'+pxs(ao)+';top:'+pxs(l.y+H*.04)+';width:'+pxs(aw)+';height:'+pxs(H*.92)+';border-radius:6px;background:'+hex2rgba(mark,.55));
   var a2=bar('left:'+pxs(ao)+';top:'+pxs(l.y+H*.2)+';width:'+pxs(aw)+';height:'+pxs(H*.7)+';border-radius:'+pxs(H*.35)+';background:'+hex2rgba(c3,.5));
   var a3=bar('left:'+pxs(ao)+';top:'+pxs(l.y+H*.5)+';width:'+pxs(aw)+';height:'+pxs(H*.5)+';border-radius:'+pxs(H*.25)+';background:'+hex2rgba(mk2===mark?mixHex(brand,'#FFFFFF',.6):mk2,.4));
   go=function(ct,d){
    var fb='blur('+Math.round(H*.12)+'px)',dr=Math.round(W*.04);
    function layer(e,lag,sgn){var t0=ct+d*lag,t1=ct+d*(1+lag*.2);
     K(e,[{t:t0,opacity:0,transform:'translateX(0px) scaleX(0)',filter:fb,ease:'linear'},{t:t0+1,opacity:1,transform:'translateX(0px) scaleX(0)',filter:fb,ease:'linear'},{t:t1,opacity:1,transform:'translateX(0px) scaleX(1)',filter:fb,ease:'ease-in-out'},{t:t1+1400,opacity:1,transform:'translateX('+(sgn*dr)+'px) scaleX(1)',filter:fb,ease:'ease-in-out'},{t:t1+2800,opacity:.85,transform:'translateX('+(-sgn*dr)+'px) scaleX(1)',filter:fb}],'both');}
    sweep(a1,ct,d,1,SW);layer(a2,.12,1);layer(a3,.24,-1);};
  }
  else if(style==='dots'){
   var nD=Math.max(3,Math.round(W/(H*.8))),dia=Math.max(4,H*.17),dots=[];
   for(q=0;q<nD;q++){var xx=(q+.5)/nD*W;
    dots.push({x:xx,e:bar('transform-origin:50% 50%;left:'+pxs(l.x0+xx-dia/2)+';top:'+pxs(l.y+H*.97-dia/2)+';width:'+pxs(dia)+';height:'+pxs(dia)+';border-radius:50%;background:'+hex2rgba(mixHex(brand,pal(q/Math.max(1,nD-1)),.4),.92))});}
   go=function(ct,d){dots.forEach(function(o){var ta=ct+o.x/W*d;K(o.e,[{t:ta,opacity:0,transform:'scale(0)',ease:'cubic-bezier(.2,1.6,.4,1)'},{t:ta+260,opacity:1,transform:'scale(1)'}],'both');});};
  }
  else if(style==='sparkle'){
   var sb=bar('left:'+pxs(l.x0-5)+';top:'+pxs(l.y+H*.04)+';width:'+pxs(W+10)+';height:'+pxs(H*.92)+';border-radius:6px;background:'+hex2rgba(mark,.5));
   var ns=Math.max(3,Math.min(10,Math.round(W/(H*2.6)))),stars=[];
   for(q=0;q<ns;q++){
    var sz2=H*(.16+R()*.14),x2=(q+.3+R()*.4)/ns*W,yy=l.y+H*(R()<.5?-.02:.72)+(R()-.5)*H*.12;
    stars.push({x:x2,e:over('transform-origin:50% 50%;left:'+pxs(l.x0+x2)+';top:'+pxs(yy)+';width:'+pxs(sz2)+';height:'+pxs(sz2)+';border-radius:2px;background:'+hex2rgba(R()<.5?brand:'#E89B00',.95))});}
   go=function(ct,d){
    sweep(sb,ct,d,1,'linear');
    stars.forEach(function(o){var ta=ct+o.x/W*d;K(o.e,[{t:ta,opacity:0,transform:'scale(0) rotate(0deg)',ease:'cubic-bezier(.2,1.4,.4,1)'},{t:ta+240,opacity:1,transform:'scale(1.25) rotate(45deg)',ease:'ease-in'},{t:ta+800,opacity:0,transform:'scale(.2) rotate(135deg)'}],'both');});};
  }
  prep.push({l:l,go:go});
 });
 return {style:style,run:function(ct,v){
  var out=[],sn=hlSndId(style);
  prep.forEach(function(p,i){var d=Math.max(160,(p.l.x1-p.l.x0)/v);if(p.go)p.go(ct,d);out.push({t0:ct,t1:ct+d,st:style,sn:sn});ct+=d+(i<prep.length-1?220:0);});
  return {spans:out,end:ct};}};
}
/* the "Highlight style" chooser inside the Example sentence section */
function hlStyleBox(change){
 var row=h('div',{class:'vfl-stl',role:'radiogroup','aria-label':'Highlight style'});
 vfShow('hlstyle',HL_STYLES.concat([['random','Random','A different style for every sentence']]),function(o){return o[0];}).forEach(function(o){
  var b=h('button',{type:'button',class:'vfl-stb',role:'radio','aria-checked':String((VS.hlStyle||'marker')===o[0]),title:o[2],onclick:function(){
    VS.hlStyle=o[0];[].forEach.call(row.children,function(c){c.setAttribute('aria-checked','false');});b.setAttribute('aria-checked','true');
    change('hlstyle');if(sndSel('hl')==='auto')sndPreview('hl');}},h('b',null,o[1]),h('small',null,o[2]));vfEye(b,'hlstyle',o[0],HL_STYLES.map(function(x){return x[0];}).concat(['random']));
  row.append(b);});
 return h('div',null,h('div',{class:'vfl-lbl'},'Highlight style'),row,h('p',{class:'vc-note'},'Every style has its own sound. Choose it in the Sound studio: Match the style, one particular sound, or Random.'));
}

/* =====================================================================
   MASTER ADMIN CONTROL OF VOCAB FLOW.
   The signed-in master sees every option and can hide any theme, font, style, sound, animation, switch or whole section.
   Hidden options are not shown to anyone else. "Publish" turns the master's current settings into the default design of a
   new version (stored with the app's own admin data, so the existing "Download updated app" file carries it).
   Students get each new version's defaults once, and can still change everything that is left visible.
   ===================================================================== */
var VF_KEYS=['theme','fonts','sizes','ghost','snd','anim','hl','hlStyle','meanLayout','type','hold','trans','speed','sound','volume','keep','fsStart','landStart'];
var VF_REDRAW=null,VF_CSS=false;
function vfAdm(){return window.IQADM||null;}
function vfMaster(){try{var a=vfAdm();return !!(a&&a.isMaster&&a.isMaster());}catch(e){return false;}}
function vfCfg(){try{var a=vfAdm();var c=a&&a.vf?a.vf():null;return c&&typeof c==='object'?c:{};}catch(e){return {};}}
function vfSaveCfg(c){try{var a=vfAdm();if(a&&a.vfSave)a.vfSave(c);}catch(e){}}
function vfHid(kind,id){var o=(vfCfg().off||{})[kind];return !!(o&&o.indexOf(id)>=0);}
function vfOff(kind,id){return vfHid(kind,id)&&!vfMaster();}
function vfShow(kind,arr,idf){return arr.filter(function(x){return !vfOff(kind,idf(x));});}
function vfToggle(kind,id,sibs){
 var c=vfCfg(),off=c.off||{},l=(off[kind]||[]).slice(),i=l.indexOf(id);
 if(i>=0)l.splice(i,1);
 else{if(sibs&&sibs.filter(function(x){return x!==id&&l.indexOf(x)<0;}).length<1){toast('Keep at least one option visible');return false;}l.push(id);}
 off[kind]=l;c.off=off;vfSaveCfg(c);return true;}
function vfCss(){
 if(VF_CSS)return;VF_CSS=true;
 var st=document.createElement('style');
 st.textContent=':where(.vfl-eyeh){position:relative}.vfl-eye{position:absolute;top:3px;right:3px;z-index:6;font:700 9px/1 system-ui,sans-serif;letter-spacing:.04em;padding:3px 7px;border-radius:99px;background:#111A36;color:#fff;opacity:.9;cursor:pointer;text-transform:uppercase}.vfl-hid{outline:2px dashed #D0304B;outline-offset:-2px}.vfl-hid>*:not(.vfl-eye){opacity:.5}.vfl-hid>.vfl-eye{background:#D0304B}.vfl-adm{border:2px solid #111A36;border-radius:16px;padding:12px;margin:0 0 12px;background:var(--surface-2,#E9EDF7)}.vfl-adm b{font:700 .95rem/1.2 var(--f-ui,system-ui)}.vfl-adm p{margin:6px 0 0;font-size:.8rem;color:var(--ink-2,#47537A)}.vfl-admr{display:flex;flex-direction:column;gap:6px;margin-top:10px}';
 document.head.appendChild(st);}
function vfEye(el,kind,id,sibs,redraw){
 if(!vfMaster()||!el)return el;
 vfCss();
 var rd=redraw||VF_REDRAW,hid=vfHid(kind,id);
 el.classList.add('vfl-eyeh');if(hid)el.classList.add('vfl-hid');
 var b=h('span',{class:'vfl-eye',role:'button',tabindex:'0',title:hid?'Hidden from students. Tap to show it':'Shown to students. Tap to hide it'},hid?'Show':'Hide');
 function act(e){e.preventDefault();e.stopPropagation();if(vfToggle(kind,id,sibs)&&rd)rd();}
 b.addEventListener('click',act);
 b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')act(e);});
 el.append(b);return el;}
function vfFirst(kind,ids,cur){
 if(!vfHid(kind,cur))return cur;
 for(var i=0;i<ids.length;i++)if(!vfHid(kind,ids[i]))return ids[i];
 return cur;}
/* the master's own choices must never be ones that are hidden */
function vfFixVS(){
 VS.theme=vfFirst('theme',THEMES.map(function(x){return x.id;}),VS.theme);
 VS.hlStyle=vfFirst('hlstyle',HL_STYLES.map(function(x){return x[0];}).concat(['random']),VS.hlStyle||'marker');
 VS.snd=VS.snd||{};
 ['key','hl','motion'].forEach(function(c){VS.snd[c]=vfFirst('snd_'+c,SND_PACKS[c].map(function(o){return o[0];}),VS.snd[c]||SND_DEF[c]);});
 var fs=fontStack();
 [['word','word'],['en','sent'],['bn','bn'],['sent','sent']].forEach(function(p){
  var g=p[1],cur=VS.fonts[p[0]],ids=fs[g].map(function(f){return f.id;});
  if(vfHid('font',g+':'+cur)){for(var i=0;i<ids.length;i++)if(!vfHid('font',g+':'+ids[i])){VS.fonts[p[0]]=ids[i];break;}}});
 if(VS.anim&&Array.isArray(VS.anim.picks))VS.anim.picks=VS.anim.picks.filter(function(id){return !vfHid('anim',id);});}
function vfApplyDefaults(){
 var c=vfCfg();if(!c.ver||!c.def||(VS.avr|0)>=c.ver)return;
 VF_KEYS.forEach(function(k){if(c.def[k]!==undefined)VS[k]=JSON.parse(JSON.stringify(c.def[k]));});
 VS.avr=c.ver;try{vsSave();}catch(e){}}
function vfBake(){
 var a=vfAdm(),url=location.href.split('#')[0].split('?')[0];
 return fetch(url,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(src){
  var block='<scr'+'ipt type="application/json" id="adm-baked">'+a.bakeJSON().replace(/</g,'\\u003c')+'</scr'+'ipt>';
  var re=new RegExp('<scr'+'ipt type="application\\/json" id="adm-baked">[\\s\\S]*?<\\/scr'+'ipt>');
  if(re.test(src))src=src.replace(re,function(){return block;});
  else src=src.replace('<!'+'--ADM-CORE-->',function(){return block+'<!'+'--ADM-CORE-->';});
  var an=h('a',{href:URL.createObjectURL(new Blob([src],{type:'text/html'})),download:'index.html'});document.body.append(an);an.click();setTimeout(function(){an.remove();},800);});}
function vfPublish(redraw){
 var c=vfCfg();vfFixVS();
 var d={};VF_KEYS.forEach(function(k){if(VS[k]!==undefined)d[k]=JSON.parse(JSON.stringify(VS[k]));});
 c.ver=(c.ver||0)+1;c.def=d;c.at=Date.now();VS.avr=c.ver;vsSave();vfSaveCfg(c);
 vfBake().then(function(){toast('Version '+c.ver+' published. Upload the downloaded index.html to your site.');}).catch(function(){toast('Version '+c.ver+' saved here. Download the app file from Admin \u2192 Backup & publish.');});
 if(redraw)redraw();}
function vfAdminBar(redraw){
 vfCss();var c=vfCfg(),n=0,k;for(k in (c.off||{}))n+=(c.off[k]||[]).length;var ver=c.ver||0;
 return h('div',{class:'vfl-adm'},h('b',null,'Master admin \u00b7 Vocab Flow'),
  h('p',null,'You can see every option. Tap Hide on any theme, font, style, sound, animation, switch or section to remove it for students (only you still see it, marked as hidden). Choose the design you want below, then publish.'),
  h('p',null,'Published version: '+(ver?ver:'none yet')+' \u00b7 hidden options: '+n),
  h('div',{class:'vfl-admr'},
   h('button',{type:'button',class:'vfl-mini wide',onclick:function(){vfPublish(redraw);}},'Publish version '+(ver+1)+' \u2014 these settings become every student\u2019s default'),
   h('button',{type:'button',class:'vfl-mini wide',onclick:function(){var cc=vfCfg();cc.off={};vfSaveCfg(cc);if(redraw)redraw();}},'Show all hidden options')));}

/* =====================================================================
   VOCAB FLOW STYLES
   Three ways to show the words of a set:
     classic  the Vocab Flow as it always was (every customize option below applies)
     flow     "Word Flow": the pattern of the small V Flow button on a lesson card, repeated for every word:
              the word, then each of its examples, then each of its contexts, then the next word
     bar      "Review Bar": the Review bar's way of speaking: a hook, then English, Bangla, a sentence and a
              memory hook appear one by one, each with its own animation, on a neat geometric grid
   The choice is stored with the other Vocab Flow settings (VS.vstyle).
   ===================================================================== */
var VSTY=[
 {id:'classic',name:'Classic',tag:'Current look',desc:'The Vocab Flow you know: one word at a time. Every customize option below applies.',
  ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3.5" width="16" height="17" rx="3.5"/><path d="M8 9h8M8 13h8M8 16.5h4.5"/></svg>'},
 {id:'flow',name:'Word Flow',tag:'Like the card button',desc:'Follows the small V Flow button of a lesson card: each word, then its examples and contexts one after another, then the next word.',
  ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor"/></svg>'},
 {id:'bar',name:'Review Bar',tag:'One by one',desc:'Follows the Review bar: a hook, the meanings, a sentence and a memory hook appear one by one, each with its own animation, neatly arranged.',
  ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="7" width="19" height="10" rx="5"/><circle cx="8" cy="12" r="2" fill="currentColor"/><path d="M12.5 10.5h6M12.5 13.5h4"/></svg>'}];
function vstyleOf(){var v=VS&&VS.vstyle;return v==='flow'||v==='bar'?v:'classic';}
function makeStyleBox(onChange){
 var grid=h('div',{class:'vfl-styles',role:'radiogroup','aria-label':'Show style'}),note=h('p',{class:'vc-note vfl-stynote'});
 function paint(){
  var cur=vstyleOf();
  [].forEach.call(grid.children,function(b){var on=b.getAttribute('data-sty')===cur;b.classList.toggle('on',on);b.setAttribute('aria-checked',String(on));});
  var o=VSTY.filter(function(x){return x.id===cur;})[0];note.textContent=o?o.desc:'';}
 VSTY.forEach(function(o){
  grid.append(h('button',{type:'button',class:'vfl-sty',role:'radio','data-sty':o.id,'aria-checked':'false',onclick:function(){
    if(vstyleOf()===o.id)return;VS.vstyle=o.id;vsSave();paint();if(onChange)onChange(o.id);}},
   h('span',{class:'si',html:o.ico}),h('b',null,o.name),h('small',null,o.tag)));});
 paint();
 var el=h('section',{class:'vfl-stybox'},h('div',{class:'vfl-lbl',style:'margin-top:0'},'Show style'),grid,note);
 return {el:el,paint:paint};}
/* "Word Flow": one entry per word, built like the lesson card's V Flow button builds it (examples, then contexts) */
function wordEntriesSeq(w){
 var f=folder(),info={w:w.w,b:f&&f.id};
 var fake={querySelector:function(){return {__info:info};}};
 var r;try{r=wordEntries(w,fake);}catch(e){r=null;}
 return (r&&r[0])||w;}

/* ---------------- the Review Bar style ---------------- */
var RB_HOOKS=['remember the word','stay sharp','say it aloud','don’t let it slip away','meet the word','one to keep'];
function rbRel(w){var out=[];(w.o||[]).forEach(function(n){if(typeof n!=='string'||!/^Related Words:/i.test(n))return;var body=n.replace(/^Related Words:\s*/i,'');var re=/([A-Z][A-Za-z'’\-]+(?:\s[A-Z][A-Za-z'’\-]+)?)\s*\[([^\]]{1,60})\]/g,m;while((m=re.exec(body))&&out.length<4){var nm=m[1].trim();if(nm.length>2&&nm.toLowerCase()!==lc(w)&&!out.some(function(x){return x.n.toLowerCase()===nm.toLowerCase();}))out.push({n:nm,b:m[2].trim()});}});return out;}
function rbNote(w,re){var n=(w.o||[]).find(function(x){return typeof x==='string'&&re.test(x);});return n?String(n).replace(re,'').replace(/\s+/g,' ').trim():'';}
function rbClip(t,n){t=String(t||'');return t.length>n?t.slice(0,n-1)+'…':t;}
function rbToks(parent,text,cls){var out=[];String(text).split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){parent.append(document.createTextNode(' '));return;}var s=document.createElement('span');s.className='vfl-rbt'+(cls?' '+cls:'');s.textContent=t;parent.append(s);out.push(s);});return out;}
/* the six ways a line of words can arrive */
function rbTokIn(toks,kind,t0,step,dur){
 var E0='cubic-bezier(.2,.8,.2,1)',end=t0;
 toks.forEach(function(s,q){
  var a=t0+q*step,b=a+dur,f0,f1;
  kind=((kind%6)+6)%6;
  if(kind===0){f0={t:a,opacity:0,transform:'translateY(.55em) scale(.96)',filter:'blur(7px)',ease:E0};f1={t:b,opacity:1,transform:'translateY(0em) scale(1)',filter:'blur(0px)'};}
  else if(kind===1){f0={t:a,opacity:0,transform:'translateY(-.8em) scale(.9)',filter:'blur(5px)',ease:'cubic-bezier(.2,.9,.25,1.25)'};f1={t:b,opacity:1,transform:'translateY(0em) scale(1)',filter:'blur(0px)'};}
  else if(kind===2){f0={t:a,opacity:0,transform:'translateY(0em) scale(1.7)',filter:'blur(9px)',ease:E0};f1={t:b,opacity:1,transform:'translateY(0em) scale(1)',filter:'blur(0px)'};}
  else if(kind===3){f0={t:a,opacity:0,transform:'translateX(-1.1em) scale(1)',filter:'blur(4px)',ease:E0};f1={t:b,opacity:1,transform:'translateX(0em) scale(1)',filter:'blur(0px)'};}
  else if(kind===4){f0={t:a,opacity:0,transform:'perspective(500px) rotateX(-85deg) scale(1)',filter:'blur(0px)',ease:E0};f1={t:b,opacity:1,transform:'perspective(500px) rotateX(0deg) scale(1)',filter:'blur(0px)'};}
  else{f0={t:a,opacity:0,transform:'translateY(0em) scale(.4)',filter:'blur(0px)',ease:'cubic-bezier(.2,1.4,.4,1)'};f1={t:b,opacity:1,transform:'translateY(0em) scale(1)',filter:'blur(0px)'};}
  K(s,[f0,f1],'both');if(b>end)end=b;});
 return end;}

async function buildRB(i,tok){
 var L=ST.els.layer,card=ST.els.card,w=ST.list[i];
 var P=ST.prm||prmFromVS(),KP=P.keep||KEEP_ALL,F=P.fonts||fontCfg(),G=P.ghost||{ar:true,en:true,bn:true};
 teardownAnims();L.innerHTML='';
 card.querySelectorAll(':scope>.ghl').forEach(function(n){n.remove();});
 await loadFonts(F);
 if(!ST||tok!==ST.tok)return;
 var hue=hueOf(w),vi=(w.i|0);
 var TK=themeTokens(P.theme||'classic',vi,hue);
 var stageEl=card.closest('.vfl-stage');if(stageEl){applyTheme(stageEl,TK);stageEl.style.setProperty('--vt-wipe',TK.wipe);}
 card.style.background=tokBgCss(TK);card.style.setProperty('--h',TK.hue);
 ST.themeTok=TK;
 var lb=null,lt=null,ghosts=[];
 if(G.ar)ghosts.push(h('span',{class:'ghost ar','aria-hidden':'true'},'إقرأ'));
 if(G.en)ghosts.push(h('span',{class:'ghost','aria-hidden':'true'},lc(w)[0]||'?'));
 var bg=bnGhostLetter(w.b);if(G.bn&&bg)ghosts.push(h('span',{class:'ghost bn','aria-hidden':'true'},bg));
 if(ghosts.length){
  var topc=ghosts.map(function(g){var c=g.cloneNode(true);c.classList.add('gt');return c;});
  lb=h('div',{class:'ghl','aria-hidden':'true'},ghosts);lt=h('div',{class:'ghl gt','aria-hidden':'true'},topc);
  card.prepend(lb);card.append(lt);
 }
 var cs=getComputedStyle(card),brand=(cs.getPropertyValue('--brand')||'#0A6D9C').trim();
 var head=lc(w),pos=POS[w.t]||w.t||'',nWords=ST.list.length;
 var orb1=h('div',{class:'vfl-orb o1'}),orb2=h('div',{class:'vfl-orb o2'});
 orb1.style.setProperty('--oh',TK.orb1);orb2.style.setProperty('--oh',TK.orb2);
 [orb1,orb2].forEach(function(o){o.style.setProperty('--os',TK.orbS+'%');o.style.setProperty('--ol',TK.orbL+'%');});
 var wmEl=h('div',{class:'vfl-wm','aria-hidden':'true',html:WM_SVG});
 var darkBg=lumOf(TK.a)<.35;if(darkBg)wmEl.style.color='#FFFFFF';
 L.style.setProperty('--vfl-posz',String(F.zp||1));
 var HOLD=P.hold||1,sd=(P.seed|0)+0,rnd=rng(vi*7919+13+sd);
 var cg=h('div',{class:'vfl-rbg'});cg.style.setProperty('--oh',TK.hue);
 /* ---- the header: orb, kicker, hook, word, pronunciation, part of speech, progress dots ---- */
 var hd=h('div',{class:'vfl-rbh'});
 var orbEl=h('div',{class:'vfl-rbo','aria-hidden':'true'},h('i',{class:'o3'}),h('i',{class:'o1'}),h('i',{class:'o2'}));
 var kick=h('div',{class:'vfl-rbk','aria-hidden':'true'});
 var hookEl=h('div',{class:'vfl-rbhook'});
 var hookToks=rbToks(hookEl,RB_HOOKS[(vi+sd)%RB_HOOKS.length]);
 var wordEl=h('div',{class:'vfl-rbw'}),wi=h('span',{class:'vfl-rbwi'}),mkEl=h('span',{class:'vfl-rbmk','aria-hidden':'true'});
 wordEl.append(mkEl,wi);
 var wchars=splitInto(wi,head,'en');
 var pron=null,pchars=[],posEl=null,prow=null;
 if(w.p&&KP.pron){pron=h('div',{class:'pron vfl-rbpr'});pchars=splitInto(pron,'/ '+w.p+' /','en',stressCls);}
 if(KP.pos&&pos)posEl=h('span',{class:'pill brand vfl-spos'},pos);
 if(pron||posEl){prow=h('div',{class:'vfl-spr vfl-rbpp'});if(pron)prow.append(pron);if(posEl)prow.append(posEl);}
 var dotsEl=h('div',{class:'vfl-rbdots','aria-hidden':'true'});
 hd.append(orbEl,kick,hookEl,wordEl);if(prow)hd.append(prow);hd.append(dotsEl);
 /* ---- references (top middle) ---- */
 var refNames=KP.ref!==false?[folderName()+' · '+unitOf()+' '+((ST.setIdx||0)+1)].concat(refsOf(w).filter(function(n){return n!==folderName();})):[];
 var refEl=refNames.length?h('div',{class:'vfl-sr vfl-rbrf','aria-label':'Also in'},refNames.map(function(n,k){return k===0?h('span',{class:'pill brand vfl-rf'},n):h('span',{class:'pill good vfl-rf'},'✓ '+n);})):null;
 /* ---- the bars, one per line of the review: English, Bangla, a sentence, one memory aid ---- */
 var bars=[];
 function mkBar(key,label){var el=h('div',{class:'vfl-rbb vfl-rbb-'+key}),lab=h('span',{class:'vfl-rbl'},label),tx=h('div',{class:'vfl-rbx vfl-rbx-'+key});el.append(lab,tx);var b={key:key,el:el,lab:lab,tx:tx,fs:0,toks:[],label:label};bars.push(b);return b;}
 if(KP.en&&w.d){var bE=mkBar('en','English');bE.toks=rbToks(bE.tx,String(w.d).replace(/\s*;\s*/g,'; '));bE.len=String(w.d).length;}
 if(KP.bn&&w.b){var bB=mkBar('bn','বাংলা');bB.toks=rbToks(bB.tx,w.b);bB.len=String(w.b).length;}
 var EXo=(KP.ex!==false)?pickExample(w):null,bX=null;
 if(EXo){
  bX=mkBar('ex','In a sentence');bX.tx.classList.add('vfl-ex');bX.nodes=[];bX.glosses=[];bX.total=0;bX.caret=h('span',{class:'vfl-cur','aria-hidden':'true'});
  EXo.s.forEach(function(sg){
   var kind=sg[0],txt=String(sg[1]||'');if(!txt)return;
   var typed=document.createTextNode(''),un=h('span',{class:'vfl-un'},txt),n={typed:typed,un:un,full:txt,k:0,mark:null,start:bX.total,gloss:null};
   if(kind==='h'){var m=h('mark',{class:'pend'});m.append(typed,un);bX.tx.append(m);n.mark=m;}
   else if(kind==='g'){var gw=h('span',{class:'gw'});gw.append(typed,un);var g=h('span',{class:'g'},sg[2]||'');gw.append(g);bX.tx.append(gw);n.gloss=g;bX.glosses.push({g:g,n:n});}
   else{bX.tx.append(typed,un);}
   bX.total+=txt.length;bX.nodes.push(n);});
  bX.all=EXo.s.map(function(sg){return String(sg[1]||'');}).join('');bX.len=bX.all.length;
  if(!bX.nodes.length){bars.splice(bars.indexOf(bX),1);bX=null;}
 }
 var trick=rbNote(w,/^Memory Trick:\s*/i),rel=rbRel(w),fact=rbNote(w,/^Exam:\s*/i);
 if(trick){var bH=mkBar('hk','Memory hook');bH.toks=rbToks(bH.tx,rbClip(trick,230));bH.len=Math.min(230,trick.length);}
 else if(rel.length){var bR=mkBar('rel','Word family');rel.slice(0,3).forEach(function(r,q){if(q)bR.tx.append(document.createTextNode('  ·  '));bR.toks=bR.toks.concat(rbToks(bR.tx,r.n,'em'));bR.tx.append(document.createTextNode(' '));bR.toks=bR.toks.concat(rbToks(bR.tx,r.b.split(/[,،]/)[0].trim(),'bnw'));});bR.len=rel.slice(0,3).reduce(function(s,r){return s+r.n.length+r.b.length;},0);}
 else if(fact){var bN=mkBar('no','Exam note');bN.toks=rbToks(bN.tx,rbClip(fact,230));bN.len=Math.min(230,fact.length);}
 L.append(orb1,orb2);L.append(wmEl);
 cg.append(hd);bars.forEach(function(b){cg.append(b.el);});
 var divEl=h('div',{class:'vfl-rbdiv','aria-hidden':'true'});cg.append(divEl);
 if(refEl)cg.append(refEl);
 L.append(cg);
 /* ---- measure after layout and fonts ---- */
 L.style.setProperty('--px','16px');
 wi.style.fontSize='100px';
 await nextFrame();await fontsReady();
 if(!ST||tok!==ST.tok)return;
 ST.cw=L.clientWidth;ST.ch=L.clientHeight;
 var cw=ST.cw,ch=ST.ch;
 var wide=cw/ch>1.28&&cw>=520;
 var u=wide?Math.min(cw,ch*.92):Math.min(cw,ch*.64);
 var M=Math.round(clamp(u*.06,14,46));
 var Wc=wide?Math.min(cw-2*M,1120):Math.min(cw-2*M,560);
 var x0=Math.round((cw-Wc)/2);
 var gapC=wide?Math.round(Wc*.05):0;
 var Lw=wide?Math.round((Wc-gapC)*.42):Wc,Rw=wide?Wc-gapC-Lw:Wc;
 var xR=wide?x0+Lw+gapC:x0;
 var zw=F.zw||1,ze=F.ze||1,zb=F.zb||1,zs=F.zs||1;
 wi.style.fontSize='100px';var w100=textW(wi)||600;
 var fsW0=clamp(Math.min(u*.15*zw,120*zw,Lw*.96/(w100/100)),20,320);
 var D0=clamp(u*.085,28,66),fsK0=clamp(u*.026,9.5,15),fsH0=clamp(u*.04,12,30),fsP0=clamp(u*.04*zs,11,28)*(F.zpr||1);
 var fsL0=clamp(u*.026,9.5,14),pad=Math.round(clamp(u*.03,9,22)),gap=Math.round(clamp(u*.024,7,18)),rad=Math.round(clamp(u*.035,11,24)),secGap=Math.round(clamp(u*.045,12,34));
 bars.forEach(function(b){
  var base=b.key==='en'?clamp(u*.05*ze,13,40):b.key==='bn'?clamp(u*.056*zb,13,44):clamp(u*.047*zs,12,38)*(b.key==='ex'?1:.92);
  b.fs=base;});
 var topPad=Math.round(M*.7)+(refEl?(refEl.offsetHeight||22)+6:0),availH=ch-topPad-M;
 var geo=null;
 function place(k){
  var kh=Math.max(.72,k);
  /* header (flows by itself, centred) */
  hd.style.cssText='left:'+x0+'px;width:'+Lw+'px;top:0px';
  var D=Math.round(D0*kh);orbEl.style.width=orbEl.style.height=D+'px';orbEl.style.marginBottom=Math.round(D*.22)+'px';
  kick.style.fontSize=(fsK0*kh)+'px';kick.style.height=Math.ceil(fsK0*kh*1.25)+'px';kick.style.marginBottom=Math.round(fsH0*kh*.45)+'px';
  hookEl.style.fontSize=(fsH0*kh)+'px';
  var fsW=fsW0*kh;wi.style.fontSize=fsW+'px';wordEl.style.marginTop=Math.round(fsW*.08)+'px';
  if(pron)pron.style.fontSize=(fsP0*kh)+'px';
  if(prow)prow.style.marginTop=Math.round(fsW*.12+4)+'px';
  dotsEl.style.marginTop=Math.round(fsW*.22+6)+'px';
  var Hh=hd.offsetHeight;
  /* bars: same left edge, same width, same corner, same gap */
  var BH=0;
  bars.forEach(function(b,q){
   b.el.style.cssText='left:'+xR+'px;top:0px;width:'+Rw+'px;padding:'+pad+'px '+(pad+6)+'px '+pad+'px '+(pad+10)+'px;border-radius:'+rad+'px';
   b.lab.style.fontSize=Math.max(9,fsL0*Math.max(.85,k))+'px';
   b.tx.style.fontSize=(b.fs*k)+'px';
   b.h=b.el.offsetHeight;BH+=b.h+(q?gap:0);});
  var fit,yH,yB;
  if(wide){fit=Hh<=availH&&BH<=availH;yH=topPad+Math.round((availH-Hh)/2);yB=topPad+Math.round((availH-BH)/2);}
  else{var tot=Hh+(bars.length?secGap+BH:0);fit=tot<=availH;var y0=topPad+Math.round((availH-tot)/2);yH=y0;yB=y0+Hh+secGap;}
  return {fit:fit,Hh:Hh,BH:BH,yH:yH,yB:yB,k:k};}
 var k=1,res=place(1);
 while(!res.fit&&k>.46){k=Math.round((k-.04)*100)/100;res=place(k);}
 geo=res;
 hd.style.top=Math.max(0,geo.yH)+'px';
 var yy=Math.max(0,geo.yB);
 bars.forEach(function(b){b.el.style.top=yy+'px';b.y=yy;yy+=b.h+gap;});
 if(wide&&bars.length){var dh=Math.round(Math.max(geo.Hh,geo.BH)*.9);divEl.style.cssText='left:'+Math.round(x0+Lw+gapC/2-1)+'px;top:'+Math.round(topPad+(availH-dh)/2)+'px;height:'+dh+'px';}
 else divEl.style.display='none';
 if(refEl){refEl.style.cssText='left:0;right:0;top:'+Math.round(M*.5)+'px';}
 var orbR=Math.round(Math.max(cw,ch)*.5);
 [orb1,orb2].forEach(function(o){o.style.width=o.style.height=orbR+'px';});
 orb1.style.left=Math.round(cw*.62)+'px';orb1.style.top=Math.round(-orbR*.3)+'px';
 orb2.style.left=Math.round(-orbR*.35)+'px';orb2.style.top=Math.round(ch-orbR*.55)+'px';
 var wsz=Math.round(Math.min(cw,ch)*.74);wmEl.style.width=wmEl.style.height=wsz+'px';wmEl.style.left=Math.round((cw-wsz)/2)+'px';wmEl.style.top=Math.round((ch-wsz)/2)+'px';
 /* ====================== TIMELINE ====================== */
 var EASE='cubic-bezier(.2,.8,.2,1)',INOUT='cubic-bezier(.65,0,.2,1)';
 var EV=[],hlSpans=[];function E(t,kk,a){EV.push({t:t,k:kk,a:a||{}});}
 E(120,'whoosh',{dir:1,len:.7,vol:.035,up:1});
 [lb,lt].forEach(function(lay){if(!lay)return;
  lay.querySelectorAll('.ghost').forEach(function(g,q){K(g,[{t:150+q*500,opacity:0,transform:'translateY(40px) scale(.94)',ease:EASE},{t:1500+q*500,opacity:1,transform:'translateY(0px) scale(1)'}],'both');});});
 K(orb1,[{t:0,opacity:0,transform:'translate(0px,0px)',ease:'ease-out'},{t:900,opacity:.9,transform:'translate(0px,0px)',ease:'ease-in-out'},{t:9000,opacity:.9,transform:'translate('+(-cw*.12)+'px,'+(ch*.06)+'px)',ease:'ease-in-out'},{t:18000,opacity:.9,transform:'translate('+(cw*.05)+'px,'+(ch*.12)+'px)',ease:'linear'},{t:90000,opacity:.9,transform:'translate('+(-cw*.08)+'px,'+(ch*.02)+'px)'}],'both');
 K(orb2,[{t:0,opacity:0,transform:'translate(0px,0px)',ease:'ease-out'},{t:1200,opacity:.8,transform:'translate(0px,0px)',ease:'ease-in-out'},{t:10000,opacity:.8,transform:'translate('+(cw*.14)+'px,'+(-ch*.07)+'px)',ease:'ease-in-out'},{t:19000,opacity:.8,transform:'translate('+(-cw*.04)+'px,'+(-ch*.12)+'px)',ease:'linear'},{t:90000,opacity:.8,transform:'translate('+(cw*.06)+'px,'+(-ch*.03)+'px)'}],'both');
 K(wmEl,[{t:0,opacity:0,ease:'ease-out'},{t:900,opacity:darkBg?.085:.07}],'both');
 if(refEl)K(refEl,[{t:700,opacity:0,transform:'translateY(-6px)',ease:EASE},{t:1300,opacity:1,transform:'translateY(0px)'}],'both');
 /* the variety: each word picks its own mix, so neighbouring words never look alike */
 var vW=(vi+sd)%4,vH=(vi*3+sd+1)%6,CK=['rise','slideR','zoom','wipe','slideL','flip'],cOff=(vi*5+sd)%CK.length,tOff=(vi*7+sd*2)%6;
 var beatT=[],beatLab=[];
 /* beat 0: orb, hook, the word, pronunciation */
 var tb=380;beatT.push(tb);
 beatLab.push(KP.no!==false?('word '+(ST.off+i+1)+' of '+(ST.off+nWords)):'a word to keep');
 K(orbEl,[{t:tb-220,opacity:0,transform:'scale(.3) rotate(-90deg)',ease:'cubic-bezier(.2,1.3,.4,1)'},{t:tb+620,opacity:1,transform:'scale(1) rotate(0deg)'}],'both');
 E(tb,'swell');
 var hookEnd=rbTokIn(hookToks,vH,tb+260,70,640);
 var tw=tb+720,wEnd=tw;
 K(wordEl,[{t:tw-1,opacity:0},{t:tw,opacity:1}],'both');
 if(vW===0){wchars.forEach(function(c,q){var s=tw+q*70;K(c,[{t:s,opacity:0,transform:'translateY(.7em) scale(.8)',filter:'blur(6px)',ease:'cubic-bezier(.2,.9,.25,1.25)'},{t:s+720,opacity:1,transform:'translateY(0em) scale(1)',filter:'blur(0px)'}],'both');E(s+200,'pluck',{i:q});wEnd=Math.max(wEnd,s+720);});}
 else if(vW===1){wchars.forEach(function(c,q){var s=tw+q*55;K(c,[{t:s,opacity:0,transform:'perspective(500px) rotateX(-85deg)',filter:'blur(0px)',ease:EASE},{t:s+700,opacity:1,transform:'perspective(500px) rotateX(0deg)',filter:'blur(0px)'}],'both');E(s+160,'pluck',{i:q});wEnd=Math.max(wEnd,s+700);});}
 else if(vW===2){K(wi,[{t:tw,opacity:0,transform:'scale(2.2)',filter:'blur(14px)',ease:'cubic-bezier(.2,1.3,.4,1)'},{t:tw+900,opacity:1,transform:'scale(1)',filter:'blur(0px)'}],'both');E(tw,'swell');wEnd=tw+900;}
 else{K(wi,[{t:tw,clipPath:'inset(0% 50% 0% 50%)',transform:'scale(1.1)',ease:'cubic-bezier(.2,.9,.2,1)'},{t:tw+950,clipPath:'inset(-12% -6% -12% -6%)',transform:'scale(1)'}],'both');E(tw,'reveal',{dir:0});wEnd=tw+950;}
 if(P.hl!==false){
  K(mkEl,[{t:wEnd-250,opacity:1,transform:'scaleX(0)',ease:'cubic-bezier(.5,0,.2,1)'},{t:wEnd+520,opacity:1,transform:'scaleX(1)'}],'both');
  E(wEnd-250,'draw');
 }
 if(prow)K(prow,[{t:wEnd-150,opacity:0,transform:'translateY(8px)',ease:EASE},{t:wEnd+450,opacity:1,transform:'translateY(0px)'}],'both');
 var hdEnd=Math.max(hookEnd,wEnd+600);
 /* the bars, one after another, each with its own animation */
 var tPrev=hdEnd+Math.round(250*HOLD),lastEnd=hdEnd,totChars=0;
 bars.forEach(function(b,q){
  var ck=CK[(cOff+q*2)%CK.length],tk=(tOff+q*2+1)%6;
  b.ck=ck;b.tk=tk;
  var ts=tPrev,rw=Rw;
  beatT.push(ts);
  beatLab.push(b.key==='en'?head+' · english':b.key==='bn'?head+' · বাংলা':b.key==='ex'?head+' · in a sentence':b.key==='hk'?'memory hook':b.key==='rel'?'word family':'exam note');
  var f0,f1,dur=700;
  if(ck==='rise'){f0={t:ts,opacity:0,transform:'translateY(28px) scale(.98)',ease:EASE};f1={t:ts+dur,opacity:1,transform:'translateY(0px) scale(1)'};E(ts,'rise');}
  else if(ck==='slideR'){f0={t:ts,opacity:0,transform:'translateX('+Math.round(rw*.16)+'px) scale(1)',ease:'cubic-bezier(.16,1,.3,1)'};f1={t:ts+dur+100,opacity:1,transform:'translateX(0px) scale(1)'};E(ts,'slide',{dir:-1});}
  else if(ck==='slideL'){f0={t:ts,opacity:0,transform:'translateX('+(-Math.round(rw*.16))+'px) scale(1)',ease:'cubic-bezier(.16,1,.3,1)'};f1={t:ts+dur+100,opacity:1,transform:'translateX(0px) scale(1)'};E(ts,'slide',{dir:1});}
  else if(ck==='zoom'){f0={t:ts,opacity:0,transform:'translateY(0px) scale(.9)',ease:EASE};f1={t:ts+dur,opacity:1,transform:'translateY(0px) scale(1)'};E(ts,'pop');}
  else if(ck==='wipe'){f0={t:ts,opacity:1,clipPath:'inset(0% 100% 0% 0% round '+rad+'px)',ease:'cubic-bezier(.6,0,.2,1)'};f1={t:ts+dur+200,opacity:1,clipPath:'inset(0% 0% 0% 0% round '+rad+'px)'};E(ts,'reveal',{dir:-1});}
  else{f0={t:ts,opacity:0,transform:'perspective(700px) rotateX(-70deg) scale(1)',ease:EASE};f1={t:ts+dur+100,opacity:1,transform:'perspective(700px) rotateX(0deg) scale(1)'};E(ts,'whoosh',{dir:0,up:1,len:.4,vol:.04});}
  b.el.style.transformOrigin=ck==='flip'?'50% 0':'50% 50%';
  if(ck==='wipe'){K(b.el,[f0,f1],'both');}
  else{K(b.el,[f0,f1],'both');}
  K(b.lab,[{t:ts+200,opacity:0,transform:'translateY(-5px)',ease:EASE},{t:ts+650,opacity:1,transform:'translateY(0px)'}],'both');
  var tEnd,t1=ts+420;
  if(b.key==='ex'){
   var kinds=['words','fade','wipe','fade'],kind=kinds[(vi+sd+q)%kinds.length],T=[],tT0=t1+120;
   if(kind==='type'||kind==='words'){
    if(kind==='type'){T=humanTimes(b.all,rng(vi*104729+7+q));var acc=T.length?T[T.length-1]:1;var scl=Math.min(1,7000/Math.max(1,acc))/(P.type||1);for(var q1=0;q1<T.length;q1++)T[q1]=tT0+T[q1]*scl;}
    else{var wc=0,inw=false,wd=Math.max(45,Math.min(120,1500/Math.max(1,b.all.split(/\s+/).length)))/(P.type||1);for(var q2=0;q2<b.all.length;q2++){var sp=/\s/.test(b.all[q2]);if(!sp&&!inw){inw=true;wc++;}if(sp)inw=false;T.push(tT0+Math.max(0,wc-1)*wd);}}
    tEnd=T.length?T[T.length-1]:tT0;
    for(var qe=0;qe<T.length;qe++){var chE=b.all[qe];if(kind==='type'){E(T[qe],/\s/.test(chE)?'space':'key');}}
    b.glosses.forEach(function(g){var ti=T[g.n.start+g.n.full.length-1]||tT0;K(g.g,[{t:ti,opacity:0,transform:'scale(.6)',ease:'cubic-bezier(.2,1.4,.4,1)'},{t:ti+320,opacity:1,transform:'scale(1)'}],'both');});
    var lastC=-1,caret=b.caret,nodes=b.nodes,TT=T,tTy0=tT0,tTyE=tEnd;
    var tick=function(t){
     var lo=0,hi=TT.length;while(lo<hi){var mid=(lo+hi)>>1;if(TT[mid]<=t)lo=mid+1;else hi=mid;}
     var c=lo;
     if(c!==lastC){lastC=c;var left=c,last=null;
      for(var z=0;z<nodes.length;z++){var n=nodes[z],kk=Math.min(left,n.full.length);
       if(kk!==n.k){n.k=kk;n.typed.nodeValue=n.full.slice(0,kk);n.un.textContent=n.full.slice(kk);}
       if(n.mark)n.mark.classList.toggle('pend',kk===0);
       if(kk>0)last=n;left-=kk;}
      if(kind==='type'){var tn=last||nodes[0];if(tn.typed.parentNode)tn.typed.parentNode.insertBefore(caret,tn.un);}}
     if(kind==='type'){var typing=t>=tTy0-200&&t<=tTyE+250,blink=typing||(Math.floor(t/430)%2===0);
      caret.style.opacity=(t<tTy0-250||t>tTyE+1250)?0:(blink?1:0);}};
    ST.ticks.push(tick);
   }else{
    b.nodes.forEach(function(n){n.typed.nodeValue=n.full;n.un.textContent='';if(n.mark)n.mark.classList.remove('pend');});
    b.tx.style.transformOrigin='0 0';
    if(kind==='fade'){K(b.tx,[{t:t1,opacity:0,transform:'translateY(16px)',filter:'blur(8px)',ease:EASE},{t:t1+850,opacity:1,transform:'translateY(0px)',filter:'blur(0px)'}],'both');tEnd=t1+850;}
    else{K(b.tx,[{t:t1,clipPath:'inset(-10% 100% -10% -4%)',ease:'cubic-bezier(.6,0,.2,1)'},{t:t1+1200,clipPath:'inset(-10% -4% -10% -4%)'}],'both');tEnd=t1+1200;}
    b.glosses.forEach(function(g){K(g.g,[{t:tEnd-200,opacity:0,transform:'scale(.6)',ease:'cubic-bezier(.2,1.4,.4,1)'},{t:tEnd+250,opacity:1,transform:'scale(1)'}],'both');});
   }
   /* the sentence is finished: the highlighted word wakes up */
   if(P.hl!==false){b.nodes.forEach(function(n,z){if(!n.mark)return;
    K(n.mark,[{t:tEnd+240+z*160,color:'inherit',ease:'ease-out'},{t:tEnd+560+z*160,color:brand,ease:'ease-in-out'},{t:tEnd+1500+z*160,color:'inherit'}]);});
    E(tEnd+240,'draw');}
   lastEnd=Math.max(lastEnd,tEnd+700);
   tPrev=tEnd+Math.round(clamp(420+b.len*5,520,1200)*HOLD);
  }else{
   tEnd=rbTokIn(b.toks,b.tk,t1,clamp(1500/Math.max(1,b.toks.length),34,95),640);
   lastEnd=Math.max(lastEnd,tEnd);
   tPrev=tEnd+Math.round(clamp(420+b.len*14,600,1900)*HOLD);
  }
  totChars+=b.len||0;
 });
 var tHold=Math.round(clamp(1500+(w.d?String(w.d).length:0)*12+totChars*6,2200,6500)*HOLD);
 var tCe=Math.max(lastEnd,hdEnd)+tHold,exitD=850;ST.picT=Math.max(lastEnd,hdEnd)+200;
 /* the kicker and the dots follow the beats */
 beatT.forEach(function(tj,j){
  var b=h('b',null,h('i',{class:'d'}),beatLab[j]);kick.append(b);
  var tn=beatT[j+1];
  var fr=[{t:tj+100,opacity:0,letterSpacing:'.5em',filter:'blur(3px)',ease:EASE},{t:tj+750,opacity:1,letterSpacing:'.14em',filter:'blur(0px)'}];
  K(b,fr,'both');
  if(tn!=null)K(b,[{t:tn-120,opacity:1,filter:'blur(0px)',ease:'ease-in'},{t:tn+100,opacity:0,filter:'blur(3px)'}]);
  var dt=h('i');dotsEl.append(dt);
  var fr2=[{t:0,opacity:.32,width:'6px',ease:EASE},{t:Math.max(1,tj),opacity:.32,width:'6px',ease:EASE},{t:tj+320,opacity:1,width:'18px'}];
  if(tn!=null){fr2.push({t:tn,opacity:1,width:'18px',ease:EASE});fr2.push({t:tn+320,opacity:.62,width:'6px'});}
  K(dt,fr2,'both');
  E(tj+60,'tick');
  /* the orb answers every beat */
  K(orbEl.querySelector('.o2'),[{t:tj,transform:'scale(1)',ease:EASE},{t:tj+260,transform:'scale(1.32)',ease:'ease-in-out'},{t:tj+760,transform:'scale(1)'}]);
  K(orbEl.querySelector('.o3'),[{t:tj,transform:'scale(1)',opacity:1,ease:EASE},{t:tj+300,transform:'scale(1.35)',opacity:.7,ease:'ease-in-out'},{t:tj+900,transform:'scale(1)',opacity:1}]);
 });
 K(orbEl.querySelector('.o1'),[{t:0,transform:'rotate(0deg)',ease:'linear'},{t:tCe+exitD,transform:'rotate('+Math.round((tCe+exitD)/7000*360)+'deg)'}],'both');
 E(tCe,'exit',{kind:0,dir:0});
 K(cg,[{t:tCe,opacity:1,filter:'blur(0px)',transform:'translateY(0px)',ease:'cubic-bezier(.5,0,.9,.5)'},{t:tCe+exitD,opacity:0,filter:'blur(10px)',transform:'translateY(-22px)'}]);
 ST.dur=tCe+exitD+300;
 ST.itemT=[0];
 ST.marks={tCe:tCe};
 EV.sort(function(a,b){return a.t-b.t;});ST.sfxEv=EV;ST.hlSpans=hlSpans;ST.ticks.push(sfxMake(EV,hlSpans));
}

async function buildSingle(i,tok){
 var L=ST.els.layer,card=ST.els.card,w=ST.list[i];
 var P=ST.prm||prmFromVS(),KP=P.keep||KEEP_ALL,F=P.fonts||fontCfg(),G=P.ghost||{ar:true,en:true,bn:true};
 teardownAnims();L.innerHTML='';
 card.querySelectorAll(':scope>.ghl').forEach(function(n){n.remove();});
 await loadFonts(F);
 if(!ST||tok!==ST.tok)return;
 var hue=hueOf(w),vi=(w.i|0);
 var TK=themeTokens(P.theme||'classic',vi,hue);
 var stageEl=card.closest('.vfl-stage');if(stageEl){applyTheme(stageEl,TK);stageEl.style.setProperty('--vt-wipe',TK.wipe);}
 card.style.background=tokBgCss(TK);card.style.setProperty('--h',TK.hue);
 ST.themeTok=TK;
 var lb=null,lt=null,ghosts=[];
 if(G.ar)ghosts.push(h('span',{class:'ghost ar','aria-hidden':'true'},'\u0625\u0642\u0631\u0623'));
 if(G.en)ghosts.push(h('span',{class:'ghost','aria-hidden':'true'},lc(w)[0]||'?'));
 var bg=bnGhostLetter(w.b);if(G.bn&&bg)ghosts.push(h('span',{class:'ghost bn','aria-hidden':'true'},bg));
 if(ghosts.length){
  var topc=ghosts.map(function(g){var c=g.cloneNode(true);c.classList.add('gt');return c;});
  lb=h('div',{class:'ghl','aria-hidden':'true'},ghosts);lt=h('div',{class:'ghl gt','aria-hidden':'true'},topc);
  card.prepend(lb);card.append(lt);
 }
 var cs=getComputedStyle(card),brand=(cs.getPropertyValue('--brand')||'#0A6D9C').trim(),ink=(cs.getPropertyValue('--ink')||'#111A36').trim();
 var head=lc(w),pos=POS[w.t]||w.t||'';
 var orb1=h('div',{class:'vfl-orb o1'}),orb2=h('div',{class:'vfl-orb o2'});
 orb1.style.setProperty('--oh',TK.orb1);orb2.style.setProperty('--oh',TK.orb2);
 [orb1,orb2].forEach(function(o){o.style.setProperty('--os',TK.orbS+'%');o.style.setProperty('--ol',TK.orbL+'%');});
 var wmEl=h('div',{class:'vfl-wm','aria-hidden':'true',html:WM_SVG});
 var darkBg=lumOf(TK.a)<.35;if(darkBg)wmEl.style.color='#FFFFFF';
 L.style.setProperty('--vfl-posz',String(F.zp||1));
 var HOLD=P.hold||1,sd=(P.seed|0)+0;
 /* ---- the header: word, pronunciation, meanings ---- */
 var cg=h('div',{class:'vfl-cg'});
 var hd=h('div',{class:'vfl-sh'});
 var wi=h('div',{class:'vfl-wi'}),wordEl=h('div',{class:'vfl-word'},wi);
 var hl=h('span',{class:'vfl-hl'});wi.append(hl);
 var wchars=splitInto(wi,head,'en');
 var uline=h('span',{class:'vfl-ul'});wordEl.append(uline);
 var pron=null,pchars=[],prow=null,posEl=null;
 if(w.p&&KP.pron){pron=h('div',{class:'pron'});pchars=splitInto(pron,'/ '+w.p+' /','en',stressCls);}
 if(KP.pos&&pos)posEl=h('span',{class:'pill brand vfl-spos'},pos);
 if(pron||posEl){prow=h('div',{class:'vfl-spr'});if(pron)prow.append(pron);if(posEl)prow.append(posEl);}
 var enEl=(KP.en&&w.d)?h('div',{class:'vfl-en'},w.d):null,bnEl=(KP.bn&&w.b)?h('div',{class:'vfl-bn'},w.b):null;
 hd.append(wordEl);if(prow)hd.append(prow);if(enEl)hd.append(enEl);if(bnEl)hd.append(bnEl);
 /* references: smaller here, because the header moves up */
 var refNames=KP.ref!==false?[folderName()+' \u00b7 '+unitOf()+' '+((ST.setIdx||0)+1)].concat(refsOf(w).filter(function(n){return n!==folderName();})):[];
 var refEl=refNames.length?h('div',{class:'vfl-sr','aria-label':'Also in'},refNames.map(function(n,k){return k===0?h('span',{class:'pill brand vfl-rf'},n):h('span',{class:'pill good vfl-rf'},'\u2713 '+n);})):null;
 /* ---- the examples and contexts, and the notes ---- */
 var items=(KP.ex!==false?(w._items||[]):[]).filter(function(it){return it&&it.s&&it.s.length;});
 var noteTxt=(w._notes||[]).map(function(n){return String(n||'').trim();}).filter(Boolean);
 var noteEl=noteTxt.length?h('div',{class:'vfl-sn'},h('span',{class:'vfl-snl'},'Note'),h('div',{class:'vfl-snt'},noteTxt.join('  \u00b7  '))):null;
 var IT=items.map(function(it,k){
   var el=h('div',{class:'vfl-sx'}),chip=h('span',{class:'pill brand vfl-sxl'},it.label||('Example '+(k+1))),tx=h('div',{class:'vfl-ex vfl-sxt'}),nt=it.note?h('div',{class:'vfl-sxn'},String(it.note)):null;
   var nodes=[],glosses=[],totalCh=0,caret=h('span',{class:'vfl-cur','aria-hidden':'true'});
   it.s.forEach(function(sg){
     var kind=sg[0],txt=String(sg[1]||'');if(!txt)return;
     var typed=document.createTextNode(''),un=h('span',{class:'vfl-un'},txt),n={typed:typed,un:un,full:txt,k:0,mark:null,start:totalCh,gloss:null};
     if(kind==='h'){var m=h('mark',{class:'pend'});m.append(typed,un);tx.append(m);n.mark=m;}
     else if(kind==='g'){var gw=h('span',{class:'gw'});gw.append(typed,un);var g=h('span',{class:'g'},sg[2]||'');gw.append(g);tx.append(gw);n.gloss=g;glosses.push({g:g,n:n});}
     else{tx.append(typed,un);}
     totalCh+=txt.length;nodes.push(n);});
   el.append(chip,tx);if(nt)el.append(nt);
   return {el:el,chip:chip,tx:tx,nt:nt,nodes:nodes,glosses:glosses,caret:caret,total:totalCh,all:it.s.map(function(sg){return String(sg[1]||'');}).join('')};});
 var wipe=null;
 cg.append(hd);if(refEl)cg.append(refEl);IT.forEach(function(o){cg.append(o.el);});if(noteEl)cg.append(noteEl);
 L.append(orb1,orb2);if(wmEl)L.append(wmEl);L.append(cg);
 /* ---- measure after layout and fonts ---- */
 var cw=L.clientWidth,ch=L.clientHeight;
 var px=Math.round(clamp(Math.min(cw,ch*.64)*.062,16,30));
 L.style.setProperty('--px',px+'px');
 wi.style.fontSize='100px';
 await nextFrame();await fontsReady();
 if(!ST||tok!==ST.tok)return;
 ST.cw=L.clientWidth;ST.ch=L.clientHeight;cw=ST.cw;ch=ST.ch;
 var wide=cw/ch>1.3,low=wide&&ch<420,u=wide?Math.min(cw,ch*.9):Math.min(cw,ch*.64);
 if(low)u=Math.min(cw*.55,380);
 px=Math.round(clamp(u*.062,16,30));var inner=cw-2*px;
 L.style.setProperty('--px',px+'px');
 var zw=F.zw||1,ze=F.ze||1,zb=F.zb||1,zs=F.zs||1;
 hd.style.cssText='left:'+px+'px;width:'+inner+'px';
 wi.style.fontSize='100px';var w100=textW(wi)||600;
 var fsW=clamp(Math.min(u*.17*zw,66*zw,inner*.96/(w100/100)),20,300);
 wi.style.fontSize=fsW+'px';var wordW=textW(wi);
 uline.style.top=Math.round(fsW*.98)+'px';var ulw=Math.round(Math.max(36,wordW*.46));uline.style.width=ulw+'px';uline.style.left=Math.round((wordW-ulw)/2)+'px';
 var pronFs=clamp(u*.045*zs,11,30)*(F.zpr||1);if(pron)pron.style.fontSize=pronFs+'px';
 if(prow)prow.style.marginTop=Math.round(fsW*.1+4)+'px';
 var fsEn=clamp(u*.05*ze,12,60),fsBn=clamp(u*.06*zb,13,72);
 if(low){fsEn*=1.5;fsBn*=1.5;}
 if(enEl){enEl.style.fontSize=fsEn+'px';enEl.style.lineHeight='1.4';enEl.style.marginTop=Math.round(fsW*.16+6)+'px';}
 if(bnEl){bnEl.style.fontSize=fsBn+'px';bnEl.style.lineHeight='1.45';}
 if(refEl)refEl.style.top='10px';
 var topPad=Math.round(ch*.04)+(refEl?refEl.offsetHeight+4:0)+8;
 var Hh=hd.offsetHeight||1;
 var s1=Math.min(1,(ch*.8)/Hh);
 var hasItems=IT.length>0;
 var s2=Math.min(s1,low?.9:.72,(ch*(low?.5:.36))/Hh);
 var y2=topPad,y1=Math.max(topPad,Math.round((ch-Hh*s1)/2)-Math.round(ch*.02));
 if(!hasItems){s2=s1;y2=y1;}
 /* side by side: while the header moves up, the two meanings become two columns. The columns are planned and measured here,
    before anything moves, so they can never cross or touch each other and the header ends up shorter (more room for the examples). */
 var Hh2=Hh,sbsR=(function(){
  if(!hasItems||!enEl||!bnEl||P.meanLayout==='stack')return null;   /* "Stacked" keeps the previous look */
  var eB=null,bB=null,dB=null;
  try{
   var yc=enEl.offsetTop,gC=Math.max(14,Math.round(inner*.05)),tot=inner-gC;
   eB=enEl.cloneNode(true);bB=bnEl.cloneNode(true);dB=h('div',{class:'vfl-cdiv','aria-hidden':'true'});
   [eB,bB].forEach(function(n){n.setAttribute('aria-hidden','true');n.style.position='absolute';n.style.margin='0';n.style.top=yc+'px';n.style.left='0px';n.style.opacity='0';n.style.textAlign='center';});
   hd.append(eB,bB,dB);
   var pick=null,kk;
   for(kk=1;kk>=.58;kk-=.07){
    eB.style.fontSize=(fsEn*kk)+'px';bB.style.fontSize=(fsBn*kk)+'px';
    eB.style.whiteSpace='nowrap';bB.style.whiteSpace='nowrap';eB.style.width='auto';bB.style.width='auto';
    var wE=eB.offsetWidth,wB=bB.offsetWidth,cand=null;
    eB.style.whiteSpace='normal';bB.style.whiteSpace='normal';
    if(wE+wB<=tot){
     eB.style.width=(wE+2)+'px';bB.style.width=(wB+2)+'px';
     cand={cE:wE+2,cB:wB+2,hE:eB.offsetHeight,hB:bB.offsetHeight,bad:0};
    }else{
     var nat=wE/Math.max(1,wE+wB),bestS=1e9,r;
     for(r=.3;r<=.7001;r+=.02){
      var cE=tot*r,cB=tot-cE;eB.style.width=cE+'px';bB.style.width=cB+'px';
      var hE=eB.offsetHeight,hB=bB.offsetHeight,bad=(eB.scrollWidth>eB.clientWidth+1||bB.scrollWidth>bB.clientWidth+1)?1:0;
      var scr=Math.max(hE,hB)+bad*9999+Math.abs(r-nat)*8;
      if(scr<bestS){bestS=scr;cand={cE:cE,cB:cB,hE:hE,hB:hB,bad:bad};}
     }
    }
    cand.k=kk;pick=cand;
    if(!pick.bad&&(yc+Math.max(pick.hE,pick.hB))*Math.min(s1,.82)<=ch*.34)break;
   }
   if(pick&&!pick.bad){
    eB.style.fontSize=(fsEn*pick.k)+'px';bB.style.fontSize=(fsBn*pick.k)+'px';eB.style.width=pick.cE+'px';bB.style.width=pick.cB+'px';
    var Hc=Math.max(pick.hE,pick.hB),used=pick.cE+gC+pick.cB,x0=Math.round((inner-used)/2);
    eB.style.left=x0+'px';bB.style.left=Math.round(x0+pick.cE+gC)+'px';
    eB.style.top=Math.round(yc+(Hc-pick.hE)/2)+'px';bB.style.top=Math.round(yc+(Hc-pick.hB)/2)+'px';
    dB.style.cssText='position:absolute;opacity:0;pointer-events:none;width:2px;border-radius:2px;background:var(--brand-line);left:'+Math.round(x0+pick.cE+gC/2-1)+'px;top:'+Math.round(yc+Hc*.1)+'px;height:'+Math.round(Hc*.8)+'px';
    var Hb=yc+Hc,sB=Math.min(s1,low?.9:.72,(ch*(low?.5:.36))/Hb);
    if(sB>=s2*.9)return {e:eB,b:bB,d:dB,Hb:Hb,s:sB};   /* the two columns are used whenever they fit without making the text smaller */
   }
  }catch(err){}
  [eB,bB,dB].forEach(function(n){try{if(n&&n.parentNode)n.parentNode.removeChild(n);}catch(e2){}});
  return null;
 })();
 if(sbsR){Hh2=sbsR.Hb;s2=sbsR.s;}

 var bottomPad=Math.round(ch*.045)+8;
 /* the note strip sits at the bottom */
 var fsN=clamp(u*.036*zs,10,38),Hn=0;
 if(noteEl){noteEl.style.cssText='left:'+px+'px;width:'+inner+'px;bottom:'+bottomPad+'px';noteEl.querySelector('.vfl-snt').style.fontSize=fsN+'px';
   var kN=1;while(noteEl.offsetHeight>ch*.16&&kN>.6){kN-=.08;noteEl.querySelector('.vfl-snt').style.fontSize=(fsN*kN)+'px';}
   Hn=noteEl.offsetHeight+10;}
 var fsEx=clamp(u*.047*zs,11,64),ay=0,ah=0,aw=inner,minK=1;
 function fitItems(){
   ay=Math.round(y2+Hh2*s2+Math.max(8,ch*.02));ah=ch-ay-bottomPad-Hn;minK=1;
   IT.forEach(function(o){
     o.el.style.cssText='left:'+px+'px;top:'+ay+'px;width:'+aw+'px';
     o.tx.style.fontSize=fsEx+'px';o.tx.style.lineHeight='1.95';
     if(o.nt)o.nt.style.fontSize=Math.max(10,fsEx*.62)+'px';
     var k=1,hh=o.el.offsetHeight;   /* layout height: not changed by any animation that is still running */
     while(hh>ah&&k>.22){k-=.06;o.tx.style.fontSize=(fsEx*k)+'px';if(o.nt)o.nt.style.fontSize=Math.max(9,fsEx*k*.62)+'px';hh=o.el.offsetHeight;}
     o.fs=fsEx*k;if(k<minK)minK=k;
     /* the whole example is kept at the middle of the screen, and always inside the free space under the header */
     o.el.style.top=Math.round(Math.min(Math.max(ay,(ch-hh)/2),ay+Math.max(0,ah-hh)))+'px';});}
 fitItems();
 /* when the examples have to shrink a lot (a note strip, a long context) the word and meanings shrink a little too, so every size stays readable */
 while(IT.length&&minK<.86&&s2>.5){s2=Math.max(.5,s2-.05);fitItems();}
 var orbR=Math.round(Math.max(cw,ch)*.5);
 [orb1,orb2].forEach(function(o){o.style.width=o.style.height=orbR+'px';});
 orb1.style.left=Math.round(cw*.62)+'px';orb1.style.top=Math.round(-orbR*.3)+'px';
 orb2.style.left=Math.round(-orbR*.35)+'px';orb2.style.top=Math.round(ch-orbR*.55)+'px';
 if(wmEl){var ws=Math.round(Math.min(cw,ch)*.74);wmEl.style.width=wmEl.style.height=ws+'px';wmEl.style.left=Math.round((cw-ws)/2)+'px';wmEl.style.top=Math.round((ch-ws)/2)+'px';}
 /* straight highlighter bars for every line of every item (measured while the item is still in its plain layout) */
 var lr=L.getBoundingClientRect();
 IT.forEach(function(o){
   o.bars=[];o.lines=[];
   if(P.hl===false)return;
   var er=o.tx.getBoundingClientRect();
   o.nodes.forEach(function(n){if(!n.un.firstChild)return;runsOfText(n.un.firstChild,er).forEach(function(r){
     var ln=o.lines.filter(function(l){return Math.abs(l.y-r.y)<=3;})[0];
     if(ln){ln.x0=Math.min(ln.x0,r.x);ln.x1=Math.max(ln.x1,r.r);}else o.lines.push({y:r.y,h:r.h,x0:r.x,x1:r.r});});});
   o.lines.sort(function(a,b){return a.y-b.y;});
   var hcol=hex2rgba(TK.mark,.62);
   var hsS=hlResolve(P,vi,IT.indexOf(o)+1+sd);o.hx=null;
    if(hsS==='marker'){o.lines.forEach(function(l){var b=h('div',{class:'vfl-hlbar'});b.style.cssText='left:'+Math.round(l.x0-5)+'px;top:'+Math.round(l.y+l.h*.04)+'px;width:'+Math.round(l.x1-l.x0+10)+'px;height:'+Math.round(l.h*.92)+'px;background:'+hcol;o.tx.appendChild(b);o.bars.push(b);});}
    else o.hx=hlStyleMake(o.tx,o.lines,TK,hsS,vi*131+IT.indexOf(o)*17+sd);
 });
 /* ====================== TIMELINE ====================== */
 var EASE='cubic-bezier(.2,.8,.2,1)',INOUT='cubic-bezier(.65,0,.2,1)';
 var EV=[],hlSpans=[];function E(t,k,a){EV.push({t:t,k:k,a:a||{}});}
 var rnd=rng(vi*7919+13);
 var vIn=(vi+sd)%4,vEm=(vi*5+1+sd*3)%3;
 var AS=animFor(i,vi,P);
 E(150,'whoosh',{dir:1,len:.7,vol:.035,up:1});
 [lb,lt].forEach(function(lay){if(!lay)return;
   lay.querySelectorAll('.ghost').forEach(function(g,k){K(g,[{t:150+k*500,opacity:0,transform:'translateY(40px) scale(.94)',ease:EASE},{t:1500+k*500,opacity:1,transform:'translateY(0px) scale(1)'}],'both');});});
 K(orb1,[{t:0,opacity:0,transform:'translate(0px,0px)',ease:'ease-out'},{t:900,opacity:.9,transform:'translate(0px,0px)',ease:'ease-in-out'},{t:9000,opacity:.9,transform:'translate('+(-cw*.12)+'px,'+(ch*.06)+'px)',ease:'ease-in-out'},{t:18000,opacity:.9,transform:'translate('+(cw*.05)+'px,'+(ch*.12)+'px)',ease:'linear'},{t:90000,opacity:.9,transform:'translate('+(-cw*.08)+'px,'+(ch*.02)+'px)'}],'both');
 K(orb2,[{t:0,opacity:0,transform:'translate(0px,0px)',ease:'ease-out'},{t:1200,opacity:.8,transform:'translate(0px,0px)',ease:'ease-in-out'},{t:10000,opacity:.8,transform:'translate('+(cw*.14)+'px,'+(-ch*.07)+'px)',ease:'ease-in-out'},{t:19000,opacity:.8,transform:'translate('+(-cw*.04)+'px,'+(-ch*.12)+'px)',ease:'linear'},{t:90000,opacity:.8,transform:'translate('+(cw*.06)+'px,'+(-ch*.03)+'px)'}],'both');
 if(wmEl)K(wmEl,[{t:0,opacity:0,ease:'ease-out'},{t:900,opacity:darkBg?.085:.07}],'both');
 if(refEl)K(refEl,[{t:700,opacity:0,transform:'translateY(-6px)',ease:EASE},{t:1300,opacity:1,transform:'translateY(0px)'}],'both');
 /* the word: four entrances, or one of the Animation studio styles */
 K(wordEl,[{t:500,opacity:0},{t:540,opacity:1}],'both');
 var Y0=fsW*1.7;
 if(!AS){
  if(vIn===0)wchars.forEach(function(c,k){var s=620+k*60;K(c,[{t:s,opacity:0,transform:'translateY(54px) scale(.8)',filter:'blur(8px)',ease:'cubic-bezier(.16,1,.3,1)'},{t:s+700,opacity:1,transform:'translateY(0px) scale(1)',filter:'blur(0px)'}],'both');});
  else if(vIn===1)K(wi,[{t:600,opacity:0,transform:'scale(2.4)',filter:'blur(14px)',ease:'cubic-bezier(.2,1.3,.4,1)'},{t:1400,opacity:1,transform:'scale(1)',filter:'blur(0px)'}],'both');
  else if(vIn===2)K(wordEl,[{t:600,transform:'translateY('+(-Y0)+'px)',ease:'cubic-bezier(.55,0,.9,.4)'},{t:1050,transform:'translateY(10px)',ease:'cubic-bezier(.2,.7,.3,1)'},{t:1250,transform:'translateY(-5px)',ease:'ease-in-out'},{t:1450,transform:'translateY(0px)'}],'both');
  else K(wi,[{t:600,clipPath:'inset(0% 50% 0% 50%)',transform:'scale(1.12)',ease:'cubic-bezier(.2,.9,.2,1)'},{t:1500,clipPath:'inset(-12% -6% -12% -6%)',transform:'scale(1)'}],'both');
  if(vIn===0)for(var q=0;q<wchars.length;q++)E(650+q*60+250,'pluck',{i:q});else if(vIn===2){E(600,'whoosh',{dir:0,len:.4,vol:.045});E(1050,'drop');}else E(600,'swell');
 }
 var ANC=AS?{add:K,wi:wi,wordEl:wordEl,chars:wchars,fs:fsW,cw:cw,ch:ch,ink:anInk(ink),brand:anBrand(brand),hl:hl,rnd:rnd,E:E,grp:cg,t0:0,D:850}:null;
 if(AS){AS.i(ANC);if(!AS.q)E(600,'swell');}
 K(uline,[{t:1900,opacity:0,transform:'scaleX(0)',ease:EASE},{t:1910,opacity:1,transform:'scaleX(0)',ease:EASE},{t:2500,opacity:1,transform:'scaleX(1)'}],'both');
 if(vEm===0)K(hl,[{t:1700,opacity:1,transform:'scaleX(0)',ease:'cubic-bezier(.5,0,.2,1)'},{t:2300,opacity:1,transform:'scaleX(1)'},{t:3600,opacity:.0,transform:'scaleX(1)'}]);
 else if(vEm===1){K(wi,[{t:1700,textShadow:'0 0 0px '+brand+'00',ease:'ease-out'},{t:2200,textShadow:'0 0 26px '+brand,ease:'ease-in'},{t:2800,textShadow:'0 0 0px '+brand+'00'}]);K(wi,[{t:1700,color:ink,ease:'ease-out'},{t:2200,color:brand,ease:'ease-in'},{t:2800,color:ink}]);}
 else K(wi,[{t:1700,transform:'scale(1)',ease:'cubic-bezier(.2,.9,.3,1)'},{t:2050,transform:'scale(1.12)',ease:'cubic-bezier(.4,0,.2,1)'},{t:2450,transform:'scale(.98)',ease:'ease-out'},{t:2700,transform:'scale(1)'}]);
 if(AS)anEm(AS.e,ANC);
 E(1900,'draw');E(2000,'pop');
 if(prow)K(prow,[{t:1700,opacity:0,transform:'translateY(8px)',ease:EASE},{t:2300,opacity:1,transform:'translateY(0px)'}],'both');
 if(enEl)K(enEl,[{t:2800,opacity:0,transform:'translateY(14px)',clipPath:'inset(-8px 100% -8px -8px)',ease:EASE},{t:3600,opacity:1,transform:'translateY(0px)',clipPath:'inset(-8px -8px -8px -8px)'}],'both');
 if(bnEl)K(bnEl,[{t:3700,opacity:0,transform:'translateY(26px)',ease:EASE},{t:4400,opacity:1,transform:'translateY(0px)'}],'both');
 E(2800,'reveal',{dir:-1});E(3700,'rise');
 var enl=(KP.en?(w.d||'').length:0)+(KP.bn?(w.b||'').length:0);
 var tMv0=4400+clamp(900+enl*12,1300,2800)*HOLD,tMv1=tMv0+1400;ST.picT=Math.max(3800,tMv0-500);
 if(hasItems){
   K(hd,[{t:0,transform:'translate(0px,'+y1+'px) scale('+s1+')',ease:INOUT},{t:tMv0,transform:'translate(0px,'+y1+'px) scale('+s1+')',ease:INOUT},{t:tMv1,transform:'translate(0px,'+y2+'px) scale('+s2+')'}],'both');
   E(tMv0,'whoosh',{dir:0,up:1,len:.55,vol:.05});E(tMv1,'land');
 if(sbsR){var EOS='cubic-bezier(.2,.8,.2,1)';   /* the stacked meanings part to the sides while the two columns come in */
  K(enEl,[{t:tMv0,opacity:1,transform:'translateX(0px)',ease:'ease-in'},{t:tMv0+380,opacity:0,transform:'translateX(-26px)'}]);
  K(bnEl,[{t:tMv0,opacity:1,transform:'translateX(0px)',ease:'ease-in'},{t:tMv0+380,opacity:0,transform:'translateX(26px)'}]);
  K(sbsR.e,[{t:tMv0+300,opacity:0,transform:'translateX(22px)',ease:EOS},{t:tMv0+1000,opacity:1,transform:'translateX(0px)'}],'both');
  K(sbsR.b,[{t:tMv0+400,opacity:0,transform:'translateX(-22px)',ease:EOS},{t:tMv0+1100,opacity:1,transform:'translateX(0px)'}],'both');
  K(sbsR.d,[{t:tMv0+700,opacity:0,transform:'scaleY(0)',ease:EOS},{t:tMv0+1250,opacity:1,transform:'scaleY(1)'}],'both');}

 }else K(hd,[{t:0,transform:'translate(0px,'+y1+'px) scale('+s1+')'},{t:1,transform:'translate(0px,'+y1+'px) scale('+s1+')'}],'both');
 hd.style.transformOrigin='50% 0';
 var tA=hasItems?tMv1+250:tMv0;
 if(noteEl)K(noteEl,[{t:tA,opacity:0,transform:'translateY(10px)',ease:EASE},{t:tA+650,opacity:1,transform:'translateY(0px)'}],'both');
 /* ---- the items, one after another ---- */
 var KINDS=['fade','words','slide','wipe','zoom','fade'],itemT=[0],ts=tA+(hasItems?300:0),lastEnd=tA;
 IT.forEach(function(o,k){
   var kind=KINDS[(vi+k*5+sd)%KINDS.length],tEnd,tType0=ts+300,T=[],isLast=k===IT.length-1;
   itemT.push(ts);
   K(o.el,[{t:ts,opacity:0},{t:ts+10,opacity:1}],'both');
   K(o.chip,[{t:ts,opacity:0,transform:'translateY(-6px)',ease:EASE},{t:ts+450,opacity:1,transform:'translateY(0px)'}],'both');
   E(ts,'slide',{dir:k%2?1:-1});
   if(kind==='type'||kind==='words'){
     var allT=o.all;
     if(kind==='type'){T=humanTimes(allT,rng(vi*104729+7+k));var acc=T.length?T[T.length-1]:1;var scl=Math.min(1,9000/Math.max(1,acc))/(P.type||1);
       for(var q1=0;q1<T.length;q1++)T[q1]=tType0+T[q1]*scl;}
     else{var wcount=0,inw=false,wd=Math.max(45,Math.min(120,1500/Math.max(1,(allT.split(/\s+/).length))))/(P.type||1);
       for(var q2=0;q2<allT.length;q2++){var sp=/\s/.test(allT[q2]);if(!sp&&!inw){inw=true;wcount++;}if(sp)inw=false;T.push(tType0+Math.max(0,wcount-1)*wd);}}
     tEnd=T.length?T[T.length-1]:tType0;
     for(var qe=0;qe<T.length;qe++){var chE=allT[qe];if(kind==='type'){E(T[qe],/\s/.test(chE)?'space':'key');}}
     o.glosses.forEach(function(g){var ti=T[g.n.start+g.n.full.length-1]||tType0;K(g.g,[{t:ti,opacity:0,transform:'scale(.6)',ease:'cubic-bezier(.2,1.4,.4,1)'},{t:ti+320,opacity:1,transform:'scale(1)'}],'both');});
     var lastC=-1,caret=o.caret,tExLoc=0;
     o._tick=function(t,tEx2){
       var lo=0,hi=T.length;while(lo<hi){var mid=(lo+hi)>>1;if(T[mid]<=t)lo=mid+1;else hi=mid;}
       var c=lo;
       if(c!==lastC){lastC=c;var left=c,last=null;
         for(var z=0;z<o.nodes.length;z++){var n=o.nodes[z],kk=Math.min(left,n.full.length);
           if(kk!==n.k){n.k=kk;n.typed.nodeValue=n.full.slice(0,kk);n.un.textContent=n.full.slice(kk);}
           if(n.mark)n.mark.classList.toggle('pend',kk===0);
           if(kk>0)last=n;left-=kk;}
         if(kind==='type'){var tn=last||o.nodes[0];if(tn.typed.parentNode)tn.typed.parentNode.insertBefore(caret,tn.un);}}
       if(kind==='type'){var typing=t>=tType0-200&&t<=tEnd+250,blink=typing||(Math.floor(t/430)%2===0);
         caret.style.opacity=(t<tType0-250||t>tEnd+1250||t>=tEx2-50)?0:(blink?1:0);}};
   }else{
     /* the text is shown whole and the container performs */
     o.nodes.forEach(function(n){n.typed.nodeValue=n.full;n.un.textContent='';if(n.mark)n.mark.classList.remove('pend');});
     o.tx.style.transformOrigin='0 0';
     if(kind==='fade'){K(o.tx,[{t:ts+250,opacity:0,transform:'translateY(18px)',filter:'blur(8px)',ease:EASE},{t:ts+950,opacity:1,transform:'translateY(0px)',filter:'blur(0px)'}],'both');tEnd=ts+950;}
     else if(kind==='slide'){var dir=k%2?1:-1;K(o.tx,[{t:ts+250,opacity:0,transform:'translateX('+(dir*aw*.4)+'px)',ease:'cubic-bezier(.16,1,.3,1)'},{t:ts+1100,opacity:1,transform:'translateX(0px)'}],'both');tEnd=ts+1100;}
     else if(kind==='wipe'){K(o.tx,[{t:ts+250,clipPath:'inset(-10% 100% -10% -4%)',ease:'cubic-bezier(.6,0,.2,1)'},{t:ts+1300,clipPath:'inset(-10% -4% -10% -4%)'}],'both');tEnd=ts+1300;}
     else{K(o.tx,[{t:ts+250,opacity:0,transform:'scale(.92)',filter:'blur(10px)',ease:EASE},{t:ts+1000,opacity:1,transform:'scale(1)',filter:'blur(0px)'}],'both');tEnd=ts+1000;}
     o.glosses.forEach(function(g){K(g.g,[{t:tEnd-200,opacity:0,transform:'scale(.6)',ease:'cubic-bezier(.2,1.4,.4,1)'},{t:tEnd+250,opacity:1,transform:'scale(1)'}],'both');});
   }
   if(o.nt)K(o.nt,[{t:tEnd+150,opacity:0,transform:'translateY(6px)',ease:EASE},{t:tEnd+650,opacity:1,transform:'translateY(0px)'}],'both');
   /* the highlighter: one marker moving at a steady pace over the lines */
   var tHl0=tEnd+420,tHl1=tEnd;
   if(o.hx){var rrx=o.hx.run(tHl0,Math.max(.07,o.fs*.0075));rrx.spans.forEach(function(sp0){hlSpans.push(sp0);});tHl1=rrx.end;}
    else if(o.bars.length){var ct=tHl0,sn1=hlSndId('marker'),v=Math.max(.07,o.fs*.0075);
     o.bars.forEach(function(b,kb){var ln=o.lines[kb],d=Math.max(160,(ln.x1-ln.x0)/v);
       K(b,[{t:ct,opacity:0,transform:'scaleX(0)',ease:'linear'},{t:ct+1,opacity:1,transform:'scaleX(0)',ease:'linear'},{t:ct+d,opacity:1,transform:'scaleX(1)'}],'both');
       hlSpans.push({t0:ct,t1:ct+d,st:'marker',sn:sn1});ct+=d+(kb<o.bars.length-1?220:0);});
     tHl1=ct;}
   var tEx=Math.max(tEnd+1000*HOLD,tHl1+(o.bars.length||o.hx?800*HOLD:0))+clamp(o.total*9,0,1600)*HOLD;
   if(o._tick){var tk=o._tick,tx2=tEx;ST.ticks.push(function(t){tk(t,tx2);});}
   if(!isLast){K(o.el,[{t:tEx,opacity:1,transform:'translateY(0px)',filter:'blur(0px)',ease:'ease-in'},{t:tEx+500,opacity:0,transform:'translateY(-14px)',filter:'blur(6px)'}]);ts=tEx+520;lastEnd=tEx+500;}
   else lastEnd=tEx;
 });
 if(!hasItems)lastEnd=tMv0+(noteEl?1600:800)*HOLD;
 else if(noteEl)lastEnd=Math.max(lastEnd,tA+1800*HOLD);
 var tCe=lastEnd,exitD=850;
 E(tCe,'exit',{kind:AS?(AS.s||0):0,dir:0});
 if(AS){ANC.t0=tCe;ANC.D=exitD;anOut(AS.o,ANC);}
 else K(cg,[{t:tCe,opacity:1,filter:'blur(0px)',transform:'translateY(0px)',ease:'cubic-bezier(.5,0,.9,.5)'},{t:tCe+exitD,opacity:0,filter:'blur(10px)',transform:'translateY(-22px)'}]);
 ST.dur=tCe+exitD+300;
 ST.itemT=itemT;
 ST.marks={tMv0:tMv0,tA:tA,tCe:tCe};
 EV.sort(function(a,b){return a.t-b.t;});ST.sfxEv=EV;ST.hlSpans=hlSpans;ST.ticks.push(sfxMake(EV,hlSpans));
}

/* =====================================================================
   VIDEO EXPORT - part 1: the renderer
   The slideshow's layout is measured once per word (positions, fonts, colours), and the SAME timeline
   (ST.reg: every keyframe the live show uses) is evaluated frame by frame and drawn onto a canvas.
   ===================================================================== */
var PC={};   /* parse caches */
function parseColor(s){
 s=String(s==null?'':s).trim();if(PC[s])return PC[s];var m,r;
 if((m=s.match(/^#([0-9a-f]{3,8})$/i))){var x=m[1];if(x.length<=4)x=x.replace(/./g,'$&$&');r=[parseInt(x.slice(0,2),16),parseInt(x.slice(2,4),16),parseInt(x.slice(4,6),16),x.length>=8?parseInt(x.slice(6,8),16)/255:1];}
 else if((m=s.match(/^rgba?\(([^)]+)\)/))){var p=m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat);r=[p[0],p[1],p[2],p.length>3?p[3]:1];}
 else if((m=s.match(/^color\(srgb\s+([^)]+)\)/))){var q=m[1].split(/[ \/]+/).filter(Boolean).map(parseFloat);r=[q[0]*255,q[1]*255,q[2]*255,q.length>3?q[3]:1];}
 else if(s==='transparent')r=[0,0,0,0];
 else r=[0,0,0,1];
 return PC[s]=r;}
function rgba(c,a){return 'rgba('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+','+Math.max(0,Math.min(1,c[3]*(a==null?1:a))).toFixed(3)+')';}
function lerp(a,b,p){return a+(b-a)*p;}
function lerpC(a,b,p){return [lerp(a[0],b[0],p),lerp(a[1],b[1],p),lerp(a[2],b[2],p),lerp(a[3],b[3],p)];}
var BZ={};
function easeFn(e){
 e=e||'linear';if(BZ[e])return BZ[e];var c;
 if(e==='linear')c=null;else if(e==='ease')c=[.25,.1,.25,1];else if(e==='ease-in')c=[.42,0,1,1];else if(e==='ease-out')c=[0,0,.58,1];else if(e==='ease-in-out')c=[.42,0,.58,1];
 else{var m=e.match(/cubic-bezier\(([^)]+)\)/);c=m?m[1].split(',').map(parseFloat):null;}
 if(!c)return BZ[e]=function(p){return p;};
 var x1=c[0],y1=c[1],x2=c[2],y2=c[3];
 function bx(t){return 3*x1*t*(1-t)*(1-t)+3*x2*t*t*(1-t)+t*t*t;}
 function by(t){return 3*y1*t*(1-t)*(1-t)+3*y2*t*t*(1-t)+t*t*t;}
 function dx(t){return 3*x1*(1-t)*(1-t)+6*(x2-x1)*(1-t)*t+3*(1-x2)*t*t;}
 return BZ[e]=function(p){if(p<=0)return 0;if(p>=1)return 1;var t=p,i;for(i=0;i<8;i++){var d=bx(t)-p;if(Math.abs(d)<1e-5)break;var s=dx(t);if(Math.abs(s)<1e-6)break;t-=d/s;}
   if(t<0||t>1){var lo=0,hi=1;t=p;for(i=0;i<20;i++){var v=bx(t);if(Math.abs(v-p)<1e-5)break;if(v<p)lo=t;else hi=t;t=(lo+hi)/2;}}
   return by(t);};}
function parseTf(s){
 if(!s||s==='none')return[];var k='T'+s;if(PC[k])return PC[k];var out=[],re=/([a-zA-Z0-9]+)\(([^)]*)\)/g,m;
 while((m=re.exec(s)))out.push({f:m[1].toLowerCase(),a:m[2].split(',').map(function(x){return parseFloat(x);})});
 return PC[k]=out;}
function idArgs(f){f=f.f;var n=f.a.length;if(/^scale/.test(f))return f.a.map(function(){return 1;});if(f==='perspective')return f.a;return f.a.map(function(){return 0;});}
function lerpTf(a,b,p){
 if(!a.length&&!b.length)return[];
 if(!a.length)a=b.map(function(f){return{f:f.f,a:idArgs(f)};});
 if(!b.length)b=a.map(function(f){return{f:f.f,a:idArgs(f)};});
 if(a.length!==b.length)return p<.5?a:b;
 var out=[];for(var i=0;i<a.length;i++){if(a[i].f!==b[i].f)return p<.5?a:b;out.push({f:a[i].f,a:a[i].a.map(function(x,j){return lerp(x,b[i].a[j]==null?x:b[i].a[j],p);})});}
 return out;}
function applyTf(c,list){
 for(var i=0;i<list.length;i++){var f=list[i],a=f.a;
  switch(f.f){
   case'translate':c.translate(a[0]||0,a[1]||0);break;
   case'translatex':c.translate(a[0]||0,0);break;
   case'translatey':c.translate(0,a[0]||0);break;
   case'rotate':case'rotatez':c.rotate((a[0]||0)*Math.PI/180);break;
   case'scale':c.scale(a[0],a.length>1?a[1]:a[0]);break;
   case'scalex':c.scale(a[0],1);break;
   case'scaley':c.scale(1,a[0]);break;
   case'skewx':c.transform(1,0,Math.tan((a[0]||0)*Math.PI/180),1,0,0);break;
   case'skewy':c.transform(1,Math.tan((a[0]||0)*Math.PI/180),0,1,0,0);break;
   case'rotatex':c.scale(1,Math.max(.0001,Math.cos((a[0]||0)*Math.PI/180)));break;
   case'rotatey':c.scale(Math.max(.0001,Math.cos((a[0]||0)*Math.PI/180)),1);break;
   default:break;}}}
function parseClip(s){
 var k='C'+s;if(PC[k])return PC[k];var m,r=null;
 if((m=s.match(/^circle\(([\d.\-]+)(%|px) at ([\d.\-]+)% ([\d.\-]+)%\)/)))r={t:'c',v:[parseFloat(m[1]),parseFloat(m[3]),parseFloat(m[4])],u:m[2]};
 else if((m=s.match(/^inset\(([^)]+)\)/))){var p=m[1].trim().split(/\s+/);r={t:'i',v:p.map(function(x){return parseFloat(x);}),u:p.map(function(x){return /%$/.test(x)?'%':'px';})};}
 return PC[k]=r;}
function lerpClip(a,b,p){if(!a||!b||a.t!==b.t)return p<.5?a:b;return{t:a.t,u:p<.5?a.u:b.u,v:a.v.map(function(x,i){return lerp(x,b.v[i],p);})};}
function parseShadow(s){var k='S'+s;if(PC[k])return PC[k];var m=String(s).match(/^(\S+)\s+(\S+)\s+([\d.]+)px\s+(.+)$/);return PC[k]=m?{b:parseFloat(m[3]),c:parseColor(m[4])}:null;}
function rawVal(key,v){
 if(key==='transform')return parseTf(v);
 if(key==='clipPath')return parseClip(String(v));
 if(key==='filter'){var m=String(v).match(/blur\(([\d.]+)px\)/);return m?parseFloat(m[1]):0;}
 if(key==='textShadow')return parseShadow(v);
 if(key==='color')return parseColor(v);
 return v;}
function mixVal(key,a,b,p){
 if(key==='transform')return lerpTf(a,b,p);
 if(key==='clipPath')return lerpClip(a,b,p);
 if(key==='textShadow'){if(!a||!b)return a||b;return{b:lerp(a.b,b.b,p),c:lerpC(a.c,b.c,p)};}
 if(key==='color')return lerpC(a,b,p);
 return lerp(a,b,p);}
function propAt(a,t,key){
 var F=a.frames,n=F.length,i,first=-1,last=-1;
 for(i=0;i<n;i++)if(F[i][key]!==undefined){if(first<0)first=i;last=i;}
 if(first<0)return undefined;
 var t0=F[0].t,t1=F[n-1].t;
 if(t<t0){return(a.fill==='both'||a.fill==='backwards')?rawVal(key,F[first][key]):undefined;}
 if(t>=t1){return(a.fill==='forwards'||a.fill==='both')?rawVal(key,F[last][key]):undefined;}
 if(t<F[first].t)return(a.fill==='both'||a.fill==='backwards')?rawVal(key,F[first][key]):undefined;
 var seg=-1,nxt=-1;
 for(i=first;i<=last;i++){if(F[i][key]===undefined)continue;if(F[i].t<=t){seg=i;}else{nxt=i;break;}}
 if(nxt<0)return rawVal(key,F[seg][key]);
 var p=(t-F[seg].t)/Math.max(1,F[nxt].t-F[seg].t);p=easeFn(F[seg].ease)(p);
 return mixVal(key,rawVal(key,F[seg][key]),rawVal(key,F[nxt][key]),p);}
function propsOf(map,el,t){
 var L=map.get(el);if(!L)return null;var out={},i,j,a;
 for(i=0;i<L.length;i++){a=L[i];for(j=0;j<a.keys.length;j++){var v=propAt(a,t,a.keys[j]);if(v!==undefined)out[a.keys[j]]=v;}}
 return out;}
function regMapOf(reg){
 var m=new Map();
 reg.forEach(function(r){var keys={};r.frames.forEach(function(f){for(var k in f)if(k!=='t'&&k!=='ease')keys[k]=1;});
   var o={frames:r.frames,fill:r.fill,keys:Object.keys(keys)};var l=m.get(r.el);if(!l){l=[];m.set(r.el,l);}l.push(o);});
 return m;}

/* ---------------- scene capture ---------------- */
function runsOfText(tn,org){
 var s=tn.nodeValue,out=[],rg=document.createRange(),cur=null;
 for(var i=0;i<s.length;i++){rg.setStart(tn,i);rg.setEnd(tn,i+1);var rs=rg.getClientRects();if(!rs.length)continue;var r=rs[0];
   var top=r.top-org.top;
   if(cur&&Math.abs(cur.top-top)<=3){cur.e=i+1;cur.x=Math.min(cur.x,r.left-org.left);cur.r=Math.max(cur.r,r.right-org.left);cur.h=Math.max(cur.h,r.height);}
   else{cur={s:i,e:i+1,x:r.left-org.left,r:r.right-org.left,y:top,top:top,h:r.height};out.push(cur);}}
 out.forEach(function(r){r.text=s.slice(r.s,r.e);r.w=r.r-r.x;});
 return out;}
function sceneNode(el,org){
 if(el.nodeType!==1)return null;
 var cl=el.classList;
 if(cl.contains('vfl-un')||cl.contains('vfl-cur')||cl.contains('vfl-pulse'))return null;
 var cs=getComputedStyle(el);if(cs.display==='none')return null;
 var r=el.getBoundingClientRect();
 var n={el:el,x:r.left-org.left,y:r.top-org.top,w:r.width,h:r.height,kids:[],runs:[],op:parseFloat(cs.opacity),
   font:cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily,fs:parseFloat(cs.fontSize),color:parseColor(cs.color),colorStr:cs.color,ls:cs.letterSpacing,up:cs.textTransform==='uppercase'};
 var to=cs.transformOrigin.split(' ');n.ox=parseFloat(to[0])||0;n.oy=parseFloat(to[1])||0;
 var bg=parseColor(cs.backgroundColor);if(bg[3]>0.003)n.bg=bg;
 var bw=[cs.borderTopWidth,cs.borderRightWidth,cs.borderBottomWidth,cs.borderLeftWidth].map(parseFloat);
 if(bw[0]>0&&bw[0]===bw[1]&&bw[1]===bw[2]&&bw[2]===bw[3])n.bd={w:bw[0],c:parseColor(cs.borderTopColor)};
 else{if(bw[3]>0)n.bl={w:bw[3],c:parseColor(cs.borderLeftColor)};if(bw[1]>0)n.br={w:bw[1],c:parseColor(cs.borderRightColor)};}
 var rd=cs.borderTopLeftRadius;n.rad=/%$/.test(rd)?parseFloat(rd)/100*Math.min(n.w,n.h):(parseFloat(rd)||0);
 if(cl.contains('vfl-orb')){n.kind='orb';n.hue=parseFloat(el.style.getPropertyValue('--oh'))||230;n.os=parseFloat(el.style.getPropertyValue('--os'))||90;n.ol=parseFloat(el.style.getPropertyValue('--ol'))||62;}
 else if(cl.contains('vfl-wm')){n.kind='wm';}
 else if(cl.contains('vfl-hlbar')){n.behind=true;}
 else if(cl.contains('vfl-hl'))n.kind='hl';
 else if(cl.contains('vfl-line'))n.kind='line';
 else if(cl.contains('vfl-ex'))n.kind='ex';
 if(n.kind==='wm')return n;
 for(var c=el.firstChild;c;c=c.nextSibling){
   if(c.nodeType===3){if(/\S/.test(c.nodeValue))n.runs=n.runs.concat(runsOfText(c,org));}
   else{if(c.nodeType===1&&c.classList.contains('vfl-wm')){var kw=sceneNode(c,org);if(kw)n.kids.push(kw);continue;}var k=sceneNode(c,org);if(k)n.kids.push(k);}}
 return n;}
function captureScene(card,L,lb,lt,lr){
 var kids=[];
 if(lb){var k=sceneNode(lb,lr);if(k)kids.push(k);}
 for(var c=L.firstChild;c;c=c.nextSibling){var q=sceneNode(c,lr);if(q)kids.push(q);}
 if(lt){var k2=sceneNode(lt,lr);if(k2)kids.push(k2);}
 var cs=getComputedStyle(card),sty=getComputedStyle(L);
 return {w:L.clientWidth,h:L.clientHeight,kids:kids,bg:parseColor(cs.backgroundColor),brand:parseColor(cs.getPropertyValue('--brand')||'#0A6D9C'),amber:parseColor(cs.getPropertyValue('--amber')||'#E89B00'),map:null};}
function captureTyped(nodes,exEl,lr,fsEx){
 var csx=getComputedStyle(exEl);
 return {fs:fsEx,list:nodes.map(function(n){var par=n.un.parentNode,cs=getComputedStyle(par);
   return {full:n.full,start:n.start,kind:n.mark?'h':(n.gloss?'g':'t'),markEl:n.mark,runs:n.un.firstChild?runsOfText(n.un.firstChild,lr):[],
     font:cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily,color:parseColor(cs.color),ls:cs.letterSpacing};}),
   caretCol:parseColor(getComputedStyle(document.querySelector('.vfl-stage')||document.body).getPropertyValue('--brand')||'#0A6D9C')};}

/* ---------------- drawing ---------------- */
function rrPath(c,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();if(c.roundRect&&r>0){c.roundRect(x,y,w,h,r);return;}
 c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function clipTo(c,n,cp){
 if(!cp)return;
 if(cp.t==='c'){var R=cp.u==='%'?cp.v[0]/100*Math.sqrt((n.w*n.w+n.h*n.h)/2):cp.v[0];c.beginPath();c.arc(n.x+cp.v[1]/100*n.w,n.y+cp.v[2]/100*n.h,Math.max(0,R),0,Math.PI*2);c.clip();}
 else{var g=function(i,ref){return cp.u[i]==='%'?cp.v[i]/100*ref:cp.v[i];};
   var top=g(0,n.h),right=g(1,n.w),bottom=g(2,n.h),left=g(3,n.w);
   c.beginPath();c.rect(n.x+left,n.y+top,Math.max(0,n.w-left-right),Math.max(0,n.h-top-bottom));c.clip();}}
function drawText(c,n,col,sh,alpha){
 if(!n.runs.length)return;
 c.font=n.font;try{c.letterSpacing=(n.ls&&n.ls!=='normal')?n.ls:'0px';}catch(e){}
 c.fillStyle=rgba(col,1);c.textAlign='left';c.textBaseline='alphabetic';
 if(sh){c.shadowColor=rgba(sh.c,1);c.shadowBlur=sh.b*c._S;}
 for(var i=0;i<n.runs.length;i++){var r=n.runs[i],t=n.up?r.text.toUpperCase():r.text;
   var m=c.measureText(t),asc=m.fontBoundingBoxAscent!=null?m.fontBoundingBoxAscent:n.fs*.9;
   c.fillText(t,r.x,r.y+asc);}
 if(sh){c.shadowColor='transparent';c.shadowBlur=0;}}
function drawNode(c,n,pa,inh,t,map,sc){
 var P=propsOf(map,n.el,t)||{};
 var op=P.opacity!=null?P.opacity:n.op;
 if(op<=0.002)return;
 c.save();
 if(P.transform&&P.transform.length){var ox=n.x+n.ox,oy=n.y+n.oy;c.translate(ox,oy);applyTf(c,P.transform);c.translate(-ox,-oy);}
 if(P.clipPath)clipTo(c,n,P.clipPath);
 if(P.filter>0.05)c.filter='blur('+(P.filter*c._S)+'px)';
 var ga=pa*op;c.globalAlpha=Math.max(0,Math.min(1,ga));
 /* own box */
 if(n.kind==='orb'){var cx=n.x+n.w/2,cy=n.y+n.h/2,R=n.w/2,g=c.createRadialGradient(cx,cy,0,cx,cy,R);g.addColorStop(0,'hsla('+n.hue+','+n.os+'%,'+n.ol+'%,.30)');g.addColorStop(.68,'hsla('+n.hue+','+n.os+'%,'+n.ol+'%,0)');c.fillStyle=g;c.fillRect(n.x,n.y,n.w,n.h);}
 else if(n.kind==='wm'){c.save();c.translate(n.x,n.y);c.scale(n.w/600,n.h/600);c.translate(-107,44);c.lineCap='round';c.lineJoin='round';var wc=rgba(n.color,1);c.strokeStyle=wc;c.fillStyle=wc;c.lineWidth=20;c.stroke(new Path2D(WM_P.rays));c.stroke(new Path2D(WM_P.bulb));c.lineWidth=7;c.stroke(new Path2D(WM_P.glint));rrPath(c,378,342,58,12,6);c.fill();c.fill(new Path2D(WM_P.cap));var wp=new Path2D(WM_P.wing);c.fill(wp);c.translate(814,0);c.scale(-1,1);c.fill(wp);c.restore();}
 else if(n.kind==='hl'){var am=sc.amber,g2=c.createLinearGradient(n.x,0,n.x+n.w,0);g2.addColorStop(0,rgba(am,.30));g2.addColorStop(1,rgba(am,.55));c.fillStyle=g2;rrPath(c,n.x,n.y,n.w,n.h,6);c.fill();}
 else if(n.kind==='line'){var g3=c.createLinearGradient(0,n.y,0,n.y+n.h);var b=sc.brand;g3.addColorStop(0,rgba(b,0));g3.addColorStop(.18,rgba(b,1));g3.addColorStop(.85,rgba(b,.75));g3.addColorStop(1,rgba(b,0));c.save();c.shadowColor=rgba(b,.55);c.shadowBlur=10*c._S;c.fillStyle=g3;c.fillRect(n.x,n.y,n.w,n.h);c.restore();}
 else{
  if(n.bg){c.fillStyle=rgba(n.bg,1);rrPath(c,n.x,n.y,n.w,n.h,n.rad);c.fill();}
  if(n.bl||n.br){c.save();rrPath(c,n.x,n.y,n.w,n.h,n.rad);c.clip();if(n.bl){c.fillStyle=rgba(n.bl.c,1);c.fillRect(n.x,n.y,n.bl.w,n.h);}if(n.br){c.fillStyle=rgba(n.br.c,1);c.fillRect(n.x+n.w-n.br.w,n.y,n.br.w,n.h);}c.restore();}
  if(n.bd){c.strokeStyle=rgba(n.bd.c,1);c.lineWidth=n.bd.w;rrPath(c,n.x+n.bd.w/2,n.y+n.bd.w/2,n.w-n.bd.w,n.h-n.bd.w,n.rad);c.stroke();}
 }
 /* text */
 var col=n.color;if(inh.color&&n.colorStr===inh.color.from)col=inh.color.to;
 var shd=P.textShadow||inh.shadow;
 if(n.runs.length)drawText(c,n,col,shd,ga);
 var inh2=inh;
 if(P.color||P.textShadow){inh2={color:P.color?{from:n.colorStr,to:P.color}:inh.color,shadow:P.textShadow||inh.shadow};}
 var i;
 if(n.kind==='ex'&&sc.typed){for(i=0;i<n.kids.length;i++)if(n.kids[i].behind)drawNode(c,n.kids[i],ga,inh2,t,map,sc);drawTyped(c,n,sc,t,map,ga);for(i=0;i<n.kids.length;i++)if(!n.kids[i].behind)drawNode(c,n.kids[i],ga,inh2,t,map,sc);}
 else for(i=0;i<n.kids.length;i++)drawNode(c,n.kids[i],ga,inh2,t,map,sc);
 c.restore();}
function drawTyped(c,n,sc,t,map,ga){
 var Ty=sc.typed,T=Ty.T||[];
 var lo=0,hi=T.length;while(lo<hi){var mid=(lo+hi)>>1;if(T[mid]<=t)lo=mid+1;else hi=mid;}
 var cnt=lo,left=cnt,lastRun=null,lastTxt='',lastNode=null;
 c.textAlign='left';c.textBaseline='alphabetic';
 for(var z=0;z<Ty.list.length;z++){var nd=Ty.list[z],k=Math.min(left,nd.full.length);left-=k;
   if(k<=0&&z>0)continue;
   c.font=nd.font;try{c.letterSpacing=(nd.ls&&nd.ls!=='normal')?nd.ls:'0px';}catch(e){}
   var mop=1;if(nd.markEl){var mp=propsOf(map,nd.markEl,t);if(mp&&mp.opacity!=null)mop=mp.opacity;}
   for(var q=0;q<nd.runs.length;q++){var r=nd.runs[q];var m=Math.max(0,Math.min(r.e-r.s,k-r.s));if(m<=0)continue;
     var text=nd.full.slice(r.s,r.s+m);
     if(nd.kind==='h'&&k>0){c.save();c.globalAlpha=Math.max(0,ga*mop);c.fillStyle=rgba(sc.amber,.5);c.fillRect(r.x,r.y+r.h*.58,r.w,r.h*.42);c.restore();}
     var met=c.measureText(text),asc=met.fontBoundingBoxAscent!=null?met.fontBoundingBoxAscent:Ty.fs*.9;
     c.save();c.globalAlpha=Math.max(0,ga*mop);c.fillStyle=rgba(nd.color,1);c.fillText(text,r.x,r.y+asc);c.restore();
     lastRun=r;lastTxt=text;lastNode=nd;}}
 /* blinking caret */
 var tt=Ty.tType0,te=Ty.tEnd,tc=Ty.tC0;
 if(t<tt-250||t>te+1250||t>=tc-50)return;
 var typing=t>=tt-200&&t<=te+250,vis=typing||(Math.floor(t/430)%2===0);if(!vis)return;
 var cx,cy;
 if(lastRun){c.font=lastNode.font;cx=lastRun.x+c.measureText(lastTxt).width;cy=lastRun.y;}
 else{var f0=Ty.list[0].runs[0];if(!f0)return;cx=f0.x;cy=f0.y;}
 c.save();c.globalAlpha=Math.max(0,ga);c.fillStyle=rgba(Ty.caretCol,1);c.fillRect(cx+1,cy-Ty.fs*.05+Ty.fs*.1,2,Ty.fs*1.12);c.restore();}

/* one frame: card background (from the same tokens the slideshow card uses), the word's scene at time t, then the corner logo */
function cssLinear(c,ang,w,h){var a=ang*Math.PI/180,sx=Math.sin(a),sy=-Math.cos(a),len=Math.abs(w*sx)+Math.abs(h*sy);return c.createLinearGradient(w/2-sx*len/2,h/2-sy*len/2,w/2+sx*len/2,h/2+sy*len/2);}
function paintCardBg(c,tk,cw,ch){
 var g=cssLinear(c,tk.ang,cw,ch);g.addColorStop(0,tk.a);g.addColorStop(1,tk.b);c.fillStyle=g;c.fillRect(0,0,cw,ch);
 c.save();c.translate(0,ch);c.scale(cw*.6,ch*.5);var g2=c.createRadialGradient(0,0,0,0,0,1);g2.addColorStop(0,hex2rgba(tk.g2,tk.g2a));g2.addColorStop(.7,hex2rgba(tk.g2,0));c.fillStyle=g2;c.fillRect(0,-1,1,1);c.restore();
 c.save();c.translate(cw,0);c.scale(cw*.9,ch*.7);var g1=c.createRadialGradient(0,0,0,0,0,1);g1.addColorStop(0,hex2rgba(tk.g1,tk.g1a));g1.addColorStop(.62,hex2rgba(tk.g1,0));c.fillStyle=g1;c.fillRect(-1,0,1,1);c.restore();}
function renderFrame(c,W,H,sc,t,clockMs,opts){
 var S=W/sc.w;c._S=S;
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';
 c.fillStyle='#FFFFFF';c.fillRect(0,0,W,H);
 c.setTransform(S,0,0,S,0,0);
 var cw=sc.w,ch=sc.h;
 paintCardBg(c,sc.tk,cw,ch);
 if(!sc.map)sc.map=regMapOf(sc.reg);
 c.save();c.beginPath();c.rect(0,0,cw,ch);c.clip();
 for(var i=0;i<sc.kids.length;i++)drawNode(c,sc.kids[i],1,{},t,sc.map,sc);
 c.restore();
 c.setTransform(1,0,0,1,0,0);c.filter='none';c.globalAlpha=1;
 if(!opts||opts.logo!==false)drawTvLogo(c,W,H,clockMs||0,(opts&&opts.logoPos)||'br');
}

/* the IQRA VOCAB logo, working like a TV station bug: it glints all the time and flips round every few seconds */
function drawTvLogo(c,W,H,ms,pos){
 var min=Math.min(W,H),s=Math.round(min*.085),mg=Math.round(min*.04);
 pos=pos||'br';var left=pos.charAt(1)==='l',top=pos.charAt(0)==='t';
 var x=left?mg:W-mg-s,y=top?mg:H-mg-s,cx=x+s/2,cy=y+s/2;
 var cyc=ms%7000,spin=0;if(cyc<1100){var p=cyc/1100;p=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;spin=p*Math.PI*2;}
 var sx=Math.cos(spin);
 c.save();c.globalAlpha=.94;
 c.translate(cx,cy);c.scale(Math.abs(sx)<.04?.04:sx,1);c.translate(-cx,-cy);
 /* soft pulsing halo */
 var pulse=.5+.5*Math.sin(ms/520);c.save();c.shadowColor='rgba(255,196,80,'+(.25+.25*pulse).toFixed(3)+')';c.shadowBlur=s*.5;c.fillStyle='rgba(0,0,0,0.01)';c.fillRect(x,y,s,s);c.restore();
 try{if(window.VCard&&VCard._logo)VCard._logo(c,x,y,s,null);}catch(e){}
 /* glint: a bright diagonal band crossing the logo every 3 seconds */
 var gp=(ms%3000)/3000;
 if(gp<.55){var q=gp/.55,bx=x-s*.6+q*s*2.2;c.save();rrPath(c,x,y,s,s,s*.22);c.clip();
   var g=c.createLinearGradient(bx,y,bx+s*.45,y+s*.45);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');
   c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x,y,s,s);c.restore();}
 c.restore();
 /* tiny word-mark beside it, like a channel name */
 c.save();c.globalAlpha=.78;c.font='800 '+Math.round(s*.2)+'px "Instrument Sans","Segoe UI",system-ui,sans-serif';
 try{c.letterSpacing=Math.round(s*.03)+'px';}catch(e){}
 c.textAlign=left?'left':'right';c.textBaseline='middle';c.fillStyle='rgba(20,30,50,.72)';
 c.fillText('IQRA VOCAB',left?x+s*1.22:x-s*.22,cy);c.restore();}

/* =====================================================================
   VIDEO EXPORT - part 2: a small WebM writer + encoder + the Generate Video panel
   Fast path : WebCodecs VideoEncoder (VP9/VP8) -> WebM file, faster than real time, frame-exact.
   Fallback  : MediaRecorder on the canvas (records in real time).
   Nothing is faked: the result is a real video file you can play back and save.
   ===================================================================== */
function ebmlSize(n){var len=1;while(n>=Math.pow(2,7*len)-1&&len<8)len++;var b=new Uint8Array(len),v=n;for(var i=len-1;i>=0;i--){b[i]=v%256;v=Math.floor(v/256);}b[0]|=(1<<(8-len));return b;}
function ebmlId(id){var out=[];while(id>0){out.unshift(id&255);id=Math.floor(id/256);}return new Uint8Array(out);}
function uintBytes(n,len){var out=[];if(len){for(var i=0;i<len;i++){out.unshift(n%256);n=Math.floor(n/256);}return new Uint8Array(out);}
 if(n===0)return new Uint8Array([0]);while(n>0){out.unshift(n%256);n=Math.floor(n/256);}return new Uint8Array(out);}
function strBytes(s){return new TextEncoder().encode(s);}
function f64(n){var b=new Uint8Array(8);new DataView(b.buffer).setFloat64(0,n);return b;}
function cat(arrs){var n=0;arrs.forEach(function(a){n+=a.length;});var o=new Uint8Array(n),p=0;arrs.forEach(function(a){o.set(a,p);p+=a.length;});return o;}
function el(id,payload){var p=Array.isArray(payload)?cat(payload):payload;return cat([ebmlId(id),ebmlSize(p.length),p]);}
function WebM(w,hh,codecId,aud){
 var blocks=[];
 return {
  aud:aud||null,
  add:function(ms,key,data,trk){blocks.push({ms:Math.round(ms),key:key,data:data,trk:trk||1});},
  finish:function(durMs){
   var ebml=el(0x1A45DFA3,[el(0x4286,uintBytes(1)),el(0x42F7,uintBytes(1)),el(0x42F2,uintBytes(4)),el(0x42F3,uintBytes(8)),el(0x4282,strBytes('webm')),el(0x4287,uintBytes(4)),el(0x4285,uintBytes(2))]);
   var info=el(0x1549A966,[el(0x2AD7B1,uintBytes(1000000)),el(0x4489,f64(durMs)),el(0x4D80,strBytes('IQRA Vocab Flow')),el(0x5741,strBytes('IQRA Vocab Flow'))]);
   var vt=el(0xAE,[el(0xD7,uintBytes(1)),el(0x73C5,uintBytes(1)),el(0x83,uintBytes(1)),el(0x9C,uintBytes(0)),el(0x86,strBytes(codecId)),el(0xE0,[el(0xB0,uintBytes(w)),el(0xBA,uintBytes(hh))])]);
   var tl=[vt];
   if(this.aud&&this.aud.head){tl.push(el(0xAE,[el(0xD7,uintBytes(2)),el(0x73C5,uintBytes(2)),el(0x83,uintBytes(2)),el(0x9C,uintBytes(0)),el(0x86,strBytes('A_OPUS')),el(0x63A2,this.aud.head),el(0x56AA,uintBytes(this.aud.delayNs||6500000)),el(0x56BB,uintBytes(80000000)),el(0xE1,[el(0xB5,f64(48000)),el(0x9F,uintBytes(2))])]));}
   var tracks=el(0x1654AE6B,tl);
   blocks.sort(function(a,b){return a.ms-b.ms||a.trk-b.trk;});
   /* clusters: one at every key frame */
   var clusters=[],cur=null;
   blocks.forEach(function(b){
     if(!cur||(b.trk===1&&b.key&&cur.n>0)||b.ms-cur.t>30000){cur={t:b.ms,parts:[],len:0,n:0};clusters.push(cur);}
     var rel=b.ms-cur.t,hdr=new Uint8Array([0x80|b.trk,(rel>>8)&255,rel&255,b.key?0x80:0]);
     var idsz=cat([ebmlId(0xA3),ebmlSize(b.data.length+4)]);
     cur.parts.push(idsz,hdr,b.data);cur.len+=idsz.length+hdr.length+b.data.length;cur.n++;});
   var cparts=[],csizes=[];
   clusters.forEach(function(c){var tc=el(0xE7,uintBytes(c.t));var hd=cat([ebmlId(0x1F43B675),ebmlSize(tc.length+c.len)]);cparts.push(hd,tc);c.parts.forEach(function(p){cparts.push(p);});csizes.push(hd.length+tc.length+c.len);});
   function cues(offs){return el(0x1C53BB6B,clusters.map(function(c,i){return el(0xBB,[el(0xB3,uintBytes(c.t,4)),el(0xB7,[el(0xF7,uintBytes(1)),el(0xF1,uintBytes(offs[i],5))])]);}));}
   var dummy=cues(clusters.map(function(){return 0;}));
   var base=info.length+tracks.length+dummy.length,offs=[],acc=base;csizes.forEach(function(s){offs.push(acc);acc+=s;});
   var cu=cues(offs);
   var segLen=info.length+tracks.length+cu.length+csizes.reduce(function(a,b){return a+b;},0);
   var segHdr=cat([ebmlId(0x18538067),new Uint8Array([0x01,0,0,0,0,0,0,0])]);
   var sl=segHdr.subarray(4);var v=segLen;for(var i=7;i>=1;i--){sl[i]=v%256;v=Math.floor(v/256);}
   return new Blob([ebml,segHdr,info,tracks,cu].concat(cparts),{type:'video/webm'});}
 };}

var QUALITIES=[{id:'480',name:'SD',px:480,br:1400000},{id:'720',name:'HD',px:720,br:3000000},{id:'1080',name:'Full HD',px:1080,br:6000000}];
var RATIOS=[{id:'9:16',name:'Story',w:9,h:16,use:'Reels, Shorts, WhatsApp status'},{id:'4:5',name:'Portrait',w:4,h:5,use:'Instagram & Facebook feed'},{id:'1:1',name:'Square',w:1,h:1,use:'Posts, WhatsApp, profile grids'},{id:'16:9',name:'Landscape',w:16,h:9,use:'YouTube, TV, projector, laptop'},{id:'4:3',name:'Classic',w:4,h:3,use:'Slides, tablet'}];
var GEN_KEEP=[['pron','Pronunciation'],['pos','Part of speech'],['ref','References'],['no','Word number'],['en','English meaning'],['bn','Bangla meaning'],['ex','Example sentence'],['ghost','Decorative letters']];
function dimsFor(rt,q){var shortPx=q.px,lw=rt.w,lh=rt.h,W,H;if(lw<=lh){W=shortPx;H=Math.round(shortPx*lh/lw);}else{H=shortPx;W=Math.round(shortPx*lw/lh);}return [W&~1,H&~1];}
function logicalFor(rt){var s=405;return rt.w<=rt.h?[s,Math.round(s*rt.h/rt.w)]:[Math.round(s*rt.w/rt.h),s];}
function vp9Level(px){return px<=552960?'30':px<=983040?'31':px<=2228224?'40':'50';}
function fmtDur(ms){var s=Math.round(ms/1000),m=Math.floor(s/60);return m?m+' min '+(s%60<10?'0':'')+(s%60)+' s':s+' s';}
function fmtBytes(b){return b>=1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';}
function nextMacro(){return new Promise(function(r){setTimeout(r,0);});}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}

/* builds the laid-out scenes one word at a time, on an off-screen card, so the live show is never touched */
function makeHost(lw,lh,F,hue){
 var layer=h('div',{class:'vfl-layer'});
 var card=h('article',{class:'card wcard lw vfl-card vfl-xcard',style:'width:'+lw+'px;height:'+lh+'px'},layer);
 var host=h('div',{class:'vfl-xhost vfl-stage',style:'width:'+lw+'px;height:'+lh+'px'},card);
 applyFontVars(host,F);document.body.append(host);
 return {host:host,card:card,layer:layer};}

/* the video's sound track: the same sound recipes as the live show, rendered offline one word at a time */
function renderWordAudio(evs,spans,sp,durMs,tailSec){
 var OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!OC)return Promise.reject(new Error('no offline audio'));
 var rate=48000,n=Math.ceil((durMs/1000+tailSec)*rate),oc=new OC(2,n,rate),saved=SND,p;
 SND={ctx:null,bus:null,master:null,revIn:null,noiseBuf:null,last:{},lastAt:{},active:0,hl:null,log:null,offline:true};
 try{
  sndBuild(oc);var S=SND;
  evs.forEach(function(e){var fn=SR[e.k];if(!fn)return;try{fn(S,e.a||{},e.t/sp/1000);}catch(x){}});
  spans.forEach(function(q){try{SR.hlLine(S,{dur:(q.t1-q.t0)/sp/1000,st:q.st,sn:q.sn},q.t0/sp/1000);}catch(x){}});
  p=oc.startRendering();
 }finally{SND=saved;}
 return p;}
function opusHead(){var b=new Uint8Array(19);b.set([79,112,117,115,72,101,97,100],0);b[8]=1;b[9]=2;b[10]=312&255;b[11]=312>>8;b[12]=48000&255;b[13]=(48000>>8)&255;b[14]=(48000>>16)&255;b[15]=0;b[16]=0;b[17]=0;b[18]=0;return b;}

/* Video export: the small pictures (version 2 wide, version 3 black and white), placed as on screen.
   The text of the word is measured first, so a picture never sits on it. A missing version stays missing. */
async function vxPic(word,v){
 try{var P=window.IqraPics,M=window.IqraMedia;if(!P||!M||!P.version||(P.cfg&&P.cfg.on===false))return null;
  var w=String(word||'').toLowerCase(),it=await P.lookup(w,'');if(!it||String(it.w||'').toLowerCase()!==w)return null;
  it=await P.version(it,v);if(!it)return null;var urls=M.urls(it,'m')||[];
  for(var i=0;i<urls.length;i++){try{var ac=new AbortController(),tm=setTimeout(function(){ac.abort();},8000),r=await fetch(urls[i],{signal:ac.signal,mode:'cors'}),bl=r.ok&&await r.blob();clearTimeout(tm);
    if(bl&&bl.size>500){var u0=URL.createObjectURL(bl),u=window.IqraBlur?await IqraBlur.src(u0,it):u0,im=new Image();
     await new Promise(function(ok,no){im.onload=ok;im.onerror=no;im.src=u;});if(u!==u0)URL.revokeObjectURL(u);URL.revokeObjectURL(u0);return im;}}catch(e){}}
 }catch(e){}return null;}
/* boxes of everything written on the frame, sampled over the life of the word */
function vxRects(ctx,W,H,sc,dur,opts){
 var R=[],names=['fillText','strokeText','drawImage'],keep={};
 names.forEach(function(n){keep[n]=ctx[n];ctx[n]=function(){var a=arguments;try{
   if(ctx.globalAlpha>.1){var x,y,w,h;
    if(n==='drawImage'){var k=a.length>8?5:1;x=a[k];y=a[k+1];w=a.length>3?a[k+2]:a[0].width;h=a.length>3?a[k+3]:a[0].height;}
    else{var m=ctx.measureText(a[0]),l=m.actualBoundingBoxLeft,t=m.actualBoundingBoxAscent;x=a[1]-l;y=a[2]-t;w=l+m.actualBoundingBoxRight;h=t+m.actualBoundingBoxDescent;if(!String(a[0]).trim())w=0;}
    var T=ctx.getTransform(),xs=[],ys=[];[[x,y],[x+w,y],[x,y+h],[x+w,y+h]].forEach(function(q){xs.push(T.a*q[0]+T.c*q[1]+T.e);ys.push(T.b*q[0]+T.d*q[1]+T.f);});
    var r={l:Math.min.apply(null,xs),r:Math.max.apply(null,xs),t:Math.min.apply(null,ys),b:Math.max.apply(null,ys)};
    if(w>0&&h>0&&r.b-r.t<Math.min(W,H)*.3&&(n!=='drawImage'||r.r-r.l<Math.min(W,H)*.25))R.push(r);}  /* ghost letters, glows and backgrounds do not count; the logo does */
  }catch(e){}return keep[n].apply(ctx,a);};});
 try{for(var k=2;k<=80;k++)renderFrame(ctx,W,H,sc,dur*k/80,0,opts);}finally{names.forEach(function(n){ctx[n]=keep[n];});}
 return R;}
function vxPlace(R,W,H,two,three,oneOnly){
 var out=[],S=Math.min(W,H),pad=S*.018; /* sizes follow the short side, so a landscape video gets its pictures too */
 function free(x,y,w,h){return !R.some(function(r){return r.l<x+w+pad&&r.r>x-pad&&r.t<y+h+pad&&r.b>y-pad;});}
 function add(im,x,y,w,h,mul){out.push({im:im,x:x,y:y,w:w,h:h,mul:mul});R=R.concat([{l:x,r:x+w,t:y,b:y+h}]);}
 if(two){var ratio=Math.max(1,(two.naturalWidth/two.naturalHeight)||2.5),done=false;
  for(var pw=S*.56;pw>=S*.28&&!done;pw-=S*.04){var ph=pw/ratio;if(ph>H*.16)continue;
   for(var y=H*.04;y<H-ph-H*.03;y+=H*.01){if(free((W-pw)/2,y,pw,ph)){add(two,(W-pw)/2,y,pw,ph,false);done=true;break;}}}}
 if(three&&!(oneOnly&&out.length)){for(var z=S*.23;z>=S*.15;z-=S*.02){var m=S*.035,spots=[[W-z-m,H-z-m],[m,H-z-m],[m,m]],hit=null;
   for(var i=0;i<3&&!hit;i++)if(free(spots[i][0],spots[i][1],z,z))hit=spots[i];if(hit){add(three,hit[0],hit[1],z,z,true);break;}}}
 return out;}
function vxDraw(c,W,list,k){
 var a=Math.min(1,Math.max(0,k));if(!a)return;
 list.forEach(function(p){var iw=p.im.naturalWidth,ih=p.im.naturalHeight,z=Math.min(p.w/iw,p.h/ih),w=iw*z,h=ih*z,x=p.x+(p.w-w)/2+(p.mul?0:(1-a)*W*.1),y=p.y+(p.h-h)/2;
  c.save();c.globalAlpha=a;if(p.mul)c.globalCompositeOperation='multiply';
  else{c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,W*.035);else c.rect(x,y,w,h);c.clip();}
  c.drawImage(p.im,x,y,w,h);c.restore();});}
async function generateVideo(o,ui){
 /* o: {list,off,speed,hold,type,keep,ratio,quality,fps} ; ui: {progress(frac,text),cancelled()} */
 var rt=o.ratio,q=o.quality,fps=o.fps||30;
 var dim=dimsFor(rt,q),W=dim[0],H=dim[1],lg=logicalFor(rt);
 var F=fontCfg();
 var canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
 var ctx=canvas.getContext('2d',{alpha:false});
 var hostO=makeHost(lg[0],lg[1],F);
 var saved=ST,ES=newState(o.list,o.off);
 ES.capture=true;ES.noWaapi=true;ES.noRaf=true;ES.prm=prmFromVS();ES.logoPos=o.logoPos||VS.logoPos;ES.els={card:hostO.card,layer:hostO.layer};
 var useCodec=!!(window.VideoEncoder&&window.VideoFrame),enc=null,mux=null,err=null,cfg=null,chunksN=0;
 var rec=null,recChunks=[],stream=null,track=null;
 var wantAudio=sndEnabled()&&o.audio!==false,aenc=null,aOk=false,actx=null,adest=null,aCarry=null,aSamp=0,aInfo={head:null,delayNs:6500000};
 try{
  await document.fonts.ready;
  if(useCodec){
    var cands=[];var lvl=vp9Level(W*H);
    cands.push({codec:'vp09.00.'+lvl+'.08',id:'V_VP9'});cands.push({codec:'vp8',id:'V_VP8'});
    for(var ci=0;ci<cands.length&&!cfg;ci++){
      var test={codec:cands[ci].codec,width:W,height:H,bitrate:q.br,framerate:fps,latencyMode:'quality'};
      try{var sup=await VideoEncoder.isConfigSupported(test);if(sup&&sup.supported){cfg=Object.assign({},test);cfg.id=cands[ci].id;}}catch(e){}
    }
    if(!cfg)useCodec=false;
    if(useCodec&&wantAudio){
      try{if(window.AudioEncoder&&window.AudioData&&(window.OfflineAudioContext||window.webkitOfflineAudioContext)){var asup=await AudioEncoder.isConfigSupported({codec:'opus',sampleRate:48000,numberOfChannels:2,bitrate:96000});aOk=!!(asup&&asup.supported);}}catch(e){aOk=false;}
      if(!aOk)useCodec=false;   /* no audio encoder here: record live instead, with the sound included */
    }
  }
  if(useCodec){
    mux=WebM(W,H,cfg.id,aOk?aInfo:null);
    if(aOk){
      aInfo.head=opusHead();
      aenc=new AudioEncoder({output:function(chunk,meta){var d=new Uint8Array(chunk.byteLength);chunk.copyTo(d);
        try{var ds=meta&&meta.decoderConfig&&meta.decoderConfig.description;if(ds&&!aInfo.fromEnc){aInfo.head=new Uint8Array(ds instanceof ArrayBuffer?ds.slice(0):ds.buffer.slice(ds.byteOffset,ds.byteOffset+ds.byteLength));aInfo.fromEnc=true;}}catch(e){}
        mux.add(chunk.timestamp/1000,true,d,2);},error:function(e){err=e;}});
      aenc.configure({codec:'opus',sampleRate:48000,numberOfChannels:2,bitrate:96000});
    }
    enc=new VideoEncoder({output:function(chunk){var d=new Uint8Array(chunk.byteLength);chunk.copyTo(d);mux.add(chunk.timestamp/1000,chunk.type==='key',d);chunksN++;},error:function(e){err=e;}});
    enc.configure({codec:cfg.codec,width:W,height:H,bitrate:cfg.bitrate,framerate:fps,latencyMode:'quality'});
  }else{
    if(!window.MediaRecorder||!canvas.captureStream)throw new Error('This browser cannot record video. Try Chrome on Android.');
    stream=canvas.captureStream(0);track=stream.getVideoTracks()[0];
    if(wantAudio){try{actx=new (window.AudioContext||window.webkitAudioContext)();adest=actx.createMediaStreamDestination();if(actx.state==='suspended')actx.resume();stream.addTrack(adest.stream.getAudioTracks()[0]);}catch(e){actx=null;adest=null;}}
    var mimes=actx?['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4']:['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'],mt='';
    for(var mi=0;mi<mimes.length;mi++){if(MediaRecorder.isTypeSupported(mimes[mi])){mt=mimes[mi];break;}}
    rec=new MediaRecorder(stream,mt?{mimeType:mt,videoBitsPerSecond:q.br}:{videoBitsPerSecond:q.br});
    rec.ondataavailable=function(e){if(e.data&&e.data.size)recChunks.push(e.data);};
    rec.start(500);
  }
  ST=ES;
  var n=o.list.length,gFrame=0,started=performance.now(),estTotal=0,durSum=0;
  var frameMs=1000/fps;
  for(var wi=0;wi<n;wi++){
    if(ui.cancelled())throw new Error('cancelled');
    ES.idx=wi;ES.tok++;ES.t=0;ES.picT=0;
    await build(wi,ES.tok);
    var sc=ES.scene;sc.reg=ES.reg.slice();sc.typed=ES.typed;sc.hue=ES.hue;sc.brand=parseColor(ES.brandCol||'#0A6D9C');if(!sc.tk)sc.tk=ES.themeTok;
    var pic=null,pT=0,pF=0,pS=0;try{if(window.__iqfPic&&ES.picT>0&&ES.picT<ES.dur-300){pic=await __iqfPic.forExport(ES.list[wi],(typeof CUR_FI==='undefined'?-1:CUR_FI));if(pic){pT=ES.picT;pF=Math.ceil(pT/o.speed/frameMs);pS=Math.ceil(__iqfPic.DUR/frameMs);}}}catch(e){pic=null;pS=0;}
    var dur=ES.dur,steps=Math.ceil(dur/o.speed/frameMs)+pS;
    var small=[];try{var wd=ES.list[wi]&&ES.list[wi].w,two=await vxPic(wd,2),three=await vxPic(wd,3);if(two||three){var fo={logo:true,logoPos:o.logoPos||VS.logoPos};small=vxPlace(vxRects(ctx,W,H,sc,dur,fo),W,H,two,three,ES.vstyle==='bar'||VS.vstyle==='bar');}}catch(e){small=[];}
    durSum+=steps*frameMs;estTotal=durSum/(wi+1)*n;
    /* this word's sound */
    if(wantAudio&&(aOk||actx)){
      try{
        var wMs=steps*frameMs,abuf=await renderWordAudio(pS?__iqfPic.shift(ES.sfxEv||[],pT,pS*frameMs*o.speed,0):(ES.sfxEv||[]),pS?__iqfPic.shift(ES.hlSpans||[],pT,pS*frameMs*o.speed,1):(ES.hlSpans||[]),o.speed||1,wMs,1.3);
        if(aOk){
          var L0=abuf.getChannelData(0),R0=abuf.getChannelData(1),rate=48000;
          if(aCarry){for(var ci=0;ci<aCarry[0].length&&ci<L0.length;ci++){L0[ci]+=aCarry[0][ci];R0[ci]+=aCarry[1][ci];}}
          var s0=Math.round(gFrame*frameMs/1000*rate),s1=Math.round((gFrame*frameMs+wMs)/1000*rate),cnt=Math.min(L0.length,s1-s0);
          aCarry=[L0.slice(cnt),R0.slice(cnt)];
          for(var off=0;off<cnt;off+=48000){var m=Math.min(48000,cnt-off),pl=new Float32Array(m*2);pl.set(L0.subarray(off,off+m),0);pl.set(R0.subarray(off,off+m),m);
            var ad=new AudioData({format:'f32-planar',sampleRate:rate,numberOfFrames:m,numberOfChannels:2,timestamp:Math.round((s0+off)/rate*1000000),data:pl});
            aenc.encode(ad);ad.close();}
          while(aenc.encodeQueueSize>20){await sleep(4);if(err)throw err;}
        }else if(actx){var bs=actx.createBufferSource();bs.buffer=abuf;bs.connect(adest);bs.start();}
      }catch(e){if(e&&e.message==='cancelled')throw e;}
    }
    for(var f=0;f<steps;f++){
      if(ui.cancelled())throw new Error('cancelled');
      var inP=pS&&f>=pF&&f<pF+pS,ff=pS&&f>=pF+pS?f-pS:f,t=inP?pT:Math.min(dur,ff*frameMs*o.speed),clock=gFrame*frameMs;
      renderFrame(ctx,W,H,sc,t,clock,{logo:true,logoPos:o.logoPos||VS.logoPos});
      if(inP)__iqfPic.drawExport(ctx,W,H,pic,(f-pF)*frameMs);
      else if(small.length)vxDraw(ctx,W,small,(t-dur*.3)/700);
      if(useCodec){
        var vf=new VideoFrame(canvas,{timestamp:Math.round(gFrame*1000000/fps),duration:Math.round(1000000/fps)});
        enc.encode(vf,{keyFrame:gFrame%(fps*2)===0});vf.close();
        while(enc.encodeQueueSize>10){await sleep(4);if(err)throw err;}
        if(err)throw err;
        if(f%6===5)await nextMacro();
      }else{
        if(track&&track.requestFrame)track.requestFrame();
        await sleep(frameMs);   /* real-time recording */
      }
      gFrame++;
      if(f%5===0||f===steps-1){
        var done=(wi+f/steps)/n,el2=(performance.now()-started)/1000,eta=done>.02?el2/done*(1-done):0;
        ui.progress(done,'Word '+(wi+1)+' of '+n+(useCodec?' \u00b7 '+Math.round(done*100)+'%'+(eta?' \u00b7 about '+Math.max(1,Math.round(eta))+' s left':''):' \u00b7 recording live '+Math.round(done*100)+'%'));
      }
    }
    await nextMacro();
  }
  ui.progress(.995,'Finishing the file');
  var blob,mime='video/webm',codecName='';
  if(useCodec){await enc.flush();enc.close();if(aenc){await aenc.flush();aenc.close();}blob=mux.finish(gFrame*frameMs);codecName=cfg.codec+(aenc?' + opus':'');}
  else{
    await new Promise(function(res){rec.onstop=res;try{rec.stop();}catch(e){res();}});
    mime=(rec.mimeType||'video/webm').split(';')[0];blob=new Blob(recChunks,{type:mime});codecName='MediaRecorder';
  }
  return {blob:blob,mime:mime,ms:gFrame*frameMs,W:W,H:H,frames:gFrame,codec:codecName,live:!useCodec};
 }finally{
  ST=saved;
  hostO.host.remove();
  try{if(enc&&enc.state!=='closed')enc.close();}catch(e){}
  try{if(aenc&&aenc.state!=='closed')aenc.close();}catch(e){}
  try{if(actx)actx.close();}catch(e){}
  try{if(rec&&rec.state!=='inactive')rec.stop();}catch(e){}
 }
}

/* a still of the chosen layout for the panel's preview (same renderer as the video) */
async function renderPreview(o,canvas,moment){
 var rt=o.ratio,lg=logicalFor(rt),F=fontCfg();
 var hostO=makeHost(lg[0],lg[1],F);
 var saved=ST,ES=newState(o.list,o.off);
 ES.capture=true;ES.noWaapi=true;ES.noRaf=true;ES.prm=prmFromVS();ES.logoPos=o.logoPos||VS.logoPos;ES.els={card:hostO.card,layer:hostO.layer};
 try{
  ST=ES;ES.idx=0;ES.tok++;
  await build(0,ES.tok);
  var sc=ES.scene;sc.reg=ES.reg.slice();sc.typed=ES.typed;sc.hue=ES.hue;sc.brand=parseColor(ES.brandCol||'#0A6D9C');if(!sc.tk)sc.tk=ES.themeTok;
  var m=ES.marks||{},t;
  if(moment===0)t=Math.max(0,(m.tB0||6000)-200);else if(moment===1)t=(m.tEnd&&m.tEnd>m.tType0)?m.tEnd+500:(m.tC0||8000)-200;else if(moment===3)t=(m.tHl1||m.tEnd||8000)-250;else t=(m.tCe||12000)-300;
  var cw=canvas.width,chh=canvas.height;
  renderFrame(canvas.getContext('2d'),cw,chh,sc,t,1200,{logo:true,logoPos:o.logoPos||VS.logoPos});
  return {dur:ES.dur};
 }finally{ST=saved;hostO.host.remove();}
}

/* =====================================================================
   4. GENERATE VIDEO PANEL (same building blocks as the V-Card generator)
   ===================================================================== */
function refShort(){return folderSlug();}
function refShort(){return folderSlug();}
var LOGO_POS=[['tl','Top left'],['tr','Top right'],['bl','Bottom left'],['br','Bottom right']];
function openGen(ctx){
 if(GEN)return;
 var f=folder();
 if(!f){toast('The word list was not found');return;}
 if(ctx&&ctx.from==='stage'&&ST&&ST.setIdx!=null){SEL.set=ST.setIdx;SEL.fi=CUR_FI;}
 if(SEL.set==null)SEL.set=0;
 var si=SEL.set,words=setWords(si);
 if(!words.length){toast('That set has no words');return;}
 var total=words.length,B=bounds(total);
 if(ctx&&ctx.from==='stage'&&ST){var ia=B.indexOf(ST.off),ib=B.indexOf(ST.off+ST.list.length);if(ia>=0&&ib>ia){SEL.ia=ia;SEL.ib=ib;}}
 else if(SEL.ib>B.length-1||SEL.ib<=SEL.ia){SEL.ia=0;SEL.ib=B.length-1;}
 var sel={ia:SEL.ia,ib:SEL.ib};
 var saved=lsGet('gen',{})||{};
 var st={
  ratio:RATIOS.find(function(r){return r.id===saved.ratio;})||RATIOS[0],
  quality:QUALITIES.find(function(r){return r.id===saved.quality;})||QUALITIES[1],
  fps:saved.fps||30};
 pushH();lockBody(true);document.body.classList.add('vfl-on');
 var cancelFlag=false,busy=false,resultURL=null;
 function save(){lsSet('gen',{ratio:st.ratio.id,quality:st.quality.id,fps:st.fps});}
 /* preview */
 var cv=h('canvas',{width:300,height:300,'aria-label':'Preview of the first selected word'});
 var cvWrap=h('div',{class:'vc-cv-wrap vfl-cvw',onclick:function(){moment=(moment+1)%3;redrawPreview();}},cv);
 var cap=h('span',{class:'vc-fname'},'Preview \u00b7 tap to see another moment');
 var moment=2,pvTok=0;
 function selList(){var a0=B[sel.ia],b0=B[sel.ib];return {a:a0,b:b0,list:words.slice(a0,b0)};}
 function optsNow(){var r=selList();return {list:r.list,off:r.a,speed:VS.speed,ratio:st.ratio,quality:st.quality,fps:st.fps,logoPos:VS.logoPos};}
 var pvTimer=0;
 function redrawPreview(){clearTimeout(pvTimer);pvTimer=setTimeout(async function(){
   if(busy||!GEN)return;var my=++pvTok;var d=dimsFor(st.ratio,{px:360});cv.width=d[0];cv.height=d[1];
   cvWrap.style.setProperty('--vc-ar',st.ratio.w+' / '+st.ratio.h);cvWrap.style.setProperty('--vc-a',String(st.ratio.w/st.ratio.h));
   try{var o=optsNow();o.list=o.list.slice(0,1);await renderPreview(o,cv,moment);}catch(e){}
 },200);}
 /* range (pre-selected) */
 var RG=makeRange(words,sel,function(){syncAll();});
 /* ratio tiles */
 var rtWrap=h('div',{class:'vc-rts vfl-rts',role:'group','aria-label':'Video size'});
 var rtNote=h('p',{class:'vc-note vc-rt-note'});
 function syncRt(){[].forEach.call(rtWrap.children,function(b,i){b.setAttribute('aria-pressed',String(RATIOS[i]===st.ratio));});rtNote.textContent=st.ratio.name+' '+st.ratio.id+' \u00b7 '+st.ratio.use;}
 RATIOS.forEach(function(r){var m=Math.max(r.w,r.h),iw=Math.round(14*r.w/m),ih=Math.round(14*r.h/m);
   rtWrap.append(h('button',{class:'vc-rt',type:'button','aria-pressed':'false',title:r.name+' '+r.id+' \u00b7 '+r.use,onclick:function(){st.ratio=r;save();syncRt();syncAll();redrawPreview();}},
     h('span',{class:'ic'},h('i',{style:'width:'+iw+'px;height:'+ih+'px'})),h('span',{class:'tx'},h('b',null,r.name),h('small',null,r.id))));});
 /* quality + speed chips */
 var qWrap=h('div',{class:'vc-seg fmt',role:'group','aria-label':'Video quality'});
 QUALITIES.forEach(function(q){qWrap.append(h('button',{class:'vc-chip sm',type:'button','aria-pressed':'false',onclick:function(){st.quality=q;save();syncChips();syncAll();}},q.name+' \u00b7 '+q.px+'p'));});
 var sWrap=h('div',{class:'vc-seg',role:'group','aria-label':'Playback speed'});
 SPEEDS.forEach(function(s){sWrap.append(h('button',{class:'vc-chip sm',type:'button','aria-pressed':'false',onclick:function(){VS.speed=s;lsSet('speed',s);vsSave();syncChips();syncAll();design.refresh();}},fmtSpeed(s)));});
 function syncChips(){
   [].forEach.call(qWrap.children,function(b,i){b.setAttribute('aria-pressed',String(QUALITIES[i]===st.quality));});
   [].forEach.call(sWrap.children,function(b,i){b.setAttribute('aria-pressed',String(SPEEDS[i]===VS.speed));});}
 /* the corner for the always-on app logo */
 var lpWrap=h('div',{class:'vfl-lpos',role:'radiogroup','aria-label':'Logo corner'});
 LOGO_POS.forEach(function(p){lpWrap.append(h('button',{type:'button',class:'vfl-lp '+p[0],role:'radio','aria-checked':'false',title:p[1],'aria-label':p[1],onclick:function(){VS.logoPos=p[0];vsSave();syncLp();redrawPreview();}},h('i')));});
 function syncLp(){[].forEach.call(lpWrap.children,function(b,i){var on=LOGO_POS[i][0]===VS.logoPos;b.setAttribute('aria-checked',String(on));b.classList.toggle('on',on);});lpNote.textContent='IQRA VOCAB logo \u00b7 '+LOGO_POS.filter(function(p){return p[0]===VS.logoPos;})[0][1]+' \u00b7 always on in a video';}
 var lpNote=h('p',{class:'vc-note'});
 /* the same design controls as the settings panel (shared, so the video always matches the slideshow) */
 var design=makeDesign({mode:'video',onChange:function(){syncChips();syncAll();redrawPreview();}});
  var animBtn=h('button',{type:'button',class:'vfl-pvanim','aria-label':'Open the animation studio',onclick:function(){design.openStudio();}},h('span',{html:SVG.spark,style:'display:inline-flex'}),'Animation studio');
 /* summary + actions */
 var info=h('p',{class:'vc-note vfl-est'});
 var bar=h('div',{class:'vfl-bar'},h('i')),stat=h('p',{class:'vc-note vfl-stat'});
 var progWrap=h('div',{class:'vfl-progwrap',hidden:true},bar,stat);
 var resWrap=h('div',{class:'vfl-result',hidden:true});
 var genBtn=h('button',{class:'vc-btn vfl-gobtn',type:'button',onclick:function(){run();}},h('span',{html:SVG.film,style:'display:inline-flex'}),'Generate video');
 var cancelBtn=h('button',{class:'vc-btn alt',type:'button',hidden:true,onclick:function(){cancelFlag=true;cancelBtn.disabled=true;stat.textContent='Stopping...';}},'Cancel');
 function syncAll(){
   var r=selList(),n=r.list.length,d=dimsFor(st.ratio,st.quality);
   var est=n*(20000*((VS.hold+1)/2))/VS.speed;
   var bytes=est/1000*st.quality.br/8*.55;
   info.textContent=n+' word'+(n===1?'':'s')+' \u00b7 '+d[0]+'\u00d7'+d[1]+' \u00b7 '+fmtSpeed(VS.speed)+' \u00b7 about '+fmtDur(est)+(window.VideoEncoder?'':' (recording happens live in this browser)')+' \u00b7 roughly '+fmtBytes(bytes);
   genBtn.disabled=busy||n<1;
 }
 function setBusy(b){busy=b;genBtn.disabled=b;cancelBtn.hidden=!b;cancelBtn.disabled=false;panel.classList.toggle('busy',b);}
 async function run(){
   if(busy)return;cancelFlag=false;resWrap.hidden=true;resWrap.textContent='';if(resultURL){URL.revokeObjectURL(resultURL);resultURL=null;}
   var o=optsNow();if(!o.list.length)return;
   setBusy(true);progWrap.hidden=false;bar.firstChild.style.width='0%';stat.textContent='Preparing...';
   try{
     var res=await generateVideo(o,{cancelled:function(){return cancelFlag;},progress:function(p,txt){bar.firstChild.style.width=Math.round(p*100)+'%';stat.textContent=txt;}});
     bar.firstChild.style.width='100%';
     resultURL=URL.createObjectURL(res.blob);
     var ext=res.mime==='video/mp4'?'mp4':'webm';
     var fn='vocab-flow_'+refShort()+'_set'+(SEL.set+1)+'_'+(o.off+1)+'-'+(o.off+o.list.length)+'.'+ext;
     stat.textContent='Done \u00b7 '+fmtDur(res.ms)+' \u00b7 '+res.W+'\u00d7'+res.H+' \u00b7 '+fmtBytes(res.blob.size);
     var vid=h('video',{class:'vfl-video',controls:true,playsinline:true,preload:'metadata',src:resultURL});
     var saveB=h('button',{class:'vc-btn',type:'button',onclick:function(){var a=h('a',{href:resultURL,download:fn});document.body.append(a);a.click();a.remove();toast('Saved '+fn);}},h('span',{html:SVG.dl,style:'display:inline-flex'}),'Save video');
     var canShare=false;try{canShare=!!(navigator.canShare&&navigator.canShare({files:[new File([res.blob],fn,{type:res.mime})]}));}catch(e){}
     var shareB=canShare?h('button',{class:'vc-btn alt',type:'button',onclick:async function(){try{await navigator.share({files:[new File([res.blob],fn,{type:res.mime})],title:'Vocab Flow'});}catch(e){}}},'Share'):null;
     resWrap.append(h('div',{class:'vfl-vidwrap',style:'aspect-ratio:'+res.W+'/'+res.H},vid),h('div',{class:'vc-save'},saveB,shareB),h('p',{class:'vc-note'},'File: '+fn+(res.live?' (recorded in real time)':' \u00b7 '+res.codec)));
     resWrap.hidden=false;try{resWrap.scrollIntoView({block:'nearest',behavior:'smooth'});}catch(e){}
   }catch(e){
     if(String(e&&e.message)==='cancelled'){stat.textContent='Cancelled. Nothing was saved.';}
     else{stat.textContent='Could not make the video: '+(e&&e.message?e.message:e);}
   }
   setBusy(false);syncAll();redrawPreview();
 }
 var panel=h('div',{class:'vc-panel vfl-genpanel',role:'dialog','aria-modal':'true','aria-label':'Generate video'},
   h('div',{class:'vc-top'},h('div',null,h('h3',null,'Generate video'),h('small',null,'Vocab Flow \u00b7 '+folderName()+' \u00b7 '+unitOf()+' '+(si+1))),h('button',{class:'vc-x',type:'button','aria-label':'Close',onclick:function(){closeGen();},html:SVG.x})),
   h('div',{class:'vc-body'},
     h('div',{class:'vc-stage'},cvWrap,cap,animBtn),
     h('div',{class:'vc-ctl'},
       h('div',{class:'vc-sec'},h('label',null,'Words'),RG.el),
       h('div',{class:'vc-sec'},h('label',null,'Video size'),rtWrap,rtNote),
       h('div',{class:'vc-sec'},h('label',null,'Logo corner'),lpWrap,lpNote),
       h('div',{class:'vc-sec'},h('label',null,'Quality'),qWrap),
       h('div',{class:'vc-sec'},h('label',null,'Playback speed'),sWrap),
       h('div',{class:'vc-sec'},h('label',null,'Look and feel'),design.el,h('p',{class:'vc-note'},'These are the same settings as the slideshow, so the video always matches what you watch.')),
       info,
       h('div',{class:'vc-save'},genBtn,cancelBtn),
       progWrap,resWrap)));
 var ov=h('div',{class:'vc-ov vfl-gen'},h('div',{class:'vc-scrim',onclick:function(){if(!busy)closeGen();}}),panel);
 ['touchstart','touchend','touchcancel'].forEach(function(ev){ov.addEventListener(ev,function(e){e.stopPropagation();},{passive:true});});
 overlayHost().append(ov);
 GEN={ov:ov,busy:function(){return busy;},cancel:function(){cancelFlag=true;},cleanup:function(){if(resultURL)URL.revokeObjectURL(resultURL);clearTimeout(pvTimer);pvTok++;}};
 syncRt();syncChips();syncLp();RG.sync();syncAll();redrawPreview();
 document.addEventListener('keydown',escGen,true);
 function escGen(e){if(!GEN){document.removeEventListener('keydown',escGen,true);return;}if(e.key==='Escape'){e.stopPropagation();if(!busy)closeGen();}}
}
function closeGen(fromBack){
 if(!GEN)return;
 if(GEN.busy()){GEN.cancel();}
 GEN.cleanup();GEN.ov.remove();GEN=null;
 if(!SHEET&&!STAGE){lockBody(false);document.body.classList.remove('vfl-on');if(!fromBack)popH();}
}

/* =====================================================================
   THE LIVE MEMORY QUIZ
   A continuation of the show, inside the same card. It only ever uses the words of the
   current session (ST.list), their own records, and the same distractor rules as the app's
   quiz engine, restricted to those words. Nothing here is tied to a folder or a set.
   ===================================================================== */
var QTYPES={
 gap:{label:'Fill in the blank',field:'w'},
 wd:{label:'Choose the English meaning',field:'d'},
 wb:{label:'Choose the Bangla meaning',field:'b'},
 dw:{label:'Which word matches this meaning?',field:'w'},
 bw:{label:'Which word has this Bangla meaning?',field:'w'},
 sm:{label:'What does the highlighted word mean here?',field:'d'}};
var FB_CORRECT={
 minimal:['Correct.','Exactly right.','Well recalled.','That\u2019s it.','Precisely.','Right on target.'],
 festive:['Brilliant! You remembered it perfectly.','Fantastic! That one is yours now.','Hooray! Spot on!','Superb! Let\u2019s celebrate that one.','Wonderful! Another word mastered.','What a recall! Bravo!'],
 academic:['Excellent recall. Your vocabulary is growing.','Well reasoned. That is the precise meaning.','Accurate and confident. Scholarly work.','A strong command of that word.','Rigorous recall. Keep building on it.','Distinguished work on that one.'],
 calm:['Nicely done. That one settled in well.','Good. It\u2019s sticking with you.','Steady and sure. Lovely.','That memory is taking root.','Well remembered. Take a breath and carry on.','Quietly excellent.'],
 dynamic:['Excellent recall! Keep that momentum going.','Yes! You\u2019re on a roll!','Sharp! On to the next one.','Lightning recall!','You\u2019re flying. Keep it up!','Nailed it! Don\u2019t stop now.'],
 luxe:['Exquisite. A word well kept.','Impeccable recall.','Elegantly answered.','A refined answer. Splendid.','Beautifully done.','Flawless. Truly polished.'],
 playful:['Ding ding ding! Right answer!','Look at you go!','Bullseye! Smart cookie.','You really know your words!','Gold star for you!','Ha! You got that one with style.']};
var FB_CAT_FX={minimal:['ring','shimmer'],festive:['confetti','stars'],academic:['border','ring'],calm:['bubbles','ring'],dynamic:['stars','confetti'],luxe:['shimmer','sparkle'],playful:['confetti','bubbles']};
var FB_WRONG=['Good try! Every attempt helps you learn.','Don\u2019t lose heart. Now you\u2019ll remember this word better.','Not quite this time, but you\u2019re making progress!','That\u2019s how memories form. Let\u2019s look at it together.','No worries. This word is about to stick.','Almost there. Let\u2019s see it once more.','Learning in progress. Watch this one closely.','A good attempt. Let\u2019s lock this word in.','That\u2019s fine. Seeing it now makes it yours later.','Close enough to learn from. Here is the answer.'];
var FB_WRONG_FX=['bubbles','ring','glow'];
var FB_DONE=[
 {min:90,msgs:['Outstanding recall. You remembered {c} of {n} questions.','That was a superb memory run: {c} of {n} correct.']},
 {min:70,msgs:['Strong recall: {c} of {n} correct. A little review will polish the rest.','Well done. {c} of {n} correct and a solid base to build on.']},
 {min:50,msgs:['A good start: {c} of {n} correct. Each pass makes these words stick more.','You\u2019re getting there. {c} of {n} correct, and the missed words are fresher in mind now.']},
 {min:0,msgs:['{c} of {n} this time. These words were new, and seeing them again will help.','A fair first pass: {c} of {n}. Try again and watch the number climb.']}];

function reducedNow(){try{return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);}catch(e){return false;}}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function pickNot(arr,avoid,n){var ok=arr.filter(function(x){return avoid.indexOf(x)<0;});if(!ok.length)ok=arr;return ok[Math.floor(Math.random()*ok.length)];}
function nonEmpty(s){return s!=null&&String(s).trim().length>0;}

/* ---------- the question builder (the app's own distractor rules, limited to the session's words) ---------- */
function simDefSafe(a,b){try{var f=A().quiz.simDef;return f?f(a,b):0;}catch(e){return 0;}}
function qSentenceFor(w,needH){
 var xs=w.x||[],c=[];
 for(var i=0;i<xs.length;i++){var x=xs[i];if(!x||!x.s||!x.s.length||x.l)continue;
   var hasH=x.s.some(function(sg){return sg[0]==='h'&&nonEmpty(sg[1]);});
   if(!needH||hasH)c.push(i);}
 if(!c.length){for(var k=0;k<xs.length;k++){var y=xs[k];if(y&&y.s&&y.s.some(function(sg){return sg[0]==='h'&&nonEmpty(sg[1]);}))c.push(k);}}
 if(needH&&window.iqForm){var good=c.filter(function(i){return iqForm.fits(xs[i],w);});if(good.length)c=good;}
 return c.length?c[Math.floor(Math.random()*c.length)]:-1;}
function qDistractors(w,pool,n,field,strict){
 var val=function(x){return field==='w'?lc(x):field==='d'?x.d:x.b;};
 var base=function(x){return x.i!==w.i&&nonEmpty(val(x))&&String(val(x)).trim().toLowerCase()!==String(val(w)).trim().toLowerCase()&&!lc(x).startsWith(lc(w).slice(0,5))&&!lc(w).startsWith(lc(x).slice(0,5))&&(!strict||field!=='d'||simDefSafe(w.d,x.d)<.5);};
 var c=pool.filter(base),out=shuf(c.filter(function(x){return x.t===w.t;})).slice(0,n);
 if(out.length<n)out=out.concat(shuf(c.filter(function(x){return out.indexOf(x)<0;})).slice(0,n-out.length));
 if(out.length<n&&strict&&field==='d'){var loose=pool.filter(function(x){return x.i!==w.i&&nonEmpty(x.d)&&out.indexOf(x)<0&&x.d!==w.d;});out=out.concat(shuf(loose).slice(0,n-out.length));}
 /* options must all read differently */
 var seen={},res=[];out.forEach(function(x){var k=String(val(x)).trim().toLowerCase();if(!seen[k]){seen[k]=1;res.push(x);}});
 return res;}
function qBuild(list,bnOn){
 var pool=list.filter(function(w){return w&&w.i!=null&&nonEmpty(w.w);});
 var ids={};pool.forEach(function(w){ids[w.i]=1;});
 var cache={};
 function build1(w,type){
   var def=QTYPES[type],field=def.field,d,ex=-1;
   if(type==='gap'){ex=qSentenceFor(w,true);if(ex<0)return null;}
   else if(type==='sm'){if(!nonEmpty(w.d))return null;ex=qSentenceFor(w,true);if(ex<0)return null;}
   else if(type==='wd'||type==='dw'){if(!nonEmpty(w.d))return null;}
   else if(type==='wb'||type==='bw'){if(!bnOn||!nonEmpty(w.b))return null;}
   d=qDistractors(w,pool,3,field,field==='d');
   if(d.length<1)return null;
   var opts=shuf([w].concat(d)).map(function(x){return x.i;});
   return {wid:w.i,type:type,ex:ex,opts:opts};}
 var types=['gap','wd','dw','sm'].concat(bnOn?['wb','bw']:[]);
 var count={};types.forEach(function(t){count[t]=0;});
 var qs=[],keyset={};
 function add(w,exclude){
   var cand=[];types.forEach(function(t){if(exclude&&exclude.indexOf(t)>=0)return;var q=cache[w.i+t]||(cache[w.i+t]=build1(w,t));if(q)cand.push(t);});
   if(!cand.length)return null;
   var m=Math.min.apply(null,cand.map(function(t){return count[t];}));
   var best=shuf(cand.filter(function(t){return count[t]===m;}));
   var t=best[0],q=cache[w.i+t];
   var key=w.i+'|'+t+'|'+q.ex;if(keyset[key])return null;keyset[key]=1;
   count[t]++;qs.push(q);return t;}
 var order=shuf(pool),firstT={};
 order.forEach(function(w){var t=add(w);if(t)firstT[w.i]=t;});
 if(order.length<=8){order.forEach(function(w){if(firstT[w.i])add(w,[firstT[w.i]]);});}
 qs=shuf(qs).slice(0,30);
 /* never the same word twice in a row, where it can be avoided */
 for(var i=1;i<qs.length;i++){if(qs[i].wid===qs[i-1].wid){for(var j=i+1;j<qs.length;j++){if(qs[j].wid!==qs[i-1].wid&&(j+1>=qs.length||qs[j].wid!==qs[i].wid)){var t=qs[i];qs[i]=qs[j];qs[j]=t;break;}}}}
 return qs;}

/* ---------- the practice builder (V Flow buttons on a set page): every word of the set once, five choices, one focus per button ---------- */
function qBuildPractice(list,kind,bnOn){
 var pool=list.filter(function(w){return w&&w.i!=null&&nonEmpty(w.w);});
 var dpool=pool;
 if(pool.length<8){try{var ff2=folder();if(ff2&&ff2.words)dpool=ff2.words.filter(function(w){return w&&w.i!=null&&nonEmpty(w.w);});}catch(e){}}
 var order=shuf(pool),qs=[];
 function mk(w,type){
   var field=QTYPES[type].field,ex=-1;
   if(type==='gap'||type==='sm'){ex=qSentenceFor(w,true);if(ex<0)return null;}
   if((type==='wd'||type==='dw'||type==='sm')&&!nonEmpty(w.d))return null;
   var d=qDistractors(w,dpool,4,field,field==='d');
   if(d.length<1)return null;
   return {wid:w.i,type:type,ex:ex,opts:shuf([w].concat(d)).map(function(x){return x.i;})};}
 order.forEach(function(w,k){
   var seq;
   if(kind==='gap')seq=['gap','dw'];                                       /* Fill the gaps: sentences with a blank (a word-for-meaning question only when a word has no sentence) */
   else if(kind==='closest')seq=(k%3===2)?['sm','wd','dw']:['wd','dw'];    /* Closest meaning: the word, or the word inside a sentence, and its meaning */
   else seq=(k%2===0)?['gap','dw','wd']:((k%4===1)?['wd','sm','dw']:['sm','wd','dw']);   /* both together */
   for(var j=0;j<seq.length;j++){var q=mk(w,seq[j]);if(q){qs.push(q);break;}}
 });
 return shuf(qs);}

/* ---------- session state, pause-aware timers and animations ---------- */
function qNewSession(list){
 var bnOn=!!(ST.prm&&ST.prm.keep?ST.prm.keep.bn:VS.keep.bn);
 var q=ST.q||{};
 var byId={};list.forEach(function(w){byId[w.i]=w;});
 if(ST.practice&&list.length<8){try{var ff=folder();(ff&&ff.words||[]).forEach(function(w){if(w&&w.i!=null&&!byId[w.i])byId[w.i]=w;});}catch(e){}}
 ST.q={list:list,byId:byId,qs:(ST.practice?qBuildPractice(list,ST.practice.kind,bnOn):qBuild(list,bnOn)),idx:0,correct:0,wrong:0,skipped:0,attempted:0,log:[],locked:false,timers:[],anims:[],fx:[],root:null,scene:'',
   hist:q.hist||{cats:[],msgs:[],fx:[],styles:[],wrongMsgs:[],revA:[],revB:[]},sessions:(q.sessions||0)+1,wrongIds:[]};
 return ST.q;}
function qLater(ms,fn){
 var Q=ST.q;if(!Q)return null;
 var t={fn:fn,rem:Math.max(0,ms)*QSLO/Math.max(.25,ST.speed),id:0,start:0,dead:false};
 Q.timers.push(t);if(ST.playing)qArm(t);return t;}
function qArm(t){t.start=performance.now();t.id=setTimeout(function(){if(t.dead)return;t.dead=true;var Q=ST&&ST.q;if(Q)Q.timers=Q.timers.filter(function(x){return x!==t;});t.fn();},t.rem);}
function qCancelTimers(){var Q=ST&&ST.q;if(!Q)return;Q.timers.forEach(function(t){t.dead=true;clearTimeout(t.id);});Q.timers=[];}
function qAnim(el,kf,o){
 var Q=ST.q;if(!el||!el.animate||!Q)return null;o=o||{};
 var k=reducedNow()?.35:1,sp=Math.max(.25,ST.speed);
 var a;try{a=el.animate(kf,{duration:Math.max(1,(o.d||400)*k*QSLO/sp),delay:(o.delay||0)*k*QSLO/sp,easing:o.ease||'cubic-bezier(.2,.8,.2,1)',fill:o.fill||'both',iterations:o.loop?Infinity:1});}catch(e){return null;}
 Q.anims.push(a);if(!ST.playing)a.pause();
 a.onfinish=function(){if(ST.q)ST.q.anims=ST.q.anims.filter(function(x){return x!==a;});};
 return a;}
function qKillAnims(){var Q=ST&&ST.q;if(!Q)return;Q.anims.forEach(function(a){try{a.cancel();}catch(e){}});Q.anims=[];Q.fx.forEach(function(n){if(n.parentNode)n.remove();});Q.fx=[];}
function qPlayState(on){
 var Q=ST&&ST.q;if(!Q)return;
 if(on){Q.timers.forEach(function(t){if(!t.dead&&!t.id)qArm(t);});Q.anims.forEach(function(a){try{a.play();}catch(e){}});if(Q.root)Q.root.classList.remove('paused');}
 else{Q.timers.forEach(function(t){if(t.dead||!t.id)return;clearTimeout(t.id);t.rem=Math.max(0,t.rem-(performance.now()-t.start));t.id=0;});Q.anims.forEach(function(a){try{a.pause();}catch(e){}});if(Q.root)Q.root.classList.add('paused');}}
function qSeq(steps){var at=0;steps.forEach(function(s){at+=s[0];qLater(at,s[1]);});}
function qCleanup(){qCancelTimers();qKillAnims();if(ST){var Q=ST.q;if(Q){Q.root=null;Q.locked=false;}}}
function qLeave(){
 qCleanup();if(!ST)return;ST.q=null;ST.phase='show';
 if(ST.els.layer)ST.els.layer.textContent='';
 if(ST.els.cwrap)ST.els.cwrap.classList.remove('inquiz');
 setSegs(ST.list.length);qSetNav();}
function qSetNav(){
 if(!ST)return;var quiz=ST.phase!=='show';
 [ST.els.btnPrev,ST.els.fsPrev].forEach(function(b){if(!b)return;b.disabled=quiz;b.classList.toggle('dis',quiz);b.title=quiz?'Not available during the quiz':'';});
 [ST.els.btnNext,ST.els.fsNext].forEach(function(b){if(!b)return;b.setAttribute('aria-label',ST.phase==='quiz'?'Skip or continue':'Next word');});
}

/* ---------- theme, decoration and layout for the quiz scenes ---------- */
function qTheme(w){
 var hue=w?hueOf(w):230,vi=w?(w.i|0):((ST.seed||0)+3);
 var TK=themeTokens(ST.prm?ST.prm.theme:VS.theme,vi,hue);
 if(STAGE){applyTheme(STAGE,TK);STAGE.style.setProperty('--vt-wipe',TK.wipe);}
 ST.els.card.style.background=tokBgCss(TK);ST.els.card.style.setProperty('--h',TK.hue);
 ST.themeTok=TK;return TK;}
function qLayout(){
 var L=ST&&ST.els.layer;if(!L)return;
 var cw=L.clientWidth,ch=L.clientHeight;if(!cw||!ch)return;
 var wide=cw/ch>1.3,u=wide?Math.min(cw,ch*.9):Math.min(cw,ch*.64),F=(ST.prm&&ST.prm.fonts)||fontCfg();
 L.style.setProperty('--qu',u+'px');L.style.setProperty('--qpad',Math.round(clamp(u*.062,14,30))+'px');
 L.style.setProperty('--qzw',F.zw);L.style.setProperty('--qze',F.ze);L.style.setProperty('--qzb',F.zb);L.style.setProperty('--qzs',F.zs);
 var ws=Math.round(Math.min(cw,ch)*.74),wm=L.querySelector('.vfl-wm');
 if(wm){wm.style.width=wm.style.height=ws+'px';wm.style.left=Math.round((cw-ws)/2)+'px';wm.style.top=Math.round((ch-ws)/2)+'px';}
 if(ST.q&&ST.q.root){ST.q.root.classList.toggle('wide',wide);qFit();}
}
function qMount(cls){
 var Q=ST.q,L=ST.els.layer,card=ST.els.card;
 qKillAnims();L.textContent='';card.querySelectorAll(':scope>.ghl').forEach(function(n){n.remove();});
 /* the Arabic ghost letter and the app-logo watermark are permanent design elements of every card */
 var lb=h('div',{class:'ghl','aria-hidden':'true'},h('span',{class:'ghost ar'},'\u0625\u0642\u0631\u0623')),lt=h('div',{class:'ghl gt','aria-hidden':'true'},h('span',{class:'ghost ar gt'},'\u0625\u0642\u0631\u0623'));
 card.prepend(lb);card.append(lt);
 var dark=lumOf((ST.themeTok||{a:'#FFFFFF'}).a)<.35;
 var wm=h('div',{class:'vfl-wm qwm','aria-hidden':'true',html:WM_SVG});wm.style.opacity=dark?'.085':'.07';if(dark)wm.style.color='#FFFFFF';
 var root=h('div',{class:'vfl-q '+(cls||'')});L.append(wm,root);
 Q.root=root;ST.els.cwrap.classList.add('inquiz');
 if(!ST.playing)root.classList.add('paused');
 qLayout();return root;}
function qFit(){
 var Q=ST&&ST.q;if(!Q||!Q.root)return;var inner=Q.root.querySelector('.vfl-qin');if(!inner)return;
 var k=1;inner.style.setProperty('--qk',1);
 while(inner.scrollHeight>inner.clientHeight+1&&k>.48){k-=.06;inner.style.setProperty('--qk',k.toFixed(2));}
 try{pvBalance(Q.root,inner);}catch(e){}
}
function qApplyDesign(){
 var Q=ST&&ST.q;if(!ST)return;
 if(STAGE)applyFontVars(STAGE,ST.prm&&ST.prm.fonts);
 var w=Q&&Q.cur?Q.byId[Q.cur.wid]:null;qTheme(w);qLayout();}
function qRelayout(){qLayout();}

/* ---------- small renderers ---------- */
function bnOnNow(){return !!(ST.prm&&ST.prm.keep?ST.prm.keep.bn:VS.keep.bn);}
function sentDom(w,exIdx,mode){
 var x=(w.x||[])[exIdx];var box=h('span',{class:'qs-sent'});if(!x||!x.s)return box;
 x.s.forEach(function(sg){
   var kind=sg[0],txt=String(sg[1]||'');if(!txt)return;
   if(kind==='h'){
     if(mode==='blank')box.append(h('span',{class:'qblank'},'\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0'));
     else box.append(h('mark',null,txt));
   }else if(kind==='g'){var gw=h('span',{class:'gw'},txt);if(mode!=='blank'&&bnOnNow()&&nonEmpty(sg[2]))gw.append(h('span',{class:'g'},sg[2]));box.append(gw);}
   else{if(mode==='blank'){txt=txt.replace(/\s*\(\*[^)]*\)/g,'').replace(/\s*\([^)]*[\u0980-\u09FF][^)]*\)\*?/g,'');if(!txt)return;}box.append(document.createTextNode(txt));}});
 return box;}
function wordFont(w){return h('span',{class:'qw'},lc(w));}
function stemDom(q,w){
 var t=q.type,st=h('div',{class:'qstem'});
 if(t==='gap'){st.append(h('div',{class:'qs'},sentDom(w,q.ex,'blank')));}
 else if(t==='sm'){st.append(h('div',{class:'qs'},sentDom(w,q.ex,'mark')));}
 else if(t==='wd'||t==='wb'){
   st.append(h('div',{class:'qhead'},h('span',{class:'qword'},lc(w))));
   var meta=h('div',{class:'qmeta'});
   if(ST.prm.keep.pos&&w.t)meta.append(h('span',{class:'pill brand'},POS[w.t]||w.t));
   if(ST.prm.keep.pron&&nonEmpty(w.p)){var pn=h('span',{class:'pron'});splitInto(pn,'/ '+w.p+' /','en',stressCls);meta.append(pn);}
   if(meta.childNodes.length)st.append(meta);}
 else if(t==='dw'){st.append(h('div',{class:'qdef'},w.d));}
 else if(t==='bw'){st.append(h('div',{class:'qbn'},w.b));}
 return st;}
function optLabel(q,wid){var o=ST.q.byId[wid],f=QTYPES[q.type].field;return f==='w'?lc(o):f==='d'?o.d:o.b;}
/* meanings under each choice: follows the sidebar's "Meaning under each word" and "Bangla meaning too" switches. The language already used as the stem is left out so the answer is never given away. */
function optMeans(q,wid){
 try{
  var a=A(),pf=(a&&a.P&&a.P.prefs)||{},o=ST.q.byId[wid],f=QTYPES[q.type].field,box=null;
  if(!o)return null;
  var add=function(c,t){if(!box)box=h('span',{class:'vfl-om'});box.append(h('span',{class:c},t));};
  if(pf.meanings&&f!=='d'&&q.type!=='dw'&&nonEmpty(o.d))add('om-e',o.d);
  if(pf.bn&&f!=='b'&&q.type!=='bw'&&nonEmpty(o.b))add('om-b',o.b);
  return box;
 }catch(e){return null;}}
/* the small i beside every choice: the word's details, shown inside Vocab Flow */
function optInfoBtn(wid){
 return h('button',{type:'button',class:'vfl-oi','aria-label':'Word details',title:'Word details',onclick:function(e){e.stopPropagation();openOptInfo(wid);}},'i');}
function closeOptInfo(){var o=STAGE&&STAGE.querySelector('.vfl-oi-ov');if(o)o.remove();}
function openOptInfo(wid){
 var Q=ST&&ST.q;if(!Q||!STAGE||STAGE.querySelector('.vfl-oi-ov'))return;
 var w=Q.byId[wid];if(!w)return;
 try{snd('tick');}catch(e){}
 var box=recapDom(w,true,false);
 if(!box.querySelector('.rc-bn')&&nonEmpty(w.b)){var bn=h('div',{class:'rc-bn'},w.b),ex=box.querySelector('.rc-ex');if(ex)box.insertBefore(bn,ex);else box.append(bn);}
 var ov=h('div',{class:'vfl-oi-ov',role:'dialog','aria-modal':'true','aria-label':'Word details',onclick:function(e){if(e.target===ov)closeOptInfo();}},
   h('div',{class:'vfl-oi-box'},box,h('button',{type:'button',class:'ex-btn pri',onclick:closeOptInfo},'Close')));
 STAGE.append(ov);
 qAnim(ov,[{opacity:0},{opacity:1}],{d:180});
}
function qPic(box,w){var P=window.__iqfPic;if(!P||!P.get)return;var c=P.get(w.w,CUR_FI),n=0;(function wait(){
 if(c.st==='ok'&&c.src){var im=new Image();im.alt='';im.className='qrc-pic';im.style.cssText='display:block;flex:none;width:min(22vh,190px);height:min(22vh,190px);object-fit:cover;margin:12px auto 4px;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.18)';im.src=c.src;box.append(im);rcFit(box);if(im.animate)im.animate([{opacity:0,transform:'translateX(48px)'},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.16,1,.3,1)'});return;}
 if(c.st!=='fail'&&n++<60)setTimeout(wait,120);})();}
/* shrink the card's text (and only on very short screens the picture) until card + Continue fit without scrolling */
function rcFit(box){setTimeout(function(){var W=box.closest&&box.closest('.vfl-qrw');if(!W)return;var k=1,pic=box.querySelector('.qrc-pic'),z=pic?pic.offsetHeight:0;box.style.setProperty('--rk',1);
  while(W.scrollHeight>W.clientHeight+1&&k>.8){k-=.04;box.style.setProperty('--rk',k.toFixed(2));}
  while(pic&&W.scrollHeight>W.clientHeight+1&&z>120){z-=8;pic.style.width=pic.style.height=z+'px';}},30);}
function recapDom(w,withEx,compact){var box=recapDom0(w,withEx,compact);qPic(box,w);rcFit(box);return box;}
function recapDom0(w,withEx,compact){
 var box=h('div',{class:'qrecap'+(compact?' compact':'')});
 var top=h('div',{class:'rc-top'},h('span',{class:'rc-word'},lc(w)));
 if(ST.prm.keep.pos&&w.t)top.append(h('span',{class:'pill brand'},POS[w.t]||w.t));
 box.append(top);
 if(ST.prm.keep.pron&&nonEmpty(w.p)){var pn=h('span',{class:'pron rc-pron'});splitInto(pn,'/ '+w.p+' /','en',stressCls);top.append(pn);}
 if(nonEmpty(w.d))box.append(h('div',{class:'rc-en'},w.d));
 if(bnOnNow()&&nonEmpty(w.b))box.append(h('div',{class:'rc-bn'},w.b));
 if(withEx){var ei=qSentenceFor(w,false);if(ei>=0){
   /* Quick revision: two example sentences (one if the word has only one) */
   box.insertBefore(h('div',{class:'rc-tag'},'Quick revision'),box.firstChild);
   /* one example at a time; the side button shows the next one */
   var list=[ei].concat((w.x||[]).map(function(x,j){return j;}).filter(function(j){var x=w.x[j];return j!==ei&&x&&x.s&&x.s.some(function(g){return g[0]==='h';});}));
   var at=0,ex=h('div',{class:'rc-ex'},sentDom(w,list[0],'mark')),row=h('div',{class:'rc-exrow'},ex);
   if(list.length>1){var num=h('small',null,'1/'+list.length);
     row.append(h('button',{type:'button',class:'rc-next','aria-label':'Next example',onclick:function(e){e.stopPropagation();at=(at+1)%list.length;ex.textContent='';ex.append(sentDom(w,list[at],'mark'));ex.scrollTop=0;num.textContent=(at+1)+'/'+list.length;}},h('b',null,'\u203a'),num));}
   box.append(row);}}
 return box;}

/* ---------- feedback styles (messages and effects), never repeating back-to-back ---------- */
function qPickFeedback(ok){
 var H=ST.q.hist,r={};
 if(ok){
   var cats=Object.keys(FB_CORRECT);r.cat=pickNot(cats,H.cats.slice(-2));H.cats.push(r.cat);
   r.msg=pickNot(FB_CORRECT[r.cat],H.msgs.slice(-6));H.msgs.push(r.msg);
   r.fx=pickNot(FB_CAT_FX[r.cat],H.fx.slice(-1));H.fx.push(r.fx);
   r.style=pickNot(['rise','fade','letters'],H.styles.slice(-1));H.styles.push(r.style);
 }else{
   r.cat='recovery';r.msg=pickNot(FB_WRONG,H.wrongMsgs.slice(-4));H.wrongMsgs.push(r.msg);
   r.fx=pickNot(FB_WRONG_FX,H.fx.slice(-1));H.fx.push(r.fx);
   r.style=pickNot(['rise','fade'],H.styles.slice(-1));H.styles.push(r.style);}
 return r;}
function fxColors(){var cs=getComputedStyle(STAGE);return [cs.getPropertyValue('--brand'),cs.getPropertyValue('--amber'),cs.getPropertyValue('--act'),cs.getPropertyValue('--brand-line')].map(function(c){return (c||'').trim()||'#2338C9';});}
function runFx(name,host){
 var Q=ST.q;if(!Q||!host||!host.animate)return;
 var red=reducedNow(),col=fxColors(),W=host.clientWidth||300,Hh=host.clientHeight||500;
 var layer=h('div',{class:'vfl-fx','aria-hidden':'true'});host.append(layer);Q.fx.push(layer);
 var add=function(cls,css){var e=h('i',{class:cls});e.style.cssText=css;layer.append(e);return e;};
 try{
 if(red&&name!=='ring')name='ring';
 if(name==='confetti'){
   for(var i=0;i<26;i++){var c=col[i%col.length],x=W*(.15+Math.random()*.7),e=add('cf','left:'+x+'px;top:-14px;background:'+c+';width:'+(6+Math.random()*5)+'px;height:'+(9+Math.random()*8)+'px;');
     qAnim(e,[{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:'translate('+((Math.random()-.5)*160)+'px,'+(Hh*(.55+Math.random()*.45))+'px) rotate('+(360+Math.random()*540)+'deg)',opacity:.9,offset:.8},{transform:'translate('+((Math.random()-.5)*190)+'px,'+(Hh+30)+'px) rotate(720deg)',opacity:0}],{d:1500+Math.random()*900,delay:Math.random()*260,ease:'cubic-bezier(.3,.6,.4,1)'});}}
 else if(name==='ring'){
   for(var r=0;r<3;r++){var e2=add('rg','left:50%;top:44%;border-color:'+col[0]+';');
     qAnim(e2,[{transform:'translate(-50%,-50%) scale(.2)',opacity:.7},{transform:'translate(-50%,-50%) scale('+(2.4+r*.6)+')',opacity:0}],{d:1100+r*220,delay:r*170,ease:'cubic-bezier(.2,.6,.3,1)'});}}
 else if(name==='sparkle'){
   for(var s=0;s<14;s++){var e3=add('sp','left:'+(W*(.1+Math.random()*.8))+'px;top:'+(Hh*(.18+Math.random()*.5))+'px;background:'+col[1+s%2]+';');
     qAnim(e3,[{transform:'scale(0) rotate(0deg)',opacity:0},{transform:'scale(1) rotate(90deg)',opacity:1,offset:.4},{transform:'scale(0) rotate(180deg)',opacity:0}],{d:900+Math.random()*500,delay:Math.random()*600});}}
 else if(name==='border'){
   var e4=add('bd','inset:6px;border-color:'+col[0]+';');
   qAnim(e4,[{opacity:0,transform:'scale(.97)',boxShadow:'0 0 0 0 '+col[0]},{opacity:1,transform:'scale(1)',boxShadow:'0 0 26px 2px '+col[0],offset:.45},{opacity:0,transform:'scale(1.01)',boxShadow:'0 0 0 0 '+col[0]}],{d:1500});}
 else if(name==='shimmer'){
   var e5=add('sh','');
   qAnim(e5,[{transform:'translateX(-120%) skewX(-18deg)',opacity:0},{opacity:1,offset:.3},{transform:'translateX(260%) skewX(-18deg)',opacity:0}],{d:1400,ease:'cubic-bezier(.4,.1,.3,1)'});}
 else if(name==='bubbles'){
   for(var b=0;b<12;b++){var sz=8+Math.random()*16,e6=add('bb','left:'+(W*Math.random())+'px;bottom:-24px;width:'+sz+'px;height:'+sz+'px;border-color:'+col[b%col.length]+';');
     qAnim(e6,[{transform:'translateY(0)',opacity:0},{opacity:.8,offset:.2},{transform:'translateY('+(-(Hh*(.5+Math.random()*.5)))+'px)',opacity:0}],{d:1800+Math.random()*1200,delay:Math.random()*500,ease:'ease-out'});}}
 else if(name==='stars'){
   for(var t=0;t<18;t++){var ang=t/18*Math.PI*2,dist=70+Math.random()*120,e7=add('st','left:50%;top:44%;background:'+col[t%col.length]+';');
     qAnim(e7,[{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:'translate(calc(-50% + '+(Math.cos(ang)*dist)+'px),calc(-50% + '+(Math.sin(ang)*dist)+'px)) scale(1)',opacity:0}],{d:900+Math.random()*400,ease:'cubic-bezier(.1,.7,.3,1)'});}}
 else if(name==='glow'){
   var e8=add('gl','');qAnim(e8,[{opacity:0},{opacity:.9,offset:.4},{opacity:0}],{d:1400});}
 }catch(e){}
}

/* ---------- the end-of-show question ---------- */
function startAsk(){
 if(!ST)return;
 setPlaying(false);cancelAnimationFrame(ST.raf);ST.tok++;teardownAnims();ST.ready=false;ST.building=false;
 ST.phase='ask';ST.done=false;
 var Q=qNewSession(ST.list);
 setSegs(1);ST.els.seg[0].classList.add('done');
 qSetNav();setPlaying(true);
 qRenderAsk(true);
}
function qRenderAsk(animate){
 var Q=ST.q,n=Q.qs.length,m=ST.list.length;
 qTheme(null);
 var root=qMount('qask');
 var titles=['Ready to see how much you\u2019ve remembered?','Ready to see how much has stayed with you?','Shall we see how much you\u2019ve remembered?'];
 var title=titles[(ST.seed||0)%3===2?2:0];   /* the main wording most of the time, a close variant now and then */
 var yes=n?h('button',{type:'button',class:'vfl-qb yes',onclick:function(){snd('yes');qBeginQuiz();}},h('b',null,'Yes'),h('span',null,'Test my memory')):null;
 var no=h('button',{type:'button',class:'vfl-qb no',onclick:function(){snd('no');qFinishNo();}},h('b',null,n?'No':'Finish'),h('span',null,'Finish show'));
 var inner=h('div',{class:'vfl-qin qa'},
   h('div',{class:'qa-eyebrow'},'Memory check'),
   h('h2',{class:'qa-title'},n?title:'This set has no quiz questions'),
   h('p',{class:'qa-sub'},n?n+' quick question'+(n===1?'':'s')+' about the '+m+' word'+(m===1?'':'s')+' you just met.':'The selected words do not have enough data for a quiz. You can finish the show.'),
   h('div',{class:'qa-btns'},yes,no));
 root.append(inner);Q.scene='ask';Q.cur=null;
 setTitles('Memory check',n+' question'+(n===1?'':'s'));
 qFit();
 if(animate){
   snd('intro');
   var v=(ST.seed||0)%3;
   var kfs=[[{opacity:0,transform:'translateY(26px) scale(.98)'},{opacity:1,transform:'none'}],[{opacity:0,transform:'scale(.9)',filter:'blur(10px)'},{opacity:1,transform:'none',filter:'blur(0)'}],[{opacity:0,clipPath:'inset(0 0 100% 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}]][v];
   [inner.querySelector('.qa-eyebrow'),inner.querySelector('.qa-title'),inner.querySelector('.qa-sub')].forEach(function(e,i){qAnim(e,kfs,{d:620,delay:120+i*140});});
   [yes,no].forEach(function(b,i){if(b)qAnim(b,[{opacity:0,transform:'translateX('+(i?52:-52)+'px) scale(.94)'},{opacity:1,transform:'none'}],{d:520,delay:420+i*90,ease:QM.spring,fill:'backwards'});});
   if(yes)qAnim(yes.querySelector('b'),[{transform:'scale(1)'},{transform:'scale(1.07)'},{transform:'scale(1)'}],{d:1800,delay:1500,loop:true,ease:'ease-in-out'});
 }
}
function qFinishNo(){
 var Q=ST.q;if(!Q||Q.scene==='closing')return;
 qCancelTimers();qKillAnims();Q.scene='closing';
 var root=qMount('qclose');
 var inner=h('div',{class:'vfl-qin qa'},h('div',{class:'qc-ico',html:SVG.check}),h('h2',{class:'qa-title'},'Show complete'),h('p',{class:'qa-sub'},'Well done for giving these words your time.'));
 root.append(inner);setTitles('Show complete','Well done');
 qAnim(inner.querySelector('.qc-ico'),[{opacity:0,transform:'scale(.4) rotate(-30deg)'},{opacity:1,transform:'scale(1) rotate(0)'}],{d:700,ease:'cubic-bezier(.2,1.3,.4,1)'});
 qAnim(inner.querySelector('.qa-title'),[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{d:600,delay:300});
 qAnim(inner.querySelector('.qa-sub'),[{opacity:0},{opacity:1}],{d:600,delay:600});
 runFx('ring',ST.els.layer);
 qLater(2300,function(){if(!ST||!ST.q)return;qCleanup();finish();});
}

/* ---------- the quiz ---------- */
function qBeginQuiz(){
 var Q=ST.q;if(!Q||!Q.qs.length)return;
 qCancelTimers();qKillAnims();
 if(!ST.playing)setPlaying(true);
 ST.phase='quiz';Q.idx=0;Q.correct=Q.wrong=Q.skipped=Q.attempted=0;Q.log=[];Q.wrongIds=[];Q.locked=false;
 setSegs(Q.qs.length);qSetNav();
 var inner=Q.root&&Q.root.querySelector('.vfl-qin');
 if(inner){qAnim(inner,[{opacity:1,transform:'none',filter:'blur(0)'},{opacity:0,transform:'scale(1.05)',filter:'blur(8px)'}],{d:260});qLater(270,function(){qRenderQuestion(0,true);});}
 else qRenderQuestion(0,true);
}
function qNormalize(q){
 /* if Bangla was switched off after the quiz began, a Bangla question becomes its English twin: never expose a hidden Bangla meaning */
 if(!bnOnNow()){if(q.type==='wb')return {wid:q.wid,type:'wd',ex:-1,opts:q.opts};if(q.type==='bw')return {wid:q.wid,type:'dw',ex:-1,opts:q.opts};}
 return q;}
function qUpdateScore(root){
 var Q=ST.q,s=root.querySelector('.qh-score');if(!s)return;
 var c=s.querySelector('.c'),x=s.querySelector('.x');
 if(c.textContent!==String(Q.correct)){c.textContent=Q.correct;qmPop(c,1.6);}
 if(x.textContent!==String(Q.wrong)){x.textContent=Q.wrong;qmPop(x,1.6);}try{pvScore(root);}catch(e){}}
function qRenderQuestion(i,animate){
 var Q=ST.q;if(!Q)return;
 if(i>=Q.qs.length){qComplete();return;}
 var q=qNormalize(Q.qs[i]);Q.qs[i]=q;Q.idx=i;Q.cur=q;Q.locked=false;Q.advancing=false;Q.scene='question';
 var w=Q.byId[q.wid];qTheme(w);
 var lay=pvLay(i);
 var root=qMount('qq qv'+lay);
 var dots=h('div',{class:'qh-dots'});Q.qs.forEach(function(_,k){var lg=Q.log[k];dots.append(h('i',{class:(k===i?'cur ':'')+(lg?(lg.ok?'ok':lg.skip?'sk':'no'):'')}));});
 var head=h('div',{class:'vfl-qh'},h('span',{class:'qh-n'},'Question '+(i+1)+' of '+Q.qs.length),dots,h('span',{class:'qh-score'},h('b',{class:'c'},Q.correct),h('span',null,'\u2713'),h('b',{class:'x'},Q.wrong),h('span',null,'\u2717')));
 var card=h('div',{class:'vfl-qcard'},h('div',{class:'qlabel'},QTYPES[q.type].label),stemDom(q,w));
 var opts=h('div',{class:'vfl-opts',role:'group','aria-label':'Answer choices'});
 var fcls={w:'ow',d:'oe',b:'ob'}[QTYPES[q.type].field];
 q.opts.forEach(function(wid,k){
   var b=h('button',{type:'button',class:'vfl-opt '+fcls,'data-wid':String(wid),onclick:function(e){qmRipple(b,e);qAnswer(wid,b);}},h('span',{class:'k'},String.fromCharCode(65+k)),h('span',{class:'t'},(q.type==='gap'&&window.iqForm?iqForm(ST.q.byId[q.wid].x[q.ex],ST.q.byId[q.wid],ST.q.byId[wid]):optLabel(q,wid)),optMeans(q,wid)));
   opts.append(h('div',{class:'vfl-orow'},b,optInfoBtn(wid)));});
 var inner=h('div',{class:'vfl-qin'},head,h('div',{class:'qbody'},card,opts));
 root.append(inner);
 setTitles('Question '+(i+1)+' / '+Q.qs.length,Q.correct+' correct \u00b7 '+Q.wrong+' to review');
 ST.els.seg.forEach(function(s,k){s.classList.toggle('done',k<i);s.firstChild.style.width=k<i?'100%':'0';});
 qFit();
 if(animate!==false){
   snd('card');
   qAnim(head,[{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'none'}],{d:360,ease:QM.out,fill:'backwards'});
   qmDots(dots);
   qmCardIn(card,60);
   qmOptsIn(opts,230);
 }
}
function qKey(n){var Q=ST.q;if(!Q||Q.scene!=='question'||Q.locked)return;var b=Q.root&&Q.root.querySelectorAll('.vfl-opt')[n-1];if(b)b.click();}
function qAnswer(wid,btn){
 var Q=ST.q;if(!Q||Q.locked||Q.scene!=='question')return;
 Q.locked=true;                                   /* one answer per question */
 if(!ST.playing)setPlaying(true);
 snd('select');snd('confirm');
 var q=Q.cur,w=Q.byId[q.wid],ok=wid===q.wid;
 Q.attempted++;if(ok)Q.correct++;else{Q.wrong++;Q.wrongIds.push(q.wid);}
 Q.log[Q.idx]={wid:q.wid,type:q.type,ok:ok,chosen:wid};
 /* remember a wrong answer for "Practice last missed questions" (a right answer later removes it) */
 try{var mf=folder(),ma=A();if(window.iqMissSave&&ma&&!(mf&&mf.virt))iqMissSave(CUR_FI!=null?CUR_FI:ma.CUR,[{wid:q.wid,type:q.type==='gap'&&typeof q.ex==='number'?'gap':'bw',ex:q.ex,sel:wid,ans:q.wid}]);}catch(e){}
 try{if(ST.practice&&!ST.exam){Q.gr=Q.gr||{};var fo=folder();if(!(q.wid in Q.gr)&&!(fo&&fo.virt)){Q.gr[q.wid]=ok;var ap=A();if(ap&&ap.vfGrade)ap.vfGrade(q.wid,ok);}}}catch(e){}
 var root=Q.root;qUpdateScore(root);
 var dot=root.querySelectorAll('.qh-dots i')[Q.idx];if(dot){dot.classList.remove('cur');dot.classList.add(ok?'ok':'no');qAnim(dot,[{transform:'scale(1)'},{transform:'scale(2)',offset:.45},{transform:'scale(1)'}],{d:420,ease:QM.spring});}
 [].forEach.call(root.querySelectorAll('.vfl-opt'),function(b){
   b.disabled=true;var id=+b.getAttribute('data-wid');
   if(id===q.wid)b.classList.add('ok');else if(b===btn)b.classList.add('bad');else b.classList.add('dim');});
 if(btn&&!ok)qAnim(btn,[{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(-3px)'},{transform:'none'}],{d:380});
 if(ok){var okb=root.querySelector('.vfl-opt.ok');if(okb)qAnim(okb,[{transform:'scale(1)'},{transform:'scale(1.04)',offset:.45},{transform:'scale(1)'}],{d:440,ease:QM.spring});}
 var allo=[].slice.call(root.querySelectorAll('.vfl-opt'));
 allo.forEach(function(b,ix){if(b.classList.contains('dim'))qAnim(b,[{transform:'none'},{transform:'translateX('+(ix%2?8:-8)+'px) scale(.98)'}],{d:300,ease:QM.out});});
 var bl=root.querySelector('.qblank');if(bl){bl.textContent=lc(w);bl.classList.add('filled',ok?'ok':'no');qAnim(bl,[{transform:'scale(.7)',opacity:.4},{transform:'none',opacity:1}],{d:360,ease:QM.spring});}
 setTitles('Question '+(Q.idx+1)+' / '+Q.qs.length,Q.correct+' correct \u00b7 '+Q.wrong+' to review');
 var fb=qPickFeedback(ok);
 qSeq([[420,function(){qShowFeedback(ok,fb,w);}]]);
}
function qShowFeedback(ok,fb,w){
 var Q=ST.q;if(!Q||!Q.root)return;
 var panel=h('div',{class:'vfl-qfb '+(ok?'ok':'no')+' fb-'+fb.cat+' st-'+fb.style},
   h('div',{class:'fb-ico',html:ok?SVG.check:SVG.redo}),h('div',{class:'fb-msg'},fb.msg));
 Q.root.append(panel);Q.fbEl=panel;
 if(fb.style==='letters'){var m=panel.querySelector('.fb-msg'),t=m.textContent;m.textContent='';t.split(/(\s+)/).forEach(function(tok,k){if(/^\s+$/.test(tok)){m.append(' ');return;}var s=h('span',{class:'fb-w'},tok);m.append(s);qAnim(s,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{d:360,delay:140+k*45});});}
 else qAnim(panel.querySelector('.fb-msg'),fb.style==='rise'?[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}]:[{opacity:0},{opacity:1}],{d:520,delay:120});
 qAnim(panel,[{opacity:0,transform:'translate(-50%,-50%) scale(.9)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],{d:420,ease:'cubic-bezier(.2,1.2,.4,1)'});
 qAnim(panel.querySelector('.fb-ico'),[{transform:'scale(.3) rotate(-40deg)',opacity:0},{transform:'scale(1) rotate(0)',opacity:1}],{d:560,ease:'cubic-bezier(.2,1.4,.4,1)'});
 runFx(fb.fx,ST.els.layer);
 if(ok)snd('correct',{v:['minimal','festive','academic','calm','dynamic','luxe','playful'].indexOf(fb.cat)});else snd('wrong');
 var hold=ok?1050:1350;
 qSeq([[hold,function(){
   qAnim(panel,[{opacity:1,transform:'translate(-50%,-50%) scale(1)'},{opacity:0,transform:'translate(-50%,-52%) scale(.96)'}],{d:300});
 }],[250,function(){if(panel.parentNode)panel.remove();if(ok)qRecap(w,true);else qReveal(w);}]]);
}
/* a correct answer: a compact recap of the word, then on */
function qRecap(w,withEx,thenNext){
 var Q=ST.q;if(!Q||!Q.root)return;Q.scene='recap';
 var inner=Q.root.querySelector('.vfl-qin');
 var wrap=h('div',{class:'vfl-qrw'},recapDom(w,withEx,true),h('button',{type:'button',class:'vfl-qb cont',onclick:function(){qContinue();}},h('b',null,Q.idx+1>=Q.qs.length?'See results':'Continue')));
 Q.root.append(wrap);
 if(inner)qAnim(inner,[{opacity:1},{opacity:0}],{d:320});
 qAnim(wrap,[{opacity:0,transform:'translateY(18px) scale(.97)'},{opacity:1,transform:'none'}],{d:420,delay:60,ease:QM.out});
 var kids=[].slice.call(wrap.querySelectorAll('.qrecap>*'));
 kids.forEach(function(e,i){qAnim(e,[{opacity:0,transform:'translateX('+(i%2?28:-28)+'px)'},{opacity:1,transform:'none'}],{d:420,delay:180+i*85,ease:QM.out});});
 qAnim(wrap.querySelector('.vfl-qb.cont'),[{opacity:0,transform:'translateY(16px) scale(.92)'},{opacity:1,transform:'none'}],{d:460,delay:200+kids.length*85,ease:QM.spring});
 qFit();
 snd('recap');
 /* The quiz now WAITS here. Nothing in this file moves on by itself: only the learner's Continue (or Enter, or the Next control) does. */
 var cb=wrap.querySelector('.vfl-qb.cont');
 qAnim(cb,[{boxShadow:'0 0 0 0 rgba(13,190,118,0)'},{boxShadow:'0 0 0 7px rgba(13,190,118,.22)'},{boxShadow:'0 0 0 0 rgba(13,190,118,0)'}],{d:1800,delay:3200,loop:true,ease:'ease-in-out'});
}
/* a wrong answer: the word is shown again in two different reveals, then recapped */
var REV_A={
 sides:function(el){var chars=[].slice.call(el.querySelectorAll('.qchar'));chars.forEach(function(c,i){qAnim(c,[{opacity:0,transform:'translateX('+(i%2?46:-46)+'px) scale(.8)',filter:'blur(6px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{d:560,delay:60+i*55,ease:QM.out});});},
 letters:function(el){var chars=[].slice.call(el.querySelectorAll('.qchar'));chars.forEach(function(c,i){qAnim(c,[{opacity:0,transform:'translateY(40px) scale(.8)',filter:'blur(8px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{d:620,delay:80+i*70});});},
 focus:function(el){qAnim(el,[{opacity:0,transform:'scale(1.35)',filter:'blur(16px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{d:900});},
 wipe:function(el){qAnim(el,[{clipPath:'inset(0 100% 0 0)',opacity:.4},{clipPath:'inset(0 0 0 0)',opacity:1}],{d:900,ease:'cubic-bezier(.6,0,.2,1)'});}};
var REV_B={
 split:function(items){items.forEach(function(e,i){qAnim(e,[{opacity:0,transform:'translateX('+(i%2?'':'-')+'70px) scale(.96)'},{opacity:1,transform:'none'}],{d:560,delay:60+i*70,ease:QM.out});});},
 center:function(items){items.forEach(function(e,i){qAnim(e,[{opacity:1,clipPath:'inset(0 50% 0 50% round 14px)'},{opacity:1,clipPath:'inset(0 0 0 0 round 14px)'}],{d:640,delay:80+i*200,ease:QM.io});});},
 slide:function(items){items.forEach(function(e,i){qAnim(e,[{opacity:0,transform:'translateX('+(i%2?'':'-')+'60px)'},{opacity:1,transform:'none'}],{d:640,delay:100+i*220});});},
 curtain:function(items){items.forEach(function(e,i){qAnim(e,[{clipPath:'inset(0 0 100% 0)',opacity:.5},{clipPath:'inset(0 0 0 0)',opacity:1}],{d:700,delay:100+i*240,ease:'cubic-bezier(.5,0,.2,1)'});});},
 flip:function(items){items.forEach(function(e,i){qAnim(e,[{opacity:0,transform:'perspective(600px) rotateX(-70deg) translateY(16px)'},{opacity:1,transform:'none'}],{d:700,delay:100+i*220});});}};
function qReveal(w){
 var Q=ST.q;if(!Q||!Q.root)return;Q.scene='reveal';if(window.__iqfPic&&__iqfPic.get)__iqfPic.get(w.w,CUR_FI);
 var H=Q.hist,A=pickNot(Object.keys(REV_A),H.revA.slice(-1)),Bk=pickNot(Object.keys(REV_B),H.revB.slice(-1));H.revA.push(A);H.revB.push(Bk);
 var inner=Q.root.querySelector('.vfl-qin');if(inner)qAnim(inner,[{opacity:1},{opacity:0}],{d:320});
 var stage=h('div',{class:'vfl-qstage'});Q.root.append(stage);
 snd('reveal');
 /* stage 1: the headword on its own */
 var s1=h('div',{class:'qs1'});
 var hw=h('div',{class:'qs1-word'});
 if(A==='letters'||A==='sides'){Array.from(lc(w)).forEach(function(ch){hw.append(h('span',{class:'qchar'},ch));});}else hw.textContent=lc(w);
 s1.append(h('div',{class:'qs1-eyebrow'},'The word'),hw);
 var meta=h('div',{class:'qmeta center'});
 if(ST.prm.keep.pos&&w.t)meta.append(h('span',{class:'pill brand'},POS[w.t]||w.t));
 if(ST.prm.keep.pron&&nonEmpty(w.p)){var pn=h('span',{class:'pron'});splitInto(pn,'/ '+w.p+' /','en',stressCls);meta.append(pn);}
 if(meta.childNodes.length)s1.append(meta);
 stage.append(s1);
 qAnim(s1,[{opacity:0},{opacity:1}],{d:240});
 REV_A[A](A==='letters'?hw:hw);
 if(meta.childNodes.length)qAnim(meta,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{d:520,delay:900});
 /* stage 2: the meanings, with a different kind of motion */
 qLater(1700,function(){
   if(!Q.root)return;
   qAnim(s1,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-18px)'}],{d:300});
   qLater(320,function(){
     if(!Q.root)return;s1.remove();
     var s2=h('div',{class:'qs2'});
     s2.append(h('div',{class:'qs2-word'},lc(w)));
     var items=[];
     if(nonEmpty(w.d)){var en=h('div',{class:'qs2-card en'},h('small',null,'English'),h('p',null,w.d));s2.append(en);items.push(en);}
     if(bnOnNow()&&nonEmpty(w.b)){var bn=h('div',{class:'qs2-card bn'},h('small',null,'\u09AC\u09BE\u0982\u09B2\u09BE'),h('p',null,w.b));s2.append(bn);items.push(bn);}
     stage.append(s2);qAnim(s2.querySelector('.qs2-word'),[{opacity:0},{opacity:1}],{d:300});
     snd('slide',{dir:1});snd('rise');
     REV_B[Bk](items);
     qLater(1900+items.length*200,function(){
       if(!Q.root)return;
       qAnim(stage,[{opacity:1},{opacity:0}],{d:300});
       qLater(320,function(){if(stage.parentNode)stage.remove();qRecap(w,true);});
     });
   });
 });
}
function qContinue(){
 var Q=ST&&ST.q;if(!Q||Q.scene==='ask'||Q.scene==='closing')return;
 if(Q.advancing)return;Q.advancing=true;
 snd('cont');
 qCancelTimers();
 var root=Q.root;
 var after=function(){Q.advancing=false;if(!ST||!ST.q)return;qKillAnims();qRenderQuestion(Q.idx+1,true);};
 if(root){
   var cd=root.querySelector('.vfl-qcard'),op=root.querySelector('.vfl-opts'),ms;
   if(Q.scene==='question'&&cd&&op){ms=qmOut(cd,op,null);}
   else{qAnim(root,[{opacity:1,transform:'none',filter:'blur(0)'},{opacity:0,transform:'scale(.97) translateY(-8px)',filter:'blur(4px)'}],{d:210,ease:QM['in']});ms=215;}
   qLater(ms,after);
 }else after();
}
function qNext(){
 var Q=ST&&ST.q;if(!Q)return;
 if(Q.scene==='wreview'){if(Q.rvStep)Q.rvStep(1);return;}
 if(ST.phase==='ask'||Q.scene==='closing'||Q.scene==='complete'||Q.advancing)return;
 if(Q.scene==='question'&&!Q.locked){        /* unanswered: skip, never counted as right or wrong */
   Q.locked=true;Q.skipped++;Q.log[Q.idx]={wid:Q.cur.wid,type:Q.cur.type,ok:false,skip:true};
   var dot=Q.root.querySelectorAll('.qh-dots i')[Q.idx];if(dot){dot.classList.remove('cur');dot.classList.add('sk');}
   qContinue();return;}
 if(Q.scene==='recap'){qContinue();return;}          /* the word and its details are on screen: this is the same as pressing Continue */
 if(Q.locked)qToRecap();                             /* still in the feedback or the reveals: go straight to the details, never to the next question */
}
function qToRecap(){
 var Q=ST&&ST.q;if(!Q||!Q.cur||Q.scene==='recap')return;
 qCancelTimers();qKillAnims();
 [].forEach.call(Q.root.querySelectorAll('.vfl-qfb,.vfl-qstage'),function(n){n.remove();});
 qRecap(Q.byId[Q.cur.wid],true);
}
function qReplay(){
 var Q=ST&&ST.q;if(!Q||Q.advancing)return;
 if(Q.scene==='ask'){qCancelTimers();qKillAnims();qRenderAsk(true);}
 else if(Q.scene==='question'&&!Q.locked){qCancelTimers();qKillAnims();qRenderQuestion(Q.idx,true);}
}
/* ---------- the result ---------- */
function qComplete(again){
 var Q=ST.q;if(!Q)return;
 qCancelTimers();qKillAnims();Q.scene='complete';Q.advancing=false;
 ST.phase='quiz';
 qTheme(null);
 var root=qMount('qdone');
 var n=Q.attempted,c=Q.correct,pct=n?Math.round(c/n*100):0;
 var band=FB_DONE.filter(function(b){return pct>=b.min;})[0];
 var msg;if(again&&Q.doneMsg)msg=Q.doneMsg;else{msg=pickNot(band.msgs,Q.hist.msgs.slice(-2)).replace('{c}',c).replace('{n}',n);Q.hist.msgs.push(msg);Q.doneMsg=msg;}
 var R=46,C=2*Math.PI*R;
 var ring=h('div',{class:'qd-ring',html:'<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="'+R+'" class="bg"/><circle cx="60" cy="60" r="'+R+'" class="fg" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'" transform="rotate(-90 60 60)"/></svg>'},h('div',{class:'pct'},h('b',null,pct+'%'),h('small',null,'correct')));
 var stats=h('div',{class:'qd-stats'},
   h('div',{class:'ok'},h('b',null,c),h('small',null,'Correct')),
   h('div',{class:'no'},h('b',null,Q.wrong),h('small',null,'To review')),
   h('div',null,h('b',null,n),h('small',null,'Attempted')));
 var rev=null;
 if(Q.wrongIds.length){var seen={},chips=h('div',{class:'qd-chips'});Q.wrongIds.forEach(function(id){if(seen[id])return;seen[id]=1;chips.append(h('span',null,lc(Q.byId[id])));});rev=h('div',{class:'qd-rev'},h('small',null,'Worth another look'),chips);}
 var wrongRow=null;
 if(Q.wrongIds.length){
   wrongRow=h('div',{class:'qa-btns qd-more'},
     h('button',{type:'button',class:'vfl-qb wr',onclick:function(){snd('yes');qRetryWrong();}},h('b',null,'Retry wrong ('+Q.wrong+')'),h('span',null,'Only the ones you missed')),
     h('button',{type:'button',class:'vfl-qb wv',onclick:function(){snd('yes');qReviewWrong();}},h('b',null,'Review words'),h('span',null,'See them with details')));}
 var inner=h('div',{class:'vfl-qin qa qd'},
   h('div',{class:'qa-eyebrow'},Q.retryOf?'Retry complete':'Quiz complete'),ring,
   h('h2',{class:'qa-title qd-t'},n?c+' of '+n+' correct':'No questions answered'),
   h('p',{class:'qa-sub'},n?msg:'You skipped every question. You can try again whenever you like.'),
   stats,Q.skipped?h('p',{class:'qd-skip'},Q.skipped+' skipped (not counted)'):null,rev,wrongRow,
   h('div',{class:'qa-btns'},h('button',{type:'button',class:'vfl-qb yes',onclick:function(){snd('yes');qRetry();}},h('b',null,'Try again'),h('span',null,'New order, same words')),
     h('button',{type:'button',class:'vfl-qb no',onclick:function(){snd('no');qFinishShow();}},h('b',null,ST.practice?'Done':'Finish'),h('span',null,ST.practice?'Back to the set':'Finish show'))));
 root.append(inner);
 setTitles('Quiz complete',c+' of '+n+' correct');
 ST.els.seg.forEach(function(s){s.classList.add('done');s.firstChild.style.width='100%';});
 qFit();
 [].forEach.call(inner.children,function(e,i){
   var dl=70+i*80;
   if(e.classList.contains('qd-stats')||e.classList.contains('qa-btns')){
    [].forEach.call(e.children,function(c,j,all){var sd=all.length>1?(j===0?-1:(j===all.length-1?1:0)):0;
     qAnim(c,[{opacity:0,transform:sd?'translateX('+(sd*46)+'px) scale(.94)':'translateY(22px) scale(.94)'},{opacity:1,transform:'none'}],{d:480,delay:dl+j*60,ease:QM.spring,fill:'backwards'});});
   }else qAnim(e,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{d:440,delay:dl,ease:QM.out});
 });
 qmCount(ring.querySelector('.pct b'),pct,'%',1000,420);
 [].forEach.call(stats.querySelectorAll('b'),function(b){qmCount(b,+b.textContent,'',800,520);});
 var fg=ring.querySelector('.fg');
 qAnim(fg,[{strokeDashoffset:C},{strokeDashoffset:C*(1-pct/100)}],{d:1300,delay:500,ease:'cubic-bezier(.3,.7,.2,1)'});
 if(!again){snd('fanfare',{good:pct>=70&&n>0});
 if(pct>=70&&n)runFx(pickNot(['confetti','sparkle','stars'],Q.hist.fx.slice(-1)),ST.els.layer);else if(n)runFx('bubbles',ST.els.layer);}
}
function qRetry(){
 var Q=ST.q;if(!Q)return;
 qCancelTimers();qKillAnims();
 var hist=Q.hist,sess=Q.sessions;
 var nq=qNewSession(ST.list);nq.hist=hist;nq.sessions=sess+1;
 ST.phase='ask';qRenderAsk(true);qSetNav();setSegs(1);ST.els.seg[0].classList.add('done');
 if(!ST.playing)setPlaying(true);
}
/* ---------- after the quiz: try only the missed questions again, or read the missed words with their details ---------- */
function qRetryWrong(){
 var Q=ST&&ST.q;if(!Q)return;
 var wq=[];
 Q.qs.forEach(function(q,k){var lg=Q.log[k];if(lg&&!lg.ok&&!lg.skip)wq.push(q);});
 if(!wq.length)return;
 qCancelTimers();qKillAnims();
 Q.qs=shuf(wq).map(function(q){return {wid:q.wid,type:q.type,ex:q.ex,opts:shuf(q.opts)};});   /* the very same questions, in a new order, choices re-shuffled */
 Q.retryOf=(Q.retryOf||0)+1;Q.advancing=false;
 qBeginQuiz();
}
function qWrongCard(w){
 var box=recapDom(w,false,false),n=0;
 (w.x||[]).forEach(function(x,i){if(n>=3||!x||!x.s||!x.s.length||x.l)return;n++;box.append(h('div',{class:'rc-ex'},sentDom(w,i,'mark')));});
 return box;}
function qReviewWrong(){
 var Q=ST&&ST.q;if(!Q)return;
 var ids=[],seen={};Q.wrongIds.forEach(function(id){if(!seen[id]&&Q.byId[id]){seen[id]=1;ids.push(id);}});
 if(!ids.length)return;
 qCancelTimers();qKillAnims();Q.scene='wreview';Q.advancing=false;
 qTheme(null);
 var pos=0,root=qMount('qwr');
 var eb=h('div',{class:'qa-eyebrow'}),host=h('div',{class:'qwr-card'});
 var prev=h('button',{type:'button',class:'vfl-qb no',onclick:function(){step(-1);}},h('b',null,'‹ Previous'));
 var next=h('button',{type:'button',class:'vfl-qb no',onclick:function(){step(1);}},h('b',null,'Next ›'));
 var back=h('button',{type:'button',class:'vfl-qb yes',onclick:function(){snd('yes');qComplete(true);}},h('b',null,'Back to results'));
 var inner=h('div',{class:'vfl-qin qa qwr'},eb,host,h('div',{class:'qwr-nav'},prev,next),h('div',{class:'qa-btns'},back));
 function show(animate,dir){
   var w=Q.byId[ids[pos]];
   eb.textContent='Review · '+(pos+1)+' of '+ids.length;
   host.textContent='';host.append(qWrongCard(w));
   prev.disabled=pos===0;next.disabled=pos===ids.length-1;
   setTitles('Review wrong words',(pos+1)+' of '+ids.length);
   host.scrollTop=0;
   if(animate){var sd=dir||1;qAnim(host,[{opacity:0,transform:'translateX('+(sd*38)+'px) scale(.97)'},{opacity:1,transform:'none'}],{d:360,ease:QM.out});[].forEach.call(host.querySelectorAll('.qrecap>*'),function(e,i){qAnim(e,[{opacity:0,transform:'translateX('+((i%2?-1:1)*sd*22)+'px)'},{opacity:1,transform:'none'}],{d:360,delay:60+i*55,ease:QM.out});});}}
 function step(dir){var np=Math.max(0,Math.min(ids.length-1,pos+dir));if(np===pos)return;pos=np;snd('nav',{dir:dir});show(true,dir);}
 Q.rvStep=step;
 root.append(inner);
 show(false);
 [].forEach.call(inner.children,function(e,i){qAnim(e,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{d:420,delay:60+i*90});});
 snd('recap');
}
function qFinishShow(){
 if(!ST||!ST.q)return;
 var Q=ST.q;qCancelTimers();qKillAnims();Q.scene='closing';
 if(ST.practice){exitStage();return;}                /* a practice run from a set page goes straight back to the set */
 qCleanup();finish();
}

/* =====================================================================
   SOUND
   Everything is synthesised with the Web Audio API (no sound files, no internet).
   - The audio context is only created / resumed after a real tap (Android WebView rule).
   - Show sounds are driven by the same master clock as the animations, so they follow
     Pause, Resume, speed changes and Previous / Next exactly, and never play while paused.
   - A sound can never move the quiz forward: audio code only plays sound.
   ===================================================================== */
var SND={ctx:null,bus:null,master:null,revIn:null,noiseBuf:null,last:{},lastAt:{},active:0,hl:null,log:null};
var SND_GATE={key:16,space:50,optTick:28,card:90,select:140,confirm:140,pluck:18,pop:60,tick:40,nav:90,whoosh:90,slide:90,toggle:90,hintOn:1500,hintOpen:200,hintShut:200,streak:300};
var SND_PRIO={correct:1,wrong:1,cont:1,confirm:1,select:1,fanfare:1};
function sndEnabled(){return !!VS&&VS.sound!==false;}
function sndMasterVal(){var v=((VS&&VS.volume!=null)?VS.volume:70)/100;return Math.pow(Math.max(0,Math.min(1,v)),1.7)*.95;}
function sndBuild(ctx){
 var S=SND;S.ctx=ctx;S.active=0;S.hl=null;
 S.master=ctx.createGain();S.master.gain.value=sndMasterVal();
 var comp=ctx.createDynamicsCompressor();
 try{comp.threshold.value=-20;comp.knee.value=22;comp.ratio.value=5;comp.attack.value=.003;comp.release.value=.18;}catch(e){}
 var lim=ctx.createDynamicsCompressor();
 try{lim.threshold.value=-4;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.001;lim.release.value=.06;}catch(e){}
 S.master.connect(comp);comp.connect(lim);lim.connect(ctx.destination);       /* a soft compressor, then a limiter so no sound can ever spike or clip */
 S.bus=ctx.createGain();S.bus.gain.value=2.2;S.bus.connect(S.master);
 /* a short, soft room so everything sits together */
 var len=Math.floor(ctx.sampleRate*.8),ir=ctx.createBuffer(2,len,ctx.sampleRate);
 for(var ch=0;ch<2;ch++){var d=ir.getChannelData(ch);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.8);}
 var conv=ctx.createConvolver();conv.buffer=ir;S.revIn=ctx.createGain();S.revIn.gain.value=1;
 var wet=ctx.createGain();wet.gain.value=.9;S.revIn.connect(conv);conv.connect(wet);wet.connect(S.master);
 var nb=ctx.createBuffer(1,Math.floor(ctx.sampleRate*1.5),ctx.sampleRate),nd=nb.getChannelData(0);
 for(var k=0;k<nd.length;k++)nd[k]=Math.random()*2-1;
 S.noiseBuf=nb;
 /* brown noise: soft and low, the body of the marker stroke (white noise is what made the old marker hiss) */
 var bb=ctx.createBuffer(1,Math.floor(ctx.sampleRate*2),ctx.sampleRate),bd=bb.getChannelData(0),lastB=0;
 for(var kb=0;kb<bd.length;kb++){lastB=(lastB+.02*(Math.random()*2-1))/1.02;bd[kb]=lastB*3.5;}
 S.brown=bb;S.hlIdx=-1;}
function sndInit(){
 try{
  if(!sndEnabled())return false;
  if(!SND.ctx){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;sndBuild(new AC());}
  if(SND.ctx.state==='suspended'&&SND.ctx.resume)SND.ctx.resume();
  return true;
 }catch(e){return false;}}
function sndVolume(){try{if(SND.master)SND.master.gain.setTargetAtTime(sndMasterVal(),SND.ctx.currentTime,.02);}catch(e){}}
function sndUnlock(e){
 if(!sndEnabled())return;
 var t=e&&e.target;if(!t||!t.closest||!t.closest('.vfl-btn,.vfl-ov,.vfl-stage,.vfl-gen'))return;
 sndInit();}
['pointerdown','touchend','click','keydown'].forEach(function(ev){document.addEventListener(ev,sndUnlock,{capture:true,passive:true});});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&SND.ctx&&SND.ctx.state==='suspended'&&ST){try{SND.ctx.resume();}catch(e){}}});

/* ---------- building blocks ---------- */
function sT(S,d){return S.ctx.currentTime+(d||0);}
function sEnv(g,t,a,hold,rel,peak){
 var p=Math.max(.0003,peak);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(p,t+a);
 if(hold>0)g.gain.setValueAtTime(p,t+a+hold);g.gain.exponentialRampToValueAtTime(.0001,t+a+hold+rel);}
function sOut(S,node,o,t){
 var n=node,c=S.ctx;
 if((o.pan||o.pan2!=null)&&c.createStereoPanner){var p=c.createStereoPanner(),a=Math.max(-1,Math.min(1,o.pan||0));p.pan.setValueAtTime(a,t);
   if(o.pan2!=null)p.pan.linearRampToValueAtTime(Math.max(-1,Math.min(1,o.pan2)),t+(o.dur||.3));node.connect(p);n=p;}
 n.connect(S.bus);
 if(o.wet){var w=c.createGain();w.gain.value=o.wet;n.connect(w);w.connect(S.revIn);}}
function sTone(S,o,d){
 var c=S.ctx,t=sT(S,(d||0)+(o.at||0)),osc=c.createOscillator(),g=c.createGain(),a=o.a||.005,hd=o.hold||0;
 osc.type=o.type||'sine';osc.frequency.setValueAtTime(o.f,t);
 if(o.f2)osc.frequency.exponentialRampToValueAtTime(o.f2,t+o.dur*.9);
 sEnv(g,t,a,hd,o.dur,o.v);osc.connect(g);sOut(S,g,o,t);osc.start(t);osc.stop(t+a+hd+o.dur+.06);
 S.active++;osc.onended=function(){S.active=Math.max(0,S.active-1);};}
function sNoise(S,o,d){
 var c=S.ctx,t=sT(S,(d||0)+(o.at||0)),src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),a=o.a||.004,hd=o.hold||0;
 src.buffer=S.noiseBuf;src.loop=true;f.type=o.ft||'bandpass';f.frequency.setValueAtTime(o.f,t);
 if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+a+hd+o.dur);f.Q.value=o.q||1;
 sEnv(g,t,a,hd,o.dur,o.v);src.connect(f);f.connect(g);sOut(S,g,o,t);
 src.start(t,Math.random()*.9);src.stop(t+a+hd+o.dur+.06);
 S.active++;src.onended=function(){S.active=Math.max(0,S.active-1);};}
function rv(kind,n){var S=SND,l=S.last[kind],v;do{v=Math.floor(Math.random()*n);}while(v===l&&n>1);S.last[kind]=v;return v;}
function rnd(a,b){return a+Math.random()*(b-a);}
function bell(S,f,v,len,d,pan,wet){
 sTone(S,{f:f,v:v,dur:len,a:.004,pan:pan,wet:wet==null?.5:wet},d);
 sTone(S,{f:f*2.76,v:v*.22,dur:len*.45,a:.003,pan:pan,wet:wet==null?.5:wet},d);
 sTone(S,{f:f*5.4,v:v*.07,dur:len*.2,a:.002,pan:pan,wet:wet==null?.5:wet},d);}
function pent(i,base){var sc=[0,2,4,7,9,12,14,16,19,21,24];return (base||523.25)*Math.pow(2,sc[Math.min(i,sc.length-1)]/12);}

/* ---------- the recipes ---------- */
var SR={
 /* typing: a soft, cute "bubble tap": a round little thock with a tiny pentatonic blip on top, never harsh */
 key:function(S,a,d){var v=rv('key',5),f=[523.25,587.33,659.25,783.99,880][v],vol=(a.vol||1);
   sTone(S,{f:rnd(215,245),f2:120,dur:.05,a:.004,v:.05*vol,pan:rnd(-.12,.12)},d);
   sTone(S,{f:f,f2:f*.94,dur:.07,a:.003,v:.014*vol,wet:.22,pan:rnd(-.2,.2)},d+.004);
   sNoise(S,{dur:.012,ft:'lowpass',f:1600,q:.5,v:.012*vol},d);},
 space:function(S,a,d){sTone(S,{f:165,f2:92,dur:.085,a:.005,v:.06},d);sTone(S,{f:392,f2:370,dur:.08,a:.004,v:.012,wet:.25},d+.005);},
 /* the marker / pencil is a continuous voice, see sndHlOn */
 tick:function(S,a,d){sTone(S,{f:rnd(820,980),dur:.05,v:.04,wet:.2},d);},
 pop:function(S,a,d){sTone(S,{f:rnd(500,560),f2:rnd(820,900),dur:.1,v:.07,wet:.25},d);},
 optTick:function(S,a,d){sTone(S,{f:760+(a.i||0)*70,dur:.06,v:.035,wet:.2,pan:a.side!=null?a.side*.55:rnd(-.1,.1)},d);},
 hintOn:function(S,a,d){sTone(S,{f:784,dur:.95,a:.11,v:.032,wet:.75},d);sTone(S,{f:1174.7,dur:1.05,a:.17,v:.022,wet:.8},d+.08);sTone(S,{f:1568,dur:1.15,a:.23,v:.014,wet:.85},d+.16);},
 hintOpen:function(S,a,d){sTone(S,{f:659.3,dur:.35,a:.02,v:.022,wet:.5},d);sTone(S,{f:987.8,dur:.45,a:.02,v:.018,wet:.55},d+.07);},
 hintShut:function(S,a,d){sTone(S,{f:620,f2:480,dur:.12,a:.01,v:.018,wet:.3},d);},
 streak:function(S,a,d){var n=Math.min(a.n||2,8),i;for(i=0;i<Math.min(n,4);i++)bell(S,pent(i+2,440),.05,.6,d+i*.07,0,.5);},
 toggle:function(S,a,d){sTone(S,{f:a.on===false?520:700,f2:a.on===false?420:900,dur:.09,v:.06},d);},
 /* movement: filtered air, panned the way things move */
 whoosh:function(S,a,d){var len=Math.max(.14,Math.min(.8,(a.len||.45)/Math.max(.6,Math.min(2.5,ST?ST.speed:1)))),dir=a.dir||0,up=a.up?1:0,v=(a.vol||.05)*1.9;
   var v2=rv('whoosh',3);
   sNoise(S,{dur:len,a:len*.35,f:up?420:(v2===1?1500:900),f2:up?2600:(v2===1?500:2200),q:v2===2?2.2:.9,v:v,pan:dir*-.5,pan2:dir*.5,wet:.3},d);},
 slide:function(S,a,d){var dir=a.dir||0;sNoise(S,{dur:.3,a:.08,f:dir>0?500:1800,f2:dir>0?1900:520,q:1,v:.085,pan:dir*-.6,pan2:dir*.6,wet:.25},d);},
 swell:function(S,a,d){sNoise(S,{dur:.5,a:.22,ft:'lowpass',f:300,f2:2400,q:.7,v:.08,wet:.4},d);sTone(S,{f:rnd(300,340),f2:rnd(440,480),dur:.5,a:.2,v:.035,wet:.4},d);},
 wipe:function(S,a,d){sNoise(S,{dur:.6,a:.22,ft:'lowpass',f:600,f2:3200,q:.8,v:.095,pan:(a.dir||0)*-.4,pan2:(a.dir||0)*.4,wet:.35},d);},
 drop:function(S,a,d){sTone(S,{f:210,f2:62,dur:.24,v:.11},d);sNoise(S,{dur:.07,ft:'lowpass',f:520,v:.07},d);sTone(S,{f:150,f2:70,dur:.12,v:.05,at:.13},d);},
 land:function(S,a,d){sTone(S,{f:190,f2:90,dur:.1,v:.05},d);bell(S,rv('landv',2)?1175:988,.055,.7,d,0,.6);},
 pluck:function(S,a,d){var f=pent(a.i||0,a.base||523.25);sTone(S,{f:f,f2:f*.9,dur:.07,v:.04,a:.003,wet:.1,pan:rnd(-.3,.3)},d);},   /* a short soft tick, not a ringing note */
 chime:function(S,a,d){var v=rv('chime',3),f=[1319,1568,1760][v];bell(S,f,.07,.9,d,rnd(-.2,.2),.6);},
 shimmer:function(S,a,d){sNoise(S,{dur:.7,a:.3,f:3400,f2:5200,q:5,v:.025,wet:.5},d);for(var i=0;i<3;i++)sTone(S,{f:pent(5+i*2,523.25)*2,dur:.4,v:.025,a:.01,at:.08+i*.1,wet:.55},d);},
 reveal:function(S,a,d){sNoise(S,{dur:.45,a:.15,f:1400,f2:3600,q:2,v:.075,pan:a.dir?-a.dir*.3:0,wet:.4},d);sTone(S,{f:880,f2:1180,dur:.3,v:.03,a:.05,wet:.5},d);},
 rise:function(S,a,d){sTone(S,{f:420,f2:760,dur:.28,a:.05,v:.04,wet:.4},d);sNoise(S,{dur:.25,a:.1,f:1800,f2:3000,q:2,v:.02,wet:.3},d);},
 dust:function(S,a,d){sNoise(S,{dur:.9,a:.09,f:5200,f2:1800,q:.8,v:.07,wet:.4},d);for(var i=0;i<4;i++)sTone(S,{f:rnd(2400,4200),dur:.12,v:.02,a:.004,at:rnd(.05,.5),wet:.5,pan:rnd(-.4,.4)},d);},
 draw:function(S,a,d){sNoise(S,{dur:.5,a:.14,ft:'lowpass',f:500,f2:1100,q:.5,v:.05,wet:.25},d);},
 /* one marker stroke along one line of text: a single soft glide, no flutter */
 hlLine:function(S,a,d){hlVoice(S,sT(S,d),Math.max(.15,a.dur||1),0,a.st,a.sn);},
 exit:function(S,a,d){var k=a.kind||0;
   if(k===0)sNoise(S,{dur:.6,a:.1,f:2600,f2:420,q:1.2,v:.09,wet:.35},d);
   else if(k===1)sNoise(S,{dur:.5,a:.15,ft:'lowpass',f:2400,f2:380,q:.8,v:.09,wet:.3,pan:a.dir*-.5,pan2:a.dir*.5},d);
   else sNoise(S,{dur:.45,a:.12,f:1400,f2:2800,q:1.6,v:.08,wet:.3},d);},
 /* quiz */
 card:function(S,a,d){sNoise(S,{dur:.12,f:2300,q:.9,v:.05,wet:.2},d);sTone(S,{f:230,f2:150,dur:.1,v:.05},d);},
 intro:function(S,a,d){bell(S,784,.07,.9,d,0,.6);bell(S,1175,.05,.9,d+.12,0,.6);},
 select:function(S,a,d){sTone(S,{f:610,f2:760,dur:.09,v:.07,wet:.25},d);sNoise(S,{dur:.03,f:3000,q:1.4,v:.03},d);},
 confirm:function(S,a,d){sTone(S,{f:523,dur:.12,v:.05,wet:.3},d+.07);sTone(S,{f:784,dur:.16,v:.055,wet:.35},d+.14);},
 yes:function(S,a,d){bell(S,880,.07,.7,d,0,.5);bell(S,1319,.07,.9,d+.09,0,.6);},
 no:function(S,a,d){sTone(S,{f:520,f2:430,dur:.18,v:.05,wet:.3},d);},
 correct:function(S,a,d){var v=a.v==null?rv('corr',7):a.v;
   if(v===0){bell(S,1047,.12,.9,d,0,.5);}
   else if(v===1){[523,659,784,1047].forEach(function(f,i){bell(S,f,.085,.8,d+i*.075,(i-1.5)*.15,.55);});SR.shimmer(S,{},d+.2);}
   else if(v===2){bell(S,784,.1,.8,d);bell(S,1175,.11,1,d+.13);}
   else if(v===3){sTone(S,{f:698,dur:.9,a:.12,v:.07,wet:.6},d);sTone(S,{f:880,dur:.9,a:.16,v:.05,wet:.6},d+.04);sTone(S,{f:1047,dur:.8,a:.2,v:.03,wet:.6},d+.08);}
   else if(v===4){[659,784,988].forEach(function(f,i){bell(S,f,.09,.5,d+i*.055,0,.4);});SR.pop(S,{},d+.18);}
   else if(v===5){for(var i=0;i<7;i++)bell(S,pent(i,392),.055,.9,d+i*.048,(i-3)*.12,.65);}
   else{sTone(S,{f:420,f2:880,dur:.16,v:.07,wet:.3},d);bell(S,1319,.09,.8,d+.12,0,.5);}},
 wrong:function(S,a,d){var v=a.v==null?rv('wrg',3):a.v;
   if(v===0){sTone(S,{f:440,f2:392,dur:.4,a:.01,v:.07,wet:.5},d);sTone(S,{f:330,dur:.5,a:.05,v:.03,wet:.5},d+.03);}
   else if(v===1){sTone(S,{f:392,dur:.3,a:.008,v:.065,wet:.45},d);sTone(S,{f:330,dur:.45,a:.01,v:.06,wet:.5},d+.17);}
   else{sTone(S,{f:349,dur:.8,a:.18,v:.05,wet:.6},d);sTone(S,{f:294,dur:.8,a:.22,v:.04,wet:.6},d+.05);}},
 recap:function(S,a,d){sNoise(S,{dur:.14,f:2000,q:.9,v:.04,wet:.25},d);bell(S,988,.05,.6,d+.05,0,.5);},
 cont:function(S,a,d){sTone(S,{f:720,f2:600,dur:.06,v:.06},d);sNoise(S,{dur:.025,f:2600,q:1.4,v:.035},d);},
 nav:function(S,a,d){sNoise(S,{dur:.18,a:.05,f:a.dir>0?900:1800,f2:a.dir>0?2200:700,q:1,v:.075,pan:(a.dir||0)*.35,wet:.2},d);},
 expand:function(S,a,d){sNoise(S,{dur:.4,a:.1,f:500,f2:2600,q:1,v:.09,wet:.35},d);bell(S,1047,.04,.6,d+.18,0,.5);},
 collapse:function(S,a,d){sNoise(S,{dur:.35,a:.08,f:2600,f2:500,q:1,v:.085,wet:.3},d);},
 fanfare:function(S,a,d){
   if(a.good){[523,659,784,1047,1319].forEach(function(f,i){bell(S,f,.08,1.1,d+i*.09,(i-2)*.15,.6);});SR.shimmer(S,{},d+.3);}
   else{bell(S,659,.07,1,d,0,.6);bell(S,880,.07,1.1,d+.18,0,.6);}}
};
/* SOFT VARIETY (V Flow quiz, practice and exam): the little action sounds rotate through gentle, soothing variants (soft bells, warm wood taps, airy pads, water drops).
   Every note comes from one pentatonic scale, so they never clash, and the same variant never plays twice in a row. Variant 0 is the original sound, untouched. */
(function(){
 var any=function(n){return Math.floor(Math.random()*n);};
 var C=function(oct){return 261.63*oct;};
 var soft=function(S,f,v,len,d,w,pan){sTone(S,{f:f,dur:len,a:.012,v:v,wet:w==null?.55:w,pan:pan||0},d);sTone(S,{f:f*2,dur:len*.45,a:.01,v:v*.16,wet:w==null?.5:w},d);};
 var wood=function(S,f,v,d,pan){sTone(S,{f:f,dur:.16,a:.003,v:v,wet:.3,pan:pan||0},d);sTone(S,{f:f*4,dur:.04,a:.002,v:v*.2,wet:.2},d);};
 var drip=function(S,f,v,d,pan){sTone(S,{f:f,f2:f*1.5,dur:.09,a:.004,v:v,wet:.4,pan:pan||0},d);};
 var V={
  card:[
   function(S,a,d){soft(S,pent(any(4),C(1)),.035,.5,d);},
   function(S,a,d){bell(S,pent(any(5),C(2)),.04,.8,d,rnd(-.2,.2),.6);},
   function(S,a,d){wood(S,pent(any(4),C(.75)),.045,d);},
   function(S,a,d){sNoise(S,{dur:.3,a:.12,ft:'lowpass',f:380,f2:1300,q:.6,v:.045,wet:.4},d);soft(S,pent(any(3),C(1.25)),.02,.4,d+.05);}],
  select:[
   function(S,a,d){drip(S,pent(any(5),C(2)),.05,d);},
   function(S,a,d){wood(S,pent(any(5),C(1.5)),.06,d);},
   function(S,a,d){soft(S,pent(any(5),C(2)),.05,.35,d);},
   function(S,a,d){bell(S,pent(any(5),C(2.5)),.04,.5,d,0,.4);}],
  confirm:[
   function(S,a,d){soft(S,pent(0,C(2)),.045,.22,d+.06);soft(S,pent(3,C(2)),.05,.3,d+.13);},
   function(S,a,d){bell(S,pent(1,C(2)),.035,.5,d+.06,0,.4);bell(S,pent(4,C(2)),.04,.7,d+.14,0,.5);},
   function(S,a,d){wood(S,pent(2,C(1.5)),.045,d+.06);wood(S,pent(5,C(1.5)),.05,d+.14);},
   function(S,a,d){soft(S,pent(any(3),C(2)),.05,.55,d+.08);}],
  optTick:[
   function(S,a,d){sTone(S,{f:pent(a.i||0,C(2)),dur:.1,a:.005,v:.03,wet:.4,pan:a.side!=null?a.side*.5:0},d);},
   function(S,a,d){wood(S,pent(a.i||0,C(2)),.03,d,a.side!=null?a.side*.5:0);},
   function(S,a,d){drip(S,pent(a.i||0,C(2)),.026,d,a.side!=null?a.side*.5:0);},
   function(S,a,d){bell(S,pent(a.i||0,C(2)),.02,.35,d,a.side!=null?a.side*.5:0,.4);}],
  cont:[
   function(S,a,d){soft(S,pent(any(5),C(2)),.04,.3,d);},
   function(S,a,d){wood(S,pent(any(5),C(1.5)),.05,d);},
   function(S,a,d){drip(S,pent(any(5),C(2)),.04,d);},
   function(S,a,d){bell(S,pent(any(5),C(2)),.035,.45,d,0,.4);}],
  recap:[
   function(S,a,d){soft(S,pent(2,C(2)),.035,.35,d);soft(S,pent(4,C(2)),.035,.45,d+.09);},
   function(S,a,d){bell(S,pent(any(5),C(2.5)),.04,.9,d,0,.6);},
   function(S,a,d){soft(S,C(2),.03,.7,d);soft(S,pent(3,C(2)),.025,.7,d+.03);},
   function(S,a,d){drip(S,pent(any(4),C(2)),.03,d);drip(S,pent(any(4)+1,C(2)),.03,d+.1);}],
  reveal:[
   function(S,a,d){soft(S,pent(0,C(2)),.03,.7,d);soft(S,pent(2,C(2)),.025,.7,d+.08);},
   function(S,a,d){bell(S,pent(any(5),C(2)),.04,.8,d,rnd(-.2,.2),.6);},
   function(S,a,d){sNoise(S,{dur:.4,a:.15,ft:'lowpass',f:500,f2:1800,q:.6,v:.05,wet:.4},d);soft(S,pent(any(3),C(2)),.025,.5,d+.1);}],
  yes:[
   function(S,a,d){bell(S,pent(1,C(2)),.05,.6,d,0,.5);bell(S,pent(4,C(2)),.05,.8,d+.09,0,.6);},
   function(S,a,d){soft(S,pent(0,C(2)),.05,.3,d);soft(S,pent(3,C(2)),.05,.45,d+.1);},
   function(S,a,d){wood(S,pent(2,C(1.5)),.05,d);wood(S,pent(5,C(1.5)),.055,d+.1);}]
 };
 Object.keys(V).forEach(function(k){
  var orig=SR[k],vs=V[k];
  SR[k]=function(S,a,d){
   var i;a=a||{};
   if(k==='optTick'){if(!a.i||SND.svOpt==null)SND.svOpt=rv('svOpt',vs.length+1);i=SND.svOpt;}   /* one timbre for all the answers of a question */
   else i=rv('sv_'+k,vs.length+1);
   if(i===0)return orig(S,a,d);
   vs[i-1](S,a,d);};});
})();
/* the one entry point. Quiet when sound is off, gently rate-limited, and capped so a burst never turns into noise. */
/* ============ SOUND STUDIO: the packs ============ */
var SND_PACKS={
 key:[['bubble','Bubble tap','Round, soft and cute'],['mellow','Soft keyboard','Quiet cushioned keys'],['drop','Water drop','Little plinks'],['vintage','Vintage typewriter','Gentle, not harsh'],['pencil','Pencil tick','Very light ticks'],['typewriter','Classic typewriter','Traditional typebar clack'],['electric','Electric typewriter','Smooth, heavy thump'],['mechanical','Mechanical clicky','Crisp click-clack'],['thock','Creamy thock','Deep, premium keys'],['laptop','Laptop keys','Light and quick'],['random','Random','A different sound each time'],['off','Silent','No typing sound']],
 hl:[['glide','Soft glide','Smooth, low marker'],['brush','Airy brush','Slow swish'],['chalk','Chalk','Dry and mellow'],['silk','Silk','Airy and fine'],['felt','Felt marker','Deep and cushioned'],['smoke','Smoke breath','Soft, low and airy'],['ink','Ink swish','A wet pen glide'],['auto','Match the style','Each highlight style has its own sound'],['random','Random','A different sound each time'],['off','Silent','No highlight sound']],
 motion:[['airy','Airy air','Soft whooshes'],['bubbly','Bubbly','Round little sweeps'],['paper','Paper','Rustle and slide'],['minimal','Minimal','Only quiet taps'],['cinematic','Cinematic','Deep, wide sweeps'],['glass','Glass bells','Clear little bells'],['zen','Zen bowls','Calm singing bowls'],['random','Random','A different sound each time'],['off','Silent','No motion sounds']]};
var SND_DEF={key:'bubble',hl:'auto',motion:'airy'};
function sndSel(c){var v=(VS&&VS.snd&&VS.snd[c])||SND_DEF[c];if(!SND_PACKS[c].some(function(o){return o[0]===v;}))v=SND_DEF[c];if(vfOff('snd_'+c,v)){var ok=SND_PACKS[c].filter(function(o){return !vfOff('snd_'+c,o[0]);})[0];return ok?ok[0]:v;}return v;}
var PK={key:{
 bubble:SR.key&&{key:SR.key,space:SR.space},
 mellow:{key:function(S,a,d){sTone(S,{f:rnd(165,190),f2:100,dur:.065,a:.005,v:.05,pan:rnd(-.1,.1)},d);sNoise(S,{dur:.018,ft:'lowpass',f:1400,q:.5,v:.02},d);},
  space:function(S,a,d){sTone(S,{f:130,f2:80,dur:.09,a:.006,v:.055},d);sNoise(S,{dur:.02,ft:'lowpass',f:900,q:.5,v:.02},d);}},
 marimba:{key:function(S,a,d){var f=pent(rv('key',6),392);sTone(S,{f:f,dur:.13,a:.003,v:.03,wet:.3,pan:rnd(-.2,.2)},d);sTone(S,{f:f*4,dur:.04,a:.002,v:.007,wet:.2},d);},
  space:function(S,a,d){sTone(S,{f:196,dur:.18,a:.003,v:.04,wet:.3},d);}},
 drop:{key:function(S,a,d){var f=rnd(780,1100);sTone(S,{f:f,f2:f*1.7,dur:.06,a:.004,v:.028,wet:.35,pan:rnd(-.3,.3)},d);},
  space:function(S,a,d){sTone(S,{f:420,f2:760,dur:.09,a:.004,v:.035,wet:.35},d);}},
 vintage:{key:function(S,a,d){sNoise(S,{dur:.02,f:1700,q:.9,v:.025,pan:rnd(-.1,.1)},d);sTone(S,{f:rnd(130,150),f2:85,dur:.06,a:.004,v:.045},d);},
  space:function(S,a,d){sNoise(S,{dur:.03,f:1100,q:.7,v:.03},d);sTone(S,{f:105,f2:70,dur:.1,a:.005,v:.055},d);}},
 pencil:{key:function(S,a,d){sNoise(S,{dur:.016,ft:'lowpass',f:rnd(1800,2600),q:.4,v:.08,pan:rnd(-.15,.15)},d);sTone(S,{f:rnd(260,320),dur:.025,a:.003,v:.025},d);},
  space:function(S,a,d){sNoise(S,{dur:.025,ft:'lowpass',f:1200,q:.4,v:.07},d);}}},
 motion:{
 bubbly:{whoosh:function(S,a,d){var up=a.up||a.dir>0;sTone(S,{f:up?420:760,f2:up?820:420,dur:.2,a:.03,v:.04,wet:.3,pan:(a.dir||0)*-.4,pan2:(a.dir||0)*.4},d);},
  slide:function(S,a,d){var dr=a.dir||0;sTone(S,{f:600,f2:dr>0?900:450,dur:.14,a:.02,v:.04,wet:.25,pan:dr*-.4,pan2:dr*.4},d);},
  wipe:function(S,a,d){sTone(S,{f:523,f2:660,dur:.18,a:.03,v:.035,wet:.35},d);sTone(S,{f:784,f2:988,dur:.2,a:.03,v:.03,wet:.35},d+.1);},
  swell:function(S,a,d){sTone(S,{f:330,f2:440,dur:.4,a:.2,v:.03,wet:.4},d);},
  drop:function(S,a,d){sTone(S,{f:300,f2:130,dur:.16,a:.004,v:.06},d);},
  reveal:function(S,a,d){[0,2,4].forEach(function(n,i){sTone(S,{f:pent(n,659),dur:.15,a:.004,v:.03,wet:.4},d+i*.07);});},
  rise:function(S,a,d){sTone(S,{f:440,f2:880,dur:.25,a:.05,v:.035,wet:.35},d);},
  dust:function(S,a,d){for(var i=0;i<4;i++)sTone(S,{f:pent(5+(i%3)*2,1047/2),dur:.1,a:.004,v:.014,at:rnd(.03,.4),wet:.5,pan:rnd(-.4,.4)},d);},
  draw:function(S,a,d){sTone(S,{f:260,f2:440,dur:.45,a:.1,v:.02,wet:.3},d);},
  exit:function(S,a,d){sTone(S,{f:700,f2:300,dur:.3,a:.02,v:.04,wet:.3},d);},
  nav:function(S,a,d){sTone(S,{f:a.dir>0?700:520,dur:.07,a:.004,v:.035,wet:.2},d);}},
 paper:{whoosh:function(S,a,d){var dr=a.dir||0;sNoise(S,{dur:.3,a:.04,f:a.up?600:1500,f2:a.up?1500:600,q:.7,v:.05,pan:dr*-.4,pan2:dr*.4,wet:.2},d);},
  slide:function(S,a,d){var dr=a.dir||0;sNoise(S,{dur:.18,a:.03,f:dr>0?900:2200,f2:dr>0?2200:900,q:.8,v:.05,pan:dr*-.5,pan2:dr*.5},d);},
  wipe:function(S,a,d){sNoise(S,{dur:.4,a:.12,ft:'lowpass',f:800,f2:2400,q:.5,v:.05,wet:.2},d);},
  swell:function(S,a,d){sNoise(S,{dur:.4,a:.2,ft:'lowpass',f:400,f2:1400,q:.5,v:.04,wet:.3},d);},
  drop:function(S,a,d){sTone(S,{f:150,f2:80,dur:.12,a:.004,v:.05},d);sNoise(S,{dur:.05,ft:'lowpass',f:600,v:.03},d);},
  reveal:function(S,a,d){sNoise(S,{dur:.25,a:.08,f:2500,f2:3500,q:1.5,v:.03,wet:.2},d);},
  rise:function(S,a,d){sNoise(S,{dur:.25,a:.08,f:700,f2:1800,q:1,v:.035},d);},
  dust:function(S,a,d){sNoise(S,{dur:.5,a:.08,f:4000,f2:2500,q:.8,v:.025,wet:.3},d);},
  draw:function(S,a,d){sNoise(S,{dur:.5,a:.15,ft:'lowpass',f:500,f2:1000,q:.5,v:.035,wet:.2},d);},
  exit:function(S,a,d){sNoise(S,{dur:.35,a:.05,f:1600,f2:500,q:.8,v:.05},d);},
  nav:function(S,a,d){sNoise(S,{dur:.1,a:.02,f:a.dir>0?1800:1200,q:.9,v:.05},d);}},
 cinematic:{whoosh:function(S,a,d){var dr=a.dir||0;sNoise(S,{dur:.6,a:.25,ft:'lowpass',f:300,f2:2000,q:.6,v:.07,wet:.4,pan:dr*-.5,pan2:dr*.5},d);sTone(S,{f:70,f2:50,dur:.5,a:.15,v:.04},d);},
  slide:function(S,a,d){var dr=a.dir||0;sNoise(S,{dur:.4,a:.15,ft:'lowpass',f:500,f2:2200,q:.6,v:.06,wet:.3,pan:dr*-.5,pan2:dr*.5},d);},
  wipe:function(S,a,d){sNoise(S,{dur:.7,a:.3,ft:'lowpass',f:250,f2:3000,q:.6,v:.08,wet:.4},d);sTone(S,{f:65,f2:48,dur:.6,a:.2,v:.045},d);},
  swell:function(S,a,d){sNoise(S,{dur:.6,a:.3,ft:'lowpass',f:250,f2:1800,q:.6,v:.06,wet:.45},d);},
  drop:function(S,a,d){sTone(S,{f:90,f2:40,dur:.35,a:.005,v:.1},d);sNoise(S,{dur:.08,ft:'lowpass',f:500,v:.05},d);},
  reveal:function(S,a,d){sNoise(S,{dur:.5,a:.2,f:1500,f2:4000,q:1.2,v:.05,wet:.5},d);for(var i=0;i<3;i++)sTone(S,{f:pent(5+i*2,523),dur:.3,a:.01,v:.015,at:.1+i*.08,wet:.55},d);},
  rise:function(S,a,d){sTone(S,{f:200,f2:800,dur:.5,a:.25,v:.03,wet:.4},d);sNoise(S,{dur:.4,a:.2,f:800,f2:2600,q:1,v:.03},d);},
  dust:function(S,a,d){sNoise(S,{dur:.7,a:.2,f:5000,f2:3000,q:3,v:.02,wet:.5},d);},
  draw:function(S,a,d){sNoise(S,{dur:.6,a:.2,ft:'lowpass',f:300,f2:900,q:.5,v:.045,wet:.3},d);},
  exit:function(S,a,d){sNoise(S,{dur:.7,a:.1,ft:'lowpass',f:2500,f2:250,q:.6,v:.07,wet:.4},d);sTone(S,{f:80,f2:45,dur:.5,a:.1,v:.035},d);},
  nav:function(S,a,d){sNoise(S,{dur:.2,a:.06,ft:'lowpass',f:a.dir>0?600:1800,f2:a.dir>0?1800:600,q:.6,v:.06,wet:.2},d);}},
 glass:{whoosh:function(S,a,d){bell(S,a.up||a.dir>0?880:1175,.04,.5,d,(a.dir||0)*-.3,.5);},
  slide:function(S,a,d){bell(S,a.dir>0?988:784,.04,.35,d,(a.dir||0)*-.4,.4);},
  wipe:function(S,a,d){bell(S,784,.04,.6,d,0,.5);bell(S,1175,.035,.6,d+.1,0,.5);},
  swell:function(S,a,d){sTone(S,{f:523,dur:.5,a:.25,v:.025,wet:.5},d);},
  drop:function(S,a,d){bell(S,262,.06,.7,d,0,.5);},
  reveal:function(S,a,d){[784,988,1175].forEach(function(f,i){bell(S,f,.035,.5,d+i*.08,0,.5);});},
  rise:function(S,a,d){bell(S,659,.035,.5,d,0,.5);bell(S,988,.03,.5,d+.1,0,.5);},
  dust:function(S,a,d){for(var i=0;i<3;i++)bell(S,pent(5+i*2,1047),.014,.35,d+rnd(.03,.4),rnd(-.4,.4),.6);},
  draw:function(S,a,d){sTone(S,{f:440,f2:660,dur:.5,a:.2,v:.015,wet:.5},d);},
  exit:function(S,a,d){bell(S,880,.04,.5,d,0,.5);bell(S,659,.035,.6,d+.1,0,.5);},
  nav:function(S,a,d){bell(S,a.dir>0?1047:880,.03,.25,d,(a.dir||0)*.3,.3);}},
 zen:(function(){var bowl=function(S,f,v,len,d,w){sTone(S,{f:f,dur:len,a:.01,v:v,wet:w==null?.6:w},d);sTone(S,{f:f*2.71,dur:len*.5,a:.01,v:v*.22,wet:.5},d);};
  return {whoosh:function(S,a,d){bowl(S,220,.045,.7,d);},slide:function(S,a,d){bowl(S,330,.04,.4,d);},
  wipe:function(S,a,d){bowl(S,196,.05,1,d);bowl(S,294,.035,.9,d+.12);},swell:function(S,a,d){sTone(S,{f:220,dur:.7,a:.3,v:.03,wet:.6},d);},
  drop:function(S,a,d){bowl(S,110,.07,1,d);},reveal:function(S,a,d){bowl(S,440,.03,.6,d);bowl(S,554,.03,.6,d+.1);},
  rise:function(S,a,d){sTone(S,{f:196,f2:294,dur:.5,a:.2,v:.03,wet:.5},d);},dust:function(S,a,d){bowl(S,880,.012,.4,d+rnd(.03,.3),.7);},
  draw:function(S,a,d){sTone(S,{f:220,f2:247,dur:.6,a:.25,v:.02,wet:.5},d);},exit:function(S,a,d){bowl(S,165,.05,.9,d);},
  nav:function(S,a,d){bowl(S,440,.03,.25,d,.4);}};})(),
 minimal:(function(){var tap=function(S,a,d){sTone(S,{f:rnd(300,340),f2:200,dur:.05,a:.004,v:.025},d);};return {whoosh:tap,slide:tap,wipe:tap,exit:tap,nav:tap,drop:tap};})()}};
PK.key.typewriter={key:function(S,a,d){sNoise(S,{dur:.014,f:rnd(2200,2800),q:1.1,v:.045,pan:rnd(-.12,.12)},d);sTone(S,{f:rnd(105,125),f2:70,dur:.06,a:.003,v:.06},d);sTone(S,{f:rnd(2300,2500),dur:.06,a:.002,v:.006,wet:.2},d+.004);},
  space:function(S,a,d){sNoise(S,{dur:.03,f:1300,q:.8,v:.04},d);sTone(S,{f:85,f2:55,dur:.11,a:.004,v:.075},d);sNoise(S,{dur:.012,f:3000,q:1.5,v:.02},d+.05);}};
PK.key.electric={key:function(S,a,d){sTone(S,{f:rnd(90,100),f2:58,dur:.09,a:.004,v:.07,pan:rnd(-.1,.1)},d);sTone(S,{f:rnd(1700,1900),dur:.08,a:.002,v:.007,wet:.25},d+.003);sNoise(S,{dur:.015,ft:'lowpass',f:1300,q:.5,v:.035},d);},
  space:function(S,a,d){sTone(S,{f:75,f2:48,dur:.13,a:.005,v:.08},d);sNoise(S,{dur:.02,ft:'lowpass',f:900,q:.5,v:.03},d);}};
PK.key.mechanical={key:function(S,a,d){sNoise(S,{dur:.008,f:rnd(3600,4200),q:1.8,v:.03,pan:rnd(-.15,.15)},d);sNoise(S,{dur:.016,f:1900,q:1,v:.035},d+.011);sTone(S,{f:rnd(170,190),f2:110,dur:.045,a:.003,v:.045},d+.011);},
  space:function(S,a,d){sNoise(S,{dur:.01,f:3000,q:1.5,v:.03},d);sNoise(S,{dur:.025,f:1300,q:.8,v:.04},d+.014);sTone(S,{f:120,f2:75,dur:.08,a:.004,v:.06},d+.014);}};
PK.key.thock={key:function(S,a,d){sTone(S,{f:rnd(135,150),f2:82,dur:.085,a:.004,v:.065,pan:rnd(-.1,.1)},d);sTone(S,{f:rnd(270,300),f2:200,dur:.04,a:.003,v:.02},d);sNoise(S,{dur:.02,ft:'lowpass',f:900,q:.5,v:.022},d);},
  space:function(S,a,d){sTone(S,{f:105,f2:62,dur:.11,a:.005,v:.075},d);sTone(S,{f:210,f2:150,dur:.05,a:.004,v:.02},d);}};
PK.key.laptop={key:function(S,a,d){sNoise(S,{dur:.011,f:rnd(1900,2300),q:.8,v:.035,pan:rnd(-.15,.15)},d);sTone(S,{f:rnd(210,240),f2:160,dur:.03,a:.003,v:.03},d);},
  space:function(S,a,d){sNoise(S,{dur:.016,f:1500,q:.7,v:.035},d);sTone(S,{f:170,f2:120,dur:.045,a:.004,v:.04},d);}};
PK.key.piano={key:function(S,a,d){var f=pent(rv('key',8),261.63);sTone(S,{f:f,dur:.38,a:.004,v:.03,wet:.4,pan:rnd(-.25,.25)},d);sTone(S,{f:f*2,dur:.2,a:.003,v:.009,wet:.3},d);sTone(S,{f:f*3,dur:.1,a:.003,v:.004,wet:.3},d);},
  space:function(S,a,d){sTone(S,{f:130.8,dur:.45,a:.004,v:.04,wet:.4},d);sTone(S,{f:261.6,dur:.25,a:.004,v:.01,wet:.3},d);}};
PK.key.bubble={key:PK.key.bubble.key,space:PK.key.bubble.space};
var PK_MG={typewriter:.6,electric:.6,mechanical:.75,thock:.7,cinematic:.65,glass:.75,zen:.7};
function withGain(S,m,fn){if(!m||!S.ctx||!S.ctx.createGain)return fn();var ob=S.bus,g=S.ctx.createGain();g.gain.value=m;g.connect(ob);S.bus=g;try{fn();}finally{S.bus=ob;}}
['key','space'].forEach(function(k){var base=SR[k];SR[k]=function(S,a,d){var id=sndRes('key');return;if(id==='off')return;var pk=PK.key[id];if(!pk||id==='bubble')return base(S,a,d);withGain(S,PK_MG[id],function(){pk[k](S,a,d);});};});
['whoosh','slide','wipe','swell','drop','reveal','rise','dust','draw','exit','nav'].forEach(function(k){var base=SR[k];SR[k]=function(S,a,d){var id=sndRes('motion');if(id==='off')return;var pk=PK.motion[id];if(id==='airy'||!pk)return base(S,a,d);if(pk[k])withGain(S,PK_MG[id],function(){pk[k](S,a,d);});};});
/* the marker voices */
var HLP={
 glide:{pk:.075,make:function(S,t,dur,p0,out){var c=S.ctx,src=c.createBufferSource(),lp=c.createBiquadFilter(),hp=c.createBiquadFilter();src.buffer=S.brown||S.noiseBuf;src.loop=true;
  lp.type='lowpass';lp.Q.value=.6;hp.type='highpass';hp.frequency.value=150;lp.frequency.setValueAtTime(620+560*p0,t);lp.frequency.linearRampToValueAtTime(1180,t+Math.max(.05,dur));
  src.connect(lp);lp.connect(hp);hp.connect(out);src.start(t,Math.random()*1.5);src.stop(t+dur+.05);return [src];}},
 brush:{pk:.15,make:function(S,t,dur,p0,out){var c=S.ctx,src=c.createBufferSource(),bp=c.createBiquadFilter();src.buffer=S.brown||S.noiseBuf;src.loop=true;
  bp.type='bandpass';bp.Q.value=.8;bp.frequency.setValueAtTime(450+450*p0,t);bp.frequency.linearRampToValueAtTime(1500,t+Math.max(.05,dur));
  src.connect(bp);bp.connect(out);src.start(t,Math.random()*1.5);src.stop(t+dur+.05);return [src];}},
 chalk:{pk:.2,make:function(S,t,dur,p0,out){var c=S.ctx,src=c.createBufferSource(),bp=c.createBiquadFilter(),lp=c.createBiquadFilter();src.buffer=S.brown||S.noiseBuf;src.loop=true;
  bp.type='bandpass';bp.frequency.value=1000;bp.Q.value=1.6;lp.type='lowpass';lp.frequency.value=1800;
  src.connect(bp);bp.connect(lp);lp.connect(out);src.start(t,Math.random()*1.5);src.stop(t+dur+.05);return [src];}},
 warm:{pk:.016,make:function(S,t,dur,p0,out){var c=S.ctx,o1=c.createOscillator(),o2=c.createOscillator(),g2=c.createGain(),lp=c.createBiquadFilter();
  o1.type='sine';o2.type='sine';lp.type='lowpass';lp.frequency.value=900;g2.gain.value=.3;
  var f0=200+60*p0;o1.frequency.setValueAtTime(f0,t);o1.frequency.linearRampToValueAtTime(270,t+Math.max(.05,dur));o2.frequency.setValueAtTime(f0*2,t);o2.frequency.linearRampToValueAtTime(540,t+Math.max(.05,dur));
  o1.connect(lp);o2.connect(g2);g2.connect(lp);lp.connect(out);o1.start(t);o2.start(t);o1.stop(t+dur+.05);o2.stop(t+dur+.05);return [o1,o2];}},
 silk:{pk:.14,make:function(S,t,dur,p0,out){var c=S.ctx,src=c.createBufferSource(),bp=c.createBiquadFilter(),hp=c.createBiquadFilter();src.buffer=S.brown||S.noiseBuf;src.loop=true;
  bp.type='bandpass';bp.Q.value=.4;bp.frequency.setValueAtTime(900+700*p0,t);bp.frequency.linearRampToValueAtTime(2200,t+Math.max(.05,dur));hp.type='highpass';hp.frequency.value=500;
  src.connect(bp);bp.connect(hp);hp.connect(out);src.start(t,Math.random()*1.5);src.stop(t+dur+.05);return [src];}},
 felt:{pk:.062,make:function(S,t,dur,p0,out){var c=S.ctx,src=c.createBufferSource(),lp=c.createBiquadFilter();src.buffer=S.brown||S.noiseBuf;src.loop=true;lp.type='lowpass';lp.Q.value=.4;lp.frequency.setValueAtTime(420+160*p0,t);lp.frequency.linearRampToValueAtTime(700,t+Math.max(.05,dur));
  src.connect(lp);lp.connect(out);src.start(t,Math.random()*1.5);src.stop(t+dur+.05);return [src];}},
 crystal:{pk:.012,make:function(S,t,dur,p0,out){var c=S.ctx,os=[];[[880,1],[1320,.5],[1760,.25]].forEach(function(h){var o=c.createOscillator(),g=c.createGain();o.type='sine';g.gain.value=h[1];o.frequency.setValueAtTime(h[0]*(.92+.08*p0),t);o.frequency.linearRampToValueAtTime(h[0]*1.06,t+Math.max(.05,dur));o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.05);os.push(o);});return os;}},
 pad:{pk:.011,make:function(S,t,dur,p0,out){var c=S.ctx,os=[],lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(500+300*p0,t);lp.frequency.linearRampToValueAtTime(900,t+Math.max(.05,dur));lp.connect(out);[261.63,329.63,392].forEach(function(f){var o=c.createOscillator();o.type='triangle';o.frequency.value=f;o.connect(lp);o.start(t);o.stop(t+dur+.05);os.push(o);});return os;}},
 sparkle:{pk:.0135,make:function(S,t,dur,p0,out){var c=S.ctx,o1=c.createOscillator(),o2=c.createOscillator(),g2=c.createGain();
  o1.type='sine';o2.type='triangle';g2.gain.value=.25;var f0=523+130*p0;o1.frequency.setValueAtTime(f0,t);o1.frequency.linearRampToValueAtTime(784,t+Math.max(.05,dur));o2.frequency.setValueAtTime(f0*1.5,t);o2.frequency.linearRampToValueAtTime(1176,t+Math.max(.05,dur));
  o1.connect(out);o2.connect(g2);g2.connect(out);o1.start(t);o2.start(t);o1.stop(t+dur+.05);o2.stop(t+dur+.05);return [o1,o2];}}};
/* more marker voices: each highlight style has one of its own (picked in the Sound studio) */
HLP.pencil={pk:.13,make:function(S,t,dur,p0,out){var c=S.ctx,src=c.createBufferSource(),bp=c.createBiquadFilter(),hp=c.createBiquadFilter(),am=c.createGain(),lfo=c.createOscillator(),lg=c.createGain(),D=Math.max(.05,dur);
  src.buffer=S.noiseBuf;src.loop=true;bp.type='bandpass';bp.Q.value=1.1;bp.frequency.setValueAtTime(2300+700*p0,t);bp.frequency.linearRampToValueAtTime(3000,t+D);
  hp.type='highpass';hp.frequency.value=1100;am.gain.value=.55;lfo.type='triangle';lfo.frequency.setValueAtTime(6.5,t);lfo.frequency.linearRampToValueAtTime(10,t+D);lg.gain.value=.45;
  lfo.connect(lg);lg.connect(am.gain);src.connect(bp);bp.connect(hp);hp.connect(am);am.connect(out);
  src.start(t,Math.random()*1.2);lfo.start(t);src.stop(t+dur+.05);lfo.stop(t+dur+.05);return [src,lfo];}};
HLP.smoke={pk:.2,make:function(S,t,dur,p0,out){var c=S.ctx,src=c.createBufferSource(),lp=c.createBiquadFilter(),hp=c.createBiquadFilter(),am=c.createGain(),lfo=c.createOscillator(),lg=c.createGain(),D=Math.max(.05,dur);
  src.buffer=S.brown||S.noiseBuf;src.loop=true;lp.type='lowpass';lp.Q.value=.5;lp.frequency.setValueAtTime(380+120*p0,t);lp.frequency.linearRampToValueAtTime(900,t+D);
  hp.type='highpass';hp.frequency.value=80;am.gain.value=.7;lfo.frequency.value=1.6;lg.gain.value=.3;
  lfo.connect(lg);lg.connect(am.gain);src.connect(lp);lp.connect(hp);hp.connect(am);am.connect(out);
  src.start(t,Math.random()*1.5);lfo.start(t);src.stop(t+dur+.05);lfo.stop(t+dur+.05);return [src,lfo];}};
HLP.glow={pk:.012,make:function(S,t,dur,p0,out){var c=S.ctx,os=[],lp=c.createBiquadFilter(),vib=c.createOscillator(),vg=c.createGain(),D=Math.max(.05,dur);
  lp.type='lowpass';lp.frequency.value=1500;lp.connect(out);vib.frequency.value=5;vg.gain.value=3;vib.connect(vg);
  [[330,1],[496,.55],[660,.35],[990,.15]].forEach(function(f){var o=c.createOscillator(),g=c.createGain();o.type='sine';
   o.frequency.setValueAtTime(f[0]*(.97+.03*p0),t);o.frequency.linearRampToValueAtTime(f[0]*1.03,t+D);g.gain.value=f[1];vg.connect(o.frequency);o.connect(g);g.connect(lp);o.start(t);o.stop(t+dur+.05);os.push(o);});
  vib.start(t);vib.stop(t+dur+.05);os.push(vib);return os;}};
HLP.ink={pk:.12,make:function(S,t,dur,p0,out){var c=S.ctx,src=c.createBufferSource(),bp=c.createBiquadFilter(),lp=c.createBiquadFilter(),D=Math.max(.05,dur);
  src.buffer=S.brown||S.noiseBuf;src.loop=true;bp.type='bandpass';bp.Q.value=1.6;bp.frequency.setValueAtTime(700+300*p0,t);bp.frequency.linearRampToValueAtTime(1700,t+D);
  lp.type='lowpass';lp.frequency.value=2600;src.connect(bp);bp.connect(lp);lp.connect(out);src.start(t,Math.random()*1.5);src.stop(t+dur+.05);return [src];}};
HLP.neon={pk:.010,make:function(S,t,dur,p0,out){var c=S.ctx,os=[],lp=c.createBiquadFilter(),lfo=c.createOscillator(),lg=c.createGain(),D=Math.max(.05,dur);
  lp.type='lowpass';lp.Q.value=3;lp.frequency.value=650;lfo.frequency.value=5.5;lg.gain.value=140;lfo.connect(lg);lg.connect(lp.frequency);lp.connect(out);
  [[110,1],[110.9,.7],[220,.4]].forEach(function(f){var o=c.createOscillator(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f[0],t);o.frequency.linearRampToValueAtTime(f[0]*1.18,t+D);g.gain.value=f[1];o.connect(g);g.connect(lp);o.start(t);o.stop(t+dur+.05);os.push(o);});
  lfo.start(t);lfo.stop(t+dur+.05);os.push(lfo);return os;}};
HLP.dots={pk:.035,make:function(S,t,dur,p0,out){var c=S.ctx,os=[],gap=.105,n=Math.max(1,Math.floor(dur/gap)),i;
  for(i=0;i<n;i++){var o=c.createOscillator(),g=c.createGain(),at=t+i*gap;o.type='sine';o.frequency.setValueAtTime(820+((i*3)%5)*90,at);
   g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(1,at+.004);g.gain.exponentialRampToValueAtTime(.0001,at+.055);o.connect(g);g.connect(out);o.start(at);o.stop(at+.07);os.push(o);}
  return os;}};
var HL_RANDOM_SND=['glide','brush','chalk','silk','felt','smoke','ink'];
/* which marker voice to use: the chosen one, the one that belongs to the style, or a random one */
/* random pools: the sounds the learner ticked in the Sound studio (none ticked = every sound) */
function sndPool(c){var all=SND_PACKS[c].map(function(o){return o[0];}).filter(function(x){return x!=='auto'&&x!=='random'&&x!=='off'&&!vfOff('snd_'+c,x);});var m=(VS&&VS.snd&&VS.snd.mix&&VS.snd.mix[c])||[];var p=all.filter(function(x){return m.indexOf(x)>=0;});return p.length?p:all;}
var SND_KR={id:null,at:0};
function sndRes(c){var id=sndSel(c);if(id!=='random')return id;var p=sndPool(c);if(!p.length)return SND_DEF[c];
 if(c==='key'){var n=Date.now();if(!SND_KR.id||n-SND_KR.at>1500||p.indexOf(SND_KR.id)<0)SND_KR.id=p[Math.floor(Math.random()*p.length)];SND_KR.at=n;return SND_KR.id;}
 return p[Math.floor(Math.random()*p.length)];}
function hlSndId(st){
 var id=sndSel('hl');
 if(id==='auto'){var sy=st||(VS&&VS.hlStyle)||'marker';if(sy==='random')sy=HL_STYLES[Math.floor(Math.random()*HL_STYLES.length)][0];return HL_SND[sy]||'glide';}
 if(id==='random'){var rp=sndPool('hl').filter(function(x){return HLP[x];});if(!rp.length)rp=HL_RANDOM_SND;return rp[Math.floor(Math.random()*rp.length)];}
 return id;}

/* Example sentence animation: typing (original) or any mix of styles that roll randomly from word to word */
var SA_KINDS=[['words','Word by word','Each word pops in'],['fade','Soft fade','Fades up out of a blur'],['rise','Blur rise','Floats up from below'],['slide','Slide in','Glides in from the side'],['wipe','Wipe reveal','Revealed left to right'],['zoom','Zoom focus','Grows out of a blur']];
var SA_DUR={fade:600,rise:650,slide:700,wipe:800,zoom:650};
function saPick(vi,P){var s=(P&&P.sa)||(VS&&VS.sa);var all=SA_KINDS.map(function(k){return k[0];});var ok=(s&&s.mode==='pick'&&Array.isArray(s.picks))?s.picks.filter(function(id){return all.indexOf(id)>=0;}):[];if(!ok.length)ok=all;return ok[Math.floor(rng(vi*977+(((P&&P.seed)||1)*31))()*ok.length)];}
function saBox(change){
 var s=VS.sa;if(!s||typeof s!=='object')s=VS.sa={mode:'off',picks:[]};if(!Array.isArray(s.picks))s.picks=[];
 var modes=[['off','All styles'],['pick','Choose animations']],seg=h('div',{class:'ans-seg',role:'group','aria-label':'Sentence animation mode'}),grid=h('div',{class:'vfl-stl'}),tools=h('div',{class:'ans-bar'}),btns=[];
 var note=h('p',{class:'vc-note'},'');
 function paint(){[].forEach.call(seg.children,function(x,i){x.setAttribute('aria-pressed',String(modes[i][0]===s.mode));});grid.style.display=tools.style.display=s.mode==='pick'?'':'none';btns.forEach(function(q){q.b.setAttribute('aria-checked',String(s.picks.indexOf(q.id)>=0));});
  note.textContent=s.mode==='pick'?(s.picks.length?'Each example sentence uses one of the ticked styles, picked at random. Tick several to mix them.':'Tick one or more styles. Nothing ticked uses all of them at random.'):'The sentence appears quickly and silently, in a random style.';}
 modes.forEach(function(m){seg.append(h('button',{type:'button',class:'vc-chip sm','aria-pressed':'false',onclick:function(){if(s.mode===m[0])return;s.mode=m[0];paint();change('type');}},m[1]));});
 SA_KINDS.forEach(function(k){var b=h('button',{type:'button',class:'vfl-stb',role:'checkbox','aria-checked':'false',title:k[2],onclick:function(){var i=s.picks.indexOf(k[0]);if(i>=0)s.picks.splice(i,1);else s.picks.push(k[0]);paint();change('type');}},h('b',null,k[1]),h('small',null,k[2]));btns.push({id:k[0],b:b});grid.append(b);});
 tools.append(h('button',{type:'button',class:'ans-mini',onclick:function(){s.picks=SA_KINDS.map(function(k){return k[0];});paint();change('type');}},'Tick all'),h('button',{type:'button',class:'ans-mini',onclick:function(){s.picks=[];paint();change('type');}},'Clear'));
 paint();return h('div',null,h('div',{class:'vfl-lbl'},'Sentence animation'),seg,tools,grid,note);}
function sndPreview(cat){
 if(!sndInit()){toast('Turn on Sound effects first');return;}
 var S=SND;if(!S.ctx)return;
 if(S.ctx.state!=='running'){try{S.ctx.resume().then(function(){if(S.ctx.state==='running')sndPreview(cat);},function(){});}catch(e){}return;}
 if(cat==='key'){[0,.12,.22,.34,.44,.56].forEach(function(dl,i){SR[i===4?'space':'key'](S,{},dl);});}
 else if(cat==='hl'){sndHlOff();var v=hlVoice(S,S.ctx.currentTime,1.5,0);S.hl=v;setTimeout(function(){if(S.hl===v)S.hl=null;},1700);}
 else{SR.whoosh(S,{dir:1,len:.5,vol:.05},0);SR.slide(S,{dir:-1},.55);SR.wipe(S,{dir:1},1.05);SR.reveal(S,{dir:-1},1.7);}
}
function snd(kind,a,delay){
 try{
  if(!sndEnabled())return;
  var S=SND;if(!S.ctx||(S.ctx.state!=='running'&&!S.offline)){if(!sndInit())return;if(S.ctx.state!=='running'&&!S.offline)return;}
  var fn=SR[kind];if(!fn)return;
  var nowMs=S.offline?0:performance.now(),g=SND_GATE[kind];
  if(!S.offline&&g&&S.lastAt[kind]&&nowMs-S.lastAt[kind]<g)return;
  if(!S.offline&&S.active>(SND_PRIO[kind]?24:12))return;
  S.lastAt[kind]=nowMs;
  if(window.__SNDLOG)(S.log=S.log||[]).push({k:kind,a:a||{},at:Math.round(nowMs),tl:ST?Math.round(ST.t||0):0,ph:ST?ST.phase:'',sc:ST&&ST.q?ST.q.scene:''});
  fn(S,a||{},delay||0);
 }catch(e){}}
/* the highlighter: ONE soft, smooth glide for each line. It starts when the marker starts the line and fades out as the line ends. */
function hlVoice(S,t,dur,p0,st,sn){
 var c=S.ctx,id=sn||hlSndId(st),b=HLP[id],g=c.createGain(),srcs=[];
 if(b){
  var pk=b.pk,att=Math.min(.13,dur*.3),rel=Math.min(.16,dur*.35);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(pk,t+att);
  g.gain.setValueAtTime(pk,t+Math.max(att,dur-rel));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  g.connect(S.bus);srcs=b.make(S,t,dur,p0,g)||[];}
 return {g:g,src:{stop:function(x){srcs.forEach(function(q){try{q.stop(x);}catch(e){}});}}};}
function sndHlOn(remSec,p0,st,sn){
 var S=SND;if(!sndEnabled()||!S.ctx||S.hl||S.ctx.state!=='running')return false;
 try{S.hl=hlVoice(S,S.ctx.currentTime,Math.max(.15,remSec),p0||0,st,sn);
  if(window.__SNDLOG)(S.log=S.log||[]).push({k:'hlOn',at:Math.round(performance.now()),tl:ST?Math.round(ST.t||0):0});return true;}catch(e){S.hl=null;return false;}}
function sndHlOff(){
 var S=SND,h=S.hl;S.hlIdx=-1;if(!h)return;S.hl=null;
 try{var t=S.ctx.currentTime;h.g.gain.cancelScheduledValues(t);h.g.gain.setValueAtTime(Math.max(.0002,h.g.gain.value),t);h.g.gain.exponentialRampToValueAtTime(.0001,t+.1);
  h.src.stop(t+.14);}catch(e){}
 if(window.__SNDLOG)(S.log=S.log||[]).push({k:'hlOff',at:Math.round(performance.now()),tl:ST?Math.round(ST.t||0):0});}
function sndPause(){sndHlOff();}
function sndStopAll(){sndHlOff();}
/* the show's sound track: events sit on the same timeline as the animations */
function sfxMake(ev,spans){
 var i=0,last=null;
 return function(t){
   if(!ST||!ST.playing||ST.phase!=='show'||ST.capture)return;
   if(last===null){last=t;while(i<ev.length&&ev[i].t<=t){if(t<300)snd(ev[i].k,ev[i].a);i++;}return;}   /* a word that has just started still gets its opening sweep */
   var dt=t-last;
   if(dt>0&&dt<650){while(i<ev.length&&ev[i].t<=t){if(ev[i].t>last)snd(ev[i].k,ev[i].a);i++;}}
   else{while(i<ev.length&&ev[i].t<=t)i++;}
   var hs=-1;for(var s=0;s<spans.length;s++){if(t>=spans[s].t0&&t<spans[s].t1){hs=s;break;}}
   if(hs>=0){if(SND.hlIdx!==hs){sndHlOff();if(sndHlOn((spans[hs].t1-t)/1000/Math.max(.25,ST.speed||1),(t-spans[hs].t0)/(spans[hs].t1-spans[hs].t0),spans[hs].st,spans[hs].sn))SND.hlIdx=hs;}}
   else if(SND.hl||SND.hlIdx!==-1)sndHlOff();
   last=t;};}
/* offline render, used to check the real waveform (peak level, silence, clipping) */
function sndOffline(items,seconds){
 var OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!OC)return Promise.reject(new Error('no offline audio'));
 var saved=SND;SND={ctx:null,bus:null,master:null,revIn:null,noiseBuf:null,last:{},lastAt:{},active:0,hl:null,log:null,offline:true};
 var oc=new OC(2,Math.ceil(44100*seconds),44100);sndBuild(oc);
 items.forEach(function(it){try{SR[it[0]](SND,it[2]||{},it[1]||0);}catch(e){}});
 var p=oc.startRendering();SND=saved;
 return p.then(function(buf){
   var res=[];
   items.forEach(function(it,k){var t0=Math.floor((it[1]||0)*44100),t1=Math.floor(((items[k+1]?items[k+1][1]:seconds))*44100),peak=0,sum=0,n=0;
     for(var ch=0;ch<buf.numberOfChannels;ch++){var d=buf.getChannelData(ch);for(var x=t0;x<Math.min(t1,d.length);x++){var v=Math.abs(d[x]);if(v>peak)peak=v;sum+=v*v;n++;}}
     res.push({kind:it[0],peak:peak,rms:Math.sqrt(sum/Math.max(1,n))});});
   var all=0,at=0;for(var c2=0;c2<buf.numberOfChannels;c2++){var dd=buf.getChannelData(c2);for(var y=0;y<dd.length;y++){var a=Math.abs(dd[y]);if(a>all){all=a;at=y/44100;}}}
   return {perSound:res,peak:all,peakAt:at};});}


/* =====================================================================
   PREMIUM LAYER: full screen by default, corner style menu, glowing hint with smart sound,
   streak chip. Motion and look only: no answer, score or timer is decided here.
   ===================================================================== */
function pvPref(){var o=lsGet('pv',null)||{};return {view:o.view||'full',look:o.look==null?'auto':String(o.look),calm:!!o.calm,hs:o.hs||'soft'};}
function pvSave(k,v){var o=lsGet('pv',null)||{};o[k]=v;lsSet('pv',o);}
function pvLay(i){var p=pvPref().look;return p==='auto'?(i+(ST.seed||0))%4:(parseInt(p,10)||0)%4;}
function pvEnter(){var v=pvPref().view;if(v==='card')return;if(v==='land'){toggleLand();return;}toggleFs();}
var PV_IC=function(d){return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';};
var PV_FLAME='<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.2 1.4.9 2.2 1.7 2.5C10.2 7.6 10.6 4.6 12 2z"/></svg>';
/* smart balance: answers stay compact, the question grows into the space they leave, both sized from what is really on screen */
function pvBalance(root,inner){
 var card=root.querySelector('.vfl-qcard'),opts=root.querySelector('.vfl-opts'),body=root.querySelector('.qbody');
 if(!card||!opts||!body||root.classList.contains('wide'))return;
 var base=parseFloat(getComputedStyle(inner).getPropertyValue('--qk'))||1,gap=parseFloat(getComputedStyle(inner).rowGap)||0,used=0,cnt=0,i,ch=inner.children;
 for(i=0;i<ch.length;i++){cnt++;if(ch[i]!==body)used+=ch[i].offsetHeight;}
 var avail=inner.clientHeight-used-gap*(cnt-1);if(avail<120)return;
 /* the card hugs its text and the answers hug theirs; ONE scale s grows both (question 1.25x the answers) until they fill the screen, so no block is ever bigger than its content needs */
 body.style.height=avail+'px';body.style.gridTemplateRows='auto auto';opts.style.gridAutoRows='auto';opts.style.alignContent='start';
 var lo=base*.5,hi=base,m,j;
 function put(s){var v=Math.min(s,base).toFixed(3);opts.style.setProperty('--qk',v);card.style.setProperty('--qk',v);}
 function fits(){return card.offsetHeight+gap+opts.offsetHeight<=avail&&card.scrollWidth<=card.clientWidth+1;}
 put(base);if(fits())lo=base;else{for(j=0;j<10;j++){m=(lo+hi)/2;put(m);if(fits())lo=m;else hi=m;}
 put(lo);
 var g=0;while(!fits()&&g++<10){lo-=.04;put(lo);}}
 /* anything left over (very short questions) goes to the answers, shared equally */
 body.style.gridTemplateRows='minmax(min-content,4fr) minmax(min-content,7fr)';opts.style.gridAutoRows='1fr';opts.style.alignContent='stretch';
 if(inner.scrollHeight>inner.clientHeight+1){body.style.gridTemplateRows='auto auto';opts.style.gridAutoRows='auto';}
 if(!root._pvb&&document.fonts&&document.fonts.ready){root._pvb=1;document.fonts.ready.then(function(){if(root.isConnected)try{pvBalance(root,inner);}catch(e){}});}
}
function pvDock(stage){
 var back=h('button',{type:'button',class:'pv-cb','aria-label':'Leave',onclick:function(){if(ST&&ST.exam){examLeave();return;}exitStage();},html:PV_IC('<path d="M15 5l-7 7 7 7"/>')});
 var gear=h('button',{type:'button',class:'pv-cb pv-gear','aria-label':'Screen style','aria-expanded':'false',title:'Screen style',onclick:function(e){e.stopPropagation();pvMenu();},html:PV_IC('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>')});
 stage.append(h('div',{class:'pv-dock'},back,gear));
 stage.classList.add('vfl-px');
 stage.addEventListener('pointerdown',function(){if(ST)ST.pvAct=Date.now();},true);
 pvSync();
}
function pvSync(){
 if(!ST||!STAGE)return;var g=STAGE.querySelector('.pv-gear'),dk=STAGE.querySelector('.pv-dock');if(!g||!dk)return;
 STAGE.classList.toggle('pv-calm',pvPref().calm);
 if(STAGE.classList.contains('fs')){if(g.parentNode!==dk)dk.append(g);}
 else{var top=STAGE.querySelector('.vfl-top');if(top&&g.parentNode!==top)top.insertBefore(g,top.lastChild);}
}
document.addEventListener('fullscreenchange',function(){setTimeout(pvSync,0);});
function pvMenuClose(){var s=STAGE&&STAGE.querySelector('.pv-scrim');if(!s)return;var g=STAGE.querySelector('.pv-gear');if(g)g.setAttribute('aria-expanded','false');s.classList.add('out');setTimeout(function(){if(s.parentNode)s.remove();},170);}
function pvMenu(){
 if(!ST||!STAGE)return;
 if(STAGE.querySelector('.pv-scrim')){pvMenuClose();return;}
 snd('tick');var P=pvPref(),g=STAGE.querySelector('.pv-gear');if(g)g.setAttribute('aria-expanded','true');
 function seg(title,items,cur,on){
  var box=h('div',{class:'pv-seg'});
  items.forEach(function(it){var bt=h('button',{type:'button','aria-pressed':String(String(it[0])===String(cur)),onclick:function(){snd('tick');on(it[0]);[].forEach.call(box.children,function(x){x.setAttribute('aria-pressed',String(x===bt));});}},it[1]);box.append(bt);});
  return h('div',{class:'pv-row'},h('b',null,title),box);}
 var fsNow=!!(ST.fs||ST.land)?(ST.land?'land':'full'):'card';
 var view=seg('View',[['full','Full screen'],['card','Card'],['land','Landscape']],fsNow,function(v){
  pvSave('view',v);
  if(v==='land'){if(!ST.land)toggleLand();return;}
  if(ST.land){leaveLand();applyLandClass();}
  if(v==='full'){if(!ST.fs)toggleFs();}else exitFsOnly();
  setTimeout(pvSync,60);});
 var look=seg('Question style',[['auto','Auto'],['0','Lift'],['1','Stack'],['2','Rail'],['3','Glass']],P.look,function(v){
  pvSave('look',v);var Q=ST&&ST.q,r=Q&&Q.root;if(r&&r.classList.contains('qq')){r.classList.remove('qv0','qv1','qv2','qv3');r.classList.add('qv'+pvLay(Q.idx||0));}});
 var sw=h('div',{class:'pv-sw'});
 THEMES.filter(function(t){return !vfOff('theme',t.id);}).forEach(function(t){
  var bg=t.id==='classic'?'#FFFFFF':'hsl('+t.hue+' '+t.sat+'% 93%)',dot=t.brand||'#2338C9';
  var bt=h('button',{type:'button',title:t.name,'aria-label':t.name,'aria-pressed':String(VS.theme===t.id),style:'--c:'+bg+';--d:'+dot,onclick:function(){snd('pop');VS.theme=t.id;vsSave();ST.prm=prmFromVS();try{qApplyDesign();}catch(e){}[].forEach.call(sw.children,function(x){x.setAttribute('aria-pressed',String(x===bt));});}},h('i'));
  sw.append(bt);});
 var snds=seg('Sound',[['1','On'],['0','Off']],VS.sound!==false?'1':'0',function(v){VS.sound=v==='1';vsSave();if(VS.sound){sndInit();snd('pop');}});
 var hsr=seg('Hint sound',[['soft','Soft'],['off','Off']],P.hs,function(v){pvSave('hs',v);if(v==='soft'){sndInit();snd('hintOn');}});
 var mot=seg('Motion',[['0','Rich'],['1','Calm']],P.calm?'1':'0',function(v){pvSave('calm',v==='1');pvSync();});
 var pauseB=h('button',{type:'button',onclick:function(){toggle();pauseB.textContent=ST&&ST.playing?'Pause':'Resume';}},ST.playing?'Pause':'Resume');
 var leaveB=h('button',{type:'button',onclick:function(){pvMenuClose();if(ST&&ST.exam){examLeave();return;}exitStage();}},ST.exam?'End quiz':'Leave');
 var menu=h('div',{class:'pv-menu',role:'dialog','aria-label':'Screen style'},h('h4',null,'Screen style'),view,look,h('div',{class:'pv-row'},h('b',null,'Theme'),sw),snds,hsr,mot,h('div',{class:'pv-seg pv-act'},pauseB,leaveB));
 STAGE.append(h('div',{class:'pv-scrim',onclick:function(e){if(e.target.classList.contains('pv-scrim'))pvMenuClose();}},menu));
}
function pvHintOn(X){
 try{
  var b=X.bulb;if(!b||X.pvOn)return;X.pvOn=1;
  b.classList.add('pv-fresh');setTimeout(function(){b.classList.remove('pv-fresh');},1500);
  var first=!ST.pvHints;ST.pvHints=(ST.pvHints||0)+1;
  if(!document.hidden&&pvPref().hs!=='off'){try{var _hc=SND.ctx;if(_hc&&_hc.state==='suspended'&&_hc.resume)_hc.resume().then(function(){snd('hintOn');},function(){});else snd('hintOn');}catch(_e){snd('hintOn');}}
  if(first&&b.parentNode){var l=h('span',{class:'pv-hl','aria-hidden':'true'},'Hint ready');b.parentNode.append(l);setTimeout(function(){if(l.parentNode)l.remove();},2700);}
  setTimeout(function(){   /* still stuck after a while: a silent wiggle, and a soft chime only if the learner has been idle */
   if(!ST||ST.ex!==X||X.lock||b.classList.contains('on'))return;
   b.classList.add('pv-nudge');setTimeout(function(){b.classList.remove('pv-nudge');},1600);
   try{if(navigator.vibrate)navigator.vibrate(8);}catch(e){}
   },8000);
 }catch(e){}}
function pvHintToggle(open,bulb){try{bulb.classList.remove('pv-nudge');if(open&&navigator.vibrate)navigator.vibrate(10);}catch(e){}}
function pvScore(root){
 var Q=ST&&ST.q,last=Q&&Q.log[Q.idx];if(!last||Q.pvSc===Q.idx)return;Q.pvSc=Q.idx;
 if(!last.ok){Q.pvStreak=0;return;}
 var n=Q.pvStreak=(Q.pvStreak||0)+1;if(n<2)return;
 var msg=n>=8?'Legend':n>=5?'Unstoppable':n>=3?'On fire':'Nice rhythm';
 var chip=h('div',{class:'pv-streak','aria-hidden':'true'},h('i',{html:PV_FLAME}),h('b',null,n+' in a row'),h('small',null,msg));
 root.append(chip);snd('streak',{n:n});
 qAnim(chip,[{opacity:0,transform:'translate(-50%,-14px) scale(.8)'},{opacity:1,transform:'translate(-50%,0) scale(1)',offset:.18},{opacity:1,transform:'translate(-50%,0) scale(1)',offset:.8},{opacity:0,transform:'translate(-50%,-10px) scale(.96)'}],{d:1900,ease:QM.out});
 setTimeout(function(){if(chip.parentNode)chip.remove();},Math.round(2200*QSLO));
}

/* public hook (useful for testing / for connecting other sets later) */
window.IQVFLOW={q:function(){return ST&&ST.q;},phase:function(){return ST&&ST.phase;},toggleFs:function(){toggleFs();},fso:function(){return ST?{on:ST.fsoOn,fs:ST.fs}:null;},seek:function(t){if(!ST||!ST.ready)return false;setPlaying(false);ST.t=Math.max(0,Math.min(ST.dur,t));apply();return true;},cfg:CFG,vs:function(){return VS;},save:function(){vsSave();},prm:function(){return prmFromVS();},open:openSheet,practice:openPractice,exam:openExam,explain:examExplain,gen:function(c){openGen(c||{});},state:function(){return ST;},go:function(i){go(i);},
 _internals:function(){return {SR:SR,snd:snd,sndOffline:sndOffline,SNDstate:function(){return SND;},renderPreview:renderPreview,generateVideo:generateVideo,RATIOS:RATIOS,QUALITIES:QUALITIES,selectedRange:selectedRange,SEL:SEL};}};
boot();
})();



