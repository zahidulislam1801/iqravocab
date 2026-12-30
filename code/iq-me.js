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
'.iqme-fire{width:20px;height:26px;flex:none;overflow:visible}.iqme-fire path{transform-origin:50% 100%;animation:iqmef .9s ease-in-out infinite alternate}'+
'.iqme-fire path:nth-child(2){animation-duration:.62s;animation-delay:-.3s}.iqme-fire path:nth-child(3){animation-duration:.47s}.iqme-fire path:nth-child(4){animation-duration:.73s;animation-delay:-.5s}.iqme-fire path:nth-child(5){animation-duration:.38s;animation-delay:-.2s}'+
'@keyframes iqmef{0%{transform:scale(1,.9) skewX(5deg)}50%{transform:scale(.94,1.06) skewX(-3deg)}100%{transform:scale(1.04,1) skewX(-6deg)}}'+
'i.iqfl{background:none!important;box-shadow:none!important;border:0!important;width:20px!important;height:26px!important;border-radius:0!important;transform:none!important;rotate:none!important;filter:none!important;animation:none!important}'+
'i.iqfl::before,i.iqfl::after{content:none!important}.iqme-fire{filter:drop-shadow(0 0 4px rgba(255,120,30,.55))}'+
'@media(prefers-reduced-motion:reduce){.iqme-fire path{animation:none}}';
css.textContent+='.pf-slot>.pf-card{display:block!important}.iqme-head{cursor:default;margin:8px 0 0}.iqme-fire{width:34px;height:44px;animation:none}.iqme-acts{display:flex}'+
'.pf-slot details.iqaw>summary{display:none}.pf-slot details.iqaw:not([open]){display:none}.pf-ringwrap{position:relative}'+
'.iqme-rib{position:absolute;left:50%;bottom:-13px;transform:translateX(-50%);z-index:3;min-width:46px;border:0;padding:3px 10px 8px;background:linear-gradient(180deg,#e8c15a,#a8781f);color:#2a1c02;font:800 12px system-ui;clip-path:polygon(0 0,100% 0,100% 100%,50% 72%,0 100%);cursor:pointer}'+
'.iqme-out{display:block;width:100%;margin:12px 0 0;border:1px solid rgba(179,38,30,.45);background:none;color:#b3261e;border-radius:12px;padding:9px;font:600 13px system-ui;cursor:pointer;position:relative;z-index:2}';
css.textContent+='.iqme-fire{width:26px!important;height:34px!important}'+
'.iqme-rib{left:-5px!important;bottom:-5px!important;transform:none!important;min-width:0!important;width:21px;height:21px;padding:0!important;border-radius:50%;clip-path:none!important;border:2px solid #fff!important;background:radial-gradient(circle at 35% 30%,#ffe9a8,#c8952c)!important;font:800 11px/17px system-ui!important;box-shadow:0 1px 3px #0005}'+
'.iqme-rib::before,.iqme-rib::after{content:"";position:absolute;z-index:-1;top:13px;width:7px;height:13px;background:#a8262b;clip-path:polygon(0 0,100% 0,100% 100%,50% 70%,0 100%)}.iqme-rib::before{left:1px;transform:rotate(16deg)}.iqme-rib::after{right:1px;transform:rotate(-16deg)}'+
'.pf-slot .pf-ins,.pf-slot .pf-lead,.pf-slot .iqme>em{display:none!important}.pf-slot .pf-row{cursor:pointer}.iqme-out{display:none}.iqme-showout>.iqme-out{display:block}';
document.head.append(css);
var FIRE='<svg class="iqme-fire" viewBox="0 0 40 52" aria-hidden="true"><defs><linearGradient id="iqf1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff7a18"/><stop offset=".55" stop-color="#e8350f"/><stop offset="1" stop-color="#a3120a"/></linearGradient><linearGradient id="iqf2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffe14d"/><stop offset=".6" stop-color="#ff9d14"/><stop offset="1" stop-color="#f4511e"/></linearGradient></defs><path fill="url(#iqf1)" d="M20 2C23 12 34 16 33 33C32 45 27 50 20 50C11 50 6 43 7 33C8 24 15 23 14 13C19 18 18 10 20 2Z"><animate attributeName="d" dur="0.55s" repeatCount="indefinite" values="M20 2C23 12 34 16 33 33C32 45 27 50 20 50C11 50 6 43 7 33C8 24 15 23 14 13C19 18 18 10 20 2Z;M25 3C19 13 36 19 33 34C32 45 26 50 20 50C12 50 5 44 7 32C10 22 9 20 9 11C17 18 23 14 25 3Z;M16 1C24 10 30 19 34 31C36 43 28 50 20 50C11 50 7 42 6 34C5 25 17 25 18 12C21 17 14 9 16 1Z;M20 2C23 12 34 16 33 33C32 45 27 50 20 50C11 50 6 43 7 33C8 24 15 23 14 13C19 18 18 10 20 2Z"/></path><path fill="url(#iqf2)" d="M21 13C22 23 30 25 28 37C27 45 24 49 20 49C14 49 11 43 12 36C13 30 18 30 17 22C21 26 20 19 21 13Z"><animate attributeName="d" dur="0.4s" repeatCount="indefinite" values="M21 13C22 23 30 25 28 37C27 45 24 49 20 49C14 49 11 43 12 36C13 30 18 30 17 22C21 26 20 19 21 13Z;M17 12C25 22 27 27 29 36C29 45 25 49 20 49C13 49 10 44 12 35C15 29 13 27 13 19C18 26 20 21 17 12Z;M24 15C19 24 31 29 28 38C27 45 24 49 20 49C15 49 11 42 13 37C11 30 21 28 21 21C24 26 23 20 24 15Z;M21 13C22 23 30 25 28 37C27 45 24 49 20 49C14 49 11 43 12 36C13 30 18 30 17 22C21 26 20 19 21 13Z"/></path><path fill="#fff6c2" d="M20 29C22 35 26 37 25 43C24 47 22 48 20 48C17 48 15 45 15 42C16 37 20 36 20 29Z"><animate attributeName="d" dur="0.3s" repeatCount="indefinite" values="M20 29C22 35 26 37 25 43C24 47 22 48 20 48C17 48 15 45 15 42C16 37 20 36 20 29Z;M18 27C23 34 25 38 26 43C25 47 23 48 20 48C16 48 14 46 15 41C18 38 19 33 18 27Z;M22 30C20 36 27 39 25 44C24 47 22 48 20 48C18 48 15 45 16 42C15 37 22 35 22 30Z;M20 29C22 35 26 37 25 43C24 47 22 48 20 48C17 48 15 45 15 42C16 37 20 36 20 29Z"/></path><circle r="1.3" fill="#ffb020" cx="11" cy="20"><animate attributeName="cy" values="22;-4" dur="0.9s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="0.9s" repeatCount="indefinite"/></circle><circle r="1" fill="#ffb020" cx="29" cy="20"><animate attributeName="cy" values="22;-4" dur="1.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.2s" repeatCount="indefinite"/></circle><circle r="0.8" fill="#ffb020" cx="23" cy="20"><animate attributeName="cy" values="22;-4" dur="0.7s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="0.7s" repeatCount="indefinite"/></circle></svg>';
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
  var sig=[u.name,u.mail,certs].join('|');
  if(slot.dataset.iqme===sig&&slot.querySelector(':scope>.iqme-head'))return;slot.dataset.iqme=sig;
  [].forEach.call(slot.querySelectorAll(':scope>.iqme-head,:scope>.iqme-acts'),function(e){e.remove();});
  var h=mk('div','iqme-head'),av=mk('span','iqme-av',u.name.charAt(0).toUpperCase()),pic=ls('gsync.pic');if(u.mail&&/^https:/.test(pic)){av.textContent='';av.style.backgroundImage='url("'+pic.replace(/"/g,'')+'")';}
  var t=mk('span','iqme-t');t.append(mk('b','',u.name),mk('small','',(u.mail?'Signed in':'Not signed in')+(certs?' \u00b7 '+certs+' certificate'+(certs==='1'?'':'s'):'')));
  var f=mk('span');f.innerHTML=FIRE;h.append(av,t,f);
  var acts=mk('div','iqme-acts');
  function btn(label,fn){var b=mk('button','',label);b.type='button';b.onclick=fn;acts.append(b);}
  btn('\ud83d\udd25 Weekly board',function(){if(window.IQTOP)IQTOP.week();});
  btn('\ud83c\udfc6 Top scores',function(){if(window.IQTOP)IQTOP.open();});
  if(master)btn('\ud83d\udeaa Registration',function(){if(window.IQJOIN)IQJOIN.admin();});
  if(master){btn('\ud83d\udc65 Learners',function(){if(window.IQMASTER)IQMASTER.users();});btn('\ud83d\udd17 Quiz links',function(){if(window.IQMASTER)IQMASTER.links();});}
  card.after(h,acts);}
var t=0;function scan(){t=0;[].forEach.call(document.querySelectorAll('.pf-slot'),paint);}
new MutationObserver(function(){if(!t)t=setTimeout(scan,120);}).observe(document.documentElement,{childList:true,subtree:true});
})();
