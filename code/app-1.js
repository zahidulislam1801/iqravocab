
/* =====================================================================
   PART B · V-CARD MODULE   (copy this whole <script> block into the app)

   Public API
     VCard.open(word, meta)   word = one entry of the app's word list: {w,p,t,d,b,x:[{s:[[kind,text,gloss?]...]}]}
                              meta = optional {folder:'Word Smart 1', ref:'ws1'}   (ref = file-name code: ws1 / ws2 / barrons1100)
     VCard.button(word, meta, mini)  -> returns a ready <button> (the small V logo)
   Needs: the 4 Google fonts already used by the app (Bricolage Grotesque, Instrument Sans,
          Newsreader, Hind Siliguri). Nothing else.
   ===================================================================== */
(function(){
'use strict';

/* ---------- fonts ---------- */
const F={
  disp:'"Bricolage Grotesque","Segoe UI",system-ui,sans-serif',
  ui:'"Instrument Sans","Segoe UI",system-ui,sans-serif',
  read:'"Newsreader","Iowan Old Style",Georgia,serif',
  bn:'"Hind Siliguri","Noto Sans Bengali","Nirmala UI",sans-serif',
  ar:'"Noorehira","Scheherazade New","Amiri",serif'
};
let fontsReady=null;
function loadFonts(){
  if(fontsReady)return fontsReady;
  const L=(d,t)=>document.fonts?document.fonts.load(d,t).catch(()=>{}):Promise.resolve();
  fontsReady=Promise.all([
    L('700 100px "Bricolage Grotesque"','abc'),L('800 100px "Bricolage Grotesque"','abc'),
    L('600 20px "Instrument Sans"','abc'),L('700 20px "Instrument Sans"','abc'),
    L('400 30px "Newsreader"','abc'),L('500 30px "Newsreader"','abc'),L('600 30px "Newsreader"','abc'),L('italic 400 30px "Newsreader"','abc'),
    L('500 30px "Hind Siliguri"','ইবাংলা'),L('700 30px "Hind Siliguri"','ই'),L('600 30px "Hind Siliguri"','ইবাংলা'),L('400 30px "Noorehira"','اقرأ باسم ربك الذي خلق')
  ]).then(()=>document.fonts&&document.fonts.ready).catch(()=>{});
  return fontsReady;
}

/* ---------- small helpers ---------- */
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const r1=n=>Math.round(n*10)/10;
let AW=1000,AH=1000;   /* logical size of the artwork being built (1000 x 1000 = square card) */
const wh=()=>'width="'+r1(AW)+'" height="'+r1(AH)+'"';
const AK=()=>AW*AH/1e6;   /* area vs. the square card: keeps the density of dots / stars / bubbles */
const bez=(a,t)=>{const u=1-t;return[u*u*u*a[0][0]+3*u*u*t*a[1][0]+3*u*t*t*a[2][0]+t*t*t*a[3][0],u*u*u*a[0][1]+3*u*u*t*a[1][1]+3*u*t*t*a[2][1]+t*t*t*a[3][1]];};
const bpath=a=>`M${a[0]} C${a[1]} ${a[2]} ${a[3]}`;
const svgHead=(defs)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r1(AW)} ${r1(AH)}" ${wh()}><defs>${defs}</defs>`;
const bgDefs=(a,b,gl,gx,gy,ga)=>`<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
<radialGradient id="gl" cx="${gx}" cy="${gy}" r=".75"><stop offset="0" stop-color="${gl}" stop-opacity="${ga}"/><stop offset="1" stop-color="${gl}" stop-opacity="0"/></radialGradient>`;
const bgRects=()=>'<rect '+wh()+' fill="url(#bg)"/><rect '+wh()+' fill="url(#gl)"/>';
const star4=(x,y,r,fill,op)=>`<path transform="translate(${r1(x)} ${r1(y)}) scale(${r1(r)})" d="M0,-1 C.12,-.25 .25,-.12 1,0 C.25,.12 .12,.25 0,1 C-.12,.25 -.25,.12 -1,0 C-.25,-.12 -.12,-.25 0,-1Z" fill="${fill}" opacity="${op}"/>`;

/* ---------- SVG ART ---------- */
const hsl=(h,s,l)=>`hsl(${h},${s}%,${l}%)`;
const hsla=(h,s,l,a)=>`hsla(${h},${s}%,${l}%,${a})`;

/* Shared base, copied from the motivational-key card: tinted paper, a strong glow top-right,
   a softer one bottom-left and the slim accent bar on the left edge. */
function hueBase(h,extra){
  return svgHead(`<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hsl(h,75,98)}"/><stop offset="1" stop-color="${hsl(h,62,91)}"/></linearGradient>
  <radialGradient id="g1" cx="1" cy="0" r=".95"><stop offset="0" stop-color="${hsl(h,85,60)}" stop-opacity=".30"/><stop offset="1" stop-color="${hsl(h,85,60)}" stop-opacity="0"/></radialGradient>
  <radialGradient id="g2" cx="0" cy="1" r=".8"><stop offset="0" stop-color="${hsl(h,85,60)}" stop-opacity=".17"/><stop offset="1" stop-color="${hsl(h,85,60)}" stop-opacity="0"/></radialGradient>
  <radialGradient id="fd1" cx="1" cy="0" r="1"><stop offset="0" stop-color="#fff"/><stop offset=".85" stop-color="#000"/></radialGradient>
  <radialGradient id="fd2" cx="0" cy="1" r="1"><stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#000"/></radialGradient>
  <mask id="m1"><rect ${wh()} fill="url(#fd1)"/></mask><mask id="m2"><rect ${wh()} fill="url(#fd2)"/></mask>${extra||''}`)
  +'<rect '+wh()+' fill="url(#bg)"/><rect '+wh()+' fill="url(#g1)"/><rect '+wh()+' fill="url(#g2)"/>';
}
/* Islamic-style medallion: clean rings, a beaded ring and a chain of tangent circles (moderate detail) */
function medallion(cx,cy,R,c1,c2,sw,op){
  const bead=(r,n,w)=>`<circle r="${r1(r)}" stroke="${c1}" stroke-width="${w}" stroke-dasharray="0.01 ${r1(2*Math.PI*r/n-.01)}"/>`;
  let o=`<g transform="translate(${cx} ${cy})" fill="none" stroke-linecap="round" opacity="${op}">`;
  o+=`<circle r="${R}" stroke="${c1}" stroke-width="${r1(sw*1.7)}"/><circle r="${r1(R*.945)}" stroke="${c1}" stroke-width="${r1(sw*.7)}"/>`;
  o+=bead(R*.875,60,r1(sw*3.2));
  const n=14,rr=R*.70,rs=rr*Math.sin(Math.PI/n);
  for(let i=0;i<n;i++){const a=i*2*Math.PI/n;o+=`<circle cx="${r1(rr*Math.cos(a))}" cy="${r1(rr*Math.sin(a))}" r="${r1(rs)}" stroke="${c2}" stroke-width="${r1(sw*.75)}"/>`;}
  o+=`<circle r="${r1(rr-rs)}" stroke="${c1}" stroke-width="${r1(sw*.8)}"/><circle r="${r1(rr+rs)}" stroke="${c1}" stroke-width="${r1(sw*.8)}"/>`;
  o+=bead(R*.30,24,r1(sw*2.4))+`<circle r="${r1(R*.2)}" stroke="${c2}" stroke-width="${sw}"/><circle r="${r1(R*.07)}" fill="${c1}" stroke="none"/>`;
  return o+'</g>';
}
function rhodo(R,k,rot){let d='';for(let i=0;i<=360;i++){const t=i/360*Math.PI*2,r=R*Math.cos(k*t);d+=(i?'L':'M')+r1(r*Math.cos(t+rot))+','+r1(r*Math.sin(t+rot));}return d+'Z';}

/* Classic indigo: the app's own colours, a soft circle lattice (no stars) and quiet rings */
function classicArt(){
  const R=rng(3),c='#2338C9';
  let s=hueBase(230,`<pattern id="lt" width="72" height="72" patternUnits="userSpaceOnUse"><g fill="none" stroke="${c}" stroke-width="1.4"><circle cx="0" cy="0" r="36"/><circle cx="72" cy="0" r="36"/><circle cx="0" cy="72" r="36"/><circle cx="72" cy="72" r="36"/><circle cx="36" cy="36" r="36"/></g></pattern>
    <radialGradient id="g3" cx="0" cy="1" r=".8"><stop offset="0" stop-color="#0DBE76" stop-opacity=".2"/><stop offset="1" stop-color="#0DBE76" stop-opacity="0"/></radialGradient>`)+
   '<rect '+wh()+' fill="url(#g3)"/>'+
   '<rect width="'+r1(AW)+'" height="600" fill="url(#lt)" opacity=".2" mask="url(#m1)"/><rect y="'+r1(AH-600)+'" width="'+r1(AW)+'" height="600" fill="url(#lt)" opacity=".16" mask="url(#m2)"/>';
  [150,235,320,405].forEach((r,i)=>s+=`<circle cx="${r1(AW)}" cy="0" r="${r}" fill="none" stroke="${c}" stroke-opacity="${r1(.2-i*.035)}" stroke-width="2"/>`);
  [120,190,260].forEach((r,i)=>s+=`<circle cx="0" cy="${r1(AH)}" r="${r}" fill="none" stroke="#0DBE76" stroke-opacity="${r1(.3-i*.07)}" stroke-width="2"/>`);
  for(let i=0,n=Math.round(16*AK());i<n;i++)s+=`<circle cx="${r1(R()*AW)}" cy="${r1(R()*AH)}" r="${r1(2+R()*3)}" fill="${i%3?c:'#E89B00'}" opacity="${r1(.18+R()*.2)}"/>`;
  return s+'</svg>';
}
/* Emerald: green medallions */
function emeraldArt(){
  const h=158,c1=hsl(h,62,30),c2=hsl(h,55,40);
  return hueBase(h)+medallion(AW-15,15,250,c1,c2,2,.5)+medallion(15,AH-15,200,c1,c2,2,.4)+'</svg>';
}
/* Violet: crescent moon and dotted arcs */
function violetArt(){
  const h=266,c=hsl(h,62,48);
  let s=hueBase(h,`<mask id="cr"><rect ${wh()} fill="#000"/><circle cx="${r1(AW-132)}" cy="132" r="66" fill="#fff"/><circle cx="${r1(AW-104)}" cy="114" r="55" fill="#000"/></mask>`);
  [120,185,250,315,380].forEach((r,i)=>s+=`<circle cx="${r1(AW)}" cy="0" r="${r}" fill="none" stroke="${c}" stroke-opacity="${r1(.5-i*.07)}" stroke-width="${i%2?4:2}" stroke-linecap="round" stroke-dasharray="0.01 ${i%2?18:11}"/>`);
  [100,170,240].forEach((r,i)=>s+=`<circle cx="0" cy="${r1(AH)}" r="${r}" fill="none" stroke="${c}" stroke-opacity="${r1(.42-i*.1)}" stroke-width="${i%2?2:4}" stroke-linecap="round" stroke-dasharray="0.01 ${i%2?11:18}"/>`);
  s+=`<rect ${wh()} fill="${hsl(h,70,52)}" opacity=".85" mask="url(#cr)"/>`;
  return s+'</svg>';
}
/* Night: the app's dark mode, with gold medallions */
function nightArt(){
  const R=rng(9);
  let s=svgHead(`<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#141B34"/><stop offset="1" stop-color="#0B1022"/></linearGradient>
   <radialGradient id="g1" cx="1" cy="0" r=".95"><stop offset="0" stop-color="#5A6CFF" stop-opacity=".34"/><stop offset="1" stop-color="#5A6CFF" stop-opacity="0"/></radialGradient>
   <radialGradient id="g2" cx="0" cy="1" r=".8"><stop offset="0" stop-color="#1FCB86" stop-opacity=".16"/><stop offset="1" stop-color="#1FCB86" stop-opacity="0"/></radialGradient>`)+
   '<rect '+wh()+' fill="url(#bg)"/><rect '+wh()+' fill="url(#g1)"/><rect '+wh()+' fill="url(#g2)"/>'+
   '';
  for(let i=0,n=Math.round(70*AK());i<n;i++)s+=`<circle cx="${r1(R()*AW)}" cy="${r1(R()*AH)}" r="${r1(.8+R()*1.6)}" fill="#fff" opacity="${r1(.15+R()*.45)}"/>`;
  s+=medallion(AW-15,15,250,'#E3B24A','#C99A38',2,.6)+medallion(15,AH-15,200,'#E3B24A','#C99A38',2,.45);
  return s+'</svg>';
}
/* Golden sand: cream, gold and navy, with two clean Islamic medallions */
function sandArt(){
  const R=rng(44);
  let s=svgHead(bgDefs('#FFFBF1','#F4E3BC','#F2C660','.95','.03','.6')+
    `<linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E7BE62"/><stop offset=".5" stop-color="#B8892B"/><stop offset="1" stop-color="#8F6A1C"/></linearGradient>`)+bgRects();
  s+=medallion(AW-15,15,255,'url(#gd)','#1F3E86',2.4,.9)+medallion(15,AH-15,205,'url(#gd)','#1F3E86',2.4,.85);
  for(let i=0,n=Math.round(14*AK());i<n;i++)s+=`<circle cx="${r1(R()*AW)}" cy="${r1(R()*AH)}" r="${r1(2+R()*3)}" fill="${i%2?'#B8892B':'#1F3E86'}" opacity="${r1(.2+R()*.25)}"/>`;
  return s+'</svg>';
}
/* Ocean mist: layered waves, sun glow, bubbles */
function oceanArt(){
  const R=rng(8);
  const wave=(y,amp,len,ph,col,op)=>{let d=`M0,${y}`;for(let x=0;x<=AW;x+=10)d+=` L${x},${r1(y+Math.sin((x/len)*Math.PI*2+ph)*amp)}`;return `<path d="${d} L${r1(AW)},${r1(AH)} L0,${r1(AH)}Z" fill="${col}" opacity="${op}"/>`;};
  let s=svgHead(bgDefs('#F2FAFD','#CBE8F5','#FFE7A3','.88','.06','.75')+
    `<linearGradient id="wv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC6E4"/><stop offset="1" stop-color="#0A6D9C"/></linearGradient>`)+bgRects();
  const SX=AW-120;s+='<circle cx="'+r1(SX)+'" cy="110" r="120" fill="#FFF3C9" opacity=".55"/><circle cx="'+r1(SX)+'" cy="110" r="70" fill="#FFE7A3" opacity=".7"/>';
  for(let i=0;i<5;i++){const a=i*.5;s+=`<path d="M${r1(SX)},110 L${r1(SX+Math.cos(a+1.6)*700)},${r1(110+Math.sin(a+1.6)*700)} L${r1(SX+Math.cos(a+1.75)*700)},${r1(110+Math.sin(a+1.75)*700)}Z" fill="#fff" opacity=".12"/>`;}
  // bubbles
  for(let i=0,nb=Math.round(22*AK());i<nb;i++){const x=R()*AW,y=60+R()*(AH-300),r=5+R()*20;s+=`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-opacity=".75" stroke-width="1.6"/><circle cx="${r1(x-r*.35)}" cy="${r1(y-r*.35)}" r="${r1(r*.22)}" fill="#fff" opacity=".9"/>`;}
  s+=wave(AH-165,16,380,0,'#9AD6EE',.55)+wave(AH-140,14,300,1.5,'#6CBFE0',.6)+wave(AH-105,12,340,3,'#3A9CC8',.7)+wave(AH-70,10,260,4.2,'url(#wv)',.95);
  // starfish
  const sf=(x,y,r,rot)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;d+=(i?'L':'M')+r1(Math.cos(a)*rr)+','+r1(Math.sin(a)*rr);}return `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="${d}Z" fill="#F7A072" stroke="#E4794A" stroke-width="3" stroke-linejoin="round"/><g fill="#FFE0CC">${[0,1,2,3,4,5,6,7,8,9].map(i=>{const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.2:r*.55;return `<circle cx="${r1(Math.cos(a)*rr)}" cy="${r1(Math.sin(a)*rr)}" r="2.6"/>`;}).join('')}</g></g>`;};
  
  for(let i=0,ns=Math.round(9*AK());i<ns;i++)s+=star4(R()*AW,R()*(AH-240),5+R()*8,'#fff',r1(.55+R()*.35));
  return s+'</svg>';
}


/* ---------- THEMES (colours used to draw the text and boxes on top of each artwork) ---------- */
const hueTheme=(id,name,h,art,o)=>Object.assign({id,name,art,ink:hsl(h,45,13),ink2:hsl(h,24,34),brand:hsl(h,68,36),amber:'#E89B00',amberSoft:'rgba(255,214,102,.5)',
  box:'rgba(255,255,255,.86)',boxLine:hsla(h,55,50,.3),frame:hsl(h,62,42),logoA:hsl(h,80,58),logoB:hsl(h,72,34),pill:hsla(h,70,45,.13),ghost:hsla(h,78,56,.10),lab:hsl(h,18,44)},o||{});
const THEMES=[
 hueTheme('classic','Classic Indigo',230,classicArt,{ink:'#111A36',ink2:'#47537A',brand:'#2338C9',frame:'#2338C9',logoA:'#22D08A',logoB:'#09A263',lab:'#76809F'}),
 hueTheme('emerald','Emerald',158,emeraldArt),
 hueTheme('violet','Violet',266,violetArt),
 {id:'ocean',name:'Ocean Mist',art:oceanArt,ink:'#0C2433',ink2:'#365569',brand:'#0A6D9C',amber:'#E89B00',amberSoft:'rgba(255,214,102,.55)',box:'rgba(255,255,255,.88)',boxLine:'rgba(10,109,156,.28)',frame:'#0A6D9C',logoA:'#27C7B0',logoB:'#0A6D9C',pill:'rgba(10,109,156,.12)',ghost:'rgba(10,109,156,.08)',lab:'#587588'},
 {id:'sand',name:'Golden Sand',art:sandArt,ink:'#2A2110',ink2:'#5E4F2E',brand:'#1F3E86',amber:'#E89B00',amberSoft:'rgba(255,205,90,.55)',box:'rgba(255,255,255,.86)',boxLine:'rgba(184,137,43,.5)',frame:'#B8892B',logoA:'#2F5CC4',logoB:'#1F3E86',pill:'rgba(31,62,134,.11)',ghost:'rgba(184,137,43,.11)',lab:'#85764F'},
 {id:'night',name:'Night',art:nightArt,ink:'#EEF1FF',ink2:'#AEB8DA',brand:'#FFD27A',amber:'#FFC247',amberSoft:'rgba(255,194,71,.28)',box:'rgba(20,27,52,.78)',boxLine:'rgba(255,210,122,.3)',frame:'#E3B24A',logoA:'#FFE08A',logoB:'#C98A12',pill:'rgba(255,210,122,.15)',ghost:'rgba(147,163,255,.08)',lab:'#8F9BC4',logoInk:'#2A1B00'}
];
/* Plain colour themes: the app's own colour themes as used by the motivational keys and the practice cards.
   No decoration, only the colour combination, the plates, the text colours and the big first letter. */
function plainArt(p){
  return svgHead(`<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.bg}"/><stop offset="1" stop-color="${p.s2}"/></linearGradient>
  <radialGradient id="g1" cx="1" cy="0" r=".95"><stop offset="0" stop-color="${p.g1}" stop-opacity="${p.a1}"/><stop offset="1" stop-color="${p.g1}" stop-opacity="0"/></radialGradient>
  <radialGradient id="g2" cx="0" cy="1" r=".8"><stop offset="0" stop-color="${p.g2}" stop-opacity="${p.a2}"/><stop offset="1" stop-color="${p.g2}" stop-opacity="0"/></radialGradient>`)
  +'<rect '+wh()+' fill="url(#bg)"/><rect '+wh()+' fill="url(#g1)"/><rect '+wh()+' fill="url(#g2)"/></svg>';
}
const hexHue=hx=>{const n=parseInt(hx.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return 220;let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return Math.round((h*60+360)%360);};
const plain=(id,name,p)=>({id,name,art:()=>plainArt(p),ink:p.ink,ink2:p.ink2,brand:p.brand,amber:p.amber||'#E89B00',amberSoft:p.amberSoft||'rgba(255,214,102,.55)',
  box:p.box,boxLine:p.line,frame:p.brand,logoA:p.la,logoB:p.lb,logoInk:p.li,pill:p.pill,ghost:`hsla(${hexHue(p.brand)},78%,56%,${p.ga||.11})`,lab:p.lab});
THEMES.push(
 plain('p-classic','Classic Soft',{bg:'#F3F5FB',s2:'#E2E7F6',g1:'#2338C9',a1:.16,g2:'#0DBE76',a2:.12,ink:'#111A36',ink2:'#47537A',brand:'#2338C9',box:'rgba(255,255,255,.92)',line:'#C9D1EC',pill:'#E2E7FF',la:'#22D08A',lb:'#09A263',lab:'#76809F'}),
 plain('p-rose','Rose Quartz',{bg:'#FCF4F5',s2:'#F6DFE4',g1:'#A62B58',a1:.16,g2:'#E3A02F',a2:.16,ink:'#34121F',ink2:'#6E3E4E',brand:'#A62B58',box:'rgba(255,255,255,.92)',line:'#EBC8D0',pill:'#FBE3EA',la:'#F0B84D',lb:'#CD8A18',li:'#3A2403',lab:'#92606E'}),
 plain('p-ocean','Ocean Soft',{bg:'#EFF7FB',s2:'#D6EBF4',g1:'#0A6D9C',a1:.18,g2:'#27C7B0',a2:.16,ink:'#0C2433',ink2:'#365569',brand:'#0A6D9C',box:'rgba(255,255,255,.92)',line:'#BFDBE8',pill:'#DCF0FA',la:'#4DDCC6',lb:'#14AE98',li:'#04302B',lab:'#587588'}),
 plain('p-sage','Sage Garden',{bg:'#F3F7F1',s2:'#DDEBD9',g1:'#2C6A4C',a1:.18,g2:'#B14620',a2:.1,ink:'#17291D',ink2:'#40594A',brand:'#2C6A4C',box:'rgba(255,255,255,.92)',line:'#C4D9BF',pill:'#DCEFE3',la:'#C1522B',lb:'#9E3B17',lab:'#62796A'}),
 plain('p-lavender','Lavender Dusk',{bg:'#F6F3FD',s2:'#E4DBF6',g1:'#5A3EC2',a1:.18,g2:'#BE2D74',a2:.12,ink:'#1E1640',ink2:'#4A3F7C',brand:'#5A3EC2',box:'rgba(255,255,255,.92)',line:'#D3C9EE',pill:'#E8E1FB',la:'#CE4086',lb:'#A8255F',lab:'#6F6597'}),
 plain('p-sand','Sand Soft',{bg:'#FBF7EE',s2:'#F1E5C8',g1:'#8F5A06',a1:.16,g2:'#1F3E86',a2:.1,ink:'#2A2110',ink2:'#5E4F2E',brand:'#8F5A06',box:'rgba(255,255,255,.92)',line:'#E3D3AC',pill:'#F9ECCB',la:'#2F54A8',lb:'#18316C',lab:'#85764F'}),
 plain('p-dark','Dark Soft',{bg:'#0B1022',s2:'#141B34',g1:'#93A3FF',a1:.22,g2:'#1FCB86',a2:.12,ink:'#EEF1FF',ink2:'#AEB8DA',brand:'#93A3FF',box:'rgba(28,37,71,.9)',line:'#38468C',pill:'#222D61',la:'#3DDB9C',lb:'#1FCB86',li:'#04241A',lab:'#7C88B0',amber:'#FFC247',amberSoft:'rgba(255,194,71,.26)',ga:.16})
);
/* Motivational-key cards: every verse has its own hue. White plate, two soft hue glows, plates tinted 13% / 34% with the
   key colour and a first-letter ghost. Nothing else. */
const mixW=(h,s,l,a)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,f=n=>l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k(n)-3,9-k(n),1));
  return 'rgb('+[f(0),f(8),f(4)].map(v=>Math.round((255*(1-a))+255*v*a)).join(',')+')';};
function mkArt(h){
  return svgHead(`<radialGradient id="g1" cx="1" cy="0" r=".95"><stop offset="0" stop-color="${hsl(h,85,60)}" stop-opacity=".26"/><stop offset=".62" stop-color="${hsl(h,85,60)}" stop-opacity="0"/></radialGradient>
  <radialGradient id="g2" cx="0" cy="1" r=".75"><stop offset="0" stop-color="${hsl(h,85,60)}" stop-opacity=".14"/><stop offset=".7" stop-color="${hsl(h,85,60)}" stop-opacity="0"/></radialGradient>`)
  +'<rect '+wh()+' fill="#fff"/><rect '+wh()+' fill="url(#g1)"/><rect '+wh()+' fill="url(#g2)"/></svg>';
}
const mkTheme=(id,name,h)=>({id,name,art:()=>mkArt(h),ink:'#111A36',ink2:'#47537A',brand:hsl(h,70,40),amber:'#E89B00',amberSoft:'rgba(255,214,102,.55)',
  box:mixW(h,70,44,.13),boxLine:mixW(h,70,44,.34),frame:hsl(h,70,44),logoA:hsl(h,80,58),logoB:hsl(h,72,36),pill:mixW(h,70,44,.2),ghost:hsla(h,78,56,.11),lab:'#76809F'});
THEMES.push(
 mkTheme('k-coral','Coral',12),mkTheme('k-amber','Amber',36),mkTheme('k-gold','Gold',52),mkTheme('k-lime','Lime',92),
 mkTheme('k-green','Green',130),mkTheme('k-teal','Teal',186),mkTheme('k-sky','Sky',205),mkTheme('k-magenta','Magenta',306),mkTheme('k-rose','Rose',346)
);

/* ---------- MORE BACKGROUNDS: colour combinations only (no lines or particles) ---------- */
const pat=(id,name,p)=>plain(id,name,p);
const BX='rgba(255,255,255,.92)',BXD=a=>`rgba(${a},.88)`;
THEMES.push(
 pat('n-mint','Mint Dew',{bg:'#F0F8F4',s2:'#D8EDE3',g1:'#1E8A6A',a1:.16,g2:'#7FD1B9',a2:.16,ink:'#0F2A22',ink2:'#3A5C50',brand:'#17795A',box:BX,line:'#BFE0D3',pill:'#D9F2E8',la:'#3FC79C',lb:'#17795A',lab:'#5F8478'},'dots'),
 pat('n-peach','Peach Cream',{bg:'#FFF6F0',s2:'#FBE3D3',g1:'#D9693B',a1:.15,g2:'#F2B26B',a2:.16,ink:'#3A1D10',ink2:'#75492F',brand:'#B8512A',box:BX,line:'#F1CDB6',pill:'#FDE4D5',la:'#F08A55',lb:'#B8512A',lab:'#9A6B52'},'waves'),
 pat('n-dusty','Dusty Blue',{bg:'#F1F4F8',s2:'#DCE4EE',g1:'#4A6FA5',a1:.16,g2:'#A5B8D6',a2:.18,ink:'#16233A',ink2:'#46587A',brand:'#3C5E94',box:BX,line:'#C9D4E4',pill:'#DFE8F5',la:'#6E94CF',lb:'#3C5E94',lab:'#6C7C98'},'lines'),
 pat('n-olive','Olive Grove',{bg:'#F6F6EC',s2:'#E6E8CF',g1:'#6B7A21',a1:.17,g2:'#C9A63B',a2:.14,ink:'#23260F',ink2:'#55592F',brand:'#5A6A17',box:BX,line:'#D8DCB8',pill:'#E9ECC9',la:'#94A62E',lb:'#5A6A17',lab:'#7A7E55'},'diamond'),
 pat('n-terra','Terracotta',{bg:'#FBF1EC',s2:'#F1D9CD',g1:'#B5472A',a1:.16,g2:'#3F7C85',a2:.12,ink:'#34160C',ink2:'#6F4332',brand:'#A23E22',box:BX,line:'#E6C4B3',pill:'#F8DDD0',la:'#D9663F',lb:'#A23E22',lab:'#946A58'},'arch'),
 pat('n-slate','Slate Stone',{bg:'#F2F3F5',s2:'#E0E3E8',g1:'#475569',a1:.14,g2:'#94A3B8',a2:.16,ink:'#161B26',ink2:'#475066',brand:'#3B4A63',box:BX,line:'#D0D5DD',pill:'#E3E7EE',la:'#64748B',lb:'#3B4A63',lab:'#727B8E'},'dots'),
 pat('n-parch','Parchment',{bg:'#FAF4E4',s2:'#EFE2C2',g1:'#A3782A',a1:.16,g2:'#7A4E2D',a2:.10,ink:'#2B2010',ink2:'#62512F',brand:'#8A6420',box:BX,line:'#E2D2A8',pill:'#F3E5BF',la:'#C8973A',lb:'#8A6420',lab:'#8B7B55'},'arch'),
 pat('n-mauve','Pearl Mauve',{bg:'#F8F3F6',s2:'#EBDFE7',g1:'#8A4A73',a1:.15,g2:'#C7A0B8',a2:.16,ink:'#2A1423',ink2:'#66405A',brand:'#7A3E65',box:BX,line:'#DCC9D6',pill:'#EFDFE9',la:'#B0689A',lb:'#7A3E65',lab:'#8A6B80'},'waves'),
 pat('n-sun','Sunrise',{bg:'#FFF8EC',s2:'#FFE6BF',g1:'#F2994A',a1:.22,g2:'#EB6F92',a2:.14,ink:'#3A210C',ink2:'#7A5230',brand:'#C4661A',box:BX,line:'#F4D6A6',pill:'#FFE8C6',la:'#F5A04F',lb:'#C4661A',lab:'#9A7A52'},'lines'),
 plain('n-cloud','Cloud White',{bg:'#FAFBFD',s2:'#EEF1F7',g1:'#7C8DB5',a1:.14,g2:'#B7C3DD',a2:.16,ink:'#1A2236',ink2:'#4D5775',brand:'#4A5C8C',box:BX,line:'#D9DFEC',pill:'#E6EAF4',la:'#7C8DB5',lb:'#4A5C8C',lab:'#7A839B'}),
 pat('n-forest','Deep Forest',{bg:'#0D1B16',s2:'#15291F',g1:'#5FD3A0',a1:.20,g2:'#E3B24A',a2:.12,ink:'#E6F5EC',ink2:'#A6C4B3',brand:'#6FE0AC',box:BXD('22,42,33'),line:'#2E5A45',pill:'#1F3D30',la:'#6FE0AC',lb:'#2B9C6C',li:'#04241A',lab:'#7FA692',amber:'#F0C25A',amberSoft:'rgba(240,194,90,.26)',ga:.15},'diamond'),
 pat('n-teal','Deep Teal',{bg:'#0A1F26',s2:'#112E38',g1:'#3CC7D6',a1:.20,g2:'#FF9E7A',a2:.10,ink:'#E4F6F8',ink2:'#A3C6CC',brand:'#6AD6E2',box:BXD('17,46,56'),line:'#25596A',pill:'#19404D',la:'#6AD6E2',lb:'#1D8E9C',li:'#031E24',lab:'#7BA3AA',amber:'#FFB085',amberSoft:'rgba(255,176,133,.26)',ga:.15},'waves'),
 pat('n-gold','Charcoal Gold',{bg:'#1B1B1F',s2:'#26262C',g1:'#E3B24A',a1:.20,g2:'#8E8AA8',a2:.10,ink:'#F4EFE2',ink2:'#BDB6A2',brand:'#E8BE5E',box:BXD('38,38,44'),line:'#4B4636',pill:'#3A3524',la:'#F0CB76',lb:'#B88A22',li:'#2A1B00',lab:'#9A9482',amber:'#FFC247',amberSoft:'rgba(255,194,71,.26)',ga:.14},'lines'),
 pat('n-plum','Plum Night',{bg:'#1A1226',s2:'#261A38',g1:'#B58CFF',a1:.20,g2:'#FF7EA8',a2:.10,ink:'#F1EAFF',ink2:'#BDB0DA',brand:'#C9A8FF',box:BXD('38,26,56'),line:'#4A3A72',pill:'#35264F',la:'#C9A8FF',lb:'#7B4FD6',li:'#12081F',lab:'#8F82B0',amber:'#FFC247',amberSoft:'rgba(255,194,71,.24)',ga:.15},'dots')
);
const artCache={};
function artImage(t,aw,ah){
  aw=aw||1000;ah=ah||1000;const key=t.id+(aw===1000&&ah===1000?'':'@'+r1(aw)+'x'+r1(ah));
  if(artCache[key])return artCache[key];
  AW=aw;AH=ah;let svg;try{svg=t.art();}finally{AW=AH=1000;}
  const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  const p=new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=url;});
  return artCache[key]={url,promise:p};
}

/* ---------- canvas drawing ---------- */
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function ls(c,px){if('letterSpacing' in c)c.letterSpacing=px+'px';}
function wrap(c,text,maxW){
  const words=text.trim().split(/\s+/),lines=[];let cur='';
  for(const w of words){const t=cur?cur+' '+w:w;if(cur&&c.measureText(t).width>maxW){lines.push(cur);cur=w;}else cur=t;}
  if(cur)lines.push(cur);return lines;
}
/* sentence -> words made of {t,h} pieces so highlighted word keeps its punctuation outside the highlight */
function sentWords(segs){
  const out=[];let cur=[];
  for(const sg of segs){
    const h=sg[0]==='h';
    for(const part of sg[1].split(/(\s+)/)){
      if(!part)continue;
      if(/^\s+$/.test(part)){if(cur.length){out.push(cur);cur=[];}}
      else cur.push({t:part,h});
    }
  }
  if(cur.length)out.push(cur);return out;
}
function layoutSent(c,words,size,maxW,fam){
  const font=h=>`${h?600:400} ${size}px ${fam||F.read}`;
  c.font=font(false);const sp=c.measureText(' ').width;
  const meas=w=>w.reduce((a,p)=>{c.font=font(p.h);return a+c.measureText(p.t).width;},0);
  const lines=[];let line=[],lw=0;
  for(const w of words){
    const ww=meas(w);
    if(line.length&&lw+sp+ww>maxW){lines.push({w:line,width:lw});line=[];lw=0;}
    lw+=(line.length?sp:0)+ww;line.push(w);
  }
  if(line.length)lines.push({w:line,width:lw});
  return {lines,sp,font};
}
/* first Bangla letter (with its vowel signs / joined letters) of a meaning, for the ghost letter */
function bnFirst(s){
  const i=s.search(/[\u0985-\u09B9\u09DC-\u09DF]/);if(i<0)return '';
  const rest=s.slice(i);
  try{if(window.Intl&&Intl.Segmenter){return new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(rest)[Symbol.iterator]().next().value.segment;}}catch(e){}
  const m=rest.match(/^[\u0985-\u09B9\u09DC-\u09DF](?:\u09CD[\u0995-\u09B9\u09DC-\u09DF])*[\u09BE-\u09CC\u09D7\u0981-\u0983\u09BC]*/);
  return m?m[0]:rest[0];
}
function corner(c,x,y,col){c.save();c.translate(x,y);c.rotate(Math.PI/4);c.fillStyle=col;c.fillRect(-6,-6,12,12);c.restore();}

const _pcx=document.createElement('canvas').getContext('2d');
function pcol(s){_pcx.fillStyle='#000';_pcx.fillStyle=s;const n=_pcx.fillStyle;let m;
  if((m=/^#([0-9a-f]{6})$/i.exec(n)))return [0,2,4].map(i=>parseInt(m[1].substr(i,2),16)).concat(1);
  if((m=/^rgba?\(([^)]+)\)/i.exec(n))){const p=m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);return [p[0],p[1],p[2],p.length>3?p[3]:1];}
  return [0,0,0,1];}
const BASE=1000;
/* Card size: BASE is the SHORT side of the card; the long side follows the chosen ratio (w:h). */
function ldim(ra){const a=ra?ra[0]/ra[1]:1;return a>=1?[BASE*a,BASE]:[BASE,BASE/a];}
/* ---------- card designs (V-card engine only) ---------- */
const DESIGNS=[['arch','Classic Arch'],['exlibris','Ex Libris'],['minimal','Minimal'],['issue','Issue'],['spine','Spine'],['sage','Sage'],['quote','Quotation'],['duo','Bilingual'],['scholar','Scholar (PDF)'],['polaroid','Polaroid'],['ribbon','Ribbon'],['bauhaus','Bauhaus']];
const DF={pf:'"Playfair Display",Georgia,serif',in:'Inter,system-ui,sans-serif',mo:'"JetBrains Mono",ui-monospace,monospace',ci:'Cinzel,Georgia,serif',bn:'"Hind Siliguri","Noto Sans Bengali",sans-serif',bs:'"Noto Serif Bengali","Hind Siliguri",serif'};
const DP={arch:['#FBF6EA','#7A1431','#8A6A22','#B8892B','#B8892B'],polaroid:['#E9E0D5','#1E1915','#5E5146','#9A4514','#CDBBA6'],ribbon:['#FFFAF2','#45161A','#6E5852','#852023','#D9B9A8'],bauhaus:['#F4F1EA','#1D3557','#454B59','#C92C3A','#1D3557'],exlibris:['#F5EFE1','#2C2218','#7A5C34','#5C4425','#A98F6A'],minimal:['#FAF9F7','#1C1917','#77716B','#066044','#E4E1DC'],issue:['#FFFFFF','#0C0A09','#A0153E','#8A1538','#0C0A09'],spine:['#FFFFFF','#0F172A','#64748B','#0F172A','#F2A71B'],sage:['#F5F5EF','#1D3128','#4C7260','#2E5A45','#B7CBBF'],scholar:['#FBF9F4','#16181D','#6B6E76','#17306b','#c9a24a'],revision:['#FFFFFF','#111A36','#5B6485','#2338C9','#E3E6F0'],quote:['#FFFEFA','#0C0A09','#6F6963','#7C2D12','#E4E0DA'],duo:['#FBF8F1','#1C1815','#8F3F12','#1C1815','#DAD6CE']};
let dLink=null;
function designFonts(){
  if(dLink)return dLink;
  dLink=new Promise(res=>{const l=document.createElement('link');l.rel='stylesheet';l.onload=l.onerror=res;l.href='https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Hind+Siliguri:wght@500;600;700&family=Inter:wght@500;600;700&family=JetBrains+Mono:wght@500;700&family=Noto+Serif+Bengali:wght@500;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,400&display=swap';document.head.append(l);})
   .then(()=>document.fonts?Promise.all(['600 40px Cinzel','600 40px "Hind Siliguri"','600 40px Inter','500 40px "JetBrains Mono"','600 40px "Noto Serif Bengali"','700 40px "Playfair Display"','900 40px "Playfair Display"','italic 400 40px "Playfair Display"'].map(f=>document.fonts.load(f,'Aa অ').catch(()=>{}))):0);
  return dLink;
}
const PDFC={Navy:['#17306b','#0b1b42'],Emerald:['#0f5c4d','#06352b'],Burgundy:['#8a1c1c','#3b0d0d']};
/* the app's full mark: bulb + open book, no tile behind it */
function bookMark(c,x,y,h,col,warm){const k=h/393;c.save();c.translate(x,y);c.scale(k,k);c.translate(-165,-65);c.lineCap=c.lineJoin='round';c.strokeStyle=warm||'#e8890c';c.lineWidth=24;c.stroke(LG_ORG);c.stroke(LG_BULB);c.lineWidth=9;c.stroke(LG_GLINT);c.fillStyle=warm||'#e8890c';c.fillRect(378,342,58,12);c.fill(LG_CAP);c.fillStyle=col;c.fill(LG_BOOK);c.translate(814,0);c.scale(-1,1);c.fill(LG_BOOK);c.restore();}
/* soft Arabic ghost, same idea as the Classic card */
function arGhost(c,BW,col,a){const cv=c.canvas,g=document.createElement('canvas');g.width=cv.width;g.height=cv.height;const q=g.getContext('2d');q.setTransform(c.getTransform());q.direction='rtl';q.textAlign='right';q.font=`700 460px ${F.ar}`;const m=q.measureText('إقرأ');q.fillStyle=col;q.fillText('إقرأ',BW+4,(m.actualBoundingBoxAscent||280)+10);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=a;c.drawImage(g,0,0);c.restore();g.width=g.height=0;}
/* Every PowerPoint slide design is also a card design; iq-ppt.js hands the list over */
const PPTS={};
window.IQVCADD=list=>list.slice(1).forEach(S=>{const id='ppt-'+S.n.toLowerCase().replace(/\W+/g,'-');if(PPTS[id])return;PPTS[id]=S;const C=S.c.map(x=>'#'+x);DP[id]=[C[0],C[1],C[2],C[2],C[2]];DESIGNS.push([id,DESIGNS.some(x=>x[1]===S.n)?S.n+' Slide':S.n]);});
/* what sits behind the text in each slide layout: a = picture area, W = two columns */
function pptDecor(c,BW,BH,L,C,a,W){
  const [paper,head,acc,soft]=C,box=(x,y,w,h,r,f,st)=>{rr(c,x,y,w,h,r);if(f){c.fillStyle=f;c.fill();}if(st){c.strokeStyle=st;c.lineWidth=2;c.stroke();}},fill=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h);};
  const px=W?(a.left?0:a.x-24):0,pw=W?(a.left?a.x+a.w+24:BW-a.x+24):BW,py=a.y-10,ph=a.h+20;
  if(L==='lex'){fill(30,30,BW-60,7,head);fill(30,BH-42,BW-60,2,acc);}
  else if(L==='L'||L==='R')box(a.x-14,a.y-14,a.w+28,a.h+28,44,soft);
  else if(L==='slant'){c.fillStyle=soft;c.beginPath();if(W){c.moveTo(px+70,py);c.lineTo(BW,py);c.lineTo(BW,py+ph);c.lineTo(px,py+ph);}else{c.moveTo(0,py);c.lineTo(BW,py);c.lineTo(BW,py+ph-50);c.lineTo(0,py+ph);}c.fill();}
  else if(L==='center'){box(30,140,BW-60,BH-275,6,'#FFFFFF','#D9D5CB');}
  else if(L==='bleedL'||L==='bleedR')fill(px,py,pw,ph,soft);
  else if(L==='parch'){box(30,30,BW-60,BH-60,4,null,'#B59A72');box(42,42,BW-84,BH-84,4,null,'#B59A72');}
  else if(L==='bauhaus'){if(a.pic)fill(px,py,pw,ph,head);c.fillStyle=acc;c.beginPath();c.arc(a.left||!W?64:BW-64,py+62,44,0,7);c.fill();fill(a.x,py+ph-14,a.w,14,'#FFB703');}
  else if(L==='ribbon'){box(BW-190,26,120,92,10,acc);box(26,26,BW-52,BH-52,24,null,soft);}
  else if(L==='swiss'){fill(64,140,BW-128,6,head);fill(64,BH-128,BW-128,2,'#CCCCCC');}
  else if(L==='nordic')box(36,142,BW-72,BH-272,28,soft);
  else if(L==='wide'){box(28,28,BW-56,BH-56,18,null,acc);fill(a.x,a.y+a.h+4,a.w,4,acc);}
  else if(L==='bento'){box(a.x-16,a.y-16,a.w+32,a.h+32,30,soft);if(W)box(a.left?a.x+a.w+28:36,a.y-16,BW-a.w-136,a.h+32,30,soft);}
}
/* Classic Arch: the PowerPoint word slide as a card */
function drawArch(c,BW,BH,d,o,img){
  const W=d.word,M=d.meta||{},FX=IQV31.fx('vc'),T0=o.theme&&img?o.theme:null,S=PPTS[o.design],C=S?S.c.map(x=>'#'+x):['#FBF6EA','#7A1431','#B8892B','#F3E9D2','#1F1A17'],LY=S?S.lay:'arch';
  const head=T0?T0.ink:C[1],dark=T0?T0.ink:S?C[4]:'#1F1A17',acc=T0?T0.brand:S?C[2]:'#8A6A22',gold=T0?T0.brand:C[2],soft=T0?T0.box:C[3];
  c.fillStyle=C[0];c.fillRect(0,0,BW,BH);if(T0)c.drawImage(img,0,0,BW,BH);
  arGhost(c,BW,head,.05);
  if(!S){c.strokeStyle=gold;c.lineWidth=2.5;rr(c,26,26,BW-52,BH-52,26);c.stroke();c.lineWidth=1;rr(c,38,38,BW-76,BH-76,18);c.stroke();}
  const one=(t,x,y,font,col,al,sp)=>{c.save();c.font=font;c.fillStyle=col;c.textAlign=al||'left';c.textBaseline='middle';ls(c,sp||0);c.fillText(t,x,y);c.restore();};
  one((M.folder||'Word Smart 1').toUpperCase(),BW/2,82,`700 20px ${F.ui}`,FX.c('lab',acc),'center',4);
  if(o.ar!==false){c.save();c.direction='rtl';one('اقرأ باسم ربك الذي خلق',BW/2,120,`400 26px ${F.ar}`,acc,'center');c.restore();}
  const PI=o.pic&&d.pic,wide=BW/BH>=.85,top=158,bot=BH-126,pad=72;
  const aw=PI?(wide?BW*.36:Math.min(BW*.56,BH*.34)):0,ah=PI?(wide?Math.min(bot-top,aw*1.42):aw*1.12):0;
  const left=['arch','L','polaroid','bleedL','bauhaus','wide'].includes(LY),x=PI&&wide&&left?pad+aw+44:pad,w=PI&&wide?BW-2*pad-aw-44:BW-2*pad,cen=!(PI&&wide);
  const ax=wide?(left?pad:BW-pad-aw):(BW-aw)/2,ay=wide?top+(bot-top-ah)/2:top;
  if(S&&!T0)pptDecor(c,BW,BH,LY,C,{x:PI?ax:pad,y:PI?ay:top,w:PI?aw:BW-2*pad,h:PI?ah:bot-top,left,pic:!!PI},!!PI&&wide);
  /* a picture multiplied onto dark paper would vanish, so the box stays there */
  let mb=false;if(PI&&o.mb){try{const m=c.getTransform(),p=c.getImageData(Math.round((ax+aw*.25)*m.a),Math.round((ay+ah*.25)*m.d),Math.max(1,Math.round(aw*.5*m.a)),Math.max(1,Math.round(ah*.5*m.d))).data;let y=0,n=0;for(let i=0;i<p.length;i+=64){y+=.3*p[i]+.59*p[i+1]+.11*p[i+2];n++;}mb=y/n>150;}catch(e){}}
  if(PI&&S){const dk=!!S.dark,r=S.sq?4:(S.r||18),pol=LY==='polaroid';c.save();if(pol){c.translate(ax+aw/2,ay+ah/2);c.rotate(-.045);c.translate(-ax-aw/2,-ay-ah/2);}c.fillStyle=dk?'#F7F3EA':pol||LY==='bauhaus'||LY==='center'?'#FFFFFF':S.lay==='parch'||S.lay==='swiss'?C[0]:'#FFFFFF';rr(c,ax,ay,aw,ah,pol?6:r);if(!mb)c.fill();if(LY==='parch'){c.strokeStyle=C[2];c.lineWidth=2;c.stroke();}
    const v5=PI.iqV===5,k=Math.min((aw-32)/PI.width,(ah-(pol?86:32))/PI.height),iw=PI.width*k,ih=PI.height*k;c.filter=v5?'none':'grayscale(1) contrast(1.4) brightness(1.08)';c.globalCompositeOperation='multiply';c.drawImage(PI,ax+(aw-iw)/2,ay+(ah-(pol?54:0)-ih)/2,iw,ih);c.filter='none';c.globalCompositeOperation='source-over';if(pol)one(W.w,ax+aw/2,ay+ah-30,`italic 400 30px ${DF.pf}`,'#55504A','center');c.restore();}
  else if(PI){const arch=(i)=>{const r=aw/2-i;c.beginPath();c.moveTo(ax+i,ay+ah-i);c.lineTo(ax+i,ay+aw/2);c.arc(ax+aw/2,ay+aw/2,r,Math.PI,0);c.lineTo(ax+aw-i,ay+ah-i);c.closePath();};
    c.fillStyle=soft;arch(0);if(!mb)c.fill();c.strokeStyle=gold;c.lineWidth=2;arch(14);c.stroke();
    c.save();arch(16);c.clip();const v5=PI.iqV===5,bw=aw-44,bh=ah-70,k=Math.min(bw/PI.width,bh/PI.height),iw=PI.width*k,ih=PI.height*k;
    c.filter=v5?'none':'grayscale(1) contrast(1.4) brightness(1.08)';c.globalCompositeOperation='multiply';c.drawImage(PI,ax+(aw-iw)/2,ay+ah-24-ih-(bh-ih)/2,iw,ih);c.restore();}
  const pos=({v:'verb',n:'noun',adj:'adjective',adv:'adverb',prep:'preposition'})[W.t]||W.t||'word';
  const ex=(d.example!=null&&W.x&&W.x[d.example])||(W.x&&W.x[0]),sent=ex?ex.s.map(g=>g[1]).join('').trim():'';
  const t0=PI&&!wide?top+ah+18:top,room=bot-t0;
  const build=s=>{const L=[],add=(t,size,font,col,gap,o2={})=>{if(!t)return;let z=size*s,ln;for(;;){c.font=font.replace('#',z);ln=o2.one?[t]:wrap(c,t,w-(o2.bar?24:0));if(z<=9||ln.every(l=>c.measureText(l).width<=w))break;z--;}L.push({ln,z,font,col,gap:gap*s,lh:z*(o2.lh||1.36),bar:o2.bar,pill:o2.pill,hl:o2.hl&&acc});};
    add(pos.toUpperCase(),20,`700 #px ${F.ui}`,FX.c('tag',acc),0,{one:true,pill:true,lh:2});
    add(W.w.toLowerCase(),96,`700 #px ${o.fw||DF.pf}`,FX.c('word',head),10,{one:true,lh:1.2});
    if(o.pron&&W.p)add('/ '+W.p+' /',25,`500 #px ${DF.in}`,FX.c('pron',acc),2,{one:true});
    if(o.bn!==false)add(W.b,38,`700 #px ${o.fb||DF.bs}`,FX.c('bn',head),18,{lh:1.5});
    add(W.d,31,`600 #px ${o.fs||DF.in}`,FX.c('en',dark),12);
    if(sent)add('“'+sent+'”',29,`italic 400 #px ${DF.pf}`,FX.c('ex',dark),26,{bar:true,lh:1.45,hl:true});
    return{L,h:L.reduce((a,b)=>a+b.gap+b.ln.length*b.lh,0)};};
  let s=BH>BW*1.3?1.25:1.15,P=build(s);while(P.h>room&&s>.4){s-=.03;P=build(s);}window.__ovf=P.h>room+1;
  let y=t0+Math.max(0,(room-P.h)/2);
  P.L.forEach(b=>{y+=b.gap;const h=b.ln.length*b.lh;
    if(b.pill){c.font=b.font.replace('#',b.z);const pw=c.measureText(b.ln[0]).width+40;c.fillStyle=soft;rr(c,cen?x+(w-pw)/2:x,y+2,pw,b.lh-4,9);c.fill();}
    if(b.bar){c.fillStyle=gold;if(cen)c.fillRect(x+w/2-55,y-13*s,110,3);else c.fillRect(x,y+6,4,h-12);}
    b.ln.forEach((l,i)=>{const F1=b.font.replace('#',b.z),Y=y+b.lh*i+b.lh/2;let X=cen?x+w/2:x+(b.bar?24:b.pill?20:0);if(!b.hl){one(l,X,Y,F1,b.col,cen?'center':'left');return;}c.font=F1;if(cen)X-=c.measureText(l).width/2;const w0=W.w.toLowerCase(),st=w0.slice(0,Math.max(4,w0.length-2));l.split(/(\s+)/).forEach(p=>{one(p,X,Y,F1,p.toLowerCase().includes(st)?b.hl:b.col,'left');c.font=F1;X+=c.measureText(p).width;});});y+=h;});
  if(o.border){c.strokeStyle=head;c.lineWidth=3;rr(c,16,16,BW-32,BH-32,32);c.stroke();}
  bookMark(c,pad,BH-106,40,'#0a5560');one('IQRA VOCAB',pad+54,BH-84,`700 17px ${DF.in}`,acc,'left',3);
}
function drawDesign(c,BW,BH,d,o,img){
  if(o.design==='arch'||PPTS[o.design])return drawArch(c,BW,BH,d,o,img);
  /* Polaroid: the verse is compulsory; only a logged-in admin may switch it off */
  const POL=o.design==='polaroid';let ADM=false;try{const A=window.IQADM;ADM=!!(A&&((A.unlocked&&A.unlocked())||(A.isAdminEmail&&A.isAdminEmail(localStorage.getItem('gsync.mail')))));}catch(e){}
  const id=o.design,W=d.word,M=d.meta||{},FX=IQV31.fx('vc');
  let [bg,ink,soft,acc,rule]=DP[id],deep=acc;
  if(id==='scholar'){[acc,deep]=PDFC[o.pdf]||PDFC.Navy;}
  const T0=o.theme&&img?o.theme:null;if(T0){ink=T0.ink;soft=T0.ink2;acc=T0.brand;rule=T0.boxLine;}
  if(id==='revision'){const h=[230,158,266,330,200,24][[...W.w].reduce((n,x)=>n+x.charCodeAt(0),0)%6];acc=`hsl(${h},65%,40%)`;deep=h;}
  const frame=id==='exlibris',centre=id==='polaroid'||id==='ribbon'||id==='exlibris'||id==='sage'||id==='duo'||id==='scholar';
  const L=id==='spine'?164:frame?96:72,R=frame?96:72,CW=BW-L-R,wide=BW/BH>=1.45;
  const BOOK=(M.folder||'Word Smart 1').toUpperCase();
  const pos=({v:'verb',n:'noun',adj:'adjective',adv:'adverb',prep:'preposition'})[W.t]||W.t||'';
  const pron=o.pron&&W.p?'/ '+W.p+' /':'',word=W.w.toLowerCase(),stem=word.slice(0,Math.max(4,word.length-2));
  const ex=(d.example!=null&&W.x&&W.x[d.example])||(W.x&&W.x[0]),sent=ex?ex.s.map(g=>g[1]).join('').trim():'';
  c.fillStyle=bg;c.fillRect(0,0,BW,BH);if(T0)c.drawImage(img,0,0,BW,BH);
  if(id==='revision'){[[BW,0,deep,.2],[0,BH,(deep+60)%360,.11]].forEach(([x,y,h,a])=>{const g=c.createRadialGradient(x,y,0,x,y,BW*.75);g.addColorStop(0,`hsla(${h},85%,60%,${a})`);g.addColorStop(1,`hsla(${h},85%,60%,0)`);c.fillStyle=g;c.fillRect(0,0,BW,BH);});}
  const banner=id==='scholar'?132:0;
  if(banner){const g=c.createLinearGradient(0,0,BW,banner);g.addColorStop(0,deep);g.addColorStop(1,acc);c.fillStyle=g;c.fillRect(0,0,BW,banner);c.fillStyle=rule;c.fillRect(0,banner,BW,6);}
  arGhost(c,BW,banner?acc:ink,.065);
  if(o.bgl!==false&&W.b&&bnFirst(W.b)){c.save();c.globalAlpha=.055;c.fillStyle=ink;c.font=`900 ${BH*.5}px ${o.fb||DF.bn}`;c.fillText(bnFirst(W.b),id==='spine'?104:24,BH*.74);c.restore();}
  const put=(t,x,y,size,font,col,al,sp)=>{c.save();c.font=font.replace('#',size);c.fillStyle=col;c.textAlign=al||'left';c.textBaseline='middle';ls(c,sp||0);c.fillText(t,x,y);c.restore();};
  /* wrapped block inside a column */
  const text=(t,size,font,col,x,w,al,opt={})=>{
    if(!t)return null;let z=size,lines;
    for(;;){c.font=font.replace('#',z);lines=opt.one?[t]:wrap(c,t,w);if(z<=9||lines.every(l=>c.measureText(l).width<=w))break;z-=1;}
    const lh=z*(opt.lh||1.4);
    return{h:lines.length*lh,draw:y=>{c.save();c.font=font.replace('#',z);c.textBaseline='middle';c.textAlign='left';lines.forEach((l,i)=>{let px=al==='center'?x+w/2-c.measureText(l).width/2:x;const yy=y+lh*i+lh/2;
      (opt.mark?l.split(/(\s+)/):[l]).forEach(p=>{c.fillStyle=opt.mark&&(opt.hit?opt.hit(p):p.toLowerCase().includes(stem))?opt.mark:col;c.fillText(p,px,yy);px+=c.measureText(p).width;});});c.restore();}};
  };
  const gap=h=>({h,draw:()=>{}}),sum=a=>a.reduce((n,b)=>n+b.h,0),run=(a,y)=>a.forEach(b=>{b.draw(y);y+=b.h;});
  /* a padded panel around blocks */
  const panel=(a,x,w,p,fill,bar)=>({h:sum(a)+p*2,draw:y=>{const h=sum(a)+p*2;c.save();c.shadowColor='rgba(20,30,40,.08)';c.shadowBlur=24;c.shadowOffsetY=8;c.fillStyle=fill;rr(c,x,y,w,h,24);c.fill();c.restore();if(bar){c.fillStyle=bar;rr(c,x,y+18,6,h-36,3);c.fill();}run(a,y+p);}});
  const gw=wide?(CW-72)*.46:CW,ew=wide?CW-72-gw:CW,ex0=wide?L+gw+72:L,al=centre?'center':'left';
  const rl=(w,th,col,x)=>({h:th,draw:y=>{c.fillStyle=col;c.fillRect(x+(centre?(gw-w)/2:0),y,w,th);}});
  const build=(s,e)=>{
    const K=a=>a.filter(Boolean);
    const T=(t,size,font,col,opt,x=L,w=gw,a=al)=>text(t,size,font,col,x,w,a,opt);
    const wordB=(fam,wt)=>{fam=DF.pf;wt=700;return hm(T(word,116*s*FX.z('word'),`${wt} #px ${o.fw||fam}`,FX.c('word',ink),{one:true,lh:1.18},L,hw))};
    const meta=col=>hm(T([pos,pron].filter(Boolean).join('  ·  '),25*s,`500 #px ${DF.mo}`,FX.c('pron',col),{one:true,mark:pos&&FX.c('tag',col),hit:p=>p===pos},L,hw));
    const en=(x,w,a)=>T(W.d,37*s*FX.z('en'),`600 #px ${o.fs||DF.in}`,FX.c('en',ink),{},x,w,a);
    const bn=(col,x,w,a)=>o.bn!==false?T(W.b,38*s*FX.z('bn'),`600 #px ${o.fb||(['minimal','sage','quote','revision','scholar'].includes(id)?DF.bn:DF.bs)}`,FX.c('bn',col),{lh:1.55},x,w,a):null;
    const sen=(col,x=ex0,w=ew,a=al,q=true)=>sent?text(q?'“'+sent+'”':sent,(POL?41:34)*s*e,`italic 400 #px ${DF.pf}`,FX.c('ex',col),x,w,a,{mark:FX.c('mk',acc),lh:1.46}):null;
    let A,E=[];
    const mean=(col)=>K([en(L,gw,al),gap(8*s),bn(col,L,gw,al)]);
    const PI=o.pic&&d.pic,PS=Math.min(300,gw*.36),hw=PI&&id!=='polaroid'?gw-PS-24:gw;
    const hm=b=>{if(b)b.hm=1;return b};
    const addPic=a=>{if(!PI)return a;const i=a.findIndex(b=>b.hm),h=a.filter(b=>b.hm),th=sum(h),H=Math.max(th,PS);
      const blk={h:H,draw:y=>{run(h,y+(H-th)/2);const dark=lum(ink)>.55,k=Math.min(PS/PI.width,H/PI.height),w=PI.width*k,ih=PI.height*k;
        c.save();const v5=PI.iqV===5;c.filter=v5?'none':'grayscale(1) contrast(1.5) brightness(1.08)'+(dark?' invert(1)':'');c.globalCompositeOperation=dark?(v5?'source-over':'screen'):'multiply';c.drawImage(PI,L+gw-w,y+(H-ih)/2,w,ih);c.restore();}};
      const r=a.filter(b=>!b.hm);r.splice(i,0,blk);return r;};
    const lum=col=>{c.save();c.fillStyle=col;const v=String(c.fillStyle);c.restore();const m=v[0]==='#'?[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)):(v.match(/[\d.]+/g)||[0,0,0]).map(Number);return(.3*m[0]+.59*m[1]+.11*m[2])/255};
    if(id==='exlibris'||id==='polaroid'||id==='ribbon'){A=K([wordB(DF.pf,700),meta(soft),gap(20*s),rl(130,3,rule,L),gap(22*s),...mean(acc)]);E=K([sen(soft)]);}
    else if(id==='issue'){A=K([meta(acc),wordB(DF.pf,900),gap(12*s),...mean(acc)]);const q=sen(ink,ex0+30,ew-30,'left');if(q)E=[{h:q.h,draw:y=>{c.fillStyle=ink;c.fillRect(ex0,y+6,5,q.h-12);q.draw(y);}}];}
    else if(id==='spine'||id==='bauhaus'){A=K([meta(soft),gap(6*s),wordB(DF.in,700),gap(12*s),rl(110,6,rule,L),gap(26*s),...mean(acc)]);E=K([sen(soft)]);}
    else if(id==='sage'){A=K([wordB(DF.pf,700),meta(soft),gap(26*s),panel(K([en(L+32,gw-64,'center'),gap(6*s),bn(acc,L+32,gw-64,'center')]),L,gw,26*s,T0?T0.box:'#FFFFFF')]);E=K([sen(soft)]);}
    else if(id==='quote'){A=K([wordB(DF.pf,700),meta(soft),gap(20*s),rl(gw,2,ink,L),gap(22*s),...mean(acc)]);const q=sen(ink,ex0,ew,'left',false),m=110*s*e;
      if(q)E=[{h:m*.62,draw:y=>{c.save();c.font=`900 ${m}px ${DF.pf}`;c.fillStyle=acc;c.textBaseline='alphabetic';const a=c.measureText('“').actualBoundingBoxAscent;c.fillText('“',ex0,y+a);c.restore();}},q];}
    else if(id==='duo'){const two=o.bn!==false,cw=two?(gw-56)/2:gw,a=en(L,cw,'center'),b=two?bn(ink,L+cw+56,cw,'center'):null,h=Math.max(a.h,b?b.h:0);
      A=K([wordB(DF.pf,700),meta(soft),gap(22*s),rl(gw,2,rule,L),gap(26*s),{h,draw:y=>{a.draw(y+(h-a.h)/2);if(b){b.draw(y+(h-b.h)/2);c.fillStyle=rule;c.fillRect(L+cw+27,y,2,h);}}},gap(26*s),rl(gw,2,rule,L)]);E=K([sen(soft)]);}
    else if(id==='scholar'){A=K([wordB(DF.pf,700),meta(soft),gap(18*s),rl(90,5,rule,L),gap(22*s),...mean(acc)]);const q=sen(ink,ex0+34,ew-68,'center');if(q)E=[panel([q],ex0,ew,26*s,T0?T0.box:'#FFFFFF')];}
    else if(id==='minimal'){A=K([hm(T(word,100*s*FX.z('word'),`700 #px ${o.fw||DF.pf}`,FX.c('word',ink),{one:true,lh:1.2},L,hw)),hm(T([pos,pron].filter(Boolean).join('  ·  '),25*s,`500 #px ${DF.mo}`,soft,{},L,hw)),gap(24*s),rl(gw,2,rule,L),gap(24*s),...mean(acc)]);E=K([sen(soft)]);if(!wide&&E.length)E.unshift(rl(gw,2,rule,L),gap(16*s));}
    else{const box=(a)=>panel(a,a.x,a.w,20*s,'rgba(255,255,255,.88)',acc);const m=K([en(L+32,gw-56,'left'),gap(6*s),bn(acc,L+32,gw-56,'left')]);m.x=L;m.w=gw;A=K([wordB(DF.in,700),meta(soft),gap(24*s),box(m)]);const q=sen(ink,ex0+32,ew-56,'left');if(q){const a=[q];a.x=ex0;a.w=ew;E=[box(a)];}}
    if(id==='polaroid'&&PI){const q=Math.min(250,gw*.32,BH*.17)*Math.min(1,s);A.unshift({h:q+64,draw:y=>{const x=L+(gw-q)/2;c.save();c.shadowColor='rgba(60,40,20,.2)';c.shadowBlur=22;c.shadowOffsetY=8;c.fillStyle='#fff';c.fillRect(x-14,y,q+28,q+46);c.restore();c.save();const col=PI.iqV===5;c.filter=col?'none':'grayscale(1) contrast(1.5) brightness(1.08)';c.globalCompositeOperation='multiply';const k=Math.min(q/PI.width,q/PI.height);c.drawImage(PI,x+(q-PI.width*k)/2,y+14+(q-PI.height*k)/2,PI.width*k,PI.height*k);c.restore();}});}else A=addPic(A);return{A,E};
  };
  /* fixed header and footer, body centred between them */
  const pad=frame?70:56;
  const top=banner?banner+30:POL?pad+58:pad+(centre?(o.ar!==false?108:66):74),bot=BH-pad-72,room=bot-top;
  let s=BH>BW*1.3?1.5:1.3,e=1,P,h;
  for(let i=0;i<80;i++){P=build(s,e);const a=sum(P.A),b=sum(P.E);h=wide?Math.max(a,b):a+(b?b+28*s:0);if(h<=room)break;if(s>1)s-=.03;else if(e>.92)e-=.03;else if(s>.8)s-=.03;else if(e>.78)e-=.03;else if(s>.3)s-=.03;else e-=.03;}
  window.__ovf=h>room+1;
  if(frame){c.strokeStyle=rule;c.lineWidth=3;c.strokeRect(34,34,BW-68,BH-68);c.lineWidth=1;c.strokeRect(46,46,BW-92,BH-92);}
  if(id==='spine'){c.fillStyle='#1E293B';c.fillRect(0,0,92,BH);c.save();c.translate(46,BH/2);c.rotate(-Math.PI/2);put(BOOK,0,0,21,`700 #px ${DF.mo}`,FX.c('lab','#F7D154'),'center',6);c.restore();}
  if(wide){let a=sum(P.A),b=sum(P.E);run(P.A,top+(room-a)/2);run(P.E,top+(room-b)/2);}
  else{const g=P.E.length?28*s:0;let y=top+(POL?0:Math.max(0,(room-sum(P.A)-sum(P.E)-g)/2));run(P.A,y);run(P.E,y+sum(P.A)+g);}
  /* header: the Classic card's size for the book name */
  const HF=`700 #px ${F.ui}`,hy=banner?banner/2-(o.ar!==false?18:0):pad+14,cx=L+CW/2,verse='اقرأ باسم ربك الذي خلق';
  const label=id==='spine'?'':BOOK,hc=banner?'#fff':id==='issue'?ink:acc===ink?soft:acc,hl=banner?hc:FX.c('lab',hc);
  if(id==='ribbon'&&label){c.fillStyle=acc;c.beginPath();[[cx-230,hy-24],[cx+230,hy-24],[cx+206,hy],[cx+230,hy+24],[cx-230,hy+24],[cx-206,hy]].forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill();}
  if(id==='bauhaus'){c.fillStyle='#1D3557';c.fillRect(0,0,24,BH);c.fillStyle='#E63946';c.beginPath();c.arc(BW,0,54,0,7);c.fill();c.fillStyle='#FFB703';c.fillRect(L,BH-22,300,22);}
  if(label){let z=23,txt=label;{const max=POL?CW*.55:id==='ribbon'?400:CW;c.save();c.font=HF.replace('#',z);ls(c,4);while(z>15&&c.measureText(txt).width>max){z--;c.font=HF.replace('#',z);}while(txt.length>8&&c.measureText(txt).width>max)txt=txt.slice(0,-2).trim()+'…';c.restore();}put(txt,POL?L:centre?cx:L,hy,z,HF,id==='ribbon'?'#fff':hl,POL||!centre?'left':'center',4);}
  if(o.ar!==false||(POL&&!ADM)){c.save();c.direction='rtl';put(verse,POL?BW-R:centre?cx:BW-R,centre&&!POL?hy+40:hy,27,`400 #px ${F.ar}`,banner?'#F3E3B5':soft,centre&&!POL?'center':'right');c.restore();}
  if(id==='issue'){c.fillStyle=ink;c.fillRect(L,pad+44,CW,3);}
  if(o.border){c.save();c.strokeStyle=acc;c.lineWidth=3;rr(c,id==='spine'?110:22,22,BW-(id==='spine'?132:44),BH-44,30);c.stroke();c.restore();}
  if(o.line!==false){c.fillStyle=acc;rr(c,BW-9,BH/2-220,18,440,9);c.fill();}
  c.font=`700 18px ${DF.in}`;ls(c,3);const nw=c.measureText('IQRA VOCAB').width;ls(c,0);
  const fx=centre?L+(CW-nw-52)/2:L,fy=BH-pad-18;
  bookMark(c,fx,fy-22,42,id==='revision'?acc:'#0a5560');put('IQRA VOCAB',fx+54,fy,18,`700 #px ${DF.in}`,soft,'left',3);
}
function drawCard(cv,N,d,o,bg){
  const RA=o.ratio||[1,1],asp=RA[0]/RA[1],BW=ldim(RA)[0],BH=ldim(RA)[1];
  cv.width=Math.round(N*BW/BASE);cv.height=Math.round(N*BH/BASE);
  const c=cv.getContext('2d');
  c.setTransform(N/BASE,0,0,N/BASE,0,0);
  c.textBaseline='alphabetic';
  
  drawDesign(c,BW,BH,d,Object.assign({},o,{design:DP[o.design]?o.design:'exlibris',pdf:PDFC[o.pdf]?o.pdf:'Emerald'}),bg);
}
const LG_ORG=new Path2D('M407 65V90M298 114L316 132M516 114L498 132M258 212H282M556 212H532'),
  LG_BULB=new Path2D('M376 322V298C376 268 328 252 328 207A79 79 0 0 1 486 207C486 252 438 268 438 298V322Z'),
  LG_GLINT=new Path2D('M368 190C368 174 376 162 390 156'),
  LG_CAP=new Path2D('M387 360H427L421 374Q407 383 393 374Z'),
  LG_BOOK=new Path2D('M214 332C280 312 360 335 407 392L407 408C350 355 290 340 214 346Z M165 432C190 395 230 372 280 372C335 372 380 405 407 440L407 458C340 418 240 415 165 432Z');
function drawLogo(c,x,y,s,T){
  const k=s/86,R=s*.22;
  c.save();c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=10*k;c.shadowOffsetY=4*k;
  c.fillStyle='#0a5560';rr(c,x,y,s,s,R);c.fill();c.restore();
  c.save();rr(c,x,y,s,s,R);c.clip();
  c.translate(x,y);c.scale(s/600,s/600);c.translate(-107,44);
  c.lineCap='round';c.lineJoin='round';c.strokeStyle='#e8890c';c.lineWidth=20;c.stroke(LG_ORG);c.stroke(LG_BULB);
  c.lineWidth=7;c.stroke(LG_GLINT);
  c.fillStyle='#e8890c';rr(c,378,342,58,12,6);c.fill();
  c.fillStyle='#c46c00';c.fill(LG_CAP);
  c.fillStyle='#fff';c.fill(LG_BOOK);c.save();c.translate(814,0);c.scale(-1,1);c.fill(LG_BOOK);c.restore();
  c.restore();
  c.textAlign='left';
}

/* ---------- UI ---------- */
const ICON_V='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="currentColor" opacity=".12"/><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" stroke-width="1.6"/><path d="M7.4 7.6 12 16.6l4.6-9" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.4 2.2v3M16.9 3.7h3" stroke="#E89B00" stroke-width="1.5" stroke-linecap="round"/></svg>';
const ICON_DL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16"/></svg>';
const ICON_SH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/></svg>';
const ICON_X='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

const RES_MIN=480,RES_MAX=3600;
const FMT=[['png','PNG','image/png','lossless'],['jpg','JPG','image/jpeg','smaller file'],['webp','WebP','image/webp','smallest']];
/* Card sizes. The resolution slider is the SHORT side in px, so 1080 gives the native size of each platform. */
const MAXPX=16000000;   /* stays under the canvas limit of phones */
const RATIOS=[
  {id:'1:1',name:'Square',w:1,h:1,use:'Instagram & Facebook posts, WhatsApp, profile grids'},
  {id:'4:5',name:'Portrait',w:4,h:5,use:'Instagram & Facebook feed posts (taller, takes more of the screen)'},
  {id:'3:4',name:'Grid',w:3,h:4,use:'Instagram profile grid, Threads'},
  {id:'4:3',name:'Classic',w:4,h:3,use:'Slides, iPad, classic photo'}
];
const store={get(k,d){try{const v=localStorage.getItem('vc.'+k);return v==null?d:v;}catch(e){return d;}},set(k,v){try{localStorage.setItem('vc.'+k,v);}catch(e){}}};
const el=(tag,attrs,...kids)=>{const e=document.createElement(tag);for(const k in(attrs||{})){const v=attrs[k];if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v);}kids.flat().forEach(c=>c!=null&&e.append(c.nodeType?c:document.createTextNode(c)));return e;};
/* short code of the reference book used in the file name: ws1, ws2, barrons1100 */
function refShort(m){
  m=m||{};if(m.ref)return String(m.ref).toLowerCase();
  const f=(m.folder||'').toLowerCase();
  if(/magoosh/.test(f))return 'magoosh1000';if(/smart\s*1/.test(f))return 'ws1';if(/smart\s*2/.test(f))return 'ws2';if(/barron/.test(f))return 'barrons1100';
  return f.replace(/[^a-z0-9]+/g,'')||'vocab';
}
const slug=w=>(w.w.toLowerCase().trim().replace(/\s+/g,'-').replace(/[^a-z0-9\-_ঀ-৿]/g,'')||'vocab-card');

/* the app's own Change Font choices (set as CSS variables on <html> by the app) */
function appFonts(){
  try{const cs=getComputedStyle(document.documentElement),g=n=>cs.getPropertyValue(n).trim();
    return {bn:g('--vf-bn'),word:g('--vf-word'),sent:g('--vf-sent'),ls:g('--vf-ls')};}
  catch(e){return {bn:'',word:'',sent:'',ls:''};}
}
function loadAppFonts(af){
  const fam=s=>{const m=/"([^"]+)"/.exec(s||'');return m&&m[1];};
  const L=(d,t)=>document.fonts?document.fonts.load(d,t).catch(()=>{}):Promise.resolve();
  const p=[],w=fam(af.word),b=fam(af.bn),s=fam(af.sent);
  if(w)p.push(L('700 100px "'+w+'"','abcABC'));
  if(b)p.push(L('500 30px "'+b+'"','\u0987\u09AC\u09BE\u0982\u09B2\u09BE'),L('700 30px "'+b+'"','\u0987'));
  if(s)p.push(L('400 30px "'+s+'"','abcABC'),L('500 30px "'+s+'"','abcABC'),L('600 30px "'+s+'"','abcABC'));
  return Promise.all(p).then(()=>document.fonts&&document.fonts.ready).catch(()=>{});
}
let OPEN=null;
/* V-card background strip: the old blue/violet/emerald artworks, the plain gradient washes and every dark one are left out (other engines still have them) */
const vcBg=t=>!/^(classic|emerald|violet|ocean|sand|night)$|^[pkn]-/.test(t.id);
function open(word,meta){
  if(OPEN)return;
  const prev=document.activeElement;
  const st={
    theme:THEMES.find(t=>t.id===store.get('v3bg','own')&&vcBg(t))||null,
    fmt:(FMT.find(f=>f[0]===store.get('fmt','png'))||FMT[0])[0],
    res:+store.get('res',1080)||1080,
    rt:RATIOS.find(r=>r.id===store.get('ratio','1:1'))||RATIOS[0],
    border:store.get('v2border','0')==='1',
    pron:store.get('v2pron','1')==='1',
    bn:store.get('v2bn','1')==='1',
    line:store.get('v2line','1')==='1',
    ar:store.get('v2ar','1')==='1',
    bgl:store.get('v2bgl','1')==='1',
    example:0,
    design:(DESIGNS.find(x=>x[0]===store.get('v2design','exlibris'))||DESIGNS[0])[0],
    photo:null,
    pic:store.get('v2pic','1')==='1',
    mb:store.get('v3mb','0')==='1',
    pdf:store.get('v2pdf','Emerald')
  };
  designFonts().then(()=>redraw());
  st.af=appFonts();st.fw=st.af.word||null;st.fb=st.af.bn||null;st.fs=st.af.sent||null;st.wls=st.af.ls||'-.02em';
  st.res=Math.min(RES_MAX,Math.max(RES_MIN,Math.round(st.res/20)*20))||1080;
  st.ratio=[st.rt.w,st.rt.h];
  const data={word,meta};
  const cv=el('canvas',{role:'img','aria-label':'Preview of the vocabulary card for '+word.w.toLowerCase()});
  const fname=el('div',{class:'vc-fname'});
  const cvWrap=el('div',{class:'vc-cv-wrap'},cv);
  const sub=el('small',null,word.w.toLowerCase()+' · square card');
  /* output size: resolution = short side; the long side follows the ratio (capped so phones can still make the image) */
  const resMax=()=>{const a=Math.max(st.rt.w,st.rt.h)/Math.min(st.rt.w,st.rt.h);return Math.max(RES_MIN,Math.min(RES_MAX,Math.floor(Math.sqrt(MAXPX/a)/20)*20));};
  const resEff=()=>Math.min(st.res,resMax());
  const dims=()=>{const d=ldim(st.ratio),s=resEff()/BASE;return [Math.round(d[0]*s),Math.round(d[1]*s)];};
  let raf=0;
  let paintTok=0;
  async function paint(){
    const tok=++paintTok;
    await loadFonts();await loadAppFonts(st.af);if(st.theme&&st.theme.wf)await loadAppFonts({word:st.theme.wf});
    const a=artImage(st.theme||THEMES[0],ldim(st.ratio)[0],ldim(st.ratio)[1]);const im=await a.promise;
    if(tok!==paintTok)return;
    data.example=st.example;
    const pi=st.pic?await window.IQVPIC(word,st.ver):null;
    if(tok!==paintTok)return;
    data.pic=pi;
    if(pi&&pi.decode){try{await pi.decode();}catch(e){}if(tok!==paintTok)return;}
    /* some phones leave the picture box empty on the first paint: paint once more */
    if(pi)setTimeout(()=>{if(tok===paintTok)drawCard(cv,1080,data,st,im);},350);
    drawCard(cv,1080,data,st,im);
  }
  const redraw=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(paint);syncNames();};
  const ext=()=>st.fmt;
  const fileName=()=>slug(word)+'_'+refShort(meta)+'.'+ext();
  function syncNames(){fname.textContent=fileName()+' · '+dims()[0]+' × '+dims()[1]+' px';}

  /* controls */
  const BGS=[null,...THEMES.filter(vcBg)];
  const OWN='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="#f5efe1"/></svg>');
  const thWrap=el('div',{class:'vc-themes',role:'group','aria-label':'Card background'});
  st.ver=store.get('v3ver','3')==='5'?5:3;
  const seg=el('div',{role:'group','aria-label':'Picture style',style:'display:flex;width:max-content;margin:8px auto;padding:3px;gap:3px;border-radius:99px;border:1px solid #d8c9a8;background:#f7f0df'});
  const segB=[[3,'B&W'],[5,'Color']].map(([v,t])=>{const b=el('button',{type:'button',style:'border:0;border-radius:99px;padding:7px 22px;font:600 13px system-ui;cursor:pointer'},t);b.onclick=e=>{e.stopPropagation();st.ver=v;store.set('v3ver',String(v));paintSeg();redraw();};seg.append(b);return[v,b];});
  const paintSeg=()=>segB.forEach(([v,b])=>{const on=st.ver===v;b.style.background=on?'#5c4425':'transparent';b.style.color=on?'#fff8e8':'#5c4425';b.setAttribute('aria-pressed',on);});
  paintSeg();
  /* Multiply background: no white box behind the picture, so the picture's white melts into the card colour (Classic Arch and slide designs) */
  const mbBtn=el('button',{type:'button',style:'display:block;margin:0 auto 8px;border:1px solid #d8c9a8;border-radius:99px;padding:8px 18px;font:600 13px system-ui;cursor:pointer'},'Multiply background');
  const paintMb=()=>{mbBtn.style.background=st.mb?'#5c4425':'#f7f0df';mbBtn.style.color=st.mb?'#fff8e8':'#5c4425';mbBtn.setAttribute('aria-pressed',st.mb);mbBtn.style.display=st.design==='arch'||st.design.indexOf('ppt-')===0?'block':'none';};
  mbBtn.onclick=e=>{e.stopPropagation();st.mb=!st.mb;store.set('v3mb',st.mb?'1':'0');paintMb();redraw();};
  paintMb();setTimeout(()=>dl.parentNode.before(seg,mbBtn));
  /* background strip: whichever thumbnail rests in the MIDDLE is the one used on the card */
  let lockUntil=0,scrRaf=0;
  const centreOn=(b,smooth)=>{const r=thWrap.getBoundingClientRect(),q=b.getBoundingClientRect();
    thWrap.scrollTo({left:Math.max(0,thWrap.scrollLeft+(q.left+q.width/2)-(r.left+r.width/2)),behavior:smooth?'smooth':'auto'});};
  function pick(t){if(t===st.theme)return;st.theme=t;store.set('v3bg',t?t.id:'own');[...thWrap.children].forEach((x,i)=>x.setAttribute('aria-pressed',String(BGS[i]===t)));redraw();}
  function syncMiddle(){
    const r=thWrap.getBoundingClientRect();if(!r.width)return;
    const mid=r.left+r.width/2;let best=0,bd=1e9;
    [...thWrap.children].forEach((b,i)=>{const q=b.getBoundingClientRect(),d=Math.abs(q.left+q.width/2-mid);if(d<bd){bd=d;best=i;}});
    pick(BGS[best]);
  }
  BGS.forEach(t=>{
    const im=el('img',{alt:'',src:t?artImage(t).url:OWN,loading:'lazy'});
    const b=el('button',{class:'vc-th','aria-pressed':String(t===st.theme),title:t?t.name:'Style colours',onclick:()=>{lockUntil=Date.now()+650;pick(t);centreOn(b,true);setTimeout(syncMiddle,680);}},im,el('span',null,t?t.name:'Style colours'));
    thWrap.append(b);
  });
  thWrap.addEventListener('scroll',()=>{if(Date.now()<lockUntil)return;cancelAnimationFrame(scrRaf);scrRaf=requestAnimationFrame(syncMiddle);},{passive:true});
  const mkSeg=(arr,get,set,label)=>{
    const w=el('div',{class:'vc-seg fmt',role:'group','aria-label':label});
    arr.forEach(a=>{const b=el('button',{class:'vc-chip sm','aria-pressed':String(get(a)),onclick:()=>{set(a);[...w.children].forEach((x,i)=>x.setAttribute('aria-pressed',String(get(arr[i]))));redraw();}},...a.label);w.append(b);});return w;
  };
  const fmtSeg=mkSeg(FMT.map(f=>({v:f[0],label:[f[1]]})),a=>a.v===st.fmt,a=>{st.fmt=a.v;store.set('fmt',a.v);},'File format');
  const resOut=el('span',{class:'vc-resout'});
  const resRange=el('input',{type:'range',class:'vc-range',min:RES_MIN,max:RES_MAX,step:20,value:st.res,'aria-label':'Resolution in pixels'});
  const syncRes=()=>{resOut.textContent=dims()[0]+' \u00D7 '+dims()[1]+' px';resRange.style.setProperty('--p',((resEff()-RES_MIN)/(resMax()-RES_MIN)*100)+'%');};
  resRange.addEventListener('input',()=>{st.res=+resRange.value;store.set('res',st.res);syncRes();syncNames();});
  syncRes();
  /* card size tiles */
  const rtWrap=el('div',{class:'vc-rts',role:'group','aria-label':'Card size'});
  const rtNote=el('p',{class:'vc-note vc-rt-note'});
  function syncRt(){
    [...rtWrap.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(RATIOS[i]===st.rt)));
    rtNote.textContent=st.rt.name+' · '+st.rt.id+' — '+st.rt.use;
    sub.textContent=word.w.toLowerCase()+' · '+(st.rt.id==='1:1'?'square':st.rt.name.toLowerCase()+' '+st.rt.id)+' card';
    cvWrap.style.setProperty('--vc-ar',st.rt.w+' / '+st.rt.h);cvWrap.style.setProperty('--vc-a',String(st.rt.w/st.rt.h));
    resRange.max=resMax();resRange.value=resEff();syncRes();
  }
  function pickRt(r){if(r===st.rt)return;st.rt=r;st.ratio=[r.w,r.h];store.set('ratio',r.id);syncRt();redraw();}
  RATIOS.forEach(r=>{
    const m=Math.max(r.w,r.h),iw=Math.round(14*r.w/m),ih=Math.round(14*r.h/m);
    rtWrap.append(el('button',{class:'vc-rt',type:'button','aria-pressed':String(r===st.rt),title:r.name+' '+r.id+' — '+r.use,onclick:()=>pickRt(r)},
      el('span',{class:'ic'},el('i',{style:'width:'+iw+'px;height:'+ih+'px'})),el('span',{class:'tx'},el('b',null,r.name),el('small',null,r.id))));
  });
  syncRt();
  const sw=(label,key)=>{const b=el('button',{class:'vc-sw',role:'switch','aria-checked':String(st[key]),onclick:()=>{st[key]=!st[key];b.setAttribute('aria-checked',String(st[key]));store.set('v2'+key,st[key]?'1':'0');redraw();}},el('b',null,label),el('i'));return b;};
  const exSec=(word.x&&word.x.length>1)||window.IQX?el('div',{class:'vc-sec'},el('label',null,word.lbl?'Read the word in context':'Example sentence'),
    (()=>{const w=el('div',{class:'vc-seg',role:'group','aria-label':'Example sentence'});let fm=null;
      const fill=()=>{w.textContent='';const xs=word.x||[];
        xs.forEach((_,i)=>{w.append(el('button',{class:'vc-chip sm','aria-pressed':String(i===st.example),onclick:()=>{st.example=i;fill();redraw();}},'Example '+(i+1)));});
        if(window.IQX)w.append(el('button',{class:'vc-chip sm vc-add',type:'button',onclick:()=>{fm.hidden=!fm.hidden;if(!fm.hidden)fm.querySelector('textarea').focus();}},'+ Add'));
        const cur=xs[st.example];
        if(window.IQX&&cur&&cur.c){const b=el('button',{class:'vc-chip sm vc-del',type:'button',onclick:()=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Tap again to delete';setTimeout(()=>{if(b.isConnected){b.dataset.arm='0';b.textContent='Delete this example';}},3000);return;}IQX.del(word,cur);st.example=Math.max(0,Math.min(st.example,(word.x||[]).length-1));fill();redraw();}},'Delete this example');w.append(b);}};
      fill();
      if(window.IQX)fm=IQX.form(word,i=>{st.example=i;fill();redraw();});
      return fm?el('div',null,w,fm):w;})()):null;

  const canShare=(()=>{try{return !!(navigator.canShare&&navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]}));}catch(e){return false;}})();

  async function render(){
    await designFonts();
    await loadFonts();await loadAppFonts(st.af);if(st.theme&&st.theme.wf)await loadAppFonts({word:st.theme.wf});
    const im=await artImage(st.theme||THEMES[0],ldim(st.ratio)[0],ldim(st.ratio)[1]).promise;
    const out=document.createElement('canvas');
    data.example=st.example;
    drawCard(out,resEff(),data,st,im);
    const mime=FMT.find(f=>f[0]===st.fmt)[2];
    return await new Promise(res=>out.toBlob(res,mime,.95));
  }
  function toast(msg){const t=el('div',{class:'vc-toast',role:'status'},msg);document.body.append(t);setTimeout(()=>t.remove(),3200);}
  const dl=el('button',{class:'vc-btn',onclick:async()=>{
    dl.disabled=true;
    try{
      const blob=await render();if(!blob)throw new Error('The browser could not create this image. Try a smaller resolution.');
      const url=URL.createObjectURL(blob),a=el('a',{href:url,download:fileName()});document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),4000);
      toast('Saved '+fileName()+' ('+dims()[0]+' × '+dims()[1]+')');
    }catch(e){toast(e.message||'Could not save the card.');}
    dl.disabled=false;
  }},el('span',{html:ICON_DL,style:'display:inline-flex'}),'Save to device');
  const shareBtn=el('button',{class:'vc-btn alt',onclick:async()=>{
    try{const blob=await render();if(!blob)throw new Error('no image');await window.IQSHARE([{blob,name:fileName()}],word.w.toLowerCase());}catch(e){toast('Sharing is not available here.');}
  }},el('span',{html:ICON_SH,style:'display:inline-flex'}),'Share');

  let bgSec;
  const dsWrap=el('div',{class:'vc-seg',role:'group','aria-label':'Card design'});
  const photoIn=el('input',{type:'file',accept:'image/*',onchange:()=>{const f=photoIn.files[0];if(!f)return;const im=new Image();im.onload=()=>{st.photo=im;redraw();URL.revokeObjectURL(im.src);};im.src=URL.createObjectURL(f);}});
  const photoRow=el('label',{class:'vc-note'},'Photo (optional, 1:1) ',photoIn);
  const pdfRow=el('div',{class:'vc-seg',role:'group','aria-label':'Scholar colour'});
  const syncPdf=()=>[...pdfRow.children].forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===st.pdf)));
  Object.keys(PDFC).forEach(n=>pdfRow.append(el('button',{class:'vc-chip sm',type:'button',onclick:()=>{st.pdf=n;store.set('v2pdf',n);syncPdf();redraw();}},n)));syncPdf();
  function syncDs(){pdfRow.hidden=st.design!=='scholar';const cl=st.design==='classic';[...dsWrap.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(DESIGNS[i][0]===st.design)));photoRow.hidden=st.design!=='minimal';paintMb();}
  DESIGNS.forEach(([id,n])=>dsWrap.append(el('button',{class:'vc-chip sm',type:'button',onclick:()=>{st.design=id;store.set('v2design',id);syncDs();redraw();}},n)));
  const panel=el('div',{class:'vc-panel',role:'dialog','aria-modal':'true','aria-label':'Create vocabulary card'},
    el('div',{class:'vc-top'},el('div',null,el('h3',null,'Create V-card'),sub),
      el('button',{class:'vc-x','aria-label':'Close',onclick:()=>close()},el('span',{html:ICON_X,style:'display:inline-flex'}))),
    el('div',{class:'vc-body'},
      el('div',{class:'vc-stage'},cvWrap,fname),
      el('div',{class:'vc-ctl'},
        el('div',{class:'vc-sec'},el('label',null,'Design'),dsWrap,pdfRow),
        bgSec=el('div',{class:'vc-sec'},el('label',null,'Background',el('span',{class:'vc-swipe'},'swipe \u2194 \u00B7 middle one is used')),thWrap),
        el('div',{class:'vc-sec'},el('label',null,'Card size'),rtWrap,rtNote),
        exSec,
        el('div',{class:'vc-sws'},el('div',{class:'vc-two'},sw('Show Bangla meaning','bn'),sw('Show pronunciation','pron'),sw('Show picture','pic')),el('div',{class:'vc-two'},sw('Premium border','border'),sw('Side line','line')),el('div',{class:'vc-two'},sw('Quranic verse (top right)','ar'),sw('Bangla ghost letter','bgl'))),
        el('div',{class:'vc-sec'},el('label',null,'Save as'),fmtSeg),
        el('div',{class:'vc-sec'},el('div',{class:'vc-reshead'},el('label',null,'Resolution'),resOut),resRange,el('div',{class:'vc-rng-l'},el('span',null,'Smaller file'),el('span',null,'Sharper'))),
        el('div',{class:'vc-save'},dl,shareBtn),
        el('p',{class:'vc-note'},'File name: word + book code, e.g. '+slug(word)+'_'+refShort(meta)+'.png'))));
  syncDs();
    const ov=el('div',{class:'vc-ov'},el('div',{class:'vc-scrim',onclick:()=>close()}),panel);
  function onKey(e){
    if(e.key!=='Escape'&&e.key!=='Tab')e.stopPropagation();
    if(e.key==='Escape'){e.stopPropagation();close();}
    else if(e.key==='Tab'){const f=[...panel.querySelectorAll('button:not([disabled])')];if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}
  }
  function close(){document.removeEventListener('keydown',onKey,true);cancelAnimationFrame(raf);ov.remove();document.body.style.overflow=bodyOv;OPEN=null;if(prev&&prev.focus)try{prev.focus();}catch(e){}}
  const bodyOv=document.body.style.overflow;document.body.style.overflow='hidden';
  ['touchstart','touchend','touchcancel'].forEach(ev=>ov.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
  document.body.append(ov);document.addEventListener('keydown',onKey,true);
  OPEN=close;syncNames();paint();IQV31.hook('vc',()=>paint()); /* v31 */
  try{const sel=thWrap.children[THEMES.indexOf(st.theme)];if(sel){lockUntil=Date.now()+500;centreOn(sel,false);setTimeout(()=>centreOn(sel,false),120);}}catch(e){}
  setTimeout(()=>dl.focus({preventScroll:true}),60);
}
function button(word,meta,mini){
  return el('button',{class:'vc-fab'+(mini?' vc-mini':''),type:'button',title:'Create V-card','aria-label':'Create vocabulary card for '+word.w.toLowerCase(),html:ICON_V,onclick:e=>{e.stopPropagation();open(word,meta);}});
}
window.VCard={open,button,themes:THEMES,_draw:drawCard,_load:loadFonts,_art:artImage,_logo:drawLogo,_mixW:mixW};
})();
