/* Sidebar profile: a small card on top; tap it for details, leaderboards and sign out. Nothing is removed. */
(function(){'use strict';
if(window.IQME)return;window.IQME=1;
var open=false;
var css=document.createElement('style');css.textContent=
'.iqme-head{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:1px solid rgba(176,138,62,.45);border-radius:18px;padding:11px 13px;margin:0 0 8px;background:linear-gradient(135deg,rgba(176,138,62,.16),rgba(176,138,62,.04));color:inherit;font:inherit;cursor:pointer}'+
'.iqme-av{flex:none;width:44px;height:44px;border-radius:50%;background:#0d5560 center/cover;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px}'+
'.iqme-head .iqme-t{flex:1;min-width:0}.iqme-t b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.iqme-t small{opacity:.7}'+
'.pf-slot:not(.iqme-open)>.pf-card{display:none}'+
'.iqme-acts{display:none;gap:8px;flex-wrap:wrap;margin:8px 0 4px}.iqme-open>.iqme-acts{display:flex}'+
'.iqme-acts button{flex:1 1 40%;border:1px solid rgba(128,128,128,.35);background:none;color:inherit;border-radius:12px;padding:10px;font:600 13px system-ui;cursor:pointer}'+
'.iqme-acts button.out{flex-basis:100%;color:#b3261e;border-color:rgba(179,38,30,.5)}'+
'i.iqfl{background:none!important;box-shadow:none!important;border:0!important;width:20px!important;height:26px!important;border-radius:0!important;transform:none!important;rotate:none!important;filter:none!important;animation:none!important}'+
'i.iqfl::before,i.iqfl::after{content:none!important}';
css.textContent+='.pf-slot>.pf-card{display:block!important}.iqme-head{cursor:default;margin:8px 0 0}.iqme-acts{display:flex}'+
'.pf-slot details.iqaw>summary{display:none}.pf-slot details.iqaw:not([open]){display:none}.pf-ringwrap{position:relative}'+
'.iqme-rib{position:absolute;left:50%;bottom:-13px;transform:translateX(-50%);z-index:3;min-width:46px;border:0;padding:3px 10px 8px;background:linear-gradient(180deg,#e8c15a,#a8781f);color:#2a1c02;font:800 12px system-ui;clip-path:polygon(0 0,100% 0,100% 100%,50% 72%,0 100%);cursor:pointer}'+
'.iqme-out{display:block;width:100%;margin:12px 0 0;border:1px solid rgba(179,38,30,.45);background:none;color:#b3261e;border-radius:12px;padding:9px;font:600 13px system-ui;cursor:pointer;position:relative;z-index:2}';
css.textContent+='.iqme-rib{left:-5px!important;bottom:-5px!important;transform:none!important;min-width:0!important;width:21px;height:21px;padding:0!important;border-radius:50%;clip-path:none!important;border:2px solid #fff!important;background:radial-gradient(circle at 35% 30%,#ffe9a8,#c8952c)!important;font:800 11px/17px system-ui!important;box-shadow:0 1px 3px #0005}'+
'.iqme-rib::before,.iqme-rib::after{content:"";position:absolute;z-index:-1;top:13px;width:7px;height:13px;background:#a8262b;clip-path:polygon(0 0,100% 0,100% 100%,50% 70%,0 100%)}.iqme-rib::before{left:1px;transform:rotate(16deg)}.iqme-rib::after{right:1px;transform:rotate(-16deg)}'+
'.pf-slot .pf-ins,.pf-slot .pf-lead,.pf-slot .iqme>em{display:none!important}.pf-slot .pf-row{cursor:pointer}.iqme-out{display:none}.iqme-showout>.iqme-out{display:block}';
css.textContent+='.pf-slot .pf-chips{flex-wrap:nowrap!important;gap:4px!important}.pf-slot .pf-chips>*{font-size:11px!important;padding:4px 7px!important;white-space:nowrap}';
css.textContent+='.pf-slot .pf-card{position:relative}.pf-slot .pf-stats .pf-st.iqme-xp{position:relative;overflow:visible;padding-left:19px}.iqme-fc{position:absolute;left:2px;bottom:1px;width:20px;height:34px;pointer-events:none}';
document.head.append(css);
/* Small canvas flame inside the Total XP card. One loop is exactly 20 seconds: every wave has a whole number of turns in 20 s
   and every spark has a fixed start time, so the loop joins itself without a jump. */
var FIRE=(function(){
  var P=20,W=20,H=34,BY=31,seed=7,live=[],raf=0,last=0,io=null;
  function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  function wave(lo,hi,n){var a=[],sum=0;for(var i=0;i<n;i++){var w=[Math.floor(lo+rnd()*(hi-lo)),rnd()*6.283,1/(1+i*.6)];sum+=w[2];a.push(w);}
    return function(t){var v=0;for(var i=0;i<a.length;i++)v+=a[i][2]*Math.sin(6.283185*a[i][0]*t/P+a[i][1]);return v/sum;};}
  /* tongues: x offset, height, half width, colour */
  var T=[[-3.6,13,3.4,'#d92d0c'],[3.7,12,3.3,'#d92d0c'],[0,21,6.2,'#e93a0e'],[-2.2,14,3.6,'#ff7410'],[2.5,15,3.4,'#ff7a12'],[0,15.5,4.6,'#ff9a16'],[-1,10,2.9,'#ffc423'],[1.4,9,2.6,'#ffd433'],[0,7,2.2,'#fff3b0']]
    .map(function(c){return {x:c[0],h:c[1],w:c[2],c:c[3],hh:wave(14,70,4),sw:wave(9,48,4),bd:wave(20,90,3),ww:wave(16,60,2)};});
  var FL=[3.1,8.4,13.2,17.6];/* short flare-ups */
  function flare(t){for(var i=0,v=0;i<FL.length;i++){var d=(t-FL[i])/.35;v=Math.max(v,Math.exp(-d*d));}return v;}
  var S=[],W2=[];
  function spark(at,big){S.push({at:at,life:.45+rnd()*(big?1.1:.85),x:(rnd()-.5)*8,y:BY-7-rnd()*11,vx:(rnd()-.5)*9,up:11+rnd()*(big?17:12),r:.22+rnd()*.5,wob:rnd()*6.283,c:rnd()<.3?'#ffe27a':rnd()<.6?'#ffa51f':'#ff6a14'});}
  for(var i=0;i<120;i++)spark(rnd()*P,false);
  FL.forEach(function(f){for(var k=0;k<10;k++)spark((f+rnd()*.35)%P,true);});
  /* small bits of flame that break off and fade */
  for(var j=0;j<34;j++)W2.push({at:rnd()*P,life:.28+rnd()*.3,x:(rnd()-.5)*9,y:BY-12-rnd()*9,vx:(rnd()-.5)*5,s:.9+rnd()*1.3});
  function tongue(g,x,base,w,h,sway,bend,col){var tx=x+sway,ty=base-h;g.fillStyle=col;g.beginPath();g.moveTo(x,base+1.6);
    g.bezierCurveTo(x-w*1.25,base+1,x-w*1.05+bend,base-h*.42,tx,ty);
    g.bezierCurveTo(x+w*.25+bend*1.3,base-h*.55,x+w*1.35-bend*.4,base-h*.18,x,base+1.6);g.fill();}
  function draw(g,t){
    g.clearRect(0,0,W,H);var f=flare(t),i,o,a;
    var gl=g.createRadialGradient(10,BY-6,1,10,BY-6,11);gl.addColorStop(0,'rgba(255,150,30,'+(.34+.2*f+.06*T[2].hh(t))+')');gl.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=gl;g.fillRect(0,BY-17,W,H-BY+17);
    for(i=0;i<T.length;i++){o=T[i];var h=o.h*(1+.3*o.hh(t)+.2*f),w=o.w*(1+.16*o.ww(t));
      g.globalAlpha=i<3?.92:.95;tongue(g,10+o.x*(1+.15*o.ww(t)),BY,w,h,o.sw(t)*(2.2+o.h*.08),o.bd(t)*3,o.c);}
    for(i=0;i<W2.length;i++){o=W2[i];a=((t-o.at+P)%P)/o.life;if(a>=1)continue;g.globalAlpha=(1-a)*.85;
      tongue(g,10+o.x+o.vx*a,o.y-9*a,o.s*(1-a*.5),o.s*3*(1-a*.4),Math.sin(a*7)*1.2,.6,a<.5?'#ff8a14':'#e8400e');}
    for(i=0;i<S.length;i++){o=S[i];a=((t-o.at+P)%P)/o.life;if(a>=1)continue;var x=10+o.x+o.vx*a+Math.sin(o.wob+a*9)*1.3,y=o.y-o.up*a;
      g.globalAlpha=a<.6?1:(1-a)/.4;g.fillStyle=o.c;g.beginPath();g.arc(x,y,o.r*(1-a*.45),0,6.283);g.fill();}
    g.globalAlpha=1;
  }
  function still(){return window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;}
  function tick(now){raf=0;live=live.filter(function(c){if(c.isConnected)return true;if(io)io.unobserve(c);return false;});if(!live.length)return;
    if(now-last>=33&&!document.hidden){last=now;var t=(now/1000)%P;live.forEach(function(c){if(c._vis!==false)draw(c._g,t);});}
    raf=requestAnimationFrame(tick);}
  return function(){var c=document.createElement('canvas'),d=Math.min(3,window.devicePixelRatio||1);c.className='iqme-fc';c.width=W*d;c.height=H*d;c.setAttribute('aria-hidden','true');
    var g=c.getContext('2d');if(!g)return c;g.scale(d,d);c._g=g;draw(g,1);
    if(!still()){if(!io&&window.IntersectionObserver)io=new IntersectionObserver(function(es){es.forEach(function(e){e.target._vis=e.isIntersecting;});});
      live.push(c);if(io)io.observe(c);if(!raf)raf=requestAnimationFrame(tick);}
    return c;};
})();
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function ls(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
function who(){var mail=ls('gsync.mail'),n='';try{if(window.IQPROF&&IQPROF.has())n=IQPROF.nick()||IQPROF.name();}catch(e){}return {mail:mail,name:n||(mail?mail.split('@')[0]:'Guest learner')};}
function paint(slot){
  var card=slot.querySelector(':scope>.pf-card');if(!card)return;
  var u=who(),certs=(slot.querySelector('details.iqaw .iqn')||{}).textContent||'',master=['zahidulislam1801@gmail.com','iqravocab@gmail.com'].indexOf(u.mail.toLowerCase())>-1;
  var wrap=card.querySelector('.pf-ringwrap'),det=card.querySelector('details.iqaw');
  if(certs&&wrap&&!wrap.querySelector('.iqme-rib')){var rb=mk('button','iqme-rib',certs);rb.type='button';rb.setAttribute('aria-label',certs+' certificates, show list');
    rb.onclick=function(e){e.stopPropagation();if(det){det.open=!det.open;}};wrap.append(rb);}
  if(u.mail&&!card.querySelector('.iqme-out')){var o=mk('button','iqme-out','Sign out');o.type='button';o.onclick=function(){if(o.dataset.sure!=='1'){o.dataset.sure='1';o.textContent='Tap again to sign out';return;}
      o.disabled=true;o.textContent='Signing out\u2026';Promise.resolve(window.IQOUT&&IQOUT()).then(function(){slot.dataset.iqme='';try{IQPROF.paint();}catch(e){}paint(slot);});};card.append(o);}
  var row=card.querySelector('.pf-row');
  if(u.mail&&row&&!row.dataset.iqme){row.dataset.iqme='1';row.title='Tap for account options';row.addEventListener('click',function(e){if(e.target.closest('button,a'))return;card.classList.toggle('iqme-showout');});}
  var xp=card.querySelectorAll('.pf-stats>.pf-st')[1];
  if(u.mail&&xp&&!xp.querySelector('.iqme-fc')){xp.classList.add('iqme-xp');xp.append(FIRE());}
  var sig=[u.name,u.mail,certs].join('|');
  if(slot.dataset.iqme===sig&&slot.querySelector(':scope>.iqme-acts'))return;slot.dataset.iqme=sig;
  [].forEach.call(slot.querySelectorAll(':scope>.iqme-head,:scope>.iqme-acts'),function(e){e.remove();});
  var acts=mk('div','iqme-acts');
  function btn(label,fn){var b=mk('button','',label);b.type='button';b.onclick=fn;acts.append(b);}
  btn('\ud83d\udd25 Weekly board',function(){if(window.IQTOP)IQTOP.week();});
  btn('\ud83c\udfc6 Top scores',function(){if(window.IQTOP)IQTOP.open();});
  card.after(acts);}
var t=0;function scan(){t=0;[].forEach.call(document.querySelectorAll('.pf-slot'),paint);}
new MutationObserver(function(){if(!t)t=setTimeout(scan,120);}).observe(document.documentElement,{childList:true,subtree:true});
})();
