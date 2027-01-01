/* Registration switch, monthly quota and a welcome for the first 100 new learners of each month.
   Only brand-new Google accounts are affected; existing learners are never stopped. */
(function(){'use strict';
if(window.IQJOIN)return;
var V='https://www.gstatic.com/firebasejs/10.12.2/',MASTER=['zahidulislam1801@gmail.com','iqravocab@gmail.com'],busy=false;
function fb(){return Promise.all(['app','auth','firestore'].map(function(n){return import(V+'firebase-'+n+'.js');})).then(function(m){
  var app=m[0].getApps().filter(function(a){return a.name==='[DEFAULT]';})[0];if(!app)return null;var u=m[1].getAuth(app).currentUser;
  return u?{fs:m[2],db:m[2].getFirestore(app),au:m[1],u:u}:null;});}
function month(){return new Date(Date.now()+21600000).toISOString().slice(0,7).replace('-','');}
function sheet(t){return window.IQTOP.sheet(t).list;}
function p(list,text){var e=document.createElement('p');e.textContent=text;list.append(e);return e;}
function check(){
  if(busy)return;busy=true;
  fb().then(function(f){
    if(!f)return;var u=f.u,m=u.metadata||{},key='iq.join.'+u.uid,age=Date.now()-Date.parse(m.creationTime);
    if(MASTER.indexOf(String(u.email).toLowerCase())>-1||!(age<600000)||Math.abs(Date.parse(m.lastSignInTime)-Date.parse(m.creationTime))>10000||localStorage.getItem(key))return;
    var cref=f.fs.doc(f.db,'signupcount',month());
    return f.fs.getDoc(f.fs.doc(f.db,'config','signup')).then(function(s){var c=s.exists()?s.data():{open:true,quota:0};
      return f.fs.getDoc(cref).then(function(x){var n=(x.exists()?x.data().n:0);
        if(c.open===false||(c.quota>0&&n>=c.quota)){
          return u.delete().then(function(){return window.IQOUT&&IQOUT();}).then(function(){p(sheet('Registration is closed'),'New accounts are not being accepted right now. You can keep learning without signing in, and try again later.');});}
        return f.fs.setDoc(cref,{n:n+1,last:u.uid}).then(function(){localStorage.setItem(key,'1');
          if(n<100){var l=sheet('\ud83c\udf89 Welcome to IQRA VOCAB');p(l,'Dear '+(u.displayName||'learner')+', you are one of the first 100 learners to join us this month (number '+(n+1)+').');p(l,'Start with one set today. A few words every day will take you a long way. We are happy to have you.');}});});});
  }).catch(function(){}).then(function(){busy=false;});}
function admin(){
  var l=sheet('Registration'),s=p(l,'Loading\u2026');
  fb().then(function(f){if(!f){s.textContent='Sign in with the master account.';return;}
    var ref=f.fs.doc(f.db,'config','signup');
    return Promise.all([f.fs.getDoc(ref),f.fs.getDoc(f.fs.doc(f.db,'signupcount',month()))]).then(function(r){
      var c=r[0].exists()?r[0].data():{open:true,quota:0};s.textContent='New this month: '+(r[1].exists()?r[1].data().n:0);
      var lab=document.createElement('label'),on=document.createElement('input');on.type='checkbox';on.checked=c.open!==false;lab.append(on,' Allow new registrations');
      var q=document.createElement('input');q.type='number';q.min='0';q.value=c.quota||0;q.style.cssText='display:block;width:100%;box-sizing:border-box;padding:10px;margin:6px 0 12px;border-radius:10px;border:1px solid #8886';
      var b=document.createElement('button');b.textContent='Save';b.style.cssText='width:100%;border:0;border-radius:999px;padding:12px;background:#0d5560;color:#fff;font:700 15px system-ui';
      l.append(lab);p(l,'Monthly quota (0 = no limit)');l.append(q,b);
      b.onclick=function(){f.fs.setDoc(ref,{open:on.checked,quota:Math.max(0,parseInt(q.value,10)||0)},{merge:true}).then(function(){s.textContent='Saved.';},function(){s.textContent='Not saved. Publish the new rules first.';});};});
  }).catch(function(){s.textContent='Could not load. Check the rules and your internet.';});}
window.addEventListener('iq:signin',function(){setTimeout(check,1500);});
setTimeout(check,9000);
function wordAdmin(){
  var l=sheet('Download Word'),s=p(l,'Loading\u2026');
  fb().then(function(f){if(!f||MASTER.indexOf(String(f.u.email).toLowerCase())<0){s.textContent='Sign in with the master account.';return;}
    var ref=f.fs.doc(f.db,'config','signup');
    return f.fs.getDoc(ref).then(function(r){var v=r.exists()&&r.data().word===true,b=document.createElement('button');
      function paint(){s.textContent=v?'Now ON: everyone sees Download Word. (\u099a\u09be\u09b2\u09c1)':'Now OFF: nobody sees Download Word. (\u09ac\u09a8\u09cd\u09a7)';b.textContent=v?'Turn off':'Turn on';
        b.style.cssText='width:100%;border-radius:14px;padding:12px;font:700 15px system-ui;'+(v?'background:#fff;color:#7a1431;border:1px solid #e5d3a8':'background:linear-gradient(135deg,#7a1431,#a32a4a);color:#fff;border:0');}
      paint();l.append(b);
      b.onclick=function(){b.disabled=true;f.fs.setDoc(ref,{word:!v},{merge:true}).then(function(){v=!v;if(window.IQDOCX)IQDOCX.set(v);paint();b.disabled=false;},function(){s.textContent='Not saved. Check your internet and rules.';b.disabled=false;});};});
  }).catch(function(){s.textContent='Could not load. Check your internet.';});}
window.IQJOIN={admin:admin,check:check,wordAdmin:wordAdmin};
})();
