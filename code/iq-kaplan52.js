
/* =====================================================================
   IQ-KAPLAN52 · part B (additive; reads the app through window.__IQAPP and the DOM). Built the same way as IQ-LIVEMCQ.
   1. "Kaplan 52" tag button on the lesson card of every word that is in the Kaplan 52 list (right after "Live MCQ H.F.", before every other tag)
   2. the tag opens the folder list (English + Bangla meaning, star, V-card, reference, examples); "Learn these words in sets"
      opens the folder itself (shuffled sets of 25 · 25 · 2); "Quick Recall Hint" practises the words from their hints
   3. the same list from the side menu > Tags (not removable)
   4. one small hand taps "Live MCQ H.F." and then "Kaplan 52" (or only the one that is there) when a word opens
   5. Context 3, 4, ... from the file (square C3, C4 buttons) and the quick-recall hint on the lesson card
   ===================================================================== */
(function(){'use strict';
if(window.IQK52)return;var K=window.__K52;if(!K)return;
var DATA=[];try{DATA=JSON.parse(document.getElementById('k52-data').textContent);}catch(e){}
var App=function(){return window.__IQAPP;};
var SZ=25,NAME='Kaplan 52 High Frequency Word List',TAG='Kaplan 52',LIVE_REF='Live MCQ H.F. list',LIVE_NAME='Live MCQ high frequency word list';
var BY_FI={0:'word-smart-1',1:'word-smart-2',2:'barrons-1100',3:'gre-333',4:'iba-q-bank',5:'magoosh-1000'};
var REFCODE={0:'ws1',1:'ws2',3:'gre333',4:'ibaqbank',5:'magoosh1000'};
var PRI=[0,1,3,5,4];
var nz=function(x){return String(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,'');};
var vow=/[aeiou]/;
function forms(x){var o=[x],l=x.slice(-1),c=x.slice(0,-1);o.push(x+'s',x+'es',x+'ed',x+'d',x+'ing',x+'ly');
 if(l==='e')o.push(c+'ing',c+'ed');if(l==='y')o.push(c+'ies',c+'ied',c+'ily');if(!vow.test(l))o.push(x+l+'ed',x+l+'ing');
 if(/our$/.test(x))o.push(x.slice(0,-3)+'or');if(/or$/.test(x))o.push(x.slice(0,-2)+'our');if(l==='a')o.push(x+'e');return o;}
function h(tag,a){var e=document.createElement(tag);for(var k in(a||{})){var v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}
 for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;if(Array.isArray(c)){c.forEach(function(d){e.append(d.nodeType?d:document.createTextNode(d));});continue;}e.append(c.nodeType?c:document.createTextNode(c));}return e;}

/* ---------- 1 · match the 52 words with the app's own word lists ---------- */
var ENT=[],BYAPP={},KIDX=-1,BUILT=false,BD=[];
try{BD=JSON.parse(document.getElementById('bdata').textContent);}catch(e){}
function match(){
 var F=App().FOLDERS,idx={},bidx={},lmx={};KIDX=F.indexOf(K.f);
 [0,1,3,4,5].forEach(function(fi){var f=F[fi];if(!f)return;f.words.forEach(function(w,j){var k=nz(w.w);(idx[k]=idx[k]||[]).push({fi:fi,j:j});});});
 BD.forEach(function(wk){wk.days.forEach(function(d){d.words.forEach(function(w){var k=nz(w.w);if(!bidx[k])bidx[k]=w;});});});
 /* words that are only in the Live MCQ list carry their own meaning, Bangla and examples there */
 try{(window.IQLM&&window.IQLM.entries||[]).forEach(function(e){if(e.xr&&e.live)lmx[nz(e.w)]=e;});}catch(x){}
 DATA.forEach(function(d){
  var key=nz(d.alias||d.w),hit=idx[key],bh=bidx[key],lx=null;
  if(!hit&&!bh)lx=lmx[key]||null;
  if(!hit&&!bh&&!lx){var fs=forms(key);for(var q=0;q<fs.length;q++){if(idx[fs[q]]||bidx[fs[q]]){hit=idx[fs[q]];bh=bidx[fs[q]];break;}}}
  var refs=(hit||[]).slice().sort(function(a,b){return PRI.indexOf(a.fi)-PRI.indexOf(b.fi);});
  var e={d:d,key:key,refs:refs,bw:bh||null,lx:lx,names:[],card:null};
  refs.forEach(function(r){var n=F[r.fi].name;if(e.names.indexOf(n)<0)e.names.push(n);});
  if(bh)e.names.push("Barron's 1100");
  if(lx)e.names.push(LIVE_REF);
  ENT.push(e);
  /* the word in every spelling that is in the app carries the tag */
  var keys=[nz(d.w),key].concat(forms(key));
  keys.forEach(function(k){if(k===nz(d.w)||k===key||idx[k]||bidx[k]||lmx[k]){if(!BYAPP[k])BYAPP[k]=e;}});
 });
}

/* ---------- 2 · the words found inside a sentence are highlighted like every other example ---------- */
function segs(text,word){
 var fs={},k=nz(word);forms(k).forEach(function(f){fs[f]=1;});
 var stem=k.slice(0,Math.max(4,k.length-3)),re=/[A-Za-z][A-Za-z'’-]*/g,m,out=[],last=0,n=0;
 while((m=re.exec(text))){var t=nz(m[0]);if(fs[t]||(t.length>=4&&t.indexOf(stem)===0)){if(m.index>last)out.push(['t',text.slice(last,m.index)]);out.push(['h',m[0]]);last=m.index+m[0].length;n++;}}
 if(last<text.length)out.push(['t',text.slice(last)]);
 return{s:out,n:n};}
function segNode(sg){return sg[0]==='t'?sg[1]:sg[0]==='h'?h('mark',null,sg[1]):h('span',{class:'gw'},sg[1],h('span',{class:'g'},sg[2]));}

/* ---------- 3 · build the Kaplan folder: copies of the reference words, shuffled once with a fixed seed, sets of 25 ---------- */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function build(){
 if(BUILT)return;BUILT=true;var F=App().FOLDERS,items=ENT.slice();
 var r=rng(5252),k;for(k=items.length-1;k>0;k--){var j=Math.floor(r()*(k+1)),t=items[k];items[k]=items[j];items[j]=t;}
 var obj=function(fi,e){if(typeof e!=='number')return e;var T=F[fi].words[e];return{w:T.w.toLowerCase(),d:T.d,b:T.b,x:T.x&&T.x[0]?T.x[0].s.map(function(g){return g[1];}).join(''):''};};
 items.forEach(function(e,i){var c,d=e.d;
  if(e.refs.length){var r0=e.refs[0],s=F[r0.fi].words[r0.j];c=Object.assign({},s);c.i=i;c.x=(s.x||[]).slice();
   c.ws=e.refs.map(function(q){return[q.fi,q.j];});c.lm={fi:r0.fi,j:r0.j};
   var rl=F[r0.fi].rel&&F[r0.fi].rel[r0.j];
   if(rl){K.f.rel[i]={s:(rl.s||[]).map(function(x){return obj(r0.fi,x);}),a:(rl.a||[]).map(function(x){return obj(r0.fi,x);})};}}
  else if(e.bw){var b=e.bw;c={i:i,w:String(b.w).toUpperCase(),p:b.p||'',t:'',d:b.d||'',b:b.b||'',x:[],o:[],ws:[],lm:{fi:2,key:nz(b.w)}};}
  else if(e.lx&&e.lx.live){var lc=e.lx.live;c=Object.assign({},lc);c.i=i;c.x=(lc.x||[]).slice();c.ws=[];c.lm={fi:2,key:e.key,extra:1};delete c.livekey;}
  else{/* in none of the books and not in the Live MCQ list: the file's own details, no reference */
   c={i:i,w:d.w,p:'',t:'',d:d.e,b:d.b,x:[],o:[],ws:[],lm:{fi:2,key:e.key,extra:1}};
   K.f.rel[i]={s:d.s.map(function(w){return{w:w,d:'',b:'',x:'',r:''};}),a:d.a.map(function(w){return{w:w,d:'',b:'',x:'',r:''};})};}
  c.k52=e.key;e.card=c;K.arr.push(c);});
 K.f.sets=Math.ceil(K.arr.length/SZ);}

/* ---------- 4 · the folder list ---------- */
var IC={v:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15m0 0-6-6m6 6 6-6"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 dn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
 sets:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6"/></svg>',
 tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20V12M12 20V5M18 20v-9"/></svg>',
 bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>',
 right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
 open:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M20 17v4H6.5A2.5 2.5 0 0 1 4 18.5"/></svg>',
 eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 prev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'};
var BLOCK='.lm-ov,.ztgov,.iqx-ov,.lbn-ov,.vc-ov,.vcov,.k52-ov';
var LS=null;
/* where the V-card and the star of an entry belong: its reference book, else the Barron's-style "own" entry */
function metaOf(e){var F=App().FOLDERS;
 if(e.refs.length)return{folder:F[e.refs[0].fi].name,ref:REFCODE[e.refs[0].fi]||'ws1'};
 if(e.bw)return{folder:"Barron's 1100",ref:'barrons1100'};
 if(e.lx)return{folder:LIVE_NAME,ref:'livemcq'};
 return{folder:NAME,ref:'kaplan52'};}
function openList(){
 if(LS)return;build();
 try{if(window.IQV64&&IQV64.list({ent:ENT,name:NAME,tag:TAG,learn:learn,extra:{label:'Quick Recall Hint',fn:openRecall}}))return;}catch(e){}
 var F=App().FOLDERS,Q=window.IQB;
 var ov=h('div',{class:'iqb-ov iqx-ov lm-ov k52-ov',role:'dialog','aria-modal':'true','aria-label':NAME}),card=h('div',{class:'iqb-card iqx-card full lm-card'});LS=ov;
 var bo=document.body.style.overflow;document.body.style.overflow='hidden';
 function close(){LS=null;ov.remove();document.body.style.overflow=bo;document.removeEventListener('keydown',onk,true);}
 function onk(e){if(e.key==='Escape'){e.stopPropagation();close();}}
 var rows=ENT.slice().sort(function(a,b){return a.card.w.toLowerCase().localeCompare(b.card.w.toLowerCase());});
 function rowOf(e){
  var c=e.card,word=c.w.toLowerCase(),pr=c.p||'',de=c.d||'',bn=c.b||'';
  var src=e.refs.length?F[e.refs[0].fi].words[e.refs[0].j]:null;
  var xs=(c.x||[]).filter(function(x){return !x.m&&!x.c;});
  var bookId=src?BY_FI[e.refs[0].fi]:'barrons-1100',idx=src?e.refs[0].j:word;
  var snap=src?undefined:{w:word,p:pr,d:de,b:bn};
  var ac=h('div',{class:'iqb-ac'});
  ac.append(h('button',{type:'button',class:'iqb-mini','aria-label':'Make V-Card of '+word,title:'V-Card',html:IC.v,onclick:function(ev){ev.stopPropagation();if(!window.VCard)return;VCard.open(src||c,metaOf(e));}}));
  if(Q&&Q.button)ac.append(Q.button(bookId,idx,snap,true));
  var box=h('div',{class:'lm-xbox lm-keep',hidden:true});
  var xb=h('button',{type:'button',class:'iqb-mini lm-xb','aria-label':'Show examples of '+word,'aria-expanded':'false',title:'Examples',html:IC.dn,onclick:function(ev){ev.stopPropagation();
    var on=box.hidden;box.hidden=!on;xb.setAttribute('aria-expanded',String(on));xb.classList.toggle('on',on);
    if(on&&!box.firstChild){if(xs.length)xs.forEach(function(x){box.append(h('div',{class:'ex'},x.s.map(segNode)));});else box.append(h('div',{class:'lm-nox'},'No example in the reference book for this word.'));}}});
  ac.append(xb);
  return h('div',{class:'iqb-row lm-row k52-row','data-k52':e.key},h('div',{class:'iqb-w'},h('b',null,word),pr?h('i',null,'/ '+pr+' /'):null,h('span',null,de),h('span',{class:'bn'},bn)),ac,box,e.names.length?h('div',{class:'lm-ref'},e.names.join(' · ')):null);}
 var list=h('div',{class:'iqb-list lm-list'},rows.map(rowOf));
 card.append(h('div',{class:'iqb-h lm-h'},h('div',{class:'iqb-hl'},h('div',null,h('b',null,NAME),h('small',null,rows.length+' words · tag '+TAG))),
   h('div',{class:'lm-hr'},h('button',{type:'button',class:'lm-learn k52-learn',onclick:function(){close();learn();}},h('span',{html:IC.sets,style:'display:inline-flex'}),'Learn these words in sets'),
   h('button',{class:'iqb-x',type:'button','aria-label':'Close',onclick:close,html:IC.x}))),
  h('div',{class:'k52-qrrow'},h('button',{type:'button',class:'k52-qrb k52-qrl',onclick:function(){close();openRecall();}},h('span',{html:IC.bulb,style:'display:inline-flex'}),h('span',{class:'k52-qrt'},'Quick Recall Hint'),h('small',null,'Guess the word from its hint'))),list);
 ov.append(h('div',{class:'iqb-scrim',onclick:close}),card);document.body.append(ov);document.addEventListener('keydown',onk,true);}
function learn(){build();var a=App();try{a.restore({screen:'folder',folder:KIDX});}catch(e){}}

/* ---------- 5 · Quick Recall Hint: the hint is shown with the word hidden; reveal the answer, then open its lesson card ---------- */
function maskHint(text,word){return segs(text,word).s.map(function(x){return x[0]==='h'?'_____':x[1];}).join('');}
function hintNodes(e){return segs(e.d.h,e.d.w).s.map(segNode);}
function openLesson(e){build();var a=App(),i=e.card.i,set=Math.floor(i/SZ),list=[],k;
 for(k=set*SZ;k<Math.min(K.arr.length,(set+1)*SZ);k++)list.push(K.arr[k].i);
 try{a.restore({screen:'study',folder:KIDX,set:set,study:{list:list,idx:i-set*SZ,ref:NAME+' · Set '+(set+1)+' · #'+(i-set*SZ+1),lk:false}});}catch(x){}}
var RS=null;
function openRecall(){
 if(RS)return;build();
 var order=ENT.slice(),n,pos=0,shown=false;for(n=order.length-1;n>0;n--){var j=Math.floor(Math.random()*(n+1)),t=order[n];order[n]=order[j];order[j]=t;}
 var ov=h('div',{class:'iqb-ov iqx-ov lm-ov k52-ov k52-rov',role:'dialog','aria-modal':'true','aria-label':'Quick Recall Hint'}),card=h('div',{class:'iqb-card iqx-card full lm-card k52-rc'});RS=ov;
 var bo=document.body.style.overflow;document.body.style.overflow='hidden';
 function close(){RS=null;ov.remove();document.body.style.overflow=bo;document.removeEventListener('keydown',onk,true);}
 function onk(e){if(e.key==='Escape'){e.stopPropagation();close();}}
 var body=h('div',{class:'k52-rb'}),cnt=h('small',null,'');
 function paint(){var e=order[pos],c=e.card;shown=false;body.textContent='';
  cnt.textContent='Hint '+(pos+1)+' of '+order.length;
  var ans=h('div',{class:'k52-ans',hidden:true},
    h('div',{class:'k52-aw'},c.w.toLowerCase()),c.p?h('div',{class:'k52-ap'},'/ '+c.p+' /'):null,
    h('div',{class:'k52-am'},h('span',{class:'k52-al'},'English meaning'),h('div',null,(c.t&&c.t!==''?'('+c.t+') ':'')+(c.d||''))),
    h('div',{class:'k52-am'},h('span',{class:'k52-al'},'Bangla meaning'),h('div',{class:'k52-ab'},c.b||'')),
    h('div',{class:'k52-ah'},h('span',{class:'k52-al'},'The hint, in full'),h('div',null,hintNodes(e))));
  var hint=h('div',{class:'k52-hb'},h('span',{class:'k52-hl'},h('span',{html:IC.bulb,style:'display:inline-flex'}),'Quick recall hint'),h('p',{class:'k52-hp'},maskHint(e.d.h,e.d.w)));
  var reveal=h('button',{type:'button',class:'k52-btn k52-pri',onclick:function(){shown=true;ans.hidden=false;reveal.hidden=true;opn.hidden=false;hint.classList.add('done');}},h('span',{html:IC.eye,style:'display:inline-flex'}),'Reveal answer');
  var opn=h('button',{type:'button',class:'k52-btn k52-pri',hidden:true,onclick:function(){close();openLesson(e);}},h('span',{html:IC.open,style:'display:inline-flex'}),'Open lesson card');
  var prev=h('button',{type:'button',class:'k52-btn k52-nav','aria-label':'Previous hint',disabled:pos===0,onclick:function(){if(pos>0){pos--;paint();}}},h('span',{html:IC.prev,style:'display:inline-flex'}),'Previous');
  var next=h('button',{type:'button',class:'k52-btn k52-nav','aria-label':'Next hint',onclick:function(){pos=(pos+1)%order.length;paint();}},'Next',h('span',{html:IC.next,style:'display:inline-flex'}));
  body.append(hint,ans,h('div',{class:'k52-act'},reveal,opn),h('div',{class:'k52-nv'},prev,next));}
 card.append(h('div',{class:'iqb-h lm-h'},h('div',{class:'iqb-hl'},h('div',null,h('b',null,'Quick Recall Hint'),cnt)),
  h('div',{class:'lm-hr'},h('button',{class:'iqb-x',type:'button','aria-label':'Close',onclick:close,html:IC.x}))),body);
 paint();ov.append(h('div',{class:'iqb-scrim',onclick:close}),card);document.body.append(ov);document.addEventListener('keydown',onk,true);}

/* ---------- 6 · the tag button on the lesson card ---------- */
function pill(){var b=h('button',{type:'button',class:'pill brand gretag k52-pill','aria-label':TAG+' — open the Kaplan 52 High Frequency Word List',title:'Open the Kaplan 52 High Frequency Word List'},h('span',{html:IC.tag,style:'display:inline-flex'}),TAG);
 b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();learned=true;openList();});return b;}
function addPill(card){
 if(card.querySelector('.k52-pill'))return true;var st=card.querySelector('.head .stack');if(!st)return false;
 var b=pill(),row=st.querySelector(':scope>.gretags,:scope>.gts'),lm=card.querySelector('.lm-pill');
 if(lm&&lm.parentNode){lm.after(b);}
 else if(row){row.insertBefore(b,row.firstChild);}
 else{var wrap=h('span',{class:'gretags lm-gts k52-gts'}),direct=st.querySelector(':scope>.gretag');
  if(direct){direct.before(wrap);wrap.append(b,direct);}else{st.insertBefore(wrap,st.firstChild);wrap.append(b);}}
 hand(b);return true;}

/* ---------- 7 · the small tapping hand: "Live MCQ H.F." first, then "Kaplan 52", only the tags that are on that lesson card ---------- */
var learned=false,HANDSRC=null;
function reduce(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}}
function handSrc(){if(HANDSRC)return HANDSRC;HANDSRC=window.__IQHAND||'';return HANDSRC;}
document.addEventListener('click',function(e){var p=e.target&&e.target.closest&&e.target.closest('.lm-pill,.k52-pill');if(p)learned=true;},true);
function onScreen(b){var r=b.getBoundingClientRect();return b.isConnected&&!(r.bottom<0||r.top>innerHeight)&&r.width>0;}
function hand(b){if(reduce()||learned)return;var card=b.closest('article');if(!card||card.__k52h)return;card.__k52h=1;
 var n=0,plan=[2000,3000+Math.round(Math.random()*1000)];
 (function next(){if(n>=plan.length)return;setTimeout(function(){
  if(learned||!card.isConnected)return;
  if(document.hidden||document.querySelector(BLOCK))return next();
  var tg=[card.querySelector('.lm-pill'),card.querySelector('.k52-pill')].filter(function(x){return x&&onScreen(x);});
  if(!tg.length)return next();
  n++;play(tg,next);},n===0?plan[0]:plan[1]);})();}
function play(tg,done){
 var src=handSrc();if(!src){done();return;}
 var pts=tg.map(function(b){var r=b.getBoundingClientRect(),fx=r.width*0.55,fy=r.height*0.55;return{b:b,fx:fx,fy:fy,x:r.left+scrollX+fx-1,y:r.top+scrollY+fy-1};});
 var rips=pts.map(function(p){var rip=h('i',{class:'iqh-rip'});rip.style.left=p.fx+'px';rip.style.top=p.fy+'px';p.b.append(rip);return rip;});
 var hd=h('span',{class:'iqh lmh k52h','aria-hidden':'true',html:'<img src="'+src+'" alt="" draggable="false">'});
 hd.style.left=pts[0].x+'px';hd.style.top=pts[0].y+'px';document.body.append(hd);void hd.offsetWidth;
 var T,anim=null,y0=pts[0].b.getBoundingClientRect().top+scrollY,fin=false;
 function clean(){if(fin)return;fin=true;clearInterval(g);if(anim)try{anim.cancel();}catch(e){}rips.forEach(function(r){r.remove();});hd.remove();}
 var g=setInterval(function(){if(!pts[0].b.isConnected||Math.abs(pts[0].b.getBoundingClientRect().top+scrollY-y0)>3)clean();},60);
 if(pts.length===1){T=2700;hd.style.setProperty('--hdx','7px');rips[0].classList.add('go');hd.classList.add('go');}
 else{T=4600;var dx=pts[1].x-pts[0].x,dy=pts[1].y-pts[0].y,P=function(o,x,y,r,s){return{offset:o,opacity:1,transform:'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')'};};
  var kf=[{offset:0,opacity:0,transform:'translate(7px,18px) rotate(-6deg) scale(.9)'},P(.12,0,0,0,1),P(.25,0,0,0,1),P(.29,0,3,0,.9),P(.34,0,0,0,1),P(.46,0,0,0,1),
   P(.60,dx,dy,0,1),P(.66,dx,dy,0,1),P(.70,dx,dy+3,0,.9),P(.75,dx,dy,0,1),P(.90,dx,dy,0,1),{offset:1,opacity:0,transform:'translate('+(dx+3)+'px,'+(dy+10)+'px) rotate(3deg) scale(.96)'}];
  try{anim=hd.animate(kf,{duration:T,easing:'cubic-bezier(.3,.7,.2,1)',fill:'both'});}catch(e){clean();done();return;}
  [.29,.70].forEach(function(f,i){var r=rips[i];r.style.animationDelay=Math.round(f*T-200)+'ms';r.classList.add('go');});}
 setTimeout(function(){clean();done();},T);}

/* ---------- 8 · quick-recall hint on the lesson card ---------- */
function addHint(card,e){
 if(card.querySelector('.k52-hint'))return true;
 var mean=card.querySelector(':scope>.mean'),exs=card.querySelector(':scope>.exs'),anchor=mean||exs;if(!anchor)return false;
 var el=h('div',{class:'k52-hint','data-k52':e.key},h('span',{class:'k52-hi',html:IC.bulb}),h('div',{class:'k52-ht'},h('small',null,'Quick recall hint'),h('span',null,hintNodes(e))));
 anchor.after(el);return true;}

/* ---------- 9 · Context 3, 4, ... : the file's two easy-learning passages are appended after the contexts a word already has ---------- */
function ctx(word){var e=BYAPP[nz(word)];if(!e)return[];var d=e.d,c=e.card,pos=(c&&c.t)||'';
 var base=function(text){var o={t:'ws2',text:text,pos:pos,en:d.e,bn:d.b,k:String(d.alias?d.w:d.w).toLowerCase()};if(!pos)o.ms=[['',d.e,d.b]];return o;};
 return[base(d.ce),base(d.cb)];}

/* ---------- 10 · side menu > Tags ---------- */
function tagsRow(){var body=document.querySelector('.ztgov .tgbody');if(!body)return;
 var lab=body.querySelector('.tglab'),lst=body.querySelector('.tglist'),emp=body.querySelector('.tgempty'),inEdit=body.querySelector('.tgchips');
 if(inEdit||(!lst&&!emp))return;
 var have=body.querySelector('.k52-trow'),lm=body.querySelector('.lm-trow');
 if(!have){
  var row=h('button',{type:'button',class:'tgrow k52-trow',onclick:function(){var x=document.querySelector('.ztgov .tgx');if(x)x.click();setTimeout(openList,60);}},h('b',null,TAG),h('span',{class:'tgn'},String(ENT.length)),h('span',{html:IC.right,style:'display:inline-flex;width:18px;height:18px'}));
  if(lst){if(lm)lm.after(row);else lst.insertBefore(row,lst.firstChild);}
  else{emp.replaceWith(h('div',{class:'tglab'},'1 tag'),h('div',{class:'tglist'},row));}
  have=row;}
 else if(lm&&lm.nextSibling!==have&&have.previousSibling!==lm){lm.after(have);}
 /* with no tag of the user's own, the heading counts the system tags */
 var l2=body.querySelector('.tglab'),sys=body.querySelectorAll('.lm-trow,.k52-trow').length;
 if(l2&&!body.querySelector('.tgrow:not(.lm-trow):not(.k52-trow)')&&/^\d+ tags?$/.test(l2.textContent))l2.textContent=sys+(sys===1?' tag':' tags');}

/* ---------- 11 · the star / V-card of a Kaplan folder word belong to its reference book ---------- */
function wrapIQV(){var V=window.IQV;if(!V)return false;if(V.__k52)return true;var ws=V.ws;
 V.ws=function(w,fi,mini){try{if(fi===KIDX&&w&&w.k52){var L=w.lm,F=App().FOLDERS;
   if(L.fi!==2&&F[L.fi]&&F[L.fi].words[L.j])return ws.call(this,F[L.fi].words[L.j],L.fi,mini);
   if(L.fi===2&&V.bi)return V.bi({w:String(w.w).toLowerCase(),p:w.p||'',d:w.d||'',b:w.b||''},null,mini);}}catch(e){}
  return ws.apply(this,arguments);};V.__k52=1;return true;}

/* ---------- 12 · folder screen: no Master award for this folder; Quick Recall Hint button ---------- */
function folderTweaks(){var a=App();if(!a||!a.S)return;var on=a.CUR===KIDX&&KIDX>=0;document.body.classList.toggle('k52-in',on);
 if(on&&a.S.screen==='folder'){var row=document.querySelector('main .mtwrap .mtrow');
  if(row&&!row.querySelector('.k52-qrb')){row.append(h('button',{type:'button',class:'k52-qrb k52-qrf',onclick:openRecall},h('span',{html:IC.bulb,style:'display:inline-flex'}),h('span',{class:'k52-qrt'},'Quick Recall Hint')));}}}

var ra=0;
function scan(){
 folderTweaks();
 document.querySelectorAll('article.wcard.lw,article.wcard.bl').forEach(function(card){
  var wEl=card.querySelector('.head .word');if(!wEl)return;var e=BYAPP[nz(wEl.textContent)];if(!e)return;
  addPill(card);if(!card.classList.contains('iqx-card'))addHint(card,e);});
 tagsRow();}
function boot(){
 try{match();if(KIDX<0)return;build();wrapIQV();if(!window.IQV){var n=0,t=setInterval(function(){if(wrapIQV()||++n>100)clearInterval(t);},50);}
  var st=document.createElement('style');st.id='k52-home-hide';st.textContent='.folders>.folder[data-k="'+KIDX+'"]{display:none!important}';document.head.append(st);}catch(e){console.warn('kaplan52',e);return;}
 new MutationObserver(function(){cancelAnimationFrame(ra);ra=requestAnimationFrame(scan);}).observe(document.body,{childList:true,subtree:true});scan();
 window.IQK52={open:openList,learn:learn,recall:openRecall,entries:ENT,live:K.arr,ctx:ctx,hand:hand,tagged:function(w){return !!BYAPP[nz(w)];}};}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
