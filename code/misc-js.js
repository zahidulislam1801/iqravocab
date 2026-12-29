
(function(){'use strict';
if(window.IQMISC)return;
var DE=document.getElementById('misc-data');if(!DE)return;
var D,M,BX={},NQ=0,QI={};
var NAME='Miscellaneous',KEY='iq.misc.v2',LN=25,DAY=864e5,S;
try{S=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){}
S=S||{};S.k=S.k||{};S.p=S.p||{};S.w=S.w||{};S.r=S.r||{};S.bm=S.bm||{};S.d=S.d||{};S.qs=S.qs||{};S.sum=S.sum||{ap:0,due:0};
S.o=Object.assign({od:'set',sa:1,sx:1,pb:1,cv:0,fl:'all',bn:1,bx:1,ex:1,z:1,tm:0,an:0,sh:0,rv:0,goal:20},S.o||{});if(!S.o.v58){S.o.bx=1;S.o.v58=1;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function h(tag,a){var e=document.createElement(tag);for(var k in(a||{})){var v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}
 var add=function(c){if(c==null||c===false)return;if(Array.isArray(c)){c.forEach(add);return;}e.append(c.nodeType?c:document.createTextNode(c));};for(var i=2;i<arguments.length;i++)add(arguments[i]);
 if(/(^|\s)mi-g(\s|$)/.test(e.className)){var mk=[].filter.call(e.children,function(c){return c.classList&&c.classList.contains('mi-gh');})[0],lt=mk?mk.getAttribute('data-l'):'';if(mk)mk.remove();
  var ar=h('span',{class:'ghost ar','aria-hidden':'true'},'\u0625\u0642\u0631\u0623'),back=[ar];if(lt)back.push(h('span',{class:'ghost','aria-hidden':'true'},lt));var bl=mk?mk.getAttribute('data-b'):'';if(bl)back.push(h('span',{class:'ghost bn','aria-hidden':'true'},bl));
  var top=back.map(function(g){var t=g.cloneNode(true);t.classList.add('gt');return t;}),L=function(c,l){var d=document.createElement('div');d.className='ghl'+c;d.setAttribute('aria-hidden','true');l.forEach(function(x){d.append(x);});return d;};
  e.prepend(L('',back));e.append(L(' gt',top));}
 return e;}
var svg=function(p,w){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||2.2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';};
var IC={left:svg('<path d="M19 12H5M12 19l-7-7 7-7"/>'),right:svg('<path d="m9 6 6 6-6 6"/>'),check:svg('<path d="M20 6 9 17l-5-5"/>',2.6),x:svg('<path d="M6 6l12 12M18 6 6 18"/>',2.6),
 eye:svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),flame:svg('<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>'),bolt:svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
 gear:svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',1.8),
 theme:svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>'),
 bn:svg('<path d="M4 6h10M9 6c0 6-2 9-5 11M6 11c2 2 4 3 7 3M14 20l4-10 4 10M15.5 17h5"/>',2),
 flip:svg('<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M20 4v5h-5M4 20v-5h5"/>',2),
 cards:svg('<rect x="3" y="5" width="14" height="14" rx="2.5"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',2),shuf:svg('<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',2),
 srch:svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',2.2),down:svg('<path d="M12 5v14M19 12l-7 7-7-7"/>',2.4),eyeoff:svg('<path d="M3 3l18 18M10.6 6.2A9.8 9.8 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.8M6.5 7.6A16 16 0 0 0 2 12s3.6 6 10 6a9.4 9.4 0 0 0 4-.9M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',2),ok:svg('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',2.2),note:svg('<path d="M4 4h16v13H8l-4 4z"/><path d="M8 9h8M8 13h5"/>',2),lesson:svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',2),prac:svg('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',2)};
var META=[
 {en:'One Word Substitution',bn:'এক কথায় প্রকাশ',hue:152,ic:svg('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>')},
 {en:'Idioms & Phrases',bn:'বাগধারা ও বাক্যাংশ',hue:28,ic:svg('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>')},
 {en:'Synonyms',bn:'সমার্থক শব্দ',hue:212,ic:svg('<path d="M5 9h14M5 15h14"/>')},
 {en:'Antonyms',bn:'বিপরীত শব্দ',hue:340,ic:svg('<path d="M4 8h16m-4-4 4 4-4 4M20 16H4m4-4-4 4 4 4"/>')},
 {en:'Spelling Check',bn:'বানান শুদ্ধি',hue:268,ic:svg('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>')},
 {en:'Proverbs',bn:'প্রবাদ-প্রবচন',hue:48,ic:svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>')}];
var LV=['New','Learning','Reviewing','Mastered'],IV=[0,1,2,4,8,16,32];
/* ---------- data model ---------- */
var nz=function(x){return String(x||'').toLowerCase().replace(/[^a-z]/g,'');};
function Qn(it,si,j){var ls=it.h.split('\n'),st=[],o=[];
 ls.forEach(function(l){var m=l.match(/^\(([a-d])\)\s*(.*)$/);if(m)o.push(m[2]);else if(o.length){if(l.trim())o[o.length-1]+='\n'+l;}else st.push(l);});
 var s0=st.join('\n').trim(),nm=s0.match(/^Q\.\s*(\d+)\./);
 return{n:nm?+nm[1]:j+1,st:s0.replace(/^Q\.\s*\d+\.\s*/,'').trim(),o:o,a:'abcd'.indexOf(it.a),s:it.s||'',b:it.b||'',k:si+'.'+j,pp:it.pp,pk:it.pk};}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function parseIdiom(t){var ls=t.split('\n'),r={t:ls[0].replace(/^\[\d+\]\s*/,''),en:'',bn:'',ex:[]};
 var m=(ls[1]||'').match(/English Meaning:\s*(.*?)\s*Bangla Meaning:\s*(.*)$/);if(m){r.en=m[1];r.bn=m[2];}else r.en=(ls[1]||'').trim();
 ls.slice(2).forEach(function(l){var x=l.match(/Ex\. Sentence:\s*(?:\d+\.\s*)?(.*?)\s*Bangla Meaning:\s*(?:[১-৯০]+\.\s*)?(.*)$/);r.ex.push(x?{e:x[1],b:x[2]}:{e:l.replace(/^\s*Ex\. Sentence:\s*/,'').trim(),b:''});});return r;}
/* short Bangla note for a substitution word: only the sentences of the practice explanation that are about that word */
function bnxOf(q){var b=q.b;if(!b)return '';var ans=nz(q.o[q.a]),oth=q.o.filter(function(_,k){return k!==q.a;}).map(function(x){return String(x).toLowerCase().replace(/\(.*?\)/g,'').trim();}).filter(function(x){return x.length>2;});
 var ss=b.match(/[^।]+।?/g)||[],keep=ss.filter(function(s){var l=s.toLowerCase();if(/^\s*উত্তর\s*\(/.test(s)||/^\s*(পাশের|বাকি|অন্য)/.test(s))return false;for(var i=0;i<oth.length;i++)if(l.indexOf(oth[i])>=0)return false;return true;});
 if(!keep.length)keep=ss.filter(function(s){return !/^\s*উত্তর\s*\(/.test(s);}).slice(0,1);
 return keep.slice(0,3).join(' ').replace(/\s+/g,' ').trim();}
var PR=null;try{PR=JSON.parse(document.getElementById('misc-priority').textContent);}catch(e){}
function prioAll(){if(!PR)return;
 (PR.newch||[]).forEach(function(c){var meta={en:c.en,bn:c.bn,hue:c.hue,ic:svg(c.ic)};META.push(meta);M.push({ci:M.length,meta:meta,lessons:[],sets:[],lt:0,pt:0});});
 M.forEach(function(m){var ci=m.ci,st=ci>=2&&ci!==5,L=(PR.les||{})[ci]||[],Sx=(PR.sets||{})[ci]||[],pu=(PR.pull||{})[ci]||{},pL=[],pQ=[];
  (pu.l||[]).forEach(function(id){m.lessons.forEach(function(G){var i=G.items.findIndex(function(it){return it.id===id;});if(i>=0){var it=G.items.splice(i,1)[0];it.d.pl=1;pL.push(it);}});});
  (pu.q||[]).forEach(function(k){m.sets.forEach(function(s){var i=s.qs.findIndex(function(q){return q.k===k;});if(i>=0){var q=s.qs.splice(i,1)[0];q.pl=1;pQ.push(q);m.lessons.forEach(function(G){var j=G.items.findIndex(function(it){return it.type==='q'&&it.d===q;});if(j>=0)G.items.splice(j,1);});}});});
  var grp=[],n=0;
  var all=pL.concat(L.map(function(x,i){return{id:'U'+x.type+i,type:x.type,d:x.d,ci:ci};}));
  for(var i=0;i<all.length;i+=LN){var part=all.slice(i,i+LN);grp.push({name:'Priority list '+(i/LN+1),items:part.map(function(it,j){it.no=i+j+1;return it;})});}
  var sets=[];
  if(pQ.length||Sx.length){var qs=pQ.concat([]);Sx.forEach(function(s){s.qs.forEach(function(q){qs.push(q);});});
   if(pQ.length&&!Sx.length){sets.push({name:'Priority · Q 1–'+pQ.length,qs:pQ});}
   else{sets=Sx.slice();if(pQ.length)sets[0]={name:sets[0].name,qs:pQ.concat(sets[0].qs)};}}
  sets.forEach(function(s,si){s.qs.forEach(function(q,j){if(!q.n)q.n=j+1;if(st)QI[ci+':'+q.k]={id:q.k,type:'q',d:q,no:q.n,ci:ci};else QI[ci+':q'+q.k]={id:'q'+q.k,type:'q',d:q,no:q.n,ci:ci,x:1};});});
  if(st){var sl=sets.map(function(s){return{name:'Study '+s.name,items:s.qs.map(function(q){return QI[ci+':'+q.k];})};});m.lo=grp.length;m.lessons=grp.concat(sl,m.lessons);}
  else m.lessons=grp.concat(m.lessons);
  m.sets=sets.concat(m.sets);
  m.lt=0;m.lessons.forEach(function(l){m.lt+=l.items.length;});m.pt=0;m.sets.forEach(function(s){m.pt+=s.qs.length;});});}
function init(){if(M)return;try{D=JSON.parse(DE.textContent);}catch(e){D=[];return;}
BX={};D[0].folders.forEach(function(f){if(f.kind!=='q')return;f.items.forEach(function(it){if(!it.b)return;var q=Qn(it,0,0),k=nz(q.o[q.a]);if(k&&!BX[k]){var t=bnxOf(q);if(t)BX[k]=t;}});});
M=D.map(function(ch,ci){
 var m={ci:ci,meta:META[ci],lessons:[],sets:[]};
 function chunk(items,type){for(var i=0;i<items.length;i+=LN){var part=items.slice(i,i+LN);m.lessons.push({name:'No. '+(i+1)+' – '+(i+part.length),items:part.map(function(d,j){return{id:type+(i+j),type:type,no:i+j+1,d:d,ci:ci};})});}}
 if(ci===0){chunk(ch.folders[0].items.map(function(it){var w=it.t.replace(/^\d+\.\s*/,'');return{w:w,d:it.d,x:BX[nz(w)]||it.n||'',pp:it.pp,pi:it.pi};}),'w');}
 else if(ci===1){chunk(ch.folders[0].items.map(function(it){var r=parseIdiom(it.t);r.pp=it.pp;r.pi=it.pi;return r;}),'i');
  try{var IB=JSON.parse(document.getElementById('misc-iba').textContent);if(IB.length){var hf=Math.ceil(IB.length/2);[[0,hf],[hf,IB.length]].forEach(function(r){m.lessons.splice(r[0]?1:0,0,{name:'IBA Past Year Idioms \u00B7 '+(r[0]+1)+'\u2013'+r[1],items:IB.slice(r[0],r[1]).map(function(x,j){return{id:'ib'+(r[0]+j),type:'i',no:r[0]+j+1,ci:ci,d:{t:x.t,en:x.en,bn:'',alt:x.alt,ib:1,ex:[{e:x.ex,b:''}]}};})});});}}catch(e){}}
 else if(ci===5){var P=[];ch.folders.forEach(function(f){f.items.forEach(function(it){var ls=it.t.split('\n');P.push({t:ls[0].replace(/^\[\d+\]\s*/,''),bn:(ls[1]||'').replace(/^\s*বাংলা:\s*/,''),b:it.b||''});});});
  chunk(P,'p');var R=rng(2411),qs=P.map(function(p,i){var o=[],pool=[];while(pool.length<3){var x=Math.floor(R()*P.length);if(x!==i&&pool.indexOf(x)<0&&P[x].t!==p.t)pool.push(x);}
   var pos=i%4;pool.forEach(function(x){o.push(P[x].t);});o.splice(pos,0,p.t);
   return{n:i+1,st:p.bn,pr:'Which proverb matches this meaning?',o:o,a:pos,s:'('+'abcd'[pos]+') '+p.t+'\n'+p.bn,b:p.b,k:Math.floor(i/LN)+'.'+(i%LN)};});
  for(var i=0;i<qs.length;i+=LN)m.sets.push({name:'Q '+(i+1)+'–'+Math.min(i+LN,qs.length),qs:qs.slice(i,i+LN)});m.auto=true;}
 if(ci===4&&ch.wl&&ch.wl.length){var l0=m.lessons.length;chunk(ch.wl,'w');for(var li=l0;li<m.lessons.length;li++)m.lessons[li].name="Pearson's Spelling \u00B7 "+m.lessons[li].name.replace(/^No\.\s*/,'');}
 if(ci<5){var si=0;ch.folders.forEach(function(f){if(f.kind!=='q')return;m.sets.push({name:f.name,qs:f.items.map(function(it,j){return Qn(it,si,j);})});si++;});}
 if(ci>=2&&ci<=4)m.sets.forEach(function(s){m.lessons.push({name:'Study '+s.name,items:s.qs.map(function(q){var it={id:q.k,type:'q',d:q,no:q.n,ci:ci};QI[ci+':'+q.k]=it;return it;})});});
 else m.sets.forEach(function(s){s.qs.forEach(function(q){QI[ci+':q'+q.k]={id:'q'+q.k,type:'q',d:q,no:q.n,ci:ci,x:1};});});
 m.lt=0;m.lessons.forEach(function(l){m.lt+=l.items.length;});m.pt=0;m.sets.forEach(function(s){m.pt+=s.qs.length;});
 return m;});
try{prioAll();}catch(e){}
try{ppMigrate();}catch(e){}
NQ=M.reduce(function(a,m){return a+m.lt;},0);}

/* ---------- one-time move of the old Pearson's progress into Miscellaneous ---------- */
function ppMigrate(){
 if(S.ppm)return;S.ppm=1;var raw=null;try{raw=JSON.parse(localStorage.getItem('iq.pvw.v1')||'null');}catch(e){}
 if(!raw){save();return;}
 var PD=null;try{PD=JSON.parse(document.getElementById('pvw-data').textContent);}catch(e){}
 var idm=[],qm=[];
 for(var ci=0;ci<=4;ci++){idm[ci]={};qm[ci]={};var m=M[ci];if(!m)continue;
  m.lessons.forEach(function(L){L.items.forEach(function(it){if(it.type!=='q'&&it.d&&it.d.pp&&it.d.pi!=null){var key=it.type+it.d.pi;if(!idm[ci][key])idm[ci][key]=it.id;}});});
  m.sets.forEach(function(s){s.qs.forEach(function(q){if(q.pk)String(q.pk).split(',').forEach(function(k){if(!qm[ci][k])qm[ci][k]=q;});});});}
 function qid(ci,q){return ci<=1?'q'+q.k:q.k;}
 function mapId(ci,old){
  if(ci<=1&&/^q\d+\.\d+$/.test(old)){var q=qm[ci][old.slice(1)];return q?qid(ci,q):null;}
  if(ci>=2&&/^\d+\.\d+$/.test(old)){var q2=qm[ci][old];return q2?qid(ci,q2):null;}
  return idm[ci][old]||null;}
 for(ci=0;ci<=4;ci++){if(!M[ci])continue;var K=kn(ci),R=RC(ci);
  Object.keys((raw.k||{})[ci]||{}).forEach(function(o){var n=mapId(ci,o);if(n&&!K[n])K[n]=raw.k[ci][o];});
  Object.keys((raw.r||{})[ci]||{}).forEach(function(o){var n=mapId(ci,o);if(n&&!R[n])R[n]=raw.r[ci][o];});
  var W=S.w[ci]=S.w[ci]||{},QS=S.qs[ci]=S.qs[ci]||{};
  Object.keys((raw.w||{})[ci]||{}).forEach(function(o){var q=qm[ci][o];if(q)W[q.k]=1;});
  Object.keys((raw.qs||{})[ci]||{}).forEach(function(o){var q=qm[ci][o];if(q&&!QS[q.k])QS[q.k]=raw.qs[ci][o];});
  var pf=PD&&PD[ci]?PD[ci].folders.filter(function(f){return f.kind==='q';}):[];
  Object.keys((raw.p||{})[ci]||{}).forEach(function(si){var f=pf[+si];if(!f)return;var nm="Pearson's · "+f.name,ni=-1;M[ci].sets.forEach(function(s,i){if(s.name===nm)ni=i;});if(ni<0)return;
   var o=raw.p[ci][si],n=M[ci].sets[ni].qs.length,P=S.p[ci]=S.p[ci]||{};if(!P[ni])P[ni]={b:Math.min(o.b,n),n:n,t:o.t};});}
 Object.keys(raw.bm||{}).forEach(function(k){var i=k.indexOf(':'),c=+k.slice(0,i);if(c>4)return;var n=mapId(c,k.slice(i+1));if(n&&!S.bm[c+':'+n])S.bm[c+':'+n]=raw.bm[k];});
 Object.keys(raw.d||{}).forEach(function(k){S.d[k]=Math.max(S.d[k]||0,raw.d[k]||0);});
 save();}
/* ---------- progress, memory (Leitner boxes), bookmarks, daily activity ---------- */
var kn=function(ci){return S.k[ci]=S.k[ci]||{};},RC=function(ci){return S.r[ci]=S.r[ci]||{};};
var iKnown=function(it){return !!kn(it.ci)[it.id];},bmk=function(it){return it.ci+':'+it.id;},iSaved=function(it){return !!S.bm[bmk(it)];};
function known(ci){return Object.keys(kn(ci)).length;}
function best(ci){var t=0,P=S.p[ci]||{};Object.keys(P).forEach(function(k){t+=P[k].b;});return t;}
function lpct(ci){var m=M[ci];return m.lt?Math.min(100,Math.round(known(ci)/m.lt*100)):0;}
function ppct(ci){var m=M[ci];return m.pt?Math.min(100,Math.round(best(ci)/m.pt*100)):0;}
function pct(ci){return Math.round((lpct(ci)+ppct(ci))/2);}
function mist(ci){return Object.keys(S.w[ci]||{}).length;}
function tot(f){var s=0;M.forEach(function(m,i){s+=f(i);});return s;}
function allPct(){var a=tot(function(i){return known(i)+best(i);}),b=tot(function(i){return M[i].lt+M[i].pt;});return b?Math.min(100,Math.round(a/b*100)):0;}
function level(it){var r=RC(it.ci)[it.id];if(!r)return iKnown(it)?1:0;return r.b<=2?1:r.b<=4?2:3;}
function lvCounts(ci){var c=[0,0,0,0];M[ci].lessons.forEach(function(L){L.items.forEach(function(it){c[level(it)]++;});});return c;}
function dueItems(ci){var out=[],now=Date.now();M.forEach(function(m){if(ci!=null&&m.ci!==ci)return;m.lessons.forEach(function(L){L.items.forEach(function(it){var r=RC(it.ci)[it.id];if(r&&r.d<=now)out.push(it);});});});out.sort(function(a,b){return RC(a.ci)[a.id].d-RC(b.ci)[b.id].d;});return out;}
function dkey(t){var d=new Date(t||Date.now());return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function bump(n){var k=dkey();S.d[k]=(S.d[k]||0)+(n||1);}
function streak(){var n=0,t=Date.now();if(!S.d[dkey(t)])t-=DAY;while(S.d[dkey(t)]>0){n++;t-=DAY;}return n;}
function setKnown(it,on){var K=kn(it.ci),R=RC(it.ci);if(on&&!K[it.id]){K[it.id]=1;if(!R[it.id])R[it.id]={b:2,d:Date.now()+2*DAY,n:1};bump(1);}else if(!on){delete K[it.id];delete R[it.id];}}
function grade(it,g){var R=RC(it.ci),o=R[it.id]||{b:0,n:0};
 o.b=g===0?1:g===1?Math.max(1,o.b):Math.min(5,(o.b||0)+(g===3?2:1));o.d=Date.now()+(g===0?10*60e3:IV[o.b]*DAY*(g===1?.6:1));o.n++;R[it.id]=o;
 if(g===0)delete kn(it.ci)[it.id];else if(g>=2)kn(it.ci)[it.id]=1;bump(1);save();}
function ivTxt(it,g){var o=RC(it.ci)[it.id]||{b:0},b=g===0?1:g===1?Math.max(1,o.b):Math.min(5,(o.b||0)+(g===3?2:1)),d=g===0?0:IV[b]*(g===1?.6:1);return g===0?'10 min':d<1?'1 day':d<2?'1 day':Math.round(d)+' days';}
function toggleBm(it){var k=bmk(it);if(S.bm[k])delete S.bm[k];else S.bm[k]=Date.now();save();}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
/* ---------- text of an item (search) ---------- */
function itTxt(it){var d=it.d;if(it.type==='w')return d.w+' '+d.d;if(it.type==='i')return d.t+' '+d.en+' '+d.bn;if(it.type==='p')return d.t+' '+d.bn;return d.st+' '+d.o.join(' ');}
function itTitle(it){var d=it.d;return it.type==='w'?d.w:it.type==='q'?d.st:d.t;}
/* ---------- solution parts (practice and study cards) ---------- */
function parseSol(s){s=String(s||'').replace(/^Sol\.\s*\d+\.\s*/,'');var parts=s.split(/\n\s*\n(?=▶ )/),main=parts.shift(),rows=[],mm=main.split(/\n\s*\nMeanings \(Bangla \+ English\):\n?/);main=mm[0];
 if(mm[1])mm[1].split('\n').forEach(function(l){var x=l.match(/^\s*•\s*(.+?)(\s*✓)?\s*—\s*বাংলা:\s*(.*?)\s*\|\s*English:\s*(.*)$/);if(x)rows.push({w:x[1],ok:!!x[2],bn:x[3],en:x[4]});});
 return{main:main.trim(),rel:parts,rows:rows};}
function srcLines(q){var o=[];String(q&&q.s||'').split('\n').forEach(function(l){var m=l.match(/^\s*Source:\s*(.+)$/i);if(m)o.push(m[1].trim());});return o;}
function srcNode(q){var a=srcLines(q);return a.length?h('div',{class:'mi-src'},'Source: '+a.join(' \u00b7 ')):null;}
function solNodes(q,withBn,noRows){var p=parseSol(q.s),out=[];
 if(p.main){var ls=p.main.split('\n'),first=ls.shift();ls=ls.filter(function(l){return !/^\s*Source:/i.test(l);});if(noRows&&p.rows.length)ls=[];var onlyAns=!/^\s*Sol\./.test(String(q.s||''))&&/^\([a-e]\)\s/.test(first)&&!ls.some(function(l){return l.trim();});if(!onlyAns)out.push(h('div',{class:'mi-sol'},h('b',null,first),ls.length?ls.join('\n'):null));}
 if(p.rows.length&&!noRows)out.push(h('div',{class:'mi-mt'},p.rows.map(function(r){return h('div',{class:'mi-mr'+(r.ok?' ok':'')},h('b',null,r.w,r.ok?h('i',null,'✓'):null),S.o.bn?h('span',{class:'bn'},r.bn):h('span'),h('span',{class:'en'},r.en));})));
 p.rel.forEach(function(r){var ls=r.replace(/^▶\s*/,'').split('\n'),f=ls.shift();out.push(h('div',{class:'mi-rel'},h('b',null,f),ls.join('\n').trim()));});
 if(q.b&&withBn)out.push(h('div',{class:'mi-bn'},h('span',{class:'l'},'বাংলায় বুঝে নাও'),q.b));
 return out;}
function stemNode(q,ci){var blank=!q.st;return h('p',{class:'mi-stem'+(blank?' dim':'')},blank?(ci===4?'Which one is spelt incorrectly?':'—'):q.st);}
/* ---------- state, navigation ---------- */
var root=h('div',{id:'misc-root',class:'gra-root mi-root',hidden:true,'aria-label':NAME});document.body.append(root);
var NAV=[],EXIT=false,TARGET=null,RUN=null,LAST=null,DECK=null,CV={},EXO={},BXO={},BNO={},AN={},EX={},OI={},LOGO=null,POP=false,IO=null,TMR=null;
function ico(k,w){return h('span',{html:IC[k],style:'display:inline-flex;width:'+(w||'1.1em')+';height:'+(w||'1.1em')});}
function openRoot(){if(!root.hidden)return;init();if(!M)return;root.hidden=false;document.documentElement.classList.add('gra-open');NAV=[{s:'home'}];try{history.pushState({misc:1},'');}catch(e){}draw();root.scrollTop=0;}
function closeRoot(){stopT();try{S.sum={ap:allPct(),due:dueItems(null).length};save();}catch(e){}root.hidden=true;document.documentElement.classList.remove('gra-open');NAV=[];RUN=null;DECK=null;root.replaceChildren();refreshCard();}
function rst(){CV={};EXO={};BXO={};BNO={};AN={};EX={};OI={};}
function push(sc){NAV.push(sc);rst();POP=false;try{history.pushState({misc:NAV.length},'');}catch(e){}draw();root.scrollTop=0;}
function repl(sc){NAV[NAV.length-1]=sc;rst();POP=false;draw();root.scrollTop=0;}
function back(){try{history.back();}catch(e){popOne();}}
function popOne(){NAV.pop();POP=false;if(!NAV.length){closeRoot();return;}draw();root.scrollTop=0;}
window.__miscPop=function(){if(root.hidden)return false;
 if(EXIT){EXIT=false;NAV=[];closeRoot();return true;}
 if(TARGET!=null){var tg=TARGET;TARGET=null;NAV.length=tg+1;POP=false;draw();root.scrollTop=0;return true;}
 popOne();return true;};
function exitAll(){EXIT=true;try{history.go(-NAV.length);}catch(e){EXIT=false;closeRoot();}}
function toDepth(i){return function(){var n=NAV.length-1-i;if(n<=0)return;TARGET=i;try{history.go(-n);}catch(e){TARGET=null;}};}
function logoHTML(){if(LOGO==null){var m=document.querySelector('#app .brand .mark');LOGO=m?m.innerHTML:'';}return LOGO;}
function topbar(crumbs){var cr=[];
 crumbs.forEach(function(c,i){cr.push(h('span',{class:'sep'},'/'));if(i===crumbs.length-1||!c[1])cr.push(h('span',{class:'here'},c[0]));else cr.push(h('button',{type:'button',class:i===0?'cf':null,onclick:c[1]},c[0]));});
 return h('header',{class:'top'},h('div',{class:'top-in'},
  h('div',{class:'row lg',style:'gap:6px;flex-wrap:nowrap;min-width:0'},h('button',{class:'iconbtn backbtn',type:'button','aria-label':'Go back',title:'Back',onclick:back,html:IC.left}),
   h('button',{class:'brand',type:'button',onclick:exitAll,'aria-label':'IQRA VOCAB home'},h('span',{class:'mark logo',html:logoHTML()}),h('span',{class:'bname'},'IQRA VOCAB')),h('div',{class:'crumbs'},cr)),
  h('div',{class:'tools'},h('button',{class:'iconbtn',type:'button','aria-label':'Switch light and dark theme',onclick:function(){var b=document.getElementById('themeBtn');if(b)b.click();setTimeout(function(){if(!root.hidden)draw(true);},60);},html:(document.getElementById('themeBtn')||{}).innerHTML||IC.theme}))));}
function stopT(){if(TMR){clearInterval(TMR);TMR=null;}}
function draw(keep){var sc=NAV[NAV.length-1];if(!sc)return;var y=root.scrollTop;stopT();if(IO){try{IO.disconnect();}catch(e){}IO=null;}
 var out={home:homeScreen,sub:subScreen,lesson:lessonScreen,deck:deckScreen,prac:pracScreen,result:resultScreen}[sc.s](sc);
 root.className='gra-root mi-root z'+S.o.z+(keep?' mi-quiet':'');root.replaceChildren(out.top,out.main);
 var th=(root.querySelector('header.top')||{}).offsetHeight||56;root.style.setProperty('--mi-th',th+'px');
 if(keep)root.scrollTop=y;if(out.after)out.after();}
/* ---------- small UI parts ---------- */
function ring(p,size,sw){var R=size/2-(sw||6)/2-1,C=2*Math.PI*R,c=size/2;sw=sw||6;
 return h('span',{style:'display:block;line-height:0',html:'<svg viewBox="0 0 '+size+' '+size+'" width="'+size+'" height="'+size+'" aria-hidden="true"><circle cx="'+c+'" cy="'+c+'" r="'+R+'" fill="none" stroke="color-mix(in srgb,var(--setc,var(--brand)) 22%,var(--surface-2))" stroke-width="'+sw+'"/>'+(p>0?'<circle cx="'+c+'" cy="'+c+'" r="'+R+'" fill="none" stroke="var(--setc,var(--brand))" stroke-width="'+sw+'" stroke-linecap="round" stroke-dasharray="'+(C*Math.min(p,100)/100).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 '+c+' '+c+')"/>':'')+'</svg>'});}
function meter(p,l){return h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(p),'aria-label':l||'Progress'},h('i',{style:'width:'+p+'%'}));}
function ghost(t,ar,b){return h('span',{class:'mi-gh','data-l':(ar||t==null)?'':String(t),'data-b':b?String(b):''});}
function sw(label,key,after){return h('button',{class:'mi-sw2'+(S.o[key]?' on':''),type:'button',role:'switch','aria-checked':String(!!S.o[key]),onclick:function(){S.o[key]=S.o[key]?0:1;this.classList.toggle('on',!!S.o[key]);this.setAttribute('aria-checked',String(!!S.o[key]));save();rst();(after||function(){draw(true);})();}},h('span',{class:'tk'},h('i')),h('span',null,label));}
function seg(key,opts,after){return h('div',{class:'mi-sc',role:'group'},opts.map(function(o){return h('button',{type:'button',class:S.o[key]===o[0]?'on':'','aria-pressed':String(S.o[key]===o[0]),onclick:function(){S.o[key]=o[0];save();[].forEach.call(this.parentNode.children,function(b){b.classList.toggle('on',b===this);b.setAttribute('aria-pressed',String(b===this));},this);rst();(after||function(){draw(true);})();}},o[1]);}));}
function zsz(){root.classList.remove('z0','z1','z2');root.classList.add('z'+S.o.z);}
function setBody(ctx,items,after){var k=[h('h3',null,ctx==='prac'?'Practice options':'Settings')],g=[],has=function(t){return !items||!items.length||items.some(function(it){return it.type===t;});};
 if(ctx==='list'||ctx==='deck'){if(ctx==='list')g.push(sw('Cover meanings','cv',after));
  if(has('i')||has('q'))g.push(sw('Bangla meaning','bn',after));if(has('w')||has('p')||has('q'))g.push(sw('Bangla explanation','bx',after));if(has('i'))g.push(sw('Examples','ex',after));
  if(has('q'))g.push(sw('Show answers','sa',after),sw('Show explanations','sx',after));if(ctx==='deck')g.push(sw('Reverse: meaning → word','rv',after));}
 else{g.push(sw('Bangla explanation','pb'),sw('Shuffle questions','sh'),sw('Auto-next on correct','an'));}
 k.push(h('div',{class:'mi-sg'},g));
 if(ctx==='prac')k.push(h('div',{class:'mi-sr'},h('span',null,'Time per question'),seg('tm',[[0,'Off'],[15,'15 s'],[30,'30 s'],[60,'60 s']])));
 k.push(h('div',{class:'mi-sr'},h('span',null,'Text size'),seg('z',[[0,'A−'],[1,'A'],[2,'A+']],function(){zsz();})));
 return k;}
function slim(hue,pc,title,sub,go){return h('section',{class:'card mi-slim mi-g',style:'--h:'+hue},ghost('إقرأ',1),h('span',{class:'rg'},ring(pc,46,5),h('span',{class:'num'},pc+'%')),h('div',{class:'tx'},h('b',null,title),h('small',null,sub),meter(pc)),go?h('div',{class:'go'},go):null);}
function lvbar(ci){var c=lvCounts(ci),t=c[0]+c[1]+c[2]+c[3]||1,cols=['#cbd5e1','#f59e0b','#3b82f6','#10b981'];
 return[h('div',{class:'mi-lvbar',role:'img','aria-label':LV.map(function(n,i){return n+' '+c[i];}).join(', ')},c.map(function(n,i){return h('i',{style:'width:'+(n/t*100)+'%;background:'+cols[i]});})),
  h('div',{class:'mi-lvleg'},LV.map(function(n,i){return h('span',{class:'l'+i},n+' '+c[i]);}))];}
/* ---------- sets that the lesson / deck screens can show ---------- */
function setOf(sc){var items=[],m,L;
 if(sc.v==='saved'){M.forEach(function(m){m.lessons.forEach(function(L){L.items.forEach(function(it){if(iSaved(it))items.push(it);});});});Object.keys(QI).forEach(function(k){var it=QI[k];if(it.x&&iSaved(it))items.push(it);});return{name:'Saved cards',sub:'Everything you bookmarked',items:items,hue:230,crumb:'Saved'};}
 if(sc.v==='review'){return{name:'Smart review',sub:'Cards that are due now',items:dueItems(null).slice(0,40),hue:160,crumb:'Smart review'};}
 if(sc.v==='search'){var q=String(sc.q||'').toLowerCase().trim();M.forEach(function(m){m.lessons.forEach(function(L){L.items.forEach(function(it){if(items.length<80&&itTxt(it).toLowerCase().indexOf(q)>=0)items.push(it);});});});return{name:'Search: '+sc.q,sub:items.length+' result'+(items.length===1?'':'s'),items:items,hue:200,crumb:'Search'};}
 m=M[sc.ci];if(sc.v==='all'){var all=[];m.lessons.forEach(function(L){L.items.forEach(function(it){all.push(it);});});return{name:'Quick revision',sub:m.meta.en+' · '+all.length+' items',items:all,hue:m.meta.hue,crumb:'Quick revision',m:m};}
 L=m.lessons[sc.li];return{name:L.name,sub:m.meta.en+' · Lesson '+(sc.li+1)+' of '+m.lessons.length,items:L.items,hue:m.meta.hue,crumb:'Lesson '+(sc.li+1),m:m,L:L};}
function vis(items){var f=S.o.fl;return items.filter(function(it){return f==='all'||(f==='unread'&&!iKnown(it))||(f==='read'&&iKnown(it))||(f==='saved'&&iSaved(it))||(f==='pear'&&!!(it.d&&it.d.pp));});}
function bxNote(t){return h('div',{class:'mi-note'},h('span',{class:'l'},'বাংলা ব্যাখ্যা'),t);}
/* the pieces of one item: title, meaning, extras */
function pieces(it,big){var d=it.d,T,Mn=[],X=[],bxt='';
 if(it.type==='w'){T=h('div',{class:big?'big':'lw'},d.w);Mn=[h('p',{class:'lm'},d.d)];bxt=it.ci===4?'':d.x;}
 else if(it.type==='i'){T=h('div',{class:(big?'big':'lw')+' sm'},d.t);if(d.en)Mn.push(h('p',{class:'lm'},h('span',{class:'mi-tg'},'English'),d.en));if(d.bn&&S.o.bn)Mn.push(h('p',{class:'lb bn'},d.bn));
  if(d.alt&&d.alt.length)Mn.push(h('p',{class:'lm'},h('span',{class:'mi-tg'},'Alternatives'),d.alt.join(' \u00B7 ')));
  if(S.o.ex)d.ex.forEach(function(x){if(d.ib&&x.e.length>130){var bx=h('div',{class:'lx lx-ib'},h('span',{class:'lx-t'},x.e)),bt=h('button',{type:'button',class:'lx-more','aria-expanded':'false'},'See more');bt.addEventListener('click',function(ev){ev.stopPropagation();var o=bx.classList.toggle('open');bt.textContent=o?'See less':'See more';bt.setAttribute('aria-expanded',String(o));});bx.append(bt);X.push(bx);}else X.push(h('div',{class:'lx'},x.e,x.b&&S.o.bn?h('span',{class:'bn'},x.b):null));});}
 else{T=h('div',{class:(big?'big':'lw')+' sm'},d.t);Mn=[h('p',{class:'lb bn'},d.bn)];bxt=d.b;}
 return{T:T,Mn:Mn,X:X,bxt:bxt};}
/* ---------- lesson card (list view) ---------- */
function toPractice(sc){var m=M[sc.ci];var sl_=sc.li-(m.lo||0);if(sc.ci>=2&&sc.ci!==5&&sl_>=0&&sl_<m.sets.length){startRun(sc.ci,sl_,'set',true);return;}var pv=NAV[NAV.length-2];if(pv&&pv.s==='sub')pv.tab='p';back();}
function toRead(r){if(r.ci>=2&&r.ci!==5){repl({s:'lesson',ci:r.ci,li:r.si+(M[r.ci].lo||0)});return;}var pv=NAV[NAV.length-2];if(pv&&pv.s==='sub')pv.tab='l';back();}
function modePill(on,fnRead,fnPrac){return h('div',{class:'mi-pill',role:'tablist'},h('button',{type:'button',role:'tab','aria-selected':String(on==='read'),class:on==='read'?'on':'',onclick:fnRead},'Read'),h('button',{type:'button',role:'tab','aria-selected':String(on==='prac'),class:on==='prac'?'on':'',onclick:fnPrac},'Practice'));}
function fabGo(){var cs=[].slice.call(root.querySelectorAll('.mi-lc')),th=(parseFloat(getComputedStyle(root).getPropertyValue('--mi-th'))||56)+60,nx=null;
 for(var i=0;i<cs.length;i++){if(cs[i].getBoundingClientRect().top>th+24&&!cs[i].classList.contains('ok')){nx=cs[i];break;}}
 try{if(nx)root.scrollTo({top:root.scrollTop+nx.getBoundingClientRect().top-th,behavior:'smooth'});else root.scrollBy({top:window.innerHeight*.8,behavior:'smooth'});}catch(e){}}
/* meaning of one option, shown behind the small i button (same panel as the app's other quiz screens) */
function optMeans(q){if(q._m)return q._m;var m={};parseSol(q.s).rows.forEach(function(r){m[nz(r.w)]={w:r.w,bn:r.bn,en:r.en};});q._m=m;return m;}
function infoBtn(open,L){return h('button',{type:'button',class:'gra-i'+(open?' on':''),'aria-pressed':String(!!open),'aria-label':'Meaning of option '+L,title:'Meaning',onclick:function(e){e.stopPropagation();var w=this.closest('.mi-ow'),o=!w.classList.contains('open');w.classList.toggle('open',o);this.classList.toggle('on',o);this.setAttribute('aria-pressed',String(o));var ic=w.querySelector('.gra-ic');ic.setAttribute('aria-hidden',String(!o));if(o)ic.removeAttribute('inert');else ic.setAttribute('inert','');OI[w.getAttribute('data-oi')]=o;},onkeydown:function(e){e.stopPropagation();}},'i');}
function infoCard(m,open,L){return h('div',{class:'gra-ic','aria-hidden':String(!open),inert:open?null:true},h('div',{class:'gra-icw'},h('div',{class:'gra-icard'},h('span',{class:'gra-icl'},'Meaning · Option '+L),h('div',{class:'gra-icc'},h('small',null,m.w),(S.o.bn&&m.bn)?h('span',{class:'gra-bnchip'},m.bn):null,m.en?h('span',{class:'mi-en'},m.en):null))));}
function ov(map,k,g){return map[k]!==undefined?map[k]:!!g;}
function optRow(q,j,key,st,onPick){var m=optMeans(q)[nz(q.o[j])],oi=key+':'+j,open=!!OI[oi],L='ABCDE'[j],dis=!!st;
 return h('div',{class:'gra-ow mi-ow'+(open?' open':''),'data-oi':oi},
  h('div',{class:'copt mi-o'+(st?' '+st:''),role:'radio','aria-checked':String(st==='ok'||st==='no'),'aria-disabled':String(dis),tabindex:dis?-1:0,onclick:function(){if(!dis)onPick(j);},onkeydown:function(e){if(e.target===this&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(!dis)onPick(j);}}},
   h('span',{class:'k',html:st==='ok'?IC.check:st==='no'?IC.x:L}),h('span',{class:'t'},q.o[j]),m?infoBtn(open,L):null),m?infoCard(m,open,L):null);}
/* ---------- one lesson card: compact and readable, updates in place ---------- */
var LS=null,SH={},SQ='',TOAST=null;
function say(msg,undo){if(!TOAST)return;clearTimeout(TOAST._t);TOAST.replaceChildren(msg);if(undo){var u=h('button',{type:'button',onclick:function(){undo();TOAST.hidden=true;}},'Undo');TOAST.append(u);}TOAST.hidden=false;TOAST._t=setTimeout(function(){TOAST.hidden=true;},4500);}
function ordered(items){var a=items.slice(),o=S.o.od;
 if(o==='az')a.sort(function(x,y){return itTitle(x).toLowerCase().localeCompare(itTitle(y).toLowerCase());});
 else if(o==='unread')a.sort(function(x,y){return (iKnown(x)?1:0)-(iKnown(y)?1:0);});
 else if(o==='shuffle')a.sort(function(x,y){var kx=bmk(x),ky=bmk(y);if(SH[kx]==null)SH[kx]=Math.random();if(SH[ky]==null)SH[ky]=Math.random();return SH[kx]-SH[ky];});
 return a;}
function ck(on,fn){return h('button',{class:'mi-ck'+(on?' on':''),type:'button',role:'checkbox','aria-checked':String(on),'aria-label':'Mark as read',title:'Mark as read',onclick:function(e){e.stopPropagation();fn();},html:IC.check});}
function bk(sv,fn){return h('button',{class:'mi-bk'+(sv?' on':''),type:'button','aria-pressed':String(sv),'aria-label':sv?'Remove bookmark':'Bookmark',title:'Bookmark',onclick:function(e){e.stopPropagation();fn();},html:'<i class="gra-bk"></i>'});}
function cp(label,on,fn,aria){return h('button',{class:'mi-cp'+(on?' on':''),type:'button','aria-pressed':String(!!on),'aria-label':aria||label,onclick:function(e){e.stopPropagation();fn();}},label);}
function lcard(it){var hue=M[it.ci].meta.hue,k=bmk(it),ty=it.type,on=iKnown(it),sv=iSaved(it),lv=level(it),el;
 var p=ty==='q'?null:pieces(it),bxt=p?p.bxt:'',qs=ty==='q'?(S.qs[it.ci]||{})[it.d.k]:null;
 var covered=ty!=='q'&&ov(CV,k,S.o.cv),showA=ov(AN,k,S.o.sa),showX=ov(EX,k,S.o.sx),showB=ov(BXO,k,S.o.bx),showE=ov(EXO,k,S.o.ex),showN=ov(BNO,k,S.o.bn);
 function redo(){var n=lcard(it);n.classList.add('mi-nr');if(LS&&LS.ok(it))el.replaceWith(n);else el.remove();if(LS)LS.upd();}
 function C(label,onv,fn,aria){return cp(label,onv,function(){fn();save();redo();},aria);}
 var cps=[],body,head;
 var tags=h('span',{class:'mi-no'},(ty==='q'?'Q.':'No. ')+it.no+' · '+LV[lv]);
 if(ty==='q'){var q=it.d,mm=optMeans(q);
  head=h('div',{class:'mi-h1'},h('div',{class:'mi-title'},tags,qs?h('span',{class:'mi-no',title:'Your practice record'},'  ✓'+qs.r+' ✗'+qs.w):null),bk(sv,function(){toggleBm(it);save();redo();}),ck(on,function(){setKnown(it,!on);save();redo();}));
  body=[stemNode(q,it.ci),h('div',{class:'mi-opts',style:'gap:4px'},q.o.map(function(o,j){var m=mm[nz(o)],oi=k+':'+j,open=!!OI[oi],L='ABCDE'[j];
   return h('div',{class:'gra-ow mi-ow'+(open?' open':''),'data-oi':oi},h('div',{class:'mi-so'+(showA&&j===q.a?' ok':'')},h('i',null,L),h('span',null,o),m?infoBtn(open,L):null),m?infoCard(m,open,L):null);})),
   showX?h('div',{class:'mi-ans'},solNodes(q,S.o.bx,true)):null];
  cps=[C('Answer',showA,function(){AN[k]=!showA;}),C('Explain',showX,function(){EX[k]=!showX;},'Explanation')];}
 else{
  head=h('div',{class:'mi-h1'},h('div',{class:'mi-title'},p.T,tags),bk(sv,function(){toggleBm(it);save();redo();}),ck(on,function(){setKnown(it,!on);save();redo();}));
  var Mn=p.Mn;if(ty==='i'&&!showN)Mn=Mn.filter(function(n){return !n.classList.contains('lb');});
  body=[h('div',{class:'mi-cv'},Mn,(bxt&&showB)?bxNote(bxt):null),showE?p.X.filter(function(n){return showN||true;}):null];
  cps=[C(covered?'Show':'Cover',covered,function(){CV[k]=!covered;},'Cover or show the meaning')];
  if(ty==='i'){if(it.d.bn)cps.push(C('Bangla',showN,function(){BNO[k]=!showN;}));if(it.d.ex.length)cps.push(C('Examples',showE,function(){EXO[k]=!showE;}));}
  if(bxt)cps.push(C(ty==='p'?'ব্যাখ্যা':'বাংলা',showB,function(){BXO[k]=!showB;},'Bangla explanation'));}
 el=h('article',{class:'lcard mi-lc mi-g'+(ty==='q'?' mi-lq':'')+(on?' ok':'')+(covered?' cvd':''),style:'--h:'+hue,'data-k':k,onclick:function(ev){if(covered){CV[k]=false;save();redo();}else if(ty!=='q'&&ev&&ev.target&&ev.target.closest&&ev.target.closest('.mi-cv')&&(function(){try{return localStorage.getItem('iq.tapblur')==='1';}catch(x){return false;}})()){CV[k]=true;save();redo();}}},
  ghost(ty==='q'?String(it.no):((itTitle(it).match(/[A-Za-z]/)||['•'])[0]),0,ty==='q'?'':[].concat(Array.from(String((ty==='w'?it.d.x:ty==='i'?it.d.bn:it.d.bn)||'').trim()))[0]),head,body,ty==='q'?srcNode(it.d):null,h('div',{class:'mi-cr'},cps));
 if(it.d&&it.d.pp){el.classList.add('mi-pp');el.append(h('span',{class:'iq-pp'},"Pearson's"));}
 if(it.d&&it.d.pl){el.classList.add('mi-pri');el.append(h('span',{class:'iq-pl iq-pl-top'},'Priority labelled'));}
 return el;}
/* ---------- lesson list, Quick revision (whole folder) and saved / search lists ---------- */
function lessonScreen(sc){var st=setOf(sc),base=st.items,m=st.m,real=sc.ci!=null&&!sc.v,items=[],pos=0;SH={};SQ='';
 var listEl=h('div',{class:'lcards'}),sent=h('div',{class:'mi-sent'}),empty=h('div',{class:'mi-empty'}),chips={},tx=h('span',{class:'tx'}),fill_=h('i');
 var has=function(t){return !base.length||base.some(function(it){return it.type===t;});},hasWP=has('w')||has('p'),hasQ=has('q'),hasI=has('i');
 function okOne(it){return vis([it]).length>0&&(!SQ||itTxt(it).toLowerCase().indexOf(SQ)>=0);}
 function stats(){var r=base.filter(iKnown).length,s=base.filter(iSaved).length,n=base.length;tx.textContent=r+' / '+n+' read';fill_.style.width=(n?Math.round(r/n*100):0)+'%';
  chips.all.textContent='All '+n;chips.unread.textContent='Unread '+(n-r);chips.read.textContent='Read '+r;chips.saved.textContent='Saved '+s;var pc=base.filter(function(x){return x.d&&x.d.pp;}).length;chips.pear.textContent="Pearson's "+pc;chips.pear.hidden=!pc;
  Object.keys(chips).forEach(function(k){chips[k].classList.toggle('on',S.o.fl===k);chips[k].setAttribute('aria-pressed',String(S.o.fl===k));});}
 function more(){var end=Math.min(pos+(IO?30:items.length),items.length);for(;pos<end;pos++)listEl.insertBefore(lcard(items[pos]),sent);sent.hidden=pos>=items.length;if(IO){IO.unobserve(sent);IO.observe(sent);}}
 function fill(){if(S.o.fl==='pear'&&!base.some(function(x){return x.d&&x.d.pp;}))S.o.fl='all';items=ordered(base.filter(okOne));listEl.replaceChildren();pos=0;stats();if(!items.length){empty.textContent=base.length?'No cards match. Try another filter or search.':'Nothing here yet.';listEl.append(empty);return;}listEl.append(sent);more();}
 LS={ok:okOne,upd:stats};
 try{IO=new IntersectionObserver(function(es){if(es[0].isIntersecting&&pos<items.length)more();},{root:root,rootMargin:'900px'});IO.observe(sent);}catch(e){IO=null;}
 [['all','All'],['unread','Unread'],['read','Read'],['saved','Saved'],['pear',"Pearson's"]].forEach(function(c){chips[c[0]]=h('button',{type:'button',class:'mi-chip2',onclick:function(){S.o.fl=c[0];save();fill();}},c[1]);});
 /* top card: same facilities and look as the Quick revision screen */
 var specs=[];
 if(hasWP||hasI)specs.push({l:'Cover the meanings (tap a card to reveal)',get:function(){return !!S.o.cv;},set:function(v){S.o.cv=v?1:0;}});
 if(hasWP||hasI)specs.push({l:'Tap a meaning to blur it',get:function(){try{return localStorage.getItem('iq.tapblur')==='1';}catch(x){return false;}},set:function(v){try{localStorage.setItem('iq.tapblur',v?'1':'0');}catch(x){}}});
 if(hasI)specs.push({l:'Show examples',get:function(){return !!S.o.ex;},set:function(v){S.o.ex=v?1:0;}});
 if(hasI||hasQ)specs.push({l:'Show Bangla',get:function(){return !!S.o.bn;},set:function(v){S.o.bn=v?1:0;}});
 if(hasQ)specs.push({l:'Show answers',get:function(){return !!S.o.sa;},set:function(v){S.o.sa=v?1:0;}});
 if(hasWP||hasQ)specs.push({l:'Show explanations',get:function(){return (hasWP?!!S.o.bx:true)&&(hasQ?!!S.o.sx:true);},set:function(v){if(hasWP)S.o.bx=v?1:0;if(hasQ)S.o.sx=v?1:0;}});
 var si=h('input',{type:'search',class:'tc-sr',placeholder:'Search this list…','aria-label':'Search',autocomplete:'off'}),tm;
 si.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){SQ=si.value.trim().toLowerCase();fill();},180);});
 var od=h('select',{class:'tc-sel','aria-label':'Order'},[['set','In order'],['az','A – Z'],['unread','Unread first'],['shuffle','Shuffle']].map(function(o){return h('option',{value:o[0],selected:S.o.od===o[0]?true:null},o[1]);}));
 od.addEventListener('change',function(){S.o.od=od.value;SH={};save();fill();});
 function markVis(on){var ch=[];items.forEach(function(it){if(iKnown(it)!==on){setKnown(it,on);ch.push(it);}});if(!ch.length){say(on?'Everything shown is already read':'Nothing to unmark');return;}save();fill();say(ch.length+(on?' marked as read':' unmarked'),function(){ch.forEach(function(it){setKnown(it,!on);});save();fill();});}
 var qs_=h('div',{class:'tc-s'});
 specs.forEach(function(sp){var i=h('input',{type:'checkbox',checked:sp.get()?true:null,onchange:function(){sp.set(i.checked);save();rst();fill();}});qs_.append(h('label',null,i,sp.l));});
 qs_.append(h('label',{class:'tc-o'},'Order',od),h('div',{class:'tc-o'},h('span',null,'Text size'),seg('z',[[0,'A−'],[1,'A'],[2,'A+']],function(){zsz();})),h('button',{class:'tc-lnk',type:'button',onclick:function(){markVis(false);}},'Unmark visible'));
 var gb=h('button',{class:'tc-b tc-g',type:'button','aria-expanded':'false',onclick:function(){var o=qs_.classList.toggle('on');gb.classList.toggle('on',o);gb.setAttribute('aria-expanded',String(o));}},'Settings');
 var cb=h('button',{class:'tc-b tc-x',type:'button',onclick:function(){back();}},'Close');
 var ob=h('button',{class:'tc-b tc-i',type:'button','aria-label':'Study one by one',title:'One by one',onclick:function(){openDeck(items.length?items:base,st);},html:IC.cards});
 var pb=(real||sc.v==='all')?h('button',{class:'tc-pr',type:'button',onclick:function(){if(real)toPractice(sc);else startRun(sc.ci,null,'mix');}},'\uD83C\uDFAF Practise'):null;
 var mk=h('button',{class:'tc-mk',type:'button',title:'Mark visible as read','aria-label':'Mark visible as read',onclick:function(){markVis(true);}},'\u2713 Mark read');
 var tc=h('div',{class:'mi-tc'},h('div',{class:'tc-h'},h('div',{class:'tc-t'},h('h2',null,st.name),h('small',null,st.sub)),ob,gb,cb),
  h('div',{class:'tc-r2'},si,pb),h('div',{class:'tc-r3'},h('div',{class:'tc-ch'},[chips.all,chips.unread,chips.read,chips.saved,chips.pear]),mk),
  h('div',{class:'tc-p'},tx,h('div',{class:'meter','aria-hidden':'true'},fill_)),qs_);
 listEl.addEventListener('pointerdown',function(){qs_.classList.remove('on');gb.classList.remove('on');gb.setAttribute('aria-expanded','false');});
 fill();
 TOAST=h('div',{class:'mi-toast',hidden:true,role:'status'});
 var isQ=base.length&&base[0].type==='q'&&m&&!m.auto,nav=real?h('div',{class:'mi-nx',style:'margin-top:18px'},
  h('button',{class:'mi-big-b alt',type:'button',disabled:sc.li<1,onclick:function(){repl({s:'lesson',ci:sc.ci,li:sc.li-1});}},'‹ Previous'),
  isQ?h('button',{class:'mi-big-b',type:'button',onclick:function(){startRun(sc.ci,sc.li,'set',true);}},ico('prac'),'Practise this set'):null,
  h('button',{class:'mi-big-b'+(isQ?' alt':''),type:'button',disabled:sc.li>=m.lessons.length-1,onclick:function(){repl({s:'lesson',ci:sc.ci,li:sc.li+1});}},'Next ›')):null;
 var crumbs=m?[[NAME,toDepth(0)],[m.meta.en,toDepth(1)],[st.crumb]]:[[NAME,toDepth(0)],[st.crumb]];
 return{top:topbar(crumbs),main:h('main',{class:'wrap mi-wrap'},tc,listEl,nav,TOAST,base.length>2?h('button',{class:'mi-fab',type:'button','aria-label':'Jump to the next unread card',onclick:fabGo,html:IC.down}):null)};}
/* ---------- shared: lock the options of an answered question, in place ---------- */
function openInfo(w){if(w.classList.contains('open'))return;var b=w.querySelector('.gra-i');if(!b)return;w.classList.add('open');b.classList.add('on');b.setAttribute('aria-pressed','true');var ic=w.querySelector('.gra-ic');ic.setAttribute('aria-hidden','false');ic.removeAttribute('inert');OI[w.getAttribute('data-oi')]=true;}
function lockOpts(scope,q,k){[].forEach.call(scope.querySelectorAll('.mi-ow'),function(w,j){var c=w.querySelector('.copt');if(!c)return;var st=j===q.a?'ok':(j===k?'no':'dim');c.classList.remove('ok','no','dim');c.classList.add(st);c.setAttribute('aria-disabled','true');c.setAttribute('tabindex','-1');c.setAttribute('aria-checked',String(j===k));var kk=c.querySelector('.k');if(st==='ok')kk.innerHTML=IC.check;else if(st==='no')kk.innerHTML=IC.x;if(j===q.a||j===k)openInfo(w);});}
/* ---------- one by one (flash deck): flips, swipes and moves on without re-rendering the page ---------- */
var DV=null;
function openDeck(items,st){DECK={items:items.slice(),pos:0,flip:false,pk:null,hue:st.hue,name:st.name,sub:st.sub,res:[0,0,0,0],total:items.length};push({s:'deck'});try{window.IQG&&IQG.card();}catch(e){}}
function deckGrade(g){var d=DECK;if(!d||!d.flip||!DV||DV.busy)return;var it=d.items[d.pos];grade(it,g);d.res[g]++;if(g===0)d.items.splice(Math.min(d.pos+4,d.items.length),0,it);d.pos++;d.flip=false;d.pk=null;
 if(d.pos>=d.items.length){draw();root.scrollTop=0;return;}DV.busy=true;DV.card.classList.add('out');setTimeout(function(){DV.busy=false;DV.paint(1);},170);}
function deckGo(n){var d=DECK;if(!d||!DV||DV.busy)return;var p=d.pos+n;if(p<0||p>=d.items.length)return;d.pos=p;d.flip=false;d.pk=null;DV.paint(n>0?1:-1);}
function deckFlip(){if(DV&&DV.flip)DV.flip();}
function deckScreen(){var d=DECK;if(!d){setTimeout(back,0);return{top:topbar([[NAME]]),main:h('main',{class:'wrap'})};}
 var n=d.items.length,done=d.pos>=n,crumbs=[[NAME,toDepth(0)],[d.name]];
 if(done){var ok=d.res[2]+d.res[3];return{top:topbar(crumbs),main:h('main',{class:'wrap'},h('section',{class:'card mi-res mi-g',style:'--h:'+d.hue},ghost(),h('div',{class:'mi-stars'},[0,1,2].map(function(i){return h('span',{class:ok/Math.max(1,d.total)>[.3,.6,.85][i]?'on':''},'★');})),
  h('h2',null,'Deck complete'),h('p',null,'Again '+d.res[0]+' · Hard '+d.res[1]+' · Good '+d.res[2]+' · Easy '+d.res[3]),h('p',{class:'bn'},'যেগুলো “Again” দিয়েছ সেগুলো আজই আবার আসবে, বাকিগুলো সময়মতো রিভিউতে ফিরবে।'),
  h('div',{class:'mi-rrow'},h('button',{class:'mi-big-b',type:'button',onclick:function(){DECK.items=shuffle(DECK.items.slice());DECK.pos=0;DECK.res=[0,0,0,0];DECK.total=DECK.items.length;draw();}},ico('shuf'),'Go again (shuffled)'),h('button',{class:'mi-big-b alt',type:'button',onclick:back},'Back'))))};}
 var pop=h('div',{class:'mi-sp',hidden:!POP},setBody('deck',d.items));
 var gear=h('button',{class:'mi-ib'+(POP?' on':''),type:'button','aria-label':'Settings','aria-expanded':String(POP),onclick:function(){POP=!POP;pop.hidden=!POP;gear.classList.toggle('on',POP);gear.setAttribute('aria-expanded',String(POP));},html:IC.gear});
 var tx=h('span',{class:'tx'}),fillE=h('i'),stage=h('div',{class:'mi-stage'}),ctl=h('div',{class:'mi-dctl'});
 DV={busy:false};
 function head(){var it=d.items[d.pos];tx.textContent='Card '+(d.pos+1)+' / '+d.items.length+' · '+LV[level(it)];fillE.style.width=Math.min(100,Math.round(d.pos/Math.max(1,d.total)*100))+'%';}
 function paint(dir){var it=d.items[d.pos],hue=M[it.ci].meta.hue,ty=it.type,k=bmk(it),ltr=ty==='q'?String(it.no):((itTitle(it).match(/[A-Za-z]/)||['•'])[0]),front,backN=[],bxt='',cardEl,grd;
  var bn=ty==='q'?'':[].concat(Array.from(String((ty==='w'?it.d.x:it.d.bn)||'').trim()))[0];
  function applyFlip(){cardEl.classList.toggle('flipped',!!d.flip);ctl.classList.toggle('flipped',!!d.flip);}
  if(ty==='q'){var q=it.d;front=[h('span',{class:'pill brand',style:'align-self:flex-start'},'Q.'+q.n),stemNode(q,it.ci),h('div',{class:'mi-opts'},q.o.map(function(o,j){return optRow(q,j,k,'',function(jj){if(d.pk!=null)return;d.pk=jj;d.flip=true;lockOpts(cardEl,q,jj);sug(jj===q.a?2:0);applyFlip();});}))];
   backN=S.o.sx?solNodes(q,S.o.bx,true):[];var sn=srcNode(q);if(sn)backN=backN.concat([sn]);}
  else{var p=pieces(it,true),rv=S.o.rv;bxt=p.bxt;front=rv?p.Mn:[p.T];backN=rv?[p.T].concat(p.X):p.Mn.concat(p.X);if(bxt&&S.o.bx)backN.push(bxNote(bxt));}
  function sug(g){[].forEach.call(grd.children,function(b,i){b.classList.toggle('sug',i===g);});}
  cardEl=h('article',{class:'card mi-fc mi-g'+(d.flip?' flipped':''),style:'--h:'+hue,onclick:function(){if(ty!=='q')d.flip=!d.flip,applyFlip();}},ghost(ltr,0,bn),
   h('div',{class:'side'},front,h('div',{class:'mi-bkw'},h('div',{class:'mi-bki'},h('hr',{class:'mi-hr'}),backN)),ty==='q'?null:h('span',{class:'tap'},'Tap to flip')));
  grd=h('div',{class:'mi-grd'},[['Again',0],['Hard',1],['Good',2],['Easy',3]].map(function(g,gi){return h('button',{type:'button',class:'g'+gi,onclick:function(){deckGrade(g[1]);}},g[0],h('small',null,ivTxt(it,g[1])));}));
  var showB=h('div',{class:'mi-showb'},h('button',{class:'mi-big-b',type:'button',onclick:function(){if(ty==='q'&&d.pk==null)lockOpts(cardEl,it.d,-2);d.flip=true;applyFlip();}},ico('flip'),'Show answer'));
  var bkb=bk(iSaved(it),function(){toggleBm(it);save();var on=iSaved(it);bkb.classList.toggle('on',on);bkb.setAttribute('aria-pressed',String(on));bkb.setAttribute('aria-label',on?'Remove bookmark':'Bookmark');});
  var prev=h('button',{class:'mi-ib',type:'button','aria-label':'Previous card',disabled:d.pos<1,onclick:function(){deckGo(-1);},html:IC.left}),nxt=h('button',{class:'mi-ib',type:'button','aria-label':'Next card',disabled:d.pos>=d.items.length-1,onclick:function(){deckGo(1);},html:IC.right});
  var rvB=ty!=='q'?h('button',{class:'mi-cp'+(S.o.rv?' on':''),type:'button','aria-pressed':String(!!S.o.rv),onclick:function(){S.o.rv=S.o.rv?0:1;save();d.flip=false;paint(0);}},S.o.rv?'Meaning first':'Word first'):null;
  var tools=h('div',{class:'mi-nvr'},prev,h('div',{class:'mi-acr'},bkb,rvB),nxt);
  if(d.flip&&ty==='q'&&d.pk==null)lockOpts(cardEl,it.d,-2);
  if(ty==='q'&&d.pk!=null){lockOpts(cardEl,it.d,d.pk);sug(d.pk===it.d.a?2:0);}
  stage.replaceChildren(cardEl);ctl.replaceChildren(grd,showB,tools);ctl.classList.toggle('flipped',!!d.flip);
  cardEl.classList.add(dir>0?'in-r':dir<0?'in-l':'in-0');DV.card=cardEl;DV.flip=function(){if(ty==='q'&&d.pk==null&&!d.flip)lockOpts(cardEl,it.d,-2);d.flip=!d.flip;applyFlip();};head();}
 DV.paint=paint;paint(0);
 /* swipe: the card follows the finger, then flies off or springs back */
 var sx=0,sy=0,dx=0,drag=false,lock=false,moved=false,cur=null;
 stage.addEventListener('pointerdown',function(e){if(DV.busy||e.target.closest('button,.gra-i,.copt,select,input,a'))return;cur=stage.firstChild;if(!cur)return;sx=e.clientX;sy=e.clientY;dx=0;drag=true;lock=false;moved=false;});
 stage.addEventListener('pointermove',function(e){if(!drag||!cur)return;var x=e.clientX-sx,y=e.clientY-sy;
  if(!lock){if(Math.abs(y)>Math.abs(x)&&Math.abs(y)>10){drag=false;return;}if(Math.abs(x)>10){lock=true;try{stage.setPointerCapture(e.pointerId);}catch(_){}cur.classList.remove('in-r','in-l','in-0');cur.style.transition='none';}}
  if(lock){dx=x;moved=true;cur.style.transform='translate3d('+dx+'px,0,0) rotate('+(dx/70).toFixed(2)+'deg)';cur.style.opacity=String(1-Math.min(.55,Math.abs(dx)/520));}});
 function end(){if(!drag&&!lock)return;var wasLock=lock;drag=false;lock=false;if(!wasLock||!cur)return;var can=dx<0?d.pos<d.items.length-1:d.pos>0,c=cur;
  if(Math.abs(dx)>80&&can){var dr=dx<0?1:-1;DV.busy=true;c.style.transition='transform .2s ease-in,opacity .2s ease-in';c.style.transform='translate3d('+(dx<0?-115:115)+'%,0,0) rotate('+(dx<0?-8:8)+'deg)';c.style.opacity='0';setTimeout(function(){DV.busy=false;deckGo(dr);},190);}
  else{c.style.transition='transform .32s cubic-bezier(.2,1.25,.4,1),opacity .2s';c.style.transform='';c.style.opacity='';}}
 stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
 stage.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault();moved=false;}},true);
 return{top:topbar(crumbs),main:h('main',{class:'wrap'},h('div',{class:'mi-hd'},h('div',{class:'mi-tb'},h('span',{class:'tt'},d.name),h('div',{class:'pg'},tx,h('div',{class:'meter','aria-hidden':'true'},fillE)),gear),pop),stage,ctl,h('p',{class:'mi-hint',style:'text-align:center'},'Swipe, or use ← → · Space to flip · 1–4 to rate'))};}
/* ---------- navigation helpers for steps ---------- */
function firstOpenLesson(ci){var L=M[ci].lessons;for(var i=0;i<L.length;i++)if(L[i].items.some(function(it){return !iKnown(it);}))return i;return -1;}
function firstOpenSet(ci){var P=S.p[ci]||{},s=M[ci].sets;for(var i=0;i<s.length;i++)if(!P[i])return i;for(i=0;i<s.length;i++)if(P[i].b<P[i].n*.8)return i;return -1;}
function goNext(ci){var li=firstOpenLesson(ci);if(li>=0)return function(){push({s:'sub',ci:ci,tab:'l'});push({s:'lesson',ci:ci,li:li});};
 var si=firstOpenSet(ci);if(si>=0)return function(){push({s:'sub',ci:ci,tab:'p'});startRun(ci,si,'set');};return null;}
function qItem(ci,q){return QI[ci+':'+((ci>=2&&ci<=4)?q.k:'q'+q.k)];}
function reviewDeck(ci){var due=dueItems(ci).slice(0,40);if(!due.length)return;var m=ci!=null?M[ci]:null;openDeck(due,{hue:m?m.meta.hue:160,name:'Smart review',sub:'Due cards'});}
function unreadDeck(ci){var out=[];M[ci].lessons.forEach(function(L){L.items.forEach(function(it){if(out.length<20&&!iKnown(it))out.push(it);});});if(out.length)openDeck(out,{hue:M[ci].meta.hue,name:'Next '+out.length+' unread',sub:M[ci].meta.en});}
/* ---------- HOME: one small card on top, then compact folder tiles ---------- */
function homeScreen(){var ap=allPct(),today=S.d[dkey()]||0,goal=S.o.goal,gp=Math.min(100,Math.round(today/goal*100)),st=streak(),due=dueItems(null).length,nx=null,nci=-1,saved=Object.keys(S.bm).length;
 for(var i=0;i<M.length;i++){if(pct(i)<100&&goNext(i)){nx=goNext(i);nci=i;break;}}
 var days=[];for(var j=6;j>=0;j--)days.push(Date.now()-j*DAY);var mx=Math.max(goal,Math.max.apply(null,days.map(function(t){return S.d[dkey(t)]||0;})));
 var inp=h('input',{type:'search',placeholder:'Search words, idioms, proverbs…','aria-label':'Search Miscellaneous',enterkeyhint:'search'});
 function go(){var v=inp.value.trim();if(v.length>1)push({s:'lesson',v:'search',q:v});}
 inp.addEventListener('keydown',function(e){if(e.key==='Enter')go();});
 var dash=h('section',{class:'card mi-dash mi-g',style:'--h:230;--setc:var(--brand)'},ghost(),
  h('div',{class:'mi-dtop'},h('span',{class:'rg'},ring(gp,46,5),h('span',{class:'num'},gp+'%')),
   h('div',{class:'tx'},h('b',null,today+' / '+goal+' today'),h('span',null,(st?'🔥 '+st+'-day streak':'No streak yet')+' · '+ap+'% done'),
    h('div',{class:'mi-wk',role:'img','aria-label':'Last 7 days'},days.map(function(t,i){var v=S.d[dkey(t)]||0;return h('i',{class:(v>=goal?'on':v>0?'some':'')+(i===6?' t':''),style:'height:'+Math.max(18,v/mx*100)+'%',title:v+' items'});}))),
   nx?h('button',{class:'mi-big-b mi-go',type:'button',onclick:nx,title:M[nci].meta.en},ap>0?'Continue':'Start',h('span',{html:IC.right,style:'display:inline-flex;width:15px;height:15px'})):null),
  h('div',{class:'mi-dq'},
   h('button',{class:'mi-qc',type:'button',disabled:!due,onclick:function(){reviewDeck(null);}},h('span',{html:IC.bolt,style:'display:inline-flex;width:14px;height:14px'}),'Review'+(due?' '+due:'')),
   h('button',{class:'mi-qc',type:'button',onclick:function(){push({s:'lesson',v:'saved'});}},h('i',{class:'gra-bk'}),'Saved'+(saved?' '+saved:'')),
   h('div',{class:'mi-find'},inp,h('button',{class:'mi-fb2',type:'button','aria-label':'Search',onclick:go,html:IC.srch}))));
 var tiles=h('div',{class:'sets mi-subs'},M.map(function(m,ci){var mt=m.meta,p=pct(ci),d=dueItems(ci).length;
  return h('button',{class:'tile gra-tile mi-sub mi-st mi-g',type:'button',style:'--h:'+mt.hue,'aria-label':mt.en+', '+p+'% complete',onclick:function(){push({s:'sub',ci:ci,tab:known(ci)<m.lt?'l':'p'});}},ghost(mt.en[0]),
   h('span',{class:'ringbox'},ring(p,52,5),h('span',{class:'num'},p+'%')),
   h('b',{class:'nm'},mt.en),h('span',{class:'bn'},mt.bn),
   h('span',{class:'mini'},'Lesson '+lpct(ci)+'% · Practice '+ppct(ci)+'%'),
   h('span',{class:'mini mi-cnt'},m.lt+' items'+(d?' · ':''),d?h('span',{class:'mi-due'},d+' due'):null));}));
 return{top:topbar([[NAME]]),main:h('main',{class:'wrap'},dash,h('div',{class:'sec-title',style:'margin-top:16px'},h('h2',null,'Folders')),tiles)};}
/* ---------- SUB-FOLDER ---------- */
function miscPrint(ci){init();var mm=M[ci];if(!mm||!window.IQPRINT)return;var cat=mm.meta.en,rows=[],n=0;
 function chk(o){return(o||[]).map(function(x,i){return 'abcd'.charAt(i)+') '+x})}
 mm.sets.forEach(function(st){st.qs.forEach(function(q){var ps=q.s?parseSol(q.s).main:'';rows.push({n:q.n,kind:'q',q:q.st,o:chk(q.o),ans:q.a>=0?'ABCD'.charAt(q.a):'',exp:q.b||ps,exam:st.name,year:'',cat:cat,set:st.name})})});
 if(!rows.length)mm.lessons.forEach(function(L){L.items.forEach(function(it){var d=it.d,t='',a1='',a2='';
  if(it.type==='w'){t=d.w;a1=d.d;a2=d.x||''}else if(it.type==='i'){t=d.t;a1=d.en;a2=d.bn}else if(it.type==='p'){t=d.t;a1=d.bn;a2=d.b||''}else return;
  rows.push({n:++n,kind:'term',q:t,m1:a1,exp:a2,exam:L.name,year:'',cat:cat,set:L.name})})});
 IQPRINT.open({title:cat,rows:rows,off:/^Priority/,hint:'Question sets are printed when the folder has them, otherwise the study list.'})}
function subScreen(sc){var m=M[sc.ci],mt=m.meta,tab=sc.tab||'l',P=S.p[sc.ci]||{},p=pct(sc.ci),nx=goNext(sc.ci),due=dueItems(sc.ci).length,ms=mist(sc.ci);
 var slimEl=slim(mt.hue,p,mt.en,mt.bn+' · '+known(sc.ci)+'/'+m.lt+' learned',null);
 slimEl.querySelector('.tx small').className='bn';
 var segEl=h('div',{class:'mi-seg',role:'tablist',style:'--h:'+mt.hue+';--i:'+(tab==='l'?0:1)},
  h('button',{class:tab==='l'?'on':'',type:'button',role:'tab','aria-selected':String(tab==='l'),onclick:function(){repl({s:'sub',ci:sc.ci,tab:'l'});}},h('span',{class:'ic',html:IC.lesson}),h('span',null,h('b',null,'Lesson'),h('small',null,m.lessons.length+' sets · '+lpct(sc.ci)+'%'))),
  h('button',{class:tab==='p'?'on':'',type:'button',role:'tab','aria-selected':String(tab==='p'),onclick:function(){repl({s:'sub',ci:sc.ci,tab:'p'});}},h('span',{class:'ic',html:IC.prac}),h('span',null,h('b',null,'Practice'),h('small',null,m.sets.length+' sets · '+ppct(sc.ci)+'%'))));
 var body;
 if(tab==='l'){body=[h('div',{class:'mi-acts'},
   h('button',{class:'mi-big-b',type:'button',onclick:function(){unreadDeck(sc.ci);}},ico('cards'),'Next 20 unread'),
   h('button',{class:'mi-big-b alt',type:'button',disabled:!due,onclick:function(){reviewDeck(sc.ci);}},ico('bolt'),'Review due'+(due?' · '+due:'')),
   h('button',{class:'mi-big-b alt',type:'button',onclick:function(){if(window.IQPDF3&&IQPDF3.misc){init();IQPDF3.misc({m:M[sc.ci],ci:sc.ci,o:S.o,ps:parseSol,part:'l'});return}miscPrint(sc.ci);}},h('span',{html:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>',style:'display:inline-flex'}),'PDF')),
  h('p',{class:'mi-hint'},m.lessons[0].items[0].type==='q'?'Study the question with its answer first, then practise the same set. Cards you rate come back at spaced intervals.':'Read, say it aloud, then rate yourself. Cards you rate come back at spaced intervals so they stick.'),
  h('div',{class:'sets mi-sets'},m.lessons.map(function(L,li){var kk=L.items.filter(iKnown).length,pc=Math.round(kk/L.items.length*100);
   return h('button',{class:'tile gra-tile mi-st mi-g',type:'button',style:'--h:'+mt.hue,'aria-label':'Lesson '+(li+1)+', '+pc+'% learned',onclick:function(){push({s:'lesson',ci:sc.ci,li:li});}},ghost(),
    h('span',{class:'ringbox'},ring(pc,76,6),h('span',{class:'num'},String(li+1))),h('span',{class:'meta'},h('b',null,L.name),h('span',null,kk+'/'+L.items.length+' learned')),
    pc===100?h('span',{class:'gra-star',html:IC.check}):null);}))];}
 else{var po=h('div',{class:'mi-sp',hidden:true},setBody('prac'));
  body=[h('div',{class:'mi-acts'},h('button',{class:'mi-big-b',type:'button',onclick:function(){startRun(sc.ci,null,'mix');}},ico('bolt'),'Quick 20 mix'),
   h('button',{class:'mi-big-b alt',type:'button',disabled:!ms,onclick:function(){startRun(sc.ci,null,'miss');}},'Review mistakes'+(ms?' · '+ms:'')),
   h('button',{class:'mi-ib',type:'button','aria-label':'Practice options',title:'Practice options',onclick:function(){po.hidden=!po.hidden;this.classList.toggle('on',!po.hidden);},html:IC.gear}),h('button',{class:'mi-ib',type:'button','aria-label':'Print or save as PDF',title:'Print / PDF',onclick:function(){if(window.IQPDF3&&IQPDF3.misc){init();IQPDF3.misc({m:M[sc.ci],ci:sc.ci,o:S.o,ps:parseSol,part:'p'});return}miscPrint(sc.ci);},html:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>'})),po,
  h('p',{class:'mi-hint'},m.auto?'This folder had no questions, so these sets are made from its lessons: match the Bangla meaning to the proverb.':'One question at a time. You see the solution right after each answer. Mistakes go to your notebook.'),
  h('div',{class:'sets mi-sets',style:'margin-top:12px'},m.sets.map(function(s,si){var o=P[si],pc=o?Math.round(o.b/s.qs.length*100):0;
   return h('button',{class:'tile gra-tile mi-st mi-g',type:'button',style:'--h:'+mt.hue,'aria-label':'Set '+(si+1)+', best '+pc+'%',onclick:function(){startRun(sc.ci,si,'set');}},ghost(),
    h('span',{class:'ringbox'},ring(pc,76,6),h('span',{class:'num'},String(si+1))),h('span',{class:'meta'},h('b',null,s.name),h('span',null,o?'Best '+o.b+'/'+s.qs.length:s.qs.length+' questions')),
    o&&o.b>=s.qs.length*.8?h('span',{class:'gra-star',html:IC.check}):null);}))];}
 var qr=h('div',{class:'mi-acts mi-qrw'},h('button',{class:'mi-qr',type:'button',onclick:function(){push({s:'lesson',v:'all',ci:sc.ci});}},h('span',{html:IC.bolt,style:'display:inline-flex;width:16px;height:16px'}),'Quick revision'),nx?h('button',{class:'mi-big-b alt',type:'button',onclick:nx},'Continue'):null);
 return{top:topbar([[NAME,toDepth(0)],[mt.en]]),main:h('main',{class:'wrap mi-subm'},slimEl,lvbar(sc.ci),qr,segEl,body)};}
/* ---------- PRACTICE ---------- */
function startRun(ci,si,mode,replace){var m=M[ci],qs=[];
 if(mode==='set')qs=m.sets[si].qs.slice();
 else if(mode==='miss'){var W=S.w[ci]||{};m.sets.forEach(function(s){s.qs.forEach(function(q){if(W[q.k])qs.push(q);});});}
 else{var all=[];m.sets.forEach(function(s){s.qs.forEach(function(q){all.push(q);});});qs=shuffle(all).slice(0,20);}
 if(!qs.length)return;if(S.o.sh&&mode!=='mix')shuffle(qs);
 RUN={ci:ci,si:si,mode:mode,qs:qs,pos:0,ans:[],right:0,streak:0,top:0,t0:Date.now()};
 if(replace)repl({s:'prac'});else push({s:'prac'});}
var PV=null;
function pick(k){var r=RUN;if(!r||!PV||r.ans[r.pos]!=null)return;stopT();var q=r.qs[r.pos],ok=k===q.a,W=S.w[r.ci]=S.w[r.ci]||{},pos=r.pos;r.ans[pos]=k;bump(1);var QS=S.qs[r.ci]=S.qs[r.ci]||{},qo=QS[q.k]=QS[q.k]||{r:0,w:0};if(ok)qo.r++;else qo.w++;
 if(ok){r.right++;r.streak++;r.top=Math.max(r.top,r.streak);delete W[q.k];}else{r.streak=0;W[q.k]=1;}save();
 var el=PV.holder.firstChild;if(el){lockOpts(el,q,k);PV.showFb(el,q,k,false);}PV.upd();
 if(ok&&S.o.an)setTimeout(function(){var t=NAV[NAV.length-1];if(RUN===r&&r.pos===pos&&t&&t.s==='prac')next();},1100);}
function next(){var r=RUN;if(!r||!PV||r.ans[r.pos]==null)return;
 if(r.pos<r.qs.length-1){r.pos++;r.t0=Date.now();PV.holder.replaceChildren(PV.card());PV.upd();try{root.scrollTo({top:0,behavior:'smooth'});}catch(e){root.scrollTop=0;}PV.timer();return;}
 var n=r.qs.length;if(r.mode==='set'){var P=S.p[r.ci]=S.p[r.ci]||{},o=P[r.si];if(!o||r.right>o.b)P[r.si]={b:r.right,n:n,t:Date.now()};else o.n=n;save();}
 LAST={ci:r.ci,si:r.si,mode:r.mode,right:r.right,n:n,top:r.top};RUN=null;PV=null;repl({s:'result'});}
function pracScreen(){var r=RUN;if(!r){setTimeout(back,0);return{top:topbar([[NAME]]),main:h('main',{class:'wrap'})};}
 var m=M[r.ci],mt=m.meta,n=r.qs.length,tt=r.mode==='set'?m.sets[r.si].name:r.mode==='miss'?'Mistakes':'Quick mix';
 var prow=r.mode==='set'?h('div',{class:'mi-prow'},modePill('prac',function(){toRead(r);},function(){}),h('span',{class:'mi-chip'},m.sets[r.si].name)):null;
 var fillE=h('i'),cnt=h('span',{class:'mi-chip'}),fireN=h('b',null,''),fire=h('span',{class:'mi-chip fire'},h('span',{html:IC.flame,style:'display:inline-flex;width:14px;height:14px'}),fireN),score=h('span',{class:'mi-chip'}),holder=h('div',{class:'mi-qh'});
 function upd(){var done=r.ans[r.pos]!=null;fillE.style.width=Math.round((r.pos+(done?1:0))/n*100)+'%';cnt.textContent=(r.pos+1)+' / '+n;fire.classList.toggle('off',r.streak<2);fireN.textContent=String(r.streak);score.textContent='✓ '+r.right;}
 function showFb(el,q,k,quiet){var good=k===q.a,fb=h('div',{class:'mi-fb'+(quiet?' mi-still':'')},h('div',{class:'mi-vd '+(good?'ok':'no')},h('span',{html:good?IC.check:IC.x,style:'display:inline-flex'}),good?(r.streak>2?'Correct! '+r.streak+' in a row':'Correct!'):(k===-1?'Time’s up':'Not quite')+' · answer is ('+'abcde'[q.a]+')'),solNodes(q,S.o.pb,true),srcNode(q),
   h('div',{class:'mi-nx'},h('span'),h('button',{class:'mi-big-b',type:'button',onclick:next},r.pos<n-1?'Next ›':'See result')));
  el.append(fb);if(!quiet)requestAnimationFrame(function(){var b=fb.getBoundingClientRect().bottom,vh=window.innerHeight;if(b>vh-16){try{root.scrollBy({top:b-vh+28,behavior:'smooth'});}catch(e){}}});}
 function card(){var q=r.qs[r.pos],a=r.ans[r.pos],qi=qItem(r.ci,q),key='p'+r.ci+'.'+q.k;
  var tmEl=S.o.tm?h('div',{class:'mi-tm','aria-hidden':'true'},h('i')):null;
  var bkb=qi?bk(iSaved(qi),function(){toggleBm(qi);save();var on=iSaved(qi);bkb.classList.toggle('on',on);bkb.setAttribute('aria-pressed',String(on));bkb.setAttribute('aria-label',on?'Remove bookmark':'Bookmark');}):null;
  var el=h('article',{class:'card qcard mi-q mi-g',style:'--h:'+mt.hue},ghost(String(q.n),0,''),tmEl,h('div',{class:'mi-qtop'},h('span',{class:'eyebrow'},(q.pr||'Choose the best answer')+' · Q.'+q.n,q.pl?h('span',{class:'iq-pl'},'Priority labelled'):null,q.pp?h('span',{class:'iq-pp iq-pp-in'},"Pearson's"):null),bkb),stemNode(q,r.ci),
   h('div',{class:'mi-opts'},q.o.map(function(o,j){return optRow(q,j,key,'',pick);})));
  if(a!=null){lockOpts(el,q,a);showFb(el,q,a,true);}return el;}
 PV={holder:holder,upd:upd,card:card,showFb:showFb,timer:function(){stopT();var q=r.qs[r.pos];if(!S.o.tm||r.ans[r.pos]!=null)return;var bar=holder.querySelector('.mi-tm i'),box=bar&&bar.parentNode,tot_=S.o.tm*1000;if(!bar)return;
   TMR=setInterval(function(){var left=tot_-(Date.now()-r.t0);bar.style.width=Math.max(0,left/tot_*100)+'%';box.classList.toggle('low',left<5000);if(left<=0){stopT();pick(-1);}},100);}};
 holder.append(card());upd();
 var pp=h('div',{class:'mi-sp',hidden:true},h('div',{class:'mi-row2'},h('div',{class:'mi-sr'},h('span',null,'Timer'),seg('tm',[[0,'Off'],[15,'15s'],[30,'30s'],[60,'60s']])),h('div',{class:'mi-sr'},h('span',null,'Auto-next'),seg('an',[[0,'Off'],[1,'On']])),h('div',{class:'mi-sr'},h('span',null,'Bangla explanation'),seg('pb',[[0,'Hide'],[1,'Show']])),h('div',{class:'mi-sr'},h('span',null,'Text size'),seg('z',[[0,'A-'],[1,'A'],[2,'A+']],function(){zsz();}))));
 var pgear=h('button',{class:'mi-ib',type:'button','aria-label':'Practice settings','aria-expanded':'false',title:'Timer, auto-next, Bangla and text size',onclick:function(){pp.hidden=!pp.hidden;pgear.classList.toggle('on',!pp.hidden);pgear.setAttribute('aria-expanded',String(!pp.hidden));},html:IC.gear});
  return{top:topbar([[NAME,toDepth(0)],[mt.en,toDepth(1)],['Practice · '+tt]]),main:h('main',{class:'wrap'},h('div',{class:'mi-ptb'},prow,pgear),pp,h('div',{class:'mi-pg'},h('div',{class:'meter','aria-hidden':'true'},fillE),cnt,fire,score),holder),after:function(){PV.timer();}};}
function resultScreen(){var r=LAST;if(!r){setTimeout(back,0);return{top:topbar([[NAME]]),main:h('main',{class:'wrap'})};}
 var m=M[r.ci],mt=m.meta,p=Math.round(r.right/r.n*100),st=p>=90?3:p>=70?2:p>=50?1:0,
  msg=p>=90?['Outstanding!','অসাধারণ! এই ধারা ধরে রাখো।']:p>=70?['Great work','খুব ভালো, আর একটু হলেই নিখুঁত।']:p>=50?['Good start','চালিয়ে যাও, ভুলগুলো দেখে নাও।']:['Keep going','লেসনটা আবার দেখে নিয়ে নতুন করে চেষ্টা করো।'],
  ms=mist(r.ci),hasNext=r.mode==='set'&&r.si<m.sets.length-1;
 var card=h('section',{class:'card mi-res mi-g',style:'--h:'+mt.hue},ghost('إقرأ',1),
  h('span',{class:'eyebrow'},mt.en+' · '+(r.mode==='set'?m.sets[r.si].name:r.mode==='miss'?'Mistakes':'Quick mix')),
  h('div',{class:'mi-stars','aria-label':st+' of 3 stars'},[0,1,2].map(function(i){return h('span',{class:i<st?'on':''},'★');})),
  h('div',{class:'mi-big'},String(r.right),h('small',null,' / '+r.n)),h('h2',null,msg[0]+' · '+p+'%'),h('p',{class:'bn'},msg[1]),
  r.top>1?h('span',{class:'mi-chip fire'},'Best streak '+r.top):null,
  h('div',{class:'mi-rrow'},ms?h('button',{class:'mi-big-b alt',type:'button',onclick:function(){startRun(r.ci,null,'miss',true);}},'Review mistakes · '+ms):null,
   h('button',{class:'mi-big-b alt',type:'button',onclick:function(){startRun(r.ci,r.si,r.mode==='miss'?'mix':r.mode,true);}},r.mode==='set'?'Retry set':'Go again'),
   hasNext?h('button',{class:'mi-big-b',type:'button',onclick:function(){startRun(r.ci,r.si+1,'set',true);}},'Next set →'):null,
   h('button',{class:'mi-big-b'+(hasNext?' alt':''),type:'button',onclick:back},'Back to folder')));
 return{top:topbar([[NAME,toDepth(0)],[mt.en,toDepth(1)],['Result']]),main:h('main',{class:'wrap'},card)};}
document.addEventListener('keydown',function(e){if(root.hidden||e.ctrlKey||e.metaKey||e.altKey)return;var t=e.target&&e.target.tagName;if(t==='INPUT'||t==='TEXTAREA')return;var sc=NAV[NAV.length-1];if(!sc)return;
 if(sc.s==='prac'&&RUN){var k='abcd1234'.indexOf(e.key.toLowerCase());if(k>=0&&e.key.length===1){pick(k%4);e.preventDefault();return;}if(e.key==='Enter'||e.key==='ArrowRight'){next();e.preventDefault();}}
 else if(sc.s==='deck'&&DECK&&DECK.pos<DECK.items.length){var d=DECK;if(e.key==='ArrowRight'){deckGo(1);e.preventDefault();}else if(e.key==='ArrowLeft'){deckGo(-1);e.preventDefault();}
  else if(e.key===' '||e.key==='Enter'){if(!d.flip)deckFlip();else deckGrade(2);e.preventDefault();}else if(d.flip&&'1234'.indexOf(e.key)>=0&&e.key.length===1){deckGrade(+e.key-1);e.preventDefault();}}});
/* ---------- the folder card on the app home ---------- */
function folderCard(){var sm=S.sum||{ap:0,due:0},ap=sm.ap,R=34,C2=2*Math.PI*R,due=sm.due;
 return h('button',{class:'folder misc-fold','aria-label':NAME+', 6 folders, '+ap+'% complete'+(due?', '+due+' cards due':''),onclick:openRoot},
  h('span',{class:'fring',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(ap),'aria-label':NAME+' progress'},
   h('span',{html:'<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="'+R+'" fill="none" stroke="var(--surface-2)" stroke-width="7"/>'+(ap>0?'<circle cx="40" cy="40" r="'+R+'" fill="none" stroke="var(--brand)" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+(C2*ap/100).toFixed(1)+' '+C2.toFixed(1)+'"/>':'')+'</svg>'}),h('span',{class:'fpct'},ap+'%')),
  h('span',{class:'fname'},NAME),h('span',{class:'fsub'},due?due+' due today':'6 folders'));}
function inject(){var f=document.querySelector('#app .folders');if(!f||f.querySelector('.misc-fold'))return;f.append(folderCard());}
function refreshCard(){document.querySelectorAll('.misc-fold').forEach(function(x){x.remove();});inject();}
(function(){var app=document.getElementById('app'),mo=new MutationObserver(function(){try{inject();}catch(e){}});mo.observe(app||document.body,{childList:true,subtree:!app});inject();})();
window.IQMISC={open:openRoot};
})();
(function(){if(document.getElementById('mi-ib-css'))return;var st=document.createElement('style');st.id='mi-ib-css';st.textContent='.lx-ib .lx-t{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.lx-ib.open .lx-t{display:block;-webkit-line-clamp:unset}.lx-more{display:block;margin:4px 0 0;padding:2px 0;border:0;background:none;color:var(--brand,#1f6b5e);font:600 .85rem var(--f-ui,inherit);cursor:pointer}';document.head.appendChild(st);})();