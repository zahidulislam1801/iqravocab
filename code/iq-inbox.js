
/* IQRA notifications: bell + inbox (daily words, verse, hadith, admin notices, articles), admin composers. Notices are stored in Firestore notices/{id}; the old notices/current document is still written for older app copies. */
(function(){'use strict';
if(window.IQINBOX)return;
var CFG={apiKey:"AIzaSyDNgKIh4CYkbCMbbvsyhb0aCPG4fsSAixs",authDomain:"iqravocab-c3e63.firebaseapp.com",projectId:"iqravocab-c3e63",storageBucket:"iqravocab-c3e63.firebasestorage.app",messagingSenderId:"1058920337301",appId:"1:1058920337301:web:b60a671fedd24fa041309c"};
var BASE='https://www.gstatic.com/firebasejs/10.12.2/',DAY=864e5,MAXDOC=950000;
var K={a:'gsync.inbox',r:'gsync.inboxRemote',g:'gsync.inboxGen',s:'gsync.inboxSeen',d:'gsync.inboxRead',o:'gsync.inboxSet',f:'gsync.inboxDraft',p:'gsync.inboxPriv',l:'gsync.inboxLocal'};
function ld(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function h(t,a){var e=document.createElement(t);if(a)for(var k in a){var v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}for(var i=2;i<arguments.length;i++){var c=arguments[i];(Array.isArray(c)?c:[c]).forEach(function(x){if(x==null||x===false)return;e.append(x.nodeType?x:document.createTextNode(String(x)));});}return e;}
var BELL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>';
var ICO={w:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h6a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-6"/><path d="M20 5v12h-7"/></svg>',v:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',h:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 8l9 5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',n:BELL,r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6"/></svg>'};
var PRIV=ld(K.p,[]),REM=ld(K.r,[]),AUTO=ld(K.a,[]),READ=ld(K.d,{}),SET=ld(K.o,{}),SEEN=ld(K.s,null),LOC=(function(a){return Array.isArray(a)?a:[];})(ld(K.l,[]));
function dn(d){d=d||new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/DAY);}
function d0(n){var u=new Date(n*DAY);return new Date(u.getUTCFullYear(),u.getUTCMonth(),u.getUTCDate()).getTime();}
function hs(n){n=Math.imul(n^(n>>>16),2246822507);n=Math.imul(n^(n>>>13),3266489909);return(n^(n>>>16))>>>0;}
function J(id){try{return JSON.parse(document.getElementById(id).textContent);}catch(e){return null;}}
var SETS=[['data','Word Smart 1',0],['data2','Word Smart 2',1],['data3',"Barron's 333",3],['data4','IBA Words!',4],['data5',"Magoosh's 1000",5],['data6',"Manhattan's 500",-1]],CACHE={};
function wl(si){if(!CACHE[si]){var j=J(SETS[si][0]);CACHE[si]=j&&j.words||[];}return CACHE[si];}
/* Daily words: every word (all six books, each word once) sits in one shuffled order. Three are sent per day, one after the other,
   so nothing repeats until the whole list has been sent; then a fresh shuffle starts. The order is the same on every device. */
var UNI=null,PERM={c:null,p:null};
function uni(){if(UNI)return UNI;var u=[],seen={};for(var si=0;si<SETS.length;si++){var ws=wl(si);for(var i=0;i<ws.length;i++){var c=ws[i],key=c&&c.w?String(c.w).toLowerCase():'';if(key&&!seen[key]&&c.b&&c.x&&c.x[0]){seen[key]=1;u.push(si*1e5+i);}}}return UNI=u;}
function prng(a){return function(){var t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function perm(c){if(PERM.c===c)return PERM.p;var p=uni().slice(),r=prng(hs(c*7919+20241)),i,j,t;for(i=p.length-1;i>0;i--){j=Math.floor(r()*(i+1));t=p[i];p[i]=p[j];p[j]=t;}PERM.c=c;PERM.p=p;return p;}
function usedWords(){var u={};AUTO.forEach(function(x){if(x.k==='w'&&x.o&&x.o.w)u[String(x.o.w).toLowerCase()]=1;});return u;}
function pickWord(pos,used){var L=uni().length;if(!L)return null;for(var s=0;s<L;s++){var q=pos+s,id=perm(Math.floor(q/L))[q%L],si=Math.floor(id/1e5),w=wl(si)[id%1e5];if(w&&!used[String(w.w).toLowerCase()])return{si:si,w:w,q:q};}return null;}
function genDay(n){var out=[],b=d0(n),at=function(x){return b+Math.round(x*36e5);},used=usedWords();
  var C=(window.IQFF&&window.IQFF.counts)?window.IQFF.counts():{w:3,v:1,h:1};for(var k=0;k<C.w;k++){var pk=pickWord(n*6+k,used),w=pk&&pk.w;
    if(w){used[String(w.w).toLowerCase()]=1;out.push({id:'a'+n+'w'+k,k:'w',t:at([8,15,20,11,17,22][k]),si:pk.si,hue:hs(pk.q*131+n)%360,o:{w:w.w,p:w.p,t:w.t,d:w.d,b:w.b,x:w.x.slice(0,2),o:[]}});}}
  var mk=J('mk')||[],hd=J('hd200')||[];for(var a=0;mk.length&&a<C.v;a++)out.push({id:'a'+n+'v'+(a||''),k:'v',t:at([5.5,13,19,9,16,21][a]),o:mk[hs(n*53+5+a*17)%mk.length]});   for(var m=0;hd.length&&m<C.h;m++)out.push({id:'a'+n+'h'+(m||''),k:'h',t:at([12.5,18,21.5,7,10,15.5][m]),o:hd[(n+m*67)%hd.length]});   return out;}
function ensure(){var gen=ld(K.g,[]),t=dn(),ch=false;
  for(var n=t-2;n<=t;n++)if(gen.indexOf(n)<0){try{AUTO=AUTO.concat(genDay(n));gen.push(n);ch=true;}catch(e){}}
  if(ch){var cut=Date.now()-60*DAY;AUTO=AUTO.filter(function(x){return x.t>cut;}).slice(-240);sv(K.a,AUTO);sv(K.g,gen.slice(-70));}}
/* ---- where a notice goes (paths) and how often each one comes back; chosen by the master in the composers ---- */
var CHN={inbox:'Inbox',banner:'Banner',popup:'Pop-up',review:'Review bar',bar:'Top bar',push:'Phone push'},FQN={once:'Once',open:'Every time the app opens',h6:'Every 6 hours',d1:'Every day',d3:'Every 3 days',w1:'Every week'},FQMS={h6:216e5,d1:DAY,d3:3*DAY,w1:7*DAY},FQK='gsync.noticeFq',FQ=ld(FQK,null),FQS={};
function chOf(x){return x&&Array.isArray(x.ch)&&x.ch.length?x.ch:null;}
function exMe(x){try{var m=String(localStorage.getItem('gsync.mail')||'').trim().toLowerCase();return!!(m&&x&&Array.isArray(x.ex)&&x.ex.indexOf(m)>-1);}catch(e){return false;}}   /* "Everyone except": this person was left out */
function inboxOn(x){var c=chOf(x);return!c||c.indexOf('inbox')>-1;}
function kindOf(c){return c.indexOf('banner')>-1?'banner':c.indexOf('popup')>-1?'popup':'quiet';}
function fqOf(x,c){var f=x&&x.fq&&x.fq[c];return f==='open'||FQMS[f]?f:'once';}
function fqDue(x,c,now){var f=fqOf(x,c),k=x._id+'|'+c;if(f==='open')return!FQS[k];var t=FQ&&FQ[k];if(!t)return true;return f!=='once'&&(t>now+DAY||now-t>=FQMS[f]);}
function fqMark(x,c,now){var k=x._id+'|'+c,ks;FQS[k]=1;if(!FQ)FQ={};FQ[k]=now;ks=Object.keys(FQ);if(ks.length>300)ks.slice(0,ks.length-300).forEach(function(i){delete FQ[i];});sv(FQK,FQ);}
function fqInit(now){if(FQ!==null)return;FQ={};REM.concat(PRIV,LOC).forEach(function(x){if(chOf(x)&&now-x.t>216e5)['popup','banner','bar','review'].forEach(function(c){if(fqOf(x,c)==='once')FQ[x._id+'|'+c]=now;});});sv(FQK,FQ);}
function fqSum(x){var a=[];(chOf(x)||[]).forEach(function(c){var f=x.fq&&x.fq[c];if(f&&f!=='once'&&FQN[f]&&c!=='inbox'&&c!=='push')a.push(CHN[c]+': '+FQN[f]);});return a.length?'\u21BB '+a.join(' \u00B7 '):'';}
function cleanCh(a,yours){return(Array.isArray(a)?a:[]).filter(function(c,i,r){return CHN[c]&&(c!=='bar'||yours)&&r.indexOf(c)===i;}).slice(0,6);}
function cleanFq(m,a){var r={};a.forEach(function(c){var v=m&&m[c];if(v==='open'||FQMS[v])r[c]=v;});return r;}
function ctaEl(o,u){return o.yours&&window.IQYOURS?h('button',{class:'iqi-cta',type:'button',onclick:function(){try{IQYOURS.open();}catch(e){}}},o.cta||'Continue'):u?h('a',{class:'iqi-cta',href:u,target:'_blank',rel:'noopener'},o.cta||'Open'):null;}
function items(){var now=Date.now(),a=[];
  AUTO.forEach(function(x){if(x.t<=now)a.push(x);});
  REM.forEach(function(x){if((x.start||0)<=now&&inboxOn(x))a.push({id:x._id,k:x.kind==='article'?'r':'n',t:x.t,o:x,pin:!!x.pin});});
  PRIV.forEach(function(x){if((x.start||0)<=now&&inboxOn(x))a.push({id:x._id,k:'n',t:x.t,o:x,pin:!!x.pin});});LOC.forEach(function(x){if(!x.ghost&&(x.start||0)<=now&&inboxOn(x))a.push({id:x._id,k:'n',t:x.t,o:x,pin:!!x.pin});});
  return a.sort(function(p,q){return(q.pin?1:0)-(p.pin?1:0)||q.t-p.t;});}
function unread(){return items().filter(function(x){return!READ[x.id];}).length;}
function badge(){var n=unread();document.querySelectorAll('.iqi-bell').forEach(function(b){var d=b.querySelector('.iqi-dot');if(d)d.remove();if(n)b.append(h('span',{class:'iqi-dot'},n>9?'9+':n));b.setAttribute('aria-label','Notifications'+(n?', '+n+' unread':''));});}
function btn(){var b=h('button',{class:'iconbtn iqi-bell',type:'button','aria-label':'Notifications',title:'Notifications',html:BELL,onclick:openPanel});var n=unread();if(n)b.append(h('span',{class:'iqi-dot'},n>9?'9+':n));return b;}
function col(o){return/^#[0-9a-f]{6}$/i.test(o&&o.color||'')?o.color:'#2338c9';}
function when(t){var d=new Date(t),n=new Date(),s=Math.round((n-d)/6e4);if(s<1)return'Just now';if(s<60)return s+' min ago';if(dn(d)===dn(n))return d.toLocaleTimeString('en-GB',{hour:'numeric',minute:'2-digit',hour12:true});if(dn(d)===dn(n)-1)return'Yesterday';return d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});}
function isM(){try{return !!(window.IQADM&&IQADM.isMaster&&IQADM.isMaster());}catch(e){return false;}}
function delBtn(o){if(!o||!o._id||o.aud==='one'||!isM())return null;var b=h('button',{class:'iqi-del',type:'button','aria-label':'Delete for everyone',title:'Delete for everyone',html:SI.trash});twoStep(b,SI.trash,'Delete?',function(){remove(o).then(function(){REM=REM.filter(function(r){return r._id!==o._id;});sv(K.r,REM);badge();if(PAINT)PAINT();say('Deleted for everyone');}).catch(function(){b.disabled=false;b.classList.remove('arm');b.innerHTML=SI.trash;say('Could not delete. Sign in as the master in Send a notice first.');});});return b;}
function safeUrl(u){return/^(https?:|mailto:)/i.test(u||'')?u:'';}
function logo(){var m=document.querySelector('.brand .mark.logo');return m?m.innerHTML:'';}
function iconEl(o,cls){var e=o.icon&&o.icon!=='logo';var s=h('span',{class:cls+(e?' em':'')});if(e)s.textContent=o.icon;else if(logo())s.innerHTML=logo();else{s.textContent='\u{1F514}';s.classList.add('em');}return s;}
/* ---------- safe article HTML ---------- */
var OKT=/^(P|BR|B|STRONG|I|EM|U|S|STRIKE|SPAN|DIV|H1|H2|H3|H4|UL|OL|LI|BLOCKQUOTE|TABLE|THEAD|TBODY|TR|TD|TH|IMG|A|HR|SUB|SUP|PRE|FONT|COLGROUP|COL)$/,OKS=/^(color|background(-color)?|font(-size|-family|-weight|-style)?|text-(align|decoration(-line)?|indent)|line-height|margin(-left|-right|-top|-bottom)?|padding(-left)?|direction|width|max-width|height|border(-collapse|-color|-style|-width)?|vertical-align)$/;
function clean(html){var d=new DOMParser().parseFromString('<body>'+html+'</body>','text/html');
  (function walk(n){Array.prototype.slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3)return;if(c.nodeType!==1){c.remove();return;}
    if(!OKT.test(c.tagName)){if(/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|LINK|META|FORM|INPUT|BUTTON|TEXTAREA|SELECT|SVG|MATH)$/.test(c.tagName)){c.remove();return;}walk(c);while(c.firstChild)c.parentNode.insertBefore(c.firstChild,c);c.remove();return;}
    Array.prototype.slice.call(c.attributes).forEach(function(a){var nm=a.name.toLowerCase(),v=a.value;
      if(nm==='style'){var keep=[];v.split(';').forEach(function(p){var i=p.indexOf(':');if(i<1)return;var k=p.slice(0,i).trim().toLowerCase(),x=p.slice(i+1).trim();if(OKS.test(k)&&!/url\(|expression|javascript|@import|</i.test(x))keep.push(k+':'+x);});if(keep.length)c.setAttribute('style',keep.join(';'));else c.removeAttribute('style');}
      else if(nm==='href'&&c.tagName==='A'){if(/^(https?:|mailto:)/i.test(v)){c.setAttribute('target','_blank');c.setAttribute('rel','noopener noreferrer');}else c.removeAttribute('href');}
      else if(nm==='src'&&c.tagName==='IMG'){if(!/^(data:image\/(png|jpe?g|webp|gif);base64,|https:\/\/)/i.test(v))c.remove();}
      else if(!/^(colspan|rowspan|dir|alt|size|face|color|width|height|align)$/.test(nm))c.removeAttribute(a.name);});
    if(c.parentNode)walk(c);});})(d.body);return d.body.innerHTML;}
/* ---------- cards ---------- */
var SHARE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.7 7.4-4.3M8.3 13.3l7.4 4.3"/></svg>';
var STAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 3 1.1-6.1L3.2 9.6l6.1-.8z"/></svg>',STARF=STAR.replace('fill="none"','fill="currentColor"'),LESSON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M8 9h8M8 13h8M8 17h4"/></svg>';
function say(m){var t=h('div',{class:'iqi-toast',role:'status'},m);document.body.append(t);requestAnimationFrame(function(){requestAnimationFrame(function(){t.classList.add('in');});});setTimeout(function(){t.classList.remove('in');setTimeout(function(){t.remove();},260);},2200);}
function copyTxt(t){function ok(){say('Copied \u2014 paste it anywhere to share');}
  function legacy(){var a=h('textarea',{style:'position:fixed;left:-9999px;top:0;opacity:0',readonly:''}),r=false;a.value=t;document.body.append(a);a.select();try{r=document.execCommand('copy');}catch(e){}a.remove();if(r)ok();else say('Sharing is not available on this device');}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,legacy);return;}legacy();}
function shareWord(x){var o=x.o,e=o.x&&o.x[0],ex='',u=/^https?:$/.test(location.protocol)?location.origin+location.pathname:'';
  if(e)e.s.forEach(function(g){ex+=g[1];});
  var t=o.w+(o.p?'  ('+o.p+')':'')+(o.t?' \u00B7 '+o.t:'')+'\n'+(o.d||'')+(o.b?'\n'+o.b:'')+(ex?'\n\n\u201C'+ex+'\u201D':'')+'\n\n\u2014 IQRA VOCAB',d={title:o.w,text:t};
  if(u)d.url=u;
  if(navigator.share){navigator.share(d).catch(function(er){if(er&&er.name==='AbortError')return;copyTxt(t+(u?'\n'+u:''));});return;}
  copyTxt(t+(u?'\n'+u:''));}
function notePic(word){var box=h('button',{class:'iqi-pic',type:'button','aria-label':'Open picture of '+word});box.hidden=true;
  var tries=0;(function find(){var P=window.IqraPics,M=window.IqraMedia;if(!P||!M){if(tries++<40)setTimeout(find,500);return;}
    P.lookup(word).then(function(it){if(!it)return;var img=h('img',{alt:word});box.appendChild(img);box.hidden=false;box.onclick=function(ev){ev.stopPropagation();M.lightbox(it);};
      var none=function(){box.hidden=true;};try{M.show(img,it).then(null,none);}catch(e){none();}},function(){});})();
  return box;}
function frame(x,c,kind,label,kids,tail){return h('article',{class:'iqi-c',style:'--c:'+c},h('div',{class:'iqi-eb'},h('span',{class:'iqi-ic',html:ICO[kind]}),h('b',null,label),h('time',null,when(x.t)),!READ[x.id]&&x.fresh?h('i',{class:'iqi-nw'}):null,tail||null),kids);}
function card(x){var o=x.o,k=x.k;
  if(k==='w'){var s=h('p',{class:'iqi-x1'}),e=o.x&&o.x[0];if(e)e.s.forEach(function(g){s.append(g[0]==='h'?h('mark',null,g[1]):g[1]);});
    var sb=null;try{if(window.IQV&&IQV.ws){var fi=SETS[x.si][2];if(fi<0)fi=window.__MN?__MN.fi():0;var fw=null,Fa=window.__IQAPP&&__IQAPP.FOLDERS&&__IQAPP.FOLDERS[fi],lw0=String(o.w).toLowerCase();if(Fa&&Fa.words){for(var q=0;q<Fa.words.length;q++){if(String(Fa.words[q].w).toLowerCase()===lw0){fw=Fa.words[q];break;}}}sb=IQV.ws(fw||o,fi,false);}}catch(_){}
    var shr=h('button',{class:'iqi-shr',type:'button','aria-label':'Share '+o.w,title:'Share',html:SHARE,onclick:function(ev){ev.stopPropagation();shareWord(x);}});
    var fi=SETS[x.si][2];if(fi<0)fi=window.__MN?__MN.fi():0;
    /* example switch (same small 1/5 button as Quick revision) */
    try{if(e&&window.IQV64X){var lst=[],seen={};(o.x||[]).forEach(function(q){if(!q||!q.s)return;var t=q.s.map(function(g){return g[1];}).join('').replace(/\s+/g,' ').trim();if(!t||seen[t])return;seen[t]=1;lst.push({s:q.s,t:t,n:q.n});});
      if(lst.length>1){var hs=h('span',{class:'iqne-t'}),col=h('div',{class:'iqne-col'});while(s.firstChild)hs.appendChild(s.firstChild);col.appendChild(hs);s.classList.add('iqne-x');s.appendChild(col);s.appendChild(window.IQV64X.wire(col,hs,lst,'mark'));}}}catch(_){}
    /* star (bookmark) beside share; it drives the app's own bookmark button, which stays hidden in the action row */
    var star=h('button',{class:'iqi-star',type:'button',hidden:true,'aria-label':'Add to favorites',title:'Add to favorites',html:STAR});
    var lc=h('button',{class:'iqi-lc',type:'button','aria-label':'Open the lesson card of '+o.w,title:'Lesson card',html:LESSON+'<span>Lesson</span>',onclick:function(ev){ev.stopPropagation();var F=window.__IQAPP&&__IQAPP.FOLDERS&&__IQAPP.FOLDERS[fi],ws=(F&&F.words)||[],k=-1,lw=String(o.w).toLowerCase();for(var i=0;i<ws.length;i++){if(String(ws[i].w).toLowerCase()===lw){k=i;break;}}if(k>=0&&window.IQV64X)window.IQV64X.lesson(fi,k);else say('The lesson card is not available for this word');}});
    var cd=frame(x,'hsl('+x.hue+' 46% 44%)','w','Word of the day \u00B7 '+SETS[x.si][1],[notePic(o.w),h('p',{class:'iqi-w'},o.w,o.p?h('small',null,o.p):null,o.t?h('span',{class:'iqi-pos'},o.t):null),h('p',{class:'iqi-d'},o.d),o.b?h('p',{class:'iqi-bn'},o.b):null,e?s:null,h('div',{class:'iqi-act iqi-actw'},sb,lc)],h('span',{class:'iqi-tl'},star,shr));
    function sync(){var b=cd.querySelector('.iqi-actw .iqb-star');if(!b)return false;var on=b.getAttribute('aria-pressed')==='true';star.hidden=false;star.classList.toggle('on',on);star.setAttribute('aria-pressed',on?'true':'false');star.setAttribute('aria-label',on?'Remove from favorites':'Add to favorites');star.title=on?'Remove from favorites':'Add to favorites';star.innerHTML=on?STARF:STAR;return true;}
    star.addEventListener('click',function(ev){ev.stopPropagation();var b=cd.querySelector('.iqi-actw .iqb-star');if(b){b.click();setTimeout(sync,40);}});
    var tn=0;(function tryS(){if(!sync()&&tn++<40)setTimeout(tryS,150);})();
    return cd;}
  if(k==='v')return frame(x,'#0d9f6e','v','Verse of the day',[h('p',{class:'iqi-ar',lang:'ar',dir:'rtl'},o.a),h('p',{class:'iqi-en'},o.e),h('p',{class:'iqi-ref'},o.r),o.k?h('p',{class:'iqi-key'},o.k):null]);
  if(k==='h')return frame(x,'#b8892b','h','Hadith of the day',[h('p',{class:'iqi-en',style:'margin-top:8px;font-size:.98rem'},o.t),h('p',{class:'iqi-ref'},o.r)]);
  var c=col(o);
  if(k==='r')return h('article',{class:'iqi-c',style:'--c:'+c},o.cover?h('img',{class:'iqi-img',style:'margin:0 0 10px',src:o.cover,alt:''}):null,h('div',{class:'iqi-eb'},h('span',{class:'iqi-ic',html:ICO.r}),h('b',null,o.label||'Article'),h('time',null,when(x.t)),!READ[x.id]&&x.fresh?h('i',{class:'iqi-nw'}):null),h('h4',{class:'iqi-rt'},o.title),o.summary?h('p',{class:'iqi-rs'},o.summary):null,h('button',{class:'iqi-cta',type:'button',onclick:function(){openReader(o);}},'Read article'));
  return noticeCard(x.t,o,x);}
var TROPHY='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a1 1 0 0 0-1 1c0 2.2 1.6 3.8 4 4M16 6h3a1 1 0 0 1 1 1c0 2.2-1.6 3.8-4 4"/><path d="M12 13v3M10 16h4v4h-4zM8.5 20h7"/></svg>';
function awardCard(t,o,x){var ch=h('div',{class:'iqi-pch'});(o.chips||[]).forEach(function(s){ch.append(h('span',null,s));});
return h('article',{class:'iqi-c iqi-pa',style:'--c:'+col(o)},h('div',{class:'iqi-nrow'},h('span',{class:'iqi-pm','aria-hidden':'true',html:TROPHY}),h('div',{class:'iqi-nt'},h('div',{class:'iqi-eb'},h('b',null,'Award earned'),h('span',{class:'iqi-by sm',title:'A private message for you',html:SHIELD+'<span>Just for you</span>'}),h('time',null,when(t)),x&&!READ[x.id]&&x.fresh?h('i',{class:'iqi-nw'}):null),h('h4',null,o.title||'Congratulations!'),h('p',null,o.text||''),(o.chips&&o.chips.length)?ch:null)));}
function awardBanner(o,st){var c=col(o);return h('div',{class:'wb iqi-wb iqi-mb iqi-pa'+(st?' iqi-st in':''),role:'status','aria-live':'polite',style:'--act:'+c+';--act-hi:color-mix(in srgb,'+c+' 68%,#fff)'},h('span',{class:'wb-g','aria-hidden':'true',lang:'ar'},'\u0627\u0642\u0631\u0623'),h('span',{class:'iqi-pm','aria-hidden':'true',html:TROPHY}),h('div',{class:'wb-t'},h('span',{class:'iqi-pe'},'Award earned'),h('b',null,o.title||'Congratulations!'),h('small',null,o.text||'')),(!st&&!o.stay)?h('i',{class:'wb-p',style:'animation-duration:'+hold(o)+'ms'}):null);}
function noticeCard(t,o,x){if(o.prem==='award')return awardCard(t,o,x);var c=col(o),u=safeUrl(o.url);
  return h('article',{class:'iqi-c',style:'--c:'+c},h('div',{class:'iqi-nrow'},iconEl(o,'iqi-ni'),h('div',{class:'iqi-nt'},h('div',{class:'iqi-eb'},h('b',null,o.label||'Notice'),h('span',{class:'iqi-by sm',title:o.aud==='one'?'A private message for you':'Sent by the Master Admin',html:SHIELD+'<span>'+(o.aud==='one'?'Just for you':'Master Admin')+'</span>'}),o.pin?h('span',{class:'iqi-pin'},'\u{1F4CC}'):null,h('time',null,when(t)),x&&!READ[x.id]&&x.fresh?h('i',{class:'iqi-nw'}):null,delBtn(o)),o.title?h('h4',null,o.title):null,h('p',null,o.text))),o.img?h('img',{class:'iqi-img',src:o.img,alt:''}):null,ctaEl(o,u));}
/* ---------- panel ---------- */
var OV=null,FIL='all',PAINT=null;
function shell(cls,head,kids,onclose){var ov=h('div',{class:'iqi-ov '+cls,role:'dialog','aria-modal':'true'},h('div',{class:'iqi-sh'},head,kids));
  function close(){document.removeEventListener('keydown',esc);ov.classList.remove('in');setTimeout(function(){ov.remove();},260);if(onclose)onclose();}
  function esc(e){if(e.key==='Escape')close();}
  ov.addEventListener('click',function(e){if(e.target===ov)close();});document.addEventListener('keydown',esc);document.body.append(ov);requestAnimationFrame(function(){requestAnimationFrame(function(){ov.classList.add('in');});});return{ov:ov,close:close};}
function xbtn(f){return h('button',{class:'iqi-x',type:'button','aria-label':'Close',html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',onclick:f});}
function openPanel(){if(OV)return;ensure();
  var fresh={};items().forEach(function(x){if(!READ[x.id])fresh[x.id]=1;});
  var list=h('div',{class:'iqi-list'}),chips=h('div',{class:'iqi-chips'}),set=h('div',{class:'iqi-set'}),FILT=[['all','All'],['w','Words'],['vh','Verse & Hadith'],['n','Notices'],['r','Articles']];
  function ok(x){return FIL==='all'||(FIL==='vh'?(x.k==='v'||x.k==='h'):x.k===FIL);}
  function paint(){chips.replaceChildren.apply(chips,FILT.map(function(f){return h('button',{type:'button',class:'iqi-chip'+(FIL===f[0]?' on':''),onclick:function(){FIL=f[0];paint();}},f[1]);}));
    var L=items().filter(ok);list.replaceChildren();if(!L.length)list.append(h('div',{class:'iqi-empty'},'Nothing here yet. A few words, a verse and a Hadith arrive every day.'));
    L.forEach(function(x){x.fresh=!!fresh[x.id];list.append(card(x));});}
  var S=shell('',h('div',{class:'iqi-hd'},h('div',null,h('b',null,'Notifications'),h('small',null,'Words, verse, Hadith, notices and articles')),xbtn(function(){S.close();})),[chips,list],function(){OV=null;PAINT=null;items().forEach(function(x){READ[x.id]=1;});var k=Object.keys(READ);if(k.length>500)k.slice(0,k.length-500).forEach(function(i){delete READ[i];});sv(K.d,READ);badge();});
  OV=S.ov;PAINT=paint;paint();}
function openReader(o){var c=col(o),S;S=shell('iqi-rd',h('div',{class:'iqi-hd'},h('div',null,h('small',null,(o.label||'Article')+' \u00B7 '+new Date(o.t||Date.now()).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}))),xbtn(function(){S.close();})),h('div',{class:'iqi-rb',style:'--c:'+c},o.cover?h('img',{class:'iqi-cover',src:o.cover,alt:'',style:'margin:0 -20px 14px;width:calc(100% + 40px)'}):null,h('h2',{style:'margin:0 0 10px;font:800 1.6rem/1.2 var(--f-display,inherit)'},o.title),h('div',{class:'iqi-art',html:clean(o.html||'')})));}
/* ---------- live banner / pop-up in the welcome-banner design ---------- */
var SHIELD='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>';
function urgent(o){return/urgent|important|alert/i.test(o&&o.label||'');}
function hold(o){return 3800+Math.min(3000,((o.title||'').length+(o.text||'').length)*22);}
function bannerEl(o,st){if(o.prem==='award')return awardBanner(o,st);var c=col(o),u=urgent(o);return h('div',{class:'wb iqi-wb iqi-mb'+(u?' iqi-ur':'')+(st?' iqi-st in':''),role:u?'alert':'status','aria-live':u?'assertive':'polite',style:'--act:'+c+';--act-hi:color-mix(in srgb,'+c+' 68%,#fff)'},h('span',{class:'wb-g','aria-hidden':'true',lang:'ar'},'\u0627\u0642\u0631\u0623'),iconEl(o,'wb-i'),h('div',{class:'wb-t'},h('span',{class:'iqi-by'},h('span',{class:'iqi-by-i',html:SHIELD}),'Master Admin',o.label?h('em',null,o.label):null),h('b',null,o.title||o.label||'Notice'),h('small',null,o.text||'')),(!st&&!o.stay)?h('i',{class:'wb-p',style:'animation-duration:'+hold(o)+'ms'}):null);}
function popCard(o,done){var u=safeUrl(o.url),nk='';try{nk=window.IQPROF&&IQPROF.has()?IQPROF.nick():'';}catch(e){}return h('div',{class:'iqi-c iqi-pc iqi-mp'+(urgent(o)?' iqi-ur':''),style:'--c:'+col(o)},h('div',{class:'iqi-ph'},h('span',{class:'iqi-by'},h('span',{class:'iqi-by-i',html:SHIELD}),'From the Master Admin'),h('time',null,when(o.t||Date.now()))),h('div',{class:'iqi-nrow',style:'margin-top:0'},iconEl(o,'iqi-ni'),h('div',{class:'iqi-nt'},h('div',{class:'iqi-eb'},h('b',null,o.label||'Notice')),h('h4',{style:'font-size:1.15rem;margin-top:4px'},o.title||''),nk?h('p',{class:'iqi-hi'},'Hi '+nk+','):null,h('p',null,o.text||''))),o.img?h('img',{class:'iqi-img',src:o.img,alt:''}):null,ctaEl(o,u),done?h('button',{class:'iqi-go',type:'button',onclick:done},'Got it'):null);}
var LIVE=null;
function hideLive(){if(!LIVE)return;var e=LIVE;LIVE=null;e.classList.add('fast');e.classList.remove('in');setTimeout(function(){e.remove();},460);}
function whenFree(f){var n=0;(function t(){if(document.querySelector('.wb:not(.iqi-wb)')&&n++<40)return setTimeout(t,700);f();})();}
function showLive(n,pv){var o=n;if(n.kind==='article')o={kind:'banner',label:'Article',title:'New article',text:n.title,color:n.color,icon:'\u{1F4F0}'};
  var go=function(){hideLive();try{if(!pv&&navigator.vibrate)navigator.vibrate(urgent(o)?[70,50,70]:25);}catch(e){}
    if(o.kind==='popup'){var po=h('div',{class:'iqi-po',role:'dialog','aria-modal':'true'}),done=function(){po.classList.remove('in');setTimeout(function(){po.remove();},320);};po.append(popCard(o,done));po.addEventListener('click',function(e){if(e.target===po)done();});document.body.append(po);requestAnimationFrame(function(){requestAnimationFrame(function(){po.classList.add('in');});});return;}
    var b=bannerEl(o);LIVE=b;b.addEventListener('click',function(){hideLive();if(o.yours&&window.IQYOURS)try{IQYOURS.open();}catch(e){}});document.body.append(b);requestAnimationFrame(function(){requestAnimationFrame(function(){b.classList.add('in');});});
    if(!o.stay)setTimeout(function(){if(LIVE===b)hideLive();},3800+Math.min(3000,((o.title||'').length+(o.text||'').length)*22));};
  if(pv)go();else whenFree(go);}
function liveCheck(){var now=Date.now();
  if(SEEN===null){SEEN={};REM.concat(PRIV,LOC).forEach(function(x){if(now-x.t>216e5)SEEN[x._id]=1;});sv(K.s,SEEN);}
  var c=REM.concat(PRIV,LOC).filter(function(x){var l=!chOf(x)&&(x.kind==='banner'||x.kind==='popup'||(x.kind==='article'&&x.live));return l&&!SEEN[x._id]&&(!x.end||x.end>now)&&(x.start||0)<=now;}).sort(function(p,q){return q.t-p.t;})[0];
  if(c){SEEN[c._id]=1;var k=Object.keys(SEEN);if(k.length>300)delete SEEN[k[0]];sv(K.s,SEEN);showLive(c);}try{liveCh();}catch(e){}}
/* ---- notices with chosen paths: each path shows on its own schedule (once, every open, every few hours or days) ---- */
var CHL=['popup','banner','bar'];
function liveCh(){var now=Date.now();fqInit(now);
  var L=REM.concat(PRIV,LOC).filter(function(x){return chOf(x)&&(!x.end||x.end>now)&&(x.start||0)<=now;}).sort(function(p,q){return q.t-p.t;});
  for(var i=0;i<L.length;i++){var x=L[i],due=CHL.filter(function(c){return x.ch.indexOf(c)>-1&&fqDue(x,c,now);});
    if(!due.length)continue;
    due.forEach(function(c){fqMark(x,c,now);});
    due.forEach(function(c){if(c==='bar'){try{if(window.IQYOURS&&IQYOURS.bar)IQYOURS.bar({title:x.title,text:x.text,cta:x.cta});}catch(e){}}else showLive(Object.assign({},x,{kind:c}));});
    break;}}
function reviewDue(){var now=Date.now();fqInit(now);return REM.concat(PRIV,LOC).filter(function(x){return chOf(x)&&x.ch.indexOf('review')>-1&&(!x.end||x.end>now)&&(x.start||0)<=now&&fqDue(x,'review',now);}).sort(function(p,q){return q.t-p.t;}).slice(0,2);}
function reviewShown(id){var x=REM.concat(PRIV,LOC).filter(function(y){return y._id===id;})[0];if(x)fqMark(x,'review',Date.now());}
/* ---------- cloud ---------- */
var fb=null,fbP=null,tries=0;
function load(){if(fb)return Promise.resolve(fb);return fbP||(fbP=Promise.all([import(BASE+'firebase-app.js'),import(BASE+'firebase-auth.js'),import(BASE+'firebase-firestore.js')]).then(function(a){var app=a[0].getApps().length?a[0].getApp():a[0].initializeApp(CFG);fb={au:a[1],fs:a[2],auth:a[1].getAuth(app),db:a[2].getFirestore(app)};return fb;}).catch(function(e){fbP=null;throw e;}));}
var HOOKS=[];
function listen(){load().then(function(f){var q=f.fs.query(f.fs.collection(f.db,'notices'),f.fs.orderBy('t','desc'),f.fs.limit(60));
  f.fs.onSnapshot(q,function(s){var a=[];s.forEach(function(d){var v=d.data();if(d.id==='current'||!v||v.on===false||!(v.kind||v.html))return;v._id=d.id;if(!exMe(v))a.push(v);});
    if(!s.metadata.fromCache||!REM.length){REM=a;if(!sv(K.r,a))sv(K.r,a.filter(function(x){return x.kind!=='article';}));}
    badge();liveCheck();HOOKS.forEach(function(g){try{g();}catch(e){}});},function(){});}).catch(function(){if(++tries<6)setTimeout(listen,60000);});}
function send(o){return load().then(function(f){var u=f.auth.currentUser;if(!u)throw{code:'not-signed-in'};var now=Date.now(),id='m_'+now.toString(36)+Math.random().toString(36).slice(2,5),art=o.kind==='article',st=o.start||now;
  var d={id:id,on:true,kind:o.kind,label:o.label||'',title:String(o.title||'').trim().slice(0,120),text:String(o.text||'').trim().slice(0,600),color:o.color||'#2338c9',icon:o.icon||'logo',img:o.img||'',url:safeUrl(o.url),cta:String(o.cta||'').slice(0,30),pin:!!o.pin,stay:!!o.stay,push:!!o.push&&!art,start:st,end:o.ms?st+o.ms:0,by:u.email||'',t:now};
  if(art||o.push)d.pushed=false;if(!art&&Array.isArray(o.ch)&&o.ch.length){d.ch=cleanCh(o.ch,o.yours);d.fq=cleanFq(o.fq,d.ch);if(o.yours)d.yours=1;}if(art){d.summary=String(o.summary||'').slice(0,240);d.html=o.html;d.cover=o.cover||'';d.live=!!o.live;d.text='';}
  if(Array.isArray(o.ex)&&o.ex.length)d.ex=o.ex.map(function(e){return String(e||'').trim().toLowerCase();}).filter(function(e){return /^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(e);}).slice(0,60);
  if(JSON.stringify(d).length>MAXDOC)throw{code:'too-big'};
  var P=f.fs.setDoc(f.fs.doc(f.db,'notices',id),d);
  if(o.kind==='banner'||o.kind==='popup')P=P.then(function(){return f.fs.setDoc(f.fs.doc(f.db,'notices','current'),{id:String(now),on:true,kind:o.kind,title:d.title.slice(0,80),text:d.text.slice(0,400),color:d.color,start:st,end:d.end,by:d.by,t:now,ex:d.ex||[]});});
  return P.then(function(){return d;});});}
function remove(x){return load().then(function(f){if(!f.auth.currentUser)throw{code:'not-signed-in'};var P=f.fs.deleteDoc(f.fs.doc(f.db,'notices',x._id));
  if((x.kind==='banner'||x.kind==='popup')&&window.IQNOTICE){var c=IQNOTICE.current();if(c&&String(c.id)===String(x.t))P=P.then(function(){return IQNOTICE.clear();});}return P;});}
function image(file,max,q){return new Promise(function(res,rej){var r=new FileReader();r.onerror=rej;r.onload=function(){var im=new Image();im.onerror=rej;im.onload=function(){var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',q));};im.src=r.result;};r.readAsDataURL(file);});}
/* ---------- admin: composers ---------- */
var COLS=['#2338c9','#0d9f6e','#b8892b','#e5484d','#8e44ad','#0a5560','#e8890c','#111a36'],ICONS=['logo','\u{1F4E2}','\u{1F389}','\u{1F4DA}','\u{1F54C}','\u26A0\uFE0F','\u2728','\u{1F319}'],LABELS=['Notice','Update','Reminder','Event','Urgent'];
function adminModal(X){X.mode==='article'?articleModal(X):noticeModal(X);return true;}
function tools(X,S,repaint){var H=X.H;
  function seg(opts,get,set){var w=H('div',{class:'iqi-seg'});function p(){w.replaceChildren.apply(w,opts.map(function(o){return H('button',{type:'button',class:get()===o[0]?'on':'',onclick:function(){set(o[0]);p();repaint();}},o[1]);}));}p();return w;}
  function sws(){var w=H('div',{class:'iqi-sws'}),pk=H('input',{type:'color',value:S.color,'aria-label':'Custom colour',oninput:function(){S.color=pk.value;p();repaint();}});function p(){w.replaceChildren.apply(w,COLS.map(function(c){return H('button',{type:'button','aria-label':c,class:S.color===c?'on':'',style:'background:'+c,onclick:function(){S.color=c;pk.value=c;p();repaint();}});}).concat([pk]));}p();return w;}
  function acct(err){var a=H('div',{class:'adm-note',role:'status'},'Checking your cloud sign-in\u2026');function p(){a.replaceChildren();IQNOTICE.who().then(function(em){if(em)a.append('Signed in to the cloud as '+em+'. Only the master Google account can send. ',H('button',{class:'adm-btn sm',type:'button',style:'margin-top:6px',onclick:function(){IQNOTICE.signOut().then(p).catch(function(){});}},'Sign out'));else a.append('To send, sign in once with the master Google account. ',H('button',{class:'adm-btn sm',type:'button',style:'margin-top:6px',onclick:function(){err.textContent='';IQNOTICE.signIn().then(p).catch(function(e){explain(X,err,e);});}},'Sign in with Google'));}).catch(function(){a.textContent='Could not reach the cloud service. Check your internet connection.';});}p();return a;}
  return{seg:seg,sws:sws,acct:acct};}
function explain(X,err,e){var c=(e&&e.code)||'';err.replaceChildren();
  if(c==='not-signed-in'){err.textContent='Sign in with the master Google account first.';return;}
  if(c==='too-big'){err.textContent='This is too large for one message (limit about 900 KB). Remove or shrink images.';return;}
  if(/permission-denied/.test(c)){err.append('The cloud refused this. Add the block below inside your Firestore rules (Firebase console \u2192 Firestore \u2192 Rules \u2192 Publish), and sign in with the Google account named in it.',X.H('pre',{style:'white-space:pre-wrap;user-select:all;font:12px/1.4 ui-monospace,monospace;background:var(--bg,#F3F5FB);border-radius:10px;padding:10px;margin:8px 0 0;color:var(--ink,#111A36)'},IQNOTICE.rules));return;}
  if(/popup/.test(c)){err.textContent='The sign-in window was closed or blocked. Allow pop-ups and try again.';return;}
  err.textContent='Could not send ('+(c||'network')+'). Check your internet connection and try again.';}
/* ---------- admin: sender 2.0 (audience, templates, look, preview, history, clear) ---------- */
function ico(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';}
var SI={
 all:ico('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14.6c2.4.2 4 1.9 4 4.4"/>'),
 one:ico('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/>'),
 send:ico('<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>'),
 trash:ico('<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/><path d="M10 11v5M14 11v5"/>'),
 clock:ico('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 img:ico('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 8"/>'),
 link:ico('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>'),
 search:ico('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
 spark:ico('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>'),
 x:ico('<path d="M18 6 6 18M6 6l12 12"/>'),
 chev:ico('<path d="m6 9 6 6 6-6"/>')};
var FMT={
 banner:'<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="2" y="2" width="60" height="40" rx="9" class="f"/><rect x="8" y="7" width="48" height="12" rx="5" class="a"/><rect x="12" y="11" width="26" height="3" rx="1.5" fill="#fff" opacity=".9"/><rect x="8" y="25" width="34" height="3" rx="1.5" class="f"/><rect x="8" y="32" width="24" height="3" rx="1.5" class="f"/></svg>',
 popup:'<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="2" y="2" width="60" height="40" rx="9" class="f"/><rect x="13" y="9" width="38" height="27" rx="7" class="a"/><rect x="19" y="15" width="26" height="3" rx="1.5" fill="#fff" opacity=".92"/><rect x="19" y="21" width="18" height="3" rx="1.5" fill="#fff" opacity=".6"/><rect x="20" y="28" width="24" height="5" rx="2.5" fill="#fff" opacity=".85"/></svg>',
 quiet:'<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="2" y="2" width="60" height="40" rx="9" class="f"/><circle cx="15" cy="14" r="5" class="a"/><rect x="25" y="11" width="31" height="3" rx="1.5" class="a" opacity=".65"/><rect x="25" y="17" width="20" height="3" rx="1.5" class="f"/><circle cx="15" cy="30" r="5" class="f"/><rect x="25" y="27" width="31" height="3" rx="1.5" class="f"/><rect x="25" y="33" width="18" height="3" rx="1.5" class="f"/></svg>'};
/* ---- shared pieces for the path and frequency pickers (notices and the contribute invitation) ---- */
var FMT2={review:'<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="2" y="2" width="60" height="40" rx="9" class="f"/><rect x="8" y="9" width="48" height="10" rx="5" class="a"/><circle cx="14" cy="14" r="2.4" fill="#fff"/><rect x="20" y="12.5" width="28" height="3" rx="1.5" fill="#fff" opacity=".9"/><rect x="8" y="25" width="34" height="3" rx="1.5" class="f"/><rect x="8" y="32" width="24" height="3" rx="1.5" class="f"/></svg>',push:'<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="2" y="2" width="60" height="40" rx="9" class="f"/><path d="M32 9a8 8 0 0 0-8 8v6l-3 5h22l-3-5v-6a8 8 0 0 0-8-8z" class="a"/><circle cx="32" cy="33" r="2.6" class="a"/></svg>'};
var FMTX={inbox:FMT.quiet,banner:FMT.banner,popup:FMT.popup,bar:FMT.banner,review:FMT2.review,push:FMT2.push};
var CHD=[['inbox','Inbox','Kept in the bell list'],['banner','Banner','Slides in at the top'],['popup','Pop-up','A card in the middle'],['review','Review bar','On the home review bar'],['push','Phone push','A phone notification']];
var YCH=[['bar','Top bar','Slides in at the top'],['popup','Pop-up','A card in the middle'],['review','Review bar','On the home review bar'],['inbox','Inbox','Kept in the bell list'],['push','Phone push','A phone notification']];
var FQL=[['once','Once'],['open','Every open'],['h6','6 hours'],['d1','Daily'],['d3','3 days'],['w1','Weekly']];
(function(){var st=document.createElement('style');st.id='iqi-ch-css';st.textContent='.iqs-fq{display:flex;flex-direction:column;gap:12px;margin-top:14px;padding-top:14px;border-top:1px dashed var(--line,#DCE1EF)}'+
'.iqs-fqh{display:flex;flex-direction:column;gap:2px}.iqs-fqh b{font:800 13.5px/1.2 var(--f-ui,system-ui,sans-serif);color:var(--ink,#111A36)}.iqs-fqh small{font:500 12px/1.4 var(--f-ui,system-ui,sans-serif);color:var(--ink-3,#76809F)}'+
'.iqs-pvb{display:flex;flex-direction:column;gap:6px}.iqs-pvb+.iqs-pvb{margin-top:14px}.iqs-pvl{font:800 11px/1 var(--f-ui,system-ui,sans-serif);letter-spacing:.07em;text-transform:uppercase;color:var(--ink-3,#76809F)}'+
'.iqs-rvm{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,#0a5560,#0d7f6f);color:#fff;font:600 13px/1.4 var(--f-ui,system-ui,sans-serif);overflow-wrap:anywhere}.iqs-rvm b{font:800 11.5px/1 var(--f-ui,system-ui,sans-serif);letter-spacing:.05em;color:#ffd58a}';document.head.append(st);})();
function chTiles(H,S,listFn,after){var w=H('div',{class:'iqs-fmt',role:'group','aria-label':'Where it appears'});
  function p(){w.replaceChildren.apply(w,listFn().map(function(o){var on=S.ch.indexOf(o[0])>-1;return H('button',{type:'button',class:'iqs-f'+(on?' on':''),role:'checkbox','aria-checked':String(on),onclick:function(){var i=S.ch.indexOf(o[0]);if(i>-1)S.ch.splice(i,1);else S.ch.push(o[0]);p();after();}},H('span',{class:'iqs-fi',html:FMTX[o[0]]}),H('b',null,o[1]),H('small',null,o[2]));}));}
  p();return{el:w,paint:p};}
function fqBlock(H,S,rp,only){var w=H('div',{class:'iqs-fq'});
  function p(){w.replaceChildren();var L=(only||['banner','popup','review']).filter(function(c){return S.ch.indexOf(c)>-1;});
    if(!L.length){w.style.display='none';return;}w.style.display='flex';
    w.append(H('div',{class:'iqs-fqh'},H('b',null,'How often it appears'),H('small',null,'It comes back after each wait, until \u201CShow live for\u201D ends or you remove it.')));
    L.forEach(function(c){var cw=H('div',{class:'iqs-chips'});function q(){cw.replaceChildren.apply(cw,FQL.map(function(o){var on=(S.fq[c]||'once')===o[0];return H('button',{type:'button',class:'iqs-chip'+(on?' on':''),onclick:function(){S.fq[c]=o[0];q();rp();}},o[1]);}));}q();w.append(H('div',{class:'iqs-lbl'},H('span',null,CHN[c]),cw));});}
  p();return{el:w,paint:p};}
var TPL=[
 {n:'Welcome',label:'Notice',color:'#2338c9',icon:'\u{1F44B}',title:'Welcome to IQRA VOCAB',text:'Assalamu alaikum! Begin with one set today. A few words a day build a big vocabulary.'},
 {n:'New feature',label:'Update',color:'#0d9f6e',icon:'✨',title:'Something new is here',text:'We added a new feature to the app. Open the menu to try it, and tell us what you think.'},
 {n:'Study reminder',label:'Reminder',color:'#e8890c',icon:'\u{1F4DA}',title:'Time for your words',text:'Ten quiet minutes now keeps your streak alive. Open a set and review what you have learned.'},
 {n:'Well done',label:'Notice',color:'#8e44ad',icon:'\u{1F389}',title:'Congratulations!',text:'You are doing wonderfully. Keep going, every new word brings you closer to your goal.'},
 {n:'Event',label:'Event',color:'#0a5560',icon:'\u{1F54C}',title:'Join us',text:'A special learning event is coming up. Watch this space for the time and how to take part.'},
 {n:'Maintenance',label:'Urgent',color:'#e5484d',icon:'⚠️',title:'Short maintenance',text:'The app may be slow for a little while today. Your progress is safe. Thank you for your patience.'}];
var LBL_C={Notice:'#2338c9',Update:'#0d9f6e',Reminder:'#e8890c',Event:'#0a5560',Urgent:'#e5484d'};
var FIRST=function(m){var n=String(m&&m.n||'').trim().split(/\s+/)[0];return n||String(m&&m.e||'').split('@')[0];};
function twoStep(b,idle,armTxt,fn){b.onclick=function(){if(b.classList.contains('arm')){clearTimeout(b._t);b.classList.remove('arm');b.disabled=true;fn();return;}b.classList.add('arm');b.replaceChildren(document.createTextNode(armTxt));clearTimeout(b._t);b._t=setTimeout(function(){b.classList.remove('arm');b.innerHTML=idle;},2800);};}
function clearAllGen(){return Promise.all(REM.slice().map(function(x){return remove(x);})).then(function(){REM=[];sv(K.r,REM);badge();if(PAINT)try{PAINT();}catch(e){}});}
/* history of what was sent: everyone / individual, delete one or clear all */
function histView(X,err){var H=X.H,tab='all',ONE=null,loadingOne=false,top=H('div',{class:'iqs-ht'}),body=H('div',{class:'iqs-hl'}),el=H('div',{class:'iqs-hist'},top,body);
  function stat(x){var n=Date.now();if((x.start||0)>n)return['Scheduled','sch'];if(x.end&&x.end<n)return['Ended','exp'];if(x.kind==='quiet'&&!(chOf(x)&&(x.ch.indexOf('review')>-1||x.ch.indexOf('bar')>-1)))return['Inbox only','inb'];if(x.kind==='article')return['Article','inb'];return['Live','live'];}
  function chip(t,c){return H('span',{class:'iqs-chip2 '+(c||'')},t);}
  function row(x,who,delFn){var s=stat(x),c=col(x),em=x.icon&&x.icon!=='logo'?x.icon:(x.kind==='article'?'\u{1F4F0}':'\u{1F514}');
    var d=H('button',{class:'iqs-del',type:'button','aria-label':'Delete',title:'Delete',html:SI.trash});twoStep(d,SI.trash,'Sure?',function(){delFn(d);});
    return H('div',{class:'iqs-hi',style:'--c:'+c},H('span',{class:'iqs-hdot'},em),H('div',{class:'iqs-hm'},H('b',null,x.title||x.summary||(x.text||'').slice(0,60)||'(no title)'),(x.text||x.summary)&&x.title?H('p',null,String(x.text||x.summary).slice(0,90)):null,H('div',{class:'iqs-hmeta'},chip(s[0],s[1]),chip(x.label||x.kind),chOf(x)?chip(x.ch.map(function(c){return CHN[c]||c;}).join(' + ')):null,fqSum(x)?chip(fqSum(x)):null,who?chip('To '+who,'to'):null,x.pin?chip('Pinned'):null,H('time',null,when(x.t)))),d);}
  function paint(){
    var nAll=REM.length,nOne=ONE?ONE.length:null;
    top.replaceChildren(H('div',{class:'iqs-tabs',role:'tablist'},
      H('button',{type:'button',class:tab==='all'?'on':'',role:'tab','aria-selected':String(tab==='all'),onclick:function(){tab='all';paint();}},'Everyone',H('i',null,String(nAll))),
      H('button',{type:'button',class:tab==='one'?'on':'',role:'tab','aria-selected':String(tab==='one'),onclick:function(){tab='one';if(!ONE)loadOne();paint();}},'Individual',H('i',null,nOne==null?'•':String(nOne)))));
    var list=tab==='all'?REM:(ONE||[]);
    if(list.length){var cb=H('button',{class:'iqs-clr',type:'button',html:SI.trash+'<span>Clear all ('+list.length+')</span>'});
      twoStep(cb,SI.trash+'<span>Clear all ('+list.length+')</span>','Tap again to clear all',function(){err.textContent='';
        (tab==='all'?clearAllGen():IQUA.clearPrivate(null).then(function(){ONE=[];})).then(function(){X.toast(tab==='all'?'Cleared for everyone':'All personal messages cleared');paint();}).catch(function(e){cb.disabled=false;explain(X,err,e);paint();});});
      top.append(cb);}
    body.replaceChildren();
    if(tab==='one'&&loadingOne){body.append(H('small',{class:'iqs-empty'},'Loading personal messages…'));return;}
    if(!list.length){body.append(H('div',{class:'iqs-empty'},H('span',{html:SI.spark}),tab==='all'?'Nothing sent to everyone yet.':(ONE?'No personal messages yet.':'Sign in above to load personal messages.')));return;}
    list.slice(0,60).forEach(function(x){
      if(tab==='all')body.append(row(x,'',function(d){err.textContent='';remove(x).then(function(){REM=REM.filter(function(r){return r._id!==x._id;});sv(K.r,REM);badge();X.toast('Removed for everyone');paint();}).catch(function(e){d.disabled=false;explain(X,err,e);paint();});}));
      else body.append(row(x,x._to,function(d){err.textContent='';IQUA.removePrivate(x._e,x.id).then(function(){ONE=ONE.filter(function(r){return r!==x;});X.toast('Removed');paint();}).catch(function(e){d.disabled=false;explain(X,err,e);paint();});}));});}
  function loadOne(){if(loadingOne||!window.IQUA||!IQUA.history)return;loadingOne=true;paint();
    IQUA.history().then(function(a){ONE=a;loadingOne=false;paint();}).catch(function(e){loadingOne=false;ONE=null;paint();explain(X,err,e);});}
  HOOKS.push(function(){if(tab==='all')paint();});paint();
  return{el:el,reload:function(){if(tab==='one'){ONE=null;loadOne();}else paint();},refreshOne:function(){ONE=null;if(tab==='one')loadOne();else paint();}};}
function sentList(X,box,err){var v=histView(X,err);box.replaceChildren(v.el);}
/* choose one person */
function personPicker(X,S,err,changed){var H=X.H,q=H('input',{type:'search',placeholder:'Search a name or email…','aria-label':'Search people',oninput:function(){paint();}}),list=H('div',{class:'iqs-pl'}),sel=H('div',{class:'iqs-sel'}),PEOPLE=null,loading=false;
  function ini(m){return String(m.n||m.e||'?').trim().charAt(0).toUpperCase();}
  function paintSel(){sel.replaceChildren();sel.classList.toggle('on',!!S.to);if(!S.to)return;sel.append(H('span',{class:'iqs-av'},ini(S.to)),H('div',null,H('b',null,S.to.n||S.to.e),H('small',null,S.to.e)),H('button',{type:'button',class:'iqs-x','aria-label':'Choose someone else',html:SI.x,onclick:function(){S.to=null;paintSel();paint();changed();}}));}
  function paint(){list.replaceChildren();var t=q.value.trim().toLowerCase();
    if(!PEOPLE){list.append(H('small',{class:'iqs-empty'},loading?'Loading people…':'Sign in with the master Google account (above) to load people.'));return;}
    var a=PEOPLE.filter(function(m){return!t||String(m.n||'').toLowerCase().indexOf(t)>-1||String(m.e||'').toLowerCase().indexOf(t)>-1;}).slice(0,40);
    if(/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(t)&&!a.some(function(m){return String(m.e).toLowerCase()===t;}))a.unshift({e:t,n:'',manual:1});
    if(!a.length){list.append(H('small',{class:'iqs-empty'},'No one found. People appear here after they sign in with Google.'));return;}
    a.forEach(function(m){list.append(H('button',{type:'button',class:'iqs-p'+(S.to&&S.to.e===String(m.e).toLowerCase()?' on':''),onclick:function(){S.to={e:String(m.e).toLowerCase(),n:m.n||''};paintSel();paint();changed();}},H('span',{class:'iqs-av'},ini(m)),H('div',null,H('b',null,m.n||m.e),H('small',null,(m.n?m.e+' · ':'')+(m.manual?'send to this address':(m.t?'seen '+when(m.t):'not seen yet'))))));});}
  function load(){if(loading||PEOPLE)return;loading=true;paint();if(!window.IQUA||!IQUA.people){loading=false;paint();return;}
    IQUA.people().then(function(a){PEOPLE=a;loading=false;paint();}).catch(function(e){loading=false;paint();var c=(e&&e.code)||'';if(c==='not-signed-in'||/permission-denied/.test(c))explain(X,err,e);else err.textContent='Could not load people. Check your internet connection.';});}
  paintSel();paint();
  return{el:H('div',{class:'iqs-pk'},sel,H('label',{class:'iqs-srch'},H('span',{html:SI.search}),q),list),load:load,reset:function(){PEOPLE=null;load();}};}
function noticeModal(X){var H=X.H,S={aud:'all',to:null,kind:'banner',label:'Notice',color:'#2338c9',icon:'logo',img:'',pin:false,stay:false,push:true,ms:864e5,start:0,ch:['inbox','banner','push'],fq:{}},
  ti=H('input',{type:'text',maxlength:'120',placeholder:'A short, friendly title',oninput:rp}),tx=H('textarea',{maxlength:'600',rows:'4',placeholder:'Write your message…',oninput:rp}),cT=H('small',{class:'iqs-cnt'},'0 / 120'),cX=H('small',{class:'iqs-cnt'},'0 / 600'),
  cta=H('input',{type:'text',maxlength:'30',placeholder:'Button text, e.g. Open',oninput:rp}),url=H('input',{type:'url',placeholder:'https://…',oninput:rp}),pv=H('div',{class:'iqs-pv'}),err=H('div',{class:'adm-err',role:'alert'}),T=tools(X,S,rp),root=H('div',{class:'iqs'});
  var hv=histView(X,err),picker=personPicker(X,S,err,lab);
  function chips(opts,get,set,cls){var w=H('div',{class:'iqs-chips '+(cls||'')});function p(){w.replaceChildren.apply(w,opts.map(function(o){return H('button',{type:'button',class:'iqs-chip'+(get()===o[0]?' on':''),onclick:function(){set(o[0]);p();rp();}},o[2]?H('i',{style:'background:'+o[2]}):null,o[1]);}));}p();return w;}
  function sw(label,sub,get,set){var b=H('button',{type:'button',class:'iqs-sw',role:'switch','aria-checked':String(!!get()),'aria-label':label,onclick:function(){set(!get());b.setAttribute('aria-checked',String(!!get()));rp();}},H('i'));return H('div',{class:'iqs-opt'},H('div',null,H('b',null,label),H('small',null,sub)),b);}
  function sect(n,t,s,kids){return H('section',{class:'iqs-s'},H('div',{class:'iqs-sh'},H('span',{class:'iqs-n'},String(n)),H('div',null,H('b',null,t),s?H('small',null,s):null)),kids);}
  /* 1 · who */
  var aud=H('div',{class:'iqs-aud',role:'radiogroup','aria-label':'Who gets it'}),pw=H('div',{class:'iqs-pw'},picker.el);
  function audPaint(){aud.replaceChildren.apply(aud,
    [['all','Everyone','Every user, on every device','all'],['one','One person','A private message for one learner','one']].map(function(o){return H('button',{type:'button',class:'iqs-tile'+(S.aud===o[0]?' on':''),role:'radio','aria-checked':String(S.aud===o[0]),onclick:function(){S.aud=o[0];if(o[0]==='one')picker.load();audPaint();lab();rp();}},H('span',{class:'iqs-ti',html:SI[o[3]]}),H('b',null,o[1]),H('small',null,o[2]));}));
    pw.style.display=S.aud==='one'?'block':'none';fmtPaint();}
  /* 2 · message */
  var tpl=H('div',{class:'iqs-tpl'},TPL.map(function(t){return H('button',{type:'button',class:'iqs-t',onclick:function(){ti.value=t.title;tx.value=t.text;S.label=t.label;S.color=t.color;S.icon=t.icon;lblC.repaint();swT.repaint();icnT.repaint();rp();}},H('span',null,t.icon),t.n);}));
  /* 3 · look */
  var chT=chTiles(H,S,function(){return CHD.filter(function(o){return!(S.aud==='one'&&o[0]==='push');});},function(){fqP.paint();rp();}),fqP=fqBlock(H,S,rp),fmt=chT.el;
  function fmtPaint(){if(S.aud==='one')S.ch=S.ch.filter(function(c){return c!=='push';});chT.paint();fqP.paint();}
  var lblC=(function(){var w=H('div',{class:'iqs-chips'});function p(){w.replaceChildren.apply(w,LABELS.map(function(l){return H('button',{type:'button',class:'iqs-chip'+(S.label===l?' on':''),onclick:function(){S.label=l;if(LBL_C[l]&&l==='Urgent'){S.color=LBL_C[l];swT.repaint();}p();rp();}},H('i',{style:'background:'+LBL_C[l]}),l);}));}p();return{el:w,repaint:p};})();
  var swT=(function(){var w=H('div',{class:'iqs-sws'}),pk=H('input',{type:'color',value:S.color,'aria-label':'Custom colour',oninput:function(){S.color=pk.value;p();rp();}});function p(){pk.value=S.color;w.replaceChildren.apply(w,COLS.map(function(c){return H('button',{type:'button','aria-label':c,class:S.color===c?'on':'',style:'background:'+c,onclick:function(){S.color=c;p();rp();}});}).concat([H('label',{class:'iqs-custom',title:'Custom colour'},'+',pk)]));}p();return{el:w,repaint:p};})();
  var icnT=(function(){var w=H('div',{class:'iqs-icons'});function p(){w.replaceChildren.apply(w,ICONS.map(function(i){return H('button',{type:'button',class:S.icon===i?'on':'','aria-label':i==='logo'?'App logo':i,onclick:function(){S.icon=i;p();rp();}},i==='logo'?H('span',{class:'iqs-lg'},'IQ'):i);}));}p();return{el:w,repaint:p};})();
  /* 4 · extras */
  var file=H('input',{type:'file',accept:'image/*',style:'display:none',onchange:function(){var f=file.files[0];if(!f)return;image(f,S.aud==='one'?560:720,.7).then(function(d){S.img=d;thumb();rp();}).catch(function(){err.textContent='That image could not be read.';});file.value='';}});
  var th=H('div',{class:'iqs-th'});function thumb(){th.replaceChildren();if(S.img){th.append(H('img',{src:S.img,alt:''}),H('button',{type:'button',class:'iqs-x','aria-label':'Remove image',html:SI.x,onclick:function(){S.img='';thumb();rp();}}));}th.style.display=S.img?'flex':'none';}
    var more=H('details',{class:'iqs-more'},H('summary',null,H('span',null,'More options'),H('i',{html:SI.chev})),H('div',{class:'iqs-mb'},
    H('div',{class:'adm-g2'},H('label',{class:'iqs-fl'},'Button text',cta),H('label',{class:'iqs-fl'},'Button link',url)),
    H('div',{class:'iqs-row'},H('button',{class:'iqs-ghost',type:'button',html:SI.img+'<span>Add an image</span>',onclick:function(){file.click();}}),file),th,
    sw('Pin to the top','Keeps it first in the notification list',function(){return S.pin;},function(v){S.pin=v;}),
    sw('Banner stays until tapped','It will not slide away on its own',function(){return S.stay;},function(v){S.stay=v;})));
  /* 5 · timing */
  var stIn=H('input',{type:'datetime-local','aria-label':'Start time',onchange:function(){S.start=stIn.value?new Date(stIn.value).getTime():0;}});
  var durC=chips([['3600000','1 hour'],['21600000','6 hours'],['86400000','1 day'],['259200000','3 days'],['604800000','7 days'],['0','Until I remove it']],function(){return String(S.ms);},function(v){S.ms=+v;},'tm');
  var whenC=chips([['now','Send now'],['later','Schedule it']],function(){return S.start?'later':(whenC&&whenC._m)||'now';},function(v){whenC._m=v;if(v==='now'){S.start=0;stIn.value='';}stW.style.display=v==='later'?'block':'none';});
  var stW=H('label',{class:'iqs-fl',style:'display:none'},'Start at',stIn);
  /* preview + send */
  function ob(){return{kind:kindOf(S.ch),label:S.label,title:ti.value,text:tx.value,color:S.color,icon:S.icon,img:S.img,cta:cta.value,url:safeUrl(url.value),pin:S.pin,stay:S.stay,push:S.ch.indexOf('push')>-1&&S.aud==='all',ms:S.ms,start:S.start,ch:S.ch.slice(),fq:Object.assign({},S.fq)};}
  function rp(){cT.textContent=ti.value.length+' / 120';cX.textContent=tx.value.length+' / 600';root.style.setProperty('--ac','#c8922a');var o=ob();o.text=o.text||'Your message appears here.';o.t=Date.now();if(S.aud==='one')o.aud='one';var pa=[];if(S.ch.indexOf('banner')>-1)pa.push(['Banner',bannerEl(o,true)]);if(S.ch.indexOf('popup')>-1)pa.push(['Pop-up',popCard(o)]);if(S.ch.indexOf('review')>-1)pa.push(['Review bar',H('div',{class:'iqs-rvm'},H('b',null,'\u2726 '+String(o.title||'notice').slice(0,32).toLowerCase()),H('span',null,String(o.text).slice(0,160)))]);if(S.ch.indexOf('inbox')>-1||!pa.length)pa.push(['Inbox',noticeCard(Date.now(),o)]);
  pv.replaceChildren.apply(pv,pa.length>1?pa.map(function(q){return H('div',{class:'iqs-pvb'},H('small',{class:'iqs-pvl'},q[0]),q[1]);}):[pa[0][1]]);}
  var sendB=H('button',{class:'iqs-send',type:'button',onclick:go});
  function lab(){sendB.replaceChildren(H('span',{html:SI.send}),H('b',null,S.aud==='all'?'Send to everyone':(S.to?'Send to '+FIRST(S.to):'Choose a person')));}
  function busy(b){sendB.disabled=b;sendB.classList.toggle('busy',b);}
  function go(){err.textContent='';var o=ob();if(!o.text.trim()){err.textContent='Write a message first.';tx.focus();return;}if(!S.ch.length){err.textContent='Choose at least one place for it to appear.';return;}
    if(S.aud==='one'&&!S.to){err.textContent='Choose who should get it.';return;}
    if(!window.IQUA&&S.aud==='one'){err.textContent='Personal messages are not ready yet. Try again in a moment.';return;}
    busy(true);var to=S.to;
    (S.aud==='one'?IQUA.sendPrivate(to.e,o):send(o)).then(function(){busy(false);X.toast(S.aud==='one'?'Sent to '+FIRST(to)+' — saved in their notifications':'Sent — everyone sees it now');ti.value='';tx.value='';cta.value='';url.value='';S.img='';thumb();rp();if(S.aud==='one')hv.refreshOne();else hv.reload();}).catch(function(e){busy(false);explain(X,err,e);});}
  var foot=H('div',{class:'iqs-foot'},sendB,H('button',{class:'iqs-ghost',type:'button',html:SI.x+'<span>Clear form</span>',onclick:function(){ti.value='';tx.value='';cta.value='';url.value='';S.img='';thumb();rp();}}));
  root.append(
    H('div',{class:'iqs-hero'},H('span',{class:'iqs-hi2',html:SI.send}),H('div',null,H('b',null,'Reach your learners'),H('small',null,'To everyone or to one person. Choose where it appears and how often it comes back.'))),
    T.acct(err),
    sect(1,'Who gets it','Choose the audience',[aud,pw]),
    sect(2,'Write it','Start from a template or write your own',[tpl,H('label',{class:'iqs-fl'},H('span',null,'Title',cT),ti),H('label',{class:'iqs-fl'},H('span',null,'Message',cX),tx)]),
    sect(3,'Where it appears','Tick one or more places',[fmt,fqP.el]),
    sect(4,'How it looks','Pick the label, colour and icon',[H('div',{class:'iqs-lbl'},H('span',null,'Label'),lblC.el),H('div',{class:'iqs-lbl'},H('span',null,'Colour'),swT.el),H('div',{class:'iqs-lbl'},H('span',null,'Icon'),icnT.el)]),
    sect(5,'Live preview','Exactly what people will see',[pv]),
    sect(6,'Timing and extras',null,[H('div',{class:'iqs-lbl'},H('span',null,'Show live for'),durC),H('div',{class:'iqs-lbl'},H('span',null,'When'),whenC,stW),more]),
    err,foot,
    H('div',{class:'iqs-sh2'},H('b',null,'Sent messages'),H('small',null,'Delete one, or clear them all. They disappear from everyone’s notifications.')),hv.el);
  var m=X.modal('Send a notice','bell',root,{big:true,onclose:function(){HOOKS.length=0;}});
  m.card.classList.add('iqs-card');
  audPaint();fmtPaint();thumb();lab();rp();}
function yoursAdmin(X){
  var Y=window.IQYOURS;if(!Y||!Y.send||!Y.bar||!window.IQNOTICE)return false;
  var H=X.H,cur=Y.current()||{},S={aud:'all',to:null,ms:3*DAY,ch:(Array.isArray(cur.ch)&&cur.ch.length?cur.ch:(cur.rv?['bar','review']:['bar'])).filter(function(c){return c==='bar'||c==='popup'||c==='review'||c==='inbox'||c==='push';}),fq:Object.assign({},cur.fq||{}),ex:[]};
  var ti=H('input',{type:'text',maxlength:'60',placeholder:'Make it yours'}),tx=H('textarea',{maxlength:'160',rows:'3',placeholder:'Be a part of IQRA Vocab'}),cta=H('input',{type:'text',maxlength:'24',placeholder:'Continue'});
  ti.value=cur.title||'Make it yours';tx.value=cur.text||'Be a part of IQRA Vocab';cta.value=cur.cta||'Continue';
  var err=H('div',{class:'adm-err',role:'alert'}),T=tools(X,S,function(){}),root=H('div',{class:'iqs'}),lv=H('small',{class:'iqs-empty'}),picker=personPicker(X,S,err,labY),pw=H('div',{class:'iqs-pw'},picker.el),aud=H('div',{class:'iqs-aud',role:'radiogroup','aria-label':'Who gets it'});
  var note=H('div',{class:'adm-note'},'To withdraw a personal invitation, delete it under Send a notice \u2192 Sent messages \u2192 Individual.'),durC=H('div',{class:'iqs-chips'});
  root.style.setProperty('--ac','#c8922a');
  var chY=chTiles(H,S,function(){return YCH.filter(function(o){return!(S.aud!=='all'&&o[0]==='push');});},function(){fqY.paint();rpY();}),fqY=fqBlock(H,S,function(){rpY();},['bar','popup','review']);
  /* "Everyone except": pick people to leave out. They are matched by the Google account they signed in with. */
  var SX={to:null},exL=H('div',{class:'iqs-chips iqs-exl',style:'display:none'}),pickerX=personPicker(X,SX,err,function(){if(!SX.to)return;var m=SX.to;if(!S.ex.some(function(q){return q.e===m.e;}))S.ex.push({e:m.e,n:m.n||''});var xb=pickerX.el.querySelector('.iqs-x');if(xb)xb.click();exP();}),
    exw=H('div',{class:'iqs-exw',style:'display:none'},H('div',{class:'adm-note'},'Everyone gets it except the people below. They are matched by the Google account they signed in with. Phone push is not available for this choice.'),exL,pickerX.el);
  function exP(){exL.replaceChildren.apply(exL,S.ex.map(function(m){return H('span',{class:'iqs-chip on'},m.n||m.e,H('button',{type:'button','aria-label':'Put back '+(m.n||m.e),onclick:function(){S.ex=S.ex.filter(function(q){return q.e!==m.e;});exP();}},'×'));}));exL.style.display=S.ex.length?'flex':'none';labY();rpY();}
  /* live preview: exactly what people will see, for every place that is ticked */
  var pvY=H('div',{class:'iqs-pv'});
  function rpY(){var o=objY();o.text=o.text||'Your message appears here.';o.t=Date.now();var pa=[];
    if(S.ch.indexOf('bar')>-1)pa.push(['Top bar',bannerEl(Object.assign({},o,{label:'Contribute'}),true)]);
    if(S.ch.indexOf('popup')>-1)pa.push(['Pop-up',popCard(o)]);
    if(S.ch.indexOf('review')>-1)pa.push(['Review bar',H('div',{class:'iqs-rvm'},H('b',null,'✦ '+String(o.title||'invitation').slice(0,32).toLowerCase()),H('span',null,String(o.text).slice(0,160)))]);
    if(S.ch.indexOf('inbox')>-1)pa.push(['Inbox',noticeCard(Date.now(),o)]);
    if(S.ch.indexOf('push')>-1&&S.aud==='all')pa.push(['Phone push',H('div',{class:'iqs-rvm',style:'background:#111a36'},H('b',null,'IQRA VOCAB'),H('span',null,String(o.title||'')+(o.title?': ':'')+String(o.text).slice(0,120)))]);
    if(!pa.length)pa.push(['',H('small',{class:'iqs-empty'},'Tick a place above to see it here.')]);
    pvY.replaceChildren.apply(pvY,pa.map(function(q){return H('div',{class:'iqs-pvb'},q[0]?H('small',{class:'iqs-pvl'},q[0]):null,q[1]);}));}
  function audP(){if(S.aud!=='all')S.ch=S.ch.filter(function(c){return c!=='push';});
    aud.replaceChildren.apply(aud,[['all','Everyone','Every user, on every device','all'],['except','Everyone except','Leave out the people you choose','x'],['one','One person','A private invitation for one learner','one']].map(function(o){return H('button',{type:'button',class:'iqs-tile'+(S.aud===o[0]?' on':''),role:'radio','aria-checked':String(S.aud===o[0]),onclick:function(){S.aud=o[0];if(o[0]==='one')picker.load();if(o[0]==='except')pickerX.load();audP();}},H('span',{class:'iqs-ti',html:SI[o[3]]}),H('b',null,o[1]),H('small',null,o[2]));}));
    pw.style.display=S.aud==='one'?'block':'none';exw.style.display=S.aud==='except'?'block':'none';note.style.display=S.aud==='one'?'block':'none';chY.paint();fqY.paint();exP();}
  function durP(){durC.replaceChildren.apply(durC,[[864e5,'1 day'],[3*DAY,'3 days'],[7*DAY,'7 days'],[14*DAY,'14 days'],[0,'Until I stop it']].map(function(o){return H('button',{type:'button',class:'iqs-chip'+(S.ms===o[0]?' on':''),onclick:function(){S.ms=o[0];durP();}},o[1]);}));}
  var sendB=H('button',{class:'iqs-send',type:'button',onclick:goY});
  function labY(){sendB.replaceChildren(H('span',{html:SI.send}),H('b',null,S.aud==='all'?'Send to everyone':S.aud==='except'?'Send to all but '+S.ex.length:(S.to?'Send to '+FIRST(S.to):'Choose a person')));}
  function objY(){var ch=S.ch.slice();return{kind:kindOf(ch),label:'Contribute',title:ti.value.trim(),text:tx.value.trim(),cta:cta.value.trim()||'Continue',icon:'\u2728',color:'#e8890c',ms:S.ms,push:ch.indexOf('push')>-1&&S.aud==='all',ch:ch,fq:Object.assign({},S.fq),ex:S.aud==='except'?S.ex.map(function(m){return m.e;}):[],yours:1};}
  function paintLv(){var now=Date.now(),a=REM.filter(function(x){return x.yours&&(!x.end||x.end>now);}).sort(function(p,q){return q.t-p.t;})[0]||null,c=Y.current();if(!a&&c&&c.on&&c.text&&(!c.end||c.end>now))a=c;
    lv.textContent=a?'Live now: \u201C'+String(a.text).slice(0,70)+(String(a.text).length>70?'\u2026':'')+'\u201D'+(a.end?' \u00B7 until '+new Date(a.end).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):' \u00B7 until you stop it'):'Nothing is live for everyone right now.';}
  function goY(){err.textContent='';var o=objY();if(!o.text){err.textContent='Write a message first.';tx.focus();return;}
    if(!o.ch.length){err.textContent='Choose at least one place for it to appear.';return;}
    if(S.aud==='one'&&!S.to){err.textContent='Choose who should get it.';return;}
    if(S.aud==='except'&&!S.ex.length){err.textContent='Choose at least one person to leave out, or pick Everyone.';return;}
    if(S.aud==='one'&&!window.IQUA){err.textContent='Personal messages are not ready yet. Try again in a moment.';return;}
    sendB.disabled=true;var to=S.to,P;
    if(S.aud==='one')P=IQUA.sendPrivate(to.e,o);
    else{var on=o.ch.indexOf('bar')>-1||o.ch.indexOf('review')>-1;P=send(o).then(function(d){return Y.send({title:o.title,text:o.text,cta:o.cta,ms:o.ms,on:on,g:1,nid:d.id,ch:o.ch,fq:o.fq,ex:o.ex});});}
    P.then(function(){sendB.disabled=false;X.toast(S.aud==='one'?'Sent to '+FIRST(to):'Sent \u2014 users see it now');paintLv();}).catch(function(e){sendB.disabled=false;explain(X,err,e);});}
  function stopY(){err.textContent='';var L=REM.filter(function(x){return x.yours;});
    Y.stop().then(function(){return Promise.all(L.map(function(x){return remove(x);}));}).then(function(){REM=REM.filter(function(x){return!x.yours;});sv(K.r,REM);badge();X.toast('Stopped for everyone');paintLv();}).catch(function(e){explain(X,err,e);});}
  function prevY(){err.textContent='';var o=objY();if(!o.text){err.textContent='Write a message to preview.';return;}
    if(o.ch.indexOf('popup')>-1)showLive(Object.assign({},o,{kind:'popup',t:Date.now()}),true);
    if(o.ch.indexOf('bar')>-1||o.ch.indexOf('popup')<0)Y.preview(o);}
  function lab(t,el){return H('label',{class:'iqs-fl'},H('span',null,t),el);}
  function sec(n,t,s,kids){return H('section',{class:'iqs-s'},H('div',{class:'iqs-sh'},H('span',{class:'iqs-n'},String(n)),H('div',null,H('b',null,t),s?H('small',null,s):null)),kids);}
  root.append(
    H('div',{class:'iqs-hero'},H('span',{class:'iqs-hi2',html:SI.spark}),H('div',null,H('b',null,'Invite people to contribute'),H('small',null,'The \u201CMake it yours\u201D message. Choose who gets it, where it appears and how often it comes back.'))),
    T.acct(err),
    sec(1,'Who gets it','Everyone, everyone except some people, or one person',[aud,pw,exw]),
    sec(2,'Write it',null,[lab('Title',ti),lab('Message',tx),lab('Button text',cta)]),
    sec(3,'Where it appears','Tick one or more places',[chY.el,fqY.el]),
    sec(4,'Live preview','Exactly what people will see',[pvY]),
    sec(5,'How long',null,[H('div',{class:'iqs-lbl'},H('span',null,'Show for'),durC)]),
    err,H('div',{class:'iqs-foot'},sendB,H('button',{class:'iqs-ghost',type:'button',html:SI.search+'<span>Preview</span>',onclick:prevY}),H('button',{class:'iqs-ghost',type:'button',html:SI.x+'<span>Stop sending</span>',onclick:stopY})),lv,note);
  var m=X.modal('Contribute invitation','bell',root,{big:true});m.card.classList.add('iqs-card');
  durP();audP();paintLv();ti.oninput=tx.oninput=cta.oninput=rpY;rpY();return true;}
function articleModal(X){var H=X.H,S={color:'#2338c9',label:'Article',cover:'',live:true},dr=ld(K.f,null),saved=null;
  var ti=H('input',{type:'text',maxlength:'120',placeholder:'Article title'}),sm=H('textarea',{rows:'2',maxlength:'240',placeholder:'Short summary shown in the list (optional)'}),err=H('div',{class:'adm-err',role:'alert'}),T=tools(X,S,function(){}),stat=H('div',{class:'iqi-st2'}),hist=H('div',{class:'adm-list'});
  var ed=H('div',{class:'iqi-ed',contenteditable:'true',spellcheck:'true','data-ph':'Write your article here\u2026'});
  var tp=H('div',{class:'iqi-tp',style:'display:none'});
  function sel(){var s=getSelection();if(s.rangeCount&&ed.contains(s.anchorNode))saved=s.getRangeAt(0).cloneRange();}
  function rest(){ed.focus();if(saved){var s=getSelection();s.removeAllRanges();s.addRange(saved);}}
  function upd(){var t=ed.innerText.trim(),w=t?t.split(/\s+/).length:0,kb=Math.round((ed.innerHTML.length+(S.cover||'').length)/1024);stat.textContent='';stat.append(H('span',null,w+' words'),H('span',null,'~'+kb+' KB of 900 KB'));stat.classList.toggle('bad',kb>900);}
  function ex(c,v){rest();document.execCommand(c,false,v==null?null:v);sel();upd();}
  ['keyup','mouseup','touchend','focus','input'].forEach(function(e){ed.addEventListener(e,function(){sel();if(e==='input')upd();});});
  function b(l,t,f){return H('button',{type:'button',title:t,'aria-label':t,onpointerdown:function(e){e.preventDefault();},onclick:f},l);}
  function sl(opts,f,w){var s=H('select',{title:w,'aria-label':w,onchange:function(){f(s.value);s.selectedIndex=0;}},H('option',{value:''},w),opts.map(function(o){return H('option',{value:o[0]},o[1]);}));return s;}
  function cell(){var s=getSelection(),n=s.anchorNode;while(n&&n!==ed){if(n.nodeType===1&&/^(TD|TH)$/.test(n.tagName))return n;n=n.parentNode;}return null;}
  function tbl(op){var c=cell();if(!c){X.toast('Click inside a table cell first');return;}var tr=c.parentNode,t=c.closest('table'),i=c.cellIndex;
    if(op==='ar'){var n=tr.cloneNode(true);n.querySelectorAll('td,th').forEach(function(x){x.innerHTML='<br>';});tr.after(n);}
    if(op==='ac')Array.prototype.forEach.call(t.rows,function(r){var o=r.cells[i];if(o){var n=o.cloneNode(false);n.innerHTML='<br>';o.after(n);}});
    if(op==='dr')tr.remove();if(op==='dc')Array.prototype.forEach.call(t.rows,function(r){if(r.cells[i])r.cells[i].remove();});if(op==='dt')t.remove();upd();}
  var fonts=[['Newsreader','Newsreader (serif)'],['Instrument Sans','Instrument Sans'],['Bricolage Grotesque','Bricolage'],['Hind Siliguri','Hind Siliguri (Bangla)'],['Noorehira','Noorehira (Arabic)'],['Georgia','Georgia'],['Times New Roman','Times New Roman'],['Arial','Arial'],['Verdana','Verdana'],['Courier New','Courier New']];
  var imgF=H('input',{type:'file',accept:'image/*',style:'display:none',onchange:function(){var f=imgF.files[0];if(!f)return;image(f,1000,.72).then(function(d){ex('insertImage',d);ed.querySelectorAll('img:not([style])').forEach(function(i){i.style.maxWidth='100%';i.style.height='auto';});upd();}).catch(function(){err.textContent='That image could not be read.';});imgF.value='';}});
  var rr=H('input',{type:'number',min:'1',max:'12',value:'3'}),cc=H('input',{type:'number',min:'1',max:'8',value:'3'});
  tp.append('Rows',rr,'Columns',cc,b('Insert table','Insert table',function(){var r=+rr.value||2,c=+cc.value||2,s='<table style="border-collapse:collapse;width:100%"><tbody>';for(var i=0;i<r;i++){s+='<tr>';for(var j=0;j<c;j++)s+=(i?'<td':'<th')+' style="border:1px solid #8a93ad;padding:6px 9px">'+'<br>'+(i?'</td>':'</th>');s+='</tr>';}ex('insertHTML',s+'</tbody></table><p><br></p>');tp.style.display='none';}),b('+Row','Add row below',function(){tbl('ar');}),b('+Col','Add column right',function(){tbl('ac');}),b('\u2212Row','Delete row',function(){tbl('dr');}),b('\u2212Col','Delete column',function(){tbl('dc');}),b('Del table','Delete table',function(){tbl('dt');}));
  var tb=H('div',{class:'iqi-tb',role:'toolbar','aria-label':'Formatting'},
    b('\u21B6','Undo',function(){ex('undo');}),b('\u21B7','Redo',function(){ex('redo');}),H('i'),
    sl([['p','Paragraph'],['h1','Heading 1'],['h2','Heading 2'],['h3','Heading 3'],['blockquote','Quote']],function(v){ex('formatBlock',v==='p'?'p':v);},'Style'),
    sl(fonts,function(v){ex('fontName',v);},'Font'),
    sl([12,14,16,18,20,24,28,32,40].map(function(n){return[n,n+' px'];}),function(v){rest();document.execCommand('styleWithCSS',false,false);document.execCommand('fontSize',false,'7');document.execCommand('styleWithCSS',false,true);ed.querySelectorAll('font[size="7"]').forEach(function(f){var s=document.createElement('span');s.style.fontSize=v+'px';while(f.firstChild)s.append(f.firstChild);f.replaceWith(s);});sel();upd();},'Size'),H('i'),
    b(H('b',null,'B'),'Bold',function(){ex('bold');}),b(H('i',{style:'width:auto;background:none;font-style:italic'},'I'),'Italic',function(){ex('italic');}),b(H('u',null,'U'),'Underline',function(){ex('underline');}),b(H('s',null,'S'),'Strikethrough',function(){ex('strikeThrough');}),
    H('input',{type:'color',value:'#111a36',title:'Text colour','aria-label':'Text colour',onchange:function(e){ex('foreColor',e.target.value);}}),H('input',{type:'color',value:'#fff3a0',title:'Highlight','aria-label':'Highlight colour',onchange:function(e){ex('hiliteColor',e.target.value);}}),H('i'),
    b('\u2630','Align left',function(){ex('justifyLeft');}),b('\u2261','Centre',function(){ex('justifyCenter');}),b('\u2637','Align right',function(){ex('justifyRight');}),b('\u2263','Justify',function(){ex('justifyFull');}),H('i'),
    b('\u2022 List','Bullets',function(){ex('insertUnorderedList');}),b('1. List','Numbering',function(){ex('insertOrderedList');}),b('\u21E5','Indent',function(){ex('indent');}),b('\u21E4','Outdent',function(){ex('outdent');}),H('i'),
    b('Link','Link',function(){var u=prompt('Link address (https://\u2026)');if(u&&/^https?:\/\//i.test(u))ex('createLink',u);else if(u)X.toast('Use a link starting with https://');}),b('Photo','Insert photo',function(){imgF.click();}),b('Table','Insert table',function(){tp.style.display=tp.style.display==='none'?'flex':'none';}),b('\u2014','Divider',function(){ex('insertHorizontalRule');}),b('Tx','Clear formatting',function(){ex('removeFormat');}),imgF);
  var cov=H('input',{type:'file',accept:'image/*',style:'display:none',onchange:function(){var f=cov.files[0];if(!f)return;image(f,900,.7).then(function(d){S.cover=d;cb.textContent='Change cover photo';upd();}).catch(function(){err.textContent='That image could not be read.';});cov.value='';}}),cb=H('button',{class:'adm-btn sm',type:'button',onclick:function(){cov.click();}},'Add cover photo');
  var live=H('input',{type:'checkbox',checked:true,onchange:function(){S.live=live.checked;}});
  function art(){return{kind:'article',label:S.label,title:ti.value,summary:sm.value,html:clean(ed.innerHTML),cover:S.cover,color:S.color,live:S.live,t:Date.now()};}
  if(dr){ti.value=dr.title||'';sm.value=dr.summary||'';ed.innerHTML=clean(dr.html||'');S.cover=dr.cover||'';S.color=dr.color||S.color;S.label=dr.label||S.label;if(S.cover)cb.textContent='Change cover photo';}
  var pub=H('button',{class:'adm-btn primary',type:'button',onclick:function(){err.textContent='';var a=art();if(!a.title.trim()){err.textContent='Add a title.';return;}if(!ed.innerText.trim()&&!ed.querySelector('img,table')){err.textContent='Write something in the article.';return;}pub.disabled=true;send(a).then(function(){pub.disabled=false;try{localStorage.removeItem(K.f);}catch(e){}X.toast('Published \u2014 it is in everyone\u2019s notifications');}).catch(function(e){pub.disabled=false;explain(X,err,e);});}},X.ic('check'),'Publish article');
  X.modal('Publish an article','pen',H('div',{class:'adm-f',style:'gap:12px'},
    H('div',{class:'adm-note'},'Articles appear in every user\u2019s notification list with a Read button. Format the text like a document: fonts, sizes, alignment, colours, photos and tables.'),
    T.acct(err),X.field('Title',ti),X.field('Summary',sm),
    X.field('Label',T.seg(['Article','Update','Guide','Story'].map(function(l){return[l,l];}),function(){return S.label;},function(v){S.label=v;})),
    X.field('Accent colour',T.sws()),H('div',{class:'adm-row'},cb,cov,H('button',{class:'adm-btn sm',type:'button',onclick:function(){S.cover='';cb.textContent='Add cover photo';upd();}},'Remove cover'),H('label',{class:'adm-ck'},live,'Also show a live banner')),
    H('div',null,tb,tp,ed,stat),
    H('div',{class:'adm-row'},pub,H('button',{class:'adm-btn',type:'button',onclick:function(){var a=art();if(!a.title.trim())a.title='Untitled article';openReader(a);}},X.ic('eye'),'Preview'),H('button',{class:'adm-btn',type:'button',onclick:function(){var a=art();if(sv(K.f,a))X.toast('Draft saved on this device');else X.toast('Draft too large to save');}},'Save draft')),err,
    H('div',{class:'adm-sec'},'Sent messages'),hist),{big:true,onclose:function(){HOOKS.length=0;}});
  try{document.execCommand('styleWithCSS',false,true);}catch(e){}upd();sentList(X,hist,err);}
/* ---------- start ---------- */
var mo=new MutationObserver(function(){var p=document.querySelector('header.top .tools .pf-top');if(p)p.replaceWith(btn());});
function setPrivate(a){a=Array.isArray(a)?a:[];PRIV=a.filter(function(x){return x&&x.id&&(x.text||x.title);}).map(function(x){return Object.assign({},x,{_id:x.id,aud:'one'});}).sort(function(p,q){return(q.t||0)-(p.t||0);}).slice(0,60);sv(K.p,PRIV);badge();try{liveCheck();}catch(e){}if(PAINT)try{PAINT();}catch(e){}HOOKS.forEach(function(g){try{g();}catch(e){}});}
function boot(){try{mo.observe(document.body,{childList:true,subtree:true});var p=document.querySelector('header.top .tools .pf-top');if(p)p.replaceWith(btn());}catch(e){}
  setTimeout(function(){try{ensure();badge();}catch(e){}},1800);setTimeout(listen,2500);
  setInterval(function(){try{ensure();liveCheck();badge();}catch(e){}},45000);}
function addLocal(o){if(!o||!o.id||!(o.title||o.text))return false;
  if(LOC.some(function(x){return x._id===o.id;}))return false;
  LOC.unshift(Object.assign({},o,{_id:o.id,aud:'one',t:o.t||Date.now()}));
  LOC.sort(function(p,q){return(q.t||0)-(p.t||0);});LOC=LOC.slice(0,80);sv(K.l,LOC);
  badge();try{liveCheck();}catch(e){}if(PAINT)try{PAINT();}catch(e){}HOOKS.forEach(function(g){try{g();}catch(e){}});return true;}
window.IQINBOX={btn:btn,open:openPanel,adminModal:adminModal,yoursAdmin:yoursAdmin,reviewDue:reviewDue,reviewShown:reviewShown,send:send,setPrivate:setPrivate,addLocal:addLocal,isMaster:isM,list:function(){return REM;},unread:unread,refresh:badge};
if(document.readyState==='complete')boot();else window.addEventListener('load',boot);
})();
