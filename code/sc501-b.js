
/* IQ-SC501 part B (additive): 501 Sentence Completion — practice folder, word list, "501 SCQ" tag, sidebar row, tapping hand */
(function(){'use strict';
if(window.IQSC)return;var SC=window.__SC501;if(!SC)return;
var DATA;try{DATA=JSON.parse(document.getElementById('sc501-data').textContent).q;}catch(e){return;}
var App=function(){return window.__IQAPP;};
var NAME='501 Sentence Completion',LIST='501 Sentence Completion Questions',TAG='501 SCQ',KEY='iq.sc501.v1',SZ=25;
var BY_FI={0:'word-smart-1',1:'word-smart-2',3:'gre-333',4:'iba-q-bank',5:'magoosh-1000'},PRI=[0,1,3,5,4];
var nz=function(x){return String(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,'');};
var sig=function(x){return String(x||'').toLowerCase().replace(/[^a-z0-9]/g,'');};
function h(tag,a){var e=document.createElement(tag);for(var k in(a||{})){var v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}
 for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;if(Array.isArray(c)){c.forEach(function(d){e.append(d.nodeType?d:document.createTextNode(d));});continue;}e.append(c.nodeType?c:document.createTextNode(c));}return e;}
var svg=function(p,w){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||2.2)+'" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';};
var IC={v:svg('<path d="M12 4v15m0 0-6-6m6 6 6-6"/>'),x:svg('<path d="M6 6l12 12M18 6 6 18"/>',2.4),dn:svg('<path d="m6 9 6 6 6-6"/>',2.4),sets:svg('<rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6"/>'),
 tag:svg('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/>',2.4),right:svg('<path d="m9 6 6 6-6 6"/>'),
 check:svg('<path d="M20 6 9 17l-5-5"/>',2.6),left:svg('<path d="M19 12H5M12 19l-7-7 7-7"/>')};
var LET='abcde';
/* ---------- state (own key; bookmarks use the app's own favourites system) ---------- */
var S;try{S=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){}S=S||{};S.q=S.q||{};S.pos=S.pos||{};S.of=S.of||0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
/* ---------- 1 · entries and root matching against the app's own lesson cards ---------- */
var E=DATA.map(function(q,i){return{i:i,ch:q.c,n:q.n,q:q.q,o:q.o,a:q.a,w:q.w,key:nz(q.w),rk:nz(q.r),root:q.r,st:q.st,de:q.de,db:q.db,fs:q.fs,bs:q.bs,p:q.p,src:null,bw:null,names:[]};});
var ROOTS={},KEYS=new Set(),BD=[],BUILT=false,SCIDX=-1;
try{BD=JSON.parse(document.getElementById('bdata').textContent);}catch(e){}
function match(){var F=App().FOLDERS,idx={},bidx={};SCIDX=F.indexOf(SC.f);
 [0,1,3,4,5].forEach(function(fi){var f=F[fi];if(!f||!f.words)return;f.words.forEach(function(w,j){var k=nz(w.w);(idx[k]=idx[k]||[]).push({fi:fi,j:j});});});
 BD.forEach(function(wk){wk.days.forEach(function(d){d.words.forEach(function(w){var k=nz(w.w);if(!bidx[k])bidx[k]=w;});});});
 E.forEach(function(e){KEYS.add(e.key);KEYS.add(e.rk);var r=ROOTS[e.rk];
  if(!r){var refs=(idx[e.rk]||[]).slice().sort(function(a,b){return PRI.indexOf(a.fi)-PRI.indexOf(b.fi);}),bw=bidx[e.rk]||null,names=[];
   refs.forEach(function(x){var n=F[x.fi].name;if(names.indexOf(n)<0)names.push(n);});if(bw)names.push("Barron's 1100");
   r=ROOTS[e.rk]={k:e.rk,refs:refs,bw:bw,names:names,src:refs.length?F[refs[0].fi].words[refs[0].j]:null,members:[]};}
  r.members.push(e);e.R=r;e.names=r.names;e.has=!!(r.refs.length||r.bw);});}
function rootWord(e){var r=e.R;return r.src?String(r.src.w).toLowerCase():r.bw?String(r.bw.w).toLowerCase():e.root.toLowerCase();}
function segs(text,word){var fs={},k=nz(word);fs[k]=1;[k+'s',k+'es',k+'ed',k+'d',k+'ing',k+'ly'].forEach(function(f){fs[f]=1;});
 var stem=k.slice(0,Math.max(4,k.length-3)),re=/[A-Za-z][A-Za-z'\u2019-]*/g,m,out=[],last=0;
 while((m=re.exec(text))){var t=nz(m[0]);if(fs[t]||(t.length>=4&&t.indexOf(stem)===0)){if(m.index>last)out.push(['t',text.slice(last,m.index)]);out.push(['h',m[0]]);last=m.index+m[0].length;}}
 if(last<text.length)out.push(['t',text.slice(last)]);return out;}
function exSegs(e){/* the answer form is highlighted exactly as it stands in the sentence */
 var t=e.fs,i=t.toLowerCase().indexOf(e.w.toLowerCase());if(i>=0)return[['t',t.slice(0,i)],['h',t.slice(i,i+e.w.length)],['t',t.slice(i+e.w.length)]];return segs(t,e.w);}
function segNode(sg){return sg[0]==='t'?sg[1]:h('mark',null,sg[1]);}
/* ---------- 2 · the folder for the existing learning / revision / quiz / certificate engines: one card per question, chapter order ---------- */
function build(){if(BUILT)return;BUILT=true;var F=App().FOLDERS;
 E.forEach(function(e,i){var r=e.R,c;
  if(r.src){c=Object.assign({},r.src);c.x=(r.src.x||[]).slice();c.ws=r.refs.map(function(x){return[x.fi,x.j];});c.sc={fi:r.refs[0].fi,j:r.refs[0].j};}
  else if(r.bw){var b=r.bw;c={w:String(b.w).toUpperCase(),p:b.p||'',t:'',d:b.d||'',b:b.b||'',x:[],o:[],ws:[],sc:{fi:2,key:e.rk}};}
  else{c={w:e.w.toUpperCase(),p:'',t:e.p?({adjective:'adj',noun:'n',verb:'v',adverb:'adv'})[e.p]:'',d:e.de.replace(/^[^(]*\([^)]*\)\s*means\s*/i,'').replace(/\.$/,''),b:e.db,x:[],o:[],ws:[],sc:{fi:2,key:e.rk,own:1}};
   c.x=[{s:exSegs(e).map(function(g){return g;}),n:1,l:0}];}
  c.i=i;e.card=c;SC.arr.push(c);});
 SC.f.sets=Math.ceil(SC.arr.length/SZ);}
function wrapIQV(){var V=window.IQV;if(!V)return false;if(V.__sc)return true;var ws=V.ws;
 V.ws=function(w,fi,mini){try{if(fi===SCIDX&&w&&w.sc){var L=w.sc,F=App().FOLDERS;
   if(L.fi!==2&&F[L.fi]&&F[L.fi].words[L.j])return ws.call(this,F[L.fi].words[L.j],L.fi,mini);
   if(V.bi)return V.bi({w:String(w.w).toLowerCase(),p:w.p||'',d:w.d||'',b:w.b||''},null,mini);}}catch(e){}
  return ws.apply(this,arguments);};V.__sc=1;return true;}
/* ---------- 3 · lesson-card detail (root word) ---------- */
function seg2(g){return g[0]==='h'?h('mark',null,g[1]):g[1];}
function rootCard(e){var r=e.R,s=r.src||r.bw,w=rootWord(e),TY={n:'noun',v:'verb',adj:'adjective',adv:'adverb'},typ=s&&s.t?(TY[s.t]||s.t):(e.p||'word');
 var xs=(r.src&&r.src.x||[]).filter(function(x){return x&&x.s&&!x.m&&!x.c;}).slice(0,2);
 var ex=xs.length?xs.map(function(x){return h('div',{class:'ex'},x.s.map(seg2));}):(s?[]:[h('div',{class:'ex'},exSegs(e).map(segNode))]);
 return h('article',{class:'card wcard sc5-lc'},
  h('div',{class:'head'},h('div',{class:'stack'},h('div',{class:'row'},h('span',{class:'pill brand'},typ)),h('div',{class:'word'},w),s&&s.p?h('div',{class:'pron'},'/ '+s.p+' /'):null)),
  h('div',{class:'mean'},h('div',null,h('span',{class:'lab'},'English meaning'),h('div',{class:'en'},s?(s.d||e.de):e.de)),h('div',null,h('span',{class:'lab'},'\u09ac\u09be\u0982\u09b2\u09be \u0985\u09b0\u09cd\u09a5'),h('div',{class:'bnv'},s?(s.b||e.db):e.db))),
  ex.length?h('div',{class:'exs'},ex):null,
  r.names.length?h('div',{class:'sc-ref'},r.names.join(' \u00b7 ')):null);}
/* ---------- 4 · word list ---------- */
var LS=null;
function sorted(){return E.slice().sort(function(a,b){return a.w.toLowerCase().localeCompare(b.w.toLowerCase());});}
function openList(){if(LS)return;build();var F=App().FOLDERS,Q=window.IQB;
 var ov=h('div',{class:'iqb-ov iqx-ov lm-ov sc-ov',role:'dialog','aria-modal':'true','aria-label':LIST}),card=h('div',{class:'iqb-card iqx-card full lm-card'});LS=ov;
 var bo=document.body.style.overflow;document.body.style.overflow='hidden';
 function close(){LS=null;ov.remove();document.body.style.overflow=bo;document.removeEventListener('keydown',onk,true);}
 function onk(ev){if(ev.key==='Escape'){ev.stopPropagation();close();}}
 function rowOf(e){var r=e.R,s=r.src||r.bw,word=e.w,rw=rootWord(e),src=r.src;
  var ac=h('div',{class:'iqb-ac'});
  ac.append(h('button',{type:'button',class:'iqb-mini','aria-label':'Make V-Card of '+word,title:'V-Card',html:IC.v,onclick:function(ev){ev.stopPropagation();if(!window.VCard)return;
   VCard.open(src||e.card||{w:word,p:'',t:'',d:e.de,b:e.db,x:[]},{folder:src?F[r.refs[0].fi].name:LIST,ref:({0:'ws1',1:'ws2',3:'gre333',4:'ibaqbank',5:'magoosh1000'})[src?r.refs[0].fi:0]||'ws1'});}}));
  if(Q&&Q.button){var bookId=src?BY_FI[r.refs[0].fi]:'barrons-1100',idx=src?r.refs[0].j:rw,snap=src?undefined:{w:rw,p:s?(s.p||''):'',d:s?(s.d||''):e.de,b:s?(s.b||''):e.db};ac.append(Q.button(bookId,idx,snap,true));}
  var box=h('div',{class:'lm-xbox lm-keep',hidden:true}),xb=h('button',{type:'button',class:'iqb-mini lm-xb','aria-label':'Example sentence of '+word,'aria-expanded':'false',title:'Example Sentence',html:IC.dn,onclick:function(ev){ev.stopPropagation();
   var on=box.hidden;box.hidden=!on;xb.setAttribute('aria-expanded',String(on));xb.classList.toggle('on',on);
   if(on&&!box.firstChild){box.append(h('div',{class:'sc-exl'},'Example Sentence'),h('div',{class:'ex'},exSegs(e).map(segNode)),e.bs?h('div',{class:'bnv sc-bt'},e.bs):null);}}});
  ac.append(xb);
  var same=rw===word.toLowerCase();
  return h('div',{class:'iqb-row lm-row'},h('div',{class:'iqb-w'},h('b',null,word),same?null:h('i',{class:'sc-root'},' ('+rw+')'),h('span',null,e.de),h('span',{class:'bn'},e.db)),ac,box,h('div',{class:'lm-ref'},e.names.join(' · ')));}
 var list=h('div',{class:'iqb-list lm-list'},sorted().map(rowOf));
 card.append(h('div',{class:'iqb-h lm-h'},h('div',{class:'iqb-hl'},h('div',null,h('b',null,LIST),h('small',null,E.length+' words · tag '+TAG))),
  h('div',{class:'lm-hr'},h('button',{type:'button',class:'lm-learn',onclick:function(){close();learn();}},h('span',{html:IC.sets,style:'display:inline-flex'}),'Learn These Words in Sets'),
  h('button',{class:'iqb-x',type:'button','aria-label':'Close',onclick:close,html:IC.x}))),list);
 ov.append(h('div',{class:'iqb-scrim',onclick:close}),card);document.body.append(ov);document.addEventListener('keydown',onk,true);}
var RET=0,SEEN=0,PP=0;
function learn(){build();RET=1;SEEN=0;PP=0;try{if(window.__SC5&&__SC5.park)__SC5.park();}catch(e){}try{App().restore({screen:'folder',folder:SCIDX});}catch(e){}}
/* Back from the 'Learn These Words in Sets' folder returns to the 501 Sentence Completion folder (not the app home) */
addEventListener('popstate',function(){if(RET&&SEEN)PP=1;});
function retCheck(){if(!RET)return;var a=App();if(!a||!a.S)return;
 if(a.S.screen!=='home'){SEEN=1;PP=0;return;}
 if(!SEEN)return;var go=PP;RET=SEEN=PP=0;
 try{if(window.__SC5&&__SC5.unpark)__SC5.unpark(!!go);}catch(e){}}
/* ---------- 5 · practice folder (home card + overlay) ---------- */
var root=h('div',{id:'sc-root',class:'gra-root sc-root',hidden:true,'aria-label':NAME});document.body.append(root);
var NAV=null,SEL={};
function chapters(){var m={};E.forEach(function(e){(m[e.ch]=m[e.ch]||[]).push(e);});return Object.keys(m).map(Number).sort(function(a,b){return a-b;}).map(function(c){return{c:c,q:m[c]};});}
function done(ch){return ch.q.filter(function(e){return S.q[e.i]&&S.q[e.i].ck;}).length;}
function openRoot(){if(!root.hidden)return;root.hidden=false;document.documentElement.classList.add('gra-open');NAV=[{s:'home'}];try{history.pushState({sc:1},'');}catch(e){}draw();root.scrollTop=0;}
function closeRoot(){root.hidden=true;document.documentElement.classList.remove('gra-open');NAV=null;root.replaceChildren();refreshCard();}
window.addEventListener('popstate',function(){if(!NAV)return;if(NAV.length>1){NAV.pop();draw();}else closeRoot();});
function push(sc){NAV.push(sc);try{history.pushState({sc:NAV.length},'');}catch(e){}draw();root.scrollTop=0;}
function back(){try{history.back();}catch(e){}}
function top(title,right){return h('div',{class:'sc-top'},h('button',{type:'button',class:'iconbtn','aria-label':'Back',onclick:back,html:IC.left}),h('b',null,title),h('span',{class:'sc-sp'}),right||null,scMenu());}
function scMenu(){var box=h('div',{class:'sc-menu',hidden:true},h('button',{type:'button',onclick:function(){box.hidden=true;var q=root.querySelector('.sc-qc'),t=(q?q.innerText:NAME)+'\n\n— IQRA VOCAB';if(navigator.share)navigator.share({title:NAME,text:t}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(t);}},'Share'),h('button',{type:'button',onclick:function(){NAV.length=1;draw();}},'All sets'));
 return h('span',{class:'sc-mw'},h('button',{type:'button',class:'iconbtn','aria-label':'More options',onclick:function(){box.hidden=!box.hidden;},html:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>'}),box);}
function draw(){var sc=NAV[NAV.length-1];root.replaceChildren(sc.s==='home'?homeScreen():questionScreen(sc));}
function homeScreen(){var ch=chapters(),all=E.length,dn=0;ch.forEach(function(c){dn+=done(c);});
 var learnBtn=h('button',{type:'button',class:'lm-learn sc-learn',onclick:function(){closeRoot();learn();}},h('span',{html:IC.sets,style:'display:inline-flex'}),'Learn These Words in Sets');
 var tagBtn=h('button',{type:'button',class:'pill amber gretag sc-tagbtn',onclick:openList},h('span',{html:IC.tag,style:'display:inline-flex'}),TAG);
 return h('div',{class:'sc-wrap'},top(NAME,learnBtn),h('div',{class:'sc-sub'},h('span',null,all+' questions · '+ch.length+' sets · '+dn+' answered'),tagBtn),
  h('div',{class:'sc-grid'},ch.map(function(c){var d=done(c),pc=Math.round(d/c.q.length*100);
   return h('button',{type:'button',class:'sc-set',onclick:function(){push({s:'q',ch:c.c,idx:Math.min(S.pos[c.c]||0,c.q.length-1)});}},h('b',null,'Set '+c.c),h('small',null,d+' / '+c.q.length+' answered'),h('span',{class:'meter'},h('i',{style:'width:'+pc+'%'})));})));}
function blankQ(t){var p=t.split(/_{3,}/),out=[];p.forEach(function(x,i){out.push(x);if(i<p.length-1)out.push(h('span',{class:'sc-blank'},'\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0'));});return out;}
function questionScreen(sc){build();var c=chapters().filter(function(x){return x.c===sc.ch;})[0],Qs=c.q,e=Qs[sc.idx],st=SEL[e.i]||(SEL[e.i]={sel:null,ck:!!(S.q[e.i]&&S.q[e.i].ck),info:{}});
 if(st.ck&&S.q[e.i]&&st.sel==null)st.sel=S.q[e.i].sel;
 S.pos[c.c]=sc.idx;save();
 var opts=e.o.map(function(o,i){var on=st.sel===i,iOn=!!st.info[i],cls='opt'+(on?' sel':'')+(st.ck&&i===e.a?' ok':st.ck&&on?' no':'');
  function pick(){if(st.ck)return;st.sel=i;draw();}
  function tgl(ev){ev.stopPropagation();st.info[i]=!st.info[i];draw();}
  var copt=h('div',{class:cls,role:'radio','aria-checked':String(on),tabindex:'0',onclick:pick,onkeydown:function(k){if(k.target===this&&(k.key==='Enter'||k.key===' ')){k.preventDefault();pick();}}},
   h('span',{class:'k',onclick:function(ev){ev.stopPropagation();pick();}},st.ck&&i===e.a?h('span',{html:IC.check,style:'display:inline-flex'}):LET[i].toUpperCase()),
   h('span',{class:'t'},o[1]),
   h('button',{type:'button',class:'gra-i'+(iOn?' on':''),'aria-pressed':String(iOn),'aria-label':'Bangla meaning of option '+LET[i].toUpperCase(),title:'Meaning',onclick:tgl,onkeydown:function(k){k.stopPropagation();}},'i'));
  var card=h('div',{class:'gra-ic','aria-hidden':String(!iOn),inert:iOn?null:true},h('div',{class:'gra-icw'},h('div',{class:'gra-icard'},h('span',{class:'gra-icl'},'Bangla meaning \u00b7 Option '+LET[i].toUpperCase()),h('div',{class:'gra-icr'},h('span',{class:'gra-icc'},h('small',null,o[1]),h('span',{class:'gra-bnchip'},o[2]||'\u2014'))))));
  return h('div',{class:'gra-ow gra-oc'+(iOn?' open':'')},copt,card);});
 var fb=null;
 if(st.ck){var ok=st.sel===e.a,more=h('div',{class:'sc-moreslot'}),mb=h('button',{type:'button',class:'btn soft sc-showmore','aria-expanded':'false',onclick:function(){var o=!more.firstChild;more.replaceChildren();if(o)more.append(rootCard(e));mb.setAttribute('aria-expanded',String(o));mb.textContent=o?'Hide':'Show More';}},'Show More');
  fb=h('section',{class:'fb '+(ok?'ok':'no'),id:'sc-fb'},h('h3',null,h('span',{html:ok?IC.check:IC.x,style:'display:inline-flex'}),ok?iqSay(1):iqSay(0)),
   h('div',{class:'sc-fm'},h('div',{class:'sc-fmh'},h('b',null,e.w),h('span',null,e.de)),h('p',{class:'bn'},e.db),mb),more,
   ok?null:h('div',{class:'chosen'},'You chose ',h('b',null,LET[st.sel].toUpperCase()+') '+e.o[st.sel][1])));}
 var checkBtn=st.ck?null:h('button',{type:'button',class:'btn brand sc-check',disabled:st.sel==null?true:null,onclick:function(){if(st.sel==null)return;st.ck=true;S.q[e.i]={sel:st.sel,ck:1,ok:st.sel===e.a?1:0};save();draw();setTimeout(function(){var f=document.getElementById('sc-fb');if(f&&f.scrollIntoView)f.scrollIntoView({block:'nearest',behavior:'smooth'});},30);}},'Check Answer');
 var n=Qs.length,pc=Math.round(done(c)/n*100);
 function go(d){var j=sc.idx+d;if(j<0||j>=n)return;sc.idx=j;draw();root.scrollTop=0;}
 return h('div',{class:'sc-wrap'},top('Set '+c.c),h('div',{class:'pbar'},h('div',{class:'meter'},h('i',{style:'width:'+pc+'%'})),h('small',null,(sc.idx+1)+' / '+n)),
  h('article',{class:'card wcard gra-qc sc-qc'},h('span',{class:'ghost','aria-hidden':'true'},'S'),h('div',{class:'head'},h('span',{class:'pill brand'},'Set '+c.c+' \u00b7 Q'+e.n)),
   h('div',{class:'sc-q'},blankQ(e.q)),h('div',{class:'prompt'},'Choose the word that best completes the sentence'),h('div',{class:'gra-opts',role:'radiogroup','aria-label':'Options'},opts),checkBtn,fb),
  h('div',{class:'sc-nav'},h('button',{type:'button',class:'btn soft',disabled:sc.idx===0?true:null,onclick:function(){go(-1);}},'Previous'),h('button',{type:'button',class:'btn soft',disabled:sc.idx===n-1?true:null,onclick:function(){go(1);}},'Next')));}
function folderCard(){var d=E.filter(function(e){return S.q[e.i]&&S.q[e.i].ck;}).length,pc=Math.round(d/E.length*100);
 return h('button',{class:'folder sc-fold','aria-label':NAME+', '+E.length+' questions, '+pc+'% answered',onclick:openRoot},
  h('span',{class:'fring',role:'progressbar','aria-valuenow':String(pc)},h('span',{class:'fpct'},pc+'%')),h('span',{class:'fname'},NAME),h('span',{class:'fsub'},E.length+' questions'));}
function inject(){/* the home folder card now comes from the GRE-style module (sc5) */}
function refreshCard(){document.querySelectorAll('.sc-fold').forEach(function(x){x.remove();});inject();}
/* ---------- 6 · the "501 SCQ" tag, the side-menu row, the example hook ---------- */
function pill(){var b=h('button',{type:'button',class:'pill amber gretag sc-pill','aria-label':TAG+' \u2014 open the 501 Sentence Completion Questions word list',title:'Open the 501 Sentence Completion Questions word list'},h('span',{html:IC.tag,style:'display:inline-flex'}),TAG);
 b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();learned=true;openList();});return b;}
function addPill(card){if(card.querySelector('.sc-pill'))return true;var st=card.querySelector('.head .stack');if(!st)return false;
 var b=pill(),lm=st.querySelector('.lm-pill'),row=st.querySelector(':scope>.gretags,:scope>.gts');
 if(lm)lm.after(b);else if(row)row.insertBefore(b,row.firstChild);
 else{var wrap=h('span',{class:'gretags sc-gts'}),direct=st.querySelector(':scope>.gretag');if(direct){direct.before(wrap);wrap.append(b,direct);}else{st.insertBefore(wrap,st.firstChild);wrap.append(b);}}
 schedHand(b,!!lm);return true;}
var HAND='';try{HAND=window.__IQHAND||'';}catch(e){}
var learned=false;
function reduce(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}}
/* the hand taps Live MCQ H.F. first (its own two taps end about 11 s after the card opens), Kaplan 52 next where it exists, then this tag last */
function getHand(){if(HAND)return HAND;HAND=window.__IQHAND||'';return HAND;}
function schedHand(b,afterLive){if(reduce()||!getHand())return;var first=afterLive?15000:2000;
 var t=setTimeout(function(){if(learned||!b.isConnected)return;
  if(document.hidden||document.querySelector('.lm-ov,.ztgov,.iqx-ov,.lbn-ov,.vc-ov,.vcov,.sc-ov'))return;
  var r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  var rip=h('i',{class:'iqh-rip'}),hand=h('span',{class:'iqh lmh sc5hand','aria-hidden':'true',html:'<img src="'+HAND+'" alt="" draggable="false">'});
  var fx=r.width*0.55,fy=r.height*0.55;rip.style.left=fx+'px';rip.style.top=fy+'px';hand.style.left=(r.left+scrollX+fx-1)+'px';hand.style.top=(r.top+scrollY+fy-1)+'px';hand.style.setProperty('--hdx','7px');
  b.append(rip);document.body.append(hand);void hand.offsetWidth;rip.classList.add('go');hand.classList.add('go');
  var y0=r.top+scrollY,g=setInterval(function(){if(!b.isConnected||Math.abs(b.getBoundingClientRect().top+scrollY-y0)>3){clearInterval(g);rip.remove();hand.remove();}},60);
  setTimeout(function(){clearInterval(g);rip.remove();hand.remove();},2700);},first);
 var w=setInterval(function(){if(!b.isConnected){clearTimeout(t);clearInterval(w);}},500);}
function tagsRow(){var ov=document.querySelector('.iqtg-ov');if(!ov)return;var list=ov.querySelector('.iqb-list');if(!list||list.querySelector('.sc-trow'))return;
 var anchor=list.querySelector('.k52-trow')||list.querySelector('.lm-trow');if(!anchor)return;
 var row=anchor.cloneNode(true);row.className=row.className.replace(/\b(lm|k52)-trow\b/g,'').replace(/\s+/g,' ').trim()+' sc-trow';
 var b=row.querySelector('.iqb-w b'),sp=row.querySelector('.iqb-w span');if(!b||!sp)return;b.textContent=TAG;sp.textContent=E.length+' words';row.setAttribute('aria-label','Open '+TAG);
 function go(){var x=ov.querySelector('.iqb-x');if(x)x.click();setTimeout(openList,60);}
 row.addEventListener('click',go);row.addEventListener('keydown',function(k){if(k.target===row&&(k.key==='Enter'||k.key===' ')){k.preventDefault();go();}});
 anchor.after(row);var sm=ov.querySelector('.iqb-h small');if(sm&&/^\d+ tags?$/.test(sm.textContent)){var n=list.querySelectorAll('.iqtg-row').length;sm.textContent=n+(n===1?' tag':' tags');}}
/* More examples: the 501 sentence joins the card's own "More examples" list; its headword opens the 501 meaning */
var BYROOT={};function byKey(k){return BYROOT[k]||[];}
function hookEx(){var B=window.IQBX;if(!B||B.__sc)return !!B;var ex=B.ex;
 B.ex=function(word,card,known){var out=ex.apply(this,arguments)||[],k=nz(word),L=byKey(k);if(!L.length)return out;var seen={};(known||[]).concat(out).forEach(function(t){seen[sig(t)]=1;});
  if(card)card.querySelectorAll('.exs .ex').forEach(function(x){seen[sig(x.textContent)]=1;});
  L.forEach(function(e){var s=sig(e.fs);if(!seen[s]){seen[s]=1;out=out.concat([e.fs]);}});return out;};B.__sc=1;return true;}
var POP=null;
function showMeaning(mark,e){if(POP)POP.remove();var r=mark.getBoundingClientRect();
 POP=h('div',{class:'sc-pop',role:'tooltip'},h('b',null,e.w),h('span',null,e.de),h('span',{class:'bn'},e.db));POP.style.top=(r.bottom+scrollY+6)+'px';POP.style.left=Math.max(8,Math.min(r.left+scrollX,innerWidth-260))+'px';document.body.append(POP);
 setTimeout(function(){document.addEventListener('click',function k(){if(POP){POP.remove();POP=null;}document.removeEventListener('click',k,true);},true);},0);}
document.addEventListener('click',function(ev){var m=ev.target.closest&&ev.target.closest('.lm-ex mark');if(!m)return;var ex=m.closest('.lm-ex'),s=sig(ex.textContent);
 for(var i=0;i<E.length;i++){if(sig(E[i].fs)===s){ev.stopPropagation();showMeaning(m,E[i]);return;}}},true);
/* ---------- 7 · other forms: the answer's inflected form joins the root word's "Other forms" (no duplicates) ---------- */
function otherForms(){var B=window.IQBX;if(!B||!B.add||S.of)return;var ok=true;
 E.forEach(function(e){if(e.w.toLowerCase()===rootWord(e)||!e.p||!e.has)return;try{var r=B.add(rootWord(e),e.w.toLowerCase(),e.p);if(r===false)ok=false;}catch(x){ok=false;}});if(ok){S.of=1;save();}}
/* ---------- boot ---------- */
var ra=0;
function scan(){var a=App();if(a&&a.S)document.body.classList.toggle('sc-in',a.CUR===SCIDX&&SCIDX>=0);
 document.querySelectorAll('article.wcard.lw,article.wcard.bl').forEach(function(card){var w=card.querySelector('.head .word');if(!w||card.__scP)return;if(KEYS.has(nz(w.textContent))){if(addPill(card))card.__scP=1;}});tagsRow();inject();retCheck();}
function boot(){try{match();if(SCIDX<0)return;E.forEach(function(e){(BYROOT[e.rk]=BYROOT[e.rk]||[]).push(e);if(e.key!==e.rk)(BYROOT[e.key]=BYROOT[e.key]||[]).push(e);});
  build();wrapIQV();hookEx();otherForms();if(!window.IQV||!window.IQBX){var n=0,t=setInterval(function(){if(wrapIQV()&hookEx()){otherForms();clearInterval(t);}else if(++n>100)clearInterval(t);},50);}
  var st=document.createElement('style');st.id='sc-home-hide';st.textContent='.folders>.folder[data-k="'+SCIDX+'"]{display:none!important}';document.head.append(st);}catch(e){console.warn('sc501',e);return;}
 new MutationObserver(function(){cancelAnimationFrame(ra);ra=requestAnimationFrame(scan);}).observe(document.body,{childList:true,subtree:true});scan();
 window.IQSC={rootNode:function(i){build();return rootCard(E[i]);},open:openList,learn:learn,entries:E,arr:SC.arr,roots:ROOTS,openPractice:openRoot};}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

