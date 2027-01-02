/* Background jobs: one round ball per job (bottom right) with progress ring and time left. */
(function(){
if(window.IQJ)return;
var list=[],box,timer;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function fmt(s){s=Math.max(1,Math.round(s));return s<60?s+'s':Math.floor(s/60)+'m '+s%60+'s'}
function host(){if(!box){var s=el('style');s.textContent='#iqj{position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:2147483002;display:flex;flex-direction:row-reverse;flex-wrap:wrap-reverse;gap:8px;max-width:calc(100vw - 20px);font-family:system-ui,sans-serif;pointer-events:none}#iqj .j{pointer-events:auto;position:relative}#iqj .q{position:absolute;right:-3px;top:-5px;width:24px;height:24px;border-radius:50%;border:2px solid #fff;background:#d9a93a;color:#3a0d18;font:800 14px/1 system-ui;padding:0;cursor:pointer}#iqj .q[hidden]{display:none}#iqj .o{width:60px;height:60px;border-radius:50%;border:0;padding:4px;cursor:pointer;box-shadow:0 8px 20px #0005;background:conic-gradient(#d9a93a var(--p,0%),#eadfc4 0)}#iqj .o span{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;background:linear-gradient(135deg,#7a1431,#a32a4a);color:#fff;font:700 12px/1.15 system-ui;white-space:pre;text-align:center}#iqj .c{position:fixed;right:10px;bottom:calc(80px + env(safe-area-inset-bottom,0px));width:min(290px,calc(100vw - 20px));background:#fff;color:#2b1a1f;border:1px solid #e5d3a8;border-radius:14px;padding:12px;box-shadow:0 10px 30px #0004;font-size:13px;overflow-wrap:anywhere}#iqj .c[hidden]{display:none}#iqj .c small{display:block;margin:4px 0 8px}#iqj .c button{margin-right:8px;border:1px solid #e5d3a8;background:#fff;color:#7a1431;border-radius:14px;padding:7px 14px;font-weight:700;cursor:pointer}#iqj .c{max-height:60vh;overflow:auto;border-top:4px solid #a32a4a}#iqj .lv em{display:block;color:#7a1431;font-weight:700;margin-bottom:4px}#iqj .r{display:flex;gap:8px;padding:6px 0;border-top:1px solid #f0e6cc}#iqj .r img{width:38px;height:38px;object-fit:contain;flex:none}#iqj .r span,#iqj .r i{display:block;font-size:11px;line-height:1.3}#iqj .lv{margin-bottom:8px}#iqj .c>button{display:block;width:100%;margin:0 0 8px}#iqj .c>button[hidden]{display:none}#iqj .bt{display:flex;gap:8px}#iqj .bt button{flex:1;margin:0;white-space:nowrap}#iqj .j+.j .o,#iqj .j:has(~.j) .o{width:50px;height:50px}#iqj .o span{font-size:11px}body:has(.mpx-ov) #iqj{bottom:150px}body:has(.mpx-ov) #iqj .c{bottom:215px;max-height:50vh}';document.head.append(s);box=el('div');box.id='iqj'}if(!box.isConnected)document.body.append(box)}
function live(x){var f=x.job.feed||[],k=(x.job.step||'')+f.map(function(a){return a.w}).join();if(x.k2===k)return;x.k2=k;x.live.replaceChildren(el('em',null,x.job.step||''));f.slice().reverse().forEach(function(a){var r=el('div','r'),t=el('div');if(a.src){var i=el('img');i.src=a.src;i.alt='';r.append(i)}t.append(el('b',null,a.w),el('span',null,a.t),el('i',null,a.s));r.append(t);x.live.append(r)})}
function remove(x){var i=list.indexOf(x);if(i<0)return;x.card.remove();list.splice(i,1);if(!list.length){awake();clearInterval(timer);timer=0;box.remove()}}
function face(x,t,info){x.face.textContent=t;x.info.textContent=info;x.ball.setAttribute('aria-label',x.name+': '+info)}
/* keep the screen on while a file is being made (a sleeping phone pauses the work), and warn before closing */
var lock=null,asking=false;
function busyNow(){return list.some(function(x){return !x.over})}
function awake(){var w=navigator.wakeLock,on=busyNow()&&!document.hidden;
 if(!on){if(lock){lock.release().catch(function(){});lock=null}return}
 if(!w||lock||asking)return;asking=true;
 w.request('screen').then(function(l){asking=false;lock=l;l.addEventListener('release',function(){if(lock===l)lock=null});if(!busyNow())awake()},function(){asking=false})}
document.addEventListener('visibilitychange',awake);
window.addEventListener('beforeunload',function(e){if(busyNow()){e.preventDefault();e.returnValue=''}});
function tick(){awake();list.slice().forEach(function(x){
 if(x.over)return;var j=x.job;
 if(j.done||j.blob){x.end(true);return}
 if(j.abort){x.over=true;remove(x);return}
 if(j.queued){x.t0=0;x.ball.style.setProperty('--p','0%');face(x,'…','Waiting in the queue');return}
 if(!x.t0)x.t0=Date.now();
 if(!x.pop.hidden)live(x);
 if(j.note){var m=/^Pictures (\d+) of (\d+)/.exec(j.note);face(x,m?Math.round(m[1]/m[2]*100)+'%\npics':'⟳',j.note);return}
 var p=Math.min(.99,j.pct||0),t=(Date.now()-x.t0)/1000,left=p>.04?fmt(t*(1-p)/p):'';
 x.ball.style.setProperty('--p',p*100+'%');
 face(x,Math.round(p*100)+'%'+(left?'\n~'+left:''),Math.round(p*100)+'% · '+fmt(t)+' passed · '+(left?'about '+left+' left':'estimating time…'));
})}
window.IQJ={
 busy:function(k){return list.some(function(x){return x.k===k&&!x.over})},
 show:function(){list.forEach(function(x){x.pop.hidden=false})},
 add:function(k,name,job,cancel){
  host();var x={k:k,name:name,job:job,t0:job.queued?0:Date.now(),card:el('div','j')},go=el('button'),no=el('button',null,'Cancel');
  x.ball=el('button','o');x.face=el('span',null,'0%');x.ball.append(x.face);x.pop=el('div','c');x.pop.hidden=true;x.info=el('small',null,'Starting…');go.hidden=true;
  var skip=el('button',null,'Continue without them');skip.hidden=true;
  var again=el('button',null,'Retry now');again.hidden=true;
  x.stuck=function(fn,re,n){skip.hidden=again.hidden=q.hidden=!fn;if(!fn)return;skip.textContent='Continue without them ('+n+')';skip.onclick=function(){skip.hidden=again.hidden=q.hidden=true;x.pop.hidden=true;fn()};again.onclick=function(){again.textContent='Retrying…';setTimeout(function(){again.textContent='Retry now'},1500);re()}};
  x.live=el('div','lv');var row=el('div','bt');x.pop.append(el('b',null,name),x.info,x.live,skip,row);row.append(again,go,no);x.card.append(x.pop,x.ball);box.append(x.card);list.push(x);
  var q=el('button','q','?');q.hidden=true;q.setAttribute('aria-label','Pictures need attention');q.onclick=function(){x.ball.onclick()};x.card.append(q);
  var tap=null;
  x.ball.onclick=function(){if(tap){tap();return}var h=x.pop.hidden;list.forEach(function(y){y.pop.hidden=true});x.pop.hidden=!h};
  no.onclick=function(){if(x.drop)x.drop();if(!x.over){x.over=true;job.abort=true;if(cancel)cancel()}remove(x)};
  x.end=function(ok){if(x.over)return;x.over=true;if(ok)x.ball.style.setProperty('--p','100%');face(x,ok?'✓':'!',ok?'Done. Check your Downloads.'+(x.job.noPic?' No picture in the library for '+x.job.noPic.length+' words: '+x.job.noPic.slice(0,5).join(', ')+(x.job.noPic.length>5?'…':''):''):'Stopped. The file was not saved.');no.textContent='Close';setTimeout(function(){remove(x)},ok?7000:12000)};
  x.ready=function(save){x.over=true;x.ball.style.setProperty('--p','100%');face(x,'⬇','Ready. Tap the ball to download.');no.textContent='Discard';x.pop.hidden=false;go.textContent='Download';go.hidden=false;
   tap=go.onclick=function(){tap=null;go.hidden=true;save();face(x,'✓','Downloaded.');no.textContent='Close';setTimeout(function(){remove(x)},7000)}};
  x.paused=function(resume,drop){x.over=true;x.drop=drop;face(x,'▶','This PDF stopped when the app was closed.');no.textContent='Discard';go.textContent='Resume';go.hidden=false;
   go.onclick=function(){go.hidden=true;x.pop.hidden=true;x.drop=null;x.over=false;x.t0=0;no.textContent='Cancel';resume()}};
  x.fail=function(msg,retry){x.over=true;face(x,'!','Could not create the PDF: '+msg);no.textContent='Close';x.pop.hidden=false;go.textContent='Retry';go.hidden=false;
   go.onclick=function(){go.hidden=true;x.pop.hidden=true;x.over=false;x.t0=0;job.abort=false;no.textContent='Cancel';retry()}};
  if(!timer)timer=setInterval(tick,250);return x}
};
})();
