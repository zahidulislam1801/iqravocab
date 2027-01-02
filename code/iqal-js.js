
/* =====================================================================
   IQAL · ANIMATION LAB (additive)
   Installs the LexiMotion staggered-animation engine into the app.
   - Sidebar: new "Animation" section with an "Animation Lab" row.
   - Lab: choose a page, a style (30 presets), the page's elements and the fine tuning.
   - Runtime: when a page is shown, its chosen elements animate in one after another.
   Nothing is animated until you pick a style for a page; the app reads only through
   window.__IQAPP and the DOM, and the settings live in their own storage key (iqal.v1).
   ===================================================================== */
(function(){'use strict';
if(window.IQAL)return;
/* ===== CONFIG: the only integration points with the host app (adapt here when injecting into another version) ===== */
const CFG={
  appRoot:'#app',                         /* element whose children are replaced each time a page is shown */
  pageMain:'#app > main',                 /* the page body inside it */
  menuBody:'.mdrawer .mpanel .mbody',     /* the sidebar's scrolling body (created when the sidebar first opens) */
  menuAnchor:/appearance/i,               /* the Animation Lab row is added to the group under the section with this title */
  menuClose:()=>{try{CFG.api().menuSet(false);}catch(e){}},   /* closes the sidebar */
  api:()=>window.__IQAPP,                 /* read-only hook: .S (state with .screen) and .FOLDERS[n].words (optional demo words) */
  screenOf:S=>S.screen,                   /* id of the page being shown */
  /* a page counts as "new" (and animates) only when this text changes; add the field that moves between steps of one page */
  signature:S=>{const k=[S.screen,S.folder,S.set,S.bw,S.bd,S.bst];
    try{if(S.screen==='practice'&&S.prac)k.push(S.prac.view==null?S.prac.pos:S.prac.view,S.prac.kind);
      else if(S.screen==='study'&&S.study)k.push(S.study.idx);
      else if(S.screen==='quiz'&&S.quiz)k.push(S.quiz.n);
      else if(S.screen==='exam'){const p=document.querySelector('#app .exhead .pill');k.push(p?p.textContent:'');}}catch(e){}
    return k.join('|');}
};
/* ===== END CONFIG ===== */
const KEY='iqal.v1',CAP=18;
/* ---- the 30 presets, copied unchanged from LexiMotion Studio ---- */
const PRESETS=[
            // Smooth & Elegant Category
            {
                id: 'gentle-up',
                name: '1. Gentle Cascade Up',
                category: 'smooth',
                icon: 'arrow-up',
                stagger: 80,
                duration: 500,
                distance: 20,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: translateY(${d}px); }
                    100% { opacity: 1; transform: translateY(0); }
                `
            },
            {
                id: 'slide-left',
                name: '2. Horizontal Slide Left',
                category: 'smooth',
                icon: 'arrow-left',
                stagger: 70,
                duration: 450,
                distance: 35,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: translateX(-${d}px); }
                    100% { opacity: 1; transform: translateX(0); }
                `
            },
            {
                id: 'ripple-blur',
                name: '3. Ripple Blur Unfold',
                category: 'smooth',
                icon: 'droplets',
                stagger: 110,
                duration: 700,
                distance: 15,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; filter: blur(10px); transform: translateY(${d}px) scale(0.96); }
                    100% { opacity: 1; filter: blur(0px); transform: translateY(0) scale(1); }
                `
            },
            {
                id: 'curtain-down',
                name: '4. Curtain Stagger Down',
                category: 'smooth',
                icon: 'arrow-down',
                stagger: 85,
                duration: 500,
                distance: 30,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: translateY(-${d}px); }
                    100% { opacity: 1; transform: translateY(0); }
                `
            },

            // Playful & Elastic Category
            {
                id: 'elastic-bounce',
                name: '5. Springy Elastic',
                category: 'playful',
                icon: 'activity',
                stagger: 90,
                duration: 650,
                distance: 25,
                easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: scale(0.82) translateY(${d}px); }
                    70% { transform: scale(1.03) translateY(-2px); }
                    100% { opacity: 1; transform: scale(1) translateY(0); }
                `
            },
            {
                id: 'diagonal-wave',
                name: '6. Diagonal Wave Shift',
                category: 'playful',
                icon: 'move-up-right',
                stagger: 75,
                duration: 550,
                distance: 30,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: translate(-${d}px, ${d}px); }
                    100% { opacity: 1; transform: translate(0, 0); }
                `
            },
            {
                id: 'zoom-pop',
                name: '7. Zoom Pop Accent',
                category: 'playful',
                icon: 'maximize-2',
                stagger: 60,
                duration: 400,
                distance: 15,
                easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: scale(0.65); }
                    80% { transform: scale(1.05); }
                    100% { opacity: 1; transform: scale(1); }
                `
            },
            {
                id: 'squeeze-expand',
                name: '8. Squeeze & Expand',
                category: 'playful',
                icon: 'minimize-2',
                stagger: 70,
                duration: 500,
                distance: 25,
                easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: scaleX(0.4) scaleY(1.3) translateY(${d}px); }
                    70% { transform: scaleX(1.05) scaleY(0.95); }
                    100% { opacity: 1; transform: scaleX(1) scaleY(1) translateY(0); }
                `
            },
            {
                id: 'pendulum-swing',
                name: '9. Pendulum Swing Drop',
                category: 'playful',
                icon: 'anchor',
                stagger: 100,
                duration: 750,
                distance: 20,
                easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform-origin: top center; transform: rotate(-15deg) translateY(-${d}px); }
                    60% { transform: rotate(5deg); }
                    100% { opacity: 1; transform-origin: top center; transform: rotate(0deg) translateY(0); }
                `
            },
            {
                id: 'buoyant-bubble',
                name: '10. Floating Bubble Rise',
                category: 'playful',
                icon: 'circle-dot',
                stagger: 85,
                duration: 800,
                distance: 35,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: translateY(${d * 1.5}px) scale(0.85); }
                    75% { transform: translateY(-4px) scale(1.02); }
                    100% { opacity: 1; transform: translateY(0) scale(1); }
                `
            },

            // 3D & Spatial Category
            {
                id: 'flip-3d',
                name: '11. Flip-In 3D Perspective',
                category: 'spatial',
                icon: 'layers',
                stagger: 100,
                duration: 600,
                distance: 30,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: perspective(600px) rotateX(-35deg) translateY(${d}px); }
                    100% { opacity: 1; transform: perspective(600px) rotateX(0deg) translateY(0); }
                `
            },
            {
                id: 'vortex-spin',
                name: '12. Vortex Spin-Fade',
                category: 'spatial',
                icon: 'rotate-cw',
                stagger: 85,
                duration: 650,
                distance: 20,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: perspective(800px) rotate3d(1, 1, 0, 45deg) scale(0.7) translateY(${d}px); }
                    100% { opacity: 1; transform: perspective(800px) rotate3d(0, 0, 0, 0deg) scale(1) translateY(0); }
                `
            },
            {
                id: 'origami-unfold',
                name: '13. Origami Unfold',
                category: 'spatial',
                icon: 'file-text',
                stagger: 95,
                duration: 700,
                distance: 30,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform-origin: top center; transform: perspective(1000px) rotateX(-90deg) translateY(-${d}px); }
                    100% { opacity: 1; transform-origin: top center; transform: perspective(1000px) rotateX(0deg) translateY(0); }
                `
            },
            {
                id: 'split-perspective',
                name: '14. Split-Perspective Slide',
                category: 'spatial',
                icon: 'split',
                stagger: 80,
                duration: 550,
                distance: 40,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: perspective(800px) rotateY(25deg) translateX(${d}px); }
                    100% { opacity: 1; transform: perspective(800px) rotateY(0deg) translateX(0); }
                `
            },
            {
                id: 'neumorphic-pop',
                name: '15. Neumorphic Pop-Out',
                category: 'spatial',
                icon: 'box',
                stagger: 90,
                duration: 600,
                distance: 15,
                easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: scale(0.92) translateZ(-20px); filter: brightness(0.7); }
                    100% { opacity: 1; transform: scale(1) translateZ(0); filter: brightness(1); }
                `
            },

            // Dynamic VFX Category
            {
                id: 'soft-glow',
                name: '16. Soft Glow Reveal',
                category: 'vfx',
                icon: 'sun-medium',
                stagger: 120,
                duration: 750,
                distance: 10,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; filter: drop-shadow(0 0 15px rgba(34,197,94,0.6)); transform: translateY(${d}px); }
                    100% { opacity: 1; filter: drop-shadow(0 0 0px transparent); transform: translateY(0); }
                `
            },
            {
                id: 'kinetic-stamp',
                name: '17. Kinetic Stamp',
                category: 'vfx',
                icon: 'zap',
                stagger: 50,
                duration: 350,
                distance: 20,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: rotate(4deg) translateY(-${d}px) scale(1.08); }
                    100% { opacity: 1; transform: rotate(0deg) translateY(0) scale(1); }
                `
            },
            {
                id: 'glitch-snap',
                name: '18. Glitch Matrix Snap',
                category: 'vfx',
                icon: 'cpu',
                stagger: 40,
                duration: 300,
                distance: 10,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: translateX(-${d}px); filter: hue-rotate(90deg) contrast(150%); }
                    30% { opacity: 0.8; transform: translateX(${d/2}px); }
                    60% { transform: translateX(-2px); }
                    100% { opacity: 1; transform: translateX(0); filter: hue-rotate(0deg) contrast(100%); }
                `
            },
            {
                id: 'shutter-iris',
                name: '19. Shutter Iris Expand',
                category: 'vfx',
                icon: 'disc',
                stagger: 75,
                duration: 500,
                distance: 10,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; clip-path: circle(0% at 50% 50%); transform: scale(0.9) translateY(${d}px); }
                    100% { opacity: 1; clip-path: circle(150% at 50% 50%); transform: scale(1) translateY(0); }
                `
            },
            {
                id: 'underline-wipe',
                name: '20. Underline Wipe Rise',
                category: 'vfx',
                icon: 'sparkle',
                stagger: 90,
                duration: 550,
                distance: 15,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; clip-path: inset(100% 0 0 0); transform: translateY(${d}px); }
                    100% { opacity: 1; clip-path: inset(0 0 0 0); transform: translateY(0); }
                `
            },

            // BRAND NEW PRESETS 21 to 30

            // 21. Spiral Helix Unroll
            {
                id: 'spiral-helix',
                name: '21. Spiral Helix Unroll',
                category: 'spatial',
                icon: 'orbit',
                stagger: 80,
                duration: 650,
                distance: 25,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: perspective(800px) rotateY(-180deg) rotateZ(15deg) scale(0.7) translateY(${d}px); }
                    100% { opacity: 1; transform: perspective(800px) rotateY(0deg) rotateZ(0deg) scale(1) translateY(0); }
                `
            },

            // 22. Magnetic Snap-In
            {
                id: 'magnetic-snap',
                name: '22. Magnetic Snap-In',
                category: 'micro',
                icon: 'magnet',
                stagger: 45,
                duration: 350,
                distance: 30,
                easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: translateY(${d}px) scale(0.9); }
                    70% { transform: translateY(-3px) scale(1.02); }
                    100% { opacity: 1; transform: translateY(0) scale(1); }
                `
            },

            // 23. Starlight Pulse Fade
            {
                id: 'starlight-pulse',
                name: '23. Starlight Pulse Fade',
                category: 'vfx',
                icon: 'stars',
                stagger: 100,
                duration: 700,
                distance: 12,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; filter: brightness(2.5) contrast(150%) blur(4px); transform: scale(0.9) translateY(${d}px); }
                    50% { filter: brightness(1.8) contrast(120%) blur(1px); }
                    100% { opacity: 1; filter: brightness(1) contrast(100%) blur(0px); transform: scale(1) translateY(0); }
                `
            },

            // 24. Cascading Ribbon Slide
            {
                id: 'cascading-ribbon',
                name: '24. Cascading Ribbon Slide',
                category: 'editorial',
                icon: 'bookmark',
                stagger: 85,
                duration: 550,
                distance: 40,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: skewX(-12deg) translateX(-${d}px); }
                    100% { opacity: 1; transform: skewX(0deg) translateX(0); }
                `
            },

            // 25. Cyberpunk Neon Glitch Fade
            {
                id: 'cyberpunk-neon',
                name: '25. Cyberpunk Neon Glitch',
                category: 'vfx',
                icon: 'terminal',
                stagger: 50,
                duration: 400,
                distance: 15,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; filter: drop-shadow(-4px 0 8px #22c55e) drop-shadow(4px 0 8px #6366f1); transform: translateX(${d}px); }
                    40% { opacity: 0.7; transform: translateX(-4px); }
                    80% { transform: translateX(2px); }
                    100% { opacity: 1; filter: drop-shadow(0 0 0 transparent); transform: translateX(0); }
                `
            },

            // 26. Book Flip Page Turn
            {
                id: 'book-page-flip',
                name: '26. Book Flip Page Turn',
                category: 'editorial',
                icon: 'book-open',
                stagger: 95,
                duration: 650,
                distance: 20,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform-origin: left center; transform: perspective(1000px) rotateY(-80deg) translateY(${d}px); }
                    100% { opacity: 1; transform-origin: left center; transform: perspective(1000px) rotateY(0deg) translateY(0); }
                `
            },

            // 27. Kinetic Typography Rise
            {
                id: 'kinetic-typo-rise',
                name: '27. Kinetic Typo Rise',
                category: 'editorial',
                icon: 'type',
                stagger: 70,
                duration: 480,
                distance: 30,
                easing: 'cubic-bezier(0.87, 0, 0.13, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; clip-path: polygon(0 100%, 100% 100%, 100% 100%, 0 100%); transform: translateY(${d}px); }
                    100% { opacity: 1; clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); transform: translateY(0); }
                `
            },

            // 28. Glassmorphism Dissolve
            {
                id: 'glass-dissolve',
                name: '28. Glassmorphism Dissolve',
                category: 'smooth',
                icon: 'sun',
                stagger: 110,
                duration: 750,
                distance: 15,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; backdrop-filter: blur(25px); transform: scale(0.94) translateY(${d}px); }
                    100% { opacity: 1; backdrop-filter: blur(12px); transform: scale(1) translateY(0); }
                `
            },

            // 29. Gravity Drop Bounce
            {
                id: 'gravity-drop',
                name: '29. Gravity Drop Bounce',
                category: 'playful',
                icon: 'arrow-down-left',
                stagger: 80,
                duration: 600,
                distance: 50,
                easing: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; transform: translateY(-${d}px); }
                    70% { transform: translateY(6px); }
                    100% { opacity: 1; transform: translateY(0); }
                `
            },

            // 30. Spotlight Beam Reveal
            {
                id: 'spotlight-beam',
                name: '30. Spotlight Beam Reveal',
                category: 'micro',
                icon: 'focus',
                stagger: 90,
                duration: 550,
                distance: 10,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                buildKeyframes: (d) => `
                    0% { opacity: 0; clip-path: ellipse(10% 10% at 50% 50%); transform: scale(0.95); }
                    100% { opacity: 1; clip-path: ellipse(150% 150% at 50% 50%); transform: scale(1); }
                `
            }
        ];
const CATS=[['all','All'],['smooth','Smooth'],['playful','Playful'],['spatial','3D'],['vfx','VFX'],['micro','Micro'],['editorial','Editorial']];
const EASES=[['cubic-bezier(0.16, 1, 0.3, 1)','Smooth decelerate (ease out)'],['cubic-bezier(0.34, 1.56, 0.64, 1)','Elastic overshoot (springy)'],['cubic-bezier(0.68, -0.55, 0.27, 1.55)','Bounce back'],['cubic-bezier(0.4, 0, 0.2, 1)','Material standard (ease in out)'],['cubic-bezier(0.87, 0, 0.13, 1)','Exponential swift'],['linear','Linear']];
const SPEEDS=[0.25,0.5,1,2];
const ICON={check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',say:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M20 17v4H6.5A2.5 2.5 0 0 1 4 18.5"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',redo:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',plus:'<path d="M12 5v14M5 12h14"/>',mix:'<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',right:'<path d="M5 12h14M12 5l7 7-7 7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',chev:'<path d="m6 9 6 6 6-6"/>'};
const ic=n=>'<span style="display:inline-flex"><svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+ICON[n]+'</svg></span>';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=(t,a,...k)=>{const e=document.createElement(t);if(a)for(const n in a){const v=a[n];if(v==null||v===false)continue;if(n==='html')e.innerHTML=v;else if(n.slice(0,2)==='on')e.addEventListener(n.slice(2),v);else e.setAttribute(n,v===true?'':v);}k.flat().forEach(c=>{if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c));});return e;};
const styleEl=id=>{let s=document.getElementById(id);if(!s){s=document.createElement('style');s.id=id;document.head.append(s);}return s;};

/* ---------------- storage ---------------- */
let ST=load();
/* default for every page: a fast, light entrance (Gentle Cascade Up). A page the user has saved in the Lab keeps its own settings. */
function fastDefaults(pg){['home','folder','set','study','flash','practice','summary','quizlist','settables','quiz','exam','examres','bweek','blesson','bflash','breview','brhub','bss','bws','gra','sc5','sc','rex'].forEach(id=>{if(!pg[id])pg[id]={p:'gentle-up',st:25,du:220,di:14,sp:1,ea:EASES[0][0],g:{}};});return pg;}
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&typeof o==='object')return{on:o.on!==false,pages:fastDefaults((o.pages&&typeof o.pages==='object')?o.pages:{})};}catch(e){}return{on:true,pages:fastDefaults({})};}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST));}catch(e){}}
const presetOf=id=>PRESETS.find(p=>p.id===id)||null;
function ensure(sid){if(!ST.pages[sid])ST.pages[sid]={p:null,st:80,du:500,di:25,sp:1,ea:EASES[0][0],g:{}};const c=ST.pages[sid];if(!c.g)c.g={};if(!c.sp)c.sp=1;return c;}
function usePreset(c,p){c.p=p.id;c.st=p.stagger;c.du=p.duration;c.di=p.distance;c.ea=p.easing;}
const activeCount=()=>Object.keys(ST.pages).filter(k=>ST.pages[k]&&ST.pages[k].p&&presetOf(ST.pages[k].p)).length;

/* ---------------- engine ---------------- */
const OTH={id:'_o',label:'Other sections',sel:null};
const isFx=el=>{try{const p=getComputedStyle(el).position;return p==='fixed'||p==='sticky';}catch(e){return false;}};
const gOn=(g,c)=>{const v=c.g&&c.g[g.id];return v===undefined?!g.off:!!v;};
/* returns the elements to animate (document order) and a count per element group */
function collect(main,def,c){
  const all=new Set(),want=[],counts={};
  def.groups.forEach(g=>{let l=[];try{l=[...main.querySelectorAll(g.sel)];}catch(e){}
    l=l.filter(e=>!e.hidden);l.forEach(e=>all.add(e));counts[g.id]=l.filter(e=>!isFx(e)).length;if(gOn(g,c))l.forEach(e=>want.push(e));});
  const oth=[...main.children].filter(e=>!e.hidden&&!all.has(e)&&![...all].some(a=>e.contains(a))&&!isFx(e));
  counts[OTH.id]=oth.length;if(gOn(OTH,c))oth.forEach(e=>want.push(e));
  const seen=new Set(),out=[];
  want.forEach(e=>{if(seen.has(e)||isFx(e))return;seen.add(e);out.push(e);});
  out.sort((a,b)=>a===b?0:(a.compareDocumentPosition(b)&4)?-1:1);
  return{els:out,counts};
}
const kfText=(name,c)=>'@keyframes '+name+'{'+presetOf(c.p).buildKeyframes(c.di)+'}';
/* stagger: element i starts i*interval after the first (the index stops growing after CAP so long lists stay quick) */
function stagger(els,c,name,cleanup){
  const sp=c.sp||1,stg=c.st/sp,dur=c.du/sp;let tot=0;
  els.forEach((el,i)=>{const d=Math.min(i,CAP)*stg;tot=Math.max(tot,d+dur);
    el.style.animation=name+' '+dur+'ms '+c.ea+' '+d+'ms both';el.style.willChange='transform,opacity,filter,clip-path';
    if(cleanup){const fin=e=>{if(e&&e.target!==el)return;el.removeEventListener('animationend',fin);if((el.style.animation||'').indexOf(name)>=0){el.style.animation='';el.style.willChange='';}};el.addEventListener('animationend',fin);}});
  if(cleanup)setTimeout(()=>els.forEach(el=>{if((el.style.animation||'').indexOf(name)>=0){el.style.animation='';el.style.willChange='';}}),tot+500);
  return tot;
}

/* ---------------- runtime: animate each page as it is shown ---------------- */
const RT={sig:null};
function runApp(){
  const A=CFG.api();if(!A||!A.S)return;
  const S=A.S,s=CFG.signature(S);if(s===RT.sig)return;RT.sig=s;   /* same page, re-drawn (an answer, a toggle): leave it alone */
  if(!ST.on||LAB.open)return;
  const sid=CFG.screenOf(S),c=ST.pages[sid],def=SCR[sid];
  if(!c||!c.p||!presetOf(c.p)||!def)return;
  const main=document.querySelector(CFG.pageMain);if(!main)return;
  const r=collect(main,def,c);if(!r.els.length)return;
  styleEl('iqal-kf-app').textContent=kfText('iqalApp',c);
  main.style.animation='none';       /* the page's own fade-in would double the effect */
  stagger(r.els,c,'iqalApp',true);
}
/* runtime for the full-screen folder screens: each time one of their pages is shown, its chosen elements animate in */
const MODS=[['gra-root','gra'],['sc5-root','sc5'],['sc-root','sc'],['rex-root','rex']],MSIG={};
function modSig(r){const m=r.querySelector(':scope > main'),cr=r.querySelector('.crumbs'),k=m&&m.querySelector('.word,.exword,.prompt,.rex-stem,h1,h2');return(cr?cr.textContent:'')+'|'+(k?k.textContent.slice(0,60):'');}
function runMod(r,sid){
  if(r.hidden){MSIG[sid]=null;return;}
  const s=modSig(r);if(s===MSIG[sid])return;MSIG[sid]=s;
  if(!ST.on||LAB.open)return;
  const c=ST.pages[sid],def=SCR[sid];if(!c||!c.p||!presetOf(c.p)||!def)return;
  const main=r.querySelector(':scope > main');if(!main)return;
  const o=collect(main,def,c);if(!o.els.length)return;
  styleEl('iqal-kf-app').textContent=kfText('iqalApp',c);
  main.style.animation='none';
  stagger(o.els,c,'iqalApp',true);
}
function startModRuntime(){MODS.forEach(([id,sid])=>{const r=document.getElementById(id);if(!r)return;new MutationObserver(()=>{try{runMod(r,sid);}catch(e){}}).observe(r,{childList:true});});}
function startRuntime(){
  const root=document.querySelector(CFG.appRoot);if(!root){setTimeout(startRuntime,120);return;}
  new MutationObserver(()=>{try{runApp();}catch(e){}}).observe(root,{childList:true});
  try{runApp();}catch(e){}
  try{startModRuntime();}catch(e){}
}

/* ---------------- demo pages built from the app's own classes and words ---------------- */
const hueOf=i=>Math.round((i*360/34+212)%360);
const POSN={n:'noun',v:'verb',adj:'adjective',adv:'adverb'};
const FALL=[{w:'ASSIDUOUS',p:'uh SIJ oo us',t:'adj',d:'hardworking; busy; quite diligent',b:'পরিশ্রমী; ব্যস্ত; বেশ অধ্যবসায়ী',x:[{s:[['t','Wendell was the only '],['h','assiduous'],['t',' student in the entire math class.']]}]},{w:'EPHEMERAL',p:'ih FEM er ul',t:'adj',d:'lasting a very short time',b:'ক্ষণস্থায়ী',x:[{s:[['t','Fame can be '],['h','ephemeral'],['t','.']]}]},{w:'LUCID',p:'LOO sid',t:'adj',d:'clear and easy to understand',b:'স্বচ্ছ; সহজবোধ্য',x:[{s:[['t','Her '],['h','lucid'],['t',' reply settled the matter.']]}]},{w:'CANDID',p:'KAN did',t:'adj',d:'frank and honest',b:'স্পষ্টবাদী',x:[{s:[['t','He gave a '],['h','candid'],['t',' answer.']]}]},{w:'METICULOUS',p:'muh TIK yuh lus',t:'adj',d:'very careful about details',b:'অতি সতর্ক',x:[{s:[['t','She is '],['h','meticulous'],['t',' about her notes.']]}]},{w:'PRUDENT',p:'PROO dunt',t:'adj',d:'careful and wise',b:'বিচক্ষণ',x:[{s:[['t','A '],['h','prudent'],['t',' saver plans ahead.']]}]}];
let DC=null;
function DT(){
  if(DC)return DC;let ws=[],names=[];
  try{const F=CFG.api().FOLDERS;ws=((F[0]&&F[0].words)||[]).filter(w=>w&&w.w&&w.d&&w.b&&w.x&&w.x.length&&w.x[0].s).slice(0,30);
    names=F.slice(0,6).map(f=>({n:f.name,c:(f.words&&f.words.length)||0}));}catch(e){}
  if(ws.length<6)ws=FALL;
  if(!names.length)names=[{n:'Word Smart 1',c:833},{n:'Word Smart 2',c:846},{n:"Barron's 1100",c:960},{n:"Barron's 333",c:333}];
  DC={ws,names};return DC;
}
let BDC=null;
function BDT(){
  if(BDC)return BDC;let wk=null;
  try{const a=JSON.parse(document.getElementById('bdata').textContent);wk=a[0];}catch(e){}
  if(!wk||!wk.days||!wk.days.length)wk={n:1,days:[1,2,3,4].map(i=>({t:'Lesson '+i,words:DT().ws.slice(i*5,i*5+5).map(w=>({w:w.w,p:w.p,d:w.d,b:w.b}))}))};
  BDC=wk;return wk;
}
const lc=w=>String(w.w).toLowerCase();
const firstB=b=>String(b||'').split(/[;,]/)[0].trim();
function sent(w,mode,k){const x=(w.x&&w.x[k||0])||w.x[0];return x.s.map(sg=>{if(sg[0]==='t')return esc(sg[1]);if(sg[0]==='h')return mode==='blank'?'<span class="slot"></span>':mode==='reveal'?'<span class="slot filled">'+esc(sg[1])+'</span>':'<mark>'+esc(sg[1])+'</mark>';return '<span class="gw">'+esc(sg[1])+'<span class="g">'+esc(sg[2])+'</span></span>';}).join('');}
const pips=n=>'<span class="pips">'+[1,2,3,4].map(i=>'<i'+(n>=i?' class="on"':'')+'></i>').join('')+'</span>';
const say=()=>'<button class="say" type="button">'+ic('say')+'Listen</button>';
const bar=(p,t)=>'<div class="pbar"><div class="meter"><i style="width:'+p+'%"></i></div><small>'+t+'</small></div>';
const title=(h,e)=>'<div class="sec-title" style="margin-top:20px"><h2>'+esc(h)+'</h2><span class="eyebrow">'+esc(e)+'</span></div>';
const pill=(c,t,i)=>'<span class="pill'+(c?' '+c:'')+'">'+(i?ic(i):'')+esc(t)+'</span>';
function ringSvg(size,n,done){const c=size/2,r=c-5;let a='';for(let i=0;i<n;i++){const a0=(i*360/n-90+2.2)*Math.PI/180,a1=((i+1)*360/n-90-2.2)*Math.PI/180;a+='<path class="seg b'+(i<done?4:0)+'" d="M'+(c+r*Math.cos(a0)).toFixed(2)+' '+(c+r*Math.sin(a0)).toFixed(2)+'A'+r+' '+r+' 0 0 1 '+(c+r*Math.cos(a1)).toFixed(2)+' '+(c+r*Math.sin(a1)).toFixed(2)+'"/>';}return '<span style="display:block;line-height:0"><svg viewBox="0 0 '+size+' '+size+'" width="'+size+'" height="'+size+'" aria-hidden="true">'+a+'</svg></span>';}
const donut='<div class="donut"><span><svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="58" fill="none" stroke="var(--surface-2)" stroke-width="14"/><circle cx="70" cy="70" r="58" fill="none" stroke="var(--brand)" stroke-width="14" stroke-linecap="round" stroke-dasharray="291 364" transform="rotate(-90 70 70)"/></svg></span><div class="c"><div>80%<small>4 of 5 first try</small></div></div></div>';
const M=(h)=>'<main class="wrap">'+h+'</main>';
function wcard(w,cls,extra){return '<article class="card wcard '+(cls||'lw')+'" style="--h:'+hueOf(w.w.length*3)+'"><span class="ghost">'+esc(lc(w)[0])+'</span>'+
 '<div class="head"><div class="stack" style="gap:8px"><div class="row">'+pill('brand',POSN[w.t]||w.t||'word')+pips(2)+'</div><div class="word">'+esc(lc(w))+'</div>'+(w.p?'<div class="pron">/ '+esc(w.p)+' /</div>':'')+'</div><div class="sayc">'+say()+'</div></div>'+
 '<div class="mean"><div><span class="lab">English meaning</span><div class="en">'+esc(w.d)+'</div></div><div><span class="lab" style="font-family:var(--f-ui)">Bangla meaning</span><div class="bnv">'+esc(w.b)+'</div></div></div>'+
 '<div class="exs">'+w.x.slice(0,2).map((x,i)=>'<div class="ex">'+sent(w,'mark',i)+'</div>').join('')+'</div>'+(extra||'')+'</article>';}
function flashHtml(w){return M(bar(8,'2 / 25')+'<div class="fc-stage"><div class="fc-card"><div class="card wcard fc-face fc-front" style="--h:'+hueOf(w.w.length*3)+'"><span class="ghost">'+esc(lc(w)[0])+'</span><div class="fc-mid">'+pill('brand',POSN[w.t]||'word')+'<div class="word">'+esc(lc(w))+'</div>'+(w.p?'<div class="pron">/ '+esc(w.p)+' /</div>':'')+'<div style="margin-top:10px">'+say()+'</div></div><div class="fc-hint">'+ic('redo')+'Tap the card to see the meaning</div></div></div></div><p class="fc-tip">Tap to flip · swipe or use the arrows</p><div class="fc-tools"><button class="btn" type="button">'+ic('mix')+'Shuffle</button><button class="btn" type="button">'+ic('redo')+'Restart</button></div>');}
const opts=(ws,k,bn)=>ws.map((o,i)=>'<div class="optw"><div class="optline"><button class="opt'+(k===i?' ok':'')+'" type="button"><span class="k">'+(i+1)+'</span><span><span class="ow">'+esc(lc(o))+'<small>'+esc(POSN[o.t]||o.t||'')+'</small></span>'+(bn?'<span class="ob">'+esc(firstB(o.b))+'</span>':'')+'</span></button></div></div>').join('');
const tiles=(rows)=>'<div class="qtiles">'+rows.map(r=>'<button class="qt" type="button"><b>'+esc(r[0])+'</b><span class="rng">'+esc(r[1])+'</span><div class="row">'+pill('',r[2])+(r[3]?pill('good',r[3]):'')+'</div></button>').join('')+'</div>';
function qtRows(n){const ws=DT().ws;return Array.from({length:n},(_,i)=>['Table '+(i+1),lc(ws[i%ws.length])+' to '+lc(ws[(i+7)%ws.length]),'9 words',i<2?'Best '+(8-i)+'/9':null]);}

/* ===== PAGES: one entry per page of the host app. id = the app's own page id; groups = the page's elements (CSS selectors relative to the page body, written with :scope >); demo = preview markup built from the app's own classes ===== */
const SCR={};
const G=(id,label,sel,off,opt)=>({id,label,sel,off:!!off,opt:!!opt});   /* off: starts switched off; opt: may legitimately be absent from the demo */
function def(id,t,s,groups,demo){SCR[id]={id,t,s,groups,demo};}
def('home','Home','Calendar strip, today card, verse strip and your book folders',[G('cal','Calendar & clock',':scope > .calwrap'),G('hero','Today card',':scope > .hero'),G('verse','Verse strip',':scope > .mktk'),G('title','Section title',':scope > .sec-title'),G('folders','Book folders',':scope > .folders > .folder')],()=>{
  const N=DT().names;
  return M('<div class="calwrap"><div class="iqra-ar notranslate" lang="ar" dir="rtl" translate="no">اقرأ باسم ربك الذي خلق</div><div class="calrow"><section class="card cal"><div class="cal-strip"><div class="cal-days">'+['Th 15','Fr 16','Sa 17','Su 18','Mo 19','Tu 20','We 21'].map((d,i)=>'<span class="cal-d'+(i===3?' cal-don cal-dnow':i>3?' cal-dfut':'')+'"><small>'+d.slice(0,2)+'</small><b>'+d.slice(3)+'</b></span>').join('')+'</div></div></section><div class="clkcol"></div></div></div>'+
  '<section class="hero hero-home"><div class="hero-copy"><span class="eyebrow">IQRA VOCAB · LEARN WITH PASSION</span></div><div class="card today"><div class="toprow"><div class="goal" style="width:84px;height:84px"><span><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="35" fill="none" stroke="var(--surface-2)" stroke-width="9"/><circle cx="42" cy="42" r="35" fill="none" stroke="var(--brand)" stroke-width="9" stroke-linecap="round" stroke-dasharray="70 219.9"/></svg></span><div class="c"><div>8<small>of 25</small></div></div></div><div class="stack" style="gap:8px;min-width:0"><div style="font:700 1.25rem/1.2 var(--f-display)">17 words to go</div><div class="chiprow">'+pill('amber','1 day','flame')+pill('brand','Level 1','bolt')+'</div></div></div><div class="due"><div><b>6</b><span> due · '+esc(N[0].n)+'</span></div><button class="btn primary" type="button">Start review</button></div></div></section>'+
  '<div class="mktk" style="--h:341"><div class="mktl en"><span style="font-size:10.5px">Whoever fears Allah, He will make ease for him in his affairs.</span></div></div>'+
  '<div class="sec-title hsec"><h2>Your vocabulary books</h2><span class="eyebrow fhint">tap a folder to open it</span></div><div class="folders">'+N.map((f,i)=>'<button class="folder'+(i<2?' fixed':'')+'" type="button" style="--h:'+hueOf(i*5+2)+'"><span class="fgh" aria-hidden="true" lang="ar">إقرأ</span><span class="fring"><span><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill="none" stroke="var(--surface-2)" stroke-width="7"/></svg></span><span class="fpct">'+(i?0:12)+'%</span></span><span class="fname">'+esc(f.n)+'</span><span class="fsub">'+(f.c||960)+' words</span></button>').join('')+'</div>');});
def('folder','Folder (sets)','One book: progress card and its sets of 25 words',[G('hero','Progress card',':scope > .hero'),G('title','Section title',':scope > .sec-title'),G('sets','Set tiles',':scope > .sets > .tile')],()=>{
  const N=DT().names[0];
  return M('<section class="hero hero-folder"><div class="card today fcard"><div class="stack" style="gap:10px"><span class="eyebrow">'+esc(N.n)+'</span><div class="fbig"><b>12%</b><span>learning progress</span></div><div class="meter"><i style="width:12%"></i></div><div class="fcap">99 of '+(N.c||833)+' words secure</div></div><button class="linkbtn" type="button">Continue Set 4 →</button><div class="stats"><div><b>99</b><span>secure words</span></div><div><b>140</b><span>words started</span></div><div><b>34</b><span>sets of 25</span></div></div></div></section>'+
  title('Sets','tap a set to open it')+'<div class="sets">'+Array.from({length:8},(_,i)=>'<button class="tile" type="button" style="--h:'+hueOf(i)+'"><span class="ringbox">'+ringSvg(76,25,Math.max(0,25-i*4))+'<span class="num">'+(i+1)+'</span></span><span class="meta"><b>Set '+(i+1)+'</b><span>25 words · '+Math.max(0,100-i*16)+'%</span></span></button>').join('')+'</div>');});
def('set','Set hub','The four steps of a set and the chips of its words',[G('head','Set header',':scope > .hub-head'),G('steps','Step cards',':scope > .steps > .step'),G('title','Section title',':scope > .sec-title'),G('chips','Word chips',':scope > .chips > .chip'),G('how','How it works',':scope > .how')],()=>{
  const ws=DT().ws.slice(0,12),st=[['1','Study the cards','English and Bangla meaning, examples and usage notes.','Start studying'],['2','Fill the gaps','GRE-style sentences with five choices.','Practice all 25'],['3','Closest meaning','Pick the meaning closest to the word.','Practice all 25'],['4','Match the tables','Tables made only from the words of this set.','Choose a table']];
  return M('<section class="hub-head" style="--h:'+hueOf(0)+'"><span class="ringbox">'+ringSvg(112,25,12)+'<span class="num">1</span></span><div class="stack" style="gap:10px"><span class="eyebrow">Words 1 to 25</span><div class="pdfh"><h1>Set 1</h1></div><div class="row">'+pill('brand','48% secure')+pill('','25 of 25 started')+'</div></div></section>'+
  '<section class="steps four">'+st.map((s,i)=>'<article class="card step'+(i===2?' hl':'')+'"><span class="n">'+s[0]+'</span><h3>'+s[1]+'</h3><p>'+s[2]+'</p><div class="actions"><button class="btn primary" type="button">'+s[3]+'</button></div></article>').join('')+'</section>'+
  title('Words in this set','tap a word to open its card')+'<div class="chips">'+ws.map((w,i)=>'<button class="chip" type="button"><span class="dots">'+[1,2,3,4].map(n=>'<i'+(i%5>=n?' class="on"':'')+'></i>').join('')+'</span><span class="w">'+esc(lc(w))+'</span></button>').join('')+'</div>'+
  '<section class="card how"><div><b>Context first</b><span>A word sticks when you meet it inside a sentence.</span></div><div><b>Learn five at once</b><span>Every wrong option teaches you another word.</span></div><div><b>Misses return</b><span>A missed word is asked again soon.</span></div></section>');});
def('study','Study card','One learning card with its progress bar',[G('bar','Progress bar',':scope > .pbar'),G('card','Learning card',':scope > .wcard'),G('det','Inside the card (head, meaning, examples)',':scope > .wcard > .head, :scope > .wcard > .mean, :scope > .wcard > .exs',true)],()=>M(bar(8,'2 / 25')+wcard(DT().ws[1]||DT().ws[0])+'<div class="navrow" style="justify-content:flex-end"><div class="mid"><button class="btn" type="button">Still learning</button><button class="btn primary" type="button">'+ic('check')+'I know this</button></div></div>'));
const FG=[G('bar','Progress bar',':scope > .pbar'),G('stage','Flash card',':scope > .fc-stage'),G('tip','Tip line',':scope > .fc-tip'),G('tools','Shuffle / Restart',':scope > .fc-tools')];
def('flash','Flash cards','A deck of flip cards',FG,()=>flashHtml(DT().ws[2]||DT().ws[0]));
def('practice','Practice question','Fill the gaps / Closest meaning question',[G('head','Progress & streak',':scope > div:not([class])'),G('card','Question card',':scope > .qcard'),G('opts','Answer choices',':scope > .qcard .optw, :scope > .qcard .copt',true)],()=>{
  const ws=DT().ws,w=ws[3]||ws[0];
  return M('<div>'+bar(20,'2 / 10')+'<div class="qhead"><div class="row">'+pill('','Set 1')+'</div>'+pill('streak good','Streak 2')+'</div></div><article class="card qcard" style="--h:'+hueOf(0)+'"><div class="prompt">Choose the word that best completes the sentence</div><div class="sent">'+sent(w,'blank')+'</div><div class="opts">'+opts(ws.slice(2,7),null,false)+'</div></article>');});
def('summary','Practice summary','Score ring, XP and the words to revisit',[G('card','Result card',':scope > .sum'),G('title','Section title',':scope > .sec-title'),G('missed','Missed words',':scope > .missed > .mrow')],()=>{
  const ws=DT().ws;
  return M('<section class="card sum">'+donut+'<div class="stack" style="gap:12px"><span class="eyebrow">Set 1 · Fill the gaps</span><h2 style="font-size:1.9rem">Solid. A second pass will lock them in.</h2><div class="gain">'+pill('brand','+60 XP','bolt')+pill('','Best streak 3')+pill('amber','1 day streak','flame')+'</div><div class="row"><button class="btn primary" type="button">'+ic('redo')+'Practice weak words</button><button class="btn ghost" type="button">Back to set</button></div></div></section>'+
  title('Words to revisit','2 missed on the first try')+'<div class="missed">'+ws.slice(4,7).map(w=>'<div class="mrow"><b>'+esc(lc(w))+'</b><span>'+esc(w.d)+' · <span class="bn">'+esc(firstB(w.b))+'</span></span></div>').join('')+'</div>');});
def('quizlist','Match tables','All the match tables, mixed across sets',[G('title','Section title',':scope > .sec-title'),G('intro','Intro text',':scope > p'),G('btn','Random table button',':scope > .row'),G('tiles','Table tiles',':scope > .qtiles > .qt')],()=>M(title('Match tables','all 86 tables')+'<p style="color:var(--ink-2);margin:0 0 16px;max-width:60ch">Pair each word with its meaning, exactly like your Quick Quiz pages.</p><div class="row" style="margin-bottom:16px"><button class="btn primary" type="button">'+ic('mix')+'Random table</button></div>'+tiles(qtRows(8))));
def('settables','Set match tables','The match tables built from one set',[G('title','Section title',':scope > .sec-title'),G('intro','Intro text',':scope > p'),G('tiles','Table tiles',':scope > .qtiles > .qt')],()=>M(title('Set 1 match tables','only the 25 words of this set')+'<p style="color:var(--ink-2);margin:0 0 16px;max-width:60ch">Every table is made from the words of this set alone. Tap a word, then its meaning.</p>'+tiles(qtRows(4))));
def('quiz','Match table','Tap a word, then its meaning',[G('title','Section title',':scope > .sec-title'),G('note','Note',':scope > p',false,true),G('result','Result card',':scope > .sum',false,true),G('cols','Words / Meanings columns',':scope > .mt > .mcol'),G('rows','Each word and meaning',':scope > .mt .mw, :scope > .mt .md',true)],()=>{
  const ws=DT().ws.slice(8,15);
  return M(title('Table 1','tap a word, then its meaning')+'<div class="mt"><div class="mcol"><h3>Words</h3>'+ws.map((w,i)=>'<button class="mw'+(i===1?' paired':i===2?' sel':'')+'" type="button"><span class="no">'+(i+1)+'</span><span class="t">'+esc(lc(w))+'</span><span class="asg">'+(i===1?'b':'')+'</span></button>').join('')+'</div><div class="mcol"><h3>Meanings</h3>'+ws.map((w,i)=>'<button class="md" type="button"><span class="no">'+'abcdefg'[i]+'</span><span class="t">'+esc(w.d)+'</span><span class="tags"></span></button>').join('')+'</div></div>');});
def('exam','Timed quiz question','One question of a timed quiz',[G('head','Question counter',':scope > .exhead'),G('timer','Time bar',':scope > .exbar'),G('bar','Progress bar',':scope > .pbar'),G('card','Question card',':scope > .qcard'),G('foot','End / Next buttons',':scope > .exfoot'),G('opts','Answer choices',':scope .copt',true)],()=>{
  const ws=DT().ws,w=ws[5]||ws[0];
  return M('<div class="exhead"><div class="row">'+pill('brand','Question 3 / 20')+pill('','Closest meaning')+'</div><span class="extimer">'+ic('clock')+'<b>0:24</b></span></div><div class="exbar"><i style="width:60%"></i></div>'+bar(10,'2 answered')+'<article class="card qcard"><div class="prompt">Which meaning is closest to this word?</div><div><div class="exword">'+esc(lc(w))+'</div>'+(w.p?'<div class="pron">/ '+esc(w.p)+' /</div>':'')+'</div><div class="opts">'+ws.slice(5,9).map((o,i)=>'<button class="copt'+(i===1?' sel':'')+'" type="button"><span class="k">'+'ABCDE'[i]+'</span><span class="t">'+esc(o.d)+'</span></button>').join('')+'</div></article><div class="exfoot"><button class="btn ghost" type="button">End quiz</button><button class="btn primary" type="button">Next '+ic('right')+'</button></div>');});
def('examres','Timed quiz result','Score, time, hints and the review of every question',[G('res','Result card',':scope > .exres'),G('rev','Question reviews',':scope .exrev')],()=>{
  const ws=DT().ws;
  return M('<section class="card exres"><div><div class="exscore">16<small> / 20</small></div>'+pill('good','80%')+'</div><div class="stack" style="gap:14px"><h1 style="font-size:clamp(1.6rem,4vw,2.2rem)">Strong result</h1><div class="stats"><div><b>8:12</b><span>time used</span></div><div><b>0:25</b><span>avg per question</span></div><div><b>2</b><span>hints used</span></div><div><b>1</b><span>unanswered</span></div></div><div class="exbtns"><div class="exbr"><button class="btn primary" type="button">'+ic('redo')+'Retake these words</button><button class="btn" type="button">'+ic('clock')+'New quiz</button></div></div></div></section>'+
  ws.slice(0,3).map((w,i)=>'<article class="card exrev '+(i===1?'no':'ok')+'" style="margin-top:12px"><div class="row" style="justify-content:space-between"><div class="row" style="gap:8px">'+pill('','Q'+(i+1))+'</div>'+pill(i===1?'bad':'good',i===1?'Wrong':'Correct',i===1?'x':'check')+'</div><div class="row" style="gap:8px"><b class="exword sm">'+esc(lc(w))+'</b></div><div class="exnote"><b>'+esc(lc(w))+'</b> — '+esc(w.d)+'</div></article>').join(''));});
const bwk=()=>BDT();
def('bweek','Barron\u2019s week','One week: progress and the five day steps',[G('head','Week header',':scope > .hub-head'),G('prog','Week progress',':scope > .bwk-prog'),G('days','Day cards',':scope > .btl > .bday')],()=>{
  const W=bwk();
  return M('<section class="hub-head" style="--h:'+hueOf(4)+'"><span class="ringbox">'+ringSvg(112,5,2)+'<span class="num">'+W.n+'</span></span><div class="stack" style="gap:10px"><span class="eyebrow">20 words · 4 idioms</span><div class="pdfh"><h1>Week '+W.n+'</h1></div><div class="row">'+pill('brand','40% done')+'</div></div></section><section class="bwk-prog" style="--h:'+hueOf(4)+'"><div class="row2"><span>Week progress · 2 of 5 steps</span><b>40%</b></div><div class="meter"><i style="width:40%"></i></div></section>'+
  '<div class="btl">'+W.days.slice(0,4).map((D,i)=>'<div class="bday'+(i<2?' done':i===2?' next':'')+'"><span class="bnode">'+(i<2?ic('check'):i+1)+'</span><button class="bdc hasfc" type="button"><div class="bdc-top"><div><span class="ey">Day '+(i+1)+' · 5 words + idiom</span><h3>'+esc(D.t||'Lesson')+'</h3></div>'+pill(i<2?'good':i===2?'brand':'',i<2?'9/10':i===2?'Up next':'New')+'</div><div class="bdw">'+D.words.slice(0,5).map(w=>'<span><b>'+esc(lc(w))+'</b><small class="bn">'+esc(firstB(w.b))+'</small></span>').join('')+'</div><span class="bdcta">'+(i===2?'Start this lesson':'Open lesson')+ic('right')+'</span></button></div>').join('')+'</div>');});
def('blesson','Barron\u2019s lesson','One word of the day, learning card',[G('card','Learning card',':scope > .wcard')],()=>{
  const w=bwk().days[0].words[0];
  const x={w:w.w,p:w.p,t:'',d:w.d,b:w.b,x:[{s:[['t','Learn this word with its meaning and a sentence: '],['h',lc(w)]]}]};
  return M('<div class="rvz-nav"><button class="on" type="button">Learn · word 1 of 5</button></div>'+wcard(x,'lw bl'));});
def('bflash','Barron\u2019s flash cards','A deck of the week\u2019s words',FG,()=>{const w=bwk().days[0].words[1]||bwk().days[0].words[0];return flashHtml({w:w.w,p:w.p,t:'',d:w.d,b:w.b,x:[]});});
def('breview','Weekly review (match)','Match every word and idiom with its meaning',[G('top','Review header',':scope > .rvtop'),G('cards','Review cards',':scope > .rvgrid > .rvc')],()=>{
  const ws=bwk().days.flatMap(d=>d.words).slice(0,8);
  return M('<div class="rvz-nav"><button type="button">Sensible Sentences</button><button type="button">Word Search</button><button class="on" type="button">Match review</button></div><section class="rvtop rvz-top" style="--h:'+hueOf(4)+'"><span class="ghost">M</span><span class="eyebrow">Week 1 · Day 5</span><h2>Weekly review</h2><p>Tap each word or idiom and pick its meaning from the list.</p><div class="row2"><span>3 of 24 matched</span><b>12%</b></div><div class="meter"><i style="width:12%"></i></div></section><div class="rvgrid">'+ws.map((w,i)=>'<div class="rvc'+(i<2?' set':'')+'"><div class="rvh"><span class="rvn">'+(i+1)+'</span><div class="rvt">'+esc(lc(w))+'</div></div><button class="rvpick'+(i<2?' has':'')+'" type="button">'+(i<2?'<span class="lt">'+'ab'[i]+'</span><span class="tx">'+esc(w.d)+'</span>':ic('plus')+'Choose the meaning')+'</button></div>').join('')+'</div>');});
def('brhub','Weekly review hub','The three review activities',[G('top','Review banner',':scope > .rvz-hubtop'),G('opts','Activity buttons',':scope > .rvz-opt')],()=>M('<section class="card wcard rvz-hubtop" style="--h:'+hueOf(4)+'"><span class="ghost">R</span><span class="eyebrow">Week 1 · Day 5</span><h2>Weekly review</h2><p>Lock in this week\u2019s words and idioms.</p><div class="row2"><span>1 of 3 completed</span><b>33%</b></div><div class="meter"><i style="width:33%"></i></div></section>'+[['1','S','Sensible Sentences','Pick the word that makes sense in each sentence.','10 sentences'],['2','W','Word Search','Read the story and fill every blank from the clues.','8 blanks'],['3','M','Match review','Match every word and idiom with its meaning.','24 items']].map(o=>'<button class="rvz-opt" type="button" style="--h:'+hueOf(4)+'"><span class="ghost">'+o[1]+'</span><span class="ic">'+o[0]+'</span><div><h3>'+o[2]+'</h3><p>'+o[3]+'</p>'+pill('',o[4])+'</div><span class="arr">\u203a</span></button>').join('')));
function bsTop(g,t,sub){return '<div class="rvz-nav"><button class="'+(g==='S'?'on':'')+'" type="button">Sensible Sentences</button><button class="'+(g==='W'?'on':'')+'" type="button">Word Search</button><button type="button">Match review</button></div><section class="rvtop rvz-top" style="--h:'+hueOf(4)+'"><span class="ghost">'+g+'</span><span class="eyebrow">Week 1 · Weekly review</span><h2 style="margin:0;font:800 1.7rem/1.15 var(--f-display);letter-spacing:-.02em">'+t+'</h2><p>'+sub+'</p><div class="row2"><span>2 of 10 checked</span><b>20%</b></div><div class="meter"><i style="width:20%"></i></div></section>';}
def('bss','Sensible Sentences','Pick the word that makes sense in each sentence',[G('nav','Stage tabs',':scope > .rvz-nav'),G('top','Header',':scope > .rvtop'),G('heads','Section headings',':scope > .rvz-sh',false,true),G('cards','Sentence cards',':scope > .rvz-q')],()=>{
  const ws=bwk().days[0].words;
  return M(bsTop('S','Sensible Sentences','Choose the word that completes each sentence.')+[0,1].map(i=>'<article class="card rvz-q" style="--h:'+hueOf(4)+'"><span class="ghost">'+(i+1)+'</span><span class="eyebrow">Sentence '+(i+1)+' of 10</span><p class="rvz-s">The committee praised her <span class="rvz-slot">'+esc(lc(ws[i]||ws[0]))+'</span> work on the report.</p><div class="stack" style="gap:8px">'+ws.slice(0,3).map((w,k)=>'<button class="opt'+(k===i?' rvzsel':'')+'" type="button"><span class="k">'+'ABC'[k]+'</span><div class="ow">'+esc(lc(w))+'</div></button>').join('')+'</div><div><button class="btn primary rvzchk" type="button">'+ic('check')+'Check answer</button></div></article>').join(''));});
def('bws','Word Search (story)','Read the story and fill every blank from the clues',[G('nav','Stage tabs',':scope > .rvz-nav'),G('top','Header',':scope > .rvtop'),G('cards','Clues and story cards',':scope > .rvz-q')],()=>{
  const ws=bwk().days[0].words;
  return M(bsTop('W','Word Search','Read the story and fill every blank from the clues.')+'<article class="card rvz-q" style="--h:'+hueOf(4)+'"><span class="eyebrow">Clues</span><div>'+ws.slice(0,3).map((w,i)=>'<div class="rvz-clue"><span class="rvz-n" style="margin:0">'+(i+1)+'</span><div class="t">A word from the '+(i+1)+['st','nd','rd'][i]+' Day</div><button class="btn rvzchk" type="button">Check</button></div>').join('')+'</div></article><article class="card rvz-q" style="--h:'+hueOf(4)+'"><span class="ghost">\u201c</span><h3 style="margin:0;font:700 1.35rem/1.25 \'Times New Roman\',Times,serif">A Quiet Morning</h3><p class="rvz-ws">The old teacher was <span class="rvz-n">1</span><input type="text" aria-label="Blank 1"> in everything she did.</p></article>');});
/* full-screen folder screens (they draw their own pages outside #app): GRE Analogy, 501 Sentence Completion and Real Exam Ques. */
const MODG=[G('hero','Top card',':scope > .hero'),G('title','Section title',':scope > .sec-title'),G('sets','Set tiles',':scope > .sets > .tile'),G('bar','Progress bar',':scope > .pbar',false,true),G('card','Learning / question card',':scope > .qcard, :scope > .wcard',false,true)];
[['gra','GRE Analogy','Tests, learning cards, quizzes and results of the GRE Analogy folder'],['sc5','501 Sentence Completion','Sets, learning cards, quizzes and results of the 501 Sentence Completion folder'],['sc','501 Sentence Completion word list','The screens of the 501 Sentence Completion word list'],['rex','Real Exam Ques.','IBA Words! real exam antonym and synonym practice']].forEach(([id,t,s])=>def(id,t,s,MODG,()=>SCR.folder.demo()));
/* ===== END PAGES ===== */
const ORDER=['home','folder','set','study','flash','practice','summary','quizlist','settables','quiz','exam','examres','bweek','blesson','bflash','breview','brhub','bss','bws','gra','sc5','sc','rex'];

/* ---------------- the lab (drafts are edited freely; nothing is stored until a Save button is used) ---------------- */
const LAB={open:false,page:'',cat:'all',playing:true,pct:100,counts:{},total:0,n:0,fine:false};
const PV={main:null,anims:[],raf:0};
const DR={};   /* unsaved drafts, by page */
let ov=null,R={},prevOv='',tm=0;
const clone=o=>JSON.parse(JSON.stringify(o));
const BLANK=()=>({p:null,st:80,du:500,di:25,sp:1,ea:EASES[0][0],g:{}});
const saved=sid=>{const c=ST.pages[sid];if(!c)return BLANK();const o=clone(c);if(!o.g)o.g={};if(!o.sp)o.sp=1;return o;};
const draft=sid=>DR[sid]||(DR[sid]=saved(sid));
const norm=c=>JSON.stringify([c.p||null,c.st,c.du,c.di,c.sp||1,c.ea,Object.keys(c.g||{}).sort().map(k=>[k,!!c.g[k]])]);
const dirty=sid=>!!DR[sid]&&norm(DR[sid])!==norm(saved(sid));
const anyDirty=()=>ORDER.some(dirty);
const SV=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
const curDef=()=>SCR[LAB.page];
const pname=p=>p?p.name.replace(/^\d+\.\s*/,''):'None';

function build(){
  if(ov)return;
  R.pv=$('div',{class:'iqal-pv',inert:true,'aria-hidden':'true'});
  R.wrap=$('div',{class:'iqal-wrap'},R.pv);R.win=$('div',{class:'iqal-win',role:'img','aria-label':'Live preview'},R.wrap);
  R.sName=$('b',null,'');R.sIdx=$('small',null,'');
  R.pct=$('b',null,'100%');
  R.scr=$('input',{type:'range',min:0,max:100,step:1,value:100,'aria-label':'Timeline',oninput:e=>scrub(+e.target.value)});
  R.playB=$('button',{class:'iqal-pb pri',type:'button','aria-label':'Pause'});
  R.met=$('div',{class:'iqal-met'});
  const side=$('div',{class:'iqal-side'},
    $('div',{class:'iqal-pn'},$('div',null,R.sName,R.sIdx),$('div',{class:'iqal-pgnav'},
      $('button',{type:'button','aria-label':'Previous page',onclick:()=>goPage(-1),html:SV('<path d="m15 18-6-6 6-6"/>')}),
      $('button',{type:'button','aria-label':'Next page',onclick:()=>goPage(1),html:SV('<path d="m9 18 6-6-6-6"/>')}))),
    $('div',{class:'iqal-ctrls'},
      $('button',{class:'iqal-pb',type:'button','aria-label':'Step back',onclick:()=>step(-10),html:SV('<path d="M19 20 9 12l10-8zM5 19V5"/>')}),
      R.playB,
      $('button',{class:'iqal-pb',type:'button','aria-label':'Step forward',onclick:()=>step(10),html:SV('<path d="m5 4 10 8-10 8zM19 5v14"/>')}),
      $('button',{class:'iqal-pb',type:'button','aria-label':'Replay',title:'Replay (R)',onclick:replay,html:SV('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>')})),
    $('div',{class:'iqal-scrub'},R.scr,R.pct),R.met);
  const dock=$('div',{class:'iqal-dock'},R.win,side);
  /* page */
  R.pages=$('div',{class:'iqal-pages'});R.pdesc=$('p',{class:'iqal-note'});
  const c1=$('section',{class:'iqal-card'},$('div',{class:'iqal-h'},$('span',null,'1 \u00b7 Page')),R.pages,R.pdesc);
  /* style */
  R.tabs=$('div',{class:'iqal-tabs'},CATS.map(([k,l])=>$('button',{type:'button','data-c':k,onclick:()=>{LAB.cat=k;paintStyle();}},l)));
  R.ps=$('div',{class:'iqal-ps'});R.active=$('em',null,'');
  const c2=$('section',{class:'iqal-card'},$('div',{class:'iqal-h'},$('span',null,'2 \u00b7 Animation style'),R.active),R.tabs,R.ps);
  /* elements */
  R.els=$('div',{class:'iqal-els'});
  const c3=$('section',{class:'iqal-card'},$('div',{class:'iqal-h'},$('span',null,'3 \u00b7 Elements of this page')),R.els,$('p',{class:'iqal-note'},'Switch off anything you do not want animated. Elements appear one after another, top to bottom.'));
  /* fine tuning (dropdown) */
  const rg=(id,lab,min,max,stp,key,unit)=>{const o=$('output',null,'');const i=$('input',{type:'range',min,max,step:stp,'aria-label':lab,oninput:e=>{const c=draft(LAB.page);c[key]=+e.target.value;o.textContent=c[key]+' '+unit;touch();}});R[id]=i;R[id+'o']=o;return $('div',{class:'iqal-rg'},$('div',null,$('span',null,lab),o),i);};
  R.spd=$('div',{class:'iqal-sp'},SPEEDS.map(s=>$('button',{type:'button','data-s':s,onclick:()=>{draft(LAB.page).sp=s;paintTune();touch();}},s+'x')));
  R.ease=$('select',{class:'iqal-sel','aria-label':'Easing curve',onchange:e=>{draft(LAB.page).ea=e.target.value;touch();}});
  R.tune=$('div',{class:'iqal-tune',id:'iqal-tune',hidden:true},rg('rS','Stagger interval',10,300,5,'st','ms'),rg('rD','Base duration',150,1500,50,'du','ms'),rg('rX','Offset distance',0,120,5,'di','px'),
    $('div',{class:'iqal-rg'},$('div',null,$('span',null,'Playback speed')),R.spd),$('div',{class:'iqal-rg'},$('div',null,$('span',null,'Easing curve')),R.ease),
    $('button',{class:'iqal-link',type:'button',onclick:resetTune},'Reset to the style\u2019s own values'));
  R.fsum=$('small',null,'');
  R.fh=$('button',{class:'iqal-fh',type:'button','aria-expanded':'false','aria-controls':'iqal-tune',onclick:()=>{LAB.fine=!LAB.fine;R.tune.hidden=!LAB.fine;R.fh.setAttribute('aria-expanded',String(LAB.fine));if(LAB.fine)try{R.tune.scrollIntoView({block:'nearest'});}catch(e){}}},$('span',{class:'a'},$('b',null,'4 \u00b7 Fine tuning'),R.fsum),$('span',{html:SV('<path d="m6 9 6 6 6-6"/>'),style:'display:inline-flex'}));
  const c4=$('section',{class:'iqal-card'},R.fh,R.tune);
  /* save bar */
  R.status=$('div',{class:'iqal-st'});
  R.master=$('button',{class:'iqal-master',type:'button',role:'switch','aria-checked':String(ST.on),onclick:()=>{ST.on=!ST.on;save();R.master.setAttribute('aria-checked',String(ST.on));}},$('span',null,'In the app'),$('i',{class:'iqal-tg'}));
  const ft=$('footer',{class:'iqal-ft'},$('div',null,R.status,$('div',{class:'iqal-sv'},
    $('button',{class:'iqal-btn pri',type:'button',onclick:savePage},'Save for this page only'),
    $('button',{class:'iqal-btn',type:'button',onclick:saveAll},'Save for every page'))));
  ov=$('div',{class:'iqal-ov',role:'dialog','aria-modal':'true','aria-label':'Animation Lab',hidden:true},
    $('header',{class:'iqal-hd'},$('button',{class:'iqal-x',type:'button','aria-label':'Close',onclick:close,html:SV('<path d="M18 6 6 18M6 6l12 12"/>')}),$('div',{class:'iqal-ttl'},$('b',null,'Animation Lab'),$('small',null,'Page by page \u00b7 staggered')),R.master),
    $('div',{class:'iqal-scroll'},dock,$('div',{class:'iqal-col',style:'margin-top:12px'},c1,c2,c3,c4)),ft);
  document.body.append(ov);
  addEventListener('resize',()=>{if(LAB.open)fit();});
}
/* the preview page is laid out at a phone (or, on wide screens, a tablet) width and scaled down into the small window */
function fit(){
  const vw=innerWidth>=700?760:390,w=R.win.clientWidth||150,s=w/vw;
  R.pv.style.width=vw+'px';R.pv.style.transform='scale('+s+')';
  R.wrap.style.width=w+'px';R.wrap.style.height=Math.ceil(R.pv.scrollHeight*s)+'px';
}
function paintPages(){
  R.pages.replaceChildren(...ORDER.map(id=>{const c=ST.pages[id],on=c&&c.p&&presetOf(c.p);
    return $('button',{class:'iqal-pg'+(id===LAB.page?' on':''),type:'button',onclick:()=>{LAB.page=id;paintAll();renderPreview();}},SCR[id].t,dirty(id)?$('i',{class:'dr',title:'Unsaved changes'}):on?$('i',{title:pname(presetOf(c.p))}):null);}));
  const d=curDef();R.sName.textContent=d.t;R.sIdx.textContent=(ORDER.indexOf(LAB.page)+1)+' of '+ORDER.length;R.pdesc.textContent=d.s;
  const on=R.pages.querySelector('.on');if(on&&on.scrollIntoView)try{on.scrollIntoView({block:'nearest'});}catch(e){}
}
function goPage(d){LAB.page=ORDER[(ORDER.indexOf(LAB.page)+d+ORDER.length)%ORDER.length];paintAll();renderPreview();}
function paintStyle(){
  const c=draft(LAB.page),cur=c.p;
  R.tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===LAB.cat));
  const list=PRESETS.filter(p=>LAB.cat==='all'||p.category===LAB.cat);
  const none=$('button',{class:'iqal-p'+(!cur?' on':''),type:'button',onclick:()=>{draft(LAB.page).p=null;changed();renderPreview();}},$('span',{class:'n'},'\u2013'),$('span',{class:'t'},$('b',null,'None'),$('small',null,'page appears as usual')));
  R.ps.replaceChildren(none,...list.map(p=>$('button',{class:'iqal-p'+(p.id===cur?' on':''),type:'button',onclick:()=>{usePreset(draft(LAB.page),p);changed();renderPreview();}},
    $('span',{class:'n'},(p.name.match(/^\d+/)||[''])[0]),$('span',{class:'t'},$('b',null,pname(p)),$('small',null,p.stagger+'ms \u2022 '+p.duration+'ms')))));
  R.active.textContent=cur&&presetOf(cur)?pname(presetOf(cur)):'No animation';
}
function paintEls(){
  const d=curDef(),c=draft(LAB.page);
  R.els.replaceChildren(...d.groups.concat([OTH]).map(g=>$('button',{class:'iqal-el',type:'button','aria-pressed':String(gOn(g,c)),onclick:()=>{const v=!gOn(g,c);if(v===!g.off)delete c.g[g.id];else c.g[g.id]=v;changed();renderPreview();}},g.label,$('small',null,LAB.counts[g.id]!=null?'\u00d7'+LAB.counts[g.id]:''))));
}
function paintTune(){
  const c=draft(LAB.page);
  R.tune.classList.toggle('dis',!c.p);
  R.rS.value=c.st;R.rSo.textContent=c.st+' ms';R.rD.value=c.du;R.rDo.textContent=c.du+' ms';R.rX.value=c.di;R.rXo.textContent=c.di+' px';
  R.spd.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.s===(c.sp||1)));
  const o=EASES.slice();if(!o.some(e=>e[0]===c.ea))o.push([c.ea,'Style curve']);
  R.ease.replaceChildren(...o.map(e=>$('option',{value:e[0]},e[1])));R.ease.value=c.ea;
  R.fsum.textContent=c.p?c.st+' ms \u00b7 '+c.du+' ms \u00b7 '+c.di+' px \u00b7 '+(c.sp||1)+'x':'Pick a style first';
}
function paintStatus(){
  const sid=LAB.page,d=dirty(sid),c=ST.pages[sid],p=c&&c.p&&presetOf(c.p);
  R.status.className='iqal-st'+(d?' dr':'');
  R.status.textContent=d?'Unsaved changes on this page':p?'Saved for this page: '+pname(p):'Nothing saved for this page';
  paintPagesDots();
}
function paintPagesDots(){const bs=R.pages.children;ORDER.forEach((id,i)=>{const b=bs[i];if(!b)return;const c=ST.pages[id],on=c&&c.p&&presetOf(c.p);let dot=b.querySelector('i');if(dot)dot.remove();if(dirty(id))b.append($('i',{class:'dr',title:'Unsaved changes'}));else if(on)b.append($('i',{title:pname(presetOf(c.p))}));});}
function paintAll(){paintPages();paintStyle();paintEls();paintTune();paintStatus();}
function changed(){paintStyle();paintTune();paintStatus();}
function resetTune(){const c=draft(LAB.page),p=presetOf(c.p);if(!p)return;usePreset(c,p);c.sp=1;changed();renderPreview();}
function touch(){paintTune();paintStatus();clearTimeout(tm);tm=setTimeout(renderPreview,110);}

/* saving */
function toast(m){try{let t=document.querySelector('.iqal-toast');if(t)t.remove();t=$('div',{class:'iqal-toast',role:'status',style:'position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:99;max-width:86vw;padding:11px 16px;border-radius:14px;background:var(--ink);color:var(--bg);font:600 .82rem/1.2 var(--f-ui);box-shadow:0 10px 30px -10px rgba(0,0,0,.5)'},m);document.body.append(t);setTimeout(()=>t.remove(),1900);}catch(e){}}
function savePage(){
  const sid=LAB.page;ST.pages[sid]=clone(draft(sid));save();delete DR[sid];
  paintAll();toast('Saved for '+curDef().t+' only');
}
function saveAll(){
  const d=draft(LAB.page),p=presetOf(d.p);
  if(!confirm(p?'Save "'+pname(p)+'" for all '+ORDER.length+' pages?\nEach page keeps its own element choices.':'Remove animation from all '+ORDER.length+' pages?'))return;
  ORDER.forEach(id=>{const t=id===LAB.page?clone(d):Object.assign(saved(id),{p:d.p,st:d.st,du:d.du,di:d.di,sp:d.sp,ea:d.ea});ST.pages[id]=t;delete DR[id];});
  save();paintAll();toast(p?'Saved for every page':'Animation removed from every page');
}

/* preview + player */
function stopLoop(){cancelAnimationFrame(PV.raf);PV.raf=0;}
function renderPreview(){
  stopLoop();const d=curDef(),c=draft(LAB.page),p=presetOf(c.p);
  let html;try{html=d.demo();}catch(e){html='<div class="iqal-empty">Preview not available for this page.</div>';}
  R.pv.innerHTML=html;PV.main=R.pv.querySelector('main')||R.pv.firstElementChild;
  if(PV.main)PV.main.style.animation='none';
  const r=PV.main?collect(PV.main,d,c):{els:[],counts:{}};
  LAB.counts=r.counts;paintEls();
  PV.anims=[];LAB.n=r.els.length;LAB.total=0;
  if(p&&r.els.length){styleEl('iqal-kf-pv').textContent=kfText('iqalPv',c);LAB.total=stagger(r.els,c,'iqalPv',false);
    try{PV.anims=document.getAnimations().filter(a=>a.animationName==='iqalPv');}catch(e){}}
  LAB.playing=true;R.win.scrollTop=0;fit();
  const anim=!!(p&&PV.anims.length);
  R.scr.disabled=!anim;R.playB.disabled=!anim;
  setPlayUi();paintMet(p);setPct(anim?0:100);
  if(anim)loop();
}
function paintMet(p){R.met.replaceChildren($('span',null,'Span ',$('b',null,LAB.total?(LAB.total/1000).toFixed(2)+' s':'\u2013')),$('span',null,'Elements ',$('b',null,String(LAB.n))));}
function setPct(v){LAB.pct=Math.max(0,Math.min(100,Math.round(v)));R.scr.value=LAB.pct;R.pct.textContent=LAB.pct+'%';}
function setPlayUi(){R.playB.innerHTML=SV(LAB.playing?'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>':'<path d="m6 4 14 8-14 8z"/>');R.playB.setAttribute('aria-label',LAB.playing?'Pause':'Play');}
function loop(){
  stopLoop();
  const tick=()=>{if(!LAB.open||!PV.anims.length)return;
    if(LAB.playing){const t=PV.anims.reduce((m,a)=>Math.max(m,+a.currentTime||0),0);setPct(LAB.total?t/LAB.total*100:100);
      if(PV.anims.every(a=>a.playState==='finished')){setPct(100);LAB.playing=false;setPlayUi();return;}}
    PV.raf=requestAnimationFrame(tick);};
  PV.raf=requestAnimationFrame(tick);
}
function togglePlay(){
  if(!PV.anims.length)return;
  if(LAB.pct>=100&&!LAB.playing){replay();return;}
  LAB.playing=!LAB.playing;PV.anims.forEach(a=>{try{LAB.playing?a.play():a.pause();}catch(e){}});setPlayUi();if(LAB.playing)loop();
}
function scrub(v){if(!PV.anims.length)return;LAB.playing=false;setPlayUi();setPct(v);PV.anims.forEach(a=>{try{a.pause();a.currentTime=v/100*LAB.total;}catch(e){}});}
function step(d){scrub(Math.max(0,Math.min(100,LAB.pct+d)));}
function replay(){renderPreview();}

/* open / close */
function onKey(e){
  if(!LAB.open)return;
  const t=e.target,tag=t&&t.tagName;
  if(e.key==='Escape'){e.preventDefault();close();}
  else if((e.key==='r'||e.key==='R')&&tag!=='INPUT'&&tag!=='SELECT'){e.preventDefault();replay();}
  else if(e.key===' '&&tag!=='INPUT'&&tag!=='SELECT'&&tag!=='BUTTON'){e.preventDefault();togglePlay();}
  if(ov.contains(t)||t===document.body)e.stopPropagation();
}
function onPop(){close();}
function open(){
  build();if(LAB.open)return;
  try{const s=CFG.screenOf(CFG.api().S);LAB.page=SCR[s]?s:(LAB.page||ORDER[0]);}catch(e){LAB.page=LAB.page||ORDER[0];}
  LAB.open=true;ov.hidden=false;prevOv=document.body.style.overflow;document.body.style.overflow='hidden';
  R.master.setAttribute('aria-checked',String(ST.on));
  document.addEventListener('keydown',onKey,true);addEventListener('popstate',onPop);
  paintAll();renderPreview();
  requestAnimationFrame(()=>{requestAnimationFrame(()=>{ov.classList.add('show');fit();});});
}
function close(force){
  if(!LAB.open)return;
  if(force!==true&&anyDirty()&&!confirm('Close without saving? Your unsaved changes will be lost.'))return;
  LAB.open=false;stopLoop();clearTimeout(tm);Object.keys(DR).forEach(k=>delete DR[k]);
  document.removeEventListener('keydown',onKey,true);removeEventListener('popstate',onPop);
  ov.classList.remove('show');document.body.style.overflow=prevOv;
  setTimeout(()=>{if(!LAB.open){ov.hidden=true;R.pv.innerHTML='';}},240);
  refreshRow();
}

/* ---------------- sidebar row (inside the Appearance group) ---------------- */
function refreshRow(){const s=document.querySelector('.iqal-row .mt small');if(s){const n=activeCount();s.textContent=n?n+' page'+(n===1?'':'s')+' animated \u00b7 tap to change':'Choose how each page animates in';}}
function dress(){
  const body=document.querySelector(CFG.menuBody);if(!body||body.querySelector('.iqal-row'))return;
  const row=$('button',{class:'mrow iqal-row',type:'button','aria-haspopup':'dialog',onclick:()=>{CFG.menuClose();setTimeout(open,200);}},
    $('span',{class:'mic','aria-hidden':'true',html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>'}),
    $('span',{class:'mt'},$('b',null,'Animation Lab'),$('small',null,'')));
  const sec=[...body.querySelectorAll('.msec')].find(s=>CFG.menuAnchor.test(s.textContent));
  let grp=sec&&sec.nextElementSibling;
  if(grp&&grp.classList.contains('mgrp'))grp.append(row);
  else{const g=$('div',{class:'mgrp iqal-grp'},row);if(sec)sec.after(g);else body.append($('div',{class:'msec iqal-sec'},'Animation'),g);}
  refreshRow();
}
function startMenu(){
  new MutationObserver(()=>{try{dress();}catch(e){}}).observe(document.body,{childList:true});
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.menubtn'))setTimeout(()=>{try{dress();}catch(x){}},0);},true);
  try{dress();}catch(e){}
}
/* quick self-checks for the person injecting this into another version of the app */
function check(){
  const out={hook:!!(CFG.api()&&CFG.api().S),appRoot:!!document.querySelector(CFG.appRoot),pageMain:!!document.querySelector(CFG.pageMain),menuBody:!!document.querySelector(CFG.menuBody),menuRow:!!document.querySelector('.iqal-row'),demoGroupsWithNoMatch:[]};
  const box=$('div',{style:'position:fixed;left:-9999px;top:0;width:390px'});document.body.append(box);
  ORDER.forEach(id=>{try{box.innerHTML=SCR[id].demo();const m=box.querySelector('main')||box.firstElementChild;const r=collect(m,SCR[id],BLANK());SCR[id].groups.forEach(g=>{if(!g.opt&&!r.counts[g.id])out.demoGroupsWithNoMatch.push(id+'.'+g.id);});}catch(e){out.demoGroupsWithNoMatch.push(id+': demo error');}});
  box.remove();return out;
}
/* run on the page that is open right now: which of its element groups match the live DOM, and does it have an entry in PAGES */
function audit(){
  const A=CFG.api(),id=A&&A.S?CFG.screenOf(A.S):null,main=document.querySelector(CFG.pageMain),d=SCR[id];
  if(!d||!main)return{screen:id,known:!!d,main:!!main};
  const r=collect(main,d,BLANK());return{screen:id,known:true,counts:r.counts,animatable:r.els.length};
}
function boot(){startMenu();startRuntime();}
window.IQAL={open,close,check,audit,state:()=>ST,presets:PRESETS,screens:ORDER};
boot();
})();

