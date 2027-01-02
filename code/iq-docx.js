/* IQRA VOCAB · Word (.docx) writer. Real text at the PDF's own positions, real Word shapes, background in the header.
   Works offline, needs no library. Input comes from code/iq-pdf3-js.js. */
(function(){'use strict';
if(window.IQDOCX)return;
const enc=new TextEncoder();
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
const crc=b=>{let c=-1;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^-1)>>>0;};
/* plain (uncompressed) zip */
function zip(files){const parts=[],dir=[];let off=0;
 const rec=a=>{const o=[];a.forEach(([v,n])=>{for(let i=0;i<n;i++)o.push((v>>>(8*i))&255);});return new Uint8Array(o);};
 files.forEach(([name,data])=>{const n=enc.encode(name),d=typeof data==='string'?enc.encode(data):data,c=crc(d);
  const h=rec([[0x04034b50,4],[20,2],[0x800,2],[0,2],[0,2],[33,2],[c,4],[d.length,4],[d.length,4],[n.length,2],[0,2]]);
  dir.push(rec([[0x02014b50,4],[20,2],[20,2],[0x800,2],[0,2],[0,2],[33,2],[c,4],[d.length,4],[d.length,4],[n.length,2],[0,2],[0,2],[0,2],[0,2],[0,4],[off,4]]),n);
  parts.push(h,n,d);off+=h.length+n.length+d.length;});
 const size=dir.reduce((s,a)=>s+a.length,0);
 return new Blob([...parts,...dir,rec([[0x06054b50,4],[0,2],[0,2],[files.length,2],[files.length,2],[size,4],[off,4],[0,2]])],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});}
const x=s=>String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const tw=v=>Math.round(v*20),emu=v=>Math.round(v*12700);
const NS='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture" xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape"';
const HEAD='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
let ID=0;
function anchor(X,Y,W,H,z,graphic){const id=++ID;
 return '<w:r><w:drawing><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="'+z+'" behindDoc="1" locked="0" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>'+emu(X)+'</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>'+emu(Y)+'</wp:posOffset></wp:positionV><wp:extent cx="'+Math.max(1,emu(W))+'" cy="'+Math.max(1,emu(H))+'"/><wp:wrapNone/><wp:docPr id="'+id+'" name="iq'+id+'"/><a:graphic>'+graphic(Math.max(1,emu(W)),Math.max(1,emu(H)),id)+'</a:graphic></wp:anchor></w:drawing></w:r>';}
const xfrm=(cx,cy)=>'<a:xfrm><a:off x="0" y="0"/><a:ext cx="'+cx+'" cy="'+cy+'"/></a:xfrm>';
const picG=rid=>(cx,cy,id)=>'<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+id+'" name="p'+id+'"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="'+rid+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr>'+xfrm(cx,cy)+'<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData>';
const clr=c=>'<a:solidFill><a:srgbClr val="'+c.hex+'">'+(c.a<1?'<a:alpha val="'+Math.round(c.a*100000)+'"/>':'')+'</a:srgbClr></a:solidFill>';
const shapeG=s=>(cx,cy)=>{const r=s.r?Math.min(.5,s.r/Math.max(.01,Math.min(s.w,s.h))):0;
 return '<a:graphicData uri="http://schemas.microsoft.com/office/word/2010/wordprocessingShape"><wps:wsp><wps:cNvSpPr/><wps:spPr>'+xfrm(cx,cy)+'<a:prstGeom prst="'+(r?'roundRect':'rect')+'"><a:avLst>'+(r?'<a:gd name="adj" fmla="val '+Math.round(r*100000)+'"/>':'')+'</a:avLst></a:prstGeom>'+(s.fill?clr(s.fill):'<a:noFill/>')+(s.stroke?'<a:ln w="'+emu(s.lw||1)+'">'+clr(s.stroke)+'</a:ln>':'<a:ln><a:noFill/></a:ln>')+'</wps:spPr><wps:bodyPr/></wps:wsp></a:graphicData>';};
/* o: {W,H,title,n,page(i)->{shapes,lines},back:jpeg bytes,logo:{png,x,y,w,h},tick(i),aborted()} */
async function build(o){ID=0;
 const styles=new Map(),body=[],backs=[];
 const style=r=>{const k=[r.font,Math.round(r.size*2),r.color,r.bold?1:0,r.italic?1:0,Math.round(r.ls*20)].join('|');let s=styles.get(k);
  if(!s){s={id:'IQ'+(styles.size+1),r,name:'IQ '+(styles.size+1)+' '+r.font+' '+(Math.round(r.size*2)/2)+(r.bold?' Bold':'')+(r.italic?' Italic':'')};styles.set(k,s);}return s.id;};
 for(let i=0;i<o.n;i++){if(o.aborted())throw new Error('aborted');
  const p=await o.page(i);let z=1000;
  let bgp='';if(p.back){backs.push(p.back);bgp=anchor(0,0,o.W,o.H,2,picG('rB'+i));}
  let first=bgp+p.shapes.map(s=>anchor(s.x,s.y,s.w,s.h,++z,shapeG(s))).join('');
  if(o.logo)o.logo.at.forEach(lx=>{first+=anchor(lx,o.logo.y,o.logo.w,o.logo.h,++z,picG('rLogo'));});
  p.lines.forEach(l=>{const lh=l.size*1.4,bw=l.align==='left'?Math.max(l.w+4,Math.min(o.W-l.x,l.w*1.8+20)):l.w*1.5+14;
   let X=l.x,jc='left';if(l.align==='center'){X=l.x+l.w/2-bw/2;jc='center';}else if(l.align==='right'){X=l.x+l.w-bw;jc='right';}
   body.push('<w:p><w:pPr><w:pStyle w:val="IQLine"/><w:framePr w:w="'+tw(bw)+'" w:h="'+tw(lh)+'" w:hRule="exact" w:wrap="none" w:hAnchor="page" w:vAnchor="page" w:x="'+Math.max(0,tw(X))+'" w:y="'+Math.max(0,tw(l.y-lh*.78))+'"/><w:spacing w:before="0" w:after="0" w:line="'+tw(lh)+'" w:lineRule="exact"/><w:jc w:val="'+jc+'"/></w:pPr>'+
    l.runs.map(r=>'<w:r><w:rPr><w:rStyle w:val="'+style(r)+'"/>'+(r.rtl?'<w:rtl/>':'')+'</w:rPr><w:t xml:space="preserve">'+x(r.t)+'</w:t></w:r>').join('')+'</w:p>');});
  /* Word ties a frame to the next normal paragraph, so this one comes after the page's text */
  body.push('<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/></w:pPr>'+first+(i<o.n-1?'<w:r><w:br w:type="page"/></w:r>':'')+'</w:p>');
  o.tick(i+1);await new Promise(r=>setTimeout(r));}
 const sect='<w:sectPr><w:headerReference w:type="default" r:id="rHead"/><w:pgSz w:w="'+tw(o.W)+'" w:h="'+tw(o.H)+'"'+(o.W>o.H?' w:orient="landscape"':'')+'/><w:pgMar w:top="0" w:right="0" w:bottom="0" w:left="0" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr>';
 const doc=HEAD+'<w:document '+NS+'><w:body>'+body.join('')+sect+'</w:body></w:document>';
 ID=900000;
 const head=HEAD+'<w:hdr '+NS+'>'+(o.back?'<w:p>'+anchor(0,0,o.W,o.H,1,picG('rBack'))+'</w:p>':'<w:p/>')+'</w:hdr>';
 const st=HEAD+'<w:styles '+NS+'><w:docDefaults><w:rPrDefault><w:rPr><w:sz w:val="20"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style><w:style w:type="paragraph" w:styleId="IQLine"><w:name w:val="IQ Line"/><w:basedOn w:val="Normal"/></w:style>'+
  [...styles.values()].map(s=>{const r=s.r,f=x(r.font),sz=Math.max(2,Math.round(r.size*2));return '<w:style w:type="character" w:customStyle="1" w:styleId="'+s.id+'"><w:name w:val="'+x(s.name)+'"/><w:rPr><w:rFonts w:ascii="'+f+'" w:hAnsi="'+f+'" w:cs="'+f+'" w:eastAsia="'+f+'"/>'+(r.bold?'<w:b/><w:bCs/>':'')+(r.italic?'<w:i/><w:iCs/>':'')+'<w:color w:val="'+r.color+'"/>'+(r.ls?'<w:spacing w:val="'+tw(r.ls)+'"/>':'')+'<w:sz w:val="'+sz+'"/><w:szCs w:val="'+sz+'"/></w:rPr></w:style>';}).join('')+'</w:styles>';
 const rel=a=>HEAD+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+a.map(([id,t,to])=>'<Relationship Id="'+id+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/'+t+'" Target="'+to+'"/>').join('')+'</Relationships>';
 const W='application/vnd.openxmlformats-officedocument.wordprocessingml.';
 const files=[['[Content_Types].xml',HEAD+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="'+W+'document.main+xml"/><Override PartName="/word/styles.xml" ContentType="'+W+'styles+xml"/><Override PartName="/word/header1.xml" ContentType="'+W+'header+xml"/></Types>'],
  ['_rels/.rels',rel([['r1','officeDocument','word/document.xml']])],
  ['word/document.xml',doc],['word/styles.xml',st],['word/header1.xml',head],
  ['word/_rels/document.xml.rels',rel([['rStyles','styles','styles.xml'],['rHead','header','header1.xml']].concat(o.logo?[['rLogo','image','media/logo.png']]:[],backs.map((_,i)=>['rB'+i,'image','media/b'+i+'.jpg'])))],
  ['word/_rels/header1.xml.rels',rel(o.back?[['rBack','image','media/back.jpg']]:[])]];
 if(o.back)files.push(['word/media/back.jpg',o.back]);backs.forEach((b,i)=>files.push(['word/media/b'+i+'.jpg',b]));
 if(o.logo)files.push(['word/media/logo.png',o.logo.png]);
 return zip(files);}
/* Master switch (config/signup field "word"). Off unless the master turned it on; last answer is kept for offline. */
const URL_='https://firestore.googleapis.com/v1/projects/iqravocab-c3e63/databases/(default)/documents/config/signup?key=AIzaSyDNgKIh4CYkbCMbbvsyhb0aCPG4fsSAixs';
const on=()=>{try{return localStorage.getItem('iq.wordon')!=='0';}catch(e){return true;}};
const show=()=>document.querySelectorAll('[data-iqword]').forEach(b=>{b.style.display=on()?'':'none';});
const set=v=>{try{localStorage.setItem('iq.wordon',v?'1':'0');}catch(e){}show();};
const check=()=>fetch(URL_,{cache:'no-store'}).then(r=>{if(r.status===404)return set(true);if(!r.ok)return;return r.json().then(j=>set(!(j.fields&&j.fields.word&&j.fields.word.booleanValue===false)));}).catch(()=>{}).then(on);
window.IQDOCX={build:o=>on()?build(o):Promise.reject(new Error('Word download is off')),on,set,check};
check();document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});setInterval(()=>{if(!document.hidden)check();},300000);
})();
