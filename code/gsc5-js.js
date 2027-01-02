

(function(){'use strict';
var DATAEL=document.getElementById('gsc5-data');if(!DATAEL)return;
var DATA;try{DATA=JSON.parse(DATAEL.textContent);}catch(e){return;}
var T=DATA.t,ALL=[];
T.forEach(function(t,ti){t.q.forEach(function(q,j){q.g=ALL.length;q.ti=ti;q.j=j;ALL.push(q);});});
var NQ=ALL.length;
function sentNode(q){var p=q.s[0].split(/_{3,}/),out=[];p.forEach(function(x,i){out.push(x);if(i<p.length-1)out.push(h('span',{class:'gsc5-blank'},'\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0'));});return out;}
function fsNode(X){var t=X.fs,ws=(X.ws&&X.ws.length>1)?X.ws:[X.w],hits=[];ws.forEach(function(w){var i=t.toLowerCase().indexOf(String(w).toLowerCase());if(i>=0)hits.push([i,i+String(w).length]);});if(!hits.length)return[t];hits.sort(function(a,b){return a[0]-b[0]});var out=[],p=0;hits.forEach(function(r){if(r[0]<p)return;out.push(t.slice(p,r[0]),h('mark',null,t.slice(r[0],r[1])));p=r[1];});out.push(t.slice(p));return out;}
/* ---------- helpers ---------- */
function h(tag,props){
  var el=document.createElement(tag);
  if(props)for(var k in props){var v=props[k];if(v==null||v===false)continue;
    if(k==='class')el.className=v;else if(k==='html')el.innerHTML=v;
    else if(k.slice(0,2)==='on')el.addEventListener(k.slice(2),v);
    else el.setAttribute(k,v===true?'':v);}
  for(var i=2;i<arguments.length;i++){var a=arguments[i];
    (function add(x){if(x==null||x===false)return;if(Array.isArray(x)){x.forEach(add);return;}el.append(x.nodeType?x:document.createTextNode(x));})(a);}
  return el;}
var IC={
  left:'<path d="M19 12H5M12 19l-7-7 7-7"/>',right:'<path d="M5 12h14M12 5l7 7-7 7"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
  say:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M20 17v4H6.5A2.5 2.5 0 0 1 4 18.5"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  redo:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  down:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/><path d="M5 19h14"/>',
  cert:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 9h8M8 12.5h4M15 17l1.5 4 1.5-1.5 2 .5-1-4"/>',
  img:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 9"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>'
};
function icon(n){return h('span',{html:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>',style:'display:inline-flex'});}
function svgI(n,w){return '<svg viewBox="0 0 24 24" width="'+(w||16)+'" height="'+(w||16)+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>';}
var BULB='<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="grabg" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0" stop-color="#FFF3B8"/><stop offset="0.55" stop-color="#FFD24D"/><stop offset="1" stop-color="#F5A300"/></linearGradient></defs><path d="M12 2.4a6.6 6.6 0 0 0-3.95 11.9c.7.55 1.15 1.3 1.15 2.1v.6h5.6v-.6c0-.8.45-1.55 1.15-2.1A6.6 6.6 0 0 0 12 2.4z" fill="url(#grabg)" stroke="#FFE9A0" stroke-width=".6"/><path d="M10.1 8.8l1.9 2.4 1.9-2.4M12 11.2v4.6" fill="none" stroke="#9A5B00" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/><rect x="9.2" y="17.7" width="5.6" height="1.7" rx=".85" fill="#C9CFEA"/><rect x="10.1" y="20" width="3.8" height="1.6" rx=".8" fill="#9AA3CC"/><path d="M19.2 2.6l.55 1.5 1.5.55-1.5.55-.55 1.5-.55-1.5-1.5-.55 1.5-.55z" fill="#fff"/></svg>';
function toast(m){var t=h('div',{class:'toast',role:'status',style:'z-index:400'},m);document.body.append(t);setTimeout(function(){t.remove();},3000);}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
function rngf(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function lc(s){return String(s||'').toLowerCase();}
function speak(txt){try{var u=new SpeechSynthesisUtterance(txt);u.lang='en-US';u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
function clock(s){s=Math.max(0,Math.ceil(s));var hh=Math.floor(s/3600),m=Math.floor(s%3600/60);return(hh?hh+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0');}
function fmtT(sec){sec=Math.round(sec);return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');}
function dayNum(){var d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/864e5);}
function appP(){try{return window.__IQAPP&&window.__IQAPP.P;}catch(e){return null;}}
function touchDay(){try{var P=appP();if(!P||!Array.isArray(P.days))return;var d=dayNum();if(P.days.indexOf(d)<0){P.days.push(d);P.days=P.days.slice(-400);window.__IQAPP.persist();}}catch(e){}}
function confetti(){try{var P=appP();if(P&&P.prefs&&P.prefs.fun===false)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var box=h('div',{class:'confetti','aria-hidden':'true',style:'z-index:300'});
  for(var i=0;i<70;i++)box.append(h('i',{style:'left:'+Math.random()*100+'%;background:hsl('+Math.round(Math.random()*360)+' 85% 58%);--dx:'+Math.round((Math.random()-.5)*240)+'px;--rot:'+Math.round(Math.random()*900-450)+'deg;animation-duration:'+(1.6+Math.random()*1.6).toFixed(2)+'s;animation-delay:'+(Math.random()*.4).toFixed(2)+'s'}));
  document.body.append(box);setTimeout(function(){box.remove();},4000);}catch(e){}}
/* ---------- storage ---------- */
var KEY='iq.gsc5.v1',mem=null;
function norm(o){o=o||{};o.sets=o.sets||{};o.bm=o.bm||{};o.m=o.m||{used:[],tries:[],award:null};o.m.used=o.m.used||[];o.m.tries=o.m.tries||[];o.run=o.run||null;o.name=o.name||'';o.notes=o.notes||{};return o;}
var S=(function(){try{var r=localStorage.getItem(KEY);if(r)return norm(JSON.parse(r));}catch(e){}return norm(null);})();
var saveT=0;
function save(){mem=S;try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function SR(t){var r=S.sets[t];if(!r)r=S.sets[t]={learned:{},ok:{},pos:0,best:null,tries:[],missed:[]};r.learned=r.learned||{};r.ok=r.ok||{};r.tries=r.tries||[];r.missed=r.missed||[];return r;}
function nLearned(t){var r=SR(t),c=0;T[t].q.forEach(function(q){if(r.learned[q.j])c++;});return c;}
function totLearned(){var c=0;for(var t=0;t<T.length;t++)c+=nLearned(t);return c;}
function passedSets(){var c=0;for(var t=0;t<T.length;t++){var b=SR(t).best;if(b&&b.ok)c++;}return c;}
function bmCount(){return Object.keys(S.bm).length;}
var QS={};/* per-question session state while learning */
function qst(g){return QS[g]||(QS[g]={sel:null,checked:false,w:{}});}
var OPT_ORDER=[0,1,2,3,4];
var LET='abcde';
function mean(q,w){var k=lc(w);for(var i=0;i<q.v.length;i++)if(lc(q.v[i][0])===k)return q.v[i][1];return '';}
function pairTxt(p){return p[1]===''?p[0]:lc(p[0])+' : '+lc(p[1]);}
function stemTxt(q){return q.s[1]===''?q.s[0]:lc(q.s[0])+' : '+lc(q.s[1]);}
/* ---------- overlay + navigation ---------- */
var root=h('div',{id:'gsc5-root',class:'gra-root',hidden:true,'aria-label':'GRE Sentence Completion'});
document.body.append(root);
var NAV=[],CLEAN=[],LEAVING=false;
function cleanup(){while(CLEAN.length){try{CLEAN.pop()();}catch(e){}}}
function openRoot(){
  if(!root.hidden)return;
  root.hidden=false;document.documentElement.classList.add('gra-open');NAV=[{s:'home'}];
  try{history.pushState({gra:1},'');}catch(e){}
  draw();root.scrollTop=0;}
var AFTER=null;function runAfter(){var f=AFTER;AFTER=null;if(f)setTimeout(f,0);}
function learnWords(){if(guardQuiz())return;if(window.IQGSC)IQGSC.learn();}
/* park: hide this screen but keep its history entries, so Back from the learn folder simply shows it again (no history entry is added by the back press) */
var PARKED=false;
function park(){if(root.hidden){root.hidden=false;NAV=[{s:'home'}];try{history.pushState({gra:1},'');}catch(e){}draw();}root.hidden=true;document.documentElement.classList.remove('gra-open');PARKED=true;}
function unpark(show){if(!PARKED)return;PARKED=false;if(show){root.hidden=false;document.documentElement.classList.add('gra-open');draw();root.scrollTop=0;}else closeRoot();}
function closeRoot(){
  cleanup();root.hidden=true;document.documentElement.classList.remove('gra-open');NAV=[];root.replaceChildren();
  refreshCard();}
function push(sc){if(sc.s==='learn'&&window.__IQSCP){window.__IQSCP.open('gre',sc.list.map(function(i){return ALL[i];}),sc.idx,function(q,ok){var R=SR(q.ti);R.learned[q.j]=1;R.ok[q.j]=ok?1:0;save();touchDay();},function(q){return !!SR(q.ti).learned[q.j];},function(){draw();});return;}NAV.push(sc);try{history.pushState({gra:NAV.length},'');}catch(e){}draw();root.scrollTop=0;}
function repl(sc){if(sc.s==='learn'&&window.__IQSCP){window.__IQSCP.open('gre',sc.list.map(function(i){return ALL[i];}),sc.idx,function(q,ok){var R=SR(q.ti);R.learned[q.j]=1;R.ok[q.j]=ok?1:0;save();touchDay();},function(q){return !!SR(q.ti).learned[q.j];},function(){draw();});return;}NAV[NAV.length-1]=sc;draw();root.scrollTop=0;}
function back(){try{history.back();}catch(e){popOne();}}
function popOne(){NAV.pop();if(!NAV.length){closeRoot();return;}draw();root.scrollTop=0;}
window.__gsc5pop=function(e){return __scHook(e);};var __scHook=function(e){
  if(root.hidden)return false;
  if(EXIT){EXIT=false;LEAVING=false;NAV=[];closeRoot();runAfter();return true;}
  if(TARGET!=null){var tg=TARGET;TARGET=null;NAV.length=tg+1;draw();root.scrollTop=0;return true;}
  var top=NAV[NAV.length-1];
  if(!LEAVING&&top&&top.s==='quiz'&&RUN&&!RUN.done){try{history.pushState({gra:NAV.length},'');}catch(x){}askLeave();return true;}
  LEAVING=false;popOne();return true;};
var LOGO=null,EXIT=false,TARGET=null;
function logoHTML(){if(LOGO==null){var m=document.querySelector('#app .brand .mark');LOGO=m?m.innerHTML:'';}return LOGO;}
function isDark(){var r=document.documentElement,t=r.getAttribute('data-theme');return t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches);}
function guardQuiz(){var top=NAV[NAV.length-1];if(top&&top.s==='quiz'&&RUN&&!RUN.done){askLeave();return true;}return false;}
function exitAll(){if(guardQuiz())return;EXIT=true;try{history.go(-NAV.length);}catch(e){EXIT=false;closeRoot();}}
function toDepth(i){return function(){if(guardQuiz())return;var n=NAV.length-1-i;if(n<=0)return;TARGET=i;try{history.go(-n);}catch(e){TARGET=null;}};}
var BACKBTN=function(){return h('button',{class:'iconbtn backbtn',type:'button','aria-label':'Go back',title:'Back',onclick:back},icon('left'));};
function topbar(crumbs){
  var cr=[];
  crumbs.forEach(function(c,i){cr.push(h('span',{class:'sep'},'/'));
    if(i===crumbs.length-1||!c[1])cr.push(h('span',{class:'here'},c[0]));
    else cr.push(h('button',{type:'button',class:i===0?'cf':null,onclick:c[1]},c[0]));});
  return h('header',{class:'top'},h('div',{class:'top-in'},
    h('div',{class:'row lg',style:'gap:6px;flex-wrap:nowrap;min-width:0'},BACKBTN(),
      h('button',{class:'brand',type:'button',onclick:exitAll,'aria-label':'IQRA VOCAB home'},h('span',{class:'mark logo',html:logoHTML()}),h('span',{class:'bname'},'IQRA VOCAB')),
      h('div',{class:'crumbs'},cr)),
    h('div',{class:'tools'},h('button',{class:'iconbtn gra-aa',type:'button','aria-label':'Fonts and colours',title:'Fonts & colours',onclick:function(){fxOnSave=null;fxOpen();}},h('span',{class:'aa'},'Aa')),favBtn(),h('button',{class:'iconbtn',type:'button','aria-label':'Switch light and dark theme',onclick:function(){var b=document.getElementById('themeBtn');if(b)b.click();setTimeout(function(){if(!root.hidden)draw(true);},60);}},icon(isDark()?'sun':'moon')))));}
function draw(keep){
  var sc=NAV[NAV.length-1];if(!sc)return;
  var y=root.scrollTop;cleanup();
  var fn={home:homeScreen,learn:learnScreen,done:doneScreen,quiz:quizScreen,result:resultScreen}[sc.s];
  var out=fn(sc);
  root.replaceChildren(out.top,out.main);
  if(out.bar)root.append(out.bar);
  if(out.nav)root.append(out.nav);
  try{favCount();}catch(e){}
  if(keep)root.scrollTop=y;
  fitPairs();if(out.after)out.after();}
/* one line per option: shrink the type only as far as needed */
function fitPairs(){
  root.style.removeProperty('--gra-os');var ps=root.querySelectorAll('.gra-opts .gra-pair');if(!ps.length)return;
  var base=parseFloat(getComputedStyle(ps[0].firstChild).fontSize)||24,sz=base;
  for(var k=0;k<24;k++){var bad=false;for(var i=0;i<ps.length;i++){if(ps[i].scrollWidth>ps[i].clientWidth+1){bad=true;break;}}if(!bad)break;sz-=1;if(sz<14)break;root.style.setProperty('--gra-os',sz+'px');}
  if(!fitPairs.w){fitPairs.w=1;try{document.fonts.ready.then(function(){setTimeout(function(){if(!root.hidden)fitPairs();},60);});}catch(e){}}
}
/* ---------- the folder card on the app home ---------- */
function folderCard(){
  var L=totLearned(),pct=Math.round(L/NQ*100),R=34,C2=2*Math.PI*R;
  /* same markup as the app's own folder cards: watermark, progress ring, name, pill */
  return h('button',{class:'folder gsc5-fold','aria-label':'GRE Sentence Completion, '+NQ+' questions, '+T.length+' sets, '+pct+'% learned',onclick:openRoot},
    h('span',{class:'fring',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(pct),'aria-label':'GRE Sentence Completion learning progress'},
      h('span',{html:'<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="'+R+'" fill="none" stroke="var(--surface-2)" stroke-width="7"/>'+(pct>0?'<circle cx="40" cy="40" r="'+R+'" fill="none" stroke="var(--brand)" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+(C2*pct/100).toFixed(1)+' '+C2.toFixed(1)+'"/>':'')+'</svg>'}),
      h('span',{class:'fpct'},pct+'%')),
    h('span',{class:'fname'},'GRE Sentence Completion'),
    h('span',{class:'fsub'},NQ+' questions'));}
function inject(){
  var f=document.querySelector('#app .folders');if(!f||f.querySelector('.gsc5-fold'))return;
  f.append(folderCard());}
function refreshCard(){document.querySelectorAll('.gsc5-fold').forEach(function(x){x.remove();});inject();}
(function(){var app=document.getElementById('app');
  var mo=new MutationObserver(function(){try{inject();}catch(e){}});
  mo.observe(app||document.body,{childList:true,subtree:!app});
  inject();})();
/* ---------- ring made of one arc per question ---------- */
function ring(t,size){
  var q=T[t].q,n=q.length,c=size/2,r=size/2-5,arcs='',R=SR(t);
  q.forEach(function(x,i){
    var a0=(i*360/n-90+2.2)*Math.PI/180,a1=((i+1)*360/n-90-2.2)*Math.PI/180,cl=R.learned[x.j]?(R.ok[x.j]===0?'b2':'b4'):'b0';
    arcs+='<path class="seg '+cl+'" d="M'+(c+r*Math.cos(a0)).toFixed(2)+' '+(c+r*Math.sin(a0)).toFixed(2)+'A'+r+' '+r+' 0 0 1 '+(c+r*Math.cos(a1)).toFixed(2)+' '+(c+r*Math.sin(a1)).toFixed(2)+'"/>';});
  return h('span',{html:'<svg viewBox="0 0 '+size+' '+size+'" width="'+size+'" height="'+size+'" aria-hidden="true">'+arcs+'</svg>',style:'display:block;line-height:0'});}
var hue=function(t){return Math.round((t*360/T.length+212)%360);};
function wm(){/* card watermark layers, same as the app's cards */
  var mk=function(c){var a=h('span',{class:'ghost ar','aria-hidden':'true'},'إقرأ');var d=h('div',{class:'ghl'+c,'aria-hidden':'true'});d.append(a);if(c)a.classList.add('gt');return d;};
  return [mk('')];}
function sheet(cls,build){/* floating card, same look as the bookmark list */
  var ov,close=function(){if(ov){ov.remove();ov=null;document.removeEventListener('keydown',key);}},key=function(e){if(e.key==='Escape')close();};
  var card=h('div',{class:'iqb-card',role:'dialog','aria-modal':'true'});
  ov=h('div',{class:'iqb-ov gra-ov gra-sheet '+(cls||'')},h('div',{class:'iqb-scrim',onclick:close}),card);
  document.addEventListener('keydown',key);document.body.append(ov);
  ['touchstart','touchend','touchcancel'].forEach(function(ev){ov.addEventListener(ev,function(e){e.stopPropagation();},{passive:true});});
  var api={card:card,close:close,set:function(){card.replaceChildren.apply(card,arguments);}};build(api);return api;}
function shHead(api,title,small){return h('div',{class:'iqb-h'},h('div',null,h('b',null,title),small?h('small',null,small):null),h('button',{class:'iqb-x',type:'button','aria-label':'Close',onclick:api.close,html:svgI('x',18)}));}

function ico(k){return h('span',{html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[k]+'</svg>',style:'display:inline-flex'});}
var FLC=null;
function floatCard(cls){
  if(FLC)FLC.close();
  var ov,key=function(e){if(e.key==='Escape')close();},close=function(){document.removeEventListener('keydown',key);if(ov)ov.remove();ov=null;if(FLC===api)FLC=null;};
  var body=h('div',{class:'iqc-cd '+(cls||'')});
  ov=h('div',{class:'iqc-fl',role:'dialog','aria-modal':'true'},h('div',{class:'iqc-fsc',onclick:close}),body);
  document.addEventListener('keydown',key);document.body.append(ov);
  ['touchstart','touchend','touchcancel'].forEach(function(ev){ov.addEventListener(ev,function(e){e.stopPropagation();},{passive:true});});
  var api={body:body,close:close};FLC=api;return api;}
function cdHead(ic,t,f){return h('div',{class:'iqc-cdh'},h('span',{class:'iqc-ic',html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[ic]+'</svg>'}),h('h3',null,t),h('button',{class:'iqc-x',type:'button','aria-label':'Close',html:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',onclick:f.close}));}
/* ---------- HOME (folder screen, same layout as the app's folders) ---------- */
function nextTest(){for(var t=0;t<T.length;t++)if(nLearned(t)<T[t].q.length)return t;return -1;}
function missedIds(){var out=[];T.forEach(function(t,ti){var R=SR(ti);t.q.forEach(function(q){if(R.ok[q.j]===0||(R.missed||[]).indexOf(q.j)>=0)out.push(q.g);});});return out;}
function homeScreen(){
  var L=totLearned(),pct=Math.round(L/NQ*100),nt=nextTest(),started=L>0;
  var run=RUN&&!RUN.done?RUN:S.run;
  var hero=h('section',{class:'hero hero-folder'},
    h('div',{class:'card today fcard'},
      h('div',{class:'stack',style:'gap:10px'},
        h('span',{class:'eyebrow'},'GRE Sentence Completion'),
        h('div',{class:'fbig'},h('b',null,pct+'%'),h('span',null,'learning progress')),
        h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(pct),'aria-label':'GRE Sentence Completion learning progress'},h('i',{style:'width:'+pct+'%'})),
        h('div',{class:'fcap'},L+' of '+NQ+' questions learned')),
      nt>=0?h('button',{class:'linkbtn',type:'button',onclick:function(){openSet(nt);}},(started?'Continue':'Open')+' Set '+(nt+1)+'  →'):null,
      h('div',{class:'stats'},
        h('div',null,h('b',null,String(L)),h('span',null,'questions learned')),
        h('div',null,h('b',null,String(passedSets())),h('span',null,'quizzes passed')),
        h('div',null,h('b',null,String(T.length)),h('span',null,'sets')))));
  var mk=missedIds().length;
  var pair=h('section',{class:'iqc-wrap','aria-label':'Bookmarked questions, missed questions and master award'},h('div',{class:'iqc-pair iqc-slim'},
    h('div',{class:'iqc-box iqc-lhs'},
      h('button',{class:'iqc-b iqc-mb iqc-rp',type:'button',onclick:openSaved},h('i',{class:'gra-bk'}),h('span',null,'Bookmarked questions'),bmCount()?h('i',{class:'iqc-cnt'},String(bmCount())):null),
      h('button',{class:'iqc-b iqc-mb',type:'button','aria-haspopup':'dialog',onclick:openMissed},ico('book'),h('span',null,'Mistake notebook'),mk?h('i',{class:'iqc-cnt'},String(mk)):null)),
    h('div',{class:'iqc-box iqc-rhs'},h('div',{class:'iqc-dd'},h('button',{class:'iqc-g iqc-gc',type:'button',onclick:openMaster},ico('cert'),h('span',null,'Master Award'))))));
  var resume=run?h('div',{class:'iqc-res ok',style:'margin-top:12px'},h('h2',null,'Resume '+(run.kind==='master'?'the master exam':'Set '+(run.t+1)+' quiz')),
    h('p',null,clock((run.end-Date.now())/1000)+' left · '+run.qs.filter(function(q){return q.sel!=null;}).length+' of '+run.qs.length+' answered'),
    h('div',{class:'iqc-row'},h('button',{class:'iqc-g iqc-gold iqc-big',type:'button',onclick:resumeRun},ico('clock'),'Resume'))):null;
  var tiles=h('div',{class:'sets'},T.map(function(t,i){
    var n=t.q.length,l=nLearned(i),pc=Math.round(l/n*100),b=SR(i).best;
    return h('button',{class:'tile gra-tile',style:'--h:'+hue(i),onclick:function(){openSet(i);},'aria-label':'Set '+(i+1)+', '+pc+'% learned'+(b&&b.ok?', quiz passed':'')},
      h('span',{class:'ringbox'},ring(i,76),h('span',{class:'num'},String(i+1))),
      h('span',{class:'meta'},h('b',null,'Set '+(i+1)),h('span',null,n+' Qs · '+pc+'%')),
      b&&b.ok?h('span',{class:'gra-star',title:'Quiz passed',html:svgI('check',13)}):null);}));
  return{top:topbar([['GRE Sentence Completion']]),
    main:h('main',{class:'wrap'},hero,pair,resume,
      h('div',{class:'sec-title'},h('div',{class:'pdfh'},h('div',{class:'gsc5-allrow'},h('h2',null,'All sets'),h('button',{type:'button',class:'lm-learn gsc5-learn',onclick:learnWords},'Learn These Words in Sets')),
        h('button',{class:'pdfb wsb',type:'button','aria-label':'Create a worksheet PDF',onclick:function(){pdfPanel('ws',null);}},h('span',{html:svgI('file',16),style:'display:inline-flex'}),h('span',null,'Worksheet')),
        h('button',{class:'pdfb',type:'button','aria-label':'Create a quiz paper PDF',onclick:function(){pdfPanel('qz',null);}},h('span',{html:svgI('down',16),style:'display:inline-flex'}),h('span',null,'Quiz PDF')),
        h('button',{class:'pdfb gra-qzb',type:'button','aria-label':'Practise a test as a timed quiz',onclick:quizPicker},h('span',{html:svgI('clock',16),style:'display:inline-flex'}),h('span',null,'Quiz')))),
      tiles)};}
function resumeIdx(t){
  var r=SR(t),q=T[t].q,n=q.length,p=Math.min(Math.max(r.pos|0,0),n-1);
  if(!r.learned[q[p].j])return p;
  for(var i=1;i<=n;i++){var k=(p+i)%n;if(!r.learned[q[k].j])return k;}
  return 0;}
function quizGo(t){
  var r=S.run;
  if(r&&!r.done&&!(r.kind==='set'&&r.t===t)&&!confirm('You have a '+(r.kind==='master'?'Master exam':'quiz')+' in progress. Start this quiz instead? The other one will be dropped.'))return;
  startQuiz(t,false);}
function quizPicker(){
  sheet('',function(api){
    var chips=T.map(function(_,i){var b=SR(i).best;
      return h('button',{class:'qzset gra-qzs',type:'button',style:'--h:'+hue(i),onclick:function(){api.close();quizGo(i);}},h('i'),h('span',null,'Set '+(i+1)),b?h('small',{class:b.ok?'ok':''},b.pct+'%'):null);});
    api.set(shHead(api,'Practise a test','30-minute quiz · pass with 80%'),
      h('div',{class:'gra-pad'},h('p',null,'Pick any test and practise it as a timed quiz, whether or not you have learned all of its questions yet.'),h('div',{class:'qzsets'},chips)),
      h('div',{class:'iqb-foot'},h('button',{class:'iqb-btn',type:'button',onclick:api.close},'Close')));});}
function openSet(t){
  if(nLearned(t)>=T[t].q.length){push({s:'done',t:t});return;}
  push({s:'learn',mode:'set',t:t,list:T[t].q.map(function(q){return q.g;}),idx:resumeIdx(t)});}
/* ---------- LEARN (same card as the word lessons) ---------- */
function toggleW(g,key){var st=qst(g);st.w[key]=!st.w[key];draw(true);}
function wordNode(g,key,word,cls){
  var on=!!qst(g).w[key],m=on?mean(ALL[g],word):'';
  return h('span',{class:(cls||'gw')+(on?' on':''),role:'button',tabindex:'0','aria-pressed':String(on),onclick:function(e){e.stopPropagation();toggleW(g,key);},
    onkeydown:function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();toggleW(g,key);}}},
    h('span',{class:'gww'},lc(word)),on?h('span',{class:'gm'+(m?'':' none')},m||'meaning not given'):null);}
function meanPanel(q,word){var m=mean(q,word);return h('div',null,h('span',{class:'lab'},lc(word)),m?h('div',{class:'bnv'},m):h('div',{class:'en'},'Bangla meaning not given in the source'));}
/* first Bangla letter (with its conjuncts and marks) of a meaning: same rule as the app's bnG() */
function bnGlyph(b){b=String(b||'');var i=b.search(/[\u0985-\u09B9\u09DC-\u09DF]/);if(i<0)return '';var r=b.slice(i),g='';
  try{if(window.Intl&&Intl.Segmenter)g=new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(r)[Symbol.iterator]().next().value.segment;}catch(e){}
  if(!g){var m=r.match(/^[\u0985-\u09B9\u09DC-\u09DF](?:\u09CD[\u0995-\u09B9\u09DC-\u09DF])*[\u09BE-\u09CC\u09D7\u0981-\u0983\u09BC]*/);g=m?m[0]:r[0];}return g;}
function ghostLayer(l,bn){var d=h('div',{class:'ghl','aria-hidden':'true'});d.append(h('span',{class:'ghost ar'},'إقرأ'),h('span',{class:'ghost'},l||'A'));
  var g=fxGet().bgh!==false?bnGlyph(bn):'';if(g)d.append(h('span',{class:'ghost bn'},g));return d;}
function learnScreen(sc){
  var g=sc.list[sc.idx],q=ALL[g],st=qst(g),t=q.ti,n=sc.list.length,isSet=sc.mode==='set';
  var R=SR(t),learnedSet=nLearned(t);
  var count=isSet?learnedSet:sc.idx+1,tot=isSet?T[t].q.length:n,pc=Math.round(count/tot*100);
  var crumb=isSet?'Learning':sc.mode==='saved'?'Bookmarked questions':sc.mode==='missed'?'Practise missed':'Review';
  var opts=OPT_ORDER.map(function(i){
    var p=q.o[i],on=st.sel===i,cls='copt'+(on&&!st.checked?' sel':'');
    if(st.checked){cls+=' done';if(i===q.k)cls+=' ok';else if(on)cls+=' no';else cls+=' dim';}
    var pick=function(){if(st.checked)return;st.sel=i;draw(true);};
    var iOn=!!st.w['i'+i],wrap=null;
    var tgl=function(e){e.stopPropagation();var o=!st.w['i'+i];st.w['i'+i]=o;wrap.classList.toggle('open',o);var bt=wrap.querySelector('.gra-i'),ic=wrap.querySelector('.gra-ic');bt.classList.toggle('on',o);bt.setAttribute('aria-pressed',String(o));ic.setAttribute('aria-hidden',String(!o));if(o)ic.removeAttribute('inert');else ic.setAttribute('inert','');};
    var m0=mean(q,p[0]),m1=mean(q,p[1]);
    var cell=function(w,m){return h('span',{class:'gra-icc'},h('small',null,lc(w)),h('span',{class:'gra-bnchip'+(m?'':' none')},m||'—'));};
    var copt=h('div',{class:cls,role:'radio','aria-checked':String(on),tabindex:'0',onclick:pick,onkeydown:function(e){if(e.target===this&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick();}}},
      h('span',{class:'k',onclick:function(e){e.stopPropagation();pick();}},st.checked&&i===q.k?icon('check'):st.checked&&on?icon('x'):LET[i].toUpperCase()),
      h('span',{class:'t'},h('span',{class:'gra-pair'},h('span',{class:'cw'},lc(p[0])))),
      h('button',{type:'button',class:'gra-i'+(iOn?' on':''),'aria-pressed':String(iOn),'aria-label':'Bangla meanings of option '+LET[i].toUpperCase(),title:'Meaning',onclick:tgl,onkeydown:function(e){e.stopPropagation();}},'i'));
    var card=h('div',{class:'gra-ic','aria-hidden':String(!iOn),inert:iOn?null:true},h('div',{class:'gra-icw'},h('div',{class:'gra-icard'},
      h('span',{class:'gra-icl'},'Bangla meaning · Option '+LET[i].toUpperCase()),
      h('div',{class:'gra-icr'},cell(p[0],m0)))));
    wrap=h('div',{class:'gra-ow gra-oc'+(iOn?' open':''),style:'--wb0:'+GRA_WP[i+1][0]+';--wp0:'+GRA_WP[i+1][1]},copt,card);
    return wrap;});
  var fb=null;
  if(st.checked){
    var ok=st.sel===q.k,A=q.o[q.k];
    var X=q.x,mOn=!!st.w.more,more=mOn&&window.IQGSC&&IQGSC.rootNode?IQGSC.rootNode(X.i):null;
    fb=h('section',{class:'fb '+(ok?'ok':'no'),id:'gsc5-fb'},
      h('h3',null,icon(ok?'check':'x'),ok?iqSay(1):iqSay(0)),
      h('div',{class:'fbm'},
        h('div',{style:'grid-column:1/-1'},h('span',{class:'lab'},'Correct answer'),h('p',{class:'gsc5-ans'},LET[q.k].toUpperCase()+')  '+A[0])),
        h('div',{style:'grid-column:1/-1'},h('span',{class:'lab'},'Complete sentence'),h('p',{class:'gsc5-fs'},fsNode(X))),
        h('div',{style:'grid-column:1/-1'},h('span',{class:'lab'},'Sentence meaning'),h('div',{class:'bnv gsc5-bt'},X.bs)),
        h('div',{style:'grid-column:1/-1'},h('span',{class:'lab'},'English meaning'),h('p',{class:'gra-lp'},X.de)),
        h('div',{style:'grid-column:1/-1'},h('span',{class:'lab'},'Bangla meaning'),h('div',{class:'bnv'},X.db))),
      more,
      ok?null:h('div',{class:'chosen'},'You chose ',h('b',null,LET[st.sel].toUpperCase()+') '+q.o[st.sel][0])));}
  var bmOn=!!S.bm[g],ribNew=bmOn&&!RIBSHOWN[g];if(bmOn)RIBSHOWN[g]=1;else delete RIBSHOWN[g];
  var rib=bmOn?h('div',{class:'v7-rib','aria-hidden':'true',style:'--v7-rc:'+ribColor(q)+(ribNew?'':';animation:none')},h('i')):null;
  var hasNote=!!(S.notes[g]&&S.notes[g].trim());
  var noteBtn=h('button',{type:'button',class:'say tgb lb-note','aria-label':'Your note for this question',title:'Note',onclick:function(e){e.stopPropagation();openNote(g);}},h('img',{src:NOTE_IMG,alt:'',draggable:'false'}),h('i',{class:'dot',hidden:hasNote?null:true}));
  var vBtn=h('button',{class:'vcdl',type:'button','aria-label':'Make a V-card of this question',title:'V-card',html:VCICON,onclick:function(e){e.stopPropagation();vcardOpen(q);}});
  var card=h('article',{class:'card wcard gra-qc',style:'--h:'+hue(t)+';--v7-rc:'+ribColor(q)},
    ghostLayer(lc(q.s[0]).charAt(0)||'a',mean(q,q.s[0])),
    h('div',{class:'head'},
      h('div',{class:'stack',style:'gap:8px;width:100%'},
        h('div',{class:'gra-top'},h('div',{class:'row'},h('span',{class:'pill brand'},'Set '+(t+1)+' · Q'+(q.j+1)),h('button',{class:'pill gra-qzp',type:'button','aria-label':'Practise this set as a timed quiz',onclick:function(e){e.stopPropagation();quizGo(t);}},h('span',{html:svgI('clock',13),style:'display:inline-flex'}),'Quiz')),
          h('div',{class:'tgw'},h('div',{class:'lb-tg'},noteBtn),h('div',{class:'sayc'},vBtn))),
        h('div',{class:'word gra-w gsc5-sent','aria-label':'Sentence'},sentNode(q)),
        h('div',{class:'pron'},'Fill in the blank'))),
    h('div',{class:'prompt'},'Choose the word that best completes the sentence'),
    h('div',{class:'gra-opts',role:'radiogroup','aria-label':'Options'},opts),
    fb,rib);
  function go(d){var j=sc.idx+d;if(j<0||j>=n)return;sc.idx=j;if(isSet){R.pos=j;save();}draw();root.scrollTop=0;}
  var head=h('div',{class:'pbar'},
    h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(pc)},h('i',{style:'width:'+pc+'%'})),
    h('small',null,isSet?learnedSet+' / '+tot+' learned':(sc.idx+1)+' / '+n));
  /* the lesson-card bar */
  var lb=function(cls,ic,txt,fn,extra){return h('button',Object.assign({type:'button',class:'lb-b '+cls,onclick:fn,'aria-label':txt},extra||{}),h('span',{class:'c',html:svgI(ic,14)}),h('span',{class:'t'},txt));};
  var first;
  if(!st.checked)first=lb('know','check','Check answer',function(){checkAns(sc);});
  else{var lastOne=!isSet&&sc.idx>=n-1,allD=isSet&&learnedSet>=T[t].q.length;first=lb('know','right',allD?'Start the quiz':lastOne?'Finish':'Next question',function(){nextQ(sc);});}
  var bkBtn=h('button',{type:'button',class:'lb-b gra-bm'+(bmOn?' on':''),'aria-pressed':String(bmOn),'aria-label':bmOn?'Remove bookmark':'Bookmark',onclick:function(){
    var now=!S.bm[g];if(now)S.bm[g]=Date.now();else delete S.bm[g];save();
    bkBtn.classList.toggle('on',now);bkBtn.setAttribute('aria-pressed',String(now));bkBtn.setAttribute('aria-label',now?'Remove bookmark':'Bookmark');
    var old=card.querySelector(':scope>.v7-rib');
    if(now){if(!old){RIBSHOWN[g]=1;card.append(h('div',{class:'v7-rib','aria-hidden':'true',style:'--v7-rc:'+ribColor(q)},h('i')));}}
    else if(old){old.remove();delete RIBSHOWN[g];}
    try{favCount();}catch(e){}}},h('span',{class:'c'},h('i',{class:'gra-bk'})),h('span',{class:'t'},'Bookmark'));
  var bar=h('div',{class:'navrow sbar',style:'justify-content:flex-end'},h('div',{class:'mid lb-mid'},bkBtn,lb('learn','book','Learn these words',function(){openWords(q);}),first));
  var dots=isSet?h('div',{class:'gra-dots'},sc.list.map(function(gg,i){var qq=ALL[gg];return h('i',{class:(SR(qq.ti).learned[qq.j]?'on ':'')+(i===sc.idx?'cur':''),title:'Q'+(qq.j+1)});})):null;
  return{top:topbar(isSet?[['GRE Sentence Completion',toDepth(0)],['Set '+(t+1)],[crumb]]:[['GRE Sentence Completion',toDepth(0)],[crumb]]),
    main:h('main',{class:'wrap gra-pad-b'},head,card,dots),bar:bar,nav:lnNav(sc.idx>0,function(){go(-1);},function(){go(1);},sc.idx<n-1),
    after:function(){if(st.checked&&st._fresh){st._fresh=false;var f=document.getElementById('gsc5-fb');if(f)f.scrollIntoView({block:'nearest',behavior:'smooth'});}}};}
function checkAns(sc){
  var g=sc.list[sc.idx],q=ALL[g],st=qst(g);
  if(st.sel==null){toast('Choose an option first.');return;}
  st.checked=true;st._fresh=true;
  var R=SR(q.ti);R.learned[q.j]=1;R.ok[q.j]=st.sel===q.k?1:0;save();touchDay();if(window.IQQM)IQQM.mc('GRE Sentence Completion',q,st.sel===q.k);
  if(sc.mode==='set'&&nLearned(q.ti)>=T[q.ti].q.length)setTimeout(confetti,200);
  draw(true);}
function nextQ(sc){
  var g=sc.list[sc.idx],q=ALL[g],n=sc.list.length,t=q.ti;
  if(sc.mode==='set'){
    if(nLearned(t)>=T[t].q.length){startQuiz(t,true);return;}
    var R=SR(t),j=sc.idx+1;
    if(j>=n){j=-1;for(var i=0;i<n;i++)if(!R.learned[ALL[sc.list[i]].j]){j=i;break;}if(j<0)j=0;}
    sc.idx=j;R.pos=j;save();draw();root.scrollTop=0;return;}
  if(sc.idx>=n-1){toast('Practice complete');back();return;}
  sc.idx++;draw();root.scrollTop=0;}
/* "Learn these words": a premium word deck, grouped like the question (the answer is not revealed) */
function openWords(q){
  sheet('gra-wsheet',function(api){
    var seen={},k=0;
    var wcard=function(w,kind){var m=mean(q,w),i=k++;
      return h('article',{class:'gra-wd '+kind,style:'--i:'+i},h('span',{class:'gra-wg','aria-hidden':'true'},lc(w).charAt(0)),
        h('b',{class:'gra-ww'},lc(w)),m?h('span',{class:'gra-wm'},m):h('span',{class:'gra-wm none'},'Bangla meaning not given in the source'));};
    var cnt=function(w){var s=lc(w);if(!seen[s]){seen[s]=1;}};
    [0,1,2,3,4].forEach(function(i){cnt(q.o[i][0]);});
    var nW=Object.keys(seen).length;
    var WP=[['#8F5A06','#F9ECCB'],['#2338C9','#E2E7FF'],['#A62B58','#FBE3EA'],['#2C6A4C','#DCEFE3'],['#5A3EC2','#E8E1FB'],['#0A6D9C','#DCF0FA']];
    var wst=function(n){return '--wb0:'+WP[n][0]+';--wp0:'+WP[n][1];};
    var hero=h('section',{class:'gra-wsec',style:wst(0)},h('div',{class:'gra-wl'},h('span',{class:'gra-wk'},'Q'),'The sentence'),
      h('div',{class:'gsc5-wsent'},sentNode(q)));
    var opts=OPT_ORDER.map(function(i){return h('section',{class:'gra-wsec',style:wst(i+1)},h('div',{class:'gra-wl'},h('span',{class:'gra-wk'},LET[i].toUpperCase()),'Option '+LET[i].toUpperCase()),
      h('div',{class:'gra-wpair'},wcard(q.o[i][0],'o')));});
    api.set(h('div',{class:'gra-wh'},h('span',{class:'gra-wic',html:svgI('book',22)}),h('div',null,h('small',null,'Learn these words'),h('b',null,'Set '+(q.ti+1)+' · Q'+(q.j+1)),h('em',null,nW+' words · tap Done when ready')),
        h('button',{class:'iqb-x',type:'button','aria-label':'Close',onclick:api.close,html:svgI('x',18)})),
      h('div',{class:'gra-wlist gsc5-wlist'},hero,opts),
      h('div',{class:'iqb-foot'},h('button',{class:'iqb-btn primary',type:'button',onclick:api.close},'Done')));});}
var GRA_WP=[['#8F5A06','#F9ECCB'],['#2338C9','#E2E7FF'],['#A62B58','#FBE3EA'],['#2C6A4C','#DCEFE3'],['#5A3EC2','#E8E1FB'],['#0A6D9C','#DCF0FA']];
function listSheet(title,idsFn,emptyTxt,primaryTxt,mode,removable){
  sheet('',function(api){
    var draws=function(){
      var ids=idsFn();
      api.set(shHead(api,title,ids.length+' question'+(ids.length===1?'':'s')),
        ids.length?h('div',{class:'iqb-list'},ids.map(function(g){var q=ALL[g];
          return h('div',{class:'iqb-row'},h('div',{class:'iqb-w'},h('b',null,stemTxt(q)),h('i',null,'Set '+(q.ti+1)+' · Q'+(q.j+1)+' · answer '+LET[q.k].toUpperCase()+') '+pairTxt(q.o[q.k]))),
            removable?h('div',{class:'iqb-ac'},h('button',{class:'iqb-mini on',type:'button','aria-label':'Remove',onclick:function(){delete S.bm[g];save();draws();},html:'<i class="gra-bk"></i>'})):null);})):
          h('p',{class:'iqb-empty'},emptyTxt),
        h('div',{class:'iqb-foot'},h('button',{class:'iqb-btn',type:'button',onclick:api.close},'Close'),
          h('button',{class:'iqb-btn primary',type:'button',disabled:!ids.length,onclick:function(){api.close();ids.forEach(function(g){delete QS[g];});push({s:'learn',mode:mode,t:ALL[ids[0]].ti,list:ids.slice(),idx:0});}},primaryTxt)));};
    draws();});}
function openSaved(){listSheet('Bookmarked questions',function(){return Object.keys(S.bm).map(Number).filter(function(g){return ALL[g];}).sort(function(a,b){return a-b;});},'Nothing bookmarked yet. Tap Bookmark on any question to keep it here.','Practise bookmarked','saved',true);}
function openMissed(){listSheet('Mistake notebook',missedIds,'No mistakes yet. Wrong answers are collected here automatically.','Practise missed','missed',false);}
/* ---------- DONE (a test whose questions are all learned) ---------- */
function doneScreen(sc){
  var t=sc.t,R=SR(t),b=R.best,n=T[t].q.length,run=(RUN&&!RUN.done?RUN:S.run);if(run&&(run.kind!=='set'||run.t!==t))run=null;
  var miss=(R.missed||[]).filter(function(j){return T[t].q[j];});
  var all=T[t].q.map(function(q){return q.g;});
  var head=h('section',{class:'hub-head',style:'--h:'+hue(t)},
    h('span',{class:'ringbox'},ring(t,112),h('span',{class:'num'},String(t+1))),
    h('div',{class:'stack',style:'gap:10px'},
      h('span',{class:'eyebrow'},'Questions 1 to '+n),
      h('div',{class:'pdfh'},h('h1',null,'Set '+(t+1)),
        h('button',{class:'pdfb wsb',type:'button','aria-label':'Create a worksheet PDF of this test',onclick:function(){pdfPanel('ws',[t]);}},h('span',{html:svgI('file',16),style:'display:inline-flex'}),h('span',null,'Worksheet'))),
      h('div',{class:'row'},h('span',{class:'pill good'},'All '+n+' learned'),b?h('span',{class:'pill '+(b.ok?'good':'amber')},'Best '+b.pct+'%'+(b.ok?' · passed':'')):h('span',{class:'pill'},'Quiz not taken yet'))));
  var step=function(num,title,txt,actions,hl){return h('article',{class:'card step'+(hl?' hl':'')},h('span',{class:'n'},num),h('h3',null,title),h('p',null,txt),actions);};
  var steps=h('section',{class:'steps four'},
    step('1','Study the questions','Read each question again, tap the i button beside an option for its Bangla meaning, and open the word list.',
      h('div',{class:'actions'},h('button',{class:'btn primary',type:'button',onclick:function(){all.forEach(function(g){delete QS[g];});push({s:'learn',mode:'review',t:t,list:all.slice(),idx:0});}},icon('book'),'Review questions'))),
    step('2','Take the quiz','All '+n+' questions, 20 minutes, hint bulb after one third of the time for a question ('+(+(SET_SEC/n/3).toFixed(1))+' s). Pass with 80%, or 90% if you open a hint.',
      h('div',{class:'actions'},run?h('button',{class:'btn primary',type:'button',onclick:resumeRun},icon('clock'),'Resume · '+clock((run.end-Date.now())/1000)+' left'):h('button',{class:'btn primary',type:'button',onclick:function(){startQuiz(t,false);}},icon('clock'),'Start the quiz')),true),
    step('3','Practise the missed','The questions you got wrong in the quiz come back here for another round.',
      h('div',{class:'actions duo duo2'},h('button',{class:'btn primary',type:'button',disabled:!miss.length,onclick:function(){var ids=miss.map(function(j){return T[t].q[j].g;});ids.forEach(function(g){delete QS[g];});push({s:'learn',mode:'missed',t:t,list:ids,idx:0});}},icon('redo'),'Missed only'+(miss.length?' ('+miss.length+')':'')))),
    step('4','Print or start again','Print the set with all its details, or restart learning it from the first question.',
      h('div',{class:'actions duo'},h('button',{class:'btn primary',type:'button',onclick:function(){pdfPanel('qz',[t]);}},h('span',{html:svgI('down',17),style:'display:inline-flex'}),'Quiz PDF'),
        h('button',{class:'btn soft',type:'button',onclick:function(){if(confirm('Mark every question of Set '+(t+1)+' as not learned and start again?')){R.learned={};R.ok={};R.pos=0;save();repl({s:'learn',mode:'set',t:t,list:all.slice(),idx:0});}}},icon('redo'),'Learn again'))));
  return{top:topbar([['GRE Sentence Completion',toDepth(0)],['Set '+(t+1)]]),main:h('main',{class:'wrap'},head,steps)};}
/* ---------- QUIZ ENGINE (set quiz and master exam share it) ---------- */
var RUN=null,LAST=null,TICK=0;
var SET_SEC=1200,SET_HINT=60,M_N=80,M_SEC=3600,M_HINT=5;
function persistRun(){try{if(RUN&&!RUN.done){S.run=RUN;save();}}catch(e){}}
function pushOrRepl(sc){var top=NAV[NAV.length-1];if(top&&top.s==='result')repl(sc);else push(sc);}
function mkRun(kind,list,o){
  return{kind:kind,t:o.t,name:o.name||'',code:o.code||'',k:o.k,qs:list.map(function(g){return{g:g,sel:null,hint:false,spent:0};}),pos:0,
    total:o.sec,end:Date.now()+o.sec*1000,hintAt:o.hintAt,started:Date.now(),done:false,last:Date.now()};}
function startQuiz(t,fromLearn){
  var run=S.run;
  if(run&&!run.done&&run.kind==='set'&&run.t===t){RUN=run;}
  else{RUN=mkRun('set',T[t].q.map(function(q){return q.g;}),{t:t,sec:SET_SEC,hintAt:SET_SEC/T[t].q.length/3});S.run=RUN;save();}
  RUN.last=Date.now();
  if(fromLearn){var top=NAV[NAV.length-1];if(top&&top.s==='learn')NAV[NAV.length-1]={s:'done',t:t};}
  pushOrRepl({s:'quiz'});}
function startQuizFresh(t){
  RUN=mkRun('set',T[t].q.map(function(q){return q.g;}),{t:t,sec:SET_SEC,hintAt:SET_SEC/T[t].q.length/3});S.run=RUN;save();repl({s:'quiz'});}
function resumeRun(){
  var run=(RUN&&!RUN.done)?RUN:S.run;if(!run)return;RUN=run;RUN.last=Date.now();
  if(RUN.end<=Date.now()){finishRun(true);return;}
  var top=NAV[NAV.length-1];if(top&&top.s==='quiz')return;
  push({s:'quiz'});}
function askLeave(){
  if(document.getElementById('gsc5-conf'))return;
  var close=function(){var o=document.getElementById('gsc5-conf');if(o)o.remove();};
  var ov=h('div',{id:'gsc5-conf',class:'exconf',role:'dialog','aria-modal':'true',style:'z-index:400',onclick:function(e){if(e.target===ov)close();}},
    h('div',{class:'exconfbox'},h('h3',null,'Leave the '+(RUN.kind==='master'?'exam':'quiz')+'?'),
      h('p',null,'You can come back and resume. The clock keeps running while you are away.'),
      h('div',{class:'row',style:'justify-content:flex-end;gap:8px'},
        h('button',{class:'btn ghost',type:'button',onclick:close},'Keep going'),
        h('button',{class:'btn',type:'button',onclick:function(){close();persistRun();LEAVING=true;try{history.back();}catch(e){LEAVING=false;popOne();}}},'Save & leave'),
        h('button',{class:'btn primary',type:'button',onclick:function(){close();finishRun(false);}},'End now'))));
  document.body.append(ov);}
function finishRun(timeUp){
  if(!RUN||RUN.done)return;
  clearInterval(TICK);TICK=0;
  var run=RUN;run.done=true;
  var N=run.qs.length,right=run.qs.filter(function(x){return x.sel===ALL[x.g].k;}).length,hints=run.qs.filter(function(x){return x.hint;}).length;
  var thr=hints?90:80,pct=Math.round(1000*right/N)/10,ok=pct>=thr;
  var used=Math.max(0,Math.min(run.total,Math.round((Math.min(Date.now(),run.end)-run.started)/1000)));
  var res={t:Date.now(),kind:run.kind,set:run.t,name:run.name,code:run.code,right:right,n:N,hints:hints,thr:thr,pct:pct,ok:ok,tt:used,timeUp:!!timeUp};
  if(run.kind==='set'){
    var R=SR(run.t);R.tries.unshift(res);R.tries.length=Math.min(R.tries.length,20);
    if(!R.best||res.pct>R.best.pct||(res.ok&&!R.best.ok))R.best=res;
    R.missed=run.qs.filter(function(x){return x.sel!==ALL[x.g].k;}).map(function(x){return ALL[x.g].j;});
  }else{
    S.m.tries.unshift(res);S.m.tries.length=Math.min(S.m.tries.length,20);
    if(ok&&(!S.m.award||res.pct>S.m.award.pct))S.m.award=Object.assign({},res);
  }
  if(window.IQQM)run.qs.forEach(function(x){if(x.sel!=null)IQQM.mc('GRE Sentence Completion',ALL[x.g],x.sel===ALL[x.g].k)});S.run=null;save();touchDay();LAST={run:run,res:res,only:false};
  if(res.pct>=80)confetti();
  if(root.hidden)return;
  var top=NAV[NAV.length-1];
  if(top&&top.s==='quiz'){NAV[NAV.length-1]={s:'result'};draw();root.scrollTop=0;}else push({s:'result'});}
function wordsSpan(p,cls){return h('span',{class:cls||'gra-pair'},h('b',{class:'cw'},lc(p[0])));}
function quizScreen(){
  var run=RUN;
  if(!run||run.done){setTimeout(function(){if(LAST)repl({s:'result'});else back();},0);return{top:topbar([['GRE Sentence Completion',toDepth(0)],['Quiz']]),main:h('main',{class:'wrap'})};}
  var q=run.qs[run.pos],Q=ALL[q.g],N=run.qs.length,isM=run.kind==='master';
  var refs={};
  var opts=OPT_ORDER.map(function(i){var p=Q.o[i],on=q.sel===i;
    var pick=function(){q.sel=on?null:i;persistRun();draw(true);};
    return h('button',{class:'copt'+(on?' sel':''),type:'button','aria-pressed':String(on),onclick:pick},
      h('span',{class:'k'},LET[i].toUpperCase()),
      h('span',{class:'t'},wordsSpan(p)));});
  var answered=run.qs.filter(function(x){return x.sel!=null;}).length;
  refs.num=h('b',null,clock((run.end-Date.now())/1000));
  refs.timer=h('span',{class:'extimer',role:'timer','aria-label':'Time left'},icon('clock'),refs.num);
  refs.fill=h('i');refs.bar=h('div',{class:'exbar'},refs.fill);
  refs.bulb=h('button',{class:'exhbtn'+(q.hint?' on':''),type:'button',hidden:q.hint?null:true,'aria-label':'Hint',title:'Hint','aria-expanded':String(!!q.hint),'aria-pressed':String(!!q.hint),html:BULB,onclick:function(){q.hint=true;var open=refs.hint.hidden;refs.hint.hidden=!open;refs.bulb.classList.toggle('on',open);refs.bulb.setAttribute('aria-expanded',String(open));persistRun();}});
  var hm=function(w){var m=mean(Q,w);return h('span',{style:'display:block'},h('b',null,lc(w)),' — ',h('mark',{class:'bn'},m||'—'));};
  refs.hint=h('div',{class:'exhint','aria-live':'polite',hidden:q.hint?null:true},h('span',{class:'hk'},'Hint'),h('span',null,'Read the whole sentence, then test each option in the blank.'));
  var last=run.pos>=N-1;
  function goQ(i){if(i<0||i>=N)return;run.pos=i;persistRun();draw();root.scrollTop=0;}
  function confirmFinish(){
    var left=run.qs.filter(function(x){return x.sel==null;}).length;
    var close=function(){var o=document.getElementById('gsc5-conf');if(o)o.remove();};
    if(document.getElementById('gsc5-conf'))return;
    var ov=h('div',{id:'gsc5-conf',class:'exconf',role:'dialog','aria-modal':'true',style:'z-index:400',onclick:function(e){if(e.target===ov)close();}},
      h('div',{class:'exconfbox'},h('h3',null,'Finish now?'),h('p',null,left?left+' question'+(left>1?'s are':' is')+' unanswered and will count as wrong.':'All questions are answered.'),
        h('div',{class:'row',style:'justify-content:flex-end;gap:8px'},h('button',{class:'btn ghost',type:'button',onclick:close},'Keep going'),h('button',{class:'btn primary',type:'button',onclick:function(){close();finishRun(false);}},'Finish'))));
    document.body.append(ov);}
  function openPalette(){
    sheet('',function(api){
      api.set(shHead(api,'Questions',answered+' of '+N+' answered'),
        h('div',{class:'gra-pal'},run.qs.map(function(x,i){return h('button',{type:'button',class:(x.sel!=null?'ans ':'')+(i===run.pos?'cur':''),onclick:function(){api.close();goQ(i);}},String(i+1));})),
        h('div',{class:'iqb-foot'},h('button',{class:'iqb-btn primary',type:'button',onclick:api.close},'Close')));});}
  var main=h('main',{class:'wrap'},
    h('div',{class:'exhead'},
      h('div',{class:'row'},h('span',{class:'pill brand'},'Question '+(run.pos+1)+' / '+N),h('span',{class:'pill'},'Sentence'),isM?h('span',{class:'pill amber'},'Master · '+run.name):null),
      h('div',{class:'row',style:'gap:8px;flex-wrap:nowrap'},refs.timer,h('span',{style:'display:inline-flex;width:40px;height:40px;align-items:center;justify-content:center'},refs.bulb))),
    refs.hint,refs.bar,
    h('div',{class:'pbar',style:'margin-block:10px 14px'},h('div',{class:'meter'},h('i',{style:'width:'+Math.round(answered/N*100)+'%'})),h('small',null,answered+' answered')),
    h('article',{class:'card qcard'},
      h('div',{class:'prompt'},'Choose the word that best completes the sentence'),
      h('div',{class:'exword gra-w gsc5-sent'},sentNode(Q)),
      h('div',{class:'gra-opts opts',role:'group','aria-label':'Answer choices'},opts)),
    h('div',{class:'exfoot'},
      h('button',{class:'btn ghost',type:'button',onclick:confirmFinish},'End '+(isM?'exam':'quiz')),
      h('div',{class:'row',style:'gap:8px;flex-wrap:nowrap'},
        h('button',{class:'btn',type:'button','aria-label':'Previous question',disabled:run.pos===0,onclick:function(){goQ(run.pos-1);}},icon('left')),
        h('button',{class:'btn',type:'button','aria-label':'Question list',onclick:openPalette},icon('grid')),
        last?h('button',{class:'btn primary',type:'button',onclick:confirmFinish},'Finish',icon('check')):
          h('button',{class:'btn primary',type:'button',onclick:function(){goQ(run.pos+1);}},q.sel==null?'Skip':'Next',icon('right')))));
  var after=function(){
    var t0=Date.now();run.last=Date.now();
    TICK=setInterval(function(){
      if(!RUN||RUN.done||root.hidden){clearInterval(TICK);return;}
      var now=Date.now(),dt=now-(run.last||now);run.last=now;
      if(!document.hidden&&dt<1500)q.spent+=dt/1000;
      var left=Math.max(0,(run.end-now)/1000);
      refs.num.textContent=clock(left);refs.fill.style.width=(left/run.total*100)+'%';
      var st=left<=300?'danger':left<=900?'warn':'';refs.timer.className='extimer '+st;refs.bar.className='exbar '+st;
      if(!q.hint&&refs.bulb.hidden&&q.spent>=run.hintAt)refs.bulb.hidden=false;
      if(now-t0>5000){t0=now;persistRun();}
      if(left<=0){clearInterval(TICK);finishRun(true);}
    },250);
    CLEAN.push(function(){clearInterval(TICK);persistRun();});
    refs.fill.style.width=(Math.max(0,(run.end-Date.now())/1000)/run.total*100)+'%';
    if(!q.hint&&q.spent>=run.hintAt)refs.bulb.hidden=false;};
  return{top:topbar(isM?[['GRE Sentence Completion',toDepth(0)],['Master exam']]:[['GRE Sentence Completion',toDepth(0)],['Set '+(run.t+1)],['Quiz']]),main:main,after:after};}
/* ---------- RESULT ---------- */
function resultScreen(){
  if(!LAST){setTimeout(back,0);return{top:topbar([['GRE Sentence Completion',toDepth(0)],['Result']]),main:h('main',{class:'wrap'})};}
  var run=LAST.run,r=LAST.res,N=run.qs.length,isM=run.kind==='master';
  var verdict=r.pct>=90?'Outstanding':r.pct>=75?'Strong result':r.pct>=60?'Solid — a little more practice':'Keep going — review the missed questions';
  var blank=run.qs.filter(function(x){return x.sel==null;}).length;
  var missed=run.qs.filter(function(x){return x.sel!==ALL[x.g].k;});
  var hintTxt=(r.hints?r.hints+' hint'+(r.hints>1?'s':'')+' used, so 90% was needed':'No hint used, so 80% was needed');
  var banner=h('section',{class:'iqc-res '+(r.ok?'ok':'no')},
    h('h2',null,isM?(r.ok?'★ Master of “GRE Sentence Completion” — awarded':'Master exam not passed this time'):(r.ok?'★ Set '+(r.set+1)+' quiz passed':'Set '+(r.set+1)+' quiz not passed yet')),
    isM?h('p',null,r.right+' of '+r.n+' correct · '+r.pct+'% · paper “'+r.name+'” (code '+r.code+')'):null,
    h('p',null,hintTxt+(r.ok?' — you passed.':' — you scored '+r.pct+'%.'+(isM?'':' Review the missed questions and try again.'))),
    isM&&r.ok?h('div',{class:'iqc-row'},h('button',{class:'iqc-g iqc-gold iqc-big',type:'button',onclick:function(){certPanel();}},ico('crown'),'Get your Master certificate')):null);
  var hero=h('section',{class:'card exres'},
    h('div',null,h('div',{class:'exscore'},String(r.right),h('small',null,' / '+N)),h('span',{class:'pill '+(r.pct>=60?'good':'amber')},r.pct+'%')),
    h('div',{class:'stack',style:'gap:14px'},
      h('h1',{style:'font-size:clamp(1.6rem,4vw,2.2rem)'},verdict),
      h('div',{class:'stats'},
        h('div',null,h('b',null,fmtT(r.tt)),h('span',null,'time used')),
        h('div',null,h('b',null,fmtT(r.tt/N)),h('span',null,'avg per question')),
        h('div',null,h('b',null,String(r.hints)),h('span',null,'hints used')),
        h('div',null,h('b',null,String(blank)),h('span',null,'unanswered'))),
      h('div',{class:'exbtns'},
        h('div',{class:'exbr'},
          isM?h('button',{class:'btn primary',type:'button',onclick:openMaster},icon('crown'),'Another master exam'):h('button',{class:'btn primary',type:'button',onclick:function(){startQuizFresh(r.set);}},icon('redo'),'Retake quiz'),
          missed.length?h('button',{class:'btn',type:'button',onclick:function(){var ids=missed.map(function(x){return x.g;});ids.forEach(function(g){delete QS[g];});push({s:'learn',mode:'missed',t:ALL[ids[0]].ti,list:ids,idx:0});}},icon('redo'),'Practise '+missed.length+' missed'):null),
        h('div',{class:'exbr'},
          h('button',{class:'btn ghost',type:'button',onclick:back},'Back to '+(isM?'folder':'test')),
          !isM?h('button',{class:'btn',type:'button',onclick:function(){pdfPanel('ws',[r.set]);}},h('span',{html:svgI('file',17),style:'display:inline-flex'}),'Worksheet'):null))));
  var list=run.qs.map(function(x,i){return[x,i];}).filter(function(p){return !LAST.only||p[0].sel!==ALL[p[0].g].k;});
  var main=h('main',{class:'wrap'},banner,hero,
    h('div',{class:'sec-title'},h('h2',null,'Review'),h('button',{class:'qzmini',type:'button',onclick:function(){LAST.only=!LAST.only;draw(true);}},LAST.only?'Show all questions':'Only mistakes ('+missed.length+')')),
    h('div',{class:'stack'},list.length?list.map(function(p){return reviewItem(p[0],p[1]);}):h('p',{style:'color:var(--ink-2)'},'No mistakes. Every answer was right.')));
  return{top:topbar(isM?[['GRE Sentence Completion',toDepth(0)],['Master exam result']]:[['GRE Sentence Completion',toDepth(0)],['Set '+(r.set+1)],['Result']]),main:main};}
function reviewItem(x,i){
  var Q=ALL[x.g],ok=x.sel===Q.k,cls=ok?'ok':x.sel==null?'skip':'no',st=x.sel==null?'Not answered':ok?'Correct':'Wrong';
  var A=Q.o[Q.k];
  return h('article',{class:'card exrev '+cls},
    h('div',{class:'row',style:'justify-content:space-between'},h('div',{class:'row',style:'gap:8px'},h('span',{class:'pill'},'Q'+(i+1)),h('span',{class:'pill'},'Set '+(Q.ti+1)+' · Q'+(Q.j+1)),x.hint?h('span',{class:'pill amber'},'Hint used'):null),
      h('span',{class:'pill '+(ok?'good':x.sel==null?'amber':'bad')},icon(ok?'check':'x'),st)),
    h('div',null,h('span',{class:'eyebrow'},'Question'),h('div',{class:'row',style:'gap:8px'},h('b',{class:'exword sm'},stemTxt(Q)))),
    h('div',{class:'exans'},h('span',{class:'eyebrow'},'You'),h('span',null,x.sel==null?'—':LET[x.sel].toUpperCase()+') '+pairTxt(Q.o[x.sel])),
      ok?null:h('span',{class:'eyebrow'},'Answer'),ok?null:h('b',null,LET[Q.k].toUpperCase()+') '+pairTxt(A))),
    h('div',{class:'exnote'},h('b',null,pairTxt(A)),h('span',{class:'gra-lp'},Q.e)),
    h('details',{class:'gra-det'},h('summary',null,'Words and meanings'),h('div',{class:'gra-vl'},Q.v.map(function(v){return h('div',null,h('b',null,lc(v[0])),' — ',h('span',{class:'bn'},v[1]||'—'));}))));}
/* ---------- MASTER AWARD ---------- */
var FL=['Shapla','Kashful','Bakul','Krishnachura','Shiuli','Hasnahena','Jui','Kamini','Rajanigandha','Golap'];
var PAPERS=null;
function papers(){
  if(PAPERS)return PAPERS;
  var R=rngf(20260613),deck=[],out=[];
  function refill(){deck=[];for(var g=0;g<NQ;g++)deck.push(g);for(var a=deck.length-1;a>0;a--){var b=Math.floor(R()*(a+1)),x=deck[a];deck[a]=deck[b];deck[b]=x;}}
  refill();
  for(var p=0;p<FL.length;p++){var paper=[],seen={};
    while(paper.length<M_N){if(!deck.length)refill();var g=deck.pop();if(seen[g])continue;seen[g]=1;paper.push(g);}
    out.push(paper);}
  var codes=out.map(function(pp,k){var hh=2166136261;(FL[k]+pp.join(',')).split('').forEach(function(c){hh^=c.charCodeAt(0);hh=Math.imul(hh,16777619)>>>0;});return hh.toString(36).toUpperCase().padStart(5,'0').slice(0,5);});
  PAPERS={list:out,codes:codes};return PAPERS;}
function pickPaper(){var M=S.m,P=papers(),free=P.list.map(function(_,i){return i;}).filter(function(i){return M.used.indexOf(i)<0;});
  if(!free.length){M.used=[];free=P.list.map(function(_,i){return i;});}
  return free[Math.floor(Math.random()*free.length)];}
function startMaster(k){
  var P=papers(),M=S.m;if(M.used.indexOf(k)<0)M.used.push(k);
  RUN=mkRun('master',shuffle(P.list[k]),{t:-1,k:k,name:FL[k],code:P.codes[k],sec:M_SEC,hintAt:M_HINT});S.run=RUN;save();
  pushOrRepl({s:'quiz'});}
function openMaster(){
  var f=floatCard('iqc-ms'),M=S.m,sv=S.run&&!S.run.done&&S.run.kind==='master'?S.run:null,aw=M.award;
  var kids=[cdHead('crown','Master of “GRE Sentence Completion”',f),
    h('ul',{class:'iqc-rules'},
      h('li',null,'Master examination · '+M_N+' multiple-choice questions drawn from all '+T.length+' sets, shuffled together.'),
      h('li',null,'You have 1 hour. The clock keeps running once you start.'),
      h('li',null,'A hint bulb appears 5 seconds after each question appears.'),
      h('li',null,'You receive a random unique paper that will not repeat for you until you have taken them all.'),
      h('li',null,'Pass mark: 80% without any hint, or 90% if you open any hint.')),
    h('div',{class:'iqc-stat'+(aw?' ok':'')},aw?'★ Awarded · '+aw.pct+'% · '+new Date(aw.t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):(M.tries[0]?'Last attempt: '+M.tries[0].pct+'% (needed '+M.tries[0].thr+'%). Try again with another paper.':'Not earned yet. Pass the master exam to unlock the certificate.'))];
  if(aw)kids.push(h('div',{class:'iqc-row'},h('button',{class:'iqc-g iqc-gold',type:'button',onclick:function(){f.close();certPanel();}},ico('cert'),'Certificate')));
  if(sv)kids.push(h('button',{class:'iqc-b p iqc-big',type:'button',onclick:function(){f.close();resumeRun();}},ico('clock'),'Resume exam · '+clock((sv.end-Date.now())/1000)+' left'));
  else kids.push(h('button',{class:'iqc-b p iqc-big',type:'button',onclick:function(){generating(f);}},ico('crown'),'Start master exam'),h('div',{class:'iqc-sm',style:'text-align:center'},'The exam starts at once and the clock keeps running.'));
  f.body.replaceChildren.apply(f.body,kids);}
function generating(f0){
  var k=pickPaper(),P=papers(),dur=3000+Math.random()*1000,t0=performance.now();f0.close();
  var f=floatCard('iqc-ms');
  var ring=h('div',{class:'iqc-mgr',html:'<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="iqmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecd089"/><stop offset="1" stop-color="#b08a3e"/></linearGradient></defs><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(176,138,62,.22)" stroke-width="7"/><circle class="arc" cx="50" cy="50" r="42" fill="none" stroke="url(#iqmg)" stroke-width="7" stroke-linecap="round" stroke-dasharray="263.9" stroke-dashoffset="263.9" transform="rotate(-90 50 50)"/><circle class="orb" cx="50" cy="50" r="48" fill="none" stroke="#c9a24a" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="26 276"/></svg><b>0%</b>'});
  f.body.replaceChildren(h('div',{class:'iqc-mg',role:'status','aria-live':'polite'},h('span',{class:'iqc-mgi',html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC.crown+'</svg>'}),h('h3',null,'Generating your unique exam set'),ring,h('div',{class:'iqc-sm'},'Preparing your questions…')));
  var arc=ring.querySelector('.arc'),pc=ring.querySelector('b');
  var alive=function(){return FLC===f;};
  var reveal=function(){if(!alive())return;
    var g=floatCard('iqc-ms');
    g.body.replaceChildren(cdHead('crown','Your exam set is ready',g),
      h('p',{class:'iqc-mgt'},'Your unique set is ',h('b',null,'“'+FL[k]+'”'),' and your unique set code is ',h('b',null,'“'+P.codes[k]+'”'),'.'),
      h('button',{class:'iqc-b p iqc-big',type:'button',onclick:function(){g.close();startMaster(k);}},ico('cert'),'Start exam'));};
  var tick=function(now){if(!alive())return;var x=Math.min(1,(now-t0)/dur),e=x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;arc.style.strokeDashoffset=String(263.9*(1-e));pc.textContent=Math.round(e*100)+'%';
    if(x<1)requestAnimationFrame(tick);else setTimeout(reveal,450);};
  requestAnimationFrame(tick);}
/* ---------- V-CARD for an question (same maker as the app's V-card, different content) ---------- */
var VCICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15m0 0-6-6m6 6 6-6"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-4.6-4.6a1.5 1.5 0 0 0-2.1 0L6 19.5"/></svg>';
var VC_RT=[{id:'1:1',name:'Square',w:1,h:1,use:'Instagram & Facebook posts, WhatsApp, profile grids'},{id:'4:5',name:'Portrait',w:4,h:5,use:'Instagram & Facebook feed posts (taller, takes more of the screen)'},{id:'3:4',name:'Grid',w:3,h:4,use:'Instagram profile grid, Threads'},{id:'4:3',name:'Classic',w:4,h:3,use:'Slides, iPad, classic photo'}];
var VC_FMT=[['png','PNG','image/png'],['jpg','JPG','image/jpeg'],['webp','WebP','image/webp']];
var VC_OPEN=null,VC_MAXPX=16000000;
var vcS={get:function(k,d){try{var v=localStorage.getItem('vc.'+k);return v==null?d:v;}catch(e){return d;}},set:function(k,v){try{localStorage.setItem('vc.'+k,v);}catch(e){}}};
function vcDim(r){var a=r[0]/r[1];return a>=1?[1000*a,1000]:[1000,1000/a];}
function vcFonts(){var v=fxGet();return{word:fxFam('word',v.word),bn:fxFam('bn',v.bn),sent:fxFam('sent',v.sent)};}
function vcLoad(f){
  var fam=function(s){var m=/"([^"]+)"/.exec(s||'');return m&&m[1];},L=function(d,t){return document.fonts?document.fonts.load(d,t).catch(function(){}):Promise.resolve();};
  var w=fam(f.word),b=fam(f.bn),sf=fam(f.sent),p=[];
  try{if(window.VCard&&VCard._load)p.push(VCard._load());}catch(e){}
  if(w)p.push(L('700 100px "'+w+'"','abcABC'));
  if(sf)p.push(L('500 30px "'+sf+'"','abcABC'));
  if(b)p.push(L('500 30px "'+b+'"','ইবাংলা'),L('700 30px "'+b+'"','ই'));
  return Promise.all(p).then(function(){return document.fonts&&document.fonts.ready;}).catch(function(){});}
function vcMark(c,T,x,base,fs,w){c.save();c.fillStyle=T.amberSoft;vcRR(c,x-6,base-fs*.8,w+12,fs*1.06,Math.max(6,fs*.12));c.fill();c.fillStyle=T.amber;c.fillRect(x-6,base+fs*.2,w+12,Math.max(3.4,fs*.045));c.restore();}
function vcRR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function vcLS(c,px){if('letterSpacing' in c)c.letterSpacing=px+'px';}
function vcWrap(c,text,maxW){
  var ws=String(text||'').trim().split(/\s+/),lines=[],cur='';
  ws.forEach(function(w){var t=cur?cur+' '+w:w;if(cur&&c.measureText(t).width>maxW){lines.push(cur);cur=w;}else cur=t;});
  if(cur)lines.push(cur);return lines;}
function vcBnFirst(b){b=String(b||'');var i=b.search(/[\u0985-\u09B9\u09DC-\u09DF]/);if(i<0)return '';var r=b.slice(i),g='';
  try{if(window.Intl&&Intl.Segmenter)g=new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(r)[Symbol.iterator]().next().value.segment;}catch(e){}
  if(!g){var m=r.match(/^[\u0985-\u09B9\u09DC-\u09DF](?:\u09CD[\u0995-\u09B9\u09DC-\u09DF])*[\u09BE-\u09CC\u09D7\u0981-\u0983\u09BC]*/);g=m?m[0]:r[0];}return g;}
function vcDraw(cv,N,o,bg){
  var Q=o.q,dm=vcDim(o.ratio),BW=dm[0],BH=dm[1],T=o.theme,FW=o.fw,FB=o.fb,FL=(o.fs?o.fs+',':'')+o.fb,UI='"Instrument Sans","Segoe UI",system-ui,sans-serif',AR='"Noorehira","Scheherazade New","Amiri",serif';
  cv.width=Math.round(N*BW/1000);cv.height=Math.round(N*BH/1000);
  var c=cv.getContext('2d');c.setTransform(N/1000,0,0,N/1000,0,0);c.textBaseline='alphabetic';
  c.fillStyle='#fff';c.fillRect(0,0,BW,BH);if(bg)c.drawImage(bg,0,0,BW,BH);
  var M0=function(w){return mean(Q,w)||'';};
  var ghostPass=function(k){
    c.save();c.globalAlpha=k;c.fillStyle=T.ghost;c.textAlign='right';c.font='800 560px "Bricolage Grotesque","Segoe UI",sans-serif';vcLS(c,-28);c.fillText(lc(Q.s[0]).charAt(0).toUpperCase(),BW+34,BH+70);vcLS(c,0);
    if(o.bgl){var g=vcBnFirst(M0(Q.s[0])||M0(Q.s[1]));if(g){c.font='900 620px '+FB;c.textAlign='left';var bm=c.measureText(g),ba=bm.actualBoundingBoxAscent||400,bd=bm.actualBoundingBoxDescent||0;c.fillText(g,14,BH*.575+(ba-bd)/2);}}
    c.direction='rtl';c.textAlign='right';c.font='700 460px '+AR;c.fillText('\u0625\u0642\u0631\u0623',BW+10,330);
    c.restore();};
  ghostPass(.68);
  if(o.line){c.fillStyle=T.frame;vcRR(c,BW-9,BH/2-220,18,440,9);c.fill();}
  if(o.border){c.save();c.strokeStyle=T.frame;c.lineWidth=3.2;vcRR(c,24,24,BW-48,BH-48,34);c.stroke();c.globalAlpha=.55;c.lineWidth=1.3;vcRR(c,37,37,BW-74,BH-74,24);c.stroke();c.restore();}
  var PX=68,CW=BW-PX*2;
  /* header */
  var head='GRE SENTENCE COMPLETION · SET '+(Q.ti+1)+' · Q'+(Q.j+1);
  c.fillStyle=T.amber;vcRR(c,PX,86,22,7,3.5);c.fill();
  c.fillStyle=T.brand;c.font='700 24px '+UI;vcLS(c,4);c.textAlign='left';c.fillText(head,PX+34,98);var hEnd=PX+34+c.measureText(head).width;vcLS(c,0);
  if(o.ar){var A='اقرأ باسم ربك الذي خلق',as=34;c.save();c.direction='rtl';c.textAlign='right';if('wordSpacing' in c)c.wordSpacing='12px';c.font='400 '+as+'px '+AR;
    var room=BW-PX-hEnd-28;while(as>20&&c.measureText(A).width>room){as--;c.font='400 '+as+'px '+AR;}c.fillStyle=T.ink2;c.fillText(A,BW-PX,102);c.restore();}
  /* footer: the app's own V-card footer (logo + IQRA VOCAB, faint e-mail, LEARN WITH PASSION) */
  var DISP='"Bricolage Grotesque","Segoe UI",system-ui,sans-serif',FT=BH-106,FC=FT+29,FH=42;
  c.font='700 22px '+DISP;vcLS(c,.3);
  var nameW=c.measureText('IQRA VOCAB').width,LS=30,lx=PX-14+9,pw1=9+LS+10+nameW+20;
  c.fillStyle=T.box;vcRR(c,PX-14,FC-FH/2,pw1,FH,FH/2);c.fill();
  try{if(window.VCard&&VCard._logo)VCard._logo(c,lx,FC-LS/2,LS,T);}catch(e){}
  c.fillStyle=T.ink;c.textAlign='left';c.fillText('IQRA VOCAB',lx+LS+10,FC+8);vcLS(c,0);
  c.font='600 16px '+UI;vcLS(c,3);
  var tag='LEARN WITH PASSION',tw2=c.measureText(tag).width+36;
  c.fillStyle=T.box;vcRR(c,BW-PX+14-tw2,FC-21,tw2,42,21);c.fill();
  c.fillStyle=T.lab;c.textAlign='right';c.fillText(tag,BW-PX-4,FC+6);vcLS(c,0);
  c.save();c.globalAlpha=.5;c.fillStyle=T.lab;c.font='500 14px '+UI;vcLS(c,.5);c.textAlign='center';c.fillText('iqravocab@gmail.com',BW/2,FC+5);vcLS(c,0);c.restore();
  c.textAlign='left';
  /* layout, scaled until everything fits */
  var top=140,bot=BH-128,avail=bot-top,order=OPT_ORDER,M=function(w){return o.bn?(mean(Q,w)||''):'';},X=Q.x,SR='"Times New Roman",Times,serif';
  /* layout v2: sentence panel + aligned word / meaning table (iq-vc-layout) */
  var BOX=T.box||'rgba(255,255,255,.86)',LINE=T.boxLine||'rgba(0,0,0,.15)';
  function panel(x,y,w,h,r){vcRR(c,x,y,w,h,r);c.fillStyle=BOX;c.fill();c.lineWidth=2;c.strokeStyle=LINE;c.stroke();}
  function build(k){
    var L={k:k};L.sf=Math.round(52*k);c.font='600 '+L.sf+'px '+SR;L.sl=vcWrap(c,Q.s[0].replace(/_{3,}/g,'________'),CW-Math.round(72*k));
    L.stemH=L.sl.length*L.sf*1.34+Math.round(60*k);L.bd=Math.round(50*k);
    L.x0=PX+Math.round(24*k)+L.bd+Math.round(24*k);
    var wf=Math.round(42*k),max=0;c.font='600 '+wf+'px '+SR;order.forEach(function(i){max=Math.max(max,c.measureText(Q.o[i][0]).width);});
    var room=PX+CW-Math.round(24*k)-L.x0,col=room*.46;while(max>col&&wf>18){wf-=1;c.font='600 '+wf+'px '+SR;max=0;order.forEach(function(i){max=Math.max(max,c.measureText(Q.o[i][0]).width);});}
    L.wf=wf;L.x1=L.x0+Math.max(max,room*.28)+Math.round(34*k);var mw=PX+CW-Math.round(24*k)-L.x1;L.mf=Math.round(29*k);
    L.rows=order.map(function(i){var p=Q.o[i],t=M(p[0]);c.font='600 '+L.mf+'px '+FB;var m=t?vcWrap(c,t,mw):[];
      return{i:i,p:p,m:m,h:Math.max(L.wf,m.length*L.mf*1.38)+Math.round(36*k)};});
    L.optsH=L.rows.reduce(function(a,r){return a+r.h;},0);
    L.lf=Math.round(27*k);L.en=[];L.bl=[];L.lh=0;
    if(o.ans){c.font='500 '+L.lf+'px '+SR;L.en=vcWrap(c,X.de,CW-Math.round(60*k));c.font='500 '+L.lf+'px '+FB;L.bl=vcWrap(c,X.db,CW-Math.round(60*k)).concat(vcWrap(c,X.bs,CW-Math.round(60*k)));
      L.lh=Math.round(104*k)+(L.en.length+L.bl.length)*L.lf*1.5+Math.round(20*k);}
    L.gap=Math.round(22*k);L.total=L.stemH+L.gap+L.optsH+(L.lh?L.gap+L.lh:0);return L;}
  var k=1.2,L=build(k);while(L.total>avail&&k>.4){k=Math.round((k-.03)*100)/100;L=build(k);}
  var extra=Math.max(0,Math.min(36,(avail-L.total)/(L.rows.length+1)));
  var y=top+Math.max(0,(avail-L.total-extra*(L.rows.length+1))/2);
  var sh=L.stemH+extra;panel(PX,y,CW,sh,28*k);
  c.fillStyle=T.amber;vcRR(c,BW/2-34,y-4,68,8,4);c.fill();
  c.font='600 '+L.sf+'px '+SR;c.fillStyle=IQV31.col('qc','sent',T.ink);c.textAlign='center';
  var sy=y+(sh-L.sl.length*L.sf*1.34)/2;L.sl.forEach(function(t,n){c.fillText(t,BW/2,sy+L.sf*.98+n*L.sf*1.34);});c.textAlign='left';
  y+=sh+L.gap;
  var LET2='ABCDE',th=L.optsH+extra*L.rows.length;panel(PX,y,CW,th,28*k);
  L.rows.forEach(function(r,n){
    var h=r.h+extra,ok=o.ans&&r.i===Q.k,mid=y+h/2;
    if(ok){vcRR(c,PX+8,y+5,CW-16,h-10,18*k);c.fillStyle='rgba(16,185,129,.2)';c.fill();c.strokeStyle='#10b981';c.lineWidth=3;c.stroke();}
    if(n){c.fillStyle=LINE;c.fillRect(PX+24,y,CW-48,1.5);}
    var bx=PX+Math.round(24*k);c.beginPath();c.arc(bx+L.bd/2,mid,L.bd/2,0,7);c.fillStyle=ok?'#10b981':(T.pill||'rgba(0,0,0,.08)');c.fill();
    c.fillStyle=ok?'#fff':T.ink2;c.font='700 '+Math.round(26*k)+'px '+UI;c.textAlign='center';c.fillText(LET2[r.i],bx+L.bd/2,mid+9*k);c.textAlign='left';
    c.font='600 '+L.wf+'px '+SR;c.fillStyle=ok?'#065f46':T.ink;c.fillText(r.p[0],L.x0,mid+L.wf*.3);
    c.font='600 '+L.mf+'px '+FB;c.fillStyle=ok?'#047857':T.brand;var my=mid-r.m.length*L.mf*1.38/2;r.m.forEach(function(t,q){c.fillText(t,L.x1,my+L.mf*1.02+q*L.mf*1.38);});
    y+=h;});
  if(o.ans){
    y+=L.gap;var IN=Math.round(30*k);panel(PX,y,CW,L.lh,24*k);
    c.fillStyle=IQV31.col('qc','lab',T.lab||T.ink2);c.font='700 '+Math.round(20*k)+'px '+UI;vcLS(c,3);c.fillText('ANSWER',PX+IN,y+Math.round(40*k));vcLS(c,0);
    var ay=y+Math.round(82*k);c.font='700 '+Math.round(34*k)+'px '+SR;c.fillStyle=IQV31.col('qc','ans',T.ink);c.fillText(LET2[Q.k]+')  '+Q.o[Q.k][0],PX+IN,ay);ay+=Math.round(12*k);
    c.font='500 '+L.lf+'px '+SR;c.fillStyle=IQV31.col('qc','en',T.ink2);L.en.forEach(function(t,r){c.fillText(t,PX+IN,ay+L.lf*1.2+r*L.lf*1.5);});ay+=L.en.length*L.lf*1.5;
    c.font='500 '+L.lf+'px '+FB;c.fillStyle=IQV31.col('qc','bn',T.brand);L.bl.forEach(function(t,r){c.fillText(t,PX+IN,ay+L.lf*1.2+r*L.lf*1.5);});}
  ghostPass(.35);c.textAlign='left';
}
function vcardOpen(q){
  if(VC_OPEN||!window.VCard||!VCard.themes)return;
  var THEMES=VCard.themes,prev=document.activeElement;
  var rt=VC_RT.filter(function(r){return r.id===vcS.get('ratio','1:1');})[0]||VC_RT[0];
  var st={theme:THEMES.filter(function(t){return t.id===vcS.get('theme','iqcream');})[0]||THEMES[0],fmt:(VC_FMT.filter(function(f){return f[0]===vcS.get('fmt','png');})[0]||VC_FMT[0])[0],
    res:Math.min(3600,Math.max(480,Math.round((+vcS.get('res',1080)||1080)/20)*20)),rt:rt,ratio:[rt.w,rt.h],
    ans:vcS.get('gv.ans','0')==='1',bgl:vcS.get('v2bgl','1')==='1',bn:vcS.get('gv.bn','1')==='1',hl:vcS.get('gv.hl','1')==='1',ar:vcS.get('gv.ar','1')==='1',border:vcS.get('v2border','0')==='1',line:vcS.get('v2line','1')==='1',q:q};
  var f=vcFonts();st.fw=f.word;st.fb=f.bn;st.fs=f.sent;
  var cv=h('canvas',{role:'img','aria-label':'Preview of the question card'});
  var fname=h('div',{class:'vc-fname'}),cvWrap=h('div',{class:'vc-cv-wrap'},cv),sub=h('small',null,'Set '+(q.ti+1)+' · Q'+(q.j+1));
  var resMax=function(){var a=Math.max(st.rt.w,st.rt.h)/Math.min(st.rt.w,st.rt.h);return Math.max(480,Math.min(3600,Math.floor(Math.sqrt(VC_MAXPX/a)/20)*20));};
  var resEff=function(){return Math.min(st.res,resMax());};
  var dims=function(){var d=vcDim(st.ratio),k=resEff()/1000;return[Math.round(d[0]*k),Math.round(d[1]*k)];};
  var fileName=function(){return 'gre-sc-t'+(q.ti+1)+'-q'+(q.j+1)+(st.ans?'-answer':'')+'.'+st.fmt;};
  var tok=0,raf=0;
  function syncNames(){fname.textContent=fileName()+' · '+dims()[0]+' × '+dims()[1]+' px';}
  async function art(){var d=vcDim(st.ratio);return await VCard._art(st.theme,d[0],d[1]).promise;}
  async function paint(){var t=++tok;await vcLoad(f);var im=await art();if(t!==tok)return;vcDraw(cv,1080,st,im);}IQV31.hook('qc',paint); /* v31 */
  var redraw=function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(paint);syncNames();};
  var thWrap=h('div',{class:'vc-themes',role:'group','aria-label':'Card background'}),lockUntil=0,scrRaf=0;
  var centreOn=function(b,smooth){var r=thWrap.getBoundingClientRect(),qq=b.getBoundingClientRect();thWrap.scrollTo({left:Math.max(0,thWrap.scrollLeft+(qq.left+qq.width/2)-(r.left+r.width/2)),behavior:smooth?'smooth':'auto'});};
  function pick(t){if(t===st.theme)return;st.theme=t;vcS.set('theme',t.id);[].forEach.call(thWrap.children,function(x,i){x.setAttribute('aria-pressed',String(THEMES[i]===t));});redraw();}
  function syncMiddle(){var r=thWrap.getBoundingClientRect();if(!r.width)return;var mid=r.left+r.width/2,best=0,bd=1e9;
    [].forEach.call(thWrap.children,function(b,i){var qq=b.getBoundingClientRect(),d=Math.abs(qq.left+qq.width/2-mid);if(d<bd){bd=d;best=i;}});pick(THEMES[best]);}
  THEMES.forEach(function(t){
    var im=h('img',{alt:'',src:VCard._art(t).url,loading:'lazy'});
    var b=h('button',{class:'vc-th',type:'button','aria-pressed':String(t===st.theme),title:t.name,onclick:function(){lockUntil=Date.now()+650;pick(t);centreOn(b,true);setTimeout(syncMiddle,680);}},im,h('span',null,t.name));thWrap.append(b);});
  thWrap.addEventListener('scroll',function(){if(Date.now()<lockUntil)return;cancelAnimationFrame(scrRaf);scrRaf=requestAnimationFrame(syncMiddle);},{passive:true});
  var fmtSeg=h('div',{class:'vc-seg fmt',role:'group','aria-label':'File format'});
  VC_FMT.forEach(function(a){fmtSeg.append(h('button',{class:'vc-chip sm',type:'button','aria-pressed':String(a[0]===st.fmt),onclick:function(){st.fmt=a[0];vcS.set('fmt',a[0]);[].forEach.call(fmtSeg.children,function(x,i){x.setAttribute('aria-pressed',String(VC_FMT[i][0]===st.fmt));});syncNames();}},a[1]));});
  var resOut=h('span',{class:'vc-resout'}),resRange=h('input',{type:'range',class:'vc-range',min:480,max:3600,step:20,value:st.res,'aria-label':'Resolution in pixels'});
  var syncRes=function(){resOut.textContent=dims()[0]+' × '+dims()[1]+' px';resRange.style.setProperty('--p',((resEff()-480)/(resMax()-480)*100)+'%');};
  resRange.addEventListener('input',function(){st.res=+resRange.value;vcS.set('res',st.res);syncRes();syncNames();});
  var rtWrap=h('div',{class:'vc-rts',role:'group','aria-label':'Card size'}),rtNote=h('p',{class:'vc-note vc-rt-note'});
  function syncRt(){[].forEach.call(rtWrap.children,function(b,i){b.setAttribute('aria-pressed',String(VC_RT[i]===st.rt));});
    rtNote.textContent=st.rt.name+' · '+st.rt.id+' — '+st.rt.use;cvWrap.style.setProperty('--vc-ar',st.rt.w+' / '+st.rt.h);cvWrap.style.setProperty('--vc-a',String(st.rt.w/st.rt.h));resRange.max=resMax();resRange.value=resEff();syncRes();}
  VC_RT.forEach(function(r){var m=Math.max(r.w,r.h),iw=Math.round(14*r.w/m),ih=Math.round(14*r.h/m);
    rtWrap.append(h('button',{class:'vc-rt',type:'button','aria-pressed':String(r===st.rt),title:r.name+' '+r.id+' — '+r.use,onclick:function(){if(r===st.rt)return;st.rt=r;st.ratio=[r.w,r.h];vcS.set('ratio',r.id);syncRt();redraw();}},
      h('span',{class:'ic'},h('i',{style:'width:'+iw+'px;height:'+ih+'px'})),h('span',{class:'tx'},h('b',null,r.name),h('small',null,r.id))));});
  syncRt();
  var sw=function(label,key,sk){var b=h('button',{class:'vc-sw',type:'button',role:'switch','aria-checked':String(st[key]),onclick:function(){st[key]=!st[key];b.setAttribute('aria-checked',String(st[key]));vcS.set(sk,st[key]?'1':'0');redraw();}},h('b',null,label),h('i'));return b;};
  var canShare=!!window.IQSHARE;
  async function render(){await vcLoad(f);var im=await art(),out=document.createElement('canvas');vcDraw(out,resEff(),st,im);var mime=VC_FMT.filter(function(x){return x[0]===st.fmt;})[0][2];return await new Promise(function(r){out.toBlob(r,mime,.95);});}
  function vtoast(m){var t=h('div',{class:'vc-toast',role:'status'},m);document.body.append(t);setTimeout(function(){t.remove();},3200);}
  var ICON_DL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16"/></svg>';
  var ICON_SH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/></svg>';
  var dl=h('button',{class:'vc-btn',type:'button',onclick:async function(){dl.disabled=true;
    try{var blob=await render();if(!blob)throw new Error('The browser could not create this image. Try a smaller resolution.');var url=URL.createObjectURL(blob),a=h('a',{href:url,download:fileName()});document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},4000);vtoast('Saved '+fileName());}
    catch(e){vtoast(e.message||'Could not save the card.');}dl.disabled=false;}},h('span',{html:ICON_DL,style:'display:inline-flex'}),'Save to device');
  var shareBtn=canShare?h('button',{class:'vc-btn alt',type:'button',onclick:async function(){try{var blob=await render();if(!blob)throw 0;await window.IQSHARE([{blob:blob,name:fileName()}],'GRE Sentence Completion');}catch(e){vtoast('Sharing is not available here.');}}},h('span',{html:ICON_SH,style:'display:inline-flex'}),'Share'):null;
  var panel=h('div',{class:'vc-panel',role:'dialog','aria-modal':'true','aria-label':'Create question card'},
    h('div',{class:'vc-top'},h('div',null,h('h3',null,'Create V-card'),sub),h('button',{class:'vc-x',type:'button','aria-label':'Close',onclick:close,html:svgI('x',18)})),
    h('div',{class:'vc-body'},h('div',{class:'vc-stage'},cvWrap,fname),
      h('div',{class:'vc-ctl'},
                h('div',{class:'vc-sec'},h('label',null,'Background',h('span',{class:'vc-swipe'},'swipe ↔ · middle one is used')),thWrap),
        h('div',{class:'vc-sec'},h('label',null,'Card size'),rtWrap,rtNote),
        h('div',{class:'vc-sws'},h('div',{class:'vc-two'},sw('Show answer key','ans','gv.ans'),sw('Show Bangla meanings','bn','gv.bn')),h('div',{class:'vc-two'},sw('Highlight words','hl','gv.hl'),sw('Bangla ghost letter','bgl','v2bgl')),h('div',{class:'vc-two'},sw('Premium border','border','v2border'),sw('Side line','line','v2line')),h('div',{class:'vc-two'},sw('Quranic verse (top right)','ar','gv.ar'))),
        h('div',{class:'vc-sec'},h('label',null,'Save as'),fmtSeg),
        h('div',{class:'vc-sec'},h('div',{class:'vc-reshead'},h('label',null,'Resolution'),resOut),resRange,h('div',{class:'vc-rng-l'},h('span',null,'Smaller file'),h('span',null,'Sharper'))),
        )),
    h('div',{class:'gra-fsave'},dl,shareBtn));
  var ov=h('div',{class:'vc-ov'},h('div',{class:'vc-scrim',onclick:close}),panel);
  function onKey(e){if(e.key==='Escape'){e.stopPropagation();close();}}
  var bodyOv=document.body.style.overflow;
  function close(){document.removeEventListener('keydown',onKey,true);cancelAnimationFrame(raf);ov.remove();document.body.style.overflow=bodyOv;VC_OPEN=null;if(prev&&prev.focus)try{prev.focus();}catch(e){}}
  document.body.style.overflow='hidden';
  ['touchstart','touchend','touchcancel'].forEach(function(ev){ov.addEventListener(ev,function(e){e.stopPropagation();},{passive:true});});
  document.body.append(ov);document.addEventListener('keydown',onKey,true);VC_OPEN=close;syncNames();paint();
  try{var sel=thWrap.children[THEMES.indexOf(st.theme)];if(sel){lockUntil=Date.now()+500;centreOn(sel,false);setTimeout(function(){centreOn(sel,false);},120);}}catch(e){}
}
/* ---------- app components reused: bookmark ribbon, note card, side arrows + swipe, Favorites section ---------- */
var NOTE_IMG='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAsLUlEQVR42u2dd5RlVZX/P/ucc++LFburc0MDkjEioDgKZgYUMRCUICgopkEZnUFHpDEOigEUFcGAKCqCOiiOjohhxBEEHQPBrISmU8VXL9xwzv79cd+rqm66m+6m2x+u8a71Vr1369y0zz47fve+8Pft79vft79v27Spquyoc8nmLrBy5Uq544475P8CQffbbz9duXKliohuJc0UMKq6tcds3XbeeeeZ/+PMbR6Eu8VYi6rG1trePvtQVoRsPLP1vj5uu/3Wpbf+9627lUq2FoIJ3vstXCAH3Jzvvc3hHNgckrzYX6vVSHxC8XPucVtzbja8Rg4494CxboO72Nzxs/skklCtV+997rOf+2djTEdVKRj7AZwtcamkZ5x48pm33nbrKQc88oCvXX7llZ8QkYke855//vlheydAypWKXnzR+5925Uc/cebo6jVPCCEs0NyXejcStLgfI8UhAQVVQBAB6a7M3jgUEGVwcJhWq0Wn3aKv3keSpuQ+n1nJgiC9c250DUXR7rnMRmMERcT0RGYxDkVEEKQ4Vpm5N+2eDy2uLCLds4sGwnh9cPB3Tzr88M9/+PLLrxCRxtxJ6BH3i9de+4R/e/kZN0xPjNWiUomlu+3206OPP/4Db1m58kvdsea8885jWyZCAFOpVMIrX/ays66/6qoL2uMTJY8SuryyMRtsfGbTHaNzvgMMRWVKlVJ3vDI6NTXDmTJHkOpG5+pdo/f/3tiwievJRtfVjR5MHmRsb18ZiBFCHPGYfzj0G1//7vdOFZFRVRVjjKqqUVVz2IGPu+b3P/v586wxWRaCjRBjqxV2P+CAr5z9tje/+9hjX3Jbu93uiaWwNfpBAC56//uPuPjt7/h6Z3LCZZCXyhW7Yu+9KMdlfJ4TpOCTHlcKgsE84KELrlP6+/qI4pixyUkG+/vxuSdNEzpJB/MAEsgmptdsQEA2RVxVVHSjCSym0KPI7DIEZIPJnTU2AirC6Jo13LvqvlAzFk+wT37msz5y9be+ddbKlSu544475JprrvErzz332E9dcOFVPm2bUrVmykOD3H3vvWEQDBhqCxdMPuEpT738o1d88sP1vr6/BO859thj7Ze//GX/YCaVO2jffa5bBjof8mc94Ql65513qqpqJ+no+MSETk03tLe1m02dHB/XxuSkqgZVVW02Gjo+OqrNOeMak5M6MTamzcaUqveqwRf7Rke11ZwuBoWgjckJnRgb06TdUlVV7zOdHB/XibFRTTptVVXNs1Qnx8d1cnxMk2TDfRNjo5rnmaqqZmmikxPjOjUxrr67L+10dHx0VKcmJmb2JZ22ToyNaWNyQjV4HR9dryv/9RwdBr9CrN+jf2D6qiuueOwcxTzvkH32/eVyEe0Df84/naX3r16tbzzrLF1ULusA5Ls4p4/fZRc9aJ+9/nT2a858jaqOdEWrbNG4ufobXz1wz6Hh0UUi4RHz5oU//uEPBVGbTW1OT2uj0dCpqSltNaa1o6otVZ1W1aaqdlQ16X6f7v4vVdV299Pq/k26Y3vj2nOObXf3deZ8NjWu2f3MPd/0nHFz980d15ozrtO9v9ac8/X2qaq+9JSX6BDil1qnr3zVqy6M+/sQEU47+aXnLI9LuljE77t8md577z2aZcVk3vrTW/RFR/2j1iEsAn/Irsv0UUsW6SH77vfjD33oQ0f29fdv0cJyd9911yPJsuGWKocfcgi77b4769evn7Fa6pUK3nsawdP+nx8Tr74f5yLU57SThBCgVi7hrKWjgU6nQwhKrVrGGiHzgU4nQYBqtYYF2nlGO0nBQKVSwSK0s5QkyXDOUiuVUWNoZSlpkhA5RzmOMcbQTBKyPMcYQ7VcxgCTnQ659zjnqJTLCMpUq40PgThylEtlgiqNTocQAnEUUY4iclXa7Q6Zz5nX388zFyzhPwRpe6999937muTmW7M/7bbrT47YZZfX2TTVcVTe/bZzWbp0Ga1Wi/GxMfY/4JF8+Rvf5Lrrvi7vfutb5a5f/TYMVSxjq1Y/8eJz3/a1Jz7qgGvOecc7LzryqKNu7q4IM1cSujzXGU1RrpRRVayxXYtBCd7jUZpveQvNiy8ipPkDZPPURgpYgMZGvwEmN5LrvX0b28PjGynhsIkxCkxsYkWPzzmOTegPs4l9obu/KRCLk5RAet3Xy8mtt5zzocXLR8fWrZtngEMPOojjTjqRPM+x1uKiiOnpaUA5+ujn8sz5l/Cxz/zaXHJ1iel2OfQ1p6M7b/rxi888/oQjX/Cc53zs81dffZG1dnUIs5rIWWvoGZFZnuE1UKlViZyj02ox5ZX29V9l+sL3Y6qCLTtMUJg/jKlUsCYmTxOydeuweQpSWKdGZkmmqrOEl0IhquqM+Tmj3LuU6402hdWIk57hCajSO6ynaqVrXs5SvTega4fOIXnXcp4xm3uHGgOSWbQTUKASW71jdJRrV62ZVzORTmkub3j7SqrlGmNjY0RRTH9/P6inlTo6d3yYwXXf5uyTS7zo6Y4LvxCZL16P5iELum7twPev/co5B+6+5wv//V1vf/ebzvm3zwIqImoiZu8xdNnCGoO1tuC+yJL+5H9ADEQOTXPsyHzEGvzd99O5bxW2HFNevpxgLOoDhID6gHqPel/8DsV+5u7rflfvwRdj1Bdjer/nnouZ4+aO88XvOftnzrvBNcLMvTHnGoQ5+3qzo0okRj4usUwZp4Yg8/r7+cg7382nLr+cqBRTrRWiztgITdZSuft9BCOkYzm7DExz8Rua/McHnTzl8bElLqsT8vv+9Ps9v3D5ZW8B6iKiqirG+zBjFFpjMGLodDq0Wi1EhIoIsXWFyZZ7pL8fqfaR/mUNvlwm5Dnp6jW4cgk3MIj6zUWY/ja2gFIHvqfCt33GsKqMB0+9VuG3v/4V/3TGGbzs2OP50Q9+iLGOgOD+cAGucw8Yh7OKz4R0IueJe7f52oWWR+4bScdjHISovsudQPvHV7+hAhgTQm9dgrEGI0KSJLRaLTQoFcA4M7OkXbVO8B6xQmXpIlylhARDpgEXxfztBpMKfyEAEcIf0hw8NDTw4uOO54mHH87o5BS7Dg3w51/+nOc9/en8y2tfx5/vuo1q+A4C+DwHMYVEMUpAuPEWy//elVMyIpV6ZD5+/p79wD+tOOIDR91/f2N4A3rNeLRiMMaAdBVgTzYJ4D2mUsYsHMHnGbgSbuEIEpQQwszQv/WtjJAaWIZy3hHP4kNXXcWFF1/M8C6PoNGy7LJwIT/8+rWcfuxpXPj1Q2nOP4ZooIamOSEUrmquZd79acUnnqmAnPy8Oo8duuLw5ncOfk91zedfW6n45caUohklHLKc3OfU6jWGhoZQDUwFJc8KZ07EkE1PYhXK8+eDGuzIMJRjRME3Gti/2SVQsJ90lTIG2sbycqA2NYZR4bTXvY5rP/0MTn1+wsDACDYaoTMxytvfeRlPO/M+vnT7ydilh+MiJarmfP5bJX56Z4tYMnZbXOa1L0oJ0xoq7Z9Gld//66EV/fPiDcg1EwwzZsZC8ToTEkONQKdDZ81qlIBEFjEgeU62ej00O3hjUJ1dTX/tz0OMRhdGCDCtcEhkORqYMAYnkGXKAPdyzhkRn1hpOHDfFr+/f4IallW3/5QzX/sZnv+2Oj9Pz2B9vi/v+1yTfqNMaaxvOskxPJSS5wYsgcUv+n5p6DG/dAQ/E3U0zuKMZbrZIE1TRAx1I2SR3UBU+olxOu0mrlon9zna7kCaI1YoAapmJv7IDiHM1knwvPvZnkVoFIyxqPEQimjpa10xGVGAFoqfXk08/ivy6Wn2HWly8etznnGI472fi/nVbzoM0eFH3/4Gx9y8mD12W8LkqCcLlic/ysuxz0w1nQJLjpl/kEl2f9vtMUy4kM06BT3OT9IUgGqpREk2DGsVNrMQkpS8PTbDOMYKTg33i+CxoEVMVR7gjm2tONi2YwIwz1jqeDoats0QEyFVw7eCYlHGUF5g4UA848CI8aQI7k8fxU38EolL5M0ERDj6UMczHuf45LfKXPI5ZWxcqU6s5vaf308lcmRxNbzpdY9LIvuDSuID4iKZHjjh+ul4+LJw9/XOzWWXXijf9RIdqmzKqtSeM+Rm6WVVeUcQvp1D1QpBHVmeYTFYBGTnrYMgBecviBwXOmFFSEl69y1blk8e6BfDf4WIG3NPfxQzb948zvQJ7emJ4nhbxaWrKd/3YUxkUYpQCEDW8JRszutelPOCf6jy/i8KX7i+TV0JrSwx+++7/BuHnX7jDY3fXHl2OT1/cdq3j7H7nH3FEpE7VFWciaIiKQKEPCf3nkqlQhzHdJrTTKsSsJtlVAWswpTAdwK0g5D5FBtFhCjC5x78XEdVtlKgbNuERSi35Rm32oi9xdLs3pcAJlLU6iyHzQ2GCXTU8ok8YIOnNH8Bx4uyYrifUU2xzSlyW6N0z3sJnUlMNaJwdrpOqwXF0B5Tli7u8MLD6nz2OuiEhKGFS3jXZ75yK/DRib1P/s/B/v2XSLLWjMMvi4TPRvk66YYE5iphRQoveAukCgKDwFnGcJ2BoAa8Jy5HqI/wAxnxiIBXkLBTNEAG/KNxHOkCGRHV7pSLgWSVQitDIt1gXr0IwyJcmiq/wVGzyopYeL6B6VYH5y06X6jv9i3s776NlswGxJ+9uhJHgeZkzBsvzqhay6SP5Z+PUQ6tnvu89fe84VfLlx/yTVly4O8fwAAh871kHcYYnLU0202SJMEq1AQ6IXtQvk2BE0zCC2MhR4sUYu6xyyosWFmmuqCF5rqluXwoOJGC3JKCCr67olFFI6F5Z5k15+doOhs1VKCE8Ofc8QVr2XVggLQUcUrIqWpGSyEfbTJ8VoVa/BV0sjAyNikCveAGlU9fbbj9jx0GnbDviqqccdQk/P5LB9ajm67pTJx8TUP1nXVW3gErESk40fmQzYgFYy2CkHaVcCWOiWbypw++Tfdytd1VobkigznRPkCrYP5eRFw2EZXcbv6XrgjtihwrYebEaqF8gMf0Q74aJJ5V2nWEd+VCp6+KWuGJScpTK0pjzTja9sT7lhk6whMaAXFmkyJMFUxJWbWmxiVfDAyawFRu+dApnr4+JWmU83K413U6U/s4mIbzFVbOiYZGEVnIqQG1vjqqinOuEEGqZN3U3dZI7rnMrUGhDOldypoLoe8xDkkFLdL5M4lHkR0piB6oo/IoYvpHgXx1KIivEESoqnKzd/xo3iC22aQvHuQkbROyNoEANmLeqQYXJWiqm+UUDYqtlHj/JcKasTYGw2EHxRzzlJR8UtWY1HbKB7VbB3zkPcNwdxEEnZXDzhhLX18fk50EgpKmKdVKBRdFtKamaAQl97odarE4QEzO9LVK8xpFIgMqhDzfQH7uXN/WYyQglV7I2hB8wJWqfJKY2EWszXP+cfUa9u+DsXYb07LUnmqoH5QTGpsXmz4IUdVw2+0xn/t2Rr8xdKzl3FMNxoMXH6JK3YYVr75puMI3RCRsnBVzNRsx0N/PvWvWkHY62Mihud/A3OzBOmS7uFKRWj5j9NlSCeMNIct3etS0CK/lxRSHHtGUwSjmu4sWcdvqUezatey9eDGnja2hOdXBCtBXYt5JBpumBNky6wUT8Y4rIGSBCQynPTfi8ft1SKZUS+pNNvDsabfi1G+KSHNTeCM31mrQaDYZqVTpZBnOWCZbDUySYI2hLkLiZKuNQ92cl9SDRbVTTOzAuCKWvwNXgDzI/WiAKI7pLFzIh+9bx/z+PtagHD22juV41keCNITBEyPKe6SECWVzFrj3EA3AV75n+d4tCYMmp9Rf5Y0vVkLHIyh5NKjZwuPfWIVP69XHWhF5gAnlhktV8iSlkWeUK+WCSN6jeU6tVCLqer5b641GWyEYNM2wcVyEQHK/w/RA/iD+c4gc80fmcclkm7Fqlfb4KI/tG+Z5jfVMmhybgV1mGXyhoi2/WdGjCsYpk9NlLvg01EkZD4b3vMSydFGbdCKEOArSWfDcn1d3OfZLIpIWoueBd+Y6WcbQyDzuG11Pu9kqUoAumiF6Cvhct4r7asaw3tut83oTRUoxiKJ5Xlhaqg9B3guDoogGUmaNBhFBg+JzqJZj/pApl65dx7yFI0h9iBPG11GPAxOiaGKZf4KjNNTCT8kWZX88EHHZZw133JMyQMSjHxHzsqMTfCNgCFDdU8I+F+zTgr1U9aebEyAOCz4Uvq73Hh9yKpUycRzTajSYDooPWw6qKeAQPpg7vplZnIYNx26GJSX1uDhG1ZJn+UMOxC2P4O1OWKhKRqG/NICJIsyCIcoifDZE1BYtwceWpyUpT42USaNIE8qPc/Q/y6ONIke8yVWkEJWFP98dccmXPPMMNNRwzssClSglTa1GGDM9csZfEhb/3K6+a21t8b66OeZyHhhfs65ABvRCyQVA9QG4tc0RPxLDZIAvZkI7dIj1gYi5zZ6pnWLpiiO2XydY4Dc+4sjYcAJKB8GqQq7IinmUGw1+7C03VBz55DjtFE4o5wQJiApqY+adHCGmVTgrm5VjipQMF3xOmJzOsASecWiFIw/JyabR2KbSqR885vd+0ysb9/75BytWNH13JW7ywVzmA977IqZjLZF1TDSm6XQ6RMbQb4TEbl4JC5BqYJ44TomVb2aOsnaNy64zppHBDAdkU45MAeklimNCLkUifjtWQAY8wcBTYyHVMiX1iIlQE6FeSYLwkYk2zXZGM885NTIcgGfUAA2hdkRE7dEpNCwYvxnRA1Hd8OOfO66+IaPPKRpFnHcKkAcEIfc2T1a8/vsVx/2Du+3WebB7dzBrZtIltPceVSUulbCwWRd8rgOWkPNqYzkltl2UMmguyFDEyLmO8m5pV0vOzS0E6IasVVMg7uqPLlJHtzJuIcXKqYWAEvAqiIkwbgFpKcX+IubKj8f8qjWKTVoscyVONcIUimSKDAnzXxIwaTYDddncc+Ya8Y5PBZzvMIbjn14Qs98+bZIJ1ZLz0hk4Zq1f/OJvhcm7p3s2/5ZAugUuqLvi1AeCKlEUYY1BQyAB1D94YkWBNoojLRwwEUIK8Qph+GBFpjO6CO4HiSh1cTIhZwYoxNZaYQYhEBkQO0SejhMxSfMxy/h4Y4pSmjJlI86IhAWkjFtBmoaBE2NKKzw6Jps1O/NgiOvK579T4qZfJwyKZf58x+uPywmtIvzh7QLN9zjnGwb+EDI6PejJg66AmQfIPV495UqFOIpoTk7S0q2zgmAWQV1AaxSpQHp7YO0nI/r2d2gWtkzLLqhLjcGKKXA82+CCC4qKFBNoWmSlPvqiiA9c7/nt2gYVIxxsIp5DYFIC0hHcHmWGjw7oVACz6dsLgHPKeKPC+67I6DOe8WB5x8mWkZGcdAyNY5X2giP/q774kHeJyN1z4lRbvHsXYQndaGKgYLoQQkFA0xVOErbbaTWaM3GZZ9JJF/SxNeEDMHGEBoEs2yY/oad7vE+p1gJ3DM/nU3+5nwEjdMRyphUichIBTR1DJwpxX4bfQshBvWL6Iz58qeWP97epi3DIvmVOeGZGNunVRYGOXXS33+vTZ6+FMVU1PeTbg+oA77Ne8BYXOZx1NKYatNttStbSJ0LH2oILtiMepKLYuqK69Qq1YPoUqcbgDWR+q8MWvWFGhFJo8ZH1q0gjTwjCUVZ4os2ZpDA7awc7Bp7s8Y2AbMbZDCq4inLXnyI+8dUO8yQwRcS5L7OUohZpomqq1uiCk7/e11e6fUaMbi2DZvgZsvYmwntPnhcxFNt1Zh5SUCxsO7xBFOikCAZx0TYd6xX6gnIjETe0POUsUDeW0yNDGnyRKYtKzDvZ4zSdee7N2f3iKvz7ZwxJO2dKDcc8rcZhB6Yk06KxDZK5x682j3zvfympdLl/6ycgshFzQbSqSqlUolqtoqq0tQBcbVc0dEdENHtBO2u3WgQ5hDYRH02LVdsQ4SQr7C2ellNCE/qOdFQeGQgt3axd4APENbjhpyWu+0FG1Sj1Wom3nJqhWYJIQF1NsuWv/lwGPymAw9uW8nMYO5ta9B6vgXK5TBRFtBoNWkDI/3/C3RTNMiSKC24MW6748cCAMVyZG+7MAlUj7O4iThBlnJwosZiREsMvFmjRg3FvciKNKJ085p1XpJS1zYTG/OsLYvbYtUM6piGOg2kPPOt3svtJF//nl48bPfb2/baZT93G8AzpBuN6dbCO7QTa7PCVkG4+PjCHaGXgfnVcnuZUCbQQXmFh2GSMC9jE0HecEi3soBMB2UK0Mx40fOprET+/M6FPDHsuNLz6hSlZw6uzmEzmd9w+b74oNtE96PaFUkxIsllglrVYY2m320xMTADQJ4JzdpuRPTslvh9CkX7cjE7yQFWEy3PL2p53HFmebXKmCNg2uD0t8470mIbfLPFVwcbKmnV1PnSlMCCBaS1x9qmWwYGU3IPPgibLzrbT9YOG9I//Vu6K8G0mkZnL3b3n8t7jvd8gzfhwwdz29NSmbPW6MfwixHw1zxjEYIzj1VaLek4Rgo8ZPkUwZY9uofY8BLB1ywe/CKtG2yQKhz7GcPxThbyhRGTia/t6v/zMD0gy8SNWnKhbY/NvUgQZazawfoKGom7LWkKWFkpY//8p4W1xAEwwfMxD7nMSYzguini8pEwaxTcNtX+IqR+aQnMLiZYAUUX55R0lPnN9xoDJ6ZgSb32pwZo2mRIiKybb/Q0/Kw0MXVoR+dNDaVVg5iphzQM+eOI4plwu6sVaQfF5eFjSXMQgYvEIAwI3hIgf+kDZGoat4+WuwHRKrriyY+ikgPPZVoR3q1zwKcV32kwGx/Of6Tj0sW3Spqiol3TouSSLzvh2me/fs61m55aADAUgC8HnsyIoEsGIeTgzPg6YxHCJ91RUaSCc4oSl5KQGfFvoe66hvHdCaLFZzzr3EPUbvnFTxPW3BGoCw/2Wfz1J0VbAGI9x9dBe+trvaZ0b4HAvyEPqmGJC0plVwpHFWUez2WRiYgKRIhztIvOwUMIP1AcBr57+yHGNlvh9lmNU2c86jjc50+RIIrjFJQaPU1xrC+EGCoBxsx3zzk9mVEzKmJZ47XERK5bkZKkE54KkC59/58Cuz/yXIb78k7mB5B2yAjZWdjzMq11UoIThj5lwJcKgE5rAmRb6JJCLoKkweJxSGs6KKIFs3ux0dccnryvx6z+nOAz7rihx+jGBdBp1LkjOvHHd4y3vAe4UOS7dVqdrkxNgTDRbjJF7QgiUK2Xq9TpihKZCloeHlSU011ysGuFyb1mfdkiiiMNLEU+xORMopi2UH+kYOCJCG1qgdTcTbnAluO9+x8VXt5knOdPB8paXCn2VDoRMjRXxC158XXX+wVf1ICY74hlMz+GSLtcHVaI4mlHCCVqg3B5mmwf6EX4aLNdnOfUAJvO8qWyJLYQgBBzDJxboti1J6aBgyo4LrrKMjue0FZ7+eMfznpySNtDYBJPG+6+1B374y+qnZDP9hLZvArIedhywUkAFgw9kWVZURapuNSzlIVs13Zi4hq2TnR0xfCSHPHgc4FA+3sn5gy0xL43oP0yoPi6BZth8vEchrhhu/lWNL37LMxR7WgiP2cOD9XgJeOM07PKGH+bwmx3aogww3s/a+OIc1lharRZTU1MgQr8xWLeTlXC3fkPjGLdgEXb+0BavFroe+s1BuCWHPmuZFshz5ZtpzksbGZeUy1ROXIqrD3ZFK5s0f0SVII53XeHxeRujRSV/mitYQsmoZP1PvLO962kfHr3v98mO5P4tKuEe4ninc31XuQQFNzQEIWD6B6FeZXP5m16Y/G6FQCAjsJeNqEgBPQwolyQt/vH9MVf/7HiiZU/DlcEnvqhd6D5Z7gXXZ/jKD4Qbb+swYIQQelB3wOeSykAWHvGOb05G3LJs2Z737OjnN9aaGdCIz/MiGlqpUK8XSOnpoORZ2EnElyLxbmJMXCn2lCyh2QLTzQFs0mgXPDCqYDXQDIaTIuVLFcvh5TKTWUY5y7j3jrt41VlX8oLzSvx47HSiZfvjJCfPPYrBRMJUo8x7PwN94mfbrRUKPhAFSYdf9Iew6LCfrfjjDaUd2a5y1grCzultoYTgiaOIOI5BhHYvPbmjrSApUn0hjnDzh3ALR1CBPEnRLEWnJgs231QqTRTBsL5wg4hQ6kHZxQUu8hmXHn88+xx2GNNALbT4ybf/k+ef/jVed9n+/KV8CvH8JfhOjqsJH/2acOe9OWUHXixiDArqJBPsLs3mLud8rjPZ+h2779oREd3hOsDiZ5reiRGccSRJ0i1TFSrWIEZ2OPEFAWNxtTpqHXmzWayGsTF0dHyL/o3BkGFZpx4hEIswzzimVZnMMo469kVcf+ONvOf97yVaMEhTa/TnE1x1+dU847Sf8IEbj4LdjuYv9/fzsS9nDBrwLuI5R9Xw6roYKRWWv/LHZy19xAdGBmu3wp7ZzpACpuOzboc2cLYozOh0OjQaDTQE6iK4OWJqBwRwEF+stmjRCDrdwTpDVHHgk24KUB5k/pQWgfXdXnA1A8N40IAV6IzMI1fhla99FT+8bCmveJ6nqY6y7SNf8zveet5lPO+sCV7/0UW0pzOmQuA5T4l4wVOEqTxoiSDT8RM6LH3zx9/1u9a8tuqKTWH7d6AS1q49rDMK+IH24Q64mBT1pFqrYMr1ogNLDMk99+HHJvHrRrsgLd1i7McCTVWmuvSoqVC3SuYV01eismQJGgKj6+5haXkV73s9fP1Djicc5Gn4PoYocdtNP+Sm/76dmoFKqcabzxiG1jgB0TJw7/TynwLfGhkJe+Vr1hyjqnZHix+K8E+Z0LV41BfR0HKlwsDAAIgwrYrPHqIOmKlMAXURbmQhUi6TrxklHhwEa/HtToHM2woeswoNsbSkALoMo1Qpzm/6+kjiMpERBioJaWeSbCLjwEe0uPbtOZ9aCfsd0Ec5KjFULrEuBE5/zStYfsxNrK+9AKHoCJYkjQaw/8R/XH3E1FVXvhiobG/S5UF0ADNtZjQUOWHn3EyxdkKBE3rIMt8HQrmEW7YAv2Yd6gQ7OEC2ak0B5zabUbibWgEC497Q7nps84wUdQk5mHnzCJUqkTU4P4nzOTaCTsODyXj6gTDYnxHEkmQJu+y6J68/952oXQoLj6fwn4XJtetWASvyL1z56vDrOzNgp5iCxuPRUMy6jRxGDFmakiQJ0O0XZOUh6wCJS0RDg4TRSdxgP36igdcMj0e838bws7KegNeiLmBEtIDXB5D5C4kH+kkzyKbuRgOEYCjPL/Hfv6pz8Ms93/1xC+dT1voybz2tzvz0P4s0QNkASBvlEU/8hyeHm3/4stKNP6hJSO6SWq11HpgdbgX10NE5ELkIZyyddqfwhBGqIlhrtpv4qkXgxpuigNVPNsjyjGjeAIw2MCLbzFqisA5TlMJ2V4B0YYXlZcupxyXStpJM/RkbgasZPvKliGP+xTO1pkMJpeMiPvrPZV7ypNtp//fzMb8+FtP+ExYrGTBULe898e4Lnp1nqtZKht85vpCzwc+0Ksi71YvGmhnLaFOda7faxQ1g4hJ2ZD7kBYLZLFuCMwZtN1G7dXDFB4ahDetnAkbKwm6fagXMsiUokOee+dE9jCbCWReV+dp3Gyy0yqjG7Lt7lYveGDh4/w5+smgOiO/QA4mIMTSvulLz8bXeRLiQZzstKGBMFM3Qy3tPHjzlcpn+/gEAplTJc79NSlgQJAiaQzw0QD4+Tj42jojFjI6RrVpFOjGBMVsPWdwgFiSwBkFUicWw0Abybm12WLSIqdwzf9hx811THHG2cv13E0YiYb13vOiZFb75gZyD981IxzoEn6F7vxl99NfJ3VIUD8Yiq+4TTxAsZA8GKn4oKwBjZ0r3CYGgARtFM7igvPfE25gp0SjCVmNyDKZUJp8aw69dC3hEipKo7RGmBshUWBuKnkSxsQwBOYUesSOL6HOWj190Eee/5QZMK6JKh7ZUefdrY17zopTQUrLxNpQW4R/9ceKlzyuKR+JuV9UQoFvnUNBl56VkXQjZzIWk27Cp3WoT8hxVpSpC5sw2yWdcCTu/H9KsMD/LFVxfBd9uF3XHD6EgzwBJgEbXLKhT4HZSH6iWLWHeEGee+UquuvQTLIhixnHsvjzmY2+Egx/TIZlUJE1gweFkB1wKlb1op20qcYX05ltwCCFy+FCAlkWLitqdNgHe+1lEsbEzbStVlWqpRAWYMrJBw6YtyweQ+YOEZoewdhy7yyLM5BSadWYbrm4n8XtO2KQoDe9BhLooFTz9QfnfSp3zXvka7vrTn1gUl1iXKkc/pcwHXu8ZGUxIxlOioHQe8QaiR/07Je9ohTaddeO0zz6JztVfIXdF+x5rHKoFbXZmOsTZAv/c9YRD12M1RbHC7EsO5rz04EGIZIH1Y5iF8zFli2qOpp0dcrNFQSA0vGMaxRthvhgWSczngvC+8Sb5+BR1YDLLOO+Vw5x93BSkSjKWIdURWo/4IGHXE4myDsSG9KafMfHyl9P3m99AtYS2i8aFUonACiHfLIRoxynhXmViUabqqVYr9Pf3o0GZCgHvQ7fLi24ytvOAKGeWoGvWo6UKYf34Q6r/3dQKWE+go2CC0ifCuzLDW/OAs5Ci9O+2H1/64ps5+8VNspbgWxlm3qHwpB9S3uNErG/QsJZ1l1zM2LOfRf7738CAQ4Pv1ifIDDzfGMj8zsNFzRTpSVd+ew0FRtRaggaCSIGYo2hsN9fE1FAgiHVuGVeXSiFPkHvv6yqFHdeQwCCsQ0k0MCTC/+Q5SQjMN8Jo8DztiGfwgcs+z26lG0m/38ZE0F72CtK9LqC/MoAYCB3P1Jmnk3z2s0gFTNUUMPg5WGULRS9UBTF2Zyrh2eoTYwzOWJqtJlmWISKUEZI5XRNFis5X6gy2v1YU47UTQpIUBtXc95kQdmgSoRCGhvXqCBTNmRyKt5aGz3nDc57DW756DZgSjV/eQjWKSR95GexyCqV2gzwSkp/dxvqXv4z8f3+J6Y9Rn83Wom1r2nCHrACfzeQDjCuUcJqmqCq1UomKCI1eKEKkqPvtqxPPnw/tBC1b4sV1snXr0bH1G1BrR4cOCzEorAqeCIiBMZThKOLffMZxBx9C7EpkeY4tLabxqK/ilh5JPVKyqI+1l13G1Jv+GTvZQPodmqcPlizFSLd6V3eiCJpp5h7CTM+4nrXiVQm9YsUQkDgmHhkhW72G0O4QNBAvHKG0eDFpJ8E3Gxu+TIAduwJQJZWIKVP4KE8wEe8swZIOjA0PsFAVyVPyZa8qKl1tRtpMWfOmf6b1sUsxFYE+B/nW4fkLfNpO9AOMLc+svuADPgRqtRrOOTrT00ypFp0PKaJddngADYo2WrjdFhHGpwmNJiwImL4+/HQDdhKWWiiU7MmR0raO3VBeLh4bUiaAhcuW0ggBnW5Sq9VxfRUav/4197/8NMItt2L7HCF48NtWTJFvQ7BwO8xQP9PHbSYpLTLbOVEMG4TAncVUYqRewVTr+NEmZqC/4BQrzLz4a2eYbECCsosmfFAMitIU6HglqhrM0iXkzWaBY6pUGP/CF1j/utego+PYgYiQZ9t+a9Jtn7CzQhF+jolluwXSzXaTNEmwQFWg0+sVYQyhkxY9JZYsRpMcOzyIrVWLTFYr+SsgeJUcGO8G8QyCFcH7Im4y0N9P2phm3RvOYupDF2NLYPosmm1fSldVsS7aeSug9/6AXomSiJClKakqtXKZEmBd1wEzgm9ME7XaSK2GdhJcOUKsJbSa+Klx/hqVHMIc50gVNQbJA+OvOZNw8klM/sfXSL9/E7bPQNDi7RsP4VqGnSiC5uqX0C3/sd2JKIJxSgjdlKSAqCe5ZxVuwQimEuPbOSRT+PWjBcTY8NdH8YaAlMD/4hes+9kvEAO2P4J8xwAZdmZ5iivC0V0rKMvIg6dWqxHHMc3JKRoa8D1gVo+wPiVbdV+3v5ApMmpdwJkRM1vH9dcsKFCgYrDGFEVe20F8nSN2ej0PlG3W2dsYijAy2xfQFp5UD5QoIptOxgiI7caOxBcwkrkvLnK2MKCVHdoXdGtWAnle/N1GMVM48EV6qFQqgTVFYHGDF2ntDCWcpklQDQImabaIXMT42DjWWSJj6MOQWPfASegSd+b1UzM0CCAGE0WELJtB1T2cN9+1sDoI1aEBqrUqQzFF/sL7nfpWELPHAY/+JZEbrYvorT+5WX/7298yMDxEmmVYY3AixJVCVWzqYzf+LYIJHvIcG8cgRft60wVRPaw+WnB4RSzqLd/Ji1YEaSthsYeov4r6onRrp3nCxxx55F0f3GPFLX+87edHTTWm/CtOeLF9/0c/zK577UmSpmipRCvpkAPB2K2QKd1OG1q0pHSlmDTNZ1/cpg+f9aCm8HEn1fCF+gC/RqjlymC9wmPF02qlOCOEkIWdNgEikn3hyk9dcO5Zb3xKPjbWt/aev+QnPee5Zve99pKJySmyLMOPrkWsLQodNr6TTeFVupWbIQSMDVgXkeWFOLKypeM2CMNsKSK34XfdSJhvbApv6r2GIgTpNqnqq9IpOUas494054TJBkvoMJl2lKDBLVhaE2dZmaLn7wSTWqIo1vPffM5pV37i0gvLzg1naYrPc9rTTabSlDl20ibotuHT9tI3Ouf9MSKCiyLSLMOosuUWgLpJum5uzuaO6L3rWNENXhah6Jy5mT2zB0qVCqVSiXp/H5ONNqdWLaevX0dDAzaFyv57Ur7muvPn77PP+V1M0A71dGaykS6KwpevvvrQqy69/PSJdfc/aXJyqm/t2rXak5WEoph1bj535mFktt1N4a/JzFuxeyvBWkcURaRp0lXMs8TZPJPKBufcwEzs5TGkB6jTDSZfRAhoAa/Rja/TtW2ssHDeiCSN6fIBg3V/dKXkDm1Mhql2YqUUx2bZ8smBlSv/p/LMI95eu+222znwwHxHA7Nko1BLKJXLdNrtkWuvvbYa4qDlSplOG6BIK5Yps2GCsUOZ8pxfm9nX6VAulzcYw5wxc49+4Pm6IytAe6MjK9BpbzCK8kbXKM85z6au8ci+oSUrxCfEproqxCYaqA2QZb722MeOV+G362+6KeNJT2JEZOdFGqF4eT1/02+C3Cn+3U6lh2wmACUrV678PzURK+d8Zneu1J0BSf/79vft79vft4fJ9v8Anpngo9wf3b4AAAAASUVORK5CYII=';
var RIBSHOWN={};
var RIB_PAL=['#8b1e3f','#1e3a8a','#0b5d4b','#5b21b6','#9a3412','#155e75','#86198f','#3730a3','#166534','#7c2d12','#9f1239','#0f4c81','#b45309','#4d2a7a'];
function ribColor(q){var s=lc(q.s[0]),hh=2166136261;for(var i=0;i<s.length;i++){hh^=s.charCodeAt(i);hh=Math.imul(hh,16777619);}return RIB_PAL[(hh>>>0)%RIB_PAL.length];}
/* side arrows: same markup and classes as the app's lesson cards; the app's own swipe handler reads ._ln */
function lnNav(canPrev,onPrev,onNext,canNext){
  var slide=function(d,f){return function(){f();var c=root.querySelector('main .wcard');if(c)c.classList.add(d>0?'ln-r':'ln-l');};};
  var prev=slide(-1,onPrev),next=slide(1,onNext);
  var ar=function(c,l,d,f,off){return h('button',{class:'ln-arrow '+c,type:'button','aria-label':l,disabled:off?true:null,onclick:f},
    h('span',{html:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>',style:'display:inline-flex'}));};
  var nav=h('div',{class:'ln-nav'},ar('l','Previous question','m15 18-6-6 6-6',prev,!canPrev),ar('r','Next question','m9 18 6-6-6-6',next,!canNext));
  nav._ln={prev:canPrev?prev:null,next:canNext?next:null};
  return nav;}
/* finger-follow while swiping (same feel as the app's lesson cards; the app's handler decides when to change card) */
(function(){
  var dx0=0,dy0=0,drag=false,dcard=null,SKIP='textarea,input,select,.iqb-ov,.vc-ov,.lbn-ov,.iqc-fl,.exconf';
  document.addEventListener('touchstart',function(e){
    drag=false;dcard=null;if(root.hidden||e.touches.length!==1||!root.querySelector('.ln-nav'))return;
    if(e.target.closest&&e.target.closest(SKIP))return;
    var c=root.querySelector('main article.wcard');if(!c)return;dcard=c;dx0=e.touches[0].clientX;dy0=e.touches[0].clientY;},{passive:true});
  document.addEventListener('touchmove',function(e){
    if(!dcard||!dcard.isConnected)return;var t=e.touches[0],dx=t.clientX-dx0,dy=t.clientY-dy0;
    if(!drag){if(Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy)*1.5){drag=true;dcard.classList.add('v7-drag');}else return;}
    var k=Math.sign(dx)*Math.min(64,Math.abs(dx)*.36);dcard.style.transform='translate3d('+k+'px,0,0)';dcard.style.opacity=String(1-Math.min(.3,Math.abs(k)/190));},{passive:true});
  function release(){var c=dcard;dcard=null;if(!drag||!c){drag=false;return;}drag=false;if(!c.isConnected)return;
    c.classList.remove('v7-drag');c.style.transition='transform .3s cubic-bezier(.22,.8,.2,1),opacity .3s';c.style.transform='';c.style.opacity='';setTimeout(function(){c.style.transition='';},340);}
  document.addEventListener('touchend',release,{passive:true});document.addEventListener('touchcancel',release,{passive:true});
})();
/* note card: same markup and classes as the app's note card; the text is kept per question */
var NOTE_CLOSE=null;
function openNote(g){
  if(NOTE_CLOSE)NOTE_CLOSE();
  var q=ALL[g],prev=document.activeElement,bo=document.body.style.overflow,word=stemTxt(q);
  var area=h('textarea',{class:'lbn-area',rows:'7',maxlength:'800',placeholder:'Write what helps you remember this question…','aria-label':'Your note for '+word});area.value=S.notes[g]||'';
  var count=h('span',{class:'lbn-count'}),upd=function(){count.textContent=area.value.length+' / 800';};area.addEventListener('input',upd);upd();
  var x=h('button',{type:'button',class:'lbn-x','aria-label':'Close',onclick:function(){close();}},'×');
  var save=h('button',{type:'button',class:'lbn-save',onclick:function(){
    var v=area.value.trim()?area.value:'';if(v)S.notes[g]=v;else delete S.notes[g];saveNow();
    save.classList.add('ok');save.textContent='Saved ✓';setTimeout(function(){close();if(!root.hidden)draw(true);},420);}},'Save note');
  var clr=(S.notes[g]||'').trim()?h('button',{type:'button',class:'lbn-clear',onclick:function(){area.value='';upd();area.focus({preventScroll:true});}},'Clear'):null;
  var box=h('div',{class:'lbn-card',role:'dialog','aria-modal':'true','aria-label':'Note for '+word,style:'--h:'+hue(q.ti)},
    h('div',{class:'lbn-h'},h('span',{class:'lbn-ic'},h('img',{src:NOTE_IMG,alt:'',draggable:'false'})),h('div',null,h('small',null,'YOUR NOTE'),h('b',null,word)),x),
    area,h('div',{class:'lbn-f'},count,clr,h('button',{type:'button',class:'lbn-cancel',onclick:function(){close();}},'Cancel'),save));
  var ov=h('div',{class:'lbn-ov'},h('div',{class:'lbn-scrim',onclick:function(){close();}}),box);
  ['touchstart','touchend','touchcancel'].forEach(function(ev){ov.addEventListener(ev,function(e){e.stopPropagation();},{passive:true});});
  function onk(e){if(e.key==='Escape'){e.stopPropagation();close();}}
  function close(){document.removeEventListener('keydown',onk,true);ov.remove();document.body.style.overflow=bo;NOTE_CLOSE=null;if(prev&&prev.focus)try{prev.focus({preventScroll:true});}catch(e){}}
  document.body.style.overflow='hidden';document.body.append(ov);document.addEventListener('keydown',onk,true);NOTE_CLOSE=close;
  setTimeout(function(){try{area.focus({preventScroll:true});area.setSelectionRange(area.value.length,area.value.length);}catch(e){}},60);}
function saveNow(){save();}
/* ---------- Favorites: the app's main bookmark sheet also lists the bookmarked questions ---------- */
function bmIds(){return Object.keys(S.bm).map(Number).filter(function(g){return ALL[g];}).sort(function(a,b){return(S.bm[b]|0)-(S.bm[a]|0)||a-b;});}
function appFavCount(){try{return window.IQB?IQB.count():0;}catch(e){return 0;}}
var FAVB=null;
function favBtn(){
  var src=document.querySelector('#app .iqb-top');
  if(!src){FAVB=null;return h('span',{style:'display:none'});}
  var b=src.cloneNode(true);b.classList.add('gsc5-fav');b.addEventListener('click',function(){try{IQB.open();}catch(e){}});
  FAVB=b;setTimeout(favCount,0);return b;}
function favCount(){
  document.querySelectorAll('.gsc5-fav').forEach(function(b){var el=b.querySelector('b'),n=appFavCount()+bmIds().length;if(el&&el.textContent!==(n?String(n):''))el.textContent=n?String(n):'';b.classList.toggle('has',n>0);});}
function injectFav(ov){
  var card=ov.querySelector('.iqb-card');if(!card)return;
  var ids=bmIds(),key=ids.join(','),sec=card.querySelector('.gsc5-favsec');
  if(!ids.length){if(sec)sec.remove();return;}
  if(sec&&sec.dataset.k===key)return;if(sec)sec.remove();
  var rows=ids.map(function(g){var q=ALL[g];
    return h('div',{class:'iqb-row'},
      h('div',{class:'iqb-w'},h('b',{class:'gra-fw-b'},stemTxt(q),h('i',null,'GRE Sentence Completion')),h('i',null,'Set '+(q.ti+1)+' · Q'+(q.j+1)),h('span',{class:'bn'},'Answer '+LET[q.k].toUpperCase()+') '+pairTxt(q.o[q.k]))),
      h('div',{class:'iqb-ac'},
        h('button',{type:'button',class:'iqb-mini','aria-label':'Make V-card',title:'V-card',onclick:function(){vcardOpen(q);},html:VCICON}),
        h('button',{type:'button',class:'iqb-mini on','aria-label':'Remove bookmark',title:'Remove',onclick:function(){delete S.bm[g];save();favCount();if(!root.hidden)draw(true);injectFav(ov);},html:'<i class="gra-bk"></i>'})));});
  sec=h('div',{class:'gsc5-favsec','data-k':key},h('div',{class:'gra-gl'},'GRE Sentence Completion · '+ids.length+' question'+(ids.length>1?'s':'')),rows);
  var list=card.querySelector('.iqb-list'),em=card.querySelector('.iqb-empty');
  if(list)list.append(sec);
  else{var L=h('div',{class:'iqb-list'},sec);if(em)em.replaceWith(L);else{var foot=card.querySelector('.iqb-foot');foot?card.insertBefore(L,foot):card.append(L);}}
  var sm=card.querySelector('.iqb-h small');if(sm&&!/question/.test(sm.textContent)){sm.textContent=sm.textContent.replace(/^0 words saved$/,'')+(/saved/.test(sm.textContent)&&!/^0 /.test(sm.textContent)?' · ':'')+ids.length+' question'+(ids.length>1?'s':'')+(/^0 /.test(sm.textContent)?' saved':'');}
}
(function(){
  var busy=false;
  new MutationObserver(function(){
    if(busy)return;busy=true;
    try{document.querySelectorAll('.iqb-ov:not(.gra-ov)').forEach(injectFav);favCount();}catch(e){}
    busy=false;}).observe(document.body,{childList:true,subtree:true});
})();
/* ---------- Font engine for this folder: copied from the app's Change Font, with its own storage ---------- */
var FX_TAIL={bn:'"Hind Siliguri","Noto Sans Bengali","Nirmala UI",sans-serif',word:'"Bricolage Grotesque","Segoe UI",system-ui,sans-serif',sent:'"Newsreader","Iowan Old Style",Georgia,serif'};
var FX_STACK={
  bn:[{id:'',name:'App default',note:'Previous default · the original IQRA look',fam:null},
    {id:'nsb',name:'Noto Serif Bengali',note:'Classic book serif',fam:'"VF Noto Serif Bengali"'},
    {id:'hasan',name:'Hasan Uttaradhikar',note:'Bold hand-lettered style · Default',fam:'"VF Hasan Uttaradhikar"'}],
  word:[{id:'',name:'App default',note:'Previous default · the original IQRA look',fam:null},
    {id:'ragnar',name:'Ragnar Gothic',note:'Blackletter-style headline · Default',fam:'"VF Ragnar Gothic"',ls:'0'},
],
  sent:[{id:'',name:'App default',note:'Previous default · the original IQRA look',fam:null},
    {id:'lit',name:'Literata',note:'Made for e-book reading · Default',fam:'"VF Literata"'},
    {id:'ebg',name:'EB Garamond',note:'Classic book Garamond',fam:'"VF EB Garamond"'},
]};
var FX_KEY='iq.gsc5.fx.v1',FX_DEF={bn:'hasan',word:'ragnar',sent:'lit',zb:100,zw:100,zs:100,cb:'',cw:'',cs:'',bgh:true};
var FX_DB='iqra-gra-fonts';
function fxDb(){return new Promise(function(res,rej){try{var r=indexedDB.open(FX_DB,1);r.onupgradeneeded=function(){r.result.createObjectStore('f',{keyPath:'id'});};r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};}catch(e){rej(e);}});}
function fxDbDo(mode,fn){return fxDb().then(function(db){return new Promise(function(res,rej){var tx=db.transaction('f',mode),rq=fn(tx.objectStore('f'));tx.oncomplete=function(){res(rq&&rq.result);};tx.onerror=function(){rej(tx.error);};});});}
function fxRegister(rec){
  var fam='VF Custom '+rec.id,ff=new FontFace(fam,rec.data,{weight:'100 900'}),g=FX_STACK[rec.g]?rec.g:'bn';
  return ff.load().then(function(){document.fonts.add(ff);if(!FX_STACK[g].some(function(f){return f.id===rec.id;}))FX_STACK[g].push({id:rec.id,name:rec.name,note:'Added by you',fam:'"'+fam+'"',custom:true,ff:ff});});}
var fxZ=function(x){x=+x;return x>=70&&x<=150?Math.round(x):100;};
var fxCol=function(x){return /^#[0-9a-f]{6}$/i.test(x||'')?x:'';};
function fxGet(){var v={};try{v=JSON.parse(localStorage.getItem(FX_KEY)||'{}')||{};}catch(e){}
  var p=function(k){return v[k]===undefined?FX_DEF[k]:v[k];};
  return{bn:p('bn'),word:p('word'),sent:p('sent'),zb:fxZ(v.zb),zw:fxZ(v.zw),zs:fxZ(v.zs),cb:fxCol(v.cb),cw:fxCol(v.cw),cs:fxCol(v.cs),bgh:v.bgh!==false};}
function fxSave(v){try{localStorage.setItem(FX_KEY,JSON.stringify(v));}catch(e){}}
function fxFind(g,id){return FX_STACK[g].filter(function(f){return f.id===id;})[0]||FX_STACK[g].filter(function(f){return f.id==='';})[0];}
function fxFam(g,id){var f=fxFind(g,id);return (f.fam?f.fam+',':'')+FX_TAIL[g];}
/* variables live on <html> but only this folder's CSS reads them */
function fxApply(){
  var v=fxGet(),st=document.documentElement.style,b=fxFind('bn',v.bn),w=fxFind('word',v.word),s=fxFind('sent',v.sent);
  if(b.fam)st.setProperty('--gx-bn',fxFam('bn',v.bn));else st.removeProperty('--gx-bn');
  if(s.fam)st.setProperty('--gx-sent',fxFam('sent',v.sent));else st.removeProperty('--gx-sent');
  if(w.fam){st.setProperty('--gx-word',fxFam('word',v.word));st.setProperty('--gx-ls',(w.ls||'-.02em'));}else{st.removeProperty('--gx-word');st.removeProperty('--gx-ls');}
  [['zb','--gx-zb'],['zw','--gx-zw'],['zs','--gx-zs']].forEach(function(a){if(v[a[0]]!==100)st.setProperty(a[1],String(v[a[0]]/100));else st.removeProperty(a[1]);});
  [['cb','--gx-cb'],['cw','--gx-cw'],['cs','--gx-cs']].forEach(function(a){if(v[a[0]])st.setProperty(a[1],v[a[0]]);else st.removeProperty(a[1]);});
  try{if(!root.hidden){fitPairs();}}catch(e){}}
fxDbDo('readonly',function(s){return s.getAll();}).then(function(a){return Promise.all((a||[]).map(function(r){return fxRegister(r).catch(function(){});}));}).then(function(){fxApply();}).catch(function(){});
fxApply();
var FX_M=null,FX_S=null;
function fxCloseSheet(){if(FX_S){FX_S.remove();FX_S=null;}if(FX_M)FX_M.firstChild.classList.remove('vfpk');}
function fxClose(){fxCloseSheet();if(FX_M){FX_M.remove();FX_M=null;}}
document.addEventListener('keydown',function(e){if(!FX_M)return;e.stopPropagation();if(e.key==='Escape'){if(FX_S)fxCloseSheet();else fxClose();}},true);
function fxSheet(g,title,cur,onPick){
  fxCloseSheet();
  var sample={bn:'বিশিষ্ট; খ্যাতনামা — প্রচুর পরিমাণে থাকা',word:'antidote : poison',sent:'An antidote counters the effect of a poison.'}[g];
  var list=h('div',{class:'bsh-l',role:'listbox','aria-label':title});
  FX_STACK[g].forEach(function(f,k){
    var sel=f.id===cur;
    var ob=h('button',{type:'button',class:'bso vfo'+(sel?' on':''),role:'option','aria-selected':String(sel),onclick:function(){fxCloseSheet();onPick(f.id);}},
      h('span',{class:'lt'},String.fromCharCode(65+k)),
      h('span',{class:'tx'},h('b',null,f.name),h('small',null,f.note),h('span',{class:'vfsm '+g,style:'font-family:'+fxFam(g,f.id)},sample)),
      sel?icon('check'):null);
    if(!f.custom){list.append(ob);return;}
    list.append(h('div',{class:'vfrow'},ob,h('button',{class:'vfdel',type:'button','aria-label':'Remove '+f.name,title:'Remove this font',onclick:function(){
      fxDbDo('readwrite',function(s){return s.delete(f.id);}).catch(function(){});
      var at=FX_STACK[g].findIndex(function(x){return x.id===f.id;});if(at>=0)FX_STACK[g].splice(at,1);
      if(f.ff){try{document.fonts.delete(f.ff);}catch(_){}}
      fxCloseSheet();if(cur===f.id)onPick('');toast('Font removed');}},icon('x'))));});
  var inp=h('input',{type:'file',accept:'.ttf,.otf,.woff,.woff2',hidden:true});
  inp.addEventListener('change',function(){var fl=inp.files&&inp.files[0];if(!fl)return;
    fl.arrayBuffer().then(function(buf){var rec={id:'c'+Date.now().toString(36),g:g,name:fl.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').trim()||'My font',data:buf};
      return fxRegister(rec).then(function(){return fxDbDo('readwrite',function(s){return s.put(rec);});}).then(function(){fxCloseSheet();onPick(rec.id);toast('Font added');});
    }).catch(function(){toast('This font file could not be used');});});
  list.append(h('button',{class:'bso vfo vfadd',type:'button',onclick:function(){inp.click();}},h('span',{class:'lt'},'+'),h('span',{class:'tx'},h('b',null,'Add another font'),h('small',null,'Choose a font file (.ttf, .otf, .woff, .woff2) from this device'))),inp);
  var card=h('div',{class:'bsheet',role:'dialog','aria-modal':'true','aria-label':title},
    h('div',{class:'bsh-h'},h('div',null,h('span',{class:'ey'},'Choose a font'),h('h3',null,title)),h('button',{class:'wpx',type:'button','aria-label':'Close',onclick:fxCloseSheet,html:svgI('x',18)})),list);
  FX_S=h('div',{class:'wpv bsv vfv vfs gra-fxov',onclick:function(e){if(e.target===FX_S)fxCloseSheet();}},card);
  FX_S.addEventListener('touchstart',function(e){e.stopPropagation();},{passive:true});
  document.body.append(FX_S);
  if(FX_M)FX_M.firstChild.classList.add('vfpk');
  var dw=document.querySelector('.gra-fxov .vfdw');if(dw)FX_S.style.setProperty('--vfy',Math.round(dw.getBoundingClientRect().bottom)+'px');
  var c=list.querySelector('.bso.on');if(c)c.scrollIntoView({block:'center'});}
var FX_SW=['#0b6b43','#1f3a8a','#7c2d12','#9f1239','#5b21b6','#0f4c81','#111a36','#b45309'];
var fxOnSave=null;
function fxOpen(){
  fxClose();
  var saved=fxGet(),d=Object.assign({},saved);
  var demoW=h('div',{class:'dw'},'antidote : poison'),demoE=h('div',{class:'de'},'An antidote counters the effect of a poison, just as a cure ends a disease.'),
      demoB=h('div',{class:'db'},'প্রতিষেধক : বিষ');
  var demo=h('div',{class:'vfd'},h('div',{class:'tag'},h('span',null,'Live preview')),h('div',{class:'dwr'},demoW,h('span',{class:'pill brand'},'Question')),demoE,demoB);
  var G=[['bn','অ','Bangla font','Meanings and the Bangla part of the question key','cb','Bangla colour'],
    ['word','Aa','Main word font','The sentence and the words in the options','cw','Word colour'],
    ['sent','Ab','Sentence font','English text of the answer and of the question key','cs','Sentence colour']];
  var pk={},Z={bn:'zb',word:'zw',sent:'zs'};
  var saveBtn=h('button',{type:'button',class:'btn primary',onclick:function(){fxSave(d);fxApply();toast('Fonts saved');fxClose();try{if(!root.hidden)draw(true);}catch(e){}if(fxOnSave){var f=fxOnSave;fxOnSave=null;try{f();}catch(e){}}}},icon('check'),'Save settings');
  var keys=['bn','word','sent','zb','zw','zs','cb','cw','cs','bgh'];
  var paint=function(){
    var w=fxFind('word',d.word);
    demo.style.setProperty('--f-bn',fxFam('bn',d.bn));demo.style.setProperty('--f-read',fxFam('sent',d.sent));demo.style.setProperty('--dword',fxFam('word',d.word));demo.style.setProperty('--dls',w.ls||'-.03em');
    demo.style.setProperty('--zb',String(d.zb/100));demo.style.setProperty('--zw',String(d.zw/100));demo.style.setProperty('--zs',String(d.zs/100));
    demoW.style.color=d.cw||'';demoB.style.color=d.cb||'';demoE.style.color=d.cs||'';
    G.forEach(function(a){var g=a[0],f=fxFind(g,d[g]),k=Z[g];pk[g].n.textContent=f.name;pk[g].s.textContent=f.note;
      pk[g].r.value=String(d[k]);pk[g].r.style.setProperty('--p',((d[k]-70)/80*100)+'%');pk[g].v.textContent=d[k]+'%';
      var ck=a[4];[].forEach.call(pk[g].sw.children,function(b){b.setAttribute('aria-pressed',String((b.dataset.c||'')===(d[ck]||'')&&!b.classList.contains('cust')));});
      pk[g].cin.value=d[ck]||'#111a36';pk[g].cust.setAttribute('aria-pressed',String(!!d[ck]&&FX_SW.indexOf(d[ck])<0));});
    bgh.setAttribute('aria-checked',String(!!d.bgh));
    saveBtn.disabled=keys.every(function(k){return d[k]===saved[k];});};
  var bgh=h('button',{type:'button',class:'vc-sw',role:'switch','aria-checked':String(!!d.bgh),onclick:function(){d.bgh=!d.bgh;paint();}},h('b',null,'Bangla ghost letter'),h('i'));
  var groups=G.map(function(a,i){
    var g=a[0],n=h('b'),s=h('small'),v=h('b',{class:'vfz-v','aria-hidden':'true'}),r=h('input',{type:'range',min:'70',max:'150',step:'5',class:'vfz-r','aria-label':a[2]+' size'});
    r.addEventListener('input',function(){d[Z[g]]=+r.value;paint();});
    var sw=h('div',{class:'gra-fxsw',role:'group','aria-label':a[5]}),ck=a[4];
    var auto=h('button',{type:'button',class:'gra-sw auto',title:'Automatic (theme colour)','aria-label':'Automatic colour',onclick:function(){d[ck]='';paint();}},h('i'));auto.dataset.c='';sw.append(auto);
    FX_SW.forEach(function(c){var b=h('button',{type:'button',class:'gra-sw',style:'--c:'+c,title:c,'aria-label':'Colour '+c,onclick:function(){d[ck]=c;paint();}});b.dataset.c=c;sw.append(b);});
    var cin=h('input',{type:'color',class:'gra-cin','aria-label':'Custom '+a[5]});cin.addEventListener('input',function(){d[ck]=cin.value;paint();});
    var cust=h('label',{class:'gra-sw cust',title:'Pick any colour'},cin);sw.append(cust);
    pk[g]={n:n,s:s,r:r,v:v,sw:sw,cin:cin,cust:cust};
    var b=h('button',{type:'button',class:'rvpick has vfpick','aria-label':'Choose '+a[2],onclick:function(){fxSheet(g,a[2],d[g],function(id){d[g]=id;paint();});}},
      h('span',{class:'lt'},a[1]),h('span',{class:'tx'},n,s),h('span',{class:'chev',html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'}));
    return h('div',{class:'vfg'},h('span',{class:'ey'},(i+1)+' · '+a[2]),h('p',{class:'vfs'},a[3]),b,
      h('div',{class:'vfz'},h('span',{class:'vfz-a s','aria-hidden':'true'},'A'),r,h('span',{class:'vfz-a l','aria-hidden':'true'},'A'),v),
      h('div',{class:'gra-fxc'},h('span',{class:'gra-fxl'},a[5]),sw));});
  var card=h('div',{class:'vfm',role:'dialog','aria-modal':'true','aria-label':'Fonts and colours'},
    h('div',{class:'vfm-h'},h('div',null,h('span',{class:'ey'},'GRE Sentence Completion settings'),h('h3',null,'Fonts & colours'),h('p',null,'Used only in the GRE Sentence Completion folder. The rest of the app keeps its own settings.')),
      h('button',{type:'button',class:'wpx','aria-label':'Close',onclick:fxClose,html:svgI('x',18)})),
    h('div',{class:'vfm-b'},h('div',{class:'vfdw'},demo),h('div',{class:'vfpanel'},h('p',{class:'vfhint'},'Your changes appear in the card above'),h('div',{class:'vfg'},h('span',{class:'ey'},'Ghost letter'),h('p',{class:'vfs'},'A faint Bangla letter at the left edge of the lesson card, taken from the meaning of the first word'),bgh),groups)),
    h('div',{class:'vfm-f'},saveBtn,h('button',{type:'button',class:'btn ghost',onclick:function(){Object.keys(FX_DEF).forEach(function(k){d[k]=FX_DEF[k];});paint();}},icon('redo'),'Reset to default')));
  FX_M=h('div',{class:'wpv vfv gra-fxov',onclick:function(e){if(e.target===FX_M)fxClose();}},card);
  ['touchstart','touchend','touchcancel'].forEach(function(ev){FX_M.addEventListener(ev,function(e){e.stopPropagation();},{passive:true});});
  document.body.append(FX_M);paint();
  var x=card.querySelector('.wpx');if(x)x.focus({preventScroll:true});}
/* ---------- PDF tools (worksheet = full details, quiz = questions only) ---------- */
var LATF='"Instrument Sans","Segoe UI",system-ui,sans-serif',BNF='"Hind Siliguri","Noto Sans Bengali","Nirmala UI",sans-serif',DISPF='"Bricolage Grotesque","Segoe UI",system-ui,sans-serif',SERIFF='"Cormorant Garamond","Palatino Linotype",Georgia,serif',CZF='"Cinzel","Cormorant Garamond","Palatino Linotype",Georgia,serif',SCF='"Great Vibes","Snell Roundhand","Brush Script MT",cursive';
function fontsReady(){
  var jobs=[];try{['600 24px "Hind Siliguri"','700 24px "Bricolage Grotesque"','500 24px "Instrument Sans"','700 24px "Cinzel"','400 24px "Great Vibes"','500 24px "Cormorant Garamond"'].forEach(function(f){jobs.push(document.fonts.load(f,'অAb'));});}catch(e){}
  return Promise.race([Promise.all(jobs).catch(function(){}),new Promise(function(r){setTimeout(r,2500);})]);}
function wrapTxt(ctx,text,maxW){
  var words=String(text).split(/\s+/),lines=[],cur='';
  words.forEach(function(w){var t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w;}else cur=t;});
  if(cur)lines.push(cur);return lines.length?lines:[''];}
function rrect(ctx,x,y,w,hh,r,fill,stroke,lw){
  ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+hh,r);ctx.arcTo(x+w,y+hh,x,y+hh,r);ctx.arcTo(x,y+hh,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
  if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=lw||2;ctx.strokeStyle=stroke;ctx.stroke();}}
function jpegBytes(cv,qual){var d=cv.toDataURL('image/jpeg',qual||.9).split(',')[1],bin=atob(d),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u;}
function makePdf(imgs,pw,ph,wpt,hpt){
  var parts=[],len=0,offs=[],enc=new TextEncoder();
  function w(x){if(typeof x==='string')x=enc.encode(x);parts.push(x);len+=x.length;}
  function obj(id,fn){offs[id]=len;w(id+' 0 obj\n');fn();w('\nendobj\n');}
  var n=imgs.length;
  w('%PDF-1.4\n');
  obj(1,function(){w('<< /Type /Catalog /Pages 2 0 R >>');});
  obj(2,function(){var k=[];for(var i=0;i<n;i++)k.push((3+i*3)+' 0 R');w('<< /Type /Pages /Count '+n+' /Kids ['+k.join(' ')+'] >>');});
  for(var i=0;i<n;i++)(function(i){
    var pid=3+i*3,cid=4+i*3,iid=5+i*3;
    obj(pid,function(){w('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+wpt+' '+hpt+'] /Resources << /XObject << /Im0 '+iid+' 0 R >> >> /Contents '+cid+' 0 R >>');});
    var cs='q '+wpt+' 0 0 '+hpt+' 0 0 cm /Im0 Do Q';
    obj(cid,function(){w('<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');});
    obj(iid,function(){w('<< /Type /XObject /Subtype /Image /Width '+pw+' /Height '+ph+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+imgs[i].length+' >>\nstream\n');w(imgs[i]);w('\nendstream');});
  })(i);
  var xr=len,tot=3+n*3;
  w('xref\n0 '+tot+'\n0000000000 65535 f \n');
  for(var k=1;k<tot;k++)w(String(offs[k]).padStart(10,'0')+' 00000 n \n');
  w('trailer\n<< /Size '+tot+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');
  return new Blob(parts,{type:'application/pdf'});}
function download(blob,name){var url=URL.createObjectURL(blob),a=h('a',{href:url,download:name});document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},6000);}
var PW=1240,PH=1754,PM=72,INK='#111A36',INK3='#76809F',BRAND='#2338C9',LINE='#DCE1EF',GOOD='#0E8F63';
/* ---------- PDF: same page recipe, background, print sizes and options as the app's PDF / Worksheet tools ---------- */
var PGW=595.28,PGH=841.89,PMX=595.28*.075,PHEAD=70,PFOOT=34,PEMAIL='iqravocab@gmail.com',TNR='"Times New Roman",Tinos,"Liberation Serif",Times,serif',PAR='"Noorehira","Scheherazade New","Amiri",serif';
var PD_MODES={a4:{k:1,w:595.28,h:841.89,name:'A4'},book:{k:419.53/595.28,w:419.53,h:595.28,name:'Booklet (A5)'}};
var PF={ui:LATF,word:'"VF Ragnar Gothic","Bricolage Grotesque",system-ui,sans-serif',bn:'"VF Hasan Uttaradhikar","Hind Siliguri","Noto Sans Bengali","Nirmala UI",sans-serif'};
function pdFam(){var v=fxGet();PF.word=fxFam('word',v.word);PF.bn=fxFam('bn',v.bn);}
var LG_ORG=new Path2D('M407 65V90M298 114L316 132M516 114L498 132M258 212H282M556 212H532'),
 LG_BULB=new Path2D('M376 322V298C376 268 328 252 328 207A79 79 0 0 1 486 207C486 252 438 268 438 298V322Z'),
 LG_GLINT=new Path2D('M368 190C368 174 376 162 390 156'),LG_CAP=new Path2D('M387 360H427L421 374Q407 383 393 374Z'),
 LG_BOOK=new Path2D('M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z');
function pLs(c,px){if('letterSpacing' in c)c.letterSpacing=px+'px';}
function pMark(c,x,y,s,L){c.save();c.translate(x,y);c.scale(s/480,s/480);c.translate(-107-24,44-62);c.lineCap='round';c.lineJoin='round';
  c.strokeStyle=L.a;c.lineWidth=20;c.stroke(LG_ORG);c.stroke(LG_BULB);c.lineWidth=7;c.stroke(LG_GLINT);
  c.fillStyle=L.a;rrect(c,378,342,58,12,6,L.a);c.fillStyle=L.cap;c.fill(LG_CAP);
  c.fillStyle=L.b;c.fill(LG_BOOK);c.save();c.translate(814,0);c.scale(-1,1);c.fill(LG_BOOK);c.restore();c.restore();}
function pLock(c,x,y,s,L,tag){pMark(c,x,y,s,L);c.textAlign='left';c.fillStyle=L.t;c.font='700 '+(s*.56)+'px '+PF.word;pLs(c,0);c.fillText('IQRA VOCAB',x+s*1.18,y+s*(tag?.56:.7));
  if(tag){c.font='600 '+(s*.17)+'px '+PF.ui;pLs(c,s*.05);c.fillStyle=L.g;c.fillText('LEARN WITH PASSION',x+s*1.2,y+s*.9);pLs(c,0);}}
var _pcx=document.createElement('canvas').getContext('2d'),_pcm={};
function pcol(s){s=String(s||'#000');if(_pcm[s])return _pcm[s];_pcx.fillStyle='#000';_pcx.fillStyle=s;var n=_pcx.fillStyle,m,v;
  if((m=/^#([0-9a-f]{6})$/i.exec(n)))v=[0,2,4].map(function(i){return parseInt(m[1].substr(i,2),16);}).concat(1);
  else if((m=/^rgba?\(([^)]+)\)/i.exec(n))){var p=m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);v=[p[0],p[1],p[2],p.length>3?p[3]:1];}else v=[0,0,0,1];
  return _pcm[s]=v;}
function scA(s,f,cap){var p=pcol(s);return'rgba('+p[0]+','+p[1]+','+p[2]+','+Math.min(cap,p[3]*f)+')';}
function pdThemes(){return (window.__T&&window.__T.THEMES)||[];}
var PD_STORE={get:function(k,d){try{var v=localStorage.getItem('gsc5.pdf.'+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set:function(k,v){try{localStorage.setItem('gsc5.pdf.'+k,JSON.stringify(v));}catch(e){}}};
function pdSt(){var TH=pdThemes();
  return{mode:PD_STORE.get('mode','a4')==='book'?'book':'a4',color:!!PD_STORE.get('color',false)&&TH.length>0,theme:TH.filter(function(t){return t.id===PD_STORE.get('theme','classic');})[0]||TH[0]||null,fold:PD_STORE.get('fold',true)!==false,
    m:Math.min(1.8,Math.max(.6,+PD_STORE.get('m',1)||1)),adj:PD_STORE.get('adj',{})||{},pn:PD_STORE.get('pn','cont')==='each'?'each':'cont',key:PD_STORE.get('key',true)!==false,det:!!PD_STORE.get('det',false),cols:PD_STORE.get('cols',1)===2?2:1};}
var PD_DEF={q:15,o:13,d:10};
function pdZ(st){return{q:st.m*(st.adj.q||1),o:st.m*(st.adj.o||1),d:st.m*(st.adj.d||1)};}
function pdPal(st){
  if(!st.color||!st.theme)return{ink:'#000',ink2:'#2b2b2b',brand:'#000',amber:'#000',hl:'rgba(0,0,0,.13)',box:'rgba(255,255,255,.5)',line:'#8c8c8c',frame:'#000',pill:'#ececec',ghost:'rgba(0,0,0,.12)',lab:'#555',wma:.085,ok:'#000',okBg:'#e6e6e6',okInk:'#000',L:{a:'#111',b:'#111',cap:'#444',t:'#000',g:'#444'}};
  var T0=st.theme,dark=/^#[89a-f]/i.test(T0.ink);
  return{ink:T0.ink,ink2:T0.ink2,brand:T0.brand,amber:T0.amber,hl:T0.amberSoft,box:scA(T0.box,1,.6),line:T0.boxLine,frame:T0.frame,pill:T0.pill,ghost:scA(T0.ghost,1.6,.17),lab:T0.lab,wma:dark?.11:.095,
    ok:'#0E8F63',okBg:'#D7F4E8',okInk:'#065339',L:dark?{a:'#FFC247',b:'#fff',cap:'#E3B24A',t:'#fff',g:T0.lab}:{a:'#e8890c',b:'#0a5560',cap:'#c46c00',t:'#0a5560',g:T0.lab}};}
function pdFit(c,txt,maxW,wt,size,fam,min){var s=size;do{c.font=wt+' '+s+'px '+fam;if(c.measureText(txt).width<=maxW||s<=min)break;s-=.5;}while(true);return s;}
function pdFlow(c,word,meaning,x,y,w,dry,Z,P){
  var lh=12*Z.d,bf='700 '+(9.6*Z.d)+'px '+PF.word,mf='500 '+(9.8*Z.d)+'px '+PF.bn,pre=word+'  ';
  c.font=bf;var pw=c.measureText(pre).width,cx=x+pw,ly=y,lines=1;
  if(!dry){c.fillStyle=P.ink;c.font=bf;c.fillText(pre,x,y);}
  c.font=mf;var sp=c.measureText(' ').width;
  String(meaning||'—').split(/\s+/).forEach(function(tk){var tw=c.measureText(tk).width;
    if(cx+tw>x+w&&cx>x+pw+1){cx=x;ly+=lh;lines++;}
    if(!dry){c.fillStyle=P.brand;c.font=mf;c.fillText(tk,cx,ly);}cx+=tw+sp;});
  return{lines:lines,h:lines*lh};}
var TNRF='"Times New Roman",Times,serif';
function bnOpt(){return !!PD_STORE.get('bnopt',false);}
function blank8(t){return String(t).replace(/_{3,}/g,'________');}
function optLine(c,q,i,ox,cy,maxW,Z,P,ok,BN){
  var pt=q.o[i][0],s=pdFit(c,pt,maxW*(BN?.5:1),'600',13*Z.o,TNRF,6);c.fillStyle=ok?P.okInk:P.ink;c.font='600 '+s+'px '+TNRF;c.fillText(pt,ox,cy+s*.34);
  if(BN){var bn=mean(q,pt);if(bn){var tx=ox+c.measureText(pt).width+12*Z.o,room=ox+maxW-tx,bs=pdFit(c,bn,Math.max(40,room),'500',10*Z.o,PF.bn,6);c.fillStyle=P.brand;c.font='500 '+bs+'px '+PF.bn;c.fillText(bn,tx,cy+bs*.34);}}}
function blkSheet(c,q,x,y,w,dry,P,Z){
  var fs=14.5*Z.q,lh=fs*1.4,oh=19*Z.o,BN=bnOpt();c.font='600 '+fs+'px '+TNRF;
  var sl=wrapTxt(c,blank8(q.s[0]),w-26),hS=sl.length*lh,H=hS+6*Z.o+3*oh+6*Z.o,half=(w-26)/2;
  if(dry)return H;
  c.fillStyle=P.brand;c.font='800 '+(11*Z.q)+'px '+PF.ui;c.textAlign='left';c.fillText((q.j+1)+'.',x,y+fs*.95);
  c.fillStyle=P.ink;c.font='600 '+fs+'px '+TNRF;sl.forEach(function(l,i){c.fillText(l,x+26,y+fs*.95+i*lh);});
  var oy=y+hS+6*Z.o;
  OPT_ORDER.forEach(function(i,n){var ox=x+26+(n%2)*half,cy=oy+Math.floor(n/2)*oh+oh/2-1;
    c.strokeStyle=P.ink2;c.lineWidth=.9;c.beginPath();c.arc(ox+8*Z.o,cy,7.6*Z.o,0,7);c.stroke();
    c.fillStyle=P.lab;c.font='700 '+(8.6*Z.o)+'px '+PF.ui;c.textAlign='center';c.fillText(LET[i].toUpperCase(),ox+8*Z.o,cy+3*Z.o);c.textAlign='left';
    optLine(c,q,i,ox+22*Z.o,cy,half-26*Z.o,Z,P,false,BN);});
  return H;}
function blkDetail(c,q,x,y,w,dry,P,Z){
  var pad=10,iw=w-2*pad,ix=x+pad,fs=14.5*Z.q,lh=fs*1.4,BN=bnOpt(),d=Z.d,X=q.x;
  c.font='600 '+fs+'px '+TNRF;var sl=wrapTxt(c,blank8(q.s[0]),iw-30),hS=sl.length*lh;
  var oh=20*Z.o,on=(w>=300)?2:1,hO=Math.ceil(5/on)*oh+5*Z.o;
  c.font='500 '+(10.2*d)+'px '+TNRF;var el=wrapTxt(c,X.de,iw-24);c.font='500 '+(10.2*d)+'px '+PF.bn;var bl=wrapTxt(c,X.db,iw-24).concat(wrapTxt(c,X.bs,iw-24));
  var hL=9*d+4*d+16*d+(el.length+bl.length)*13.5*d+10*d,H=pad+hS+5*Z.q+hO+hL+pad-4;
  if(dry)return H;
  rrect(c,x,y,w,H,10,P.box,P.line,.9);
  c.fillStyle=P.brand;c.beginPath();c.arc(ix+9*Z.q,y+pad+fs*.55,9*Z.q,0,7);c.fill();c.fillStyle='#fff';c.font='800 '+(9.4*Z.q)+'px '+PF.ui;c.textAlign='center';c.fillText(String(q.j+1),ix+9*Z.q,y+pad+fs*.55+3.3*Z.q);c.textAlign='left';
  c.fillStyle=P.ink;c.font='600 '+fs+'px '+TNRF;sl.forEach(function(l,k){c.fillText(l,ix+26*Z.q,y+pad+fs*.95+k*lh);});
  var oy=y+pad+hS+5*Z.q,ow=(iw-(on===2?14:0))/on;
  OPT_ORDER.forEach(function(i,n){var col=n%on,row=Math.floor(n/on),ox=ix+col*(ow+14),yy=oy+row*oh,ok=i===q.k,hh=oh-3*Z.o;
    rrect(c,ox,yy,ow,hh,6,ok?P.okBg:null,ok?P.ok:P.line,ok?1.4:.7);
    c.fillStyle=ok?P.ok:P.lab;c.font='800 '+(8.6*Z.o)+'px '+PF.ui;c.textAlign='left';c.fillText(LET[i].toUpperCase(),ox+7*Z.o,yy+hh/2+3*Z.o);
    optLine(c,q,i,ox+19*Z.o,yy+hh/2,ow-(ok?64:30)*Z.o,Z,P,ok,BN);
    if(ok){c.fillStyle=P.ok;c.font='800 '+(7.4*Z.o)+'px '+PF.ui;c.textAlign='right';c.fillText('\u2713 ANSWER',ox+ow-6*Z.o,yy+hh/2+2.6*Z.o);c.textAlign='left';}});
  var ly=oy+hO+2*Z.o;rrect(c,ix,ly,iw,hL,8,P.pill,null);c.fillStyle=P.brand;c.fillRect(ix,ly+5,3,hL-10);
  var ty=ly+9*d+2*d;c.fillStyle=P.lab;c.font='700 '+(6.8*d)+'px '+PF.ui;pLs(c,.8);c.fillText('ANSWER',ix+12,ty);pLs(c,0);ty+=4*d;
  c.font='700 '+(11.5*d)+'px '+TNRF;ty+=14*d;c.fillStyle=P.ink;c.fillText(LET[q.k].toUpperCase()+')  '+q.o[q.k][0],ix+12,ty);ty+=2*d;
  c.font='500 '+(10.2*d)+'px '+TNRF;el.forEach(function(l){ty+=13.5*d;c.fillStyle=P.ink2;c.fillText(l,ix+12,ty);});
  c.font='500 '+(10.2*d)+'px '+PF.bn;bl.forEach(function(l){ty+=13.5*d;c.fillStyle=P.brand;c.fillText(l,ix+12,ty);});
  return H;}
function rangeTxt(a){a=a.slice().sort(function(x,y){return x-y;});var out=[],i=0;while(i<a.length){var j=i;while(j+1<a.length&&a[j+1]===a[j]+1)j++;out.push(j>i?(a[i]+1)+'–'+(a[j]+1):String(a[i]+1));i=j+1;}return out.join(', ');}
/* lay every block onto A4 pages (units: points) */
function pdLayout(kind,sel,st){
  pdFam();
  var mc=document.createElement('canvas').getContext('2d'),P=pdPal(st),Z=pdZ(st),cw=PGW-2*PMX,top=PHEAD+14,bot=PGH-PFOOT-10,CG=16,qw=st.cols===2?(cw-CG)/2:cw;
  var pages=[],cur=null,y=0,isWs=kind==='ws';
  function np(lab,sub,grp){cur={items:[],lab:lab,sub:sub,grp:grp,yc:[top,top],ys:top,ck:0};pages.push(cur);y=top;}
  function put(hh,draw,lab,sub,grp,o){o=o||{};var gp=o.gap!=null?o.gap:8,two=st.cols===2&&!!o.colm;
    if(!cur||(o.brk&&cur.items.length))np(lab,sub,grp);
    if(!two){var yy=Math.max(cur.yc[0],cur.yc[1]);if(yy+hh+(o.need||0)>bot&&cur.items.length){np(lab,sub,grp);yy=top;}
      cur.items.push({y:yy,x:PMX,w:cw,h:hh,draw:draw});cur.yc=[yy+hh+gp,yy+hh+gp];cur.ys=yy+hh+gp;cur.ck=0;return;}
    var k=cur.ck;
    if(cur.yc[k]+hh>bot){if(k===0){k=1;cur.ck=1;cur.yc[1]=cur.ys;if(cur.yc[1]+hh>bot){np(lab,sub,grp);k=0;}}else{np(lab,sub,grp);k=0;}}
    cur.items.push({y:cur.yc[k],x:PMX+k*(qw+CG),w:qw,h:hh,draw:draw});cur.yc[k]+=hh+gp;}
  sel.forEach(function(t,si){
    var Tq=T[t].q,lab='Set '+(t+1),sub=Tq.length+' QUESTIONS',grp='t'+t;
    var hh=46*Z.q+(isWs?26:0);
    put(hh,function(c,yy){
      c.fillStyle=P.ink;c.font='700 24px '+TNR;c.textAlign='left';c.fillText(lab,PMX,yy+22);
      c.fillStyle=P.lab;c.font='600 8.6px '+PF.ui;
      c.fillText(isWs?Tq.length+' questions · complete each sentence with the best word · 20 minutes':Tq.length+' questions · correct answer marked · answer with its meanings',PMX,yy+36);
      if(isWs){c.strokeStyle=P.ink2;c.lineWidth=.8;c.fillStyle=P.lab;c.font='700 8px '+PF.ui;var lx=PMX,ly=yy+58;
        [['Name',230],['Date',120],['Score  /  '+Tq.length,110]].forEach(function(a,k){c.fillText(a[0],lx,ly-3);c.beginPath();c.moveTo(lx+(k===2?0:c.measureText(a[0]).width+6),ly);c.lineTo(lx+a[1],ly);c.stroke();lx+=a[1]+16;});}
    },lab,sub,grp,{brk:si>0,need:isWs?110:200,gap:10});
    Tq.forEach(function(q){
      var blk=isWs?blkSheet:blkDetail,hq=blk(mc,q,0,0,qw,true,P,Z);
      put(hq,function(c,yy,xx,ww){blk(c,q,xx,yy,ww,false,P,Z);},lab,sub,grp,{gap:isWs?9:8,colm:1});});
  });
  if(st.key&&isWs){
    sel.forEach(function(t,si){
      var Tq=T[t].q,lab='Answer key',sub='SET '+(t+1),grp='key';
      if(!st.det){
        var rows=Math.ceil(Tq.length/6),hh=24+rows*19;
        put(hh,function(c,yy){
          c.fillStyle=P.ink;c.font='700 15px '+TNR;c.textAlign='left';c.fillText('Answer key · Set '+(t+1),PMX,yy+13);
          c.fillStyle=P.frame;c.fillRect(PMX,yy+19,cw,.6);
          Tq.forEach(function(q,k){var col=k%6,row=Math.floor(k/6),xx=PMX+col*(cw/6),ty=yy+36+row*19;c.fillStyle=P.ink;c.font='700 13px '+TNR;c.fillText((k+1)+' – ',xx,ty);var wv=c.measureText((k+1)+' – ').width;c.fillStyle=P.ok;c.fillText(LET[q.k].toUpperCase(),xx+wv,ty);});
        },lab,sub,grp,{brk:si===0,gap:14});
      }else{
        put(24,function(c,yy){c.fillStyle=P.ink;c.font='700 15px '+TNR;c.textAlign='left';c.fillText('Answer key · Set '+(t+1),PMX,yy+13);c.fillStyle=P.frame;c.fillRect(PMX,yy+19,cw,.6);},lab,sub,grp,{brk:si===0,need:80,gap:4});
        Tq.forEach(function(q){
          mc.font='500 '+(10*Z.d)+'px '+PF.bn;var el=wrapTxt(mc,q.x.de,qw-30).concat(wrapTxt(mc,q.x.db,qw-30)).concat(wrapTxt(mc,q.x.bs,qw-30)),hh=15*Z.d+el.length*13.5*Z.d+3;
          put(hh,function(c,yy,xx){var pt=pairTxt(q.o[q.k]);c.fillStyle=P.brand;c.font='800 '+(10*Z.d)+'px '+PF.ui;c.textAlign='left';c.fillText((q.j+1)+'.',xx,yy+10*Z.d);
            c.fillStyle=P.ink;c.font='700 '+(11*Z.d)+'px '+PF.word;c.fillText(LET[q.k].toUpperCase()+')  '+pt,xx+22,yy+10*Z.d);
            c.font='500 '+(10*Z.d)+'px '+PF.bn;c.fillStyle=P.ink2;el.forEach(function(l,k){c.fillText(l,xx+22,yy+10*Z.d+14*Z.d+k*13.5*Z.d-2);});},lab,sub,grp,{gap:3,colm:1});});
      }});
  }
  /* page numbers: one run through the PDF, or restart inside every test */
  var each=st.pn==='each'&&sel.length>1;
  if(each){var tot={},at={};pages.forEach(function(p){tot[p.grp]=(tot[p.grp]||0)+1;});pages.forEach(function(p){at[p.grp]=(at[p.grp]||0)+1;p.no=at[p.grp];p.of=tot[p.grp];});}
  else pages.forEach(function(p,i){p.no=i+1;p.of=pages.length;});
  return{pages:pages,P:P,Z:Z,kind:kind,st:st};}
/* the page backdrop of the PDF tool: theme artwork + tiled logo watermark + ghost Arabic letters */
function pdBack(L,S,im){
  var M=PD_MODES[L.st.mode],P=L.P,W=PGW,H=PGH,k=M.k,cv=document.createElement('canvas');cv.width=Math.round(M.w*S);cv.height=Math.round(M.h*S);
  var c=cv.getContext('2d');c.setTransform(S*k,0,0,S*k,0,0);c.fillStyle='#fff';c.fillRect(0,0,W,H);
  if(L.st.color&&im){c.drawImage(im,0,0,W,W);
    var t=document.createElement('canvas');t.width=cv.width;t.height=cv.height;var q=t.getContext('2d');
    q.setTransform(S*k,0,0,S*k,0,0);q.drawImage(im,0,H-W,W,W);q.globalCompositeOperation='destination-in';
    var gr=q.createLinearGradient(0,H-W,0,W);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');q.fillStyle=gr;q.fillRect(0,0,W,H);
    c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(t,0,0);c.restore();t.width=t.height=0;}
  var sc=document.createElement('canvas');sc.width=cv.width;sc.height=cv.height;var q2=sc.getContext('2d');
  q2.setTransform(S*k,0,0,S*k,0,0);q2.textBaseline='alphabetic';
  q2.save();q2.rotate(-Math.PI/6);var dx=185,dy=74,s=22;
  for(var r=0,y=0;y<.5*W+.866*H+dy;r++,y+=dy)for(var x=-.5*H-dx+(r&1?dx/2:0);x<.866*W+dx;x+=dx)pLock(q2,x,y,s,P.L,false);
  q2.restore();
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=P.wma;c.drawImage(sc,0,0);c.restore();
  var gc=pcol(P.ghost);q2.setTransform(1,0,0,1,0,0);q2.clearRect(0,0,sc.width,sc.height);q2.setTransform(S*k,0,0,S*k,0,0);
  q2.direction='rtl';q2.textAlign='right';var fs=W*.46;q2.font='700 '+fs+'px '+PAR;q2.fillStyle='rgb('+gc[0]+','+gc[1]+','+gc[2]+')';q2.fillText('إقرأ',W*1.005,H-fs*.3-H*.008);
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=gc[3];c.drawImage(sc,0,0);c.restore();
  sc.width=sc.height=0;return cv;}
/* one page, drawn at horizontal offset oxPx (pixels) of canvas c; back = the shared backdrop */
function pdPaint(c,L,pi,S,oxPx,back){
  var P=L.P,pg=L.pages[pi],M=PD_MODES[L.st.mode],k=M.k,n=L.pages.length;
  c.save();c.beginPath();c.rect(oxPx,0,Math.round(M.w*S),Math.round(M.h*S));c.clip();
  if(back){c.setTransform(1,0,0,1,0,0);c.drawImage(back,oxPx,0);}
  c.setTransform(S*k,0,0,S*k,oxPx,0);c.textBaseline='alphabetic';c.textAlign='left';
  var mx=PMX*.55,x1=PGW-mx;
  pLock(c,mx,15,34,P.L,true);
  c.textAlign='center';c.fillStyle=P.ink;c.font='700 26px '+TNR;pLs(c,0);c.fillText(pg.lab||'',PGW/2,PHEAD*.64);
  c.textAlign='right';c.fillStyle=P.brand;c.font='700 8px '+PF.ui;pLs(c,1.6);c.fillText('GRE SENTENCE COMPLETION',x1,PHEAD*.46);
  c.fillStyle=P.lab;c.font='600 7.6px '+PF.ui;pLs(c,1.2);c.fillText(pg.sub||'',x1,PHEAD*.46+11);pLs(c,0);c.textAlign='left';
  c.fillStyle=P.frame;c.fillRect(mx,PHEAD,PGW-mx*2,1.1);
  pg.items.forEach(function(it){c.save();it.draw(c,it.y,it.x,it.w);c.restore();c.textAlign='left';});
  c.fillStyle=P.frame;c.fillRect(mx,PGH-PFOOT,PGW-mx*2,1.1);
  var fy=PGH-PFOOT*.4;
  c.textAlign='left';c.font='600 8px '+PF.ui;c.fillStyle=P.lab;pLs(c,.3);c.fillText(PEMAIL,mx,fy);var ew=c.measureText(PEMAIL).width;
  var pw=0;if(!pg.blank){c.textAlign='right';c.font='700 9.5px '+PF.ui;c.fillStyle=P.ink;pLs(c,0);var pgt='Page '+pg.no+' of '+pg.of;c.fillText(pgt,x1,fy);pw=c.measureText(pgt).width;}
  var mid='IQRA VOCAB  ·  GRE SENTENCE COMPLETION  ·  '+String(pg.lab||'').toUpperCase();c.font='600 7px '+PF.ui;pLs(c,.6);var mw=c.measureText(mid).width;
  if(PGW/2-mw/2>mx+ew+10&&PGW/2+mw/2<x1-pw-10){c.textAlign='center';c.fillStyle=P.lab;c.fillText(mid,PGW/2,fy);}
  pLs(c,0);c.textAlign='left';c.restore();}
var PD_FLOAD=null;
function pdFonts(){pdFam();var fams=[PF.word,PF.bn].map(function(f){return /"([^"]+)"/.exec(f)[1];}),jobs=[];
  try{fams.forEach(function(f){jobs.push(document.fonts.load('700 20px "'+f+'"','অAb'));jobs.push(document.fonts.load('500 20px "'+f+'"','অAb'));});
    ['700 100px "Noorehira"','600 20px "Instrument Sans"','700 20px "Instrument Sans"','700 20px "Bricolage Grotesque"'].forEach(function(f){jobs.push(document.fonts.load(f,'اقرأAb'));});}catch(e){}
  return Promise.race([Promise.all(jobs).catch(function(){}).then(function(){return document.fonts.ready;}),new Promise(function(r){setTimeout(r,3000);})]);}
function pdArt(st){return st.color&&st.theme&&window.__T&&window.__T.artImage?window.__T.artImage(st.theme).promise.catch(function(){return null;}):Promise.resolve(null);}
function pdName(kind,sel,st){return 'GRE-SC-'+(kind==='ws'?'Worksheet':'Quiz-PDF')+'-'+(sel.length===1?'Set'+(sel[0]+1):sel.length===T.length?'All-sets':sel.length+'-sets')+(st.cols===2?'_2col':'')+'_'+(st.mode==='a4'?'a4':'booklet'+(st.fold?'-fold':''))+'_'+(st.color&&st.theme?st.theme.id.replace(/^[a-z]-/,''):'bw')+'.pdf';}
async function buildPdf(kind,sel,st,onProg,aborted){
  await pdFonts();var im=await pdArt(st),L=pdLayout(kind,sel,st),M=PD_MODES[st.mode],land=st.mode==='book'&&st.fold,pages=L.pages.slice(),n0=pages.length;
  if(land)while(pages.length%4){var lp=pages[n0-1];pages.push({items:[],lab:lp.lab,sub:lp.sub,blank:true,grp:lp.grp});}
  L.pages=pages;var N=pages.length,sheets=land?N/2:N;
  var S=sheets<=10?3:sheets<=40?2.4:1.9,pw=land?841.89:M.w,ph=land?595.28:M.h,gap=land?(841.89-2*M.w)/2:0,back=pdBack(L,S,im),imgs=[];
  var cv=document.createElement('canvas');cv.width=Math.round(pw*S);cv.height=Math.round(ph*S);var c=cv.getContext('2d');
  for(var s=0;s<sheets;s++){if(aborted&&aborted()){return null;}
    var order=land?(function(){var kk=Math.floor(s/2),front=s%2===0;return[front?N-1-2*kk:2*kk+1,front?2*kk:N-2-2*kk];})():[s],oxs=land?[gap,gap+M.w]:[0];
    c.setTransform(1,0,0,1,0,0);c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);
    order.forEach(function(pi,j){pdPaint(c,L,pi,S,Math.round(oxs[j]*S),back);});
    imgs.push(jpegBytes(cv,.88));if(onProg)onProg((s+1)/sheets);await new Promise(function(r){setTimeout(r,0);});}
  cv.width=1;back.width=1;return makePdf(imgs,Math.round(pw*S),Math.round(ph*S),pw,ph);}
var PD_OPEN=null;
var PD_CH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m8 10 4 4 4-4"/></svg>';
var PD_RING='<svg viewBox="0 0 46 46" aria-hidden="true"><g class="sp"><circle class="orb" cx="23" cy="23" r="21"/></g><circle class="trk" cx="23" cy="23" r="16"/><circle class="arc" cx="23" cy="23" r="16" transform="rotate(-90 23 23)" stroke-dasharray="100.53" stroke-dashoffset="100.53"/></svg>';
var PD_GEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/></svg>';
var PD_SAVE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6m0 0-2.5-2.5M12 17l2.5-2.5"/></svg>';
var PD_TUNE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>';
function pdfPanel(kind,pre){if(window.IQMPDF&&window.IQMPDF.pickCol){root.hidden=true;document.documentElement.classList.remove('gra-open');NAV=[];window.IQMPDF.pickCol('gsc',[pre==null?0:pre]);window.IQMPDF.open();return;}
  if(PD_OPEN)return;
  var isWs=kind==='ws',st=pdSt(),sel=(pre&&pre.length?pre.slice():[0]).sort(function(a,b){return a-b;});
  var pv=h('canvas',{role:'img','aria-label':'PDF page preview'}),pvw=h('div',{class:'pdf-pv'},pv),info=h('div',{class:'vc-fname'}),pn=h('span',{class:'pdf-pn'});
  var L=null,cur=0,tok=0,raf=0,job=null,busy=false,prev=document.activeElement;
  var kbs=function(b){return b.size>1048576?(b.size/1048576).toFixed(1)+' MB':Math.round(b.size/1024)+' KB';};
  async function draw(){
    var t=++tok;await pdFonts();var im=await pdArt(st);if(t!==tok)return;var M=PD_MODES[st.mode],S=Math.min(2.2,900/M.w*1.1);
    pvw.style.aspectRatio=M.w+'/'+M.h;pvw.style.setProperty('--ar',String(M.w/M.h));pv.width=Math.round(M.w*S);pv.height=Math.round(M.h*S);var c=pv.getContext('2d');
    if(!sel.length){c.fillStyle='#fff';c.fillRect(0,0,pv.width,pv.height);c.fillStyle='#76809F';c.textAlign='center';c.font='600 '+(14*S)+'px '+PF.ui;c.fillText('Choose at least one set',pv.width/2,pv.height/2);pn.textContent='No pages';info.textContent='';L=null;return;}
    L=pdLayout(kind,sel,st);cur=Math.max(0,Math.min(cur,L.pages.length-1));
    pdPaint(c,L,cur,S,0,pdBack(L,S,im));
    pn.textContent='Page '+(cur+1)+' of '+L.pages.length;
    var nsh=st.mode==='book'&&st.fold?Math.ceil(L.pages.length/4)*2:0;
    info.textContent=pdName(kind,sel,st)+' · '+L.pages.length+' pages · '+(nsh?nsh/1+' sheets, A4 landscape':M.name);}
  var stat=h('div',{class:'vc-fname'}),pctEl=h('b',null,'0%'),ring=h('div',{class:'pdf-ring',hidden:true,role:'progressbar','aria-label':'Creating the PDF'},h('span',{html:PD_RING,style:'display:contents'}),pctEl);
  function setPct(p){pctEl.textContent=p+'%';var a=ring.querySelector('.arc');if(a)a.style.strokeDashoffset=String(100.53*(1-p/100));}
  var dl;
  function idle(){stat.classList.remove('ok');stat.textContent=sel.length?'':'Choose at least one set to create a PDF.';ring.hidden=true;if(dl){dl.firstChild.innerHTML=PD_GEN;dl.lastChild.textContent='Generate PDF';if(!busy)dl.disabled=!sel.length;}}
  function changed(){if(job){job.abort=true;job=null;}idle();cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);sync();}
  var sub=h('small'),sumT=h('span',{class:'wsp-t'}),pk=null;
  function pickClose(){if(!pk)return;pk.remove();pk=null;}
  var chips=T.map(function(_,i){return h('button',{class:'qzset',type:'button',style:'--h:'+hue(i),'aria-pressed':String(sel.indexOf(i)>=0),onclick:function(){var k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else{sel.push(i);sel.sort(function(a,b){return a-b;});}cur=0;changed();}},h('i'),'Set '+(i+1));});
  var setBtn=h('button',{class:'wsp-btn',type:'button','aria-haspopup':'dialog',onclick:function(){
    if(pk)return;
    pk=h('div',{class:'wsp-ov',role:'dialog','aria-modal':'true','aria-label':'Choose sets'},h('div',{class:'wsp-scrim',onclick:pickClose}),
      h('div',{class:'wsp-card'},h('div',{class:'wsp-h'},h('b',null,'Choose sets'),h('div',{class:'row'},
        h('button',{class:'qzmini',type:'button',onclick:function(){sel=T.map(function(_,i){return i;});cur=0;changed();}},'All'),
        h('button',{class:'qzmini',type:'button',onclick:function(){sel=[];cur=0;changed();}},'None'))),
        h('div',{class:'qzsets'},chips),h('button',{class:'vc-btn wsp-done',type:'button',onclick:pickClose},'Done')));
    ov.append(pk);}},h('span',{class:'wsp-l'},'Choose sets'),sumT,h('span',{class:'wsp-c','aria-hidden':'true',html:PD_CH}));
  var chooser=h('div',{class:'vc-sec qz wsp'},setBtn);
  var seg=function(opts,get,set){var w=h('div',{class:'vc-seg fmt pdf-seg',role:'group'});opts.forEach(function(o,i){w.append(h('button',{class:'vc-chip',type:'button','aria-pressed':String(get()===o[0]),onclick:function(){set(o[0]);cur=0;changed();}},o[1]));});w.sync=function(){[].forEach.call(w.children,function(b,i){b.setAttribute('aria-pressed',String(get()===opts[i][0]));});};return w;};
  var colSeg2=seg([[1,'Single column'],[2,'Double column']],function(){return st.cols;},function(v){st.cols=v;PD_STORE.set('cols',v);});
  var colSec=h('div',{class:'vc-sec'},h('label',null,'Columns on each page'),colSeg2,h('p',{class:'vc-note'},'Double column puts two questions side by side on every page and fits more on each page.'));
  var fontSec=h('div',{class:'vc-sec'},h('label',null,'Fonts'),h('button',{class:'vc-chip',type:'button',style:'width:100%;justify-content:center',onclick:function(){fxOnSave=function(){cur=0;changed();};fxOpen();}},'Choose fonts'),h('p',{class:'vc-note'},'Same font choices as the Aa button in this folder. The word font and the Bangla font are used in the PDF.'));
  var pnNote=h('p',{class:'vc-note'});
  var pnSeg=seg([['cont','Continuous'],['each','Restart each test']],function(){return st.pn;},function(v){st.pn=v;PD_STORE.set('pn',v);});
  var pnSec=h('div',{class:'vc-sec'},h('label',null,'Page numbers'),pnSeg,pnNote);
  var keySw=h('button',{class:'vc-sw',type:'button',role:'switch','aria-checked':String(st.key),onclick:function(){st.key=!st.key;PD_STORE.set('key',st.key);cur=0;changed();}},h('b',null,'Answer key at the end'),h('i'));
  var detSw=h('button',{class:'vc-sw',type:'button',role:'switch','aria-checked':String(st.det),onclick:function(){if(!st.key)return;st.det=!st.det;PD_STORE.set('det',st.det);cur=0;changed();}},h('b',null,'Answers with their meanings'),h('i'));
  var keyNote=h('p',{class:'vc-note'});
  var bnSw=h('button',{class:'vc-sw',type:'button',role:'switch','aria-checked':String(!!PD_STORE.get('bnopt',false)),onclick:function(){var v=!PD_STORE.get('bnopt',false);PD_STORE.set('bnopt',v);bnSw.setAttribute('aria-checked',String(v));cur=0;changed();}},h('b',null,'Bangla meaning beside the options'),h('i'));
  var bnSec=h('div',{class:'vc-sec'},h('label',null,'Options'),h('div',{class:'vc-sws'},bnSw));
  var keySec=isWs?h('div',{class:'vc-sec'},h('label',null,'Answer key'),h('div',{class:'vc-sws'},keySw,detSw),keyNote):null;
  var modeSeg=seg([['a4','A4 print'],['book','Booklet']],function(){return st.mode;},function(v){st.mode=v;PD_STORE.set('mode',v);});
  var foldSw=h('button',{class:'vc-sw',type:'button',role:'switch','aria-checked':String(st.fold),onclick:function(){st.fold=!st.fold;PD_STORE.set('fold',st.fold);changed();}},h('b',null,'Ready-to-fold sheets (A4 landscape, 2 pages per side, print on both sides)'),h('i'));
  var note=h('p',{class:'vc-note'});
  var TH=pdThemes(),colSeg=seg([[false,'Black & white'],[true,'Colourful']],function(){return st.color;},function(v){if(v&&!TH.length)return;st.color=v;PD_STORE.set('color',v);});
  var thWrap=h('div',{class:'vc-themes',role:'group','aria-label':'Colour theme'}),lock=0,sr=0;
  var centre=function(b,sm){var r=thWrap.getBoundingClientRect(),q2=b.getBoundingClientRect();thWrap.scrollTo({left:Math.max(0,thWrap.scrollLeft+(q2.left+q2.width/2)-(r.left+r.width/2)),behavior:sm?'smooth':'auto'});};
  var pick=function(t){if(t===st.theme)return;st.theme=t;PD_STORE.set('theme',t.id);[].forEach.call(thWrap.children,function(x,i){x.setAttribute('aria-pressed',String(TH[i]===t));});changed();};
  var mid=function(){var r=thWrap.getBoundingClientRect();if(!r.width)return;var m=r.left+r.width/2,best=0,bd=1e9;[].forEach.call(thWrap.children,function(b,i){var q2=b.getBoundingClientRect(),d=Math.abs(q2.left+q2.width/2-m);if(d<bd){bd=d;best=i;}});pick(TH[best]);};
  TH.forEach(function(t){var b=h('button',{class:'vc-th',type:'button','aria-pressed':String(t===st.theme),title:t.name,onclick:function(){lock=Date.now()+650;pick(t);centre(b,true);setTimeout(mid,680);}},h('img',{alt:'',src:window.__T.artImage(t).url,loading:'lazy'}),h('span',null,t.name));thWrap.append(b);});
  thWrap.addEventListener('scroll',function(){if(Date.now()<lock)return;cancelAnimationFrame(sr);sr=requestAnimationFrame(mid);},{passive:true});
  var themeSec=h('div',{class:'vc-sec'},h('label',null,'Colour theme',h('span',{class:'vc-swipe'},'swipe ↔ · middle one is used')),thWrap);
  var colorSec=TH.length?h('div',{class:'vc-sec'},h('label',null,'Colour'),colSeg):null;
  var setP=function(r){r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');};
  var mOut=h('span',{class:'vc-resout'}),mR=h('input',{type:'range',class:'vc-range',min:60,max:180,step:1,'aria-label':'Master font size'});
  mR.addEventListener('input',function(){st.m=+mR.value/100;PD_STORE.set('m',st.m);cur=0;changed();});
  var rows={},sl=function(key,label){var out=h('span',{class:'vc-resout'}),r=h('input',{type:'range',class:'vc-range',step:.5,'aria-label':label});
    var set=function(){var d=PD_DEF[key],v=d*st.m*(st.adj[key]||1);r.min=Math.floor(d*.5*2)/2;r.max=Math.ceil(d*2.4*2)/2;r.value=v;out.textContent=(+v.toFixed(1))+' pt';setP(r);};
    r.addEventListener('input',function(){var d=PD_DEF[key];st.adj[key]=(+r.value)/(d*st.m);PD_STORE.set('adj',st.adj);cur=0;changed();});
    rows[key]=set;return h('div',{class:'vc-sec'},h('div',{class:'vc-reshead'},h('label',null,label),out),r);};
  var sliders=[sl('q','Question size'),sl('o','Option size'),sl('d','Logic & word size')];
  var resetBtn=h('button',{class:'vc-chip',type:'button',onclick:function(){st.m=1;st.adj={};PD_STORE.set('m',1);PD_STORE.set('adj',{});cur=0;changed();}},'Reset all sizes to default');
  var fineBox=h('div',{class:'vc-finebox',hidden:true},sliders,h('div',{style:'margin-top:6px'},resetBtn));
  var fineBtn=h('button',{class:'vc-chip vc-fine',type:'button','aria-expanded':'false','aria-label':'Individual font sizes',title:'Individual font sizes',onclick:function(){var o=fineBox.hidden;fineBox.hidden=!o;fineBtn.setAttribute('aria-expanded',String(o));}},h('span',{html:PD_TUNE,style:'display:inline-flex'}),'Fine-tune');
  function sync(){mR.value=Math.round(st.m*100);mOut.textContent=Math.round(st.m*100)+'%';setP(mR);Object.keys(rows).forEach(function(k){rows[k]();});
    themeSec.hidden=!st.color||!TH.length;foldSw.hidden=st.mode!=='book';pnSec.hidden=sel.length<2;modeSeg.sync();colSeg.sync();colSeg2.sync();pnSeg.sync();
    note.textContent=st.mode==='a4'?'A4 pages, comfortable reading size for printing.':st.fold?'Print double-sided, flip on the short edge, fold in half and staple in the middle. Page count is padded to a multiple of 4.':'A5 pages (half of A4). Use your printer’s own booklet option, or switch on ready-to-fold sheets.';
    pnNote.textContent=st.pn==='each'?'Every test starts on a new page and counts from page 1 (“Page 2 of 5” means the 2nd page of that test).':'One number run through the whole PDF, from page 1 to the last page. Each test still starts on a new page.';
    keySw.setAttribute('aria-checked',String(st.key));detSw.setAttribute('aria-checked',String(st.key&&st.det));detSw.disabled=!st.key;detSw.style.opacity=st.key?'':'.5';
    keyNote.textContent=!st.key?'No answer key will be added.':st.det?'ON: every answer comes with its English and Bangla meaning.':'OFF: answers only, as short as possible.';
    chips.forEach(function(b,i){b.setAttribute('aria-pressed',String(sel.indexOf(i)>=0));});
    sumT.textContent=sel.length?(sel.length===T.length?'All '+T.length:sel.length+' selected · '+rangeTxt(sel)):'None selected';
    sub.textContent='GRE Sentence Completion · '+(sel.length?(sel.length>1?'Sets ':'Set ')+rangeTxt(sel):'nothing chosen');
    if(dl&&!busy)dl.disabled=!sel.length;}
  dl=h('button',{class:'vc-btn',type:'button',onclick:async function(){
    if(!sel.length||busy)return;
    if(job&&job.blob){download(job.blob,job.fn);toast('Saved '+job.fn+' ('+kbs(job.blob)+')');return;}
    busy=true;dl.disabled=true;dl.lastChild.textContent='Generating…';stat.classList.remove('ok');stat.textContent='';setPct(0);ring.hidden=false;
    var j=job={abort:false,blob:null,fn:pdName(kind,sel,st)},ok=false;var T=window.IQJ&&IQJ.add('gsc5-js',j.fn,j);
    try{var b=await buildPdf(kind,sel.slice(),Object.assign({},st,{adj:Object.assign({},st.adj)}),function(p){j.pct=p;if(job===j)setPct(Math.round(p*100));},function(){return j.abort;});if(b&&job===j){j.blob=b;ok=true;}}
    catch(e){console.error(e);toast('Could not create the PDF.');}
    busy=false;
    if(T)T.end(ok);
    if(ok&&!ov.isConnected){var u=URL.createObjectURL(j.blob),a=document.createElement('a');a.href=u;a.download=j.fn;document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},6000);return;}
    if(ok){setPct(100);setTimeout(function(){if(job===j)ring.hidden=true;},450);stat.classList.add('ok');stat.textContent='PDF ready · '+kbs(j.blob);dl.firstChild.innerHTML=PD_SAVE;dl.lastChild.textContent='Save PDF';dl.disabled=false;}
    else{if(job===j)job=null;idle();}}},h('span',{html:PD_GEN,style:'display:inline-flex'}),'Generate PDF');
  var pPrev=h('button',{class:'vc-chip',type:'button',onclick:function(){if(cur>0){cur--;cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);}}},'‹ Prev'),
      pNext=h('button',{class:'vc-chip',type:'button',onclick:function(){if(L&&cur<L.pages.length-1){cur++;cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);}}},'Next ›');
  var panel=h('div',{class:'vc-panel',role:'dialog','aria-modal':'true','aria-label':isWs?'Create worksheet PDF':'Create quiz PDF'},
    h('div',{class:'vc-top'},h('div',null,h('h3',null,isWs?'Create Worksheet PDF':'Create Quiz PDF'),sub),h('button',{class:'vc-x',type:'button','aria-label':'Close',onclick:close,html:svgI('x',18)})),
    h('div',{class:'vc-body'},
      h('div',{class:'vc-stage'},pvw,h('div',{class:'pdf-nav'},pPrev,pn,pNext),info),
      h('div',{class:'vc-ctl'},chooser,pnSec,bnSec,keySec,colSec,fontSec,
        h('div',{class:'vc-sec'},h('label',null,'Print size'),modeSeg),foldSw,note,
        colorSec,themeSec,
        h('div',{class:'vc-sec'},h('div',{class:'vc-reshead'},h('label',null,'Font size'),mOut),h('div',{class:'vc-master'},mR,fineBtn),fineBox),
        h('p',{class:'vc-note'},isWs?'Five options for every question, with space for your name, date and score; the answer key follows the last test.':'Every question with the correct answer marked, the answer with its English and Bangla meaning.'),
        h('div',{class:'pdf-gen'},stat,h('div',{class:'vc-save'},ring,dl)))));
  var ov=h('div',{class:'vc-ov pdf-ov ws-ov gra-pdfov'},h('div',{class:'vc-scrim',onclick:close}),panel);
  function onKey(e){if(e.key==='Escape'){e.stopPropagation();if(pk)pickClose();else close();}}
  var bo=document.body.style.overflow;
  function close(){pickClose();if(job&&!busy)job.abort=true;document.removeEventListener('keydown',onKey,true);cancelAnimationFrame(raf);tok++;ov.remove();document.body.style.overflow=bo;PD_OPEN=null;if(prev&&prev.focus)try{prev.focus({preventScroll:true});}catch(e){}}
  ['touchstart','touchend','touchcancel'].forEach(function(ev){ov.addEventListener(ev,function(e){e.stopPropagation();},{passive:true});});
  document.body.style.overflow='hidden';document.body.append(ov);document.addEventListener('keydown',onKey,true);PD_OPEN=close;
  sync();idle();draw();
  try{var s0=thWrap.children[TH.indexOf(st.theme)];if(s0){lock=Date.now()+500;centre(s0,false);setTimeout(function(){centre(s0,false);},150);}}catch(e){}}
/* ---------- Master certificate ---------- */
function certId(){var a=S.m.award;var hh=7;(String(a&&a.t)+(a&&a.code)).split('').forEach(function(c){hh=(hh*31+c.charCodeAt(0))>>>0;});var d=new Date(a?a.t:Date.now());return 'IQG-'+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+hh.toString(36).toUpperCase().padStart(6,'0').slice(0,6);}
function holder(){try{if(window.IQPROF&&IQPROF.has&&IQPROF.has()&&IQPROF.name)return IQPROF.name();}catch(e){}return S.name||'';}
function drawCert(name,scale){
  var W=1754,H=1240,cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d'),a=S.m.award||{pct:0,n:M_N,right:0,name:'',code:'',t:Date.now()};
  var NAVY='#10234a',GOLD='#b08a3e',gg=c.createLinearGradient(0,0,W,H);gg.addColorStop(0,'#ecd089');gg.addColorStop(.5,'#b08a3e');gg.addColorStop(1,'#d9b45f');
  c.fillStyle='#fbf6e8';c.fillRect(0,0,W,H);
  var bg=c.createRadialGradient(W/2,H/2,100,W/2,H/2,H);bg.addColorStop(0,'rgba(255,255,255,.9)');bg.addColorStop(1,'rgba(214,190,130,.25)');c.fillStyle=bg;c.fillRect(0,0,W,H);
  c.lineWidth=14;c.strokeStyle=NAVY;c.strokeRect(40,40,W-80,H-80);
  c.lineWidth=4;c.strokeStyle=gg;c.strokeRect(64,64,W-128,H-128);c.lineWidth=2;c.strokeStyle=NAVY;c.strokeRect(78,78,W-156,H-156);
  [[78,78,1,1],[W-78,78,-1,1],[78,H-78,1,-1],[W-78,H-78,-1,-1]].forEach(function(p){c.save();c.translate(p[0],p[1]);c.scale(p[2],p[3]);c.fillStyle=gg;c.beginPath();c.moveTo(0,0);c.lineTo(90,0);c.lineTo(0,90);c.closePath();c.fill();c.restore();});
  c.textAlign='center';c.fillStyle=NAVY;c.font='700 30px '+CZF;c.fillText('I Q R A   V O C A B',W/2,170);
  c.fillStyle=GOLD;c.font='600 34px '+CZF;c.fillText('C E R T I F I C A T E   O F   M A S T E R Y',W/2,240);
  c.fillStyle=NAVY;c.font='800 120px '+CZF;c.fillText('MASTER AWARD',W/2,380);
  c.fillStyle=gg;c.font='700 62px '+CZF;c.fillText('of GRE Sentence Completion',W/2,462);
  c.strokeStyle=GOLD;c.lineWidth=3;c.beginPath();c.moveTo(W/2-260,500);c.lineTo(W/2+260,500);c.stroke();
  c.fillStyle='#4a4f63';c.font='italic 500 34px '+SERIFF;c.fillText('This certificate is proudly presented to',W/2,568);
  var nm=name||'Your Name Here',fs=120;c.font=fs+'px '+SCF;while(c.measureText(nm).width>W-420&&fs>50){fs-=6;c.font=fs+'px '+SCF;}
  c.fillStyle=NAVY;c.fillText(nm,W/2,720);
  c.strokeStyle=GOLD;c.lineWidth=2;c.beginPath();c.moveTo(W/2-420,752);c.lineTo(W/2+420,752);c.stroke();
  c.fillStyle='#34384c';c.font='500 34px '+SERIFF;
  var l1='for passing the Master Examination of GRE Sentence Completion',l2='— '+a.n+' questions drawn from all '+T.length+' sets, completed in 1 hour —',l3='with a score of '+a.pct+'%  ·  paper “'+a.name+'”  ·  code '+a.code;
  c.fillText(l1,W/2,830);c.fillText(l2,W/2,880);c.fillStyle=NAVY;c.font='700 36px '+SERIFF;c.fillText(l3,W/2,940);
  /* seal */
  var sx=W/2,sy=1070,sr=84;c.fillStyle=gg;c.beginPath();for(var i=0;i<36;i++){var ang=i*Math.PI/18,rr=i%2?sr-6:sr+6;c.lineTo(sx+rr*Math.cos(ang),sy+rr*Math.sin(ang));}c.closePath();c.fill();
  c.fillStyle=NAVY;c.beginPath();c.arc(sx,sy,sr-18,0,7);c.fill();c.strokeStyle='#ecd089';c.lineWidth=3;c.beginPath();c.arc(sx,sy,sr-26,0,7);c.stroke();
  c.fillStyle='#ecd089';c.font='800 40px '+CZF;c.fillText('IQ',sx,sy+14);c.font='700 13px '+CZF;c.fillText('MASTER',sx,sy+40);
  c.fillStyle='#4a4f63';c.textAlign='left';c.font='500 26px '+SERIFF;
  var d=new Date(a.t),ds=d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  c.fillText('Date of award',190,1040);c.fillStyle=NAVY;c.font='700 34px '+SERIFF;c.fillText(ds,190,1086);
  c.strokeStyle=GOLD;c.lineWidth=2;c.beginPath();c.moveTo(190,1100);c.lineTo(560,1100);c.stroke();
  c.textAlign='right';c.fillStyle='#4a4f63';c.font='500 26px '+SERIFF;c.fillText('Certificate ID',W-190,1040);c.fillStyle=NAVY;c.font='700 32px '+SERIFF;c.fillText(certId(),W-190,1086);
  c.strokeStyle=GOLD;c.beginPath();c.moveTo(W-560,1100);c.lineTo(W-190,1100);c.stroke();
  c.textAlign='center';return cv;}
function certPanel(){
  if(!S.m.award){toast('Pass the master exam to unlock the certificate.');return;}
  sheet('',function(api){
    var inp=h('input',{class:'gra-inp',type:'text',maxlength:'48',placeholder:'Name on the certificate',value:holder(),'aria-label':'Name on the certificate'});
    var pv=h('div',null),cv=null,tm=0;
    async function paint(){await fontsReady();cv=drawCert(inp.value.trim(),1);cv.className='gra-certprev';pv.replaceChildren(cv);}
    inp.addEventListener('input',function(){S.name=inp.value.trim();save();clearTimeout(tm);tm=setTimeout(paint,250);});
    var fn=function(){return 'GRE-Question-Master-Award';};
    api.set(shHead(api,'Master certificate','Master of GRE Sentence Completion'),
      h('div',{class:'gra-pad'},h('p',null,'Enter the name to print on your certificate.'),inp,pv),
      h('div',{class:'iqb-foot'},
        h('button',{class:'iqb-btn',type:'button',onclick:async function(){if(!inp.value.trim()){toast('Enter your name first.');return;}await paint();cv.toBlob(function(b){download(b,fn()+'.png');toast('Saved photo');},'image/png');}},icon('img'),'Save photo'),
        h('button',{class:'iqb-btn primary',type:'button',onclick:async function(){if(!inp.value.trim()){toast('Enter your name first.');return;}await paint();download(makePdf([jpegBytes(cv,.95)],cv.width,cv.height,841.89,595.28),fn()+'.pdf');toast('Saved PDF');}},icon('file'),'Save PDF')));
    paint();});}
/* test hook (read only) */
window.__GSC5={T:T,S:function(){return S;},open:openRoot,park:park,unpark:unpark};
})();

