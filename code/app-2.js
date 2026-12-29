(function(){/* ---------- small helpers ---------- */
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const r1=n=>Math.round(n*10)/10;
const bez=(a,t)=>{const u=1-t;return[u*u*u*a[0][0]+3*u*u*t*a[1][0]+3*u*t*t*a[2][0]+t*t*t*a[3][0],u*u*u*a[0][1]+3*u*u*t*a[1][1]+3*u*t*t*a[2][1]+t*t*t*a[3][1]];};
const bpath=a=>`M${a[0]} C${a[1]} ${a[2]} ${a[3]}`;
const svgHead=(defs)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000"><defs>${defs}</defs>`;
const bgDefs=(a,b,gl,gx,gy,ga)=>`<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
<radialGradient id="gl" cx="${gx}" cy="${gy}" r=".75"><stop offset="0" stop-color="${gl}" stop-opacity="${ga}"/><stop offset="1" stop-color="${gl}" stop-opacity="0"/></radialGradient>`;
const bgRects='<rect width="1000" height="1000" fill="url(#bg)"/><rect width="1000" height="1000" fill="url(#gl)"/>';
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
  <mask id="m1"><rect width="1000" height="1000" fill="url(#fd1)"/></mask><mask id="m2"><rect width="1000" height="1000" fill="url(#fd2)"/></mask>${extra||''}`)
  +'<rect width="1000" height="1000" fill="url(#bg)"/><rect width="1000" height="1000" fill="url(#g1)"/><rect width="1000" height="1000" fill="url(#g2)"/>';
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
   '<rect width="1000" height="1000" fill="url(#g3)"/>'+
   '<rect width="1000" height="600" fill="url(#lt)" opacity=".2" mask="url(#m1)"/><rect y="400" width="1000" height="600" fill="url(#lt)" opacity=".16" mask="url(#m2)"/>';
  [150,235,320,405].forEach((r,i)=>s+=`<circle cx="1000" cy="0" r="${r}" fill="none" stroke="${c}" stroke-opacity="${r1(.2-i*.035)}" stroke-width="2"/>`);
  [120,190,260].forEach((r,i)=>s+=`<circle cx="0" cy="1000" r="${r}" fill="none" stroke="#0DBE76" stroke-opacity="${r1(.3-i*.07)}" stroke-width="2"/>`);
  for(let i=0;i<16;i++)s+=`<circle cx="${r1(R()*1000)}" cy="${r1(R()*1000)}" r="${r1(2+R()*3)}" fill="${i%3?c:'#E89B00'}" opacity="${r1(.18+R()*.2)}"/>`;
  return s+'</svg>';
}
/* Emerald: green medallions */
function emeraldArt(){
  const h=158,c1=hsl(h,62,30),c2=hsl(h,55,40);
  return hueBase(h)+medallion(985,15,250,c1,c2,2,.5)+medallion(15,985,200,c1,c2,2,.4)+'</svg>';
}
/* Violet: crescent moon and dotted arcs */
function violetArt(){
  const h=266,c=hsl(h,62,48);
  let s=hueBase(h,`<mask id="cr"><rect width="1000" height="1000" fill="#000"/><circle cx="868" cy="132" r="66" fill="#fff"/><circle cx="896" cy="114" r="55" fill="#000"/></mask>`);
  [120,185,250,315,380].forEach((r,i)=>s+=`<circle cx="1000" cy="0" r="${r}" fill="none" stroke="${c}" stroke-opacity="${r1(.5-i*.07)}" stroke-width="${i%2?4:2}" stroke-linecap="round" stroke-dasharray="0.01 ${i%2?18:11}"/>`);
  [100,170,240].forEach((r,i)=>s+=`<circle cx="0" cy="1000" r="${r}" fill="none" stroke="${c}" stroke-opacity="${r1(.42-i*.1)}" stroke-width="${i%2?2:4}" stroke-linecap="round" stroke-dasharray="0.01 ${i%2?11:18}"/>`);
  s+=`<rect width="1000" height="1000" fill="${hsl(h,70,52)}" opacity=".85" mask="url(#cr)"/>`;
  return s+'</svg>';
}
/* Night: the app's dark mode, with gold medallions */
function nightArt(){
  const R=rng(9);
  let s=svgHead(`<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#141B34"/><stop offset="1" stop-color="#0B1022"/></linearGradient>
   <radialGradient id="g1" cx="1" cy="0" r=".95"><stop offset="0" stop-color="#5A6CFF" stop-opacity=".34"/><stop offset="1" stop-color="#5A6CFF" stop-opacity="0"/></radialGradient>
   <radialGradient id="g2" cx="0" cy="1" r=".8"><stop offset="0" stop-color="#1FCB86" stop-opacity=".16"/><stop offset="1" stop-color="#1FCB86" stop-opacity="0"/></radialGradient>`)+
   '<rect width="1000" height="1000" fill="url(#bg)"/><rect width="1000" height="1000" fill="url(#g1)"/><rect width="1000" height="1000" fill="url(#g2)"/>'+
   '';
  for(let i=0;i<70;i++)s+=`<circle cx="${r1(R()*1000)}" cy="${r1(R()*1000)}" r="${r1(.8+R()*1.6)}" fill="#fff" opacity="${r1(.15+R()*.45)}"/>`;
  s+=medallion(985,15,250,'#E3B24A','#C99A38',2,.6)+medallion(15,985,200,'#E3B24A','#C99A38',2,.45);
  return s+'</svg>';
}
/* Golden sand: cream, gold and navy, with two clean Islamic medallions */
function sandArt(){
  const R=rng(44);
  let s=svgHead(bgDefs('#FFFBF1','#F4E3BC','#F2C660','.95','.03','.6')+
    `<linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E7BE62"/><stop offset=".5" stop-color="#B8892B"/><stop offset="1" stop-color="#8F6A1C"/></linearGradient>`)+bgRects;
  s+=medallion(985,15,255,'url(#gd)','#1F3E86',2.4,.9)+medallion(15,985,205,'url(#gd)','#1F3E86',2.4,.85);
  for(let i=0;i<14;i++)s+=`<circle cx="${r1(R()*1000)}" cy="${r1(R()*1000)}" r="${r1(2+R()*3)}" fill="${i%2?'#B8892B':'#1F3E86'}" opacity="${r1(.2+R()*.25)}"/>`;
  return s+'</svg>';
}
/* Ocean mist: layered waves, sun glow, bubbles */
function oceanArt(){
  const R=rng(8);
  const wave=(y,amp,len,ph,col,op)=>{let d=`M0,${y}`;for(let x=0;x<=1000;x+=10)d+=` L${x},${r1(y+Math.sin((x/len)*Math.PI*2+ph)*amp)}`;return `<path d="${d} L1000,1000 L0,1000Z" fill="${col}" opacity="${op}"/>`;};
  let s=svgHead(bgDefs('#F2FAFD','#CBE8F5','#FFE7A3','.88','.06','.75')+
    `<linearGradient id="wv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC6E4"/><stop offset="1" stop-color="#0A6D9C"/></linearGradient>`)+bgRects;
  s+='<circle cx="880" cy="110" r="120" fill="#FFF3C9" opacity=".55"/><circle cx="880" cy="110" r="70" fill="#FFE7A3" opacity=".7"/>';
  for(let i=0;i<5;i++){const a=i*.5;s+=`<path d="M880,110 L${r1(880+Math.cos(a+1.6)*700)},${r1(110+Math.sin(a+1.6)*700)} L${r1(880+Math.cos(a+1.75)*700)},${r1(110+Math.sin(a+1.75)*700)}Z" fill="#fff" opacity=".12"/>`;}
  // bubbles
  for(let i=0;i<22;i++){const x=R()*1000,y=60+R()*700,r=5+R()*20;s+=`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-opacity=".75" stroke-width="1.6"/><circle cx="${r1(x-r*.35)}" cy="${r1(y-r*.35)}" r="${r1(r*.22)}" fill="#fff" opacity=".9"/>`;}
  s+=wave(835,16,380,0,'#9AD6EE',.55)+wave(860,14,300,1.5,'#6CBFE0',.6)+wave(895,12,340,3,'#3A9CC8',.7)+wave(930,10,260,4.2,'url(#wv)',.95);
  // starfish
  const sf=(x,y,r,rot)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;d+=(i?'L':'M')+r1(Math.cos(a)*rr)+','+r1(Math.sin(a)*rr);}return `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="${d}Z" fill="#F7A072" stroke="#E4794A" stroke-width="3" stroke-linejoin="round"/><g fill="#FFE0CC">${[0,1,2,3,4,5,6,7,8,9].map(i=>{const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.2:r*.55;return `<circle cx="${r1(Math.cos(a)*rr)}" cy="${r1(Math.sin(a)*rr)}" r="2.6"/>`;}).join('')}</g></g>`;};
  
  for(let i=0;i<9;i++)s+=star4(R()*1000,R()*760,5+R()*8,'#fff',r1(.55+R()*.35));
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
  +'<rect width="1000" height="1000" fill="url(#bg)"/><rect width="1000" height="1000" fill="url(#g1)"/><rect width="1000" height="1000" fill="url(#g2)"/></svg>';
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
  +'<rect width="1000" height="1000" fill="#fff"/><rect width="1000" height="1000" fill="url(#g1)"/><rect width="1000" height="1000" fill="url(#g2)"/></svg>';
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
function artImage(t){
  if(artCache[t.id])return artCache[t.id];
  const svg=t.art(),url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  const p=new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=url;});
  return artCache[t.id]={url,promise:p};
}


window.__T={THEMES,artImage};})();