/* Top scores: per certificate set, only the highest score and that person's name are shared.
   One document per set (tops/{id}); one read per certificate when the sheet opens. */
(function(){'use strict';
if(window.IQTOP)return;
var V='https://www.gstatic.com/firebasejs/10.12.2/',MASTER=['zahidulislam1801@gmail.com','iqravocab@gmail.com'],SENT='iq.top.sent',cache={},busy=false;
function J(k){try{return JSON.parse(localStorage.getItem(k))||{};}catch(e){return {};}}
function folder(id){var F=(window.__IQAPP&&window.__IQAPP.FOLDERS)||[];var f=F.filter(function(x){return x&&x.id===id;})[0];return (f&&f.name)||id;}
function awards(){var out=[];
  function add(b,label,a){if(a&&a.t&&!a.bypass&&+a.pct>=50&&+a.n>0)out.push({id:b.replace(/[^A-Za-z0-9.-]+/g,'_').slice(0,120),label:label,pct:+a.pct,right:+a.right||0,nq:+a.n});}
  var D=J('iqc.v1');
  Object.keys(D.mst||{}).forEach(function(f){add('m|'+f,folder(f)+' \u00b7 Master',D.mst[f]&&D.mst[f].award);});
  Object.keys(D.sms||{}).forEach(function(f){Object.keys(D.sms[f]||{}).forEach(function(s){add('s|'+f+'|'+s,folder(f)+' \u00b7 Set '+(+s+1),D.sms[f][s]&&D.sms[f][s].award);});});
  [['iq.sc5.v1','501 Sentence Completion'],['iq.gsc5.v1','GRE Sentence Completion'],['iq.gra.v1','GRE Analogy']].forEach(function(p){var S=J(p[0]);add('x|'+p[0],p[1],S.m&&S.m.award);});
  return out;}
function fb(){return Promise.all(['app','auth','firestore'].map(function(n){return import(V+'firebase-'+n+'.js');})).then(function(m){
  var app=m[0].getApps().filter(function(a){return a.name==='[DEFAULT]';})[0];if(!app)return null;
  var u=m[1].getAuth(app).currentUser;return u?{fs:m[2],db:m[2].getFirestore(app),u:u,master:MASTER.indexOf(String(u.email).toLowerCase())>-1}:null;});}
function myName(u){var n='';try{if(window.IQPROF&&IQPROF.has())n=IQPROF.name()||'';}catch(e){}return String(n||u.displayName||'Learner').trim().slice(0,80)||'Learner';}
/* send each new or improved certificate once; the rules refuse anything that is not higher */
function submit(){
  if(busy)return Promise.resolve();
  if(!awards().length)return Promise.resolve();
  busy=true;
  return fb().then(function(f){
    if(!f||f.master)return;
    /* remembered per account; a refusal counts only when the new rules are really live */
    var key=SENT+'.'+f.u.uid,sent=J(key),todo=awards().filter(function(a){return !(sent[a.id]>=a.pct);});
    return todo.reduce(function(p,a){return p.then(function(){
      var mark=function(){sent[a.id]=a.pct;try{localStorage.setItem(key,JSON.stringify(sent));}catch(e){}delete cache[a.id];};
      return f.fs.setDoc(f.fs.doc(f.db,'tops',a.id),{n:myName(f.u),pct:a.pct,right:a.right,nq:a.nq,uid:f.u.uid,t:Date.now()}).then(mark,function(e){if(e&&e.code==='permission-denied')return f.fs.getDoc(f.fs.doc(f.db,'tops',a.id)).then(mark,function(){});});});},Promise.resolve());
  }).catch(function(){}).then(function(){busy=false;});}
function el(t,css,text){var e=document.createElement(t);if(css)e.style.cssText=css;if(text!=null)e.textContent=text;return e;}
function sheet(title){
  var old=document.getElementById('iqtop');if(old)old.remove();
  var w=el('div','position:fixed;inset:0;z-index:2147482000;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center'),
      box=el('div','width:100%;max-width:520px;max-height:82%;overflow:auto;background:#fdf9f0;color:#1d2433;border-radius:22px 22px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom,0px));font:500 14px system-ui'),
      list=el('div'),x=el('button','float:right;border:0;background:none;font-size:22px;color:inherit;padding:0 4px','\u00d7');
  w.id='iqtop';x.setAttribute('aria-label','Close');x.onclick=function(){w.remove();};w.onclick=function(e){if(e.target===w)w.remove();};
  box.append(x,el('h3','margin:0 0 10px;font-size:18px',title),list);w.append(box);document.body.append(w);
  return {list:list};}
function open(){var list=sheet('\ud83c\udfc6 Top scores').list;
  function card(title,line,sub,gold){var c=el('div','border:1px solid '+(gold?'#b08a3e':'#0002')+';border-radius:14px;padding:11px 13px;margin:0 0 8px;background:'+(gold?'#fbf0d6':'#fff'));
    c.append(el('b','display:block',title),el('div','margin-top:3px',line));if(sub)c.append(el('small','display:block;opacity:.7',sub));list.append(c);return c;}
  function say(t){list.replaceChildren(el('p','opacity:.75',t));}
  say('Loading\u2026');
  submit().then(fb).then(function(f){
    if(!f){say('Sign in with Google to see top scores.');return;}
    if(f.master)return (allT&&Date.now()-allAt<600000?Promise.resolve(allT):f.fs.getDocs(f.fs.query(f.fs.collection(f.db,'tops'),f.fs.limit(300))).then(function(s){allAt=Date.now();return allT=s;})).then(function(s){
      list.replaceChildren();var R=[];s.forEach(function(d){R.push([d.id,d.data()]);});
      if(!R.length){say('No scores yet.');return;}
      R.sort(function(a,b){return b[1].pct-a[1].pct;}).forEach(function(r){var d=r[1],c=card(r[0].replace(/^[msx]_/,'').replace(/_/g,' '),d.n+' \u2014 '+d.pct+'% ('+d.right+'/'+d.nq+')',new Date(d.t).toLocaleDateString());
        var rm=el('button','margin-top:6px;border:1px solid #9a2b2b;color:#9a2b2b;background:none;border-radius:999px;padding:4px 12px','Remove');
        rm.onclick=function(){if(rm.textContent==='Remove'){rm.textContent='Tap again to remove';return;}f.fs.deleteDoc(f.fs.doc(f.db,'tops',r[0])).then(function(){allT=null;c.remove();});};c.append(rm);});});
    var A=awards();if(!A.length){say('Earn a certificate on a set to see its top score.');return;}
    return Promise.all(A.map(function(a){return cache[a.id]?Promise.resolve(cache[a.id]):f.fs.getDoc(f.fs.doc(f.db,'tops',a.id)).then(function(s){return (cache[a.id]=s.exists()?s.data():null);});})).then(function(T){
      list.replaceChildren();A.forEach(function(a,i){var d=T[i],me=d&&d.uid===f.u.uid;
        card(a.label,!d?'No top score recorded yet.':me?'You are the top scorer: '+d.pct+'%':'Highest: '+d.pct+'% by '+d.n,'Your score: '+a.pct+'%',me);});});
  }).catch(function(e){say(e&&e.code==='permission-denied'?'The new cloud rules are not published yet.':'Could not load. Check your internet.');});}

/* ---------- weekly board: real learners + clearly labelled practice pacers ---------- */
var WEEK=604800000,DAY=86400000,BD=21600000;
var FN='Abir Adib Adnan Afif Afia Afsana Ahnaf Alif Amin Anika Arafat Arian Arif Asif Ayesha Azmain Bushra Eshan Fabiha Fahim Faiza Farhan Faria Farzana Fuad Habiba Hasib Humaira Ibtisam Ifaz Ilma Imran Ishrak Jannat Jarif Jubayer Kashfia Labib Lamia Lubaba Mahdi Mahfuz Mahir Maliha Maisha Mehedi Mehrin Mim Mubin Muntasir Nabil Nabila Nafis Naima Nayeem Nazifa Nusrat Oishee Rafi Raisa Rakib Raiyan Ridwan Rimjhim Rumaisa Sabbir Sadia Sadman Safwan Sakib Samia Sanjida Shafin Shakil Shanta Sumaiya Tahmid Tahsin Tamim Tanjila Tanvir Tasfia Tasnia Tasnim Wasif Yasin Zarif Zerin Zihan Ziyad'.split(' ');
var LN='Rahman Hasan Ahmed Karim Islam Chowdhury Sultana Akter Hossain Kabir Mahmud Siddique Alam Haque Uddin Bhuiyan Sarker Talukder Mridha Khan Sheikh Munshi Faruque Anwar Noor Jahan'.split(' ');
var NICK='Tuhin Rimi Shuvo Mitu Rony Tisha Sajib Nipa Rasel Moni Shanto Lima Pappu Keya Tipu Riya Nayan Poly Sohag Bithi'.split(' ');
function face(seed,name){var k=Math.floor(rnd(seed+8.3)*6),hu=Math.floor(rnd(seed)*360),c=function(l,s){return 'hsl('+((hu+(s||0))%360)+',55%,'+l+'%)';};
  var art=['<g filter="url(#b)"><circle cx="20" cy="16" r="8" fill="'+c(72,30)+'"/><path d="M5 40c2-13 28-13 30 0z" fill="'+c(25)+'"/></g>',
   '<circle cx="28" cy="12" r="5" fill="#ffe08a"/><path d="M0 34l13-15 9 10 7-6 11 12v5H0z" fill="'+c(25,120)+'"/>',
   '<g fill="'+c(80,40)+'"><circle cx="20" cy="11" r="6"/><circle cx="29" cy="19" r="6"/><circle cx="25" cy="29" r="6"/><circle cx="15" cy="29" r="6"/><circle cx="11" cy="19" r="6"/></g><circle cx="20" cy="21" r="5" fill="#ffd34d"/>',
   '<path d="M7 11q7-3 13 2 6-5 13-2v18q-7-3-13 2-6-5-13-2z" fill="#fff"/><path d="M20 13v18" stroke="'+c(30)+'" stroke-width="2"/>',
   '<path d="M26 8a13 13 0 1 0 6 22 11 11 0 0 1-6-22z" fill="#ffefb0"/><circle cx="31" cy="11" r="1.5" fill="#fff"/>',
   '<text x="20" y="27" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" font-family="system-ui">'+String(name).charAt(0).toUpperCase().replace(/[<&]/,'')+'</text>'][k];
  var d=el('span','flex:none;width:34px;height:34px;border-radius:50%;overflow:hidden;display:flex');
  d.innerHTML='<svg viewBox="0 0 40 40" width="34" height="34"><defs><filter id="b"><feGaussianBlur stdDeviation="1.4"/></filter></defs><rect width="40" height="40" fill="'+c(48,0)+'"/>'+art+'</svg>';return d;}
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%100003;return h;}
function week(){return Math.floor((Math.floor((Date.now()+BD)/DAY)-2)/7);}   /* Saturday to Friday, Dhaka time */
function weekStart(w){return (w*7+2)*DAY-BD;}
function rnd(n){var x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x);}
/* Each week: three rivals stay for a few weeks, the rest are new. Order and points move during the week. */
function pacers(){var w=week(),done=Math.min(1,(Date.now()-weekStart(w))/WEEK),step=Math.floor(Date.now()/10800000),out=[],used={};
  for(var i=0;out.length<10&&i<60;i++){var seed=i<3?Math.floor((w+i)/4)*97+i*13+5:w*101+i*7;
    var f=FN[Math.floor(rnd(seed)*FN.length)],l=LN[Math.floor(rnd(seed+1.7)*LN.length)],n=f+' '+l,roll=rnd(seed+2.9);
    if(roll<0.2)n=NICK[Math.floor(rnd(seed+4.1)*NICK.length)];else if(roll<0.32)n=f+' ('+NICK[Math.floor(rnd(seed+4.1)*NICK.length)]+')';
    if(used[n])continue;used[n]=1;
    var goal=40+Math.floor(rnd(w+i*3.1)*180),p=Math.min(1,done*(0.55+rnd(i+w*5)*0.9)+rnd(step+i*11)*0.05);
    out.push({n:n,pts:Math.max(0,Math.round(goal*p)),pacer:true,goal:goal,seed:seed});}
  return out;}
function myPoints(){var s=weekStart(week()),sum=0;
  var D=J('iqc.v1');function add(a){if(a&&!a.bypass&&a.t>=s)sum+=+a.right||0;}
  Object.keys(D.mst||{}).forEach(function(f){add(D.mst[f]&&D.mst[f].award);});
  Object.keys(D.sms||{}).forEach(function(f){Object.keys(D.sms[f]||{}).forEach(function(k){add(D.sms[f][k]&&D.sms[f][k].award);});});
  return Math.min(2000,Math.round(sum));}
var board={t:0,w:0,rows:[]};
function hidden(){try{return localStorage.getItem('iq.week.hide')==='1';}catch(e){return false;}}
function pushWeek(f){var p=myPoints(),k='iq.week.sent.'+f.u.uid,v=week()+':'+p;
  if(f.master||hidden()||!p||localStorage.getItem(k)===v)return Promise.resolve();
  return f.fs.setDoc(f.fs.doc(f.db,'weekly','w'+week(),'r',f.u.uid),{n:myName(f.u),pts:p,t:Date.now()}).then(function(){localStorage.setItem(k,v);board.t=0;},function(){});}
var allT=null,allAt=0;
function loadWeek(f){var w=week();if(board.w===w&&Date.now()-board.t<600000)return Promise.resolve(board.rows);
  return f.fs.getDocs(f.fs.query(f.fs.collection(f.db,'weekly','w'+w,'r'),f.fs.orderBy('pts','desc'),f.fs.limit(20))).then(function(s){var R=[];s.forEach(function(d){var x=d.data();R.push({id:d.id,n:x.n,pts:x.pts});});board={t:Date.now(),w:w,rows:R};return R;});}
function openWeek(){
  var u=sheet('\ud83d\udd25 This week\u2019s board'),list=u.list;
  function draw(real,f,err){list.replaceChildren();
    var all=real.concat(pacers().slice(0,Math.max(0,10-real.length))).sort(function(a,b){return b.pts-a.pts;}).slice(0,Math.max(10,real.length));
    list.append(el('p','margin:0 0 10px;opacity:.75;font-size:12.5px',(err?err+' ':'')+'Points = correct answers in certificates earned this week. Entries marked PACER are computer practice rivals, not real people.'));
    all.forEach(function(r,i){var me=f&&r.id===f.u.uid,c=el('button','display:flex;gap:10px;width:100%;text-align:left;align-items:center;border:1px solid '+(me?'#b08a3e':'#0002')+';background:'+(me?'#fbf0d6':'#fff')+';color:inherit;border-radius:12px;padding:10px 12px;margin:0 0 6px;font:inherit');
      c.append(el('b','width:22px',String(i+1)),face(r.seed||hash(r.n),r.n),el('span','flex:1',r.n+(me?' (you)':'')));
      if(r.pacer)c.append(el('small','border:1px solid #6b5bb5;color:#6b5bb5;border-radius:999px;padding:1px 7px;font-size:10px','PACER'));
      c.append(el('b','',r.pts+' pts'));var info=el('small','display:none;margin:-2px 12px 8px;opacity:.75',r.pacer?'Practice pacer (not a real person). Weekly goal: '+r.goal+' points. Try to stay ahead!':'Real learner. '+r.pts+' points this week.');
      c.onclick=function(){info.style.display=info.style.display==='none'?'block':'none';};list.append(c,info);});
    if(f&&!f.master){var h=el('button','margin-top:6px;border:1px solid #0003;background:none;color:inherit;border-radius:999px;padding:7px 14px',hidden()?'Show my name on the board':'Hide my name from the board');
      h.onclick=function(){var hide=!hidden();localStorage.setItem('iq.week.hide',hide?'1':'0');localStorage.removeItem('iq.week.sent.'+f.u.uid);board.t=0;
        (hide?f.fs.deleteDoc(f.fs.doc(f.db,'weekly','w'+week(),'r',f.u.uid)):pushWeek(f)).catch(function(){}).then(openWeek);};list.append(h);}}
  draw([],null);
  fb().then(function(f){if(!f){draw([],null,'Sign in to join.');return;}return pushWeek(f).then(function(){return loadWeek(f);}).then(function(R){draw(R,f);},function(){draw([],f,'Could not load real learners.');});}).catch(function(){draw([],null,'You are offline.');});}
/* tell the learner where they stand as soon as a new certificate appears */
var known=null;
function watch(){var A=awards(),now={};A.forEach(function(a){now[a.id]=a.pct;});
  var fresh=known?A.filter(function(a){return !(known[a.id]>=a.pct);}):[];known=now;if(!fresh.length)return;var a=fresh[0];delete cache[a.id];
  submit().then(fb).then(function(f){if(!f)return;return pushWeek(f).then(function(){return f.fs.getDoc(f.fs.doc(f.db,'tops',a.id));}).then(function(s){if(!s.exists())return;var d=s.data();
    toast(d.uid===f.u.uid?'\ud83c\udfc6 You are the top scorer of '+a.label+'!':'Top score of '+a.label+': '+d.pct+'% by '+d.n+'. Yours: '+a.pct+'%.');});}).catch(function(){});}
function toast(t){var b=el('button','position:fixed;left:14px;right:14px;top:calc(14px + env(safe-area-inset-top,0px));z-index:2147483200;border:1px solid #b08a3e;background:#fbf0d6;color:#1d2433;border-radius:14px;padding:13px;font:600 14px system-ui',t);b.onclick=function(){b.remove();};document.body.append(b);setTimeout(function(){b.remove();},12000);}
setInterval(function(){if(!document.hidden)watch();},5000);
/* "Save for offline" sits inside the sidebar's "Your data" group, after Backup and restore */
function place(){
  if(document.querySelector('.iqoff-row'))return;
  var at=document.querySelector('.mcat[data-cat="data"] .mbk');if(!at)return;
  var o=at.cloneNode(true);o.classList.add('iqoff-row');(o.querySelector('b')||o).textContent='Save for offline';var s=o.querySelector('small');if(s){s.className='';s.textContent='Words, lessons and small pictures';}
  o.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(window.IQOFF)IQOFF.open();});at.after(o);}
var t=0;new MutationObserver(function(){if(!t)t=setTimeout(function(){t=0;place();},400);}).observe(document.documentElement,{childList:true,subtree:true});
setTimeout(submit,15000);setInterval(function(){if(!document.hidden)submit();},60000);
window.IQTOP={open:open,week:openWeek,sheet:sheet};
})();
