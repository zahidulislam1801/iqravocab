/* Save the whole app for offline use: code, word data and the small (thumbnail) pictures. */
(function(){'use strict';
if(window.IQOFF)return;
var last='',box=null,hide=0;
function pill(t){if(!box){box=document.createElement('div');box.setAttribute('role','status');box.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(78px + env(safe-area-inset-bottom,0px));z-index:2147482000;max-width:86vw;padding:8px 14px;border-radius:999px;background:#0d5560;color:#fff;font:600 12.5px system-ui;pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';}clearTimeout(hide);box.textContent='\u2b07 '+t;document.body.appendChild(box);if(!running)hide=setTimeout(function(){box.remove();},6000);}
var RE=/(?:data\/(?:pack\d\.js|d\/[\w-]+\.json)|code\/[\w-]+\.js)\?v=\w+/g,running=false;
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i;});}
function pool(items,n,fn){var i=0;function next(){if(i>=items.length)return Promise.resolve();return fn(items[i++]).then(next);}var w=[];while(n--)w.push(next());return Promise.all(w);}
function files(say){
  return fetch('index.html').then(function(r){return r.text();}).then(function(t){return caches.open('iqdata').then(function(c){
    var list=uniq(t.match(RE)||[]),done=0,bad=0;
    function save(u){return c.match(u).then(function(h){return h||c.add(u);}).then(function(){say('App and word data: '+(++done)+' files');},function(){bad++;});}
    return pool(list,4,save).then(function(){return Promise.all(list.filter(function(u){return /pack\d/.test(u);}).map(function(u){return c.match(u).then(function(r){return r?r.text():'';});}));})
      .then(function(p){var more=uniq(p.join('\n').match(RE)||[]).filter(function(u){return list.indexOf(u)<0;});return pool(more,4,save);}).then(function(){return bad;});});});}
function pictures(say){
  var IM=window.IqraMedia,C=window.IQRA_PICS_CONFIG||{};if(!IM)return Promise.resolve(-1);
  var bases=((IM.idx&&IM.idx.bases&&IM.idx.bases.site)||C.sites||[]).filter(function(x){return /^https?:\/\//.test(x);}),i=0;
  function words(){if(i>=bases.length)return Promise.reject();return fetch(bases[i++].replace(/\/$/,'')+'/manifest/words.json').then(function(r){if(!r.ok)throw 0;return r.json();}).catch(words);}
  return words().then(function(ws){return caches.open('iqpics').then(function(c){
    var keys=Object.keys(ws),n=0,bad=0;
    return pool(keys,4,function(w){return IM.find(w,ws[w][0][0]).then(function(it){
      var t=it&&IM.urls(it,'t')[0];if(!t)return;t=new URL(t,location.href).href;
      return c.match(t).then(function(h){return h||fetch(t,{mode:'cors'}).then(function(r){if(!r.ok)throw 0;return c.put(t,r);});}).then(function(){
        var m=IM.urls(it,'m')[0];if(m)return c.put(new URL(m,location.href).href,new Response('',{headers:{'x-iq-alias':t}}));});
    }).catch(function(){bad++;}).then(function(){if(++n%20===0||n===keys.length)say('Small pictures: '+n+' / '+keys.length);});}).then(function(){return bad;});});},function(){return -1;});}
function open(){
  var u=window.IQTOP.sheet('\u2b07\ufe0f Save for offline').list,p=document.createElement('p'),s=document.createElement('p'),b=document.createElement('button');
  p.textContent='Saves lessons, word data and small pictures on this device. Large pictures and cloud features still need internet. Best done on Wi-Fi.';
  b.textContent='Start saving';b.style.cssText='width:100%;border:0;border-radius:999px;padding:13px;background:#0d5560;color:#fff;font:700 15px system-ui';u.append(p,b,s);
  function say(t){last=t;s.textContent=t;pill(t);}
  if(running){b.disabled=true;s.textContent=last;}
  b.onclick=function(){if(running)return;if(!window.caches){say('This app window cannot store files.');return;}running=true;b.disabled=true;
    if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
    say('Saving in the background. You can close this.');files(say).then(function(f){return pictures(say).then(function(q){running=false;say(f?f+' files failed. Tap again to retry.':q===-1?'Lessons saved. Pictures could not be reached; try again.':q?'Saved. '+q+' pictures missing; tap again to retry.':'All saved for offline use.');});})
    .catch(function(){running=false;say('Stopped. Check your internet and storage space, then try again.');}).then(function(){running=false;b.disabled=false;});};}
window.IQOFF={open:open};
})();
