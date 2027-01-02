
/* =====================================================================
   IQ-MGN · Magoosh's note buttons + Confusing words cards.
   Reads the app only through window.__IQAPP, window.VCard and the DOM. Nothing existing is changed.
   ===================================================================== */
(function(){'use strict';
if(window.IQMGN)return;
var D;try{D=JSON.parse(document.getElementById('mgn-data').textContent);}catch(e){return;}
var NOTES=D.notes||{},GR=D.groups||[];
var nz=function(x){return String(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,'');};
function h(t,a){var e=document.createElement(t);for(var k in(a||{})){var v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}
 for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;if(Array.isArray(c)){c.forEach(function(d){if(d!=null)e.append(d.nodeType?d:document.createTextNode(d));});continue;}e.append(c.nodeType?c:document.createTextNode(c));}return e;}
function ls(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function ss(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var IDS=['data5','data','data2','data3','data4'],NAMES={data5:"Magoosh's 1000",data:'Word Smart 1',data2:'Word Smart 2',data3:"Barron's 333",data4:'IBA Words!'};
var WC={};function words(id){if(WC[id])return WC[id];var o=[];try{o=JSON.parse(document.getElementById(id).textContent).words||[];}catch(e){}WC[id]=o;return o;}
var MG=null;function mgSet(){if(MG)return MG;MG={};words('data5').forEach(function(w){MG[nz(w.w)]=1;});return MG;}
function lookup(word){var k=nz(word);for(var i=0;i<IDS.length;i++){var a=words(IDS[i]);for(var j=0;j<a.length;j++)if(nz(a[j].w)===k)return{w:a[j],id:IDS[i]};}return null;}
function noteFor(word){var k=nz(word);if(!k||!NOTES[k])return null;return NOTES[k];}
function segDom(segs){return segs.map(function(sg){if(sg[0]==='t')return sg[1];if(sg[0]==='h')return h('mark',null,sg[1]);return h('span',{class:'gw'},sg[1],h('span',{class:'g'},sg[2]));});}
function appHue(art){try{return art&&art.style.getPropertyValue('--h');}catch(e){return '';}}

/* ---------- 1 · Magoosh's note (a card like the Context card) ---------- */
var OPEN=null;
function ghosts(card,letter,art){
 var gA=h('span',{class:'ghost ar','aria-hidden':'true'},'إقرأ'),gL=h('span',{class:'ghost','aria-hidden':'true'},(letter||'?')[0]);
 function lay(c,l){var d=document.createElement('div');d.className='ghl'+c;d.setAttribute('aria-hidden','true');l.forEach(function(x){d.append(x);});return d;}
 card.append(lay('',[gA,gL]),lay(' gt',[gA,gL].map(function(g){var t=g.cloneNode(true);t.classList.add('gt');return t;})));}
function openNote(word,pron,art,list){
 if(OPEN)OPEN();
 var hue=appHue(art),card=h('article',{class:'card wcard lw iqx-card mgn-card',style:hue?'--h:'+hue:null});
 var ov=h('div',{class:'iqx-ov mgn-ov',role:'dialog','aria-modal':'true','aria-label':"Magoosh's note"},h('div',{class:'iqx-scrim'}),card);
 var bo=document.body.style.overflow;
 function close(){document.removeEventListener('keydown',onk,true);ov.remove();document.body.style.overflow=bo;OPEN=null;}
 function onk(e){if(e.key==='Escape'){e.stopPropagation();close();}}
 document.body.style.overflow='hidden';ov.firstChild.addEventListener('click',close);
 ghosts(card,word,art);
 card.append(h('button',{class:'iqx-x',type:'button','aria-label':'Close',onclick:close},'×'),
  h('div',{class:'head'},h('div',{class:'stack',style:'gap:8px'},h('div',{class:'row'},h('span',{class:'pill brand'},"Magoosh's note")),
   h('div',{class:'word','data-fo':'',style:'white-space:nowrap'},String(word).toLowerCase()),pron?h('div',{class:'pron'},pron):null)));
 var exs=h('div',{class:'exs'});
 list.forEach(function(n){var multi=/ vs\. /.test(n.t);
  if(multi)exs.append(h('div',{class:'mgn-vs'},n.t));
  exs.append(h('div',{class:'ex mgn-story'},segDom(n.s)));});
 card.append(exs);
 document.body.append(ov);document.addEventListener('keydown',onk,true);OPEN=close;
 try{var ow=art&&art.querySelector('.word'),oe=art&&(art.querySelector('.ex')||art.querySelector('.en')),nw=card.querySelector('.word'),ns=card.querySelector('.mgn-story');
  if(ow){var c=getComputedStyle(ow);nw.style.fontFamily=c.fontFamily;nw.style.letterSpacing=c.letterSpacing;}
  if(oe&&ns)ns.style.fontFamily=getComputedStyle(oe).fontFamily;}catch(e){}
}
function decorate(){
 document.querySelectorAll('article.lw').forEach(function(card){
  if(card.closest('.mgn-ov,.iqx-ov,.mcw-root'))return;
  var we=card.querySelector('.head .word')||card.querySelector('.word');if(!we)return;
  var word=we.textContent.trim(),k=nz(word),old=card.querySelector('.mgn-btn');
  var list=noteFor(word);
  if(old&&(!list||old.dataset.k!==k)){old.remove();old=null;}
  if(!list||old)return;
  var pe=card.querySelector('.head .pron')||card.querySelector('.pron'),host=pe?pe.parentNode:(we.parentNode);
  var pron=pe?pe.textContent:'';
  var b=h('button',{type:'button',class:'vcdl mgn-btn','aria-label':"Magoosh's note for "+word,title:"Read Magoosh's note",onclick:function(e){e.stopPropagation();openNote(word,pron,card,list);}},"Magoosh's note");
  b.dataset.k=k;
  if(pe)pe.after(b);else we.after(b);
 });}

/* ---------- 2 · Confusing words ---------- */
var ROOT=null,IDX=0,SEL=-1,PUSHED=false,NOTEX=null;
var FAV='iqx.mcw.fav',NT='iqx.mcw.note';
var NOTE_IMG='data:image/png;base64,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';
var SVG={back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
 next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
 star:'<svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
 note:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M14.5 7.5l3 3"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="i"><path d="M7 7h10M7 17h10M14 4l3 3-3 3M10 14l-3 3 3 3"/></svg>'};
function title(g){return g.m.map(function(m){return m.w.toLowerCase();}).join(g.m.length>2?' / ':' vs ');}
function art(i){var a=document.createElement('div');return a;}
function vword(g){
 var ex=g.x||'',stems=g.m.map(function(m){return m.w.toLowerCase().replace(/[^a-z]/g,'').slice(0,Math.max(3,Math.min(5,m.w.length-1)));}).filter(Boolean);
 var segs=[];if(ex){var re=new RegExp('\\b('+stems.join('|')+')[a-z]*','gi'),last=0,m;
  while((m=re.exec(ex))){if(m.index>last)segs.push(['t',ex.slice(last,m.index)]);segs.push(['h',m[0]]);last=m.index+m[0].length;}
  if(last<ex.length)segs.push(['t',ex.slice(last)]);}
 var bn=g.m.filter(function(m){return m.g;}).map(function(m){return m.g+' = '+m.w.toLowerCase();}).join('  ·  ');
 return{w:title(g),p:'',t:'confusing words',d:g.d||g.x,b:bn||'—',x:segs.length?[{s:segs}]:[{s:[['t',g.d]]}],lbl:'REMEMBER THE DIFFERENCE'};}
/* V-card: the app's own card, with the two fixed labels and the long title adapted for confusing words */
var VON=false,VT='';
(function(){var P=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;if(!P||P.__mgn)return;var ft=P.fillText;P.__mgn=1;
 P.fillText=function(t,x,y,mw){
  if(VON){try{
   if(t==='ENGLISH MEANING')t='HOW THEY DIFFER';
   else if(t===VT){var k=this.getTransform().a,BW=this.canvas.width/k,asp=this.canvas.width/this.canvas.height,CW=BW-136,max=asp>=1.45?Math.round((CW-40)*.42):CW,w=this.measureText(t).width;
    if(w>max+1){this.save();this.translate(x,0);this.scale(max/w,1);ft.call(this,t,0,y);this.restore();return;}}
  }catch(e){}}
  return ft.call(this,t,x,y,mw);};
 new MutationObserver(function(){if(VON&&!document.querySelector('.vc-ov'))VON=false;}).observe(document.documentElement,{childList:true,subtree:true});})();

function favOf(){return ls(FAV,{});}
function noteOf(){return ls(NT,{});}
function openNoteEditor(i,onSave){
 if(NOTEX)NOTEX();var g=GR[i],cur=noteOf()[i]||'',bo=document.body.style.overflow;
 var area=h('textarea',{class:'lbn-area',rows:'7',maxlength:'800',placeholder:'Write what helps you tell these words apart…','aria-label':'Your note'});area.value=cur;
 var count=h('span',{class:'lbn-count'}),upd=function(){count.textContent=area.value.length+' / 800';};area.addEventListener('input',upd);upd();
 var save=h('button',{type:'button',class:'lbn-save',onclick:function(){var o=noteOf();if(area.value.trim())o[i]=area.value;else delete o[i];ss(NT,o);save.classList.add('ok');save.textContent='Saved ✓';onSave&&onSave();setTimeout(close,420);}},'Save note');
 var clr=cur.trim()?h('button',{type:'button',class:'lbn-clear',onclick:function(){area.value='';upd();area.focus({preventScroll:true});}},'Clear'):null;
 var box=h('div',{class:'lbn-card',role:'dialog','aria-modal':'true','aria-label':'Note'},
  h('div',{class:'lbn-h'},h('span',{class:'lbn-ic',html:SVG.note}),h('div',null,h('small',null,'YOUR NOTE'),h('b',null,title(g))),h('button',{type:'button',class:'lbn-x','aria-label':'Close',onclick:function(){close();}},'×')),
  area,h('div',{class:'lbn-f'},count,clr,h('button',{type:'button',class:'lbn-cancel',onclick:function(){close();}},'Cancel'),save));
 var ov=h('div',{class:'lbn-ov'},h('div',{class:'lbn-scrim',onclick:function(){close();}}),box);
 function onk(e){if(e.key==='Escape'){e.stopPropagation();close();}}
 function close(){document.removeEventListener('keydown',onk,true);ov.remove();document.body.style.overflow=bo;NOTEX=null;}
 document.body.style.overflow='hidden';document.body.append(ov);document.addEventListener('keydown',onk,true);NOTEX=close;
 setTimeout(function(){try{area.focus({preventScroll:true});}catch(e){}},60);}

function wordPanel(m){
 var f=lookup(m.w),p=h('div',{class:'mcw-wd'});
 if(!f){p.append(h('div',{class:'row'},m.p?h('span',{class:'pill brand'},m.p):null),h('div',{class:'mcw-wt'},m.w.toLowerCase()),
  m.g?h('div',{class:'mean iqx-mean'},h('div',null,h('span',{class:'lab',style:'font-family:var(--f-ui)'},'Bangla meaning'),h('div',{class:'bnv'},m.g))):null,
  h('div',{class:'mcw-none'},'This word has no lesson card in the app yet. See the details above.'));return p;}
 var w=f.w;
 p.append(h('div',{class:'row'},h('span',{class:'pill brand'},w.t||m.p),h('span',{class:'pill good'},NAMES[f.id])),
  h('div',{class:'mcw-wt'},w.w.toLowerCase()),w.p?h('div',{class:'pron'},'/ '+w.p+' /'):null,
  h('div',{class:'mean iqx-mean'},
   h('div',null,h('span',{class:'lab'},'English meaning'),h('div',{class:'en'},w.d||'')),
   h('div',null,h('span',{class:'lab',style:'font-family:var(--f-ui)'},'Bangla meaning'),h('div',{class:'bnv'},w.b||''))));
 var x=(w.x||[])[0];if(x&&x.s)p.append(h('div',{class:'exs'},h('div',{class:'ex'},x.s.map(function(sg){return sg[0]==='t'?sg[1]:sg[0]==='h'?h('mark',null,sg[1]):h('span',{class:'gw'},sg[1],h('span',{class:'g'},sg[2]));}))));
 return p;}

function cardFor(i){
 var g=GR[i],hue=(205+i*23)%360,fav=!!favOf()[i],hasNote=!!(noteOf()[i]||'').trim();
 var card=h('article',{class:'card wcard lw iqx-card mcw-card',style:'--h:'+hue});
 ghosts(card,g.m[0].w,null);
 var star=h('button',{type:'button',class:'iqb-star'+(fav?' on':''),'aria-pressed':String(fav),'aria-label':fav?'Remove from favorites':'Add to favorites',title:fav?'Remove from favorites':'Add to favorites',html:SVG.star,
  onclick:function(e){e.stopPropagation();var o=favOf(),on=!o[i];if(on)o[i]=1;else delete o[i];ss(FAV,o);star.classList.toggle('on',on);star.setAttribute('aria-pressed',String(on));star.title=star.ariaLabel=on?'Remove from favorites':'Add to favorites';}});
 var dot=h('i',{class:'dot'});dot.hidden=!hasNote;
 var nb=h('button',{type:'button',class:'say tgb lb-note mcw-nb','aria-label':'Your note for this word',title:'Note',onclick:function(e){e.stopPropagation();openNoteEditor(i,function(){dot.hidden=!(noteOf()[i]||'').trim();});}});nb.append(h('img',{src:NOTE_IMG,alt:'',draggable:'false'}),dot);
 var vw=vword(g),vb=null;
 try{vb=h('button',{type:'button',class:'vcdl mcw-v',title:'Save vocabulary card as an image','aria-label':'Save the vocabulary card of '+title(g)+' as an image',html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15m0 0-6-6m6 6 6-6"></path></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3.5"></rect><circle cx="9" cy="10" r="1.8"></circle><path d="m21 16-4.6-4.6a1.5 1.5 0 0 0-2.1 0L6 19.5"></path></svg>',onclick:function(e){e.stopPropagation();VT=vw.w.toLowerCase();VON=true;window.VCard.open(vw,{folder:"Magoosh \u00B7 Confusing words",ref:'magoosh-confusing'});}});}catch(e){}
 card.append(h('div',{class:'mcw-tg'},star,nb,vb));
 var words=h('div',{class:'mcw-words'}),panel=h('div',{class:'mcw-slot'});
 var btns=[];
 g.m.forEach(function(m,j){
  if(j)words.append(h('span',{class:'mcw-vs','aria-hidden':'true'},g.m.length>2?'/':'vs'));
  var b=h('button',{type:'button',class:'word mcw-w'+(SEL===j?' on':''),'aria-expanded':String(SEL===j),onclick:function(){SEL=(SEL===j?-1:j);btns.forEach(function(x,q){x.classList.toggle('on',q===SEL);x.setAttribute('aria-expanded',String(q===SEL));});fill();if(SEL>=0)setTimeout(function(){try{panel.scrollIntoView({behavior:'smooth',block:'nearest'});}catch(e){}},60);}},
   h('span',{class:'mcw-wn'},m.w.toLowerCase()),m.p?h('small',null,m.p):null);
  btns.push(b);words.append(b);});
 function fill(){panel.replaceChildren();if(SEL>=0){var pn=wordPanel(g.m[SEL]);panel.append(pn);}else panel.append(h('div',{class:'mcw-hint'},'Tap a word above to see its details.'));}
 card.append(h('div',{class:'head'},h('div',{class:'stack',style:'gap:10px'},h('div',{class:'row'},h('span',{class:'pill brand'},'Confusing words')),words)));
 card.append(h('div',{class:'exs mcw-det'},h('span',{class:'lab'},'Details'),h('div',{class:'ex mcw-story'},segDom(g.s))));
 card.append(panel);fill();
 return card;}

var body=null,cnt=null;
function show(i,dir){
 IDX=(i+GR.length)%GR.length;SEL=-1;
 var c=cardFor(IDX);if(dir)c.classList.add(dir>0?'mcw-in-r':'mcw-in-l');
 body.replaceChildren(c);body.scrollTop=0;cnt.textContent=(IDX+1)+' / '+GR.length;
 try{sessionStorage.setItem('iqx.mcw.i',String(IDX));}catch(e){}}
function openRoot(){
 if(ROOT)return;
 var start=0;try{start=+sessionStorage.getItem('iqx.mcw.i')||0;}catch(e){}
 cnt=h('span',{class:'mcw-cnt'});
 body=h('div',{class:'mcw-body'});
 var top=h('div',{class:'mcw-top'},h('button',{type:'button',class:'iconbtn','aria-label':'Back',onclick:back,html:SVG.arrow}),h('b',null,'Confusing words'),h('span',{class:'mcw-sp'}),
  cnt);
 ROOT=h('div',{class:'mcw-root',role:'dialog','aria-label':'Confusing words'},top,body,
  h('button',{type:'button',class:'mcw-fl l','aria-label':'Previous card',onclick:function(){show(IDX-1,-1);},html:SVG.back}),
  h('button',{type:'button',class:'mcw-fl r','aria-label':'Next card',onclick:function(){show(IDX+1,1);},html:SVG.next}));
 var x0=0,y0=0,t0=0,drag=false;
 body.addEventListener('touchstart',function(e){if(e.touches.length!==1)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now();drag=true;},{passive:true});
 body.addEventListener('touchend',function(e){if(!drag)return;drag=false;var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5&&Date.now()-t0<900)show(IDX+(dx<0?1:-1),dx<0?1:-1);},{passive:true});
 var mx=null;body.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')mx=[e.clientX,e.clientY];});
 body.addEventListener('pointerup',function(e){if(e.pointerType!=='mouse'||!mx)return;var dx=e.clientX-mx[0],dy=e.clientY-mx[1];mx=null;if(Math.abs(dx)>90&&Math.abs(dx)>Math.abs(dy)*2&&!getSelection().toString())show(IDX+(dx<0?1:-1),dx<0?1:-1);});
 document.addEventListener('keydown',onk,true);
 document.body.append(ROOT);document.documentElement.classList.add('mcw-open');
 show(start,0);
 try{history.pushState({mcw:1},'');PUSHED=true;}catch(e){PUSHED=false;}
}
function onk(e){if(!ROOT)return;if(document.querySelector('.lbn-ov,.vc-ov'))return;
 if(e.key==='Escape'){e.stopPropagation();back();}
 else if(e.key==='ArrowRight'){show(IDX+1,1);}else if(e.key==='ArrowLeft'){show(IDX-1,-1);}}
function closeRoot(){if(!ROOT)return;document.removeEventListener('keydown',onk,true);ROOT.remove();ROOT=null;PUSHED=false;document.documentElement.classList.remove('mcw-open');}
function back(){if(PUSHED){try{history.back();return;}catch(e){}}closeRoot();}
window.__mcwPop=function(){if(!ROOT)return false;closeRoot();return true;};

/* the button beside "Table matching" in the Magoosh folder */
function mount(){
 var a=window.__IQAPP;if(!a||!a.S||a.S.screen!=='folder')return;
 var m=document.querySelector('main');if(!m||!/magoosh/i.test((m.querySelector('.hero-folder')||{}).textContent||''))return;
 var t=m.querySelector('.mtwrap .mttog');if(!t||m.querySelector('.mcw-open-btn'))return;
 var row=t.parentNode;if(!row.classList.contains('mtrow')){row=h('div',{class:'mtrow mcw-row'});t.before(row);row.append(t);}
 row.append(h('button',{type:'button',class:'mttog mcw-open-btn',onclick:function(e){e.stopPropagation();openRoot();}},h('span',{html:SVG.grid,style:'display:inline-flex'}),'Confusing words'));}

var ra=0;function tick(){cancelAnimationFrame(ra);ra=requestAnimationFrame(function(){try{decorate();mount();}catch(e){}});}
function boot(){new MutationObserver(tick).observe(document.body,{childList:true,subtree:true});tick();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.IQMGN={open:openRoot,groups:GR,notes:NOTES};
})();
