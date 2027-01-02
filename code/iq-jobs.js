/* Background jobs: one round ball per job (bottom right) with progress ring and time left. */
(function(){
if(window.IQJ)return;
var list=[],box,timer;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function fmt(s){s=Math.max(1,Math.round(s));return s<60?s+'s':Math.floor(s/60)+'m '+s%60+'s'}
function host(){if(!box){var s=el('style');s.textContent='#iqj{position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:2147483002;display:flex;flex-direction:row-reverse;flex-wrap:wrap-reverse;gap:8px;max-width:calc(100vw - 20px);font-family:system-ui,sans-serif;pointer-events:none}#iqj .j{pointer-events:auto}#iqj .o{width:60px;height:60px;border-radius:50%;border:0;padding:4px;cursor:pointer;box-shadow:0 8px 20px #0005;background:conic-gradient(#d9a93a var(--p,0%),#eadfc4 0)}#iqj .o span{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;background:linear-gradient(135deg,#7a1431,#a32a4a);color:#fff;font:700 12px/1.15 system-ui;white-space:pre;text-align:center}#iqj .c{position:fixed;right:10px;bottom:calc(80px + env(safe-area-inset-bottom,0px));width:min(290px,calc(100vw - 20px));background:#fff;color:#2b1a1f;border:1px solid #e5d3a8;border-radius:14px;padding:12px;box-shadow:0 10px 30px #0004;font-size:13px;overflow-wrap:anywhere}#iqj .c[hidden]{display:none}#iqj .c small{display:block;margin:4px 0 8px}#iqj .c button{margin-right:8px;border:1px solid #e5d3a8;background:#fff;color:#7a1431;border-radius:14px;padding:7px 14px;font-weight:700;cursor:pointer}';document.head.append(s);box=el('div');box.id='iqj'}if(!box.isConnected)document.body.append(box)}
function remove(x){var i=list.indexOf(x);if(i<0)return;x.card.remove();list.splice(i,1);if(!list.length){clearInterval(timer);timer=0;box.remove()}}
function face(x,t,info){x.face.textContent=t;x.info.textContent=info;x.ball.setAttribute('aria-label',x.name+': '+info)}
function tick(){list.slice().forEach(function(x){
 if(x.over)return;var j=x.job;
 if(j.done||j.blob){x.end(true);return}
 if(j.abort){x.over=true;remove(x);return}
 if(j.queued){x.t0=0;x.ball.style.setProperty('--p','0%');face(x,'…','Waiting in the queue');return}
 if(!x.t0)x.t0=Date.now();
 if(j.note){face(x,'⟳',j.note);return}
 var p=Math.min(.99,j.pct||0),t=(Date.now()-x.t0)/1000,left=p>.04?fmt(t*(1-p)/p):'';
 x.ball.style.setProperty('--p',p*100+'%');
 face(x,Math.round(p*100)+'%'+(left?'\n'+left:''),Math.round(p*100)+'% · '+fmt(t)+' passed · '+(left?'about '+left+' left':'estimating time…'));
})}
window.IQJ={
 busy:function(k){return list.some(function(x){return x.k===k&&!x.over})},
 show:function(){list.forEach(function(x){x.pop.hidden=false})},
 add:function(k,name,job,cancel){
  host();var x={k:k,name:name,job:job,t0:job.queued?0:Date.now(),card:el('div','j')},go=el('button'),no=el('button',null,'Cancel');
  x.ball=el('button','o');x.face=el('span',null,'0%');x.ball.append(x.face);x.pop=el('div','c');x.pop.hidden=true;x.info=el('small',null,'Starting…');go.hidden=true;
  var skip=el('button',null,'Continue without them');skip.hidden=true;
  x.stuck=function(fn){if(fn&&skip.hidden)x.pop.hidden=false;skip.hidden=!fn;skip.onclick=function(){skip.hidden=true;x.pop.hidden=true;fn()}};
  x.pop.append(el('b',null,name),x.info,skip,go,no);x.card.append(x.pop,x.ball);box.append(x.card);list.push(x);
  var tap=null;
  x.ball.onclick=function(){if(tap){tap();return}var h=x.pop.hidden;list.forEach(function(y){y.pop.hidden=true});x.pop.hidden=!h};
  no.onclick=function(){if(!x.over){x.over=true;job.abort=true;if(cancel)cancel()}remove(x)};
  x.end=function(ok){if(x.over)return;x.over=true;if(ok)x.ball.style.setProperty('--p','100%');face(x,ok?'✓':'!',ok?'Done. Check your Downloads.':'Stopped. The file was not saved.');no.textContent='Close';setTimeout(function(){remove(x)},ok?7000:12000)};
  x.ready=function(save){x.over=true;x.ball.style.setProperty('--p','100%');face(x,'⬇','Ready. Tap the ball to download.');no.textContent='Discard';x.pop.hidden=false;go.textContent='Download';go.hidden=false;
   tap=go.onclick=function(){tap=null;go.hidden=true;save();face(x,'✓','Downloaded.');no.textContent='Close';setTimeout(function(){remove(x)},7000)}};
  x.fail=function(msg,retry){x.over=true;face(x,'!','Could not create the PDF: '+msg);no.textContent='Close';x.pop.hidden=false;go.textContent='Retry';go.hidden=false;
   go.onclick=function(){go.hidden=true;x.pop.hidden=true;x.over=false;x.t0=0;job.abort=false;no.textContent='Cancel';retry()}};
  if(!timer)timer=setInterval(tick,250);return x}
};
})();
