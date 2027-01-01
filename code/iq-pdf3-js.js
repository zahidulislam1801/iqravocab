
(function(){'use strict';
if(window.IQPDF3)return;
if(!window.__T||!window.IQV31)return;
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
const st={mode:store.get('mode','a4'),color:store.get('color',false),theme:THEMES.find(t=>t.id===store.get('theme','classic'))||THEMES[0],fold:store.get('fold',true),m:store.get('m',1),adj:store.get('adj',{}),pn:store.get('pn','cont'),pass:store.get('pass',true),qr:store.get('qr',true),cols:store.get('cols',1),qpp:store.get('qpp',0)};
/* master scale x per-section tweak: sizes keep their ratio when the master moves */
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
 if(LAYER==='rec'||LAYER==='doc'){REC.push(Object.assign({},o,{x:o.x+OXG,clip:o.clip&&Object.assign({},o.clip,{x:o.clip.x+OXG})}));return;}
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

const dims=()=>{const M=MODES[st.mode],k=M.w/595.28;return{M,k,mx:M.w*.075,hl:70*k,foot:34*k};};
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
  T=L==='all'||L==='txt'||L==='doc',BGL=L==='all'||L==='back';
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
 if(T){c.textAlign='center';c.fillStyle=P.ink;{const mw=W*.38,fs=fitLbl(c,sec.label,26*k,mw);c.font=`700 ${fs}px ${TNR}`;ls(c,0);c.fillText(clipTxt(c,sec.label,mw),W/2,hl*.64);}
  const lw=c.measureText(clipTxt(c,sec.label,W*.38)).width,room=Math.max(30*k,RX-(W/2+lw/2)-8*k);
  const fit=(txt,sz,sp,wt)=>{c.font=`${wt} ${sz}px ${F.ui}`;ls(c,sp);const w=c.measureText(String(txt||'')).width;if(w<=room)return[sz,sp];const f=Math.max(.62,room/w);return[sz*f,sp*f];};
  c.textAlign='right';c.fillStyle=P.brand;
  {const bk=DOC.book.toUpperCase(),bf=fit(bk,8*k,1.6*k,700);c.font=`700 ${bf[0]}px ${F.ui}`;ls(c,bf[1]);c.fillText(bk,RX,hl*.46);}
  c.fillStyle=P.lab;
  {const sf=fit(sec.sub,7.6*k,1.2*k,600);c.font=`600 ${sf[0]}px ${F.ui}`;ls(c,sf[1]);c.fillText(sec.sub,RX,hl*.46+11*k);}
  ls(c,0);c.textAlign='left';}
 if(QRV)qrBadge(c,QRV,W-mx*.55-QRP,3*k,QRP,k,P,T);
 shape(c,{x:mx*.55,y:hl,w:W-mx*1.1,h:1.1*k,fill:P.frame});
 if(L==='all'||L==='txt'||L==='rec'||L==='doc')drawEntries(c,pg,mx,cw,sz,P);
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

const el=(tag,a,...kids)=>{const e=document.createElement(tag);for(const k in(a||{})){const v=a[k];if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v);}kids.flat().forEach(c=>c!=null&&e.append(c.nodeType?c:document.createTextNode(c)));return e;};
const ICON_PDF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6m0 0-2.5-2.5M12 17l2.5-2.5"/></svg>';
const ICON_TUNE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>';
const ICON_X='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const fname=()=>DOC.file+'_'+(st.mode==='a4'?'a4':'booklet'+(st.fold?'-fold':''))+'_'+(st.color?st.theme.id.replace(/^[a-z]-/,''):'bw')+'.pdf';

/* =====================================================================
   IQRA PDF v3 · Q. Bank, Real Exam Ques. and Miscellaneous on the app's own PDF engine
   Same engine as the other folders: A4 / Booklet, colour themes, fonts and sizes, master scale,
   page numbers, preview with page navigation, Generate -> Save with the progress ring, saved "pdf." settings.
   New here: question and lesson page renderers + the data of the three folders.
   ===================================================================== */
const O={};
const FAM=f=>f==='bn'?F.bn:f==='ui'?F.ui:f==='word'?F.word:F.sent;
const bnT=t=>/[\u0980-\u09FF]/.test(t);
const nz3=x=>String(x||'').toLowerCase().replace(/[^a-z]/g,'');
const IQC3=(k,d)=>{try{return IQV31.col('pdf',k,d);}catch(e){return d;}};
/* ---------- Word: the same pages as the PDF; shapes and text are collected from paint() ---------- */
async function buildWord(sctx,prog,aborted){
 await loadFonts();
 const M=MODES[st.mode],P=pal(),im=st.color?await artImage(st.theme).promise:null,pgs=paginate(sctx);
 const col=v=>{const p=pcol(v);return{hex:p.slice(0,3).map(n=>Math.round(n).toString(16).padStart(2,'0')).join('').toUpperCase(),a:p[3]};};
 const blob=(cv,type)=>new Promise(r=>cv.toBlob(r,type,.9)).then(b=>b.arrayBuffer()).then(b=>new Uint8Array(b));
 /* ready-to-fold: two booklet pages side by side on A4 landscape, in the PDF's own order */
 const N=pgs.length,land=st.mode==='book'&&st.fold,PW=land?841.89:M.w,PH=land?595.28:M.h,gap=land?(841.89-2*M.w)/2:0,oxs=land?[gap,gap+M.w]:[0],sheets=land?N/2:N;
 const order=s=>{if(!land)return[s];const k=Math.floor(s/2),f=s%2===0;return[f?N-1-2*k:2*k+1,f?2*k:N-2-2*k];};
 const Sb=200/72,bg=document.createElement('canvas');bg.width=Math.round(PW*Sb);bg.height=Math.round(PH*Sb);
 const one=document.createElement('canvas');one.width=Math.round(M.w*Sb);one.height=Math.round(M.h*Sb);
 LAYER='back';try{paint(one.getContext('2d'),0,Sb,0,pgs,P,im,0);}finally{LAYER='all';}
 const g=bg.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,bg.width,bg.height);oxs.forEach(o=>g.drawImage(one,o*Sb,0));
 const{k,mx}=dims(),s0=34*k,pad=s0*.15,side=s0*1.3,lc=document.createElement('canvas');lc.width=lc.height=Math.ceil(side*8);
 const lq=lc.getContext('2d');lq.scale(8,8);mark(lq,pad,pad,s0,P.L);
 const page=i=>{
  const c=document.createElement('canvas').getContext('2d'),lines=[];let last=null;
  c.fillText=(t,x,y)=>{
   t=String(t);if(!t.trim())return;
   const f=/^(italic )?(?:(bold|\d{3}) )?([\d.]+)px (.*)$/.exec(c.font);if(!f)return;
   const size=+f[3],w=c.measureText(t).width,al=c.textAlign==='center'?'center':(c.textAlign==='right'||c.textAlign==='end')?'right':'left';
   const left=x-(al==='center'?w/2:al==='right'?w:0),clrv=col(c.fillStyle);
   const run={t,size,font:f[4].split(',')[0].replace(/["']/g,'').trim(),bold:f[2]==='bold'||+f[2]>=600,italic:!!f[1],color:clrv.hex,ls:parseFloat(c.letterSpacing)||0,rtl:/[\u0600-\u06FF]/.test(t)};
   const gap=last?left-(last.x+last.w):0;
   if(last&&al==='left'&&last.align==='left'&&Math.abs(last.y-y)<.2&&gap>-1&&gap<size*.8){if(gap>size*.12)run.t=' '+run.t;last.runs.push(run);last.w=left+w-last.x;last.size=Math.max(last.size,size);return;}
   lines.push(last={x:left,y,w,size,align:al,runs:[run]});};
  REC=[];LAYER='doc';let rec;try{paint(c,0,1,i,pgs,P,im,0);}finally{rec=REC;REC=null;LAYER='all';}
  return{lines,shapes:rec.map(o=>{const q={x:o.x,y:o.y,w:o.w,h:o.h,r:o.r,lw:o.lw,fill:o.fill&&col(o.fill),stroke:o.stroke&&col(o.stroke)};
    if(o.clip&&o.w<6){q.y+=3;q.h=Math.max(1,q.h-6);}return q;})};};
 const sheet=s=>{const out={lines:[],shapes:[]};order(s).forEach((i,n)=>{const q=page(i),o=oxs[n];q.lines.forEach(l=>{l.x+=o;out.lines.push(l);});q.shapes.forEach(a=>{a.x+=o;out.shapes.push(a);});});return out;};
 return IQDOCX.build({W:PW,H:PH,n:sheets,page:sheet,aborted,back:await blob(bg,'image/jpeg'),
  logo:{png:await blob(lc,'image/png'),at:oxs.map(o=>o+mx*.55-pad),y:15*k-pad,w:side,h:side},tick:i=>prog(i,sheets)});}
function colOf(P,k){switch(k){case'bn':return IQC3('bn',P.brand);case'en':return IQC3('en',P.ink);case'mk':return IQC3('mk',P.ink);case'lab':return IQC3('lab',P.lab);case'ink2':return P.ink2;case'brand':return P.brand;case'word':return IQC3('word',P.ink);default:return IQC3('ex',P.ink);}}
let UID=0;
const R=(h,draw,x)=>Object.assign({h,draw},x||{});

/* ---------- text runs: mixed English / Bangla, wrapped by whole words (so Bangla conjuncts are never split) ---------- */
function tkz(runs,size){const out=[];
 runs.forEach(r=>{if(!r||r.t==null||r.t==='')return;
  String(r.t).split('\n').forEach((ln,li)=>{if(li>0)out.push({nl:1});
   ln.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){out.push({sp:1});return;}
    const b=bnT(p);out.push({t:p,f:r.f==='ui*'?(b?'bn':'ui'):(r.f||(b?'bn':'sent')),wt:r.w||400,it:!!r.i,h:!!r.h,s:r.s||size,c:r.c});});});});
 return out;}
function layRuns(c,runs,size,maxW){
 const tk=tkz(runs,size),fnt=t=>`${t.it&&t.f!=='bn'?'italic ':''}${t.wt} ${t.s}px ${FAM(t.f)}`;
 c.font=`400 ${size}px ${F.sent}`;const sp=c.measureText(' ').width;
 tk.forEach(t=>{if(t.t){c.font=fnt(t);t.w=c.measureText(t.t).width;}});
 const lines=[];let ln=[],lw=0,pend=false,mx=0;
 const push=()=>{lines.push({t:ln,w:lw});mx=Math.max(mx,lw);ln=[];lw=0;pend=false;};
 tk.forEach(t=>{
  if(t.nl){push();return;}
  if(t.sp){pend=ln.length>0;return;}
  if(ln.length&&lw+(pend?sp:0)+t.w>maxW)push();
  const gap=ln.length&&pend?sp:0;t.gx=gap;lw+=gap+t.w;ln.push(t);pend=false;});
 if(ln.length||!lines.length)push();
 return{lines,sp,fnt,maxW:mx};}
function drawLn(c,L,ln,x,by,P,dk){let px=x;
 ln.t.forEach(t=>{px+=t.gx||0;c.font=L.fnt(t);
  if(t.h){shape(c,{x:px-1.2,y:by-t.s*.84,w:t.w+2.4,h:t.s*1.1,r:3,fill:P.hl});shape(c,{x:px-1.2,y:by+t.s*.2,w:t.w+2.4,h:1.4,fill:P.amber});}
  c.fillStyle=colOf(P,t.c||dk);c.fillText(t.t,px,by);px+=t.w;});}
const txtRows=(c,runs,size,w,x0,lh,dk,extra)=>{const L=layRuns(c,runs,size,w),n=L.lines.length;
 return L.lines.map((ln,j)=>R(lh,(c2,x,y,cw,sz,P)=>{c2.textAlign='left';drawLn(c2,L,ln,x+x0,y+size*1.05+Math.max(0,(lh-size*1.5)/2),P,dk);},Object.assign({keep:n>=3&&(j===0||j===n-2)},extra&&extra(j,n))));};

/* a rounded box with a coloured left edge; it may continue on the next page (the paginator draws it per page) */
function boxRows(c,cw,sz,o){
 const MS=sz.mean,id=++UID,bp=MS*.7,bx=MS*.8+5,tw=cw-bx-MS*.8,size=o.size||MS,lh=size*1.5,rows=[],lab=MS*.6;
 const bo=()=>({id,bp,bar:o.bar||'brand'});
 o.secs.forEach((s,si)=>{
  if(s.lab){const isB=bnT(s.lab);rows.push(R(lab*2.3,(c2,x,y,cw2,sz2,P)=>{c2.textAlign='left';c2.fillStyle=colOf(P,'lab');c2.font=`600 ${isB?lab*1.3:lab}px ${isB?F.bn:F.ui}`;ls(c2,isB?.3:1.4);c2.fillText(isB?s.lab:s.lab.toUpperCase(),x+bx,y+lab*1.45);ls(c2,0);},{box:bo(),keep:true}));}
  s.paras.forEach((runs,pi)=>{
   txtRows(c,runs,size,tw,bx,lh,o.col||'ex',()=>({box:bo()})).forEach(r=>rows.push(r));
   if(pi<s.paras.length-1)rows.push(R(size*.4,null,{box:bo()}));});
  if(si<o.secs.length-1)rows.push(R(size*.5,null,{box:bo()}));});
 if(rows.length)rows[rows.length-1].bend=true;
 return rows;}
const gapRow=h=>R(h,null,{spacer:true});
function insRows(c,text,cw,sz){
 const ES=sz.ex,rows=txtRows(c,[{t:text,f:'ui*',i:true,c:'lab'}],ES*.95,cw-ES*1.4,ES*1.2,ES*1.5,'lab');
 rows.forEach((r,j)=>{const d0=r.draw;r.draw=(c2,x,y,cw2,sz2,P)=>{shape(c2,{x:x+ES*.15,y:y+ES*.1,w:2.4,h:r.h-ES*.2,r:1.2,fill:P.amber});d0(c2,x,y,cw2,sz2,P);};r.keep=true;});
 rows.push(gapRow(ES*.5));return rows;}

/* ---------- one question: number chip, stem, options (answer marked), exam line, explanation box ---------- */
function qRows(c,it,cw,sz){
 const MS=sz.mean,ES=sz.ex,WS=sz.word,rows=[],lhQ=MS*1.55,lhO=MS*1.48,ph=MS*1.9;
 if(it.pre)insRows(c,it.pre,cw,sz).forEach(r=>rows.push(r));
 /* meta row: number chip, caption, priority label */
 c.font=`700 ${MS*.8}px ${F.ui}`;ls(c,.8);const nw=c.measureText(it.num).width;ls(c,0);const pw=nw+MS*1.6;
 let plw=0;if(it.pl){c.font=`700 ${MS*.6}px ${F.ui}`;ls(c,.9);plw=c.measureText('PRIORITY LABELLED').width+MS*1.4;ls(c,0);}
 let cap=it.cap?String(it.cap).toUpperCase():'',cfs=MS*.66,cwid=0;const avail=cw-pw-plw-MS*1.6;
 if(cap){c.font=`600 ${cfs}px ${F.ui}`;ls(c,.8);cwid=c.measureText(cap).width;while(cwid>avail&&cfs>4.5){cfs-=.3;c.font=`600 ${cfs}px ${F.ui}`;cwid=c.measureText(cap).width;}ls(c,0);}
 rows.push(R(ph+MS*.5,(c2,x,y,cw2,sz2,P)=>{
  shape(c2,{x,y,w:pw,h:ph,r:ph/2,fill:P.pill,stroke:P.line,lw:.7});
  c2.textAlign='left';c2.fillStyle=P.brand;c2.font=`700 ${MS*.8}px ${F.ui}`;ls(c2,.8);c2.fillText(it.num,x+MS*.8,y+ph*.67);ls(c2,0);
  if(cap){c2.fillStyle=colOf(P,'lab');c2.font=`600 ${cfs}px ${F.ui}`;ls(c2,.8);c2.fillText(cap,x+pw+MS*.8,y+ph*.65);ls(c2,0);}
  if(plw){shape(c2,{x:x+cw2-plw,y:y+ph*.12,w:plw,h:ph*.76,r:ph*.38,fill:P.hl,stroke:P.amber,lw:.6});c2.fillStyle=P.ink2;c2.font=`700 ${MS*.6}px ${F.ui}`;ls(c2,.9);c2.fillText('PRIORITY LABELLED',x+cw2-plw+MS*.7,y+ph*.62);ls(c2,0);}},{keep:true}));
 /* stem */
 if(it.big){let ws=WS*.72;c.font=`700 ${ws}px ${F.word}`;while(ws>MS*1.2&&c.measureText(it.big).width>cw*.92){ws-=1;c.font=`700 ${ws}px ${F.word}`;}
  rows.push(R(ws*1.2,(c2,x,y,cw2,sz2,P)=>{c2.textAlign='left';c2.fillStyle=colOf(P,'word');c2.font=`700 ${ws}px ${F.word}`;c2.fillText(it.big,x,y+ws*.92);},{keep:true}));
  const bar=Math.max(2,ws*.1);rows.push(R(bar+MS*.7,(c2,x,y,cw2,sz2,P)=>{shape(c2,{x,y:y+ws*.04,w:ws*1.9,h:bar,r:bar/2,fill:P.amber});},{keep:true}));}
 else if(it.stem){const L=layRuns(c,it.stem,MS*1.04,cw),n=L.lines.length;
  L.lines.forEach((ln,j)=>rows.push(R(lhQ,(c2,x,y,cw2,sz2,P)=>{c2.textAlign='left';drawLn(c2,L,ln,x,y+MS*1.04*1.05+Math.max(0,(lhQ-MS*1.04*1.5)/2),P,'ex');},{keep:n<=10||j>=n-2})));
  rows[rows.length-1].h+=MS*.25;}
 if(it.prompt){rows.push(R(ES*1.8,(c2,x,y,cw2,sz2,P)=>{c2.textAlign='left';c2.fillStyle=colOf(P,'lab');c2.font=`italic 600 ${ES*.92}px ${F.sent}`;c2.fillText(it.prompt,x,y+ES*1.1);},{keep:true}));}
 /* options */
 const nwid=MS*2.5,tw=cw-nwid-MS*.2,nOpt=(it.opts||[]).length;
 (it.opts||[]).forEach((o,j)=>{
  const ok=!!O.ans&&it.ans.indexOf(j)>=0;
  const runs=[{t:o.en,w:ok?700:400,c:'ex'}];if(O.bn&&o.bn)runs.push({t:'  ('+o.bn+')',c:'bn',s:MS*.94});
  const L=layRuns(c,runs,MS,tw),nl=L.lines.length;
  let M2=null;if(O.bn&&o.m&&(o.m.bn||o.m.en)){M2=layRuns(c,[{t:o.m.bn||'',c:'bn',s:ES*.93},{t:(o.m.bn&&o.m.en?'  \u00B7  ':'')+(o.m.en||''),c:'lab',s:ES*.93,f:'sent'}],ES*.93,tw);}
  const d=MS*1.55,h=Math.max(nl*lhO,d)+(M2?M2.lines.length*ES*1.42+ES*.15:0)+MS*.28;
  rows.push(R(h,(c2,x,y,cw2,sz2,P)=>{
   if(ok)shape(c2,{x:x+nwid-MS*.45,y:y-MS*.1,w:Math.min(tw,L.maxW)+MS*.9,h:Math.min(nl*lhO,Math.max(nl*lhO,d))+MS*.1,r:5,fill:P.hl});
   shape(c2,{x:x+MS*.2,y,w:d,h:d,r:d/2,fill:ok?P.brand:null,stroke:ok?P.brand:P.line,lw:.9});
   c2.textAlign='center';c2.fillStyle=ok?'#fff':P.ink2;c2.font=`700 ${MS*.8}px ${F.ui}`;c2.fillText(o.k,x+MS*.2+d/2,y+d*.69);c2.textAlign='left';
   L.lines.forEach((ln,jj)=>drawLn(c2,L,ln,x+nwid,y+d*.69+jj*lhO,P,'ex'));
   if(M2)M2.lines.forEach((ln,jj)=>drawLn(c2,M2,ln,x+nwid,y+Math.max(nl*lhO,d)+ES*1.0+jj*ES*1.42,P,'lab'));},
   {keep:j===0&&nOpt>1||j===nOpt-2&&nOpt>2}));});
 if(O.ans&&it.ansPill){c.font=`700 ${ES*.8}px ${F.ui}`;ls(c,.8);const t='ANS.  '+it.ansPill,w2=c.measureText(t).width+ES*1.8;ls(c,0);
  rows.push(R(ES*2.4,(c2,x,y,cw2,sz2,P)=>{shape(c2,{x:x+nwid,y,w:w2,h:ES*1.8,r:ES*.9,fill:P.hl,stroke:P.amber,lw:.6});c2.textAlign='left';c2.fillStyle=P.ink;c2.font=`700 ${ES*.8}px ${F.ui}`;ls(c2,.8);c2.fillText(t,x+nwid+ES*.9,y+ES*1.22);ls(c2,0);}));}
 /* exam reference line */
 if(O.ref&&it.ref){txtRows(c,[{t:'EXAM  ',f:'ui',w:700,s:ES*.72,c:'lab'},{t:it.ref,f:'ui*',s:ES*.92,c:'lab',i:true}],ES,cw-nwid,nwid,ES*1.45,'lab').forEach(r=>{r.keep=false;rows.push(r);});}
 /* explanation / notes */
 if(O.exp&&it.exp&&it.exp.length){rows.push(gapRow(ES*.45));boxRows(c,cw,sz,{size:ES,bar:'amber',secs:it.exp.map(n=>({lab:n.lab,paras:n.paras}))}).forEach(r=>rows.push(r));}
 rows.push(gapRow(MS*1.25));
 return rows;}

/* ---------- one study card (word / idiom / proverb), same look as the vocabulary entry: word, amber bar, boxes ---------- */
function lsRows(c,it,cw,sz){
 const MS=sz.mean,ES=sz.ex,WS=sz.word,rows=[],rs=MS*.78,ty=it.ty;
 if(it.pl){c.font=`700 ${MS*.6}px ${F.ui}`;ls(c,.9);const w2=c.measureText('PRIORITY LABELLED').width+MS*1.4;ls(c,0);
  rows.push(R(MS*1.9,(c2,x,y,cw2,sz2,P)=>{shape(c2,{x,y:y+MS*.1,w:w2,h:MS*1.4,r:MS*.7,fill:P.hl,stroke:P.amber,lw:.6});c2.textAlign='left';c2.fillStyle=P.ink2;c2.font=`700 ${MS*.6}px ${F.ui}`;ls(c2,.9);c2.fillText('PRIORITY LABELLED',x+MS*.7,y+MS*1.03);ls(c2,0);},{keep:true}));}
 const ws=ty==='w'?WS*.85:WS*.64,tf=bnT(it.title)?F.bn:F.word;c.font=`700 ${rs}px ${F.ui}`;ls(c,1);const nw=c.measureText(it.num).width;ls(c,0);
 c.font=`700 ${ws}px ${tf}`;const tl=wrap(c,it.title,cw-nw-rs*1.6);
 tl.forEach((t,j)=>rows.push(R(ws*1.22,(c2,x,y,cw2,sz2,P)=>{c2.textAlign='left';c2.fillStyle=colOf(P,'word');c2.font=`700 ${ws}px ${tf}`;c2.fillText(t,x-1,y+ws*.95);
  if(j===0){c2.fillStyle=colOf(P,'lab');c2.font=`700 ${rs}px ${F.ui}`;c2.textAlign='right';ls(c2,1);c2.fillText(it.num,x+cw2,y+ws*.95);ls(c2,0);c2.textAlign='left';}},{keep:true})));
 const bar=Math.max(2,ws*.1);rows.push(R(bar+MS*.75,(c2,x,y,cw2,sz2,P)=>{shape(c2,{x,y:y+ws*.04,w:ws*1.9,h:bar,r:bar/2,fill:P.amber});},{keep:true}));
 const bx=(secs,bar2)=>{boxRows(c,cw,sz,{secs,bar:bar2||'brand'}).forEach(r=>rows.push(r));rows.push(gapRow(MS*.5));};
 it.boxes.forEach(b=>bx(b.secs,b.bar));
 rows.push(gapRow(MS*.9));return rows;}

/* ---------- answer key at the end of a section ---------- */
function keyRows(c,lines,cw,sz){
 const MS=sz.mean,ES=sz.ex;return boxRows(c,cw,sz,{size:ES*.95,bar:'amber',secs:[{lab:'ANSWER KEY',paras:lines.map(t=>[{t,c:'ex',f:'ui*'}])}]}).concat([gapRow(MS)]);}

/* ---------- pages ---------- */
function paginateCore(c,sz,qpp){
 let ov=false;const{M,k,mx,hl,foot}=dims(),CN=st.cols===2?2:1,gap=14*k,cw0=M.w-2*mx,cw=CN===2?(cw0-gap)/2:cw0,lim=M.h-foot-10*k,pages=[],top=()=>hl+14*k;
 DOC.secs.forEach(sec=>{
  let pg={e:[],sec},y=top(),placed=[];
  let col=0,cnt=0;const flushPage=()=>{pages.push(pg);pg={e:[],sec};y=top();col=0;cnt=0;};
  const flush=()=>{if(CN===2&&col===0){col=1;y=top();return;}ov=true;flushPage();};
  const put=r=>{const last=pg.e[pg.e.length-1],fs=!!(r.box&&!(last&&last.row.box&&last.row.box.id===r.box.id)),yy=y+(fs?r.box.bp:0),e={row:r,y:yy,fs,dx:col*(cw+gap)};
   pg.e.push(e);placed.push(e);y=yy+r.h+(r.bend?r.box.bp:0);};
  sec.items.forEach(it=>{
   if(it.brk){if(pg.e.length)flushPage();return;}
   if(qpp&&cnt>=qpp&&pg.e.length)flushPage();cnt++;
   const rows=it.rowsOf(c,cw,sz);let tot=0;const seen={};
   rows.forEach(r=>{tot+=r.h;if(r.box&&!seen[r.box.id]){seen[r.box.id]=1;tot+=2*r.box.bp;}});
   if(y+tot>lim&&pg.e.length&&tot<=lim-top())flush();
   placed=[];
   for(let i=0;i<rows.length;i++){const r=rows[i];
    if(r.spacer&&!pg.e.length)continue;
    for(let guard=0;guard<6;guard++){
     const last=pg.e[pg.e.length-1],fs=!!(r.box&&!(last&&last.row.box&&last.row.box.id===r.box.id));
     const need=(fs?r.box.bp:0)+r.h+(r.box?r.box.bp:0);
     if(y+need<=lim||!pg.e.length){put(r);break;}
     let kk=placed.length;while(kk>0&&placed[kk-1].row.keep)kk--;
     if(kk===0&&placed.length===pg.e.length)kk=placed.length;
     const moved=placed.splice(kk).map(e=>e.row);pg.e.length-=moved.length;
     flush();placed=[];moved.forEach(put);}}});
  if(pg.e.length)pages.push(pg);});
 if(st.mode==='book'&&st.fold)while(pages.length%4)pages.push({e:[],sec:DOC.secs[DOC.secs.length-1]||{label:'',sub:'',items:[]}});
 const each=st.pn==='each'&&DOC.secs.length>1;
 if(each){const tot=new Map(),at=new Map();pages.forEach(p=>tot.set(p.sec,(tot.get(p.sec)||0)+1));
  pages.forEach(p=>{const n=(at.get(p.sec)||0)+1;at.set(p.sec,n);p.no=n;p.of=tot.get(p.sec);});}
 else pages.forEach((p,i)=>{p.no=i+1;p.of=pages.length;});
 pages.forEach(p=>{p.sz=sz;p.cn=CN;});
 return{pages,ov};}
/* questions per page: the text is scaled so that the chosen number of questions fits a page; if it cannot, it flows normally */
function paginate(c){
 const qpp=+st.qpp||0,base=sizes();
 if(!qpp)return paginateCore(c,base,0).pages;
 const mk=f=>({word:base.word*f,mean:base.mean*f,ex:base.ex*f});
 let r=paginateCore(c,mk(1),qpp);if(!r.ov)return r.pages;
 let lo=.5,hi=1,best=paginateCore(c,mk(lo),qpp);if(best.ov)return best.pages;
 for(let i=0;i<4;i++){const mid=(lo+hi)/2,rr=paginateCore(c,mk(mid),qpp);if(rr.ov)hi=mid;else{lo=mid;best=rr;}}
 return best.pages;}
function drawEntries(c,pg,mx,cw,sz,P){
 sz=pg.sz||sz;const CN=pg.cn===2?2:1,CW=CN===2?(cw-14*dims().k)/2:cw;
 const E=pg.e;let i=0;
 while(i<E.length){const b=E[i].row.box;if(!b){i++;continue;}
  let j=i;while(j+1<E.length&&E[j+1].row.box&&E[j+1].row.box.id===b.id&&E[j+1].dx===E[i].dx)j++;
  const y0=E[i].y-b.bp,h=E[j].y+E[j].row.h+b.bp-y0;
  shape(c,{x:mx+(E[i].dx||0),y:y0,w:CW,h,r:8,fill:P.box,stroke:P.line,lw:.7});
  shape(c,{x:mx+(E[i].dx||0),y:y0,w:3.2,h,fill:b.bar==='amber'?P.amber:P.brand,clip:{x:mx+(E[i].dx||0),y:y0,w:CW,h,r:8}});
  i=j+1;}
 E.forEach(e=>{if(e.row.draw)e.row.draw(c,mx+(e.dx||0),e.y,CW,sz,P,e);});}
function fitLbl(c,txt,fs,maxW){c.font=`700 ${fs}px ${TNR}`;let w=c.measureText(txt).width;const f0=fs;while(w>maxW&&fs>f0*.5&&fs>9){fs-=.5;c.font=`700 ${fs}px ${TNR}`;w=c.measureText(txt).width;}return fs;}
const clipTxt=(c,t,maxW)=>{if(c.measureText(t).width<=maxW)return t;while(t.length>2&&c.measureText(t+'\u2026').width>maxW)t=t.slice(0,-1);return t+'\u2026';};

/* ---------- data of the three folders ---------- */
const J3=id=>{try{return JSON.parse(document.getElementById(id).textContent)||{};}catch(e){return{};}};
function parseRanges(t,max){const out=[];String(t||'').split(/[,;]+/).forEach(p=>{const m=/^\s*(\d{1,5})\s*(?:[-\u2013]\s*(\d{1,5}))?\s*$/.exec(p);if(!m)return;let a=+m[1],b=m[2]?+m[2]:a;if(b<a){const q=a;a=b;b=q;}for(let i=Math.max(1,a);i<=Math.min(b,max);i++)out.push(i);});return[...new Set(out)].sort((x,y)=>x-y);}
function rangeText(a){a=a.slice().sort((x,y)=>x-y);const o=[];for(let i=0;i<a.length;){let j=i;while(j+1<a.length&&a[j+1]===a[j]+1)j++;o.push(j>i?a[i]+'-'+a[j]:String(a[i]));i=j+1;}return o.join(', ');}
const emRuns=t=>{const out=[];String(t||'').split(/(\*[^*]+\*)/).forEach(p=>{if(!p)return;const m=/^\*([^*]+)\*$/.exec(p);if(m)out.push({t:m[1],h:true,w:700,c:'mk'});else out.push({t:p,c:'ex'});});return out;};
const banItem=(label,sub)=>({rowsOf:(c,cw,sz)=>{const MS=sz.mean,h=MS*2.5;return[R(h,(c2,x,y,cw2,sz2,P)=>{shape(c2,{x,y,w:cw2,h,r:h/2,fill:P.pill,stroke:P.line,lw:.7});c2.textAlign='left';c2.font=`700 ${MS*1.12}px ${bnT(label)?F.bn:F.word}`;c2.fillStyle=colOf(P,'word');c2.fillText(clipTxt(c2,label,cw2*.72),x+h*.55,y+h*.64);
  if(sub){c2.font=`700 ${MS*.76}px ${F.ui}`;ls(c2,1.4);c2.fillStyle=P.brand;c2.textAlign='right';c2.fillText(sub,x+cw2-h*.55,y+h*.62);ls(c2,0);c2.textAlign='left';}},{keep:true}),gapRow(MS*.8)];}});
const keyItem=lines=>({rowsOf:(c,cw,sz)=>keyRows(c,lines,cw,sz)});
function keyLines(pairs){const out=[];for(let i=0;i<pairs.length;i+=10)out.push(pairs.slice(i,i+10).join(',   '));return out;}
const unitSecs=(S,ss,mk)=>{ /* one section per chosen unit, or one continuous section with a banner per unit */
 const list=ss.map(i=>mk(i));
 if(O.np!==false)return list;
 const items=[];list.forEach(s=>{items.push(banItem(s.label,s.sub));s.items.forEach(x=>items.push(x));});
 return[{label:S.merged(ss),sub:list.reduce((a,s)=>a+s.n,0)+' QUESTIONS',n:list.reduce((a,s)=>a+s.n,0),items}];};

/* Q. Bank (Bank Job Sol. and the IBA Based / Uni. Ad. / Other Job quick-revision lists) */
const LAB3={S:'S \u00B7 \u09B6\u09AC\u09CD\u09A6\u09BE\u09B0\u09CD\u09A5 \u0993 \u09B8\u09AE\u09BE\u09A7\u09BE\u09A8',Shortcut:'\u09B6\u09B0\u09CD\u099F\u0995\u09BE\u099F'};
const parseOpt3=o=>{const m=String(o).match(/^([a-e])\)\s*([\s\S]*)$/),tx=m?m[2]:String(o),p=tx.match(/^([\s\S]*?)\s*\(([^()]*)\)\s*$/);return{k:m?m[1]:'',en:p?p[1]:tx,bn:p?p[2]:''};};
const ansSet3=a=>String(a||'').toLowerCase().split(/[^a-e]+/).filter(Boolean);
function qbSource(P){
 const bank=P.id==='bank',all=P.all||[],cur=(P.rows&&P.rows.length&&P.rows.length!==all.length)?P.rows:null,TL=P.TL||{},QO=P.QO||{};
 const FS={scope:cur?'cur':'all',ex:'',range:''};
 const rowsNow=()=>{let r=FS.scope==='cur'&&cur?cur:all;if(bank&&FS.ex)r=r.filter(q=>q.ex===FS.ex);if(FS.range){const s=new Set(parseRanges(FS.range,1e7));r=r.filter(q=>s.has(q.n));}return r;};
 let G=[];const regroup=()=>{const map=new Map();rowsNow().forEach(q=>{const k=bank?q.ex:'Set '+(Math.floor((q.n-1)/25)+1);if(!map.has(k))map.set(k,[]);map.get(k).push(q);});G=[...map].map(([label,items])=>({label,items}));};
 regroup();
 const S={key:'qb-'+P.id,book:'Q. Bank \u00B7 '+P.title,allSel:true,spec:{k:'x3',fi:-1},
  unit:()=>bank?'Exam':'Set',units:()=>G.map(g=>({label:g.label,sub:g.items.length+' QUESTIONS'})),
  optKey:()=>'qb',selKey:()=>null,
  OD:()=>({bn:QO.bn?1:0,ans:QO.ans?1:0,exp:QO.exp?1:0,ref:1,ins:1,np:1,key:0}),
  merged:()=>'Questions '+(FS.range?FS.range:'1\u2013'+rowsNow().length),
  title:()=>'Q. Bank - '+P.title+(FS.ex?' - '+FS.ex:''),
  file:()=>'qbank_'+P.id+(FS.ex?'_exam':'')+(FS.range?'_q'+FS.range.replace(/[^0-9,-]/g,'').replace(/,/g,'_'):'')};
 S.secs=ss=>unitSecs(S,ss,i=>{const g=G[i],items=[],ak=[];let lastIns=null;
  g.items.forEach(q=>{const letters=ansSet3(q.a),opts=(q.o||[]).map(parseOpt3),ans=[];opts.forEach((o,j)=>{if(o.k&&letters.indexOf(o.k)>-1)ans.push(j);});
   const pre=(bank&&O.ins&&q.ins&&q.ins!==lastIns)?q.ins:null;if(bank&&q.ins)lastIns=q.ins;
   if(q.a)ak.push(q.n+'-'+String(q.a).toUpperCase());
   items.push({rowsOf:(c,cw,sz)=>qRows(c,{num:'Q. '+q.n,cap:bank?(TL[q.t]||''):'',stem:emRuns(q.q),opts:opts.map((o,j)=>({k:(o.k||'abcdef'[j]).toUpperCase(),en:o.en,bn:o.bn})),ans,ansPill:(!opts.length||!ans.length)&&q.a?String(q.a).toUpperCase():'',
    ref:(q.ref&&q.ref!==q.ex)?q.ref:'',exp:(q.nt||[]).map(n=>({lab:LAB3[n[0]]||n[0]||'\u09AC\u09CD\u09AF\u09BE\u0996\u09CD\u09AF\u09BE',paras:[[{t:n[1],c:'ex'}]]})),pre},cw,sz)});});
  if(O.key&&!O.ans&&ak.length)items.push(keyItem(keyLines(ak)));
  return{label:g.label,sub:g.items.length+' QUESTIONS',n:g.items.length,items};});
 S.opts=x=>{const r=[x.swO('Bangla meaning of the options','bn'),x.swO('Mark the correct answer','ans'),x.swO('Notes and explanation','exp'),x.swO('Exam reference line','ref')];
  if(bank)r.push(x.swO('Question instruction line (Select the word\u2026)','ins'));
  r.push(x.swO('Each '+S.unit().toLowerCase()+' starts on a new page','np'),x.swO('Answer key at the end of each '+S.unit().toLowerCase()+' (when answers are not marked)','key'));return r;};
 S.chooser=x=>{
  const sc=cur?x.seg([['cur','Current list ('+cur.length+')'],['all','All ('+all.length+')']],()=>FS.scope,v=>{FS.scope=v;x.refresh();}):null;
  let sel2=null;if(bank){const ex=[],seen={};all.forEach(q=>{if(!seen[q.ex]){seen[q.ex]=1;ex.push(q.ex);}});
   sel2=el('select',{class:'pdf3-in','aria-label':'Exam',onchange:()=>{FS.ex=sel2.value;x.refresh();}},el('option',{value:''},'All exams'),ex.map(e=>el('option',{value:e},e)));}
  const rin=el('input',{class:'pdf3-in',type:'text',inputmode:'numeric',placeholder:'e.g. 1-50, 120-160',value:FS.range,'aria-label':'Question numbers',oninput:()=>{clearTimeout(rin._t);rin._t=setTimeout(()=>{FS.range=rin.value.trim();x.refresh();},350);}});
  return el('div',{class:'vc-sec qz'},el('div',{class:'qzl'},el('span',null,'Which questions')),sc,sel2,el('label',null,'Question numbers (from the Q. Bank list)'),rin,el('p',{class:'vc-note',id:'pdf3-cnt'}));};
 S.refresh=regroup;S.count=()=>rowsNow().length;
 return S;}

/* Real Exam Ques.: IBA Based (antonym, synonym), Uni. Ad. and Other Job questions, in sets of 25 */
const LEAD3=/^(?:(?:what\s+is\s+|which\s+(?:one\s+)?is\s+|choose\s+|find\s+|indicate\s+)?(?:the\s+)?(?:most\s+likely\s+|correct\s+|most\s+nearly\s+)?)(?:synonym|antonym)\s+(?:of|for)\s+(?:the\s+)?(?:following\s+)?(?:word\s*:?\s*)?/i;
function target3(s){const t0=s.replace(LEAD3,'');if(t0===s)return null;let t=t0.replace(/^[\s'\u2018\u201C"]+|[\s'\u2019\u201D"?.:\-]+$/g,'').replace(/\s+is$/i,'').replace(/[\s'\u2019\u201D"?.:\-]+$/g,'');return t&&t.split(/\s+/).length<=3&&t.length<=28&&!/[.?!,]/.test(t)?t:null;}
const wordy3=q=>{const s=q.s;return s.split(/\s+/).length<=3||/synonym|antonym|opposite|similar meaning|meaning of|\bmeans?\b|nearest/i.test(s);};
function neat3(o){if(/[^\x00-\x7f]/.test(o)||o.length>34||/[.;:?]/.test(o))return o;const rest=o.slice(1);if(o===o.toUpperCase()&&/[A-Z]/.test(o))return o.toLowerCase();if(rest===rest.toLowerCase())return o.charAt(0).toLowerCase()+rest;return o;}
function rexRuns(s){const re=/(^|[\s(])(['\u2018\u201C"])([^'\u2018\u2019\u201C\u201D"]{2,40})(['\u2019\u201D"])(?=[\s.,?!:;)\-]|$)|\b([A-Z]{3,})\b/g,out=[];let last=0,m;
 while((m=re.exec(s))){if(m[5]){out.push({t:s.slice(last,m.index),c:'ex'},{t:m[5],h:true,w:700,c:'mk'});last=m.index+m[0].length;}
  else{out.push({t:s.slice(last,m.index)+m[1]+m[2],c:'ex'},{t:m[3],h:true,w:700,c:'mk'},{t:m[4],c:'ex'});last=m.index+m[0].length;}}
 out.push({t:s.slice(last),c:'ex'});return out;}
function rexSource(tp){
 const A=J3('rex-data'),B=J3('rex-data2'),C3=J3('rex-data3'),has=q=>q&&q.r;
 const raw={ant:(A.ant||[]).filter(has),syn:(A.syn||[]).filter(has),uni:(B.uni||[]).filter(has),job:B.job||[],gan:C3.gan||[],oth:C3.oth||[]};
 const meta={ant:{name:'IBA Based Ques. \u00B7 Antonym',prompt:'Choose the word opposite in meaning',off:212},syn:{name:'IBA Based Ques. \u00B7 Synonym',prompt:'Choose the word closest in meaning',off:140},
  uni:{name:'Uni. Ad. Ques.',prompt:'Choose the best answer',off:24},job:{name:'Other Job Ques.',prompt:'Choose the best answer',off:96},gan:{name:'GRE Antonym',prompt:'Antonym',off:265},oth:{name:'Other Exam Ques.',prompt:'Choose the best answer',off:330}}[tp];
 const list=raw[tp]||[],sets=[];for(let i=0;i<list.length;i+=25)sets.push(list.slice(i,i+25));
 const S={key:'rex-'+tp,book:'Real Exam Ques. \u00B7 '+meta.name,spec:{k:'x3',fi:-1},unit:()=>'Set',optKey:()=>'rex',selKey:()=>'rex-'+tp,
  units:()=>sets.map((s,i)=>({label:'Set '+(i+1),sub:s.length+' QUESTIONS',hue:Math.round((i*360/Math.max(1,sets.length)+meta.off)%360)})),
  OD:()=>({ans:1,exp:1,ref:1,pl:1,np:1,key:0}),merged:ss=>'Sets '+rangeText(ss.map(i=>i+1)),
  title:ss=>meta.name+' - set'+(ss.length>1?'s ':' ')+rangeText(ss.map(i=>i+1)),
  file:ss=>'realexam_'+tp+'_set'+(ss.length>1?'s':'')+rangeText(ss.map(i=>i+1)).replace(/, /g,'_')};
 S.secs=ss=>unitSecs(S,ss,i=>{const qs=sets[i],items=[],ak=[];
  qs.forEach((q,j)=>{const tg=target3(q.s),big=tg||(q.s.split(/\s+/).length<=3&&q.s.length<=28&&!/[.?]/.test(q.s.replace(/[.?]+$/,''))?q.s.replace(/[.?:\-\s]+$/,''):null);
   ak.push((j+1)+'-'+'ABCDE'.charAt(q.k));
   items.push({rowsOf:(c,cw,sz)=>qRows(c,{num:'Q. '+(j+1),big:big?(big===big.toUpperCase()?big.toLowerCase():big):null,stem:big?null:rexRuns(q.s),prompt:wordy3(q)?(q.pr||meta.prompt):'Choose the best answer',
    opts:q.o.map((o,k)=>({k:'ABCDE'.charAt(k),en:neat3(o),bn:''})),ans:[q.k],ref:q.r?String(q.r).split(/\s*;\s*/).filter(Boolean).join('  \u00B7  '):'',
    exp:q.e?[{lab:'\u09AC\u09CD\u09AF\u09BE\u0996\u09CD\u09AF\u09BE',paras:[[{t:q.e,c:'ex'}]]}]:[],pl:!!(O.pl&&q.pl)},cw,sz)});});
  if(O.key&&!O.ans)items.push(keyItem(keyLines(ak)));
  return{label:'Set '+(i+1),sub:qs.length+' QUESTIONS',n:qs.length,items};});
 S.opts=x=>[x.swO('Mark the correct answer','ans'),x.swO('Bangla explanation','exp'),x.swO('Exam reference line','ref'),x.swO('Priority labelled tag','pl'),x.swO('Every set starts on a new page','np'),x.swO('Answer key at the end of each set (when answers are not marked)','key')];
 return S;}

/* Miscellaneous: Lesson (study lists and cards) and Practice (question sets), per sub-folder */
function miscSource(P){
 const m=P.m,ci=P.ci,meta=m.meta,so=P.o||{};
 const S={key:'misc-'+ci,part:P.part||'l',spec:{k:'x3',fi:-1},book:'Miscellaneous \u00B7 '+meta.en};
 S.parts=[['l','Lesson'],['p','Practice']].filter(p=>p[0]==='l'?m.lessons.length:m.sets.length);
 if(!S.parts.some(p=>p[0]===S.part))S.part=S.parts[0]?S.parts[0][0]:'l';
 const grp=()=>S.part==='l'?m.lessons:m.sets,cnt=u=>S.part==='l'?u.items.length:u.qs.length;
 S.unit=()=>S.part==='l'?'List':'Set';
 S.units=()=>grp().map((u,i,a)=>({label:u.name,sub:cnt(u)+((S.part==='l'?(u.items[0]&&u.items[0].type!=='q'):false)?' ITEMS':' QUESTIONS'),hue:Math.round((i*360/a.length+meta.hue)%360)}));
 S.optKey=()=>'misc-'+S.part;S.selKey=()=>'misc-'+ci+'-'+S.part;
 S.OD=()=>S.part==='l'?{ans:so.sa?1:0,exp:so.sx?1:0,bx:so.bx?1:0,bn:so.bn?1:0,ex:so.ex?1:0,pl:1,np:1,key:0}:{ans:1,exp:1,bx:so.pb?1:0,bn:so.bn?1:0,pl:1,np:1,key:0};
 S.merged=ss=>(S.part==='l'?'Lists ':'Sets ')+rangeText(ss.map(i=>i+1));
 S.title=ss=>'Miscellaneous - '+meta.en+' - '+(S.part==='l'?'lesson':'practice')+' '+rangeText(ss.map(i=>i+1));
 S.file=ss=>'misc_'+nz3(meta.en)+'_'+(S.part==='l'?'lesson':'practice')+rangeText(ss.map(i=>i+1)).replace(/, /g,'_');
 function qItemOf(d,no,pl){
  return{rowsOf:(c,cw,sz)=>{const s=P.ps(d.s||''),mm={};s.rows.forEach(r=>{mm[nz3(r.w)]=r;});
   const opts=(d.o||[]).map((o,j)=>{const r=O.bn?mm[nz3(o)]:null;return{k:'ABCDE'.charAt(j),en:String(o),bn:'',m:r?{bn:r.bn,en:r.en}:null};});
   const exp=[];
   if(O.exp){if(s.main){const ls=s.main.split('\n'),first=ls.shift(),paras=[[{t:first,w:700,c:'ex'}]];if(ls.length)paras.push([{t:ls.join('\n'),c:'ex'}]);exp.push({lab:'\u09B8\u09AE\u09BE\u09A7\u09BE\u09A8',paras});}
    s.rel.forEach(r=>{const l=r.replace(/^\u25B6\s*/,'').split('\n'),f=l.shift();exp.push({lab:f,paras:[[{t:l.join('\n').trim(),c:'ex'}]]});});
    if(O.bx&&d.b)exp.push({lab:'\u09AC\u09BE\u0982\u09B2\u09BE\u09AF\u09BC \u09AC\u09C1\u099D\u09C7 \u09A8\u09BE\u0993',paras:[[{t:d.b,c:'bn'}]]});}
   return qRows(c,{num:'Q. '+(no||d.n),stem:d.st?[{t:d.st,c:'ex'}]:(ci===4?[{t:'Which one is spelt incorrectly?',c:'lab',i:true}]:null),prompt:d.pr||'',opts,ans:d.a>=0?[d.a]:[],exp,pl:!!(O.pl&&(d.pl||pl))},cw,sz);}};}
 function cardOf(it){const d=it.d,ty=it.type,num='No. '+it.no;
  return{rowsOf:(c,cw,sz)=>{const ES=sz.ex,boxes=[];let title='';
   if(ty==='w'){title=d.w;boxes.push({bar:'brand',secs:[{lab:'MEANING',paras:[[{t:d.d,c:'ex'}]]}]});if(O.bx&&d.x&&ci!==4)boxes.push({bar:'amber',secs:[{lab:'\u09AC\u09BE\u0982\u09B2\u09BE \u09AC\u09CD\u09AF\u09BE\u0996\u09CD\u09AF\u09BE',paras:[[{t:d.x,c:'bn'}]]}]});}
   else if(ty==='i'){title=d.t;if(d.en)boxes.push({bar:'brand',secs:[{lab:'ENGLISH MEANING',paras:[[{t:d.en,c:'ex'}]]}]});
    if(O.bn&&d.bn)boxes.push({bar:'amber',secs:[{lab:'\u09AC\u09BE\u0982\u09B2\u09BE \u0985\u09B0\u09CD\u09A5',paras:[[{t:d.bn,c:'bn'}]]}]});
    if(O.ex&&d.ex&&d.ex.length){const paras=[];d.ex.forEach((x,k)=>{paras.push([{t:(k+1)+'.  ',f:'ui',w:700,c:'lab'},{t:x.e,c:'ex'}]);if(O.bn&&x.b)paras.push([{t:x.b,c:'bn',s:ES*.98}]);});boxes.push({bar:'brand',secs:[{lab:d.ex.length>1?'EXAMPLES':'EXAMPLE',paras}]});}}
   else{title=d.t;boxes.push({bar:'amber',secs:[{lab:'\u09AC\u09BE\u0982\u09B2\u09BE \u0985\u09B0\u09CD\u09A5',paras:[[{t:d.bn,c:'bn'}]]}]});if(O.bx&&d.b)boxes.push({bar:'brand',secs:[{lab:'\u09AC\u09CD\u09AF\u09BE\u0996\u09CD\u09AF\u09BE',paras:[[{t:d.b,c:'bn'}]]}]});}
   return lsRows(c,{ty,title,num,pl:!!(O.pl&&d.pl),boxes},cw,sz);}};}
 S.secs=ss=>unitSecs(S,ss,i=>{const u=grp()[i],items=[],ak=[];
  if(S.part==='l'){u.items.forEach(it=>{if(it.type==='q'){const d=it.d;if(d.a>=0)ak.push((it.no||d.n)+'-'+'ABCDE'.charAt(d.a));items.push(qItemOf(d,it.no,0));}else items.push(cardOf(it));});}
  else u.qs.forEach(q=>{if(q.a>=0)ak.push(q.n+'-'+'ABCDE'.charAt(q.a));items.push(qItemOf(q,q.n,0));});
  if(O.key&&!O.ans&&ak.length)items.push(keyItem(keyLines(ak)));
  const n=cnt(u);return{label:u.name,sub:n+((S.part==='l'&&u.items[0]&&u.items[0].type!=='q')?' ITEMS':' QUESTIONS'),n,items};});
 S.opts=x=>{const r=[],qs=S.part==='p'||m.lessons.some(L=>L.items.some(it=>it.type==='q')),cards=S.part==='l'&&m.lessons.some(L=>L.items.some(it=>it.type!=='q')),idi=S.part==='l'&&m.lessons.some(L=>L.items.some(it=>it.type==='i'));
  if(qs)r.push(x.swO('Mark the correct answer','ans'),x.swO('Explanation (solution)','exp'),x.swO('Meaning of each option (Bangla + English)','bn'));
  if(cards)r.push(x.swO('Bangla explanation','bx'));
  if(cards&&!qs)r.push(x.swO('Bangla meaning','bn'));
  if(cards&&qs)r.push(x.swO('Bangla meaning (idioms)','bn'));
  if(qs&&S.part==='p')r.push(x.swO('Bangla explanation (\u09AC\u09BE\u0982\u09B2\u09BE\u09AF\u09BC \u09AC\u09C1\u099D\u09C7 \u09A8\u09BE\u0993)','bx'));
  if(qs&&S.part==='l'&&cards)r.push(x.swO('Bangla explanation of questions','bx'));
  if(idi)r.push(x.swO('Examples','ex'));
  r.push(x.swO('Priority labelled tag','pl'),x.swO('Every '+S.unit().toLowerCase()+' starts on a new page','np'));
  if(qs)r.push(x.swO('Answer key at the end of each '+S.unit().toLowerCase()+' (when answers are not marked)','key'));
  return r;};
 return S;}

/* ---------- document ---------- */
function makeDoc3(S,sel){
 const ss=sel.slice().sort((a,b)=>a-b),secs=ss.length?S.secs(ss):[];
 DOC={book:S.book,ref:S.key,secs,title:S.title(ss),words:secs.reduce((a,s)=>a+(s.n||0),0),file:S.file(ss)};
 try{Object.defineProperty(DOC,'qrUrl',{configurable:true,enumerable:true,get:function(){try{return window.IQQL&&IQQL.pdfUrl?IQQL.pdfUrl(S.spec,ss):'';}catch(e){return'';}}});}catch(e){DOC.qrUrl='';}
 return DOC;}

/* ---------- panel: the engine's own panel (same classes, same save flow), with the folder's chooser and options ---------- */
let OPEN3=null;
function toast3(m){const t=el('div',{class:'vc-toast',role:'status'},m);document.body.append(t);setTimeout(()=>t.remove(),3400);}
function openPanel3(S){
 if(window.IQJ&&IQJ.busy('p3')){IQJ.show();return;}
 if(OPEN3||document.querySelector('.pdf-ov'))return;
 OPEN3=true;
 let units=S.units(),sel=[];
 const saved=()=>store.get('opt.'+S.optKey(),{});
 const loadO=()=>{Object.keys(O).forEach(k=>delete O[k]);Object.assign(O,S.OD(),saved());};
 const defSel=()=>S.allSel?units.map((_,i)=>i):[0];
 const readSel=()=>{let a=[];if(S.selKey&&S.selKey()){const sv=store.get('sel.'+S.selKey(),null);a=(Array.isArray(sv)?sv:[]).filter(v=>Number.isInteger(v)&&v>=0&&v<units.length);}return a.length?a:defSel();};
 sel=readSel();loadO();makeDoc3(S,sel);
 const sc=document.createElement('canvas'),sctx=sc.getContext('2d');let pages=[],cur=0,tok=0,raf=0;
 const pv=el('canvas',{role:'img','aria-label':'PDF page preview'}),pvw=el('div',{class:'pdf-pv'},pv),info=el('div',{class:'vc-fname'}),pn=el('span',{class:'pdf-pn'});
 const sub=el('small');
 async function draw(){
  const t=++tok;await loadFonts();pages=paginate(sctx);cur=Math.max(0,Math.min(cur,pages.length-1));
  const{M}=dims();pvw.style.aspectRatio=M.w+'/'+M.h;pvw.style.setProperty('--ar',M.w/M.h);
  const S2=Math.min(2.2,900/M.w);
  if(!pages.length){pv.width=Math.round(M.w*S2);pv.height=Math.round(M.h*S2);const q=pv.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,pv.width,pv.height);q.fillStyle='#76809F';q.textAlign='center';q.font='600 '+(14*S2)+'px '+F.ui;q.fillText('Choose at least one '+S.unit().toLowerCase(),pv.width/2,pv.height/2);
   pn.textContent='No pages';info.textContent='';return;}
  pn.textContent='Page '+(cur+1)+' of '+pages.length;
  const P=pal(),im=st.color?await artImage(st.theme).promise:null;if(t!==tok)return;
  pv.width=Math.round(M.w*S2);pv.height=Math.round(M.h*S2);
  paint(pv.getContext('2d'),0,S2,cur,pages,P,im);
  info.textContent=fname()+' \u00B7 '+pages.length+' pages \u00B7 '+(st.mode==='book'&&st.fold?pages.length/2+' sheets, A4 landscape, ':'')+(st.mode==='book'&&st.fold?'':M.name);
 }
 const bctx=document.createElement('canvas').getContext('2d'),stat=el('div',{class:'vc-fname'}),kbs=b=>b.size>1048576?(b.size/1048576).toFixed(1)+' MB':Math.round(b.size/1024)+' KB';
 const ICON_GEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/></svg>';
 const RING='<svg viewBox="0 0 46 46" aria-hidden="true"><g class="sp"><circle class="orb" cx="23" cy="23" r="21"/></g><circle class="trk" cx="23" cy="23" r="16"/><circle class="arc" cx="23" cy="23" r="16" transform="rotate(-90 23 23)" stroke-dasharray="100.53" stroke-dashoffset="100.53"/></svg>';
 const pctEl=el('b',null,'0%'),ring=el('div',{class:'pdf-ring',hidden:true,role:'progressbar','aria-label':'Creating the PDF','aria-valuemin':'0','aria-valuemax':'100'},el('span',{html:RING,style:'display:contents'}),pctEl);
 function setPct(p){pctEl.textContent=p+'%';ring.setAttribute('aria-valuenow',String(p));const a=ring.querySelector('.arc');if(a)a.style.strokeDashoffset=String(100.53*(1-p/100));}
 function toIdle(){stat.classList.remove('ok');stat.textContent=sel.length?'':'Choose at least one '+S.unit().toLowerCase()+' to create a PDF.';ring.hidden=true;if(typeof dl!=='undefined'){dl.firstChild.innerHTML=ICON_GEN;dl.lastChild.textContent='Generate PDF';if(!dl.dataset.busy)dl.disabled=!sel.length;}}
 let job=null,pt=0;
 const sigOf=()=>JSON.stringify([st.cols,st.qpp,st.mode,st.color,st.color?st.theme.id:0,st.fold,st.m,st.adj[st.mode]||0,sel,st.pn,st.qr,IQV31.sig('pdf'),O,S.part||0,S.count?S.count():0]);
 function startJob(){
  if(!sel.length)return null;
  const sg=sigOf();if(job&&job.sig===sg)return job;if(job)job.abort=true;
  const j=job={sig:sg,abort:false,blob:null,doc:DOC,fn:fname()};
  j.p=buildPdf(bctx,(i,n)=>{j.pct=i/n;j.step=i+'/'+n;if(job===j)setPct(Math.round(i/n*100));},()=>j.abort).then(b=>{j.blob=b;return b;},e=>{if(job===j)job=null;if(!j.abort)throw e;return null;});
  return j;}
 function schedule(){clearTimeout(pt);if(job&&job.sig!==sigOf()){job.abort=true;job=null;}if(!job)toIdle();else stat.textContent=job.blob?'PDF ready \u00B7 '+kbs(job.blob):'';if(!sel.length)stat.textContent='Choose at least one '+S.unit().toLowerCase()+' to create a PDF.';}
 const redraw=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);schedule();};
 const seg=(opts,get,set)=>{const w=el('div',{class:'vc-seg fmt pdf-seg',role:'group'});opts.forEach(([v,l])=>{const b=el('button',{class:'vc-chip','aria-pressed':String(get()===v),onclick:()=>{set(v);[...w.children].forEach((x,i)=>x.setAttribute('aria-pressed',String(get()===opts[i][0])));sync();redraw();}},l);w.append(b);});return w;};
 const rebuild=()=>{makeDoc3(S,sel);cur=0;if(S.selKey&&S.selKey())store.set('sel.'+S.selKey(),sel);};
 /* units: set / list chips + a range box (like "1-5, 8"), or the folder's own chooser (Q. Bank) */
 const host=el('div');let chips=[];
 const setSel=a=>{sel=a.slice().sort((x,y)=>x-y);rebuild();sync();redraw();};
 function refresh(){if(S.refresh)S.refresh();units=S.units();sel=S.allSel?units.map((_,i)=>i):sel.filter(v=>v<units.length);if(!sel.length&&!S.allSel&&units.length)sel=[0];rebuild();sync();redraw();}
 function buildChooser(){
  if(S.chooser)return S.chooser({seg,refresh,redraw,sync});
  chips=units.map((u,s)=>el('button',{class:'qzset',type:'button',style:'--h:'+(u.hue==null?212:u.hue),title:u.label,'aria-pressed':String(sel.includes(s)),onclick:()=>{const k=sel.indexOf(s);const a=sel.slice();if(k>=0)a.splice(k,1);else a.push(s);setSel(a);}},el('i'),S.unit()+' '+(s+1)));
  const rin=el('input',{class:'pdf3-in',type:'text',inputmode:'numeric',placeholder:'range, e.g. 1-5, 8, 10-12','aria-label':S.unit()+' range',onchange:()=>{const a=parseRanges(rin.value,units.length).map(v=>v-1);if(a.length)setSel(a);rin.value='';}});
  return el('div',{class:'vc-sec qz'},
   el('div',{class:'qzl'},el('span',null,'Choose '+S.unit().toLowerCase()+'s'),el('div',{class:'row'},
    el('button',{class:'qzmini',type:'button',onclick:()=>setSel(units.map((_,i)=>i))},'All'),
    el('button',{class:'qzmini',type:'button',onclick:()=>setSel([])},'None'))),
   el('div',{class:'qzsets'},chips),rin,el('p',{class:'vc-note'},units.length+' '+S.unit().toLowerCase()+'s \u00B7 type a range to pick many at once.'));}
 const chooserHost=el('div');chooserHost.append(buildChooser());
 const partSec=(S.parts&&S.parts.length>1)?el('div',{class:'vc-sec'},el('label',null,'Part'),seg(S.parts,()=>S.part,v=>{S.part=v;loadO();units=S.units();sel=readSel();rebuild();chooserHost.replaceChildren(buildChooser());optHost.replaceChildren(...optNodes());})):null;
 const pnNote=el('p',{class:'vc-note'});
 const pnSec=el('div',{class:'vc-sec'},el('label',null,'Page numbers'),seg([['cont','Continuous'],['each','Restart each '+S.unit().toLowerCase()]],()=>st.pn,v=>{st.pn=v;store.set('pn',v);cur=0;}),pnNote);
 /* theme strip, font sizes, print size, colour: exactly the engine's */
 const thWrap=el('div',{class:'vc-themes',role:'group','aria-label':'Colour theme'});let lock=0,sr=0;
 const centre=(b,sm)=>{const r=thWrap.getBoundingClientRect(),q=b.getBoundingClientRect();thWrap.scrollTo({left:Math.max(0,thWrap.scrollLeft+(q.left+q.width/2)-(r.left+r.width/2)),behavior:sm?'smooth':'auto'});};
 const pick=t=>{if(t===st.theme)return;st.theme=t;store.set('theme',t.id);[...thWrap.children].forEach((x,i)=>x.setAttribute('aria-pressed',String(THEMES[i]===t)));redraw();};
 const mid=()=>{const r=thWrap.getBoundingClientRect();if(!r.width)return;const m=r.left+r.width/2;let best=0,bd=1e9;[...thWrap.children].forEach((b,i)=>{const q=b.getBoundingClientRect(),d=Math.abs(q.left+q.width/2-m);if(d<bd){bd=d;best=i;}});pick(THEMES[best]);};
 THEMES.forEach(t=>{const b=el('button',{class:'vc-th','aria-pressed':String(t===st.theme),title:t.name,onclick:()=>{lock=Date.now()+650;pick(t);centre(b,true);setTimeout(mid,680);}},el('img',{alt:'',src:artImage(t).url,loading:'lazy'}),el('span',null,t.name));thWrap.append(b);});
 thWrap.addEventListener('scroll',()=>{if(Date.now()<lock)return;cancelAnimationFrame(sr);sr=requestAnimationFrame(mid);},{passive:true});
 const themeSec=el('div',{class:'vc-sec'},el('label',null,'Colour theme',el('span',{class:'vc-swipe'},'swipe \u2194 \u00B7 middle one is used')),thWrap);
 const setP=r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');
 const mOut=el('span',{class:'vc-resout'}),mR=el('input',{type:'range',class:'vc-range',min:60,max:180,step:1,'aria-label':'Master font size'});
 mR.addEventListener('input',()=>{st.m=+mR.value/100;store.set('m',st.m);sync();redraw();});IQV31.hook('pdf',()=>{sync();redraw();});
 const rows={},sl=(key,label)=>{const out=el('span',{class:'vc-resout'}),r=el('input',{type:'range',class:'vc-range',step:.5,'aria-label':label});
  const set=()=>{const d=MODES[st.mode].def[key],v=sizes()[key];r.min=Math.floor(d*.5*2)/2;r.max=Math.ceil(d*2.4*2)/2;r.value=v;out.textContent=(+v.toFixed(1))+' pt';setP(r);};
  r.addEventListener('input',()=>{const d=MODES[st.mode].def[key],a=Object.assign({},st.adj[st.mode]||{});a[key]=(+r.value)/(d*st.m);st.adj[st.mode]=a;store.set('adj',st.adj);sync();redraw();});
  rows[key]=set;return el('div',{class:'vc-sec'},el('div',{class:'vc-reshead'},el('label',null,label),out),r);};
 const sliders=[sl('word','Heading size'),sl('mean','Question size'),sl('ex','Note size')];
 const resetBtn=el('button',{class:'vc-chip',onclick:()=>{st.m=1;st.adj={};store.set('m',1);store.set('adj',{});sync();redraw();}},'Reset all sizes to default');
 const fineBox=el('div',{class:'vc-finebox',hidden:true},sliders,el('div',{style:'margin-top:6px'},resetBtn));
 const fineBtn=el('button',{class:'vc-chip vc-fine',type:'button','aria-expanded':'false','aria-label':'Individual font sizes',title:'Individual font sizes',onclick:()=>{const o=fineBox.hidden;fineBox.hidden=!o;fineBtn.setAttribute('aria-expanded',String(o));}},el('span',{html:ICON_TUNE,style:'display:inline-flex'}),'Fine-tune');
 const qrAvail=()=>{try{return !!(window.IQQL&&IQQL.pdfUrl&&IQQL.pdfUrl(S.spec,[0]));}catch(e){return false;}};
 const qrSw=qrAvail()?el('button',{class:'vc-sw',role:'switch','aria-checked':String(st.qr!==false),onclick:()=>{st.qr=!(st.qr!==false);qrSw.setAttribute('aria-checked',String(st.qr));store.set('qr',st.qr);sync();redraw();}},el('b',null,'Quiz QR code on the first page (scan to attend this quiz online)'),el('i')):null;
 const foldSw=el('button',{class:'vc-sw',role:'switch','aria-checked':String(st.fold),onclick:()=>{st.fold=!st.fold;foldSw.setAttribute('aria-checked',String(st.fold));store.set('fold',st.fold);redraw();}},el('b',null,'Ready-to-fold sheets (A4 landscape, 2 pages per side, print on both sides)'),el('i'));
 const note=el('p',{class:'vc-note'});
 function sync(){mR.value=Math.round(st.m*100);mOut.textContent=Math.round(st.m*100)+'%';setP(mR);Object.values(rows).forEach(f=>f());themeSec.hidden=!st.color;foldSw.hidden=st.mode!=='book';
  note.textContent=st.mode==='a4'?'A4 pages, comfortable reading size for printing.':st.fold?'Print double-sided, flip on the short edge, fold in half and staple in the middle. Page count is padded to a multiple of 4.':'A5 pages (half of A4). Use your printer\u2019s own booklet option, or switch on \u201CReady-to-fold sheets\u201D.';
  chips.forEach((b,i)=>b.setAttribute('aria-pressed',String(sel.includes(i))));
  const multi=sel.length>1;pnSec.hidden=!multi;
  pnNote.textContent=st.pn==='each'?'Every '+S.unit().toLowerCase()+' starts on a new page and counts from page 1.':'One number run through the whole PDF, from page 1 to the last page.';
  const cn=document.getElementById('pdf3-cnt');if(cn)cn.textContent=(DOC.words||0)+' questions in this PDF';
  sub.textContent=S.book+' \u00B7 '+(sel.length?(DOC.words||0)+' '+(S.unit()==='List'?'items':'questions'):'nothing chosen');
  if(typeof dl!=='undefined'&&!dl.dataset.busy)dl.disabled=!sel.length;}
 const dl=el('button',{class:'vc-btn',onclick:async()=>{
  if(!sel.length||dl.dataset.busy)return;
  if(job&&job.blob){const url=URL.createObjectURL(job.blob),a=el('a',{href:url,download:job.fn});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),6000);toast3('Saved '+job.fn+' ('+kbs(job.blob)+')');return;}
  dl.dataset.busy='1';dl.disabled=true;dl.lastChild.textContent='Generating\u2026';stat.classList.remove('ok');stat.textContent='';setPct(0);ring.hidden=false;
  const j=startJob();let ok=false;const T=window.IQJ&&IQJ.add('p3',j.fn,j);
  try{const blob=await j.p;ok=!!blob&&job===j;}catch(e){console.error(e);toast3(e.message||'Could not create the PDF.');}
  if(T)T.end(!!j.blob);
  delete dl.dataset.busy;
  if(ok&&!ov.isConnected){const url=URL.createObjectURL(j.blob),a=el('a',{href:url,download:j.fn});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),6000);toast3('Saved '+j.fn+' ('+kbs(j.blob)+')');return;}
  if(ok){setPct(100);setTimeout(()=>{if(job===j)ring.hidden=true;},450);stat.classList.add('ok');stat.textContent='PDF ready \u00B7 '+kbs(j.blob);dl.firstChild.innerHTML=ICON_PDF;dl.lastChild.textContent='Save PDF';dl.disabled=false;}
  else toIdle();}},el('span',{html:ICON_GEN,style:'display:inline-flex'}),'Generate PDF');
 /* Download Word: shown only when code/iq-docx.js is there */
 let wj=null;
 const wd=window.IQDOCX?el('button',{class:'vc-btn',type:'button','data-iqword':'1',style:(IQDOCX.on()?'':'display:none;')+'background:#fff;color:#7a1431;border:1px solid #e5d3a8;border-radius:14px;box-shadow:none',onclick:async()=>{
  if(wj){return;}
  if(!await IQDOCX.check()){toast3('Word download is turned off.');return;}
  if(wj)return;
  if(!sel.length){toast3('Choose at least one '+S.unit().toLowerCase());return;}
  const j=wj={abort:false,fn:fname().replace(/\.pdf$/,'.docx'),pct:0};wd.disabled=true;wd.textContent='Making Word\u2026';
  const T=window.IQJ&&IQJ.add('w3',j.fn,j);let b=null;
  try{b=await buildWord(bctx,(i,n)=>{j.pct=i/n;j.step=i+'/'+n;wd.textContent='Making Word '+i+' / '+n;},()=>j.abort);}
  catch(e){if(!j.abort){console.error(e);toast3('Could not create the Word file.');}}
  if(T)T.end(!!b);
  if(b){const url=URL.createObjectURL(b),a=el('a',{href:url,download:j.fn});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),6000);toast3('Saved '+j.fn+' ('+kbs(b)+')');}
  wj=null;wd.disabled=false;wd.textContent='Download Word';}},'Download Word'):null;
 const prev=el('button',{class:'vc-chip',onclick:()=>{if(cur>0){cur--;redraw();}}},'\u2039 Prev'),next=el('button',{class:'vc-chip',onclick:()=>{if(cur<pages.length-1){cur++;redraw();}}},'Next \u203A');
 /* the folder's own switches, as PDF options */
 const opt=(k,v)=>{O[k]=v;const sv=saved();sv[k]=v;store.set('opt.'+S.optKey(),sv);rebuild();sync();redraw();};
 const swO=(label,k)=>{const b=el('button',{class:'vc-sw',role:'switch','aria-checked':String(!!O[k]),onclick:()=>{opt(k,O[k]?0:1);b.setAttribute('aria-checked',String(!!O[k]));}},el('b',null,label),el('i'));return b;};
 const optNodes=()=>[el('label',null,'What goes on the pages'),el('div',{class:'vc-note'},'Starts from the switches of the folder itself; change anything here for this PDF.')].concat(S.opts({swO,seg}));
 const optHost=el('div',null,optNodes());
 const optBox=el('div',{class:'vc-finebox',hidden:true},el('div',{class:'vc-sec'},optHost));
 const optBtn=el('button',{class:'vc-chip vc-fine',type:'button','aria-expanded':'false','aria-label':'PDF Options',title:'PDF Options',style:'width:100%;justify-content:center',onclick:()=>{const o=optBox.hidden;optBox.hidden=!o;optBtn.setAttribute('aria-expanded',String(o));}},el('span',{html:ICON_TUNE,style:'display:inline-flex'}),'PDF Options');
 const panel=el('div',{class:'vc-panel',role:'dialog','aria-modal':'true','aria-label':'Create PDF'},
  el('div',{class:'vc-top'},el('div',null,el('h3',null,'Create PDF'),sub),el('button',{class:'vc-x','aria-label':'Close',onclick:close},el('span',{html:ICON_X,style:'display:inline-flex'}))),
  el('div',{class:'vc-body'},
   el('div',{class:'vc-stage'},pvw,el('div',{class:'pdf-nav'},prev,pn,next),info),
   el('div',{class:'vc-ctl'},
    partSec,chooserHost,pnSec,el('div',{class:'vc-sec'},el('label',null,'Layout'),seg([[1,'1 column'],[2,'2 columns']],()=>st.cols||1,v=>{st.cols=v;store.set('cols',v);cur=0;}),el('label',{style:'margin-top:10px'},'Questions per page'),seg([[0,'Auto'],[10,'10'],[15,'15'],[20,'20'],[25,'25']],()=>st.qpp||0,v=>{st.qpp=v;store.set('qpp',v);cur=0;})),el('div',{class:'vc-sec'},optBtn,optBox),qrSw,
    el('div',{class:'vc-sec'},el('label',null,'Print size'),seg([['a4','A4 print'],['book','Booklet']],()=>st.mode,v=>{st.mode=v;store.set('mode',v);cur=0;})),foldSw,note,
    el('div',{class:'vc-sec'},el('label',null,'Colour'),seg([[false,'Black & white'],[true,'Colourful']],()=>st.color,v=>{st.color=v;store.set('color',v);})),themeSec,
    el('div',{class:'vc-sec'},el('div',{class:'vc-reshead'},el('label',null,'Font size'),mOut),el('div',{class:'vc-master'},mR,fineBtn),fineBox),
    el('div',{class:'pdf-gen'},stat,el('div',{class:'vc-save'},ring,dl,wd)))));
 const ov=el('div',{class:'vc-ov pdf-ov'},el('div',{class:'vc-scrim',onclick:close}),panel);
 function onKey(e){if(e.key==='Escape'){e.stopPropagation();close();}}
 function onPop(){close();}
 function close(){if(dl.dataset.busy)toast3('The PDF is still being made. It will download by itself.');else if(job)job.abort=true;clearTimeout(pt);document.removeEventListener('keydown',onKey,true);removeEventListener('popstate',onPop);cancelAnimationFrame(raf);tok++;ov.remove();document.body.style.overflow=OPEN_OV;OPEN3=null;}
 const OPEN_OV=document.body.style.overflow;
 document.body.style.overflow='hidden';document.body.append(ov);document.addEventListener('keydown',onKey,true);addEventListener('popstate',onPop);
 sync();draw();schedule();try{const sel0=thWrap.children[THEMES.indexOf(st.theme)];if(sel0){lock=Date.now()+500;centre(sel0,false);setTimeout(()=>centre(sel0,false),150);}}catch(e){}
 return{close,state:()=>({st,DOC,sel,O,pages:()=>pages}),refresh};
}
/* the green PDF pill, same as the other folders' (beside "All sets") */
function rexButton(tp){
 const b=el('button',{class:'pdfb',type:'button','aria-label':'Create a PDF of sets',title:'Create PDF'},el('span',{html:ICON_PDF,style:'display:inline-flex'}),el('span',null,'PDF'));
 b.addEventListener('click',e=>{e.stopPropagation();openPanel3(rexSource(tp));});return b;}
window.IQPDF3={qb:p=>openPanel3(qbSource(p)),misc:p=>openPanel3(miscSource(p)),rex:tp=>openPanel3(rexSource(tp)),rexButton,open:openPanel3,__t:{qRows,lsRows,paginate,layRuns}};

})();
