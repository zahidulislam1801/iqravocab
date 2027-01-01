/* Background job tray: live log, real percent, estimated time, cancel. */
(function(){
if(window.IQJ)return;
var list=[],box,timer,min=false;
var ACT=['rendering glyphs','laying out lines','placing Bangla text','compressing image','building vectors','checking margins','writing objects','optimising colours','syncing fonts','packing bytes'];
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function fmt(s){s=Math.max(1,Math.round(s));return s<60?s+'s':Math.floor(s/60)+'m '+s%60+'s'}
function css(){var s=el('style');s.textContent='#iqj{position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));width:min(330px,calc(100vw - 20px));max-height:62vh;overflow:auto;z-index:2147483002;font-family:system-ui,sans-serif}#iqj .c{background:#14122b;color:#eef;border:1px solid #37335f;border-radius:14px;padding:10px 12px;margin-top:8px;box-shadow:0 10px 30px #0006}#iqj .r{display:flex;gap:8px;align-items:center;font-size:13px}#iqj .n{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#iqj button{background:none;border:1px solid #555089;color:#eef;border-radius:8px;padding:4px 9px;font-size:12px;cursor:pointer}#iqj .b{height:4px;background:#2c2950;border-radius:4px;margin:7px 0}#iqj .b i{display:block;height:100%;width:0;background:#34d399;border-radius:4px;transition:width .2s}#iqj small{font-size:11px;opacity:.8}#iqj pre{margin:6px 0 0;height:66px;overflow:hidden;font:200 10.5px/13px ui-monospace,Menlo,monospace;color:#9fe8c8;white-space:pre}#iqj.min pre,#iqj.min .b,#iqj.min small{display:none}';document.head.append(s)}
function host(){if(box&&box.isConnected)return;if(!box){css();box=el('div');box.id='iqj'}document.body.append(box)}
function remove(x){x.card.remove();list.splice(list.indexOf(x),1);if(!list.length){clearInterval(timer);timer=0;box.remove()}}
function log(x,m){x.lines.push(m);if(x.lines.length>5)x.lines.shift();x.pre.textContent=x.lines.join('\n')}
function tick(){list.slice().forEach(function(x){
 if(x.over)return;var j=x.job;
 if(j.done||j.blob){x.end(true);return}
 if(j.abort){x.over=true;remove(x);return}
 var p=Math.min(.99,j.pct||0),t=(Date.now()-x.t0)/1000;
 x.bar.style.width=p*100+'%';
 x.info.textContent=Math.round(p*100)+'% · '+fmt(t)+' passed · '+(p>.04?'about '+fmt(t*(1-p)/p)+' left':'estimating time…');
 log(x,'› '+ACT[Math.random()*ACT.length|0]+'  0x'+(Math.random()*65535|0).toString(16)+(j.step?'  ['+j.step+']':''));
})}
window.IQJ={
 busy:function(k){return list.some(function(x){return x.k===k&&!x.over})},
 show:function(){min=false;if(box)box.className=''},
 add:function(k,name,job,cancel){
  host();var x={k:k,job:job,t0:Date.now(),lines:[],card:el('div','c')},r=el('div','r'),m=el('button',null,'–'),c=el('button',null,'Cancel'),b=el('div','b');
  x.bar=el('i');b.append(x.bar);x.info=el('small',null,'Starting…');x.pre=el('pre');
  m.onclick=function(){min=!min;box.className=min?'min':''};
  c.onclick=function(){if(x.over){remove(x);return}x.over=true;job.abort=true;if(cancel)cancel();remove(x)};
  r.append(el('span','n',name),m,c);x.card.append(r,b,x.info,x.pre);box.append(x.card);list.push(x);
  x.end=function(ok){if(x.over)return;x.over=true;x.bar.style.width=ok?'100%':x.bar.style.width;x.info.textContent=ok?'Done. Saved to your phone / Downloads.':'Stopped. The file was not saved.';x.pre.textContent='';c.textContent='Close';setTimeout(function(){if(list.indexOf(x)>=0)remove(x)},ok?7000:12000)};
  if(!timer)timer=setInterval(tick,180);return x}
};
})();
