
/* =====================================================================
   IQ-LOOK · "Change look": how a word card is presented in Quick revision, the sidebar Library and
   the Miscellaneous lesson list. Pure presentation: every card keeps its own buttons, toggles, text and
   height. The default look ("Classic") adds no CSS at all. The choice is kept on this device only.
   ===================================================================== */
(function(){'use strict';
if(window.__IQLOOK)return;window.__IQLOOK=1;
var KEY='iq.look.v1';
var F={
 cin:'"Cinzel","Trajan Pro","Times New Roman",serif',
 lb:'"Libre Baskerville",Baskerville,Georgia,serif',
 cg:'"Cormorant Garamond","EB Garamond",Georgia,serif',
 pf:'"Playfair Display",Georgia,serif',
 sn:'"Inter","Instrument Sans",system-ui,-apple-system,"Segoe UI",sans-serif',
 mo:'"IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace',
 se:'"Special Elite","Courier New",Courier,monospace'};
var FONT_URL='https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Libre+Baskerville:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Playfair+Display:wght@700;900&family=Inter:wght@400;500;600;700;800&family=Special+Elite&family=IBM+Plex+Mono:wght@400;500;600&display=swap';
var DOT='content:"\\2022\\00a0"';
/* small meta strings (pronunciation, part of speech) reused by several looks */
var PLAIN_T='background:none;padding:0;border-radius:0;text-transform:none;letter-spacing:0;';
var LOOKS=[
 {id:'classic',name:'Classic',ds:'The card as it is now'},
 {id:'acq',name:'Acquisition',ds:'Numbered, engraved capitals'},
 {id:'deb',name:'Debate',ds:'Bookish serif, typewriter example'},
 {id:'zep',name:'Zephyr',ds:'Soft garden-green, light serif'},
 {id:'mkt',name:'Market',ds:'Bold headline, green accent'},
 {id:'mkr',name:'Market Red',ds:'Same, with a red accent'},
 {id:'idx',name:'Index',ds:'Big red number, clean sans'}];
/* ---- per-look rules. q: word cards (.qc). m: Miscellaneous lesson cards (.mi-lc). key = selector tail ---- */
var T={
 acq:{
  v:'--lk-acc:var(--ink);--lk-bar:var(--ink);--lk-barw:4px;--lk-rad:6px;--lk-bg:var(--surface);--lk-bd:1px solid var(--line);',
  q:{
   '::before':'content:"ACQUISITION NO. " counter(iqln,decimal-leading-zero);order:0;flex:1 1 auto;align-self:center;font:600 .58rem/1 '+F.sn+';letter-spacing:.2em;color:var(--ink-3)',
   ' :is(.rd,.fq,.bm)':'order:0;margin-left:0',
   ' .w':'order:1;flex:0 0 100%;font:700 1.38rem/1.05 '+F.cin+';letter-spacing:.03em;text-transform:uppercase;color:var(--ink)',
   ' .p':'font:400 .78rem/1.3 '+F.mo+';color:var(--ink-3);opacity:1',
   ' .t':PLAIN_T+'font:400 .78rem/1.3 '+F.mo+';color:var(--ink-3)',
   ' .t::before':DOT,
   ' .d':'font:400 .92rem/1.45 '+F.sn+';color:var(--ink-2)',
   ' .d b':'font-weight:600;color:var(--ink)',
   ' .x':'font:italic 400 .84rem/1.5 '+F.sn+';color:var(--ink-3);opacity:1',
   ' .x b':'font-style:italic;font-weight:600;background:none;padding:0;color:var(--ink-2)',
   ' .c':'font:400 .78rem/1.4 '+F.sn+';color:var(--ink-3);opacity:1'},
  m:{
   '':'border-radius:6px',
   ' .mi-title':'display:flex;flex-direction:column-reverse;align-items:flex-start;gap:4px',
   ' .mi-no':'font:600 .58rem/1 '+F.sn+';letter-spacing:.2em;text-transform:uppercase;color:var(--ink-3)',
   ' .lw':'font-family:'+F.cin+';font-weight:700;font-size:calc(1.4rem*var(--mz,1));line-height:1.1;letter-spacing:.03em;text-transform:uppercase;color:var(--ink)',
   ' .lm':'font-family:'+F.sn+';font-size:calc(.96rem*var(--mz,1));line-height:1.55;color:var(--ink-2)',
   ' .lx':'font-family:'+F.sn+';font-style:italic;color:var(--ink-3);background:none;border-radius:0;border-left-color:var(--ink)'}},
 deb:{
  v:'--lk-acc:var(--ink);--lk-bar:var(--ink);--lk-barw:7px;--lk-rad:3px;--lk-bg:var(--surface);--lk-bd:1px solid var(--line);',
  q:{
   ' .w':'order:1;flex:0 1 auto;font:700 1.45rem/1.05 '+F.lb+';text-transform:lowercase;letter-spacing:0;color:var(--ink)',
   ' .p':'font:400 .76rem/1.2 '+F.mo+';color:var(--ink-3);opacity:1',
   ' .t':PLAIN_T+'font:400 .76rem/1.2 '+F.mo+';color:var(--ink-3)',
   ' .t::before':DOT,
   ' .d':'font:400 .96rem/1.55 '+F.lb+';color:var(--ink)',
   ' .d b':'font-weight:700',
   ' .x':'position:relative;padding:21px 12px 7px;border-radius:8px;background:color-mix(in srgb,var(--ink) 6%,var(--surface));font:400 .84rem/1.6 '+F.se+';color:var(--ink);opacity:1',
   ' .x::before':'content:"EXAMPLE";position:absolute;top:7px;left:12px;font:400 .64rem/1 '+F.se+';letter-spacing:.16em;color:var(--ink-3)',
   ' .x b':'background:none;padding:0;font-style:normal;font-weight:400;text-decoration:underline;text-underline-offset:3px',
   ' .c':'font:400 .78rem/1.4 '+F.lb+';color:var(--ink-3);opacity:1'},
  m:{
   '':'border-radius:3px',
   ' .lw':'font-family:'+F.lb+';font-weight:700;font-size:calc(1.4rem*var(--mz,1));line-height:1.15;text-transform:lowercase;letter-spacing:0;color:var(--ink)',
   ' .lm':'font-family:'+F.lb+';font-size:calc(.95rem*var(--mz,1));line-height:1.6;color:var(--ink)',
   ' .lx':'position:relative;padding:8px 12px;border-radius:8px;border-left:0;background:color-mix(in srgb,var(--ink) 6%,var(--surface));font-family:'+F.se+';font-size:calc(.86rem*var(--mz,1));line-height:1.6;color:var(--ink)'}},
 zep:{
  v:'--lk-acc:color-mix(in srgb,#4b5d41 80%,var(--ink));--lk-bar:color-mix(in srgb,#4b5d41 85%,var(--ink));--lk-barw:6px;--lk-rad:14px;--lk-bg:color-mix(in srgb,#4b5d41 5%,var(--surface));--lk-bd:2px solid color-mix(in srgb,#4b5d41 28%,var(--line));',
  q:{
   ' .w':'order:1;flex:0 1 auto;font:600 1.7rem/1.0 '+F.cg+';text-transform:lowercase;letter-spacing:0;color:var(--ink)',
   ' .p':'font:700 .72rem/1.2 '+F.mo+';color:var(--ink-3);opacity:1',
   ' .t':PLAIN_T+'font:700 .72rem/1.2 '+F.mo+';color:var(--ink-3)',
   ' .t::before':DOT,
   ' .d':'font:500 1.14rem/1.4 '+F.cg+';color:var(--ink)',
   ' .d b':'font-weight:700',
   ' .x':'font:italic 500 1.06rem/1.45 '+F.cg+';color:var(--ink-2);opacity:1',
   ' .x b':'font-style:italic;font-weight:700;background:none;padding:0;color:var(--ink)',
   ' .c':'font:500 .95rem/1.4 '+F.cg+';color:var(--ink-3);opacity:1'},
  m:{
   '':'border-radius:14px',
   ' .lw':'font-family:'+F.cg+';font-weight:600;font-size:calc(1.7rem*var(--mz,1));line-height:1.05;text-transform:lowercase;letter-spacing:0;color:var(--ink)',
   ' .lm':'font-family:'+F.cg+';font-weight:500;font-size:calc(1.14rem*var(--mz,1));line-height:1.45;color:var(--ink)',
   ' .lx':'font-family:'+F.cg+';font-style:italic;font-weight:500;font-size:calc(1.06rem*var(--mz,1));line-height:1.45;background:none;border-radius:0;border-left-color:color-mix(in srgb,#4b5d41 55%,var(--line))'}}};
/* Market (green) and Market Red share one design, only the accent differs */
function mkt(acc){return{
  v:'--lk-acc:color-mix(in srgb,'+acc+' 82%,var(--ink));--lk-bar:color-mix(in srgb,'+acc+' 32%,var(--line));--lk-barw:2px;--lk-rad:8px;--lk-bg:color-mix(in srgb,#f1dccb 24%,var(--surface));--lk-bd:1px solid color-mix(in srgb,'+acc+' 14%,var(--line));',
  q:{
   ' .w':'order:1;flex:0 1 auto;font:900 1.55rem/1.04 '+F.pf+';text-transform:lowercase;letter-spacing:-.01em;color:var(--ink)',
   ' .p':'font:600 .76rem/1.2 '+F.mo+';color:var(--lk-acc);opacity:1',
   ' .t':PLAIN_T+'font:600 .76rem/1.2 '+F.mo+';color:var(--lk-acc)',
   ' .t::before':DOT,
   ' .d':'font:400 .92rem/1.45 '+F.sn+';color:var(--ink-2)',
   ' .d b':'font-weight:600;color:var(--ink)',
   ' .x':'position:relative;padding:21px 12px 7px 16px;border-radius:0;border-left:4px solid var(--lk-acc);background:color-mix(in srgb,var(--ink) 5%,var(--surface));font:400 .88rem/1.55 '+F.sn+';color:var(--ink);opacity:1',
   ' .x::before':'content:"IN CONTEXT";position:absolute;top:7px;left:16px;font:700 .6rem/1 '+F.sn+';letter-spacing:.14em;color:var(--lk-acc)',
   ' .x b':'background:none;padding:0;font-style:normal;font-weight:700',
   ' .c':'font:400 .8rem/1.4 '+F.sn+';color:var(--ink-3);opacity:1'},
  m:{
   '':'border-radius:8px',
   ' .lw':'font-family:'+F.pf+';font-weight:900;font-size:calc(1.4rem*var(--mz,1));line-height:1.1;text-transform:lowercase;letter-spacing:-.01em;color:var(--ink)',
   ' .lm':'font-family:'+F.sn+';font-size:calc(.96rem*var(--mz,1));line-height:1.55;color:var(--ink-2)',
   ' .lx':'font-family:'+F.sn+';font-size:calc(.9rem*var(--mz,1));line-height:1.55;color:var(--ink);background:color-mix(in srgb,var(--ink) 5%,var(--surface));border-radius:0;border-left:4px solid var(--lk-acc)'}};}
T.mkt=mkt('#0b7a5b');T.mkr=mkt('#c0262d');
T.idx={
  v:'--lk-acc:#d92626;--lk-bar:var(--line);--lk-barw:1px;--lk-rad:10px;--lk-bg:var(--surface);--lk-bd:1px solid var(--line);',
  q:{
   ' .w':'order:1;flex:0 1 auto;display:inline-flex;align-items:baseline;gap:.4em;font:800 1.4rem/1.05 '+F.sn+';text-transform:lowercase;letter-spacing:-.02em;color:var(--ink)',
   ' .w::before':'content:counter(iqln,decimal-leading-zero);color:#d92626;font:800 1.4rem/1 '+F.sn+';letter-spacing:-.04em',
   ' .t':PLAIN_T+'order:2;font:500 .7rem/1.2 '+F.mo+';text-transform:uppercase;letter-spacing:.04em;color:var(--ink-3)',
   ' .p':'order:3;font:400 .78rem/1.2 '+F.mo+';color:var(--ink-3);opacity:1',
   ' .fq':'background:var(--ink);color:var(--surface);border:0;border-radius:0;opacity:1;font:700 .64rem/1 '+F.sn+';padding:5px 7px',
   ' .d':'font:400 .96rem/1.5 '+F.sn+';color:var(--ink)',
   ' .d b':'font-weight:700',
   ' .x':'padding:1px 0 1px 12px;border-left:4px solid #d92626;font:italic 400 .88rem/1.5 '+F.sn+';color:var(--ink-2);opacity:1',
   ' .x b':'background:none;padding:0;font-weight:700;font-style:italic;color:var(--ink-2)',
   ' .c':'flex:0 0 auto;max-width:100%;padding:4px 8px;border-radius:4px;background:var(--surface-2);font:700 .7rem/1.3 '+F.sn+';color:var(--ink);opacity:1'},
  m:{
   '':'border-radius:10px',
   ' .lw':'font-family:'+F.sn+';font-weight:800;font-size:calc(1.4rem*var(--mz,1));line-height:1.1;text-transform:lowercase;letter-spacing:-.02em;color:var(--ink)',
   ' .lw::before':'content:counter(iqln,decimal-leading-zero);color:#d92626;margin-right:.4em;letter-spacing:-.04em',
   ' .lm':'font-family:'+F.sn+';font-size:calc(.96rem*var(--mz,1));line-height:1.55;color:var(--ink)',
   ' .lx':'font-family:'+F.sn+';font-style:italic;font-size:calc(.9rem*var(--mz,1));line-height:1.55;color:var(--ink-2);background:none;border-radius:0;border-left:4px solid #d92626'}};
/* ---- CSS builder ---- */
function rules(sel,o){var s='';for(var k in o)s+=sel+k+'{'+o[k]+'}';return s;}
function qBase(Q){return [
 Q+'{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:8px;row-gap:2px;counter-increment:iqln;padding:7px 12px 7px 14px;border:var(--lk-bd);border-left:var(--lk-barw) solid var(--lk-bar);border-radius:var(--lk-rad);background:var(--lk-bg);box-shadow:none;color:var(--ink)}',
 Q+'.done{background:color-mix(in srgb,#22c55e 11%,var(--lk-bg));border-left-color:#4cb782}',
 Q+'.on{border-left-color:var(--bad,#dc2626)}',
 Q+' .r1{display:contents}',
 Q+' .w{order:1;flex:0 1 auto;min-width:0;overflow-wrap:anywhere;margin:0}',
 Q+' .t{order:3;flex:none}',
 Q+' .p{order:2;flex:0 1 auto;font-style:normal}',
 Q+' .fq{order:4;margin-left:auto;align-self:center;flex:none}',
 Q+' .bm{order:5;align-self:center;flex:none;color:var(--lk-acc)}',
 Q+' .rd{order:6;margin-left:auto;align-self:center;flex:none;accent-color:var(--lk-acc)}',
 Q+' :is(.d,.b,.x,.c,.ch){flex:0 0 100%;min-width:0;order:10}',
 Q+' .b{order:11}',Q+' .x{order:12}',Q+' .c{order:13}',Q+' .ch{order:14}',
 Q+' .ch button.on{background:color-mix(in srgb,var(--lk-acc) 12%,transparent);border-color:color-mix(in srgb,var(--lk-acc) 30%,transparent)}'].join('');}
function mBase(M){return [
 M+'{border:var(--lk-bd);border-left:var(--lk-barw) solid var(--lk-bar);background:var(--lk-bg);box-shadow:none;counter-increment:iqln}',
 M+'.ok{border-left-color:var(--good,#16a34a)}',
 M+' .mi-cr .mi-cp.on{background:color-mix(in srgb,var(--lk-acc) 12%,transparent);border-color:color-mix(in srgb,var(--lk-acc) 30%,transparent)}'].join('');}
function lookCSS(id,Q,M,V){var t=T[id];if(!t)return '';
 return V+'{'+t.v+'}'+qBase(Q)+rules(Q,t.q)+mBase(M)+rules(M,t.m);}
/* the Classic card, only needed inside the preview sheet (the live lists already have it) */
function classicPreview(P){var Q=P+' .qc';return [
 P+'{--lk-acc:#0f766e}',
 Q+'{position:relative;display:grid;gap:3px;padding:9px 12px 9px 14px;border-radius:14px;border:1px solid color-mix(in srgb,var(--iqa) 14%,var(--line,#0002));border-left:3px solid var(--iqs);background:var(--card,var(--surface,#fff));box-shadow:0 6px 18px -16px #0f3d38}',
 Q+' .r1{display:flex;align-items:center;gap:8px}',
 Q+' .rd{width:22px;height:22px;margin:0;flex:none;accent-color:#16a34a}',
 Q+' .w{font:700 1.3rem/1.1 Georgia,"Times New Roman",serif;letter-spacing:.01em;text-transform:capitalize}',
 Q+' .t{font:600 .66rem/1 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;padding:3px 6px;border-radius:6px;background:color-mix(in srgb,var(--iqa) 11%,transparent);color:var(--iqa)}',
 Q+' .fq{margin-left:auto;font:600 .68rem/1 system-ui,sans-serif;opacity:.7;padding:3px 7px;border-radius:999px;border:1px solid var(--line,#0002)}',
 Q+' .bm{border:0;background:none;font-size:1.2rem;padding:0 2px;line-height:1;color:var(--iqg)}',
 Q+' .p{font:italic .8rem/1.2 Georgia,"Times New Roman",serif;opacity:.7}',
 Q+' .d{font:400 1.04rem/1.45 "Times New Roman",Times,"Noto Serif Bengali","Noto Serif",serif;color:color-mix(in srgb,var(--ink,#111) 80%,transparent)}',
 Q+' .d b{font-weight:650;color:var(--ink,#111)}',
 Q+' .b{font:600 .95rem/1.6 "Noto Serif Bengali","Noto Serif",Kalpurush,"Hind Siliguri","Nirmala UI",serif}',
 Q+' .x{font:italic .93rem/1.5 "Times New Roman",Times,Georgia,serif;opacity:.92}',
 Q+' .x b{font-style:normal;font-weight:700;padding:0 3px;border-radius:4px;background:color-mix(in srgb,var(--iqg) 32%,transparent)}',
 Q+' .c{font-size:.82rem;opacity:.75}',
 Q+' .ch{display:flex;gap:6px;justify-content:flex-end}',
 Q+' .ch button{border:1px solid var(--line,#0002);background:none;border-radius:999px;padding:2px 9px;font-size:.68rem;opacity:.7}',
 Q+' .ch button.on{opacity:1;background:color-mix(in srgb,var(--iqa) 14%,transparent);border-color:transparent}'].join('');}
function allCSS(){var s='';
 s+='html[data-iqlook] :is(#iqq .ql,.wbc-body,.wbc-end,#misc-root .lcards){counter-reset:iqln}';
 LOOKS.forEach(function(l){if(l.id==='classic')return;
  s+=lookCSS(l.id,'html[data-iqlook="'+l.id+'"] :is(#iqq,.wbc-root,.wbc-end) .qc','html[data-iqlook="'+l.id+'"] #misc-root .mi-lc:not(.mi-lq)','html[data-iqlook="'+l.id+'"]');
  s+=lookCSS(l.id,'.iql-pv[data-lk="'+l.id+'"] .qc','.iql-pv[data-lk="'+l.id+'"] .mi-lc','.iql-pv[data-lk="'+l.id+'"]');});
 s+=classicPreview('.iql-pv[data-lk="classic"]');
 return s;}
function injectCSS(){if(document.getElementById('iql-css'))return;var st=document.createElement('style');st.id='iql-css';st.textContent=allCSS();document.head.appendChild(st);}
function fonts(){if(document.getElementById('iql-fonts'))return;try{var l=document.createElement('link');l.id='iql-fonts';l.rel='stylesheet';l.href=FONT_URL;document.head.appendChild(l);}catch(e){}}
/* ---- storage ---- */
function ldv(){try{var v=localStorage.getItem(KEY);return LOOKS.some(function(l){return l.id===v;})?v:'mkt';}catch(e){return 'mkt';}}
function svv(v){try{localStorage.setItem(KEY,v);}catch(e){}}
function apply(id){var h=document.documentElement;if(!id||id==='classic'){h.removeAttribute('data-iqlook');return;}h.setAttribute('data-iqlook',id);fonts();}
/* ---- the sheet ---- */
var SVG={
 pal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15.5" cy="7.5" r="1"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'};
var SW={
 classic:['background:var(--surface-2);color:var(--ink);border-left:3px solid #86bfae','font-family:Georgia,serif;font-weight:700','Transient','ADJ · not lasting'],
 acq:['background:var(--surface);color:var(--ink);border:1px solid var(--line);border-left:4px solid var(--ink)','font-family:'+F.cin+';text-transform:uppercase;letter-spacing:.03em','Sublime','ACQUISITION NO. 01'],
 deb:['background:var(--surface);color:var(--ink);border:1px solid var(--line);border-left:6px solid var(--ink)','font-family:'+F.lb,'cogent','/ˈkəʊ.dʒənt/ • adj.'],
 zep:['background:color-mix(in srgb,#4b5d41 7%,var(--surface));color:var(--ink);border:2px solid color-mix(in srgb,#4b5d41 28%,var(--line));border-left:5px solid #4b5d41','font-family:'+F.cg+';font-weight:600;font-size:1.3rem','zephyr','/ˈzef.ər/ • n.'],
 mkt:['background:color-mix(in srgb,#f1dccb 24%,var(--surface));color:var(--ink);border:1px solid var(--line)','font-family:'+F.pf+';font-weight:900','mitigate','IN CONTEXT · verb'],
 mkr:['background:color-mix(in srgb,#f1dccb 24%,var(--surface));color:var(--ink);border:1px solid var(--line);border-left:3px solid #c0262d','font-family:'+F.pf+';font-weight:900','exacerbate','IN CONTEXT · verb'],
 idx:['background:var(--surface);color:var(--ink);border:1px solid var(--line)','font-family:'+F.sn+';font-weight:800;letter-spacing:-.02em','<span style="color:#d92626">01</span> ephemeral','ADJ · C1 / GRE']};
var SAMPLE='<article class="qc open"><div class="r1"><input class="rd" type="checkbox" disabled aria-hidden="true"><span class="w">ephemeral</span><span class="t">adj</span><span class="fq">×12</span><button class="bm" type="button" tabindex="-1" aria-hidden="true">☆</button></div><div class="p">ih FEM er ul</div><div class="d"><b>lasting for a very short time</b>; short-lived</div><div class="b">ক্ষণস্থায়ী; অল্পকালস্থায়ী</div><div class="x">Fame in the algorithmic age is notoriously <b>ephemeral</b>, trending at dawn and forgotten by dusk.</div><div class="c">Closest words: FLEETING, EVANESCENT</div><div class="ch"><button type="button" class="on" tabindex="-1">Bangla</button><button type="button" class="on" tabindex="-1">Example</button><button type="button" class="on" tabindex="-1">Closest</button></div></article>';
var SHEET=null;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
function sourceCard(root){
 var sels=['.qc','.mi-lc:not(.mi-lq)'];
 for(var i=0;i<sels.length;i++){var list=root?root.querySelectorAll(sels[i]):[];for(var j=0;j<list.length;j++){if(list[j].offsetParent||list[j].getClientRects().length)return list[j];}}
 return null;}
function previewNode(root){
 var src=sourceCard(root),n;
 if(src){n=src.cloneNode(true);
  n.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id');});
  n.querySelectorAll('button,input,a').forEach(function(x){x.setAttribute('tabindex','-1');});
  n.classList.remove('cv','done','on','cvd','ok','mi-nr','lm-keep');
  if(n.classList.contains('qc')){n.classList.add('open');n.querySelectorAll('[hidden]').forEach(function(x){x.hidden=false;});
   var rd=n.querySelector('.rd');if(rd){rd.checked=false;rd.disabled=true;}}
  n.querySelectorAll('.mi-cv').forEach(function(x){x.style.filter='none';});
  n.querySelectorAll('.iq-pl-top,.gt').forEach(function(x){x.remove();});
  return n;}
 var d=el('div','',SAMPLE);return d.firstChild;}
function openSheet(root){
 if(SHEET)return;injectCSS();fonts();
 var saved=ldv(),pick=saved;
 var ov=el('div','iql-ov'),sh=el('div','iql-sheet');sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');sh.setAttribute('aria-label','Change look');
 var hd=el('div','iql-hd'),tt=el('div','','<h3>Change look</h3><p>Tap a style to preview it on a real card. Nothing changes until you press Use this look.</p>'),xb=el('button','iql-x',SVG.x);xb.type='button';xb.setAttribute('aria-label','Close');
 hd.append(tt,xb);
 var body=el('div','iql-body');
 var lab1=el('div','iql-lab','Live preview'),stage=el('div','iql-stage'),pv=el('div','iql-pv');pv.setAttribute('data-lk',pick);
 pv.appendChild(previewNode(root));stage.appendChild(pv);
 var lab2=el('div','iql-lab','Styles'),tiles=el('div','iql-tiles');tiles.setAttribute('role','radiogroup');tiles.setAttribute('aria-label','Card style');
 function sel(id){pick=id;pv.setAttribute('data-lk',id);[].forEach.call(tiles.children,function(b){b.setAttribute('aria-checked',String(b.dataset.id===id));});
  ok.textContent=id===saved?'Keep this look':'Use this look';}
 LOOKS.forEach(function(l){var s=SW[l.id];
  var b=el('button','iql-tile','<span class="sw" style="'+s[0]+'"><b style="'+s[1]+'">'+s[2]+'</b><i>'+s[3]+'</i></span><span class="nm">'+l.name+(l.id===saved?' · current':'')+'</span><span class="ds">'+l.ds+'</span><span class="ck">'+SVG.ok+'</span>');
  b.type='button';b.dataset.id=l.id;b.setAttribute('role','radio');b.setAttribute('aria-checked',String(l.id===pick));
  b.addEventListener('click',function(){sel(l.id);});tiles.appendChild(b);});
 body.append(lab1,stage,lab2,tiles);
 var ft=el('div','iql-ft'),no=el('button','iql-no','Cancel'),ok=el('button','iql-ok','Keep this look');no.type=ok.type='button';ft.append(no,ok);
 sh.append(el('div','iql-grab'),hd,body,ft);ov.appendChild(sh);document.body.appendChild(ov);
 requestAnimationFrame(function(){requestAnimationFrame(function(){ov.classList.add('in');});});
 var prev=document.activeElement;
 function close(){if(!SHEET)return;document.removeEventListener('keydown',kd,true);ov.classList.remove('in');SHEET=null;setTimeout(function(){ov.remove();},300);try{if(prev&&prev.focus)prev.focus({preventScroll:true});}catch(e){}}
 function kd(e){if(e.key==='Escape'){e.stopPropagation();close();}}
 document.addEventListener('keydown',kd,true);
 xb.addEventListener('click',close);no.addEventListener('click',close);
 ov.addEventListener('pointerdown',function(e){if(e.target===ov)close();});
 ok.addEventListener('click',function(){svv(pick);apply(pick);close();});
 SHEET={close:close,ov:ov,pick:function(id){sel(id);}};
 try{sh.tabIndex=-1;sh.style.outline='none';sh.focus({preventScroll:true});}catch(e){}
}
/* ---- the "Change look" button inside the three Settings panels ---- */
var TARGETS=['#iqq .qs','.v41-qs','#misc-root .tc-s'];
function mkBtn(){var b=el('button','iql-btn',SVG.pal+'<span>Change look</span>');b.type='button';
 b.addEventListener('click',function(e){e.stopPropagation();var root=b.closest('#iqq,.wbc-root,#misc-root');openSheet(root);});return b;}
var raf=0;
function scan(){raf=0;try{TARGETS.forEach(function(sel){document.querySelectorAll(sel).forEach(function(p){if(p.querySelector(':scope>.iql-btn'))return;p.appendChild(mkBtn());});});}catch(e){}}
function boot(){injectCSS();apply(ldv());
 new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(scan);}).observe(document.body,{childList:true,subtree:true});scan();}
window.IQLOOK={open:function(root){openSheet(root||document.body);},set:function(id){if(LOOKS.some(function(l){return l.id===id;})){svv(id);apply(id);}},get:ldv,looks:LOOKS.map(function(l){return l.id;})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
