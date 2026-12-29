
/* ============ IQRA VOCAB · GAMIFICATION (additive: XP, levels 1-50, streaks, 25 badges) ============
   Own storage key: 'iqg.v1'. Never touches the legacy P.xp / shobdo.v3 data (it only reads from it once, to
   recognise existing verifiable progress). Fed by tiny guarded hooks: window.IQG&&IQG.word|lesson|quiz|test|flow(...).
   Public API: IQG.openPanel(), IQG.levelOf(xp), IQG.need(level), IQG.state(), IQG.metrics(), IQG.REWARDS
   ======================================================================================================= */
(function(){'use strict';
if(window.IQG)return;

/* ---------- 1 · central reward values (the only place numbers live) ---------- */
var REWARDS={newWord:5,review:2,quiz:5,quizCorrect:2,test80:10,test100:5};
var MAXL=50,KEY='iqg.v1';

/* ---------- 2 · levels: cumulative XP for level L = 50(L-1)+10(L-1)^2 ---------- */
function need(L){var n=Math.max(1,Math.min(MAXL,L|0))-1;return 50*n+10*n*n;}
function levelOf(xp){xp=Math.max(0,+xp||0);var L=1;while(L<MAXL&&xp>=need(L+1))L++;return L;}
function lvInfo(xp){xp=Math.max(0,+xp||0);var L=levelOf(xp),cur=need(L),nx=L<MAXL?need(L+1):null;
 return{level:L,cur:cur,next:nx,into:xp-cur,left:nx==null?0:nx-xp,pct:nx==null?100:Math.min(100,Math.floor((xp-cur)/(nx-cur)*100)),max:L>=MAXL};}

/* ---------- 3 · local calendar dates and streaks ---------- */
var NOW=function(){return new Date();};
function pad(n){return n<10?'0'+n:''+n;}
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function dayAdd(s,n){var p=s.split('-');return ymd(new Date(+p[0],+p[1]-1,+p[2]+n,12,0,0));}
function streakOf(days,today){var set={};days.forEach(function(d){set[d]=1;});var x=set[today]?today:dayAdd(today,-1),c=0;while(set[x]){c++;x=dayAdd(x,-1);}return c;}
function longestOf(days){var a=days.slice().sort(),best=0,run=0,prev=null;a.forEach(function(d){if(d===prev)return;run=(prev&&dayAdd(prev,1)===d)?run+1:1;if(run>best)best=run;prev=d;});return best;}

/* ---------- 4 · persistent state (one key; unknown fields are preserved) ---------- */
function blank(){return{v:1,xp:0,ids:{},ord:[],today:{d:'',r:{},c:{}},learned:{},revWords:{},reviews:0,correct:0,quizzes:0,qcorrect:0,perfectQ:0,tests:{},testsDone:0,perfect:0,flows:0,bm:{},days:[],longest:0,unlocked:{},lastLevel:1,seeded:false,created:Date.now()};}
var S=null;
function load(){
 var raw=null,o=null;try{raw=localStorage.getItem(KEY);}catch(e){}
 if(raw){try{o=JSON.parse(raw);}catch(e){try{localStorage.setItem(KEY+'.corrupt',raw);}catch(e2){}}}
 var b=blank();S=(o&&typeof o==='object'&&!Array.isArray(o))?Object.assign(b,o):b;
 ['ids','learned','revWords','tests','bm','unlocked'].forEach(function(k){if(!S[k]||typeof S[k]!=='object'||Array.isArray(S[k]))S[k]={};});
 if(!Array.isArray(S.days))S.days=[];if(!Array.isArray(S.ord))S.ord=[];
 if(!S.today||typeof S.today!=='object')S.today={d:'',r:{},c:{}};
 S.xp=Math.max(0,+S.xp||0);return S;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));return true;}catch(e){return false;}}
function once(id){if(S.ids[id])return false;S.ids[id]=1;S.ord.push(id);if(S.ord.length>600){S.ord.splice(0,S.ord.length-450).forEach(function(k){delete S.ids[k];});}return true;}

/* ---------- 5 · 25 badges in six categories ---------- */
var CATS=[{id:'A',t:'Vocabulary mastery'},{id:'B',t:'Consistency & streaks'},{id:'C',t:'Revision & retention'},{id:'D',t:'Quiz & test performance'},{id:'E',t:'Learning excellence'},{id:'F',t:'Exploring IQRA Vocab'}];
var BADGES=[
 {id:'first-step',c:'A',t:'First Step',d:'Learn 1 unique word.',n:1,m:'words',u:'word',i:'book'},
 {id:'word-explorer',c:'A',t:'Word Explorer',d:'Learn 50 unique words.',n:50,m:'words',u:'words',i:'compass'},
 {id:'word-collector',c:'A',t:'Word Collector',d:'Learn 100 unique words.',n:100,m:'words',u:'words',i:'bookmark'},
 {id:'vocab-builder',c:'A',t:'Vocabulary Builder',d:'Learn 250 unique words.',n:250,m:'words',u:'words',i:'stack'},
 {id:'word-master',c:'A',t:'Word Master',d:'Learn 500 unique words.',n:500,m:'words',u:'words',i:'goldbook'},
 {id:'lexicon-legend',c:'A',t:'Lexicon Legend',d:'Learn 1,000 unique words.',n:1000,m:'words',u:'words',i:'crownbook'},
 {id:'grand-lexicographer',c:'A',t:'Grand Lexicographer',d:'Learn 2,000 unique words.',n:2000,m:'words',u:'words',i:'gem'},
 {id:'spark',c:'B',t:'Spark',d:'Reach a 3-day streak.',n:3,m:'streakBest',u:'days',i:'sparkle'},
 {id:'getting-started',c:'B',t:'Getting Started',d:'Learn on 3 distinct days.',n:3,m:'activeDays',u:'days',i:'cal'},
 {id:'consistent-learner',c:'B',t:'Consistent Learner',d:'Reach a 7-day streak.',n:7,m:'streakBest',u:'days',i:'flame'},
 {id:'dedicated-scholar',c:'B',t:'Dedicated Scholar',d:'Reach a 14-day streak.',n:14,m:'streakBest',u:'days',i:'glowflame'},
 {id:'monthly-regular',c:'B',t:'Monthly Regular',d:'Learn on 30 distinct days.',n:30,m:'activeDays',u:'days',i:'cal'},
 {id:'unstoppable',c:'B',t:'Unstoppable',d:'Reach a 30-day streak.',n:30,m:'streakBest',u:'days',i:'goldcal'},
 {id:'century-of-days',c:'B',t:'Century of Days',d:'Learn on 100 distinct days.',n:100,m:'activeDays',u:'days',i:'starcal'},
 {id:'habit-champion',c:'B',t:'Habit Champion',d:'Reach a 100-day streak.',n:100,m:'streakBest',u:'days',i:'starcal'},
 {id:'first-review',c:'C',t:'First Review',d:'Complete meaningful reviews of 10 words.',n:10,m:'revWords',u:'words',i:'cycle'},
 {id:'revision-rookie',c:'C',t:'Revision Rookie',d:'Complete 100 meaningful word reviews.',n:100,m:'reviews',u:'reviews',i:'refresh'},
 {id:'recall-champion',c:'C',t:'Recall Champion',d:'Correctly answer 100 review questions.',n:100,m:'correct',u:'answers',i:'brainstar'},
 {id:'sharp-memory',c:'C',t:'Sharp Memory',d:'Complete 250 meaningful word reviews.',n:250,m:'reviews',u:'reviews',i:'bulb'},
 {id:'memory-keeper',c:'C',t:'Memory Keeper',d:'Complete 500 meaningful word reviews.',n:500,m:'reviews',u:'reviews',i:'brainbook'},
 {id:'recall-expert',c:'C',t:'Recall Expert',d:'Correctly answer 500 review questions.',n:500,m:'correct',u:'answers',i:'brainstar'},
 {id:'quiz-starter',c:'D',t:'Quiz Starter',d:'Complete 1 quiz.',n:1,m:'quizzes',u:'quiz',i:'check'},
 {id:'flawless-quiz',c:'D',t:'Flawless Quiz',d:'Answer every question correctly in a quiz.',n:1,m:'perfectQ',u:'quiz',i:'starcheck'},
 {id:'test-taker',c:'D',t:'Test Taker',d:'Complete 5 tests.',n:5,m:'testsDone',u:'tests',i:'check'},
 {id:'quiz-achiever',c:'D',t:'Quiz Achiever',d:'Complete 10 quizzes.',n:10,m:'quizzes',u:'quizzes',i:'target'},
 {id:'perfect-score',c:'D',t:'Perfect Score',d:'Score 100% on a completed test.',n:1,m:'perfect',u:'test',i:'starcheck'},
 {id:'quiz-veteran',c:'D',t:'Quiz Veteran',d:'Complete 50 quizzes.',n:50,m:'quizzes',u:'quizzes',i:'medal'},
 {id:'quiz-master',c:'D',t:'Quiz Master',d:'Complete 100 quizzes.',n:100,m:'quizzes',u:'quizzes',i:'crown'},
 {id:'accuracy-expert',c:'D',t:'Accuracy Expert',d:'Score at least 90% on 10 distinct completed tests.',n:10,m:'acc90',u:'tests',i:'precision'},
 {id:'rising-scholar',c:'E',t:'Rising Scholar',d:'Reach Level 5.',n:5,m:'level',u:'level',i:'cap',lv:1},
 {id:'knowledge-seeker',c:'E',t:'Knowledge Seeker',d:'Reach Level 10.',n:10,m:'level',u:'level',i:'bulb',lv:1},
 {id:'seasoned-scholar',c:'E',t:'Seasoned Scholar',d:'Reach Level 15.',n:15,m:'level',u:'level',i:'cap',lv:1},
 {id:'vocabulary-expert',c:'E',t:'Vocabulary Expert',d:'Reach Level 25.',n:25,m:'level',u:'level',i:'goldmedal',lv:1},
 {id:'xp-collector',c:'E',t:'XP Collector',d:'Earn 5,000 XP in total.',n:5000,m:'xp',u:'XP',i:'sparkle'},
 {id:'lexicon-adept',c:'E',t:'Lexicon Adept',d:'Reach Level 35.',n:35,m:'level',u:'level',i:'gem',lv:1},
 {id:'iqra-master',c:'E',t:'IQRA Master',d:'Reach Level 50.',n:50,m:'level',u:'level',i:'emblem',lv:1},
 {id:'flow-learner',c:'F',t:'Flow Learner',d:'Complete 5 Vocab Flow presentations.',n:5,m:'flows',u:'flows',i:'flow'},
 {id:'card-enthusiast',c:'F',t:'Card Enthusiast',d:'Bookmark 25 distinct words.',n:25,m:'bm',u:'words',i:'starmark'},
 {id:'flow-enthusiast',c:'F',t:'Flow Enthusiast',d:'Complete 25 Vocab Flow presentations.',n:25,m:'flows',u:'flows',i:'rocket'},
 {id:'curator',c:'F',t:'Curator',d:'Bookmark 100 distinct words.',n:100,m:'bm',u:'words',i:'starmark'}
];
/* tier (bronze / silver / gold rim) = how far along its category a badge sits */
CATS.forEach(function(c){var l=BADGES.filter(function(b){return b.c===c.id;});l.forEach(function(b,i){var f=l.length>1?i/(l.length-1):1;b.tier=f<.34?'bronze':f<.67?'silver':'gold';});});
var ST_='<path d="m12 7.2 1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3L7.7 10.3l3-.4z" fill="currentColor" stroke="none"/>';
var ICONS={
 book:'<path d="M2.5 5.5h6.2a3.3 3.3 0 0 1 3.3 3.3V20a2.4 2.4 0 0 0-2.4-2.4H2.5zM21.5 5.5h-6.2A3.3 3.3 0 0 0 12 8.8V20a2.4 2.4 0 0 1 2.4-2.4h7.1z"/>',
 bookmark:'<path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/>',
 stack:'<rect x="4" y="3.5" width="16" height="4.5" rx="1"/><rect x="3" y="9.8" width="18" height="4.5" rx="1"/><rect x="5" y="16.1" width="14" height="4.4" rx="1"/>',
 goldbook:'<path d="M6 3h11.5a1.5 1.5 0 0 1 1.5 1.5V20H7.5A1.5 1.5 0 0 1 6 18.5zM6 18.5A1.5 1.5 0 0 1 7.5 17H19"/><path d="m12.5 6.6.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3z" stroke-width="1.2"/>',
 crownbook:'<path d="M5 9h14v11H6.5A1.5 1.5 0 0 1 5 18.5zM5 18.5A1.5 1.5 0 0 1 6.5 17H19"/><path d="M6 7 7 3.5l3.2 2.2L12 3l1.8 2.7L17 3.5 18 7z" stroke-width="1.6"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 flame:'<path d="M12 3c.6 3.6 5 5.2 5 10a5 5 0 0 1-10 0c0-2.2 1.2-3.5 2.3-4.6.2 1.6 1 2.6 2 2.9C10.6 8.2 10.8 5.6 12 3z"/>',
 glowflame:'<path d="M12 5c.5 3 4 4.4 4 8.2a4 4 0 0 1-8 0c0-1.800.9-2.800 1.800-3.700.2 1.300.8 2.100 1.600 2.400C11 9.500 11.100 7.100 12 5z"/><path d="M3 11h2M19 11h2M5.500 4.800l1.400 1.400M18.500 4.800l-1.400 1.400M12 20.500v.5"/>',
 goldcal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4m-6.500 8 2 2 3.500-3.500"/>',
 starcal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="m12 11.500 1.100 2.300 2.500.3-1.800 1.700.5 2.500L12 17.100l-2.300 1.200.5-2.500-1.800-1.700 2.500-.3z" fill="currentColor" stroke="none"/>',
 cycle:'<path d="M20 12a8 8 0 1 1-2.800-6.100M20 4v5h-5"/>',
 refresh:'<path d="M3 12a9 9 0 0 1 15-6.700L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.700L3 16M3 21v-5h5"/>',
 brainbook:'<path d="M9 3.500a2.800 2.800 0 0 0-2.800 2.800A2.800 2.800 0 0 0 5 11.200a2.800 2.800 0 0 0 1.500 4.100H12V5.200A2 2 0 0 0 9 3.500zM15 3.500a2.800 2.800 0 0 1 2.800 2.800 2.800 2.800 0 0 1 1.200 4.900 2.800 2.800 0 0 1-1.500 4.100H12V5.200A2 2 0 0 1 15 3.500z"/><path d="M4.500 18.500h15M4.500 21h15"/>',
 brainstar:'<path d="M9 3.500a2.800 2.800 0 0 0-2.800 2.800A2.800 2.800 0 0 0 5 11.200a2.800 2.800 0 0 0 1.200 4.900 2.800 2.800 0 0 0 4.800 1.900V5.200A2 2 0 0 0 9 3.500zM15 3.500a2.800 2.800 0 0 1 2.800 2.800 2.800 2.800 0 0 1 1.200 4.900 2.800 2.800 0 0 1-1.200 4.900A2.800 2.800 0 0 1 13 18V5.200A2 2 0 0 1 15 3.500z"/><path d="m12 8.800 1 2 2.200.3-1.600 1.500.4 2.200-2-1.100-2 1.100.4-2.200L8.800 11.100 11 10.800z" fill="currentColor" stroke="none"/>',
 check:'<path d="M9 6.500h11M9 12h11M9 17.500h11M3.500 6.500l1.200 1.200 2.100-2.400M3.500 12l1.200 1.200 2.100-2.400M3.500 17.500l1.200 1.200 2.100-2.400"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.200" fill="currentColor"/>',
 medal:'<circle cx="12" cy="15" r="5.500"/><path d="M8.500 10.500 6 3h4l2 4.500L14 3h4l-2.500 7.500M12 12.500v5"/>',
 starcheck:'<path d="m12 2.800 2.800 5.800 6.300.9-4.600 4.400 1.100 6.300L12 17.200 6.400 20.200l1.100-6.300L2.900 9.500l6.300-.9z"/><path d="m8.800 11.800 2.200 2.200 4.200-4.200"/>',
 precision:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.500"/><path d="M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4"/>',
 cap:'<path d="m2 9 10-5 10 5-10 5zM6 11.500V16c0 1.600 2.700 3 6 3s6-1.400 6-3v-4.500M22 9v6"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.800 10.600c.8.700 1.300 1.500 1.300 2.400h5c0-.9.500-1.700 1.300-2.400A6 6 0 0 0 12 3z"/>',
 goldmedal:'<circle cx="12" cy="15" r="5.500"/><path d="M8.500 10.500 6 3h4l2 4.500L14 3h4l-2.500 7.500"/><path d="m12 12.200.9 1.900 2 .3-1.500 1.400.4 2-1.800-1-1.800 1 .4-2-1.500-1.400 2-.3z" fill="currentColor" stroke="none"/>',
 emblem:'<path d="M12 2.500 20 5.500v6c0 4.800-3.300 8.500-8 10-4.700-1.500-8-5.200-8-10v-6z"/><path d="M7.800 9.500h3.700a1 1 0 0 1 .5 1v5.700a1.700 1.700 0 0 0-1.400-.7H7.800zM16.200 9.500h-3.700a1 1 0 0 0-.5 1v5.700a1.700 1.700 0 0 1 1.400-.7h2.800z"/>',
 flow:'<path d="M2.500 5.500h6.200a3.300 3.300 0 0 1 3.300 3.300V20a2.400 2.400 0 0 0-2.400-2.400H2.500zM21.500 5.500h-6.200A3.300 3.300 0 0 0 12 8.800V20a2.400 2.400 0 0 1 2.400-2.400h7.100z"/><path d="m15 9.500 3 1.800-3 1.800z" fill="currentColor"/>',
 starmark:'<path d="M6.500 3.500h11v17l-5.500-4-5.500 4z"/><path d="m12 7.300 1.200 2.400 2.600.4-1.900 1.800.5 2.600-2.400-1.300-2.400 1.300.5-2.600-1.900-1.800 2.600-.4z" fill="currentColor" stroke="none"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
 sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.500 2.500M15.500 15.500 18 18M18 6l-2.500 2.500M8.500 15.500 6 18"/>',
 rocket:'<path d="M12 3c3 2 4.500 5.500 4 9l-2 2.500h-4L8 12c-.5-3.500 1-7 4-9zM9.500 14.500 7 17l-1 4 4-1 2.500-2.500M14.500 14.500 17 17l1 4-4-1"/><circle cx="12" cy="9.500" r="1.500"/>',
 crown:'<path d="M3.500 8 7 12l5-7 5 7 3.500-4-1.500 11h-14z"/>',
 gem:'<path d="M6 4h12l3.500 5L12 21 2.500 9z"/><path d="M2.500 9h19M9 4 7.500 9 12 21M15 4l1.500 5L12 21"/>',
 flame2:'<path d="M12 3c.6 3.6 5 5.2 5 10a5 5 0 0 1-10 0c0-2.200 1.200-3.500 2.300-4.600.2 1.600 1 2.600 2 2.900C10.600 8.200 10.800 5.600 12 3z"/>',
 trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1.500A3 3 0 0 0 7 10.500M17 6h3v1.500a3 3 0 0 1-3 3M12 14v4M8.500 20.500h7"/>'
};
var TIER={bronze:['#f0b87c','#a8672d'],silver:['#f1f4fa','#8f9bb3'],gold:['#fbe08a','#c2902a']};
var CATHUE={A:158,B:22,C:268,D:212,E:42,F:332},mid=0,HEX='M32 3 56.5 17v30L32 61 7.5 47V17z';
function medal(b,px,on){
 var h=CATHUE[b.c]||200,g='<g transform="translate(16 16) scale(1.3333)" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ';
 if(!on)return '<svg class="iqg-md off" width="'+px+'" height="'+px+'" viewBox="0 0 64 64" aria-hidden="true"><path d="'+HEX+'" fill="var(--surface-2,#E9EDF7)" stroke="var(--line,#DCE1EF)" stroke-width="2.5" stroke-linejoin="round"/>'+g+'stroke="var(--ink-3,#76809F)" opacity=".7">'+ICONS[b.i]+'</g></svg>';
 var id='iqm'+(++mid),t=TIER[b.tier]||TIER.bronze;
 return '<svg class="iqg-md on" width="'+px+'" height="'+px+'" viewBox="0 0 64 64" aria-hidden="true"><defs>'
  +'<linearGradient id="'+id+'" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="hsl('+h+',88%,66%)"/><stop offset=".55" stop-color="hsl('+(h+10)+',80%,48%)"/><stop offset="1" stop-color="hsl('+(h+30)+',74%,30%)"/></linearGradient>'
  +'<linearGradient id="'+id+'r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+t[0]+'"/><stop offset="1" stop-color="'+t[1]+'"/></linearGradient>'
  +'<linearGradient id="'+id+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'
  +'<path d="'+HEX+'" fill="url(#'+id+')" stroke="url(#'+id+'r)" stroke-width="4" stroke-linejoin="round"/>'
  +'<path d="M32 7.5 52.5 19.5V33H11.5V19.5z" fill="url(#'+id+'s)"/>'
  +g+'stroke="#fff" color="#fff" style="filter:drop-shadow(0 1px 1px rgba(0,0,0,.35))">'+ICONS[b.i]+'</g></svg>';}
function svg(k,cls){return '<svg class="'+(cls||'iqg-svg')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS[k]+'</svg>';}

/* ---------- 6 · metrics and badge evaluation ---------- */
function metrics(s){s=s||load();var acc=0;for(var k in s.tests)if(s.tests[k]>=0.9)acc++;
 var cur=streakOf(s.days,ymd(NOW()));
 return{words:Object.keys(s.learned).length,activeDays:s.days.length,streakBest:Math.max(s.longest|0,longestOf(s.days),cur),streakNow:cur,
  revWords:Object.keys(s.revWords).length,reviews:s.reviews|0,correct:s.correct|0,quizzes:s.quizzes|0,qcorrect:s.qcorrect|0,perfectQ:s.perfectQ|0,testsDone:s.testsDone|0,xp:s.xp|0,perfect:s.perfect|0,acc90:acc,
  level:levelOf(s.xp),flows:s.flows|0,bm:Object.keys(s.bm).length};}
function evalBadges(quiet){var m=metrics(S),out=[];BADGES.forEach(function(b){if(S.unlocked[b.id])return;if(m[b.m]>=b.n){S.unlocked[b.id]={t:NOW().getTime(),up:quiet?1:0};out.push(b);}});return out;}

/* ---------- 7 · one batch per learning event: update, evaluate, save, give feedback ---------- */
var B=null;
function begin(){load();B={xp:0,newDay:false};var d=ymd(NOW());if(S.today.d!==d)S.today={d:d,r:{},c:{}};}
function addXP(n){S.xp+=n;B.xp+=n;}
function markDay(){var t=ymd(NOW());if(S.days.indexOf(t)<0){S.days.push(t);S.days.sort();if(S.days.length>4000)S.days=S.days.slice(-4000);B.newDay=true;}}
function end(){
 var cur=streakOf(S.days,ymd(NOW()));S.longest=Math.max(S.longest|0,longestOf(S.days),cur);
 var oldL=levelOf(S.xp-B.xp),newL=levelOf(S.xp),nb=evalBadges(false);S.lastLevel=newL;save();
 var items=[];
 if(B.xp>0)items.push({k:'xp',x:B.xp,ms:1300});
 if(B.newDay)items.push({k:'streak',n:cur,ms:1900});
 if(newL>oldL)items.push({k:'level',n:newL,ms:2100});
 if(nb.length)items.push({k:'badge',b:nb,ms:nb.length>1?3300:2700});
 B=null;feed(items);refreshUI();}
var seen=(typeof WeakSet==='function')?new WeakSet():null,lastAt={};
function fresh(key,obj,gap){
 if(obj&&typeof obj==='object'&&seen){if(seen.has(obj))return false;seen.add(obj);return true;}
 var t=Date.now();if(lastAt[key]&&t-lastAt[key]<(gap||5000))return false;lastAt[key]=t;return true;}
var lc=function(w){return String(w==null?'':w).trim().toLowerCase();};

/* a word met for the first time earns 5 XP once, ever; a word already known counts as one meaningful review per day */
function word(fid,i,ok,existed,text){try{
 seed();begin();var k=lc(text)||(fid+':'+i),ls=S.learned[k],isToday=ls&&ymd(new Date(ls))===S.today.d;
 if(!existed&&!ls){S.learned[k]=NOW().getTime();addXP(REWARDS.newWord);markDay();}
 else if(existed){
  if(!ls)S.learned[k]=NOW().getTime();
  else if(!isToday&&!S.today.r[k]){S.today.r[k]=1;S.reviews++;S.revWords[k]=1;addXP(REWARDS.review);markDay();
   if(ok&&!S.today.c[k]){S.today.c[k]=1;S.correct++;}}
 }
 end();}catch(e){B=null;}}
function doQuiz(score,total){S.quizzes++;S.qcorrect=(S.qcorrect|0)+Math.max(0,Math.min(total,score|0));if(score>=total)S.perfectQ=(S.perfectQ|0)+1;addXP(REWARDS.quiz+REWARDS.quizCorrect*Math.max(0,Math.min(total,score|0)));markDay();}
function doTest(fid,key,right,total,blank){var id=fid+'|'+key;S.testsDone++;S.tests[id]=Math.max(S.tests[id]||0,right/total);
 if(right>=total)S.perfect++;if(right*5>=total*4)addXP(REWARDS.test80);if(right>=total)addXP(REWARDS.test100);if(!blank)markDay();}
function quiz(fid,key,score,total,obj){try{if(!(total>0)||!fresh('q'+fid+key,obj))return;seed();begin();doQuiz(score,total);end();}catch(e){B=null;}}
function lesson(fid,key,score,total,obj,words){try{if(!(total>0)||!fresh('l'+fid+key,obj))return;seed();begin();
 (words||[]).forEach(function(w){var k=lc(w);if(k&&!S.learned[k]){S.learned[k]=NOW().getTime();addXP(REWARDS.newWord);}});doQuiz(score,total);end();}catch(e){B=null;}}
function test(fid,key,right,total,obj,blank){try{if(!(total>0)||!fresh('t'+fid+key,obj))return;seed();begin();doTest(fid,key,right,total,blank);end();}catch(e){B=null;}}
function card(){try{seed();load();if(S.days.indexOf(ymd(NOW()))>-1)return;begin();markDay();end();}catch(e){B=null;}}
function flow(obj){try{if(!fresh('f',obj,5000))return;seed();begin();S.flows++;markDay();end();}catch(e){B=null;}}

/* ---------- 8 · bookmarks: seen through the app's own 'iqb.fav' write, counted per distinct word, never reduced ---------- */
function bmRead(raw){var out={};try{var F=JSON.parse(raw||'{}'),L=(window.IQB&&IQB.list&&IQB.list())||[],nm={};
 L.forEach(function(e){if(e&&e.d&&e.d.w)nm[e.b+'|'+e.i]=lc(e.d.w);});
 for(var b in F)for(var i in F[b])out[nm[b+'|'+i]||(b+'|'+i)]=1;}catch(e){}return out;}
function bmSync(raw){try{load();var cur=bmRead(raw),ch=false;for(var k in cur)if(!S.bm[k]){S.bm[k]=1;ch=true;}
 if(ch){B={xp:0,newDay:false};end();}}catch(e){B=null;}}
try{var _si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){var r=_si.apply(this,arguments);
 if(k==='iqb.fav'){try{if(this===window.localStorage)setTimeout(function(){bmSync(v);},0);}catch(e){}}return r;};}catch(e){}

/* ---------- 9 · upgrade: recognise only verifiable existing progress (no invented history, no retro XP) ---------- */
function seed(){
 try{var A=window.__IQAPP;if(!A||!A.P||!A.FOLDERS)return false;load();if(S.seeded)return true;
 var P=A.P,F0=P.f||{};
 /* the app also touches its own day list on every launch, so only real activity timestamps are used for days */
 var dayOf=function(t){if(t>1e12){var s=ymd(new Date(t));if(S.days.indexOf(s)<0)S.days.push(s);}};
 A.FOLDERS.forEach(function(f){var F=F0[f.id];if(!F||!F.w||!f.words)return;
  Object.keys(F.w).forEach(function(i){var w=f.words[+i];if(!w)return;var k=lc(w.w);if(k&&!S.learned[k])S.learned[k]=(F.w[i]&&F.w[i].t)||1;dayOf(F.w[i]&&F.w[i].t);});
  if(F.best)S.quizzes+=Object.keys(F.best).length;});
 try{var bf=F0['barrons-1100'],nt=bf&&bf.notes,bd=JSON.parse(document.getElementById('bdata').textContent);
  if(nt)Object.keys(nt).forEach(function(k){var m=/^bl:(\d+)-(\d+)$/.exec(k);
   if(m){S.quizzes++;dayOf(nt[k]&&nt[k].t);var W=bd.filter(function(x){return x.n==+m[1];})[0],D=W&&W.days[+m[2]-1];
    if(D)D.words.forEach(function(x){var wk=lc(x.w);if(wk&&!S.learned[wk])S.learned[wk]=(nt[k]&&nt[k].t)||1;});}
   var r=/^br:(\d+)$/.exec(k);if(r&&nt[k]&&nt[k].s!=null){S.testsDone++;dayOf(nt[k].t);S.tests['barrons-1100|'+k]=nt[k].s/24;if(nt[k].s>=24)S.perfect++;}});}catch(e){}
 try{var H=JSON.parse(localStorage.getItem('shobdo.exams')||'[]');if(Array.isArray(H))H.forEach(function(h){if(h&&h.n>0){S.testsDone++;dayOf(h.t);S.tests['exam|'+h.t]=h.r/h.n;if(h.r>=h.n)S.perfect++;}});}catch(e){}
 try{var raw=localStorage.getItem('iqb.fav');if(raw){var bk=bmRead(raw);for(var k in bk)S.bm[k]=1;}}catch(e){}
 S.days.sort();S.longest=Math.max(S.longest|0,longestOf(S.days));S.seeded=true;S.seedAt=Date.now();
 var nb=evalBadges(true);S.lastLevel=levelOf(S.xp);save();
 if(nb.length)feed([{k:'badge',b:nb,ms:3300,up:1}]);refreshUI();return true;}catch(e){return false;}}

/* ---------- 10 · feedback: one quiet pill at a time, top of the screen, never takes a tap ---------- */
var Q=[],showing=false,host=null;
function reduced(){try{return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}}
function busyNow(){try{return document.hidden||!!document.querySelector('.vfl-stage');}catch(e){return false;}}
function feed(items){items.forEach(function(it){var l=Q[Q.length-1];if(it.k==='xp'&&l&&l.k==='xp'){l.x+=it.x;return;}Q.push(it);});if(Q.length>7)Q.splice(1,Q.length-7);next();}
function pillHTML(it){
 if(it.k==='xp')return svg('flame2','iqg-pi')+'<b>+'+it.x+' XP</b>';
 if(it.k==='streak')return svg('flame','iqg-pi')+'<b>'+(it.n>1?it.n+'-day streak':'Streak started')+'</b>';
 if(it.k==='level')return svg('trophy','iqg-pi')+'<b>Level '+it.n+'</b><small>Level up</small>';
 if(it.k==='badge'){var b=it.b;return medal(b[0],28,true)+(b.length===1?'<b>'+b[0].t+'</b><small>'+(it.up?'Recognised from your progress':'Badge unlocked')+'</small>':'<b>'+b.length+' badges '+(it.up?'recognised':'unlocked')+'</b><small>'+b.slice(0,2).map(function(x){return x.t;}).join(', ')+(b.length>2?' +'+(b.length-2):'')+'</small>');}
 return '';}
function topPx(){var y=0;try{['.wb','.iqx-toast','.toast'].forEach(function(s){var e=document.querySelector(s);if(e){var r=e.getBoundingClientRect();if(r.height>0&&r.top<140&&r.bottom>y)y=r.bottom;}});}catch(e){}return y;}
function next(){
 if(showing||!Q.length)return;if(typeof document==='undefined'||!document.body)return;
 if(busyNow()){setTimeout(next,900);return;}
 showing=true;var it=Q.shift();
 if(!host||!host.parentNode){host=document.createElement('div');host.id='iqg-fb';host.setAttribute('aria-live','polite');host.setAttribute('role','status');document.body.appendChild(host);}
 var ty=topPx();host.style.top=ty?(ty+6)+'px':'';
 var p=document.createElement('div');p.className='iqg-pill iqg-k-'+it.k;p.innerHTML=pillHTML(it);host.appendChild(p);
 if((it.k==='level'||it.k==='badge')&&!reduced()){try{navigator.vibrate&&navigator.vibrate(12);}catch(e){}}
 setTimeout(function(){p.classList.add('out');setTimeout(function(){if(p.parentNode)p.parentNode.removeChild(p);showing=false;next();},reduced()?0:220);},it.ms);}

/* ---------- 11 · compact indicator + achievements panel ---------- */
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');}
function dateStr(t){try{return new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});}catch(e){return ymd(new Date(t));}}
function cardNode(){
 var s=load(),L=lvInfo(s.xp),m=metrics(s),un=Object.keys(s.unlocked).length;
 var b=document.createElement('button');b.type='button';b.className='iqg-card';
 b.setAttribute('aria-label','Achievements. Level '+L.level+', '+fmt(s.xp)+' XP, '+m.streakNow+' day streak, '+un+' of '+BADGES.length+' badges');
 b.innerHTML='<span class="iqg-lv">'+svg('trophy','iqg-pi iqg-cup')+'<small>LV</small>'+L.level+'</span>'
  +'<span class="iqg-mid"><span class="iqg-xp"><b>'+fmt(s.xp)+' XP</b><i>'+(L.max?'Max level':fmt(L.left)+' to Lv '+(L.level+1))+'</i></span>'
  +'<span class="iqg-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+L.pct+'"><i style="width:'+L.pct+'%"></i></span></span>'
  +'<span class="iqg-st'+(m.streakNow>0?' on':'')+'" title="Current streak (best '+m.streakBest+')">'+svg('flame','iqg-pi')+'<b>'+m.streakNow+'</b></span>'
  +'<span class="iqg-ac">'+svg('trophy','iqg-pi')+'<b>'+un+'/'+BADGES.length+'</b></span>';
 b.addEventListener('click',openPanel);return b;}
/* merged into the bars that are already there: inside the Home "today" card (replacing its old level/streak chips) and at the foot of the Progress-report box */
function inject(){try{
 /* the level / XP / certificate bar is shown on Home only, not inside folders */
 var ts=document.querySelectorAll('.hero-home .card.today:not(.fcard)');
 for(var j=0;j<ts.length;j++){var t=ts[j];if(!t.querySelector(':scope > .iqg-card')){var d=cardNode();d.classList.add('in-today');t.appendChild(d);t.classList.add('iqg-m');}}}catch(e){}}
var PN=null,lastFocus=null;
function badgeNode(b,s,m){
 var u=s.unlocked[b.id],v=Math.min(m[b.m]||0,b.n),pc=Math.floor(v/b.n*100);
 var d=document.createElement('div');d.className='iqg-b '+(u?'on':'off');d.style.setProperty('--bh',CATHUE[b.c]);d.setAttribute('role','listitem');
 d.innerHTML='<span class="iqg-bi">'+medal(b,56,!!u)+'</span><b>'+b.t+'</b><span class="iqg-bd">'+b.d+'</span>'
  +'<span class="iqg-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+b.n+'" aria-valuenow="'+v+'"><i style="width:'+pc+'%"></i></span>'
  +'<span class="iqg-bt">'+(b.lv?'Level '+v+'/'+b.n:fmt(v)+'/'+fmt(b.n)+' '+b.u)+'</span>'
  +'<span class="iqg-bs">'+(u?'Unlocked \u00b7 '+dateStr(u.t)+(u.up?' (from your existing progress)':''):'Locked')+'</span>';
 return d;}
function paintPanel(){
 if(!PN)return;var s=load(),L=lvInfo(s.xp),m=metrics(s),un=Object.keys(s.unlocked).length,body=PN.querySelector('.iqg-body');
 body.innerHTML='';
 var sum=document.createElement('div');sum.className='iqg-sum';
 sum.innerHTML='<div class="iqg-sl"><span class="iqg-lv big"><small>LEVEL</small>'+L.level+'</span><div class="iqg-sx"><b>'+fmt(s.xp)+' XP</b><span>'+(L.max?'Maximum level reached. XP keeps counting.':'Next level at '+fmt(L.next)+' XP \u00b7 '+fmt(L.left)+' to go')+'</span></div></div>'
  +'<span class="iqg-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+L.pct+'"><i style="width:'+L.pct+'%"></i></span>'
  +'<div class="iqg-sr"><span>'+svg('flame','iqg-pi')+'<b>'+m.streakNow+'</b> day streak</span><span>Best <b>'+m.streakBest+'</b></span><span>'+svg('trophy','iqg-pi')+'<b>'+un+'/'+BADGES.length+'</b> badges</span></div>';
 body.appendChild(sum);
 CATS.forEach(function(c){var list=BADGES.filter(function(b){return b.c===c.id;}),n=list.filter(function(b){return s.unlocked[b.id];}).length;
  var sec=document.createElement('section');sec.className='iqg-cat';
  var h=document.createElement('h3');h.innerHTML=c.t+'<em>'+n+'/'+list.length+'</em>';sec.appendChild(h);
  var g=document.createElement('div');g.className='iqg-grid';g.setAttribute('role','list');list.forEach(function(b){g.appendChild(badgeNode(b,s,m));});sec.appendChild(g);body.appendChild(sec);});}
function closePanel(){if(!PN)return;document.removeEventListener('keydown',onKey,true);PN.remove();PN=null;try{lastFocus&&lastFocus.focus&&lastFocus.focus();}catch(e){}}
function onKey(e){if(e.key==='Escape'){e.stopPropagation();closePanel();}}
function openPanel(){
 if(PN)return;lastFocus=document.activeElement;seed();
 PN=document.createElement('div');PN.className='iqg-ov';PN.setAttribute('role','dialog');PN.setAttribute('aria-modal','true');PN.setAttribute('aria-label','Achievements');
 PN.innerHTML='<div class="iqg-scrim"></div><div class="iqg-sheet"><div class="iqg-hd"><b>Achievements</b><button type="button" class="iqg-x" aria-label="Close">\u2715</button></div><div class="iqg-body"></div></div>';
 PN.querySelector('.iqg-scrim').addEventListener('click',closePanel);PN.querySelector('.iqg-x').addEventListener('click',closePanel);
 document.body.appendChild(PN);document.addEventListener('keydown',onKey,true);paintPanel();try{PN.querySelector('.iqg-x').focus();}catch(e){}}
function refreshUI(){try{var cs=document.querySelectorAll('.iqg-card');for(var i=0;i<cs.length;i++){var n=cardNode();n.className=cs[i].className;cs[i].replaceWith(n);}paintPanel();}catch(e){}}

/* ---------- 12 · boot ---------- */
var ra=0;
function boot(){try{new MutationObserver(function(){if(ra)return;ra=requestAnimationFrame(function(){ra=0;inject();});}).observe(document.body,{childList:true,subtree:true});}catch(e){}
 var tries=0;(function wait(){if(seed()||++tries>40){catchup();inject();return;}setTimeout(wait,250);})();}
function catchup(){try{load();if(!S.seeded)return;var nb=evalBadges(true);if(nb.length){save();feed([{k:'badge',b:nb,ms:3300,up:1}]);refreshUI();}}catch(e){}}
if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();}

window.IQG={word:word,lesson:lesson,quiz:quiz,test:test,flow:flow,card:card,openPanel:openPanel,levelOf:levelOf,need:need,lvInfo:lvInfo,streakOf:streakOf,longestOf:longestOf,
 metrics:function(){return metrics(load());},state:function(){return JSON.parse(JSON.stringify(load()));},badges:BADGES,cats:CATS,REWARDS:REWARDS,seed:seed,
 _eval:function(){load();var r=evalBadges(false).map(function(b){return b.id;});save();return r;},
 _clock:function(f){NOW=f||function(){return new Date();};}};
})();
