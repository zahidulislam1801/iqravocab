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
function fb(){return Promise.all(['app','firestore'].map(function(n){return import(V+'firebase-'+n+'.js');})).then(function(m){
  var app=m[0].getApps().filter(function(a){return a.name==='[DEFAULT]';})[0];if(!app)throw 0;return {fs:m[1],db:m[1].getFirestore(app)};});}
function users(){
  var l=sheet('Learners'),note=el('p','opacity:.75','Loading\u2026'),box=el('div'),more=el('button',BTN,'Load more'),last=null,total=0;more.type='button';l.append(note,box,more);more.style.display='none';
  function profile(f,id,name,holder){
    if(holder.firstChild){holder.replaceChildren();return;}holder.append(el('small','','Loading\u2026'));
    f.fs.getDocs(f.fs.query(f.fs.collection(f.db,'activity'),f.fs.where('e','==',id),f.fs.limit(100))).then(function(s){
      var R=[];s.forEach(function(d){var x=d.data();if(x.type==='cert')R.push(x);});R.sort(function(a,b){return b.t-a.t;});
      holder.replaceChildren(el('small','display:block;margin:0 12px 6px',id));
      if(!R.length)holder.append(el('small','display:block;margin:0 12px 10px','No certificate results recorded.'));
      R.forEach(function(x){holder.append(el('div','margin:0 12px 6px;font-size:13px',x.book+(x.set?' \u00b7 Set '+x.set:'')+' \u2014 '+x.pct+'% ('+x.right+'/'+x.nq+'), '+new Date(x.t).toLocaleDateString()));});
    }).catch(function(){holder.replaceChildren(el('small','','Could not load.'));});}
  function page(){more.disabled=true;fb().then(function(f){
    var parts=[f.fs.collection(f.db,'members'),f.fs.orderBy(f.fs.documentId()),f.fs.limit(30)];if(last)parts.splice(2,0,f.fs.startAfter(last));
    return f.fs.getDocs(f.fs.query.apply(null,parts)).then(function(s){
      s.forEach(function(d){last=d;total++;var x=d.data(),name=String(x.n||x.name||d.id),r=el('button',ROW+';width:100%;text-align:left;font:inherit;color:inherit'),h=el('div');r.type='button';
        r.append(el('b','',name),el('span','','\u203a'));r.onclick=function(){profile(f,d.id,name,h);};box.append(r,h);});
      note.textContent=total?total+' learners shown. Tap one to see results.':'No learners recorded yet.';more.style.display=s.size===30?'':'none';});
  }).catch(function(){note.textContent='Could not load. Sign in with the master Google account.';}).then(function(){more.disabled=false;});}
  more.onclick=page;page();}
window.IQMASTER={links:links,users:users};
})();
