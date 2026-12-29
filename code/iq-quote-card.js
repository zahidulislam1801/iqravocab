
/* ======================= Verse / quote card: save as photo (uses the V-card fonts, background colours and footer) ======================= */
(function(){'use strict';
if(window.IQQC)return;
const el=(t,a,...k)=>{const e=document.createElement(t);for(const n in(a||{})){const v=a[n];if(v==null||v===false)continue;if(n==='class')e.className=v;else if(n==='html')e.innerHTML=v;else if(n.slice(0,2)==='on')e.addEventListener(n.slice(2),v);else e.setAttribute(n,v===true?'':v);}k.flat(9).forEach(c=>c!=null&&c!==false&&e.append(c.nodeType?c:document.createTextNode(c)));return e;};
const ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15m0 0-6-6m6 6 6-6"/></svg>';
const IMG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-4.6-4.6a1.5 1.5 0 0 0-2.1 0L6 19.5"/></svg>';
const I_DL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16"/></svg>';
const I_SH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/></svg>';
const I_X='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const FD='"Bricolage Grotesque","Segoe UI",system-ui,sans-serif',FU='"Instrument Sans","Segoe UI",system-ui,sans-serif',FR='"Newsreader","Iowan Old Style",Georgia,serif',FA='"Noorehira","Scheherazade New","Amiri",serif';
const RATIOS=[{id:'1:1',n:'Square',w:1,h:1},{id:'4:5',n:'Portrait',w:4,h:5},{id:'9:16',n:'Story',w:9,h:16},{id:'16:9',n:'Wide',w:16,h:9}];
const STYLES=[{id:'hue',n:'Verse colour'},{id:'sand',n:'Golden sand'},{id:'night',n:'Night'},{id:'q-nut',n:'Editorial'},{id:'q-remind',n:'Reminder'},{id:'q-cream',n:'Cream Reminder'}];
const vcT=()=>((window.VCard&&VCard.themes)||[]).filter(t=>t&&t.id&&t.name&&t.art);const vArt={};
const lsGet=(k,d)=>{try{const v=localStorage.getItem('iqq.'+k);return v==null?d:v;}catch(e){return d;}},lsSet=(k,v)=>{try{localStorage.setItem('iqq.'+k,v);}catch(e){}};

function themeOf(style,h){
  if(style.slice(0,2)==='v:'){const t=vcT().find(x=>x.id===style.slice(2));if(t)return Object.assign({},themeOf('sand',h),{ink:t.ink,ink2:t.ink2,brand:t.brand,box:t.box,line:t.boxLine,frame:t.frame||t.brand});}
  const VC=window.VCard,mix=VC&&VC._mixW?VC._mixW:((hh,s,l,a)=>`hsla(${hh},${s}%,${l}%,${a})`);
  if(style==='night')return{dark:1,g:['#5A6CFF','#1FCB86'],ga:[.34,.16],ink:'#EEF1FF',ink2:'#AEB8DA',brand:'#FFD27A',amber:'#FFC247',box:'rgba(255,210,122,.10)',line:'rgba(255,210,122,.34)',key:'rgba(255,210,122,.14)',keyLine:'rgba(255,210,122,.4)',frame:'#E3B24A',ghost:'rgba(255,210,122,.085)',lab:'#8F9AC2',pill:'rgba(20,27,52,.8)'};
  if(style==='sand')return{g:['#F2C660','#1F3E86'],ga:[.5,.1],base:['#FFFBF1','#F4E3BC'],ink:'#2A2110',ink2:'#5E4F2E',brand:'#1F3E86',amber:'#E89B00',box:'rgba(255,255,255,.7)',line:'rgba(184,137,43,.5)',key:'rgba(255,255,255,.7)',keyLine:'rgba(184,137,43,.5)',frame:'#B8892B',ghost:'rgba(184,137,43,.11)',lab:'#85764F',pill:'rgba(255,255,255,.8)'};
  const hs=(s,l,a)=>`hsla(${h},${s}%,${l}%,${a})`;
  return{g:[`hsl(${h},85%,60%)`,`hsl(${h},85%,60%)`],ga:[.26,.14],ink:'#111A36',ink2:'#47537A',brand:`hsl(${h},70%,40%)`,amber:'#E89B00',box:mix(h,70,44,.13),line:mix(h,70,44,.34),key:mix(h,70,44,.17),keyLine:mix(h,70,44,.36),frame:`hsl(${h},70%,44%)`,ghost:hs(78,56,.11),lab:'#76809F',pill:'rgba(255,255,255,.85)'};
}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function ls(c,px){if('letterSpacing' in c)c.letterSpacing=px+'px';}
function wrap(c,text,maxW){const ws=String(text).trim().split(/\s+/),out=[];let cur='';for(const w of ws){const t=cur?cur+' '+w:w;if(cur&&c.measureText(t).width>maxW){out.push(cur);cur=w;}else cur=t;}if(cur)out.push(cur);return out;}

/* what to draw, from one item of the app's list (verse, quote or Friday reminder) */
function parts(k){
  if(k.q&&k.e)k=Object.assign({},k,{e:String(k.e).trim().replace(/^["“]+|["”]+$/g,'')});
  if(k.f)return{kind:'fri',label:'Jumma reminder',pl:'Jumma Mubarak',f:k.f};
  if(k.q)return{kind:'quote',label:k.hd?'Hadith':'Quote',pl:k.pl||'Motivation',e:k.e,r:k.r};
  return{kind:'verse',label:'Verse',pl:k.pl||'',a:k.a,e:k.e,r:k.r,k:k.k};
}
function fileName(k){
  const slug=s=>String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)||'card';
  if(k.f)return 'jumma-reminder.png';
  if(k.q)return 'quote_'+slug(String(k.r||'').replace(/^[—–-]\s*/,''))+'.png';
  const m=/\((\d+)\)\s*·\s*Verse\s*(\d+)/i.exec(k.r||'');return m?'verse_'+m[1]+'-'+m[2]+'.png':'verse_'+slug(k.e)+'.png';
}

/* big Arabic ghost (\u0625\u0642\u0631\u0623) in the top-right corner, built the way the vocabulary V-card builds it: drawn solid on a scratch canvas and laid on once with one opacity, so the joined letters never turn darker where they cross */
function arGhost(c,cv,BW,BH,K,col,k){
  try{
    const px=document.createElement('canvas').getContext('2d');px.fillStyle='#000';px.fillStyle=col;const n=px.fillStyle;let m,g=[0,0,0,1];
    if((m=/^#([0-9a-f]{6})$/i.exec(n)))g=[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)).concat(1);
    else if((m=/^rgba?\(([^)]+)\)/i.exec(n))){const p=m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);g=[p[0],p[1],p[2],p.length>3?p[3]:1];}
    const sc=document.createElement('canvas');sc.width=cv.width;sc.height=cv.height;
    const q=sc.getContext('2d');q.setTransform(cv.width/BW,0,0,cv.height/BH,0,0);q.textBaseline='alphabetic';
    q.direction='rtl';q.textAlign='right';const fs=1000*.46*K;q.font=`700 ${fs}px ${FA}`;
    const am=q.measureText('\u0625\u0642\u0631\u0623');q.fillStyle=`rgb(${g[0]},${g[1]},${g[2]})`;
    q.fillText('\u0625\u0642\u0631\u0623',BW+5,(am.actualBoundingBoxAscent||fs*.6)+8);
    c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=g[3]*k;c.drawImage(sc,0,0);c.restore();sc.width=sc.height=0;
  }catch(e){}
}
function draw(cv,N,k,o,keyImg){
  const RA=o.ratio,asp=RA.w/RA.h,BW=asp>=1?1000*asp:1000,BH=asp>=1?1000:1000/asp;
  cv.width=Math.round(N*BW/1000);cv.height=Math.round(N*BH/1000);
  const c=cv.getContext('2d');c.setTransform(N/1000,0,0,N/1000,0,0);c.textBaseline='alphabetic';c.textAlign='left';
  if(o.style.slice(0,2)==='q-'&&window.IQQX){IQQX(c,BW,BH,parts(k),k,o.style,window.VCard&&VCard._logo);return;}
  const T=themeOf(o.style,k.h||230),D=parts(k),PX=76,CW=BW-PX*2;
  const K=asp<1?Math.min(1.45,Math.pow(1/asp,.65)):1;
  /* 1 · background */
  if(T.dark){const g=c.createLinearGradient(0,0,BW,BH);g.addColorStop(0,'#141B34');g.addColorStop(1,'#0B1022');c.fillStyle=g;}
  else if(T.base){const g=c.createLinearGradient(0,0,BW,BH);g.addColorStop(0,T.base[0]);g.addColorStop(1,T.base[1]);c.fillStyle=g;}
  else c.fillStyle='#fff';
  c.fillRect(0,0,BW,BH);
  const glow=(cx,cy,rad,col,a,stop)=>{c.save();c.translate(cx,cy);c.scale(BW,BH);const g=c.createRadialGradient(0,0,0,0,0,rad);const m=/^hsl\((\d+),(\d+)%,(\d+)%\)$/.exec(col);const rgba=m?`hsla(${m[1]},${m[2]}%,${m[3]}%,`:null;
    const cc=rgba||(()=>{const s=document.createElement('canvas').getContext('2d');s.fillStyle=col;const v=s.fillStyle;const q=/^#([0-9a-f]{6})$/i.exec(v);return q?`rgba(${parseInt(q[1].slice(0,2),16)},${parseInt(q[1].slice(2,4),16)},${parseInt(q[1].slice(4,6),16)},`:'rgba(0,0,0,';})();
    g.addColorStop(0,cc+a+')');g.addColorStop(stop,cc+'0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();};
  glow(BW,0,.95,T.g[0],T.ga[0],.62);glow(0,BH,.75,T.g[1],T.ga[1],.7);
  const va=o.style.slice(0,2)==='v:'&&vArt[o.style+o.ratio.id];if(va){c.drawImage(va,0,0,BW,BH);}
  /* ghost letter (surah number / quote mark), bottom right, like the V-card's ghost letter */
  if(o.ghost){c.save();c.font=`800 ${560*K}px ${FD}`;c.textAlign='right';ls(c,-28*K);c.fillStyle=T.ghost;c.fillText(String(k.s!=null?k.s:(k.f?'ج':'“')),BW+34,BH+70*K);ls(c,0);c.restore();}
  if(o.ghost)arGhost(c,cv,BW,BH,K,T.ghost,.68);
  /* side line + frame */
  c.fillStyle=T.frame;rr(c,0,BH/2-220,9,440,4.5);c.fill();
  if(o.border){c.save();c.strokeStyle=T.frame;c.lineWidth=3.2;rr(c,24,24,BW-48,BH-48,34);c.stroke();c.globalAlpha=.55;c.lineWidth=1.3;rr(c,37,37,BW-74,BH-74,24);c.stroke();c.globalAlpha=1;
    const dia=(x,y)=>{c.save();c.translate(x,y);c.rotate(Math.PI/4);c.fillStyle=T.frame;c.fillRect(-6,-6,12,12);c.restore();};
    [[24,BH/2],[BW-24,BH/2],[BW/2,24],[BW/2,BH-24]].forEach(([x,y])=>dia(x,y));
    [[24,24],[BW-24,24],[24,BH-24],[BW-24,BH-24]].forEach(([x,y])=>{c.fillStyle=T.frame;c.beginPath();c.arc(x,y,7,0,7);c.fill();c.fillStyle=T.dark?'#0B1022':'#fff';c.globalAlpha=.9;c.beginPath();c.arc(x,y,2.6,0,7);c.fill();c.globalAlpha=1;});c.restore();}
  /* 2 · header: small amber bar, what it is, the verse number / topic on the right */
  c.fillStyle=T.amber;rr(c,PX,86*K,22*K,7*K,3.5*K);c.fill();
  c.fillStyle=T.brand;c.font=`700 ${24*K}px ${FU}`;ls(c,4*K);c.fillText(D.label.toUpperCase(),PX+34*K,98*K);ls(c,0);
  if(D.pl){c.font=`600 ${21*K}px ${FU}`;const w=c.measureText(D.pl).width+34*K;c.fillStyle=T.pill;rr(c,BW-PX-w,76*K,w,42*K,21*K);c.fill();c.strokeStyle=T.line;c.lineWidth=1.4;c.stroke();c.fillStyle=T.brand;c.textAlign='center';c.fillText(D.pl,BW-PX-w/2,104*K);c.textAlign='left';}
  /* 3 · body blocks, scaled until they fit between header and footer, then centred */
  const top=150*K,bot=BH-150,avail=bot-top;
  const font=(w,s,f,it)=>`${it?'italic ':''}${w} ${s}px ${f}`;
  function build(s){
    const B=[];let H=0;const gap=34*s*K;
    const add=b=>{if(B.length)H+=gap;b.y=H;H+=b.h;B.push(b);};
    const plate=(lines,fs,lh,fam,padY,extra)=>({h:lines.length*lh+padY*2,lines,fs,lh,fam,padY,...extra});
    const meas=(f,txt,w)=>{c.font=f;return wrap(c,txt,w);};
    const refB=(txt)=>{const fs=32*s*K*IQV31.z('mc','ref');const L=meas(font(400,fs,FR,1),txt,CW);return{t:'ref',h:L.length*fs*1.45,lines:L,fs,lh:fs*1.45};};
    if(D.kind==='verse'){
      const fs=86*s*K*IQV31.z('mc','ar'),lh=fs*1.95,padY=34*s*K; /* v31 */c.direction='rtl';const L=meas(font(400,fs,FA),D.a,CW-90);c.direction='ltr';
      add({t:'ar',...plate(L,fs,lh,FA,padY)});
      const e=46*s*K*IQV31.z('mc','en'),EL=meas(font(500,e,FR),D.e,CW);add({t:'en',h:EL.length*e*1.45,lines:EL,fs:e,lh:e*1.45});
      add(refB(D.r||''));
      if(D.k){const kf=38*s*K*IQV31.z('mc','key'),ic=78*s*K,tw=CW-26*2*s*K-ic-22*s*K;const L2=meas(font(600,kf,FD),D.k,tw);add({t:'key',h:Math.max(ic+36*s*K,L2.length*kf*1.4+40*s*K),lines:L2,fs:kf,lh:kf*1.4,ic});}
    }else if(D.kind==='quote'){
      const fs=66*s*K*IQV31.z('mc','en'),lh=fs*1.45,padY=56*s*K;const L=meas(font(500,fs,FR),D.e,CW-100);
      add({t:'q',...plate(L,fs,lh,FR,padY)});add(refB(D.r||''));
    }else{
      D.f.forEach(([cc,t],i)=>{
        if(cc==='ar'){const fs=78*s*K*IQV31.z('mc','ar'),lh=fs*1.9,padY=30*s*K;c.direction='rtl';const L=meas(font(400,fs,FA),t,CW-90);c.direction='ltr';add({t:'ar',...plate(L,fs,lh,FA,padY)});}
        else{const head=i===0,fs=(head?62:44)*s*K*IQV31.z('mc','txt'),fam=head?FD:FR,w=head?700:500;const L=meas(font(w,fs,fam),t,CW);add({t:'txt',h:L.length*fs*1.4,lines:L,fs,lh:fs*1.4,fam,w,head});}
      });
    }
    return{B,H};
  }
  let s=1.12,R=build(s);while(R.H>avail&&s>.34){s-=.04;R=build(s);}
  const y0=top+Math.max(0,(avail-R.H)/2);
  R.B.forEach(b=>{
    const y=y0+b.y;
    if(b.t==='ar'||b.t==='q'){
      c.fillStyle=T.box;rr(c,PX,y,CW,b.h,22*K);c.fill();c.strokeStyle=T.line;c.lineWidth=1.6;c.stroke();
      if(b.t==='q'){c.save();c.fillStyle=T.amber;c.font='700 '+Math.round(130*K)+'px Georgia,serif';c.textAlign='left';c.fillText('“',PX+18*K,y+86*K);c.textAlign='right';c.fillText('”',PX+CW-18*K,y+b.h+40*K);c.restore();}
      if(b.t==='ar'){c.fillStyle=T.amber;rr(c,BW/2-22,y-1.5,44,3,1.5);c.fill();rr(c,BW/2-22,y+b.h-1.5,44,3,1.5);c.fill();}
      c.fillStyle=b.t==='ar'?IQV31.col('mc','ar',T.ink):IQV31.col('mc','en',T.ink);c.textAlign='center';
      if(b.t==='ar'){c.direction='rtl';c.font=font(400,b.fs,FA);if('wordSpacing' in c)c.wordSpacing=(b.fs*.12)+'px';}else c.font=font(500,b.fs,FR);
      b.lines.forEach((ln,i)=>c.fillText(ln,BW/2,y+b.padY+b.lh*(b.t==='ar'?.7:.76)+i*b.lh));
      c.direction='ltr';if('wordSpacing' in c)c.wordSpacing='0px';c.textAlign='left';
    }else if(b.t==='en'){c.fillStyle=IQV31.col('mc','en',T.ink);c.font=font(500,b.fs,FR);b.lines.forEach((ln,i)=>c.fillText(ln,PX,y+b.fs*.98+i*b.lh));}
    else if(b.t==='ref'){c.fillStyle=IQV31.col('mc','ref',T.ink2);c.font=font(400,b.fs,FR,1);c.textAlign='right';b.lines.forEach((ln,i)=>c.fillText(ln,PX+CW,y+b.fs*1.02+i*b.lh));c.textAlign='left';}
    else if(b.t==='txt'){c.fillStyle=IQV31.col('mc','txt',T.ink);c.font=font(b.w,b.fs,b.fam);b.lines.forEach((ln,i)=>c.fillText(ln,PX,y+b.fs*.98+i*b.lh));}
    else if(b.t==='key'){
      const p=26*s*K;c.fillStyle=T.key;rr(c,PX,y,CW,b.h,20*K);c.fill();c.strokeStyle=T.keyLine;c.lineWidth=1.6;c.stroke();
      const ix=PX+p,iy=y+(b.h-b.ic)/2,g=c.createLinearGradient(ix,iy,ix+b.ic,iy+b.ic);g.addColorStop(0,'#FBF7EC');g.addColorStop(1,'#E8DFC8');
      c.save();c.shadowColor='rgba(10,10,15,.35)';c.shadowBlur=14;c.shadowOffsetY=5;c.fillStyle=g;rr(c,ix,iy,b.ic,b.ic,b.ic*.3);c.fill();c.restore();c.strokeStyle='#CDB879';c.lineWidth=1.4;rr(c,ix,iy,b.ic,b.ic,b.ic*.3);c.stroke();
      if(keyImg){const q=b.ic*.68;c.drawImage(keyImg,ix+(b.ic-q)/2,iy+(b.ic-q)/2,q,q);}
      c.fillStyle=IQV31.col('mc','key',T.ink);c.font=font(600,b.fs,FD);const th=b.lines.length*b.lh,ty=y+(b.h-th)/2;
      b.lines.forEach((ln,i)=>c.fillText(ln,ix+b.ic+22*s*K,ty+b.fs*1.02+i*b.lh-b.fs*.1));
    }
  });
  /* 4 · footer, same as the vocabulary card */
  const FC=BH-106+29,FH=42,LS=30,lx=PX-14+9;c.font=`700 22px ${FD}`;ls(c,.3);const nw=c.measureText('IQRA VOCAB').width,pw=9+LS+10+nw+20;
  c.fillStyle=T.pill;rr(c,PX-14,FC-FH/2,pw,FH,FH/2);c.fill();
  try{window.IQMARK(c,lx-3,FC-LS/2-3,LS+6,T.ink);}catch(e){}
  c.fillStyle=T.ink;c.textAlign='left';c.fillText('IQRA VOCAB',lx+LS+10,FC+8);ls(c,0);
  c.font=`600 16px ${FU}`;ls(c,3);const tag='LEARN WITH PASSION',tw=c.measureText(tag).width+36;
  c.fillStyle=T.pill;rr(c,BW-PX+14-tw,FC-21,tw,42,21);c.fill();c.fillStyle=T.lab;c.textAlign='right';c.fillText(tag,BW-PX-4,FC+6);ls(c,0);c.textAlign='left';
  if(o.ghost)arGhost(c,cv,BW,BH,K,T.ghost,.35);
}

let keyImgP=null;
function keyImg(){
  if(keyImgP)return keyImgP;
  keyImgP=new Promise(res=>{try{const svg=window.__IQAPP.MK_ICON;const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));}catch(e){res(null);}});
  return keyImgP;
}
let OPEN=null;
async function open(k){
  if(OPEN)return;
  const VC=window.VCard;try{await (VC&&VC._load?VC._load():Promise.resolve());}catch(e){}
  const KI=await keyImg();
  const st={ratio:RATIOS.find(r=>r.id===lsGet('ratio','1:1'))||RATIOS[0],style:STYLES.concat(vcT().map(t=>({id:'v:'+t.id}))).some(s=>s.id===lsGet('style','hue'))?lsGet('style','hue'):'hue',border:lsGet('border','1')==='1',ghost:lsGet('ghost','1')==='1'};
  const prev=document.activeElement;
  const cv=el('canvas',{role:'img','aria-label':'Preview of the card'}),wrap0=el('div',{class:'vc-cv-wrap'},cv);
  const fname=el('div',{class:'vc-fname'},fileName(k));
  let raf=0;function paint(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{wrap0.style.setProperty('--vc-ar',st.ratio.w+'/'+st.ratio.h);wrap0.style.setProperty('--vc-a',String(st.ratio.w/st.ratio.h));draw(cv,760,k,st,KI);});}
  const chip=(label,on,fn)=>{const b=el('button',{class:'vc-chip',type:'button','aria-pressed':String(!!on),onclick:()=>fn(b)},label);return b;};
  const rtW=el('div',{class:'iqq-chips'}),stW=el('div',{class:'iqq-chips'});
  function fillRt(){rtW.replaceChildren(...RATIOS.map(r=>chip(r.n+' '+r.id,r===st.ratio,()=>{st.ratio=r;lsSet('ratio',r.id);fillRt();paint();loadArt();})));}
  const loadArt=async()=>{if(st.style.slice(0,2)!=='v:')return;const key=st.style+st.ratio.id,t=vcT().find(x=>'v:'+x.id===st.style),a=st.ratio.w/st.ratio.h;if(t&&!vArt[key])try{vArt[key]=await VCard._art(t,a>=1?1000*a:1000,a>=1?1000:1000/a).promise;paint();}catch(e){}};
  function fillSt(){stW.replaceChildren(...STYLES.concat(vcT().map(t=>({id:'v:'+t.id,n:t.name}))).map(s=>chip(s.n,s.id===st.style,()=>{st.style=s.id;lsSet('style',s.id);fillSt();paint();loadArt();})));loadArt();stW.style.cssText='max-height:132px;overflow:auto';}
  const sw=(label,key)=>{const b=el('button',{class:'vc-sw',type:'button',role:'switch','aria-checked':String(st[key]),onclick:()=>{st[key]=!st[key];b.setAttribute('aria-checked',String(st[key]));lsSet(key,st[key]?'1':'0');paint();}},el('b',null,label),el('i'));return b;};
  async function render(){await (VC&&VC._load?VC._load():Promise.resolve());const out=document.createElement('canvas');draw(out,1500,k,st,KI);return await new Promise(r=>out.toBlob(r,'image/png'));}
  const dl=el('button',{class:'vc-btn',type:'button',onclick:async()=>{dl.disabled=true;try{const b=await render();if(!b)throw new Error('The browser could not create this image.');const u=URL.createObjectURL(b),a=el('a',{href:u,download:fileName(k)});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);window.IQX_toast('Saved '+fileName(k));}catch(e){window.IQX_toast(e.message||'Could not save the card.');}dl.disabled=false;}},el('span',{html:I_DL,style:'display:inline-flex'}),'Save to device');
  const shb=el('button',{class:'vc-btn alt',type:'button',onclick:async()=>{shb.disabled=true;try{const b=await render();if(b)await window.IQSHARE([{blob:b,name:fileName(k)}],'IQRA VOCAB');}catch(e){window.IQX_toast('Sharing is not available here.');}shb.disabled=false;}},el('span',{html:I_SH,style:'display:inline-flex'}),'Share');
  const panel=el('div',{class:'vc-panel',role:'dialog','aria-modal':'true','aria-label':'Create card'},
    el('div',{class:'vc-top'},el('div',null,el('h3',null,k.f?'Create reminder card':k.q?'Create quote card':'Create verse card'),el('small',null,'Save as a photo')),el('button',{class:'vc-x',type:'button','aria-label':'Close',html:I_X,onclick:()=>close()})),
    el('div',{class:'vc-body'},el('div',{class:'vc-stage'},wrap0,fname),
      el('div',{class:'vc-ctl'},
        el('div',{class:'vc-sec'},el('label',null,'Background'),stW),
        el('div',{class:'vc-sec'},el('label',null,'Card size'),rtW),
        el('div',{class:'vc-sws'},el('div',{class:'vc-two'},sw('Premium border','border'),sw('Big ghost letter','ghost'))),
        el('div',{class:'vc-save'},dl,shb),
        el('p',{class:'vc-note'},'File name: '+fileName(k)))));
  const ov=el('div',{class:'vc-ov iqq-ov'},el('div',{class:'vc-scrim',onclick:()=>close()}),panel);
  function onKey(e){
    if(e.key==='Escape'){e.stopPropagation();e.preventDefault();close();return;}
    if(e.key==='Tab'){const f=[...panel.querySelectorAll('button:not([disabled])')];if(f.length){const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}}
    e.stopPropagation();
  }
  function close(){window.removeEventListener('keydown',onKey,true);cancelAnimationFrame(raf);ov.remove();OPEN=null;if(prev&&document.body.contains(prev)&&prev.focus)try{prev.focus({preventScroll:true});}catch(e){}}
  ['touchstart','touchend','touchcancel'].forEach(n=>ov.addEventListener(n,e=>e.stopPropagation(),{passive:true}));
  fillRt();fillSt();document.body.append(ov);window.addEventListener('keydown',onKey,true);OPEN=close;paint();IQV31.hook('mc',()=>paint()); /* v31 */
  setTimeout(()=>dl.focus({preventScroll:true}),60);
}
function btn(k){
  return el('button',{class:'mkdl',type:'button',title:'Save as a photo','aria-label':'Save this '+(k.q?'quote':k.f?'reminder':'verse')+' as a photo',html:ARROW+IMG,onclick:e=>{e.stopPropagation();open(k);}});
}
window.IQQC={open,btn,draw};
})();
