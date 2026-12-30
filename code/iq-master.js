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
  var l=sheet('Quiz links'),A=window.__IQAPP,Q=window.IQQL;
  var F=((A&&A.FOLDERS)||[]).filter(function(f){return f&&f.id&&f.words&&(f.words.length||f.custom)&&nsets(f)>0;});
  if(!Q||!F.length){l.append(el('p','','Open a word folder once, then try again.'));return;}
  var pick=el('select','width:100%;padding:10px;border-radius:10px;border:1px solid #8886;margin:0 0 10px;font:600 14px system-ui'),out=el('div');
  F.forEach(function(f,i){var o=el('option','',f.name||f.id);o.value=i;pick.append(o);});l.append(pick,out);
  function draw(){var f=F[+pick.value];out.replaceChildren();
    linkRow(out,'Common link (new random questions each time)',Q.link(f.id,null));
    for(var i=0;i<nsets(f);i++)linkRow(out,(f.custom?'Week ':'Set ')+(i+1),Q.link(f.id,[i]));}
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
