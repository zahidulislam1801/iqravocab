/* Master tools: quiz links per set, and the list of learners with their certificate results. */
(function(){'use strict';
if(window.IQMASTER)return;
var V='https://www.gstatic.com/firebasejs/10.12.2/';
function el(t,css,x){var e=document.createElement(t);if(css)e.style.cssText=css;if(x!=null)e.textContent=x;return e;}
var BTN='border:1px solid #0d5560;background:none;color:#0d5560;border-radius:999px;padding:7px 14px;font:600 13px system-ui;white-space:nowrap;flex:none',
    ROW='display:flex;gap:8px;align-items:center;justify-content:space-between;border:1px solid #0002;background:#fff;border-radius:12px;padding:9px 12px;margin:0 0 6px';
function sheet(t){return window.IQTOP.sheet(t).list;}
function copy(b,u){var ok=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy';},1500);},no=function(){prompt('Copy this link',u);};
  try{navigator.clipboard.writeText(u).then(ok,no);}catch(e){no();}}
function linkRow(list,label,u){var r=el('div',ROW),b=el('button',BTN,'Copy');b.type='button';b.onclick=function(){copy(b,u);};r.append(el('span','',label),b);list.append(r);}
function nsets(f){var s=f&&f.sets;if(typeof s==='function')s=s.call(f);return typeof s==='number'?s:(s&&s.length)||0;}
function links(){
  var l=sheet('Quiz links'),A=window.__IQAPP,Q=window.IQQL,mx=false;
  var F=((A&&A.FOLDERS)||[]).filter(function(f){return f&&f.id&&f.words&&(f.words.length||f.custom)&&nsets(f)>0;});
  if(!Q||!F.length){l.append(el('p','','Open a word folder once, then try again.'));return;}
  var pick=el('select','width:100%;padding:11px;border-radius:12px;border:1px solid #b08a3e80;background:#fff;color:#222;margin:0 0 8px;font:600 14px system-ui'),tabs=el('div','display:flex;gap:6px;margin:0 0 10px'),out=el('div');
  F.forEach(function(f,i){var o=el('option','',f.name||f.id);o.value=i;pick.append(o);});
  var T=['Quiz','Set Mastery'].map(function(n,i){var b=el('button',BTN+';flex:1',n);b.type='button';b.onclick=function(){mx=!!i;draw();};tabs.append(b);return b;});
  var cnt=el('select',pick.style.cssText);[25,40].forEach(function(v){var o=el('option','',v+' questions');o.value=v;cnt.append(o);});cnt.onchange=function(){draw();};l.append(pick,tabs,cnt,out);
  function open(f,sets){var B=window.__IQQLB;if(!B)return;var x=pick.closest('[role=dialog]')||l.parentNode.parentNode;if(x&&x!==document.body)x.remove();
    if(mx)B.mastery(f.id,sets);else B.start(f.id,sets,{n:+cnt.value});}
  function row(f,label,sets,main){var u=Q.link(f.id,sets,{n:+cnt.value})+(mx?'&x=m':''),r=el('div',ROW+(main?';background:#0d5560;color:#fff':';color:#222')),
      c=el('button',BTN+(main?';color:#fff;border-color:#fff':''),'Copy'),o=el('button',c.style.cssText,'Open');c.type=o.type='button';c.onclick=function(){copy(c,u);};o.onclick=function(){open(f,sets);};
    r.append(el('span','flex:1;font-weight:600',label),o,c);out.append(r);
    if(sets&&!f.custom){var k=el('button',c.style.cssText,'Answers'),box=el('div');k.type='button';k.setAttribute('aria-expanded','false');r.insertBefore(k,o);out.append(box);
      k.onclick=function(){var on=!box.firstChild;k.setAttribute('aria-expanded',String(on));if(on)answers(box,f,sets[0]);else box.replaceChildren();};}}
  /* answer key of one set: a quiz draws its questions from these words, newly shuffled every time */
  function answers(box,f,s){var words=f.words.slice(s*25,s*25+25),all=['Set '+(s+1)+' \u00b7 '+(f.name||f.id)];
    var rel=function(w,k){return (((f.rel||{})[w.i]||{})[k]||[]).map(function(x){return typeof x==='number'?(f.words[x]&&f.words[x].w):(x&&x.w)||x;}).filter(function(x){return typeof x==='string'&&x;}).map(function(x){return x.toLowerCase();}).join(', ');};
    var cp=el('button',BTN+';margin:0 0 8px','Copy list');cp.type='button';box.append(el('small','display:block;margin:0 4px 8px;opacity:.75','Each attempt picks and shuffles questions from these words.'),cp);
    words.forEach(function(w,i){var d=el('div','border:1px solid #0002;background:#fff;color:#222;border-radius:12px;padding:8px 12px;margin:0 0 6px;font-size:13px;line-height:1.5'),syn=rel(w,'s'),ant=rel(w,'a');
      d.append(el('b','font-size:15px',(i+1)+'. '+String(w.w).toLowerCase()),el('div','',w.d||''),el('div','color:#0d5560',w.b||''));
      if(syn)d.append(el('div','color:#0a7a4c','Closest: '+syn));if(ant)d.append(el('div','color:#a3243b','Opposite: '+ant));box.append(d);
      all.push((i+1)+'. '+String(w.w).toLowerCase()+' = '+(w.d||'')+(w.b?' | '+w.b:'')+(syn?' | Closest: '+syn:'')+(ant?' | Opposite: '+ant:''));});
    cp.onclick=function(){var t=all.join('\n'),done=function(){cp.textContent='Copied';setTimeout(function(){cp.textContent='Copy list';},1500);};
      try{navigator.clipboard.writeText(t).then(done,function(){prompt('Copy the list',t);});}catch(e){prompt('Copy the list',t);}};}
  function draw(){var f=F[+pick.value];out.replaceChildren();cnt.style.display=mx?'none':'';
    T.forEach(function(b,i){var on=mx===!!i;b.style.background=on?'#0d5560':'none';b.style.color=on?'#fff':'#0d5560';});
    row(f,mx?'Common link (a random set)':'Common link (shuffled questions)',null,true);
    for(var i=0;i<nsets(f);i++)row(f,(f.custom?'Week ':'Set ')+(i+1),[i]);}
  pick.onchange=draw;draw();}
function fb(){if(window.__IQPASS)return Promise.resolve(window.__IQPASS); /* "admin pass" session: read with the master's own sign-in */
  return Promise.all(['app','firestore'].map(function(n){return import(V+'firebase-'+n+'.js');})).then(function(m){
  var app=m[0].getApps().filter(function(a){return a.name==='[DEFAULT]';})[0];if(!app)throw 0;return {fs:m[1],db:m[1].getFirestore(app)};});}
/* ---- Learners: a profile card on tap; "See full profile" reads the rest only when asked, to keep Firebase reads low ---- */
var LINKS=null;
function day(t){return t?new Date(+t).toLocaleDateString():'-';}
function when(t){return t?new Date(+t).toLocaleString():'-';}
function snap(s){return s&&s.exists()?s.data():null;}
function rows(s){var a=[];s.forEach(function(d){var x=d.data()||{};x._id=d.id;a.push(x);});return a;}
function tiles(list){var g=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0');list.forEach(function(a){var t=el('div','border:1px solid #0001;background:#0d55600d;border-radius:10px;padding:7px 4px;text-align:center');t.append(el('b','display:block;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',String(a[1])),el('small','opacity:.7;font-size:11px',a[0]));g.append(t);});return g;}
function head(t){return el('b','display:block;margin:10px 0 4px;font-size:13px;color:#0d5560',t);}
function line(t){return el('div','font-size:13px;line-height:1.5;border-bottom:1px solid #0001;padding:4px 0',t);}
function note(t){return el('small','display:block;opacity:.7',t);}
function quizzes(f,id,box){
  var out=el('div'),btn=el('button',BTN+';margin-top:6px','Check older quizzes');btn.type='button';btn.style.display='none';box.append(out,btn);
  var at=0,found=0,info=note('Looking through quiz links\u2026');out.append(info);
  function list(){return LINKS?Promise.resolve(LINKS):f.fs.getDocs(f.fs.collection(f.db,'qlinks')).then(function(s){LINKS=rows(s).sort(function(a,b){return (b.t||0)-(a.t||0);});return LINKS;});}
  function step(){btn.disabled=true;list().then(function(L){var part=L.slice(at,at+25);
      return Promise.all(part.map(function(q){return f.fs.getDocs(f.fs.query(f.fs.collection(f.db,'qresp',q._id,'r'),f.fs.where('email','==',id))).then(function(s){return rows(s).map(function(x){x._q=q.title||q._id;return x;});});})).then(function(all){
        at+=part.length;all.forEach(function(a){a.forEach(function(x){found++;out.insertBefore(line(x._q+' \u2014 '+x.score+'/'+x.total+(x.total?' ('+Math.round(x.score*100/x.total)+'%)':'')+' \u00b7 '+day(x.t)),info);});});
        info.textContent=found?found+' quiz result'+(found===1?'':'s')+' in the '+at+' newest links.':'No quiz taken in the '+at+' newest links.';
        btn.style.display=at<L.length?'':'none';btn.disabled=false;});
    }).catch(function(){info.textContent='Could not load quiz results.';btn.style.display='';btn.textContent='Try again';btn.disabled=false;});}
  btn.onclick=step;step();}
function full(f,id,box){
  box.replaceChildren(note('Loading\u2026'));
  var days=f.fs.query(f.fs.collection(f.db,'usage',id,'days'),f.fs.orderBy(f.fs.documentId()),f.fs.limitToLast(30));
  f.fs.getDocs(days).then(rows).catch(function(){return null;}).then(function(D){
    box.replaceChildren(head('Activity (last 30 active days)'));
    if(!D)box.append(note('Could not load activity.'));
    else{var sec=0,taps=0;D.forEach(function(d){sec+=+d.m||0;taps+=+d.n||0;});
      box.append(tiles([['Active days',D.length],['Minutes',Math.round(sec/60)],['Taps',taps]]));
      D.slice(-7).reverse().forEach(function(d){box.append(line(d._id+' \u00b7 '+Math.round((+d.m||0)/60)+' min \u00b7 '+(+d.n||0)+' taps'));});
      if(!D.length)box.append(note('No activity recorded yet.'));}
    box.append(head('Quiz participation'));quizzes(f,id,box);});}
function profile(f,id,name,holder){
  if(holder.firstChild){holder.replaceChildren();return;}
  var card=el('div','border:1px solid #0d556033;background:#fff;color:#222;border-radius:14px;padding:12px;margin:0 0 10px');card.append(note('Loading\u2026'));holder.append(card);
  Promise.all([f.fs.getDoc(f.fs.doc(f.db,'supportusers',id)).then(snap).catch(function(){return null;}),
    f.fs.getDocs(f.fs.query(f.fs.collection(f.db,'activity'),f.fs.where('e','==',id),f.fs.limit(100))).then(rows).catch(function(){return null;})]).then(function(r){
    var p=r[0]||{},R=(r[1]||[]).filter(function(x){return x.type==='cert';}).sort(function(a,b){return b.t-a.t;});
    var top=el('div','display:flex;gap:10px;align-items:center'),av=el('span','width:46px;height:46px;flex:none;border-radius:50%;background:#0d5560;color:#fff;display:flex;align-items:center;justify-content:center;font:700 18px system-ui;overflow:hidden',String(p.n||name).charAt(0).toUpperCase()),who=el('div','min-width:0;flex:1');
    if(/^https:\/\//.test(p.photo||'')){var im=el('img','width:100%;height:100%;object-fit:cover');im.alt='';im.referrerPolicy='no-referrer';im.onerror=function(){im.remove();};av.textContent='';av.append(im);im.src=p.photo;}
    who.append(el('b','display:block;font-size:15px',p.n||name),el('small','display:block;word-break:break-all;opacity:.75',id));if(p.inst)who.append(el('small','display:block;opacity:.75',p.inst));top.append(av,who);
    var avg=R.length?Math.round(R.reduce(function(a,x){return a+(+x.pct||0);},0)/R.length)+'%':'-';
    card.replaceChildren(top,tiles([['Certificates',r[1]?R.length:'?'],['Average',avg],['Last seen',day(p.last)]]));
    if(!r[1])card.append(note('Could not load certificate results.'));
    else if(!R.length)card.append(note('No certificate results recorded.'));
    R.slice(0,5).forEach(function(x){card.append(line(x.book+(x.set?' \u00b7 Set '+x.set:'')+' \u2014 '+x.pct+'% ('+x.right+'/'+x.nq+'), '+day(x.t)));});
    var more=el('button',BTN+';width:100%;margin-top:10px','See full profile'),box=el('div');more.type='button';more.setAttribute('aria-expanded','false');card.append(more,box);
    more.onclick=function(){var open=!box.firstChild;more.setAttribute('aria-expanded',String(open));more.textContent=open?'Hide full profile':'See full profile';
      if(!open){box.replaceChildren();return;}var w=el('div'),all=el('div');box.append(w,all);
      w.append(head('Details'),line('First seen: '+when(p.first)),line('Last seen: '+when(p.last)),line('Device: '+(p.ua||'-')));
      if(R.length>5){w.append(head('Older certificates'));R.slice(5).forEach(function(x){w.append(line(x.book+(x.set?' \u00b7 Set '+x.set:'')+' \u2014 '+x.pct+'%, '+day(x.t)));});}
      full(f,id,all);};
  }).catch(function(){card.replaceChildren(note('Could not load.'));});}
function users(){
  var l=sheet('Learners'),info=el('p','opacity:.75','Loading\u2026'),box=el('div'),more=el('button',BTN,'Load more'),last=null,total=0;more.type='button';l.append(info,box,more);more.style.display='none';
  function page(){more.disabled=true;fb().then(function(f){
    var parts=[f.fs.collection(f.db,'members'),f.fs.orderBy(f.fs.documentId()),f.fs.limit(30)];if(last)parts.splice(2,0,f.fs.startAfter(last));
    return f.fs.getDocs(f.fs.query.apply(null,parts)).then(function(s){
      s.forEach(function(d){last=d;total++;var x=d.data(),name=String(x.n||x.name||d.id),r=el('button',ROW+';width:100%;text-align:left;font:inherit;color:#222'),h=el('div');r.type='button';
        r.append(el('b','',name),el('span','','\u203a'));r.onclick=function(){profile(f,d.id,name,h);};box.append(r,h);});
      info.textContent=total?total+' learners shown. Tap one to see the profile.':'No learners recorded yet.';more.style.display=s.size===30?'':'none';});
  }).catch(function(){info.textContent='Could not load. Sign in with the master Google account.';}).then(function(){more.disabled=false;});}
  more.onclick=page;page();}
window.IQMASTER={links:links,users:users};
})();
