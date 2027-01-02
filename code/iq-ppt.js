
(function(){'use strict';
var D=document,W=1280,H=720,LIB='https://cdn.jsdelivr.net/npm/pptxgenjs@4.0.1/dist/pptxgen.bundle.js';
var INK={Maroon:['FBF6EA','7A1431','B8892B','F3E9D2'],Navy:['FDF9EE','12306B','C07A12','E9EEF8'],Emerald:['FAF7EA','0A5C43','B7791F','E4F1E6'],Plum:['FBF4EC','5B1F63','C25A2C','F2E4F1'],Teal:['F9F6EA','0B5563','C2410C','E0F0EE'],Walnut:['FAF3E3','4A2C17','9A6B12','EFE1C6']};
var ANIM={'Rise':['rise'],'Side slide':['slide'],'Zoom':['zoom'],'Wipe':['wipe'],'Flip':['flip'],'Ink bloom':['ink'],'Combo: Storybook':['flip','ink','rise'],'Combo: Lively':['zoom','slide','wipe','rise']};
var KF={rise:[{opacity:0,transform:'translateY(36px)'}],slide:[{opacity:0,transform:'translateX(-60px)'}],zoom:[{opacity:0,transform:'scale(.82)'}],wipe:[{clipPath:'inset(0 100% 0 0)'}],flip:[{opacity:0,transform:'perspective(900px) rotateY(-55deg)'}],ink:[{opacity:0,filter:'blur(12px)',transform:'scale(1.05)'}]};
 var T_=function(t,o){return[Object.assign({opacity:0,transform:t},o||{})]},C_=function(a,b){return[{clipPath:a},{clipPath:b,opacity:1,transform:'none'}]};
 Object.assign(KF,{up:T_('translateY(22px)'),ripple:T_('scale(.92)',{filter:'blur(8px)'}),glow:T_('none',{filter:'brightness(2.2) blur(4px)'}),
  spring:T_('scale(.4)'),bubble:T_('translateY(90px) scale(.7)'),page:T_('perspective(1200px) rotateY(-95deg)'),fold:T_('perspective(900px) rotateX(-80deg)'),curtain:T_('translateY(-40px)'),
  iris:C_('circle(0% at 50% 50%)','circle(75% at 50% 50%)'),beam:C_('polygon(0 0,0 0,0 100%,0 100%)','polygon(0 0,100% 0,100% 100%,0 100%)'),barn:C_('inset(0 50% 0 50%)','inset(0 0% 0 0%)'),
  left:T_('translateX(90px)'),diag:T_('translate(-50px,50px)'),stamp:T_('scale(1.7)'),vfup:T_('translateY(22px) scale(.98)'),vfzoom:T_('scale(.94)'),vfblur:T_('scale(1.03)',{filter:'blur(10px)'})});
 Object.assign(ANIM,{'Pack: Elegant':['up','ripple','glow'],'Pack: Energetic':['spring','bubble','stamp'],'Pack: Book pages':['page','fold','curtain'],
  'Pack: Cinema':['iris','beam','barn'],'Pack: Motion':['left','diag','stamp'],'Pack: Vocab Flow':['vfup','vfzoom','vfblur']});
var END={opacity:1,transform:'none',filter:'none',clipPath:'inset(0 0% 0 0)'};
var SERIF='Georgia',BN='"Noto Serif Bengali","Hind Siliguri",serif';
function ls(k,v){try{if(v===undefined)return localStorage.getItem('iqppt_'+k);localStorage.setItem('iqppt_'+k,v)}catch(e){return null}}
function h(t,a){var e=D.createElement(t);for(var k in a||{}){if(k==='on')e.onclick=a[k];else if(k==='text')e.textContent=a[k];else e.setAttribute(k,a[k])}[].slice.call(arguments,2).forEach(function(c){if(c)e.append(c)});return e}
function plain(s){var d=D.createElement('div');d.innerHTML=s||'';return d.textContent.trim()}
function E(){return window.IQMPDF}
function T(x,y,w,hh,text,size,color,o){return Object.assign({k:'t',x:x,y:y,w:w,h:hh,text:String(text),size:Math.min(size,Math.max(15,Math.floor(Math.sqrt(w*hh/(Math.max(1,String(text).length)*.82))))),color:color},o||{})}
function B(x,y,w,hh,fill,o){return Object.assign({k:'b',x:x,y:y,w:w,h:hh,fill:fill},o||{})}
function I(x,y,w,hh,src,o){return src?Object.assign({k:'i',x:x,y:y,w:w,h:hh,src:src},o||{}):null}
function chunk(a,n){var o=[];for(var i=0;i<a.length;i+=n)o.push(a.slice(i,i+n));return o}


/* designs: paper, head, accent, soft, body ink, layout, picture version, animation, font, dark */
var PF='"Playfair Display"',CZ='Cinzel',CG='"Cormorant Garamond"',DM='"DM Serif Display"',IN='Inter',SG='"Space Grotesk"';
function D_(n,c,lay,v,an,f,x){return Object.assign({n:n,c:c.split(' '),lay:lay,v:v,an:an,f:f},x||{})}
var DS=[D_('Classic Arch','FBF6EA 7A1431 B8892B F3E9D2 1F1A17','arch',1,'Combo: Storybook',SERIF,{ink:1}),
D_('Daily Lexicon','F4F1EA 1C1A17 7D7468 EAE4D8 2F2B27','lex',5,'Wipe',PF,{sq:1}),
D_('Solitude Warm','FAF1E6 3D2013 A34B28 F3DFD0 4A3023','L',5,'Rise',DM,{r:28}),
D_('Luminous Slant','FFFFFF 101828 0F8A7E E6F4F2 3F4A5A','slant',5,'Side slide',SG),
D_('Ubiquitous','FCFBF7 1D1A17 8A857C F1EEE6 55504A','center',5,'Ink bloom',CZ,{sq:1}),
D_('Polaroid','E9E0D5 1E1915 9A4514 F7F2EA 3F3730','polaroid',5,'Flip',PF),
D_('Wabi-Sabi','EEEAE3 26221D 7D6A55 E4DED3 55504A','R',5,'Ink bloom',CG,{r:44}),
D_('Midnight Sapphire','0A1326 FFFFFF 7FD0FF 16233F D5DCEA','bleedL',5,'Zoom',PF,{dark:1}),
D_('Vintage Parchment','F6EAD0 2F1B0C 8A5A26 EEDDB8 4A321C','parch',5,'Flip',CZ,{sq:1}),
D_('Bauhaus','F4F1EA 1D3557 E63946 ECE7DA 33353B','bauhaus',5,'Combo: Lively',SG,{sq:1}),
D_('Ribbon Banner','FFFAF2 45161A 852023 F6E7DC 453A35','ribbon',5,'Rise',PF,{r:24}),
D_('Swiss Grid','FFFFFF 000000 DC2626 EFEFEF 3A3A3A','swiss',5,'Wipe',SG,{gray:1,sq:1}),
D_('Nordic Frost','E8EDF2 17212E 7C8A9C F8FAFC 4A586A','nordic',5,'Rise',IN,{r:22}),
D_('Monochrome Noir','0B0B0B FFFFFF A8A8A8 1C1C1C D0D0D0','bleedR',5,'Zoom',IN,{dark:1,gray:1}),
D_('Pastel Blush','FDF1F2 4A1B28 B0506B F8DDE2 55343C','R',5,'Combo: Storybook',PF,{r:36,edge:'FFFFFF'}),
D_('Wide Banner','FFFDF7 1F1A17 B8892B F3E9D2 3A3328','wide',1,'Combo: Storybook',SERIF),
 D_('Bento Grid','EEF0F3 0F172A 4338CA FFFFFF 475569','bento',5,'Combo: Lively',IN,{r:22})];
if(window.IQVCADD)window.IQVCADD(DS);
/* the small picture by the head word: m3 = version 3 multiplied into the cream paper, w2 = wide version 2 to the right of the word, else version 6 to its left (FR = its frame) */
var M3={'Classic Arch':1},W2={'Daily Lexicon':1,'Swiss Grid':1,'Luminous Slant':1,'Nordic Frost':1,'Ribbon Banner':1,'Wide Banner':1,'Bento Grid':1},
 FR={'Solitude Warm':'round','Polaroid':'mat','Wabi-Sabi':'round','Midnight Sapphire':'card','Vintage Parchment':'gold','Bauhaus':'block','Pastel Blush':'round'};
function headKind(d){return M3[d.n]?'m3':W2[d.n]?'w2':'v6'}
/* picture, headword, other text, cards: one set of moves per design */
var MO={'Classic Arch':'iris up vfup curtain','Daily Lexicon':'wipe beam up wipe','Solitude Warm':'vfzoom rise up rise','Luminous Slant':'diag left slide slide','Ubiquitous':'ink ripple up glow',
 'Polaroid':'flip stamp vfup page','Wabi-Sabi':'vfblur ripple up glow','Midnight Sapphire':'vfzoom glow up rise','Vintage Parchment':'fold curtain vfblur page','Bauhaus':'spring stamp slide bubble',
 'Ribbon Banner':'curtain rise left fold','Swiss Grid':'beam wipe left wipe','Nordic Frost':'ripple rise up up','Monochrome Noir':'vfblur beam up wipe','Pastel Blush':'bubble spring vfup bubble',
 'Wide Banner':'iris rise up slide','Bento Grid':'zoom spring up spring'};
/* o.mo = the move of one item, by what it is: picture (and its frame), headword, small picture, tag, line, card, text */
function moves(sl,d,main){var m=(MO[d.n]||'vfzoom rise up up').split(' '),pics=sl.filter(function(o){return o.k==='i'&&!o.mul&&!o.ghost&&o.w>=260&&o.src===main});
 sl.forEach(function(o){var k;
  if(o.k==='i')k=o.wv?'left':o.mul?'vfblur':pics.indexOf(o)>=0?m[0]:'spring';
  else if(o.k==='t')k=o.size>=48&&o.b?m[1]:o.i?'vfblur':o.w<260&&o.h<=40?'spring':m[2];
  else if(o.w<=10||o.h<=10)k='wipe';
  else if(pics.some(function(p){return o.x<=p.x&&o.y<=p.y&&o.x+o.w>=p.x+p.w&&o.y+o.h>=p.y+p.h&&o.w<p.w*1.4}))k=m[0];
  else k=o.h<=44?'spring':m[3];
  o.mo=k});return sl}
function pill(x,y,text,bg,fg,st){var w=Math.round(text.length*13+44);return[B(x,y,w,38,bg,{r:8,st:st}),T(x,y+6,w,28,text,20,fg,{al:'c',b:1,st:st})]}

/* slide model: one source for both the HTML show and the .pptx file */
function wordSlides(w,p,no,total,d){
  var c=d.ink?INK[OPT.ink]:d.c,paper=c[0],head=c[1],acc=c[2],soft=c[3],dark=d.ink?'1F1A17':c[4],name=w.w.charAt(0).toUpperCase()+w.w.slice(1),S=[],on=OPT.show;
  var p1=p.main,r=d.sq?4:(d.r||16),ex=on.ex&&w.ex[0]?'“'+plain(w.ex[0].h)+'”':'',pos=(w.t||'word').toUpperCase(),lay=d.lay;
  function brand(dk){return[]}
  function base(){return[B(0,0,W,H,paper)].concat(brand(d.dark))}
  function text(x,y,wd,o){o=o||{};var a=[],al=o.al;if(!o.noPos)a=a.concat(pill(al?x+wd/2-(pos.length*13+44)/2:x,y,pos,soft,acc,0));
    a.push(T(x,y+46,wd,112,name,o.sz||92,head,{b:1,al:al,st:0}),T(x,y+164,wd,34,w.p||'',23,acc,{al:al,st:0}));
    if(w.b&&on.bn)a.push(T(x,y+214,wd,92,w.b,37,d.dark?acc:head,{bn:1,b:1,al:al,st:1}));
    if(on.en)a.push(T(x,y+314,wd,96,w.d,29,dark,{al:al,st:2,sans:1}));
    if(ex)a.push(B(al?x+wd/2-60:x,y+420,al?120:5,al?3:88,acc,{st:3}),T(x+(al?0:22),y+430,wd-(al?0:22),84,ex,26,d.dark?acc:dark,{i:1,al:al,st:3}));return a}
  function pic(x,y,z,o){return I(x,y,z,z,p1,Object.assign({r:r,st:0,gray:d.gray,edge:d.edge},o||{}))}
  var f=base(),has=!!p1;
  if(lay==='arch')f=f.concat([has?B(68,108,394,504,soft,{r:197,st:0}):null,I(84,124,362,472,p1,{r:181,st:0,edge:acc})],text(has?500:90,100,has?640:1000));
  else if(lay==='L')f=f.concat([pic(64,120,480)],text(600,100,610));
  else if(lay==='R')f=f.concat([pic(730,120,480)],text(80,100,610));
  else if(lay==='lex')f=f.concat([B(60,60,1110,7,head),B(700,110,2,510,acc),pic(740,130,470),B(60,650,1150,2,acc)],text(60,100,610));
  else if(lay==='slant')f=f.concat([I(600,0,680,720,p1,{slant:1,st:0})],text(70,100,has?540:1000));
  else if(lay==='center')f=f.concat([B(34,84,1212,552,'FFFFFF',{edge:'D9D5CB'})],brand(0),[pic(760,140,440)],text(70,106,650,{al:'c',sz:88}));
  else if(lay==='polaroid')f=f.concat([B(70,90,480,560,'FFFFFF',{rot:-3,r:6,st:0}),pic(96,116,428,{rot:-3,r:2}),T(96,570,428,50,name,34,'55504A',{al:'c',i:1,rot:-3,st:0})],text(610,100,600));
  else if(lay==='bleedL')f=f.concat([I(0,0,720,720,p1,{st:0,fade:'r',gray:d.gray})],text(has?750:90,100,460));
  else if(lay==='bleedR')f=f.concat([I(560,0,720,720,p1,{st:0,gray:d.gray})],text(60,100,460));
  else if(lay==='parch')f=f.concat([B(40,40,1200,640,paper,{edge:'B59A72'}),B(52,52,1176,616,paper,{edge:'B59A72'})],brand(0),[pic(790,96,410,{edge:'8A5A26'})],text(90,80,660,{noPos:1}),[T(90,610,700,32,pos,20,acc,{i:1,st:0})]);
  else if(lay==='bauhaus')f=f.concat([B(0,0,480,720,head),B(60,56,150,150,acc,{r:75,st:0}),B(62,232,356,356,'F4FBF4',{st:0}),pic(72,242,336,{r:0}),B(62,628,356,48,'FFB703',{st:1})],text(540,90,650));
  else if(lay==='ribbon')f=f.concat([pic(720,130,480),B(1000,0,200,100,acc,{r:12,st:0}),T(1000,50,200,34,pos,23,'FFF2D0',{al:'c',b:1,st:0})],text(70,100,600,{noPos:1}));
  else if(lay==='swiss')f=f.concat(pill(70,56,pos,acc,'FFFFFF',0),[T(960,62,220,34,w.p||'',23,'6B6B6B',{al:'r',st:0}),T(70,102,880,120,name,104,head,{b:1,st:0}),B(70,238,1140,6,head,{st:0}),w.b&&on.bn?T(70,270,640,90,w.b,38,head,{bn:1,b:1,st:1}):null,on.en?T(70,372,640,110,w.d,32,dark,{st:2}):null,ex?B(70,494,640,2,'CCCCCC',{st:3}):null,ex?T(70,510,640,130,ex,28,head,{st:3}):null,pic(790,266,420,{r:0})]);
  else if(lay==='nordic')f=f.concat([B(40,70,1200,590,soft,{r:28,st:0}),pic(730,126,470)],text(90,110,600));
  else if(lay==='wide')f=f.concat([has?I(64,40,420,420,p1,{r:18,st:0}):null,p.wide?I(64,482,420,160,p.wide,{r:12,st:0,ct:1}):null],text(has?530:100,40,has?690:1000));
  else f=f.concat([B(48,56,700,610,soft,{r:28,st:0}),B(772,56,462,610,soft,{r:28,st:0}),pic(788,146,430)],text(90,90,620));
  S.push(f);
  /* every detail slide carries two pictures only: a small one with the head word, the big one (version 1) on the right */
  var kind=headKind(d),sm=on.v3?p.head:null;
  function page(title,items){var s=base(),x=64,tw=840,own=[];
    if(sm&&kind==='w2'){tw=480;own.push(I(564,32,340,134,sm,{ct:1,mul:d.dark?0:1,on:paper,r:12,st:0,wv:1,gray:d.gray}))}
    else if(sm){x=200;tw=704;var f=FR[d.n]||'';
      if(f==='gold')own.push(B(58,36,124,124,paper,{edge:acc,r:6,st:0}));
      if(f==='block')own.push(B(76,52,112,112,acc,{st:0}));
      if(f==='mat')own.push(B(56,34,128,132,'FFFFFF',{rot:-4,r:4,st:0}));
      if(f==='card')own.push(B(56,32,128,128,'FFFFFF',{r:28,st:0}));
      if(kind==='m3')own.push(I(60,34,124,130,sm,{mul:1,side:1,on:paper,st:0}));
      else own.push(I(64,42,112,112,sm,{ct:1,side:1,st:0,gray:d.gray,r:f==='round'?40:f==='gold'||f==='block'?2:14,rot:f==='mat'?-4:0}))}
    var bx=936,by=178,bz=308;
    if(p1){if(d.n==='Polaroid')s.push(B(bx-14,by-14,bz+28,bz+70,'FFFFFF',{rot:2.5,r:6,st:0}));
      else if(d.n==='Bauhaus')s.push(B(bx+16,by+16,bz,bz,head,{st:0}));
      else if(d.n==='Vintage Parchment')s.push(B(bx-12,by-12,bz+24,bz+24,paper,{edge:'B59A72',st:0}));
      else if(d.n==='Bento Grid')s.push(B(bx-14,by-14,bz+28,bz+28,'FFFFFF',{r:28,st:0}))}
    s=s.concat(own);
    s.push(T(1010,668,230,28,no+' / '+total,17,acc,{al:'r',st:0}),I(bx,by,bz,bz,p1,{r:d.sq?6:22,st:0,edge:d.n==='Polaroid'?null:acc,gray:d.gray,rot:d.n==='Polaroid'?2.5:0}),T(x,48,tw,70,name,54,head,{b:1,st:0}),T(x,120,tw,34,title,22,acc,{st:0,bn:1}));
    return s.concat(items)}
  var card=d.dark?soft:(paper==='FFFFFF'?soft:'FFFFFF'),onSoft=dark;
  if(on.use)chunk(w.ex.map(function(e){return plain(e.h)}).filter(Boolean).slice(ex?1:0,7),3).forEach(function(g,pi){var it=[];g.forEach(function(t,i){var y=178+i*162;it.push(B(64,y,840,144,i%2?card:soft,{r:r,st:i+1,edge:i%2?acc:null}),B(64,y+22,8,100,i%2?acc:head,{st:i+1}),T(96,y+14,784,116,t,31,onSoft,{st:i+1,mid:1,key:w.w,sans:1}))});S.push(page(pi?'More examples':'In a sentence',it))});
  if(on.ctx)(w.cx||[]).filter(function(z){return z&&(z.en||z.text)}).slice(0,2).forEach(function(z){var en=plain(z.en||z.text),bn=plain(z.bn);S.push(page('The word in context',[B(64,178,840,bn?300:464,card,{r:r,st:1,edge:acc}),T(92,196,784,bn?264:428,en,34,onSoft,{st:1,mid:1,key:w.w,sans:1})].concat(bn?[B(64,492,840,180,soft,{r:r,st:2}),T(92,504,784,156,bn,27,d.dark?acc:head,{st:2,bn:1,mid:1})]:[])))});
  var cols=on.fam?[['Synonyms',w.syn.map(function(z){return z.w+(z.b?'  –  '+z.b:'')})],['Antonyms',w.ant.map(function(z){return z.w+(z.b?'  –  '+z.b:'')})],['Other forms',w.forms.map(function(z){return z.f+(z.p?'  ('+z.p+')':'')})],['Collocations',(w.lc&&w.lc.col)||[]]].filter(function(z){return z[1].length}).slice(0,3):[];
  if(cols.length){var cw=(840-(cols.length-1)*18)/cols.length,it2=[];cols.forEach(function(z,i){var x=64+i*(cw+18);it2.push(B(x,178,cw,62,d.dark?soft:[head,acc,dark][i],{r:r,st:i+1}),T(x,190,cw,40,z[0],25,d.dark?acc:'FFFFFF',{al:'c',b:1,st:i+1}),B(x,252,cw,390,soft,{r:r,st:i+1}),T(x+18,268,cw-36,360,z[1].slice(0,5).join('\n'),28,onSoft,{st:i+1,bn:1}))});S.push(page('Word family',it2))}
  return S.map(function(s){var o=s.filter(Boolean);moves(o,d,p1);if(on.ghost)o.push(I(975,6,300,190,p.gh[d.dark?1:0],{ghost:1,rot:16}));if(on.logo)o.push(B(12,648,72,68,'FFFFFF',{r:14,st:0}),I(19,653,58,58,p.mark||p.logo,{}));return o})}
function cover(title,sub,n,d,br){var c=d.ink?INK[OPT.ink]:d.c;return[B(0,0,W,H,c[0]),B(40,40,1200,640,c[3],{r:28,st:0}),B(64,64,1152,592,c[3],{r:18,edge:c[2],st:0}),B(490,40,300,12,c[1],{r:6,st:0}),T(100,120,1080,40,'IQRA VOCAB',26,c[2],{al:'c',b:1,st:0}),OPT.show.ghost?I(930,48,310,200,br.gh[d.dark?1:0],{ghost:1,rot:16}):null,OPT.show.logo?I(64,576,96,96,br.logo,{}):null,T(100,200,1080,190,title,92,c[1],{al:'c',b:1,st:0,mid:1}),B(560,416,160,6,c[2],{st:0}),T(100,444,1080,60,sub,34,c[4]||'1F1A17',{al:'c',st:0}),T(100,530,1080,50,n+' words',28,c[2],{al:'c',i:1,st:0})].filter(Boolean)}
function recap(words,d){var c=d.ink?INK[OPT.ink]:d.c;return OPT.show.recap?chunk(words,10).map(function(g){var s=[B(0,0,W,H,c[0]),T(70,36,900,70,'Quick recap',44,c[1],{b:1,bn:1,st:0})];g.forEach(function(w,i){var x=70+(i%2)*580,y=128+Math.floor(i/2)*112;s.push(B(x,y,560,98,c[3],{r:16,st:0}),T(x+22,y+26,230,52,w.w,34,c[1],{b:1,st:0}),T(x+260,y+16,282,68,w.b||w.d,28,d.dark?c[4]:'1F1A17',{bn:1,st:1+i,mid:1}))});return s}):[]}

/* pictures (largest file of the chosen version), app logo, Iqra ghost letters */
var LG={o:'M407 65V90M298 114L316 132M516 114L498 132M258 212H282M556 212H532',b:'M376 322V298C376 268 328 252 328 207A79 79 0 0 1 486 207C486 252 438 268 438 298V322Z',g:'M368 190C368 174 376 162 390 156',c:'M387 360H427L421 374Q407 383 393 374Z',k:'M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z'};
var PC={},BR=null;
window.addEventListener('iqrablur',function(){PC={}});
async function hd(w,v){var k=w+'|'+v;if(PC[k]!==undefined)return PC[k];var P=window.IqraPics,M=window.IqraMedia,out=null;
  try{var it=await P.lookup(w,'');if(it&&String(it.w||'').toLowerCase()===w){if(v>1){it=P.version&&await P.version(it,v);if(!it)return null}var urls=[];['f','m'].forEach(function(t){try{urls=urls.concat(M.urls(it,t)||[])}catch(e){}});
    for(var i=0;i<urls.length&&!out;i++){try{var rs=await fetch(urls[i],{mode:'cors'}),bl=rs.ok&&await rs.blob();if(bl&&bl.size>500){var u0=URL.createObjectURL(bl),u=window.IqraBlur?await IqraBlur.src(u0,it):u0;if(u!==u0)URL.revokeObjectURL(u0);out=await bake(u,{w:Math.min(1100,(await img(u)).width),matte:'ffffff'});URL.revokeObjectURL(u)}}catch(e){}}}}catch(e){}
  if(!out){try{out=await E().pic(w,v)}catch(e){}}if(out)PC[k]=out;return out}
async function only(w,v){var P=window.IqraPics;try{var it=await P.lookup(w,'');if(!it||!P.version||!await P.version(it,v))return null;return await E().pic(w,v)}catch(e){return null}}
async function pics(w,d){var br=await brand(d),k=w.w.toLowerCase(),main=null,wide=null,head=null,kind=headKind(d);main=await hd(k,1);if(d.lay==='wide')try{wide=await hd(k,2)}catch(e){}
  if(OPT.show.v3)try{head=kind==='m3'?await only(k,OPT.side):await hd(k,kind==='w2'?2:OPT.right)}catch(e){}
  return{wide:wide,main:main,head:head,logo:br.logo,gh:br.gh}}
function adm(){try{return !!(window.IQADM&&IQADM.isMaster&&IQADM.isMaster())}catch(e){return false}}
function guard(){if(!adm()){OPT.show.logo=1;OPT.show.ghost=1}}
function img(src){return new Promise(function(ok,no){var m=new Image();m.onload=function(){ok(m)};m.onerror=no;m.src=src})}
async function brand(d){try{await Promise.all(['700 90px '+d.f,'400 30px '+d.f,'400 30px Inter','700 40px "Noto Serif Bengali"'].map(function(f){return D.fonts.load(f,'Aa অ')}))}catch(e){}var col=d.ink?INK[OPT.ink][2]:d.c[2],key=col+d.n+OPT.ink;if(BR&&BR.key===key)return BR;
  var dk=d.dark,mark=function(book){var cv=h('canvas');cv.width=cv.height=400;var g=cv.getContext('2d');g.scale(400/600,400/600);g.translate(-107,44);g.lineCap=g.lineJoin='round';g.strokeStyle=g.fillStyle='#E8890C';g.lineWidth=20;g.stroke(new Path2D(LG.o));g.stroke(new Path2D(LG.b));g.lineWidth=7;g.stroke(new Path2D(LG.g));g.fillRect(378,342,58,12);g.fill(new Path2D(LG.c));g.fillStyle=book;var k=new Path2D(LG.k);g.fill(k);g.translate(814,0);g.scale(-1,1);g.fill(k);return cv.toDataURL()};
  var logo=mark(dk?'#'+d.c[0]:'#'+(d.ink?INK[OPT.ink][1]:d.c[1]));
  try{await D.fonts.load('700 200px Noorehira','إقرأ')}catch(e){}
  function ghost(color,a){var cv=h('canvas');cv.width=930;cv.height=600;var g=cv.getContext('2d');g.globalAlpha=a;g.fillStyle='#'+color;g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.font='700 330px Noorehira,"Scheherazade New",Amiri,serif';g.fillText('إقرأ',465,300,900);return cv.toDataURL()}
  return BR={key:key,logo:logo,gh:[ghost(col,.11),ghost('FFFFFF',.07)]}}
function mix(a){var x=ANIM[a]||ANIM.Rise,all=['rise','slide','zoom','wipe','flip','ink'],i=all.indexOf(x[0]);return x.length>1?x:[x[0],all[(i+2)%6],all[(i+3)%6]]}
var OPT={b:0,sets:{0:1},off:{},ink:ls('ink')||'Maroon',an:ls('an')||'auto',ds:+ls('ds')||0,side:+ls('side')||3,right:+ls('right')||6,click:ls('click')!=='0',auto:+ls('auto')||0,show:{bn:1,en:1,ex:1,use:1,ctx:1,fam:1,recap:1,v3:1,ghost:1,logo:1}};
try{Object.assign(OPT.show,JSON.parse(ls('show')||'{}'))}catch(e){}
if(!INK[OPT.ink])OPT.ink='Maroon';if(!DS[OPT.ds])OPT.ds=0;if(OPT.an!=='auto'&&!ANIM[OPT.an])OPT.an='auto';
function design(){return DS[OPT.ds]}
function chosen(b){var o=[];b.sets.forEach(function(s,si){if(OPT.sets[si])s.w.forEach(function(w,i){var idx=(s.o||0)+i;if(w&&w.w&&!OPT.off[idx])o.push({w:w,i:idx,n:s.n})})});return o}
function deck(){guard();var b=E().books()[OPT.b],c=chosen(b);return{b:b,list:c,words:c.map(function(z){return E().rich(b,z.w,z.i)}),sub:b.sets.filter(function(s,i){return OPT.sets[i]}).map(function(s){return s.n}).join(', ')}}

/* HTML rendering */
function draw(sl,d){var F=(d||design()).f;var root=h('div',{class:'ipp-s'});sl.forEach(function(o){
  var e=h(o.k==='i'?'img':'div',{class:'ipp-e'}),s=e.style;s.left=o.x+'px';s.top=o.y+'px';s.width=o.w+'px';s.height=o.h+'px';if(o.r)s.borderRadius=o.r+'px';if(o.edge)s.border='3px solid #'+o.edge;
  if(o.k==='b')s.background='#'+o.fill;
  if(o.rot)s.rotate=o.rot+'deg';
  if(o.k==='i'){e.src=o.src;e.alt='';s.objectFit=o.mul||o.ghost||o.ct?'contain':'cover';if(o.mul)s.mixBlendMode='multiply';if(o.gray)s.filter='grayscale(1)';if(o.slant)s.clipPath='polygon(16% 0,100% 0,100% 100%,0 100%)';if(o.fade)s.maskImage=s.webkitMaskImage='linear-gradient(90deg,#000 65%,transparent)'}
  if(o.k==='t'){var sp=h('span',{text:o.text});if(o.key){var re=new RegExp('\\b('+o.key.slice(0,Math.max(4,o.key.length-2)).replace(/[^a-z]/gi,'')+'\\w*)','ig');sp.textContent='';o.text.split(re).forEach(function(p,i){sp.append(i%2?h('b',{text:p,style:'color:#b4540a'}):p)})}
    e.append(sp);s.color='#'+o.color;s.fontSize=o.size+'px';s.fontFamily=o.bn?BN:(o.sans?'Inter,system-ui':F)+','+SERIF+','+BN;if(o.b)s.fontWeight=700;if(o.i)s.fontStyle='italic';if(o.al)s.textAlign=o.al==='c'?'center':'right';if(o.mid){s.display='flex';s.flexDirection='column';s.justifyContent='center'}}
  e._o=o;root.append(e)});return root}
/* the largest size at which a text stays inside its box, shrinking before any word is broken */
 function fitSize(o,fam,lh){var m=D.createElement('div'),t=D.createElement('span'),n=o.size,min=Math.max(12,Math.floor(o.size*.35));
  m.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden;white-space:pre-line;overflow-wrap:normal;line-height:'+lh+';width:'+(o.w-2)+'px'; /* 2px spare, so a word never breaks on a rounding */
  m.style.fontFamily=fam;m.style.fontWeight=o.b?700:400;if(o.i)m.style.fontStyle='italic';m.style.fontSize=n+'px';t.textContent=o.text;m.append(t);D.body.append(m);
  while(n>min&&(m.offsetHeight>o.h+2||m.scrollWidth>Math.ceil(o.w-2)))m.style.fontSize=(--n)+'px';m.remove();return n}
 function fit(root){root.querySelectorAll('.ipp-e').forEach(function(e){var o=e._o;if(o.k!=='t')return;e.style.fontSize=fitSize(o,e.style.fontFamily,1.3)+'px'})}

async function card(status){var d=deck(),ds=design();if(!d.words.length)return;status('Preparing your card…');
 var sl=wordSlides(d.words[0],await pics(d.words[0],ds),1,d.words.length,ds)[0],c=h('canvas');c.width=1280;c.height=720;var x=c.getContext('2d');
 function rr(a,b,w,hh,r){r=Math.min(r||0,w/2,hh/2);x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+hh,r);x.arcTo(a+w,b+hh,a,b+hh,r);x.arcTo(a,b+hh,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
 for(var o of sl){x.save();if(o.rot){x.translate(o.x+o.w/2,o.y+o.h/2);x.rotate(o.rot*Math.PI/180);x.translate(-o.x-o.w/2,-o.y-o.h/2)}
  if(o.k==='b'){x.fillStyle='#'+o.fill;rr(o.x,o.y,o.w,o.h,o.r);x.fill()}
  else if(o.k==='i'){try{var m=await img(o.fade?await bake(o.src,{w:o.w,hh:o.h,fade:o.fade,gray:o.gray}):o.src),cov=!(o.mul||o.ghost||o.ct),z=(cov?Math.max:Math.min)(o.w/m.width,o.h/m.height),mw=m.width*z,mh=m.height*z;
    if(o.slant){x.beginPath();x.moveTo(o.x+o.w*.18,o.y);x.lineTo(o.x+o.w,o.y);x.lineTo(o.x+o.w,o.y+o.h);x.lineTo(o.x,o.y+o.h);x.clip()}else{rr(o.x,o.y,o.w,o.h,o.r);if(cov)x.clip()}
    if(o.mul)x.globalCompositeOperation='multiply';if(o.gray&&!o.fade)x.filter='grayscale(1)';x.drawImage(m,o.x+(o.w-mw)/2,o.y+(o.h-mh)/2,mw,mh)}catch(e){}}
  else if(o.k==='t'){var size=o.size,lines,fam=o.bn?'"Hind Siliguri",sans-serif':ds.f;
    for(;size>13;size-=2){x.font=(o.i?'italic ':'')+(o.b?'700 ':'400 ')+size+'px '+fam;lines=[''];String(o.text).split(' ').forEach(function(t){var q=(lines[lines.length-1]+' '+t).trim();if(x.measureText(q).width>o.w&&lines[lines.length-1])lines.push(t);else lines[lines.length-1]=q});if(lines.length*size*1.3<=o.h+size*.4)break}
    x.fillStyle='#'+o.color;x.textBaseline='top';x.textAlign=o.al==='c'?'center':o.al==='r'?'right':'left';var tx=o.al==='c'?o.x+o.w/2:o.al==='r'?o.x+o.w:o.x,ty=o.y+(o.mid?Math.max(0,(o.h-lines.length*size*1.3)/2):0);lines.forEach(function(l,n){x.fillText(l,tx,ty+n*size*1.3)})}
  if(o.edge&&!o.slant&&o.k!=='t'){x.filter='none';x.globalCompositeOperation='source-over';x.strokeStyle='#'+o.edge;x.lineWidth=3;rr(o.x+1.5,o.y+1.5,o.w-3,o.h-3,o.r);x.stroke()}
  x.restore()}
 stop();var a=h('a',{download:'IQRA VOCAB - '+d.words[0].w+'.png',href:c.toDataURL('image/png')});D.body.append(a);a.click();a.remove();status('Card saved.')}
async function show(){var d=deck(),ds=design();if(!d.words.length)return;var br=await brand(ds);
  var stage=h('div',{class:'ipp-stage'}),x=h('button',{class:'ipp-x','aria-label':'Close',text:'×'}),bar=h('i',{class:'ipp-bar'}),sh=h('div',{class:'ipp-show',tabindex:'0'},stage,bar,x);
  D.body.append(sh);sh.focus();try{await sh.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){}
  var cv=cover(d.b.name,d.sub,d.words.length,ds,br),units=[cv],wi=0,si=0,cur=null,step=0,max=0,busy=false,alive=true,lastSide=null,rec=recap(d.words,ds),last=d.words.length+(rec.length?1:0);
  function scale(){var cw=sh.clientWidth,ch=sh.clientHeight,turn=cw<700&&ch>cw*1.2,k=turn?Math.min(cw/H,ch/W):Math.min(cw/W,ch/H);stage.style.transform='translate(-50%,-50%) '+(turn?'rotate(90deg) ':'')+'scale('+k+')'}/* a phone held upright shows the slide sideways, filling the screen */
  function anim(e,n){var k=ANIM[OPT.an]||mix(design().an),key=(OPT.an==='auto'&&e._o&&e._o.mo)||k[(si+n)%k.length];if(matchMedia('(prefers-reduced-motion:reduce)').matches||!e.animate)return;e.animate([KF[key][0],KF[key][1]||END],{duration:620,delay:n*70,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})}
  function reveal(n){var j=0;cur.querySelectorAll('.ipp-e').forEach(function(e){var o=e._o;if(o.st===n){e.style.visibility='visible';anim(e,j++)}})}
  function paint(all){var sl=units[si];cur=draw(sl);stage.textContent='';stage.append(cur);fit(cur);step=0;max=0;
    var n=0;cur.querySelectorAll('.ipp-e').forEach(function(e){var o=e._o;if(o.st!==undefined){max=Math.max(max,o.st);if(o.st>0&&!all&&OPT.click)e.style.visibility='hidden';else anim(e,o.st*2+(n++%3))}
      if(o.k==='i'&&o.w>300&&!o.mul&&!o.ct&&!o.ghost&&!o.slant&&!o.fade&&!o.rot&&e.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)e.animate([{scale:1},{scale:1.035}],{duration:9000,direction:'alternate',iterations:Infinity,easing:'ease-in-out'});
      if(o.side){if(lastSide!==o.src){anim(e,4);lastSide=o.src}e.classList.add('ipp-float')}});
    if(all||!OPT.click)step=max;bar.style.width=(100*Math.max(0,wi)/(d.words.length+1))+'%'}
  var q={};function load(i){return q[i]||(q[i]=pics(d.words[i],ds).then(function(p){return wordSlides(d.words[i],p,i+1,d.words.length,ds)}))}
  /* wi: 0 = cover, 1..n = words, n+1 = recap */
  async function unit(i){if(i===0)return[cv];if(i>d.words.length)return rec;var u=await load(i-1);if(i<d.words.length)load(i);return u}
  var list=units;
  async function go(dir){if(busy||!alive)return;if(dir>0&&step<max){reveal(++step);return}
    var ns=si+dir;if(ns>=0&&ns<list.length){si=ns;units=list;paint(dir<0);return}
    var nw=wi+dir;if(nw<0||nw>last)return;busy=true;var u=await unit(nw);busy=false;if(!alive)return;wi=nw;list=units=u;si=dir<0?u.length-1:0;paint(dir<0)}
  var tm=OPT.auto?setInterval(function(){go(1)},OPT.auto*1000):0;
  function close(fromPop){if(!alive)return;alive=false;clearInterval(tm);sh.remove();removeEventListener('keydown',key,true);removeEventListener('resize',scale);removeEventListener('popstate',pop,true);if(D.fullscreenElement)D.exitFullscreen().catch(function(){});if(!fromPop)try{addEventListener('popstate',function f(e){e.stopImmediatePropagation();removeEventListener('popstate',f,true)},true);history.back()}catch(e){}}
  function pop(e){e.stopImmediatePropagation();close(true)}
  function key(e){var k=e.key;if(k==='Escape')close();else if(k==='ArrowRight'||k===' '||k==='Enter'||k==='PageDown')go(1);else if(k==='ArrowLeft'||k==='PageUp')go(-1);else return;e.preventDefault();e.stopImmediatePropagation()}
  try{history.pushState({ipp:1},'')}catch(e){}
  addEventListener('popstate',pop,true);addEventListener('keydown',key,true);addEventListener('resize',scale);
  x.onclick=function(e){e.stopPropagation();close()};sh.onclick=function(e){e.stopPropagation();var turn=stage.style.transform.indexOf('rotate')>-1;go((turn?e.clientY<innerHeight*.22:e.clientX<innerWidth*.22)?-1:1)};/* when the slide is turned, its left edge is at the top */
  scale();paint(false)}

/* .pptx */
function lib(){return window.PptxGenJS?Promise.resolve():new Promise(function(ok,no){var s=h('script',{src:LIB});s.onload=ok;s.onerror=function(){s.remove();no(new Error('net'))};D.head.append(s)})}
async function bake(src,o){var m=await img(src),w=o.w||640,hh=o.hh||Math.round(w*m.height/m.width),c=h('canvas');c.width=w;c.height=hh;var g=c.getContext('2d');
  if(o.matte){g.fillStyle='#'+o.matte;g.fillRect(0,0,w,hh)}if(o.bg){g.fillStyle='#'+o.bg;g.fillRect(0,0,w,hh);g.globalCompositeOperation='multiply'}if(o.r){g.beginPath();g.roundRect(0,0,w,hh,o.r);g.clip()}if(o.slant){g.beginPath();g.moveTo(w*.16,0);g.lineTo(w,0);g.lineTo(w,hh);g.lineTo(0,hh);g.clip()}if(o.gray)g.filter='grayscale(1)';
  var k=(o.fit?Math.min:Math.max)(w/m.width,hh/m.height);g.drawImage(m,(w-m.width*k)/2,(hh-m.height*k)/2,m.width*k,m.height*k);
  if(o.fade){var gr=g.createLinearGradient(w*.65,0,w,0);gr.addColorStop(0,'#000');gr.addColorStop(1,'transparent');g.globalCompositeOperation='destination-in';g.fillStyle=gr;g.fillRect(0,0,w,hh)}
  return c.toDataURL(o.bg||o.matte?'image/jpeg':'image/png',.86)}
/* items come in one after another, with no clicks. PowerPoint has its own effects, so each move maps to the nearest one:
    [preset, subtype, filter] or [preset, subtype, 'fade', property, start value] */
 var PX_={rise:[42,0,'fade','ppt_y','#ppt_y+.08'],slide:[2,8,'fade','ppt_x','#ppt_x-.15'],zoom:[53,0,'fade','zoom','0.6'],wipe:[22,8,'wipe(left)'],flip:[16,21,'barn(inVertical)'],ink:[9,0,'dissolve'],
  up:[42,0,'fade','ppt_y','#ppt_y+.05'],ripple:[53,0,'fade','zoom','0.85'],glow:[10,0,'fade'],spring:[53,0,'fade','zoom','0.2'],bubble:[42,0,'fade','ppt_y','#ppt_y+.2'],stamp:[53,0,'fade','zoom','1.6'],
  page:[18,6,'strips(downRight)'],fold:[3,10,'blinds(horizontal)'],curtain:[22,1,'wipe(up)'],iris:[6,16,'circle(in)'],beam:[20,0,'wedge'],barn:[16,37,'barn(outVertical)'],
  left:[2,2,'fade','ppt_x','#ppt_x+.2'],diag:[2,12,'fade','ppt_x','#ppt_x-.12'],vfup:[42,0,'fade','ppt_y','#ppt_y+.05'],vfzoom:[53,0,'fade','zoom','0.94'],vfblur:[9,0,'dissolve']};
 function pptTiming(ids,keys,from){if(!ids.length)return'';var c=3,z='<p:cond delay="0"/>';
  var items=ids.map(function(id,i){var tg='<p:tgtEl><p:spTgt spid="'+id+'"/></p:tgtEl>';
   var e=PX_[keys[(from+i)%keys.length]]||PX_.glow;
   var move=function(attr,v){return'<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="'+(++c)+'" dur="500" fill="hold"/>'+tg+'<p:attrNameLst><p:attrName>'+attr+'</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst><p:tav tm="0"><p:val><p:strVal val="'+v+'"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="#'+attr+'"/></p:val></p:tav></p:tavLst></p:anim>'};
   return'<p:par><p:cTn id="'+(++c)+'" fill="hold"><p:stCondLst><p:cond delay="'+i*300+'"/></p:stCondLst><p:childTnLst><p:par><p:cTn id="'+(++c)+'" presetID="'+e[0]+'" presetClass="entr" presetSubtype="'+e[1]+'" fill="hold" nodeType="'+(i?'afterEffect':'afterEffect')+'"><p:stCondLst>'+z+'</p:stCondLst><p:childTnLst><p:set><p:cBhvr><p:cTn id="'+(++c)+'" dur="1" fill="hold"><p:stCondLst>'+z+'</p:stCondLst></p:cTn>'+tg+'<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set><p:animEffect transition="in" filter="'+e[2]+'"><p:cBhvr><p:cTn id="'+(++c)+'" dur="500"/>'+tg+'</p:cBhvr></p:animEffect>'+(!e[3]?'':e[3]==='zoom'?move('ppt_w','#ppt_w*'+e[4])+move('ppt_h','#ppt_h*'+e[4]):move(e[3],e[4]))+'</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>'}).join('');
  return'<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst><p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'+items+'</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>'}
 async function save(say){var d=deck(),ds=design();if(!d.words.length)return;if(window.IQJ&&IQJ.busy('ppt')){IQJ.show();return}
  var J={pct:0},T=window.IQJ&&IQJ.add('ppt','IQRA VOCAB - '+d.b.name+'.pptx',J),stop=function(){if(J.abort){say('Cancelled.');throw new Error('cancel')}};
  var status=function(m){stop();var q=/(Building|Adding)[^0-9]*(\d+) \/ (\d+)/.exec(m);if(q){J.pct=q[1]==='Building'?.4*q[2]/q[3]:.4+.5*q[2]/q[3];J.step=q[2]+'/'+q[3]}else if(/^Writing/.test(m))J.pct=.92;say(m)};
  try{status('Loading the PowerPoint engine…');await lib()}catch(e){if(T)T.end(false);say('Turn on the internet and try again.');return}
  try{var P=new window.PptxGenJS();P.defineLayout({name:'W',width:W/96,height:H/96});P.layout='W';
  var all=[cover(d.b.name,d.sub,d.words.length,ds,await brand(ds))];
  for(var i=0;i<d.words.length;i++){status('Building slides: '+(i+1)+' / '+d.words.length);var p=await pics(d.words[i],ds);all=all.concat(wordSlides(d.words[i],p,i+1,d.words.length,ds))}
  all=all.concat(recap(d.words,ds));
  var AN=[],AK=[];for(var s=0;s<all.length;s++){status('Adding pictures: '+(s+1)+' / '+all.length);await new Promise(function(r){setTimeout(r)});var sl=P.addSlide(),cnt=0,av=AN[s]=[],ak=AK[s]=[];for(var j=0;j<all[s].length;j++){var o=all[s][j],g={x:o.x/96,y:o.y/96,w:o.w/96,h:o.h/96},mv=!o.ghost&&!(o.w>=1200&&o.h>=700)&&o.y<640;
    if(o.k==='b'){g.fill={color:o.fill};if(o.edge)g.line={color:o.edge,width:2};if(o.r)g.rectRadius=Math.min(o.r,o.h/2)/96;if(o.rot)g.rotate=(360+o.rot)%360;sl.addShape(o.r?'roundRect':'rect',g);if(mv){av.push(cnt);ak.push(o.mo||'vfzoom')}cnt++}
    else if(o.k==='i'){if(o.rot)g.rotate=(360+o.rot)%360;var z=o.ghost||o.mul?1:1.6,U=null;if(o.r&&o.r<60&&!o.fade&&!o.slant&&!o.ct&&!o.mul&&!o.ghost&&!o.rot)for(var u=0;u<j;u++){var k=all[s][u];if(k.k==='b'&&!k.rot&&k.x<=o.x&&k.y<=o.y&&k.x+k.w>=o.x+o.w&&k.y+k.h>=o.y+o.h&&/^[0-9a-f]{6}$/i.test(k.fill))U=k.fill;}g.data=await bake(o.src,{w:Math.round(o.w*z),hh:Math.round(o.h*z),r:(o.r||0)*z,matte:U,bg:o.mul?o.on:null,fit:o.mul||o.ghost||o.ct,gray:o.gray,slant:o.slant,fade:o.fade}).catch(function(){return null});if(g.data){sl.addImage(g);if(mv){av.push(cnt);ak.push(o.mo||'vfzoom')}cnt++}}
    else sl.addText(o.text,Object.assign(g,{fontSize:fitSize(Object.assign({},o,{w:o.w*(String(o.text).length>18&&!/\s/.test(o.text)?.8:.9)}),o.bn?'Nirmala UI,'+BN:o.sans?'Calibri,sans-serif':(ds.f===SERIF?'Georgia':ds.f)+','+SERIF+','+BN,1.22)*.72,color:o.color,bold:!!o.b,rotate:o.rot?(360+o.rot)%360:0,italic:!!o.i,fontFace:o.bn?'Nirmala UI':o.sans?'Calibri':ds.f===SERIF?'Georgia':ds.f.replace(/"/g,''),align:o.al==='c'?'center':o.al==='r'?'right':'left',valign:o.mid?'middle':'top',margin:0,fit:'shrink'}));if(o.k!=='b'&&o.k!=='i'){if(mv){av.push(cnt);ak.push(o.mo||'vfzoom')}cnt++}}}
  status('Writing the file, please wait…');var buf=await P.write({outputType:'arraybuffer'});
  if(window.JSZip){var z=await window.JSZip.loadAsync(buf),ns=Object.keys(z.files).filter(function(n){return/ppt\/slides\/slide\d+\.xml$/.test(n)});for(var n=0;n<ns.length;n++){var t=await z.file(ns[n]).async('string');var no=+ns[n].match(/(\d+)\.xml$/)[1]-1,ids=(t.match(/<p:cNvPr id="\d+"/g)||[]).slice(1).map(function(m){return m.match(/\d+/)[0]});
 z.file(ns[n],t.replace('</p:sld>','<p:transition spd="med"><p:fade/></p:transition>'+pptTiming((AN[no]||[]).map(function(i){return ids[i]}).filter(Boolean),OPT.an==='auto'?AK[no]:ANIM[OPT.an]||mix(ds.an),OPT.an==='auto'?0:no)+'</p:sld>'))}Object.keys(z.files).forEach(function(k){if(z.files[k].dir)delete z.files[k]});buf=await z.generateAsync({type:'arraybuffer',compression:'DEFLATE'})}
  var a=h('a',{download:'IQRA VOCAB - '+d.b.name+'.pptx'});a.href=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'}));D.body.append(a);a.click();a.remove();status('Saved: '+all.length+' slides');if(T)T.end(true)}catch(e){if(J.abort)return;if(T)T.end(false);console.error(e);say('Could not build the file. Choose fewer sets and try again.')}}

/* picker */
var SM=null;
async function sample(){if(SM)return;var b=E().books()[OPT.b],all=[].concat.apply([],b.sets.map(function(s){return s.w})),z=all.filter(function(x){return x&&/^(eloquent|benevolent|rigorous|diligent)$/i.test(x.w)})[0]||all[2],w=E().rich(b,z,all.indexOf(z));SM={w:w,p:await hd(w.w.toLowerCase(),1)}}
function open(){var bs=E()&&E().books();if(bs&&!SM){sample().then(function(){if(D.querySelector('.ipp-pick'))open()},function(){});}if(!bs||!bs.length)return;var old=D.querySelector('.ipp-pick');if(old)old.remove();
  var body=h('div',{class:'ipp-body'}),st=h('small',{'aria-live':'polite'}),ov=h('div',{class:'ipp-pick'});
  function chip(t,on,fn){return h('button',{type:'button',class:on?'on':'',text:t,on:fn})}
  function row(label,kids){var r=h('div',{class:'ipp-row'});kids.forEach(function(k){r.append(k)});return h('div',{},h('h4',{text:label}),r)}
  function render(){guard();var b=bs[OPT.b]||bs[0],top=body.scrollTop;body.textContent='';
    var sel=h('select',{'aria-label':'Book'});bs.forEach(function(k,i){var o=h('option',{value:i,text:k.name});if(i===OPT.b)o.selected=true;sel.append(o)});sel.onchange=function(){OPT.b=+sel.value;OPT.sets={0:1};OPT.off={};render()};
    body.append(h('div',{},h('h4',{text:'Book'}),sel),row('Sets',b.sets.map(function(s,i){return chip(s.n,OPT.sets[i],function(){OPT.sets[i]=!OPT.sets[i];render()})})));
    var words=[];b.sets.forEach(function(s,si){if(OPT.sets[si])s.w.forEach(function(w,i){var idx=(s.o||0)+i;if(w&&w.w)words.push(chip(w.w,!OPT.off[idx],function(){OPT.off[idx]=!OPT.off[idx];render()}))})});
    var det=h('details',{},h('summary',{text:'Choose words ('+chosen(b).length+')'}),row('',words));det.open=!!OPT.wo;det.ontoggle=function(){OPT.wo=det.open};body.append(det);
    var grid=h('div',{class:'ipp-ds'});DS.forEach(function(d,i){var thumb=h('span',{class:'ipp-th'}),bt=h('button',{type:'button',class:OPT.ds===i?'on':'',on:function(){OPT.ds=i;ls('ds',i);render()}},thumb,h('small',{text:d.n}));grid.append(bt);
      if(SM)brand(d).then(function(br){var keep=BR;var sl=wordSlides(SM.w,{main:SM.p,head:null,logo:br.logo,gh:br.gh},1,1,d)[0];var el=draw(sl,d);thumb.append(el);thumb.style.setProperty('--k',thumb.clientWidth/1280);fit(el)})});
    body.append(h('div',{},h('h4',{text:'Design'}),grid));
    var L={bn:'Bangla meaning',en:'English meaning',ex:'First sentence',use:'More sentences',ctx:'Context',fam:'Word family',recap:'Recap',v3:'Small picture by the word',ghost:'إقرأ ghost',logo:'Logo'};
    body.append(row('Show on slides',Object.keys(L).filter(function(k){return adm()||(k!=='logo'&&k!=='ghost')}).map(function(k){return chip(L[k],OPT.show[k],function(){OPT.show[k]=OPT.show[k]?0:1;ls('show',JSON.stringify(OPT.show));render()})})),
      row('Small picture, cream design (version 3 / 5)',[[3,'B&W'],[5,'Color']].map(function(v){return chip(v[1],OPT.side===v[0],function(){OPT.side=v[0];ls('side',v[0]);render()})})),row('Small picture, other designs (version 4 / 6)',[[4,'B&W'],[6,'Color']].map(function(v){return chip(v[1],OPT.right===v[0],function(){OPT.right=v[0];ls('right',v[0]);render()})})));
    body.append(row('Classic Arch color',Object.keys(INK).map(function(k){var c=chip(k,OPT.ink===k,function(){OPT.ink=k;ls('ink',k);render()});c.style.borderLeft='14px solid #'+INK[k][1];return c})),
      row('Animation style',['auto'].concat(Object.keys(ANIM)).map(function(k){return chip(k==='auto'?'Match design':k,OPT.an===k,function(){OPT.an=k;ls('an',k);render()})})),
      row('Playback',[chip('One item per tap',OPT.click,function(){OPT.click=true;ls('click','1');render()}),chip('Whole slide per tap',!OPT.click,function(){OPT.click=false;ls('click','0');render()})]));
    body.append(row('Auto play',[0,3,5,8].map(function(v){return chip(v?v+' sec':'Off',OPT.auto===v,function(){OPT.auto=v;ls('auto',v);render()})})));
    body.scrollTop=top}
  ov.append(h('div',{class:'ipp-box'},h('div',{class:'ipp-top'},h('b',{text:'PowerPoint'}),h('button',{type:'button','aria-label':'Close',text:'×',on:function(){ov.remove()}})),body,h('div',{class:'ipp-foot'},st,h('button',{type:'button',class:'go',text:'▶ Play slideshow',on:show}),h('button',{type:'button',text:'🖼 Save card',on:function(){card(function(t){st.textContent=t})}}),h('button',{type:'button',text:'Save .pptx',on:function(){save(function(t){st.textContent=t})}}))));
  render();D.body.append(ov)}

var fl=h('link',{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&family=DM+Serif+Display&family=Inter:wght@400;600;700&family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=Space+Grotesk:wght@500;700&family=Noto+Serif+Bengali:wght@400;700&display=swap'});D.head.append(fl);
var css=h('style',{id:'iq-ppt-css'});css.textContent='.ipp-pick,.ipp-show{position:fixed;inset:0;z-index:2147483000}.ipp-pick{background:#0007;display:flex;align-items:flex-end;justify-content:center}.ipp-box{background:#fbf6ea;color:#241c17;width:min(680px,100%);max-height:92vh;max-height:92dvh;display:flex;flex-direction:column;border-radius:20px 20px 0 0;font-family:system-ui,sans-serif}.ipp-top{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;font-size:19px;color:#7a1431;border-bottom:2px solid #b8892b55}.ipp-body{overflow:auto;padding:4px 16px 12px}.ipp-body h4{margin:12px 0 6px;font-size:13px;color:#7a5a14}.ipp-row{display:flex;flex-wrap:wrap;gap:6px}.ipp-pick button,.ipp-pick select{font:inherit;font-size:13px;color:#241c17;background:#fff;border:1px solid #d9c9a3;border-radius:10px;padding:7px 11px;cursor:pointer}.ipp-pick select{width:100%}.ipp-pick .ipp-row button.on{background:#7a1431;color:#fff;border-color:#7a1431}.ipp-body summary{margin-top:12px;cursor:pointer;font-size:14px}.ipp-foot{display:flex;flex-wrap:wrap;gap:8px;padding:10px 16px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid #e5d8b8}.ipp-foot small{width:100%}.ipp-foot button{flex:1;padding:12px}.ipp-foot button.go{background:#7a1431;color:#fff;font-weight:700}.ipp-show{background:#14100d;overflow:hidden;cursor:pointer;user-select:none;outline:0}.ipp-stage{position:absolute;left:50%;top:50%;width:1280px;height:720px}.ipp-s{position:absolute;inset:0;overflow:hidden;isolation:isolate}.ipp-e{position:absolute;box-sizing:border-box;margin:0;line-height:1.3;white-space:pre-line;overflow-wrap:anywhere;max-width:none}.ipp-float{animation:ippf 7s ease-in-out infinite alternate}@keyframes ippf{to{translate:0 -12px}}@media(prefers-reduced-motion:reduce){.ipp-float{animation:none}}.ipp-x{position:absolute;right:8px;top:8px;width:38px;height:38px;border:0;border-radius:50%;background:#0006;color:#fff;font-size:24px}.ipp-bar{position:absolute;left:0;bottom:0;height:4px;background:#b8892b;transition:width .4s}.ipp-ds{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.ipp-pick .ipp-ds button{padding:4px}.ipp-pick .ipp-ds button.on{outline:3px solid #7a1431}.ipp-th{display:block;position:relative;aspect-ratio:16/9;overflow:hidden;border-radius:7px;container-type:inline-size}.ipp-th .ipp-s{width:1280px;height:720px;right:auto;bottom:auto;transform-origin:0 0;scale:var(--k)}';
D.head.append(css);
var ICON='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h18M4.5 4v11h15V4M12 15v3m0 0-3.5 3m3.5-3 3.5 3M9.5 12V7h3a2 2 0 0 1 0 4h-3"/></svg>';
function mount(){var m=D.querySelector('.iqmp-cat');if(!m)return;var o=m.parentNode.querySelector('.iqppt-cat');if(o){if(m.nextElementSibling!==o)m.after(o);return}var s=h('section',{class:'mcat iqppt-cat','data-cat':'ppt',style:'--c:#c2410c'});s.innerHTML='<button class="mcat-h" type="button" aria-haspopup="dialog"><span class="mcat-ic">'+ICON+'</span><span class="mcat-t"><b>PowerPoint</b><small>Slideshow and .pptx</small></span><span class="mcat-chev">›</span></button>';
  s.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();try{window.__IQAPP.menuSet(false)}catch(x){}setTimeout(open,450)},true);m.after(s)}
var t=0;new MutationObserver(function(){if(!t)t=setTimeout(function(){t=0;mount()},300)}).observe(D.documentElement,{childList:true,subtree:true});mount();
window.IQPPT={open:open,show:show,save:save,opt:OPT};
})();

;(function(){var st=document.createElement('style');st.textContent='.ipp-foot{flex-wrap:wrap}.ipp-foot button.go{flex:1 1 100%!important}.ipp-foot button{transition:transform .15s,box-shadow .15s}.ipp-foot button:active{transform:scale(.97)}.ipp-box h4{letter-spacing:.04em;border-left:4px solid #b8892b;padding-left:8px}.ipp-box button.on{box-shadow:0 4px 12px -5px #7a1431}';document.head.appendChild(st)})();
