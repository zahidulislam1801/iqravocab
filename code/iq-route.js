/* Back button and page link for overlays that keep no history of their own */
(function(){'use strict';
/* a shared /~name link opens that tool once the set page is ready */
var want=(/\/~(vcard|powerpoint|flashcards|vocabflow|worksheet)$/.exec(location.hash)||[])[1],tries=0;
if(want){var t=setInterval(function(){
  var A=window.__IQAPP,on=A&&A.S&&A.S.screen==='set';
  if(on&&want==='vcard'){var b=document.querySelector('[aria-label="Generate V-card"]');if(b){clearInterval(t);b.click();}}
  else if(on&&want==='flashcards'&&window.IQFlash){clearInterval(t);window.IQFlash.open(A.CUR,A.S.set);}
  else if(on&&want==='powerpoint'&&window.IQPPT){clearInterval(t);window.IQPPT.open();}
  else if(on&&(want==='vocabflow'||want==='worksheet')){var q=document.querySelector(want==='vocabflow'?'[data-vfl="set"]':'#app .pdfb');if(q){clearInterval(t);q.click();}}
  if(++tries>60)clearInterval(t);},300);}
var LIST=[['.vfl-ov:not(.live)','vocabflow'],['.vc-ov','vcard'],['.ipp-pick','powerpoint'],['#iqfl','flashcards'],['.pdf-ov','worksheet']],open=null,el=null,own=false;
function find(){for(var i=LIST.length;i--;){var e=document.querySelector(LIST[i][0]);if(e&&!e.hidden)return[e,LIST[i][1]];}return null;}
function check(){var f=find();
  if(f&&f[1]!==open){open=f[1];el=f[0];window.__IQOV=open;try{history.pushState({iqov:open},'',location.pathname+location.search+(location.hash||'#')+'/~'+open);}catch(e){}}
  else if(!f&&open&&open==='vocabflow'&&document.querySelector('.vfl-stage')){open=el=null;window.__IQOV=null;try{history.replaceState({vfl:1},'',location.href.replace(/\/~vocabflow$/,'').replace(/#$/,''));}catch(e){}}
  else if(!f&&open){var n=open;open=el=null;window.__IQOV=null;setTimeout(function(){if(!open&&history.state&&history.state.iqov===n){own=true;history.back();}},600);}}
addEventListener('popstate',function(e){
  if(own){own=false;e.stopImmediatePropagation();return;}
  if(!open||(e.state&&e.state.iqov===open))return;
  e.stopImmediatePropagation();
  var x=el,b=x.querySelector('[aria-label="Close"],.vc-x')||[].find.call(x.querySelectorAll('button'),function(b){return /^(×|✕|close|back)/i.test(b.textContent.trim());});
  open=el=null;window.__IQOV=null;if(b)b.click();if(x.isConnected)x.remove();document.body.style.overflow='';
},true);
new MutationObserver(check).observe(document.documentElement,{childList:true,subtree:true});
})();

/* APK home-screen shortcuts: iqshortcut://open/<folder-id>
   Changing location.hash would fire popstate (the app reads that as Back and asks to exit), so:
   on a fresh start open the folder through the app's own restore(); if already running, set the link and reload. */
(function(){'use strict';
var C=window.Capacitor,P=C&&C.Plugins&&C.Plugins.App;if(!P)return;
function id(u){var m=/^iqshortcut:\/\/open\/([a-z0-9-]+)$/i.exec(String(u||''));return m&&m[1];}
function open(f,n){var A=window.__IQAPP,i=A&&A.FOLDERS?A.FOLDERS.findIndex(function(x){return x.id===f;}):-1;
  if(i<0||!A.restore||!document.querySelector('.folders .folder')){if(n<100)setTimeout(function(){open(f,n+1);},300);return;}
  A.restore({screen:'folder',folder:i,set:0});}
try{P.addListener('appUrlOpen',function(e){var f=id(e&&e.url);if(!f)return;
  history.replaceState(null,'',location.pathname+location.search+'#/'+f);location.reload();});}catch(e){}
try{P.getLaunchUrl().then(function(r){var u=r&&r.url,f=id(u);if(!f)return;
  try{if(sessionStorage.getItem('iq.sc')===u)return;sessionStorage.setItem('iq.sc',u);}catch(e){}
  open(f,0);}).catch(function(){});}catch(e){}
})();
