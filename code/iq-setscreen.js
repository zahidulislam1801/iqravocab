
/* ============================================================================================
   SET SCREEN (window.IQSS) · the review bar's engine, pointed at ONE set.
   It re-uses the homepage review bar's own markup and CSS classes (.mktk.rvtk.rvpm, .rxfx, .rxorb,
   .rxk, .rxm, .rxln, .rxt, .rxw, .rxc, .rxdots, .rxcnt, .rxprog, .rxcv ...), the same token-by-token
   entrance, the same book icons, confetti and sheen, and the same scene/beat vocabulary — but every
   scene is built only from the words of the set you are in. Nothing in the app's data is written.
   ============================================================================================ */
(function(){'use strict';
if(window.IQSS)return;
var A=function(){return window.__IQAPP||null;};
var RED=function(){try{return matchMedia('(prefers-reduced-motion:reduce)').matches;}catch(e){return false;}};
var sleep=function(ms){return new Promise(function(r){setTimeout(r,ms);});};
var rnd=Math.random,pickT=function(a){return a[Math.floor(rnd()*a.length)];};
var lsGet=function(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}};
var lsSet=function(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
var h=function(tag,a){var e=document.createElement(tag);for(var k in(a||{})){var v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}
  for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;if(Array.isArray(c)){c.forEach(function(x){if(x!=null&&x!==false)e.append(x.nodeType?x:document.createTextNode(x));});}else e.append(c.nodeType?c:document.createTextNode(c));}
  return e;};
var hashS=function(s){s=String(s||'');var n=2166136261;for(var i=0;i<s.length;i++){n^=s.charCodeAt(i);n=Math.imul(n,16777619);}return n>>>0;};
var clip=function(t,n){t=String(t||'');return t.length>n?t.slice(0,n-1)+'…':t;};
var pl=function(n,s){return n+' '+s+(n===1?'':'s');};

/* ---------- the review bar's book icons (read from the bar's own script, never duplicated) ---------- */
var ICO=[];
try{ICO=(window.__IQRVICO||[]).slice();}catch(e){}
var icoI=Math.floor(rnd()*Math.max(1,ICO.length));
function icoEl(i){if(!ICO.length)return null;var im=document.createElement('img');im.src=ICO[i%ICO.length];im.alt='';im.decoding='async';im.draggable=false;return im;}

/* ---------- text pieces (same helpers as the review bar) ---------- */
var lc=function(w){return String(w.w||'').toLowerCase();};
var eng=function(w){return clip(String(w.d||'').replace(/\s*;\s*/g,' · '),110);};
var ben=function(w){return clip(String(w.b||'').replace(/\s*;\s*/g,' · '),90);};
var nick=function(){try{var p=lsGet('iqra.profile.v1',null);return p?String(p.nick||(p.name||'').trim().split(/\s+/)[0]||'').trim():'';}catch(e){return '';}};
function relOf(w){var out=[];(w.o||[]).forEach(function(n){if(!/^Related Words:/i.test(n))return;var body=String(n).replace(/^Related Words:\s*/i,'');var re=/([A-Z][A-Za-z'’\-]+(?:\s[A-Z][A-Za-z'’\-]+)?)\s*\[([^\]]{1,60})\]/g,m;while((m=re.exec(body))&&out.length<8){var nm=m[1].trim();if(nm.length>2&&nm.toLowerCase()!==lc(w)&&!out.some(function(x){return x.n.toLowerCase()===nm.toLowerCase();}))out.push({n:nm,b:m[2].trim()});}});return out;}
var trickOf=function(w){var n=(w.o||[]).find(function(x){return /^Memory Trick:/i.test(x);});return n?String(n).replace(/^Memory Trick:\s*/i,'').replace(/\s+/g,' ').trim():'';};
function exOf(w,max){var best=null;(w.x||[]).forEach(function(e){if(!e||!e.s||!e.s.some(function(g){return g[0]==='h';}))return;var t=e.s.map(function(g){return g[1];}).join('');if(t.length<=max&&(!best||t.length<best.t.length))best={t:t,s:e.s};});if(!best)return null;var parts=[],cur='';best.s.forEach(function(g){if(g[0]==='h'){if(cur){parts.push(cur);cur='';}parts.push({m:g[1]});}else cur+=g[1];});if(cur)parts.push(cur);return parts;}
var POSN={v:'verb',verb:'verb',n:'noun',noun:'noun',adj:'adjective',adjective:'adjective',adv:'adverb',adverb:'adverb'};
function posOf(w){var r=[];String(w.t||'').toLowerCase().split(/[^a-z]+/).forEach(function(x){if(POSN[x]&&r.indexOf(POSN[x])<0)r.push(POSN[x]);});return r;}

/* ---------- scene vocabulary (identical shape to the review bar's) ---------- */
var bt=function(cls,parts,x){return Object.assign({cls:cls,parts:[].concat(parts)},x||{});};
var Wd=function(s){return{w:s};},BN=function(s){return{bn:s};},EM=function(s){return{em:s};},PR=function(s){return{pr:s};};
var sid=0;
function sc(kind,k,kicker,beats,x){return Object.assign({id:++sid,kind:kind,k:k==null?null:k,kicker:kicker,beats:beats.filter(Boolean),hue:200,mood:'calm'},x||{});}
var quote=function(w){return Wd(lc(w));};
function meaning(w,kk){var p=posOf(w),b=[];b.push(bt('en',(p.length?[PR(p.join(' / ')+'.')]:[]).concat([eng(w)]),{k:kk||lc(w)+' · english'}));if(w.b)b.push(bt('bn',[BN(ben(w))],{k:lc(w)+' · Bangla'}));return b;}
function extraBeat(w,force){
 var t=trickOf(w),rel=relOf(w),ex=exOf(w,140);
 if(t)return bt('tx',['hook:',clip(t,130)],{k:'memory hook'});
 if(ex&&(force||rnd()<.7))return bt('ex',ex,{k:lc(w)+' · in a sentence'});
 if(rel.length){var p=[];rel.slice(0,2).forEach(function(r,i){if(i)p.push('·');p.push(EM(r.n),BN(r.b.split(/[,،]/)[0]));});return bt('tx',['cousins:'].concat(p),{k:'word family'});}
 if(ex)return bt('ex',ex,{k:lc(w)+' · in a sentence'});
 return null;}
var lastHk=[];
function hookBeat(w,st,idx,n){
 var q=quote(w);
 if(st==='weak')return bt('hk',['this one keeps slipping —',q],{k:'let’s fix it',mood:'alert'});
 if(st==='new'&&rnd()<.5)return bt('hk',['new in this set:',q],{k:'meet it'});
 var v;do{v=Math.floor(rnd()*6);}while(lastHk.indexOf(v)>=0);lastHk=[v].concat(lastHk).slice(0,2);
 if(v===1)return bt('hk',['quick! what does',q,'mean?'],{hold:2600,mood:'think',k:'think fast'});
 if(v===2)return bt('hk',['say it aloud',q,w.p?PR('/'+w.p+'/'):null].filter(Boolean),{k:'say it aloud'});
 if(v===3)return bt('hk',['don’t let',q,'slip away']);
 if(v===4)return bt('hk',['stay sharp',q]);
 if(v===5)return bt('hk',[q,'— number '+(idx+1)+' of '+n]);
 return bt('hk',['remember the word',q]);}

/* ---------- reading the set the learner is in ---------- */
var BD=null;
function bdata(){if(BD)return BD;try{BD=JSON.parse(document.getElementById('bdata').textContent);}catch(e){BD=[];}return BD;}
function ctxOf(hh){
 var a=A();if(!a||!a.S||!hh)return null;
 var h1=hh.querySelector('h1'),title=h1?h1.textContent.trim():'This set',eb=hh.querySelector('.eyebrow'),et=eb?eb.textContent:'';
 var hue=parseFloat(hh.style.getPropertyValue('--h'));if(isNaN(hue))hue=212;
 var num=(hh.querySelector('.ringbox .num')||{}).textContent||'';
 if(a.S.screen==='set'){
  var f=a.FOLDERS&&a.FOLDERS[a.CUR];if(!f||!f.words)return null;
  var m=/Words\s+(\d+)\s+to\s+(\d+)/i.exec(et),ws;
  if(m)ws=f.words.slice(+m[1]-1,+m[2]);else{var s=a.S.set||0;ws=f.words.slice(s*25,s*25+25);}
  if(!ws.length)return null;
  return{key:'f'+a.CUR+':'+a.S.set,title:title,num:num,ws:ws,hue:hue,week:false};}
 if(a.S.screen==='bweek'){
  var bw=a.S.bw,W=bdata().find(function(x){return x.n===bw;})||bdata()[bw-1];if(!W)return null;
  var ws2=[];(W.days||[]).forEach(function(D,di){(D.words||[]).forEach(function(w){ws2.push(Object.assign({},w,{day:di}));});});
  if(!ws2.length)return null;
  return{key:'w'+bw,title:title,num:num,ws:ws2,hue:hue,week:true};}
 return null;}
function recOf(c,w){if(c.week||w.i==null)return null;try{var P=A().P;return P&&P.w?P.w[w.i]||null:null;}catch(e){return null;}}
function boxOf(c,w){var r=recOf(c,w);return r?(r.b|0):0;}
function statusOf(c,w){if(c.week)return 'learning';var r=recOf(c,w);if(!r)return 'new';var b=r.b|0;return b>=3?'secure':b<=1?'weak':'learning';}
function tally(c){var t={n:c.ws.length,started:0,secure:0,weak:[],fresh:[]};c.ws.forEach(function(w,i){var s=statusOf(c,w);if(s!=='new')t.started++;if(s==='secure')t.secure++;if(s==='weak')t.weak.push(i);if(s==='new')t.fresh.push(i);});return t;}

/* ---------- scenes built only from this set ---------- */
function wordScene(c,k){
 var w=c.ws[k],st=statusOf(c,w),n=c.ws.length;
 var tag=st==='new'?'new':st==='weak'?'needs you':st==='secure'?'secure ✓':'learning';
 var kick='word '+(k+1)+' of '+n+' · '+tag;
 var hb=hookBeat(w,st,k,n);hb.k=hb.k||kick;
 var beats=[hb].concat(picBeat(w),meaning(w));
 var ex=extraBeat(w,st==='weak'||st==='new');if(ex)beats.push(ex);
 return sc('word',k,kick,beats,{hue:hashS(w.w)%360,mood:hb.mood||'calm',count:(k+1)+'/'+n});}
function introScene(c){
 var t=tally(c),pos={},n=c.ws.length;c.ws.forEach(function(w){var p=posOf(w)[0];if(p)pos[p]=(pos[p]||0)+1;});
 var top=Object.keys(pos).sort(function(a,b){return pos[b]-pos[a];}).slice(0,2).map(function(p){return pos[p]+' '+p+(pos[p]===1?'':'s');});
 var nm=nick(),hr=new Date().getHours(),part=hr<5?'night':hr<12?'morning':hr<17?'afternoon':hr<21?'evening':'night';
 var bs=[bt('in',['reading',EM(c.title),'…'],{k:'reading your set',mood:'think',hold:1900}),
  bt('in',[pl(n,'word')+' in '+c.title+(top.length?' · '+top.join(' · '):'')+'.'],{k:'what’s inside'})];
 if(!c.week){
  if(t.secure===n)bs.push(bt('sr',['Every word here is secure.','Keep it warm.'],{k:'✦ all secure',mood:'joy',fx:'burst'}));
  else if(!t.started)bs.push(bt('in',['Nothing started yet.','Let’s meet the first words together.'],{k:'fresh set'}));
  else bs.push(bt('in',[EM(String(t.started)),'of '+n+' started · ',EM(String(t.secure)),'secure.'],{k:'where you are'}));}
 bs.push(bt('in',[(part==='night'?'Good night':'Good '+part)+(nm?', '+nm:'')+'.','Watch the words, then tap one to open it.'],{k:'ready when you are'}));
 return sc('greet',null,'reading your set',bs,{hue:c.hue,mood:'think'});}
function insProgress(c){if(c.week)return null;var t=tally(c),n=t.n;if(!t.started)return null;
 return sc('insight',null,'your progress here',[bt('in',[EM(String(t.started)),'of '+n+' started ·',EM(String(t.secure)),'secure. '+(n-t.secure)+' to go.'],{k:'your progress here'}),
  t.secure<n?bt('in',['Every wrong answer teaches you another word.'],{k:'keep going'}):null],{hue:c.hue});}
function insWeak(c){if(c.week)return null;var t=tally(c);var ks=t.weak.length?t.weak:t.fresh;if(!ks.length)return null;
 var ws=ks.slice(0,3).map(function(i){return c.ws[i];}),p=[];ws.forEach(function(w,i){if(i)p.push('·');p.push(EM(lc(w)));});
 return sc('insight',ks[0],t.weak.length?'needs another look':'not met yet',[bt('in',[t.weak.length?'Needs another look:':'You haven’t met:'].concat(p),{k:t.weak.length?'where to focus':'next to meet'}),bt('in',['Tap here to open the first one.'],{k:'tap to open'})],{hue:t.weak.length?350:c.hue,mood:t.weak.length?'alert':'calm'});}
function insMix(c){var pos={};c.ws.forEach(function(w){posOf(w).forEach(function(p){pos[p]=(pos[p]||0)+1;});});var ks=Object.keys(pos).sort(function(a,b){return pos[b]-pos[a];});if(ks.length<2)return null;
 var p=[];ks.slice(0,3).forEach(function(k,i){if(i)p.push('·');p.push(EM(pos[k]+' '+k+(pos[k]===1?'':'s')));});
 return sc('insight',null,'the shape of this set',[bt('in',['This set is built from'].concat(p),{k:'the shape of this set'})],{hue:190});}
function insLong(c){var l=c.ws.slice().sort(function(a,b){return String(b.w).length-String(a.w).length;})[0];if(!l)return null;var k=c.ws.indexOf(l);
 return sc('insight',k,'longest word here',[bt('hk',['the longest word here:',quote(l)],{k:'longest word here'}),bt('in',[String(l.w).length+' letters.','Say it slowly, syllable by syllable.'],{k:lc(l)})],{hue:276});}
function insPair(c){if(c.ws.length<4)return null;var a=pickT(c.ws),b=pickT(c.ws);if(a===b||!a.b||!b.b)return null;
 return sc('insight',c.ws.indexOf(a),'spot the match',[bt('hk',['which means',BN(ben(a).split(/[·]/)[0].trim())+' ?'],{k:'spot the match',mood:'think',hold:2400}),bt('hk',[quote(a),'— not',quote(b)],{k:'got it?',fx:'spark'})],{hue:150});}
function insQuiz(c){var n=c.ws.length;return sc('insight',null,'test yourself',[bt('in',['Ready to test yourself?','All '+n+' words, one set.'],{k:'test yourself',mood:'alert'}),bt('in',['The quiz button is right below.'],{k:'when you’re ready'})],{hue:226});}
function insNext(c){var t=tally(c),k=t.weak.length?t.weak[0]:t.fresh.length?t.fresh[0]:Math.floor(rnd()*c.ws.length),w=c.ws[k];
 return sc('insight',k,'up next',[bt('hk',['up next for you:',quote(w)],{k:'up next · tap to open'}),bt('en',[eng(w)],{k:lc(w)+' · english'})],{hue:hashS(w.w)%360});}
function sGold(c){var t=tally(c),ks=t.weak.length?t.weak:t.fresh.length?t.fresh:c.ws.map(function(_,i){return i;}),k=pickT(ks),w=c.ws[k];
 return sc('sur',k,'✦ golden word',[bt('sr',['✦ I picked a golden word from this set.'],{k:'✦ surprise',mood:'alert',fx:'spark',hold:2500}),bt('hk',[quote(w)],{k:'a gift for you ✦',fs:24,fx:'burst'})].concat(picBeat(w),meaning(w)),{hue:44,mood:'alert',count:(k+1)+'/'+c.ws.length});}
var INS=[insProgress,insWeak,insMix,insLong,insPair,insNext,insQuiz];
function insight(c){for(var k=0;k<INS.length;k++){var f=INS[(c.insI+k)%INS.length],s=null;try{s=f(c);}catch(e){}if(s){c.insI=(c.insI+k+1)%INS.length;return s;}}return null;}

/* ---------- picture beat: the word's own picture shows once, right after the word (nothing shown if the word has no picture) ---------- */
var PQ={};
function picFor(word){
 var P=window.IqraPics;word=String(word||'').toLowerCase();
 if(!word||!P||!P.lookup||!window.IqraMedia)return Promise.resolve(null);
 try{if(P.cfg&&P.cfg.on===false)return Promise.resolve(null);}catch(e){}
 if(PQ[word]!==undefined)return Promise.resolve(PQ[word]);
 return Promise.race([P.lookup(word,'').then(function(it){var ok=it&&String(it.w||'').toLowerCase()===word;return ok?(window.IqraV2?window.IqraV2(it):Promise.resolve(it)).then(function(x){PQ[word]=x||it;return PQ[word];}):(PQ[word]=null);},function(){return null;}),sleep(2500).then(function(){return null;})]);}
function picBeat(w){return bt('pic',[],{pic:lc(w),k:lc(w)+' · picture',hold:2800});}
var PTR={};
function compose(c){
 var out=[],n=c.ws.length;
 if(!c.introDone){c.introDone=true;if(!INTRO[c.key]){INTRO[c.key]=1;out.push(introScene(c));}}
 var start=PTR[c.key];
 if(start==null){var t=tally(c);start=t.weak.length?t.weak[0]:t.fresh.length?t.fresh[0]:0;}
 start=start%n;var cnt=Math.min(n,8);
 for(var j=0;j<cnt;j++){out.push(wordScene(c,(start+j)%n));if(j%3===2){var s=insight(c);if(s)out.push(s);}}
 PTR[c.key]=(start+cnt)%n;
 if(rnd()<.32)out.splice(Math.max(1,Math.floor(rnd()*out.length)),0,sGold(c));
 return out;}
var INTRO={};

/* ---------- drawing (the review bar's own routine: one span per token, each word letter by letter) ---------- */
function toks(parts){
 var f=document.createDocumentFragment(),i=0;
 var mk=function(cls,txt){var e=h('span',{class:cls},txt);e.style.setProperty('--i',i++);return e;};
 parts.forEach(function(p,pi){
  var nx;if(p==null||p==='')return;
  if(typeof p==='string'){p.split(/(\s+)/).forEach(function(s){if(!s)return;if(/^\s+$/.test(s))f.append(' ');else f.append(mk('rxt',s));});}
  else if(p.w!=null){var wd=h('span',{class:'rxw'}),L=Array.from(p.w);wd.style.setProperty('--n',L.length);var q1=mk('rxq','❝');f.append(q1);L.forEach(function(ch,j){var c=h('span',{class:'rxc'},ch===' '?' ':ch);c.style.setProperty('--j',j);wd.append(c);});f.append(wd);i+=2;var q2=mk('rxq','❞');f.append(q2);}
  else if(p.m!=null){var e=h('b',{class:'rxt rxmk'},p.m);e.style.setProperty('--i',i++);f.append(e);}
  else if(p.em!=null){String(p.em).split(/(\s+)/).forEach(function(s){if(!s)return;if(/^\s+$/.test(s))f.append(' ');else f.append(mk('rxt rxem',s));});}
  else if(p.bn!=null){String(p.bn).split(/(\s+)/).forEach(function(s){if(!s)return;if(/^\s+$/.test(s))f.append(' ');else f.append(mk('rxt rxbnw',s));});}
  else if(p.pr!=null){f.append(mk('rxt rxpr',p.pr));}
  nx=parts[pi+1];if(nx!=null&&nx!==''&&!(typeof nx==='string'&&/^[\s.,;:!?)’”]/.test(nx))&&!(typeof p==='string'&&/\s$/.test(p)))f.append(' ');});
 return f;}
function fit(line,main,mx){var f=mx;line.style.setProperty('--fs',f+'px');var lim=main.clientHeight+1,g=0;while(f>10.5&&line.offsetHeight>lim&&g++<40){f-=.5;line.style.setProperty('--fs',f+'px');}}

function alive(c){return c.alive&&c.box&&c.box.isConnected;}
function setKicker(c,t){var k=c.k;t=String(t||'');if(k.dataset.t===t)return;k.dataset.t=t;Array.from(k.children).forEach(function(o){o.classList.add('out');setTimeout(function(){o.remove();},240);});k.append(h('b',null,h('i',{class:'rxd'}),t));}
function setHue(c,hu){hu=((Math.round(hu)%360)+360)%360;c.box.style.setProperty('--rvh',hu);c.box.style.setProperty('--h',hu);}
function setMood(c,m){c.box.dataset.mood=m||'calm';}
function pulse(c){var o=c.orb;o.classList.remove('pulse');void o.offsetWidth;o.classList.add('pulse');}
function sheen(c){if(RED())return;var s=c.sh;s.classList.remove('go');void s.offsetWidth;s.classList.add('go');}
function setDots(c,n,at){var d=c.dots;if(d.children.length!==n){d.replaceChildren.apply(d,Array.from({length:n},function(){return h('i');}));}Array.from(d.children).forEach(function(e,i){e.classList.toggle('on',i===at);});d.style.display=n>1?'flex':'none';}
function setCount(c,txt){var e=c.cnt;if(txt==null||txt===''){e.hidden=true;return;}var ch=e.textContent!==String(txt);e.hidden=false;e.textContent=String(txt);if(ch&&!RED()){e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');}}
function prog1(c,ms){var p=c.pg;p.classList.remove('go');void p.offsetWidth;p.style.setProperty('--dur',ms+'ms');p.classList.add('go');}
function icoNext(c){if(!ICO.length)return;icoI=(icoI+1)%ICO.length;var o=c.orb;if(o&&o.isConnected)o.replaceChildren(icoEl(icoI));}
var fxRaf=0;
function burst(c,kind){
 if(RED()||!alive(c)||!c.cv)return;
 var cv=c.cv,dpr=Math.min(2,window.devicePixelRatio||1),W=c.box.clientWidth,H=c.box.clientHeight;if(!W||!H)return;cv.width=W*dpr;cv.height=H*dpr;
 var g=cv.getContext('2d');g.scale(dpr,dpr);cancelAnimationFrame(fxRaf);
 var hu=+c.box.style.getPropertyValue('--rvh')||44,big=kind==='burst',n=big?60:24,ox=big?W*.5:34,oy=H*.5,P=[];
 for(var i=0;i<n;i++){var a=rnd()*Math.PI*2,v=(big?2.2:1.4)+rnd()*(big?4.2:2.2);P.push({x:ox,y:oy,vx:Math.cos(a)*v*(big?1.5:1),vy:Math.sin(a)*v-(big?1.2:.4),r:1.6+rnd()*2.6,rot:rnd()*6,vr:(rnd()-.5)*.4,c:i%3?'hsl('+((hu+rnd()*70-20+360)%360)+' 90% 62%)':'hsl(44 96% 60%)',sq:rnd()<.55,life:0});}
 var t0=performance.now();
 var step=function(t){var dt=t-t0;g.clearRect(0,0,W,H);var live=0;P.forEach(function(p){p.life=dt/1250;if(p.life>=1)return;live++;p.x+=p.vx;p.y+=p.vy;p.vy+=.09;p.vx*=.985;p.rot+=p.vr;g.save();g.globalAlpha=Math.max(0,1-p.life*p.life);g.translate(p.x,p.y);g.rotate(p.rot);g.fillStyle=p.c;if(p.sq)g.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2);else{g.beginPath();g.arc(0,0,p.r*.8,0,6.3);g.fill();}g.restore();});if(live&&dt<1400)fxRaf=requestAnimationFrame(step);else g.clearRect(0,0,W,H);};
 fxRaf=requestAnimationFrame(step);}

/* the set screen plays only while its own page is the one on show; on any other page, or under any open panel, it stays paused */
function modalOpen(){if(document.body.classList.contains('vfl-on'))return true;var d=document.querySelectorAll('[aria-modal="true"]');for(var i=0;i<d.length;i++){if(d[i].getClientRects().length)return true;}return false;}
function pageOn(c){
 if(!alive(c)||document.hidden||!c.vis)return false;
 var a=A();if(!a||!a.S)return false;
 var k=a.S.screen==='set'?'f'+a.CUR+':'+a.S.set:a.S.screen==='bweek'?'w'+a.S.bw:null;
 if(k!==c.cx.key)return false;
 return !modalOpen();}
function gate(c){var on=pageOn(c);if(c.on!==on){c.on=on;c.box.classList.toggle('idle',!on);}return on;}
async function ready(c){while(alive(c)&&(document.hidden||!gate(c)))await sleep(250);}
async function waitHold(c,ms){
 var held=0;
 while(held<ms&&alive(c)&&!c.skip){await sleep(120);if(!alive(c))return;c.box.classList.toggle('paused',!!(c.press||document.hidden||!c.on));
  if(!document.hidden&&!c.press&&gate(c))held+=120;}}
/* sharp picture: fetch the larger tier; if it cannot be had, show the small one 25% smaller */
function sharpen(im,it){
 var IM=window.IqraMedia,u=[];try{if(it.td)u=[].concat(IM.urls(it,'td'));}catch(e){}
 /* version 2 pictures have no 400px copy (td is empty): use the 800px one */
 try{if(it.m)u=u.concat(IM.urls(it,'m'));}catch(e){}
 function small(){var x=im.closest('.rxpic');if(x)x.classList.add('rxlo');else im._lo=1;}
 (function next(i){if(i>=u.length)return small();var t=new Image();
  t.onload=function(){im._rank=3;im.src=u[i];im.style.filter='';};t.onerror=function(){next(i+1);};t.src=u[i];})(0);}
async function showBeat(c,s,b,bi){
 var box=c.box,main=c.m,old=c.line;
 var pim=null,pit=null,stg=null;
 if(b.pic){pit=await picFor(b.pic);if(!pit||!alive(c))return;
  pim=document.createElement('img');pim.alt='';pim.decoding='async';pim.draggable=false;
  stg=h('div',{class:'rxpst','aria-hidden':'true'});stg.append(pim);box.append(stg);
  try{await Promise.race([window.IqraMedia.show(pim,pit),sleep(3500)]);}catch(e){}
  if(!alive(c)||!pim.getAttribute('src')){stg.remove();return;}
   sharpen(pim,pit);}
 if(old&&old.isConnected){old.classList.remove('settled');old.classList.add('out');await sleep(RED()?100:360);old.remove();}
 if(!alive(c))return;
 setKicker(c,b.k||s.kicker);
 setMood(c,b.mood||s.mood);
 var line;
 if(pim){var pw=h('span',{class:'rxpw'});pw.append(pim);line=h('div',{class:'rxln rxpic'+(pim._lo?' rxlo':'')},pw);main.append(line);c.line=line;if(stg)stg.remove();}
 else{line=h('div',{class:'rxln '+(b.cls||'')});line.append(toks(b.parts));main.append(line);c.line=line;
 fit(line,main,b.fs||(b.cls==='hk'?22:b.cls==='sr'?20:17));}
 setDots(c,s.beats.length,bi);
 var nt=line.querySelectorAll('.rxt').length,hasW=!!line.querySelector('.rxw');
 var enter=Math.min(1900,780+nt*34+(hasW?520:0));
 setTimeout(function(){if(c.line===line)line.classList.add('settled');},enter+60);
 var txt=line.textContent.length;
 var hold=b.hold||Math.min(6600,Math.max(2400,1500+txt*38));
 prog1(c,hold+enter*.4);
 box.setAttribute('aria-label','Set screen: '+clip(line.textContent,90)+'. Tap to open the word');
 if(b.fx)setTimeout(function(){burst(c,b.fx);},420);
 await waitHold(c,hold);}
async function playScene(c,s){
 if(!alive(c))return;
 c.scene=s;c.cur=s.k;
 setHue(c,s.hue);setMood(c,'think');pulse(c);icoNext(c);sheen(c);
 setCount(c,s.count);
 await sleep(RED()?0:260);
 for(var pj=s.beats.length-1;pj>=0;pj--){if(s.beats[pj].pic&&!(await picFor(s.beats[pj].pic)))s.beats.splice(pj,1);}
 for(var i=0;i<s.beats.length;i++){await ready(c);if(!alive(c))break;await showBeat(c,s,s.beats[i],i);if(c.skip){c.skip=false;break;}}
}
async function run(c){
 while(alive(c)){
  try{await ready(c);var round=compose(c.cx);for(var i=0;i<round.length;i++){if(!alive(c))return;await ready(c);await playScene(c,round[i]);}}
  catch(e){await sleep(800);}
 }}

/* ---------- building the screen, the line, the text-size control ---------- */
var FSK='iq.ss.fs',FSV=[.8,.9,1,1.12,1.25,1.4];
function fsIdx(){var v=lsGet(FSK,2);v=+v;return v>=0&&v<FSV.length?v:2;}
function applyFs(hh,i){hh.style.setProperty('--iqss-fs',String(FSV[i]));}
function openFor(c,k){
 var main=c.hh.closest('main')||document;
 if(c.cx.week){var d=main.querySelectorAll('.btl .bdc');var w=k!=null&&c.cx.ws[k];var di=w&&w.day!=null?w.day:0;if(d[di])d[di].click();return;}
 var ch=main.querySelectorAll('.chips .chip');if(!ch.length)return;
 if(k==null){var t=tally(c.cx);k=t.weak.length?t.weak[0]:t.fresh.length?t.fresh[0]:0;}
 if(ch[k])ch[k].click();}
function mount(hh,cx){
 var box=h('div',{class:'mktk rvtk rvpm iqss-scr',role:'button',tabindex:'0','aria-label':'Set screen. Tap to open the word','data-mood':'calm'});
 var fx=h('div',{class:'rxfx','aria-hidden':'true'},h('i',{class:'rxa1'}),h('i',{class:'rxa2'}),h('i',{class:'rxsh'}));
 var orb=h('div',{class:'rxorb rxico','aria-hidden':'true'},ICO.length?icoEl(icoI):[h('i',{class:'rxo1'}),h('i',{class:'rxo2'}),h('i',{class:'rxo3'})]);
 var k=h('div',{class:'rxk'}),m=h('div',{class:'rxm'}),cnt=h('div',{class:'rxcnt',hidden:true}),dots=h('div',{class:'rxdots'});
 var row=h('div',{class:'rxrow'},orb,h('div',{class:'rxcol'},k,m),h('div',{class:'rxside'},cnt,dots));
 var pg=h('div',{class:'rxprog','aria-hidden':'true'},h('i')),cv=h('canvas',{class:'rxcv','aria-hidden':'true'});
 box.append(fx,row,pg,cv);
 box.style.setProperty('--rvh',cx.hue);box.style.setProperty('--h',cx.hue);
 var c={alive:true,hh:hh,cx:cx,box:box,fx:fx,sh:fx.querySelector('.rxsh'),orb:orb,k:k,m:m,cnt:cnt,dots:dots,pg:pg.firstChild,cv:cv,line:null,scene:null,cur:null,press:false,skip:false};
 cx.insI=Math.floor(rnd()*INS.length);cx.introDone=false;
 /* tap opens the word on the screen · long press pauses · a swipe skips to the next scene */
 var sx=0,sy=0,moved=false,pt=0,held=false,pid=-1;
 box.addEventListener('pointerdown',function(e){c.press=true;pt=Date.now();held=false;moved=false;sx=e.clientX;sy=e.clientY;pid=e.pointerId;});
 box.addEventListener('pointermove',function(e){if(!c.press||e.pointerId!==pid)return;if(Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10)moved=true;});
 var up=function(e){if(!c.press)return;if(Date.now()-pt>480)held=true;if(e&&e.type==='pointerup'&&Math.abs(e.clientX-sx)>42&&Math.abs(e.clientY-sy)<36){c.skip=true;moved=true;}c.press=false;setTimeout(function(){held=false;},0);};
 ['pointerup','pointerleave','pointercancel'].forEach(function(ev){box.addEventListener(ev,up);});
 var open=function(){if(held||moved){moved=false;return;}openFor(c,c.cur);};
 box.addEventListener('click',open);
 box.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openFor(c,c.cur);}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){c.skip=true;}});

 c.vis=!window.IntersectionObserver;c.on=false;box.classList.add('idle');
 if(window.IntersectionObserver){try{var io=new IntersectionObserver(function(es){c.vis=es[es.length-1].isIntersecting;},{threshold:.05});io.observe(box);c.io=io;}catch(e){c.vis=true;}}
 hh.classList.add('iqss');hh.prepend(box);

 /* the circle becomes a line, one segment per word, below the buttons */
 var segs=Array.from(hh.querySelectorAll('.ringbox path.seg')).map(function(p){var m2=/\bb(\d)\b/.exec(p.getAttribute('class')||'');return m2?+m2[1]:0;});
 if(segs.length!==cx.ws.length)segs=cx.ws.map(function(w){return boxOf(cx,w);});
 var secure=segs.filter(function(b){return b>=3;}).length;
 var track=h('div',{class:'iqss-track',role:'progressbar','aria-label':'Words secure in '+cx.title,'aria-valuemin':'0','aria-valuemax':String(segs.length),'aria-valuenow':String(secure)},segs.map(function(b,i){var e=h('i',{class:'b'+b});e.style.setProperty('--k',i);return e;}));
 var fi=fsIdx();
 var dec=h('button',{type:'button','aria-label':'Smaller button text',title:'Smaller button text'},h('b',null,'A'),h('small',null,'−'));
 var inc=h('button',{type:'button','aria-label':'Larger button text',title:'Larger button text'},h('b',null,'A'),h('small',null,'+'));
 var sync=function(){dec.disabled=fi<=0;inc.disabled=fi>=FSV.length-1;applyFs(hh,fi);};
 dec.addEventListener('click',function(){if(fi>0){fi--;lsSet(FSK,fi);sync();}});
 inc.addEventListener('click',function(){if(fi<FSV.length-1){fi++;lsSet(FSK,fi);sync();}});
 var line=h('div',{class:'iqss-line'},cx.num?h('span',{class:'iqss-num'},cx.num):null,track,cx.week?null:h('span',{class:'iqss-cap'},secure+' / '+segs.length+' secure'),h('div',{class:'iqss-fs',role:'group','aria-label':'Button text size'},dec,inc));
 applyFs(hh,0);

 return c;}

var CURM=null;
function sync(){
 var hh=document.querySelector('#app main .hub-head');
 if(!hh){if(CURM){CURM.alive=false;CURM=null;}return;}
 if(hh.classList.contains('iqss'))return;
 var cx=null;try{cx=ctxOf(hh);}catch(e){}
 if(!cx)return;
 if(CURM)CURM.alive=false;
 var c=mount(hh,cx);CURM=c;
 requestAnimationFrame(function(){requestAnimationFrame(function(){run(c);});});}
var raf=0;
function sched(muts){
 if(muts){var ours=true;for(var i=0;i<muts.length;i++){var t=muts[i].target;if(!(t&&t.closest&&t.closest('.iqss-scr,.iqss-line'))){ours=false;break;}}if(ours)return;}
 if(raf)return;raf=requestAnimationFrame(function(){raf=0;try{sync();}catch(e){}});}
function start(){
 var root=document.getElementById('app')||document.body;
 new MutationObserver(sched).observe(root,{childList:true,subtree:true});
 sched();}
window.IQSS={sync:sync};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
