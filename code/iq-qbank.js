
(function(){'use strict';
if(window.__IQQB)return;window.__IQQB=1;
function $(i){return document.getElementById(i)}
function A(){return window.__IQAPP}
function h(tag,at,){var e=document.createElement(tag);if(at)for(var k in at){var v=at[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k==='style')e.style.cssText=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}
 for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;if(Array.isArray(c))c.forEach(function(x){if(x!=null)e.append(x)});else e.append(c)}return e}
function esc(s){return String(s==null?'':s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
var SV=function(p,w){return '<svg viewBox="0 0 24 24" width="'+(w||20)+'" height="'+(w||20)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'};
var IC={left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',print:'<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>'};
function ico(k,w){return h('span',{html:SV(IC[k],w),style:'display:inline-flex'})}
/* ================= data ================= */
var BANK=null;
var REAL=null;
function realBank(){if(!REAL){try{REAL=JSON.parse($('qb-bank-data').textContent)}catch(e){REAL=[]}}return REAL}
function bank(){if(!BANK){BANK=(SRC&&SRC.id!=='bank')?srcRows(SRC.id):realBank()}return BANK}
var ADM=null;
function adm(){if(ADM)return ADM;var a={},b={};try{a=JSON.parse($('rex-data').textContent)||{}}catch(e){}try{b=JSON.parse($('rex-data2').textContent)||{}}catch(e){}
 function f(l){return(l||[]).filter(function(q){return q&&q.r}).length}
 var c={};try{c=JSON.parse($('rex-data3').textContent)||{}}catch(e){}
 ADM={ant:f(a.ant),syn:f(a.syn),uni:f(b.uni),job:(b.job||[]).length,gan:(c.gan||[]).length,oth:(c.oth||[]).length};ADM.total=ADM.ant+ADM.syn+ADM.uni+ADM.job+ADM.gan+ADM.oth;return ADM}
/* ================= overlay + navigation ================= */
var root=h('div',{id:'qb-root',class:'rex-root qb-root',hidden:true,'aria-label':'Q. Bank'});document.body.append(root);
var NAV=[],EXIT=false,TARGET=null,LOGO=null;
function logo(){if(LOGO==null){var m=document.querySelector('#app .brand .mark');LOGO=m?m.innerHTML:''}return LOGO}
function isDark(){var r=document.documentElement,t=r.getAttribute('data-theme');return t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)}
function openRoot(){if(!root.hidden)return;root.hidden=false;document.documentElement.classList.add('rex-open');NAV=[{s:'home'}];try{history.pushState({qb:1},'')}catch(e){}draw();root.scrollTop=0}
function closeRoot(){root.hidden=true;if(!$('qbadm-root')||$('qbadm-root').hidden)document.documentElement.classList.remove('rex-open');NAV=[];root.replaceChildren()}
function push(sc){NAV.push(sc);try{history.pushState({qb:NAV.length},'')}catch(e){}draw();root.scrollTop=0}
function back(){try{history.back()}catch(e){popOne()}}
function popOne(){NAV.pop();if(!NAV.length){closeRoot();return}draw();root.scrollTop=0}
window.__qbPop=function(){
 if(root.hidden)return false;
 if(EXIT){EXIT=false;NAV=[];closeRoot();return true}
 if(TARGET!=null){var tg=TARGET;TARGET=null;NAV.length=tg+1;draw();root.scrollTop=0;return true}
 popOne();return true};
function exitAll(){EXIT=true;try{history.go(-NAV.length)}catch(e){EXIT=false;closeRoot()}}
function toDepth(i){return function(){var n=NAV.length-1-i;if(n<=0)return;TARGET=i;try{history.go(-n)}catch(e){TARGET=null}}}
function topbar(crumbs){
 var cr=[];crumbs.forEach(function(c,i){cr.push(h('span',{class:'sep'},'/'));
  if(i===crumbs.length-1||!c[1])cr.push(h('span',{class:'here'},c[0]));else cr.push(h('button',{type:'button',class:i===0?'cf':null,onclick:c[1]},c[0]))});
 return h('header',{class:'top'},h('div',{class:'top-in'},
  h('div',{class:'row lg',style:'gap:6px;flex-wrap:nowrap;min-width:0'},
   h('button',{class:'iconbtn backbtn',type:'button','aria-label':'Go back',title:'Back',onclick:back},ico('left')),
   h('button',{class:'brand',type:'button',onclick:exitAll,'aria-label':'IQRA VOCAB home'},h('span',{class:'mark logo',html:logo()}),h('span',{class:'bname'},'IQRA VOCAB')),
   h('div',{class:'crumbs'},cr)),
  h('div',{class:'tools'},h('button',{class:'iconbtn',type:'button','aria-label':'Switch light and dark theme',onclick:function(){var b=$('themeBtn');if(b)b.click();setTimeout(function(){if(!root.hidden)draw()},60)}},ico(isDark()?'sun':'moon')))))}
function draw(){
 var sc=NAV[NAV.length-1];if(!sc)return;
 if(sc.s==='bank')setSrc(sc.src||'bank');var fn={home:homeScreen,adm:admScreen,iba:ibaScreen,oj:ojScreen,gre:greScreen,oe:oeScreen,bank:bankScreen,prac:pracScreen}[sc.s];var out=fn(sc);
 root.replaceChildren(out.top,out.main);if(out.after)out.after()}
/* ================= the folder card on the app home ================= */
function kfmt(n){return n>=1000?(Math.round(n/100)/10)+'k':String(n)}
var RING='<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" fill="none" stroke="var(--surface-2)" stroke-width="7"/><circle cx="40" cy="40" r="34" fill="none" stroke="var(--brand)" stroke-width="7" stroke-linecap="round" stroke-dasharray="214 214" opacity=".9"/></svg>';
function foldBase(cls,hue,label,name,sub,big,fn,nowm){
 return h('button',{class:'folder '+cls,style:'--h:'+hue,'aria-label':label,onclick:fn},
  nowm?null:h('span',{class:'fgh','aria-hidden':'true',lang:'ar'},'\u0625\u0642\u0631\u0623'),
  h('span',{class:'fring',role:'img','aria-label':name},h('span',{html:RING}),h('span',{class:'fpct'},big)),
  h('span',{class:'fname'},name),h('span',{class:'fsub'},sub))}
function subCard(name,sub,big,fn,hue){return foldBase('qb-sub',hue||160,name+', '+sub,name,sub,big,fn)}
function folderCard(){
 var n=adm().total+realBank().length;
 return foldBase('qb-fold',160,'Q. Bank, '+n+' questions','Q. Bank',n+' questions','Q',openRoot,true)}
function inject(){var f=document.querySelector('#app .folders');if(!f||f.querySelector('.qb-fold'))return;f.append(folderCard())}
(function(){var app=document.getElementById('app');var mo=new MutationObserver(function(){try{inject()}catch(e){}});mo.observe(app||document.body,{childList:true,subtree:!app});try{inject()}catch(e){}})();
/* ================= screens ================= */
function heroBox(eyebrow,big,cap,sub){
 return h('section',{class:'hero qb-hero'},h('div',{class:'card today fcard'},h('div',{class:'stack',style:'gap:10px'},
  h('span',{class:'eyebrow'},eyebrow),h('div',{class:'fbig'},h('b',null,big),h('span',null,cap)),sub?h('div',{class:'fcap'},sub):null)))}
function homeScreen(){
 var a=adm(),nb=realBank().length;
 return{top:topbar([['Q. Bank']]),main:h('main',{class:'wrap'},
  heroBox('Q. Bank',String(a.total+nb),'questions','Admission, IBA Based, Other Job Solutions, Bank IBA Job Solve, GRE Antonym and Other Exam Questions'),
  h('div',{class:'sec-title'},h('h2',null,'Folders')),
  h('div',{class:'folders qb-folders'},
   subCard('Admission',a.uni+' questions',kfmt(a.uni),function(){push({s:'adm'})},160),
   subCard('IBA Based Job Solutions',(a.ant+a.syn)+' questions',kfmt(a.ant+a.syn),function(){push({s:'iba'})},210),
   subCard('Other Job Solutions',a.job+' questions',kfmt(a.job),function(){push({s:'oj'})},285),
   subCard('Bank IBA Job Solve',nb+' questions',kfmt(nb),function(){push({s:'bank'})},38),
   subCard('GRE Antonym',a.gan+' questions',kfmt(a.gan),function(){push({s:'gre'})},265),
   subCard('Other Exam Questions',a.oth+' questions',kfmt(a.oth),function(){push({s:'oe'})},330)))}}
function grp(title,desc,btns){return h('section',{class:'card qb-grp'},h('h3',null,title),h('p',{class:'qb-desc'},desc),h('div',{class:'rex-acts'},btns.map(function(b){return h('button',{class:(String(b[1]).indexOf('qr:')===0?'btn rex-pb':'btn primary rex-pb'),type:'button',onclick:function(){if(String(b[1]).indexOf('qr:')===0){push({s:'bank',src:b[1].slice(3)});return}if(window.IQQBADM)IQQBADM.open(b[1])}},b[0])})))}
function subScreen(name,big,cap,groups){
 return{top:topbar([['Q. Bank',toDepth(0)],[name]]),main:h('main',{class:'wrap'},heroBox(name,String(big),'questions',cap),h('div',{class:'sec-title'},h('h2',null,'Question sets')),groups)}}
function admScreen(){var a=adm();return subScreen('Admission',a.uni,'University admission questions, each with its exam tag',[grp('Uni. Ad. Ques.',a.uni+' university admission questions',[['Practice Questions','uni'],['Quick revision','qr:uni']])])}
function ibaScreen(){var a=adm();return subScreen('IBA Based Job Solutions',a.ant+a.syn,'IBA based antonym and synonym questions',[grp('IBA Based Ques.',a.ant+' antonym \u00B7 '+a.syn+' synonym questions',[['Practice Antonym','ant'],['Practice Synonym','syn'],['Quick revision \u00B7 Antonym','qr:ant'],['Quick revision \u00B7 Synonym','qr:syn']])])}
function greScreen(){var a=adm();return subScreen('GRE Antonym',a.gan,'GRE antonym questions with Bangla meanings',[grp('GRE Antonym Ques.',a.gan+' antonym questions',[['Practice Questions','gan'],['Quick revision','qr:gan']])])}
function oeScreen(){var a=adm();return subScreen('Other Exam Questions',a.oth,'Questions from other exams, each with its exam tag',[grp('Other Exam Ques.',a.oth+' exam questions',[['Practice Questions','oth'],['Quick revision','qr:oth']])])}
function ojScreen(){var a=adm();return subScreen('Other Job Solutions',a.job,'Questions from other job exams',[grp('Other Job Ques.',a.job+' job exam questions',[['Practice Questions','job'],['Quick revision','qr:job']])])}
/* ---------- Bank IBA Job Solve (Quick-revision style study + practice) ---------- */
var TL={SYN:'Synonym',ANT:'Antonym',ONE:'One Word Substitution',SPC:'Spelling',ANA:'Analogy',BLK:'Fill in the Blank',MEAN:'Word Meaning / Idiom',ODD:'Odd Word',OTH:'\u0985\u09A8\u09CD\u09AF\u09BE\u09A8\u09CD\u09AF'};
function ldj(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function svj(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var RDK='iq.qb.read',BMK='iq.qb.bm',OPK='iq.qb.opt';
var QR=ldj(RDK,{}),QB=ldj(BMK,{}),QO=Object.assign({ans:1,exp:1,bn:1},ldj(OPK,{}));
var SRC={id:'bank',title:'Bank IBA Job Solve'};
var BS={sort:'',typ:'',q:'',ex:'',filt:'all',rows:null,shown:0,last:null,lastIns:null,panel:false},STEP=40,tcache=null,io=null,toastT=0;

var SRCT={ant:'IBA Based \u00B7 Antonym',syn:'IBA Based \u00B7 Synonym',uni:'Admission',job:'Other Job Solutions',bank:'Bank IBA Job Solve',gan:'GRE Antonym',oth:'Other Exam Questions'};
function srcRows(id){var A={},B={},C={};try{A=JSON.parse($('rex-data').textContent)||{}}catch(e){}try{B=JSON.parse($('rex-data2').textContent)||{}}catch(e){}try{C=JSON.parse($('rex-data3').textContent)||{}}catch(e){}
 var src=id==='ant'?A.ant:id==='syn'?A.syn:id==='uni'?B.uni:id==='gan'?C.gan:id==='oth'?C.oth:B.job,T=(id==='ant'||id==='gan')?'ANT':id==='syn'?'SYN':'OTH',L='abcde',U='ABCDE',out=[];
 (src||[]).filter(function(x){return x&&(x.r||id==='oth')}).forEach(function(x,i){out.push({n:i+1,f:1,ex:SRCT[id],q:String(x.s||''),o:(x.o||[]).map(function(o,j){return L.charAt(j)+') '+o}),a:typeof x.k==='number'?U.charAt(x.k):'',nt:x.e?[['\u09AC\u09CD\u09AF\u09BE\u0996\u09CD\u09AF\u09BE',String(x.e)]]:[],ref:x.r,t:T})});return out}
function setSrc(id){if(SRC.id===id)return;SRC={id:id,title:SRCT[id]||'Bank IBA Job Solve'};BANK=null;tcache=null;
 RDK=id==='bank'?'iq.qb.read':'iq.qb.read.'+id;BMK=id==='bank'?'iq.qb.bm':'iq.qb.bm.'+id;QR=ldj(RDK,{});QB=ldj(BMK,{});
 BS={sort:'',typ:'',q:'',ex:'',filt:'all',rows:null,shown:0,last:null,lastIns:null,panel:false}}
function sortRows(){var k=BS.sort;if(!k||!BS.rows)return;
 var key={rev:function(q){return -q.n},unread:function(q){return QR[q.n]?1:0},saved:function(q){return QB[q.n]?0:1},freq:function(q){return -(q.f||1)},exam:function(q){return String(q.ex)}}[k];if(!key)return;
 var r=BS.rows.map(function(q,i){return[q,i]});r.sort(function(a,b){var x=key(a[0]),y=key(b[0]);return x<y?-1:x>y?1:a[1]-b[1]});BS.rows=r.map(function(p){return p[0]})}
function sortSel(){var o=[['','Order: default'],['rev','Order: last first'],['unread','Unread first'],['saved','Saved first']];if(SRC.id==='bank')o.push(['freq','Most repeated first']);o.push(['exam','Exam A\u2013Z']);
 var el=h('select',{class:'qb-sort','aria-label':'Sort questions',onchange:function(){BS.sort=el.value;refilter()}},o.map(function(p){return h('option',{value:p[0]},p[1])}));el.value=BS.sort||'';return el}
function pexam(q){return SRC.id==='bank'?String(q.ex):String(q.ref||q.ex).split(/[;|]/)[0].trim()}
function printCfg(){var rows=(BS.rows&&BS.rows.length?BS.rows:bank()).map(function(q){var as=ansSet(q.a);return{n:q.n,kind:'q',q:q.q,o:q.o||[],ans:as.length?as.join(', ').toUpperCase():'',exp:(q.nt||[]).map(function(n){return n[1]}).join('\n'),exam:pexam(q),year:String(q.ref||q.ex),cat:(SRC.id==='bank'?TL[q.t]:SRC.title)||SRC.title,set:SRC.title}});
 return{title:SRC.title,rows:rows}}
function qtxt(t){return esc(t).replace(/\*([^*]+)\*/g,'<em>$1</em>')}
function parseOpt(o){var m=String(o).match(/^([a-e])\)\s*([\s\S]*)$/),tx=m?m[2]:o,p=tx.match(/^([\s\S]*?)\s*\(([^()]*)\)\s*$/);return{k:m?m[1]:'',en:p?p[1]:tx,bn:p?p[2]:''}}
function ansSet(a){return String(a||'').toLowerCase().split(/[^a-e]+/).filter(Boolean)}
function opt(o,ans){var p=parseOpt(o),on=p.k&&ansSet(ans).indexOf(p.k)>-1;
 return '<li'+(on?' class="a"':'')+'><span class="l">'+esc(p.k.toUpperCase())+'</span><span class="ot">'+esc(p.en)+(p.bn?' <small class="bn">('+esc(p.bn)+')</small>':'')+'</span></li>'}
var LAB={S:'S \u00B7 \u09B6\u09AC\u09CD\u09A6\u09BE\u09B0\u09CD\u09A5 \u0993 \u09B8\u09AE\u09BE\u09A7\u09BE\u09A8',Shortcut:'\u09B6\u09B0\u09CD\u099F\u0995\u09BE\u099F'};
function secs(q){var s='';(q.nt||[]).forEach(function(n){var l=n[0],t=n[1],lab=LAB[l]||l||'\u09AC\u09CD\u09AF\u09BE\u0996\u09CD\u09AF\u09BE';s+='<div class="qb-sec'+(lab==='\u09B6\u09B0\u09CD\u099F\u0995\u09BE\u099F'?' qb-short':'')+'"><span class="lab">'+esc(lab)+'</span><div class="qb-nt">'+esc(t)+'</div></div>'});return s}
function qcard(q){
 var done=!!QR[q.n],bm=!!QB[q.n],hasBn=(q.o||[]).some(function(o){return parseOpt(o).bn});
 var s='<article class="qb-q'+(done?' done':'')+'" id="qbq'+q.n+'" data-n="'+q.n+'"><div class="qb-qm"><span class="qb-no">Q.'+q.n+' \u00B7 <b>'+(done?'READ':'NEW')+'</b></span><button class="qb-bk" type="button" aria-label="Bookmark" aria-pressed="'+bm+'">'+(bm?'\u2605':'\u2606')+'</button><input class="qb-ck" type="checkbox" aria-label="Mark as read"'+(done?' checked':'')+'></div><div class="qb-qt">'+qtxt(q.q)+'</div>';
 if(q.o&&q.o.length)s+='<ul class="qb-opts">'+q.o.map(function(o){return opt(o,q.a)}).join('')+'</ul>';
 if(q.a)s+='<span class="pill good qb-ans">ans. '+esc(q.a)+'</span>';
 s+=secs(q);
 s+='<div class="qb-src">'+esc(q.ref||q.ex)+'</div><div class="qb-cc">'+(q.a?'<button class="qb-flip" type="button" data-f="fa">Answer</button>':'')+((q.nt||[]).length?'<button class="qb-flip" type="button" data-f="fe">Explain</button>':'')+(hasBn?'<button class="qb-flip" type="button" data-f="fb">Bangla</button>':'')+'</div></article>';
 return s}
var FM={fa:['ans','sa'],fe:['exp','se'],fb:['bn','sb']};
function applyCard(c){var f;for(f in FM){var k=FM[f];c.classList.toggle(k[1],!!QO[k[0]]!==(c.dataset[f]==='1'))}
 [].forEach.call(c.querySelectorAll('.qb-flip'),function(b){var k=FM[b.getAttribute('data-f')];b.classList.toggle('on',c.classList.contains(k[1]))})}
function applyAll(){[].forEach.call(root.querySelectorAll('.qb-q'),function(c){delete c.dataset.fa;delete c.dataset.fe;delete c.dataset.fb;applyCard(c)})}
function isRead(q){return !!QR[q.n]}
function counts(){var all=bank(),r=0,b=0;all.forEach(function(q){if(QR[q.n])r++;if(QB[q.n])b++});return{n:all.length,r:r,b:b}}
function stats(){var c=counts();var set=function(id,t){var e=root.querySelector('#'+id);if(e)e.textContent=t};
 set('qb-fa','All '+c.n);set('qb-fu','Unread '+(c.n-c.r));set('qb-fr','Read '+c.r);set('qb-fb','\u2605 Saved '+c.b);
 set('qb-pt',c.r+' / '+c.n+' read');var bi=root.querySelector('#qb-bar i');if(bi)bi.style.width=(c.n?Math.round(c.r/c.n*100):0)+'%';
 [['qb-fa','all'],['qb-fu','unread'],['qb-fr','read'],['qb-fb','bm']].forEach(function(p){var e=root.querySelector('#'+p[0]);if(e)e.setAttribute('aria-pressed',BS.filt===p[1])});
 var sh=root.querySelector('#qb-shown');if(sh)sh.textContent=BS.rows?BS.rows.length:''}
function toast(msg,undo){var t=root.querySelector('.qb-toast');if(!t)return;clearTimeout(toastT);t.replaceChildren(document.createTextNode(msg));if(undo){var u=document.createElement('button');u.type='button';u.textContent='Undo';u.onclick=function(){undo();t.hidden=true};t.append(u)}t.hidden=false;toastT=setTimeout(function(){t.hidden=true},4500)}
function match(q){return(!BS.ex||q.ex===BS.ex)&&(!BS.typ||q.t===BS.typ)&&(BS.filt==='all'||(BS.filt==='unread'&&!QR[q.n])||(BS.filt==='read'&&QR[q.n])||(BS.filt==='bm'&&QB[q.n]))&&(!BS.q||blob(q).indexOf(BS.q)>-1)}
function blob(q){if(q._b==null)q._b=JSON.stringify(q).toLowerCase();return q._b}
function renderMore(reset){
 var m=root.querySelector('.qb-list');if(!m)return;
 if(reset){m.innerHTML='';BS.shown=0;BS.last=null;BS.lastIns=null}
 var out='',end=Math.min(BS.rows.length,BS.shown+STEP);
 for(var i=BS.shown;i<end;i++){var q=BS.rows[i];if((!BS.sort||BS.sort==='exam')&&q.ex!==BS.last){out+='<div class="qb-exam">'+esc(q.ex)+'</div>';BS.last=q.ex;BS.lastIns=null}if((!BS.sort||BS.sort==='exam')&&q.ins&&q.ins!==BS.lastIns){out+='<div class="qb-ins">'+esc(q.ins)+'</div>';BS.lastIns=q.ins}out+=qcard(q)}
 var sent=root.querySelector('.qb-sent');
 if(sent)sent.insertAdjacentHTML('beforebegin',out);else m.insertAdjacentHTML('beforeend',out);
 for(var j=0;j<(reset?m.querySelectorAll('.qb-q').length:end-BS.shown);j++);
 [].forEach.call(m.querySelectorAll('.qb-q:not([data-ap])'),function(c){c.setAttribute('data-ap','1');applyCard(c)});
 BS.shown=end;stats();
 if(!BS.rows.length)m.innerHTML='<div class="qb-empty">\u0995\u09BF\u099B\u09C1 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF\u0964</div>'}
function refilter(){BS.rows=bank().filter(match);sortRows();renderMore(true);var m=root.querySelector('.qb-list');var sn=document.createElement('div');sn.className='qb-sent';m.append(sn);watch(sn)}
function watch(sn){if(io)io.disconnect();io=new IntersectionObserver(function(es){if(es[0].isIntersecting&&BS.shown<BS.rows.length)renderMore(false)},{root:root,rootMargin:'900px'});io.observe(sn)}
function dropCard(c,q){c.style.transition='opacity .18s ease,transform .18s ease';c.style.opacity='0';c.style.transform='scale(.98)';setTimeout(function(){var i=BS.rows.indexOf(q);if(i>-1){BS.rows.splice(i,1);if(i<BS.shown)BS.shown--}c.remove();stats()},190)}
function byN(n){return bank().filter(function(q){return q.n===n})[0]}
function listClick(e){
 var c=e.target.closest('.qb-q');if(!c)return;var n=+c.dataset.n,q=byN(n);
 if(e.target.closest('.qb-bk')){var b=e.target.closest('.qb-bk');if(QB[n]){delete QB[n];b.textContent='\u2606';b.setAttribute('aria-pressed','false')}else{QB[n]=1;b.textContent='\u2605';b.setAttribute('aria-pressed','true')}svj(BMK,QB);stats();if(BS.filt==='bm'&&!QB[n])dropCard(c,q);return}
 var sc=e.target.closest('.qb-sec');if(sc){sc.classList.toggle('open');return}
 var f=e.target.closest('.qb-flip');if(f){var k=f.getAttribute('data-f');c.dataset[k]=c.dataset[k]==='1'?'0':'1';applyCard(c);return}}
function listChange(e){
 var ck=e.target.closest('.qb-ck');if(!ck)return;var c=ck.closest('.qb-q'),n=+c.dataset.n,q=byN(n);
 if(ck.checked)QR[n]=1;else delete QR[n];svj(RDK,QR);c.classList.toggle('done',ck.checked);var nb=c.querySelector('.qb-no b');if(nb)nb.textContent=ck.checked?'READ':'NEW';stats();
 if((BS.filt==='unread'&&ck.checked)||(BS.filt==='read'&&!ck.checked))dropCard(c,q)}
function markVisible(){
 var ch=[];BS.rows.forEach(function(q){if(!QR[q.n]){QR[q.n]=1;ch.push(q.n)}});
 if(!ch.length){toast('Everything shown is already read');return}
 svj(RDK,QR);
 if(BS.filt==='unread'){refilter()}else{[].forEach.call(root.querySelectorAll('.qb-q'),function(c){if(QR[+c.dataset.n]){c.classList.add('done');var ck=c.querySelector('.qb-ck');if(ck)ck.checked=true;var nb=c.querySelector('.qb-no b');if(nb)nb.textContent='READ'}});stats()}
 toast(ch.length+' questions marked as read',function(){ch.forEach(function(n){delete QR[n]});svj(RDK,QR);if(BS.filt==='read')refilter();else{[].forEach.call(root.querySelectorAll('.qb-q'),function(c){if(!QR[+c.dataset.n]){c.classList.remove('done');var ck=c.querySelector('.qb-ck');if(ck)ck.checked=false;var nb=c.querySelector('.qb-no b');if(nb)nb.textContent='NEW'}});stats()}})}
function chipsHtml(){if(SRC.id!=='bank')return '';var all=bank();if(!tcache){tcache={};all.forEach(function(q){tcache[q.t]=(tcache[q.t]||0)+1})}
 var s='<button class="qb-chip" type="button" aria-pressed="'+(!BS.typ)+'" data-t="">\u09B8\u09AC<small>'+all.length+'</small></button>';
 Object.keys(TL).forEach(function(k){if(tcache[k])s+='<button class="qb-chip" type="button" aria-pressed="'+(BS.typ===k)+'" data-t="'+k+'">'+TL[k]+'<small>'+tcache[k]+'</small></button>'});return s}
function bankScreen(){
 var all=bank(),seen={},opts=[h('option',{value:''},'\u09B8\u09AC \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE')];
 all.forEach(function(q){if(!seen[q.ex]){seen[q.ex]=1;opts.push(h('option',{value:q.ex},q.ex))}});
 var sel=h('select',{class:'qb-sel','aria-label':'Exam',onchange:function(){BS.ex=sel.value;refilter()}},opts);sel.value=BS.ex;if(SRC.id!=='bank')sel.style.display='none';
 var st;var si=h('input',{class:'qb-in',type:'search',placeholder:'\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8, \u09B6\u09AC\u09CD\u09A6 \u09AC\u09BE \u0985\u09B0\u09CD\u09A5 \u0996\u09C1\u0981\u099C\u09C1\u09A8',value:BS.q,'aria-label':'Search',oninput:function(){clearTimeout(st);st=setTimeout(function(){BS.q=si.value.trim().toLowerCase();refilter()},160)}});
 var ji=h('input',{class:'qb-in qb-jump',type:'number',inputmode:'numeric',placeholder:'\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09A8\u0982','aria-label':'Question number',onchange:function(){
  var n=parseInt(ji.value,10);if(!n)return;si.value='';sel.value='';BS.q='';BS.ex='';BS.typ='';BS.filt='all';chips.innerHTML=chipsHtml();refilter();
  var i=BS.rows.findIndex(function(q){return q.n>=n});if(i<0)return;while(BS.shown<=i&&BS.shown<BS.rows.length)renderMore(false);
  var el=root.querySelector('#qbq'+BS.rows[i].n);if(el)el.scrollIntoView({block:'center'})}});
 var chips=h('div',{class:'qb-types',html:chipsHtml(),onclick:function(e){var b=e.target.closest('.qb-chip');if(!b)return;BS.typ=b.getAttribute('data-t');chips.innerHTML=chipsHtml();refilter()}});
 var panel=h('div',{class:'qb-fp',hidden:!BS.panel},h('p',{class:'qb-intro'},'\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09E7 \u09A5\u09C7\u0995\u09C7 '+all.length+' (\u09AA\u09C1\u09A8\u09B0\u09BE\u09AC\u09C3\u09A4\u09CD\u09A4 \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u098F\u0995\u09A4\u09CD\u09B0 \u0995\u09B0\u09BE) \u00B7 \u0985\u09AA\u09B6\u09A8\u09C7\u09B0 \u0985\u09B0\u09CD\u09A5, \u0989\u09A4\u09CD\u09A4\u09B0, \u09AC\u09CD\u09AF\u09BE\u0996\u09CD\u09AF\u09BE \u0993 \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09B0\u09C7\u09AB\u09BE\u09B0\u09C7\u09A8\u09CD\u09B8\u09B8\u09B9'),h('div',{class:'qb-ctl'},si,ji,sel),chips);
 function tg(label,key){var b=h('button',{class:'qb-tgl',type:'button','aria-pressed':String(!!QO[key]),onclick:function(){QO[key]=QO[key]?0:1;svj(OPK,QO);b.setAttribute('aria-pressed',!!QO[key]);applyAll()}},label);return b}
 var fb=function(id,f,l){return h('button',{class:'qb-fchip',id:id,type:'button',onclick:function(){BS.filt=f;refilter()}},l)};
 var sticky=h('div',{class:'qb-sticky'},
  h('div',{class:'qb-hd'},h('div',{class:'qb-ht'},h('h2',null,'Quick revision'),h('small',null,SRC.title+' \u00B7 ',h('b',{id:'qb-shown'},String(all.length)),' shown')),
   h('button',{class:'qb-ib',type:'button','aria-label':'Search and filters',title:'Search and filters',onclick:function(){BS.panel=!BS.panel;panel.hidden=!BS.panel;if(BS.panel)root.scrollTop=0}},ico('search',18)),
   h('button',{class:'qb-ib',type:'button','aria-label':'Print or save as PDF',title:'Print / PDF',onclick:function(){if(window.IQPDF3&&IQPDF3.qb){IQPDF3.qb({id:SRC.id,title:SRC.title,rows:BS.rows,all:bank(),QO:QO,TL:TL});return}if(window.IQPRINT)IQPRINT.open(printCfg())}},ico('print',18)),
   h('button',{class:'qb-ib',type:'button','aria-label':'Practise these questions',title:'Practise',onclick:startPractice},ico('target',18))),
  h('div',{class:'qb-tgs'},tg('Bangla','bn'),tg('Answers','ans'),tg('Explain','exp'),sortSel(),h('button',{class:'qb-tgl qb-mv',type:'button',onclick:markVisible},'Mark visible read')),
  h('div',{class:'qb-fchips'},fb('qb-fa','all','All'),fb('qb-fu','unread','Unread'),fb('qb-fr','read','Read'),fb('qb-fb','bm','\u2605 Saved')),
  h('div',{class:'qb-prog'},h('span',{id:'qb-pt'}),h('span',{class:'qb-bar',id:'qb-bar'},h('i'))));
 var list=h('div',{class:'qb-list',onclick:listClick,onchange:listChange});
 var fab=h('button',{class:'qb-fab',type:'button','aria-label':'Jump to next unread question',onclick:function(){
   var cs=[].slice.call(root.querySelectorAll('.qb-q:not(.done)')),top=root.scrollTop+160,t=cs.filter(function(c){return c.offsetTop>top})[0]||cs[cs.length-1];
   if(t)root.scrollTo({top:t.offsetTop-150,behavior:'smooth'});else root.scrollTo({top:root.scrollHeight,behavior:'smooth'})}},ico('down',22));
 var main=h('main',{class:'wrap qb-wrap'},sticky,panel,list,h('div',{class:'qb-toast',hidden:true}),fab);
 return{top:topbar([['Q. Bank',toDepth(0)],[SRC.title]]),main:main,after:function(){
  var hd=root.querySelector('header.top');sticky.style.top=(hd?hd.offsetHeight:56)+'px';
  BS.rows=null;refilter()}}}
/* ---------- practice ---------- */
var PR=null;
function startPractice(){
 var src=(BS.rows&&BS.rows.length?BS.rows:bank()).filter(function(q){return q.o&&q.o.length>1&&q.a});
 if(!src.length){toast('No practisable questions here');return}
 var l=src.slice();for(var i=l.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=l[i];l[i]=l[j];l[j]=t}
 PR={queue:l.slice(0,40),total:Math.min(40,l.length),right:0,missed:[],all:l.slice(0,40),locked:false};push({s:'prac'})}
function pracScreen(){
 var box=h('div',{class:'qb-pr'});
 return{top:topbar([['Q. Bank',toDepth(0)],[SRC.title,toDepth(1)],['Practice']]),main:h('main',{class:'wrap qb-wrap'},h('div',{class:'qb-prow'},h('button',{class:'qbm-sw',type:'button',onclick:back,html:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/></svg><span>Revise</span>'})),box),after:function(){renderPr(box)}}}
function renderPr(box){
 box.replaceChildren();PR.locked=false;
 var done=PR.total-PR.queue.length,bar=h('div',{class:'qb-prog'},h('span',null,PR.right+' correct \u00B7 '+PR.queue.length+' left'),h('span',{class:'qb-bar'},h('i',{style:'width:'+Math.round(done/PR.total*100)+'%'})));
 if(!PR.queue.length){
  box.append(bar,h('section',{class:'card qb-grp qb-res'},h('div',{class:'qb-big'},PR.total+' questions'),h('p',{class:'qb-desc'},PR.missed.length?PR.missed.length+' needed a second try':'All correct on the first try \u2014 excellent!'),
   PR.missed.length?h('button',{class:'btn primary',type:'button',onclick:function(){PR={queue:PR.missed.slice(),total:PR.missed.length,right:0,missed:[],all:PR.missed.slice(),locked:false};renderPr(box)}},'Practise the missed ones'):null,
   h('button',{class:'btn soft',type:'button',onclick:function(){PR={queue:PR.all.slice(),total:PR.all.length,right:0,missed:[],all:PR.all.slice(),locked:false};renderPr(box)}},'Practise again')));return}
 var q=PR.queue[0],aset=ansSet(q.a),
  card=h('section',{class:'card qb-grp'},h('div',{class:'qb-pm'},'Q.'+q.n+' \u00B7 '+q.ex),h('div',{class:'qb-qt',html:qtxt(q.q)}));
 var lst=h('div',{class:'qb-popts'});
 q.o.forEach(function(o){var p=parseOpt(o);
  lst.append(h('button',{class:'qb-po',type:'button','data-k':p.k,onclick:function(ev){pick(ev.currentTarget)}},h('span',{class:'l'},p.k.toUpperCase()),h('span',{class:'ot',html:esc(p.en)+(p.bn?' <small class="bn">('+esc(p.bn)+')</small>':'')})))});
 card.append(lst);box.append(bar,card);
 function pick(b){if(PR.locked)return;PR.locked=true;var ok=aset.indexOf(b.getAttribute('data-k'))>-1;
  [].forEach.call(lst.children,function(x){x.disabled=true;if(aset.indexOf(x.getAttribute('data-k'))>-1)x.classList.add('ok')});if(!ok)b.classList.add('no');
  try{var mi='qb|'+SRC.title+'|'+q.n;if(!ok)IQQM.add({id:mi,s:'Q. Bank',q:String(q.q).replace(/\*/g,''),o:q.o.map(function(o){var p=parseOpt(o);return p.en+(p.bn?' ('+p.bn+')':'')}),a:q.o.map(function(o,j){return aset.indexOf(parseOpt(o).k)>-1?j:-1}).filter(function(j){return j>=0})});else if(PR.missed.indexOf(q)<0)IQQM.ok(mi)}catch(e){console.warn('qmiss',e)}
  PR.queue.shift();if(ok)PR.right++;else{if(PR.missed.indexOf(q)<0)PR.missed.push(q);PR.queue.push(q)}
  var fb=h('div',{class:'qb-fbk',html:'<span class="pill '+(ok?'good':'amber')+'">'+(ok?iqSay(1):iqSay(0))+' \u00B7 ans. '+esc(q.a)+'</span>'+secs(q)+'<div class="qb-src">'+esc(q.ref||q.ex)+'</div>'});
  var nx=h('button',{class:'btn primary qb-next',type:'button',onclick:function(){renderPr(box);root.scrollTop=0}},PR.queue.length?'Next':'Finish');
  card.append(fb,nx);setTimeout(function(){nx.scrollIntoView({block:'nearest',behavior:'smooth'})},40)}}
/* ================= exam stars + exam tags on every lesson card ================= */
var IDX=null;
function idx(){if(IDX)return IDX;try{IDX=JSON.parse($('qb-exam-index').textContent)}catch(e){IDX={e:[],w:{}}}return IDX}
function lvl(n){return n>=6?3:n>=3?2:1}
function stars(n){return '\u2605\u2605\u2605'.slice(0,n)}
var ALL=null;
function allWords(){if(ALL)return ALL;ALL={};var a=A();if(!a)return ALL;
 a.FOLDERS.forEach(function(F,fi){(F.words||[]).forEach(function(w,k){var key=String(w.w).trim().toLowerCase();if(!ALL[key]||(ALL[key].fi===2&&fi!==2))ALL[key]={fi:fi,k:k,w:w}})});return ALL}
function decorate(card){
 if(card.closest&&card.closest('.iqx-ov'))return;if(card.querySelector('.qb-star'))return;
 var wd=card.querySelector('.word');if(!wd)return;
 var n0=wd.firstChild,t=String(n0&&n0.nodeType===3?n0.textContent:wd.textContent).trim().toLowerCase();
 var r=idx().w[t];if(!r)return;
 var ex=r.map(function(i){return idx().e[i]}),L=lvl(ex.length);
 var pill=h('span',{class:'pill amber gretag qb-star','aria-label':L+' star, appeared in '+ex.length+' exam'+(ex.length>1?'s':''),title:'Appeared in '+ex.length+' exam'+(ex.length>1?'s':'')},stars(L));
 var gt=card.querySelector('.gretags');
 if(gt)gt.insertBefore(pill,gt.firstChild);else{var row=card.querySelector('.head .row');if(row)row.append(pill);else return}
 var ul=h('ul',{class:'qb-exl'},ex.map(function(x,i){return h('li',{class:i>=2?'qb-more-li':null,hidden:i>=2},x)}));
 var box=h('div',{class:'qb-ex'},h('span',{class:'lab'},'Exam tags \u00B7 Appeared in '+ex.length+(ex.length===1?' exam':' exams')+' \u00B7 '+stars(L)),ul);
 if(ex.length>2){var tg=h('button',{class:'qb-tog',type:'button',onclick:function(){var on=tg.getAttribute('aria-expanded')!=='true';tg.setAttribute('aria-expanded',on);ul.querySelectorAll('.qb-more-li').forEach(function(li){li.hidden=!on});tg.textContent=on?'Show fewer':'Show all '+ex.length}},'Show all '+ex.length);box.append(tg)}
 var tail=card.querySelector(':scope>.ghl.gt');if(tail)card.insertBefore(box,tail);else card.append(box)}
function sweep(){document.querySelectorAll('article.wcard').forEach(function(c){try{decorate(c)}catch(e){}})}
/* ---- side menu > Tags : 1, 2 and 3 star words ---- */
function levelWords(L){var out=[],map=allWords(),w=idx().w;Object.keys(w).forEach(function(k){if(lvl(w[k].length)===L&&map[k])out.push({key:k,n:w[k].length,e:map[k]})});
 out.sort(function(a,b){return b.n-a.n||(a.key<b.key?-1:1)});return out}
function levelCount(L){var c=0,w=idx().w,map=allWords();Object.keys(w).forEach(function(k){if(map[k]&&lvl(w[k].length)===L)c++});return c}
function openWord(e){var a=A();if(!a||!a.restore)return;var F=a.FOLDERS[e.fi],k=e.k,set=Math.floor(k/25),list=[];
 F.words.slice(set*25,set*25+25).forEach(function(w,j){list.push(w.i!=null?w.i:set*25+j)});
 var lk=false;try{lk=a.IQC.lockedSet(e.fi,set)}catch(x){}
 a.restore({screen:'study',folder:e.fi,set:set,study:{list:list,idx:k-set*25,ref:F.name+' \u00B7 Set '+(set+1)+' \u00B7 #'+(k-set*25+1),lk:lk}})}
function levelSheet(L){
 fillNames();var ov,key=function(e){if(e.key==='Escape')close()},close=function(){document.removeEventListener('keydown',key,true);if(ov)ov.remove();ov=null};
 var ws=levelWords(L),card=h('div',{class:'iqb-card'});
 var rows=ws.map(function(x){var w=x.e.w,fn=function(){close();setTimeout(function(){openWord(x.e)},60)};
  return h('div',{class:'iqb-row iqtg-row',role:'button',tabindex:'0','aria-label':'Open '+w.w,onclick:fn,onkeydown:function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();fn()}}},
   h('div',{class:'iqb-w'},h('b',null,String(w.w).toLowerCase()),w.p?h('i',null,'/ '+w.p+' /'):null,h('span',null,w.d||''),h('span',{class:'bn'},w.b||''),h('span',{class:'iqtg-from'},'appeared in '+x.n+(x.n===1?' exam':' exams')+' \u00B7 '+x.e.fi_name)),
   h('div',{class:'iqb-ac'},h('span',{class:'iqb-mini iqtg-go','aria-hidden':'true'},ico('right',16))))});
 card.append(h('div',{class:'iqb-h'},h('div',null,h('b',null,stars(L)+' '+L+'-star words'),h('small',null,ws.length+' words \u00B7 '+(L===1?'appeared in 1\u20132 exams':L===2?'appeared in 3\u20135 exams':'appeared in 6 or more exams'))),h('button',{class:'iqb-x',type:'button','aria-label':'Close',onclick:close,html:SV(IC.x,18)})),
  ws.length?h('div',{class:'iqb-list'},rows):h('p',{class:'iqb-empty'},'No words in this category.'));
 ov=h('div',{class:'iqb-ov iqtg-ov qb-star-ov',role:'dialog','aria-modal':'true','aria-label':L+' star words'},h('div',{class:'iqb-scrim',onclick:close}),card);
 document.addEventListener('keydown',key,true);document.body.append(ov)}
function tagRows(){
 var ov=document.querySelector('.iqtg-ov:not(.qb-star-ov)');if(!ov)return;
 var hb=ov.querySelector('.iqb-h b');if(!hb||hb.textContent.trim()!=='Tags')return;
 var list=ov.querySelector('.iqb-list');if(!list||list.querySelector('.qb-trow'))return;
 var anchor=null;list.querySelectorAll('.lm-trow,.k52-trow,.sc-trow').forEach(function(r){anchor=r});
 var made=[];
 [1,2,3].forEach(function(L){var n=levelCount(L);if(!n)return;
  var fn=function(){var x=ov.querySelector('.iqb-x');if(x)x.click();setTimeout(function(){levelSheet(L)},60)};
  made.push(h('div',{class:'iqb-row iqtg-row qb-trow',role:'button',tabindex:'0','aria-label':'Open '+L+'-star words',onclick:fn,onkeydown:function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();fn()}}},
   h('div',{class:'iqb-w'},h('b',null,stars(L)+' '+L+'-star words'),h('span',null,n+(n===1?' word':' words')+' \u00B7 '+(L===1?'1\u20132':L===2?'3\u20135':'6+')+' exams')),
   h('div',{class:'iqb-ac'},h('span',{class:'iqb-mini iqtg-go','aria-hidden':'true'},ico('right',16)))))});
 if(!made.length)return;
 made.reverse().forEach(function(r){if(anchor)anchor.after(r);else list.insertBefore(r,list.firstChild)});
 var sm=ov.querySelector('.iqb-h small');if(sm){var m=sm.textContent.match(/^(\d+) tags?$/);if(m){var n=+m[1]+made.length;sm.textContent=n+' tags'}}}
/* fold names for the star list */
function fillNames(){var a=A();if(!a)return;var m=allWords();Object.keys(m).forEach(function(k){var e=m[k];if(!e.fi_name)e.fi_name=a.FOLDERS[e.fi].name})}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#misc-root .mi-sol');if(t)t.classList.toggle('qbx-open')});
var SWI={prac:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',read:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/></svg>'};
function polishMisc(){
 var r=document.getElementById('misc-root');if(!r||r.hidden)return;
 [].forEach.call(r.querySelectorAll('.mi-pill:not([data-qbp])'),function(p){
  p.setAttribute('data-qbp','1');var bs=[].slice.call(p.querySelectorAll('button')),off=bs.filter(function(b){return !b.classList.contains('on')})[0];if(!off)return;
  var toPrac=/practice/i.test(off.textContent),btn=h('button',{class:'qbm-sw',type:'button','aria-label':toPrac?'Switch to practice':'Switch to lesson',html:SWI[toPrac?'prac':'read']+'<span>'+(toPrac?'Practise':'Lesson')+'</span>',onclick:function(){off.click()}});
  p.style.display='none';p.after(btn)});
 [].forEach.call(r.querySelectorAll('.mi-hd'),function(hd){var dt=hd.querySelector(':scope>.mi-dt'),sp=hd.querySelector(':scope>.mi-sp');if(dt&&sp){sp.insertBefore(dt,sp.firstChild)}});
}
function tick(){try{fillNames();sweep();tagRows();polishMisc()}catch(e){}}
new MutationObserver(tick).observe(document.body,{childList:true,subtree:true});tick();
})();

