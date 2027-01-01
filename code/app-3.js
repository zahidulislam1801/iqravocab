(function(){'use strict';
const {THEMES,artImage}=window.__T;
const F={ui:'"Instrument Sans","Segoe UI",system-ui,sans-serif',
 word:'"VF Ragnar Gothic","Bricolage Grotesque",system-ui,sans-serif',
 bn:'"VF Hasan Uttaradhikar","Hind Siliguri","Noto Sans Bengali","Nirmala UI",sans-serif',
 sent:'"VF Literata","Newsreader",Georgia,serif',
 ar:'"Noorehira","Scheherazade New","Amiri",serif'};
let DOC={book:'',ref:'',title:'',secs:[]};
const MODES={
 a4:{w:595.28,h:841.89,name:'A4',def:{word:24,mean:11,ex:10.5},min:{word:16,mean:8,ex:8},max:{word:44,mean:18,ex:18}},
 book:{w:419.53,h:595.28,name:'Booklet (A5)',def:{word:18,mean:9,ex:8.5},min:{word:12,mean:6.5,ex:6.5},max:{word:32,mean:14,ex:14}}};
const store={get(k,d){try{const v=localStorage.getItem('pdf.'+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem('pdf.'+k,JSON.stringify(v));}catch(e){}}};
const st={mode:store.get('mode','a4'),color:store.get('color',false),theme:THEMES.find(t=>t.id===store.get('theme','classic'))||THEMES[0],fold:store.get('fold',true),m:store.get('m',1),adj:store.get('adj',{}),pn:store.get('pn','cont'),pass:store.get('pass',true),qr:store.get('qr',true)};
/* master scale x per-section tweak: sizes keep their ratio when the master moves */
/* IQRA PDF OPTIONS v1 */
const OD={nEx:99,glos:false,ctx:0,nSyn:99,nAnt:0,notes:true,pron:true,en:true,bn:true,mg:false,mn:false,tag:false,also:false,prac:false,types:['match','fill','bn2en','mcq','close','en2bn','opp','odd'],ps:1,pn:10,key:true};
const O={};Object.assign(O,OD);O.types=OD.types.slice();
function loadOpt(cx){Object.keys(O).forEach(k=>delete O[k]);Object.assign(O,OD,store.get('opt.'+cx.key,{}));if(!Array.isArray(O.types))O.types=OD.types.slice();}
const KEYS=['word','mean','ex'];
const sizes=()=>{const d=MODES[st.mode].def,a=st.adj[st.mode]||{},o={};KEYS.forEach(k=>o[k]=d[k]*st.m*(a[k]||1));return o;};

/* ---------- layers: the preview draws everything ('all'); the PDF draws it in separate passes ---------- */
let LAYER='all',REC=null,OXG=0;
const TNR='"Times New Roman",Tinos,"Liberation Serif",Times,serif',EMAIL='iqravocab@gmail.com';
const _pcx=document.createElement('canvas').getContext('2d'),_pcm=new Map();
function pcol(s){s=String(s||'#000');let v=_pcm.get(s);if(v)return v;
 _pcx.fillStyle='#000';_pcx.fillStyle=s;const n=_pcx.fillStyle;let m;   /* the browser turns hsl(), names, etc. into #rrggbb or rgba() */
 if((m=/^#([0-9a-f]{6})$/i.exec(n)))v=[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)).concat(1);
 else if((m=/^rgba?\(([^)]+)\)/i.exec(n))){const p=m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);v=[p[0],p[1],p[2],p.length>3?p[3]:1];}
 else v=[0,0,0,1];
 _pcm.set(s,v);return v;}
/* every rule, box, pill and highlight goes through here: drawn on the canvas for the preview, recorded as vectors for the PDF */
function shape(c,o){
 if(LAYER==='rec'){REC.push(Object.assign({},o,{x:o.x+OXG,clip:o.clip&&Object.assign({},o.clip,{x:o.clip.x+OXG})}));return;}
 if(LAYER!=='all')return;
 c.save();
 if(o.clip){rr(c,o.clip.x,o.clip.y,o.clip.w,o.clip.h,o.clip.r);c.clip();}
 if(o.r)rr(c,o.x,o.y,o.w,o.h,o.r);else{c.beginPath();c.rect(o.x,o.y,o.w,o.h);}
 if(o.fill){c.fillStyle=o.fill;c.fill();}
 if(o.stroke){c.strokeStyle=o.stroke;c.lineWidth=o.lw||1;c.stroke();}
 c.restore();}

/* ---------- canvas helpers ---------- */
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
const ls=(c,px)=>{if('letterSpacing' in c)c.letterSpacing=px+'px';};
function wrap(c,text,maxW){const ws=String(text||'').trim().split(/\s+/),out=[];let cur='';for(const w of ws){const t=cur?cur+' '+w:w;if(cur&&c.measureText(t).width>maxW){out.push(cur);cur=w;}else cur=t;}if(cur)out.push(cur);return out;}
function toks(segs,num){const out=num?[[{t:num}]]:[];let cur=[];for(const g of segs){const h=g[0]==='h';for(const p of g[1].split(/(\s+)/)){if(!p)continue;if(/^\s+$/.test(p)){if(cur.length){out.push(cur);cur=[];}}else cur.push({t:p,h});}}if(cur.length)out.push(cur);return out;}
function lay(c,words,size,maxW){const f=h=>`${h?600:400} ${size}px ${F.sent}`;c.font=f(0);const sp=c.measureText(' ').width;
 const meas=w=>w.reduce((a,p)=>{c.font=f(p.h);return a+c.measureText(p.t).width;},0);const lines=[];let ln=[],lw=0;
 for(const w of words){const ww=meas(w);if(ln.length&&lw+sp+ww>maxW){lines.push(ln);ln=[];lw=0;}lw+=(ln.length?sp:0)+ww;ln.push(w);}
 if(ln.length)lines.push(ln);return{lines,sp,f};}

/* ---------- logo (bulb + open book, no app-icon tile) + wordmark ---------- */
const LG_ORG=new Path2D('M407 65V90M298 114L316 132M516 114L498 132M258 212H282M556 212H532'),
 LG_BULB=new Path2D('M376 322V298C376 268 328 252 328 207A79 79 0 0 1 486 207C486 252 438 268 438 298V322Z'),
 LG_GLINT=new Path2D('M368 190C368 174 376 162 390 156'),LG_CAP=new Path2D('M387 360H427L421 374Q407 383 393 374Z'),
 LG_BOOK=new Path2D('M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z');
function mark(c,x,y,s,L){c.save();c.translate(x,y);c.scale(s/480,s/480);c.translate(-107-24,44-62);c.lineCap='round';c.lineJoin='round';
 c.strokeStyle=L.a;c.lineWidth=20;c.stroke(LG_ORG);c.stroke(LG_BULB);c.lineWidth=7;c.stroke(LG_GLINT);
 c.fillStyle=L.a;rr(c,378,342,58,12,6);c.fill();c.fillStyle=L.cap;c.fill(LG_CAP);
 c.fillStyle=L.b;c.fill(LG_BOOK);c.save();c.translate(814,0);c.scale(-1,1);c.fill(LG_BOOK);c.restore();c.restore();}
function lockup(c,x,y,s,L,tag){mark(c,x,y,s,L);c.textAlign='left';c.fillStyle=L.t;c.font=`700 ${s*.56}px ${F.word}`;ls(c,0);
 c.fillText('IQRA VOCAB',x+s*1.18,y+s*(tag?.56:.7));
 if(tag){c.font=`600 ${s*.17}px ${F.ui}`;ls(c,s*.05);c.fillStyle=L.g;c.fillText('LEARN WITH PASSION',x+s*1.2,y+s*.9);ls(c,0);}}
function lockW(c,s){c.font=`700 ${s*.56}px ${F.word}`;return s*1.18+c.measureText('IQRA VOCAB').width;}

/* ---------- palette: black & white or a V-card colour theme ---------- */
/* scale / cap a colour's opacity, whatever format the theme uses */
function scA(s,f,cap){const p=pcol(s);return`rgba(${p[0]},${p[1]},${p[2]},${Math.min(cap,p[3]*f)})`;}
function pal(){
 if(!st.color)return{ink:'#000',ink2:'#2b2b2b',brand:'#000',amber:'#000',hl:'rgba(0,0,0,.13)',box:'rgba(255,255,255,.5)',line:'#8c8c8c',frame:'#000',pill:'#ececec',ghost:'rgba(0,0,0,.12)',lab:'#555',wma:.085,
  L:{a:'#111',b:'#111',cap:'#444',t:'#000',g:'#444'}};
 const T=st.theme,dark=/^#[89a-f]/i.test(T.ink);
 return{ink:T.ink,ink2:T.ink2,brand:T.brand,amber:T.amber,hl:T.amberSoft,box:scA(T.box,1,.6),line:T.boxLine,frame:T.frame,pill:T.pill,ghost:scA(T.ghost,1.6,.17),lab:T.lab,wma:dark?.11:.095,
  L:dark?{a:'#FFC247',b:'#fff',cap:'#E3B24A',t:'#fff',g:T.lab}:{a:'#e8890c',b:'#0a5560',cap:'#c46c00',t:'#0a5560',g:T.lab}};
}

/* ---------- one vocabulary entry: measure (dr=false) or draw (dr=true); returns its height ---------- */
function entry(c,w,i,x,y,cw,sz,P,dr,part,cont){
 const WS0=sz.word,MS=sz.mean,ES=sz.ex,g=7,pad=MS*.8,rs=MS*.78,y0=y,lab=MS*.6,doA=part!=='B',doB=part!=='A';
 if(doA){
 const pos=({v:'verb',n:'noun',adj:'adjective',adv:'adverb',prep:'preposition'})[w.t]||w.t||'';
 const word=w.w.toLowerCase(),num=w.num!=null?String(w.num):String(i+1).padStart(2,'0'),cl=hdrCl(w);
 c.textAlign='left';
 c.font=`700 ${rs}px ${F.ui}`;ls(c,1);const nw=c.measureText(num).width;ls(c,0);
 c.font=`600 ${rs}px ${F.ui}`;const pw=pos?c.measureText(pos).width+rs*1.7:0,ph=rs*2,gp=rs*1.1,lbl=hdrLbl(w);
 c.font=`italic 400 ${rs*1.12}px ${F.sent}`;const pron=(O.pron&&w.p)?'/ '+w.p+' /':'',prw=pron?c.measureText(pron).width:0;
 const row1W=(pw?pw+gp:0)+prw,cs=rs*1.22;c.font=`600 ${cs*.9}px ${F.ui}`;const lw1=c.measureText(lbl).width;
 /* the word may take at most ~46% of the row, so the small items always have room beside it */
 let ws=WS0;c.font=`700 ${ws}px ${F.word}`;
 while(ws>10&&(c.measureText(word).width>cw*.46||cw-nw-rs*1.4-(c.measureText(word).width+rs*1.4)<row1W)){ws-=1;c.font=`700 ${ws}px ${F.word}`;}
 const ww=c.measureText(word).width,x0=x+ww+rs*1.4,av=Math.max(40,x+cw-nw-rs*1.4-x0);
 c.font=`500 ${cs}px ${F.ui}`;const cw1=cl?c.measureText(cl).width:0;
 const one=!cl||row1W+(row1W?gp:0)+lw1+cw1<=av;
 const r1H=ph+rs*.1,clL=one?[]:wrap(c,cl,av-lw1),lnH=cs*1.45;
 const bh2=one?r1H:r1H+rs*.2+clL.length*lnH;
 const wb=y+Math.max(ws*.85,bh2/2+ws*.33),btop=wb-ws*.33-bh2/2;
 if(dr){
  if(pos){shape(c,{x:x0,y:btop,w:pw,h:ph,r:ph/2,fill:P.pill});c.fillStyle=IQV31.col('pdf','tag',P.brand);c.font=`600 ${rs}px ${F.ui}`;c.fillText(pos,x0+rs*.85,btop+ph*.68);}
  let cx=x0+(pw?pw+gp:0);
  if(pron){c.fillStyle=IQV31.col('pdf','pron',P.ink2);c.font=`italic 400 ${rs*1.12}px ${F.sent}`;c.fillText(pron,cx,btop+ph*.7);cx+=prw+gp;}
  if(cl&&one){c.fillStyle=P.lab;c.font=`600 ${cs*.9}px ${F.ui}`;c.fillText(lbl.trim(),cx,btop+ph*.68);c.fillStyle=P.ink2;c.font=`500 ${cs}px ${F.ui}`;c.fillText(cl,cx+lw1,btop+ph*.68);}
  else if(cl){clL.forEach((t,j)=>{const ty=btop+r1H+rs*.2+j*lnH+cs*1.0;if(j===0){c.fillStyle=P.lab;c.font=`600 ${cs*.9}px ${F.ui}`;c.fillText(lbl.trim(),x0,ty);}c.fillStyle=P.ink2;c.font=`500 ${cs}px ${F.ui}`;c.fillText(t,x0+lw1,ty);});}
  c.fillStyle=IQV31.col('pdf','word',P.ink);c.font=`700 ${ws}px ${F.word}`;c.textAlign='left';c.fillText(word,x-1,wb);
  c.fillStyle=P.lab;c.font=`700 ${rs}px ${F.ui}`;c.textAlign='right';ls(c,1);c.fillText(num,x+cw,wb);ls(c,0);c.textAlign='left';}
 const bar=Math.max(2,ws*.1),barY=Math.max(wb+ws*.14,btop+bh2+rs*.25);
 if(dr)shape(c,{x,y:barY,w:ws*1.9,h:bar,r:bar/2,fill:P.amber});
 y=barY+bar+MS*.65;
 /* meaning boxes */
 const nbx=Math.max(1,(O.en?1:0)+(O.bn?1:0)),cwid=(cw-g*(nbx-1))/nbx,tw=cwid-pad*2,lh=MS*1.42;
 c.font=`500 ${MS}px ${F.sent}`;const el=wrap(c,w.d,tw);c.font=`500 ${MS*1.04}px ${F.bn}`;const bl=wrap(c,w.b,tw);
 const bh=pad*1.4+lab*1.5+Math.max(O.en?el.length:0,O.bn?bl.length:0)*lh;
 if(dr)[O.en?[x,'ENGLISH MEANING',el,`500 ${MS}px ${F.sent}`,IQV31.col('pdf','en',P.ink),F.ui]:null,O.bn?[x+(O.en?cwid+g:0),'বাংলা অর্থ',bl,`500 ${MS*1.04}px ${F.bn}`,IQV31.col('pdf','bn',P.brand),F.bn]:null].filter(Boolean).forEach(([bx,lb,ln,ft,col,lf])=>{
  shape(c,{x:bx,y,w:cwid,h:bh,r:8,fill:P.box,stroke:P.line,lw:.7});
  c.fillStyle=IQV31.col('pdf','lab',P.lab);c.font=`600 ${lf===F.ui?lab:lab*1.3}px ${lf}`;ls(c,lf===F.ui?1.4:.3);c.textAlign='left';c.fillText(lb,bx+pad,y+pad*.8+lab);ls(c,0);
  c.fillStyle=col;c.font=ft;ln.forEach((t,k)=>c.fillText(t,bx+pad,y+pad*.8+lab*1.5+MS*.95+k*lh));});
 y+=bh+g;
 }
 if(!doB)return y-y0;
 /* example box: every example sentence + the word notes */
 const exs=(w.x||[]).slice(0,O.nEx),multi=exs.length>1,sw=cw-pad*2-5,els=ES*1.5,notes=O.notes?(w.o||[]):[];
 const Ls=exs.map((e,k)=>lay(c,toks(e.s,multi?(k+1)+'.':''),ES,sw));
 c.font=`italic 400 ${ES}px ${F.sent}`;const NL=notes.map(t=>wrap(c,t,sw));
 const GLs=[],gseen={};if(O.glos)exs.forEach(e=>e.s.forEach(g=>{if(g[0]==='g'&&g[2]&&!gseen[g[1]]){gseen[g[1]]=1;GLs.push(g[1]+' = '+g[2]);}}));
 c.font=`400 ${ES*.92}px ${F.bn}`;const GL=GLs.length?wrap(c,GLs.join('   \u00B7   '),sw):[];
 if(Ls.length||NL.length||GL.length){
  let eh=pad*1.4+lab*1.5;Ls.forEach(L=>eh+=L.lines.length*els+ES*.3);NL.forEach(n=>eh+=n.length*els+ES*.3);if(GL.length)eh+=GL.length*els*.92+ES*.3;
  if(dr){shape(c,{x,y,w:cw,h:eh,r:8,fill:P.box,stroke:P.line,lw:.7});
   shape(c,{x,y,w:3.2,h:eh,fill:P.brand,clip:{x,y,w:cw,h:eh,r:8}});
   c.fillStyle=P.lab;c.font=`600 ${lab}px ${F.ui}`;ls(c,1.4);c.textAlign='left';c.fillText((w.lbl||(Ls.length>1?'EXAMPLES':'EXAMPLE'))+(cont?'  \u00B7  '+w.w.toUpperCase()+'  (CONTINUED)':''),x+pad+5,y+pad*.8+lab);ls(c,0);
   let cy=y+pad*.8+lab*1.5;
   Ls.forEach(L=>{L.lines.forEach((ln,j)=>{let px=x+pad+5;const by=cy+ES*1.02+j*els;
     ln.forEach((wd,wi)=>{if(wi)px+=L.sp;wd.forEach(p=>{c.font=L.f(p.h);const pwid=c.measureText(p.t).width;
       if(p.h){shape(c,{x:px-1.2,y:by-ES*.84,w:pwid+2.4,h:ES*1.1,r:3,fill:P.hl});shape(c,{x:px-1.2,y:by+ES*.2,w:pwid+2.4,h:1.4,fill:P.amber});}
       c.fillStyle=p.h?IQV31.col('pdf','mk',P.ink):IQV31.col('pdf','ex',P.ink);c.fillText(p.t,px,by);px+=pwid;});});});
     cy+=L.lines.length*els+ES*.3;});
   c.fillStyle=P.brand;c.font=`italic 400 ${ES}px ${F.sent}`;
   NL.forEach(n=>{n.forEach((t,j)=>c.fillText(t,x+pad+5,cy+ES*1.02+j*els));cy+=n.length*els+ES*.3;});
   if(GL.length){c.fillStyle=P.lab;c.font=`400 ${ES*.92}px ${F.bn}`;GL.forEach((t,j)=>c.fillText(t,x+pad+5,cy+ES*.95+j*els*.92));}}
  y+=eh;}
 y+=xtra(c,w,x,y,cw,MS,ES,P,dr);
 return y-y0+MS*1.25;
}

/* ---------- pages ---------- */
const dims=()=>{const M=MODES[st.mode],k=M.w/595.28;return{M,k,mx:M.w*.075,hl:70*k,foot:34*k};};
const dayH=sz=>sz.mean*2.5;
function ent(c,it,cw,sz,part){
 if(it.k==='brk')return 0;
 if(it.k==='pr')return part==='A'?0:prItem(c,it,0,0,cw,sz,null,false);
 if(it.k==='p')return part==='A'?0:entry(c,it.w,0,0,0,cw,sz,null,false,'B');
 return entry(c,it.w,it.n-1,0,0,cw,sz,null,false,part);}
function drawDay(c,it,x,y,cw,sz,P){
 const MS=sz.mean,h=dayH(sz);
 shape(c,{x,y,w:cw,h,r:h/2,fill:P.pill,stroke:P.line,lw:.7});
 c.textAlign='left';c.fillStyle=P.brand;c.font=`700 ${MS*.82}px ${F.ui}`;ls(c,1.6);c.fillText(it.t,x+h*.55,y+h*.62);const tw=c.measureText(it.t).width;ls(c,0);
 c.fillStyle=P.ink;c.font=`700 ${MS*1.18}px ${F.word}`;c.fillText(it.s,x+h*.55+tw+MS*1.2,y+h*.64);}
function paginate(c){
 const{M,k,mx,hl,foot}=dims(),sz=sizes(),cw=M.w-2*mx,lim=M.h-foot-10*k,pages=[];
 const top=()=>hl+14*k;
 DOC.secs.forEach(sec=>{
  let pg={e:[],sec},y=top(),pend=null;
  const flush=()=>{pages.push(pg);pg={e:[],sec};y=top();};
  sec.items.forEach(it=>{
   if(it.k==='day'){pend=it;return;}
   if(it.k==='brk'){if(pg.e.length)flush();return;}
   const hd=pend?dayH(sz):0,hA=ent(c,it,cw,sz,'A'),hB=ent(c,it,cw,sz,'B');
   /* a word and its meaning boxes always stay together; only the example box may move on to the next page */
   if(y+hd+hA+hB+(it.t==='h2'?sz.ex*5:0)>lim&&pg.e.length){
    if(it.k==='w'&&it.w.x&&it.w.x.length&&y+hd+hA<=lim){
     if(pend){pg.e.push({it:pend,y});y+=hd;pend=null;}
     pg.e.push({it,y,part:'A'});flush();pg.e.push({it,y,part:'B',cont:true});y+=hB;return;}
    flush();}
   if(pend){pg.e.push({it:pend,y});y+=hd;pend=null;}
   pg.e.push({it,y});y+=hA+hB;});
  if(pg.e.length)pages.push(pg);});
 if(st.mode==='book'&&st.fold)while(pages.length%4)pages.push({e:[],sec:DOC.secs[DOC.secs.length-1]||{label:'',sub:'',items:[]}});
 /* page numbers: one run through the whole PDF, or a fresh count inside every set / week */
 const each=st.pn==='each'&&DOC.secs.length>1;
 if(each){const tot=new Map(),at=new Map();pages.forEach(p=>tot.set(p.sec,(tot.get(p.sec)||0)+1));
  pages.forEach(p=>{const n=(at.get(p.sec)||0)+1;at.set(p.sec,n);p.no=n;p.of=tot.get(p.sec);});}
 else pages.forEach((p,i)=>{p.no=i+1;p.of=pages.length;});
 return pages;
}
/* quiz QR on page 1 (top right of the header): a white rounded plate, the code drawn as crisp vector squares, and a two-line caption */
function qrBadge(c,Q,x,y,s,k,P,T){
 const n=Q.n,pd=3.2*k,u=(s-2*pd)/(n+2),ox=x+pd+u,oy=y+pd+u,ov=u*.04;
 shape(c,{x,y,w:s,h:s,r:4.2*k,fill:'#ffffff',stroke:P.line,lw:.6*k});
 for(let r=0;r<n;r++){const row=Q.m[r];let a=-1;for(let q=0;q<=n;q++){const on=q<n&&row[q];if(on&&a<0)a=q;else if(!on&&a>=0){shape(c,{x:ox+a*u,y:oy+r*u,w:(q-a)*u+ov,h:u+ov,fill:'#0b1220'});a=-1;}}}
 if(T){const cx=x+s/2;c.textAlign='center';c.fillStyle=P.brand;
  if(k<.9){c.font=`700 4.4px ${F.ui}`;ls(c,.3);c.fillText('SCAN TO ATTEND REAL QUIZ',cx,y+s+6.8);}
  else{c.font=`700 ${5.2*k}px ${F.ui}`;ls(c,.45*k);c.fillText('ATTEND REAL QUIZ',cx,y+s+7.4*k);
   c.fillStyle=P.lab;c.font=`600 ${4.5*k}px ${F.ui}`;ls(c,.15*k);c.fillText('by scanning this QR code',cx,y+s+13.4*k);}
  ls(c,0);c.textAlign='left';}
}
function paint(c,ox,S,pi,pages,P,im,oy){
 const{M,k,mx,hl,foot}=dims(),W=M.w,H=M.h,pg=pages[pi],sec=pg.sec,sz=sizes(),cw=W-2*mx,L=LAYER,
  T=L==='all'||L==='txt',BGL=L==='all'||L==='back';
 OXG=ox;
 c.save();c.setTransform(S,0,0,S,ox*S,-(oy||0));c.beginPath();c.rect(0,0,W,H);c.clip();c.textBaseline='alphabetic';
 if(BGL){c.fillStyle='#fff';c.fillRect(0,0,W,H);}
 if(BGL&&st.color&&im){c.save();c.setTransform(S,0,0,S,ox*S,0);
  c.drawImage(im,0,0,W,W);
  const t=document.createElement('canvas');t.width=Math.ceil(W*S);t.height=Math.ceil(H*S);const q=t.getContext('2d');
  q.setTransform(S,0,0,S,0,0);q.drawImage(im,0,H-W,W,W);q.globalCompositeOperation='destination-in';
  const gr=q.createLinearGradient(0,H-W,0,W);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');q.fillStyle=gr;q.fillRect(0,0,W,H);
  c.setTransform(1,0,0,1,ox*S,0);c.drawImage(t,0,0);c.restore();}
 /* watermark + ghost Arabic: drawn solid on a scratch canvas, then laid on the page with one opacity,
    so overlapping strokes (e.g. the dots of the Arabic letters) can no longer double up and turn darker */
 if(L==='all'||L==='back'){
  const sc=document.createElement('canvas');sc.width=Math.ceil(W*S);sc.height=Math.ceil(H*S);const q=sc.getContext('2d');
  q.setTransform(S,0,0,S,0,0);q.textBaseline='alphabetic';
  q.save();q.rotate(-Math.PI/6);const dx=185*k,dy=74*k,s=22*k;
  for(let r=0,y=0;y<.5*W+.866*H+dy;r++,y+=dy)for(let x=-.5*H-dx+(r&1?dx/2:0);x<.866*W+dx;x+=dx)lockup(q,x,y,s,P.L,false);
  q.restore();
  c.save();c.setTransform(1,0,0,1,ox*S,0);c.globalAlpha=P.wma;c.drawImage(sc,0,0);c.restore();
  const gc=pcol(P.ghost);q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,sc.width,sc.height);q.setTransform(S,0,0,S,0,0);
  q.direction='rtl';q.textAlign='right';{const fs=W*.46;q.font=`700 ${fs}px ${F.ar}`;q.fillStyle=`rgb(${gc[0]},${gc[1]},${gc[2]})`;q.fillText('إقرأ',W*1.005,H-fs*.3-H*.008);}
  c.save();c.setTransform(1,0,0,1,ox*S,0);c.globalAlpha=gc[3];c.drawImage(sc,0,0);c.restore();
  sc.width=sc.height=0;}
 /* header: logo (left) - set number (middle, Times New Roman bold) - book name (right) */
 const ls0=34*k;
 if(T)lockup(c,mx*.55,15*k,ls0,P.L,true);
 const QRV=(pi===0&&st.qr!==false&&DOC&&DOC.qrUrl&&window.IQQL)?(()=>{try{return IQQL.matrix(DOC.qrUrl);}catch(e){return null;}})():null,QRP=Math.max(46*k,36),RX=W-mx*.55-(QRV?QRP+9*k:0);
 if(T){c.textAlign='center';c.fillStyle=P.ink;c.font=`700 ${26*k}px ${TNR}`;ls(c,0);c.fillText(sec.label,W/2,hl*.64);
  const lw=QRV?c.measureText(sec.label).width:0,room=QRV?Math.max(30*k,RX-(W/2+lw/2)-8*k):0;
  const fit=(txt,sz,sp,wt)=>{if(!QRV)return[sz,sp];c.font=`${wt} ${sz}px ${F.ui}`;ls(c,sp);const w=c.measureText(String(txt||'')).width;if(w<=room)return[sz,sp];const f=Math.max(.62,room/w);return[sz*f,sp*f];};
  c.textAlign='right';c.fillStyle=P.brand;
  {const bk=DOC.book.toUpperCase(),bf=fit(bk,8*k,1.6*k,700);c.font=`700 ${bf[0]}px ${F.ui}`;ls(c,bf[1]);c.fillText(bk,RX,hl*.46);}
  c.fillStyle=P.lab;
  {const sf=fit(sec.sub,7.6*k,1.2*k,600);c.font=`600 ${sf[0]}px ${F.ui}`;ls(c,sf[1]);c.fillText(sec.sub,RX,hl*.46+11*k);}
  ls(c,0);c.textAlign='left';}
 if(QRV)qrBadge(c,QRV,W-mx*.55-QRP,3*k,QRP,k,P,T);
 shape(c,{x:mx*.55,y:hl,w:W-mx*1.1,h:1.1*k,fill:P.frame});
 if(L==='all'||L==='txt'||L==='rec')pg.e.forEach(({it,y,part,cont})=>{if(it.k==='day')drawDay(c,it,mx,y,cw,sz,P);else if(it.k==='pr')prItem(c,it,mx,y,cw,sz,P,true);else if(it.k==='p')entry(c,it.w,0,mx,y,cw,sz,P,true,'B',false);else entry(c,it.w,it.n-1,mx,y,cw,sz,P,true,part,cont);});
 /* footer: e-mail on the left, page number on the right, same line */
 shape(c,{x:mx*.55,y:H-foot,w:W-mx*1.1,h:1.1*k,fill:P.frame});
 if(T){const fy=H-foot*.4,fx0=mx*.55,fx1=W-mx*.55;
  c.textAlign='left';c.font=`600 ${8*k}px ${F.ui}`;c.fillStyle=P.lab;ls(c,.3*k);c.fillText(EMAIL,fx0,fy);const ew=c.measureText(EMAIL).width;
  c.textAlign='right';c.font=`700 ${9.5*k}px ${F.ui}`;c.fillStyle=P.ink;ls(c,0);const pgt='Page '+pg.no+' of '+pg.of;c.fillText(pgt,fx1,fy);const pgw=c.measureText(pgt).width;
  const mid='IQRA VOCAB  \u00B7  '+DOC.book.toUpperCase()+'  \u00B7  '+sec.label.toUpperCase();c.font=`600 ${7*k}px ${F.ui}`;ls(c,.6*k);const mw=c.measureText(mid).width;
  if(W/2-mw/2>fx0+ew+10*k&&W/2+mw/2<fx1-pgw-10*k){c.textAlign='center';c.fillStyle=P.lab;c.fillText(mid,W/2,fy);}
  ls(c,0);c.textAlign='left';}
 c.restore();
}

/* ---------- PDF engine ----------
   Like a document exported from Word: rules, boxes and pills are real vector shapes; text is drawn as 1-bit 600 dpi
   stencil layers (one per ink colour) that stay razor sharp at any zoom, and the faint watermark / artwork are shared
   between pages. That keeps the file small (a few hundred KB per page at most) while nothing is blurry. */
const RES=600;
function PdfW(){const enc=new TextEncoder(),objs=[];let n=0;
 this.alloc=()=>++n;
 this.put=(id,dict,stream)=>{objs[id]={d:dict,s:stream==null?null:(typeof stream==='string'?enc.encode(stream):stream)};};
 this.build=(root)=>{const parts=[],xr=[];let off=0;const add=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);off+=b.length;};
  add('%PDF-1.5\n%\xE2\xE3\xCF\xD3\n');
  for(let i=1;i<=n;i++){const o=objs[i];xr[i]=off;
   if(o.s){add(i+' 0 obj\n<<'+o.d+'/Length '+o.s.length+'>>\nstream\n');add(o.s);add('\nendstream\nendobj\n');}
   else add(i+' 0 obj\n<<'+o.d+'>>\nendobj\n');}
  const xo=off;let x='xref\n0 '+(n+1)+'\n0000000000 65535 f \n';for(let i=1;i<=n;i++)x+=String(xr[i]).padStart(10,'0')+' 00000 n \n';
  add(x+'trailer\n<</Size '+(n+1)+'/Root '+root+' 0 R/Info 3 0 R>>\nstartxref\n'+xo+'\n%%EOF');
  return new Blob(parts,{type:'application/pdf'});};}
const f2=v=>(+v.toFixed(3)).toString();
const CC_W='00110101,000111,0111,1000,1011,1100,1110,1111,10011,10100,00111,01000,001000,000011,110100,110101,101010,101011,0100111,0001100,0001000,0010111,0000011,0000100,0101000,0101011,0010011,0100100,0011000,00000010,00000011,00011010,00011011,00010010,00010011,00010100,00010101,00010110,00010111,00101000,00101001,00101010,00101011,00101100,00101101,00000100,00000101,00001010,00001011,01010010,01010011,01010100,01010101,00100100,00100101,01011000,01011001,01011010,01011011,01001010,01001011,00110010,00110011,00110100,11011,10010,010111,0110111,00110110,00110111,01100100,01100101,01101000,01100111,011001100,011001101,011010010,011010011,011010100,011010101,011010110,011010111,011011000,011011001,011011010,011011011,010011000,010011001,010011010,011000,010011011,00000001000,00000001100,00000001101,000000010010,000000010011,000000010100,000000010101,000000010110,000000010111,000000011100,000000011101,000000011110,000000011111'.split(','),CC_B='0000110111,010,11,10,011,0011,0010,00011,000101,000100,0000100,0000101,0000111,00000100,00000111,000011000,0000010111,0000011000,0000001000,00001100111,00001101000,00001101100,00000110111,00000101000,00000010111,00000011000,000011001010,000011001011,000011001100,000011001101,000001101000,000001101001,000001101010,000001101011,000011010010,000011010011,000011010100,000011010101,000011010110,000011010111,000001101100,000001101101,000011011010,000011011011,000001010100,000001010101,000001010110,000001010111,000001100100,000001100101,000001010010,000001010011,000000100100,000000110111,000000111000,000000100111,000000101000,000001011000,000001011001,000000101011,000000101100,000001011010,000001100110,000001100111,0000001111,000011001000,000011001001,000001011011,000000110011,000000110100,000000110101,0000001101100,0000001101101,0000001001010,0000001001011,0000001001100,0000001001101,0000001110010,0000001110011,0000001110100,0000001110101,0000001110110,0000001110111,0000001010010,0000001010011,0000001010100,0000001010101,0000001011010,0000001011011,0000001100100,0000001100101,00000001000,00000001100,00000001101,000000010010,000000010011,000000010100,000000010101,000000010110,000000010111,000000011100,000000011101,000000011110,000000011111'.split(',');
/* CCITT Group 4 (T.6) encoder: the 1-bit text layers shrink 3-4x compared to Flate and every PDF viewer decodes it natively */
const G4T=[CC_W,CC_B].map(a=>a.map(s=>[parseInt(s,2),s.length]));
function g4(d,W,H,rb){
 let buf=new Uint8Array(Math.max(4096,(rb*H>>3)+1024)),pos=0,acc=0,nb=0;
 const put=(code,len)=>{acc=(acc<<len)|code;nb+=len;while(nb>=8){if(pos>=buf.length){const n=new Uint8Array(buf.length*2);n.set(buf);buf=n;}buf[pos++]=(acc>>(nb-8))&255;nb-=8;}acc&=(1<<nb)-1;};
 const run=(len,col)=>{const T=G4T[col];while(len>=2560){put(T[103][0],T[103][1]);len-=2560;}if(len>=64){const m=len&~63,e=T[m<1792?63+m/64:91+(m-1792)/64];put(e[0],e[1]);len-=m;}put(T[len][0],T[len][1]);};
 const px=(row,o,x)=>(row[o+(x>>3)]>>(7-(x&7)))&1;  /* 1 = white, 0 = ink */
 let ref=[W,W,W,W],cur;
 const changes=(o)=>{const ch=[];let col=1,x=0;while(x<W){/* find next pixel of the other colour */
   const want=col^1;let y=x;
   while(y<W){if((y&7)===0&&y+8<=W){const b=d[o+(y>>3)];if(col===1?b===255:b===0){y+=8;continue;}}
    if(px(d,o,y)===want)break;y++;}
   if(y>=W)break;ch.push(y);col=want;x=y;}
  ch.push(W,W,W,W);return ch;};
 for(let r=0;r<H;r++){cur=changes(r*rb);
  let a0=-1,col=0,bs=0;/* col 0 = white run */
  while(a0<W){
   let ai=0;while(cur[ai]<=a0&&cur[ai]<W)ai++;if((ai&1)!==col)ai++;
   const a1=cur[ai]<W?cur[ai]:W;
   let j=Math.max(bs-2,0);while(true){if(ref[j]>a0&&(j&1)===col)break;if(ref[j]>=W&&(j&1)===col)break;j++;}
   bs=j;const b1=ref[j]<W?ref[j]:W,b2=ref[j+1]<W?ref[j+1]:W;
   if(b2<a1){put(1,4);a0=b2;}
   else{const dlt=a1-b1;
    if(dlt>=-3&&dlt<=3){
     put(({'-3':2,'-2':2,'-1':2,'0':1,'1':3,'2':3,'3':3})[dlt],({'-3':7,'-2':6,'-1':3,'0':1,'1':3,'2':6,'3':7})[dlt]);a0=a1;col^=1;}
    else{let ai2=ai+1;const a2=cur[ai2]<W?cur[ai2]:W;put(1,3);run(a1-(a0<0?0:a0),col);run(a2-a1,col^1);a0=a2;}}
  }
  ref=cur;}
 put(1,12);put(1,12);if(nb)put(0,8-nb);
 return buf.slice(0,pos);}

/* Ink classifier + CCITT encoder. It runs in background threads (a small pool of Web Workers) so the page keeps painting
   while earlier pages are being converted; if workers are unavailable it simply runs on the main thread. */
class Masker{
 constructor(Wp,Hp,th){this.Wp=Wp;this.Hp=Hp;this.rb=(Wp+7)>>3;this.th=th;this.cls=[];this.memo=new Map();}
 classOf(r,g,b){const key=(r<<16)|(g<<8)|b;let v=this.memo.get(key);if(v!==undefined)return v;const cls=this.cls;
  for(let i=0;i<cls.length;i++){const q=cls[i].rgb;if(Math.abs(q[0]-r)+Math.abs(q[1]-g)+Math.abs(q[2]-b)<=this.th){v=i;break;}}
  if(v===undefined){v=cls.length;cls.push({rgb:[r,g,b],data:new Uint8Array(this.rb*this.Hp).fill(255),n:0});}
  this.memo.set(key,v);return v;}
 band(d,y0,h){const Wp=this.Wp,rb=this.rb;let lk=-1,lc=null;
  for(let y=0;y<h;y++){let o=y*Wp*4;const ro=(y0+y)*rb;
   for(let x=0;x<Wp;x++,o+=4){if(d[o+3]<110)continue;const key=(d[o]<<16)|(d[o+1]<<8)|d[o+2];
    if(key!==lk){lk=key;lc=this.cls[this.classOf(d[o],d[o+1],d[o+2])];}
    lc.data[ro+(x>>3)]&=~(0x80>>(x&7));lc.n++;}}}
 finish(){return this.cls.filter(q=>q.n>0).map(q=>({rgb:q.rgb,bytes:g4(q.data,this.Wp,this.Hp,this.rb)}));}}
const POOL={ws:null,rr:0,seq:0,pend:new Map(),inflight:0,waiters:[],
 yld(){return new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>{c.port1.close();r();};c.port2.postMessage(0);});},
 pick(){if(this.ws===null){this.ws=[];try{
   const src='const CC_W='+JSON.stringify(CC_W)+',CC_B='+JSON.stringify(CC_B)+';const G4T=[CC_W,CC_B].map(a=>a.map(s=>[parseInt(s,2),s.length]));'+g4.toString()+';'+Masker.toString()+
    ';const jobs=new Map();let wc=null,wx=null;onmessage=e=>{const m=e.data;if(m.t==="init")jobs.set(m.id,new Masker(m.Wp,m.Hp,m.th));else if(m.t==="drop")jobs.delete(m.id);else if(m.t==="bmp"){const J=jobs.get(m.id);if(J){if(!wc||wc.width!==m.Wp){wc=new OffscreenCanvas(m.Wp,256);wx=wc.getContext(\"2d\",{willReadFrequently:true});}wx.clearRect(0,0,m.Wp,256);wx.drawImage(m.bmp,0,0);J.band(wx.getImageData(0,0,m.Wp,m.h).data,m.y0,m.h);}m.bmp.close();postMessage({ack:1});}else if(m.t==="band")jobs.get(m.id).band(new Uint8ClampedArray(m.buf),m.y0,m.h);else{const r=jobs.get(m.id).finish();jobs.delete(m.id);postMessage({id:m.id,cls:r},r.map(q=>q.bytes.buffer));}};';
   const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'})),n=Math.max(1,Math.min(8,(navigator.hardwareConcurrency||2)-1));
   for(let i=0;i<n;i++){const w=new Worker(url);w.onmessage=e=>{if(e.data.ack){POOL.inflight--;const q=POOL.waiters.splice(0);q.forEach(f=>f());return;}const p=POOL.pend.get(e.data.id);if(p){POOL.pend.delete(e.data.id);p(e.data.cls);}};w.onerror=()=>{POOL.ws=[];};this.ws.push(w);}
  }catch(e){this.ws=[];}}
  return this.ws.length?this.ws[this.rr++%this.ws.length]:null;}};
/* paint one layer onto a transparent canvas band by band and hand the pixels to the classifier; resolves once painting is
   done, with .p = promise of the finished 1-bit masks (one per ink colour) */
async function paintBands(draw,wPt,hPt,S,th,aborted){
 const Wp=Math.ceil(wPt*S),Hp=Math.ceil(hPt*S),BH=256,wk=POOL.pick(),fast=!!wk&&POOL.ws.length>=2&&typeof OffscreenCanvas!=='undefined'&&typeof OffscreenCanvas.prototype.transferToImageBitmap==='function',
  cv=fast?new OffscreenCanvas(Wp,BH):document.createElement('canvas');if(!fast){cv.width=Wp;cv.height=BH;}
 const c=cv.getContext('2d',fast?undefined:{willReadFrequently:true}),id=++POOL.seq,mk=wk?null:new Masker(Wp,Hp,th);
 if(wk)wk.postMessage({t:'init',id,Wp,Hp,th});
 try{for(let y0=0;y0<Hp;y0+=BH){if(aborted&&aborted())throw new Error('aborted');
  const h=Math.min(BH,Hp-y0);c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,Wp,BH);draw(c,y0);
  if(fast){const bmp=cv.transferToImageBitmap();POOL.inflight++;wk.postMessage({t:'bmp',id,y0,h,Wp,bmp},[bmp]);
   while(POOL.inflight>POOL.ws.length*3){if(aborted&&aborted())throw new Error('aborted');await new Promise(r=>POOL.waiters.push(r));}await POOL.yld();continue;}
  const d=c.getImageData(0,0,Wp,h).data;
  if(wk)wk.postMessage({t:'band',id,y0,h,buf:d.buffer},[d.buffer]);else mk.band(d,y0,h);
  await new Promise(r=>setTimeout(r,0));}}
 catch(e){if(wk)wk.postMessage({t:'drop',id});throw e;}
 if(!fast){cv.width=cv.height=0;}
 const p=wk?new Promise(res=>{POOL.pend.set(id,res);wk.postMessage({t:'done',id});}):Promise.resolve(mk.finish());
 return{p:p.then(cls=>({Wp,Hp,cls}))};}
async function buildPdf(sctx,prog,aborted){
 const chk=()=>{if(aborted&&aborted())throw new Error('aborted');};
 await loadFonts();chk();
 const M=MODES[st.mode],P=pal(),im=st.color?await artImage(st.theme).promise:null,pgs=paginate(sctx),N=pgs.length;
 const land=st.mode==='book'&&st.fold,sheets=land?N/2:N,pw=land?841.89:M.w,ph=land?595.28:M.h,gap=land?(841.89-2*M.w)/2:0;
 const S=RES/72,TH=st.color?90:150,pdf=new PdfW();
 const catalog=pdf.alloc(),pagesId=pdf.alloc(),info=pdf.alloc(),gsId=pdf.alloc();
 const gsMap=new Map(),gs=(fa,sa)=>{const key=f2(fa)+'_'+f2(sa);if(!gsMap.has(key))gsMap.set(key,{name:'G'+gsMap.size,fa,sa});return gsMap.get(key).name;};
 /* shared backdrop (identical on every page): white + artwork + watermark + ghost letters, one image, drawn once */
 const Sb=200/72,bcv=document.createElement('canvas');bcv.width=Math.round(M.w*Sb);bcv.height=Math.round(M.h*Sb);
 LAYER='back';try{paint(bcv.getContext('2d'),0,Sb,0,pgs,P,im,0);}finally{LAYER='all';}
 const bblob=await new Promise(r=>bcv.toBlob(r,'image/jpeg',.9)),bgId=pdf.alloc();
 pdf.put(bgId,'/Type/XObject/Subtype/Image/Width '+bcv.width+'/Height '+bcv.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode',new Uint8Array(await bblob.arrayBuffer()));bcv.width=bcv.height=0;
 const total=sheets*2;let step=0;const tick=lbl=>prog&&prog(++step,total,lbl);
 /* phase 1 (main thread): vector shapes + paint the text of every page; the workers convert earlier pages meanwhile */
 const jobs=[];
 for(let s=0;s<sheets;s++){chk();
  const order=land?(()=>{const kk=Math.floor(s/2),front=s%2===0;return[front?N-1-2*kk:2*kk+1,front?2*kk:N-2-2*kk];})():[s];
  const oxs=land?[gap,gap+M.w]:[0];
  let shapes='';
  order.forEach((pi,j)=>{REC=[];LAYER='rec';try{paint(document.createElement('canvas').getContext('2d'),oxs[j],1,pi,pgs,P,im,0);}finally{LAYER='all';}
   shapes+=REC.map(o=>shapeOps(o,ph,gs)).join('');REC=null;});
  const job=await paintBands((c,y0)=>{LAYER='txt';try{order.forEach((pi,j)=>paint(c,oxs[j],S,pi,pgs,P,im,y0));}finally{LAYER='all';}},pw,ph,S,TH,aborted);
  jobs.push({shapes,oxs,p:job.p});tick('Page '+(s+1)+' / '+sheets);}
 /* phase 2: collect the converted pages and write the file */
 const kids=[];
 for(let s=0;s<sheets;s++){chk();const{shapes,oxs}=jobs[s],m=await jobs[s].p,ids=[];
  let cs='';oxs.forEach(ox=>{cs+=`q ${f2(M.w)} 0 0 ${f2(M.h)} ${f2(ox)} ${f2(ph-M.h)} cm /Xbg Do Q\n`;});
  cs+=shapes;
  for(const q of m.cls){const id=pdf.alloc();ids.push(id);
   pdf.put(id,'/Type/XObject/Subtype/Image/Width '+m.Wp+'/Height '+m.Hp+'/ImageMask true/BitsPerComponent 1/Interpolate true/Filter/CCITTFaxDecode/DecodeParms<</K -1/Columns '+m.Wp+'/Rows '+m.Hp+'>>',q.bytes);
   cs+=`q /${gs(1,1)} gs ${q.rgb.map(v=>f2(v/255)).join(' ')} rg ${f2(pw)} 0 0 ${f2(ph)} 0 0 cm /X${id} Do Q\n`;}
  const cid=pdf.alloc(),pid=pdf.alloc();
  pdf.put(cid,'',cs);
  pdf.put(pid,'/Type/Page/Parent '+pagesId+' 0 R/MediaBox[0 0 '+f2(pw)+' '+f2(ph)+']/Contents '+cid+' 0 R/Resources<</XObject<<'+ids.map(q=>'/X'+q+' '+q+' 0 R').join('')+'/Xbg '+bgId+' 0 R>>/ExtGState '+gsId+' 0 R>>');
  kids.push(pid);jobs[s]=null;tick('Saving '+(s+1)+' / '+sheets);}
 pdf.put(catalog,'/Type/Catalog/Pages '+pagesId+' 0 R/Lang(en)');
 pdf.put(pagesId,'/Type/Pages/Count '+kids.length+'/Kids['+kids.map(k=>k+' 0 R').join(' ')+']');
 pdf.put(info,'/Title('+DOC.title.replace(/[()\\]/g,'')+')/Creator(IQRA VOCAB)/Producer(IQRA VOCAB)');
 pdf.put(gsId,[...gsMap.values()].map(g=>'/'+g.name+'<</ca '+f2(g.fa)+'/CA '+f2(g.sa)+'>>').join('') );
 return pdf.build(catalog);}
function rrPath(x,y,w,h,r,H){y=H-y-h;if(!r)return`${f2(x)} ${f2(y)} ${f2(w)} ${f2(h)} re\n`;r=Math.min(r,w/2,h/2);const q=.5523*r,X=x+w,Y=y+h;
 return`${f2(x+r)} ${f2(y)} m ${f2(X-r)} ${f2(y)} l ${f2(X-r+q)} ${f2(y)} ${f2(X)} ${f2(y+r-q)} ${f2(X)} ${f2(y+r)} c ${f2(X)} ${f2(Y-r)} l ${f2(X)} ${f2(Y-r+q)} ${f2(X-r+q)} ${f2(Y)} ${f2(X-r)} ${f2(Y)} c ${f2(x+r)} ${f2(Y)} l ${f2(x+r-q)} ${f2(Y)} ${f2(x)} ${f2(Y-r+q)} ${f2(x)} ${f2(Y-r)} c ${f2(x)} ${f2(y+r)} l ${f2(x)} ${f2(y+r-q)} ${f2(x+r-q)} ${f2(y)} ${f2(x+r)} ${f2(y)} c h\n`;}
function shapeOps(o,H,gs){let s='q\n';
 if(o.clip)s+=rrPath(o.clip.x,o.clip.y,o.clip.w,o.clip.h,o.clip.r,H)+'W n\n';
 s+=rrPath(o.x,o.y,o.w,o.h,o.r,H);
 const fc=o.fill&&pcol(o.fill),sc=o.stroke&&pcol(o.stroke),rgb=a=>a.slice(0,3).map(v=>f2(v/255)).join(' ');
 s+=`/${gs(fc?fc[3]:1,sc?sc[3]:1)} gs `;
 if(fc)s+=rgb(fc)+' rg ';if(sc)s+=rgb(sc)+' RG '+f2(o.lw||1)+' w ';
 s+=(fc&&sc?'B':fc?'f':'S')+'\nQ\n';return s;}

/* ---------- fonts ---------- */
let fontsP=null;
function loadFonts(){return fontsP||(fontsP=Promise.all([
 '700 40px "VF Ragnar Gothic"','500 20px "VF Hasan Uttaradhikar"','700 20px "VF Hasan Uttaradhikar"',
 '400 20px "VF Literata"','500 20px "VF Literata"','600 20px "VF Literata"','italic 400 20px "VF Literata"','700 100px "Noorehira"',
 '600 20px "Instrument Sans"','700 20px "Instrument Sans"'].map(d=>document.fonts.load(d,'abc \u0987\u09AC\u09BE \u0627\u0642\u0631\u0623').catch(()=>{}))).then(()=>document.fonts.ready).catch(()=>{}));}

/* ---------- content: Word Smart 1 / 2, GRE 333 and Barron's 1100 turned into printable sections ---------- */
const J=id=>JSON.parse(document.getElementById(id).textContent);
let SRC=null;
function src(){if(SRC)return SRC;
 const D1=J('data'),D2=J('data2'),D3=J('data3'),D4=J('data4'),D5=J('data5');
 SRC={fol:[{name:'Word Smart 1',ref:'ws1',words:D1.words,rel:J('rel')},{name:'Word Smart 2',ref:'ws2',words:D2.words,rel:J('rel2')},null,
  {name:"Barron's 333",ref:'gre333',words:D3.words,rel:{}},{name:'IBA Words!',ref:'ibaqbank',words:D4.words,rel:{}},{name:"Magoosh's 1000",ref:'magoosh1000',words:D5.words,rel:J('rel5')}],bd:J('bdata'),bref:null};try{var _s=window.__SC501,_a=window.__IQAPP;if(_s&&_a){var _i=_a.FOLDERS.indexOf(_s.f);if(_i>=0)SRC.fol[_i]={name:'501 Sentence Completion',ref:'sc501',words:_s.arr,rel:{}};}}catch(e){}
 try{var _m=window.__MN,_ma=window.__IQAPP;if(_m&&_ma){var _mi=_m.fi();if(_mi>=0){var _mf=_ma.FOLDERS[_mi];SRC.fol[_mi]={name:_mf.name,ref:_m.ref,words:_mf.words,rel:_mf.rel};}}}catch(e){}
 try{var _b8=window.__B8,_ba8=window.__IQAPP;if(_b8&&_ba8){var _bi8=_b8.fi();if(_bi8>=0){var _bf8=_ba8.FOLDERS[_bi8];SRC.fol[_bi8]={name:_bf8.name,ref:_b8.ref,words:_bf8.words,rel:_bf8.rel};}}}catch(e){}
 try{var _tx=window.__IQAPP;if(_tx){var _ti=_tx.FOLDERS.findIndex(function(f){return f.id==='toefl-sat-extra'});if(_ti>=0){var _tf=_tx.FOLDERS[_ti];SRC.fol[_ti]={name:_tf.name,ref:'toeflsat',words:_tf.words,rel:_tf.rel||{}};}}}catch(e){}
 return SRC;}
const SZ=25,BOOKN="Barron's 1100";
const nameOf=(fi,e)=>typeof e==='number'?src().fol[fi].words[e].w.toLowerCase():e.w;
const closestOf=(fi,w)=>{const r=src().fol[fi].rel[w.i];return r&&r.s?r.s.map(e=>nameOf(fi,e)):[];};
/* ===== IQRA PDF OPTIONS: every word detail can be switched on / off, per folder; defaults = the PDF as it always was ===== */
const FN={0:'Word Smart 1',1:'Word Smart 2',2:"Barron's 1100",3:"Barron's 333",4:'IBA Words!',5:"Magoosh's 1000",11:'501 Sentence Completion',12:'Kaplan 52',13:"Manhattan's 500",15:"Barron's 800"};
let CURFI=-1,CURREF='';
const J0=id=>{try{return JSON.parse(document.getElementById(id).textContent)||{};}catch(e){return{};}};
let _NMG=null,_NMN=null,_CTX=null;
const mgNotes=()=>_NMG||(_NMG=J0('mgn-data').notes||{}),mnNotes=()=>_NMN||(_NMN=J0('mnn-data').notes||{});
const ctxSrc=()=>_CTX||(_CTX={ws1:J0('ws1ctx'),ws2:J0('ws2ctx'),g3:J0('gre333ctx'),mg:J0('mgctx')});
const nz2=x=>String(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,'');
const CTXORD={ws1:['ws1','ws2','g3','mg'],ws2:['ws2','ws1','g3','mg'],gre333:['g3','ws1','ws2','mg'],magoosh1000:['mg','ws1','ws2','g3']};
function ctxFor(word,raw){const S=ctxSrc(),k=String(word||'').trim().toLowerCase();
 if(CURREF==='ibaqbank'&&raw&&raw.c&&raw.c[0]&&raw.c[0].s)return raw.c[0].s.map(g=>g[1]).join('');
 for(const n of(CTXORD[CURREF]||['ws1','ws2','g3','mg'])){const o=S[n][k];if(o&&o.c)return o.c;}
 return'';}
const antOf=(fi,w)=>{const r=src().fol[fi].rel[w.i];return r&&r.a?r.a.map(e=>nameOf(fi,e)):[];};
function toWord(fi,w){
 let c=closestOf(fi,w),a=antOf(fi,w);
 if(!c.length&&w.ws&&w.ws.length){const seen=new Set();w.ws.forEach(([f,j])=>{const r=src().fol[f].rel[j];if(r&&r.s)r.s.forEach(e=>{const n=nameOf(f,e);if(!seen.has(n)){seen.add(n);c.push(n);}});});}
 if(!a.length&&w.ws&&w.ws.length){const seen=new Set();w.ws.forEach(([f,j])=>{const F2=src().fol[f];const r=F2&&F2.rel[j];if(r&&r.a)r.a.forEach(e=>{const n=nameOf(f,e);if(!seen.has(n)){seen.add(n);a.push(n);}});});}
 const k=nz2(w.w),al=[];(w.ws||[]).forEach(([f])=>{if(f!==CURFI&&FN[f]&&al.indexOf(FN[f])<0)al.push(FN[f]);});(w.rf||[]).forEach(n=>{if(al.indexOf(n)<0&&n!==FN[CURFI])al.push(n);});
 return{w:w.w,p:w.p,t:w.t,d:w.d,b:w.b,x:w.x||[],o:w.o||[],c,a,cx:ctxFor(w.w,w),mg:mgNotes()[k]||null,mn:mnNotes()[k]||null,tg:(w.tg||[]).join(' / '),al:al.join(', ')};}
function hdrCl(w){const S=(w.c||[]).slice(0,O.nSyn),A=O.nAnt?(w.a||[]).slice(0,O.nAnt):[],s=S.join('  \u00B7  '),a=A.join('  \u00B7  ');
 return S.length?s+(a?'     Opposite:  '+a:''):a;}
const hdrLbl=w=>((w.c||[]).slice(0,O.nSyn).length||!(O.nAnt&&(w.a||[]).length))?'Closest:  ':'Opposite:  ';
const ctxSents=(t,n)=>{t=String(t||'');const p=t.indexOf('\u0964')>=0?(t.match(/[^\u0964]+\u0964?/g)||[]):(t.match(/[^.!?]+[.!?]+["\u201D\u2019)]*|[^.!?]+$/g)||[t]);return(n>=9?p:p.slice(0,n)).join(' ').replace(/\s+/g,' ').trim();};
function xtra(c,w,x,y,cw,MS,ES,P,dr){
 const pad=MS*.8,lab=MS*.6,g=7,sw=cw-pad*2-5,els=ES*1.5,B=[],hlz=(p,px,bY,sz,fw)=>{shape(c,{x:px-1.2,y:bY-sz*.84,w:fw+2.4,h:sz*1.1,r:3,fill:P.hl});shape(c,{x:px-1.2,y:bY+sz*.2,w:fw+2.4,h:1.4,fill:P.amber});};
 if(O.ctx>0&&w.cx){const stem=String(w.w).toLowerCase().replace(/[^a-z]/g,''),CS=ES*1.02,cl2=CS*1.62,Lc=layCtx(c,ctxSents(w.cx,O.ctx),stem.slice(0,Math.max(4,stem.length-3))||'zzzz',CS,sw);
  B.push({h:pad*1.4+lab*1.5+Lc.lines.length*cl2+ES*.3,lab:'CONTEXT  \u00B7  \u09AA\u09CD\u09B0\u09B8\u0999\u09CD\u0997',bar:P&&P.ink2,draw:by=>{
   Lc.lines.forEach((ln,j)=>{let px=x+pad+5;const bY=by+CS*1.05+j*cl2;ln.forEach((p,wi)=>{if(wi)px+=Lc.sp;c.font=Lc.f(p);if(p.h)hlz(p,px,bY,CS,p.w);c.fillStyle=p.h?IQV31.col('pdf','mk',P.ink):IQV31.col('pdf','ex',P.ink);c.fillText(p.t,px,bY);px+=p.w;});});}});}
 [[O.mg,w.mg,"MAGOOSH'S NOTE"],[O.mn,w.mn,"MANHATTAN'S NOTE"]].forEach(([on,nt,lb])=>{if(!on||!nt||!nt.length)return;
  const parts=nt.map(n=>{const segs=(n.s||[]).map(s=>s[0]==='h'?['h',s[1]]:['t',s[1]]);const L=lay(c,toks(segs,''),ES,sw);return{t:n.t||'',L};});
  let h=pad*1.4+lab*1.5;parts.forEach(p=>{h+=(p.t?els:0)+p.L.lines.length*els+ES*.4;});
  B.push({h,lab:lb,bar:P&&P.amber,draw:by=>{let cy=by;parts.forEach(p=>{if(p.t){c.fillStyle=P.ink;c.font=`700 ${ES}px ${F.sent}`;c.fillText(p.t,x+pad+5,cy+ES*1.02);cy+=els;}
   p.L.lines.forEach((ln,j)=>{let px=x+pad+5;const bY=cy+ES*1.02+j*els;ln.forEach((wd,wi)=>{if(wi)px+=p.L.sp;wd.forEach(q=>{c.font=p.L.f(q.h);const pw2=c.measureText(q.t).width;if(q.h)hlz(q,px,bY,ES,pw2);c.fillStyle=q.h?IQV31.col('pdf','mk',P.ink):IQV31.col('pdf','ex',P.ink);c.fillText(q.t,px,bY);px+=pw2;});});});cy+=p.L.lines.length*els+ES*.4;});}});});
 const inf=[];if(O.tag&&w.tg)inf.push('Level:  '+w.tg);if(O.also&&w.al)inf.push('Also in:  '+w.al);
 if(inf.length){c.font=`500 ${ES}px ${F.ui}`;const T=wrap(c,inf.join('   \u00B7   '),sw);
  B.push({h:pad*1.4+lab*1.5+T.length*els+ES*.1,lab:'TAG  \u00B7  ALSO IN',bar:P&&P.lab,draw:by=>{c.fillStyle=P.ink2;c.font=`500 ${ES}px ${F.ui}`;T.forEach((t,j)=>c.fillText(t,x+pad+5,by+ES*1.02+j*els));}});}
 let tot=0;B.forEach(b=>{if(dr){shape(c,{x,y:y+tot,w:cw,h:b.h,r:8,fill:P.box,stroke:P.line,lw:.7});shape(c,{x,y:y+tot,w:3.2,h:b.h,fill:b.bar||P.brand,clip:{x,y:y+tot,w:cw,h:b.h,r:8}});
  c.fillStyle=P.lab;c.font=`600 ${lab}px ${F.ui}`;ls(c,1.4);c.textAlign='left';c.fillText(b.lab,x+pad+5,y+tot+pad*.8+lab);ls(c,0);b.draw(y+tot+pad*.8+lab*1.5);}tot+=b.h+g*.6;});
 return tot;}
function caps(spec){
 if(spec.k==='bar')return{n:0,syn:1,ant:1,glos:1,notes:1,ctx:1,mg:1,mn:1,tag:0,also:0};
 const R={n:0,syn:0,ant:0,glos:0,notes:0,ctx:0,mg:0,mn:0,tag:0,also:0},F2=src().fol[spec.fi];CURFI=spec.fi;CURREF=F2.ref;
 F2.words.forEach(w=>{const t=toWord(spec.fi,w);R.n++;if(t.c.length)R.syn++;if(t.a.length)R.ant++;if(t.o.length)R.notes++;if(t.cx)R.ctx++;if(t.mg)R.mg++;if(t.mn)R.mn++;if(t.tg)R.tag++;if(t.al)R.also++;if(t.x.some(e=>e.s.some(g=>g[0]==='g')))R.glos++;});
 return R;}
function rngOf(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
function shufR(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function practice(ws,seed,label){
 const r=rngOf((seed+1)*7919),n=Math.max(3,Math.min(O.pn,ws.length)),out=[{k:'brk'}],AL='ABCDEFGHIJKLMNOPQRSTUVWXYZ',keyL=[];
 let sec=0,qn=0;const T=t=>O.types.indexOf(t)>=0,pick=(a,k)=>shufR(a,r).slice(0,k),nm=w=>String(w.w).toLowerCase();
 const H=(a,b)=>out.push({k:'pr',t:'h2',a:AL[sec++],b:a,c:b}),Q=o=>{qn++;out.push(Object.assign({k:'pr',t:'q'},o));};
 const first=out.length;
 if(T('match')){const sel=pick(ws,n),rt=shufR(sel,r);H('Match each word with its meaning','প্রতিটি শব্দের সঠিক অর্থ মেলাও');
  sel.forEach((w,i)=>{qn++;out.push({k:'pr',t:'m',l:(i+1)+'.  '+nm(w),r:AL[i]+'.  '+rt[i].b});});
  keyL.push('Match:  '+sel.map((w,i)=>(i+1)+'-'+AL[rt.indexOf(w)]).join(', '));}
 if(T('fill')){const cand=ws.filter(w=>w.x.some(e=>e.s.some(g=>g[0]==='h'))),sel=pick(cand,Math.min(n,cand.length));
  if(sel.length){H('Fill in the blank (change the form if needed)','শূন্যস্থানে সঠিক শব্দ বসাও');
   out.push({k:'pr',t:'bank',a:shufR(sel,r).map(nm).join('   \u00B7   ')});const ks=[];
   sel.forEach((w,i)=>{const e=w.x.find(e=>e.s.some(g=>g[0]==='h'));let hw='';
    const txt=e.s.map(g=>{if(g[0]==='h'){hw=g[1];return'________';}return g[1];}).join('').replace(/\s+/g,' ').trim();
    Q({n:(i+1)+'.',text:txt});ks.push((i+1)+'-'+hw);});
   keyL.push('Fill:  '+ks.join(', '));}}
 if(T('bn2en')){const sel=pick(ws,n);H('Write the English word for each Bangla meaning','বাংলা অর্থ দেখে ইংরেজি শব্দটি লেখো');
  sel.forEach((w,i)=>Q({n:(i+1)+'.',text:w.b,ans:true}));keyL.push('Bangla to English:  '+sel.map((w,i)=>(i+1)+'-'+nm(w)).join(', '));}
 if(T('mcq')){const sel=pick(ws,n);H('Choose the word that matches the meaning','অর্থ অনুযায়ী সঠিক শব্দটি বেছে নাও');const ks=[];
  sel.forEach((w,i)=>{const d=pick(ws.filter(x=>x!==w),3),op=shufR([w].concat(d),r);Q({n:(i+1)+'.',text:w.d,opts:op.map((x,j)=>AL[j]+') '+nm(x))});ks.push((i+1)+'-'+AL[op.indexOf(w)]);});
  keyL.push('Meaning MCQ:  '+ks.join(', '));}
 if(T('close')){const cand=ws.filter(w=>w.c&&w.c.length),sel=pick(cand,Math.min(n,cand.length));
  if(sel.length){H('Choose the closest word','অর্থে সবচেয়ে কাছের শব্দটি বেছে নাও');const ks=[];
   sel.forEach((w,i)=>{const ok=w.c[0],bad=pick(ws.filter(x=>x!==w&&w.c.indexOf(nm(x))<0).map(nm),3),op=shufR([ok].concat(bad),r);
    Q({n:(i+1)+'.',text:'Closest in meaning to \u201C'+nm(w)+'\u201D?',opts:op.map((x,j)=>AL[j]+') '+x)});ks.push((i+1)+'-'+AL[op.indexOf(ok)]);});
   keyL.push('Closest:  '+ks.join(', '));}}
 if(T('en2bn')){const sel=pick(ws.filter(w=>w.b),n);if(sel.length){H('Write the Bangla meaning of each word','শব্দগুলোর বাংলা অর্থ লেখো');
   sel.forEach((w,i)=>Q({n:(i+1)+'.',text:nm(w),ans:true}));keyL.push('English to Bangla:  '+sel.map((w,i)=>(i+1)+'-'+w.b).join(', '));}}
 if(T('opp')){const sel=pick(ws.filter(w=>w.a&&w.a.length),n);if(sel.length){H('Choose the opposite word','বিপরীত অর্থের শব্দটি বেছে নাও');const ks=[];
   sel.forEach((w,i)=>{const ok=w.a[0],bad=pick(ws.filter(x=>x!==w&&w.a.indexOf(nm(x))<0).map(nm).filter(x=>x!==ok),3),op=shufR([ok].concat(bad),r);
    Q({n:(i+1)+'.',text:'Opposite in meaning to \u201C'+nm(w)+'\u201D?',opts:op.map((x,j)=>AL[j]+') '+x)});ks.push((i+1)+'-'+AL[op.indexOf(ok)]);});keyL.push('Opposite:  '+ks.join(', '));}}
 if(T('odd')){const sel=pick(ws.filter(w=>w.c&&w.c.length>=3),n);if(sel.length){H('Find the odd one out','যে শব্দটি দলের সাথে মেলে না সেটি বেছে নাও');const ks=[];
   sel.forEach((w,i)=>{const syn=pick(w.c,3),odd=pick(ws.filter(x=>x!==w&&w.c.indexOf(nm(x))<0&&!(x.c||[]).some(y=>w.c.indexOf(y)>=0)).map(nm),1)[0];if(!odd)return;const op=shufR([odd].concat(syn),r);
    Q({n:(i+1)+'.',text:'Which word is not close in meaning to \u201C'+nm(w)+'\u201D?',opts:op.map((x,j)=>AL[j]+') '+x)});ks.push((i+1)+'-'+AL[op.indexOf(odd)]);});if(ks.length)keyL.push('Odd one out:  '+ks.join(', '));else{out.pop();sec--;}}}
 if(out.length===first)return[];
 out.splice(1,0,{k:'pr',t:'h1',a:'PRACTICE',b:label+'  \u00B7  '+qn+' questions'});
 if(O.key&&keyL.length)out.push({k:'pr',t:'key',lines:keyL});
 return out;}
const bnTest=t=>/[\u0980-\u09FF]/.test(t);
function prItem(c,it,x,y,cw,sz,P,dr){
 const MS=sz.mean,ES=sz.ex,lh=ES*1.6,y0=y,fnt=(t,s2,wt)=>`${wt||400} ${s2}px ${bnTest(t)?F.bn:F.sent}`;c.textAlign='left';
 if(it.t==='h1'){const h=MS*3.2;
  if(dr){shape(c,{x,y,w:cw,h,r:h/2,fill:P.pill,stroke:P.line,lw:.7});c.fillStyle=P.brand;c.font=`700 ${MS*.9}px ${F.ui}`;ls(c,1.6);c.fillText(it.a,x+h*.55,y+h*.62);const tw=c.measureText(it.a).width;ls(c,0);
   c.fillStyle=P.ink;c.font=`700 ${MS*1.18}px ${F.word}`;c.fillText(it.b,x+h*.55+tw+MS*1.2,y+h*.64);}
  return h+MS*.9;}
 if(it.t==='h2'){const h=MS*2.1;
  if(dr){const d=h*.9;shape(c,{x,y:y+h*.05,w:d,h:d,r:d/2,fill:P.brand});c.fillStyle='#fff';c.font=`700 ${MS*.95}px ${F.ui}`;c.textAlign='center';c.fillText(it.a,x+d/2,y+h*.05+d*.68);c.textAlign='left';
   c.fillStyle=P.ink;c.font=`700 ${MS*1.05}px ${F.ui}`;c.fillText(it.b,x+d+MS*.7,y+h*.66);}
  return h+MS*.45;}
 if(it.t==='m'){const lw=cw*.36,rx=x+cw*.42,rw=cw*.58;
  c.font=fnt(it.l,ES*1.05,500);const A=wrap(c,it.l,lw);c.font=fnt(it.r,ES,400);const B=wrap(c,it.r,rw);const n=Math.max(A.length,B.length),h=n*lh+ES*.35;
  if(dr){c.fillStyle=P.ink;c.font=fnt(it.l,ES*1.05,500);A.forEach((t,i)=>c.fillText(t,x,y+ES*1.05+i*lh));c.fillStyle=IQV31.col('pdf','bn',P.brand);c.font=fnt(it.r,ES,400);B.forEach((t,i)=>c.fillText(t,rx,y+ES*1.05+i*lh));
   shape(c,{x:x+cw*.3,y:y+ES*.95,w:cw*.09,h:.5,fill:P.line});}
  return h;}
 if(it.t==='q'){const nw=ES*2.4,tw=cw-nw;c.font=fnt(it.text,ES*1.05,400);const T=wrap(c,it.text,tw);
  c.font=`500 ${ES}px ${F.ui}`;const O2=it.opts?wrap(c,it.opts.join('  \u00B7  '),tw):[];
  const h=T.length*lh+O2.length*lh+(it.ans?lh*.9:0)+ES*.55;
  if(dr){c.fillStyle=P.brand;c.font=`700 ${ES}px ${F.ui}`;c.fillText(it.n,x,y+ES*1.05);
   c.fillStyle=IQV31.col('pdf','ex',P.ink);c.font=fnt(it.text,ES*1.05,400);T.forEach((t,i)=>c.fillText(t,x+nw,y+ES*1.05+i*lh));
   c.fillStyle=P.ink2;c.font=`500 ${ES}px ${F.ui}`;O2.forEach((t,i)=>c.fillText(t,x+nw,y+ES*1.05+(T.length+i)*lh));
   if(it.ans)shape(c,{x:x+nw,y:y+T.length*lh+lh*.75,w:cw*.4,h:.7,fill:P.line});}
  return h;}
 if(it.t==='bank'){const pd=MS*.8;c.font=`600 ${ES*1.05}px ${F.sent}`;const T=wrap(c,it.a,cw-pd*2),h=pd*1.6+MS*.9+T.length*lh;
  if(dr){shape(c,{x,y,w:cw,h,r:8,fill:P.pill,stroke:P.line,lw:.7});c.fillStyle=P.lab;c.font=`600 ${MS*.6}px ${F.ui}`;ls(c,1.4);c.fillText('WORD BANK',x+pd,y+pd*.9+MS*.5);ls(c,0);
   c.fillStyle=P.ink;c.font=`600 ${ES*1.05}px ${F.sent}`;c.textAlign='center';T.forEach((t,i)=>c.fillText(t,x+cw/2,y+pd*.9+MS*1.3+ES+i*lh));c.textAlign='left';}
  return h+MS*.6;}
 if(it.t==='key'){const pd=MS*.8,s2=ES*.9;c.font=`500 ${s2}px ${F.sent}`;const T=[];it.lines.forEach(l=>wrap(c,l,cw-pd*2).forEach(t=>T.push(t)));const h=pd*1.6+MS*.9+T.length*s2*1.5;
  if(dr){shape(c,{x,y,w:cw,h,r:8,fill:P.box,stroke:P.line,lw:.7});shape(c,{x,y,w:3.2,h,fill:P.amber,clip:{x,y,w:cw,h,r:8}});c.fillStyle=P.lab;c.font=`600 ${MS*.6}px ${F.ui}`;ls(c,1.4);c.fillText('ANSWER KEY',x+pd+4,y+pd*.9+MS*.5);ls(c,0);
   c.fillStyle=P.ink2;c.font=`500 ${s2}px ${F.sent}`;T.forEach((t,i)=>c.fillText(t,x+pd+4,y+pd*.9+MS*1.3+s2+i*s2*1.5));}
  return h+MS*.4;}
 return 0;}
function layCtx(c,text,stem,size,maxW){
 const re=new RegExp('^[\\"\u201C\u2018(\u0027]*'+stem,'i'),toks=text.split(/\s+/).filter(Boolean).map(t=>({t,bn:bnTest(t),h:/[A-Za-z]/.test(t)&&re.test(t)}));
 const f=p=>`${p.h?700:400} ${size}px ${p.bn?F.bn:F.sent}`;c.font=`400 ${size}px ${F.bn}`;const sp=c.measureText(' ').width,lines=[];let ln=[],lw=0;
 for(const p of toks){c.font=f(p);p.w=c.measureText(p.t).width;if(ln.length&&lw+sp+p.w>maxW){lines.push(ln);ln=[];lw=0;}lw+=(ln.length?sp:0)+p.w;ln.push(p);}
 if(ln.length)lines.push(ln);return{lines,sp,f};}
function wsSec(fi,s){
 const F=src().fol[fi],ws=F.words.slice(s*SZ,s*SZ+SZ);
 return{label:'Set '+(s+1),sub:ws.length+' WORDS',items:ws.map((w,i)=>({k:'w',n:i+1,w:toWord(fi,w)}))};}
/* Barron's helpers (same rules as the app: a word that is also in Word Smart uses the Word Smart details) */
const bNorm=x=>(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,'');
function bRefs(word){const S=src();
 if(!S.bref){S.bref={};[0,1].forEach(fi=>S.fol[fi].words.forEach(w=>{const k=bNorm(w.w);(S.bref[k]=S.bref[k]||[]).push({fi,w});}));}
 return S.bref[bNorm(word)]||[];}
const noBn=t=>String(t||'').replace(/\s*\([^()]*[\u0980-\u09FF][^()]*\)/g,'');
function exFor(word,D){
 if(!D||!D.p)return[];
 const txt=noBn(D.p),stem=word.slice(0,Math.max(4,word.length-3)).toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),re=new RegExp('\\b('+stem+')\\w*','i');
 const parts=txt.match(/[^.!?]+[.!?]+["\u201D\u2019)]*|[^.!?]+$/g)||[],out=[];
 for(const p of parts){const s=p.trim();if(!s)continue;const m=re.exec(s);if(!m)continue;
  const segs=[];if(m.index>0)segs.push(['t',s.slice(0,m.index)]);segs.push(['h',m[0]]);
  const rest=s.slice(m.index+m[0].length);if(rest)segs.push(['t',rest]);
  out.push({s:segs,n:1,l:0});if(out.length>=2)break;}
 return out;}
function barWord(x,D){
 const r=bRefs(x.w);
 if(r.length)return toWord(r[0].fi,r[0].w);
 return{w:x.w,p:x.p||'',t:'',d:x.d,b:x.b,x:exFor(x.w,D),o:[],c:[]};}
function passWord(D){
 const txt=noBn(D.p),stems=D.words.map(x=>x.w.slice(0,Math.max(4,x.w.length-3)).toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
 const re=new RegExp('\\b('+stems.join('|')+')\\w*','gi'),segs=[];let last=0,m;
 while((m=re.exec(txt))){if(m.index>last)segs.push(['t',txt.slice(last,m.index)]);segs.push(['h',m[0]]);last=m.index+m[0].length;if(m[0].length===0)re.lastIndex++;}
 if(last<txt.length)segs.push(['t',txt.slice(last)]);
 return{w:'',lbl:'READING PASSAGE  \u00B7  '+String(D.t||'').toUpperCase(),x:[{s:segs,n:1,l:0}],o:[]};}
function idiomWord(I,n){return{w:I.i,p:'',t:'idiom',d:I.m||'',b:I.b||'',x:I.x?[{s:[['t',noBn(I.x)]],n:1,l:0}]:[],o:[],c:[],num:'I'+n};}
function barSec(wk,withPass){
 const W=src().bd[wk-1],items=[];let n=0,ni=0;
 W.days.forEach((D,di)=>{
  items.push({k:'day',t:'DAY '+(di+1),s:D.t||'Lesson'});
  D.words.forEach(x=>{n++;items.push({k:'w',n,w:barWord(x,D)});});
  if(withPass&&D.p)items.push({k:'p',n:0,w:passWord(D)});
  if(D.id){ni++;items.push({k:'w',n:0,w:idiomWord(D.id,ni)});}});
 return{label:bwl(wk),sub:n+' WORDS  \u00B7  '+ni+' IDIOMS',items};}

/* ---------- what a button opens: which book, which sets / weeks, and whether the choice is locked ---------- */
function ctxOf(spec){
 if(spec.k==='bar'){const n=src().bd.length;return{key:'bar',book:BOOKN,ref:'barrons1100',unit:'Week',n,hue:s=>Math.round((s*360/n+212)%360)};}
 const F=src().fol[spec.fi],n=Math.ceil(F.words.length/SZ);
 return{key:F.ref,book:F.name,ref:F.ref,unit:'Set',n,hue:s=>Math.round((s*360/n+212)%360)};}
function rangeTxt(a){a=a.slice().sort((x,y)=>x-y).map(v=>v+1);const o=[];for(let i=0;i<a.length;){let j=i;while(j+1<a.length&&a[j+1]===a[j]+1)j++;o.push(j>i?a[i]+'-'+a[j]:String(a[i]));i=j+1;}return o.join(', ');}
function makeDoc(spec,cx,sel){
 const ss=sel.slice().sort((a,b)=>a-b);
 CURFI=spec.k==='bar'?-1:spec.fi;CURREF=cx.ref;
 const secs=ss.map(s=>spec.k==='bar'?barSec(s+1,st.pass):wsSec(spec.fi,s));
 if(O.prac&&O.types.length)secs.forEach((sc,i)=>{const ws=sc.items.filter(it=>it.k==='w'&&it.n>0).map(it=>it.w);if(ws.length>=4){const np=O.ps||1;let made=0;for(let k=0;k<np;k++){const pr=practice(ws,ss[i]+(spec.fi||0)*131+k*977,sc.label+(np>1?'  \u00B7  Paper '+(k+1):''));pr.forEach(x=>sc.items.push(x));made+=pr.length;}if(made)sc.sub=(sc.sub||'')+'  \u00B7  PRACTICE';}});
 DOC={book:cx.book,ref:cx.ref,secs,title:cx.book+(ss.length?' - '+cx.unit+(ss.length>1?'s ':' ')+rangeTxt(ss):''),
  words:secs.reduce((a,s)=>a+s.items.filter(i=>i.k==='w'&&i.n>0).length,0)};
 try{Object.defineProperty(DOC,'qrUrl',{configurable:true,enumerable:true,get:function(){try{return window.IQQL&&IQQL.pdfUrl?IQQL.pdfUrl(spec,ss):'';}catch(e){return '';}}});}catch(e){DOC.qrUrl='';}   /* read fresh each time: a changed QR destination reaches the preview and the PDF */
 DOC.file=cx.ref+'_'+(ss.length?cx.unit.toLowerCase()+(ss.length>1?'s':'')+(ss.length>1&&ss.every((v,i)=>!i||v===ss[i-1]+1)?(ss[0]+1)+'-'+(ss[ss.length-1]+1):ss.length>1?'-'+ss.length+'x':String(ss[0]+1)):'empty');
 return DOC;}

/* ---------- UI ---------- */
const el=(tag,a,...kids)=>{const e=document.createElement(tag);for(const k in(a||{})){const v=a[k];if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v);}kids.flat().forEach(c=>c!=null&&e.append(c.nodeType?c:document.createTextNode(c)));return e;};
const ICON_PDF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6m0 0-2.5-2.5M12 17l2.5-2.5"/></svg>';
const ICON_TUNE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>';
const ICON_X='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const fname=()=>DOC.file+'_'+(st.mode==='a4'?'a4':'booklet'+(st.fold?'-fold':''))+'_'+(st.color?st.theme.id.replace(/^[a-z]-/,''):'bw')+'.pdf';
let OPEN=null;
function openPanel(spec){
 if(window.IQJ&&IQJ.busy('a3')){IQJ.show();return;}
 if(OPEN)return;
 const cx=ctxOf(spec),isBar=spec.k==='bar',fixed=!!spec.fixed;
 const lkd=s=>{if(fixed)return false;try{const a=window.__IQAPP,fi=isBar?Math.max(0,(a.FOLDERS||[]).findIndex(f=>f&&f.id==='barrons-1100')):spec.fi;return !!(a&&a.IQC&&a.IQC.lockedSet(fi<0?2:fi,s));}catch(e){return false;}};
 let sel;
 if(fixed)sel=(spec.sel||[0]).slice();
 else{const sv=store.get('sel.'+cx.key,null);sel=(Array.isArray(sv)?sv:[]).filter(v=>Number.isInteger(v)&&v>=0&&v<cx.n&&!lkd(v));if(!sel.length)sel=(spec.sel&&spec.sel.length?spec.sel:[0]).filter(v=>!lkd(v));if(!sel.length)sel=[0];}
 OPEN=true;loadOpt(cx);
 makeDoc(spec,cx,sel);
 const sc=document.createElement('canvas'),sctx=sc.getContext('2d');let pages=[],cur=0,tok=0,raf=0;
 const pv=el('canvas',{role:'img','aria-label':'PDF page preview'}),pvw=el('div',{class:'pdf-pv'},pv),info=el('div',{class:'vc-fname'}),pn=el('span',{class:'pdf-pn'});
 const sub=el('small');
 async function draw(){
  const t=++tok;await loadFonts();pages=paginate(sctx);cur=Math.max(0,Math.min(cur,pages.length-1));
  const{M}=dims();pvw.style.aspectRatio=M.w+'/'+M.h;pvw.style.setProperty('--ar',M.w/M.h);
  const S=Math.min(2.2,900/M.w);
  if(!pages.length){pv.width=Math.round(M.w*S);pv.height=Math.round(M.h*S);const q=pv.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,pv.width,pv.height);q.fillStyle='#76809F';q.textAlign='center';q.font='600 '+(14*S)+'px '+F.ui;q.fillText('Choose at least one '+cx.unit.toLowerCase(),pv.width/2,pv.height/2);
   pn.textContent='No pages';info.textContent='';return;}
  pn.textContent='Page '+(cur+1)+' of '+pages.length;
  const P=pal(),im=st.color?await artImage(st.theme).promise:null;if(t!==tok)return;
  pv.width=Math.round(M.w*S);pv.height=Math.round(M.h*S);
  paint(pv.getContext('2d'),0,S,cur,pages,P,im);
  info.textContent=fname()+' \u00B7 '+pages.length+' pages \u00B7 '+(st.mode==='book'&&st.fold?pages.length/2+' sheets, A4 landscape':M.name);
 }
 const bctx=document.createElement('canvas').getContext('2d'),stat=el('div',{class:'vc-fname'}),kbs=b=>b.size>1048576?(b.size/1048576).toFixed(1)+' MB':Math.round(b.size/1024)+' KB';
 const ICON_GEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/></svg>';
 const RING='<svg viewBox="0 0 46 46" aria-hidden="true"><g class="sp"><circle class="orb" cx="23" cy="23" r="21"/></g><circle class="trk" cx="23" cy="23" r="16"/><circle class="arc" cx="23" cy="23" r="16" transform="rotate(-90 23 23)" stroke-dasharray="100.53" stroke-dashoffset="100.53"/></svg>';
 const pctEl=el('b',null,'0%'),ring=el('div',{class:'pdf-ring',hidden:true,role:'progressbar','aria-label':'Creating the PDF','aria-valuemin':'0','aria-valuemax':'100'},el('span',{html:RING,style:'display:contents'}),pctEl);
 function setPct(p){pctEl.textContent=p+'%';ring.setAttribute('aria-valuenow',String(p));const a=ring.querySelector('.arc');if(a)a.style.strokeDashoffset=String(100.53*(1-p/100));}
 function toIdle(){stat.classList.remove('ok');stat.textContent=sel.length?'':'Choose at least one '+cx.unit.toLowerCase()+' to create a PDF.';ring.hidden=true;if(typeof dl!=='undefined'){dl.firstChild.innerHTML=ICON_GEN;dl.lastChild.textContent='Generate PDF';if(!dl.dataset.busy)dl.disabled=!sel.length;}}

 let job=null,pt=0;
 const sigOf=()=>JSON.stringify([st.mode,st.color,st.color?st.theme.id:0,st.fold,st.m,st.adj[st.mode]||0,sel,st.pn,isBar?st.pass:0,st.qr,IQV31.sig('pdf'),O]);
 function startJob(){
  if(!sel.length)return null;
  const sg=sigOf();if(job&&job.sig===sg)return job;if(job)job.abort=true;
  const j=job={sig:sg,abort:false,blob:null,doc:DOC,fn:fname()};
  j.p=buildPdf(bctx,(i,n)=>{j.pct=i/n;j.step=i+'/'+n;if(job===j)setPct(Math.round(i/n*100));},()=>j.abort)
   .then(b=>{j.blob=b;return b;},e=>{if(job===j)job=null;if(!j.abort)throw e;return null;});
  return j;}
 function schedule(){clearTimeout(pt);if(job&&job.sig!==sigOf()){job.abort=true;job=null;}if(!job)toIdle();else stat.textContent=job.blob?'PDF ready \u00B7 '+kbs(job.blob):'';if(!sel.length)stat.textContent='Choose at least one '+cx.unit.toLowerCase()+' to create a PDF.';}
 const redraw=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);schedule();};
 const seg=(opts,get,set)=>{const w=el('div',{class:'vc-seg fmt pdf-seg',role:'group'});opts.forEach(([v,l])=>{const b=el('button',{class:'vc-chip','aria-pressed':String(get()===v),onclick:()=>{set(v);[...w.children].forEach((x,i)=>x.setAttribute('aria-pressed',String(get()===opts[i][0])));sync();redraw();}},l);w.append(b);});return w;};
 /* sets / weeks: choose one or many, just like the Quiz panel */
 const chips=[];
 const rebuild=()=>{makeDoc(spec,cx,sel);cur=0;if(!fixed)store.set('sel.'+cx.key,sel);};
 const chooser=fixed?null:(()=>{
  const setChips=Array.from({length:cx.n},(_,s)=>{
   const lk=lkd(s);
   const b=el('button',{class:'qzset'+(lk?' lkd':''),type:'button',style:'--h:'+cx.hue(s),'aria-pressed':String(!lk&&sel.includes(s)),'aria-disabled':lk?'true':null,title:lk?'Locked':null,onclick:()=>{if(lk)return;const k=sel.indexOf(s);if(k>=0)sel.splice(k,1);else{sel.push(s);sel.sort((a,b)=>a-b);}rebuild();sync();redraw();}},el('i'),cx.unit+' '+(s+1),lkd(s)?el('span',{class:'lkmark','aria-hidden':'true'},'\u{1F512}'):null);
   chips.push(b);return b;});
  return el('div',{class:'vc-sec qz'},
   el('div',{class:'qzl'},el('span',null,'Choose '+cx.unit.toLowerCase()+'s'),el('div',{class:'row'},
    el('button',{class:'qzmini',type:'button',onclick:()=>{sel.length=0;for(let i=0;i<cx.n;i++)if(!lkd(i))sel.push(i);rebuild();sync();redraw();}},'All'),
    el('button',{class:'qzmini',type:'button',onclick:()=>{sel.length=0;rebuild();sync();redraw();}},'None'))),
   el('div',{class:'qzsets'},setChips),
   setChips.some(b=>b.classList.contains('lkd'))?el('p',{class:'vc-note lkn'},'Locked '+cx.unit.toLowerCase()+'s are not available here until they are unlocked in the app.'):null);})();
 /* page numbers (only matters when more than one set / week is inside the PDF) */
 const pnNote=el('p',{class:'vc-note'});
 const pnSec=el('div',{class:'vc-sec'},el('label',null,'Page numbers'),
  seg([['cont','Continuous'],['each','Restart each '+cx.unit.toLowerCase()]],()=>st.pn,v=>{st.pn=v;store.set('pn',v);cur=0;}),pnNote);
 const passSw=isBar?el('button',{class:'vc-sw',role:'switch','aria-checked':String(st.pass),onclick:()=>{st.pass=!st.pass;passSw.setAttribute('aria-checked',String(st.pass));store.set('pass',st.pass);rebuild();sync();redraw();}},el('b',null,'Include the reading passage of every day'),el('i')):null;
 /* theme strip */
 const thWrap=el('div',{class:'vc-themes',role:'group','aria-label':'Colour theme'});let lock=0,sr=0;
 const centre=(b,sm)=>{const r=thWrap.getBoundingClientRect(),q=b.getBoundingClientRect();thWrap.scrollTo({left:Math.max(0,thWrap.scrollLeft+(q.left+q.width/2)-(r.left+r.width/2)),behavior:sm?'smooth':'auto'});};
 const pick=t=>{if(t===st.theme)return;st.theme=t;store.set('theme',t.id);[...thWrap.children].forEach((x,i)=>x.setAttribute('aria-pressed',String(THEMES[i]===t)));redraw();};
 const mid=()=>{const r=thWrap.getBoundingClientRect();if(!r.width)return;const m=r.left+r.width/2;let best=0,bd=1e9;[...thWrap.children].forEach((b,i)=>{const q=b.getBoundingClientRect(),d=Math.abs(q.left+q.width/2-m);if(d<bd){bd=d;best=i;}});pick(THEMES[best]);};
 THEMES.forEach(t=>{const b=el('button',{class:'vc-th','aria-pressed':String(t===st.theme),title:t.name,onclick:()=>{lock=Date.now()+650;pick(t);centre(b,true);setTimeout(mid,680);}},el('img',{alt:'',src:artImage(t).url,loading:'lazy'}),el('span',null,t.name));thWrap.append(b);});
 thWrap.addEventListener('scroll',()=>{if(Date.now()<lock)return;cancelAnimationFrame(sr);sr=requestAnimationFrame(mid);},{passive:true});
 const themeSec=el('div',{class:'vc-sec'},el('label',null,'Colour theme',el('span',{class:'vc-swipe'},'swipe \u2194 \u00B7 middle one is used')),thWrap);
 /* font size */
 const setP=r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');
 const mOut=el('span',{class:'vc-resout'}),mR=el('input',{type:'range',class:'vc-range',min:60,max:180,step:1,'aria-label':'Master font size'});
 mR.addEventListener('input',()=>{st.m=+mR.value/100;store.set('m',st.m);sync();redraw();});IQV31.hook('pdf',()=>{sync();redraw();}); /* v31 */
 const rows={},sl=(key,label)=>{const out=el('span',{class:'vc-resout'}),r=el('input',{type:'range',class:'vc-range',step:.5,'aria-label':label});
  const set=()=>{const d=MODES[st.mode].def[key],v=sizes()[key];r.min=Math.floor(d*.5*2)/2;r.max=Math.ceil(d*2.4*2)/2;r.value=v;out.textContent=(+v.toFixed(1))+' pt';setP(r);};
  r.addEventListener('input',()=>{const d=MODES[st.mode].def[key],a=Object.assign({},st.adj[st.mode]||{});a[key]=(+r.value)/(d*st.m);st.adj[st.mode]=a;store.set('adj',st.adj);sync();redraw();});
  rows[key]=set;return el('div',{class:'vc-sec'},el('div',{class:'vc-reshead'},el('label',null,label),out),r);};
 const sliders=[sl('word','Word size'),sl('mean','Meaning size'),sl('ex','Example size')];
 const resetBtn=el('button',{class:'vc-chip',onclick:()=>{st.m=1;st.adj={};store.set('m',1);store.set('adj',{});sync();redraw();}},'Reset all sizes to default');
 const fineBox=el('div',{class:'vc-finebox',hidden:true},sliders,el('div',{style:'margin-top:6px'},resetBtn));
 const fineBtn=el('button',{class:'vc-chip vc-fine',type:'button','aria-expanded':'false','aria-label':'Individual font sizes',title:'Individual font sizes',onclick:()=>{const o=fineBox.hidden;fineBox.hidden=!o;fineBtn.setAttribute('aria-expanded',String(o));}},el('span',{html:ICON_TUNE,style:'display:inline-flex'}),'Fine-tune');
 const qrSw=el('button',{class:'vc-sw',role:'switch','aria-checked':String(st.qr!==false),onclick:()=>{st.qr=!(st.qr!==false);qrSw.setAttribute('aria-checked',String(st.qr));store.set('qr',st.qr);sync();redraw();}},el('b',null,'Quiz QR code on the first page (scan to attend this quiz online)'),el('i'));
 const foldSw=el('button',{class:'vc-sw',role:'switch','aria-checked':String(st.fold),onclick:()=>{st.fold=!st.fold;foldSw.setAttribute('aria-checked',String(st.fold));store.set('fold',st.fold);redraw();}},el('b',null,'Ready-to-fold sheets (A4 landscape, 2 pages per side, print on both sides)'),el('i'));
 const note=el('p',{class:'vc-note'});
 function sync(){mR.value=Math.round(st.m*100);mOut.textContent=Math.round(st.m*100)+'%';setP(mR);Object.values(rows).forEach(f=>f());themeSec.hidden=!st.color;foldSw.hidden=st.mode!=='book';
  note.textContent=st.mode==='a4'?'A4 pages, comfortable reading size for printing.':st.fold?'Print double-sided, flip on the short edge, fold in half and staple in the middle. Page count is padded to a multiple of 4.':'A5 pages (half of A4). Use your printer\u2019s own booklet option, or switch on ready-to-fold sheets.';
  chips.forEach((b,i)=>b.setAttribute('aria-pressed',String(sel.includes(i))));
  const multi=sel.length>1;pnSec.hidden=!multi;
  pnNote.textContent=st.pn==='each'?'Every '+cx.unit.toLowerCase()+' starts on a new page and counts from page 1 (\u201CPage 2 of 5\u201D means the 2nd page of that '+cx.unit.toLowerCase()+').':'One number run through the whole PDF, from page 1 to the last page. Each '+cx.unit.toLowerCase()+' still starts on a new page.';
  sub.textContent=cx.book+' \u00B7 '+(sel.length?cx.unit+(sel.length>1?'s ':' ')+rangeTxt(sel)+' \u00B7 '+DOC.words+' words':'nothing chosen');
  if(typeof dl!=='undefined'&&!dl.dataset.busy)dl.disabled=!sel.length;}
 const dl=el('button',{class:'vc-btn',onclick:async()=>{
  if(!sel.length||dl.dataset.busy)return;
  if(job&&job.blob){const url=URL.createObjectURL(job.blob),a=el('a',{href:url,download:job.fn});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),6000);toast('Saved '+job.fn+' ('+kbs(job.blob)+')');return;}
  dl.dataset.busy='1';dl.disabled=true;dl.lastChild.textContent='Generating\u2026';stat.classList.remove('ok');stat.textContent='';setPct(0);ring.hidden=false;
  const j=startJob();let ok=false;const T=window.IQJ&&IQJ.add('a3',j.fn,j);
  try{const blob=await j.p;ok=!!blob&&job===j;}catch(e){console.error(e);toast(e.message||'Could not create the PDF.');}
  if(T)T.end(!!j.blob);
  delete dl.dataset.busy;
  if(ok&&!ov.isConnected){const u=URL.createObjectURL(j.blob),a=el('a',{href:u,download:j.fn});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6000);return;}
  if(ok){setPct(100);setTimeout(()=>{if(job===j)ring.hidden=true;},450);stat.classList.add('ok');stat.textContent='PDF ready \u00B7 '+kbs(j.blob);dl.firstChild.innerHTML=ICON_PDF;dl.lastChild.textContent='Save PDF';dl.disabled=false;}
  else toIdle();}},el('span',{html:ICON_GEN,style:'display:inline-flex'}),'Generate PDF');
 const prev=el('button',{class:'vc-chip',onclick:()=>{if(cur>0){cur--;redraw();}}},'\u2039 Prev'),next=el('button',{class:'vc-chip',onclick:()=>{if(cur<pages.length-1){cur++;redraw();}}},'Next \u203A');
 /* IQRA PDF OPTIONS panel (only options this folder can use are shown) */
 const CP=caps(spec);
 const opt=(k,v)=>{O[k]=v;store.set('opt.'+cx.key,O);rebuild();sync();redraw();};
 const swO=(label,k)=>{const b=el('button',{class:'vc-sw',role:'switch','aria-checked':String(!!O[k]),onclick:()=>{opt(k,!O[k]);b.setAttribute('aria-checked',String(!!O[k]));}},el('b',null,label),el('i'));return b;};
 const segO=(k,opts)=>{const w=el('div',{class:'vc-seg fmt pdf-seg',role:'group'});opts.forEach(([v,l])=>{w.append(el('button',{class:'vc-chip','aria-pressed':String(O[k]===v),onclick:()=>{opt(k,v);[...w.children].forEach((x,i)=>x.setAttribute('aria-pressed',String(O[k]===opts[i][0])));}},l));});return w;};
 const lab2=t=>el('label',null,t),cnt=n=>CP.n?'  \u00B7  '+n+' of '+CP.n+' words':'';
 const optRows=[lab2('Word details'),el('div',{class:'vc-note'},'Everything is as before until you change it. Only details this folder has are listed.'),lab2('Examples per word'),segO('nEx',[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[99,'All']])];
 if(CP.syn)optRows.push(lab2('Closest words (synonyms)'+cnt(CP.syn)),segO('nSyn',[[0,'Off'],[1,'1'],[2,'2'],[3,'3'],[99,'All']]));
 if(CP.ant)optRows.push(lab2('Opposite words (antonyms), on the same line'+cnt(CP.ant)),segO('nAnt',[[0,'Off'],[1,'1'],[2,'2'],[3,'3'],[99,'All']]));
 if(CP.ctx)optRows.push(lab2('Context passage'+cnt(CP.ctx)),segO('ctx',[[0,'Off'],[2,'2 lines'],[3,'3 lines'],[9,'Full']]));
 if(CP.glos)optRows.push(swO('Bangla glosses of hard words'+cnt(CP.glos),'glos'));
 if(CP.notes)optRows.push(swO('Notes & related words'+cnt(CP.notes),'notes'));
 if(CP.mg)optRows.push(swO("Magoosh's note"+cnt(CP.mg),'mg'));
 if(CP.mn)optRows.push(swO("Manhattan's note"+cnt(CP.mn),'mn'));
 if(CP.tag)optRows.push(swO('Level tag'+cnt(CP.tag),'tag'));
 if(CP.also)optRows.push(swO('Also appears in other folders'+cnt(CP.also),'also'));
 optRows.push(swO('Pronunciation','pron'),swO('English meaning','en'),swO('Bangla meaning','bn'));
 const optSec=el("div",{class:"vc-sec"},optRows);
 const TYPES=[['match','Match'],['fill','Fill blank'],['bn2en','Bangla to English'],['mcq','Meaning MCQ'],['close','Closest word'],['en2bn','English to Bangla'],['opp','Opposite word'],['odd','Odd one out']];
 const tyWrap=el('div',{class:'vc-seg fmt pdf-seg',role:'group',style:'flex-wrap:wrap'});
 TYPES.forEach(([v,l])=>tyWrap.append(el('button',{class:'vc-chip','aria-pressed':String(O.types.includes(v)),onclick:e=>{const i=O.types.indexOf(v);if(i>=0)O.types.splice(i,1);else O.types.push(v);e.currentTarget.setAttribute('aria-pressed',String(i<0));opt('types',O.types);}},l)));
 const pracBody=el('div',null,lab2('Practice items (after every set)'),tyWrap,lab2('Questions per item'),segO('pn',[[5,'5'],[10,'10'],[15,'15'],[25,'25']]),lab2('Practice papers per set'),segO('ps',[[1,'1'],[2,'2'],[3,'3']]),swO('Answer key at the end','key'));
 const pracSw=el('button',{class:'vc-sw',role:'switch','aria-checked':String(!!O.prac),onclick:()=>{opt('prac',!O.prac);pracSw.setAttribute('aria-checked',String(!!O.prac));pracBody.hidden=!O.prac;}},el('b',null,'Add practice after every set'),el('i'));
 pracBody.hidden=!O.prac;
 const pracSec=el('div',{class:'vc-sec'},pracSw,pracBody);
 /* all the extra-content options live under ONE button, like Fine-tune does for font sizes */
 const optBox=el('div',{class:'vc-finebox',hidden:true},optSec,pracSec);
 const optBtn=el('button',{class:'vc-chip vc-fine',type:'button','aria-expanded':'false','aria-label':'PDF Options',title:'PDF Options',style:'width:100%;justify-content:center',onclick:()=>{const o=optBox.hidden;optBox.hidden=!o;optBtn.setAttribute('aria-expanded',String(o));}},el('span',{html:ICON_TUNE,style:'display:inline-flex'}),'PDF Options');
 const panel=el('div',{class:'vc-panel',role:'dialog','aria-modal':'true','aria-label':'Create PDF'},
  el('div',{class:'vc-top'},el('div',null,el('h3',null,'Create PDF'),sub),el('button',{class:'vc-x','aria-label':'Close',onclick:close},el('span',{html:ICON_X,style:'display:inline-flex'}))),
  el('div',{class:'vc-body'},
   el('div',{class:'vc-stage'},pvw,el('div',{class:'pdf-nav'},prev,pn,next),info),
   el('div',{class:'vc-ctl'},
    chooser,pnSec,passSw,el('div',{class:'vc-sec'},optBtn,optBox),qrSw,
    el('div',{class:'vc-sec'},el('label',null,'Print size'),seg([['a4','A4 print'],['book','Booklet']],()=>st.mode,v=>{st.mode=v;store.set('mode',v);cur=0;})),foldSw,note,
    el('div',{class:'vc-sec'},el('label',null,'Colour'),seg([[false,'Black & white'],[true,'Colourful']],()=>st.color,v=>{st.color=v;store.set('color',v);})),themeSec,
    el('div',{class:'vc-sec'},el('div',{class:'vc-reshead'},el('label',null,'Font size'),mOut),el('div',{class:'vc-master'},mR,fineBtn),fineBox),
    el('div',{class:'pdf-gen'},stat,el('div',{class:'vc-save'},ring,dl)))));
 const ov=el('div',{class:'vc-ov pdf-ov'},el('div',{class:'vc-scrim',onclick:close}),panel);
 function onKey(e){if(e.key==='Escape'){e.stopPropagation();close();}}
 function onPop(){close();}
 function close(){if(job&&!dl.dataset.busy)job.abort=true;clearTimeout(pt);document.removeEventListener('keydown',onKey,true);removeEventListener('popstate',onPop);cancelAnimationFrame(raf);tok++;ov.remove();document.body.style.overflow=OPEN_OV;OPEN=null;}
 const OPEN_OV=document.body.style.overflow;
 document.body.style.overflow='hidden';document.body.append(ov);document.addEventListener('keydown',onKey,true);addEventListener('popstate',onPop);
 sync();draw();schedule();try{const sel0=thWrap.children[THEMES.indexOf(st.theme)];if(sel0){lock=Date.now()+500;centre(sel0,false);setTimeout(()=>centre(sel0,false),150);}}catch(e){}
}
function toast(m){const t=el('div',{class:'vc-toast',role:'status'},m);document.body.append(t);setTimeout(()=>t.remove(),3400);}
/* the green PDF button the app places next to set numbers, week numbers and the table / quiz buttons */
function button(spec){
 const b=el('button',{class:'pdfb',type:'button','aria-label':spec.k==='bar'?'Create a PDF of Barron\u2019s weeks':spec.fixed?'Create a PDF of this '+(spec.k==='bar'?'week':'set'):'Create a PDF of sets',title:'Create PDF'},el('span',{html:ICON_PDF,style:'display:inline-flex'}),el('span',null,'PDF'));
 b.addEventListener('click',e=>{e.stopPropagation();
  /* folder / set PDF buttons open the Master PDF engine (all 4 styles, pictures, conversation ...) with this folder and set already chosen */
  try{const M=window.IQMPDF;if(M&&M.pickFolder){const a=window.__IQAPP,fi=spec.k==='bar'?Math.max(0,((a&&a.FOLDERS)||[]).findIndex(f=>f&&f.id==='barrons-1100')):spec.fi;
   if(Number.isInteger(fi)&&M.pickFolder(fi,spec.sel||[])){M.open('sets');return}}}catch(x){}
  openPanel(spec);});
 return b;}
window.IQPDF={button};
})();
