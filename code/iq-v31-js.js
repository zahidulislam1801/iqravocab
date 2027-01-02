
(function(){
'use strict';
if(window.IQV31)return;window.IQV31=1;

/* ---------- tiny helpers ---------- */
function h(tag,attrs){
  var e=document.createElement(tag);
  for(var k in (attrs||{})){var v=attrs[k];
    if(k==='html')e.innerHTML=v;
    else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);
    else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v);}
  for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null)continue;
    (Array.isArray(c)?c:[c]).forEach(function(x){if(x!=null)e.append(x.nodeType?x:document.createTextNode(x));});}
  return e;
}
function lsGet(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function svg(p){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';}
function toast(m){try{if(typeof window.IQX_toast==='function')return window.IQX_toast(m);}catch(e){}
  var t=h('div',{class:'iqb-toast',role:'status'},m);document.body.append(t);setTimeout(function(){t.remove();},2600);}
var CHEV='<path d="m6 9 6 6 6-6"/>';

/* =====================================================================
   A · SIDE MENU: compile every group into a category that opens its own options
   ===================================================================== */
var CATS={
  'library':{id:'library',t:'Library',s:'Tags and the words under each',c:'#0f766e',i:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>'},
  'learning':{id:'learning',t:'Learning',s:'Meanings, hints, pronunciation, timer',c:'#2563eb',sw:1,i:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3h6c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2z"/>'},
  'appearance':{id:'appearance',t:'Appearance',s:'Theme, dark mode, text size, fonts',c:'#9333ea',i:'<path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 1.6-2.1-.4-1.1.3-2.4 1.6-2.4H17a4 4 0 0 0 4-4A9 9 0 0 0 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/>'},
  'sound and motivation':{id:'sound',t:'Sound & motivation',s:'Effects, motivation, celebration',c:'#ea580c',sw:1,i:'<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/>'},
  'reminders':{id:'reminders',t:'Reminders',s:'Word of the day, study, Friday',c:'#db2777',i:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'},
  'your data':{id:'data',t:'Your data',s:'Backup, restore, reset',c:'#475569',i:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>'},
  'support':{id:'support',t:'Support',s:'Ask a question or report a problem',c:'#059669',i:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.2-4.4A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4"/>'}
};
function catSummary(cat,grp){
  if(cat.id==='reminders'){var r=remCfg();return r.on?'On · word '+r.wotd+' · study '+r.study:'Off · tap to set up';}
  if(cat.sw){var rows=grp.querySelectorAll('.mrow[role="switch"]'),on=0;for(var i=0;i<rows.length;i++)if(rows[i].getAttribute('aria-checked')==='true')on++;
    return rows.length?on+' of '+rows.length+' switched on':cat.s;}
  return cat.s;
}
function makeCat(cat,grp,before){
  var head=h('button',{class:'mcat-h',type:'button','aria-expanded':'false'},
    h('span',{class:'mcat-ic',html:svg(cat.i)}),
    h('span',{class:'mcat-t'},h('b',null,cat.t),h('small',null,catSummary(cat,grp))),
    h('span',{class:'mcat-chev',html:svg(CHEV)}));
  var box=h('section',{class:'mcat','data-cat':cat.id,style:'--c:'+cat.c},head,
    h('div',{class:'mcat-p'},h('div',{class:'mcat-in'},grp)));
  head.addEventListener('click',function(){
    var open=!box.hasAttribute('data-open'),body=box.parentNode;
    [].forEach.call(body.querySelectorAll('.mcat[data-open]'),function(o){if(o!==box){o.removeAttribute('data-open');o.querySelector('.mcat-h').setAttribute('aria-expanded','false');}});
    if(open){box.setAttribute('data-open','');head.setAttribute('aria-expanded','true');
      setTimeout(function(){try{box.scrollIntoView({block:'nearest',behavior:'smooth'});}catch(e){}},260);}
    else{box.removeAttribute('data-open');head.setAttribute('aria-expanded','false');}
    refreshSummaries(body);
  });
  box.__cat=cat;box.__grp=grp;
  if(before&&before.parentNode)before.parentNode.insertBefore(box,before);
  return box;
}
function refreshSummaries(scope){
  [].forEach.call((scope||document).querySelectorAll('.mcat'),function(b){
    var s=b.querySelector('.mcat-t small');if(s&&b.__cat)s.textContent=catSummary(b.__cat,b.__grp);});
}
function organize(drawer){
  var body=drawer.querySelector('.mbody');if(!body)return;
  var kids=[].slice.call(body.children),cur=null,dataBox=null,have={};
  kids.forEach(function(k){
    if(k.classList.contains('msec')){cur=k.textContent.trim().toLowerCase();}
    else if(k.classList.contains('mgrp')&&cur&&CATS[cur]){
      var mk=document.createComment('');k.parentNode.insertBefore(mk,k);var box=makeCat(CATS[cur],k,mk);mk.remove();have[CATS[cur].id]=box;if(CATS[cur].id==='data')dataBox=box;cur=null;}
  });
  if(!body.querySelector('.mcat[data-cat="reminders"]')&&body.querySelector('.mcat')){
    var g=remBuild();var box=makeCat(CATS.reminders,g,dataBox);
    if(!dataBox)body.append(box);
  }
  /* the Change Font row now leads to the master font + fine-tuning */
  var vf=drawer.querySelector('.mrow.mvf .mt small');
  if(vf&&!vf.__v31){vf.__v31=1;vf.textContent='Fonts, size up to 250 % and colour for every text of the learning cards';}
  refreshSummaries(body);
}
function scanMenu(){
  var d=document.querySelector('.mdrawer');if(!d)return;
  if(!d.__v31){d.__v31=1;
    d.addEventListener('click',function(){setTimeout(function(){refreshSummaries(d);},80);},true);
    new MutationObserver(function(){if(d.querySelector('.mbody>.mgrp,.mbody>.msec'))organize(d);}).observe(d.querySelector('.mbody')||d,{childList:true});}
  organize(d);
}

/* =====================================================================
   B · MASTER FONT: fine-tune every lesson-card text + smart colours
   ===================================================================== */
var FT=[
 {k:'word',n:'Word',sub:'The big word at the top of the card',g:'zw',sel:'.word,.opt .ow,.copt .cw,.lcard .lw,.missed .mrow b,.rvt,.rvcard .rvwd'},
 {k:'pron',n:'Pronunciation',sub:'The sounds-like line under the word',sel:'.pron,.rvpr'},
 {k:'tag',n:'Word type',sub:'The small noun / verb / adjective tag',sel:'.wcard .head .pill:not(.bx-btn)'},
 {k:'lab',n:'Section labels',sub:'“English meaning” and “Bangla meaning” captions',sel:'.mean .lab'},
 {k:'en',n:'English meaning',sub:'The meaning box and definitions',g:'zs',sel:'.mean .en,.deftext,.lcard .lm'},
 {k:'bn',n:'Bangla meaning',sub:'Bangla meanings and Bangla words',g:'zb',sel:'.bnv,.lcard .lb,.opt .ob,.copt .ob,.rvcard .rvb p.bn'},
 {k:'ex',n:'Example sentences',sub:'Every example sentence',g:'zs',sel:'.exs .ex,.sent,.exsent,.copt .t,.lcard .lx,.rvex'},
 {k:'mk',n:'Highlighted word',sub:'The word marked inside sentences',nosize:1,sel:'.ex mark,.sent mark,.exsent mark,.dbox mark,.exsent .hw'},
 {k:'syn',n:'Synonym / antonym',sub:'The small word chips',sel:'.rel .rchip'},
 {k:'det',n:'Word details',sub:'Meaning, Bangla, example and note inside a synonym',g:'zs',sel:'.dbox .dm,.dbox .dbn,.dbox .dx,.dbox .note'}
];
/* deep colours most people choose for reading text */
var DEEP=[['#111827','Ink'],['#1e3a8a','Navy'],['#1d4ed8','Royal blue'],['#0f766e','Teal'],['#14532d','Forest'],['#be123c','Crimson'],
  ['#7f1d1d','Maroon'],['#9a3412','Burnt orange'],['#78350f','Brown'],['#6b21a8','Purple'],['#3730a3','Indigo'],['#334155','Slate']];
/* one tap colours every text together */
var PALS=[
 {n:'Classic ink',c:{word:'#111827',pron:'#334155',tag:'#1e3a8a',lab:'#334155',en:'#111827',bn:'#1e3a8a',ex:'#1f2937',mk:'#78350f',syn:'#14532d',det:'#1f2937'}},
 {n:'Ocean',c:{word:'#0c4a6e',pron:'#155e75',tag:'#0f766e',lab:'#155e75',en:'#0c4a6e',bn:'#0f766e',ex:'#1e3a5f',mk:'#9a3412',syn:'#0f766e',det:'#1e3a5f'}},
 {n:'Forest',c:{word:'#14532d',pron:'#3f6212',tag:'#166534',lab:'#3f6212',en:'#14532d',bn:'#166534',ex:'#1c3d27',mk:'#78350f',syn:'#166534',det:'#1c3d27'}},
 {n:'Royal',c:{word:'#3730a3',pron:'#6b21a8',tag:'#6b21a8',lab:'#4c1d95',en:'#312e81',bn:'#6b21a8',ex:'#1e1b4b',mk:'#be123c',syn:'#3730a3',det:'#1e1b4b'}},
 {n:'Sunset',c:{word:'#7f1d1d',pron:'#9a3412',tag:'#9a3412',lab:'#78350f',en:'#7f1d1d',bn:'#9a3412',ex:'#431407',mk:'#6b21a8',syn:'#9a3412',det:'#431407'}},
 {n:'Midnight',c:{word:'#0f172a',pron:'#334155',tag:'#1e293b',lab:'#475569',en:'#0f172a',bn:'#1d4ed8',ex:'#1e293b',mk:'#be123c',syn:'#334155',det:'#1e293b'}}
];
var FT_KEY='iqra.vf2';
function clampN(x,a,b,d){x=+x;return x>=a&&x<=b?Math.round(x):d;}
function ftGet(){var v=lsGet(FT_KEY,{})||{};return {m:clampN(v.m,70,250,100),s:v.s||{},c:v.c||{}};}
function ftSet(v){lsSet(FT_KEY,v);ftApply();}
var ftStyle=null;
function ftCSS(){
  if(ftStyle)return;
  var css='',P='html:root:root[data-vf][data-ft] #app ',D=[];
  FT.forEach(function(f){
    var sel=f.sel.split(',').map(function(s){return s.trim();}).join(',');
    if(!f.nosize)css+=P+':is('+sel+'){zoom:calc(var(--ft-m,1)*var(--ft-s-'+f.k+',1)'+(f.g?'*var(--vf-'+f.g+',1)':'')+')}\n';
    css+='html:root:root[data-vf][data-ftc-'+f.k+'] #app :is('+sel+'){color:var(--ft-ce-'+f.k+')!important}\n';
    D.push(f.k);
  });
  var a='',b='';
  D.forEach(function(k){a+='--ft-ce-'+k+':color-mix(in srgb,var(--ft-c-'+k+') 38%,#fff);';b+='--ft-ce-'+k+':var(--ft-c-'+k+');';});
  css+='html{'+b+'}\n:root[data-theme="dark"]{'+a+'}\n@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){'+a+'}}\n';
  /* the live preview inside the dialog */
  FT.forEach(function(f){css+='.ft-pv [data-k="'+f.k+'"]{'+(f.nosize?'':'zoom:calc(var(--ft-m,1)*var(--ft-s-'+f.k+',1));')+'color:var(--ft-ce-'+f.k+',var(--ftd-'+f.k+'))}\n';});
  ftStyle=h('style',{id:'iq-v31-ft'});ftStyle.textContent=css;document.head.append(ftStyle);
}
function ftApply(){
  ftCSS();
  var v=ftGet(),r=document.documentElement,st=r.style,any=false;
  if(v.m!==100){st.setProperty('--ft-m',String(v.m/100));any=true;}else st.removeProperty('--ft-m');
  FT.forEach(function(f){
    var s=v.s[f.k];if(!f.nosize&&s&&s!==100){st.setProperty('--ft-s-'+f.k,String(s/100));any=true;}else st.removeProperty('--ft-s-'+f.k);
    var c=v.c[f.k];if(c){st.setProperty('--ft-c-'+f.k,c);r.setAttribute('data-ftc-'+f.k,'1');any=true;}else{st.removeProperty('--ft-c-'+f.k);r.removeAttribute('data-ftc-'+f.k);}
  });
  if(any)r.setAttribute('data-ft','1');else r.removeAttribute('data-ft');
}
function ftSection(){
  var sel=FT[0].k,open=false;
  var chips={},pv={},sec;
  var pvBox=h('div',{class:'ft-pv','aria-label':'Live preview'},
    h('div',{class:'t'},h('span',{class:'pl','data-k':'tag'},'noun')),
    h('div',{class:'w','data-k':'word'},'eminent'),
    h('div',{class:'p','data-k':'pron'},'/ EM uh nunt /'),
    h('div',{class:'lb','data-k':'lab'},'English meaning'),
    h('div',{class:'e','data-k':'en'},'famous and respected; outstanding'),
    h('div',{class:'b','data-k':'bn'},'বিশিষ্ট; খ্যাতনামা'),
    h('div',{class:'x','data-k':'ex',html:'An <mark data-k="mk">eminent</mark> scientist spoke at the hall.'}),
    h('span',{class:'sy','data-k':'syn'},'distinguished'),
    h('div',{class:'d','data-k':'det'},'notable; highly regarded in a field'));
  var defs={word:'var(--ink)',pron:'var(--ink-2)',tag:'var(--brand)',lab:'var(--ink-3)',en:'var(--ink)',bn:'var(--brand)',ex:'var(--ink)',mk:'var(--ink)',syn:'var(--good-ink)',det:'var(--ink-2)'};
  FT.forEach(function(f){pvBox.style.setProperty('--ftd-'+f.k,defs[f.k]);});
  [].forEach.call(pvBox.querySelectorAll('[data-k]'),function(n){n.style.cursor='pointer';
    n.addEventListener('click',function(e){e.stopPropagation();pick(n.getAttribute('data-k'));});});
  /* master size */
  var mOut=h('b',{class:'vfz-v','aria-hidden':'true'}),mR=h('input',{type:'range',min:'70',max:'250',step:'5',class:'vfz-r','aria-label':'All text size'});
  mR.addEventListener('input',function(){var v=ftGet();v.m=+mR.value;ftSet(v);paint();});
  var master=h('div',null,h('div',{class:'ft-lbl',style:'margin-bottom:6px'},'All text together'),
    h('div',{class:'vfz'},h('span',{class:'vfz-a s','aria-hidden':'true'},'A'),mR,h('span',{class:'vfz-a l','aria-hidden':'true'},'A'),mOut));
  /* chips */
  var chipRow=h('div',{class:'ft-chips',role:'group','aria-label':'Choose the text to adjust'});
  FT.forEach(function(f){var b=h('button',{class:'ft-chip',type:'button','aria-pressed':'false',onclick:function(){pick(f.k);}},h('i'),f.n);chips[f.k]=b;chipRow.append(b);});
  /* editor */
  var eT=h('h5'),eS=h('p',{class:'sub'}),sOut=h('b',{class:'vfz-v','aria-hidden':'true'}),sR=h('input',{type:'range',min:'50',max:'250',step:'5',class:'vfz-r'});
  sR.addEventListener('input',function(){var v=ftGet();v.s[sel]=+sR.value;if(v.s[sel]===100)delete v.s[sel];ftSet(v);paint();});
  var sizeBox=h('div',null,h('div',{class:'ft-lbl',style:'margin-bottom:6px'},'Size'),
    h('div',{class:'vfz'},h('span',{class:'vfz-a s','aria-hidden':'true'},'A'),sR,h('span',{class:'vfz-a l','aria-hidden':'true'},'A'),sOut));
  var swBox=h('div',{class:'ft-sw',role:'group','aria-label':'Colour'});
  function setColor(c){var v=ftGet();if(c)v.c[sel]=c;else delete v.c[sel];ftSet(v);paint();}
  var auto=h('button',{class:'auto',type:'button',title:'Automatic (theme colour)','aria-label':'Automatic colour',onclick:function(){setColor('');}},'Auto');
  swBox.append(auto);
  DEEP.forEach(function(d){swBox.append(h('button',{type:'button',style:'--c:'+d[0],title:d[1],'aria-label':d[1],'data-c':d[0],onclick:function(){setColor(d[0]);}}));});
  var ci=h('input',{type:'color',value:'#1e3a8a','aria-label':'Any colour'});
  ci.addEventListener('input',function(){setColor(ci.value);});
  swBox.append(h('button',{class:'cust',type:'button',title:'Any colour','aria-label':'Pick any colour'},ci));
  var allBtn=h('button',{class:'ft-btn',type:'button',onclick:function(){var v=ftGet(),c=v.c[sel];if(!c){toast('Choose a colour first');return;}FT.forEach(function(f){v.c[f.k]=c;});ftSet(v);paint();toast('Colour applied to every text');}},'Use this colour for all text');
  var rstBtn=h('button',{class:'ft-btn',type:'button',onclick:function(){var v=ftGet();delete v.s[sel];delete v.c[sel];ftSet(v);paint();}},'Reset this text');
  var editor=h('div',{class:'ft-ed'},eT,eS,sizeBox,h('div',null,h('div',{class:'ft-lbl',style:'margin-bottom:8px'},'Colour'),swBox),h('div',{class:'ft-row2'},allBtn,rstBtn));
  /* smart palettes */
  var palBox=h('div',{class:'ft-pals'});
  PALS.forEach(function(p){
    var sp=h('span');['word','bn','ex','mk','syn'].forEach(function(k){sp.append(h('i',{style:'background:'+p.c[k]}));});
    palBox.append(h('button',{class:'ft-pal',type:'button',onclick:function(){var v=ftGet();v.c=Object.assign({},p.c);ftSet(v);paint();toast(p.n+' colours applied');}},sp,p.n));});
  var resetAll=h('button',{class:'ft-btn',type:'button',onclick:function(){lsSet(FT_KEY,{});ftApply();paint();toast('Fine-tuning reset');}},'Reset all fine-tuning');
  var body=h('div',{class:'ft-in'},pvBox,master,
    h('div',null,h('div',{class:'ft-lbl',style:'margin-bottom:8px'},'Smart colour sets · one tap'),palBox),
    h('div',null,h('div',{class:'ft-lbl',style:'margin-bottom:8px'},'Fine-tune one text · tap it above or choose here'),chipRow),editor,resetAll,
    h('p',{class:'ft-note'},'Applies instantly to every learning, practice and flash card. Deep colours are automatically brightened in dark mode so they stay readable. PDF, worksheet and V-card keep their own separate settings.'));
  var head=h('button',{class:'ft-head',type:'button','aria-expanded':'false',onclick:function(){open=!open;
      if(open)sec.setAttribute('data-open','');else sec.removeAttribute('data-open');head.setAttribute('aria-expanded',String(open));}},
    h('span',{class:'ft-i',html:svg('<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h2"/><path d="M10 17h10"/><circle cx="8" cy="17" r="2"/>')}),
    h('span',{style:'min-width:0'},h('b',null,'Fine-tune every text & colour'),h('small',null,'Size up to 250 % and colour for each part of the card')),
    h('span',{class:'mcat-chev',html:svg(CHEV)}));
  sec=h('div',{class:'ft-sec'},head,h('div',{class:'ft-body'},body));
  function pick(k){sel=k;paint();}
  function paint(){
    var v=ftGet(),f=FT.filter(function(x){return x.k===sel;})[0];
    mR.value=String(v.m);mR.style.setProperty('--p',((v.m-70)/180*100)+'%');mOut.textContent=v.m+'%';
    FT.forEach(function(x){var b=chips[x.k];b.setAttribute('aria-pressed',String(x.k===sel));
      var c=v.c[x.k];if(c)b.firstChild.style.setProperty('--sw',c);else b.firstChild.style.removeProperty('--sw');});
    eT.textContent=f.n;eS.textContent=f.sub;
    sizeBox.style.display=f.nosize?'none':'';
    var s=v.s[sel]||100;sR.value=String(s);sR.style.setProperty('--p',((s-50)/200*100)+'%');sOut.textContent=s+'%';sR.setAttribute('aria-label',f.n+' size');
    var cur=(v.c[sel]||'').toLowerCase();
    [].forEach.call(swBox.querySelectorAll('button[data-c]'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-c')===cur));});
    auto.setAttribute('aria-pressed',String(!cur));
    if(cur)ci.value=cur;
    pvBox.querySelectorAll('[data-k]').forEach(function(n){n.style.outline=n.getAttribute('data-k')===sel?'2px dashed var(--brand)':'';n.style.outlineOffset='3px';n.style.borderRadius='6px';});
  }
  paint();
  return sec;
}
function scanFont(){
  var m=document.querySelector('.vfm');if(!m||m.__v31)return;m.__v31=1;
  var panel=m.querySelector('.vfpanel');if(!panel)return;
  panel.append(ftSection());
  var hint=m.querySelector('.vfm-h p');if(hint)hint.textContent='Master font for the vocabulary learning, practice and flash cards. PDF, worksheet and V-card have their own separate settings.';
}

/* =====================================================================
   C · REMINDERS: word of the day · study · Friday (Jumu'ah, istighfar, sunnahs)
   ===================================================================== */
var REM_KEY='iqra.rem';
function remCfg(){var v=lsGet(REM_KEY,{})||{};
  return {on:!!v.on,wotd:/^\d\d:\d\d$/.test(v.wotd)?v.wotd:'08:00',study:/^\d\d:\d\d$/.test(v.study)?v.study:'20:00',fri:true,fired:v.fired||{}};}
function remSave(c){lsSet(REM_KEY,c);}
var STUDY=[
 ['Sunday · fresh start','A new week begins. Learn five new words today and make this week count.'],
 ['Monday · steady steps','Ten calm minutes with your vocabulary beats an hour of rushing. Open IQRA VOCAB.'],
 ['Tuesday · revise','Yesterday’s words are fading — a quick review now will lock them in.'],
 ['Wednesday · halfway','Midweek check: finish today’s set and clear your due reviews.'],
 ['Thursday · practise','Test yourself today with Fill the gaps or Closest meaning. Practice makes it permanent.'],
 ['Friday · light & sweet','Keep your streak alive with a short study session before the day ends.'],
 ['Saturday · weekly boost','Look back at the week’s words and revise the weak ones. Small effort, big memory.']
];
var FRI=[
 {id:'fri-a',t:'08:30',title:'Jumu’ah Mubarak',body:'Today is the best day of the week. Renew your intention for Jumu’ah and keep this day special with good deeds.'},
 {id:'fri-b',t:'12:00',title:'Sunnahs of Jumu’ah',body:'Ghusl, clean best clothes, perfume and miswak · go early to the masjid · recite Surah Al-Kahf · send abundant salawat upon the Prophet ﷺ.'},
 {id:'fri-c',t:'16:30',title:'Istighfar · the last hour of Friday',body:'Say “Astaghfirullah” again and again and make du’a — the closing hour of Friday is a time of hope. Ask Allah for what you need.'}
];
function wotdMsg(off){
  try{var o=window.IQR&&IQR.wotd&&IQR.wotd(off);var w=o&&o.w;
    if(w){var nm=String(w.w||'').toLowerCase();nm=nm.charAt(0).toUpperCase()+nm.slice(1);
      var pos={v:'verb',n:'noun',adj:'adjective',adv:'adverb',prep:'preposition'}[w.t]||w.t||'';
      return ['Word of the day · '+nm,(w.p?'/'+w.p+'/ ':'')+(pos?'('+pos+') ':'')+'— '+(w.d||'')+(w.b?'\n'+w.b:'')];}
  }catch(e){}
  return ['Word of the day','Your word of the day is waiting in IQRA VOCAB.'];
}
/* APK: phone notifications through @capacitor/local-notifications (IqRemind). Null in browsers and older APKs. */
function lnp(){var C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()&&C.isPluginAvailable&&C.isPluginAvailable('LocalNotifications')&&C.Plugins.LocalNotifications||null;}
var LNSTATE='default',LNQ=Promise.resolve();
function lnState(p){var d=p&&p.display;LNSTATE=d==='granted'?'granted':d==='denied'?'denied':'default';return LNSTATE;}
function lnPerm(ask){var L=lnp();return (ask?L.requestPermissions():L.checkPermissions()).then(lnState);}
/* fixed ids: 7101-7190 word of the day (one per coming day, each with that day's word; refreshed on every app start),
   7011-7017 study (Sun-Sat), 7021-7023 Friday. 7001 is the old repeating word reminder: only cancelled now. */
var WOTD_ID=7101,WOTD_DAYS=90;
function lnList(c){
  function one(id,title,body,t,weekday){var p=t.split(':'),on={hour:+p[0],minute:+p[1]};if(weekday)on.weekday=weekday;
    return {id:id,title:title,body:body,largeBody:body,schedule:{on:on,allowWhileIdle:true}};}
  var a=[],now=new Date(),hm=c.wotd.split(':');
  for(var d=0;d<WOTD_DAYS;d++){
    var when=new Date(now.getFullYear(),now.getMonth(),now.getDate()+d,+hm[0],+hm[1]);
    if(when<=now)continue;
    var m=wotdMsg(d);a.push({id:WOTD_ID+d,title:m[0],body:m[1],largeBody:m[1],schedule:{at:when,allowWhileIdle:true}});
  }
  STUDY.forEach(function(x,i){a.push(one(7011+i,x[0],x[1],c.study,i+1));});
  if(c.fri)FRI.forEach(function(f,i){a.push(one(7021+i,f.title,f.body,f.t,6));});
  return a;
}
function remSync(){
  var L=lnp();if(!L)return Promise.resolve();
  LNQ=LNQ.then(function(){
    var c=remCfg(),ids=[7001,7011,7012,7013,7014,7015,7016,7017,7021,7022,7023];
    for(var d=0;d<WOTD_DAYS;d++)ids.push(WOTD_ID+d);
    ids=ids.map(function(i){return {id:i};});
    return L.cancel({notifications:ids}).then(function(){if(!c.on)return;return lnPerm(false).then(function(p){if(p==='granted')return L.schedule({notifications:lnList(c)});});});
  }).catch(function(e){console.warn('reminders',e);toast('Could not set reminders');});
  return LNQ;
}
function notify(title,body,tag){
  var L=lnp();
  if(L){lnPerm(false).then(function(p){if(p!=='granted'){toast(title+' — '+body);return;}return L.schedule({notifications:[{id:7099,title:title,body:body,largeBody:body}]});}).catch(function(){toast(title+' — '+body);});return;}
  var o={body:body,tag:tag,icon:'icon-192.png',badge:'icon-192.png',lang:'en'};
  var fb=function(){try{new Notification(title,o);}catch(e){toast(title+' — '+body);}};
  try{
    if(!('Notification' in window)||Notification.permission!=='granted'){toast(title+' — '+body);return;}
    if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration){
      navigator.serviceWorker.getRegistration().then(function(r){if(r&&r.showNotification)r.showNotification(title,o);else fb();}).catch(fb);
    }else fb();
  }catch(e){toast(title+' — '+body);}
}
function dKey(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function at(d,t){var p=t.split(':');var x=new Date(d);x.setHours(+p[0],+p[1],0,0);return x;}
function remTick(){
  if(lnp())return; /* the phone shows them, even when the app is closed */
  var c=remCfg();if(!c.on)return;
  var now=new Date(),k=dKey(now),day=now.getDay(),list=[];
  var wm=wotdMsg();list.push({id:'wotd',t:c.wotd,title:wm[0],body:wm[1]});
  var sm=STUDY[day];list.push({id:'study',t:c.study,title:sm[0],body:sm[1]});
  if(day===5&&c.fri)FRI.forEach(function(f){list.push(f);});
  var changed=false;
  list.forEach(function(s){var due=at(now,s.t),late=now-due;
    if(late>=0&&late<9*3600e3&&!c.fired[k+'|'+s.id]){c.fired[k+'|'+s.id]=1;changed=true;notify(s.title,s.body,s.id);}});
  if(changed){Object.keys(c.fired).forEach(function(x){if(x.indexOf(k+'|')!==0)delete c.fired[x];});remSave(c);}
}
function remBuild(){
  var c=remCfg();
  var state=h('span',{class:'mrem-st'},h('i'),h('span'));
  function perm(){var p=lnp()?LNSTATE:'Notification' in window?Notification.permission:'unsupported';
    state.setAttribute('data-s',p);state.lastChild.textContent=p==='granted'?'Allowed':p==='denied'?(lnp()?'Blocked in phone settings':'Blocked in browser settings'):p==='unsupported'?'Not supported here':'Not asked yet';}
  var master=h('button',{class:'mrow',type:'button',role:'switch','aria-checked':String(c.on)},
    h('span',{class:'mt'},h('b',null,'Reminders'),h('small',null,'Word of the day, study reminder and Friday Jumu’ah')),h('span',{class:'msw'}));
  master.addEventListener('click',function(){
    var cfg=remCfg(),want=!cfg.on;
    var done=function(){cfg.on=want;remSave(cfg);master.setAttribute('aria-checked',String(cfg.on));perm();refreshSummaries(document);if(want){remTick();toast('Reminders on');}remSync();};
    if(lnp()){if(!want){done();return;}lnPerm(true).then(function(p){if(p==='granted')done();else{perm();toast('Allow notifications to get reminders');}}).catch(function(){toast('Could not ask for permission');});return;}
    if(want&&'Notification' in window&&Notification.permission==='default'){
      try{var r=Notification.requestPermission(function(){});if(r&&r.then)r.then(function(p){if(p==='granted')done();else{perm();toast('Allow notifications to get reminders');}});else setTimeout(function(){if(Notification.permission==='granted')done();else perm();},400);}catch(e){done();}
    }else if(want&&'Notification' in window&&Notification.permission==='denied'){perm();toast('Notifications are blocked in your browser settings');}
    else done();
  });
  function trow(label,sub,key){
    var inp=h('input',{class:'mtimein',type:'time',value:c[key],'aria-label':label+' time'});
    inp.addEventListener('change',function(){var cfg=remCfg();if(/^\d\d:\d\d$/.test(inp.value)){cfg[key]=inp.value;remSave(cfg);refreshSummaries(document);remSync();}});
    return h('div',{class:'mtime'},h('span',{class:'mt'},h('b',null,label),sub?h('small',null,sub):null),inp);}
  var test=h('button',{type:'button',onclick:function(){
      var go=function(){var m=wotdMsg();notify(m[0],m[1],'test');};
      if(lnp()){lnPerm(true).then(function(){perm();go();remSync();}).catch(go);return;}
      if('Notification' in window&&Notification.permission==='default'){try{Notification.requestPermission().then(function(){perm();go();});}catch(e){go();}}else go();}},'Send a test');
  var allow=h('button',{type:'button',onclick:function(){if(lnp()){lnPerm(true).then(function(){perm();remSync();}).catch(function(){});return;}if(!('Notification' in window)){toast('Notifications are not supported here');return;}
      try{Notification.requestPermission().then(function(){perm();});}catch(e){}}},'Allow notifications');
  perm();if(lnp())lnPerm(false).then(perm).catch(function(){});
  var g=h('div',{class:'mgrp'},master,trow('Word of the day','','wotd'),trow('Study reminder','','study'),
    h('div',{class:'mrem-btns'},allow,test,state));
  return g;
}


/* =====================================================================
   D · V-CARD · PDF · WORKSHEET: each engine keeps its OWN fine-tuning (size + colour)
   ===================================================================== */
var ENG={
 vc:{label:'Create vocabulary card',note:'Only for the V-card image. Lesson cards, PDF and worksheet are not affected.',items:[
  {k:'word',n:'Word',sub:'The big word',min:50,max:140},{k:'pron',n:'Pronunciation',sub:'The sounds-like line',min:50,max:140},
  {k:'tag',n:'Word type',sub:'The noun / verb tag',nosize:1},{k:'lab',n:'Section labels',sub:'English meaning, Bangla and example captions',nosize:1},
  {k:'en',n:'English meaning',sub:'Text inside the English box',min:60,max:120},{k:'bn',n:'Bangla meaning',sub:'Text inside the Bangla box',min:60,max:120},
  {k:'ex',n:'Example sentence',sub:'The sentence text',nosize:1},{k:'mk',n:'Highlighted word',sub:'The word marked in the sentence',nosize:1}]},
 pdf:{label:'Create PDF',note:'Only for this PDF engine. Its own “Fine-tune” sizes above still work too.',items:[
  {k:'word',n:'Word',sub:'The word of each entry',nosize:1},{k:'pron',n:'Pronunciation',sub:'The sounds-like text',nosize:1},{k:'tag',n:'Word type',sub:'The noun / verb tag',nosize:1},
  {k:'lab',n:'Section labels',sub:'Box captions',nosize:1},{k:'en',n:'English meaning',sub:'English meaning box',nosize:1},{k:'bn',n:'Bangla meaning',sub:'Bangla meaning box',nosize:1},
  {k:'ex',n:'Example sentences',sub:'Sentence text',nosize:1},{k:'mk',n:'Highlighted word',sub:'The word marked in sentences',nosize:1}]},
 ws:{label:'Create worksheet PDF',note:'Only for the worksheet engine. Meaning size also sizes the sentences.',items:[
  {k:'word',n:'Word',sub:'The word of each row',min:60,max:160},{k:'pron',n:'Pronunciation',sub:'The sounds-like text',nosize:1},{k:'tag',n:'Word type',sub:'The noun / verb tag',nosize:1},
  {k:'en',n:'Meanings & sentences',sub:'English meaning and sentence text',min:60,max:160},{k:'bn',n:'Bangla meaning',sub:'Bangla meaning text',nosize:1}]}
};
ENG.mc={label:'Create card',note:'Only for this card maker. Size changes re-fit the card automatically.',items:[
  {k:'ar',n:'Arabic text',sub:'Arabic verse or phrase',min:50,max:140},{k:'en',n:'English text',sub:'Translation, quote or main line',min:50,max:140},
  {k:'ref',n:'Reference',sub:'The small italic source line',min:50,max:140},{k:'txt',n:'Heading & body',sub:'Heading and other text lines',min:50,max:140},{k:'key',n:'Key point',sub:'The highlighted key-point box',min:50,max:140}]};
ENG.qc={label:'Create question card',note:'Only for the question card.',items:[
  {k:'sent',n:'Question sentence',sub:'The sentence to complete',nosize:1},{k:'ans',n:'Answer line',sub:'The correct option',nosize:1},
  {k:'en',n:'English explanation',sub:'Meaning under the answer',nosize:1},{k:'bn',n:'Bangla explanation',sub:'Bangla under the answer',nosize:1},{k:'lab',n:'Captions',sub:'COMPLETE THE SENTENCE / ANSWER',nosize:1}]};
ENG.ac={label:'Create analogy card',note:'Only for the analogy card.',items:[
  {k:'pair',n:'Word pair',sub:'The two words of the analogy',nosize:1},{k:'logic',n:'Analogy logic',sub:'The explanation text',nosize:1},{k:'lab',n:'Captions',sub:'The small heading captions',nosize:1}]};
var ALIAS={ar:'word',txt:'word',key:'en',ref:'pron',sent:'ex',ans:'word',pair:'word',logic:'en'};
var HOOKS={};
function engGet(id){var v=lsGet('iqra.ft.'+id,{})||{};return {s:v.s||{},c:v.c||{}};}
function engSet(id,v){lsSet('iqra.ft.'+id,v);try{if(HOOKS[id])HOOKS[id]();}catch(e){}}
function engFx(id){var v=engGet(id);return {z:function(k){var n=+v.s[k];return n>=30&&n<=300?n/100:1;},c:function(k,d){return /^#[0-9a-f]{6}$/i.test(v.c[k]||'')?v.c[k]:d;}};}
function engSection(id){
  var cfg=ENG[id],items=cfg.items,sel=items[0].k,open=false,sec,chips={};
  var chipRow=h('div',{class:'ft-chips',role:'group','aria-label':'Choose the text to adjust'});
  items.forEach(function(f){var b=h('button',{class:'ft-chip',type:'button','aria-pressed':'false',onclick:function(){sel=f.k;paint();}},h('i'),f.n);chips[f.k]=b;chipRow.append(b);});
  var eT=h('h5'),eS=h('p',{class:'sub'}),sOut=h('b',{class:'vfz-v','aria-hidden':'true'}),sR=h('input',{type:'range',step:'5',class:'vfz-r'});
  sR.addEventListener('input',function(){var v=engGet(id);v.s[sel]=+sR.value;if(v.s[sel]===100)delete v.s[sel];engSet(id,v);paint();});
  var sizeBox=h('div',null,h('div',{class:'ft-lbl',style:'margin-bottom:6px'},'Size'),h('div',{class:'vfz'},h('span',{class:'vfz-a s','aria-hidden':'true'},'A'),sR,h('span',{class:'vfz-a l','aria-hidden':'true'},'A'),sOut));
  var swBox=h('div',{class:'ft-sw',role:'group','aria-label':'Colour'});
  function setColor(c){var v=engGet(id);if(c)v.c[sel]=c;else delete v.c[sel];engSet(id,v);paint();}
  var auto=h('button',{class:'auto',type:'button',title:'Automatic (card theme colour)','aria-label':'Automatic colour',onclick:function(){setColor('');}},'Auto');
  swBox.append(auto);
  DEEP.forEach(function(d){swBox.append(h('button',{type:'button',style:'--c:'+d[0],title:d[1],'aria-label':d[1],'data-c':d[0],onclick:function(){setColor(d[0]);}}));});
  var ci=h('input',{type:'color',value:'#1e3a8a','aria-label':'Any colour'});ci.addEventListener('input',function(){setColor(ci.value);});
  swBox.append(h('button',{class:'cust',type:'button',title:'Any colour','aria-label':'Pick any colour'},ci));
  var allBtn=h('button',{class:'ft-btn',type:'button',onclick:function(){var v=engGet(id),c=v.c[sel];if(!c){toast('Choose a colour first');return;}items.forEach(function(f){v.c[f.k]=c;});engSet(id,v);paint();}},'Use this colour for all text');
  var rstBtn=h('button',{class:'ft-btn',type:'button',onclick:function(){var v=engGet(id);delete v.s[sel];delete v.c[sel];engSet(id,v);paint();}},'Reset this text');
  var editor=h('div',{class:'ft-ed'},eT,eS,sizeBox,h('div',null,h('div',{class:'ft-lbl',style:'margin-bottom:8px'},'Colour'),swBox),h('div',{class:'ft-row2'},allBtn,rstBtn));
  var palBox=h('div',{class:'ft-pals'});
  PALS.forEach(function(pl){var sp=h('span');['word','bn','ex','mk','syn'].forEach(function(k){sp.append(h('i',{style:'background:'+pl.c[k]}));});
    palBox.append(h('button',{class:'ft-pal',type:'button',onclick:function(){var v=engGet(id);items.forEach(function(f){var cc=pl.c[f.k]||pl.c[ALIAS[f.k]];if(cc)v.c[f.k]=cc;});engSet(id,v);paint();}},sp,pl.n));});
  var resetAll=h('button',{class:'ft-btn',type:'button',onclick:function(){engSet(id,{});paint();}},'Reset all fine-tuning');
  var body=h('div',{class:'ft-in'},h('div',null,h('div',{class:'ft-lbl',style:'margin-bottom:8px'},'Smart colour sets · one tap'),palBox),
    h('div',null,h('div',{class:'ft-lbl',style:'margin-bottom:8px'},'Fine-tune one text'),chipRow),editor,resetAll,h('p',{class:'ft-note'},cfg.note));
  var head=h('button',{class:'ft-head',type:'button','aria-expanded':'false',onclick:function(){open=!open;if(open)sec.setAttribute('data-open','');else sec.removeAttribute('data-open');head.setAttribute('aria-expanded',String(open));}},
    h('span',{class:'ft-i',html:svg('<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h2"/><path d="M10 17h10"/><circle cx="8" cy="17" r="2"/>')}),
    h('span',{style:'min-width:0'},h('b',null,'Fine-tune text & colour'),h('small',null,'Own settings for this tool only')),h('span',{class:'mcat-chev',html:svg(CHEV)}));
  sec=h('div',{class:'ft-sec vc-sec'},head,h('div',{class:'ft-body'},body));
  function paint(){
    var v=engGet(id),f=items.filter(function(x){return x.k===sel;})[0];
    items.forEach(function(x){var b=chips[x.k];b.setAttribute('aria-pressed',String(x.k===sel));var c=v.c[x.k];if(c)b.firstChild.style.setProperty('--sw',c);else b.firstChild.style.removeProperty('--sw');});
    eT.textContent=f.n;eS.textContent=f.sub;sizeBox.style.display=f.nosize?'none':'';
    if(!f.nosize){sR.min=String(f.min);sR.max=String(f.max);var s=v.s[sel]||100;sR.value=String(s);sR.style.setProperty('--p',((s-f.min)/(f.max-f.min)*100)+'%');sOut.textContent=s+'%';sR.setAttribute('aria-label',f.n+' size');}
    var cur=(v.c[sel]||'').toLowerCase();
    [].forEach.call(swBox.querySelectorAll('button[data-c]'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-c')===cur));});
    auto.setAttribute('aria-pressed',String(!cur));if(cur)ci.value=cur;
  }
  paint();return sec;
}
function scanEng(){
  [].forEach.call(document.querySelectorAll('.vc-panel'),function(p){
    if(p.__v31)return;var id=null;var lb=p.getAttribute('aria-label');
    for(var k in ENG)if(ENG[k].label===lb)id=k;
    if(!id)return;p.__v31=1;
    var s=engSection(id),anchor=null;
    if(id!=='pdf'&&id!=='ws')anchor=p.querySelector('.vc-save');
    else{[].forEach.call(p.querySelectorAll('.vc-sec'),function(x){var l=x.querySelector('label');if(l&&/font size/i.test(l.textContent))anchor=x.nextSibling;});}
    var host=p.querySelector('.vc-ctl')||p;
    if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(s,anchor);else host.append(s);
  });
}

/* ---------- start ---------- */
function boot(){
  ftApply();
  var mo=new MutationObserver(function(){scanMenu();scanFont();scanEng();});
  mo.observe(document.body,{childList:true});
  scanMenu();scanFont();
  /* keep the font variables in step when the app switches screens */
  setInterval(remTick,30000);setTimeout(remTick,2500);setTimeout(remSync,3000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)remTick();});
  window.addEventListener('focus',remTick);
}
window.IQV31={ft:ftApply,tick:remTick,notify:notify,
  fx:engFx,z:function(id,k){return engFx(id).z(k);},col:function(id,k,d){return engFx(id).c(k,d);},
  sig:function(id){try{return localStorage.getItem('iqra.ft.'+id)||'';}catch(e){return '';}},hook:function(id,fn){HOOKS[id]=fn;}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
