
/* =====================================================================
   IQ-LIVEMCQ · part B (additive; reads the app through window.__IQAPP and the DOM)
   1. "Live MCQ H.F." tag button, first tag on the lesson card of every word that is in the Live MCQ list
   2. the tag opens the folder list (English + Bangla meaning, star, V-card, reference, examples) and
      "Learn these words in sets" opens the folder itself (sets of 25, shuffled)
   3. the same list from the side menu > Tags (not removable)
   4. a small hand taps the tag twice when a word opens
   5. "More examples" button (typed like Context) + the examples feed every fill-the-gap question
   ===================================================================== */
(function(){'use strict';
if(window.IQLM)return;var LM=window.__LMCQ;if(!LM)return;
var HAND='data:image/png;base64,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';
window.__IQHAND=HAND;
var DATA=[];try{DATA=JSON.parse(document.getElementById('lmcq-data').textContent);}catch(e){}
var EXTRA=[];try{EXTRA=JSON.parse(document.getElementById('lmcq-extra').textContent);}catch(e){}
var App=function(){return window.__IQAPP;};
var SZ=25,NAME='Live MCQ high frequency word list',TAG='Live MCQ H.F.';
var BY_FI={0:'word-smart-1',1:'word-smart-2',2:'barrons-1100',3:'gre-333',4:'iba-q-bank',5:'magoosh-1000'};
var PRI=[0,1,3,5,4];
var nz=function(x){return String(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,'');};
var vow=/[aeiou]/;
function forms(x){var o=[x],l=x.slice(-1),c=x.slice(0,-1);o.push(x+'s',x+'es',x+'ed',x+'d',x+'ing',x+'ly');
 if(l==='e')o.push(c+'ing',c+'ed');if(l==='y')o.push(c+'ies',c+'ied',c+'ily');if(!vow.test(l))o.push(x+l+'ed',x+l+'ing');
 if(/our$/.test(x))o.push(x.slice(0,-3)+'or');if(/or$/.test(x))o.push(x.slice(0,-2)+'our');if(l==='a')o.push(x+'e');return o;}
function h(tag,a){var e=document.createElement(tag);for(var k in(a||{})){var v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}
 for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;if(Array.isArray(c)){c.forEach(function(d){e.append(d.nodeType?d:document.createTextNode(d));});continue;}e.append(c.nodeType?c:document.createTextNode(c));}return e;}

/* ---------- 1 · match the Live MCQ words with the app's own word lists ---------- */
var ENT=[],XENT=[],BYAPP={},ALLMQ=new Set(),LIDX=-1,BUILT=false,BD=[];
try{BD=JSON.parse(document.getElementById('bdata').textContent);}catch(e){}
function match(){
 var F=App().FOLDERS,idx={},bidx={};LIDX=F.indexOf(LM.f);
 [0,1,3,4,5].forEach(function(fi){var f=F[fi];if(!f)return;f.words.forEach(function(w,j){var k=nz(w.w);(idx[k]=idx[k]||[]).push({fi:fi,j:j});});});
 BD.forEach(function(wk){wk.days.forEach(function(d){d.words.forEach(function(w){var k=nz(w.w);if(!bidx[k])bidx[k]=w;});});});
 DATA.forEach(function(d){
  var hit=idx[d.k],bh=bidx[d.k],fm=[d.k];
  if(!hit&&!bh){var fs=forms(d.k);for(var q=0;q<fs.length;q++){if(idx[fs[q]]||bidx[fs[q]]){hit=idx[fs[q]];bh=bidx[fs[q]];fm=[fs[q]];break;}}}
  if(!hit&&!bh)return;
  var refs=(hit||[]).slice().sort(function(a,b){return PRI.indexOf(a.fi)-PRI.indexOf(b.fi);});
  var e={k:d.k,w:d.w,x:d.x,refs:refs,bw:bh||null,names:[]};
  refs.forEach(function(r){var n=F[r.fi].name;if(e.names.indexOf(n)<0)e.names.push(n);});
  if(bh)e.names.push("Barron's 1100");
  ENT.push(e);
  refs.forEach(function(r){BYAPP[nz(F[r.fi].words[r.j].w)]=e;});
  if(bh)BYAPP[nz(bh.w)]=e;
  BYAPP[d.k]=BYAPP[d.k]||e;
  d.x.forEach(function(t){ALLMQ.add(nz(t));});
 });
 /* the Live MCQ words that are in none of the books: they carry their own meaning, Bangla and examples */
 EXTRA.forEach(function(r){var k=nz(r.w);if(BYAPP[k])return;var e={k:k,w:r.w,x:[],refs:[],bw:null,names:['Live MCQ H.F. list'],xr:r};XENT.push(e);BYAPP[k]=e;});
}

/* ---------- 2 · the examples: the word is found inside the sentence and highlighted like every other example ---------- */
function segs(text,word,acc){
 var nzz=acc?function(x){return nz(String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,''));}:nz;
 var fs={},k=nzz(word);forms(k).forEach(function(f){fs[f]=1;});
 var stem=k.slice(0,Math.max(4,k.length-3)),re=acc?/[A-Za-z\u00C0-\u024F][A-Za-z\u00C0-\u024F'\u2019-]*/g:/[A-Za-z][A-Za-z'\u2019-]*/g,m,out=[],last=0,n=0;
 while((m=re.exec(text))){var t=nzz(m[0]);if(fs[t]||(t.length>=4&&t.indexOf(stem)===0)){if(m.index>last)out.push(['t',text.slice(last,m.index)]);out.push(['h',m[0]]);last=m.index+m[0].length;n++;}}
 if(last<text.length)out.push(['t',text.slice(last)]);
 return{s:out,n:n};}
function inject(){
 var F=App().FOLDERS;
 F.forEach(function(f,fi){var ws=fi===LIDX?LM.arr:f.words;if(!ws||f.custom)return;
  ws.forEach(function(w){var e=BYAPP[nz(w.w)];if(!e||!Array.isArray(w.x))return;
   var have=new Set(w.x.map(function(x){return nz(x.s.map(function(g){return g[1];}).join(''));}));
   e.x.forEach(function(t){if(have.has(nz(t)))return;var g=segs(t,w.w);w.x.push({s:g.s,n:g.n,l:0,m:1,t:t});have.add(nz(t));});});});}

/* ---------- 3 · build the Live folder: copies of the reference words, shuffled, sets of 25 ---------- */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function build(){
 if(BUILT)return;BUILT=true;var F=App().FOLDERS,items=ENT.slice();
 var r=rng(520),k;for(k=items.length-1;k>0;k--){var j=Math.floor(r()*(k+1)),t=items[k];items[k]=items[j];items[j]=t;}
 var obj=function(fi,e){if(typeof e!=='number')return e;var T=F[fi].words[e];return{w:T.w.toLowerCase(),d:T.d,b:T.b,x:T.x&&T.x[0]?T.x[0].s.map(function(g){return g[1];}).join(''):''};};
 items.forEach(function(e,i){var c;
  if(e.refs.length){var s=F[e.refs[0].fi].words[e.refs[0].j];c=Object.assign({},s);c.i=i;c.x=(s.x||[]).slice();
   c.ws=e.refs.map(function(r){return[r.fi,r.j];});c.lm={fi:e.refs[0].fi,j:e.refs[0].j};
   var rl=F[e.refs[0].fi].rel&&F[e.refs[0].fi].rel[e.refs[0].j];
   if(rl){LM.f.rel[i]={s:(rl.s||[]).map(function(x){return obj(e.refs[0].fi,x);}),a:(rl.a||[]).map(function(x){return obj(e.refs[0].fi,x);})};}}
  else{var b=e.bw;c={i:i,w:String(b.w).toUpperCase(),p:b.p||'',t:'',d:b.d||'',b:b.b||'',x:[],o:[],ws:[],lm:{fi:2,key:nz(b.w)}};}
  c.livekey=e.k;LM.arr.push(c);});
 /* the added words go after every existing word, shuffled only among themselves, so no earlier set changes */
 var xi=XENT.slice(),r2=rng(94),q;for(q=xi.length-1;q>0;q--){var j2=Math.floor(r2()*(q+1)),t2=xi[q];xi[q]=xi[j2];xi[j2]=t2;}
 xi.forEach(function(e){var r=e.xr,c={i:LM.arr.length,w:r.w,p:r.p,t:r.t,d:r.d,b:r.b,o:[],ws:[],lm:{fi:2,key:e.k,extra:1},livekey:e.k};
  c.x=r.x.map(function(t){var g=segs(t,r.w,true);return{s:g.s,n:g.n,l:0};});e.live=c;LM.arr.push(c);ENT.push(e);});
 LM.f.sets=Math.ceil(LM.arr.length/SZ);}

/* ---------- 4 · the folder list ---------- */
var IC={v:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15m0 0-6-6m6 6 6-6"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 dn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
 sets:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6"/></svg>',
 tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
 more:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
 right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>'};
function segNode(sg){return sg[0]==='t'?sg[1]:sg[0]==='h'?h('mark',null,sg[1]):h('span',{class:'gw'},sg[1],h('span',{class:'g'},sg[2]));}
var LS=null;
function openList(){
 if(LS)return;build();
 try{if(window.IQV64&&IQV64.list({ent:ENT,name:NAME,tag:TAG,learn:learn}))return;}catch(e){}
 var F=App().FOLDERS,Q=window.IQB;
 var ov=h('div',{class:'iqb-ov iqx-ov lm-ov',role:'dialog','aria-modal':'true','aria-label':NAME}),card=h('div',{class:'iqb-card iqx-card full lm-card'});LS=ov;
 var bo=document.body.style.overflow;document.body.style.overflow='hidden';
 function close(){LS=null;ov.remove();document.body.style.overflow=bo;document.removeEventListener('keydown',onk,true);}
 function onk(e){if(e.key==='Escape'){e.stopPropagation();close();}}
 var rows=ENT.slice().sort(function(a,b){return a.w.toLowerCase().localeCompare(b.w.toLowerCase());});
 function rowOf(e){
  var xr=e.xr,src=(!xr&&e.refs.length)?F[e.refs[0].fi].words[e.refs[0].j]:null,bw=xr||e.bw,word=(src?src.w:bw.w).toLowerCase();
  var pr=src?src.p:(bw.p||''),d=src?src.d:(bw.d||''),b=src?src.b:(bw.b||'');
  var xs=src?(src.x||[]).filter(function(x){return !x.m&&!x.c;}):(xr&&e.live?e.live.x:[]);
  var bookId=src?BY_FI[e.refs[0].fi]:'barrons-1100',idx=src?e.refs[0].j:word;
  var snap=src?undefined:{w:word,p:pr,d:d,b:b};
  var ac=h('div',{class:'iqb-ac'});
  ac.append(h('button',{type:'button',class:'iqb-mini','aria-label':'Make V-Card of '+word,title:'V-Card',html:IC.v,onclick:function(ev){ev.stopPropagation();if(!window.VCard)return;
    var w=src||(e.live)||{w:word,p:pr,t:'',d:d,b:b,x:[]};VCard.open(w,{folder:src?F[e.refs[0].fi].name:(xr?NAME:F[0].name),ref:({0:'ws1',1:'ws2',3:'gre333',4:'ibaqbank',5:'magoosh1000'})[src?e.refs[0].fi:0]||'ws1'});}}));
  if(Q&&Q.button)ac.append(Q.button(bookId,idx,snap,true));
  var box=h('div',{class:'lm-xbox lm-keep',hidden:true});
  var xb=h('button',{type:'button',class:'iqb-mini lm-xb','aria-label':'Show examples of '+word,'aria-expanded':'false',title:'Examples',html:IC.dn,onclick:function(ev){ev.stopPropagation();
    var on=box.hidden;box.hidden=!on;xb.setAttribute('aria-expanded',String(on));xb.classList.toggle('on',on);
    if(on&&!box.firstChild){if(xs.length)xs.forEach(function(x){box.append(h('div',{class:'ex'},x.s.map(segNode)));});else box.append(h('div',{class:'lm-nox'},'No example in the reference book for this word.'));}}});
  ac.append(xb);
  return h('div',{class:'iqb-row lm-row'},h('div',{class:'iqb-w'},h('b',null,word),pr?h('i',null,'/ '+pr+' /'):null,h('span',null,d),h('span',{class:'bn'},b)),ac,box,h('div',{class:'lm-ref'},e.names.join(' · ')));}
 var list=h('div',{class:'iqb-list lm-list'},rows.map(rowOf));
 card.append(h('div',{class:'iqb-h lm-h'},h('div',{class:'iqb-hl'},h('div',null,h('b',null,NAME),h('small',null,rows.length+' words · tag '+TAG))),
   h('div',{class:'lm-hr'},h('button',{type:'button',class:'lm-learn',onclick:function(){close();learn();}},h('span',{html:IC.sets,style:'display:inline-flex'}),'Learn these words in sets'),
   h('button',{class:'iqb-x',type:'button','aria-label':'Close',onclick:close,html:IC.x}))),list);
 ov.append(h('div',{class:'iqb-scrim',onclick:close}),card);document.body.append(ov);document.addEventListener('keydown',onk,true);}
function learn(){build();var a=App();try{a.restore({screen:'folder',folder:LIDX});}catch(e){}}

/* ---------- 5 · the tag button on the lesson card ---------- */
function pill(){var b=h('button',{type:'button',class:'pill amber gretag lm-pill','aria-label':TAG+' — open the Live MCQ high frequency word list',title:'Open the Live MCQ high frequency word list'},h('span',{html:IC.tag,style:'display:inline-flex'}),TAG);
 b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();learned=true;openList();});return b;}
function addPill(card,e){
 if(card.querySelector('.lm-pill'))return true;var st=card.querySelector('.head .stack');if(!st)return false;
 var b=pill(),row=st.querySelector(':scope>.gretags,:scope>.gts');
 if(row){row.insertBefore(b,row.firstChild);}
 else{var wrap=h('span',{class:'gretags lm-gts'}),direct=st.querySelector(':scope>.gretag');
  if(direct){direct.before(wrap);wrap.append(b,direct);}else{st.insertBefore(wrap,st.firstChild);wrap.append(b);}}
 schedHand(b);return true;}

/* ---------- 6 · the small tapping hand ---------- */
var learned=false;
function reduce(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}}
function schedHand(b){if(window.IQK52&&IQK52.hand){IQK52.hand(b);return;}if(reduce())return;var n=0,plan=[2000,3000+Math.round(Math.random()*1000)];
 (function next(){if(n>=plan.length)return;setTimeout(function(){if(learned||!b.isConnected)return;
  if(document.hidden||document.querySelector('.lm-ov,.ztgov,.iqx-ov,.lbn-ov,.vc-ov,.vcov'))return next();
  var r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return next();
  var rip=h('i',{class:'iqh-rip'}),hand=h('span',{class:'iqh lmh','aria-hidden':'true',html:'<img src="'+HAND+'" alt="" draggable="false">'});
  var fx=r.width*0.55,fy=r.height*0.55;rip.style.left=fx+'px';rip.style.top=fy+'px';
  hand.style.left=(r.left+scrollX+fx-1)+'px';hand.style.top=(r.top+scrollY+fy-1)+'px';hand.style.setProperty('--hdx','7px');
  b.append(rip);document.body.append(hand);void hand.offsetWidth;rip.classList.add('go');hand.classList.add('go');n++;
  var y0=r.top+scrollY,g=setInterval(function(){if(!b.isConnected||Math.abs(b.getBoundingClientRect().top+scrollY-y0)>3){clearInterval(g);rip.remove();hand.remove();}},60);
  setTimeout(function(){clearInterval(g);rip.remove();hand.remove();next();},2700);},n===0?plan[0]:plan[1]);})();}

/* ---------- 7 · More examples ---------- */
function userEx(word){try{var o=JSON.parse(localStorage.getItem('iqra.cx')||'{}');return(o&&o[String(word).trim().toLowerCase()])||[];}catch(e){return[];}}
function parseUser(t,word){var text=String(t).replace(/\s+/g,' ').trim(),sg=[],last=0,m,n=0,re=/["\u201C\u201D]([^"\u201C\u201D]+)["\u201C\u201D]/g;
 while((m=re.exec(text))){if(m.index>last)sg.push(['t',text.slice(last,m.index)]);sg.push(['h',m[1].trim()]);n++;last=m.index+m[0].length;}
 if(last<text.length)sg.push(['t',text.slice(last)]);if(!n){var g=segs(text,word);return g.n?g.s:[['t',text]];}return sg;}
function typeInto(box,done){
 var fx=window.IQFXR&&window.IQFXR(box,done);if(fx)return fx;
 var live=h('span',{class:'iqx-live'});while(box.firstChild)live.append(box.firstChild);
 var ghost=live.cloneNode(true);ghost.className='iqx-ghost';ghost.setAttribute('aria-hidden','true');box.append(live,ghost);box.classList.add('iqx-typing');
 var tw=document.createTreeWalker(live,NodeFilter.SHOW_TEXT),ns=[],n;while((n=tw.nextNode()))ns.push(n);
 var full=ns.map(function(t){return t.nodeValue;}),all=full.join(''),total=all.length,caret=h('span',{class:'iqx-caret'}),raf=0,fin=false;
 function pend(node,on){var p=node.parentNode;if(p&&p!==live&&(p.tagName==='MARK'||p.classList.contains('g')))p.classList.toggle('iqx-pend',on);}
 ns.forEach(function(t){t.nodeValue='';pend(t,true);});
 function show(c){var left=c,cur=null;for(var i=0;i<ns.length;i++){var s=full[i],k=Math.min(left,s.length);ns[i].nodeValue=s.slice(0,k);if(k>0)pend(ns[i],false);if(k>0)cur=ns[i];left-=k;if(left<=0&&k<s.length)break;}
  if(cur)cur.parentNode.insertBefore(caret,cur.nextSibling);}
 function finish(){if(fin)return;fin=true;cancelAnimationFrame(raf);show(total);caret.remove();ghost.remove();box.classList.remove('iqx-typing');box.removeEventListener('click',finish);if(done)done();}
 if(reduce()||!total){finish();return finish;}
 var T=new Array(total),acc=120;for(var i=0;i<total;i++){var ch=all[i],pv=i?all[i-1]:'',d=8+Math.random()*10;
  if(ch===' '&&/[.!?]/.test(pv))d+=80+Math.random()*60;else if(ch===' '&&/[,;:—]/.test(pv))d+=36+Math.random()*30;else if(ch===' ')d+=Math.random()*8;acc+=d;T[i]=acc;}
 live.append(caret);box.addEventListener('click',finish);
 var t0=performance.now(),c=0;(function step(now){if(fin)return;var el=now-t0;while(c<total&&T[c]<=el)c++;if(c>=total){finish();return;}show(c);raf=requestAnimationFrame(step);})(t0);
 return finish;}
function fitFoot(foot){
 if(!foot||!foot.isConnected)return;var kids=[].slice.call(foot.children).filter(function(c){return c.classList.contains('cxbtn')||c.classList.contains('gre-wsbtn')||c.classList.contains('lb-refbtn');});
 foot.querySelectorAll('.lm-br').forEach(function(x){x.remove();});
 var first=kids.slice(0,3),rest=kids.slice(3);
 foot.classList.remove('lm-wrap');kids.forEach(function(k){k.style.display='';});rest.forEach(function(k){k.style.display='none';});
 var over=function(){return first.some(function(b){return b.scrollWidth>b.clientWidth+1;})||foot.scrollWidth>foot.clientWidth+1;};
 var shrink=function(min){var fs=12.5;foot.style.setProperty('--lb-fs',fs+'px');while(over()&&fs>min){fs-=.5;foot.style.setProperty('--lb-fs',fs+'px');}return !over();};
 foot.classList.remove('short');if(!shrink(10.5)){foot.classList.add('short');shrink(9);}
 if(rest.length){rest.forEach(function(k){k.style.display='';});foot.classList.add('lm-wrap');foot.classList.add('short');rest[0].before(h('span',{class:'lm-br','aria-hidden':'true'}));
  var fs=parseFloat(foot.style.getPropertyValue('--lb-fs'))||9;
  while(first.length>2&&first[2].offsetTop>first[0].offsetTop+4&&fs>7.5){fs-=.5;foot.style.setProperty('--lb-fs',fs+'px');}}}
function addMore(card){
 var foot=card.querySelector('.lb-foot');if(!foot||card.querySelector('.lm-more'))return foot?true:false;
 var add=foot.querySelector('.cxbtn');if(!add)return false;
 var wEl=card.querySelector('.head .word'),word=wEl?wEl.textContent.trim():'';if(!word)return true;
 var e=BYAPP[nz(word)],mq=e?e.x:[],us=userEx(word),bx=window.IQBX?IQBX.ex(word,card,mq.concat(us)):[],b2=window.IQ28?IQ28.more(word,card,mq.concat(us,bx)):[];
 if(!mq.length&&!us.length&&!bx.length&&!b2.length)return true;
 var items=[];mq.forEach(function(t){items.push(segs(t,word).s);});bx.forEach(function(t){items.push(segs(t,word).s);});us.forEach(function(t){items.push(parseUser(t,word));});b2.forEach(function(t){items.push(typeof t==='string'?segs(t,word).s:t);});
 if(window.IQ28&&IQ28.fill)items=IQ28.fill(card,items,segNode,mq.length+bx.length,us.length);
 if(!items.length)return true;
 var panel=h('div',{class:'lm-mx lm-keep',hidden:true}),stop=null;
 var btn=h('button',{type:'button',class:'btn soft cxbtn lm-more','aria-expanded':'false',onclick:function(){
  var open=panel.hidden;if(stop){stop();stop=null;}
  if(!open){panel.hidden=true;btn.setAttribute('aria-expanded','false');btn.classList.remove('on');return;}
  panel.hidden=false;btn.setAttribute('aria-expanded','true');btn.classList.add('on');panel.textContent='';
  var fr=document.createDocumentFragment();items.forEach(function(it){fr.append(h('div',{class:'ex lm-ex iqx-story'},it.map(segNode)));});panel.append(fr);
  /* one smooth expand for the whole list (no typing, no mixed animations) */
  (function(){var an=null,ov=panel.style.overflow;function end(){try{if(an)an.cancel();}catch(e){}panel.style.overflow=ov;an=null;}
   if(reduce()||!panel.animate){return;}
   var hh=panel.scrollHeight+12;panel.style.overflow='hidden';
   an=panel.animate([{maxHeight:'0px',opacity:0},{maxHeight:hh+'px',opacity:1}],{duration:Math.round(Math.min(820,280+hh*0.5)),easing:'cubic-bezier(.45,.05,.2,1)',fill:'both'});an.onfinish=end;stop=end;})();}},
  h('span',{html:IC.more,style:'display:inline-flex'}),h('span',{class:'tx'},'More examples'));
 add.before(btn);foot.after(panel);fitFoot(foot);return true;}
function hideMq(){document.querySelectorAll('article.wcard .ex,.fc-face .ex').forEach(function(x){if(x.__lmc)return;x.__lmc=1;if(x.closest('.lm-keep'))return;
  if(ALLMQ.has(nz(x.textContent)))x.classList.add('lm-hide');});}

/* ---------- 8 · side menu > Tags ---------- */
function tagsRow(){var body=document.querySelector('.ztgov .tgbody');if(!body||body.querySelector('.lm-trow'))return;
 var lab=body.querySelector('.tglab'),lst=body.querySelector('.tglist'),emp=body.querySelector('.tgempty'),inEdit=body.querySelector('.tgchips');
 if(inEdit||(!lst&&!emp))return;
 var row=h('button',{type:'button',class:'tgrow lm-trow',onclick:function(){var x=document.querySelector('.ztgov .tgx');if(x)x.click();setTimeout(openList,60);}},h('b',null,TAG),h('span',{class:'tgn'},String(ENT.length)),h('span',{html:IC.right,style:'display:inline-flex;width:18px;height:18px'}));
 if(lst){lst.insertBefore(row,lst.firstChild);}else{emp.replaceWith(h('div',{class:'tglab'},'1 tag'),h('div',{class:'tglist'},row));}}

/* ---------- 9 · the star / V-card of a Live folder word belong to its reference book ---------- */
function wrapIQV(){var V=window.IQV;if(!V)return false;if(V.__lm)return true;var ws=V.ws;
 V.ws=function(w,fi,mini){try{if(fi===LIDX&&w&&w.lm){var L=w.lm,F=App().FOLDERS;
   if(L.fi!==2&&F[L.fi]&&F[L.fi].words[L.j])return ws.call(this,F[L.fi].words[L.j],L.fi,mini);
   if(L.fi===2&&V.bi)return V.bi({w:String(w.w).toLowerCase(),p:w.p||'',d:w.d||'',b:w.b||''},null,mini);}}catch(e){}
  return ws.apply(this,arguments);};V.__lm=1;return true;}

/* ---------- 10 · folder screen: no Master award for this folder ---------- */
function folderTweaks(){var a=App();if(!a||!a.S)return;var on=a.CUR===LIDX&&LIDX>=0;document.body.classList.toggle('lm-in',on);}

var ra=0;
function scan(){
 folderTweaks();
 document.querySelectorAll('article.wcard.lw,article.wcard.bl').forEach(function(card){
  var wEl=card.querySelector('.head .word');if(!wEl)return;var e=BYAPP[nz(wEl.textContent)];
  if(e&&!card.__lmP){if(addPill(card,e))card.__lmP=1;}
  if(!card.__lmM){var ok=addMore(card);if(ok&&card.querySelector('.lb-foot'))card.__lmM=1;}});
 hideMq();tagsRow();}
function boot(){
 try{match();if(LIDX<0)return;build();inject();wrapIQV();if(!window.IQV){var n=0,t=setInterval(function(){if(wrapIQV()||++n>100)clearInterval(t);},50);}
  var st=document.createElement('style');st.id='lm-home-hide';st.textContent='.folders>.folder[data-k="'+LIDX+'"]{display:none!important}';document.head.append(st);}catch(e){console.warn('livemcq',e);return;}
 new MutationObserver(function(){cancelAnimationFrame(ra);ra=requestAnimationFrame(scan);}).observe(document.body,{childList:true,subtree:true});scan();
 window.IQLM={open:openList,learn:learn,entries:ENT,live:LM.arr};}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
