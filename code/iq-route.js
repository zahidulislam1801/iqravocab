/* Back button and page link for overlays that keep no history of their own */
(function(){'use strict';
var LIST=[['.vc-ov','vcard'],['.ipp-pick','powerpoint'],['#iqfl','flashcards']],open=null,el=null,own=false;
function find(){for(var i=LIST.length;i--;){var e=document.querySelector(LIST[i][0]);if(e&&!e.hidden)return[e,LIST[i][1]];}return null;}
function check(){var f=find();
  if(f&&f[1]!==open){open=f[1];el=f[0];window.__IQOV=open;try{history.pushState({iqov:open},'',location.pathname+location.search+(location.hash||'#')+'/~'+open);}catch(e){}}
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
