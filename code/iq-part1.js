
/* =====================================================================
   PART 1 · WORKSHEET PDF  (window.IQWS)
   A second button beside every green "PDF" button: Fill in the Blanks, Matching
   and Closest Meaning, with an answer key at the end
   (answers only  OR  answers with the details of every word).
   Uses the same page recipe and the same PDF engine as the app's own PDF tool.
   Needs: the app's JSON data blocks (#data #rel #data2 #rel2 #data3 #bdata) - nothing else.
   Optional: window.__T (V-card themes) for the colourful option.
   ===================================================================== */
(function(){'use strict';
if(window.IQWS)return;
const {THEMES=[],artImage=()=>({url:'',promise:Promise.resolve(null)})}=window.__T||{};
const F={ui:'"Instrument Sans","Segoe UI",system-ui,sans-serif',
 word:'"VF Ragnar Gothic","Bricolage Grotesque",system-ui,sans-serif',
 bn:'"VF Hasan Uttaradhikar","Hind Siliguri","Noto Sans Bengali","Nirmala UI",sans-serif',
 sent:'"VF Literata","Newsreader",Georgia,serif',
 ar:'"Noorehira","Scheherazade New","Amiri",serif'};
/* ======== engine copied unchanged from the PDF tool: layers, vector shapes, logo, palette ======== */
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
/* look: name, paper, head words, accent, soft tint */
const INKS={cream:['Maroon','#fbf6ea','#7a1431','#b8892b','#f3e9d2'],navy:['Navy','#fdfcf8','#12306b','#c07a12','#e9eef8'],green:['Emerald','#f9faf2','#0a5c43','#a8791a','#e6f0e4'],plum:['Plum','#fcf8fb','#581c78','#c2556b','#f2e9f5']};
function pal(){
  const K=INKS[st.look];if(K){const[,paper,head,accent,soft]=K;return{paper,head,ink:'#111111',ink2:'#333333',brand:head,amber:accent,hl:'rgba(184,137,43,.2)',box:soft,line:'#c9bfa8',frame:accent,pill:soft,band:soft,badge:soft,ghost:'rgba(110,90,50,.10)',lab:'#5f5a50',wma:.07,
   L:{a:head,b:accent,cap:'#5f5a50',t:head,g:accent}};}
 if(!st.color)return{ink:'#000',ink2:'#2b2b2b',brand:'#000',amber:'#000',hl:'rgba(0,0,0,.13)',box:'rgba(255,255,255,.5)',line:'#8c8c8c',frame:'#000',pill:'#ececec',ghost:'rgba(0,0,0,.12)',lab:'#555',wma:.085,
  L:{a:'#111',b:'#111',cap:'#444',t:'#000',g:'#444'}};
 const T=st.theme,dark=/^#[89a-f]/i.test(T.ink);
 return{ink:T.ink,ink2:T.ink2,brand:T.brand,amber:T.amber,hl:T.amberSoft,box:scA(T.box,1,.6),line:T.boxLine,frame:T.frame,pill:T.pill,ghost:scA(T.ghost,1.6,.17),lab:T.lab,wma:dark?.11:.095,
  L:dark?{a:'#FFC247',b:'#fff',cap:'#E3B24A',t:'#fff',g:T.lab}:{a:'#e8890c',b:'#0a5560',cap:'#c46c00',t:'#0a5560',g:T.lab}};
}

/* ======== engine copied unchanged from the PDF tool: PDF writer, CCITT G4 encoder, background workers ======== */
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
function rrPath(x,y,w,h,r,H){y=H-y-h;if(!r)return`${f2(x)} ${f2(y)} ${f2(w)} ${f2(h)} re\n`;r=Math.min(r,w/2,h/2);const q=.5523*r,X=x+w,Y=y+h;
 return`${f2(x+r)} ${f2(y)} m ${f2(X-r)} ${f2(y)} l ${f2(X-r+q)} ${f2(y)} ${f2(X)} ${f2(y+r-q)} ${f2(X)} ${f2(y+r)} c ${f2(X)} ${f2(Y-r)} l ${f2(X)} ${f2(Y-r+q)} ${f2(X-r+q)} ${f2(Y)} ${f2(X-r)} ${f2(Y)} c ${f2(x+r)} ${f2(Y)} l ${f2(x+r-q)} ${f2(Y)} ${f2(x)} ${f2(Y-r+q)} ${f2(x)} ${f2(Y-r)} c ${f2(x)} ${f2(y+r)} l ${f2(x)} ${f2(y+r-q)} ${f2(x+r-q)} ${f2(y)} ${f2(x+r)} ${f2(y)} c h\n`;}
function shapeOps(o,H,gs){let s='q\n';
 if(o.clip)s+=rrPath(o.clip.x,o.clip.y,o.clip.w,o.clip.h,o.clip.r,H)+'W n\n';
 s+=rrPath(o.x,o.y,o.w,o.h,o.r,H);
 const fc=o.fill&&pcol(o.fill),sc=o.stroke&&pcol(o.stroke),rgb=a=>a.slice(0,3).map(v=>f2(v/255)).join(' ');
 s+=`/${gs(fc?fc[3]:1,sc?sc[3]:1)} gs `;
 if(fc)s+=rgb(fc)+' rg ';if(sc)s+=rgb(sc)+' RG '+f2(o.lw||1)+' w ';
 s+=(fc&&sc?'B':fc?'f':'S')+'\nQ\n';return s;}

/* ---------- host data (read straight from the app's own JSON blocks, exactly like the PDF tool does) ---------- */
const J=id=>{const e=document.getElementById(id);try{return e?JSON.parse(e.textContent):null;}catch(_){return null;}};
const SZ=25,BOOKN="Barron's 1100";
let SRC=null;
/* Live MCQ, Kaplan 52 and GRE Sentence build their words only when first opened, so they are (re)read every time; IBA uses the folder's synonym list */
function lateSrc(S){try{var A=window.__IQAPP;if(!A)return S;[['live-mcq-hf','livemcqhf',function(f){return f.words}],['kaplan-52','kaplan52',function(){return window.IQK52&&IQK52.live}],['gsc501','gresentence',function(){return window.IQGSC&&IQGSC.arr}]].forEach(function(d){var i=A.FOLDERS.findIndex(function(f){return f&&f.id===d[0]});if(i<0)return;var f=A.FOLDERS[i],w=d[2](f);if(w&&w.length)S.fol[i]={name:f.name,ref:d[1],words:w,rel:f.rel||{}}});
 var bi=A.FOLDERS.findIndex(function(f){return f&&f.id==='iba-q-bank'});if(bi>=0&&S.fol[bi]&&!Object.keys(S.fol[bi].rel).length&&A.FOLDERS[bi].rel)S.fol[bi].rel=A.FOLDERS[bi].rel}catch(e){}return S}
function src(){if(SRC)return lateSrc(SRC);
 const D1=J('data')||{words:[]},D2=J('data2')||{words:[]},D3=J('data3')||{words:[]},D4=J('data4')||{words:[]},D5=J('data5')||{words:[]};
 SRC={fol:[{name:'Word Smart 1',ref:'ws1',words:D1.words,rel:J('rel')||{}},{name:'Word Smart 2',ref:'ws2',words:D2.words,rel:J('rel2')||{}},null,
  {name:"Barron's 333",ref:'gre333',words:D3.words,rel:{}},{name:'IBA Words!',ref:'ibaqbank',words:D4.words,rel:{}},{name:"Magoosh's 1000",ref:'magoosh1000',words:D5.words,rel:J('rel5')||{}}],bd:J('bdata')||[],bref:null};try{var _s=window.__SC501,_a=window.__IQAPP;if(_s&&_a){var _i=_a.FOLDERS.indexOf(_s.f);if(_i>=0)SRC.fol[_i]={name:'501 Sentence Completion',ref:'sc501',words:_s.arr,rel:{}};}}catch(e){}
 try{var _m=window.__MN,_ma=window.__IQAPP;if(_m&&_ma){var _mi=_m.fi();if(_mi>=0){var _mf=_ma.FOLDERS[_mi];SRC.fol[_mi]={name:_mf.name,ref:_m.ref,words:_mf.words,rel:_mf.rel};}}}catch(e){}
 try{var _b8=window.__B8,_ba8=window.__IQAPP;if(_b8&&_ba8){var _bi8=_b8.fi();if(_bi8>=0){var _bf8=_ba8.FOLDERS[_bi8];SRC.fol[_bi8]={name:_bf8.name,ref:_b8.ref,words:_bf8.words,rel:_bf8.rel};}}}catch(e){}
 try{var _tx=window.__IQAPP;if(_tx){var _ti=_tx.FOLDERS.findIndex(function(f){return f.id==='toefl-sat-extra'});if(_ti>=0){var _tf=_tx.FOLDERS[_ti];SRC.fol[_ti]={name:_tf.name,ref:'toeflsat',words:_tf.words,rel:_tf.rel||{}};}}}catch(e){}
 return lateSrc(SRC);}
const nameOf=(fi,e)=>typeof e==='number'?(src().fol[fi].words[e]||{w:'?'}).w.toLowerCase():e.w;
const closestOf=(fi,w)=>{const r=src().fol[fi].rel[w.i];return r&&r.s?r.s.map(e=>nameOf(fi,e)):[];};
const oppOf=(fi,w)=>{const r=src().fol[fi].rel[w.i];return r&&r.a?r.a.map(e=>nameOf(fi,e)):[];};
const noBn=t=>String(t||'').replace(/\s*\([^()]*[ঀ-৿][^()]*\)/g,'');
/* a headword the way the worksheet writes it: lower case, first spelling only */
const head=w=>String(w||'').toLowerCase().replace(/\s*\(.*?\)\s*/g,' ').trim();

/* the sentence used for fill-in-the-blank: an example whose highlighted word is cut out */
function fillFrom(x){
 const ok=(x||[]).filter(e=>e&&e.n>0&&!e.l&&e.s&&e.s.some(g=>g[0]==='h'));
 if(!ok.length)return null;
 const pick=ok.find(e=>e.s.map(g=>g[1]).join('').length<=150)||ok[0];
 const parts=[];let form=null;
 pick.s.forEach(g=>{if(g[0]==='h'){if(form==null)form=g[1];parts.push({b:1});}else{const t=g[1];const l=parts[parts.length-1];if(l&&l.t!=null)l.t+=t;else parts.push({t});}});
 return{parts,form};}
function fillFromBlank(sentence,answer){
 const clean=noBn(sentence).replace(/\s*\([^()]*(click|tap)[^()]*\)/gi,'').replace(/\*/g,''),pc=clean.split(/_{4,}/),parts=[];
 pc.forEach((t,i)=>{if(t)parts.push({t});if(i<pc.length-1)parts.push({b:1});});
 return{parts,form:String(answer||'').split(' or ')[0]};}
function toWord(fi,w){
 let c=closestOf(fi,w),a=oppOf(fi,w);
 if(!c.length&&w.ws&&w.ws.length){const seen=new Set();w.ws.forEach(([f,j])=>{const r=src().fol[f].rel[j];if(r&&r.s)r.s.forEach(e=>{const n=nameOf(f,e);if(!seen.has(n)){seen.add(n);c.push(n);}});});}
 return{w:head(w.w),raw:w.w,p:w.p||'',t:w.t||'',d:w.d||'',b:w.b||'',x:w.x||[],c,a,fill:fillFrom(w.x),fi};}
/* Barron's: a word that is also in Word Smart uses the Word Smart details (same rule as the app) */
const bNorm=x=>(x||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z]/g,'');
function bRefs(word){const S=src();
 if(!S.bref){S.bref={};[0,1].forEach(fi=>S.fol[fi].words.forEach(w=>{const k=bNorm(w.w);(S.bref[k]=S.bref[k]||[]).push({fi,w});}));}
 return S.bref[bNorm(word)]||[];}
function exFor(word,D){
 if(!D||!D.p)return[];
 const txt=noBn(D.p),stem=word.slice(0,Math.max(4,word.length-3)).toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),re=new RegExp('\\b('+stem+')\\w*','i');
 const parts=txt.match(/[^.!?]+[.!?]+["”’)]*|[^.!?]+$/g)||[],out=[];
 for(const p of parts){const s=p.trim();if(!s)continue;const m=re.exec(s);if(!m)continue;
  const segs=[];if(m.index>0)segs.push(['t',s.slice(0,m.index)]);segs.push(['h',m[0]]);
  const rest=s.slice(m.index+m[0].length);if(rest)segs.push(['t',rest]);
  out.push({s:segs,n:1,l:0});if(out.length>=2)break;}
 return out;}
function barWord(x,D){
 const r=bRefs(x.w);
 if(r.length)return toWord(r[0].fi,r[0].w);
 const ex=exFor(x.w,D);
 return{w:head(x.w),raw:x.w,p:x.p||'',t:'',d:x.d||'',b:x.b||'',x:ex,c:[],a:[],fill:fillFrom(ex),fi:-1};}

/* ---------- what a button opens: which book, which sets / weeks ---------- */
function ctxOf(spec){
 if(spec.k==='list')return{key:'list:'+(spec.ref||'list'),book:spec.book||spec.title||'My words',ref:spec.ref||'list',unit:'Part',n:Math.max(1,Math.ceil((spec.items||[]).length/SZ)),hue:s=>Math.round((s*360/Math.max(1,Math.ceil((spec.items||[]).length/SZ))+212)%360)};
 if(spec.k==='bar'){const n=src().bd.length;return{key:'bar',book:BOOKN,ref:'barrons1100',unit:'Week',n,hue:s=>Math.round((s*360/n+212)%360)};}
 const F=src().fol[spec.fi],n=Math.ceil(F.words.length/SZ);
 return{key:F.ref,book:F.name,ref:F.ref,unit:'Set',n,hue:s=>Math.round((s*360/n+212)%360)};}
function rangeTxt(a){a=a.slice().sort((x,y)=>x-y).map(v=>v+1);const o=[];for(let i=0;i<a.length;){let j=i;while(j+1<a.length&&a[j+1]===a[j]+1)j++;o.push(j>i?a[i]+'-'+a[j]:String(a[i]));i=j+1;}return o.join(', ');}

/* ---------- seeded randomness: the answer key always matches the worksheet, and a sheet is repeatable ---------- */
function mulberry(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const hashS=s=>{s=String(s||'');let n=2166136261;for(let i=0;i<s.length;i++){n^=s.charCodeAt(i);n=Math.imul(n,16777619);}return n>>>0;};
function shuf(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
/* split n items into the fewest balanced groups of at most `max` */
function groups(n,max){if(!n)return[];const g=Math.ceil(n/max),per=Math.ceil(n/g),o=[];for(let i=0;i<n;i+=per)o.push([i,Math.min(n,i+per)]);return o;}
const LET=i=>String.fromCharCode(65+i);

/* ---------- the worksheet content of one set / week / list part ---------- */
function exercisesOf(unit,opt,book){
 const r0=hashS(book+'|'+unit.label),W=unit.words,E={};
 /* fill in the blanks */
 E.fill=W.map((w,i)=>({n:i+1,w}));
 E.bank=W.map(w=>w.w).sort((a,b)=>a.localeCompare(b));
 /* matching: groups of at most 13, meanings shuffled inside each group */
 E.match=groups(W.length,13).map(([a,b],gi)=>{
  const ws=W.slice(a,b),r=mulberry(r0+gi*31+7),order=shuf(ws.map((_,i)=>i),r),rows=ws.map((w,i)=>({n:a+i+1,w,ans:order.indexOf(i)}));
  return{rows,right:order.map(i=>ws[i])};});
 /* closest meaning: only words the app knows a synonym for */
 const pool=[...new Set(W.map(w=>w.w))],fb=[];
 W.forEach(w=>{if(w.fi>=0&&src().fol[w.fi])src().fol[w.fi].words.slice(0,400).forEach(x=>fb.push(head(x.w)));});
 const rq=mulberry(r0+99);let qn=0;
 E.close=[];
 W.forEach((w,i)=>{
  if(!w.c||!w.c.length)return;
  const avoid=new Set([w.w].concat(w.c,w.a||[])),ans=w.c[Math.floor(rq()*w.c.length)];
  const ds=[];(w.a||[]).slice(0,1).forEach(a=>{if(a!==ans)ds.push(a);});
  for(const cand of shuf(pool,rq).concat(shuf(fb,rq))){if(ds.length>=3)break;if(!avoid.has(cand)&&!ds.includes(cand)&&cand!==ans)ds.push(cand);}
  if(ds.length<3)return;
  const opts=shuf([ans].concat(ds.slice(0,3)),rq);
  E.close.push({n:++qn,w,opts,ans:opts.indexOf(ans),syn:w.c.slice(0,4),wi:i});});
 try{window.IQMW&&IQMW.ws&&IQMW.ws(unit,E);}catch(e){}
 return E;}

function makeUnits(spec,cx,sel){
 const ss=sel.slice().sort((a,b)=>a-b),S=src(),units=[];
 if(spec.k==='bar'){
  ss.forEach(s=>{
   const Wk=S.bd[s],words=[],dayFill=[];
   Wk.days.forEach(D=>{
    const dw=D.words.map(x=>barWord(x,D));
    /* the app's own ready-made fill-in sentences for every lesson day */
    (D.s||[]).forEach((sen,i)=>{const a=D.sa&&D.sa[i];if(!a||!dw[a.k])return;const f=fillFromBlank(sen,a.a);if(f.parts.length>1)dw[a.k].fill=f;});
    dw.forEach(w=>words.push(w));});
   units.push({label:bwl(s+1),sub:words.length+' WORDS',words});});
 }else if(spec.k==='list'){
  const items=(spec.items||[]).map(([fi,i])=>{const f=S.fol[fi];return f&&f.words[i]?toWord(fi,f.words[i]):null;}).filter(Boolean);
  ss.forEach(s=>{const words=items.slice(s*SZ,s*SZ+SZ);units.push({label:(spec.title||'Part')+(cx.n>1?' '+(s+1):''),sub:words.length+' WORDS',words});});
 }else{
  const F=S.fol[spec.fi];
  ss.forEach(s=>{const words=F.words.slice(s*SZ,s*SZ+SZ).map(w=>toWord(spec.fi,w));units.push({label:'Set '+(s+1),sub:words.length+' WORDS',words});});}
 return units;}

/* ---------- state (own storage keys, so nothing of the PDF tool's settings is touched) ---------- */
const store={get(k,d){try{const v=localStorage.getItem('iqws.'+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem('iqws.'+k,JSON.stringify(v));}catch(e){}}};
const LOOK=store.get('look',store.get('color',false)&&THEMES.length>0?'color':'cream');
const st={look:LOOK,color:LOOK==='color'&&THEMES.length>0,theme:THEMES.find(t=>t.id===store.get('theme','classic'))||THEMES[0],m:store.get('m',1),
 sec:Object.assign({fill:true,match:false,close:true},store.get('sec2',{})),key:store.get('key',true),det:store.get('det',false),ml:store.get('ml','en')};
let DOC={book:'',ref:'',title:'',units:[]};
const A4={w:595.28,h:841.89};
const dims=()=>({M:A4,k:1,mx:A4.w*.075,hl:70,foot:34});
const posName=t=>({v:'verb',n:'noun',adj:'adjective',adv:'adverb',prep:'preposition'})[t]||t||'';
const SECS=[['fill','Fill in the Blanks'],['match','Matching'],['close','Closest Meaning']];

/* =====================================================================
   BLOCKS — every piece of a worksheet is a block: h(c,cw) measures it, d(c,x,y,cw,P) draws it.
   Titles are always Times New Roman, like the set / week number in the page header.
   ===================================================================== */
let z=1;
const lineH=(s)=>s*1.62;
/* greedy line breaking for a list of "units" (glued tokens); returns lines of unit arrays */
function unitsOf(parts){const out=[];let pend=false,cur=null;
 const push=(tok)=>{if(!out.length||tok.sp){cur=[tok];out.push(cur);}else cur.push(tok);};
 parts.forEach(p=>{
  if(p.b){push({blank:1,sp:out.length>0&&pend});pend=false;return;}
  String(p.t||'').split(/(\s+)/).forEach(s=>{if(!s)return;if(/^\s+$/.test(s)){pend=true;return;}push({t:s,sp:out.length>0&&pend});pend=false;});});
 return out;}
function flow(c,parts,fs,maxW,BW,font){
 c.font=font;const sp=c.measureText(' ').width,us=unitsOf(parts),lines=[];let ln=[],lw=0;
 us.forEach(u=>{const w=u.reduce((a,t)=>a+(t.blank?BW:c.measureText(t.t).width),0);
  if(ln.length&&lw+sp+w>maxW){lines.push(ln);ln=[];lw=0;}
  lw+=(ln.length?sp:0)+w;ln.push({u,w});});
 if(ln.length)lines.push(ln);return{lines,sp};}

function bTitle(text,sub,count){
 const fs=17*z,ss=9.8*z;
 return{keep:1,h:()=>fs*1.55+(sub?ss*1.7:0)+8*z,
  d(c,x,y,cw,P){
   c.textAlign='left';c.fillStyle=P.head||P.ink;c.font=`700 ${fs}px ${TNR}`;c.fillText(text,x,y+fs);const tw=c.measureText(text).width;
   if(count){c.textAlign='right';c.fillStyle=P.lab;c.font=`italic 400 ${ss*1.05}px ${TNR}`;c.fillText(count,x+cw,y+fs);c.textAlign='left';}
   shape(c,{x,y:y+fs*1.2,w:cw,h:.9,fill:P.frame});
   shape(c,{x,y:y+fs*1.2-1.1,w:Math.min(cw,tw+4),h:2.6,r:1.3,fill:P.amber});
   if(sub){c.fillStyle=P.ink2;c.font=`italic 400 ${ss}px ${TNR}`;c.fillText(sub,x,y+fs*1.2+ss*1.5);}}};}
function bSub(text){
 const fs=12.4*z;
 return{keep:1,h:()=>fs*2,d(c,x,y,cw,P){c.textAlign='left';c.fillStyle=P.ink;c.font=`700 ${fs}px ${TNR}`;c.fillText(text,x,y+fs*1.15);const tw=c.measureText(text).width;shape(c,{x,y:y+fs*1.4,w:tw,h:1.1,fill:P.amber});}};}
function bGap(n){return{h:()=>n*z,d(){}};}

function bBank(words){
 const fs=9.8*z,pad=7*z,lab=6.6*z,sep='   ·   ';
 const lines=(c,cw)=>{c.font=`600 ${fs}px ${F.ui}`;const out=[];let cur='';for(const w of words){const t=cur?cur+sep+w:w;if(cur&&c.measureText(t).width>cw-2*pad){out.push(cur);cur=w;}else cur=t;}if(cur)out.push(cur);return out;};
 return{keep:1,h:(c,cw)=>pad*1.7+lab*1.7+lines(c,cw).length*fs*1.6+9*z,
  d(c,x,y,cw,P){const L=lines(c,cw),bh=pad*1.7+lab*1.7+L.length*fs*1.6;
   shape(c,{x,y,w:cw,h:bh,r:7,fill:P.box,stroke:P.line,lw:.7});
   c.textAlign='left';c.fillStyle=P.lab;c.font=`600 ${lab}px ${F.ui}`;ls(c,1.4);c.fillText('WORD BANK',x+pad,y+pad*.9+lab);ls(c,0);
   c.fillStyle=P.head||P.ink;c.font=`600 ${fs}px ${F.ui}`;L.forEach((t,i)=>c.fillText(t,x+pad,y+pad*.9+lab*1.7+fs*1.15+i*fs*1.6));}};}

function bFill(it){
 const fs=10.6*z,numW=22*z,BW=64*z,font=`400 ${fs}px ${F.sent}`;
 const parts=it.w.fill?it.w.fill.parts:[{t:`(${it.w.t||'-'}) ${it.w.d}  →`},{b:1}];
 return{h:(c,cw)=>{const f=flow(c,parts,fs,cw-numW,BW,font);return f.lines.length*lineH(fs)+8*z;},
  d(c,x,y,cw,P){const f=flow(c,parts,fs,cw-numW,BW,font),lh=lineH(fs);
   if(P.badge)shape(c,{x:x-3*z,y:y+1.5*z,w:18*z,h:14*z,r:4*z,fill:P.badge});
   c.textAlign='left';c.fillStyle=P.lab;c.font=`700 ${8.8*z}px ${F.ui}`;c.fillText(it.n+'.',x,y+fs*1.15);
   f.lines.forEach((ln,li)=>{let px=x+numW;const by=y+fs*1.15+li*lh;
    ln.forEach((o,oi)=>{if(oi)px+=f.sp;o.u.forEach(t=>{if(t.blank){shape(c,{x:px,y:by+fs*.14,w:BW,h:.8,fill:P.ink});px+=BW;}else{c.fillStyle=P.ink;c.font=font;c.fillText(t.t,px,by);px+=c.measureText(t.t).width;}});});});}};}

function bGroupLabel(t){const fs=10.4*z;return{keep:1,h:()=>fs*1.9,d(c,x,y,cw,P){c.textAlign='left';c.fillStyle=P.ink2;c.font=`italic 400 ${fs}px ${TNR}`;c.fillText(t,x,y+fs*1.1);}};}

function bMatchRow(row,right,li,ml){
 const fs=10.2*z*IQV31.z('ws','en'),ws=12.2*z*IQV31.z('ws','word'),lw=.38,gap=16*z; /* v31 */
 const rt=(c,cw)=>{const mw=cw*(1-lw)-gap-22*z,out=[];
  if(ml!=='bn'){c.font=`400 ${fs}px ${F.sent}`;wrap(c,right.d,mw).forEach(t=>out.push({t,f:`400 ${fs}px ${F.sent}`,k:0}));}
  if(ml!=='en'&&right.b){c.font=`500 ${fs*1.02}px ${F.bn}`;wrap(c,right.b,mw).forEach(t=>out.push({t,f:`500 ${fs*1.02}px ${F.bn}`,k:1}));}
  return out;};
 return{h:(c,cw)=>Math.max(ws*1.5,rt(c,cw).length*lineH(fs))+9*z,
  d(c,x,y,cw,P){const L=rt(c,cw),lx=cw*lw,rx=x+lx+gap,h=Math.max(ws*1.5,L.length*lineH(fs))+9*z;
   c.textAlign='left';c.fillStyle=P.lab;c.font=`700 ${8.8*z}px ${F.ui}`;c.fillText(row.n+'.',x,y+ws*1.05);
   c.fillStyle=IQV31.col('ws','word',P.head||P.ink);c.font=`700 ${ws}px ${F.word}`;c.fillText(row.w.w,x+22*z,y+ws*1.05);
   shape(c,{x:x+lx-34*z,y:y+ws*1.12,w:30*z,h:.8,fill:P.ink});
   c.fillStyle=P.brand;c.font=`700 ${8.8*z}px ${F.ui}`;c.fillText(LET(li)+'.',rx,y+fs*1.15);
   L.forEach((l,i)=>{c.fillStyle=l.k?P.brand:P.ink;c.font=l.f;c.fillText(l.t,rx+22*z,y+fs*1.15+i*lineH(fs));});
   shape(c,{x,y:y+h-4*z,w:cw,h:.5,fill:P.line});}};}

function bCloseQ(q){
 const ws=13.2*z*IQV31.z('ws','word'),fs=10.2*z*IQV31.z('ws','en'),numW=22*z; /* v31 */
 const lay=(c,cw)=>{c.font=`700 ${ws}px ${F.word}`;const ww=c.measureText(q.w.w).width;
  c.font=`400 ${fs}px ${F.sent}`;const ow=q.opts.map(o=>c.measureText(o).width+16*z),sepw=16*z,tot=ow.reduce((a,v)=>a+v+sepw,0);
  /* aligned columns when the word and every choice fit, else the flowing line */
  const wc=104*z,col=(cw-numW-wc)/4,grid=q.opts.length===4&&ww<=wc-8*z&&ow.every(w=>w+2*z<=col);
  const one=grid||numW+ww+22*z+tot<=cw;return{ww,ow,one,sepw,grid,wc,col};};
 return{h:(c,cw)=>(lay(c,cw).one?lineH(ws):lineH(ws)+lineH(fs))+7*z,
  d(c,x,y,cw,P){const L=lay(c,cw);let by=y+ws*1.12;
   if(P.band&&q.n%2)shape(c,{x:x-6*z,y:y,w:cw+12*z,h:(L.one?lineH(ws):lineH(ws)+lineH(fs))+3*z,r:5*z,fill:P.band});
   c.textAlign='left';c.fillStyle=P.lab;c.font=`700 ${8.8*z}px ${F.ui}`;c.fillText(q.n+'.',x,by);
   c.fillStyle=IQV31.col('ws','word',P.head||P.ink);c.font=`700 ${ws}px ${F.word}`;c.fillText(q.w.w,x+numW,by);
   let px=x+numW+L.ww+22*z;if(!L.one){by+=lineH(fs)*1.05;px=x+numW;}
   q.opts.forEach((o,i)=>{if(L.grid)px=x+numW+L.wc+i*L.col;c.fillStyle=P.brand;c.font=`700 ${fs*.92}px ${F.ui}`;const lt=LET(i)+')';c.fillText(lt,px,by);const lw=c.measureText(lt).width+3*z;
    c.fillStyle=P.ink;c.font=`400 ${fs}px ${F.sent}`;c.fillText(o,px+lw,by);px+=lw+c.measureText(o).width+L.sepw;});}};}

/* the answer key page: every category, two columns, auto-sized so it always fits on ONE page */
function bKeyPage(E,has,avail){
 const gap=18*z;let cache=null;
 function cellFlow(c,toks,fs,w){c.font=`400 ${fs}px ${F.sent}`;const sp=c.measureText(' ').width,lines=[];let ln=[],lw=0;
  toks.forEach(t=>{c.font=`${t.b?700:400} ${fs}px ${t.b?F.ui:F.sent}`;const tw=c.measureText(t.t).width;if(ln.length&&lw+sp+tw>w){lines.push(ln);ln=[];lw=0;}lw+=(ln.length?sp:0)+tw;ln.push({...t,tw});});
  if(ln.length)lines.push(ln);return{lines,sp};}
 function plan(c,cw,s){
  const fs=9.1*z*s,lh=fs*1.5,colW=(cw-gap)/2,nw=19*z*s,items=[];let y=0;
  const head=t=>{items.push({k:'h',t,y});y+=fs*2.05;};
  const cells=(arr)=>{const hf=Math.ceil(arr.length/2);for(let i=0;i<hf;i++){const pair=[arr[i],arr[i+hf]].filter(Boolean).map(a=>({n:a.n,f:cellFlow(c,a.toks,fs,colW-nw)}));const rh=Math.max(...pair.map(p=>p.f.lines.length))*lh+2.6*z*s;items.push({k:'r',pair,y,rh});y+=rh;}y+=fs*.7;};
  const mlTxt=w=>st.ml==='bn'?w.b:st.ml==='both'?w.d+(w.b?'  \u00B7  '+w.b:''):w.d;
  if(has('fill')&&E.fill.length){head('Fill in the Blanks');cells(E.fill.map(it=>({n:it.n+'.',toks:[{t:(it.w.fill&&it.w.fill.form)||it.w.w,b:1}]})));}
  if(has('match')&&E.match.length){head('Matching');cells(E.match.flatMap(g=>g.rows.map(r=>({n:r.n+'.',toks:[{t:r.w.w,b:1},{t:'\u2014'}].concat(mlTxt(g.right[r.ans]).split(/\s+/).map(t=>({t})))}))));}
  if(has('close')&&E.close.length){head('Closest Meaning');cells(E.close.map(q=>({n:q.n+'.',toks:[{t:q.w.w,b:1},{t:'\u2192'},{t:LET(q.ans)+'.',b:1},{t:q.opts[q.ans]}]})));}
  return{items,H:y,fs,lh,colW,nw};}
 const fit=(c,cw)=>{if(cache&&cache.cw===cw&&cache.z===z)return cache.p;let p;for(let s=1;s>=.5;s-=.04){p=plan(c,cw,s);if(p.H<=avail)break;}cache={cw,z,p};return p;};
 return{h:(c,cw)=>Math.min(avail,fit(c,cw).H),
  d(c,x,y,cw,P){const p=fit(c,cw);
   p.items.forEach(it=>{
    if(it.k==='h'){c.textAlign='left';c.fillStyle=P.ink;c.font=`700 ${p.fs*1.38}px ${TNR}`;c.fillText(it.t,x,y+it.y+p.fs*1.2);const tw=c.measureText(it.t).width;shape(c,{x,y:y+it.y+p.fs*1.55,w:tw,h:1.1,fill:P.amber});}
    else if(it.k==='r'){it.pair.forEach((cell,ci)=>{const bx=x+ci*(p.colW+gap);
      c.textAlign='left';c.fillStyle=P.lab;c.font=`700 ${p.fs*.9}px ${F.ui}`;c.fillText(cell.n,bx,y+it.y+p.fs*1.08);
      cell.f.lines.forEach((ln,li)=>{let px=bx+p.nw;const by=y+it.y+p.fs*1.08+li*p.lh;ln.forEach((t,ti)=>{if(ti)px+=cell.f.sp;c.fillStyle=t.b?P.ink:P.ink2;c.font=`${t.b?700:400} ${p.fs}px ${t.b?F.ui:F.sent}`;c.fillText(t.t,px,by);px+=t.tw;});});});
      shape(c,{x,y:y+it.y+it.rh-1.2,w:cw,h:.4,fill:P.line});}
   });}};}

/* answers with the details of the word: one compact entry per word */
function bDetail(num,w,tags,fill){
 const fs=9.6*z*IQV31.z('ws','en'),ws=12.4*z*IQV31.z('ws','word'),lh=lineH(fs); /* v31 */
 const meas=(c,cw)=>{const hw=(cw-29*z)/2;c.font=`400 ${fs}px ${F.sent}`;const en=wrap(c,w.d,hw);c.font=`500 ${fs*1.02}px ${F.bn}`;const bn=wrap(c,w.b,hw);
  let fl=null;if(fill&&fill.parts){const parts=fill.parts.map(p=>p.b?{t:fill.form,h:1}:p);fl=flowH(c,parts,fs,cw-8*z);}
  return{en,bn,fl,hw};};
 return{h:(c,cw)=>{const m=meas(c,cw);return ws*1.7+Math.max(m.en.length,m.bn.length)*lh+(m.fl?m.fl.lines.length*lh+3*z:0)+9*z;},
  d(c,x,y,cw,P){const m=meas(c,cw);let by=y+ws*1.1;
   c.textAlign='left';c.fillStyle=P.lab;c.font=`700 ${8.4*z}px ${F.ui}`;c.fillText(String(num).padStart(2,'0'),x,by);
   c.fillStyle=IQV31.col('ws','word',P.head||P.ink);c.font=`700 ${ws}px ${F.word}`;const nx=x+19*z;c.fillText(w.w,nx,by);let px=nx+c.measureText(w.w).width+8*z;
   const pos=posName(w.t);if(pos){c.font=`600 ${7.8*z}px ${F.ui}`;const pw=c.measureText(pos).width+9*z;shape(c,{x:px,y:by-ws*.72,w:pw,h:ws*.98,r:ws*.49,fill:P.pill});c.fillStyle=IQV31.col('ws','tag',P.brand);c.fillText(pos,px+4.5*z,by-ws*.1);px+=pw+7*z;}
   if(w.p){c.fillStyle=IQV31.col('ws','pron',P.ink2);c.font=`italic 400 ${fs*1.02}px ${F.sent}`;c.fillText('/ '+w.p+' /',px,by);}
   c.textAlign='right';c.fillStyle=P.brand;c.font=`700 ${7.8*z}px ${F.ui}`;c.fillText(tags,x+cw,by);c.textAlign='left';
   by+=ws*.62;
   m.en.forEach((t,i)=>{c.fillStyle=IQV31.col('ws','en',P.ink);c.font=`400 ${fs}px ${F.sent}`;c.fillText(t,nx,by+fs*1.05+i*lh);});
   m.bn.forEach((t,i)=>{c.fillStyle=IQV31.col('ws','bn',P.brand);c.font=`500 ${fs*1.02}px ${F.bn}`;c.fillText(t,x+19*z+10*z+m.hw,by+fs*1.05+i*lh);});
   by+=Math.max(m.en.length,m.bn.length)*lh;
   if(m.fl){by+=3*z;let ly=by+fs*1.05;
    m.fl.lines.forEach((ln,li)=>{let px2=nx;ln.forEach((o,oi)=>{if(oi)px2+=m.fl.sp;o.u.forEach(t=>{const hh=t.h;c.font=`${hh?700:400} ${fs}px ${F.sent}`;const tw=c.measureText(t.t).width;
       if(hh){shape(c,{x:px2-1.2,y:ly-fs*.84,w:tw+2.4,h:fs*1.1,r:3,fill:P.hl});shape(c,{x:px2-1.2,y:ly+fs*.2,w:tw+2.4,h:1.2,fill:P.amber});}
       c.fillStyle=hh?P.ink:P.ink2;c.fillText(t.t,px2,ly);px2+=tw;});});ly+=lh;});}
   shape(c,{x,y:y+this.h(c,cw)-5*z,w:cw,h:.5,fill:P.line});}};}
/* like flow(), but a unit may be flagged as the highlighted word */
function flowH(c,parts,fs,maxW){
 const sp=(c.font=`400 ${fs}px ${F.sent}`,c.measureText(' ').width),us=[];let pend=false;
 parts.forEach(p=>{
  if(p.h){const last=us[us.length-1];const tk={t:p.t,h:1,sp:pend&&us.length>0};if(!tk.sp&&last)last.push(tk);else us.push([tk]);pend=false;return;}
  String(p.t||'').split(/(\s+)/).forEach(s=>{if(!s)return;if(/^\s+$/.test(s)){pend=true;return;}const tk={t:s,sp:pend&&us.length>0};if(!tk.sp&&us.length)us[us.length-1].push(tk);else us.push([tk]);pend=false;});});
 const lines=[];let ln=[],lw=0;
 us.forEach(u=>{const w=u.reduce((a,t)=>{c.font=`${t.h?700:400} ${fs}px ${F.sent}`;return a+c.measureText(t.t).width;},0);
  if(ln.length&&lw+sp+w>maxW){lines.push(ln);ln=[];lw=0;}lw+=(ln.length?sp:0)+w;ln.push({u,w});});
 if(ln.length)lines.push(ln);return{lines,sp};}

/* =====================================================================
   DOCUMENT — turn the chosen sets into blocks, then pages
   ===================================================================== */
function makeDoc(spec,cx,sel){
 const ss=sel.slice().sort((a,b)=>a-b),units=makeUnits(spec,cx,ss),opt={};
 units.forEach(u=>{u.E=exercisesOf(u,opt,cx.book);});
 DOC={book:cx.book,ref:cx.ref,units,spec,title:cx.book+' - Worksheet'+(ss.length?' - '+cx.unit+(ss.length>1?'s ':' ')+rangeTxt(ss):''),
  words:units.reduce((a,u)=>a+u.words.length,0)};
 DOC.file=cx.ref+'_'+(ss.length?cx.unit.toLowerCase()+(ss.length>1?'s':'')+(ss.length>1&&ss.every((v,i)=>!i||v===ss[i-1]+1)?(ss[0]+1)+'-'+(ss[ss.length-1]+1):ss.length>1?'-'+ss.length+'x':String(ss[0]+1)):'empty')+'_worksheet';
 return DOC;}
const fname=()=>DOC.file+(st.key?(st.det?'_key-details':'_key'):'')+'_'+(st.color?st.theme.id.replace(/^[a-z]-/,''):st.look)+'.pdf';

/* the blocks of one set's worksheet (a list of groups: each group starts a new page) */
function sheetGroups(){
 z=st.m;const out=[],act=SECS.filter(([k])=>st.sec[k]);
 DOC.units.forEach(u=>{
  const E=u.E,blocks=[],cnt=n=>n+(n===1?' item':' items');
  const sub={label:u.label,sub:'WORKSHEET  ·  '+u.sub,kind:'sheet'};
  act.forEach(([k,title],ai)=>{
   if(k==='fill'&&E.fill.length){
    blocks.push(bTitle('Fill in the Blanks','Choose the word from the box. Change its form if necessary.',cnt(E.fill.length)),bBank(E.bank));
    E.fill.forEach(it=>blocks.push(bFill(it)));blocks.push(bGap(10));}
   if(k==='match'&&E.match.length){
    blocks.push(bTitle('Matching','Write the letter of the correct meaning on the line.',cnt(u.words.length)));
    E.match.forEach((g,gi)=>{if(E.match.length>1)blocks.push(bGroupLabel('Group '+(gi+1)+' of '+E.match.length));
     g.rows.forEach(r=>blocks.push(bMatchRow(r,g.right[r.ans],r.ans,st.ml)));blocks.push(bGap(8));});}
   if(k==='close'&&E.close.length){
    blocks.push(bTitle('Closest Meaning','Circle the word closest in meaning to the word in bold.',cnt(E.close.length)));
    E.close.forEach(q=>blocks.push(bCloseQ(q)));blocks.push(bGap(8));}
  });
  if(blocks.length)out.push({sec:sub,blocks});});
 /* answer key: after every worksheet. Page 1 = the answers by category, two columns on ONE page.
    With "word details" ON, the details of every word follow on the next pages. */
 if(st.key){DOC.units.forEach(u=>{
  const E=u.E,act2=SECS.filter(([k])=>st.sec[k]),has=k=>act2.some(a=>a[0]===k);
  const{M,hl,foot}=dims(),titleB=bTitle('Answer Key',u.label+(st.det?'  \u00B7  answers, then word details':'  \u00B7  answers only'),u.sub.toLowerCase());
  const avail=M.h-foot-10-(hl+16)-(titleB.h()+6);
  out.push({sec:{label:'Answer Key',sub:u.label.toUpperCase(),kind:'key'},blocks:[titleB,bKeyPage(E,has,avail)]});
  if(st.det){
   const tag={};u.words.forEach((w,i)=>{tag[i]=[];});
   if(has('fill'))E.fill.forEach(it=>tag[it.n-1].push('Blank '+it.n));
   if(has('match'))E.match.forEach(g=>g.rows.forEach(r=>tag[r.n-1].push('Match '+r.n+'\u2013'+LET(r.ans))));
   if(has('close'))E.close.forEach(q=>tag[q.wi].push('Closest '+q.n+'\u2013'+LET(q.ans)));
   const blocks=[bTitle('Word Details','Every answer with the word, its meanings and the full sentence.',u.words.length+' words')];
   u.words.forEach((w,i)=>blocks.push(bDetail(i+1,w,tag[i].join('  \u00B7  '),has('fill')?w.fill:null)));
   out.push({sec:{label:'Answer Key',sub:u.label.toUpperCase()+'  \u00B7  DETAILS',kind:'key'},blocks});}
 });}
 return out;}

function paginate(c){
 const{M,k,mx,hl,foot}=dims(),cw=M.w-2*mx,lim=M.h-foot-10*k,top=hl+16*k,pages=[];
 sheetGroups().forEach(g=>{
  let pg={e:[],sec:g.sec},y=top;const flush=()=>{pages.push(pg);pg={e:[],sec:g.sec};y=top;};
  const B=g.blocks,H=B.map(b=>b.h(c,cw));
  for(let i=0;i<B.length;i++){
   let need=H[i],j=i;while(B[j].keep&&j+1<B.length){j++;need+=H[j];}
   if(y+need>lim&&pg.e.length)flush();
   pg.e.push({b:B[i],y});y+=H[i];}
  if(pg.e.length)pages.push(pg);});
 pages.forEach((p,i)=>{p.no=i+1;p.of=pages.length;});
 return pages;}

function paint(c,ox,S,pi,pages,P,im,oy){
 const{M,k,mx,hl,foot}=dims(),W=M.w,H=M.h,pg=pages[pi],sec=pg.sec,cw=W-2*mx,L=LAYER,
  T=L==='all'||L==='txt',BGL=L==='all'||L==='back';
 OXG=ox;
 c.save();c.setTransform(S,0,0,S,ox*S,-(oy||0));c.beginPath();c.rect(0,0,W,H);c.clip();c.textBaseline='alphabetic';
 if(BGL){c.fillStyle=INKS[st.look]?INKS[st.look][1]:'#fff';c.fillRect(0,0,W,H);}
 if(BGL&&st.color&&im){c.save();c.setTransform(S,0,0,S,ox*S,0);
  c.drawImage(im,0,0,W,W);
  const t=document.createElement('canvas');t.width=Math.ceil(W*S);t.height=Math.ceil(H*S);const q=t.getContext('2d');
  q.setTransform(S,0,0,S,0,0);q.drawImage(im,0,H-W,W,W);q.globalCompositeOperation='destination-in';
  const gr=q.createLinearGradient(0,H-W,0,W);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');q.fillStyle=gr;q.fillRect(0,0,W,H);
  c.setTransform(1,0,0,1,ox*S,0);c.drawImage(t,0,0);c.restore();}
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
 /* header: logo (left) - set / week (middle, Times New Roman bold) - book name (right) */
 const ls0=34*k;
 if(T)lockup(c,mx*.55,15*k,ls0,P.L,true);
 if(T){c.textAlign='center';c.fillStyle=P.ink;c.font=`700 ${26*k}px ${TNR}`;ls(c,0);c.fillText(sec.label,W/2,hl*.64);
  c.textAlign='right';c.fillStyle=P.brand;c.font=`700 ${8*k}px ${F.ui}`;ls(c,1.6*k);c.fillText(DOC.book.toUpperCase(),W-mx*.55,hl*.46);
  c.fillStyle=P.lab;c.font=`600 ${7.6*k}px ${F.ui}`;ls(c,1.2*k);c.fillText(sec.sub,W-mx*.55,hl*.46+11*k);ls(c,0);c.textAlign='left';}
 shape(c,{x:mx*.55,y:hl,w:W-mx*1.1,h:1.1*k,fill:P.frame});
 if(L==='all'||L==='txt'||L==='rec')pg.e.forEach(({b,y})=>{b.d(c,mx,y,cw,P);c.textAlign='left';});
 /* footer: e-mail on the left, page number on the right, same line */
 shape(c,{x:mx*.55,y:H-foot,w:W-mx*1.1,h:1.1*k,fill:P.frame});
 if(T){const fy=H-foot*.4,fx0=mx*.55,fx1=W-mx*.55;
  c.textAlign='left';c.font=`600 ${8*k}px ${F.ui}`;c.fillStyle=P.lab;ls(c,.3*k);c.fillText(EMAIL,fx0,fy);const ew=c.measureText(EMAIL).width;
  c.textAlign='right';c.font=`700 ${9.5*k}px ${F.ui}`;c.fillStyle=P.ink;ls(c,0);const pgt='Page '+pg.no+' of '+pg.of;c.fillText(pgt,fx1,fy);const pgw=c.measureText(pgt).width;
  const mid='IQRA VOCAB  ·  '+DOC.book.toUpperCase()+'  ·  '+(sec.kind==='key'?'ANSWER KEY':'WORKSHEET');c.font=`600 ${7*k}px ${F.ui}`;ls(c,.6*k);const mw=c.measureText(mid).width;
  if(W/2-mw/2>fx0+ew+10*k&&W/2+mw/2<fx1-pgw-10*k){c.textAlign='center';c.fillStyle=P.lab;c.fillText(mid,W/2,fy);}
  ls(c,0);c.textAlign='left';}
 c.restore();
}

/* the PDF itself: same engine and same page recipe as the app's own PDF tool (A4 only) */
async function buildPdf(sctx,prog,aborted){
 const chk=()=>{if(aborted&&aborted())throw new Error('aborted');};
 await loadFonts();chk();
 const M=A4,P=pal(),im=st.color?await artImage(st.theme).promise:null,pgs=paginate(sctx),N=pgs.length;
 const sheets=N,pw=M.w,ph=M.h;
 const S=RES/72,TH=st.look==='bw'?150:st.look==='color'?90:24,pdf=new PdfW();
 const catalog=pdf.alloc(),pagesId=pdf.alloc(),info=pdf.alloc(),gsId=pdf.alloc();
 const gsMap=new Map(),gs=(fa,sa)=>{const key=f2(fa)+'_'+f2(sa);if(!gsMap.has(key))gsMap.set(key,{name:'G'+gsMap.size,fa,sa});return gsMap.get(key).name;};
 const Sb=200/72,bcv=document.createElement('canvas');bcv.width=Math.round(M.w*Sb);bcv.height=Math.round(M.h*Sb);
 LAYER='back';try{paint(bcv.getContext('2d'),0,Sb,0,pgs,P,im,0);}finally{LAYER='all';}
 const bblob=await new Promise(r=>bcv.toBlob(r,'image/jpeg',.9)),bgId=pdf.alloc();
 pdf.put(bgId,'/Type/XObject/Subtype/Image/Width '+bcv.width+'/Height '+bcv.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode',new Uint8Array(await bblob.arrayBuffer()));bcv.width=bcv.height=0;
 const total=sheets*2;let step=0;const tick=lbl=>prog&&prog(++step,total,lbl);
 const jobs=[];
 for(let s=0;s<sheets;s++){chk();
  let shapes='';REC=[];LAYER='rec';try{paint(document.createElement('canvas').getContext('2d'),0,1,s,pgs,P,im,0);}finally{LAYER='all';}
  shapes+=REC.map(o=>shapeOps(o,ph,gs)).join('');REC=null;
  const job=await paintBands((c,y0)=>{LAYER='txt';try{paint(c,0,S,s,pgs,P,im,y0);}finally{LAYER='all';}},pw,ph,S,TH,aborted);
  jobs.push({shapes,p:job.p});tick('Page '+(s+1)+' / '+sheets);}
 const kids=[];
 for(let s=0;s<sheets;s++){chk();const{shapes}=jobs[s],m=await jobs[s].p,ids=[];
  let cs=`q ${f2(M.w)} 0 0 ${f2(M.h)} 0 0 cm /Xbg Do Q\n`;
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

/* ---------- fonts (same list as the app's PDF tool) ---------- */
let fontsP=null;
function loadFonts(){return fontsP||(fontsP=Promise.all([
 '700 40px "VF Ragnar Gothic"','500 20px "VF Hasan Uttaradhikar"','700 20px "VF Hasan Uttaradhikar"',
 '400 20px "VF Literata"','500 20px "VF Literata"','600 20px "VF Literata"','italic 400 20px "VF Literata"','700 100px "Noorehira"',
 '600 20px "Instrument Sans"','700 20px "Instrument Sans"','700 20px "Bricolage Grotesque"','400 20px "Newsreader"','500 20px "Hind Siliguri"'].map(d=>document.fonts.load(d,'abc ইবা اقرأ').catch(()=>{}))).then(()=>document.fonts.ready).catch(()=>{}));}

/* ---------- UI (the panel re-uses the PDF tool's own classes: vc-ov, vc-panel, vc-sw, vc-chip, qzset ...) ---------- */
const el=(tag,a,...kids)=>{const e=document.createElement(tag);for(const k in(a||{})){const v=a[k];if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v);}kids.flat().forEach(c=>c!=null&&e.append(c.nodeType?c:document.createTextNode(c)));return e;};
const SVG=(d)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON_WS=SVG('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 17h4"/>');
const ICON_GEN=SVG('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>');
const ICON_PDF=SVG('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6m0 0-2.5-2.5M12 17l2.5-2.5"/>');
const ICON_X='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const ICON_TUNE=SVG('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>');
let OPEN=null;
function toast(m){const t=el('div',{class:'vc-toast',role:'status'},m);document.body.append(t);setTimeout(()=>t.remove(),3400);}
function openPanel(spec){
 if(window.IQJ&&IQJ.busy('p1')){IQJ.show();return;}
 if(OPEN)return;
 const cx=ctxOf(spec),fixed=!!spec.fixed;
 const lkd=s=>{if(fixed)return false;try{const a=window.__IQAPP,fi=spec.k==='bar'?Math.max(0,(a.FOLDERS||[]).findIndex(f=>f&&f.id==='barrons-1100')):spec.fi;return !!(a&&a.IQC&&a.IQC.lockedSet(fi<0?2:fi,s));}catch(e){return false;}};
 let sel;
 if(fixed)sel=(spec.sel||[0]).slice();
 else{const sv=store.get('sel.'+cx.key,null);sel=(Array.isArray(sv)?sv:[]).filter(v=>Number.isInteger(v)&&v>=0&&v<cx.n&&!lkd(v));if(!sel.length)sel=(spec.sel&&spec.sel.length?spec.sel:[0]).filter(v=>!lkd(v));if(!sel.length)sel=[0];}
 OPEN=true;
 makeDoc(spec,cx,sel);
 const sc=document.createElement('canvas'),sctx=sc.getContext('2d');let pages=[],cur=0,tok=0,raf=0;
 const pv=el('canvas',{role:'img','aria-label':'Worksheet page preview'}),pvw=el('div',{class:'pdf-pv'},pv),info=el('div',{class:'vc-fname'}),pn=el('span',{class:'pdf-pn'});
 const sub=el('small');
 async function draw(){
  const t=++tok;await loadFonts();pages=paginate(sctx);cur=Math.max(0,Math.min(cur,pages.length-1));
  const{M}=dims();pvw.style.aspectRatio=M.w+'/'+M.h;pvw.style.setProperty('--ar',M.w/M.h);
  const S=Math.min(2.2,900/M.w);
  if(!pages.length){pv.width=Math.round(M.w*S);pv.height=Math.round(M.h*S);const q=pv.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,pv.width,pv.height);q.fillStyle='#76809F';q.textAlign='center';q.font='600 '+(14*S)+'px '+F.ui;
   q.fillText(sel.length?'Choose at least one exercise':'Choose at least one '+cx.unit.toLowerCase(),pv.width/2,pv.height/2);pn.textContent='No pages';info.textContent='';return;}
  pn.textContent='Page '+(cur+1)+' of '+pages.length;
  const P=pal(),im=st.color?await artImage(st.theme).promise:null;if(t!==tok)return;
  pv.width=Math.round(M.w*S);pv.height=Math.round(M.h*S);
  paint(pv.getContext('2d'),0,S,cur,pages,P,im);
  info.textContent=fname()+' · '+pages.length+' pages · '+M.w.toFixed(0)+'×'+M.h.toFixed(0)+' pt A4';
 }
 const bctx=document.createElement('canvas').getContext('2d'),stat=el('div',{class:'vc-fname'}),kbs=b=>b.size>1048576?(b.size/1048576).toFixed(1)+' MB':Math.round(b.size/1024)+' KB';
 const RING='<svg viewBox="0 0 46 46" aria-hidden="true"><g class="sp"><circle class="orb" cx="23" cy="23" r="21"/></g><circle class="trk" cx="23" cy="23" r="16"/><circle class="arc" cx="23" cy="23" r="16" transform="rotate(-90 23 23)" stroke-dasharray="100.53" stroke-dashoffset="100.53"/></svg>';
 const pctEl=el('b',null,'0%'),ring=el('div',{class:'pdf-ring',hidden:true,role:'progressbar','aria-label':'Creating the PDF','aria-valuemin':'0','aria-valuemax':'100'},el('span',{html:RING,style:'display:contents'}),pctEl);
 function setPct(p){pctEl.textContent=p+'%';ring.setAttribute('aria-valuenow',String(p));const a=ring.querySelector('.arc');if(a)a.style.strokeDashoffset=String(100.53*(1-p/100));}
 const anyEx=()=>SECS.some(([k])=>st.sec[k]);
 const ready=()=>sel.length&&anyEx();
 const msgNeed=()=>!sel.length?'Choose at least one '+cx.unit.toLowerCase()+' to create a PDF.':!anyEx()?'Choose at least one exercise to create a PDF.':'';
 function toIdle(){stat.classList.remove('ok');stat.textContent=msgNeed();ring.hidden=true;if(typeof dl!=='undefined'){dl.firstChild.innerHTML=ICON_GEN;dl.lastChild.textContent='Generate PDF';if(!dl.dataset.busy)dl.disabled=!ready();}}
 let job=null,pt=0;
 const sigOf=()=>JSON.stringify([st.look,st.color,st.color?st.theme.id:0,st.m,sel,st.sec,st.key,st.det,st.ml,IQV31.sig('ws')]);
 function startJob(){
  if(!ready())return null;
  const sg=sigOf();if(job&&job.sig===sg)return job;if(job)job.abort=true;
  const j=job={sig:sg,abort:false,blob:null,doc:DOC,fn:fname()};
  j.p=buildPdf(bctx,(i,n)=>{j.pct=i/n;j.step=i+'/'+n;if(job===j)setPct(Math.round(i/n*100));},()=>j.abort)
   .then(b=>{j.blob=b;return b;},e=>{if(job===j)job=null;if(!j.abort)throw e;return null;});
  return j;}
 function schedule(){clearTimeout(pt);if(job&&job.sig!==sigOf()){job.abort=true;job=null;}if(!job)toIdle();else stat.textContent=job.blob?'PDF ready · '+kbs(job.blob):'';if(!ready())stat.textContent=msgNeed();}
 const redraw=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);schedule();};
 const seg=(opts,get,set)=>{const w=el('div',{class:'vc-seg fmt pdf-seg',role:'group'});opts.forEach(([v,l])=>{const b=el('button',{class:'vc-chip',type:'button','aria-pressed':String(get()===v),onclick:()=>{set(v);[...w.children].forEach((x,i)=>x.setAttribute('aria-pressed',String(get()===opts[i][0])));sync();redraw();}},l);w.append(b);});return w;};
 const chips=[];
 const rebuild=()=>{makeDoc(spec,cx,sel);cur=0;if(!fixed)store.set('sel.'+cx.key,sel);};
 let chooserApi=null;
 const chooser=fixed?null:(()=>{
  const setChips=Array.from({length:cx.n},(_,s)=>{
   const lk=lkd(s);
   const b=el('button',{class:'qzset'+(lk?' lkd':''),type:'button',style:'--h:'+cx.hue(s),'aria-pressed':String(!lk&&sel.includes(s)),'aria-disabled':lk?'true':null,title:lk?'Locked':null,onclick:()=>{if(lk)return;const k=sel.indexOf(s);if(k>=0)sel.splice(k,1);else{sel.push(s);sel.sort((a,b)=>a-b);}rebuild();sync();redraw();}},el('i'),cx.unit+' '+(s+1),lkd(s)?el('span',{class:'lkmark','aria-hidden':'true'},'\u{1F512}'):null);
   chips.push(b);return b;});
  const sumT=el('span',{class:'wsp-t'}),setBtn=el('button',{class:'wsp-btn',type:'button','aria-haspopup':'dialog',onclick:()=>pickOpen()},el('span',{class:'wsp-l'},'Choose '+cx.unit.toLowerCase()+'s'),sumT,el('span',{class:'wsp-c','aria-hidden':'true',html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m8 10 4 4 4-4"/></svg>'}));
  let pk=null;
  function pickClose(){if(!pk)return;pk.remove();pk=null;document.removeEventListener('keydown',pkKey,true);setBtn.focus({preventScroll:true});}
  function pkKey(e){if(e.key==='Escape'){e.stopPropagation();pickClose();}}
  function pickOpen(){if(pk)return;
   pk=el('div',{class:'wsp-ov',role:'dialog','aria-modal':'true','aria-label':'Choose '+cx.unit.toLowerCase()+'s'},el('div',{class:'wsp-scrim',onclick:pickClose}),
    el('div',{class:'wsp-card'},
     el('div',{class:'wsp-h'},el('b',null,'Choose '+cx.unit.toLowerCase()+'s'),el('div',{class:'row'},
      el('button',{class:'qzmini',type:'button',onclick:()=>{sel.length=0;for(let i=0;i<cx.n;i++)if(!lkd(i))sel.push(i);rebuild();sync();redraw();}},'All'),
      el('button',{class:'qzmini',type:'button',onclick:()=>{sel.length=0;rebuild();sync();redraw();}},'None'))),
     el('div',{class:'qzsets'},setChips),
     setChips.some(b=>b.classList.contains('lkd'))?el('p',{class:'vc-note lkn'},'Locked '+cx.unit.toLowerCase()+'s are not available here until they are unlocked in the app.'):null,
     el('button',{class:'vc-btn wsp-done',type:'button',onclick:pickClose},'Done')));
   ov.append(pk);document.addEventListener('keydown',pkKey,true);}
  chooserApi={sumT,pickClose};
  return el('div',{class:'vc-sec qz wsp'},setBtn);})();
 /* exercises: any combination */
 const exBtns=SECS.map(([k,l])=>el('button',{class:'vc-chip ws-ex',type:'button','aria-pressed':String(!!st.sec[k]),onclick:()=>{st.sec[k]=!st.sec[k];store.set('sec2',st.sec);cur=0;sync();redraw();}},l));
 const exSec=el('div',{class:'vc-sec'},el('label',null,'Exercises'),el('div',{class:'vc-seg ws-exs',role:'group'},exBtns));
 const mlSeg=seg([['en','English'],['bn','Bangla'],['both','Both']],()=>st.ml,v=>{st.ml=v;store.set('ml',v);cur=0;});
 const mlSec=el('div',{class:'vc-sec'},el('label',null,'Matching: meanings shown in'),mlSeg);
 /* answer key: ON / OFF, and (when on) answers only  ↔  answers with the details of the word */
 const keySw=el('button',{class:'vc-sw',type:'button',role:'switch','aria-checked':String(st.key),onclick:()=>{st.key=!st.key;store.set('key',st.key);cur=0;sync();redraw();}},el('b',null,'Answer key at the end'),el('i'));
 const detSw=el('button',{class:'vc-sw',type:'button',role:'switch','aria-checked':String(st.det),onclick:()=>{if(!st.key)return;st.det=!st.det;store.set('det',st.det);cur=0;sync();redraw();}},el('b',null,'Answers with word details'),el('i'));
 const keyNote=el('p',{class:'vc-note'});
 const keySec=el('div',{class:'vc-sec'},el('label',null,'Answer key'),el('div',{class:'vc-sws'},keySw,detSw),keyNote);
 /* colour theme strip (needs the V-card themes; hidden when the app has none) */
 const thWrap=el('div',{class:'vc-themes',role:'group','aria-label':'Colour theme'});let lock=0,sr=0;
 const centre=(b,sm)=>{const r=thWrap.getBoundingClientRect(),q=b.getBoundingClientRect();thWrap.scrollTo({left:Math.max(0,thWrap.scrollLeft+(q.left+q.width/2)-(r.left+r.width/2)),behavior:sm?'smooth':'auto'});};
 const pick=t=>{if(t===st.theme)return;st.theme=t;store.set('theme',t.id);[...thWrap.children].forEach((x,i)=>x.setAttribute('aria-pressed',String(THEMES[i]===t)));redraw();};
 const mid=()=>{const r=thWrap.getBoundingClientRect();if(!r.width)return;const m=r.left+r.width/2;let best=0,bd=1e9;[...thWrap.children].forEach((b,i)=>{const q=b.getBoundingClientRect(),d=Math.abs(q.left+q.width/2-m);if(d<bd){bd=d;best=i;}});pick(THEMES[best]);};
 THEMES.forEach(t=>{const b=el('button',{class:'vc-th',type:'button','aria-pressed':String(t===st.theme),title:t.name,onclick:()=>{lock=Date.now()+650;pick(t);centre(b,true);setTimeout(mid,680);}},el('img',{alt:'',src:artImage(t).url,loading:'lazy'}),el('span',null,t.name));thWrap.append(b);});
 thWrap.addEventListener('scroll',()=>{if(Date.now()<lock)return;cancelAnimationFrame(sr);sr=requestAnimationFrame(mid);},{passive:true});
 const themeSec=el('div',{class:'vc-sec'},el('label',null,'Colour theme',el('span',{class:'vc-swipe'},'swipe ↔ · middle one is used')),thWrap);
 const colorSec=el('div',{class:'vc-sec'},el('label',null,'Colour'),seg(Object.keys(INKS).map(k=>[k,INKS[k][0]]).concat([['bw','Black & white']]).concat(THEMES.length?[['color','Colourful']]:[]),()=>st.look,v=>{st.look=v;st.color=v==='color';store.set('look',v);store.set('color',st.color);}));
 /* font size */
 const setP=r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');
 const mOut=el('span',{class:'vc-resout'}),mR=el('input',{type:'range',class:'vc-range',min:70,max:140,step:1,'aria-label':'Font size'});
 mR.addEventListener('input',()=>{st.m=+mR.value/100;store.set('m',st.m);cur=0;sync();redraw();});IQV31.hook('ws',()=>{cur=0;sync();redraw();}); /* v31 */
 const note=el('p',{class:'vc-note'},'A4 pages. Every exercise starts under its own Times New Roman title; the answer key follows the last worksheet.');
 function sync(){mR.value=Math.round(st.m*100);mOut.textContent=Math.round(st.m*100)+'%';setP(mR);
  themeSec.hidden=!st.color||!THEMES.length;
  exBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(!!st.sec[SECS[i][0]])));
  mlSec.hidden=!st.sec.match;
  keySw.setAttribute('aria-checked',String(st.key));detSw.setAttribute('aria-checked',String(st.key&&st.det));detSw.disabled=!st.key;detSw.style.opacity=st.key?'':'.5';
  keyNote.textContent=!st.key?'No answer key will be added.':st.det?'ON: every answer comes with the word, its pronunciation, English and Bangla meanings and the full sentence.':'OFF: answers only, as short as possible.';
  chips.forEach((b,i)=>b.setAttribute('aria-pressed',String(sel.includes(i))));
  if(chooserApi)chooserApi.sumT.textContent=sel.length?(sel.length===cx.n?'All '+cx.n:sel.length+' selected \u00B7 '+rangeTxt(sel)):'None selected';
  sub.textContent=cx.book+' · '+(sel.length?cx.unit+(sel.length>1?'s ':' ')+rangeTxt(sel)+' · '+DOC.words+' words':'nothing chosen');
  if(typeof dl!=='undefined'&&!dl.dataset.busy)dl.disabled=!ready();}
 const dl=el('button',{class:'vc-btn',type:'button',onclick:async()=>{
  if(!ready()||dl.dataset.busy)return;
  if(job&&job.blob){const url=URL.createObjectURL(job.blob),a=el('a',{href:url,download:job.fn});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),6000);toast('Saved '+job.fn+' ('+kbs(job.blob)+')');return;}
  dl.dataset.busy='1';dl.disabled=true;dl.lastChild.textContent='Generating…';stat.classList.remove('ok');stat.textContent='';setPct(0);ring.hidden=false;
  const j=startJob();let ok=false;const T=window.IQJ&&IQJ.add('p1',j.fn,j);
  try{const blob=await j.p;ok=!!blob&&job===j;}catch(e){console.error(e);toast(e.message||'Could not create the PDF.');}
  if(T)T.end(!!j.blob);
  delete dl.dataset.busy;
  if(ok&&!ov.isConnected){const u=URL.createObjectURL(j.blob),a=el('a',{href:u,download:j.fn});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6000);return;}
  if(ok){setPct(100);setTimeout(()=>{if(job===j)ring.hidden=true;},450);stat.classList.add('ok');stat.textContent='PDF ready · '+kbs(j.blob);dl.firstChild.innerHTML=ICON_PDF;dl.lastChild.textContent='Save PDF';dl.disabled=false;}
  else toIdle();}},el('span',{html:ICON_GEN,style:'display:inline-flex'}),'Generate PDF');
 const prev=el('button',{class:'vc-chip',type:'button',onclick:()=>{if(cur>0){cur--;redraw();}}},'‹ Prev'),next=el('button',{class:'vc-chip',type:'button',onclick:()=>{if(cur<pages.length-1){cur++;redraw();}}},'Next ›');
 const panel=el('div',{class:'vc-panel',role:'dialog','aria-modal':'true','aria-label':'Create worksheet PDF'},
  el('div',{class:'vc-top'},el('div',null,el('h3',null,'Create Worksheet PDF'),sub),el('button',{class:'vc-x',type:'button','aria-label':'Close',onclick:close},el('span',{html:ICON_X,style:'display:inline-flex'}))),
  el('div',{class:'vc-body'},
   el('div',{class:'vc-stage'},pvw,el('div',{class:'pdf-nav'},prev,pn,next),info),
   el('div',{class:'vc-ctl'},
    chooser,exSec,mlSec,keySec,
    colorSec,themeSec,
    el('div',{class:'vc-sec'},el('div',{class:'vc-reshead'},el('label',null,'Font size'),mOut),mR),note,
    el('div',{class:'pdf-gen'},stat,el('div',{class:'vc-save'},ring,dl)))));
 const ov=el('div',{class:'vc-ov pdf-ov ws-ov'},el('div',{class:'vc-scrim',onclick:close}),panel);
 function onKey(e){if(e.key==='Escape'){e.stopPropagation();close();}}
 function onPop(){close();}
 function close(){if(chooserApi)chooserApi.pickClose();if(job&&!dl.dataset.busy)job.abort=true;clearTimeout(pt);document.removeEventListener('keydown',onKey,true);removeEventListener('popstate',onPop);cancelAnimationFrame(raf);tok++;ov.remove();document.body.style.overflow=OPEN_OV;OPEN=null;}
 const OPEN_OV=document.body.style.overflow;
 document.body.style.overflow='hidden';document.body.append(ov);document.addEventListener('keydown',onKey,true);addEventListener('popstate',onPop);
 sync();draw();schedule();try{if(THEMES.length){const sel0=thWrap.children[THEMES.indexOf(st.theme)];if(sel0){lock=Date.now()+500;centre(sel0,false);setTimeout(()=>centre(sel0,false),150);}}}catch(e){}
 return{close,state:()=>({st,DOC,sel,pages:()=>pages}),setSel:v=>{sel.length=0;v.forEach(x=>sel.push(x));rebuild();sync();redraw();}};
}

/* the Worksheet button: same pill as the green PDF button, in the app's blue so the two are easy to tell apart */
function button(spec){
 const b=el('button',{class:'pdfb wsb',type:'button','aria-label':spec.k==='bar'?'Create printable worksheets of Barron’s weeks':'Create printable worksheets',title:'Printable worksheet PDF'},el('span',{html:ICON_WS,style:'display:inline-flex'}),el('span',null,'Worksheet'));
 b.addEventListener('click',e=>{e.stopPropagation();openPanel(spec);});
 return b;}

/* ---------- hook: every PDF button the app creates now comes with a Worksheet button beside it ---------- */
function hook(){
 const P=window.IQPDF;if(!P||P.__ws)return !!(P&&P.__ws);
 const orig=P.button;
 P.button=function(spec){const f=document.createDocumentFragment();f.append(orig.apply(this,arguments),button(spec));return f;};
 P.__ws=true;return true;}
if(!hook()){let n=0;const t=setInterval(()=>{if(hook()||++n>100)clearInterval(t);},50);}
window.IQWS={open:openPanel,button,hook};

})();
