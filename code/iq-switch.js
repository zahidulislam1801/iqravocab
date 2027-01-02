/* Feature switches for everyone (config/signup field "off"). Only the master can write it (firestore.rules); everybody reads it.
   The last answer is kept on the phone, so it also works offline. */
(function(){'use strict';
if(window.IQSWITCH)return;
var V='https://www.gstatic.com/firebasejs/10.12.2/',MASTER=['zahidulislam1801@gmail.com','iqravocab@gmail.com'],LS='iq.off',
URL_='https://firestore.googleapis.com/v1/projects/iqravocab-c3e63/databases/(default)/documents/config/signup?key=AIzaSyDNgKIh4CYkbCMbbvsyhb0aCPG4fsSAixs';
/* key, English name, Bangla meaning, CSS selector, button label (letters only, lower case), group */
var LIST=[
 ['vflow','Vocab Flow','শব্দ চলমান দেখা','[data-iqf=vflow]','vocab flow','Study'],
 ['revise','Quick revision','দ্রুত রিভিশন','[data-iqf=revise]','quick revision','Study'],
 ['match','Table matching','ছক মেলানো','[data-iqf=match]','table matching','Study'],
 ['smart','Smart practice','বাছাই অনুশীলন','[data-iqf=smart]','smart practice','Study'],
 ['quiz','Quiz','কুইজ','[data-iqf=quiz]','quiz','Exams'],
 ['mastery','Set Mastery','সেট সনদ পরীক্ষা','','set mastery','Exams'],
 ['award','Master Award','পুরো বইয়ের সনদ','.iqc-mst','master award','Exams'],
 ['pdf','PDF','পিডিএফ','.pdfb[data-iqf=sheet]:not(.wsb)','pdf','Downloads'],
 ['worksheet','Worksheet','অনুশীলন পাতা','.pdfb.wsb','worksheet','Downloads'],
 ['ppt','PowerPoint','স্লাইড','','powerpoint','Downloads']];
var css=document.createElement('style');css.id='iq-switch-css';document.head.append(css);
var OFF={},obs,wait=0;
/* buttons that carry no marker are found by their label */
function name(e){return String(e||'').replace(/[^A-Za-z ]/g,' ').replace(/\s+/g,' ').trim().toLowerCase()}
function mark(){wait=0;
 document.querySelectorAll('button,a,[role=button],[role=menuitem],[role=tab]').forEach(function(e){
  if(e.closest('.iqsw'))return;
  var t=[name(e.textContent)];e.querySelectorAll('b,strong,span').forEach(function(c){t.push(name(c.textContent))});
  var hit=LIST.filter(function(f){return t.indexOf(f[4])>-1||t[0]===f[4]+' earned'})[0];
  if(hit){if(e.getAttribute('data-iqsw')!==hit[0])e.setAttribute('data-iqsw',hit[0])}else if(e.hasAttribute('data-iqsw'))e.removeAttribute('data-iqsw');});}
function apply(off){OFF=off||{};
 css.textContent=LIST.filter(function(f){return OFF[f[0]]===true}).map(function(f){return (f[3]?f[3].split(',').map(function(q){return 'html body '+q}).join(',')+',':'')+'html body [data-iqsw='+f[0]+']{display:none!important}'}).join('');
 if(!css.textContent){if(obs){obs.disconnect();obs=null}return}
 if(!document.body)return;
 mark();if(!obs){obs=new MutationObserver(function(){if(!wait)wait=requestAnimationFrame(mark)});obs.observe(document.body,{childList:true,subtree:true,characterData:true})}}
/* also stop the openers, for routes that have no button */
function guard(){[['IQVFLOW','open','vflow'],['IQPPT','open','ppt'],['IQPPT','show','ppt']].forEach(function(g){var o=window[g[0]],f=o&&o[g[1]];if(!f||f.iqsw)return;
 o[g[1]]=function(){if(OFF[g[2]]===true)return;return f.apply(this,arguments)};o[g[1]].iqsw=1;});}
function keep(off){try{localStorage.setItem(LS,JSON.stringify(off))}catch(e){}apply(off);guard();}
function cached(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return {}}}
var last=0;
function load(){if(Date.now()-last<60000)return;last=Date.now();
 fetch(URL_,{cache:'no-store'}).then(function(r){if(r.status===404)return {};if(!r.ok)throw 0;return r.json()}).then(function(d){
  var m=((((d.fields||{}).off||{}).mapValue||{}).fields)||{},off={};Object.keys(m).forEach(function(k){if(m[k].booleanValue===true)off[k]=true});keep(off);}).catch(function(){last=0});}
function fb(){return Promise.all(['app','auth','firestore'].map(function(n){return import(V+'firebase-'+n+'.js')})).then(function(m){
 var app=m[0].getApps().filter(function(a){return a.name==='[DEFAULT]'})[0];if(!app)return null;var u=m[1].getAuth(app).currentUser;
 return u?{fs:m[2],db:m[2].getFirestore(app),u:u}:null});}
function admin(){
 var l=window.IQTOP.sheet('On / Off switches').list,box=document.createElement('div'),s=document.createElement('p');box.className='iqsw';s.textContent='Loading\u2026';box.append(s);l.append(box);
 fb().then(function(f){
  if(!f||MASTER.indexOf(String(f.u.email).toLowerCase())<0){s.textContent='Sign in with the master Google account.';return;}
  var ref=f.fs.doc(f.db,'config','signup');
  return f.fs.getDoc(ref).then(function(r){
   var d=r.exists()?r.data():{},off=d.off||{},word=d.word===true;keep(off);
   s.textContent='Changes apply to everyone. (বদল করলে সবার জন্য বদলাবে।)';
   function head(t){var h=document.createElement('h4');h.textContent=t;h.style.cssText='margin:14px 0 6px;font:700 13px system-ui;color:#7a1431';box.append(h);}
   function row(en,bn,isOn,save){var b=document.createElement('button'),t=document.createElement('span'),k=document.createElement('b');b.type='button';
    b.style.cssText='display:flex;width:100%;align-items:center;justify-content:space-between;gap:10px;text-align:left;margin:0 0 6px;padding:10px 12px;border-radius:14px;border:1px solid #e5d3a8;background:#fff;color:#2b1a1f;font:600 14px system-ui';
    var sm=document.createElement('small');sm.textContent=bn;sm.style.cssText='display:block;font-weight:400;opacity:.7';t.append(en,sm);
    function paint(){var on=isOn();k.textContent=on?'ON':'OFF';b.setAttribute('aria-pressed',on);k.style.cssText='flex:none;min-width:46px;text-align:center;border-radius:999px;padding:5px 8px;font:700 12px system-ui;'+(on?'background:linear-gradient(135deg,#7a1431,#a32a4a);color:#fff':'border:1px solid #e5d3a8;color:#7a1431');}
    b.append(t,k);paint();box.append(b);
    b.onclick=function(){b.disabled=true;save().then(function(){paint();b.disabled=false;},function(){s.textContent='Not saved. Check your internet and rules. (সেভ হয়নি।)';b.disabled=false;});};return b;}
   var group='';
   LIST.forEach(function(x){if(x[5]!==group){group=x[5];head(group);}
    row(x[1],x[2],function(){return off[x[0]]!==true},function(){var next=off[x[0]]!==true,patch={off:{}};patch.off[x[0]]=next;return f.fs.setDoc(ref,patch,{merge:true}).then(function(){off[x[0]]=next;keep(off);});});});
   row('Download Word','ওয়ার্ড ফাইল নামানো',function(){return word},function(){return f.fs.setDoc(ref,{word:!word},{merge:true}).then(function(){word=!word;if(window.IQDOCX)IQDOCX.set(word);});});
   head('Accounts');
   var g=document.createElement('button');g.type='button';g.textContent='Registration: open, close or limit \u2192 (নতুন অ্যাকাউন্ট)';g.style.cssText='width:100%;text-align:left;padding:12px;border-radius:14px;border:1px solid #e5d3a8;background:#fff;color:#7a1431;font:700 14px system-ui';
   g.onclick=function(){if(window.IQJOIN)IQJOIN.admin()};box.append(g);});
 }).catch(function(){s.textContent='Could not load. Check your internet.';});}
window.IQSWITCH={admin:admin,apply:apply,load:load,list:LIST};
function start(){apply(cached());guard();load();setTimeout(guard,3000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
document.addEventListener('visibilitychange',function(){if(!document.hidden)load()});
})();
