/* IQRA quick quiz (quiz site only): the first questions start at once from a small word file (quizlite/<folder>.json)
   while the full app loads behind in a hidden frame. When it is ready, the answered questions are handed to the app's
   own quiz engine, which runs the rest (same scoring, report and certificate). Any problem -> the old loading way.
   build_quiz.js puts this script into the quiz site page. */
(function(){'use strict';
if(window.__IQFULL||location.hostname!=='iqraquiz.pages.dev')return;
var u=new URLSearchParams(location.search),m=/^([a-z0-9][a-z0-9-]{0,40})(?::([0-9,\-]{1,160}))?$/.exec(u.get('q')||'');
var types=u.get('t');
if(!m||u.get('x')==='m'||(types&&types.indexOf('m')<0))return;   /* mastery or no meaning questions: old way */
window.__IQLITE_ON=1;
var fid=m[1],N=parseInt(u.get('n'),10)>0?Math.min(+u.get('n'),999):(/^\d+$/.test(m[2]||'')?40:25),TOTAL=N===25?720:N>=40?1200:N*29;
var app=null,frame,ov,box,pool=[],all=[],done=[],t0=0,started=false,over=false,clockId=0,wantStart=false,title='';

function fallback(){if(over)return;over=true;clearInterval(clockId);
  fetch('/app-full.txt').then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(h){window.__IQFULL=1;document.open();document.write(h);document.close()},
    function(){document.body.textContent='Could not load the quiz. Please reload.'})}
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function setsOf(t,max){var o=[];if(!t){for(var i=0;i<max;i++)o.push(i);return o}
  t.split(',').forEach(function(p){var r=/^(\d{1,3})(?:-(\d{1,3}))?$/.exec(p);if(!r)return;var a=+r[1],b=r[2]?+r[2]:a;for(var i=a;i<=b&&i-a<=400;i++)if(i>=1&&i<=max&&o.indexOf(i-1)<0)o.push(i-1)});return o}

var CSS='html,body{margin:0;height:100%;background:#FBF6EA}'+
'#iql-f{position:fixed;inset:0;width:100%;height:100%;border:0;opacity:0;pointer-events:none}'+
'#iql{position:fixed;inset:0;z-index:5;overflow:auto;background:#FBF6EA;color:#14213D;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'+
'#iql .b{box-sizing:border-box;max-width:560px;margin:0 auto;padding:18px 16px calc(28px + env(safe-area-inset-bottom,0px))}'+
'#iql .brand{font-weight:800;letter-spacing:.14em;font-size:13px;color:#0A5560;text-align:center;margin:4px 0 14px}'+
'#iql .card{background:#fff;border:1px solid #E7DCC2;border-radius:22px;padding:20px 18px;box-shadow:0 16px 30px -22px rgba(20,33,61,.5)}'+
'#iql h1{font-size:22px;margin:0 0 6px}#iql p{margin:0 0 14px;line-height:1.5;color:#4A5578;font-size:15px}'+
'#iql .top{display:flex;justify-content:space-between;font-weight:700;font-size:14px;margin:0 2px 8px}'+
'#iql .bar{height:6px;border-radius:9px;background:#EADFC6;overflow:hidden;margin:0 0 14px}#iql .bar i{display:block;height:100%;background:#0DBE76}'+
'#iql .w{font:800 34px/1.2 Georgia,serif;text-align:center;margin:6px 0 4px;overflow-wrap:anywhere}'+
'#iql .lab{text-align:center;font-size:13px;color:#6B7494;margin:0 0 14px}'+
'#iql button{display:block;box-sizing:border-box;width:100%;font:inherit;font-size:15px;line-height:1.4;text-align:left;margin:0 0 10px;padding:13px 14px;border-radius:15px;border:1.5px solid #E2D8BF;background:#fff;color:#14213D;cursor:pointer}'+
'#iql button.on{border-color:#0DBE76;background:#E6F8EF;box-shadow:0 0 0 1px #0DBE76 inset}'+
'#iql button.go{background:#0DBE76;border-color:#0DBE76;color:#fff;font-weight:800;text-align:center}'+
'#iql button.alt{text-align:center;font-weight:700}#iql button:disabled{opacity:.55}'+
'#iql .st{text-align:center;font-size:12.5px;color:#7A6A3A;margin:6px 0 0}';

function shell(){var st=E('style');st.textContent=CSS;document.head.appendChild(st);
  frame=E('iframe');frame.id='iql-f';frame.title='IQRA quiz';frame.setAttribute('aria-hidden','true');frame.src='/full.html'+location.search;
  ov=E('div');ov.id='iql';box=E('div','b');ov.appendChild(box);document.body.appendChild(ov);document.body.appendChild(frame)}
function clear(){box.textContent='';box.appendChild(E('div','brand','IQRA VOCAB'))}
function note(){return E('div','st',app?'':'The rest of the quiz is loading in the background\u2026')}
var stNode=null,startBtns=null;

function intro(){clear();var c=E('div','card');c.appendChild(E('h1','',title||'Quiz'));
  c.appendChild(E('p','',N+' questions \u00b7 '+Math.round(TOTAL/60)+' minutes. You can start right away.'));
  var mail='';try{mail=localStorage.getItem('gsync.mail')||''}catch(e){}
  var go=E('button','go','Start now');go.onclick=function(){start()};c.appendChild(go);
  var si=null;
  if(!mail){si=E('button','alt','Sign in with Google first (getting ready\u2026)');si.disabled=true;c.appendChild(si);
    si.onclick=function(){si.disabled=true;Promise.resolve(app.connect()).then(function(){if(app.signed())start();else{si.disabled=false;si.textContent='Sign-in did not finish. Try again'}},function(){si.disabled=false;si.textContent='Sign-in did not finish. Try again'})};
    c.appendChild(E('p','','Sign in before you start to save the result and download a certificate.'))}
  box.appendChild(c);stNode=note();box.appendChild(stNode);startBtns=si}

function start(){if(started)return;started=true;t0=Date.now();
  if(app){hand();return}
  clockId=setInterval(tick,500);question()}
function elapsed(){return (Date.now()-t0)/1000}
function left(){return Math.max(0,TOTAL-elapsed())}
function clock(){var s=Math.ceil(left());return (s/60|0)+':'+('0'+s%60).slice(-2)}
var clockNode=null,current=null;
function tick(){if(clockNode)clockNode.textContent=clock();if(left()<=0&&app){record();hand()}}

function question(){
  var w=pool[done.length];
  if(!w||done.length>=N-1){wait();return}
  var wrong=shuf(all.filter(function(x){return x[0]!==w[0]&&x[3]===w[3]&&x[2]!==w[2]})).slice(0,3);
  if(wrong.length<3)wrong=shuf(all.filter(function(x){return x[0]!==w[0]&&x[2]!==w[2]})).slice(0,3);
  var opts=shuf([w].concat(wrong));current={w:w,opts:opts,sel:null,at:Date.now()};
  clear();var top=E('div','top');top.appendChild(E('span','','Question '+(done.length+1)+' of '+N));clockNode=E('span','',clock());top.appendChild(clockNode);box.appendChild(top);
  var bar=E('div','bar'),fill=E('i');fill.style.width=(done.length/N*100)+'%';bar.appendChild(fill);box.appendChild(bar);
  var c=E('div','card');c.appendChild(E('div','w',w[1]));c.appendChild(E('div','lab','Which meaning is closest to this word?'));
  var nx=E('button','go','Skip');
  opts.forEach(function(o){var b=E('button','opt',o[2]);b.setAttribute('aria-pressed','false');
    b.onclick=function(){current.sel=o[0];[].forEach.call(c.querySelectorAll('.opt'),function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');nx.textContent='Next'};c.appendChild(b)});
  nx.onclick=function(){record();if(app)hand();else question()};
  c.appendChild(nx);box.appendChild(c);stNode=note();box.appendChild(stNode);ov.scrollTop=0}
function record(){if(!current)return;var c=current;current=null;
  done.push({i:c.w[0],w:c.w[1],sel:c.sel,opts:c.opts.map(function(x){return x[0]}),spent:(Date.now()-c.at)/1000})}
function wait(){current=null;clockNode=null;clear();var c=E('div','card');c.appendChild(E('h1','','Almost ready\u2026'));c.appendChild(E('p','','Your answers are kept. The next question opens by itself.'));box.appendChild(c);wantStart=true}

function hand(){if(over)return;over=true;clearInterval(clockId);
  var ok=false;try{ok=app.start(done,elapsed())}catch(e){}
  if(!ok){over=false;fallback();return}
  frame.style.opacity='1';frame.style.pointerEvents='auto';frame.removeAttribute('aria-hidden');ov.remove();try{frame.focus();history.replaceState(history.state,'',location.pathname)}catch(e){}}

window.__IQLITE={ready:function(api){app=api;
  if(!started&&api.signed&&api.signed()&&startBtns)startBtns.remove();
  if(startBtns&&!started){startBtns.disabled=false;startBtns.textContent='Sign in with Google first'}
  if(stNode)stNode.textContent=started?'Ready. The full quiz opens after this question.':'';
  if(wantStart)hand()},
  fail:function(){fallback()}};

function boot(){
  fetch('/quizlite/'+fid+'.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
    var sets=setsOf(m[2],Math.ceil(j.w.length/j.size));
    all=j.w;title=j.name;pool=[];sets.forEach(function(s){pool=pool.concat(j.w.slice(s*j.size,s*j.size+j.size))});
    pool=shuf(pool.filter(function(x){return x[2]}));
    if(pool.length<4||installedHint)throw 0;
    shell();intro();
    setTimeout(function(){if(!app&&!over){if(!started)fallback();else if(stNode)stNode.textContent='Slow connection. Still loading\u2026'}},90000)
  }).catch(fallback)}
/* if the installed app is on this phone, keep the old way so the "open in the app?" question still appears */
var installedHint=false;
function ready(){var p=navigator.getInstalledRelatedApps?navigator.getInstalledRelatedApps().then(function(l){installedHint=!!(l&&l.length)},function(){}):Promise.resolve();
  Promise.race([p,new Promise(function(r){setTimeout(r,600)})]).then(boot)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
