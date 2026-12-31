
(function(){
var TRY=/iqi-chip|vfl-opt|iqs-tab|tm-tab|mpx-tab|mcat-h|ln-arrow|fc-arrow|vfl-sty|\.qzmini|\.qg/,F='.folder.fixed',M='.mdrawer ',OS=[F,'.linkbtn|Open Set 1'],P=OS.concat('button|Start studying'),FL=OS.concat('button|Flash Cards'),QR=[F,'.iqq-open'],SP=[F,'.iqsp-open'],PD=[F,'.pdfb'],QZ=[F,'.mttog|Quiz'],AP=['.menubtn',M+'.mcat-h|Appearance'],LR=['.menubtn',M+'.mcat-h|Learning'];
/* chapter: name, theme, icon, steps [target "css|text", title, text, screen] */
var CH=[
['Home screen','glass','home',[
['.brand','IQRA VOCAB','Tap this name from any screen to come back home.','home'],
['.menubtn','Menu','All settings and extra tools are inside this button.'],
['.iqi-bell','Notifications','Word of the day, verse, Hadith and admin messages arrive here.'],
[F,'Word folders','Each book is one folder. The circle shows how much you have learned.'],
['.misc-fold','Miscellaneous','Idioms, synonyms, antonyms and spelling. Learn first, then practise.'],
['.qb-fold','Q. Bank','Practise questions from real exams.'],
['.gra-fold','GRE Analogy','Learn and practise word pairs.']]],
['Inside a folder','glass','folder',[
['.iqq-open','Quick revision','See all words as cards and revise fast.',F],
['.iqsp-open','Smart practice','Mixed questions that help you remember better.'],
['.iqvf-slot','Vocab Flow','Words, meanings and examples play by themselves.'],
['.pdfb','PDF','Pick sets and a design, press Generate, then Save.'],
['.wsb','Worksheet','Make a sheet to print and practise by hand.'],
['.iqc-mb','Mistake notebook','Words you got wrong are kept here.'],
['.iqc-ddb','Progress report','See your progress set by set.'],
['.iqc-gc','Certificate','Pass the mastery test of a set to get a certificate.'],
['.mttog','Table matching','Switch it on to match words with meanings.'],
['.backbtn','Go back','Tap here to go one step back.']]],
['Lesson card','glass','card',[
['.lb-b.new','New word','Tap this when the word is new to you.',P],
['.lb-b.learn','Still learning','Tap this to see the word again soon.'],
['.lb-b.know','I know this','Tap this when you are sure about the word.'],
['.iqpic-slot','Word picture','The picture helps you remember. Tap it to see it big.'],
['.ln-arrow.r','Next word','Move to the next word.']]],
['Flash cards','glass','layers',[
['.fc-again','Still learning','Think of the meaning first. Not sure? Tap here.',FL],
['.btn.primary|Got it','Got it','Tap here when you remembered the word.'],
['.fc-arrow.r','Next card','Go to the next card.']]],
['Quick revision','glass','bolt',[
['.qg','Settings','Choose what each card shows, such as Bangla and examples.',QR],
['.iqp-hit|Unread','Filters','See all, unread, read or saved words.'],
['.iqp-hit|Mark read','Mark read','Mark a word after you revise it.'],
['.bm','Save','Keep a hard word in your saved list.'],
['.iqq-pa','Practise','Answer questions on these words.']]],
['Smart practice','glass','target',[
['.op','Choose an answer','Read the question and tap the best option.',SP],
['.sx','Close','Tap here to leave practice.']]],
['PDF maker','glass','file',[
['.mpx-tab|Select','1. Select','Pick the book and the sets you want.',PD],
['.mpx-tab|Design','2. Design','Choose how the pages look.'],
['.mpx-tab|Content','3. Content','Choose what goes inside.'],
['.mpx-tab|Book','4. Book','Set up the book, then generate and save.']]],
['Top of home','glass','home',[
['.sico','Search','Find any word from every book.','home'],
['.iqb-top','Saved items','Open the words you saved.'],
['.card.clk','Study clock','Tap it to see how long you studied.'],
['.btn.primary|Start review','Start review','Revise the words that are due today.'],
['.iqg-card','Your level','Study daily to earn points, streaks and badges.']]],
['Notifications','glass','bolt',[
['.iqi-chip|Words','Words','See the daily word messages.',['.iqi-bell']],
['.iqi-chip|Verse','Verse and Hadith','Read the daily verse and Hadith.'],
['.iqi-chip|Notices','Notices','News from the admin.'],
['.iqi-chip|Articles','Articles','Longer lessons to read.'],
['.iqi-star','Save a message','Tap the star to keep it.'],
['.iqi-shr','Share','Send it to a friend.']]],
['Study report','glass','target',[
['.tm-tab|Daily','Daily','How much you studied today.',['.card.clk']],
['.tm-tab|Weekly','Weekly','Compare the days of this week.'],
['.tm-tab|Monthly','Monthly','See the whole month.'],
['.tm-tab|Yearly','Yearly','See your long journey.']]],
['Vocab Flow','glass','layers',[
['.vfl-sty','Pick a style','Choose how the words move on the screen.',[F,'.iqvf-slot']],
['.vfl-setbtn','Pick a set','Choose which words will play.'],
['.vfl-th','Pick a look','Choose a colour look you like.'],
['.vfl-x','Close','Tap here to go back.']]],
['Folder quiz','glass','target',[
['.qzset','Pick sets','Choose one or more sets for the quiz.',[F,'.mttog|Quiz']],
['.qzmini|All','All or none','Select every set in one tap.']]],
['Miscellaneous','glass','folder',[
['.mi-go','Start','Continue your next task here.',['.misc-fold']],
['.mi-qc|Review','Review','Practise again what you missed.'],
['.mi-qc|Saved','Saved','Items you saved are here.'],
['.gra-tile','Topics','Open a topic: read the lesson, then practise.']]],
['Q. Bank','glass','file',[
['.qb-sub','Question folders','Pick a type of exam and practise its questions.',['.qb-fold']]]],
['GRE Analogy','glass','card',[
['.gra-tile','Tests','Open a test to study its word pairs.',['.gra-fold']],
['.gra-aa','Text size','Make the letters bigger or smaller.'],
['.gra-qzb','Quiz','Test yourself with timed questions.'],
['.pdfb|Quiz PDF','Quiz PDF','Make a printable quiz.'],
['.iqc-mb|Mistake','Mistake notebook','Look again at wrong answers.']]],
['Inside the menu','glass','gear',[
[M+'.mrow|Dark mode','Dark mode','Comfortable for reading at night.',AP],
[M+'.mtheme','Colour theme','Choose the colour of the app.'],
[M+'.mvf','Change font','Pick fonts you read easily.'],
[M+'.mrow|Meaning under each','Meaning under words','Shows a small meaning under each choice.',LR],
[M+'.mrow|Bangla meaning','Bangla meaning','Adds Bangla under each choice.'],
[M+'.mrow|Show pronunciation','Pronunciation','Shows how to say the word.']]],
['Picture gallery','glass','card',[
['.iqpic-tile','Word pictures','Every word has a picture. Tap one to see it big.',['.menubtn',M+'.mcat-h|Picture gallery']],
['button|Wide','Picture shape','Choose wide or square pictures.'],
['button|B & W','Colour','See them in colour or black and white.'],
['.iqpic-print','Print','Make a picture album to print.']]],
['Tags','glass','file',[
['.iqtg-row|Live MCQ','Exam words','Open a tag to see all its words.',['.menubtn',M+'.mcat-h|Library',M+'.mrow.mtg']],
['.iqtg-row|1-star','Star words','More stars mean the word came in more exams.'],
['.iqb-x','Close','Tap here to go back.']]],
['Worksheet','glass','file',[
['.wsp-btn','Choose sets','Pick the sets for your sheet.',[F,'.wsb']],
['.vc-chip.ws-ex|Fill','Exercises','Turn each exercise on or off.'],
['.vc-sw|Answer key','Answer key','Add the answers at the end.'],
['.vc-chip|Maroon','Colour','Pick the colour of the sheet.']]],
['Set up a quiz','glass','target',[
['.qztype','Question types','Choose what kind of questions you want.',QZ],
['button|Standard','Speed','Choose how much time each question gets.'],
['.btn.primary|Start quiz','Start','Tap here when you are ready.']]],
['Taking a quiz','glass','bolt',[
['.vfl-opt','Answer','Read the question and tap your answer.',QZ.concat('.btn.primary|Start quiz')],
['.ex-btn|Skip','Skip','Not sure? Go to the next question.'],
['.iqex-sw','Explanation','On: after each answer you see the picture and both meanings. Off: go straight to the next question.'],
['.pv-gear','Quiz settings','Change how the quiz looks.'],
['.ex-btn|End quiz','End quiz','Stop here and see your result.']]],
['Playing Vocab Flow','glass','layers',[
['.pv-cb','Player buttons','Control the show from this bar.',[F,'.iqvf-slot','.vfl-setbtn','.vfl-setlist .qzset','.vfl-start']],
['.pv-gear','Show settings','Change speed, sound and look while it plays.']]],
['PowerPoint','glass','layers',[
['.ipp-box .ipp-top b','PowerPoint','Make slides of your words, then play them or save them.',['.menubtn',M+'.mcat-h|PowerPoint']],
['.ipp-box summary|Choose words','Choose words','Pick the sets and words. Below it, pick a design.'],
['.ipp-foot button|Play slideshow','Play slideshow','The slides play on your screen.'],
['.ipp-foot button|Save card','Save card','Save one word card as a picture.'],
['.ipp-foot button|Save .pptx','Save .pptx','Download a PowerPoint file. This needs internet.']]],
['Menu and settings','glass','gear',[
[M+'.mcat-h|Library','Library','Open it to find your tags, motivation and word collections.','menu'],
[M+'.mcat-h|Master PDF','Master PDF engine','Make a PDF of a whole book or only the sets you choose.'],
[M+'.mcat-h|Picture gallery','Picture gallery','See word pictures, zoom, download or print them.'],
[M+'.mcat-h|Learning','Learning','Turn meanings, hints and pronunciation on or off.'],
[M+'.mcat-h|Appearance','Appearance','Dark mode, colours, text size and fonts.'],
[M+'.mcat-h|Sound','Sound and motivation','Control sounds, celebrations and motivation cards.'],
[M+'.mcat-h|Reminders','Reminders','Get a daily reminder to study.'],
[M+'.mcat-h|Get the app','Get the app','Install it on your phone or computer.'],
[M+'.mcat-h|Your data','Your data','Back up and restore. Be careful: Reset erases your progress.'],
[M+'.mcat-h|Support','Support','Ask a question or report a problem to the admin.']]]];
var AD=['Admin guide','glass','shield',[
['','Welcome, admin','Only a signed-in admin can see this chapter.','menu'],
[M+'button|Admin centre','Admin centre','All admin tools are here. A master admin also finds Settings inside.'],
[M+'button|Admin access','Admin access','See who signed in, unlock sets and give permission.'],
[M+'button|Quiz studio','Quiz studio','Build a quiz, tick the right answers and share the link.'],
[M+'button|Support centre','Support centre','Reply to chats and block a user if needed.'],
['','Notices and articles','Use the admin panel in Notifications to send messages or publish articles.']]];
var ADS=[AD,
['Admin centre tools','glass','shield',[
['.adm-hubb|Activity','Activity alerts','See what users are doing.',['.menubtn','button|Admin centre']],
['.adm-hubb|Award','Award holders','See who earned an award.'],
['.adm-hubb|Unlock','Unlock sets','Open locked sets for a user.'],
['.adm-hubb|Send notific','Send a notice','Write a message for all users.'],
['.adm-hubb|Publish','Publish an article','Write and publish a longer lesson.'],
['.adm-hubb|Contribute','Contribute invite','Only you choose when to send this invitation.']]],
['Users and access','glass','shield',[
['.iqua-q','Find a user','Search by email.',['.menubtn','button|Admin access']],
['.adm-btn|Add','Add an admin','Type an email and add it.'],
['.adm-btn|Refresh','Refresh','Load the newest list.']]],
['Support centre','glass','shield',[
['.iqs-tab|Chats','Chats','Read and answer user chats.',['.menubtn','button|Support centre']],
['.iqs-tab|New message','New message','Send a message to any user.'],
['.iqs-tab|Blocked','Blocked','Unblock a user here.'],
['.iqs-tab|People','People','See users and their history.'],
['.iqs-tab|Settings','Settings','Choose reply rules and how long chats stay.']]]];
function isAdm(){try{var A=window.IQADM;return !!(A&&((A.isMaster&&A.isMaster())||(A.unlocked&&A.unlocked())));}catch(e){return false;}}
function open_(e){if(!e.offsetHeight)return false;for(var p=e.parentElement;p&&p!==document.body;p=p.parentElement){var c=getComputedStyle(p);if(c.visibility==='hidden'||c.opacity==='0'||(p.offsetHeight<4&&c.overflowY!=='visible'))return false;if(c.position==='fixed'||c.position==='absolute')break;}return true;}
function q(s){if(!s)return null;var p=s.split('|'),l=document.querySelectorAll(p[0]);for(var i=0;i<l.length;i++)if(l[i].getClientRects().length&&open_(l[i])&&(!p[1]||l[i].textContent.indexOf(p[1])>-1))return l[i];return null;}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function btn(c,x,f){var b=el('button',c,x);b.type='button';b.onclick=f;return b;}
function wait(ms){return new Promise(function(r){setTimeout(r,ms);});}
var IC={home:'M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6',folder:'M3 7h6l2 2h10v10H3z',gear:'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4',shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',card:'M5 4h14v16H5zM8 9h8M8 13h8M8 17h4',layers:'M12 4l9 5-9 5-9-5zM3 14l9 5 9-5',bolt:'M13 3L5 14h6l-1 7 9-12h-6z',target:'M12 3a9 9 0 100 18 9 9 0 100-18M12 8a4 4 0 100 8 4 4 0 100-8',file:'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6',map:'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14'};
function ico(k){var NS='http://www.w3.org/2000/svg',w=el('span','ic'),v=document.createElementNS(NS,'svg'),p=document.createElementNS(NS,'path');v.setAttribute('viewBox','0 0 24 24');p.setAttribute('d',IC[k]);v.appendChild(p);w.appendChild(v);return w;}
function load(){try{return JSON.parse(localStorage.getItem('iqt-p')||'{}');}catch(e){return {};}}
function save(k,v){var o=load();o[k]=Math.max(o[k]||0,v);try{localStorage.setItem('iqt-p',JSON.stringify(o));}catch(e){}}
var css=el('style');css.textContent=
'.iqt{position:fixed;inset:0;z-index:2147483647;font:15px/1.55 Inter,system-ui,sans-serif}*{box-sizing:border-box}button{font:600 14px/1 Inter,system-ui,sans-serif;cursor:pointer;border:0;border-radius:12px;padding:12px 14px}button:focus-visible{outline:3px solid #60a5fa}'+
/* one look: cream frosted glass */
'.glass{--c:#2b2118;--bg:linear-gradient(160deg,rgba(255,252,243,.86),rgba(250,240,218,.78));--bd:1px solid rgba(255,255,255,.95);--sh:0 22px 50px rgba(43,27,12,.35),inset 0 1px 0 #fff,inset 0 0 0 1px rgba(185,138,46,.28);--a:#b98a2e;--nb:#fff;--nc:#2b2118;--bb:rgba(255,255,255,.32);--bc:#4a3726;--dim:rgba(36,26,16,.56);--ring:0 0 0 2px #fff8e6,0 0 0 4px #b98a2e,0 0 28px rgba(231,190,100,.75)}'+
'svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.ic{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#f3e6c8;color:#6e1e3a;flex:none}.ch .ic{width:30px;height:30px}.ch .ic svg{width:17px;height:17px}'+
'.hole{position:fixed;border-radius:16px;pointer-events:none;box-shadow:var(--ring),0 0 0 200vmax var(--dim);transition:all .6s cubic-bezier(.22,1,.36,1)}'+
'.card,.lib{position:fixed;color:var(--c);background:var(--bg);border:var(--bd);box-shadow:var(--sh);border-radius:24px;backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%)}'+
'.card{width:min(90vw,340px);padding:18px;transition:left .65s cubic-bezier(.22,1,.36,1),top .65s cubic-bezier(.22,1,.36,1)}'+
'.arrow{position:absolute;width:16px;height:16px;transform:rotate(45deg);background:var(--a);border-radius:3px;transition:left .5s}'+
'.in{animation:in .45s ease both}@keyframes in{from{opacity:0;transform:translateY(8px)}}'+
'.ch{display:flex;gap:10px;align-items:center;color:var(--a);font-weight:700;font-size:12px}.ch span:last-child{margin-left:auto}'+
'h3{margin:10px 0 4px;font-size:20px;letter-spacing:-.2px}p{margin:0 0 12px}'+
'.dots{display:flex;gap:4px;margin-bottom:14px}.dots i{flex:1;height:5px;border-radius:9px;background:rgba(148,163,184,.4)}.dots i.on{background:var(--a)}'+
'.row{display:flex;gap:8px}.row button{background:var(--bb);color:var(--bc);border:1px solid #fff}.row button.n{flex:1;background:var(--nb);color:var(--nc);box-shadow:0 6px 16px rgba(90,62,20,.22)}.link{background:none;color:var(--c);opacity:.75;padding:12px 0 0;margin-right:18px}'+
'.try{position:fixed;border-radius:16px;background:transparent;border:2px dashed #fff;animation:tr .9s ease infinite alternate}@keyframes tr{to{box-shadow:0 0 0 8px rgba(231,190,100,.45)}}.hint{font-weight:700;color:#7a5513}.tap{position:fixed;width:52px;height:52px;margin:-26px;border-radius:50%;border:3px solid #fff;animation:tp .5s ease infinite alternate}@keyframes tp{to{transform:scale(.55);background:#93c5fdaa}}'+
'.back{position:fixed;inset:0;background:rgba(36,26,16,.56)}.lib{left:5vw;right:5vw;top:6vh;max-width:420px;max-height:88vh;overflow:auto;margin:auto;padding:22px}'+
'.tile{display:flex;gap:14px;align-items:center;width:100%;text-align:left;margin-top:12px;padding:16px;border-radius:20px}.tile b{font-size:26px}.tile span:not(.ic){flex:1}.tile small{display:block;font-weight:500;opacity:.8;margin-top:6px}.tile em{display:block;height:5px;margin-top:8px;border-radius:9px;background:rgba(148,163,184,.45)}.tile em i{display:block;height:100%;border-radius:9px;background:var(--a)}'+
'.tile{background:rgba(255,255,255,.62);color:#2b2118;border:1px solid rgba(185,138,46,.25)}'+
'@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}';
var tries=0,fresh=false,host,ov,hole,card,arrow,body,cur,n=0,auto=false,timer,busy=false,run=0;
var keep;function mount(){var p=document.fullscreenElement||document.documentElement;if(host&&(host.parentNode!==p||p.lastElementChild!==host))p.appendChild(host);}
function close(){clearInterval(keep);run++;clearTimeout(timer);busy=false;if(host)host.remove();host=ov=null;} window.__iqTour=function(){if(!host||!host.isConnected)return false;close();return true;};
function shell(theme){close();host=el('div');var root=host.attachShadow({mode:'open'});ov=el('div','iqt '+theme);ov.setAttribute('role','dialog');root.appendChild(css.cloneNode(true));root.appendChild(ov);document.documentElement.appendChild(host);keep=setInterval(function(){if(!host||!card)return;if(host.parentNode!==(document.fullscreenElement||document.documentElement)||(tries<4&&document.elementFromPoint(3,innerHeight/2)!==host)){tries++;mount();}},350);['click','pointerdown','touchstart'].forEach(function(t){host.addEventListener(t,function(e){e.stopPropagation();});});var v=document.querySelector('.iqt-i');if(v)v.remove();}
function menuOpen(){var m=document.querySelector('.mdrawer');return !!(m&&!m.hidden&&m.classList.contains('show'));}
function closeMenu(){if(menuOpen()){var s=document.querySelector('.mdrawer .mscrim');if(s)s.click();}}
function list(){auto=false;self_=false;shell('glass');ov.appendChild(el('div','back'));var c=el('div','lib in'),p=load();c.appendChild(el('h3',null,'App tour'));var all=CH.concat(isAdm()?ADS:[]),sum=0,got=0;all.forEach(function(x){sum+=x[3].length;got+=Math.min(p[x[0]]||0,x[3].length);});c.appendChild(el('p',null,'Choose a chapter. The guide will take you there and show you. You have learned '+got+' of '+sum+' steps.'));
CH.concat(isAdm()?ADS:[]).forEach(function(ch){var total=ch[3].length,d=Math.min(p[ch[0]]||0,total),b=btn('tile '+ch[1],null,function(){start(ch,d<total?d:0);}),t=el('span',null,ch[0]),bar=el('em'),f=el('i');f.style.width=d/total*100+'%';bar.appendChild(f);t.appendChild(el('small',null,d>=total?'Completed ✓':d+' of '+total+' steps done'));t.appendChild(bar);b.appendChild(ico(ch[2]));b.appendChild(t);c.appendChild(b);});
c.appendChild(btn('link','Close',close));ov.appendChild(c);}
function popup(){var l=document.querySelector('.iqw-later');if(l)l.click();}
async function home(){popup();closeMenu();['.ex-btn|End quiz','.ipp-top button','.pv-x','.qx','.vc-x','.sx','.v56-back','.iqi-x','.vfl-x','.wpx','.iqpic-gx','.iqb-x','.adm-x','.iqs-x','.q-btn|Close','.v70-qzx'].forEach(function(c){var e=q(c);if(e)e.click();});document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await wait(500);var b=q('.brand');if(b)b.click();await wait(900);for(var n2=0;n2<3&&!q('.misc-fold');n2++){var bk=q('.backbtn')||q('.brand');if(bk)bk.click();await wait(800);}['qb-root','pvw-root','misc-root'].forEach(function(id){var r=document.getElementById(id);if(r&&!r.hidden){var bk=r.querySelector('.backbtn');if(bk)bk.click();setTimeout(function(){if(!r.hidden){r.hidden=true;document.documentElement.classList.remove('gra-open');}},700);}});await wait(900);if(host&&!host.isConnected)document.documentElement.appendChild(host);}
function start(ch,at){if(ADS.indexOf(ch)>-1&&!isAdm())return;closeMenu();shell(ch[1]);cur=ch;hole=el('div','hole');hole.style.cssText='left:50%;top:50%;width:0;height:0';card=el('div','card');arrow=el('div','arrow');body=el('div');card.appendChild(arrow);card.appendChild(body);card.style.cssText='left:5vw;top:'+innerHeight+'px';ov.appendChild(hole);ov.appendChild(card);var me=run;fresh=true;home().then(function(){if(me===run)show(at);});}
async function tap(t){var e=q(t);if(!e)return;var r=e.getBoundingClientRect(),d=el('div','tap');d.style.left=r.left+r.width/2+'px';d.style.top=r.top+r.height/2+'px';spot(r);ov.appendChild(d);await wait(900);d.remove();e.click();await wait(1100);}
function spot(r){hole.style.cssText='left:'+(r.left-6)+'px;top:'+(r.top-6)+'px;width:'+(r.width+12)+'px;height:'+(r.height+12)+'px';}
/* the card travels to sit beside the highlighted control */
function place(t){var W=innerWidth,H=innerHeight,w=card.offsetWidth,h=card.offsetHeight,x=(W-w)/2,y=(H-h)/2,side='';
 if(t){var r=t.getBoundingClientRect();spot(r);x=Math.max(10,Math.min(W-w-10,r.left+r.width/2-w/2));
  if(H-r.bottom>h+30){y=r.bottom+22;side='top';}else if(r.top>h+30){y=r.top-h-22;side='bottom';}else y=H-h-12;
  arrow.style.left=Math.max(22,Math.min(w-38,r.left+r.width/2-x-8))+'px';}
 else hole.style.cssText='left:50%;top:50%;width:0;height:0';
 arrow.style.display=side?'':'none';arrow.style.top=side==='top'?'-8px':'auto';arrow.style.bottom=side==='bottom'?'-8px':'auto';card.style.left=x+'px';card.style.top=y+'px';}
async function show(i){if(busy||!ov)return;busy=true;clearTimeout(timer);var me=run,st=cur[3],s=st[i];n=i;
 var need=null;for(var k=i;k>=0;k--)if(st[k][3]){need=st[k][3];break;}
 if(need!=='menu'&&!(Array.isArray(need)&&need[0]==='.menubtn'))closeMenu();
 if(need==='menu'){if(!menuOpen())await tap('.menubtn');}
 else if(need==='home'){if(!q(F))await tap('.brand');}
 else if(Array.isArray(need)){if(fresh||!q(s[0])){await home();for(var j=0;j<need.length&&me===run&&(!q(s[0])||(fresh&&!/mcat-h/.test(need[j])));j++)await tap(need[j]);}}
 else if(need&&!q(st[0][0])){if(!q(need))await tap('.brand');await tap(need);}
 fresh=false;if(me!==run)return;
 popup();var t=q(s[0]);if(t){t.scrollIntoView({block:'center',behavior:'instant'});await wait(400);t=q(s[0]);if(t)t.scrollIntoView({block:'center',behavior:'instant'});}
 if(me!==run)return;
 mount();
 tries=0;body.textContent='';body.className='';void body.offsetWidth;body.className='in';
 var head=el('div','ch');head.appendChild(ico(cur[2]));head.appendChild(el('span',null,cur[0]));head.appendChild(el('span',null,'Step '+(i+1)+' of '+st.length));body.appendChild(head);
 body.appendChild(el('h3',null,s[1]));body.appendChild(el('p',null,s[2]+(s[0]&&!t?' (This button is not on this screen now.)':'')));
 var dots=el('div','dots');st.forEach(function(x,j){dots.appendChild(el('i',j<=i?'on':''));});body.appendChild(dots);
 var row=el('div','row');var old=ov.querySelector('.try');if(old)old.remove();
 if(t&&TRY.test(s[0])){var hint=el('p','hint','Your turn: tap the glowing button.');body.appendChild(hint);var pad=btn('try',null,function(){var e=q(s[0]);if(e)e.click();pad.remove();hint.textContent='✓ Well done!';setTimeout(function(){if(ov){if(document.documentElement.lastElementChild!==host)document.documentElement.appendChild(host);var x=q(s[0]);if(x)spot(x.getBoundingClientRect());}},600);});pad.setAttribute('aria-label',s[1]);var r=t.getBoundingClientRect();pad.style.cssText='left:'+(r.left-6)+'px;top:'+(r.top-6)+'px;width:'+(r.width+12)+'px;height:'+(r.height+12)+'px';ov.appendChild(pad);}
 if(i)row.appendChild(btn('','Back',function(){auto=false;show(i-1);}));
 row.appendChild(btn('n',i<st.length-1?'Got it, next':'Finish',next));row.appendChild(btn('',auto?'❚❚ Pause':'▶ Auto',function(){auto=!auto;show(n);}));body.appendChild(row);
 body.appendChild(btn('link','All chapters',function(){closeMenu();list();}));body.appendChild(btn('link','Exit tour',function(){if(self_){self_=false;try{localStorage.setItem('iqt-x',String((+localStorage.getItem('iqt-x')||0)+1));}catch(e){}}closeMenu();close();}));
 place(t);save(cur[0],i);busy=false;if(auto)timer=setTimeout(next,Math.max(3500,s[2].length*75));}
function next(){if(busy)return;if(n<cur[3].length-1)return show(n+1);save(cur[0],cur[3].length);closeMenu();if(self_){self_=false;close();home();}else list();}
document.addEventListener('keydown',function(e){if(ov&&e.isTrusted&&e.key==='Escape'){e.stopPropagation();closeMenu();close();}},true);
var look=el('style');look.textContent='.iqt-go{display:flex;gap:12px;align-items:center;width:100%;margin:12px 0;padding:14px 16px;border:1px solid rgba(185,138,46,.35);border-radius:20px;background:rgba(255,250,238,.9);color:#2b2118;font:inherit;text-align:left;cursor:pointer}.iqt-go b,.iqt-go small{display:block;color:#2b2118}.iqt-go small{opacity:.7}.iqt-go .ic{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#f3e6c8;color:#6e1e3a}.iqt-go svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}';document.head.appendChild(look);
function slot(){var mb=document.querySelector('.mdrawer .mbody');if(!mb||mb.querySelector('.iqt-go'))return;var b=btn('iqt-go',null,function(){closeMenu();setTimeout(list,350);}),t=el('span');t.appendChild(el('b',null,'Tutorial'));t.appendChild(el('small',null,'Learn every part, step by step'));b.appendChild(ico('map'));b.appendChild(t);mb.appendChild(b);}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.menubtn'))[60,600].forEach(function(ms){setTimeout(slot,ms);});},true);
/* plays one unfinished chapter by itself: at most once a week, only when the home screen is left untouched; closing it twice turns this off */
var self_=false,touched=Date.now();
['pointerdown','keydown','wheel','touchstart'].forEach(function(k){addEventListener(k,function(){touched=Date.now();},{capture:true,passive:true});});
function autoTour(){try{
 if(Date.now()-touched<10000||ov||location.search||location.hash||document.hidden||!q(F)||q('.iqw-ov')||menuOpen())return;
 var last=+localStorage.getItem('iqt-auto')||0,off=+localStorage.getItem('iqt-x')||0;
 if(off>=2||Date.now()-last<6048e5)return;
 var p=load(),ch=[CH[0],CH[1],CH[CH.length-2]].filter(function(c){return (p[c[0]]||0)<c[3].length;})[0];if(!ch)return;
 localStorage.setItem('iqt-auto',String(Date.now()));offer(ch);}catch(e){}}
function offer(ch){
 var box=document.createElement('div'),t=document.createElement('span');t.textContent='Take a quick tour of the app?';
 box.setAttribute('role','status');box.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));max-width:420px;margin:0 auto;z-index:2147483000;display:flex;gap:8px;align-items:center;padding:12px 14px;border-radius:18px;background:#fffaf0;color:#2b2118;border:1px solid #e2cf9f;box-shadow:0 10px 30px rgba(0,0,0,.18);font:600 14px/1.35 system-ui';
 t.style.flex='1';box.appendChild(t);
 [['Start',function(){auto=true;self_=true;start(ch,0);}],['Skip',function(){}]].forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x[0];b.style.cssText='padding:8px 14px;border-radius:12px;border:1px solid #e2cf9f;background:#fff;color:inherit;font:inherit';b.onclick=function(){box.remove();x[1]();};box.appendChild(b);});
 document.body.appendChild(box);setTimeout(function(){box.remove();},9000);}
var tries_=0,iv=setInterval(function(){if(++tries_>30||ov){clearInterval(iv);return;}autoTour();},4000);
window.IQTOUR={open:list,auto:autoTour};
})();
