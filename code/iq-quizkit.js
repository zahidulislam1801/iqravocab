/* =====================================================================================================
   IQRA QUIZ KIT v3  -  READ THIS FIRST (written for any future Claude chat or developer)
   =====================================================================================================
   WHAT THIS IS
   One GitHub repo (index.html = the whole IQRA VOCAB app) feeds TWO websites:
     1) MAIN SITE   iqravocab.pages.dev   the full vocabulary app. Master admins get "Quiz studio" in Admin centre
                    (hubModal) and extra ADMIN options inside the app's own PDF tool (see "PDF TOOL ADMIN OPTIONS").
     2) QUIZ SITE   iqraquiz.pages.dev    a tiny page that only runs quizzes opened with a private link
                    https://iqraquiz.pages.dev/?k=CODE . Without a valid code it shows only the app logo and
                    "This is not a valid quiz link!". https://iqraquiz.pages.dev/?v=ID verifies a certificate.
   Both sites use the SAME Firebase project (iqravocab-c3e63). This whole kit is ONE script (id="iq-quizkit"), the host
   name decides what runs:   location.hostname === QH ('iqraquiz.pages.dev') -> gate(): player / logo / verify page
                             any other host -> window.IQQUIZ.open() = Quiz studio, plus hookPdf() = PDF tool admin options.

   DEPLOYMENT (Cloudflare Pages, two projects on the SAME repo)
     - Main project  iqravocab : no build command, output directory "."
     - Quiz project  iqraquiz  : Build command  node build_quiz.js   Output directory  .
       build_quiz.js (repo root) rewrites index.html into a tiny page with only this script + the app's Noorehira font,
       so the vocabulary data is NOT published on the quiz site. Pushing to the repo updates both sites.
     - Firebase Console > Authentication > Authorized domains must include iqraquiz.pages.dev.
     - The repo root must contain icon-192.png (the app logo, used on the quiz site, in PDFs and certificates).

   DATA MODEL (Firestore; the FULL CURRENT RULES are stored in the HTML comment marked IQ-FIRESTORE-RULES, placed right after this script's closing tag - search for that marker; master emails are checked by isMaster())
     quizzes/{id}           admin drafts                          {title,desc,s,q[],t}              master only
     qlinks/{code}          a published link = SNAPSHOT of a quiz {on,exp,qid,title,desc,s,q[],t}      get: anyone while on & not expired
     qresp/{code}/r/{uid}   one submission per person per link    {name,email,uid,score,total,a,t,sec}  create: that person; read: person or master
     qverify/{code_uid}     certificate record for ?v= pages      {code,uid,name,title,score,total,pct,at,t}  get: public; create: that person (if passed) or master
     s (settings) = {tm minutes, sq shuffle questions, so shuffle options, res 'show'|'score'|'hide', fl 'flow'|'list' (animated one-by-one or classic),
                     an animations on/off, ins instructions, pass pass-mark %, cert learners may download a certificate, card result card}
     q[] = {id,type 'mcq'|'multi'|'tf'|'short'|'para',text,opts[],ans[] (option indexes; accepted strings for 'short'),pts,req,ex}
     Grading happens in the browser (grade()). Answer keys are inside the link document: a convenience quiz, not a secure exam.

   MAIN SITE: QUIZ STUDIO (function studio): quizzes (Make link / Edit / Print & PDF / Duplicate / Delete), links (Copy / QR / Results /
     Switch off / Delete), editor (basics, exam rules, exam style + demo preview, results/certificate switches, question tiles, Import from app),
     Print & PDF (question paper, answer key, solution sheet, OMR sheet, QR poster; A4/Letter; Set B shuffle), Results (stats, score spread,
     question analysis, CSV, result cards, certificates, reset a person).
   IMPORT FROM APP (getSources/genSets/genN): 14 sources read at runtime: the 7 FOLDERS word books, JSON blocks #bdata (Barron's 1100),
     #lmcq-data, #k52-data, #lmcq-extra, ready banks #sc501-data #sc5-data #gre-data. "Set Mastery" = 40 questions (25 min), "Master Award" = 120 (80 min).

   PDF ENGINE (Doc, pdfBlob, paperDoc, keyDoc, solutionDoc, omrDoc, cardDoc, certDoc): pages are drawn on canvases, saved as JPEG and wrapped
     in a minimal PDF (same idea as the app's own PDF tool, works offline on every device, Bangla text included). The QR encoder is copied from the
     app by inject_quizkit.py at the QRENC marker inside qrMatrix. Always use d.c (never a cached context) after a page break.

   PDF TOOL ADMIN OPTIONS (pdfPanelAdmin / wrapPdfUrl / flushPdfLink): when an admin is active (IQADM.isMaster/unlocked or admin e-mail) the app's
     "Create PDF" panel gets an ADMIN block under the QR switch. Destination "IQRA VOCAB app" = the app's own ?q= link with admin extras (questions,
     pace, types). Destination "IQRA QUIZ site" = a private ?k= link; its qlinks document (questions generated from the PDF's folder and sets) is
     written when the PDF is saved (URL.createObjectURL of a PDF blob). Non-admins are not affected.

   ANDROID APK: the WebView ignores <a download> blob links, so installDownloads() catches them (the app's own PDF tool too) and saves/shares the file with the
     Capacitor Filesystem + Share plugins (deliver()). If the APK lacks those plugins a help sheet offers the web version. Add @capacitor/filesystem and @capacitor/share to the Android build.

   QUIZ SITE PLAYER: gate -> intro -> take (flow = animated one-by-one with review screen, or list) -> result (score ring, confetti, pass badge,
     result card and certificate PDFs, answer review). The studio's "Preview demo" runs the same take() with no saving.
     gate() waits one tick, then document.open()/write replaces the page; do NOT call window.stop() and do not call document.open() synchronously.

   DESIGN: app folder tiles (.qt + hue classes h0..h3 = 226,160,332,28, folder tab, Noorehira ghost letter 46cqw / hsl(h 78% 56%) / opacity .16),
     the app's green action colour, tokens on .qv. Keep in sync with the main app.

   INSTALL / REMOVE (inject_quizkit.py, idempotent): inserts this script after the first <meta charset=utf8>, adds the "Quiz studio" hub button after
     btn('shield','Certificate studio',...), and applies the Barron's 800 PDF fix (registers window.__B8 in the PDF and Worksheet modules, same as __MN).
   RULES FOR FUTURE EDITS: change only this script, the hub line and the two PDF-module lines. After editing run node --check and test in a real
     browser (bare quiz URL, a ?k= link with mocked Firebase, the studio, the app's PDF panel as admin). Troubleshooting: login fails -> authorized
     domain; "not valid" for a good link -> rules not published or link off/expired; old app still shown -> stale service worker or the Cloudflare
     build command is not "node build_quiz.js".
   v7 ADDITIONS (Nov 2026, no Firestore rule change): settings s gain pm (partial marks for checkbox), neg + nv (negative marking, nv = fraction of the question's marks), gm (streak/XP/badges, local only), ac {tab,fs,paste,shot,max} (all OFF by default; max = rule breaks before auto-submit, 0 = never). New question types: blank (ans strings, like short), num (ans [numbers], tol absolute, tolp percent), match (pairs [[left,right]]), order (opts in CORRECT order), img (opts captions, oi picture data URLs, mm several correct). qresp docs gain tq (JSON seconds per question), vio, vl, auto. Learner side: resume from localStorage (iqq.p.*), offline outbox (iqq.out, flushed on 'online' and next visit), cached quiz (iqq.q.*), practice-only-my-mistakes, local gamification (iqq.g). Studio: drafts autosave (iqq.draft.*), Results show time per question, red flag (answer faster than readSec), rule breaks, real .xlsx (xlsxBlob, 3 sheets). PDFs draw question pictures (imgsReady before building). Web pages cannot block phone screenshots: shot = desktop keys + print + name watermark. Cold-start offline needs a service worker file outside this script.
   v5 (Nov 2026): lossless indexed-colour PDFs (3x scale, ~95 KB per text page), preview for every PDF, premium certificate/card, OMR sheet with corner markers + built-in OMR scanner (camera or upload), reorganised studio home (tabs, tools), Claude prompt + JSON paste, Scan questions from PDF/photo (pdf.js + Tesseract from CDN), close-match / Banglish short answers (sameShort), copy() fixed, folder-tab removed from cards.
   v4 ADDITIONS (Nov 2026): (1) Admin side menu: the 4th dock tile is now Quiz studio (Settings lives only in Admin centre > Edit & backup). (2) PLAYER 'flow' = app-style animated exam
     (xdots progress, staggered option buttons with letter badges + ripple, snd() tones with a mute button, End-quiz confirm, keys A-E / 1-5 / Enter); result screen = score ring, stats, question map, downloads:
     answer key WITH solutions (keySolDoc), overall report (reportDoc), result card, certificate (only when the pass mark = mastery score is reached; otherwise a locked hint). (3) STUDIO: 'Smart paste'
     (smartSheet: offline reader parseQ() or Claude via aiParse() with a key typed by the master and kept only in this browser's localStorage; review screen with a tick box beside every option) and per-question
     picture + caption above it (q.img = JPEG data URL <=~200KB, q.cap; whole quiz must stay < 900,000 chars because Firestore documents are limited to 1 MiB). No Firestore rule changes. PDFs (paper/OMR) do not draw pictures yet.
   ===================================================================================================== */
(function(){'use strict';
var CFG={apiKey:"AIzaSyDNgKIh4CYkbCMbbvsyhb0aCPG4fsSAixs",authDomain:"iqravocab-c3e63.firebaseapp.com",projectId:"iqravocab-c3e63",storageBucket:"iqravocab-c3e63.firebasestorage.app",messagingSenderId:"1058920337301",appId:"1:1058920337301:web:b60a671fedd24fa041309c"};
var BASE='https://www.gstatic.com/firebasejs/10.12.2/',QH='iqraquiz.pages.dev',P=null;
if(location.hostname===QH&&/[?&]q=/.test(location.search)&&!window.__IQLITE_ON){if(!window.__IQFULL){window.__IQFULL=1;   /* the quiz runs here: load the whole app under this address */
  fetch('/app-full.txt').then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(h){document.open();document.write(h);document.close();},function(){document.body.textContent='Could not load the quiz. Please reload.';});}}
var FONTS='https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=Instrument+Sans:wght@400;500;600;700&family=Hind+Siliguri:wght@400;500;600&family=Newsreader:wght@400;500;600&family=Scheherazade+New:wght@400;700&display=swap';
var XCSS=".qx .qprog,.qx .qcnt{display:none}.qx .qc{max-width:680px}.xh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:4px 0 8px}.xqn{font:700 12px var(--f);padding:6px 13px;border-radius:99px;background:var(--act-soft);color:#065339;border:1px solid var(--act-line);letter-spacing:.02em}.xsnd{width:34px;height:34px;border-radius:50%;border:1px solid var(--line);background:#fff;color:var(--ink2);font:700 15px var(--f);cursor:pointer;display:grid;place-items:center;transition:transform .15s}.xsnd:active{transform:scale(.9)}.xdots{display:flex;gap:5px;margin:2px 0 12px}.xdots i{flex:1;min-width:6px;max-width:34px;height:6px;border-radius:9px;background:#DCE1EF;transition:background .3s,transform .3s}.xdots i.dn{background:var(--act)}.xdots i.cur{background:var(--act-hi);transform:scaleY(1.5);box-shadow:0 0 0 3px rgba(13,190,118,.22);animation:xpl 1.5s ease-in-out infinite}@keyframes xpl{50%{box-shadow:0 0 0 6px rgba(13,190,118,.06)}}.xcard{margin-top:6px;padding:20px 18px 14px;animation:xcard .5s cubic-bezier(.2,.8,.2,1) both}@keyframes xcard{from{opacity:0;transform:translateY(22px) scale(.985)}to{opacity:1;transform:none}}.xq{font:600 clamp(18px,4.6vw,23px)/1.45 \"Newsreader\",\"Iowan Old Style\",Georgia,\"Hind Siliguri\",serif;color:var(--ink);margin:0 0 12px;overflow-wrap:anywhere;white-space:pre-wrap}.xp{display:inline-block;font:700 11px var(--f);letter-spacing:.05em;text-transform:uppercase;color:var(--ink3);margin:0 0 8px}.xopts{display:grid;gap:10px;margin-top:6px}.xo{position:relative;overflow:hidden;display:grid;grid-template-columns:34px 1fr;gap:12px;align-items:start;text-align:left;padding:13px 14px;border-radius:16px;border:1.5px solid var(--line);background:rgba(255,255,255,.92);font:inherit;color:var(--ink);cursor:pointer;animation:xin .45s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--d,0ms);transition:border-color .15s,background .15s,transform .12s,box-shadow .2s}@keyframes xin{from{opacity:0;transform:translateX(26px)}to{opacity:1;transform:none}}.xo:hover{border-color:var(--act);background:var(--act-soft)}.xo:active{transform:scale(.985)}.xo .k{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font:700 15px var(--fd);background:#EEF1FA;color:var(--ink2);transition:.2s}.xo .t{font:400 1.08rem/1.5 \"Newsreader\",\"Iowan Old Style\",Georgia,\"Hind Siliguri\",serif;align-self:center;overflow-wrap:anywhere}.xo.sel{border-color:var(--act);background:var(--act-soft);box-shadow:0 10px 20px -14px var(--act)}.xo.sel .k{background:var(--act);color:#fff;transform:scale(1.08)}.xrip{position:absolute;border-radius:50%;background:rgba(13,190,118,.28);transform:scale(0);animation:xrp .6s ease-out forwards;pointer-events:none;width:20px;height:20px;margin:-10px 0 0 -10px}@keyframes xrp{to{transform:scale(18);opacity:0}}.xf{display:flex;justify-content:space-between;gap:10px;margin-top:16px}.xb{border:1.5px solid var(--line);background:#fff;color:var(--ink);border-radius:14px;padding:11px 18px;font:700 14px var(--f);cursor:pointer;display:inline-flex;align-items:center;gap:8px;transition:transform .12s}.xb:active{transform:scale(.97)}.xb.pri{border:0;background:linear-gradient(135deg,#22D08A,#0DBE76 55%,#09A263);color:#fff;box-shadow:0 10px 18px -10px #0DBE76}.xconf{position:fixed;inset:0;z-index:2147483200;background:rgba(8,12,28,.5);backdrop-filter:blur(3px);display:grid;place-items:center;padding:20px;animation:qaZoom .25s both}.xbox{background:#fff;border-radius:22px;padding:20px;max-width:360px;width:100%;box-shadow:0 30px 80px -20px #000a}.xbox h3{margin:0 0 6px;font:700 19px var(--fd)}.xbox p{margin:0 0 14px;color:var(--ink2)}.xr{display:flex;gap:8px;justify-content:flex-end}.qfig{margin:2px 0 12px;text-align:center}.qfig img{max-width:100%;max-height:320px;border-radius:14px;border:1px solid var(--line);background:#fff}.qcap{font:600 13px var(--f);color:var(--ink2);margin:0 0 6px}.qimg{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0}.qimg img{width:72px;height:72px;object-fit:cover;border-radius:10px;border:1px solid var(--line)}.qimg .q-in{flex:1;min-width:150px;margin:0}.xhero{text-align:center;margin-top:4vh;padding:22px 16px}.xeyebrow{font:700 11px var(--f);letter-spacing:.12em;text-transform:uppercase;color:var(--ink3)}.xring{width:136px;height:136px}.xring b{width:106px;height:106px;font:700 28px var(--fd)}.xhero h2{font:700 24px var(--fd);margin:8px 0 2px}.xscore{font:600 15px var(--f);color:var(--ink2);margin-bottom:8px}.xstats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0 8px}.xstats div{background:rgba(255,255,255,.85);border:1px solid var(--line);border-radius:14px;padding:10px 4px;animation:qaRise .5s both}.xstats b{display:block;font:700 20px var(--fd)}.xstats span{font:600 11px var(--f);color:var(--ink3);text-transform:uppercase;letter-spacing:.05em}.xstats .ok b{color:var(--good)}.xstats .no b{color:var(--bad)}.xmap{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:10px 0}.xmap i{font:700 10px var(--f);font-style:normal;width:24px;height:24px;border-radius:8px;display:grid;place-items:center;color:#fff;animation:qaZoom .4s both}.xmap .ok{background:#0DBE76}.xmap .no{background:#E0587A}.xmap .sk{background:#DCE1EF;color:#47537A}.xdl{display:grid;gap:8px;margin-top:12px}.xdl .q-btn{margin:0;width:100%}.xlock{font:600 13px var(--f);color:var(--ink3);background:#EEF0F7;border:1px dashed var(--line);border-radius:12px;padding:9px 12px}.xrv.ok{border-color:#A8E8CB}.xrv.no{border-color:#F6B8C2}.xrv.skip{border-color:#DCE1EF}.xrow{display:flex;gap:8px;margin-top:6px;align-items:baseline}.xrow span{font:700 11px var(--f);text-transform:uppercase;letter-spacing:.06em;color:var(--ink3);min-width:52px}.xex{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.8);color:var(--ink2);font-size:14px}.xsm{margin:6px 0}.xsm .q-in{margin:3px 0}";
var CSS5=".qtabs{display:flex;gap:4px;background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:4px;margin:12px 0 8px}.qtabs button{flex:1;border:0;background:transparent;border-radius:12px;padding:10px 6px;font:700 13px var(--f);color:var(--ink2);cursor:pointer;transition:.15s}.qtabs button.on{background:linear-gradient(135deg,#22D08A,#0DBE76 55%,#09A263);color:#fff;box-shadow:0 8px 14px -10px #0DBE76}\n.qgrid{display:grid;gap:8px;margin-top:10px}.qg2{grid-template-columns:repeat(2,minmax(0,1fr))}.qg3{grid-template-columns:repeat(3,minmax(0,1fr))}.qgrid>.q-btn{margin:0;width:100%;padding:10px 3px;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}\n.qtool{display:flex;flex-direction:column;gap:3px;align-items:flex-start;text-align:left;border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.92);padding:12px 12px 11px;cursor:pointer;font-family:inherit;color:var(--ink);box-shadow:0 8px 18px -14px rgba(17,26,54,.4);transition:transform .12s}.qtool:active{transform:scale(.98)}.qtool i{font-style:normal;font-size:20px;line-height:1}.qtool b{font:700 13.5px var(--f)}.qtool span{font:500 11.5px/1.3 var(--f);color:var(--ink3)}\n.qurl{display:block;font:500 12px var(--f);color:var(--ink3);margin:8px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.qpr{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.92);margin:8px 0;flex-wrap:wrap}.qpi{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:18px;background:var(--act-soft);flex:none}.qpt{flex:1;min-width:96px}.qpt b{display:block;font:700 14px var(--f)}.qpt small{color:var(--ink3);font-size:12px;line-height:1.3;display:block}.qpb{display:inline-flex;gap:6px;flex:none}.qpb .q-btn,.qpr>.q-btn{margin:0;padding:8px 13px;font-size:13px}\n.qpv{position:fixed;inset:0;z-index:2147483400;background:#0d1226;display:flex;flex-direction:column}.qpvh{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#161d3a;color:#fff;flex-wrap:wrap}.qpvh b{flex:1;min-width:110px;font:700 14px var(--f);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.qpvz{font:700 12px var(--f);min-width:40px;text-align:center}.qpvb{flex:1;overflow:auto;padding:14px 10px 50px;display:flex;flex-direction:column;align-items:center;gap:8px;-webkit-overflow-scrolling:touch}.qpvb canvas{background:#fff;box-shadow:0 18px 40px -16px #000;border-radius:3px;max-width:none;flex:none}.qpvm{color:#cfd6f5;font:600 14px var(--f);padding:40px 0}.qpvn{color:#8f99c9;font:600 11px var(--f);margin-bottom:10px}\n.qsec{font:700 12px var(--f);letter-spacing:.08em;text-transform:uppercase;color:var(--ink3);margin:18px 2px 6px}\n.qhint{font:500 12.5px/1.45 var(--f);color:var(--ink2);background:rgba(255,255,255,.75);border:1px dashed var(--line);border-radius:14px;padding:10px 12px;margin:8px 0}\n.qcam{position:relative;border-radius:18px;overflow:hidden;background:#000;margin:8px 0}.qcam video{display:block;width:100%;max-height:62vh;object-fit:cover}.qcam .qfr{position:absolute;inset:7%;border:2px dashed rgba(255,255,255,.75);border-radius:10px;pointer-events:none}\n.qchips{display:flex;flex-wrap:wrap;gap:4px;align-items:center}.qch{border:1.5px solid var(--line);background:#fff;border-radius:9px;min-width:30px;padding:4px 7px;font:700 12px var(--f);color:var(--ink2);cursor:pointer}.qch.on{background:var(--act-soft);border-color:var(--act);color:#065339}.qch.bad{background:var(--bad-soft);border-color:#F0A3B0;color:#7B1022}.qch.key{box-shadow:inset 0 0 0 2px #7C8CF0}\n.qscn{width:100%;border-radius:14px;border:1px solid var(--line);background:#fff;display:block;touch-action:none}.qmark{display:flex;align-items:center;gap:8px;font:600 12.5px var(--f);color:var(--ink2);margin:6px 0}\n.qrow2{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}\n.xhintp{margin-top:8px;padding:10px 12px;border-radius:14px;background:#FFF8E3;border:1px solid #E7C46A;color:#6B4E10;font:600 13px/1.4 var(--f)}\n";
var CSS7='.xn{display:grid;gap:8px;margin-top:8px}.xmr{display:grid;grid-template-columns:1fr;gap:4px;padding:10px 12px;border:1.5px solid var(--line);border-radius:14px;background:rgba(255,255,255,.9)}.xml{font:600 15px var(--f);overflow-wrap:anywhere}.xsel{margin:0;width:100%}.xor{display:grid;grid-template-columns:30px 1fr 44px 44px;gap:6px;align-items:center;padding:6px 8px;border:1.5px solid var(--line);border-radius:14px;background:rgba(255,255,255,.92)}.xor.on{border-color:var(--act);background:var(--act-soft)}.xon{width:28px;height:28px;border-radius:9px;display:grid;place-items:center;font:700 13px var(--fd);background:#EEF1FA}.xot{overflow-wrap:anywhere;font-size:15px}.xmv{width:44px;height:44px;border-radius:12px;border:1.5px solid var(--line);background:#fff;font:700 18px var(--f);cursor:pointer}.xmv:disabled{opacity:.3}.xig{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.xio{position:relative;border:2px solid var(--line);border-radius:16px;background:#fff;padding:8px;cursor:pointer;display:flex;flex-direction:column;gap:6px;align-items:center;font:inherit;color:var(--ink)}.xio img{width:100%;max-height:150px;object-fit:contain;border-radius:10px}.xio.sel{border-color:var(--act);background:var(--act-soft);box-shadow:0 10px 20px -14px var(--act)}.xk{position:absolute;left:8px;top:8px;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;font:700 13px var(--fd);background:#111A36;color:#fff}.xio.sel .xk{background:var(--act)}.xic{font-size:13px;text-align:center}.xthumbs{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}.xthumbs div{width:64px;text-align:center;font:700 11px var(--f);border:2px solid var(--line);border-radius:10px;padding:3px}.xthumbs div.ok{border-color:var(--act)}.xthumbs img{width:100%;height:48px;object-fit:contain}\n.xwarn{z-index:2147483600}.xwarn .xbox h3{color:#7B1022}.xfs{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483300}.xwm{position:fixed;inset:0;z-index:2147483100;pointer-events:none;background-repeat:repeat}.nocp .xq,.nocp .qt>div{-webkit-user-select:none;user-select:none}.nocp input,.nocp textarea{-webkit-user-select:text;user-select:text}@media print{.qshot *{visibility:hidden!important}}\n.gp{display:flex;gap:12px;align-items:center;margin:6px 0 10px}.gpi{flex:1;min-width:0;display:grid;gap:3px}.gpi b{font:700 14px var(--fd)}.gpi span{font:600 12px var(--f);color:var(--ink3)}.gav{width:46px;height:46px;border-radius:50%;border:2px solid var(--act-line);background:#fff;font-size:24px;line-height:1;cursor:pointer;display:grid;place-items:center;flex:none;padding:0}.gav.big{width:58px;height:58px;font-size:30px;cursor:default}.gav.on{border-color:var(--act);background:var(--act-soft)}.gavs{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.gbs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.gb{display:grid;gap:1px;justify-items:center;text-align:center;padding:10px 6px;border-radius:14px;border:1px solid var(--line);background:#EEF0F7;opacity:.55;filter:grayscale(1)}.gb.on{opacity:1;filter:none;background:#fff;border-color:var(--act-line)}.gb.new{animation:qaZoom .5s both}.gb i{font-style:normal;font-size:26px}.gb b{font:700 12.5px var(--f)}.gb span{font:500 12px var(--f);color:var(--ink3)}.gcard{display:block}.gcard .gav.big{margin:0 auto 6px}.gcard .gpi{text-align:center}\n.qpicbtn{width:64px;height:64px;border-radius:12px;border:1.5px dashed var(--line);background:#fff;padding:0;cursor:pointer;flex:none;overflow:hidden;font:700 11px var(--f);color:var(--ink2)}.qpicbtn img{width:100%;height:100%;object-fit:cover}\n.rtm{display:flex;gap:8px;align-items:center;font-size:12px;color:var(--ink3)}.rflag{cursor:pointer}\n';
var CSS=[
'.qv{--bg:#F3F5FB;--ink:#111A36;--ink2:#47537A;--ink3:#76809F;--line:#DCE1EF;--act:#0DBE76;--act-hi:#22D08A;--act-deep:#09A263;--act-soft:#E0F8EC;--act-line:#A8E8CB;--bad:#D0304B;--bad-soft:#FFE0E5;--good:#0E8F63;--shadow:0 1px 2px rgba(17,26,54,.06),0 8px 24px -12px rgba(17,26,54,.18);--fd:"Bricolage Grotesque","Instrument Sans","Segoe UI",system-ui,sans-serif;--f:"Instrument Sans","Hind Siliguri","Segoe UI",system-ui,-apple-system,sans-serif;font:15px/1.5 var(--f);color:var(--ink)}',
'.qv *{box-sizing:border-box}.qv h2,.qv h3,.qv .qhead>div{text-align:left}.qv .qctr h2,.qv .qctr h3{text-align:center}',
'.qpage{min-height:100vh;position:relative;overflow-x:hidden;background:radial-gradient(120% 70% at 100% 0,#E6E9FF 0,transparent 60%),radial-gradient(90% 60% at 0 100%,#DAF6EA 0,transparent 60%),radial-gradient(70% 50% at 0 0,#FBE6F2 0,transparent 55%),#F3F5FB}',
'.qpage::before,.qpage::after{position:fixed;pointer-events:none;z-index:0;user-select:none;direction:rtl;white-space:nowrap;font:700 150px/1.3 "Noorehira","noorhera","Scheherazade New","Amiri",serif;opacity:.1}',
'.qpage::before{content:"\u0625\u0642\u0631\u0623";right:-6px;top:-14px;color:hsl(226 78% 56%)}',
'.qpage::after{content:"\u0625\u0642\u0631\u0623";left:-8px;bottom:-26px;color:hsl(160 78% 46%)}',
'.qs-ov{position:fixed;inset:0;z-index:2147483000;overflow:auto}',
'.qc{position:relative;z-index:1;max-width:700px;margin:0 auto;padding:14px 14px 90px}',
'.qt{--h:226;container-type:inline-size;position:relative;isolation:isolate;border-radius:20px;overflow:hidden;padding:16px;margin:10px 0;background:linear-gradient(158deg,#fff 38%,hsl(var(--h) 90% 95%) 100%);border:1px solid hsl(var(--h) 52% 76%);box-shadow:0 14px 26px -18px hsl(var(--h) 70% 38%/.55),0 2px 6px -3px rgba(0,0,0,.14),inset 0 1px 0 rgba(255,255,255,.35)}',
'.qt::after{content:"\u0625\u0642\u0631\u0623";position:absolute;z-index:-1;right:-.5cqw;top:1cqw;pointer-events:none;direction:rtl;white-space:nowrap;font:700 clamp(64px,46cqw,150px)/1.3 "Noorehira","noorhera","Scheherazade New","Amiri",serif;color:hsl(var(--h) 78% 56%);opacity:.12}',
'.qt.h0{--h:226}.qt.h1{--h:160}.qt.h2{--h:332}.qt.h3{--h:28}',
'.qt h2,.qt h3{font-family:var(--fd);margin:0 0 4px;letter-spacing:-.01em}',
'.qpill{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;margin:2px 4px 2px 0;border-radius:99px;font:600 12px var(--f);background:hsl(var(--h,232) 80% 92%);color:hsl(var(--h,232) 55% 28%);border:1px solid hsl(var(--h,232) 60% 82%)}',
'.qpill.on{background:#E0F8EC;color:#065339;border-color:#A8E8CB}.qpill.off{background:#EEF0F7;color:#76809F;border-color:#DCE1EF}',
'.qm{color:var(--ink3);font-size:13px}',
'.q-btn{border:0;border-radius:14px;background:linear-gradient(135deg,#22D08A,#0DBE76 55%,#09A263);color:#fff;font:700 14px var(--f);padding:10px 16px;cursor:pointer;margin:4px 6px 4px 0;box-shadow:0 10px 18px -10px #0DBE76;transition:transform .12s,box-shadow .12s}',
'.q-btn:active{transform:scale(.97)}',
'.q-btn.g{background:#fff;color:var(--ink);border:1px solid var(--line);box-shadow:none}',
'.q-btn.r{background:var(--bad-soft);color:#7B1022;box-shadow:none;border:1px solid #F6B8C2}',
'.q-btn.big{width:100%;padding:13px 16px;font-size:15px;margin:6px 0}',
'.q-in{width:100%;padding:10px 12px;border:1.5px solid var(--line);border-radius:12px;font:inherit;background:#fff;color:var(--ink);margin:4px 0}',
'.q-in:focus{outline:2px solid var(--act);outline-offset:1px;border-color:var(--act)}',
'select.q-in{width:auto;padding-right:8px}',
'label.qo{display:flex;gap:10px;align-items:center;padding:10px 12px;margin:6px 0;border:1.5px solid var(--line);border-radius:14px;background:rgba(255,255,255,.88);cursor:pointer;transition:.15s}',
'label.qo:has(input:checked){background:var(--act-soft);border-color:var(--act);box-shadow:0 8px 16px -12px var(--act)}',
'label.qo input{accent-color:var(--act);width:18px;height:18px;flex:none;margin:0}',
'.qrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.qrow>.q-in{flex:1;min-width:120px}',
'.qnum{display:inline-grid;place-items:center;min-width:28px;height:28px;border-radius:50%;font:700 13px var(--f);background:hsl(var(--h) 75% 90%);color:hsl(var(--h) 55% 26%);flex:none}',
'.qbar{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;background:rgba(255,255,255,.78);backdrop-filter:blur(12px);border-bottom:1px solid var(--line);font:700 15px var(--fd)}',
'.qprog{height:4px;background:#E4E8F5;position:sticky;top:49px;z-index:5}.qprog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#22D08A,#0DBE76);transition:width .25s}',
'.qtime{font:700 14px var(--f);padding:3px 12px;border-radius:99px;background:var(--act-soft);color:#065339;border:1px solid var(--act-line)}',
'.ok{color:var(--good);font-weight:600}.no{color:var(--bad);font-weight:600}',
'.qring{width:104px;height:104px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--act) calc(var(--p)*1%),#E4E8F5 0);margin:6px auto}.qring b{width:80px;height:80px;border-radius:50%;background:#fff;display:grid;place-items:center;font:700 22px var(--fd)}',
'.qinv{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px}',
'.qlogo{width:108px;height:108px;border-radius:28px;box-shadow:0 20px 44px -18px rgba(9,162,99,.6);background:#0b4f4a}',
'.qlogo.pulse{animation:qp 1.4s ease-in-out infinite}@keyframes qp{50%{transform:scale(.94);opacity:.7}}',
'.qmsg{font:700 19px var(--fd);color:var(--ink2);margin:22px 0 4px}.qsmall{font-size:12px;color:var(--ink3);margin:2px 0}',
'.qhead{display:flex;align-items:center;gap:12px;margin:6px 0 14px}.qhead img{width:44px;height:44px;border-radius:12px;flex:none}.qhead>div{flex:1}.qhead h2{font:700 20px var(--fd);margin:0}',
'.qchip{border:1.5px solid var(--line);background:#fff;color:var(--ink);border-radius:12px;min-width:42px;padding:6px 8px;font:600 13px var(--f);cursor:pointer;margin:3px 4px 3px 0}.qchip.on{background:var(--act-soft);border-color:var(--act);color:#065339}',
'.qt.pick{cursor:pointer}.qt.pick.on{outline:2px solid var(--act);outline-offset:1px}',
'.qshade{position:fixed;inset:0;z-index:20;background:rgba(8,12,28,.5);backdrop-filter:blur(3px);display:flex;align-items:flex-end;justify-content:center}',
'.qsheet{width:min(700px,100%);max-height:92vh;overflow:auto;background:#F3F5FB;border-radius:26px 26px 0 0;padding:16px;box-shadow:0 -30px 80px -20px rgba(0,0,0,.5)}',
'.qseg{display:inline-flex;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:3px;gap:2px;flex-wrap:wrap;margin:4px 0}.qseg button{border:0;background:transparent;border-radius:11px;padding:7px 12px;font:600 13px var(--f);color:var(--ink2);cursor:pointer}.qseg button.on{background:linear-gradient(135deg,#22D08A,#0DBE76);color:#fff;box-shadow:0 6px 12px -8px #0DBE76}',
'.qstage{position:relative;overflow:hidden;padding:2px 2px 0;margin:-2px}.qnav{display:flex;justify-content:space-between;align-items:center;margin-top:4px}',
'@keyframes qaSlide{from{opacity:0;transform:translateX(38px)}to{opacity:1;transform:none}}@keyframes qaRise{from{opacity:0;transform:translateY(28px) scale(.985)}to{opacity:1;transform:none}}@keyframes qaZoom{from{opacity:0;transform:scale(.93)}to{opacity:1;transform:none}}@keyframes qaFlip{from{opacity:0;transform:perspective(700px) rotateX(-14deg) translateY(12px)}to{opacity:1;transform:none}}',
'.qa0{animation:qaSlide .4s cubic-bezier(.2,.8,.2,1) both}.qa1{animation:qaRise .4s cubic-bezier(.2,.8,.2,1) both}.qa2{animation:qaZoom .38s cubic-bezier(.2,.8,.2,1) both}.qa3{animation:qaFlip .42s cubic-bezier(.2,.8,.2,1) both}',
'.noan *,.noan{animation:none!important;transition:none!important}@media(prefers-reduced-motion:reduce){.qa0,.qa1,.qa2,.qa3{animation:none!important}}',
'.qline{height:3px;background:#E4E8F5;overflow:hidden}.qline i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#22D08A,#F0A15A,#E0589E);transform-origin:left;transition:transform .5s linear}',
'.qcnt{font:700 13px var(--f);color:var(--ink2)}.qtime.low{background:var(--bad-soft);color:#7B1022;border-color:#F6B8C2}',
'.qdots{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px}.qdot{width:34px;height:34px;border-radius:11px;border:1.5px solid var(--line);background:#fff;font:600 12px var(--f);cursor:pointer;color:var(--ink2)}.qdot.a{background:var(--act-soft);border-color:var(--act);color:#065339}',
'.qfx{position:fixed;inset:0;pointer-events:none;z-index:2147483500}.qins{margin:6px 0 4px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.7);border:1px solid var(--line);color:var(--ink2);font-size:13.5px;white-space:pre-wrap}',
'.qtick{width:56px;height:56px;border-radius:50%;margin:0 auto 8px;display:grid;place-items:center;font:700 28px var(--fd);color:#fff;background:linear-gradient(135deg,#22D08A,#09A263);box-shadow:0 14px 24px -12px #0DBE76}',
'.qstat{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0 24px}.qstat div{background:rgba(255,255,255,.8);border:1px solid var(--line);border-radius:14px;padding:8px;text-align:center}.qstat b{display:block;font:700 19px var(--fd)}.qstat span{font-size:11px;color:var(--ink3)}',
'.qhist{display:flex;align-items:flex-end;gap:4px;height:64px;margin:8px 0 2px}.qhist i{flex:1;background:linear-gradient(#22D08A,#0DBE76);border-radius:6px 6px 0 0;min-height:3px}.qbar2{height:7px;border-radius:5px;background:#E4E8F5;overflow:hidden}.qbar2 i{display:block;height:100%;background:linear-gradient(90deg,#22D08A,#0DBE76)}',
'.qsearch{margin:6px 0 10px}.qcode{display:block;margin:8px auto}',
'.qdock{position:sticky;bottom:0;z-index:6;display:flex;gap:6px;flex-wrap:wrap;padding:12px 0 6px;background:linear-gradient(to top,#F3F5FB 60%,transparent)}'
].join('\n')+XCSS+CSS5+CSS7;
function fb(){return P||(P=Promise.all([import(BASE+'firebase-app.js'),import(BASE+'firebase-auth.js'),import(BASE+'firebase-firestore.js')]).then(function(a){var app=a[0].getApps().length?a[0].getApp():a[0].initializeApp(CFG);return{au:a[1],fs:a[2],auth:a[1].getAuth(app),db:a[2].getFirestore(app)};}).catch(function(e){P=null;throw e;}));}
function E(t,a){var e=document.createElement(t),v;for(var k in a||{}){if(k==='value'||k==='checked')v=[k,a[k]];else if(k==='style')e.style.cssText=a[k];else if(k.slice(0,2)==='on')e[k]=a[k];else e.setAttribute(k,a[k]);}for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null)continue;e.append(c.nodeType?c:document.createTextNode(c));}if(v)e[v[0]]=v[1];return e;}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function rid(n){var s='';while(s.length<n)s+=Math.random().toString(36).slice(2);return s.slice(0,n);}
/* ===== v5 short answers: typo-tolerant, and Bangla may be typed in English letters (Banglish) ===== */
var BNV={'\u0985':'o','\u0986':'a','\u0987':'i','\u0988':'i','\u0989':'u','\u098A':'u','\u098B':'ri','\u098F':'e','\u0990':'oi','\u0993':'o','\u0994':'ou','\u09BE':'a','\u09BF':'i','\u09C0':'i','\u09C1':'u','\u09C2':'u','\u09C3':'ri','\u09C7':'e','\u09C8':'oi','\u09CB':'o','\u09CC':'ou'},
BNC={'\u0995':'k','\u0996':'kh','\u0997':'g','\u0998':'gh','\u0999':'ng','\u099A':'ch','\u099B':'chh','\u099C':'j','\u099D':'jh','\u099E':'n','\u099F':'t','\u09A0':'th','\u09A1':'d','\u09A2':'dh','\u09A3':'n','\u09A4':'t','\u09A5':'th','\u09A6':'d','\u09A7':'dh','\u09A8':'n','\u09AA':'p','\u09AB':'ph','\u09AC':'b','\u09AD':'bh','\u09AE':'m','\u09AF':'j','\u09B0':'r','\u09B2':'l','\u09B6':'sh','\u09B7':'sh','\u09B8':'s','\u09B9':'h','\u09DC':'r','\u09DD':'rh','\u09DF':'y','\u09CE':'t','\u0982':'ng','\u0983':'h','\u0981':''};
function bn2lat(s){s=String(s).replace(/\u09A1\u09BC/g,'\u09DC').replace(/\u09A2\u09BC/g,'\u09DD').replace(/\u09AF\u09BC/g,'\u09DF');var o='',i,ch,nx;
  for(i=0;i<s.length;i++){ch=s[i];if(BNC[ch]!=null){o+=BNC[ch];nx=s[i+1];if(nx==='\u09CD'){i++;continue;}if(nx&&BNV[nx]&&nx>='\u09BE'){continue;}if(ch!=='\u0982'&&ch!=='\u0983'&&ch!=='\u0981'&&ch!=='\u09CE')o+='o';}else if(BNV[ch])o+=BNV[ch];else if(ch==='\u09CD')continue;else if(ch>='\u09E6'&&ch<='\u09EF')o+=String.fromCharCode(ch.charCodeAt(0)-2486);else o+=ch;}
  return o;}
function nrmS(s){return bn2lat(String(s==null?'':s).normalize('NFC')).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
function skel(s){return nrmS(s).split(' ').map(function(w){return w.replace(/chh|ch/g,'C').replace(/kh/g,'k').replace(/gh/g,'g').replace(/th/g,'t').replace(/dh/g,'d').replace(/ph|f/g,'p').replace(/bh|v|w/g,'b').replace(/sh/g,'s').replace(/jh|z/g,'j').replace(/q|c/g,'k').replace(/x/g,'ks').replace(/ng/g,'N').replace(/[aeiouy]+/g,'a').replace(/(.)\1+/g,'$1').replace(/a$/,'');}).join('');}
function lev(a,b){var m=a.length,n=b.length,p=[],i,j,c;if(!m)return n;if(!n)return m;for(j=0;j<=n;j++)p[j]=j;for(i=1;i<=m;i++){var prev=p[0];p[0]=i;for(j=1;j<=n;j++){var t=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=t;}}return p[n];}
function sameShort(acc,val){var A=String(acc==null?'':acc).trim().toLowerCase(),V=String(val==null?'':val).trim().toLowerCase();if(!V)return false;if(A===V)return true;
  var nA=nrmS(A);if(nA&&nA===nrmS(V))return true;
  if(/^[\d\s.,:\/-]+$/.test(A))return false;
  var hb=/[\u0980-\u09FF]/;
  if(hb.test(A)||hb.test(V)){var x=skel(A),y=skel(V);if(!x||!y)return false;var tol=x.length>=8?2:x.length>=5?1:0;return lev(x,y)<=tol&&Math.abs(x.length-y.length)<=tol+1;}
  var a=A.replace(/[^\p{L}\p{N}]+/gu,' ').trim(),v=V.replace(/[^\p{L}\p{N}]+/gu,' ').trim();if(a===v)return true;var tl=a.length>=11?2:a.length>=7?1:0;return tl>0&&lev(a,v)<=tl;}
function grade(q,a){if(q.type==='para')return 0;var p=+q.pts||0;if(q.type==='num')return numOk(q,a)?p:0;if(q.type==='match')return matchOk(q,a)?p:0;if(q.type==='order')return orderOk(q,a)?p:0;if(q.type==='short'||q.type==='blank'){var v=String(a||'').trim().toLowerCase();return v&&(q.ans||[]).some(function(x){return q.strict?String(x).trim().toLowerCase()===v:sameShort(x,v);})?p:0;}var A=(q.ans||[]).slice().sort().join(),B=(a||[]).slice().sort().join();return B!==''&&A===B?p:0;}
function optsOf(q){return q.type==='tf'?['True','False']:q.opts||[];}
function ansText(q){if(NT[q.type]&&q.type!=='img')return ansFull(q);return q.type==='short'?(q.ans||[]).join(' / '):(q.ans||[]).map(function(i){return optsOf(q)[i];}).join(', ');}
function signIn(f){if(window.IQAUTH&&IQAUTH.signIn)return IQAUTH.signIn(f.au,f.auth);var p=new f.au.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return f.au.signInWithPopup(f.auth,p);}
function who(f){return new Promise(function(r){var un=f.au.onAuthStateChanged(f.auth,function(u){un();r(u);});});}
function copy(t){try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(function(){cpOld(t);});return;}}catch(e){}cpOld(t);}
function cpOld(t){try{var a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';document.body.append(a);a.select();document.execCommand('copy');a.remove();}catch(e){}}
function cut(s,n){s=String(s||'').trim();return s.length>n?s.slice(0,n-1)+'\u2026':s;}

/* ================= PDF engine: canvas pages -> JPEG -> minimal PDF (same idea as the app's own PDF tool) ================= */
var FUI='"Instrument Sans","Hind Siliguri","VF Hasan Uttaradhikar","Noto Sans Bengali","Nirmala UI","Segoe UI",system-ui,sans-serif',FSE='"Newsreader","VF Literata","Hind Siliguri","Noto Sans Bengali",Georgia,serif',FAR='"Noorehira","noorhera","Scheherazade New","Amiri",serif';
var PAPER={A4:[595.28,841.89],Letter:[612,792]};
/* QR encoder: the installer copies it from the app (marker below); otherwise the app's own IQQL.matrix is used on the main site */
var qrMatrix=(function(){const qlUtf8=s=>new TextEncoder().encode(s);
/* ---- QR code: Reed-Solomon over GF(256) ---- */
const QL_EXP=new Uint8Array(512),QL_LOG=new Uint8Array(256);(()=>{let x=1;for(let i=0;i<255;i++){QL_EXP[i]=x;QL_LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(let i=255;i<512;i++)QL_EXP[i]=QL_EXP[i-255]})();
const qlGmul=(a,b)=>a&&b?QL_EXP[QL_LOG[a]+QL_LOG[b]]:0;
function qlRsGen(n){let g=[1];for(let i=0;i<n;i++){const r=new Array(g.length+1).fill(0);for(let j=0;j<g.length;j++){r[j]^=g[j];r[j+1]^=qlGmul(g[j],QL_EXP[i])}g=r}return g}
function qlRsRem(data,n){const g=qlRsGen(n),r=new Array(n).fill(0);for(const d of data){const f=d^r.shift();r.push(0);for(let i=0;i<n;i++)r[i]^=qlGmul(g[i+1],f)}return r}
const qlQrRaw=v=>{let r=(16*v+128)*v+64;if(v>=2){const a=Math.floor(v/7)+2;r-=(25*a-10)*a-55;if(v>=7)r-=36}return r>>3};
function qlQrBase(v){const n=v*4+17,m=[],f=[];for(let i=0;i<n;i++){m.push(new Uint8Array(n));f.push(new Uint8Array(n))}
 const set=(x,y,d)=>{if(x>=0&&y>=0&&x<n&&y<n){m[y][x]=d?1:0;f[y][x]=1}};
 for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 [[3,3],[n-4,3],[3,n-4]].forEach(([x,y])=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(x+dx,y+dy,d!==2&&d!==4)}});
 if(v>1){const a=Math.floor(v/7)+2,st=v===32?26:Math.ceil((v*4+4)/(a*2-2))*2,p=[6];for(let q=n-7;p.length<a;q-=st)p.splice(1,0,q);
  p.forEach((x,i)=>p.forEach((y,j)=>{if((i===0&&j===0)||(i===0&&j===a-1)||(i===a-1&&j===0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(x+dx,y+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}))}
 if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1f25);const bits=v<<12|r;for(let i=0;i<18;i++){const b=(bits>>i)&1,a=n-11+i%3,c=Math.floor(i/3);set(a,c,b);set(c,a,b)}}
 qlQrFmt(m,f,n,0);return{n,m,f}}
function qlQrFmtBits(mask,ecl){const d=mask|((ecl|0)<<3);let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);return(d<<10|r)^0x5412}
function qlQrFmt(m,f,n,mask,ecl){const bits=qlQrFmtBits(mask,ecl),set=(x,y,d)=>{m[y][x]=d?1:0;f[y][x]=1},bt=i=>(bits>>i)&1;
 for(let i=0;i<=5;i++)set(8,i,bt(i));set(8,7,bt(6));set(8,8,bt(7));set(7,8,bt(8));for(let i=9;i<15;i++)set(14-i,8,bt(i));
 for(let i=0;i<8;i++)set(n-1-i,8,bt(i));for(let i=8;i<15;i++)set(8,n-15+i,bt(i));set(8,n-8,1)}
const QL_MASK=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
function qlQrPenalty(m,n){let p=0,dark=0;
 for(let d=0;d<2;d++)for(let a=0;a<n;a++){let run=1,h=0;for(let b=0;b<n;b++){const c=d?m[b][a]:m[a][b];if(b){const q=d?m[b-1][a]:m[a][b-1];if(c===q)run++;else{if(run>=5)p+=run-2;run=1}}
   h=((h<<1)&0x7ff)|c;if(b>=10&&(h===0x5d||h===0x5d0))p+=40}if(run>=5)p+=run-2}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(m[y][x])dark++;if(x<n-1&&y<n-1&&m[y][x]===m[y][x+1]&&m[y][x]===m[y+1][x]&&m[y][x]===m[y+1][x+1])p+=3}
 p+=(Math.ceil(Math.abs(dark*20-n*n*10)/(n*n))-1)*10;return p}
/* ---- certificate QR: plain text (byte mode), the lightest error correction (level L) and the smallest version that holds it, so the code stays simple and easy to scan ---- */
const QL_ECL=[0,7,10,15,20,26,18,20,24,30,18,20,24,26,30],QL_BLL=[0,1,1,1,1,1,2,2,2,2,4,4,4,4,4];
function qlQrBytes(text){const by=Array.from(qlUtf8(text)),dcap=x=>qlQrRaw(x)-QL_ECL[x]*QL_BLL[x];
 let v=1;while(v<=14&&4+(v<10?8:16)+8*by.length>dcap(v)*8)v++;if(v>14)throw new Error('qr size');
 const bits=[],put=(x,l)=>{for(let i=l-1;i>=0;i--)bits.push((x>>>i)&1)};put(4,4);put(by.length,v<10?8:16);by.forEach(b=>put(b,8));
 const cap=dcap(v)*8;put(0,Math.min(4,cap-bits.length));while(bits.length%8)bits.push(0);const dc=[];for(let i=0;i<bits.length;i+=8){let x=0;for(let j=0;j<8;j++)x=x<<1|bits[i+j];dc.push(x)}
 for(let pd=0xec;dc.length<dcap(v);pd^=0xec^0x11)dc.push(pd);
 const nb=QL_BLL[v],ec=QL_ECL[v],raw=qlQrRaw(v),sb=Math.floor(raw/nb),ns=nb-raw%nb,blocks=[];let k=0;
 for(let i=0;i<nb;i++){const len=sb-ec+(i<ns?0:1),d=dc.slice(k,k+len);k+=len;blocks.push({d,e:qlRsRem(d,ec)})}
 const all=[];for(let i=0;i<sb-ec+1;i++)blocks.forEach(b=>{if(i<b.d.length)all.push(b.d[i])});for(let i=0;i<ec;i++)blocks.forEach(b=>all.push(b.e[i]));
 const B=qlQrBase(v),n=B.n;let best=null,bp=1e9;
 for(let mk=0;mk<8;mk++){const m=B.m.map(r=>r.slice()),f=B.f;let i=0;
  for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<n;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?n-1-vert:vert;if(!f[y][x]){let bit=0;if(i<all.length*8)bit=(all[i>>3]>>(7-(i&7)))&1;i++;if(QL_MASK[mk](x,y))bit^=1;m[y][x]=bit}}}
  const f2=f.map(r=>r.slice());qlQrFmt(m,f2,n,mk,1);const pn=qlQrPenalty(m,n);if(pn<bp){bp=pn;best=m}}
 return{n,m:best,v}}
var QC={};
function matrix(text){if(QC[text])return QC[text];var r=qlQrBytes(text);QC[text]={n:r.n,m:r.m};return QC[text]}
return matrix;return window.IQQL&&window.IQQL.matrix?window.IQQL.matrix:null;})();
var LG=null;
var LG2=null,LG2src='',FUI0=FUI,FSE0=FSE,BNFONTS={hind:'Hind Siliguri',noto:'Noto Sans Bengali',serif:'Noto Serif Bengali',custom:'IQBN'},BNK='hind',FQ=FUI;
try{BNK=localStorage.getItem('iq_bnf')||'hind';}catch(e){}
function applyBn(){var f=BNFONTS[BNK]||BNFONTS.hind;FQ='"'+f+'","Hind Siliguri","Noto Sans Bengali","Instrument Sans","Nirmala UI",system-ui,sans-serif';FUI=FUI0.replace('"Instrument Sans",','"Instrument Sans","'+f+'",');FSE=FSE0.replace('"Hind Siliguri",','"'+f+'","Hind Siliguri",');
  if(BNK==='serif'&&!document.getElementById('iq-nsb')){var l=document.createElement('link');l.id='iq-nsb';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Serif+Bengali:wght@400;600;700&display=swap';document.head.append(l);}}
function setBn(k){BNK=k;try{localStorage.setItem('iq_bnf',k);}catch(e){}applyBn();}
function hasCustomBn(){try{return !!(window.__iqbn||localStorage.getItem('iq_bnfont'));}catch(e){return !!window.__iqbn;}}
function loadBnFile(file){return file.arrayBuffer().then(function(buf){var ff=new FontFace('IQBN',buf);return ff.load().then(function(){document.fonts.add(ff);window.__iqbn=1;try{var u8=new Uint8Array(buf),bin='';for(var i=0;i<u8.length;i+=32768)bin+=String.fromCharCode.apply(null,u8.subarray(i,i+32768));if(bin.length<3400000)localStorage.setItem('iq_bnfont',btoa(bin));}catch(e){}setBn('custom');});});}
function restoreBnFont(){try{var b=localStorage.getItem('iq_bnfont');if(b){var bin=atob(b),u8=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);var ff=new FontFace('IQBN',u8.buffer);ff.load().then(function(){document.fonts.add(ff);window.__iqbn=1;},function(){});}}catch(e){}applyBn();}
function loadLogo2(){return new Promise(function(res){if(!LG2src){LG2=null;return res();}var i=new Image();i.onload=function(){LG2=i;res();};i.onerror=function(){LG2=null;res();};i.src=LG2src;});}
function logoFromFile(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){var k=Math.min(1,320/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);res(cv.toDataURL('image/png'));};im.onerror=rej;im.src=u;});}
restoreBnFont();
/* ===== v6: print decoration (IQRA ghost letters + admin watermark), drawn once under the content so overlapping strokes never get darker ===== */
var DECO={gh:true,wm:'',wmo:.05},QS=4;
function decoLayer(d){
  if(d._dl!==undefined)return d._dl;var wm=d.wmk,gh=d.gh;if(!gh&&!wm){d._dl=null;return null;}
  var k=3,off=document.createElement('canvas');off.width=Math.round(d.W*k);off.height=Math.round(d.H*k);var o=off.getContext('2d');o.setTransform(k,0,0,k,0,0);o.fillStyle='#0B7A5A';o.textBaseline='alphabetic';
  if(gh){o.save();o.direction='rtl';o.textAlign='center';o.font='700 330px '+FAR;o.save();o.translate(d.W*.86,d.H*.2);o.rotate(-.2);o.fillText('\u0625\u0642\u0631\u0623',0,0);o.restore();o.font='700 260px '+FAR;o.save();o.translate(d.W*.14,d.H*.9);o.rotate(.16);o.fillText('\u0625\u0642\u0631\u0623',0,0);o.restore();o.restore();}
  var lay=off;d._dl={cv:lay,ga:gh?.06:0};
  if(wm){var w2=document.createElement('canvas');w2.width=off.width;w2.height=off.height;var q=w2.getContext('2d');q.setTransform(k,0,0,k,0,0);q.fillStyle='#12264A';q.textAlign='center';q.textBaseline='middle';q.font='700 30px '+FUI;q.save();q.translate(d.W/2,d.H/2);q.rotate(-.5);var step=118,tw=Math.max(150,q.measureText(wm).width+90),nx=Math.ceil(d.H*1.5/tw)+1;
    for(var r=-9;r<=9;r++)for(var cc=-nx;cc<=nx;cc++){q.fillText(wm,cc*tw+(r%2?tw/2:0),r*step);}q.restore();d._dl.wm=w2;}
  return d._dl;}
function decoPage(d,c){var L=decoLayer(d);if(!L)return;c.save();c.setTransform(1,0,0,1,0,0);var cv=c.canvas;if(L.ga){c.globalAlpha=L.ga;c.drawImage(L.cv,0,0,cv.width,cv.height);}if(L.wm){c.globalAlpha=DECO.wmo;c.drawImage(L.wm,0,0,cv.width,cv.height);}c.restore();}
function seedShuf(a,seed){var h=2166136261;String(seed).split('').forEach(function(ch){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);});var st=h>>>0;function rnd(){st+=0x6D2B79F5;var t=st;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;}for(var i=a.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
function isMcqT(q){return q.type==='mcq'||q.type==='multi'||q.type==='tf';}
function setZ(Z,code){code=+code||1;if(code<=1)return Object.assign({},Z,{q:Z.q.slice(),setCode:1});return Object.assign({},Z,{q:seedShuf(Z.q.slice(),(Z.id||Z.title)+'|set'+code),setCode:code});}
function prep(){
  var fonts=[];try{['500 12px "Instrument Sans"','700 12px "Instrument Sans"','500 12px "Hind Siliguri"','700 24px "Newsreader"','700 40px "Noorehira"','500 12px "'+BNFONTS[BNK]+'"','700 12px "'+BNFONTS[BNK]+'"'].forEach(function(f){fonts.push(document.fonts.load(f,'Aa \u0985\u0986 \u0625\u0642\u0631\u0623'));});}catch(e){}
  var img=new Promise(function(res){var i=new Image();i.onload=function(){res(i);};i.onerror=function(){res(null);};i.src='/icon-192.png';});
  return Promise.all([Promise.all(fonts).catch(function(){}),img]).then(function(a){LG=a[1];return loadLogo2();}).then(function(){try{return document.fonts.ready;}catch(e){}});
}
function Doc(o){o=o||{};var sz=o.size||PAPER[o.paper]||PAPER.A4;this.W=o.land?sz[1]:sz[0];this.H=o.land?sz[0]:sz[1];this.m=o.m==null?44:o.m;this.S=o.S||QS;this.pages=[];this.foot=o.foot||'';this.hdr=o.hdr!==false;this.gh=!!o.ghost&&DECO.gh!==false;this.wmk=(o.ghost||o.deco)?DECO.wm:'';this.np();}
Doc.prototype.np=function(){var S=this.pages.length>=24?Math.min(this.S,2.4):this.pages.length>=10?Math.min(this.S,3):this.S,cv=document.createElement('canvas');cv._S=S;cv.width=Math.round(this.W*S);cv.height=Math.round(this.H*S);var c=cv.getContext('2d');c.setTransform(S,0,0,S,0,0);c.fillStyle='#fff';c.fillRect(0,0,this.W,this.H);c.textBaseline='alphabetic';try{c.textRendering='geometricPrecision';c.fontKerning='normal';}catch(e){}if(this.gh||this.wmk)decoPage(this,c);this.c=c;this.cv=cv;this.pages.push(cv);this.y=this.m+(this.pages.length>1&&this.hdr?4:0);};
Doc.prototype.room=function(h){if(this.y+h>this.H-this.m-10)this.np();};
Doc.prototype.set=function(o){this.c.font=(o.w||500)+' '+(o.s||11)+'px '+(o.f||FUI);try{this.c.letterSpacing=(o.ls||0)+'px';}catch(e){}};
Doc.prototype.wrap=function(t,o,mw){var c=this.c,out=[];this.set(o);String(t==null?'':t).split('\n').forEach(function(par){var cur='';par.split(/(\s+)/).forEach(function(w){if(!w)return;var test=cur+w;if(c.measureText(test).width>mw&&cur.trim()){out.push(cur.trim());cur=w.trim()?w:'';}else cur=test;while(c.measureText(cur).width>mw&&cur.length>1){var k=cur.length;while(k>1&&c.measureText(cur.slice(0,k)).width>mw)k--;out.push(cur.slice(0,k));cur=cur.slice(k);}});out.push(cur.trim());});return out;};
Doc.prototype.p=function(t,o){o=o||{};var s=o.s||11,lh=o.lh||s*1.45,x=o.x==null?this.m:o.x,mw=o.mw||(this.W-this.m-x),L=this.wrap(t,o,mw),self=this;L.forEach(function(ln){self.room(lh);self.set(o);self.c.fillStyle=o.col||'#111A36';self.c.textAlign=o.al||'left';self.c.fillText(ln,o.al==='center'?x+mw/2:o.al==='right'?x+mw:x,self.y+s);self.y+=lh;});this.y+=o.gap||0;try{this.c.letterSpacing='0px';}catch(e){}this.c.textAlign='left';return this;};
Doc.prototype.rr=function(x,y,w,h,r,fill,stroke,lw){var c=this.c;c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke();}};
Doc.prototype.hr=function(col,gap){var c=this.c;this.room(8);c.strokeStyle=col||'#DCE1EF';c.lineWidth=.8;c.beginPath();c.moveTo(this.m,this.y+2);c.lineTo(this.W-this.m,this.y+2);c.stroke();this.y+=gap==null?8:gap;};
Doc.prototype.qr=function(url,x,y,s,col){var Q=null;try{Q=qrMatrix&&qrMatrix(url);}catch(e){}if(!Q)return false;var c=this.c,n=Q.n,pd=s*.06,u=(s-2*pd)/(n+2);this.rr(x,y,s,s,s*.06,'#fff','#DCE1EF',.8);c.fillStyle=col||'#0b1220';for(var r=0;r<n;r++){var row=Q.m[r],a=-1;for(var q=0;q<=n;q++){var on=q<n&&row[q];if(on&&a<0)a=q;else if(!on&&a>=0){c.fillRect(x+pd+u+a*u,y+pd+u+r*u,(q-a)*u+.25,u+.25);a=-1;}}}return true;};
Doc.prototype.finish=function(){if(this._fin)return this;this._fin=1;var N=this.pages.length,self=this;this.pages.forEach(function(cv,i){var S=cv._S||self.S,c=cv.getContext('2d');c.setTransform(S,0,0,S,0,0);
  if(self.hdr){var g=c.createLinearGradient(0,0,self.W,0);g.addColorStop(0,'#0B4F4A');g.addColorStop(.55,'#0DBE76');g.addColorStop(1,'#6A78E8');c.fillStyle=g;c.fillRect(0,0,self.W,5);var gd=c.createLinearGradient(0,0,self.W,0);gd.addColorStop(0,'#8A6417');gd.addColorStop(.5,'#E7C46A');gd.addColorStop(1,'#8A6417');c.fillStyle=gd;c.fillRect(0,5,self.W,.9);
   var fy=self.H-self.m*.55;c.strokeStyle='#E4E8F5';c.lineWidth=.6;c.beginPath();c.moveTo(self.m,fy-11);c.lineTo(self.W-self.m,fy-11);c.stroke();
   c.fillStyle='#76809F';c.font='500 8.5px '+FUI;c.textAlign='left';c.textBaseline='alphabetic';c.fillText('IQRA QUIZ'+(self.foot?'  \u00B7  '+cut(self.foot,70):''),self.m,fy);c.textAlign='right';c.fillText('Page '+(i+1)+' of '+N,self.W-self.m,fy);c.textAlign='left';}
  if(self.fid){var F=omrFid(self.W,self.H);c.fillStyle='#000';F.c.forEach(function(p){c.fillRect(p[0]-F.s/2,p[1]-F.s/2,F.s,F.s);});}});return this;};
/* ===== v5 PDF encoder: lossless indexed-colour pages (crisp text, tiny files) with a high-quality JPEG fallback for gradient-heavy pages ===== */
function quantPage(cv){
  var w=cv.width,h=cv.height,n=w*h,d=cv.getContext('2d').getImageData(0,0,w,h).data,hist=new Uint32Array(32768),i,p,k;
  for(i=0,p=0;i<n;i++,p+=4)hist[(d[p]>>3)<<10|(d[p+1]>>3)<<5|(d[p+2]>>3)]++;
  var bins=[];for(k=0;k<32768;k++)if(hist[k])bins.push(k);
  if(bins.length>6000)return null;                       /* photos / heavy gradients: not suited to a palette */
  bins.sort(function(a,b){return hist[b]-hist[a];});
  var pal=[],T=9*9,cr=function(b){return[(b>>10)<<3|4,((b>>5)&31)<<3|4,(b&31)<<3|4];};
  for(i=0;i<bins.length&&pal.length<200;i++){var c=cr(bins[i]),ok=true;for(var j=0;j<pal.length;j++){var dr=pal[j][0]-c[0],dg=pal[j][1]-c[1],db=pal[j][2]-c[2];if(dr*dr+dg*dg+db*db<T){ok=false;break;}}if(ok)pal.push(c);}
  var map=new Uint8Array(32768),err=0;
  for(i=0;i<bins.length;i++){var cc=cr(bins[i]),best=0,bd=1e9;for(var q=0;q<pal.length;q++){var e1=pal[q][0]-cc[0],e2=pal[q][1]-cc[1],e3=pal[q][2]-cc[2],dd=e1*e1+e2*e2+e3*e3;if(dd<bd){bd=dd;best=q;}}map[bins[i]]=best;err+=bd*hist[bins[i]];}
  if(Math.sqrt(err/n/3)>4)return null;
  var idx=new Uint8Array(n);for(i=0,p=0;i<n;i++,p+=4)idx[i]=map[(d[p]>>3)<<10|(d[p+1]>>3)<<5|(d[p+2]>>3)];
  /* snap near-white to pure white so the paper stays clean */
  var hx='';pal.forEach(function(c){var r=c[0],g=c[1],b=c[2];if(r>244&&g>244&&b>244){r=g=b=255;}hx+=('0'+r.toString(16)).slice(-2)+('0'+g.toString(16)).slice(-2)+('0'+b.toString(16)).slice(-2);});
  return{idx:idx,pal:hx,n:pal.length};
}
function deflate(u8){return new Response(new Blob([u8]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer().then(function(a){return new Uint8Array(a);});}
function pdfPage(cv){
  var jpg=function(){return new Promise(function(res){cv.toBlob(function(b){b.arrayBuffer().then(function(a){res({w:cv.width,h:cv.height,dict:'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode',bytes:new Uint8Array(a)});});},'image/jpeg',.95);});};
  if(typeof CompressionStream==='undefined')return jpg();
  var Q=null;try{Q=quantPage(cv);}catch(e){}
  if(!Q)return jpg();
  return deflate(Q.idx).then(function(z){return{w:cv.width,h:cv.height,dict:'/ColorSpace[/Indexed/DeviceRGB '+(Q.n-1)+' <'+Q.pal+'>]/BitsPerComponent 8/Filter/FlateDecode',bytes:z};},jpg);
}
function pdfBlob(doc,meta){meta=meta||{};if(!meta.title)meta.title=doc.title||doc.foot;return Promise.all(doc.pages.map(pdfPage)).then(function(imgs){return assemble(imgs,doc.W,doc.H,meta);});}
function bulkBlob(n,build,meta){var enc=[],W=0,H=0,i=0;function next(){if(i>=n)return Promise.resolve();var d=build(i++);d.finish();W=d.W;H=d.H;return Promise.all(d.pages.map(pdfPage)).then(function(e){enc=enc.concat(e);d.pages.forEach(function(cv){cv.width=cv.height=1;});return new Promise(function(r){setTimeout(r,0);});}).then(next);}return next().then(function(){return assemble(enc,W,H,meta||{});});}
function assemble(imgs,wPt,hPt,meta){
  meta=meta||{};
  return Promise.resolve(imgs).then(function(imgs){
    var parts=[],len=0,offs=[];
    function push(x){var b=typeof x==='string'?new Uint8Array(x.length).map(function(_,i){return x.charCodeAt(i)&255;}):x;parts.push(b);len+=b.length;}
    function obj(n,str){offs[n]=len;push(n+' 0 obj\n'+str+'\nendobj\n');}
    function esc(s){return String(s||'').replace(/[^\x20-\x7E]/g,'').replace(/[()\\]/g,'');}
    push('%PDF-1.5\n%\xE2\xE3\xCF\xD3\n');var N=imgs.length,kids=[];for(var i=0;i<N;i++)kids.push((3+i*3)+' 0 R');
    obj(1,'<</Type/Catalog/Pages 2 0 R/PageLayout/OneColumn>>');obj(2,'<</Type/Pages/Kids['+kids.join(' ')+']/Count '+N+'>>');
    for(var k=0;k<N;k++){var po=3+k*3,co=po+1,io=po+2,cs='q '+wPt.toFixed(2)+' 0 0 '+hPt.toFixed(2)+' 0 0 cm /Im0 Do Q';
      obj(po,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+wPt.toFixed(2)+' '+hPt.toFixed(2)+']/Contents '+co+' 0 R/Resources<</XObject<</Im0 '+io+' 0 R>>>>>>');
      obj(co,'<</Length '+cs.length+'>>\nstream\n'+cs+'\nendstream');
      offs[io]=len;push(io+' 0 obj\n<</Type/XObject/Subtype/Image/Width '+imgs[k].w+'/Height '+imgs[k].h+imgs[k].dict+'/Length '+imgs[k].bytes.length+'>>\nstream\n');push(imgs[k].bytes);push('\nendstream\nendobj\n');}
    var total=3+N*3;obj(total,'<</Title('+esc(meta.title||'IQRA QUIZ')+')/Producer(IQRA QUIZ)/Creator(IQRA VOCAB)>>');total++;
    var xr=len;push('xref\n0 '+total+'\n0000000000 65535 f \n');
    for(var n=1;n<total;n++)push(('0000000000'+offs[n]).slice(-10)+' 00000 n \n');
    push('trailer\n<</Size '+total+'/Root 1 0 R/Info '+(total-1)+' 0 R>>\nstartxref\n'+xr+'\n%%EOF');
    return new Blob(parts,{type:'application/pdf'});});
}
function saveBlob(b,name){var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u);},4000);}
function makePdf(doc,name){doc.finish();return pdfBlob(doc).then(function(b){saveBlob(b,name);return b;});}
/* ===== v5 UI helpers: preview viewer for every PDF, Preview + Download button pairs ===== */
function previewDoc(build,file,title){
  var sh=E('div',{class:'qv qpv'}),zoom=1,body=E('div',{class:'qpvb'}),zl=E('span',{class:'qpvz'},'100%'),doc=null;
  function wid(){return Math.round(Math.min(window.innerWidth-20,860)*zoom);}
  function apply(){[].forEach.call(body.querySelectorAll('canvas'),function(cv){cv.style.width=wid()+'px';cv.style.height='auto';});zl.textContent=Math.round(zoom*100)+'%';}
  function close(){document.removeEventListener('keydown',esc);sh.remove();}
  function esc(e){if(e.key==='Escape')close();}
  var dl=E('button',{class:'q-btn',style:'margin:0;padding:8px 14px',onclick:function(){if(!doc)return;var b=this;b.disabled=true;b.textContent='Saving\u2026';pdfBlob(doc,{title:title||file}).then(function(x){saveBlob(x,file);toast('PDF saved');},function(){toast('Could not create the PDF');}).then(function(){b.disabled=false;b.textContent='Download PDF';});}},'Download PDF');
  sh.append(E('div',{class:'qpvh'},E('b',null,title||file),E('button',{class:'q-btn g',style:'margin:0;padding:7px 12px',onclick:function(){zoom=Math.max(.4,zoom-.25);apply();}},'\u2212'),zl,E('button',{class:'q-btn g',style:'margin:0;padding:7px 12px',onclick:function(){zoom=Math.min(3,zoom+.25);apply();}},'+'),dl,E('button',{class:'q-btn g',style:'margin:0;padding:8px 14px',onclick:close},'Close')),body);
  body.append(E('div',{class:'qpvm'},'Preparing preview\u2026'));document.body.append(sh);document.addEventListener('keydown',esc);
  Promise.resolve().then(prep).then(function(){return build();}).then(function(d){doc=d;d.finish();body.innerHTML='';d.pages.forEach(function(cv,i){body.append(cv);if(d.pages.length>1)body.append(E('div',{class:'qpvn'},'Page '+(i+1)+' of '+d.pages.length));});apply();}).catch(function(e){body.innerHTML='';body.append(E('div',{class:'qpvm'},'Could not build the preview.'));try{console.error(e);}catch(x){}});
}
function pdfBtns(build,file,title){
  return E('span',{class:'qpb'},E('button',{class:'q-btn g',onclick:function(){previewDoc(build,file,title);}},'Preview'),
    E('button',{class:'q-btn',onclick:function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='Preparing\u2026';Promise.resolve().then(prep).then(function(){return build();}).then(function(d){return makePdf(d,file);}).then(function(){toast('Saved '+file);},function(){toast('Could not create the PDF');}).then(function(){b.disabled=false;b.textContent=t;});}},'Download'));
}
function pdfRow(icon,title,desc,build,file){return E('div',{class:'qpr'},E('div',{class:'qpi'},icon),E('div',{class:'qpt'},E('b',null,title),E('small',null,desc)),pdfBtns(build,file,title));}
/* ===== v5: Claude chat output (JSON) reader + the prompt to use outside ===== */
var CPROMPT=['You are a careful quiz-question formatter. I will give you questions (typed text, text copied from a PDF or Word file, or photos / screenshots). Convert EVERY question into the JSON format below so I can paste it into my quiz maker.','',
'OUTPUT RULES','1. Reply with ONE JSON array inside ONE code block (```json ... ```) and nothing else before or after it.','2. Keep the original language and spelling. Bangla stays Bangla (Unicode). Do not translate, shorten or \u201Cimprove\u201D the wording.',
'3. Remove numbering and option labels: write \u201CWhich planet is red?\u201D not \u201C1. Which planet is red?\u201D, and write an option as \u201CMars\u201D, not \u201CB) Mars\u201D.','4. One object per question:','   {"type":"mcq","text":"question text","opts":["option 1","option 2","option 3","option 4"],"ans":[1],"ex":"one-line explanation (optional)","pts":1}',
'5. type is one of: "mcq" (one correct option), "multi" (several correct options), "tf" (True/False: no opts, ans [0] = True, [1] = False), "short" (typed answer: no opts, ans = list of accepted answers), "blank" (fill in the blank: the text contains ____ where the word is hidden; ans = list of accepted words), "match" (matching: "pairs":[["left 1","right 1"],["left 2","right 2"]], no opts, no ans), "order" (put in order: "opts" = the items written in the CORRECT order, no ans), "num" (number answer: "ans":[3.14] and optionally "tol":0.01 for the allowed error). Picture-choice questions cannot be made here.','6. For mcq / multi, "ans" holds ZERO-BASED option numbers (A = 0, B = 1, C = 2, D = 3). For "short", "ans" holds strings: include the Bangla spelling AND the English-letter spelling, e.g. ["\u0922\u09BE\u0995\u09BE","Dhaka"].',
'7. If the source shows the answer (Ans:, \u0989\u09A4\u09CD\u09A4\u09B0:, a tick mark, bold text or an answer key at the end), use it. If it does not, solve the question yourself and add "guessed":true so I can double-check it.','8. If a question has a passage, table or figure, put the passage at the start of "text". If it needs a picture you cannot reproduce, write [picture] in the text.',
'9. Do not skip, merge or invent questions. If there are more than 40, do the first 40, then wait for me to say \u201Cnext\u201D.','','Here are the questions:'].join('\n');
function toIdx(v,opts){var a=Array.isArray(v)?v:(v==null||v===''?[]:[v]),out=[];a.forEach(function(x){var n=null;if(typeof x==='number')n=x;else{var t=String(x).trim();if(/^\d+$/.test(t))n=+t;else if(/^[A-Ha-h]$/.test(t))n=t.toLowerCase().charCodeAt(0)-97;else{var k=opts.findIndex(function(o){return String(o).trim().toLowerCase()===t.toLowerCase();});if(k>=0)n=k;}}if(n!=null&&n>=0&&n<opts.length&&out.indexOf(n)<0)out.push(n);});return out;}
function normQ(o){if(!o||typeof o!=='object')return null;var opts=(o.opts||o.options||o.choices||[]).map(function(x){return String(x==null?'':x).trim();}),ty=String(o.type||'').toLowerCase();
  if(!/^(mcq|multi|tf|short|blank|match|order|num)$/.test(ty))ty=Array.isArray(o.pairs)?'match':opts.length?(Array.isArray(o.ans)&&o.ans.length>1?'multi':'mcq'):'short';
  var q={id:rid(6),type:ty,text:String(o.text||o.question||'').trim(),opts:[],ans:[],pts:+o.pts>0?+o.pts:1,req:true,ex:String(o.ex||o.explanation||'').trim(),fresh:true};if(o.guessed)q.guessed=true;
  if(ty==='mcq'||ty==='multi'){q.opts=opts.length>=2?opts:opts.concat(['','']).slice(0,2);q.ans=toIdx(o.ans!=null?o.ans:o.answer,q.opts);if(ty==='mcq')q.ans=q.ans.slice(0,1);}
  else if(ty==='tf'){var a=Array.isArray(o.ans)?o.ans[0]:(o.ans!=null?o.ans:o.answer);q.ans=[/^(1|false|f|no|\u09AD\u09C1\u09B2|\u09AE\u09bf\u09a5\u09cd\u09af\u09be)$/i.test(String(a).trim())?1:0];}
  else if(ty==='match'){q.pairs=(o.pairs||[]).map(function(p){return Array.isArray(p)?[String(p[0]==null?'':p[0]).trim(),String(p[1]==null?'':p[1]).trim()]:[String(p.left||p.l||'').trim(),String(p.right||p.r||'').trim()];}).filter(function(p){return p[0]&&p[1];});q.opts=[];q.ans=[];if(q.pairs.length<2)return null;if(!q.text)q.text='Match the following';}
  else if(ty==='order'){q.opts=opts.filter(Boolean);q.ans=q.opts.map(function(_,i){return i;});if(q.opts.length<2)return null;}
  else if(ty==='num'){var na=Array.isArray(o.ans)?o.ans:(o.ans!=null?[o.ans]:(o.answer!=null?[o.answer]:[]));q.ans=na.map(function(x){return String(x).trim();}).filter(function(x){return !isNaN(numVal(x));});if(+o.tol>0)q.tol=+o.tol;if(+o.tolp>0)q.tolp=+o.tolp;}
  else{var s=Array.isArray(o.ans)?o.ans:(o.ans!=null?[o.ans]:(o.answer!=null?[o.answer]:[]));q.ans=s.map(function(x){return String(x).trim();}).filter(Boolean);}
  return q.text?q:null;}
function readJsonQ(t){var m=String(t).match(/```(?:json)?\s*([\s\S]*?)```/i),j=(m?m[1]:String(t)).trim();if(!/^[\[{]/.test(j)){var i=j.search(/[\[{]/);if(i<0)return null;j=j.slice(i);}
  var v=null;for(var tries=0;tries<2&&v==null;tries++){try{v=JSON.parse(tries?j.replace(/,\s*([\]}])/g,'$1').replace(/[\u201C\u201D]/g,'"'):j);}catch(e){}}
  if(v==null)return null;if(!Array.isArray(v))v=v.questions||v.items||v.q||[v];var out=[];v.forEach(function(o){var q=normQ(o);if(q)out.push(q);});return out.length?out:null;}
function fname(s){return String(s||'quiz').replace(/[^\w\u0980-\u09FF]+/g,'_').replace(/^_+|_+$/g,'').slice(0,40)||'quiz';}
function letter(i){return String.fromCharCode(65+i);}
function qMarks(Z){return Z.q.reduce(function(a,q){return a+(q.type==='para'?0:(+q.pts||0));},0);}
function brandHead(d,sub,o){var c=d.c,m=d.m,rx=d.W-m;if(LG){c.save();d.rr(m,m-8,34,34,8,'#0b4f4a');c.beginPath();c.rect(m,m-8,34,34);c.clip();c.drawImage(LG,m,m-8,34,34);c.restore();}
  d.set({s:13,w:700,f:FUI,ls:2.4});c.fillStyle='#0E8F63';c.fillText('IQRA QUIZ',m+44,m+6);d.set({s:9.5,w:500,ls:.4});c.fillStyle='#76809F';c.fillText(sub,m+44,m+19);
  if(LG2){var bh=34,bw=Math.min(110,LG2.width/LG2.height*bh);c.drawImage(LG2,rx-bw,m-8,bw,bh);rx-=bw+14;}
  if(o&&o.qr){var s=58;d.qr(o.qr,rx-s,m-12,s);d.set({s:7,w:600,ls:.3});c.fillStyle='#47537A';c.textAlign='center';c.fillText(o.cap||'Scan to take this quiz online',rx-s/2,m-12+s+9);c.textAlign='left';}
  d.y=m+44;}
function fieldLines(d,labels){var c=d.c,m=d.m,w=(d.W-2*m-24*(labels.length-1))/labels.length;d.room(30);labels.forEach(function(l,i){var x=m+i*(w+24);d.set({s:9,w:600});d.c.fillStyle='#47537A';d.c.fillText(l,x,d.y+8);d.c.strokeStyle='#9aa3bd';d.c.lineWidth=.7;d.c.setLineDash([2,2]);d.c.beginPath();d.c.moveTo(x+d.c.measureText(l).width+6,d.y+9);d.c.lineTo(x+w,d.y+9);d.c.stroke();d.c.setLineDash([]);});d.y+=26;}


/* ================= Android APK: save / share downloaded files (the WebView ignores normal blob downloads) ================= */
function isNative(){try{return !!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());}catch(e){return false;}}
function plug(n){try{return(window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins[n])||null;}catch(e){return null;}}
function b64(blob){return new Promise(function(res,rej){var fr=new FileReader();fr.onload=function(){res(String(fr.result).split(',')[1]||'');};fr.onerror=rej;fr.readAsDataURL(blob);});}
function nativeHelp(name){
  var shade=E('div',{class:'qshade',style:'z-index:2147483600',onclick:function(e){if(e.target===shade)shade.remove();}}),sh=E('div',{class:'qsheet qv'});
  sh.append(E('h3',{style:'font-family:var(--fd);margin:0 0 6px'},'This app cannot save files yet'),E('p',{class:'qm',style:'margin:0 0 10px'},'The Android app was built without the file plugins, so "'+name+'" could not be saved here. Open the web version in your phone browser to download it, or ask the admin to add the Filesystem and Share plugins to the Android build.'));
  var B=plug('Browser');sh.append(E('button',{class:'q-btn big',onclick:function(){var u='https://iqravocab.pages.dev/';try{if(B&&B.open){B.open({url:u});return;}}catch(e){}try{window.open(u,'_blank');}catch(e){}}},'Open the web version'),E('button',{class:'q-btn g big',onclick:function(){shade.remove();}},'Close'));
  shade.append(sh);document.body.append(shade);
}
function deliver(blob,name){
  var FS=plug('Filesystem'),SH=plug('Share');
  if(FS&&FS.writeFile){
    return b64(blob).then(function(d){
      if(SH&&SH.share)return FS.writeFile({path:'IQRA/'+name,data:d,directory:'CACHE',recursive:true}).then(function(r){return SH.share({title:name,text:name,url:r.uri,dialogTitle:'Save or share '+name}).catch(function(){});}).then(function(){toast('Pick where to save '+name);});
      return FS.writeFile({path:'IQRA/'+name,data:d,directory:'DOCUMENTS',recursive:true}).then(function(){toast('Saved in Documents/IQRA/'+name);});
    }).catch(function(){nativeHelp(name);});
  }
  try{var f=new File([blob],name,{type:blob.type||'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f],title:name}).catch(function(){});}catch(e){}
  nativeHelp(name);return Promise.resolve();
}
/* APK without the IqPrint plugin: window.print() does nothing, so hand the page to the phone as a file to print in Chrome */
function pageFile(doc){var r=doc.documentElement.cloneNode(true),each=function(root,s){return Array.prototype.slice.call(root.querySelectorAll(s));};
  ['canvas','img'].forEach(function(tag){var from=each(doc,tag),to=each(r,tag);from.forEach(function(x,i){try{var c=x;if(tag==='img'){if(String(x.src).indexOf('blob:')!==0)return;c=doc.createElement('canvas');c.width=x.naturalWidth;c.height=x.naturalHeight;c.getContext('2d').drawImage(x,0,0);}
    var im=to[i];if(tag==='canvas'){im=doc.createElement('img');im.className=x.className;im.id=x.id;im.setAttribute('style',x.getAttribute('style')||'');im.style.width=x.offsetWidth?x.offsetWidth+'px':'';to[i].replaceWith(im);}im.setAttribute('src',c.toDataURL());}catch(e){}});});
  each(r,'script,noscript,link[rel=preload]').forEach(function(x){x.remove();});
  var base=doc.createElement('base');base.href='https://iqravocab.pages.dev/';var hd=r.querySelector('head');hd.insertBefore(base,hd.firstChild);
  return '<!doctype html>'+r.outerHTML;}
function nativePrint(doc,name){doc=doc||document;var nm=fname(name||doc.title||'print')+'.html';var f=new Blob([pageFile(doc)],{type:'text/html'});return deliver(f,nm).then(function(){setTimeout(function(){toast('Open with Chrome, then use its menu to Print / Save as PDF');},3200);});}
function installPrint(){if(!isNative()||plug('IqPrint'))return;window.IQNPRINT=nativePrint;
  window.print=function(){dispatchEvent(new Event('beforeprint'));try{nativePrint(document);}finally{dispatchEvent(new Event('afterprint'));}};}
function installDownloads(){
  if(window.__iqkDl)return;window.__iqkDl=1;
  document.addEventListener('click',function(e){
    try{if(!isNative())return;var a=e.target&&e.target.closest&&e.target.closest('a[download]');if(!a)return;var h=a.href||'';if(!/^(blob|data):/.test(h))return;
      e.preventDefault();var name=a.getAttribute('download')||'file';
      fetch(h).then(function(r){return r.blob();}).then(function(b){return deliver(b,name);}).catch(function(){nativeHelp(name);});}catch(x){}
  },true);
}

/* ---------- 1. question paper (v6): two-column board-paper layout, side-by-side options, optional write-on-paper fields ---------- */
function numMap(Z){var a=0,b=0,n={},mixed=Z.q.some(isMcqT)&&Z.q.some(function(q){return !isMcqT(q);});Z.q.forEach(function(q){n[q.id]=isMcqT(q)?++a:++b;});return{n:n,mixed:mixed};}
function numL(Z,q,i){var m=numMap(Z);return(m.mixed&&!isMcqT(q)?'W':'')+m.n[q.id];}
var BNL=['\u0995','\u0996','\u0997','\u0998','\u0999','\u099A'];
var FLD={Name:['Name','\u09A8\u09BE\u09AE'],Roll:['Roll','\u09B0\u09CB\u09B2'],Class:['Class','\u09B6\u09CD\u09B0\u09C7\u09A3\u09BF'],Section:['Section','\u09B6\u09BE\u0996\u09BE'],Date:['Date','\u09A4\u09BE\u09B0\u09BF\u0996'],ID:['ID','\u0986\u0987\u09A1\u09BF'],Marks:['Marks','\u09A8\u09AE\u09CD\u09AC\u09B0']};
function bnDigits(s){return String(s).replace(/\d/g,function(x){return String.fromCharCode(2534+ +x);});}
function hasBn(Z){return Z.q.slice(0,15).some(function(q){return /[\u0980-\u09FF]/.test((q.text||'')+(q.opts||[]).join(''));});}
function paperDoc(Z,o){o=o||{};var qs=Z.q.slice();if(o.shuffle)shuf(qs);
  var bn=o.lab==='bn'||(o.lab!=='en'&&hasBn(Z)),dn=o.dense==null?1:+o.dense,fs=o.fs||(dn===2?10:11),lh=fs*(dn===2?1.22:dn===1?1.32:1.5),cols=o.cols===1?1:2,wr=o.write!=null?o.write:o.names!==false,flds=o.fields||['Name','Roll','Date'],nl=o.lines||1;
  var d=new Doc({paper:o.paper,m:dn===2?26:dn===1?32:44,foot:Z.title+(o.set?' \u00B7 Set '+o.set:''),ghost:true}),m=d.m,mw=d.W-2*m,nm=numMap(Z);d.title=Z.title+(o.set?' - Set '+o.set:'');
  brandHead(d,'Question paper'+(o.set?' \u00B7 Set '+o.set:''),{qr:o.qr||('IQRA-QUIZ:'+(Z.id||'')+':'+(o.set||'1')),cap:o.qr?'Scan to take this quiz online':'Paper code'});
  d.p(Z.title,{s:fs+10,w:700,f:FQ,lh:(fs+10)*1.3,gap:2,mw:o.qr?mw-70:mw});if(Z.desc)d.p(Z.desc,{s:fs-.5,f:FQ,col:'#47537A',gap:2});
  d.p('Questions: '+qs.length+'      Total marks: '+qMarks(Z)+(Z.s.tm?'      Time: '+Z.s.tm+' minutes':'')+(Z.s.neg?'      Negative marking: \u2212'+(Z.s.nv==null?0.25:Z.s.nv)+' \u00D7 marks per wrong answer':''),{s:fs-1,w:600,col:'#0E8F63',gap:6});
  if(wr&&flds.length){var rows=[];for(var i0=0;i0<flds.length;i0+=3)rows.push(flds.slice(i0,i0+3));rows.forEach(function(rw){d.room(30);var cc=d.c,sw=(mw-26*(rw.length-1))/rw.length;rw.forEach(function(k,j){var x=m+j*(sw+26),lb=(FLD[k]||[k,k])[bn?1:0]+':';d.set({s:fs-1,w:600,f:FQ});cc.fillStyle='#47537A';var lw=cc.measureText(lb).width;cc.fillText(lb,x,d.y+16);cc.save();cc.setLineDash([1.2,2.4]);cc.strokeStyle='#8f98b5';cc.lineWidth=.8;cc.beginPath();cc.moveTo(x+lw+5,d.y+17);cc.lineTo(x+sw,d.y+17);cc.stroke();cc.restore();});d.y+=26;});d.y+=2;}
  if(Z.s.ins){var L=d.wrap(Z.s.ins,{s:fs-1,f:FQ},mw-20),h=L.length*(fs*1.4)+14;d.room(h+8);d.rr(m,d.y,mw,h,10,'#F3F5FB','#DCE1EF',.8);L.forEach(function(ln,i){d.set({s:fs-1,f:FQ});d.c.fillStyle='#47537A';d.c.fillText(ln,m+10,d.y+16+i*fs*1.4);});d.y+=h+10;}
  d.hr('#0DBE76',10);
  var gap=dn?16:22,bottom=d.H-m-18,topNext=m+6,st={pi:d.pages.length-1,n:0,col:0,top:d.y,y:[d.y,d.y]};
  function ctx(i){var cv=d.pages[i],cc=cv.getContext('2d'),S=cv._S||d.S;cc.setTransform(S,0,0,S,0,0);cc.textBaseline='alphabetic';d.c=cc;return cc;}
  function endSeg(){if(st.n===2){var cc=ctx(st.pi),x=m+mw/2;cc.strokeStyle='#DCE1EF';cc.lineWidth=.7;cc.beginPath();cc.moveTo(x,st.top-2);cc.lineTo(x,Math.max(st.y[0],st.y[1])-4);cc.stroke();}}
  function newPage(){endSeg();d.np();st.pi=d.pages.length-1;st.top=topNext;st.col=0;st.y=[topNext,topNext];}
  function setBand(n,head){var first=!st.n,y=Math.max(st.y[0],st.n===2?st.y[1]:0);if(!first)endSeg();if(!first&&y+70>bottom){newPage();y=topNext;}st.n=n;st.col=0;st.top=y;st.y=[y,y];
    if(head&&!first){var cc=ctx(st.pi);cc.strokeStyle='#12264A';cc.lineWidth=1;cc.beginPath();cc.moveTo(m,y+2);cc.lineTo(d.W-m,y+2);cc.stroke();d.set({s:fs+1,w:700,f:FQ});cc.fillStyle='#111A36';cc.textAlign='center';cc.fillText(head,m+mw/2,y+22);cc.textAlign='left';y+=34;st.top=y;st.y=[y,y];}}
  function cw(){return st.n===2?(mw-gap)/2:mw;}
  var NW=bn?24:20,AL=dn?18:22;
  qs.forEach(function(q,i){var isW=q.type==='short'||q.type==='para'||!!NT[q.type],n=isW?1:cols;if(st.n!==n)setBand(n,isW?(bn?'\u09B2\u09BF\u0996\u09BF\u09A4 \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8':'Written questions'):null);
    var w=cw(),opts=(q.type==='mcq'||q.type==='multi'||q.type==='tf')?optsOf(q):q.type==='order'?pperm(q).map(function(i){return q.opts[i];}):q.type==='match'?pperm(q).map(function(i){return q.pairs[i][1];}):[],tx=q.text+(q.type==='match'?'\n'+(q.pairs||[]).map(function(p,i){return (bn?bnDigits(i+1):(i+1))+') '+p[0];}).join('\n')+'\n('+(bn?'\u099C\u09CB\u09A1\u09BC\u09BE \u09B2\u09BF\u0996\u09CB, \u09AF\u09C7\u09AE\u09A8 1-C, 2-A':'write the pairs, e.g. 1-C, 2-A')+')':'')+(q.type==='order'?'  ('+(bn?'\u09B8\u09A0\u09BF\u0995 \u0995\u09CD\u09B0\u09AE\u09C7 \u09B2\u09BF\u0996\u09CB, \u09AF\u09C7\u09AE\u09A8 C, A, B':'write the correct order, e.g. C, A, B')+')':'')+(q.type==='multi'?'  ('+(bn?'\u09B8\u09A0\u09BF\u0995\u0997\u09C1\u09B2\u09CB \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09A8 \u0995\u09B0\u09CB':'select all that apply')+')':''),lines=d.wrap(tx,{s:fs,w:500,f:FQ},w-NW-(q.pts>1?30:0)),ow=w-NW-4,LW=bn?15:14,half=ow/2;
    d.set({s:fs-.5,f:FQ});var fit=opts.length>1&&opts.every(function(x){return d.c.measureText(String(x)).width+LW<=half-8;}),ol=[],oh=0;
    if(fit)oh=Math.ceil(opts.length/2)*lh;else opts.forEach(function(x){var l=d.wrap(x,{s:fs-.5,f:FQ},ow-LW);ol.push(l);oh+=l.length*lh;});
    var wl=0;if(q.type==='short'&&wr)wl=nl;else if(q.type==='para'&&wr)wl=Math.max(4,nl*3);else if((q.type==='blank'||q.type==='num'||q.type==='match'||q.type==='order')&&wr)wl=1;
    var qi=q.img?imgDim(q.img,w-NW,110):null,ti=q.type==='img'&&(q.oi||[]).length?Math.max(40,Math.min(96,(w-NW-4)/q.oi.length-8)):0,h=(qi?qi.h+6:0)+lines.length*lh+oh+(ti?ti+16:0)+wl*AL+(isW?4:0)+(dn===2?3:dn===1?5:9),y=place(h),cc=ctx(st.pi),x=m+st.col*(w+gap),y0=y;
    function place(hh){if(st.y[st.col]+hh>bottom){if(st.col<st.n-1)st.col++;else newPage();}return st.y[st.col];}
    if(qi){cc.drawImage(qi.im,x+NW,y+1,qi.w,qi.h);y+=qi.h+6;}d.set({s:fs,w:700,f:FQ});cc.fillStyle='#111A36';cc.fillText(bn?bnDigits(nm.n[q.id])+'\u0964':nm.n[q.id]+'.',x,y+fs);
    lines.forEach(function(ln,k){d.set({s:fs,w:500,f:FQ});cc.fillStyle='#111A36';cc.fillText(ln,x+NW,y+fs+k*lh);});
    if(q.pts>1){d.set({s:fs-2,w:600,f:FQ});cc.fillStyle='#76809F';cc.textAlign='right';cc.fillText('['+q.pts+']',x+w,y+fs);cc.textAlign='left';}
    var oy=y+lines.length*lh;
    if(fit){opts.forEach(function(op,k){var ox=x+NW+(k%2)*half,ry=oy+Math.floor(k/2)*lh;d.set({s:fs-.5,w:700,f:FQ});cc.fillStyle='#0E8F63';cc.fillText(bn?BNL[k]+')':letter(k)+')',ox,ry+fs-.5);d.set({s:fs-.5,f:FQ});cc.fillStyle='#111A36';cc.fillText(String(op),ox+LW,ry+fs-.5);});}
    else{var ry2=oy;opts.forEach(function(op,k){d.set({s:fs-.5,w:700,f:FQ});cc.fillStyle='#0E8F63';cc.fillText(bn?BNL[k]+')':letter(k)+')',x+NW,ry2+fs-.5);ol[k].forEach(function(ln,j){d.set({s:fs-.5,f:FQ});cc.fillStyle='#111A36';cc.fillText(ln,x+NW+LW,ry2+fs-.5+j*lh);});ry2+=ol[k].length*lh;});}
    if(ti){var ty0=oy+4;q.oi.forEach(function(u2,i2){var cx2=x+NW+i2*(ti+8),g2=imgDim(u2,ti-4,ti-4);cc=ctx(st.pi);d.rr(cx2,ty0,ti,ti,4,'#fff','#DCE1EF',.8);cc=ctx(st.pi);if(g2)cc.drawImage(g2.im,cx2+(ti-g2.w)/2,ty0+(ti-g2.h)/2,g2.w,g2.h);d.set({s:fs-.5,w:700,f:FQ});cc.fillStyle='#0E8F63';cc.fillText(bn?BNL[i2]+')':letter(i2)+')',cx2+1,ty0+ti+11);});}
    if(wl){cc.save();cc.setLineDash([1.2,2.6]);cc.strokeStyle='#8f98b5';cc.lineWidth=.8;for(var z=0;z<wl;z++){var ly=oy+oh+4+(z+1)*AL-6;cc.beginPath();cc.moveTo(x+NW,ly);cc.lineTo(x+w,ly);cc.stroke();}cc.restore();}
    st.y[st.col]=y0+h;});
  endSeg();return d;}

/* ---------- 2. answer key ---------- */
function answerText(q){if(q.type==='para')return '(marked by hand)';if(q.type==='short'||q.type==='blank')return (q.ans||[]).join(' / ');if(q.type==='num')return numAns(q);if(q.type==='match'){var pm=pperm(q);return (q.pairs||[]).map(function(p,i){return (i+1)+letter(pm.indexOf(i));}).join('  ');}if(q.type==='order'){var po=pperm(q);return (q.opts||[]).map(function(o,i){return letter(po.indexOf(i));}).join('\u2192');}if(q.type==='tf')return q.ans[0]===1?'False':'True';return (q.ans||[]).slice().sort().map(letter).join(', ');}
function keyDoc(Z,o){o=o||{};var d=new Doc({paper:o.paper,foot:Z.title+' \u00B7 answer key',ghost:true}),c=d.c,m=d.m,mw=d.W-2*m;brandHead(d,'Answer key'+(o.sets>1?' \u00B7 Set '+(Z.setCode||1):''));
  d.p(Z.title,{s:20,w:700,f:FSE,lh:26,gap:2});d.p('Total marks: '+qMarks(Z)+'   \u00B7   '+Z.q.length+' questions',{s:10,w:600,col:'#0E8F63',gap:8});d.hr('#0DBE76',10);
  var cols=Z.q.length>40?4:3,cw=mw/cols,rows=Math.ceil(Z.q.length/cols);
  for(var r=0;r<rows;r++){d.room(20);for(var k=0;k<cols;k++){var i=r*cols+k;if(i>=Z.q.length)break;var q=Z.q[i],x=m+k*cw;d.rr(x,d.y,cw-8,17,6,r%2?'#F7F8FC':'#EEF9F3');d.set({s:9.5,w:700});d.c.fillStyle='#76809F';d.c.fillText(numL(Z,q,i),x+7,d.y+12);d.set({s:10.5,w:700});d.c.fillStyle='#0E8F63';d.c.fillText(cut(answerText(q),Math.round(cw/6.2)),x+30,d.y+12.5);}d.y+=19;}
  return d;}

/* ---------- 3. solution sheet ---------- */
function solutionDoc(Z,o){o=o||{};var d=new Doc({paper:o.paper,foot:Z.title+' \u00B7 solutions',ghost:true}),c=d.c,m=d.m,mw=d.W-2*m;brandHead(d,'Solution sheet'+(o.sets>1?' \u00B7 Set '+(Z.setCode||1):''));
  d.p(Z.title,{s:20,w:700,f:FSE,lh:26,gap:8});d.hr('#0DBE76',10);
  Z.q.forEach(function(q,i){var opts=optsOf(q),right=q.type==='mcq'||q.type==='multi'||q.type==='tf'?(q.ans||[]).map(function(ix){return letter(ix)+') '+opts[ix];}).join('   \u00B7   '):(NT[q.type]?ansFull(q):answerText(q));
    var l1=d.wrap(numL(Z,q,i)+'.  '+q.text,{s:11,w:600},mw),l2=d.wrap('Answer: '+right,{s:10.5,w:700},mw-12),l3=q.ex?d.wrap(q.ex,{s:10},mw-12):[];d.room(l1.length*15+l2.length*14+l3.length*13+20);
    d.p(numL(Z,q,i)+'.  '+q.text,{s:11,w:600,lh:15});if(q.img)dImg(d,q.img,mw-12,140,m+12);if(q.type==='img')dOptImgs(d,q,m+12,56);d.p('Answer: '+right,{s:10.5,w:700,col:'#0E8F63',x:m+12,mw:mw-12,lh:14,gap:1});if(q.ex)d.p(q.ex,{s:10,col:'#47537A',x:m+12,mw:mw-12,lh:13});d.y+=4;d.hr('#E4E8F5',6);});
  return d;}

/* ---------- 4. OMR sheet v6: candidate name, roll, class, exam and set bubbles + a two-column answer table; readable by the built-in scanner ---------- */
function fitLine(d,t,o,mw){d.set(o);t=String(t||'');var c=d.c;if(c.measureText(t).width<=mw)return t;while(t.length>3&&c.measureText(t+'\u2026').width>mw)t=t.slice(0,-1);return t.trim()+'\u2026';}
function omrFid(W,H){var s=18,i=16;return{s:s,c:[[i+s/2,i+s/2],[W-i-s/2,i+s/2],[i+s/2,H-i-s/2],[W-i-s/2,H-i-s/2]]};}
var EXBN=['\u09B8\u09BE\u09AA\u09CD\u09A4\u09BE\u09B9\u09BF\u0995','\u09AA\u09BE\u0995\u09CD\u09B7\u09BF\u0995','\u09AE\u09BE\u09B8\u09BF\u0995','\u09AE\u09A1\u09C7\u09B2 \u099F\u09C7\u09B8\u09CD\u099F'],EXEN=['Weekly','Fortnightly','Monthly','Model Test'];
function omrCfg(Z){var c=(Z.s&&Z.s.omr)||{},bn=c.lang==='bn';return{lang:bn?'bn':'en',classes:(c.classes&&c.classes.length?c.classes:['4','5','6','7']).slice(0,5),exams:(c.exams&&c.exams.length?c.exams:(bn?EXBN:EXEN)).slice(0,5),roll:c.roll===5?5:6,sets:Math.min(4,Math.max(1,+c.sets||1))};}
function omrGeom(Z){
  var C=omrCfg(Z),W=595,H=842,mq=Z.q.filter(isMcqT),n=mq.length,nb=Math.min(6,Math.max(2,mq.reduce(function(a,q){return Math.max(a,optsOf(q).length);},4))),B=[],info={cls:[],exam:[],set:[],roll:[]},i,c2,dg;
  for(c2=0;c2<C.roll;c2++)for(dg=0;dg<10;dg++)info.roll.push({col:c2,d:dg,x:56+c2*24,y:150+dg*14.5,r:5.1});
  C.classes.forEach(function(t,k){info.cls.push({i:k,x:224,y:136+k*16,r:5.1,t:t});});
  C.exams.forEach(function(t,k){info.exam.push({i:k,x:384,y:136+k*16,r:5.1,t:t});});
  for(i=0;i<4;i++)info.set.push({i:i,x:230+i*34,y:249,r:5.6});
  var R1=25,R2=42,gt1=366,gt2=84,pitch=16.6,cap1=R1*2,cap2=R2*2,pages=n<=cap1?1:1+Math.ceil((n-cap1)/cap2),colX=[40,305];
  for(var k=0;k<n;k++){var pg,r,top,R;if(k<cap1){pg=0;r=k;top=gt1;R=R1;}else{pg=1+Math.floor((k-cap1)/cap2);r=(k-cap1)%cap2;top=gt2;R=R2;}var col=Math.floor(r/R),row=r%R,x0=colX[col],y=top+row*pitch+pitch/2;
    for(var b=0;b<nb;b++)B.push({pg:pg,qi:k,b:b,x:x0+50+b*34,y:y,r:6,lx:x0+22,nx:x0});}
  var items=mq.map(function(q,k){return{i:k,n:nb};});
  return{W:W,H:H,C:C,n:n,nb:nb,B:B,info:info,pages:pages,items:items,Q:mq,fid:omrFid(W,H),gt1:gt1,gt2:gt2,pitch:pitch,R1:R1,R2:R2,colX:colX,name:{x:40,y:82,w:515,h:16}};}
function omrDoc(Z,o){o=o||{};var G=omrGeom(Z),C=G.C,bn=C.lang==='bn',d=new Doc({paper:'A4',foot:Z.title+' \u00B7 OMR',deco:true}),W=d.W;d.fid=true;d.title=Z.title+' - OMR sheet';
  while(d.pages.length<G.pages)d.np();
  function cx(i){var cv=d.pages[i],S=cv._S||d.S,c=cv.getContext('2d');c.setTransform(S,0,0,S,0,0);c.textBaseline='alphabetic';d.c=c;return c;}
  var L=function(en,bnt){return bn?bnt:en;},DG=function(x){return bn?bnDigits(x):String(x);},LB=function(k){return bn?BNL[k]:letter(k);},INK='#12264A',GR='#0B4F4A',LN='#0B7A5A';
  var c=cx(0);
  /* header */
  if(LG){c.save();d.rr(40,22,36,36,8,'#0b4f4a');c.beginPath();c.rect(40,22,36,36);c.clip();c.drawImage(LG,40,22,36,36);c.restore();}
  d.set({s:13,w:700,f:FUI,ls:2.4});c.fillStyle='#0E8F63';c.fillText('IQRA QUIZ',84,38);d.set({s:9,w:500,ls:.3});c.fillStyle='#76809F';c.fillText(L('OMR answer sheet','\u0993\u098F\u09AE\u0986\u09B0 \u0989\u09A4\u09CD\u09A4\u09B0\u09AA\u09A4\u09CD\u09B0'),84,51);
  var rx=555;if(o.qrCode!==false){d.qr(o.qr||('IQRA-QUIZ:'+(Z.id||'')+':OMR'),rx-46,18,46);rx-=54;}if(LG2){var bh=34,bw=Math.min(100,LG2.width/LG2.height*bh);c.drawImage(LG2,rx-bw,22,bw,bh);rx-=bw+10;}
  var tt=fitLine(d,Z.title,{s:12.5,w:700,f:FQ},Math.max(120,rx-200));d.set({s:12.5,w:700,f:FQ});c.fillStyle=INK;c.textAlign='right';c.fillText(tt,rx,38);d.set({s:8.5,w:600,f:FQ});c.fillStyle='#47537A';c.fillText(G.n+L(' MCQ answer boxes',' \u099F\u09BF \u098F\u09AE\u09B8\u09BF\u0995\u09BF\u0989 \u0989\u09A4\u09CD\u09A4\u09B0\u09C7\u09B0 \u0998\u09B0')+(o.set?'  \u00B7  '+L('Set ','\u09B8\u09C7\u099F ')+DG(o.set):''),rx,51);c.textAlign='left';
  /* name boxes */
  d.set({s:7.5,w:700,ls:.8,f:FUI});c.fillStyle=LN;c.fillText("CANDIDATE'S NAME  (IN CAPITAL LETTERS)",40,79);
  var nbw=G.name.w/26;c.strokeStyle=LN;c.lineWidth=.8;for(var i=0;i<26;i++)c.strokeRect(G.name.x+i*nbw+.4,G.name.y+2,nbw-.8,G.name.h);
  function frame(x,y,w,h,t){d.rr(x,y,w,h,6,null,LN,.9);d.set({s:7.5,w:700,ls:.8,f:FQ});c.fillStyle=LN;c.fillText(t,x+8,y+11);}
  /* roll */
  frame(40,108,156,186,L('ROLL / INDEX NO.','\u09B0\u09CB\u09B2 / \u0987\u09A8\u09A1\u09C7\u0995\u09CD\u09B8 \u09A8\u0982'));
  for(i=0;i<C.roll;i++){c.strokeStyle='#8f98b5';c.lineWidth=.8;c.strokeRect(46+i*24,123,20,16);}
  function bub(x,y,r,t,on){c.beginPath();c.arc(x,y,r,0,6.2832);c.strokeStyle='#47537A';c.lineWidth=.8;c.stroke();if(t!=null){d.set({s:r*1.3,w:600,f:FUI});c.fillStyle='#8A93AF';c.textAlign='center';c.fillText(t,x,y+r*.45);c.textAlign='left';}}
  G.info.roll.forEach(function(p){bub(p.x,p.y,p.r,DG(p.d));});
  /* class */
  frame(206,108,154,108,L('CLASS','\u09B6\u09CD\u09B0\u09C7\u09A3\u09BF'));G.info.cls.forEach(function(p){bub(p.x,p.y,p.r,null);d.set({s:9.5,w:600,f:FQ});c.fillStyle=INK;c.fillText(bn?bnDigits(p.t):p.t,p.x+11,p.y+3.4);});
  /* set */
  frame(206,222,154,72,L('SET CODE','\u09B8\u09C7\u099F \u0995\u09CB\u09A1'));G.info.set.forEach(function(p){bub(p.x,p.y,p.r,DG(p.i+1));});d.set({s:6.4,w:500,f:FQ});c.fillStyle='#76809F';c.fillText(L('Fill the code printed on your question paper','\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8\u09AA\u09A4\u09CD\u09B0\u09C7\u09B0 \u09B8\u09C7\u099F \u0995\u09CB\u09A1 \u09AD\u09B0\u09BE\u099F \u0995\u09B0\u09CB'),214,282);
  /* exam */
  frame(370,108,185,108,L('EXAM','\u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE'));G.info.exam.forEach(function(p){bub(p.x,p.y,p.r,null);d.set({s:9.5,w:600,f:FQ});c.fillStyle=INK;c.fillText(C.exams[p.i],p.x+11,p.y+3.4);});
  /* invigilator */
  frame(370,222,185,72,L("INVIGILATOR'S SIGNATURE",'\u09A8\u099C\u09B0\u09A6\u09BE\u09B0\u09C7\u09B0 \u09B8\u09CD\u09AC\u09BE\u0995\u09CD\u09B7\u09B0'));c.save();c.setLineDash([1.2,2.6]);c.strokeStyle='#8f98b5';c.beginPath();c.moveTo(382,276);c.lineTo(543,276);c.stroke();c.restore();
  /* instructions */
  d.rr(40,302,515,46,6,'#F3F8F5',LN,.9);d.set({s:7.5,w:700,ls:.8,f:FQ});c.fillStyle=LN;c.fillText(L('INSTRUCTIONS','\u09A8\u09BF\u09B0\u09CD\u09A6\u09C7\u09B6\u09BE\u09AC\u09B2\u09C0'),48,313);
  var ins=bn?['\u09E7. \u0995\u09C7\u09AC\u09B2 \u0995\u09BE\u09B2\u09CB \u09AC\u09BE \u09A8\u09C0\u09B2 \u09AC\u09B2\u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F \u0995\u09B2\u09AE \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09CB\u0964  \u09E8. \u09AC\u09C3\u09A4\u09CD\u09A4 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09AD\u09B0\u09BE\u099F \u0995\u09B0\u09CB; \u2713 \u09AC\u09BE \u2717 \u099A\u09BF\u09B9\u09CD\u09A8 \u09A6\u09C7\u09AC\u09C7 \u09A8\u09BE\u0964',
   '\u09E9. \u09A8\u09BE\u09AE \u09AC\u09A1\u09BC \u09B9\u09BE\u09A4\u09C7\u09B0 \u0985\u0995\u09CD\u09B7\u09B0\u09C7 \u09B2\u09BF\u0996\u09C7 \u09B0\u09CB\u09B2, \u09B6\u09CD\u09B0\u09C7\u09A3\u09BF, \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0993 \u09B8\u09C7\u099F\u09C7\u09B0 \u09AC\u09C3\u09A4\u09CD\u09A4 \u09AD\u09B0\u09BE\u099F \u0995\u09B0\u09CB\u0964',
   '\u09EA. \u0985\u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u099C\u09A8\u09C0\u09AF\u09BC \u09A6\u09BE\u0997 \u09A6\u09C7\u09AC\u09C7 \u09A8\u09BE, \u09B6\u09BF\u099F \u09AD\u09BE\u0981\u099C \u0995\u09B0\u09AC\u09C7 \u09A8\u09BE; \u098F\u0995\u09AC\u09BE\u09B0 \u09AD\u09B0\u09BE\u099F \u0995\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0 \u09AC\u09A6\u09B2\u09BE\u09A8\u09CB \u09AF\u09BE\u09AC\u09C7 \u09A8\u09BE\u0964']
   :['1. Use a black or blue ball-point pen only.   2. Fill the bubble completely \u2013 do not use a tick or a cross.','3. Write your name in capital letters, then fill the roll, class, exam and set bubbles.','4. Make no stray marks and do not fold the sheet. A filled answer cannot be changed.'];
  ins.forEach(function(t,k){d.set({s:7.6,w:500,f:FQ});c.fillStyle='#2b3656';c.fillText(t,48,324+k*11.5);});
  /* answer tables */
  function table(pg,top,R,cols){var cc=cx(pg);cols.forEach(function(x0){d.rr(x0,top-14,250,14,4,GR);d.set({s:8,w:700,ls:.6,f:FQ});cc.fillStyle='#fff';cc.fillText(L('Q.','\u0995\u09CD\u09B0.\u09A8\u0982'),x0+8,top-4);cc.textAlign='center';cc.fillText(L('ANSWER','\u0989\u09A4\u09CD\u09A4\u09B0'),x0+50+(G.nb-1)*17,top-4);cc.textAlign='left';
      cc.strokeStyle=LN;cc.lineWidth=.8;cc.strokeRect(x0+.4,top,249.2,R*G.pitch);for(var r=0;r<R;r++){if(r%2===0){cc.fillStyle='#EAF7F0';cc.fillRect(x0+1,top+r*G.pitch+.4,248,G.pitch-.4);}}});}
  table(0,G.gt1,G.R1,G.colX);for(i=1;i<G.pages;i++)table(i,G.gt2,G.R2,G.colX);
  G.B.forEach(function(b){var cc=cx(b.pg);if(b.b===0){d.set({s:9.5,w:700,f:FUI});cc.fillStyle=INK;cc.textAlign='center';cc.fillText(DG(b.qi+1),b.nx+22,b.y+3.4);cc.textAlign='left';}bub2(cc,b);});
  function bub2(cc,b){cc.beginPath();cc.arc(b.x,b.y,b.r,0,6.2832);cc.strokeStyle='#47537A';cc.lineWidth=.8;cc.stroke();d.set({s:7.6,w:600,f:FQ});cc.fillStyle='#8A93AF';cc.textAlign='center';cc.fillText(LB(b.b),b.x,b.y+2.7);cc.textAlign='left';}
  if(G.pages>1)for(i=1;i<G.pages;i++){var c3=cx(i);d.set({s:11,w:700,f:FQ});c3.fillStyle=INK;c3.fillText(fitLine(d,Z.title,{s:11,w:700,f:FQ},380)+'  \u00B7  '+L('answer sheet, page ','\u0989\u09A4\u09CD\u09A4\u09B0\u09AA\u09A4\u09CD\u09B0, \u09AA\u09C3\u09B7\u09CD\u09A0\u09BE ')+DG(i+1),40,52);}
  d.omr=G;return d;}

/* ---- OMR scanner core: corner markers -> homography -> bubble darkness for answers AND roll / class / exam / set ---- */
function solveH(src,dst){var A=[],i,j,k;for(i=0;i<4;i++){var x=src[i][0],y=src[i][1],u=dst[i][0],v=dst[i][1];A.push([x,y,1,0,0,0,-u*x,-u*y,u]);A.push([0,0,0,x,y,1,-v*x,-v*y,v]);}
  for(i=0;i<8;i++){var p=i;for(j=i+1;j<8;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;var t=A[i];A[i]=A[p];A[p]=t;if(Math.abs(A[i][i])<1e-9)return null;
    for(j=i+1;j<8;j++){var f=A[j][i]/A[i][i];for(k=i;k<9;k++)A[j][k]-=f*A[i][k];}}
  var h=new Array(8);for(i=7;i>=0;i--){var s=A[i][8];for(j=i+1;j<8;j++)s-=A[i][j]*h[j];h[i]=s/A[i][i];}h.push(1);return h;}
function projH(h,x,y){var w=h[6]*x+h[7]*y+h[8];return[(h[0]*x+h[1]*y+h[2])/w,(h[3]*x+h[4]*y+h[5])/w];}
function omrScan(src,G,pg){
  var sw=src.width||src.naturalWidth,sh=src.height||src.naturalHeight,sc=Math.min(1,1900/Math.max(sw,sh)),w=Math.round(sw*sc),h=Math.round(sh*sc),cv=document.createElement('canvas');cv.width=w;cv.height=h;
  var c=cv.getContext('2d',{willReadFrequently:true});c.fillStyle='#fff';c.fillRect(0,0,w,h);c.drawImage(src,0,0,w,h);var id=c.getImageData(0,0,w,h).data,n=w*h,g=new Uint8Array(n),i,x,y;
  for(i=0;i<n;i++){var p=i*4;g[i]=(id[p]*77+id[p+1]*150+id[p+2]*29)>>8;}
  var I=new Float64Array((w+1)*(h+1));for(y=0;y<h;y++){var row=0;for(x=0;x<w;x++){row+=g[y*w+x];I[(y+1)*(w+1)+x+1]=I[y*(w+1)+x+1]+row;}}
  var R=Math.max(12,Math.round(w/14)),bin=new Uint8Array(n);
  for(y=0;y<h;y++){var y0=Math.max(0,y-R),y1=Math.min(h,y+R+1);for(x=0;x<w;x++){var x0=Math.max(0,x-R),x1=Math.min(w,x+R+1),s=I[y1*(w+1)+x1]-I[y0*(w+1)+x1]-I[y1*(w+1)+x0]+I[y0*(w+1)+x0],mean=s/((x1-x0)*(y1-y0));bin[y*w+x]=g[y*w+x]<mean*.72&&g[y*w+x]<150?1:0;}}
  var seen=new Uint8Array(n),stack=new Int32Array(n),cand=[];
  for(i=0;i<n;i++){if(!bin[i]||seen[i])continue;var sp=0,area=0,mnx=w,mxx=0,mny=h,mxy=0,sx=0,sy=0;stack[sp++]=i;seen[i]=1;
    while(sp){var q=stack[--sp],qx=q%w,qy=(q/w)|0;area++;sx+=qx;sy+=qy;if(qx<mnx)mnx=qx;if(qx>mxx)mxx=qx;if(qy<mny)mny=qy;if(qy>mxy)mxy=qy;
      if(qx>0&&bin[q-1]&&!seen[q-1]){seen[q-1]=1;stack[sp++]=q-1;}if(qx<w-1&&bin[q+1]&&!seen[q+1]){seen[q+1]=1;stack[sp++]=q+1;}if(qy>0&&bin[q-w]&&!seen[q-w]){seen[q-w]=1;stack[sp++]=q-w;}if(qy<h-1&&bin[q+w]&&!seen[q+w]){seen[q+w]=1;stack[sp++]=q+w;}}
    var bw=mxx-mnx+1,bh=mxy-mny+1,fill=area/(bw*bh);
    if(area>40&&bw>w*.012&&bw<w*.14&&bh>w*.012&&bh<w*.14&&bw/bh>.6&&bw/bh<1.67&&fill>.8)cand.push({x:sx/area,y:sy/area,a:area,bw:bw});}
  if(cand.length<4)return{ok:false,why:'corners'};
  var corners=[[0,0],[w,0],[0,h],[w,h]],found=[];
  for(var k=0;k<4;k++){var best=null,bd=1e18;cand.forEach(function(cd){var qx=cd.x<w/2?0:1,qy=cd.y<h/2?0:1;if(qx!==(k%2)||qy!==(k>>1))return;var dd=Math.pow(cd.x-corners[k][0],2)+Math.pow(cd.y-corners[k][1],2);if(dd<bd){bd=dd;best=cd;}});if(!best)return{ok:false,why:'corners'};found.push(best);}
  var Hh=solveH(G.fid.c,found.map(function(f){return[f.x,f.y];}));if(!Hh)return{ok:false,why:'corners'};
  var a0=projH(Hh,100,100),a1=projH(Hh,110,100),pxPt=Math.hypot(a1[0]-a0[0],a1[1]-a0[1])/10;
  if(Math.abs(found[0].bw/pxPt-G.fid.s)>G.fid.s*.6)return{ok:false,why:'corners'};
  function meas(bx,by,br){var P=projH(Hh,bx,by),Q=projH(Hh,bx+10,by),Rr=projH(Hh,bx,by+10),rx=Math.hypot(Q[0]-P[0],Q[1]-P[1])/10,ry=Math.hypot(Rr[0]-P[0],Rr[1]-P[1])/10,r=br*(rx+ry)/2*.62,cnt=0,tot=0;
    for(var yy=Math.floor(P[1]-r);yy<=P[1]+r;yy++)for(var xx=Math.floor(P[0]-r);xx<=P[0]+r;xx++){if(xx<0||yy<0||xx>=w||yy>=h)continue;if((xx-P[0])*(xx-P[0])+(yy-P[1])*(yy-P[1])>r*r)continue;tot++;if(bin[yy*w+xx])cnt++;}
    return{f:tot?cnt/tot:0,x:P[0],y:P[1],r:br*(rx+ry)/2};}
  var ans={},fr={},flags={},res=[];
  G.B.forEach(function(b){if(b.pg!==pg)return;var m=meas(b.x,b.y,b.r);(fr[b.qi]=fr[b.qi]||[])[b.b]=m.f;res.push({qi:b.qi,b:b.b,x:m.x,y:m.y,r:m.r});});
  G.items.forEach(function(it){var f=fr[it.i];if(!f)return;var q=G.Q[it.i],mx=0,mi=-1,sel=[];f.forEach(function(v,j){if(v>mx){mx=v;mi=j;}if(v>=.42)sel.push(j);});
    if(q&&q.type==='multi'){ans[it.i]=sel;if(!sel.length)flags[it.i]='blank';}
    else if(mx<.42){ans[it.i]=[];flags[it.i]='blank';}
    else{var two=sel.filter(function(j){return f[j]>=mx*.72;});if(two.length>1){ans[it.i]=[];flags[it.i]='multi';}else ans[it.i]=[mi];}});
  var info=null;
  if(pg===0){info={cls:-1,exam:-1,set:-1,roll:''};function pick(list){var mx=0,mi=-1,sec=0;list.forEach(function(e,j){if(e.f>mx){sec=mx;mx=e.f;mi=j;}else if(e.f>sec)sec=e.f;});return(mx>=.42&&sec<mx*.72)?mi:-1;}
    ['cls','exam','set'].forEach(function(k){var L=G.info[k].map(function(p){return meas(p.x,p.y,p.r);});info[k]=pick(L);L.forEach(function(m,j){res.push({qi:-1,b:j,x:m.x,y:m.y,r:m.r,g:k,on:info[k]===j});});});
    var cols={};G.info.roll.forEach(function(p){var m=meas(p.x,p.y,p.r);(cols[p.col]=cols[p.col]||[]).push(m);});
    Object.keys(cols).sort(function(a,b){return a-b;}).forEach(function(ci){var j=pick(cols[ci]);info.roll+=j<0?'?':String(j);});}
  return{ok:true,cv:cv,ans:ans,fr:fr,flags:flags,pos:res,info:info,H:Hh,corners:found};}
function nameCrop(res,G){var nm=G.name,p0=projH(res.H,nm.x,nm.y),p1=projH(res.H,nm.x+nm.w,nm.y),p2=projH(res.H,nm.x,nm.y+nm.h+4),W=Math.round(nm.w*2.2),Hh=Math.round((nm.h+4)*2.2),cv=document.createElement('canvas');cv.width=W;cv.height=Hh;
  var ex=[(p1[0]-p0[0])/W,(p1[1]-p0[1])/W],ey=[(p2[0]-p0[0])/Hh,(p2[1]-p0[1])/Hh],det=ex[0]*ey[1]-ey[0]*ex[1],a=ey[1]/det,cc=-ey[0]/det,b=-ex[1]/det,dd=ex[0]/det,e=-(a*p0[0]+cc*p0[1]),f=-(b*p0[0]+dd*p0[1]),c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,W,Hh);c.setTransform(a,b,cc,dd,e,f);c.drawImage(res.cv,0,0);return cv;}
function meritDoc(Z,rows,o){o=o||{};var d=new Doc({paper:'A4',foot:Z.title+' \u00B7 merit list',ghost:true}),m=d.m,mw=d.W-2*m;d.title=Z.title+' - merit list';brandHead(d,'Merit list');d.p(Z.title,{s:19,w:700,f:FSE,lh:25,gap:2});d.p(rows.length+' candidates   \u00B7   '+new Date().toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'}),{s:10,w:600,col:'#0E8F63',gap:8});
  var cols=[['Rank',36],['Name',mw-36-66-34-48-54-52],['Roll',66],['Set',34],['MCQ',48],['Written',54],['Total',52]];
  function head(){d.rr(m,d.y,mw,20,5,'#0B4F4A');var x=m+8;cols.forEach(function(c){d.set({s:8.5,w:700,ls:.6,f:FUI});d.c.fillStyle='#fff';d.c.fillText(c[0].toUpperCase(),x,d.y+13.5);x+=c[1];});d.y+=24;}
  head();rows.forEach(function(r,i){if(d.y+22>d.H-d.m-14){d.np();d.y=d.m+8;head();}if(i%2===0)d.rr(m,d.y-3,mw,20,4,'#EAF7F0');var x=m+8,vals=[String(i+1),r.name||'\u2014',r.roll||'\u2014',r.set||'\u2014',String(r.s),r.w==null||r.w===''?'\u2014':String(r.w),String(r.tot)];
    vals.forEach(function(v,k){d.set({s:k===6?10.5:9.5,w:k===6||k===0?700:500,f:FQ});d.c.fillStyle='#12264A';d.c.fillText(fitLine(d,v,{s:9.5,w:500,f:FQ},cols[k][1]-8),x,d.y+11);x+=cols[k][1];});d.y+=20;});
  return d;}

/* ---------- 5. result card (v5 premium) ---------- */
function goldG(c,x0,y0,x1,y1){var g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#8A6417');g.addColorStop(.28,'#E7C46A');g.addColorStop(.5,'#FFF2B8');g.addColorStop(.72,'#C99A32');g.addColorStop(1,'#8A6417');return g;}
function logoDisc(d,cx,cy,r,ring){var c=d.c;if(ring){c.beginPath();c.arc(cx,cy,r+3.2,0,6.2832);c.fillStyle=goldG(c,cx-r,cy-r,cx+r,cy+r);c.fill();}c.save();c.beginPath();c.arc(cx,cy,r,0,6.2832);c.closePath();c.fillStyle='#0b4f4a';c.fill();c.clip();if(LG)c.drawImage(LG,cx-r,cy-r,r*2,r*2);c.restore();}
function cardDoc(t,r,o){o=o||{};var d=new Doc({size:[430,300],m:18,hdr:false,S:4}),c=d.c,W=d.W,H=d.H,pct=r.total?Math.round(r.score/r.total*100):0,pass=o.pass?pct>=o.pass:true;d.title=t.title+' - result card';
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#FFFFFF');g.addColorStop(.6,'#F5FBF8');g.addColorStop(1,'#E3F6EC');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.globalAlpha=.07;c.fillStyle='#0DBE76';c.font='700 200px '+FAR;c.textAlign='right';c.direction='rtl';c.fillText('\u0625\u0642\u0631\u0623',W+14,222);c.restore();c.direction='ltr';
  var hg=c.createLinearGradient(0,0,W,0);hg.addColorStop(0,'#08403C');hg.addColorStop(.6,'#0B5A4C');hg.addColorStop(1,'#117A5C');c.fillStyle=hg;c.fillRect(0,0,W,58);c.fillStyle=goldG(c,0,0,W,0);c.fillRect(0,58,W,2.2);
  logoDisc(d,34,29,17,true);d.set({s:14,w:700,ls:3});c.fillStyle='#fff';c.fillText('IQRA QUIZ',62,27);d.set({s:8,w:700,ls:2.4});c.fillStyle='#E7C46A';c.fillText('RESULT CARD',62,41);
  var rx=W-18;if(LG2){var bh=34,bw=Math.min(90,LG2.width/LG2.height*bh);c.save();d.rr(rx-bw-6,12,bw+12,bh+4,8,'#fff');c.drawImage(LG2,rx-bw,14,bw,bh);c.restore();rx-=bw+22;}c.textAlign='right';d.set({s:8.5,w:600,ls:.6});c.fillStyle='#CFEFE2';c.fillText(new Date(r.t||Date.now()).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}),rx,34);c.textAlign='left';
  var cx=84,cy=158,R=50;c.lineWidth=12;c.lineCap='round';c.strokeStyle='#E4E8F5';c.beginPath();c.arc(cx,cy,R,0,6.2832);c.stroke();
  var pg=c.createLinearGradient(cx-R,cy-R,cx+R,cy+R);if(pass){pg.addColorStop(0,'#22D08A');pg.addColorStop(1,'#09A263');}else{pg.addColorStop(0,'#F08AB8');pg.addColorStop(1,'#C93D82');}c.strokeStyle=pg;c.beginPath();c.arc(cx,cy,R,-1.5708,-1.5708+6.2832*Math.max(.004,pct/100));c.stroke();c.lineCap='butt';
  c.textAlign='center';d.set({s:26,w:700,f:FSE});c.fillStyle='#111A36';c.fillText(pct+'%',cx,cy+6);d.set({s:8.5,w:600});c.fillStyle='#76809F';c.fillText(r.score+' / '+r.total+' marks',cx,cy+21);c.textAlign='left';
  var x=164,y=92;d.set({s:7.5,w:700,ls:1.6});c.fillStyle='#B8892B';c.fillText('PARTICIPANT',x,y);
  d.y=y+4;d.p(r.name||'\u2014',{s:19,w:700,f:FSE,x:x,mw:W-x-20,lh:23,gap:1});d.p(t.title,{s:10,w:600,col:'#47537A',x:x,mw:W-x-20,lh:13,gap:4});
  var info=[['TIME',r.sec!=null?Math.floor(r.sec/60)+' min '+('0'+(r.sec%60)).slice(-2)+' s':'\u2014']];if(o.rank)info.push(['RANK',o.rank+(o.count?' of '+o.count:'')]);
  var yy=Math.max(d.y+6,196);info.forEach(function(p,i){d.set({s:7.5,w:700,ls:1.2});c.fillStyle='#76809F';c.fillText(p[0],x+i*96,yy);d.set({s:11.5,w:700});c.fillStyle='#111A36';c.fillText(p[1],x+i*96,yy+14);});
  var bw=pass?104:122,by=yy+26;d.rr(x,by,bw,22,11,pass?'#E0F8EC':'#FFE0EF',pass?'#A8E8CB':'#F6B8C2',1);d.set({s:9.5,w:700,ls:.8});c.fillStyle=pass?'#065339':'#8A1B4C';c.textAlign='center';c.fillText(pass?'ACHIEVED \u2713':'KEEP PRACTISING',x+bw/2,by+14.5);c.textAlign='left';
  c.fillStyle=goldG(c,0,0,W,0);c.fillRect(0,H-26,W,1.2);c.fillStyle='#F3F8F6';c.fillRect(0,H-25,W,25);
  if(o.qr)d.qr(o.qr,W-80,H-100,62);d.set({s:7.5,w:600,ls:.6});c.fillStyle='#47537A';c.fillText('Issued by IQRA VOCAB',18,H-9);return d;}

/* ---------- 6. certificate (v5 premium: ivory, deep green and gold) ---------- */
function arcText(c,t,cx,cy,r,a0,span,font,col){c.save();c.font=font;c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';var n=t.length;for(var i=0;i<n;i++){var a=a0+span*(n===1?.5:i/(n-1));c.save();c.translate(cx+r*Math.cos(a),cy+r*Math.sin(a));c.rotate(a+Math.PI/2);c.fillText(t[i],0,0);c.restore();}c.restore();}
function guilloche(c,cx,cy,R,n,col,alpha,lw){c.save();c.globalAlpha=alpha;c.strokeStyle=col;c.lineWidth=lw||.45;for(var k=0;k<n;k++){c.beginPath();for(var a=0;a<=6.2832+.02;a+=.02){var rr=R*(.62+.38*Math.cos(a*7+k*6.2832/n*3))*(1-k*.014);var x=cx+rr*Math.cos(a+k*.04),y=cy+rr*Math.sin(a+k*.04);if(a===0)c.moveTo(x,y);else c.lineTo(x,y);}c.closePath();c.stroke();}c.restore();}
function scallop(c,cx,cy,R,n,amp){c.beginPath();for(var i=0;i<=n*8;i++){var a=i/(n*8)*6.2832,rr=R+amp*Math.cos(a*n);var x=cx+rr*Math.cos(a),y=cy+rr*Math.sin(a);if(i===0)c.moveTo(x,y);else c.lineTo(x,y);}c.closePath();}
function star(c,cx,cy,R,r,n){c.beginPath();for(var i=0;i<n*2;i++){var a=-1.5708+i*Math.PI/n,rr=i%2?r:R;var x=cx+rr*Math.cos(a),y=cy+rr*Math.sin(a);if(i===0)c.moveTo(x,y);else c.lineTo(x,y);}c.closePath();}
function certDoc(t,r,o){o=o||{};var d=new Doc({paper:o.paper,land:true,m:0,hdr:false,S:3.4}),c=d.c,W=d.W,H=d.H,pct=r.total?Math.round(r.score/r.total*100):0,GD='#B8892B',GR='#0B4F4A',NV='#12264A',SER='"Newsreader","VF Literata",Georgia,"Times New Roman",serif';d.title=r.name+' - certificate';
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#FFFEFA');g.addColorStop(.55,'#FBF8EE');g.addColorStop(1,'#F4F6EE');c.fillStyle=g;c.fillRect(0,0,W,H);
  guilloche(c,W/2,H/2+8,250,26,'#0B7A5A',.06,.5);guilloche(c,70,70,100,12,GD,.14,.45);guilloche(c,W-70,H-70,100,12,GD,.14,.45);guilloche(c,W-70,70,80,9,'#0B7A5A',.08,.45);guilloche(c,70,H-70,80,9,'#0B7A5A',.08,.45);
  d.rr(14,14,W-28,H-28,6,GR);d.rr(23,23,W-46,H-46,3,'#FFFDF8');d.rr(29,29,W-58,H-58,2,null,goldG(c,0,0,W,H),2.2);d.rr(36,36,W-72,H-72,1,null,'#D9B65E',.7);
  [[36,36,1,1],[W-36,36,-1,1],[36,H-36,1,-1],[W-36,H-36,-1,-1]].forEach(function(p){c.save();c.translate(p[0],p[1]);c.scale(p[2],p[3]);c.strokeStyle=goldG(c,0,0,60,60);c.lineWidth=1.4;c.beginPath();c.arc(0,0,34,0,1.5708);c.stroke();c.lineWidth=.7;c.beginPath();c.arc(0,0,25,0,1.5708);c.stroke();c.restore();});
  /* header row: IQRA logo (left), title (centre), organisation logo (right) */
  logoDisc(d,92,96,27,true);if(LG2){var bh=54,bw=Math.min(130,LG2.width/LG2.height*bh);c.drawImage(LG2,W-65-bw,96-bh/2,bw,bh);}
  c.textAlign='center';d.set({s:10,w:700,ls:6});c.fillStyle=GD;c.fillText('IQRA QUIZ',W/2+3,84);
  d.set({s:46,w:700,f:SER,ls:10});c.fillStyle=NV;c.fillText('CERTIFICATE',W/2+5,138);
  c.strokeStyle=goldG(c,W/2-220,0,W/2+220,0);c.lineWidth=1;[-1,1].forEach(function(s){c.beginPath();c.moveTo(W/2+s*30,158);c.lineTo(W/2+s*170,158);c.stroke();});c.fillStyle=goldG(c,W/2-7,151,W/2+7,165);c.beginPath();c.moveTo(W/2,151);c.lineTo(W/2+7,158);c.lineTo(W/2,165);c.lineTo(W/2-7,158);c.closePath();c.fill();
  d.set({s:12,w:700,ls:5.5,f:SER});c.fillStyle=GR;c.fillText('OF ACHIEVEMENT',W/2+3,186);
  d.set({s:13.5,w:500,f:SER});c.fillStyle='#47537A';c.fillText('This is to certify that',W/2,232);
  var nm=r.name||'\u2014',fs=42;d.set({s:fs,w:700,f:SER});while(c.measureText(nm).width>W-250&&fs>20){fs-=2;d.set({s:fs,w:700,f:SER});}c.fillStyle=NV;c.fillText(nm,W/2,282);var nw=Math.min(c.measureText(nm).width+80,W-170);
  c.strokeStyle=goldG(c,W/2-nw/2,0,W/2+nw/2,0);c.lineWidth=1.3;c.beginPath();c.moveTo(W/2-nw/2,295);c.lineTo(W/2+nw/2,295);c.stroke();
  d.set({s:13.5,w:500,f:SER});c.fillStyle='#47537A';c.fillText('has successfully completed the assessment',W/2,328);
  var tt=t.title,ts=22;d.set({s:ts,w:700,f:SER});while(c.measureText(tt).width>W-260&&ts>12){ts-=1;d.set({s:ts,w:700,f:SER});}c.fillStyle=GR;c.fillText(tt,W/2,360);
  d.set({s:14,w:500,f:SER});c.fillStyle=NV;c.fillText('securing '+r.score+' out of '+r.total+' marks ('+pct+'%)',W/2,392);
  var date=new Date(r.t||Date.now()).toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'}),y=H-100;
  c.strokeStyle='#8f98b5';c.lineWidth=.8;[[190,326],[506,662]].forEach(function(p){c.beginPath();c.moveTo(p[0],y);c.lineTo(p[1],y);c.stroke();});
  d.set({s:12,w:600,f:SER});c.fillStyle=NV;c.fillText(date,258,y-7);d.set({s:7.5,w:700,ls:1.6});c.fillStyle='#76809F';c.fillText('DATE OF ISSUE',258,y+13);c.fillText('AUTHORISED SIGNATORY',584,y+13);d.set({s:8,w:600,ls:.8});c.fillStyle='#47537A';c.fillText('IQRA QUIZ',584,y+25);
  if(o.id){d.set({s:7.5,w:700,ls:1.4});c.fillStyle='#76809F';c.fillText('CERTIFICATE NO.',730,y-14);d.set({s:9.5,w:700,ls:.6});c.fillStyle=NV;c.fillText(o.id,730,y-1);}
  if(o.qr){var qs=62;d.qr(o.qr,112-qs/2,y-qs+10,qs);d.set({s:7,w:700,ls:1.2});c.fillStyle='#76809F';c.fillText('SCAN TO VERIFY',112,y+22);}
  var sx=W/2,sy=H-112;c.fillStyle='#0E7A56';[-1,1].forEach(function(s){c.beginPath();c.moveTo(sx+s*10,sy+18);c.lineTo(sx+s*28,sy+46);c.lineTo(sx+s*17,sy+41);c.lineTo(sx+s*10,sy+50);c.lineTo(sx+s*2,sy+28);c.closePath();c.fill();c.strokeStyle='#D9B65E';c.lineWidth=.8;c.stroke();});
  c.save();c.shadowColor='rgba(120,84,10,.35)';c.shadowBlur=8;c.shadowOffsetY=2;scallop(c,sx,sy,38,26,2.5);c.fillStyle=goldG(c,sx-40,sy-40,sx+40,sy+40);c.fill();c.restore();
  c.beginPath();c.arc(sx,sy,31,0,6.2832);c.strokeStyle='#8A6417';c.lineWidth=.9;c.stroke();c.beginPath();c.arc(sx,sy,28,0,6.2832);c.fillStyle=GR;c.fill();c.strokeStyle='#F7E3A1';c.lineWidth=.9;c.stroke();
  star(c,sx,sy+1,16,7,8);c.fillStyle=goldG(c,sx-16,sy-16,sx+16,sy+16);c.fill();arcText(c,'VERIFIED \u00B7 IQRA QUIZ',sx,sy,34.5,-2.62,2.1,'700 5.2px '+FUI,'#F3DFA0');
  if(o.qr){d.set({s:7.5,w:500,ls:.5});c.fillStyle='#76809F';c.fillText('The authenticity of this certificate can be checked by scanning the QR code.',W/2,H-46);}
  c.textAlign='left';return d;}

/* ================= quiz site: logo curtain + quiz player (also used for the studio's demo preview) ================= */
/* ===== v7 CORE: new question types (blank, match, order, num, img), partial + negative marking, fast-answer flags, picture helpers ===== */
var NT={blank:1,match:1,order:1,num:1,img:1};
var TYPN={mcq:'Multiple choice',multi:'Checkboxes',tf:'True / False',short:'Short answer',para:'Paragraph (not graded)',blank:'Fill in the blank',match:'Matching',order:'Put in order',num:'Number answer',img:'Picture choices'};
function isMulti(q){return q.type==='multi'||(q.type==='img'&&!!q.mm);}
function r2(x){return Math.round(x*100)/100;}
function numVal(s){s=bnDig(String(s==null?'':s)).replace(/[\u2212\u2013]/g,'-').replace(/\u066B/g,'.').replace(/[,\s\u066C]/g,'').replace(/%$/,'');if(!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s))return NaN;return parseFloat(s);}
function numOk(q,a){var v=numVal(a);if(isNaN(v))return false;var tol=Math.abs(+q.tol||0),tp=Math.abs(+q.tolp||0);return (q.ans||[]).some(function(x){var t=numVal(x);if(isNaN(t))return false;var d=Math.max(tol,Math.abs(t)*tp/100);return Math.abs(v-t)<=d+1e-9*Math.max(1,Math.abs(t));});}
function matchOk(q,a){var P=q.pairs||[];if(!P.length||!Array.isArray(a)||a.length!==P.length)return false;return P.every(function(p,i){var j=a[i];return j!=null&&j>=0&&!!P[j]&&String(P[j][1]).trim()===String(p[1]).trim();});}
function orderOk(q,a){var O=q.opts||[];if(!O.length||!Array.isArray(a)||a.length!==O.length)return false;var seen={};return a.every(function(j,i){if(j==null||j<0||j>=O.length||seen[j])return false;seen[j]=1;return String(O[j]).trim()===String(O[i]).trim();});}
/* print permutation for matching / ordering on paper (stable per question, never the identity) */
function pperm(q){var n=q.type==='match'?(q.pairs||[]).length:(q.opts||[]).length,a=[],i;for(i=0;i<n;i++)a.push(i);seedShuf(a,'pp'+q.id);if(n>1&&a.every(function(v,k){return v===k;}))a.push(a.shift());return a;}
function numAns(q){var s=(q.ans||[]).join(' / '),tl=[];if(+q.tol)tl.push('\u00B1'+q.tol);if(+q.tolp)tl.push('\u00B1'+q.tolp+'%');return s+(tl.length?'  ('+tl.join(' or ')+')':'');}
/* is a question complete enough to save? */
function qReady(q){var t=q.type;if(t==='para')return !!String(q.text||'').trim();if(!String(q.text||'').trim()&&t!=='img'&&t!=='match')return false;
  if(t==='match'){var P=q.pairs||[];return P.length>=2&&P.every(function(p){return String(p[0]).trim()&&String(p[1]).trim();});}
  if(t==='order'){var O=q.opts||[];return O.length>=2&&O.every(function(o){return String(o).trim();});}
  if(t==='num')return (q.ans||[]).length>0&&(q.ans||[]).every(function(x){return !isNaN(numVal(x));});
  if(t==='img'){var oi=q.oi||[];return oi.length>=2&&oi.every(Boolean)&&(q.ans||[]).length>0&&String(q.text||'').trim().length>0;}
  return !!(q.ans&&q.ans.length);}
/* marks for one question: full, partial (checkbox) or negative */
function mark(q,a,S){if(q.type==='para')return 0;var p=+q.pts||0;if(!hasAns(q,a))return 0;if(grade(q,a)>0)return p;
  var nv=S&&S.neg?Math.max(0,+S.nv||0):0;
  if(isMulti(q)&&S&&S.pm){var C=q.ans||[],X=a||[],right=X.filter(function(x){return C.indexOf(x)>=0;}).length,wrong=X.length-right,pc=C.length?Math.max(0,right-wrong)/C.length:0;if(pc>0)return r2(p*pc);}
  return nv?-r2(p*nv):0;}
/* reading time (seconds) below which an answer cannot have been read: used for the red flag in Results */
function readSec(q){var t=String(q.text||'')+' '+(q.opts||[]).join(' ')+' '+(q.pairs||[]).map(function(p){return p.join(' ');}).join(' '),w=t.split(/\s+/).filter(Boolean).length;return Math.max(1,Math.min(12,w/9));}
function fastOf(L,R){var tq={},a={},out=[],n=0;try{tq=JSON.parse(R.tq||'{}');}catch(e){}try{a=JSON.parse(R.a||'{}');}catch(e){}
  L.q.forEach(function(q,i){if(q.type==='para'||!hasAns(q,a[q.id]))return;n++;var t=tq[q.id];if(t!=null&&t<readSec(q))out.push(i+1);});
  return{list:out,n:n,flag:out.length>=3||(n>=4&&out.length/n>=.4)};}
/* ===== pictures in PDFs: decode once, draw synchronously ===== */
var IMGC={};
function imgsReady(Z){var us=[];(Z.q||[]).forEach(function(q){if(q.img)us.push(q.img);(q.oi||[]).forEach(function(u){if(u)us.push(u);});});
  var need=us.filter(function(u,i){return us.indexOf(u)===i&&IMGC[u]===undefined;});
  return Promise.all(need.map(function(u){return new Promise(function(res){var im=new Image();im.onload=function(){IMGC[u]=im;res();};im.onerror=function(){IMGC[u]=null;res();};im.src=u;});}));}
function imgDim(u,maxW,maxH){var im=IMGC[u];if(!im)return null;var s=Math.min(maxW/im.width,maxH/im.height,1);return{im:im,w:im.width*s,h:im.height*s};}
function dImg(d,u,maxW,maxH,x){var g=imgDim(u,maxW,maxH);if(!g)return;d.room(g.h+6);d.c.drawImage(g.im,x==null?d.m:x,d.y+1,g.w,g.h);d.y+=g.h+6;}
function dOptImgs(d,q,x,ts){var oi=q.oi||[];if(!oi.some(Boolean))return;d.room(ts+16);oi.forEach(function(u,i){var cx=x+i*(ts+8),g=imgDim(u,ts-4,ts-4);d.rr(cx,d.y,ts,ts,4,'#fff','#DCE1EF',.8);if(g)d.c.drawImage(g.im,cx+(ts-g.w)/2,d.y+(ts-g.h)/2,g.w,g.h);d.set({s:9,w:700});d.c.fillStyle='#0E8F63';d.c.fillText(letter(i),cx+2,d.y+ts+10);});d.y+=ts+16;}
function shrinkTo(f,maxPx,maxBytes){return new Promise(function(res,rej){var fr=new FileReader();fr.onerror=rej;fr.onload=function(){var im=new Image();im.onerror=rej;im.onload=function(){var s=Math.min(1,maxPx/Math.max(im.width,im.height)),cv=document.createElement('canvas'),c,qv=.8,u;cv.width=Math.max(1,Math.round(im.width*s));cv.height=Math.max(1,Math.round(im.height*s));c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.drawImage(im,0,0,cv.width,cv.height);u=cv.toDataURL('image/jpeg',qv);while(u.length>maxBytes&&qv>.3){qv-=.1;u=cv.toDataURL('image/jpeg',qv);}res(u);};im.src=fr.result;};fr.readAsDataURL(f);});}

/* ===== v7 learner inputs for the new question types (also used by practice mode for every type) ===== */
function matchOrd(q,env){var o=env.ords;if(!o[q.id]){var a=(q.pairs||[]).map(function(_,i){return i;});shuf(a);o[q.id]=a;}return o[q.id];}
function orderOrd(q,env){var o=env.ords;if(!o[q.id]){var a=(q.opts||[]).map(function(_,i){return i;}),k=0;do{shuf(a);}while(a.length>1&&++k<12&&a.every(function(v,i){return v===i;}));o[q.id]=a;}return o[q.id];}
function qInput(q,env){var A=env.A,box=E('div',{class:'xn'}),t=q.type,ch=function(){if(env.onChange)env.onChange();},ord;
  if(t==='blank'||t==='num'){var inp=E('input',{class:'q-in',placeholder:t==='num'?'Type a number':'Type the missing word',value:A[q.id]||'',inputmode:t==='num'?'decimal':'text',autocomplete:'off',autocapitalize:'off',spellcheck:'false',oninput:function(){A[q.id]=this.value;ch();}});if(env.guard)env.guard(inp);box.append(inp);}
  else if(t==='match'){var P=q.pairs||[];ord=matchOrd(q,env);
    P.forEach(function(p,i){var cur0=(A[q.id]&&A[q.id].length===P.length)?A[q.id][i]:-1,sel=E('select',{class:'q-in xsel'},E('option',{value:'-1'},'Choose\u2026'));ord.forEach(function(j){sel.append(E('option',{value:String(j)},P[j][1]));});sel.value=String(cur0);
      sel.onchange=function(){var c=(A[q.id]&&A[q.id].length===P.length)?A[q.id].slice():P.map(function(){return -1;});c[i]=+sel.value;A[q.id]=c;ch();};box.append(E('div',{class:'xmr'},E('span',{class:'xml'},p[0]),sel));});}
  else if(t==='order'){var O=q.opts||[];
    var draw=function(){box.innerHTML='';var touched=!!(A[q.id]&&A[q.id].length===O.length),cur=touched?A[q.id]:orderOrd(q,env);
      cur.forEach(function(j,pos){var up=E('button',{type:'button',class:'xmv','aria-label':'Move up',onclick:function(){mv(pos,-1);}},'\u2191'),dn=E('button',{type:'button',class:'xmv','aria-label':'Move down',onclick:function(){mv(pos,1);}},'\u2193');if(pos===0)up.disabled=true;if(pos===cur.length-1)dn.disabled=true;box.append(E('div',{class:'xor'+(touched?' on':'')},E('span',{class:'xon'},String(pos+1)),E('span',{class:'xot'},O[j]),up,dn));});
      if(!touched)box.append(E('button',{type:'button',class:'xb',style:'margin-top:6px',onclick:function(){A[q.id]=cur.slice();ch();draw();}},'\u2713 Keep this order'));};
    var mv=function(pos,d){var c=(A[q.id]&&A[q.id].length===O.length?A[q.id]:orderOrd(q,env)).slice(),j=pos+d;if(j<0||j>=c.length)return;var x=c[pos];c[pos]=c[j];c[j]=x;A[q.id]=c;ch();draw();};
    draw();}
  else if(t==='img'){var op=q.opts||[],oi=q.oi||[],multi=isMulti(q),btns=[];ord=env.ord?env.ord(q):op.map(function(_,i){return i;});
    var grid=E('div',{class:'xig'});
    var paint=function(){btns.forEach(function(b){var on=(A[q.id]||[]).indexOf(b._i)>=0;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',String(on));});};
    ord.forEach(function(i,k){var b=E('button',{type:'button',class:'xio'},E('span',{class:'xk'},letter(k)),E('img',{src:oi[i]||'',alt:op[i]||letter(k)}),op[i]?E('span',{class:'xic'},op[i]):null);b._i=i;btns.push(b);
      b.onclick=function(){var a=A[q.id]||[];A[q.id]=multi?(a.indexOf(i)>=0?a.filter(function(x){return x!==i;}):a.concat(i)):[i];paint();ch();if(env.picked&&!multi)env.picked();};grid.append(b);});
    box.append(grid);paint();}
  return box;}
/* one widget for every type (practice mode) */
function qWidget(q,env){var A=env.A,t=q.type,ch=function(){if(env.onChange)env.onChange();};if(NT[t])return qInput(q,env);
  if(t==='short'||t==='para'){var el=t==='para'?E('textarea',{class:'q-in',rows:3,placeholder:'Your answer',oninput:function(){A[q.id]=this.value;ch();}},A[q.id]||''):E('input',{class:'q-in',placeholder:'Your answer',value:A[q.id]||'',autocomplete:'off',autocapitalize:'off',oninput:function(){A[q.id]=this.value;ch();}});return el;}
  var multi=t==='multi',o=optsOf(q),box=E('div',{class:'xopts'}),btns=[],ord=o.map(function(_,i){return i;});
  var paint=function(){btns.forEach(function(b){var on=(A[q.id]||[]).indexOf(b._i)>=0;b.classList.toggle('sel',on);});};
  ord.forEach(function(i,k){var b=E('button',{type:'button',class:'xo'},E('span',{class:'k'},letter(k)),E('span',{class:'t'},o[i]));b._i=i;btns.push(b);b.onclick=function(){var a=A[q.id]||[];A[q.id]=multi?(a.indexOf(i)>=0?a.filter(function(x){return x!==i;}):a.concat(i)):[i];paint();ch();};box.append(b);});return box;}
/* practice mode: only the questions the learner missed, with instant feedback; nothing is saved or scored */
function practice(S,qs,onClose){
  var pv=E('div',{class:'qv qpage qs-ov',style:'z-index:2147483300'}),c=E('div',{class:'qc'}),list=qs.slice(),i=0,miss=[],right=0,A={},env;
  pv.append(E('div',{class:'qbar'},E('button',{class:'q-btn g',style:'margin:0;padding:5px 10px',onclick:function(){pv.remove();if(onClose)onClose();}},S&&S.home?'\u2039 Close':'\u2039 Back to result'),E('span',{class:'qpill on'},'PRACTICE \u00B7 not scored')),c);if(S&&S.home)pv.classList.add('iqqm-ov');document.body.append(pv);
  function step(){c.innerHTML='';if(i>=list.length)return fin();var q=list[i],card=E('div',{class:'qt xcard h'+(i%4)}),fb2=E('div'),chk;A={};env={A:A,ords:{},onChange:function(){},ord:null,guard:null};
    card.append(E('span',{class:'xp'},'Question '+(i+1)+' / '+list.length),E('div',{class:S&&S.home?'iqq-qt':'xq'},q.text));qImg(card,q);card.append(qWidget(q,env),fb2);
    chk=E('button',{class:'xb pri',type:'button',style:'margin-top:12px',onclick:function(){if(chk._done){i++;step();return;}var a=A[q.id],ok=hasAns(q,a)&&okOf(q,a);chk._done=true;if(ok)right++;else miss.push(q);if(S&&S.onAns)S.onAns(q,ok);snd(ok?'ok':'bad');
      fb2.append(E('div',{class:'xhintp',style:'background:'+(ok?'#E0F8EC':'#FFE0E5')+';border-color:'+(ok?'#A8E8CB':'#F6B8C2')+';color:'+(ok?'#065339':'#7B1022')},ok?'\u2713 Correct':'\u2717 Not quite. Answer: '+ansFull(q)),q.ex?E('div',{class:'xex'},E('b',null,'Why: '),q.ex):'');chk.textContent=i+1>=list.length?'Finish':'Next \u2192';}},'Check');
    card.append(chk);c.append(card);}
  function fin(){c.innerHTML='';var again=miss.slice();c.append(E('div',{class:'qt h1 qctr xhero'},E('div',{class:'xeyebrow'},'Practice finished'),E('h2',null,right+' / '+list.length+' correct'),E('p',{class:'qm'},again.length?again.length+' still to practise. '+(S&&S.home?'':'This is only for practice, your marks are unchanged.')+'':'You got every one right this time. Well done!'),
    again.length?E('button',{class:'q-btn big',onclick:function(){list=again;i=0;miss=[];right=0;step();}},'Practise the '+again.length+' I missed again'):null,E('button',{class:'q-btn g big',onclick:function(){pv.remove();if(onClose)onClose();}},S&&S.home?'Done':'Back to my result')));snd('done');}
  step();}

/* ===== v7 STORAGE: resume progress, offline outbox, cached quiz + user (all in this browser only; every access is guarded) ===== */
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);return true;}catch(e){return false;}}
function lsDel(k){try{localStorage.removeItem(k);}catch(e){}}
function lsJ(k,d){try{var v=JSON.parse(lsGet(k));return v==null?d:v;}catch(e){return d;}}
function qSig(L){var s=(L.q||[]).map(function(q){return q.id;}).join(','),h=5381,i;for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (L.q||[]).length+':'+(h>>>0);}
function progKey(k,uid){return 'iqq.p.'+k+'.'+uid;}
function progLoad(k,uid,L){var p=lsJ(progKey(k,uid),null);if(!p||p.sig!==qSig(L)||!p.A)return null;return p;}
function progSave(k,uid,p){if(!lsSet(progKey(k,uid),JSON.stringify(p))){var l=Object.assign({},p);l.A={};lsSet(progKey(k,uid),JSON.stringify(l));}}
function progDel(k,uid){lsDel(progKey(k,uid));}
var OUTK='iqq.out';
function outList(){var a=lsJ(OUTK,[]);return Array.isArray(a)?a:[];}
function outAdd(k,uid,title,resp){var a=outList().filter(function(x){return !(x.k===k&&x.uid===uid);});a.push({k:k,uid:uid,title:title,resp:resp,at:Date.now()});lsSet(OUTK,JSON.stringify(a));}
function outHas(k,uid){return outList().some(function(x){return x.k===k&&x.uid===uid;});}
function outFlush(f){return who(f).then(function(u){var list=outList().filter(function(x){return u&&x.uid===u.uid;});if(!list.length)return 0;var sent=0;
  return list.reduce(function(p,x){return p.then(function(){var ref=f.fs.doc(f.db,'qresp',x.k,'r',x.uid);return f.fs.getDoc(ref).then(function(s){return s.exists()?true:f.fs.setDoc(ref,x.resp).then(function(){sent++;return true;});}).then(function(){lsSet(OUTK,JSON.stringify(outList().filter(function(y){return !(y.k===x.k&&y.uid===x.uid);})));},function(){});});},Promise.resolve()).then(function(){return sent;});}).catch(function(){return 0;});}
function tryFlush(){if(!outList().length)return Promise.resolve(0);return fb().then(outFlush).catch(function(){return 0;});}
function cacheQuiz(k,L){var s;try{s=JSON.stringify(L);}catch(e){return;}if(!lsSet('iqq.q.'+k,s)){var l=JSON.parse(s);(l.q||[]).forEach(function(q){delete q.img;delete q.oi;});lsSet('iqq.q.'+k,JSON.stringify(l));}}
function cachedQuiz(k){var L=lsJ('iqq.q.'+k,null);return L&&L.q?L:null;}
function saveUser(u){if(u&&u.uid)lsSet('iqq.user',JSON.stringify({uid:u.uid,email:u.email||'',displayName:u.displayName||''}));}
function cachedUser(){var u=lsJ('iqq.user',null);return u&&u.uid?u:null;}
function withTimeout(p,ms){return new Promise(function(res,rej){var t=setTimeout(function(){rej(new Error('timeout'));},ms);p.then(function(v){clearTimeout(t);res(v);},function(e){clearTimeout(t);rej(e);});});}

/* ===== v7 GAMIFICATION (only on the learner's own phone: streak, XP, level, badges, avatar) ===== */
var GK='iqq.g',AVS=['\uD83E\uDD8A','\uD83D\uDC3C','\uD83E\uDD81','\uD83D\uDC2F','\uD83D\uDC28','\uD83D\uDC27','\uD83E\uDD89','\uD83E\uDD84','\uD83D\uDC22','\uD83D\uDC2C','\uD83E\uDD8B','\uD83D\uDC19','\uD83D\uDE80','\uD83C\uDF1F','\uD83E\uDDE0','\uD83C\uDFAF','\uD83C\uDFC6','\uD83D\uDCDA','\uD83C\uDF31','\uD83D\uDD25','\uD83C\uDFA8','\u26A1','\uD83C\uDF08','\uD83D\uDE0E'];
var LVN=['Newcomer','Learner','Explorer','Scholar','Achiever','Expert','Master','Champion','Legend','Grandmaster'];
var BDG=[['first','\uD83C\uDFAF','First quiz','\u09AA\u09CD\u09B0\u09A5\u09AE \u0995\u09C1\u0987\u099C'],['pass','\u2705','First pass','\u09AA\u09CD\u09B0\u09A5\u09AE \u09AA\u09BE\u09B8'],['perfect','\uD83D\uDCAF','Full marks','\u09AA\u09C1\u09B0\u09CB \u09A8\u09AE\u09CD\u09AC\u09B0'],['s3','\uD83D\uDD25','3-day streak','\u09E9 \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0995'],['s7','\uD83D\uDD25','7-day streak','\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0995'],['s30','\uD83C\uDF0B','30-day streak','\u09E9\u09E6 \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0995'],['q5','\uD83D\uDCDA','5 quizzes','\u09EB\u099F\u09BF \u0995\u09C1\u0987\u099C'],['q10','\uD83C\uDF93','10 quizzes','\u09E7\u09E6\u099F\u09BF \u0995\u09C1\u0987\u099C'],['lv5','\uD83C\uDFC6','Level 5','\u09B2\u09C7\u09AD\u09C7\u09B2 \u09EB'],['clean','\uD83D\uDEE1\uFE0F','Fair player','\u09B8\u09CE \u0996\u09C7\u09B2\u09CB\u09AF\u09BC\u09BE\u09A1\u09BC']];
function gLoad(){var g=lsJ(GK,null);if(!g||typeof g!=='object')g={};g.xp=+g.xp||0;g.streak=+g.streak||0;g.best=+g.best||0;g.last=g.last||'';g.n=+g.n||0;g.b=g.b||{};g.done=g.done||{};if(!g.av)g.av=AVS[Math.floor(Math.random()*AVS.length)];return g;}
function gSave(g){lsSet(GK,JSON.stringify(g));}
function dayKey(t){var d=new Date(t||Date.now());return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function lvOf(xp){var l=1+Math.floor(Math.sqrt(xp/40)),a=40*(l-1)*(l-1),b=40*l*l;return{l:l,name:LVN[Math.min(LVN.length-1,l-1)],a:a,b:b,pct:Math.round((xp-a)/(b-a)*100)};}
function gRecord(k,pct,pass,vio,acOn){var g=gLoad();if(g.done[k])return{g:g,gain:0,neu:[],streak:g.streak,up:false};var before=lvOf(g.xp).l,today=dayKey(),yest=dayKey(Date.now()-864e5);
  if(g.last!==today){g.streak=g.last===yest?g.streak+1:1;g.last=today;}if(g.streak>g.best)g.best=g.streak;g.n++;g.done[k]=1;
  var gain=10+Math.round(Math.min(100,pct)/2)+(pass?20:0)+(pct>=100?50:0)+2*Math.min(g.streak,7);g.xp+=gain;var neu=[];
  function give(id){if(!g.b[id]){g.b[id]=Date.now();neu.push(id);}}
  give('first');if(pass)give('pass');if(pct>=100)give('perfect');if(g.streak>=3)give('s3');if(g.streak>=7)give('s7');if(g.streak>=30)give('s30');if(g.n>=5)give('q5');if(g.n>=10)give('q10');if(lvOf(g.xp).l>=5)give('lv5');if(acOn&&!vio)give('clean');
  gSave(g);return{g:g,gain:gain,neu:neu,streak:g.streak,up:lvOf(g.xp).l>before};}
function bdgOf(id){return BDG.filter(function(b){return b[0]===id;})[0];}
function gStrip(onChange){var g=gLoad(),lv=lvOf(g.xp),av=E('button',{type:'button',class:'gav','aria-label':'Open my profile',onclick:function(){gSheet(function(){onChange&&onChange();});}},g.av);
  return E('div',{class:'gp'},av,E('div',{class:'gpi'},E('b',null,'Level '+lv.l+' \u00B7 '+lv.name),E('div',{class:'qbar2'},E('i',{style:'width:'+lv.pct+'%'})),E('span',null,g.xp+' XP  \u00B7  \uD83D\uDD25 '+g.streak+(g.streak===1?' day':' days'))));}
function gSheet(done){var g=gLoad(),shade=E('div',{class:'qshade',style:'z-index:2147483300',onclick:function(e){if(e.target===shade){shade.remove();done&&done();}}}),sh=E('div',{class:'qsheet qv'}),lv=lvOf(g.xp);
  function draw(){sh.innerHTML='';g=gLoad();lv=lvOf(g.xp);sh.append(E('div',{class:'qhead'},E('div',null,E('h2',null,'My profile'),E('div',{class:'qm'},'Saved on this phone only')),E('button',{class:'q-btn g',style:'margin:0',onclick:function(){shade.remove();done&&done();}},'Close')),
    E('div',{class:'gp',style:'margin-bottom:6px'},E('div',{class:'gav big'},g.av),E('div',{class:'gpi'},E('b',null,'Level '+lv.l+' \u00B7 '+lv.name),E('div',{class:'qbar2'},E('i',{style:'width:'+lv.pct+'%'})),E('span',null,g.xp+' XP  \u00B7  next level at '+lv.b+' XP'))),
    E('div',{class:'qstat'},E('div',null,E('b',null,String(g.streak)),E('span',null,'day streak')),E('div',null,E('b',null,String(g.best)),E('span',null,'best streak')),E('div',null,E('b',null,String(g.n)),E('span',null,'quizzes'))),
    E('div',{class:'qsec'},'Choose your avatar'));var av=E('div',{class:'gavs'});AVS.forEach(function(a){av.append(E('button',{type:'button',class:'gav'+(a===g.av?' on':''),onclick:function(){g.av=a;gSave(g);draw();}},a));});sh.append(av,E('div',{class:'qsec'},'Badges'));
    var bg=E('div',{class:'gbs'});BDG.forEach(function(b){var on=!!g.b[b[0]];bg.append(E('div',{class:'gb'+(on?' on':'')},E('i',null,b[1]),E('b',null,b[2]),E('span',null,b[3])));});sh.append(bg);}
  draw();shade.append(sh);document.body.append(shade);}

/* ===== v7 XLSX writer: real .xlsx with several sheets, no library (ZIP "stored" + SpreadsheetML) ===== */
var CRCT=null;
function crc32(u8){if(!CRCT){CRCT=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CRCT[n]=c>>>0;}}var c2=0xFFFFFFFF;for(var i=0;i<u8.length;i++)c2=CRCT[(c2^u8[i])&255]^(c2>>>8);return(c2^0xFFFFFFFF)>>>0;}
function zipStore(files){var enc=new TextEncoder(),parts=[],cd=[],off=0,dt=new Date(),dd=((dt.getFullYear()-1980)<<9)|((dt.getMonth()+1)<<5)|dt.getDate(),tt=(dt.getHours()<<11)|(dt.getMinutes()<<5)|(dt.getSeconds()>>1);
  function u16(v){return[v&255,(v>>>8)&255];}function u32(v){return[v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255];}
  files.forEach(function(f){var nm=enc.encode(f.name),data=typeof f.data==='string'?enc.encode(f.data):f.data,crc=crc32(data);
    var h=[].concat(u32(0x04034b50),u16(20),u16(0x0800),u16(0),u16(tt),u16(dd),u32(crc),u32(data.length),u32(data.length),u16(nm.length),u16(0));parts.push(new Uint8Array(h),nm,data);
    cd.push({nm:nm,crc:crc,len:data.length,off:off});off+=h.length+nm.length+data.length;});
  var cds=off,cdl=0;cd.forEach(function(e){var h=[].concat(u32(0x02014b50),u16(20),u16(20),u16(0x0800),u16(0),u16(tt),u16(dd),u32(e.crc),u32(e.len),u32(e.len),u16(e.nm.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(e.off));parts.push(new Uint8Array(h),e.nm);cdl+=h.length+e.nm.length;});
  parts.push(new Uint8Array([].concat(u32(0x06054b50),u16(0),u16(0),u16(cd.length),u16(cd.length),u32(cdl),u32(cds),u16(0))));return new Blob(parts,{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});}
function xEsc(s){return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function xCol(i){var s='';i++;while(i>0){var m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26);}return s;}
/* sheets: [{name,rows:[[cell]],widths:[n],head:true,title:true}]. cell = number | string | {v,s} where s: 0 plain, 1 header, 2 title, 3 percent-ish bold, 4 red */
function xlsxBlob(sheets){var files=[],ct='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>';
  sheets.forEach(function(s,i){ct+='<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';});ct+='</Types>';
  files.push({name:'[Content_Types].xml',data:ct});
  files.push({name:'_rels/.rels',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'});
  var wb='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>',rel='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">';
  sheets.forEach(function(s,i){wb+='<sheet name="'+xEsc(String(s.name).replace(/[\[\]:*?\/\\]/g,' ').slice(0,31))+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>';rel+='<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>';});
  wb+='</sheets></workbook>';rel+='<Relationship Id="rId'+(sheets.length+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
  files.push({name:'xl/workbook.xml',data:wb},{name:'xl/_rels/workbook.xml.rels',data:rel});
  files.push({name:'xl/styles.xml',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="5"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="15"/><color rgb="FF0E8F63"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFD0304B"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0DBE76"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'});
  sheets.forEach(function(s,i){var x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
    if(s.freeze)x+='<sheetViews><sheetView workbookViewId="0"><pane ySplit="'+s.freeze+'" topLeftCell="A'+(s.freeze+1)+'" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>';
    if(s.widths&&s.widths.length){x+='<cols>';s.widths.forEach(function(w,j){x+='<col min="'+(j+1)+'" max="'+(j+1)+'" width="'+w+'" customWidth="1"/>';});x+='</cols>';}
    x+='<sheetData>';s.rows.forEach(function(row,ri){x+='<row r="'+(ri+1)+'">';row.forEach(function(cell,ci){if(cell==null||cell==='')return;var v=cell,st=0;if(typeof cell==='object'){v=cell.v;st=cell.s||0;}if(v==null||v==='')return;var ref=xCol(ci)+(ri+1);
        if(typeof v==='number'&&isFinite(v))x+='<c r="'+ref+'"'+(st?' s="'+st+'"':'')+'><v>'+v+'</v></c>';else x+='<c r="'+ref+'" t="inlineStr"'+(st?' s="'+st+'"':'')+'><is><t xml:space="preserve">'+xEsc(v)+'</t></is></c>';});x+='</row>';});
    x+='</sheetData></worksheet>';files.push({name:'xl/worksheets/sheet'+(i+1)+'.xml',data:x});});
  return zipStore(files);}

/* ===== v7 EDITOR helpers: new question types, drafts that survive a closed browser ===== */
function initType(q,t){var old=q.type;q.type=t;
  if(t==='tf'||t==='mcq'||t==='multi'){q.ans=[0];if(!q.opts||q.opts.length<2||old==='order'||old==='img')q.opts=['Option 1','Option 2'];}
  else if(t==='short'||t==='blank'){q.ans=(old==='short'||old==='blank')?(q.ans||[]).filter(function(x){return typeof x==='string';}):[];}
  else if(t==='para'){q.ans=[];}
  else if(t==='num'){q.ans=old==='num'?q.ans:[];q.tol=+q.tol||0;}
  else if(t==='match'){if(!q.pairs||q.pairs.length<2)q.pairs=[['',''],['','']];q.ans=[];}
  else if(t==='order'){if(old!=='order'||!q.opts||q.opts.length<2)q.opts=['','',''];q.ans=q.opts.map(function(_,i){return i;});}
  else if(t==='img'){if(old!=='img'||!q.oi||q.oi.length<2){q.opts=['',''];q.oi=['',''];}q.ans=[0];}
  if(t!=='img'){delete q.oi;delete q.mm;}if(t!=='match')delete q.pairs;if(t!=='num'){delete q.tol;delete q.tolp;}if(t!=='short'&&t!=='blank')delete q.strict;
}
function qHelp(q){var t=q.type;return t==='match'?'Add at least two pairs, with both sides filled.':t==='order'?'Add at least two items, all filled in.':t==='num'?'Enter a correct number.':t==='img'?'Add the question text, a picture for every option, and tick the correct one.':t==='blank'?'Add the sentence and an accepted answer.':'It needs text and a correct answer.';}
function editNew(c,q,redraw){var t=q.type,trim=function(x){return String(x).trim();};
  if(t==='blank'){c.append(E('div',{class:'qm'},'Type the sentence and put ____ where the word is hidden. The learner types the missing word.'),E('button',{class:'q-btn g',onclick:function(){q.text=String(q.text||'').replace(/\s+$/,'')+' ____';redraw();}},'+ Insert blank ____'),
    E('input',{class:'q-in',placeholder:'Accepted answers, separated by commas',value:(q.ans||[]).join(', '),oninput:function(){q.ans=this.value.split(',').map(trim).filter(Boolean);}}),E('div',{class:'qm',style:'margin:2px 0'},'Close spellings are accepted automatically, even Bangla typed in English letters.'),toggle('Strict spelling for this question',!!q.strict,function(v){q.strict=v;}));}
  else if(t==='num'){c.append(E('input',{class:'q-in',placeholder:'Correct number (more than one accepted: separate with commas)',value:(q.ans||[]).join(', '),inputmode:'decimal',oninput:function(){q.ans=this.value.split(',').map(trim).filter(Boolean);}}),
    E('div',{class:'qrow'},E('span',{class:'qm'},'Allowed error \u00B1'),E('input',{class:'q-in',type:'number',min:0,step:'any',value:q.tol||0,style:'width:100px;flex:none',oninput:function(){q.tol=Math.max(0,+this.value||0);}}),E('span',{class:'qm'},'or \u00B1 %'),E('input',{class:'q-in',type:'number',min:0,step:'any',value:q.tolp||0,style:'width:100px;flex:none',oninput:function(){q.tolp=Math.max(0,+this.value||0);}})),
    E('div',{class:'qm'},'An answer within the allowed error counts as correct (the larger of the two limits is used). Bangla digits are understood.'));}
  else if(t==='match'){var P=q.pairs=q.pairs||[['','']];c.append(E('div',{class:'qm'},'Write each left item and its correct match. Learners see the right side shuffled.'));
    P.forEach(function(p,i){c.append(E('div',{class:'qrow'},E('input',{class:'q-in',placeholder:'Left (e.g. word)',value:p[0],oninput:function(){p[0]=this.value;}}),E('span',{class:'qm'},'\u2192'),E('input',{class:'q-in',placeholder:'Right (e.g. meaning)',value:p[1],oninput:function(){p[1]=this.value;}}),E('button',{class:'q-btn g',style:'margin:0',onclick:function(){if(P.length<3)return;P.splice(i,1);redraw();}},'\u2715')));});
    if(P.length<8)c.append(E('button',{class:'q-btn g',onclick:function(){P.push(['','']);redraw();}},'+ Pair'));}
  else if(t==='order'){var O=q.opts=q.opts||['',''];c.append(E('div',{class:'qm'},'Write the items in the CORRECT order. Learners see them shuffled and put them in order.'));
    O.forEach(function(o,i){c.append(E('div',{class:'qrow'},E('span',{class:'qnum'},i+1),E('input',{class:'q-in',placeholder:'Item '+(i+1),value:o,oninput:function(){O[i]=this.value;}}),E('button',{class:'q-btn g',style:'margin:0',onclick:function(){if(i){O.splice(i-1,0,O.splice(i,1)[0]);redraw();}}},'\u2191'),E('button',{class:'q-btn g',style:'margin:0',onclick:function(){if(i<O.length-1){O.splice(i+1,0,O.splice(i,1)[0]);redraw();}}},'\u2193'),E('button',{class:'q-btn g',style:'margin:0',onclick:function(){if(O.length<3)return;O.splice(i,1);q.ans=O.map(function(_,j){return j;});redraw();}},'\u2715')));});
    if(O.length<8)c.append(E('button',{class:'q-btn g',onclick:function(){O.push('');q.ans=O.map(function(_,j){return j;});redraw();}},'+ Item'));q.ans=O.map(function(_,j){return j;});}
  else if(t==='img'){q.opts=q.opts||['',''];q.oi=q.oi||['',''];while(q.oi.length<q.opts.length)q.oi.push('');var multi=!!q.mm;
    c.append(E('div',{class:'qm'},'Each option is a picture. Tick the correct one(s). A short caption is optional.'),toggle('Several pictures can be correct',multi,function(v){q.mm=v;if(!v)q.ans=(q.ans||[]).slice(0,1);redraw();}));
    q.opts.forEach(function(o,i){var inp=E('input',{type:'file',accept:'image/*',style:'display:none',onchange:function(){var f=this.files&&this.files[0];if(!f)return;shrinkTo(f,420,60000).then(function(u){q.oi[i]=u;redraw();}).catch(function(){alert('Could not read that picture.');});}});
      c.append(E('div',{class:'qrow',style:'align-items:center'},E('input',{type:multi?'checkbox':'radio',name:'a'+q.id,style:'accent-color:#0DBE76;width:20px;height:20px;flex:none',checked:(q.ans||[]).indexOf(i)>=0,onchange:function(){if(multi)q.ans=this.checked?(q.ans||[]).concat(i):(q.ans||[]).filter(function(x){return x!==i;});else q.ans=[i];}}),inp,
        E('button',{class:'qpicbtn',type:'button',onclick:function(){inp.click();}},q.oi[i]?E('img',{src:q.oi[i],alt:''}):E('span',null,'+ Picture')),E('input',{class:'q-in',placeholder:'Caption (optional)',value:o,style:'flex:1;min-width:110px',oninput:function(){q.opts[i]=this.value;}}),
        E('button',{class:'q-btn g',style:'margin:0',onclick:function(){if(q.opts.length<3)return;q.opts.splice(i,1);q.oi.splice(i,1);q.ans=(q.ans||[]).filter(function(x){return x!==i;}).map(function(x){return x>i?x-1:x;});redraw();}},'\u2715')));});
    if(q.opts.length<6)c.append(E('button',{class:'q-btn g',onclick:function(){q.opts.push('');q.oi.push('');redraw();}},'+ Picture option'));}
}
var DRK='iqq.draft.';
function dKey(Z){return DRK+(Z.t?'e.'+Z.id:'new');}
function dSnap(Z){return{title:Z.title,desc:Z.desc,s:Z.s,q:Z.q};}
function dEmpty(sn){return !(sn.q&&sn.q.length)&&(!sn.title||sn.title==='Untitled quiz');}
function draftGet(Z){var d=lsJ(dKey(Z),null);if(!d||!d.z||!d.z.q||dEmpty(d.z))return null;if(JSON.stringify(dSnap(Z))===JSON.stringify(d.z))return null;return d;}
function draftPut(Z){var sn=dSnap(Z);if(dEmpty(sn))return;var str=JSON.stringify({at:Date.now(),z:sn});if(!lsSet(dKey(Z),str)){var l=JSON.parse(str);l.z.q.forEach(function(q){delete q.img;delete q.oi;});lsSet(dKey(Z),JSON.stringify(l));}}
function draftDel(Z){lsDel(dKey(Z));}
function askDraft(dr,cb){var ov=E('div',{class:'xconf',style:'z-index:2147483640'},E('div',{class:'xbox'},E('h3',null,'Restore your draft?  \u00B7  \u0996\u09B8\u09A1\u09BC\u09BE \u09AB\u09BF\u09B0\u09BF\u09AF\u09BC\u09C7 \u0986\u09A8\u09AC\u09C7\u09A8?'),E('p',null,'Unsaved work was found from '+new Date(dr.at).toLocaleString()+' ('+dr.z.q.length+(dr.z.q.length===1?' question':' questions')+(dr.z.title&&dr.z.title!=='Untitled quiz'?', \u201C'+cut(dr.z.title,30)+'\u201D':'')+').'),E('div',{class:'xr'},E('button',{class:'xb',type:'button',onclick:function(){ov.remove();cb(false);}},'No, discard'),E('button',{class:'xb pri',type:'button',onclick:function(){ov.remove();cb(true);}},'Yes, restore'))));document.body.append(ov);}

function SD(s){s=s||{};var ac=s.ac||{};return{tm:+s.tm||0,sq:!!s.sq,so:!!s.so,res:s.res||'show',fl:s.fl||'list',an:s.an!==false,ins:s.ins||'',pass:s.pass==null?50:+s.pass,cert:!!s.cert,card:s.card!==false,pm:!!s.pm,neg:!!s.neg,nv:s.nv==null?0.25:Math.max(0,+s.nv||0),gm:s.gm!==false,ac:{tab:!!ac.tab,fs:!!ac.fs,paste:!!ac.paste,shot:!!ac.shot,max:ac.max==null?3:Math.max(0,Math.floor(+ac.max||0))}};}
function invalid(r,why,msg){r.innerHTML='';r.append(E('div',{class:'qc qinv'},E('img',{class:'qlogo',src:'/icon-192.png',alt:'IQRA VOCAB'}),E('p',{class:'qmsg'},msg||'This is not a valid quiz link!'),why?E('p',{class:'qsmall'},why):null));}
function loading(r){r.innerHTML='';r.append(E('div',{class:'qc qinv'},E('img',{class:'qlogo pulse',src:'/icon-192.png',alt:''})));}
/* ===== v4: sound, pictures, answer text helpers, PDF solutions + overall report, smart-paste parser and AI call ===== */
var SNDK='iqq.snd',AC=null;
function sndOn(){try{return localStorage.getItem(SNDK)!=='0';}catch(e){return true;}}
function sndSet(v){try{localStorage.setItem(SNDK,v?'1':'0');}catch(e){}}
function snd(k){if(!sndOn())return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.resume)AC.resume();var t=AC.currentTime,S={pick:[[540,0]],card:[[330,0],[415,.05]],next:[[392,0],[523,.07]],ok:[[660,0],[880,.09]],bad:[[220,0],[180,.1]],done:[[523,0],[659,.1],[784,.2],[1047,.32]]}[k]||[];S.forEach(function(p){var o=AC.createOscillator(),g=AC.createGain();o.type=k==='bad'?'triangle':'sine';o.frequency.value=p[0];g.gain.setValueAtTime(0,t+p[1]);g.gain.linearRampToValueAtTime(.06,t+p[1]+.02);g.gain.exponentialRampToValueAtTime(.0001,t+p[1]+.22);o.connect(g);g.connect(AC.destination);o.start(t+p[1]);o.stop(t+p[1]+.25);});}catch(e){}}
function qImg(card,q){if(q&&q.img)card.append(E('figure',{class:'qfig'},q.cap?E('div',{class:'qcap'},q.cap):null,E('img',{src:q.img,alt:q.cap||''})));}
function okOf(q,a){return q.type!=='para'&&grade(Object.assign({},q,{pts:1}),a)>0;}
function hasAns(q,a){var t=q.type;if(t==='short'||t==='para'||t==='blank'||t==='num')return !!String(a==null?'':a).trim();if(t==='match'){var P=q.pairs||[];if(!Array.isArray(a)||a.length!==P.length||!P.length)return false;for(var i=0;i<a.length;i++)if(a[i]==null||a[i]<0)return false;return true;}if(t==='order')return Array.isArray(a)&&a.length===(q.opts||[]).length&&a.length>0;return !!(a&&a.length);}
function yourOf(q,a){var t=q.type;if(t==='short'||t==='para'||t==='blank'||t==='num')return String(a==null?'':a).trim()||'\u2014';if(t==='match'){var P=q.pairs||[];if(!Array.isArray(a)||!a.some(function(x){return x>=0;}))return '\u2014';return P.map(function(p,i){return p[0]+' \u2192 '+(a[i]>=0&&P[a[i]]?P[a[i]][1]:'\u2014');}).join('; ');}if(t==='order'){if(!Array.isArray(a)||!a.length)return '\u2014';return a.map(function(j){return (q.opts||[])[j];}).join(' \u2192 ');}if(t==='img')return a&&a.length?a.slice().sort(function(x,y){return x-y;}).map(letter).join(', '):'\u2014';var o=optsOf(q);return a&&a.length?a.slice().sort(function(x,y){return x-y;}).map(function(i){return q.type==='tf'?o[i]:letter(i)+') '+o[i];}).join(', '):'\u2014';}
function ansFull(q){var t=q.type;if(t==='short'||t==='para'||t==='blank')return answerText(q);if(t==='num')return numAns(q);if(t==='match')return (q.pairs||[]).map(function(p){return p[0]+' \u2192 '+p[1];}).join('; ');if(t==='order')return (q.opts||[]).join(' \u2192 ');if(t==='img')return (q.ans||[]).slice().sort(function(x,y){return x-y;}).map(letter).join(', ');var o=optsOf(q);return (q.ans||[]).slice().sort(function(x,y){return x-y;}).map(function(i){return q.type==='tf'?o[i]:letter(i)+') '+o[i];}).join(', ');}
function fmtT(s){s=Math.round(s||0);return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
function verdictOf(p){return p>=90?'Outstanding':p>=75?'Strong result':p>=60?'Solid \u2014 a little more practice':'Keep going \u2014 review the missed questions';}
function keySolDoc(Z,o){var d=keyDoc(Z,o),m=d.m,mw=d.W-2*m;d.y+=8;d.hr('#0DBE76',10);d.p('Solutions',{s:16,w:700,f:FSE,lh:22,gap:6});
  Z.q.forEach(function(q,i){var right=ansFull(q),l1=d.wrap(numL(Z,q,i)+'.  '+q.text,{s:11,w:600},mw),l2=d.wrap('Answer: '+right,{s:10.5,w:700},mw-12),l3=q.ex?d.wrap(q.ex,{s:10},mw-12):[];d.room(l1.length*15+l2.length*14+l3.length*13+20);
    d.p(numL(Z,q,i)+'.  '+q.text,{s:11,w:600,lh:15});if(q.img)dImg(d,q.img,mw-12,140,m+12);if(q.type==='img')dOptImgs(d,q,m+12,56);d.p('Answer: '+right,{s:10.5,w:700,col:'#0E8F63',x:m+12,mw:mw-12,lh:14,gap:1});if(q.ex)d.p(q.ex,{s:10,col:'#47537A',x:m+12,mw:mw-12,lh:13});d.y+=4;d.hr('#E4E8F5',6);});
  return d;}
function reportDoc(Z,r,A,S,o){o=o||{};var tq=o.tq||{},d=new Doc({foot:Z.title+' \u00B7 overall report'}),m=d.m,mw=d.W-2*m;brandHead(d,'Overall report');
  var Q=Z.q.filter(function(q){return q.type!=='para';}),rt=0,wr=0,sk=0,st=[];
  Q.forEach(function(q){var a=A[q.id],s=!hasAns(q,a)?'sk':okOf(q,a)?'ok':'no';st.push(s);if(s==='ok')rt++;else if(s==='no')wr++;else sk++;});
  var pct=r.total?Math.round(r.score/r.total*100):0,pass=!S.pass||pct>=S.pass,when=new Date(r.t||Date.now()).toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'});
  d.p(Z.title,{s:20,w:700,f:FSE,lh:26,gap:2});d.p((r.name||'')+(r.email?'  \u00B7  '+r.email:'')+'  \u00B7  '+when,{s:10,w:600,col:'#47537A',gap:8});d.hr('#0DBE76',10);
  d.room(150);var y=d.y,c=d.c,cx=m+72,cy=y+64,tx=m+150;d.rr(m,y,mw,128,16,'#F3FBF7','#A8E8CB',1);c=d.c;
  c.lineWidth=11;c.lineCap='round';c.strokeStyle='#DCE1EF';c.beginPath();c.arc(cx,cy,44,0,6.2832);c.stroke();c.strokeStyle=pass?'#0DBE76':'#E0589E';c.beginPath();c.arc(cx,cy,44,-1.5708,-1.5708+6.2832*Math.max(.002,pct/100));c.stroke();c.lineCap='butt';
  d.set({s:22,w:700});c.fillStyle='#111A36';c.textAlign='center';c.fillText(pct+'%',cx,cy+8);c.textAlign='left';
  d.set({s:16,w:700,f:FSE});c.fillText(verdictOf(pct),tx,y+34);d.set({s:11,w:600});c.fillStyle='#47537A';c.fillText('Score  '+r.score+' / '+r.total+' marks',tx,y+56);
  c.fillText(S.pass?'Mastery score '+S.pass+'%  \u00B7  '+(pass?'ACHIEVED':'not reached yet'):'No pass mark set',tx,y+74);if(r.sec)c.fillText('Time used  '+fmtT(r.sec)+(Q.length?'  \u00B7  avg '+fmtT(r.sec/Q.length)+' per question':''),tx,y+92);
  d.y=y+142;d.room(64);y=d.y;var bw=(mw-30)/4;
  [['Correct',rt,'#0E8F63','#E0F8EC'],['Wrong',wr,'#D0304B','#FFE0E5'],['Skipped',sk,'#76809F','#EEF0F7'],['Accuracy',(rt+wr?Math.round(rt/(rt+wr)*100):0)+'%','#2338C9','#E2E7FF']].forEach(function(s,i){var x=m+i*(bw+10),cc;d.rr(x,y,bw,50,12,s[3]);cc=d.c;d.set({s:20,w:700});cc.fillStyle=s[2];cc.textAlign='center';cc.fillText(String(s[1]),x+bw/2,y+26);d.set({s:9,w:600});cc.fillStyle='#47537A';cc.fillText(s[0],x+bw/2,y+41);cc.textAlign='left';});
  d.y=y+64;d.p('Question map',{s:12,w:700,gap:4});var per=Math.max(4,Math.floor(mw/26)),rows=Math.ceil(Q.length/per);d.room(rows*26+10);y=d.y;
  st.forEach(function(s,i){var x=m+(i%per)*26,yy=y+Math.floor(i/per)*26,cc;d.rr(x,yy,22,22,6,s==='ok'?'#0DBE76':s==='no'?'#E0587A':'#DCE1EF');cc=d.c;d.set({s:9,w:700});cc.fillStyle=s==='sk'?'#47537A':'#fff';cc.textAlign='center';cc.fillText(String(i+1),x+11,yy+14.5);cc.textAlign='left';});
  d.y=y+rows*26+6;d.p('Green = correct    Red = wrong    Grey = skipped',{s:8.5,col:'#76809F',gap:6});
  var wk=[];st.forEach(function(s,i){if(s==='no')wk.push(i+1);});var sl=Q.map(function(q,i){return{i:i+1,t:tq[q.id]||0};}).filter(function(x){return x.t>0;}).sort(function(a,b){return b.t-a.t;}).slice(0,3);
  d.hr('#E4E8F5',8);d.p('Insights',{s:12,w:700,gap:3});d.p(wk.length?'To revisit: question'+(wk.length>1?'s ':' ')+wk.join(', ')+'.':'No wrong answers. Excellent accuracy.',{s:10.5,gap:2});
  if(sk)d.p(sk+(sk>1?' questions were':' question was')+' left unanswered.',{s:10.5,gap:2});if(sl.length)d.p('Most time spent on: '+sl.map(function(x){return 'Q'+x.i+' ('+fmtT(x.t)+')';}).join(', ')+'.',{s:10.5,gap:2});
  if(S.res==='show'){d.y+=6;d.hr('#0DBE76',10);d.p('Detailed review',{s:14,w:700,f:FSE,lh:20,gap:6});
    Q.forEach(function(q,i){var s=st[i],a=A[q.id],your=yourOf(q,a),l1=d.wrap((i+1)+'.  '+q.text,{s:11,w:600},mw),l2=d.wrap('Your answer: '+your,{s:10,w:600},mw-12),l3=s==='ok'?[]:d.wrap('Correct answer: '+ansFull(q),{s:10,w:700},mw-12),l4=q.ex?d.wrap('Why: '+q.ex,{s:9.5},mw-12):[];
      d.room(l1.length*15+l2.length*13+l3.length*13+l4.length*12+18);d.p((i+1)+'.  '+q.text,{s:11,w:600,lh:15});if(q.img)dImg(d,q.img,mw-12,90,m+12);d.p('Your answer: '+your,{s:10,w:600,col:s==='ok'?'#0E8F63':s==='no'?'#D0304B':'#76809F',x:m+12,mw:mw-12,lh:13,gap:1});
      if(s!=='ok')d.p('Correct answer: '+ansFull(q),{s:10,w:700,col:'#0E8F63',x:m+12,mw:mw-12,lh:13,gap:1});if(q.ex)d.p('Why: '+q.ex,{s:9.5,col:'#47537A',x:m+12,mw:mw-12,lh:12});d.y+=3;d.hr('#E4E8F5',5);});}
  return d;}
function shrink(f){return new Promise(function(res,rej){var fr=new FileReader();fr.onerror=rej;fr.onload=function(){var im=new Image();im.onerror=rej;im.onload=function(){var s=Math.min(1,900/Math.max(im.width,im.height)),cv=document.createElement('canvas'),c,qv=.8,u;cv.width=Math.max(1,Math.round(im.width*s));cv.height=Math.max(1,Math.round(im.height*s));c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.drawImage(im,0,0,cv.width,cv.height);u=cv.toDataURL('image/jpeg',qv);while(u.length>200000&&qv>.35){qv-=.1;u=cv.toDataURL('image/jpeg',qv);}res(u);};im.src=fr.result;};fr.readAsDataURL(f);});}
function imgBox(q,redraw){var w=E('div',{class:'qimg'}),inp=E('input',{type:'file',accept:'image/*',style:'display:none',onchange:function(){var f=this.files&&this.files[0];if(!f)return;shrink(f).then(function(u){q.img=u;redraw();}).catch(function(){alert('Could not read that picture.');});}});w.append(inp);
  if(q.img)w.append(E('img',{src:q.img,alt:''}),E('input',{class:'q-in',placeholder:'Caption shown above the picture (optional)',value:q.cap||'',oninput:function(){q.cap=this.value;}}),E('button',{class:'q-btn r',style:'margin:0',onclick:function(){delete q.img;delete q.cap;redraw();}},'Remove picture'));
  else w.append(E('button',{class:'q-btn g',style:'margin:0',onclick:function(){inp.click();}},'+ Picture / figure'));return w;}
/* offline reader: numbered questions, A-D / \u0995-\u0998 options (also written on one line), Ans:/\u0989\u09A4\u09CD\u09A4\u09B0: lines, ticks, **bold**, explanations */
function bnDig(s){return String(s).replace(/[\u09E6-\u09EF]/g,function(c){return c.charCodeAt(0)-2534;});}
function letIdx(s){s=String(s).trim().replace(/[\(\)\[\]\.\s]/g,'');if(s.length!==1)return -1;var n='\u0995\u0996\u0997\u0998\u0999\u099A'.indexOf(s);if(n>=0)return n;if(/[A-Ha-h]/.test(s))return s.toLowerCase().charCodeAt(0)-97;if(/[0-9\u09E6-\u09EF]/.test(s))return +bnDig(s)-1;return -1;}
function splitInline(l){var re=/(?:^|\s)[\(\[]?([A-Ha-h\u0995\u0996\u0997\u0998\u0999\u099A])[\)\]\.]\s+/g,ix=[],m;while((m=re.exec(l)))ix.push([m.index,re.lastIndex,m[1]]);if(ix.length<2||letIdx(ix[0][2])!==0)return [l];for(var k=1;k<ix.length;k++)if(letIdx(ix[k][2])!==letIdx(ix[k-1][2])+1)return [l];var parts=[],pre=l.slice(0,ix[0][0]).trim();if(pre)parts.push(pre);ix.forEach(function(p,i){parts.push(p[2]+') '+l.slice(p[1],i+1<ix.length?ix[i+1][0]:l.length).trim());});return parts;}
function numPat(a){var m=/^\s*([-+\u2212]?[\d.,\u09E6-\u09EF]+)\s*(?:(?:\u00B1|\+-|\+\/-)\s*([\d.,\u09E6-\u09EF]+)\s*(%)?)?\s*$/.exec(a||'');if(!m||isNaN(numVal(m[1])))return null;return{v:String(numVal(m[1])),tol:m[2]?numVal(m[2]):0,pc:!!m[3],pm:!!m[2]};}
function buildQ(c){var q0=buildQ0(c);if(!q0)return q0;var q=q0,tg=/^\s*[\[\(]\s*(blank|fill|order|sequence|arrange|num|number|\u09B6\u09C2\u09A8\u09CD\u09AF\u09B8\u09CD\u09A5\u09BE\u09A8|\u0995\u09CD\u09B0\u09AE|\u09B8\u0982\u0996\u09CD\u09AF\u09BE)\s*[\]\)]\s*/i.exec(q.text),a=c.a?String(c.a).trim():'',kind='';
  if(tg){q.text=q.text.slice(tg[0].length);var w=tg[1].toLowerCase();kind=/blank|fill|\u09B6\u09C2/.test(w)?'blank':/order|sequence|arrange|\u0995\u09CD\u09B0/.test(w)?'order':'num';}
  if(c.m&&c.m.length>=2){q.type='match';q.pairs=c.m;q.opts=[];q.ans=[];return q;}
  if(kind==='order'&&q.opts.length>=2){var ord=q.opts.slice();if(a){var sq=a.split(/[\s,\u2192>\-]+/).map(letIdx).filter(function(x){return x>=0&&x<ord.length;});if(sq.length===ord.length)ord=sq.map(function(i){return q.opts[i];});}q.type='order';q.opts=ord;q.ans=ord.map(function(_,i){return i;});return q;}
  if(!q.opts.length||kind==='blank'||kind==='num'){var np=numPat(a);
    if(kind==='num'||(np&&np.pm&&!q.opts.length)){if(np){q.type='num';q.ans=[np.v];if(np.pc)q.tolp=np.tol;else q.tol=np.tol;q.opts=[];return q;}}
    if((kind==='blank'||/_{3,}/.test(q.text))&&!q.opts.length&&(a||kind==='blank')){q.type='blank';q.opts=[];q.ans=a?a.split(/\s*(?:\||\/|;|,)\s*/).filter(Boolean):[];if(!/_{3,}/.test(q.text))q.text+=' ____';return q;}}
  return q;}
function buildQ0(c){if(c.m&&c.m.length===1){c.t.push(c.m[0][0]+' \u2192 '+c.m[0][1]);c.m=null;}if(c.m&&c.m.length>=2&&!c.o.length){return{id:rid(6),n:c.n,type:'match',text:c.t.join(' ').replace(/\s+/g,' ').trim()||'Match the following',opts:[],pairs:c.m,ans:[],pts:1,req:true,ex:String(c.ex||'').trim()};}
  return buildQ1(c);}
function buildQ1(c){if(!c.o.length&&c.t.length>=3&&c.t.length<=7&&/[?:\u0964]\s*$/.test(c.t[0])&&c.t.slice(1).every(function(l){return l.length<=90;})){c.o=c.t.slice(1);c.t=[c.t[0]];}var text=c.t.join(' ').replace(/\s+/g,' ').trim();if(!text&&!c.o.length)return null;var opts=[],ans=[],a=c.a;
  c.o.forEach(function(o,i){var s=String(o),hit=false;if(/^\s*[\u2713\u2714\u2705\u2611]/.test(s)){hit=true;s=s.replace(/^\s*[\u2713\u2714\u2705\u2611]\s*/,'');}if(/[\u2713\u2714\u2705\u2611]\s*$/.test(s)){hit=true;s=s.replace(/\s*[\u2713\u2714\u2705\u2611]\s*$/,'');}
    if(/^\*\*[^*]+\*\*$/.test(s.trim())){hit=true;s=s.trim().replace(/^\*\*|\*\*$/g,'');}if(/\s\*\s*$/.test(s)||/\(\s*(?:correct|\u09B8\u09A0\u09BF\u0995)\s*\)\s*$/i.test(s)){hit=true;s=s.replace(/\s*\*\s*$/,'').replace(/\s*\(\s*(?:correct|\u09B8\u09A0\u09BF\u0995)\s*\)\s*$/i,'');}
    opts.push(s.trim());if(hit)ans.push(i);});
  if(a&&opts.length){var got=[];a.split(/\s*[,&\/]\s*|\s+and\s+|\s+\u0993\s+/i).forEach(function(p){p=p.trim();if(!p)return;var ix=letIdx(p);if(ix<0||ix>=opts.length){ix=-1;var pl=p.replace(/^[\(\[]?[A-Ha-h\u0995\u0996\u0997\u0998\u0999\u099A][\)\]\.]\s*/,'').toLowerCase();opts.forEach(function(o,i){if(ix<0&&o.toLowerCase()===pl)ix=i;});}if(ix>=0&&got.indexOf(ix)<0)got.push(ix);});
    if(!got.length)opts.forEach(function(o,i){if(!got.length&&o.toLowerCase()===a.trim().toLowerCase())got.push(i);});if(got.length)ans=got;}
  var q={id:rid(6),n:c.n,type:'mcq',text:text,opts:opts,ans:ans,pts:1,req:true,ex:String(c.ex||'').trim()},T=/^(true|\u09B8\u09A4\u09CD\u09AF|\u09A0\u09BF\u0995)$/i,F=/^(false|\u09AE\u09BF\u09A5\u09CD\u09AF\u09BE|\u09AD\u09C1\u09B2)$/i;
  if(!opts.length){var as=a?a.trim():'';if(T.test(as)||F.test(as)){q.type='tf';q.ans=[T.test(as)?0:1];}else{q.type='short';q.ans=as?[as]:[];}}
  else if(opts.length===2&&T.test(opts[0])&&F.test(opts[1])){q.type='tf';q.opts=[];if(!ans.length)q.ans=[0];}else if(ans.length>1)q.type='multi';return q;}
var RM=/^\s*(?:[\(\[]?[\w\u0980-\u09FF]{1,3}[\)\]\.]\s+)?(\S.*?)\s*(?:\u2192|->|=>|\u21D2|\u2194|<->)\s*(\S.*)$/;
function parseQ(raw){var out=[],cur=null,gap=false,RO=/^\s*[\(\[]?\s*([A-Ha-h\u0995\u0996\u0997\u0998\u0999\u099A])\s*[\)\]\.:\u0964\-]\s*(\S.*)$/,RP=/^\s*[\(\[]\s*([1-8\u09E7-\u09EE])\s*[\)\]]\s*(\S.*)$/,RN=/^\s*(?:Q(?:uestion)?\.?\s*|\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8\s*)?(\d{1,3}|[\u09E6-\u09EF]{1,3})\s*[\.\)\-:\u0964]\s*(\S.*)$/i,
  RA=/^\s*(?:ans(?:wer)?|correct(?:\s*answer)?|key|\u0989\u09A4\u09CD\u09A4\u09B0|\u09B8\u09A0\u09BF\u0995\s*\u0989\u09A4\u09CD\u09A4\u09B0|\u09B8\u09A0\u09BF\u0995)\s*[:\-=\u0983\u0964]\s*(.+)$/i,RE=/^\s*(?:explanation|solution|reason|\u09AC\u09CD\u09AF\u09BE\u0996\u09CD\u09AF\u09BE|\u09B8\u09AE\u09BE\u09A7\u09BE\u09A8)\s*[:\-=\u0983\u0964]\s*(.*)$/i;
  function start(t,n){cur={t:t?[t]:[],o:[],a:'',ex:'',inEx:false,n:n};}function push(){if(cur){var q=buildQ(cur);if(q)out.push(q);}cur=null;}
  var key={},KP=/(\d{1,3}|[\u09E6-\u09EF]{1,3})\s*[\.\)\-:\u2013]\s*\(?([A-Ha-h\u0995\u0996\u0997\u0998\u0999\u099A](?:\s*[,&]\s*[A-Ha-h\u0995\u0996\u0997\u0998\u0999\u099A])*)\)?(?=\s|;|$)/g;
  String(raw||'').replace(/\r/g,'').split('\n').filter(function(l){var m,n=0,rest=l;KP.lastIndex=0;while((m=KP.exec(l))){n++;key[+bnDig(m[1])]=m[2].split(/[\s,&]+/).filter(Boolean).map(letIdx);}rest=l.replace(KP,'').replace(/[\s,;]/g,'');if(n&&!rest)return false;KP.lastIndex=0;[].forEach;var kk=0;return true;}).forEach(function(l0){if(!l0.trim()){gap=true;return;}
    splitInline(l0).forEach(function(l){var m;
      if((m=RA.exec(l))){if(!cur)start('');cur.a=m[1].trim();cur.inEx=false;gap=false;return;}
      if((m=RE.exec(l))){if(!cur)start('');cur.ex=m[1].trim();cur.inEx=true;gap=false;return;}
      if(cur&&!cur.o.length&&(m=RM.exec(l))){cur.m=cur.m||[];cur.m.push([m[1].trim(),m[2].trim()]);cur.inEx=false;gap=false;return;}
      if((m=RO.exec(l))||(m=RP.exec(l))){if(!cur)start('');cur.o.push(m[2].trim());cur.inEx=false;gap=false;return;}
      if((m=RN.exec(l))){if(cur&&(cur.o.length||cur.a||cur.t.length))push();start(m[2].trim(),+bnDig(m[1]));gap=false;return;}
      if(cur&&cur.inEx){cur.ex+=' '+l.trim();return;}
      if(cur&&(cur.a||(cur.o.length&&gap)))push();if(!cur)start('');
      if(cur.o.length)cur.o[cur.o.length-1]+=' '+l.trim();else cur.t.push(l.trim());gap=false;});});
  push();out.forEach(function(q){var kk=key[q.n];if(q.n!=null&&!q.ans.length&&kk&&(q.type==='mcq'||q.type==='multi')){kk=kk.filter(function(x){return x>=0&&x<q.opts.length;});if(kk.length){q.ans=kk;if(kk.length>1)q.type='multi';}}delete q.n;});return out;}
function gate(){
  var u=new URLSearchParams(location.search),k=u.get('k'),v=u.get('v');
  setTimeout(function(){
    var ff='';[].forEach.call(document.querySelectorAll('style'),function(x){if(!ff&&x.textContent.indexOf('Noorehira')>-1&&x.textContent.indexOf('@font-face')>-1){var t=x.textContent,m=t.indexOf('Noorehira'),st=t.lastIndexOf('@font-face',m);ff=t.slice(st,t.indexOf('}',m)+1);}});
    document.open();document.write('<!doctype html><html><head><meta charset="utf-8"><title>IQRA Quiz</title></head><body></body></html>');document.close();
    var hd=document.head;hd.append(E('meta',{name:'viewport',content:'width=device-width,initial-scale=1,viewport-fit=cover'}),E('meta',{name:'theme-color',content:'#0DBE76'}),E('link',{rel:'icon',href:'/icon-192.png'}),E('link',{rel:'stylesheet',href:FONTS}),E('style',null,ff+'\n'+CSS+'\nbody{margin:0}'));
    var r=document.body.appendChild(E('div',{class:'qv qpage'}));
    try{navigator.serviceWorker&&navigator.serviceWorker.getRegistrations().then(function(a){a.forEach(function(x){x.unregister();});});}catch(e){}
    if(v&&/^[A-Za-z0-9_-]{8,90}$/.test(v)){loading(r);return fb().then(function(f){return f.fs.getDoc(f.fs.doc(f.db,'qverify',v));}).then(function(s){if(!s.exists())throw 0;verified(r,s.data(),v);}).catch(function(){invalid(r,'','This certificate could not be verified.');});}
    var old=/^\/([a-z]{6})\/?$/.exec(location.pathname);if(!k&&old){location.replace('https://iqravocab.pages.dev/?s='+old[1]);return;}
    if(!k||!/^[a-z0-9]{6,20}$/i.test(k))return invalid(r);
    loading(r);
    try{window.addEventListener('online',function(){tryFlush();});}catch(e){}
    fb().then(function(f){return f.fs.getDoc(f.fs.doc(f.db,'qlinks',k)).then(function(s){if(!s.exists())throw 0;var L=s.data();if(!L.on||(L.exp&&L.exp<Date.now()))throw 0;cacheQuiz(k,L);intro(r,f,k,L);outFlush(f);});}).catch(function(e){
      var net=(e&&typeof e==='object'&&(!e.code||e.code==='unavailable'||e.code==='deadline-exceeded'))||navigator.onLine===false,C=net?cachedQuiz(k):null;
      if(C&&C.on!==false&&!(C.exp&&C.exp<Date.now()))return intro(r,null,k,C,true);
      invalid(r,e&&e.code&&e.code!=='not-found'?'('+e.code+')':(net?'No internet. Open this quiz once while online and it will work offline next time.':''));});
  },0);
}
function verified(r,d,id){
  r.innerHTML='';var when=new Date(d.at||d.t||Date.now()).toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'});
  r.append(E('div',{class:'qc',style:'padding-top:7vh'},E('div',{style:'text-align:center'},E('img',{class:'qlogo',style:'width:84px;height:84px;border-radius:22px',src:'/icon-192.png',alt:''})),
    E('div',{class:'qt h1 qctr',style:'text-align:center;margin-top:26px'},E('div',{class:'qtick'},'\u2713'),E('h2',null,'Certificate verified'),E('p',{class:'qm',style:'margin:0 0 10px'},'This certificate was issued by IQRA QUIZ.'),
      E('div',{style:'font:700 22px var(--fd)'},d.name),E('div',{style:'color:var(--ink2);margin:2px 0 8px'},d.title),E('span',{class:'qpill'},'Score '+d.score+' / '+d.total+' \u00B7 '+d.pct+'%'),E('span',{class:'qpill'},when),E('div',{class:'qsmall',style:'margin-top:10px'},'ID '+String(id).slice(0,8).toUpperCase()+'-'+String(id).split('_').pop().slice(0,6).toUpperCase()))));
}
function nativeSecure(on){try{var C=window.Capacitor;if(!C||!C.isNativePlatform||!C.isNativePlatform())return;var P=(C.Plugins&&(C.Plugins.IqraSecure||C.Plugins.PrivacyScreen))||(C.registerPlugin?C.registerPlugin('IqraSecure'):null);if(!P)return;var p=on?(P.enable&&P.enable()):(P.disable&&P.disable());if(p&&p.catch)p.catch(function(){});}catch(e){}}
function mkWm(text){var cv=document.createElement('canvas'),c;cv.width=360;cv.height=220;c=cv.getContext('2d');c.translate(180,110);c.rotate(-.42);c.textAlign='center';c.font='600 15px "Instrument Sans","Hind Siliguri",sans-serif';c.fillStyle='rgba(17,26,54,.10)';c.fillText(String(text||'').slice(0,60),0,0);return E('div',{class:'xwm',style:'background-image:url('+cv.toDataURL('image/png')+')'});}
function hintTxt(q){return {short:'Type your answer',para:'Type your answer',blank:'Fill in the blank',num:'Type a number',match:'Match each item on the left',order:'Put these in the right order',img:isMulti(q)?'Choose all the pictures that apply':'Choose one picture',multi:'Choose all that apply'}[q.type]||'Choose one answer';}
function ruleLines(S){var l=[],a=S.ac;if(S.neg)l.push('Negative marking: each wrong answer takes away '+S.nv+' \u00D7 the question\u2019s marks. Unanswered questions lose nothing.');if(S.pm)l.push('Checkbox questions give partial marks for each correct tick.');
  if(a.tab)l.push('Leaving this page or switching to another app is counted as a rule break.');if(a.fs)l.push('The quiz runs in full screen where your browser allows it. Leaving full screen is counted.');if(a.paste)l.push('Copy and paste are turned off in the answer boxes.');if(a.shot)l.push('Screenshots and printing are not allowed. Your name is shown faintly on every page.');
  if(a.tab||a.fs||a.paste||a.shot)l.push(a.max>0?'After '+a.max+' rule breaks the quiz is submitted automatically.':'Every rule break is recorded for your teacher.');return l;}
function intro(r,f,k,L,off){
  var S=SD(L.s);r.innerHTML='';var box=E('div'),n=L.q.length,rl=ruleLines(S);
  var card=E('div',{class:'qt h1',style:'margin-top:8vh'},E('div',{class:'qhead'},E('img',{src:'/icon-192.png',alt:''}),E('div',null,E('h2',null,L.title))),L.desc?E('p',{style:'margin:0 0 8px;color:var(--ink2)'},L.desc):null,S.gm?gStrip():null,E('div',null,E('span',{class:'qpill'},n+(n===1?' question':' questions')),S.tm?E('span',{class:'qpill'},S.tm+' min'):null,S.fl==='flow'?E('span',{class:'qpill'},'one question at a time'):null,S.neg?E('span',{class:'qpill off'},'negative marking'):null,S.pm?E('span',{class:'qpill on'},'partial marks'):null),S.ins?E('div',{class:'qins'},S.ins):null,
    rl.length?E('div',{class:'xhintp',style:'margin:8px 0'},E('b',null,'Rules'),E('ul',{style:'margin:4px 0 0;padding-left:18px'},rl.map(function(t){return E('li',null,t);}))):null,off?E('div',{class:'xhintp',style:'margin:8px 0'},'\uD83D\uDCF6 Offline mode. The quiz was saved on this phone. Your answers will be sent when you are online again.'):null,box);
  r.append(E('div',{class:'qc'},card));
  function go(u){saveUser(u);
    (off||!f?Promise.resolve(null):f.fs.getDoc(f.fs.doc(f.db,'qresp',k,'r',u.uid)).catch(function(){return null;})).then(function(s){box.innerHTML='';
    if(s&&s.exists()){var d=s.data();box.append(E('p',{style:'margin:12px 0 4px;font-weight:600'},'You have already submitted this quiz.'));if(S.res!=='hide')box.append(E('p',{class:'qm'},'Your score: '+d.score+' / '+d.total));var ah=E('div',{style:'margin-top:6px'});box.append(ah);actions(ah,L,S,d,{k:k,u:u,f:f});box.append(E('button',{class:'q-btn g',style:'margin-top:10px;padding:6px 12px',onclick:function(){f.au.signOut(f.auth).catch(function(){}).then(function(){box.innerHTML='';signBtn();});}},'Use a different account'));return;}
    if(outHas(k,u.uid)){box.append(E('p',{style:'margin:12px 0 4px;font-weight:600'},'Your answers are saved on this phone.'),E('p',{class:'qm'},'They will be sent automatically as soon as you are online.'),E('button',{class:'q-btn big',onclick:function(){var b=this;b.textContent='Sending\u2026';tryFlush().then(function(c){toast(c?'Sent. Thank you!':'Still offline. Try again later.');go(u);});}},'Send now'));return;}
    var P=progLoad(k,u.uid,L),nm=E('input',{class:'q-in',value:(P&&P.name)||lsGet('iqq.name')||u.displayName||'',placeholder:'Your name'});
    box.append(E('p',{class:'qm',style:'margin:12px 0 2px'},'Signed in as '+u.email),f?E('button',{class:'q-btn g',style:'margin:0 0 8px;padding:6px 12px',onclick:function(){f.au.signOut(f.auth).catch(function(){}).then(function(){box.innerHTML='';signBtn();});}},'Use a different account'):null,
      P?E('div',{class:'xhintp',style:'margin:6px 0'},'You have an unfinished attempt'+(P.saved?' from '+new Date(P.saved).toLocaleString():'')+'. Your answers are kept. The clock kept running.'):null,nm,E('button',{class:'q-btn big',onclick:function(){if(!nm.value.trim()){nm.focus();return;}lsSet('iqq.name',nm.value.trim());take(r,f,k,L,u,nm.value.trim());}},P?'Resume quiz':'Start quiz'));
  });}
  function signBtn(){if(!f){box.append(E('p',{class:'qm',style:'margin-top:12px'},'To use this quiz offline, open it once while online and sign in first.'));return;}box.append(E('button',{class:'q-btn big',style:'margin-top:14px',onclick:function(){signIn(f).then(function(x){box.innerHTML='';go(x.user);}).catch(function(){});}},'Continue with Google'));}
  if(off||!f){var cu=cachedUser();if(cu)go(cu);else signBtn();return;}
  who(f).then(function(u){if(u)return go(u);signBtn();});
}
function take(r,f,k,L,u,name,pv){
  var S=SD(L.s),AC=S.ac,acOn=!!(AC.tab||AC.fs||AC.paste||AC.shot),Q=L.q.slice(),A={},ords={},t0=Date.now(),end=0,done=false,iv=0,lt=0,idx=0,flow=S.fl==='flow',tq={},vio=0,vlog=[],autoV=false,endWhy=[],resumed=false,hidAcc=0,hidAt=document.hidden?Date.now():0,cq=null,qStart=0,cleans=[],acMute=false,warnEl=null,fsBtn=null,fsSeen=false,away=false,blurT=0,lastSh=0,saveT=0,P0=pv?null:progLoad(k,u.uid,L);
  function actNow(){return Date.now()-hidAcc-(hidAt?Date.now()-hidAt:0);}
  qStart=actNow();
  if(P0){var byId={};L.q.forEach(function(q){byId[q.id]=q;});Q=(P0.order||[]).map(function(id){return byId[id];}).filter(Boolean);if(Q.length!==L.q.length){Q=L.q.slice();P0=null;}}
  if(P0){A=P0.A||{};ords=P0.ords||{};t0=P0.t0||t0;tq=P0.tq||{};vio=P0.vio||0;vlog=P0.vlog||[];idx=Math.max(0,Math.min(P0.idx||0,Q.length));end=P0.end||0;endWhy=P0.endWhy||[];resumed=true;}
  else{if(S.sq)shuf(Q);end=S.tm?t0+S.tm*60000:0;}
  r.innerHTML='';r.classList.toggle('noan',!S.an);r.classList.toggle('qx',flow);r.classList.toggle('nocp',!!AC.paste);r.classList.toggle('qshot',!!AC.shot);
  var tm=E('span',{class:'qtime'}),cnt=E('span',{class:'qcnt'}),pg=E('i'),ln=E('i'),c=E('div',{class:'qc'}),stage=E('div',{class:'qstage'});
  var bar=E('div',{class:'qbar'},pv?E('button',{class:'q-btn g',style:'margin:0;padding:5px 10px',onclick:closeDemo},'\u2039 Close demo'):E('span',null,cut(L.title,30)),flow?cnt:null,S.tm?tm:(pv?E('span',{class:'qpill on'},'DEMO'):null));
  r.append(bar,E('div',{class:'qprog'},pg));if(S.tm)r.append(E('div',{class:'qline'},ln));r.append(c);
  function say(m){acMute=true;try{alert(m);}catch(e){}setTimeout(function(){acMute=false;},800);}
  function answered(q){return hasAns(q,A[q.id]);}
  function saveNow(){if(pv||done)return;progSave(k,u.uid,{sig:qSig(L),order:Q.map(function(q){return q.id;}),A:A,ords:ords,t0:t0,end:end,idx:idx,tq:tq,vio:vio,vlog:vlog,endWhy:endWhy,name:name,saved:Date.now()});}
  function saveP(){if(pv||done)return;clearTimeout(saveT);saveT=setTimeout(saveNow,350);}
  function prog(){var n=0;Q.forEach(function(q){if(answered(q))n++;});pg.style.width=(n/Q.length*100)+'%';saveP();return n;}
  function ord(q){if(!ords[q.id]){var o=optsOf(q).map(function(_,i){return i;});if(S.so&&q.type!=='tf')shuf(o);ords[q.id]=o;}return ords[q.id];}
  function envFor(onCh){return{A:A,ords:ords,ord:ord,onChange:function(){onCh();}};}
  function tile(q,n,onPick){
    var card=E('div',{class:'qt h'+(n%4)},E('div',{class:'qrow',style:'align-items:flex-start;flex-wrap:nowrap'},E('span',{class:'qnum'},n+1),E('div',{style:'flex:1;font-weight:600;white-space:pre-wrap'},q.text+(q.req?' *':''))),q.type==='para'?null:E('span',{class:'qpill',style:'margin-top:6px'},q.pts+(+q.pts===1?' point':' points')),S.neg&&q.type!=='para'?E('span',{class:'qpill off',style:'margin-top:6px'},'\u2212'+r2((+q.pts||0)*S.nv)+' if wrong'):null);
    qImg(card,q);hintUi(card,q,-1);listSeen(card,q);
    if(q.type==='short')card.append(E('input',{class:'q-in',placeholder:'Your answer',value:A[q.id]||'',oninput:function(){A[q.id]=this.value;prog();}}));
    else if(q.type==='para')card.append(E('textarea',{class:'q-in',rows:3,placeholder:'Your answer',oninput:function(){A[q.id]=this.value;prog();}},A[q.id]||''));
    else if(NT[q.type])card.append(qInput(q,envFor(prog)));
    else{var multi=q.type==='multi',o=optsOf(q);ord(q).forEach(function(i){card.append(E('label',{class:'qo'},E('input',{type:multi?'checkbox':'radio',name:'q'+q.id,checked:(A[q.id]||[]).indexOf(i)>=0,onchange:function(){var a=A[q.id]||[];A[q.id]=multi?(this.checked?a.concat(i):a.filter(function(x){return x!==i;})):[i];prog();if(!multi&&onPick)onPick();}}),E('span',null,o[i])));});}
    return card;}
  function missing(){return Q.filter(function(q){return q.req&&!answered(q);});}
  /* ---- v7: rule breaks, warnings, full screen, watermark ---- */
  function warn(msg,final){if(!r.isConnected)return;if(warnEl)warnEl.remove();warnEl=E('div',{class:'xconf xwarn'},E('div',{class:'xbox'},E('h3',null,final?'Quiz submitted':'\u26A0 Warning'),E('p',null,msg),E('div',{class:'xr'},E('button',{class:'xb pri',type:'button',onclick:function(){warnEl.remove();warnEl=null;}},final?'OK':'I understand'))));r.append(warnEl);snd('bad');}
  function violate(kind,msg){if(done)return;vio++;vlog.push([kind,Math.round((Date.now()-t0)/1000)]);if(vlog.length>40)vlog.shift();var mx=AC.max|0;saveNow();
    if(mx>0&&vio>=mx){autoV=true;endWhy.push('Auto-submitted after '+vio+' rule breaks');warn(msg+' The quiz was submitted automatically after '+vio+' rule breaks.',true);submit(true);return;}
    warn(msg+' (warning '+vio+(mx?' of '+mx:'')+')'+(mx?'. At '+mx+' the quiz is submitted automatically.':'.'));}
  function on(t,ev,fn,o){t.addEventListener(ev,fn,o);cleans.push(function(){t.removeEventListener(ev,fn,o);});}
  function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement||null;}
  function exitFs(){try{if(fsEl()){var x=document.exitFullscreen||document.webkitExitFullscreen;if(x){var p=x.call(document);if(p&&p.catch)p.catch(function(){});}}}catch(e){}}
  function reqFs(){var el=document.documentElement,fn=el.requestFullscreen||el.webkitRequestFullscreen;if(!fn)return false;try{var p=fn.call(el);if(p&&p.catch)p.catch(function(){});}catch(e){return false;}return true;}
  function cleanup(){clearTimeout(blurT);clearTimeout(saveT);cleans.forEach(function(x){try{x();}catch(e){}});cleans=[];if(fsBtn){fsBtn.remove();fsBtn=null;}[].forEach.call(r.querySelectorAll('.xwm'),function(x){x.remove();});}
  on(document,'visibilitychange',function(){if(document.hidden){if(!hidAt)hidAt=Date.now();}else if(hidAt){hidAcc+=Date.now()-hidAt;hidAt=0;}});
  on(window,'pagehide',saveNow);
  if(acOn){
    if(AC.tab){
      on(document,'visibilitychange',function(){if(document.hidden){if(!away&&!done){away=true;violate('tab','You left the quiz page (another tab or app).');}}else away=false;});
      on(window,'blur',function(){clearTimeout(blurT);blurT=setTimeout(function(){if(!done&&!away&&!acMute&&!document.hasFocus()){away=true;violate('tab','You switched away from the quiz.');}},450);});
      on(window,'focus',function(){clearTimeout(blurT);if(!document.hidden)away=false;});}
    if(AC.paste){
      var inAns=function(e){return !!(e.target&&/^(input|textarea|select)$/i.test(e.target.tagName));};
      ['paste','drop'].forEach(function(ev){on(r,ev,function(e){e.preventDefault();if(inAns(e))violate('paste','Pasting is not allowed in this quiz.');},true);});
      ['copy','cut'].forEach(function(ev){on(r,ev,function(e){e.preventDefault();if(inAns(e))violate('paste','Copying is not allowed in this quiz.');},true);});
      on(r,'contextmenu',function(e){if(inAns(e))e.preventDefault();},true);
      on(r,'beforeinput',function(e){if(/^insertFrom(Paste|Drop|Yank)$/.test(e.inputType||''))e.preventDefault();},true);}
    if(AC.shot){
      var shotKey=function(e){var kk=e.key,hit=kk==='PrintScreen'||(e.metaKey&&e.shiftKey&&/^Digit[345]$/.test(e.code||''))||(e.metaKey&&e.shiftKey&&/^s$/i.test(kk||''));if(hit&&Date.now()-lastSh>1500){lastSh=Date.now();try{navigator.clipboard.writeText(' ');}catch(x){}violate('shot','Screenshots are not allowed in this quiz.');}};
      on(window,'keyup',shotKey);on(window,'keydown',function(e){if((e.ctrlKey||e.metaKey)&&/^p$/i.test(e.key||'')){e.preventDefault();violate('shot','Printing is not allowed in this quiz.');}else if(e.key==='PrintScreen')shotKey(e);});
      on(window,'beforeprint',function(){violate('shot','Printing is not allowed in this quiz.');});
      r.append(mkWm((name||'')+'  \u00B7  '+(u.email||'')));nativeSecure(true);cleans.push(function(){nativeSecure(false);});}
    if(AC.fs){
      if(reqFs()){var onfs=function(){if(fsEl()){fsSeen=true;if(fsBtn){fsBtn.remove();fsBtn=null;}}else if(fsSeen&&!done){violate('fs','You left full screen.');if(!done&&!fsBtn){fsBtn=E('button',{class:'xb pri xfs',type:'button',onclick:function(){reqFs();}},'\u26F6 Return to full screen');r.append(fsBtn);}}};on(document,'fullscreenchange',onfs);on(document,'webkitfullscreenchange',onfs);}}
  }
  function closeDemo(){done=true;clearInterval(iv);clearInterval(lt);cleanup();exitFs();document.removeEventListener('keydown',kh);r.remove();if(pv&&pv.onClose)pv.onClose();}
  function send(resp){if(pv)return Promise.resolve('ok');if(!f||navigator.onLine===false){outAdd(k,u.uid,L.title,resp);return Promise.resolve('queued');}
    return withTimeout(f.fs.setDoc(f.fs.doc(f.db,'qresp',k,'r',u.uid),resp),15000).then(function(){return 'ok';},function(e){if(e&&e.code==='permission-denied')throw e;outAdd(k,u.uid,L.title,resp);return 'queued';});}
  function submit(auto){
    if(done)return;
    if(!auto&&missing().length){say('Please answer all required (*) questions.');if(flow)review();return;}
    done=true;clearInterval(iv);clearInterval(lt);leave();cleanup();exitFs();var sc=0,tot=0;Q.forEach(function(q){if(q.type==='para')return;tot+=+q.pts||0;sc+=mark(q,A[q.id],S);});sc=Math.max(0,r2(sc));tot=r2(tot);
    var tqo={};Object.keys(tq).forEach(function(id){if(tq[id]>0)tqo[id]=Math.round(tq[id]*10)/10;});
    var resp={name:name,email:u.email,uid:u.uid,score:sc,total:tot,a:JSON.stringify(A),t:Date.now(),sec:Math.round((Date.now()-t0)/1000),ew:endWhy.join('; '),tq:JSON.stringify(tqo),vio:vio,vl:JSON.stringify(vlog.slice(-30)),auto:autoV?1:0};
    send(resp).then(function(st){if(!pv)progDel(k,u.uid);result(resp,st==='queued');}).catch(function(){done=false;alert('Could not submit. The quiz may have been switched off, or you have already submitted it.');});}
  function result(resp,pending){
    document.removeEventListener('keydown',kh);bar.style.display='none';pg.parentNode.style.display='none';if(ln.parentNode)ln.parentNode.style.display='none';c.innerHTML='';window.scrollTo(0,0);if(r.scrollTo)r.scrollTo(0,0);
    var N=Q.filter(function(q){return q.type!=='para';}),rt=0,wr=0,sk=0,stt={},mk={};N.forEach(function(q){var s=!answered(q)?'sk':okOf(q,A[q.id])?'ok':'no';stt[q.id]=s;mk[q.id]=mark(q,A[q.id],S);if(s==='ok')rt++;else if(s==='no')wr++;else sk++;});
    try{if(!pv&&S.res==='show'&&window.IQQM)N.forEach(function(q){if(!/^(mcq|multi|tf)$/.test(q.type))return;var mi='qz|'+k+'|'+q.id;if(stt[q.id]==='ok')IQQM.ok(mi);else if(stt[q.id]==='no')IQQM.add({id:mi,s:'Quiz Studio',q:String(q.text||''),o:optsOf(q).map(String),a:(q.ans||[]).map(Number)})})}catch(e){console.warn('qmiss',e)}
    var pct=resp.total?Math.round(resp.score/resp.total*100):0,pass=!S.pass||pct>=S.pass,ring=E('div',{class:'qring xring',style:'--p:0'},E('b',null,'0%')),host=E('div',{class:'xdl'}),spent=resp.sec||0,gr=null;
    if(S.gm&&!pv)gr=gRecord(k,pct,pass,vio,acOn);
    function st(l,v,cl,i){return E('div',{class:cl||'',style:'animation-delay:'+(i*70)+'ms'},E('b',null,String(v)),E('span',null,l));}
    var pend=pending?E('div',{class:'xhintp',style:'margin:10px 0;text-align:left'},'\uD83D\uDCF6 You are offline. Your answers are saved on this phone and will be sent automatically when you are online again. ',E('button',{class:'xb',type:'button',style:'margin-top:6px',onclick:function(){var b=this;b.textContent='Sending\u2026';tryFlush().then(function(n){if(n){pend.textContent='\u2713 Sent. Thank you!';}else b.textContent='Still offline. Try again';});}},'Send now')):null;
    var vioNote=vio?E('span',{class:'qpill off'},'\u26A0 '+vio+' rule break'+(vio>1?'s':'')+(autoV?' \u00B7 submitted automatically':'')):null;
    if(S.res==='hide'){c.append(E('div',{class:'qt h1 qctr xhero'},E('h2',null,pv?'Demo finished':'Submitted'),E('p',{class:'qm'},'Thank you. Your answers were recorded.'),vioNote,pend));if(pv)c.append(E('button',{class:'q-btn g big',onclick:closeDemo},'Close demo'));snd('done');return;}
    var map=E('div',{class:'xmap'});Q.forEach(function(q,i){if(q.type!=='para')map.append(E('i',{class:stt[q.id],style:'animation-delay:'+(i*16)+'ms'},String(i+1)));});
    var notes=[];if(S.neg)notes.push('Negative marking: \u2212'+S.nv+' \u00D7 marks for each wrong answer');if(S.pm)notes.push('Partial marks for checkbox questions');
    c.append(E('div',{class:'qt h1 qctr xhero'},E('div',{class:'xeyebrow'},pv?'Demo finished':'Quiz submitted'),ring,E('h2',null,verdictOf(pct)),E('div',{class:'xscore'},'Score: '+resp.score+' / '+resp.total+' marks'),notes.length?E('div',{class:'qsmall'},notes.join(' \u00B7 ')):null,S.pass?E('span',{class:'qpill '+(pass?'on':'off')},pass?'Mastery achieved \u2713 \u00B7 '+S.pass+'% needed':'Mastery not reached \u00B7 '+S.pass+'% needed'):null,vioNote,pend,
      E('div',{class:'xstats'},st('Correct',rt,'ok',0),st('Wrong',wr,'no',1),st('Skipped',sk,'',2),st('Time',fmtT(spent),'',3),st('Avg / question',fmtT(N.length?spent/N.length:0),'',4),st('Accuracy',(rt+wr?Math.round(rt/(rt+wr)*100):0)+'%','',5)),map,host));
    var t=Date.now(),dur=S.an?1100:0;(function step(){var p=dur?Math.min(1,(Date.now()-t)/dur):1,e=1-Math.pow(1-p,3),v=Math.round(pct*e);ring.style.setProperty('--p',v);ring.firstChild.textContent=v+'%';if(p<1)requestAnimationFrame(step);})();
    if(pass&&pct>=60){if(S.an)confetti();snd('done');}else snd(pct>=40?'ok':'bad');
    if(gr&&gr.gain){var gc=E('div',{class:'qt h0 qctr gcard'},E('div',{class:'gav big'},gr.g.av),E('div',{class:'gpi'},E('b',null,'+'+gr.gain+' XP'+(gr.up?'  \u00B7  Level up! \uD83C\uDF89':'')),E('span',null,'Level '+lvOf(gr.g.xp).l+' \u00B7 '+lvOf(gr.g.xp).name+'  \u00B7  \uD83D\uDD25 '+gr.streak+(gr.streak===1?' day':' days')+' streak'),E('div',{class:'qbar2'},E('i',{style:'width:'+lvOf(gr.g.xp).pct+'%'}))));
      if(gr.neu.length){var bw=E('div',{class:'gbs',style:'margin-top:8px'});gr.neu.forEach(function(id){var b=bdgOf(id);bw.append(E('div',{class:'gb on new'},E('i',null,b[1]),E('b',null,b[2]),E('span',null,b[3])));});gc.append(E('div',{class:'qm',style:'margin-top:8px'},'New badge'+(gr.neu.length>1?'s':'')+' unlocked!'),bw);}
      c.append(gc);}
    actions(host,L,S,resp,{k:k,u:u,f:f,pv:!!pv,tq:tq});
    if(S.res==='show'&&(wr+sk)>0){host.append(E('button',{class:'q-btn big',style:'margin:0',onclick:function(){practice(S,Q.filter(function(q){return q.type!=='para'&&stt[q.id]!=='ok';}));}},'\uD83D\uDD01 Practise only my mistakes ('+(wr+sk)+')'));}
    if(S.res==='show'){var only=false,lst=E('div'),tg=E('button',{class:'q-btn g',style:'margin:0',onclick:function(){only=!only;tg.textContent=only?'Show all':'Only mistakes ('+(wr+sk)+')';draw();}},'Only mistakes ('+(wr+sk)+')');
      function draw(){lst.innerHTML='';Q.forEach(function(q,n){var s=q.type==='para'?'skip':stt[q.id];if(only&&s==='ok')return;var part=s==='no'&&mk[q.id]>0;
        var card=E('div',{class:'qt xrv '+s+' h'+(n%4)},E('div',{class:'qrow',style:'align-items:flex-start;flex-wrap:nowrap'},E('span',{class:'qnum'},n+1),E('div',{style:'flex:1;font-weight:600;white-space:pre-wrap'},q.text),q.type==='para'?null:E('span',{class:'qpill '+(s==='ok'||part?'on':'off')},s==='ok'?'Correct':part?'Partial':s==='sk'?'Skipped':'Wrong')));qImg(card,q);
        if(q.type==='img'&&(q.oi||[]).length){var th=E('div',{class:'xthumbs'});q.oi.forEach(function(u2,i2){th.append(E('div',{class:(q.ans||[]).indexOf(i2)>=0?'ok':''},E('img',{src:u2,alt:''}),E('b',null,letter(i2))));});card.append(th);}
        if(q.type!=='para'){card.append(E('div',{class:'xrow'},E('span',null,'You'),E('b',{class:s==='ok'||part?'ok':'no'},yourOf(q,A[q.id]))));if(s!=='ok')card.append(E('div',{class:'xrow'},E('span',null,'Answer'),E('b',{class:'ok'},ansFull(q))));if((S.neg||S.pm)&&s!=='sk')card.append(E('div',{class:'xrow'},E('span',null,'Marks'),E('b',{class:mk[q.id]>0?'ok':mk[q.id]<0?'no':''},(mk[q.id]>0?'+':'')+mk[q.id]+' / '+(+q.pts||0))));}
        if(q.ex)card.append(E('div',{class:'xex'},E('b',null,'Why: '),q.ex));lst.append(card);});}
      draw();c.append(E('div',{class:'qrow',style:'justify-content:space-between;margin:16px 0 0'},E('h3',{style:'margin:0;font:700 18px var(--fd)'},'Answer review'),tg),lst);}
    if(pv)c.append(E('button',{class:'q-btn g big',onclick:closeDemo},'Close demo'));
  }
  /* ---- classic list ---- */
  var vis={};
  function listSeen(card,q){if(flow||!window.IntersectionObserver)return;if(!listSeen.io)listSeen.io=new IntersectionObserver(function(es){es.forEach(function(e){var id=e.target._qid;if(e.isIntersecting&&(e.intersectionRatio>=.3||e.intersectionRect.height>=innerHeight*.4))vis[id]=1;else delete vis[id];});},{threshold:[0,.3,.6,1]});card._qid=q.id;listSeen.io.observe(card);}
  function listMode(){Q.forEach(function(q,n){c.append(tile(q,n));});c.append(E('button',{class:'q-btn big',onclick:function(){submit(false);}},'Submit'));
    lt=setInterval(function(){if(done||document.hidden)return;var ids=Object.keys(vis);if(!ids.length)return;ids.forEach(function(id){tq[id]=(tq[id]||0)+1/ids.length;});},1000);}
  /* ---- animated one-by-one flow ---- */
  function leave(){if(cq){tq[cq.id]=(tq[cq.id]||0)+Math.max(0,(actNow()-qStart)/1000);cq=null;}}
  function ripple(b,e){var rc=b.getBoundingClientRect(),s=E('span',{class:'xrip',style:'left:'+((e&&e.clientX?e.clientX-rc.left:rc.width/2))+'px;top:'+((e&&e.clientY?e.clientY-rc.top:rc.height/2))+'px'});b.append(s);setTimeout(function(){s.remove();},650);}
  function advance(n){if(idx!==n||done)return;leave();snd('next');show(n+1<Q.length?n+1:Q.length);}
  function endQ(){if(r.querySelector('.xconf:not(.xwarn)'))return;var why=[],reasons=['I have finished early','I need to leave now','Internet or device problem','The questions are too difficult','A question is unclear or wrong','Other reason'],chips=E('div',{class:'qchips',style:'margin:10px 0'}),go=E('button',{class:'xb pri',type:'button',style:'opacity:.45'},'End quiz');
    reasons.forEach(function(t){chips.append(E('button',{class:'qch',type:'button',onclick:function(){var i=why.indexOf(t);if(i>=0)why.splice(i,1);else why.push(t);this.classList.toggle('on',i<0);go.style.opacity=why.length?1:.45;}},t));});
    var ov=E('div',{class:'xconf',onclick:function(e){if(e.target===ov)ov.remove();}},E('div',{class:'xbox'},E('h3',null,'End the quiz now?'),E('p',null,'Unanswered questions will count as wrong. Choose why you are ending it (you can choose more than one).'),chips,E('div',{class:'xr'},E('button',{class:'xb',type:'button',onclick:function(){ov.remove();}},'Keep going'),go)));
    go.onclick=function(){if(!why.length){toast('Please choose a reason');return;}endWhy=why.slice();ov.remove();leave();review();};r.append(ov);}
  function hintUi(card,q,n){if(!q.hint)return;var hp=E('div',{class:'xhintp',style:'display:none'},'\uD83D\uDCA1 '+q.hint),hb=E('button',{class:'xb',type:'button',style:'display:none;margin-top:8px'},'\uD83D\uDCA1 Show hint');hb.onclick=function(){hb.style.display='none';hp.style.display='block';};card.append(hb,hp);var sec=Math.max(5,Math.round((S.tm?S.tm*60/Math.max(1,Q.length):30)/3));setTimeout(function(){if(!done&&r.isConnected&&(n<0||idx===n)&&hp.style.display==='none')hb.style.display='';},sec*1000);}
  function show(n){
    if(n>=Q.length){leave();return review();}
    leave();idx=n;qStart=actNow();cq=Q[n];stage.innerHTML='';var q=Q[n],multi=q.type==='multi',o=optsOf(q),last=n+1>=Q.length,dots=E('div',{class:'xdots'}),box=E('div',{class:'xopts'}),btns=[];
    Q.forEach(function(x,k2){dots.append(E('i',{class:k2===n?'cur':(answered(x)?'dn':'')}));});
    var snb=E('button',{class:'xsnd',type:'button','aria-label':'Sound on or off',onclick:function(){sndSet(!sndOn());snb.textContent=sndOn()?'\u266A':'\u00D7';if(sndOn())snd('pick');}},sndOn()?'\u266A':'\u00D7');
    var card=E('div',{class:'qt xcard h'+(n%4)},E('span',{class:'xp'},hintTxt(q)),E('div',{class:'xq'},q.text+(q.req?' *':'')));qImg(card,q);hintUi(card,q,n);
    if(S.neg&&q.type!=='para')card.append(E('span',{class:'qpill off',style:'margin:0 0 6px'},'\u2212'+r2((+q.pts||0)*S.nv)+' if wrong'));
    var nl=E('span',null,''),nxt=E('button',{class:'xb pri',type:'button',onclick:function(){advance(n);}},nl,'\u2192');
    function lab(){nl.textContent=last?'Review':(answered(q)?'Next':'Skip');}
    function paint(){btns.forEach(function(b){var on=(A[q.id]||[]).indexOf(b._i)>=0;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',String(on));});lab();prog();}
    if(q.type==='short')box.append(E('input',{class:'q-in',placeholder:'Your answer',value:A[q.id]||'',oninput:function(){A[q.id]=this.value;lab();prog();}}));
    else if(q.type==='para')box.append(E('textarea',{class:'q-in',rows:4,placeholder:'Your answer',oninput:function(){A[q.id]=this.value;lab();prog();}},A[q.id]||''));
    else if(NT[q.type])box.append(qInput(q,envFor(function(){lab();prog();})));
    else ord(q).forEach(function(i,k2){var b=E('button',{type:'button',class:'xo',style:'--d:'+(120+k2*70)+'ms'},E('span',{class:'k'},letter(k2)),E('span',{class:'t'},o[i]));b._i=i;btns.push(b);
      b.onclick=function(e){if(S.an)ripple(b,e);var a=A[q.id]||[];A[q.id]=multi?(a.indexOf(i)>=0?a.filter(function(x){return x!==i;}):a.concat(i)):[i];snd('pick');paint();if(!multi&&Q.length>1)setTimeout(function(){advance(n);},S.an?420:120);};box.append(b);});
    card.append(box);stage.append(E('div',{class:'xh'},E('span',{class:'xqn'},'Question '+(n+1)+' / '+Q.length),snb),dots,card,E('div',{class:'xf'},E('button',{class:'xb',type:'button',onclick:endQ},'End quiz'),nxt));
    cnt.textContent=(n+1)+' / '+Q.length;paint();snd('card');saveP();
  }
  function kh(e){if(done||!r.isConnected||!flow||idx>=Q.length||e.metaKey||e.ctrlKey||e.altKey)return;if(/^(input|textarea|select)$/i.test(e.target.tagName))return;var q=Q[idx],k2=String(e.key).toLowerCase();
    if(q.type!=='short'&&q.type!=='para'&&!NT[q.type]){var p='abcdefgh'.indexOf(k2);if(p<0)p='12345678'.indexOf(k2);if(p>=0&&p<ord(q).length){var b=stage.querySelectorAll('.xo')[p];if(b){e.preventDefault();b.click();}return;}}
    if(k2==='enter'||k2==='arrowright'){e.preventDefault();advance(idx);}}
  document.addEventListener('keydown',kh);
  function review(){
    idx=Q.length;stage.innerHTML='';cnt.textContent='Review';var n=prog(),dots=E('div',{class:'qdots'});
    Q.forEach(function(q,i){dots.append(E('button',{class:'qdot'+(answered(q)?' a':''),onclick:function(){show(i);}},i+1));});
    stage.append(E('div',{class:'qt h1 qa2'},E('h3',null,'Review your answers'),E('p',{class:'qm',style:'margin:0 0 6px'},n+' of '+Q.length+' answered. Tap a number to go back.'),dots,E('button',{class:'q-btn big',onclick:function(){submit(false);}},'Submit quiz')));}
  function flowMode(){c.append(stage);if(idx>=Q.length)review();else show(idx);}
  (flow?flowMode:listMode)();
  if(end){iv=setInterval(function(){var s=Math.max(0,Math.round((end-Date.now())/1000));tm.textContent=Math.floor(s/60)+':'+('0'+s%60).slice(-2);ln.style.transform='scaleX('+Math.max(0,s/(S.tm*60))+')';tm.classList.toggle('low',s<=60);if(!s)submit(true);},500);}
  if(resumed&&!pv){setTimeout(function(){if(done)return;if(end&&Date.now()>=end){submit(true);return;}if(AC.tab)violate('tab','You left the quiz and came back.');},350);}
}

function actions(host,L,S,resp,ctx){LG2src=(L.s&&L.s.logo2)||'';
  var pct=resp.total?Math.round(resp.score/resp.total*100):0,pass=!S.pass||pct>=S.pass,A0={};try{A0=JSON.parse(resp.a||'{}');}catch(e){}
  function row(ic,t,d,build,file){host.append(pdfRow(ic,t,d,function(){return imgsReady(L).then(build);},file));}
  if(S.res==='show')row('\u2705','Answer key with solutions','Every answer explained',function(){return keySolDoc(L);},'answer_key_'+fname(L.title)+'.pdf');
  if(S.res!=='hide')row('\uD83D\uDCCA','Overall report','Score, question map and review',function(){return reportDoc(L,resp,A0,S,{tq:ctx.tq});},'report_'+fname(resp.name)+'.pdf');
  if(S.cert&&!pass&&!ctx.pv)host.append(E('div',{class:'xlock'},'\uD83D\uDD12 Certificate unlocks when the mastery score of '+S.pass+'% is reached.'));
  if(S.res!=='hide'&&S.card)row('\uD83C\uDFC5','Result card','Share your score',function(){return cardDoc(L,resp,{pass:S.pass,qr:ctx.pv?null:'https://'+QH+'/?k='+ctx.k});},'result_card_'+fname(resp.name)+'.pdf');
  if(S.cert&&pass&&!ctx.f&&!ctx.pv)host.append(E('div',{class:'xlock'},'\uD83C\uDF93 Your certificate will be ready once your answers are sent (when you are online).'));
  else if(S.cert&&(pass||ctx.pv))row('\uD83C\uDF93',ctx.pv&&!pass?'Certificate (demo preview)':'Certificate','Premium, with a verify QR',function(){
    var id=ctx.k+'_'+ctx.u.uid,url='https://'+QH+'/?v='+id,w=ctx.pv?Promise.resolve():ctx.f.fs.setDoc(ctx.f.fs.doc(ctx.f.db,'qverify',id),{code:ctx.k,uid:ctx.u.uid,name:resp.name,title:L.title,score:resp.score,total:resp.total,pct:pct,at:resp.t||Date.now(),t:Date.now()}).then(function(){return true;},function(){return false;});
    return Promise.all([w,prep()]).then(function(a){return certDoc(L,resp,{id:ctx.k.toUpperCase()+'-'+String(ctx.u.uid).slice(0,6).toUpperCase(),qr:url});});},'certificate_'+fname(resp.name)+'.pdf');
}
function confetti(){
  var cv=E('canvas',{class:'qfx'}),c=cv.getContext('2d'),W=cv.width=innerWidth,H=cv.height=innerHeight,P=[],cols=['#22D08A','#6A78E8','#E0589E','#F0A15A','#0DBE76','#FFD166'];
  for(var i=0;i<110;i++)P.push({x:Math.random()*W,y:-20-Math.random()*H*.5,vx:(Math.random()-.5)*2.2,vy:2+Math.random()*3.4,s:5+Math.random()*6,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]});
  document.body.append(cv);var t0=Date.now();(function f(){c.clearRect(0,0,W,H);P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;c.save();c.translate(p.x,p.y);c.rotate(p.r);c.fillStyle=p.c;c.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6);c.restore();});if(Date.now()-t0<2600)requestAnimationFrame(f);else cv.remove();})();
}
/* ================= question sources: every folder of the app ================= */
var SZ=25,_J={},_S=null;
function J(id){if(id in _J)return _J[id];var e=document.getElementById(id),v=null;try{v=e?JSON.parse(e.textContent):null;}catch(x){}return(_J[id]=v);}
function chunk(a,n){var o=[];for(var i=0;i<a.length;i+=n)o.push(a.slice(i,i+n));return o;}
function sents(t){return String(t||'').match(/[^.!?]+[.!?]+["\u201D']?/g)||(t?[String(t)]:[]);}
function okF(f){return !!(f&&f.words&&f.words.length>0&&!f.groups&&!f.uq&&!f.live);}
function nz(s){return String(s||'').toLowerCase().replace(/[^a-z]/g,'');}
function gapOf(w){
  var all=w.x||[],x=(window.iqForm&&all.filter(function(e){return e&&e.s&&iqForm.fits(e,w);})[0])||all[0];
  if(x&&x.s){var hit='',t=x.s.map(function(p){if(p[0]==='h'){hit=p[1];return '_____';}return p[1];}).join('');if(hit&&t.split('_____').length===2)return{t:t,a:hit};}
  var xs=w.xs||[],re=new RegExp('\\b'+String(w.w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');
  for(var i=0;i<xs.length;i++){var m=re.exec(xs[i]);if(m)return{t:xs[i].slice(0,m.index)+'_____'+xs[i].slice(m.index+m[0].length),a:m[0]};}
  return null;
}
function dist(pool,w,key,n,fn){var v=fn(w[key]),seen={},out=[];seen[v.toLowerCase()]=1;var same=shuf(pool.filter(function(x){return x!==w&&x.t===w.t;})),rest=shuf(pool.filter(function(x){return x!==w&&x.t!==w.t;}));same.concat(rest).some(function(x){var s=fn(x[key]);if(!s||seen[s.toLowerCase()])return false;seen[s.toLowerCase()]=1;out.push(s);return out.length>=n;});return out;}
function mq(text,right,wrong,ex,hint){var o=shuf([right].concat(wrong));return{id:rid(6),type:'mcq',text:text,opts:o,ans:[o.indexOf(right)],pts:1,req:true,ex:ex||'',hint:hint||''};}
function hintOpt(q){var t=String((q.opts||[])[(q.ans||[])[0]]||'').trim();return t?'The correct option starts with \u201C'+t.charAt(0)+'\u201D.':'';}
function qOf(w,kind,pool){
  var ex=w.w+(w.p?' ['+w.p+']':'')+(w.d?' \u2014 '+w.d:'')+(w.b?' / '+w.b:''),id=function(s){return String(s||'').trim();},c=function(s){return cut(s,110);},wr;
  if(kind==='gap'){var g=gapOf(w);if(!g)return null;wr=dist(pool,w,'w',3,function(s){return String(s||'').trim().toLowerCase();});return wr.length<3?null:mq('Fill in the blank: '+g.t,g.a.toLowerCase(),wr.map(function(v){var o=pool.filter(function(z){return String(z.w||'').trim().toLowerCase()===v;})[0]||{};return window.iqForm?iqForm({s:[['h',g.a]]},{i:1,t:w.t,w:String(w.w).toLowerCase()},{i:2,t:o.t,w:v}):v;}),ex,'Starts with \u201C'+g.a.charAt(0)+'\u201D \u00B7 '+g.a.length+' letters'+(w.p?' \u00B7 '+w.p:''));}
  if(kind==='en'){if(!id(w.d))return null;wr=dist(pool,w,'d',3,function(s){return c(id(s));});return wr.length<3?null:mq('What does \u201C'+w.w+'\u201D mean?',c(id(w.d)),wr,ex,id(w.b)?'In Bangla: '+id(w.b):(w.p?'Part of speech: '+w.p:''));}
  if(kind==='bn'){if(!id(w.b))return null;wr=dist(pool,w,'b',3,function(s){return c(id(s));});return wr.length<3?null:mq('\u201C'+w.w+'\u201D \u09B6\u09AC\u09CD\u09A6\u09C7\u09B0 \u0985\u09B0\u09CD\u09A5 \u0995\u09C0?',c(id(w.b)),wr,ex,id(w.d)?'In English: '+c(id(w.d)):(w.p?'Part of speech: '+w.p:''));}
  return null;
}
function qFor(w,kind,pool){var ks=kind==='mix'?shuf(['gap','en','bn']):[kind];for(var i=0;i<ks.length;i++){var q=qOf(w,ks[i],pool);if(q)return q;}return null;}
function bankQ(text,opts,ans,ex){return{text:text,opts:opts,ans:ans,ex:ex||''};}
function getSources(){
  if(_S)return _S;
  var A=window.__IQAPP,F=(A&&A.FOLDERS)||[],look={},src={};
  function nm(id,d){var f=F.filter(function(x){return x.id===id;})[0];return f&&f.name?f.name:d;}
  function words(id,name,sets,extra){var all=[];sets.forEach(function(s){all=all.concat(s);});if(all.length)src[id]={id:id,kind:'words',name:name,sets:sets,pool:all,count:all.length,group:extra?'More':'Books'};}
  function bank(id,name,sets,extra){var n=0;sets.forEach(function(s){n+=s.length;});if(n)src[id]={id:id,kind:'mcq',name:name,sets:sets,count:n,group:'Practice banks'};}
  F.filter(okF).forEach(function(f){f.words.forEach(function(w){look[String(w.w).toLowerCase()]=w;});words(f.id,f.name,chunk(f.words,SZ));});
  var bd=J('bdata');if(bd&&bd.length)words('barrons-1100',nm('barrons-1100',"Barron's 1100"),bd.map(function(d){var a=[];(d.days||[]).forEach(function(y){(y.words||[]).forEach(function(w){a.push({w:w.w,d:w.d,b:w.b,p:w.p,t:''});});});return a;}));
  var lm=J('lmcq-data');if(lm&&lm.length)words('live-mcq-hf',nm('live-mcq-hf','Live MCQ'),chunk(lm.map(function(o){var l=look[String(o.k||o.w).toLowerCase()]||{};return{w:String(o.w).toUpperCase(),d:l.d||'',b:l.b||'',p:l.p||'',t:l.t||'',xs:o.x||[]};}),SZ));
  var k5=J('k52-data');if(k5&&k5.length)words('kaplan-52',nm('kaplan-52','Kaplan 52'),chunk(k5.map(function(o){return{w:o.w,d:o.e,b:o.b,p:'',t:'',xs:sents(o.ce)};}),SZ));
  var le=J('lmcq-extra');if(le&&le.length)words('lmcq-extra','Live MCQ \u00B7 extra words',chunk(le.map(function(o){return{w:o.w,d:o.d,b:o.b,p:o.p,t:o.t,xs:o.x||[]};}),SZ),true);
  var s1=J('sc501-data');if(s1&&s1.q)bank('sc501',nm('sc501','501 Sentence Completion'),chunk(s1.q.map(function(q){return bankQ(q.q,q.o.map(function(o){return o[1];}),[q.a],(q.de||'')+(q.db?' / '+q.db:'')+(q.fs?'\n'+q.fs:''));}),SZ));
  var s5=J('sc5-data');if(s5&&s5.t)bank('sc5','Sentence Completion tests',s5.t.map(function(t){return t.q.map(function(q){return bankQ((q.s||[]).filter(Boolean).join(' '),q.o.map(function(o){return o[1]?o[0]+' / '+o[1]:o[0];}),[q.k],(q.x&&q.x.de?q.x.de+(q.x.db?' / '+q.x.db:''):'')||q.e);});}));
  var wp=J('wbp-data');if(wp&&wp.q)bank('wbp','Vocabulary Builder Workbook',chunk(wp.q.map(function(q){return bankQ(q.q,q.o,[q.a],q.e||'');}),SZ));
  var gr=J('gre-data');if(gr&&gr.t)bank('gra','GRE Analogy',gr.t.map(function(t){return t.q.map(function(q){return bankQ('Choose the pair with the same relationship as  '+(q.s||[]).join(' : '),q.o.map(function(o){return o.join(' : ');}),[q.k],q.e);});}));
  var order=['word-smart-1','word-smart-2','barrons-1100','gre-333','iba-q-bank','magoosh-1000','live-mcq-hf','sc501','kaplan-52','manhattan-500','barrons-800','sc5','gra','lmcq-extra'],out=[];
  order.forEach(function(id){if(src[id]){out.push(src[id]);delete src[id];}});Object.keys(src).forEach(function(id){out.push(src[id]);});
  return(_S=out);
}
function setItems(S,sel){var a=[];sel.forEach(function(si){a=a.concat(S.sets[si]||[]);});return a;}
function fresh(q){return{id:rid(6),type:'mcq',text:q.text,opts:q.opts.slice(),ans:q.ans.slice(),pts:1,req:true,ex:q.ex||'',hint:q.hint||hintOpt(q)};}
function genSets(S,sel,kind){if(S.kind==='mcq')return setItems(S,sel).map(fresh);var out=[];setItems(S,sel).forEach(function(w){var q=qFor(w,kind,S.pool);if(q)out.push(q);});return out;}
function genN(S,sel,n){
  if(S.kind==='mcq')return shuf(setItems(S,sel).slice()).slice(0,n).map(fresh);
  var ws=shuf(setItems(S,sel).slice()),out=[],used={};
  for(var pass=0;pass<4&&out.length<n;pass++)ws.forEach(function(w){if(out.length>=n)return;var ks=shuf(['gap','en','bn']);for(var i=0;i<ks.length;i++){var key=w.w+'|'+ks[i];if(used[key])continue;var q=qOf(w,ks[i],S.pool);if(q){used[key]=1;out.push(q);return;}}});
  return out;
}

/* ================= main site: Quiz studio (master admin) ================= */
function blank(){return{id:rid(14),title:'Untitled quiz',desc:'',s:{tm:0,sq:false,so:false,res:'show',fl:'flow',an:true,ins:'',pass:50,cert:false,card:true,pm:false,neg:false,nv:0.25,gm:true,ac:{tab:false,fs:false,paste:false,shot:false,max:3}},q:[]};}
function newQ(){return{id:rid(6),type:'mcq',text:'',opts:['Option 1','Option 2'],ans:[0],pts:1,req:true,ex:''};}
function toast(m){var t=E('div',{style:'position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:2147483600;background:#111A36;color:#fff;padding:10px 16px;border-radius:99px;font:600 13px system-ui;box-shadow:0 12px 30px -10px #000a;max-width:90vw;text-align:center'},m);document.body.append(t);setTimeout(function(){t.remove();},2600);}
function mergeDocs(list){var pages=[];list.forEach(function(d){pages=pages.concat(d.pages);});return{pages:pages,W:list[0].W,H:list[0].H,title:list[0].title,finish:function(){return this;}};}
function qrDataUrl(url,size){var d=new Doc({size:[size,size],m:0,hdr:false,S:2});return d.qr(url,0,0,size)?d.cv.toDataURL('image/png'):null;}
var CUREM='';
function mailIsAdmin(m){try{var A=window.IQADM;m=String(m||'').trim().toLowerCase();return !!(A&&m&&A.isAdminEmail&&A.isAdminEmail(m));}catch(e){return false;}}
function isAdminNow(){try{var A=window.IQADM;if(!A)return false;if((A.isMaster&&A.isMaster())||(A.unlocked&&A.unlocked()))return true;var m=localStorage.getItem('gsync.mail');return !!((A.isAdminEmail&&m&&A.isAdminEmail(m))||mailIsAdmin(CUREM));}catch(e){return false;}}
function ensureAdmin(){return fb().then(function(f){return who(f).then(function(u){return u&&u.email?f:signIn(f).then(function(){return f;});});});}
/* already signed in as an admin (the same Google sign-in the app uses)? then no prompt at all */
function quietAdmin(){return fb().then(function(f){var ok=function(u){return u&&u.email&&(mailIsAdmin(u.email)||(window.IQADM&&IQADM.isMaster&&IQADM.isMaster()))?f:null;};
  var rdy=f.auth.authStateReady?f.auth.authStateReady():Promise.resolve();
  return rdy.then(function(){var r=ok(f.auth.currentUser);if(r)return r;return new Promise(function(res){var un=null,done=false,fin=function(v){if(done)return;done=true;try{un&&un();}catch(e){}res(v);};un=f.au.onAuthStateChanged(f.auth,function(u){if(u&&u.email)fin(ok(u));});setTimeout(function(){fin(null);},3500);});});});}
function posterDoc(title,url,o){o=o||{};var d=new Doc({paper:o.paper,foot:title}),c=d.c,W=d.W,m=d.m;brandHead(d,'Scan to join');d.y+=40;d.p(title,{s:30,w:700,f:FSE,lh:38,al:'center',gap:6});d.p('Scan the code with your phone camera to start the quiz.',{s:13,col:'#47537A',al:'center',gap:20});var s=300;d.qr(url,(W-s)/2,d.y,s);d.y+=s+22;d.p(url,{s:12,w:600,col:'#0E8F63',al:'center',gap:6});d.p('You will sign in with Google and your result will be saved.',{s:10.5,col:'#76809F',al:'center'});return d;}

function seg(opts,val,on){var w=E('div',{class:'qseg'});function draw(){w.innerHTML='';opts.forEach(function(o){w.append(E('button',{class:val===o[0]?'on':'',onclick:function(){val=o[0];on(val);draw();}},o[1]));});}draw();return w;}
function toggle(label,val,on){return E('label',{class:'qo'},E('input',{type:'checkbox',checked:!!val,onchange:function(){on(this.checked);}}),E('span',null,label));}

function studio(){
  if(location.hostname===QH)return;
  if(!document.getElementById('iqq-css'))document.head.append(E('style',{id:'iqq-css'},CSS));
  var ov=E('div',{class:'qv qpage qs-ov'}),box=E('div',{class:'qc'});ov.append(box);document.body.append(ov);
  function shut(){ov.remove();}
  function fail(e){box.innerHTML='';box.append(E('div',{class:'qt h2'},E('h3',null,'Could not continue'),E('p',{class:'qm'},/permission/i.test(e&&(e.code||e.message)||'')?'Firestore refused. Publish the latest rules (firestore.rules) and sign in with a master Google account.':'Check your internet connection and try again.'),E('button',{class:'q-btn',onclick:shut},'Close')));}
  function head(t,sub,back){return E('div',{class:'qhead'},E('img',{src:'/icon-192.png',alt:''}),E('div',null,E('h2',null,t),sub?E('div',{class:'qm'},sub):null),E('button',{class:'q-btn g',style:'margin:0',onclick:back||shut},back?'\u2039 Back':'Close'));}
  function sheet(title,sub){var shade=E('div',{class:'qshade',onclick:function(e){if(e.target===shade)shade.remove();}}),sh=E('div',{class:'qsheet qv'});sh.append(E('div',{class:'qhead'},E('div',null,E('h2',null,title),sub?E('div',{class:'qm'},sub):null),E('button',{class:'q-btn g',style:'margin:0',onclick:function(){shade.remove();}},'Close')));shade.append(sh);ov.append(shade);return{sh:sh,close:function(){shade.remove();}};}
  box.append(E('div',{class:'qm',style:'padding:30px 0;text-align:center'},'Loading\u2026'));
  fb().then(function(f){return who(f).then(function(u){return u&&u.email?f:signIn(f).then(function(){return f;});});}).then(home).catch(fail);

  var homeTab='quizzes';
  function demo(Z){if(!Z.q.length){toast('This quiz has no questions yet');return;}var pv=E('div',{class:'qv qpage qs-ov',style:'z-index:2147483300'});document.body.append(pv);
    take(pv,null,'demo',{title:Z.title,desc:Z.desc,s:Z.s,q:JSON.parse(JSON.stringify(Z.q))},{uid:'demo',email:'demo@iqra.quiz',displayName:'Demo learner'},'Demo learner',{onClose:function(){pv.remove();}});}
  function pickQuiz(Qs,cb){if(!Qs.length){toast('Create a quiz first');return;}if(Qs.length===1){cb(Qs[0]);return;}var s=sheet('Choose a quiz','Which quiz is this for?');Qs.forEach(function(Z,i){s.sh.append(E('button',{class:'qtool',style:'width:100%;margin:8px 0',onclick:function(){s.close();cb(Z);}},E('b',null,Z.title),E('span',null,Z.q.length+' questions')));});}
  function home(f,filter,tab){
    if(tab)homeTab=tab;var C=f.fs.collection;filter=(filter||'').toLowerCase();
    Promise.all([f.fs.getDocs(C(f.db,'quizzes')),f.fs.getDocs(C(f.db,'qlinks'))]).then(function(x){
      var Qs=[],Ls=[];x[0].forEach(function(d){Qs.push(Object.assign({},d.data(),{id:d.id}));});x[1].forEach(function(d){Ls.push(Object.assign({},d.data(),{id:d.id}));});
      Qs.sort(function(a,b){return b.t-a.t;});Ls.sort(function(a,b){return b.t-a.t;});var allQ=Qs.slice();box.innerHTML='';
      box.append(head('Quiz studio',Qs.length+(Qs.length===1?' quiz':' quizzes')+' \u00B7 '+Ls.length+(Ls.length===1?' link':' links')));
      box.append(E('button',{class:'q-btn big',onclick:function(){edit(f,blank());}},'+ New quiz'));var nd=lsJ(DRK+'new',null);if(nd&&nd.z&&!dEmpty(nd.z))box.append(E('button',{class:'q-btn g big',onclick:function(){edit(f,blank());}},'\uD83D\uDCDD Restore unsaved draft ('+nd.z.q.length+' questions)'));
      var tools=E('div',{class:'qgrid qg2'});
      [['\uD83D\uDCF7','OMR scanner','Grade answered sheets with the camera',function(){pickQuiz(allQ,function(Z){scanSheet(Z);});}],
       ['\uD83E\uDDFE','Scan questions','From a PDF, page or photo',function(){edit(f,blank(),'scan');}],
       ['\u2728','Smart paste','Paste text or Claude\u2019s output',function(){edit(f,blank(),'paste');}],
       ['\uD83E\uDDE0','Claude prompt','Copy the ready-made prompt',function(){promptSheet();}]].forEach(function(t){tools.append(E('button',{class:'qtool',onclick:t[3]},E('i',null,t[0]),E('b',null,t[1]),E('span',null,t[2])));});
      box.append(tools);
      box.append(E('div',{class:'qtabs'},E('button',{class:homeTab==='quizzes'?'on':'',onclick:function(){home(f,filter,'quizzes');}},'Quizzes \u00B7 '+Qs.length),E('button',{class:homeTab==='links'?'on':'',onclick:function(){home(f,filter,'links');}},'Links \u00B7 '+Ls.length)));
      var sr=E('input',{class:'q-in qsearch',placeholder:homeTab==='quizzes'?'Search quizzes\u2026':'Search links\u2026',value:filter,oninput:function(){var v=this.value;clearTimeout(sr._t);sr._t=setTimeout(function(){home(f,v);},250);}});box.append(sr);
      var hit=function(t){return !filter||String(t).toLowerCase().indexOf(filter)>=0;};
      if(homeTab==='quizzes'){Qs=Qs.filter(function(z){return hit(z.title);});
        if(!Qs.length)box.append(E('p',{class:'qm',style:'text-align:center;margin:26px 0'},filter?'No quiz matches.':'No quizzes yet. Create your first one.'));
        Qs.forEach(function(Z,i){var S=SD(Z.s),lk=Ls.filter(function(l){return l.qid===Z.id&&l.on;})[0];
          box.append(E('div',{class:'qt h'+(i%4)},E('h3',null,Z.title),E('div',null,E('span',{class:'qpill'},Z.q.length+' questions'),S.tm?E('span',{class:'qpill'},S.tm+' min'):null,E('span',{class:'qpill'},S.fl==='flow'?'animated':'classic'),S.cert?E('span',{class:'qpill on'},'certificate'):null,S.neg?E('span',{class:'qpill'},'negative marking'):null,S.ac.tab||S.ac.fs||S.ac.paste||S.ac.shot?E('span',{class:'qpill'},'anti-cheat'):null,lk?E('span',{class:'qpill on'},'link live'):null),
            E('div',{class:'qgrid qg3'},E('button',{class:'q-btn',onclick:function(){linkSheet(f,Z);}},'Make link'),E('button',{class:'q-btn g',onclick:function(){edit(f,JSON.parse(JSON.stringify(Z)));}},'Edit'),E('button',{class:'q-btn g',onclick:function(){printSheet(f,Z,lk);}},'PDF & Print')),
            E('div',{class:'qgrid qg3',style:'margin-top:8px'},E('button',{class:'q-btn g',onclick:function(){demo(Z);}},'\u25B6 Preview'),E('button',{class:'q-btn g',onclick:function(){scanSheet(Z);}},'Scan OMR'),E('button',{class:'q-btn g',onclick:function(){moreQuiz(f,Z,filter);}},'More \u2026'))));});}
      else{Ls=Ls.filter(function(l){return hit(l.title);});
        if(!Ls.length)box.append(E('p',{class:'qm',style:'text-align:center;margin:26px 0'},filter?'No link matches.':'No links yet. Open a quiz and tap Make link.'));
        Ls.forEach(function(L,i){var url='https://'+QH+'/?k='+L.id;box.append(E('div',{class:'qt h'+((i+1)%4)},E('h3',null,L.title),E('div',null,E('span',{class:'qpill '+(L.on?'on':'off')},L.on?'Active':'Switched off'),E('span',{class:'qpill'},L.exp?'Ends '+new Date(L.exp).toLocaleDateString():'No expiry')),E('span',{class:'qurl'},url),
          E('div',{class:'qgrid qg3'},E('button',{class:'q-btn',onclick:function(){copy(url);toast('Link copied');}},'Copy link'),E('button',{class:'q-btn g',onclick:function(){qrSheet(L.title,url);}},'QR code'),E('button',{class:'q-btn g',onclick:function(){results(f,L);}},'Results')),
          E('div',{class:'qgrid qg2',style:'margin-top:8px'},E('button',{class:'q-btn g',onclick:function(){f.fs.updateDoc(f.fs.doc(f.db,'qlinks',L.id),{on:!L.on}).then(function(){home(f,filter);});}},L.on?'Switch off':'Switch on'),E('button',{class:'q-btn r',onclick:function(){if(confirm('Delete this link?'))f.fs.deleteDoc(f.fs.doc(f.db,'qlinks',L.id)).then(function(){home(f,filter);});}},'Delete'))));});}
    }).catch(fail);
  }
  function moreQuiz(f,Z,filter){var s=sheet('More',Z.title);
    s.sh.append(E('button',{class:'q-btn big g',onclick:function(){s.close();var C2=JSON.parse(JSON.stringify(Z));C2.id=rid(14);C2.title=Z.title+' (copy)';C2.t=Date.now();f.fs.setDoc(f.fs.doc(f.db,'quizzes',C2.id),{title:C2.title,desc:C2.desc,s:C2.s,q:C2.q,t:C2.t}).then(function(){toast('Duplicated');home(f,filter);}).catch(fail);}},'Duplicate this quiz'),
      E('button',{class:'q-btn big r',onclick:function(){if(confirm('Delete this quiz? Existing links keep working.')){s.close();f.fs.deleteDoc(f.fs.doc(f.db,'quizzes',Z.id)).then(function(){home(f,filter);});}}},'Delete this quiz'));}
  function qrSheet(title,url){var s=sheet('QR code',title),img=qrDataUrl(url,260);
    if(img)s.sh.append(E('img',{src:img,class:'qcode',style:'width:240px;height:240px;border-radius:16px;border:1px solid var(--line);image-rendering:pixelated'}));else s.sh.append(E('p',{class:'qm'},'The QR encoder is not available in this app version.'));
    s.sh.append(E('div',{class:'qm',style:'text-align:center;word-break:break-all;margin:6px 0'},url),E('div',{class:'qgrid qg2'},E('button',{class:'q-btn',onclick:function(){copy(url);toast('Link copied');}},'Copy link'),img?E('button',{class:'q-btn g',onclick:function(){var a=E('a',{href:img,download:'quiz_qr.png'});document.body.append(a);a.click();a.remove();}},'Save PNG'):null),
      pdfRow('\uD83D\uDDBC\uFE0F','QR poster','A4 poster to print and display',function(){return posterDoc(title,url);},'quiz_poster_'+fname(title)+'.pdf'));}
  function linkSheet(f,Z){
    var s=sheet('Make a quiz link',Z.title),days=0,box2=E('div');s.sh.append(E('p',{class:'qm',style:'margin:0 0 6px'},'The link keeps a snapshot of the quiz as it is now.'),E('div',{class:'qm',style:'margin-top:10px'},'Link valid for'),seg([[0,'No expiry'],[1,'1 day'],[7,'7 days'],[30,'30 days']],0,function(v){days=v;}),box2);
    box2.append(E('button',{class:'q-btn big',onclick:function(){var code=rid(8).replace(/[^a-z0-9]/g,'a');
      f.fs.setDoc(f.fs.doc(f.db,'qlinks',code),{on:true,exp:days?Date.now()+days*864e5:0,qid:Z.id,title:Z.title,desc:Z.desc||'',s:Z.s,q:Z.q,t:Date.now()}).then(function(){var url='https://'+QH+'/?k='+code;copy(url);s.close();toast('Link ready and copied');qrSheet(Z.title,url);home(f,'','links');}).catch(fail);}},'Create link'));}
  function printSheet(f,Z,L){
    Z.s=Z.s||{};Z.s.omr=Z.s.omr||{};var oc=Z.s.omr,s=sheet('Print & PDF',Z.title),url=L?'https://'+QH+'/?k='+L.id:'';LG2src=(Z.s&&Z.s.logo2)||'';
    var o={paper:'A4',qr:true,cols:2,fs:11,lab:'auto',write:false,fields:['Name','Roll','Date'],lines:1,sets:Math.min(4,Math.max(1,+oc.sets||1)),cur:1,ghost:true,wm:'',q:4,attach:false};
    var fbox=E('div'),lg=E('div'),fbx=E('div'),setBox=E('div');
    function saveS(msg){try{f.fs.updateDoc(f.fs.doc(f.db,'quizzes',Z.id),{s:Z.s}).then(function(){if(msg)toast(msg);},function(){toast('Used now, but could not be saved');});}catch(e){}}
    var lf=E('input',{type:'file',accept:'image/*',style:'display:none',onchange:function(){var fo=this.files&&this.files[0];this.value='';if(!fo)return;logoFromFile(fo).then(function(u){Z.s.logo2=u;LG2src=u;saveS('Logo saved');drawL();},function(){toast('Could not read that image');});}});
    function drawL(){lg.innerHTML='';var has=Z.s&&Z.s.logo2;lg.append(E('div',{class:'qrow2'},has?E('img',{src:Z.s.logo2,style:'height:42px;max-width:130px;object-fit:contain;border:1px solid var(--line);border-radius:8px;padding:4px;background:#fff'}):E('span',{class:'qm'},'No second logo yet'),E('span',null,E('button',{class:'q-btn g',style:'margin:0 6px 0 0;padding:8px 12px',onclick:function(){lf.click();}},has?'Change':'Upload logo'),has?E('button',{class:'q-btn r',style:'margin:0;padding:8px 12px',onclick:function(){delete Z.s.logo2;LG2src='';saveS();drawL();}},'Remove'):E('span'))));}
    function drawF(){fbox.innerHTML='';if(!o.write)return;var wrap=E('div',{class:'qchips',style:'margin:6px 0 4px'});Object.keys(FLD).forEach(function(k){var on=o.fields.indexOf(k)>=0;wrap.append(E('button',{class:'qch'+(on?' on':''),onclick:function(){var i=o.fields.indexOf(k);if(i>=0)o.fields.splice(i,1);else o.fields.push(k);drawF();}},FLD[k][0]));});
      fbox.append(E('div',{class:'qm'},'Lines at the top of the paper'),wrap,E('div',{class:'qm',style:'margin-top:6px'},'Answer lines under each written question'),seg([[1,'1 line'],[2,'2 lines'],[3,'3 lines']],o.lines,function(v){o.lines=v;}));}
    var ff=E('input',{type:'file',accept:'.ttf,.otf,.woff,.woff2',style:'display:none',onchange:function(){var fo=this.files&&this.files[0];this.value='';if(fo)loadBnFile(fo).then(function(){toast('Font loaded');},function(){toast('Could not read that font file');});}});
    function drawFont(){fbx.innerHTML='';fbx.append(seg([['hind','Hind Siliguri'],['noto','Noto Sans'],['serif','Noto Serif'],['custom','My font']],BNK,function(v){if(v==='custom'&&!hasCustomBn()){ff.click();return;}setBn(v);}),E('div',{class:'qm',style:'margin-top:4px'},'For Kalpurush or SolaimanLipi choose My font and pick its .ttf file once; it is remembered on this device.'),ff);}
    function drawSets(){setBox.innerHTML='';var a=[];for(var i=1;i<=o.sets;i++)a.push([i,'Set '+i]);if(o.sets>1)a.push([0,'All sets']);if(o.cur>o.sets)o.cur=1;
      setBox.append(E('div',{class:'qm'},'Number of sets (questions are shuffled for each set)'),seg([[1,'1'],[2,'2'],[3,'3'],[4,'4']],o.sets,function(v){o.sets=v;oc.sets=v;saveS();if(o.cur>v)o.cur=1;drawSets();}),o.sets>1?E('div',{class:'qm',style:'margin-top:8px'},'Which set to download or preview'):E('span'),o.sets>1?seg(a,o.cur,function(v){o.cur=v;}):E('span'));}
    function csvIn(label,val,ph,on){var inp=E('input',{class:'q-in',value:val,placeholder:ph,onchange:function(){on(this.value.split(',').map(function(x){return x.trim();}).filter(Boolean));saveS();}});return E('div',null,E('div',{class:'qm',style:'margin-top:8px'},label),inp);}
    function applyDeco(){DECO.gh=o.ghost;DECO.wm=String(o.wm||'').trim();QS=o.q;}
    var opt=function(c){var fl=Object.keys(FLD).filter(function(k){return o.fields.indexOf(k)>=0;});applyDeco();return{paper:o.attach?'A4':o.paper,dense:o.dense,set:o.sets>1?String(c||o.cur||1):'',sets:o.sets,write:o.write,fields:fl,lines:o.lines,cols:o.cols,fs:o.fs,lab:o.lab,qr:(o.qr&&url)?url:null,ghost:o.ghost,wm:o.wm};},nm=fname(Z.title);
    function build(fn){return imgsReady(Z).then(function(){return build0(fn);});}
    function build0(fn){applyDeco();var codes=o.cur?[o.cur]:Array.apply(null,{length:o.sets}).map(function(_,i){return i+1;}),docs=codes.map(function(c){return fn(setZ(Z,c),c);});if(docs.length===1)return docs[0];docs.forEach(function(d){if(d.finish)d.finish();});return mergeDocs(docs);}
    var omrOn=Z.q.some(isMcqT);
    s.sh.append(E('div',{class:'qsec'},'Sets'),setBox,
      E('div',{class:'qsec'},'Layout'),E('div',{class:'qm'},'Paper size'),seg([['A4','A4'],['Letter','Letter']],'A4',function(v){o.paper=v;}),
      E('div',{class:'qm',style:'margin-top:8px'},'Columns'),seg([[2,'2 columns'],[1,'1 column']],2,function(v){o.cols=v;}),
      E('div',{class:'qm',style:'margin-top:8px'},'Text size'),seg([[9.5,'Small'],[11,'Normal'],[12.5,'Large'],[14,'Extra large']],11,function(v){o.fs=v;}),
      E('div',{class:'qm',style:'margin-top:8px'},'Density (more questions on each page)'),seg([[0,'Normal'],[1,'Compact'],[2,'Very compact']],1,function(v){o.dense=v;}),
      E('div',{class:'qm',style:'margin-top:8px'},'Option letters'),seg([['auto','Auto'],['en','A B C D'],['bn','\u0995 \u0996 \u0997 \u0998']],'auto',function(v){o.lab=v;}),
      E('div',{class:'qm',style:'margin-top:8px'},'Bangla font'),fbx,
      E('div',{class:'qm',style:'margin-top:8px'},'PDF sharpness'),seg([[3,'Standard'],[4,'Crystal clear'],[5,'Ultra']],4,function(v){o.q=v;}),
      E('div',{class:'qsec'},'Writing on the paper'),toggle('Students write on this paper (name lines and answer lines)',false,function(v){o.write=v;drawF();}),fbox,
      E('div',{class:'qsec'},'Header, ghost letters and watermark'),E('div',{class:'qm'},'Second logo at the right side of the header, level with the IQRA logo'),lg,lf,
      E('div',{style:'margin-top:8px'},toggle('IQRA ghost letters behind question paper, key and solutions',true,function(v){o.ghost=v;})),
      E('div',{class:'qm',style:'margin-top:8px'},'Watermark text (leave empty for none)'),E('input',{class:'q-in',placeholder:'e.g. Pathfinder Cadet Care',oninput:function(){o.wm=this.value;}}),
      url?toggle('Put a QR code that opens the live quiz link',true,function(v){o.qr=v;}):E('p',{class:'qm'},'Make a link first so the QR code opens the live quiz.'),
      E('div',{class:'qsec'},'OMR sheet'),E('div',{class:'qm'},'Sheet language'),seg([['en','English'],['bn','\u09AC\u09BE\u0982\u09B2\u09BE']],oc.lang==='bn'?'bn':'en',function(v){oc.lang=v;if(!oc.examsEdited)delete oc.exams;saveS();}),
      csvIn('Class options, separated by commas (up to 5)',(oc.classes||['4','5','6','7']).join(', '),'4, 5, 6, 7',function(a){oc.classes=a.slice(0,5);}),
      csvIn('Exam options, separated by commas (up to 5)',(oc.exams||[]).join(', '),'Weekly, Fortnightly, Monthly, Model Test',function(a){oc.exams=a.slice(0,5);oc.examsEdited=a.length>0;}),
      E('div',{class:'qm',style:'margin-top:8px'},'Roll / index number digits'),seg([[5,'5 digits'],[6,'6 digits']],oc.roll===5?5:6,function(v){oc.roll=v;saveS();}),
      omrOn?E('div',{style:'margin-top:8px'},toggle('Attach the OMR sheet after each question paper ('+Z.q.filter(isMcqT).length+' MCQs = '+Z.q.filter(isMcqT).length+' answer boxes)',false,function(v){o.attach=v;})):E('p',{class:'qm'},'This quiz has no MCQs, so there is no OMR sheet.'));
    drawSets();drawL();drawF();drawFont();
    s.sh.append(E('div',{class:'qsec'},'Documents \u00B7 every one has a preview'),
      pdfRow('\uD83D\uDCDD','Question paper','Chosen set, in the layout above',function(){return build(function(Zs,c){var d=paperDoc(Zs,opt(c));if(o.attach&&omrOn){d.finish();var od=omrDoc(Zs,{set:o.sets>1?c:'',qr:url||null});od.finish();return mergeDocs([d,od]);}return d;});},'paper_'+nm+(o.sets>1?'_set'+(o.cur||'all'):'')+'.pdf'),
      pdfRow('\u2705','Answer key only','Compact key for the chosen set(s)',function(){return build(function(Zs,c){return keyDoc(Zs,opt(c));});},'answer_key_'+nm+'.pdf'),
      pdfRow('\uD83D\uDCA1','Solution sheet with answer key','Key first, then every answer explained',function(){return build(function(Zs,c){return keySolDoc(Zs,opt(c));});},'solutions_'+nm+'.pdf'));
    if(omrOn)s.sh.append(pdfRow('\u2B55','OMR answer sheet','Name, roll, class, exam, set and answer boxes',function(){applyDeco();return omrDoc(setZ(Z,o.cur||1),{set:o.sets>1&&o.cur?o.cur:'',qr:url||null});},'omr_'+nm+'.pdf'));
    if(url)s.sh.append(pdfRow('\uD83D\uDDBC\uFE0F','QR poster','Poster that opens the live quiz',function(){applyDeco();return posterDoc(Z.title,url,opt());},'poster_'+nm+'.pdf'));
    if(omrOn)s.sh.append(E('div',{class:'qsec'},'After the exam'),E('button',{class:'qtool',style:'width:100%',onclick:function(){s.close();scanSheet(Z);}},E('i',null,'\uD83D\uDCF7'),E('b',null,'Scan answered OMR sheets'),E('span',null,'Camera or photos; marks are graded and ranked for you')));}
  /* ---- OMR scanner: camera or photos -> answers + roll + class + exam + set -> ranked sheet with written marks ---- */
  function scanSheet(Z){
    var pv=E('div',{class:'qv qpage qs-ov',style:'z-index:2147483300'}),bx=E('div',{class:'qc'});pv.append(bx);document.body.append(pv);
    var list=[],G=omrGeom(Z),CF=G.C,stream=null,timer=0,queue=[],pend=null;
    function stop(){clearInterval(timer);timer=0;if(stream){try{stream.getTracks().forEach(function(t){t.stop();});}catch(e){}stream=null;}}
    function close(){stop();pv.remove();}
    function hd(sub,back){bx.innerHTML='';bx.append(E('div',{class:'qhead'},E('img',{src:'/icon-192.png',alt:''}),E('div',null,E('h2',null,'OMR scanner'),E('div',{class:'qm'},sub)),E('button',{class:'q-btn g',style:'margin:0',onclick:back||close},back?'\u2039 Back':'Close')));}
    function sorted(){return list.slice().sort(function(a,b){return b.tot-a.tot||String(a.name).localeCompare(String(b.name));});}
    function start(){stop();pend=null;hd(cut(Z.title,32)+' \u00B7 '+G.n+' MCQ rows');
      if(!G.n){bx.append(E('div',{class:'qt h2'},E('h3',null,'No MCQ questions'),E('p',{class:'qm'},'Only multiple choice, checkbox and True / False questions have OMR rows.')));return;}
      var file=E('input',{type:'file',accept:'image/*',multiple:true,style:'display:none',onchange:function(){var fs=[].slice.call(this.files||[]);this.value='';if(fs.length)many(fs);}}),
          shot=E('input',{type:'file',accept:'image/*',capture:'environment',style:'display:none',onchange:function(){var fs=[].slice.call(this.files||[]);this.value='';if(fs.length)many(fs);}});
      bx.append(E('div',{class:'qt h0'},E('b',null,'Scan a sheet'),E('div',{class:'qhint'},'Lay the sheet flat in good light and keep it upright. All 4 black corner squares must be inside the picture. Photos are read on this device and are not saved.'),
        E('div',{class:'qgrid qg2'},E('button',{class:'q-btn',onclick:live},'\uD83D\uDCF7 Live camera'),E('button',{class:'q-btn g',onclick:function(){shot.click();}},'Take a photo'),E('button',{class:'q-btn g',style:'grid-column:1/-1',onclick:function(){file.click();}},'Upload photo(s) from the device')),file,shot));
      board();}
    function board(){if(!list.length)return;var rows=sorted(),tb=E('div',{class:'qt h3'},E('b',null,'Result sheet \u00B7 '+rows.length+' candidate'+(rows.length>1?'s':'')+' \u00B7 ranked by total marks'),E('div',{class:'qm',style:'margin:2px 0 6px'},'Type written marks in the box; the rank updates.'));
      rows.forEach(function(r,i){var tot=E('b',null,String(r.tot));tb.append(E('div',{class:'qrow2',style:'padding:7px 0;border-bottom:1px solid var(--line);flex-wrap:nowrap;gap:6px'},E('span',{class:'qnum'},i+1),E('div',{style:'flex:1;min-width:0'},E('div',{style:'font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'},r.name||'No name'),E('div',{class:'qm'},(r.roll?'Roll '+r.roll+' \u00B7 ':'')+(r.set?'Set '+r.set+' \u00B7 ':'')+'MCQ '+r.s)),
        E('input',{class:'q-in',type:'number',step:'.5',min:'0',placeholder:'Written',value:r.w===''||r.w==null?'':r.w,style:'width:74px;margin:0;padding:8px',onchange:function(){var v=parseFloat(this.value);r.w=isNaN(v)?'':v;r.tot=Math.round((r.s+(r.w===''?0:r.w))*100)/100;board2();}}),tot,E('button',{class:'q-btn g',style:'margin:0;padding:5px 9px',onclick:function(){list.splice(list.indexOf(r),1);board2();}},'\u00D7')));});
      tb.append(E('div',{class:'qgrid qg2'},E('button',{class:'q-btn',onclick:csv},'Download CSV'),E('button',{class:'q-btn r',onclick:function(){if(confirm('Clear the result sheet?')){list=[];start();}}},'Clear')),pdfRow('\uD83C\uDFC6','Merit list','Ranked PDF with preview',function(){applyDecoLite();return meritDoc(Z,sorted());},'merit_list_'+fname(Z.title)+'.pdf'));bx.append(tb);}
    function applyDecoLite(){DECO.gh=true;}
    function board2(){start();}
    function csv(){var h=['Rank','Name','Roll','Class','Exam','Set','MCQ marks','Written marks','Total'],rows=sorted().map(function(r,i){return[i+1,r.name,r.roll,r.cls,r.exam,r.set,r.s,r.w,r.tot];});
      var txt=[h].concat(rows).map(function(r){return r.map(function(v){return '"'+String(v==null?'':v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');var a=E('a',{href:URL.createObjectURL(new Blob(['\ufeff'+txt],{type:'text/csv'})),download:'result_sheet_'+fname(Z.title)+'.csv'});document.body.append(a);a.click();a.remove();}
    function img(fileObj){return new Promise(function(res,rej){var u=URL.createObjectURL(fileObj),im=new Image();im.onload=function(){res({im:im,u:u});};im.onerror=function(){rej();};im.src=u;});}
    function many(fs){queue=fs.slice();nextQ();}
    function nextQ(){if(!queue.length){start();return;}var fo=queue.shift();img(fo).then(function(o){done(o.im,function(){URL.revokeObjectURL(o.u);});}).catch(function(){toast('Could not open that image');nextQ();});}
    function scanPg(src,pg){var res=omrScan(src,G,pg);if(res.ok&&pg===0&&res.info&&res.info.set>=0&&Z.q.some(function(q){return q.type==='multi';})){var Gs=omrGeom(setZ(Z,res.info.set+1));res=omrScan(src,Gs,0);}return res;}
    function done(src,after){var pg=pend?pend.next:0,res=null;try{res=scanPg(src,pg);}catch(e){res={ok:false};}if(after)after();if(!res.ok){fail2();return;}review(res,pg);}
    function fail2(){hd('Could not read the sheet',start);bx.append(E('div',{class:'qt h2'},E('h3',null,'The 4 corner squares were not found'),E('p',{class:'qm'},'Make sure the whole page is in the picture, flat, upright and well lit, with no shadow across the black squares.'),E('button',{class:'q-btn big',onclick:function(){queue.length?nextQ():start();}},queue.length?'Skip to the next photo':'Try again')));}
    function live(){if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){toast('Camera is not available here. Use \u201CTake a photo\u201D.');return;}
      navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false}).then(function(s){stream=s;hd('Point at the sheet. It scans by itself.',start);
        var vd=E('video',{playsinline:'',muted:'',autoplay:''});vd.srcObject=s;vd.muted=true;var msg=E('div',{class:'qhint',style:'text-align:center'},'Looking for the 4 black corner squares\u2026');
        bx.append(E('div',{class:'qcam'},vd,E('div',{class:'qfr'})),msg,E('div',{class:'qgrid qg2'},E('button',{class:'q-btn',onclick:function(){grab(true);}},'Capture now'),E('button',{class:'q-btn g',onclick:start},'Stop camera')));
        var hits=0,busy=false;function grab(force){if(busy||!vd.videoWidth)return;busy=true;var cv=document.createElement('canvas'),k=Math.min(1,1400/Math.max(vd.videoWidth,vd.videoHeight));cv.width=Math.round(vd.videoWidth*k);cv.height=Math.round(vd.videoHeight*k);cv.getContext('2d').drawImage(vd,0,0,cv.width,cv.height);
          var r=null;try{r=scanPg(cv,pend?pend.next:0);}catch(e){}busy=false;if(r&&r.ok){hits++;msg.textContent='Sheet found \u2013 hold still\u2026';if(hits>=2||force){stop();review(r,pend?pend.next:0);}}else{hits=0;if(force)msg.textContent='Corner squares not found yet. Move closer or improve the light.';}}
        timer=setInterval(function(){grab(false);},900);}).catch(function(){toast('Camera permission was not given. Use \u201CTake a photo\u201D instead.');});}
    function review(res,pg){stop();hd(pg?'Page '+(pg+1)+' of the sheet':'Check the result, fix anything, then save',start);
      if(!pend)pend={ans:{},next:0,name:'',roll:'',cls:-1,exam:-1,set:1};
      var inf=res.info;if(pg===0&&inf){pend.roll=inf.roll;pend.cls=inf.cls;pend.exam=inf.exam;pend.set=inf.set>=0?inf.set+1:1;}
      Object.keys(res.ans).forEach(function(k){pend.ans[k]=res.ans[k].slice();});
      var ans=pend.ans,Zs=setZ(Z,pend.set),Q=Zs.q.filter(isMcqT),cvs=E('canvas',{class:'qscn'}),sum=E('div'),grid=E('div'),nameCv=pg===0?nameCrop(res,G):null;
      var nm=E('input',{class:'q-in',placeholder:'Candidate name',value:pend.name,style:'text-transform:uppercase',oninput:function(){pend.name=this.value.toUpperCase();}}),
          roll=E('input',{class:'q-in',placeholder:'Roll / index (? = unreadable)',value:pend.roll,inputmode:'numeric',oninput:function(){pend.roll=this.value;}}),wr=E('input',{class:'q-in',type:'number',step:'.5',min:'0',placeholder:'Written marks (optional)',value:pend.w==null?'':pend.w,oninput:function(){var v=parseFloat(this.value);pend.w=isNaN(v)?'':v;}});
      function sel(opts,cur,on){var s=E('select',{class:'q-in',style:'margin:0',onchange:function(){on(+this.value);}},E('option',{value:-1},'\u2014'));opts.forEach(function(t,i){s.append(E('option',{value:i},t));});s.value=cur;return s;}
      var setSel=E('select',{class:'q-in',style:'margin:0',onchange:function(){pend.set=+this.value;review2();}});for(var i=1;i<=CF.sets;i++)setSel.append(E('option',{value:i},'Set '+i));setSel.value=pend.set;
      function review2(){Zs=setZ(Z,pend.set);Q=Zs.q.filter(isMcqT);paint();}
      function score(){var s=0,t=0;G.items.forEach(function(it){var q=Q[it.i];if(!q)return;t+=+q.pts||0;s+=grade(q,ans[it.i]||[]);});return{s:s,t:t};}
      function paint(){var w=Math.min(window.innerWidth-28,680),k=w/res.cv.width;cvs.width=w;cvs.height=Math.round(res.cv.height*k);var c=cvs.getContext('2d');c.drawImage(res.cv,0,0,cvs.width,cvs.height);
        res.pos.forEach(function(p){if(p.qi<0){if(p.on){c.lineWidth=2.4;c.strokeStyle='#4F6BF0';c.beginPath();c.arc(p.x*k,p.y*k,p.r*k*1.35,0,6.3);c.stroke();}return;}var q=Q[p.qi],on=(ans[p.qi]||[]).indexOf(p.b)>=0,key=q&&(q.ans||[]).indexOf(p.b)>=0;if(on){c.lineWidth=3;c.strokeStyle=key?'#0DBE76':'#E0304B';c.beginPath();c.arc(p.x*k,p.y*k,p.r*k*1.3,0,6.3);c.stroke();}else if(key){c.lineWidth=1.6;c.setLineDash([3,3]);c.strokeStyle='#4F6BF0';c.beginPath();c.arc(p.x*k,p.y*k,p.r*k*1.2,0,6.3);c.stroke();c.setLineDash([]);}});
        var r=score(),pc=r.t?Math.round(r.s/r.t*100):0;sum.innerHTML='';sum.append(E('div',{class:'qring',style:'--p:'+pc},E('b',null,pc+'%')),E('div',{style:'text-align:center;font:700 17px var(--fd)'},r.s+' / '+r.t+' marks'));
        grid.innerHTML='';G.items.forEach(function(it){var q=Q[it.i];if(!q||res.pos.every(function(p){return p.qi!==it.i;}))return;var chips=E('div',{class:'qchips'});
          for(var b=0;b<it.n;b++)(function(b){var on=(ans[it.i]||[]).indexOf(b)>=0,key=(q.ans||[]).indexOf(b)>=0;chips.append(E('button',{class:'qch'+(on?(key?' on':' bad'):(key?' key':'')),onclick:function(){var a=ans[it.i]=ans[it.i]||[];if(q.type==='multi'){var ix=a.indexOf(b);if(ix>=0)a.splice(ix,1);else a.push(b);}else ans[it.i]=a[0]===b?[]:[b];paint();}},letter(b)));})(b);
          var fl=!(ans[it.i]||[]).length?(res.flags[it.i]==='multi'?'two marks':'blank'):'';grid.append(E('div',{class:'qrow2',style:'padding:5px 0;border-bottom:1px solid var(--line);flex-wrap:nowrap'},E('span',{class:'qnum'},it.i+1),chips,fl?E('span',{class:'qpill off'},fl):E('span')));});}
      var infoBox=pg===0?E('div',{class:'qt h1'},E('b',null,'Candidate'),nameCv?E('canvas',{width:nameCv.width,height:nameCv.height,style:'width:100%;border:1px solid var(--line);border-radius:8px;margin:6px 0;background:#fff'}):E('span'),nm,roll,E('div',{class:'qgrid qg3',style:'margin-top:6px'},sel(CF.classes,pend.cls,function(v){pend.cls=v;}),sel(CF.exams,pend.exam,function(v){pend.exam=v;}),setSel),E('div',{class:'qm',style:'margin-top:4px'},'Class \u00B7 Exam \u00B7 Set (read from the sheet; change if wrong)')):E('span');
      if(nameCv&&infoBox.querySelector&&infoBox.querySelector('canvas'))infoBox.querySelector('canvas').getContext('2d').drawImage(nameCv,0,0);
      var more=G.pages>1&&pend.next<G.pages-1?E('button',{class:'q-btn big g',onclick:function(){pend.next=(pend.next||0)+1;hd('Scan page '+(pend.next+1)+' of this sheet',start);bx.append(E('div',{class:'qt h0'},E('div',{class:'qhint'},'Now scan the next page of the same candidate\u2019s sheet.'),E('div',{class:'qgrid qg2'},E('button',{class:'q-btn',onclick:live},'\uD83D\uDCF7 Live camera'),E('button',{class:'q-btn g',onclick:function(){var f2=E('input',{type:'file',accept:'image/*',onchange:function(){var fo=this.files&&this.files[0];if(fo)img(fo).then(function(o){done(o.im,function(){URL.revokeObjectURL(o.u);});});}});f2.click();}},'Take / upload photo'))));}},'Scan next page of this sheet'):E('span');
      bx.append(infoBox,E('div',{class:'qt h1'},E('b',null,'Scan result'),cvs,E('div',{class:'qm',style:'margin:6px 0'},'Green ring = correct, red = wrong, dashed blue = the right answer you missed.'),sum),E('div',{class:'qt h0'},E('b',null,'Detected answers'),E('div',{class:'qm',style:'margin:2px 0 6px'},'Tap a letter to correct a reading.'),grid),
        E('div',{class:'qt h3'},wr,more,E('div',{class:'qgrid qg2'},E('button',{class:'q-btn',onclick:function(){var r=score();var w=pend.w==null?'':pend.w;list.push({name:pend.name,roll:pend.roll,cls:CF.classes[pend.cls]||'',exam:CF.exams[pend.exam]||'',set:CF.sets>1?pend.set:'',s:r.s,w:w,tot:Math.round((r.s+(w===''?0:w))*100)/100});pend=null;toast('Saved to the result sheet');if(queue.length)nextQ();else start();}},'Save & next sheet'),E('button',{class:'q-btn g',onclick:start},'Discard'))));
      paint();}
    start();}
  function promptSheet(){var s=sheet('Claude prompt','Use Claude chat outside the app for cleaner questions'),ta=E('textarea',{class:'q-in',rows:9,readonly:'',style:'font-size:12.5px'},CPROMPT);ta.value=CPROMPT;
    s.sh.append(E('div',{class:'qhint'},'1. Copy this prompt into a Claude chat.  2. Add your questions below it (type, paste, or attach the PDF / photo).  3. Copy Claude\u2019s JSON answer.  4. Open Smart paste here and paste it. Everything is filled in for you, with the correct answers ticked.'),ta,
      E('div',{class:'qgrid qg2'},E('button',{class:'q-btn',onclick:function(){copy(CPROMPT);toast('Prompt copied');}},'Copy prompt'),E('button',{class:'q-btn g',onclick:function(){ta.select();}},'Select all')));}
  /* ---- page analysis: columns / zones by XY-cut (works offline), then OCR words -> lines -> cells -> numbered questions with options ---- */
  function findZones(src){
    var sc=Math.min(1,700/src.width),w=Math.max(40,Math.round(src.width*sc)),h=Math.max(40,Math.round(src.height*sc)),cv=document.createElement('canvas');cv.width=w;cv.height=h;var c=cv.getContext('2d',{willReadFrequently:true});c.fillStyle='#fff';c.fillRect(0,0,w,h);c.drawImage(src,0,0,w,h);
    var d=c.getImageData(0,0,w,h).data,ink=new Uint8Array(w*h),x,y;for(y=0;y<h;y++)for(x=0;x<w;x++){var p=(y*w+x)*4;if(((d[p]*77+d[p+1]*150+d[p+2]*29)>>8)<165)ink[y*w+x]=1;}
    var out=[];
    function cutR(x0,y0,x1,y1,depth){var W=x1-x0,H=y1-y0;if(W<16||H<8)return;var rp=new Int32Array(H),cp=new Int32Array(W),tot=0,xx,yy;
      for(yy=0;yy<H;yy++)for(xx=0;xx<W;xx++)if(ink[(y0+yy)*w+x0+xx]){rp[yy]++;cp[xx]++;tot++;}
      if(tot<25)return;var mnx=W,mxx=0,mny=H,mxy=0;for(yy=0;yy<H;yy++)if(rp[yy]){if(yy<mny)mny=yy;if(yy>mxy)mxy=yy;}for(xx=0;xx<W;xx++)if(cp[xx]){if(xx<mnx)mnx=xx;if(xx>mxx)mxx=xx;}
      var lines=[],inl=false,ls=0;for(yy=0;yy<=H;yy++){var on=yy<H&&rp[yy]>0;if(on&&!inl){inl=true;ls=yy;}else if(!on&&inl){inl=false;lines.push([ls,yy]);}}
      var hs=lines.map(function(l){return l[1]-l[0];}).sort(function(a,b){return a-b;}),med=hs[hs.length>>1]||8;
      if(depth<7){
        for(yy=3;yy<H-3;yy++)if(rp[yy]>(mxx-mnx)*.8&&rp[yy]>W*.5&&rp[yy-3]<rp[yy]*.5&&rp[yy+3]<rp[yy]*.5&&(yy-mny>4)&&(mxy-yy>4)){cutR(x0,y0,x1,y0+yy-1,depth+1);cutR(x0,y0+yy+2,x1,y1,depth+1);return;}
        var bg=0,bi=-1;for(var i=1;i<lines.length;i++){var g=lines[i][0]-lines[i-1][1];if(g>bg){bg=g;bi=i;}}
        if(bi>0&&bg>Math.max(med*2.8,18)){var cy=lines[bi-1][1]+(bg>>1);cutR(x0,y0,x1,y0+cy,depth+1);cutR(x0,y0+cy,x1,y1,depth+1);return;}
        var best=0,bs=-1,run=0,st=0;for(xx=0;xx<W;xx++){if(cp[xx]===0){if(!run)st=xx;run++;if(run>best&&st>W*.2&&st+run<W*.8){best=run;bs=st;}}else run=0;}
        if(best>=Math.max(16,w*.028)&&H>h*.1){cutR(x0,y0,x0+bs,y1,depth+1);cutR(x0+bs+best,y0,x1,y1,depth+1);return;}}
      out.push({x:(x0+mnx-3)/sc,y:(y0+mny-3)/sc,w:(mxx-mnx+7)/sc,h:(mxy-mny+7)/sc});}
    cutR(0,0,w,h,0);return out.map(function(z){return{x:Math.max(0,z.x),y:Math.max(0,z.y),w:Math.min(src.width-Math.max(0,z.x),z.w),h:Math.min(src.height-Math.max(0,z.y),z.h)};});}
  var NUMRE=/^[\(\[]?\s*(?:[Qq]\.?\s*)?([0-9\u09E6-\u09EF]{1,3})\s*[\.\)\u0964:|\]]\s*/,OPTRE=/^[\(\[]?\s*(?:[\u0995\u0996\u0997\u0998\u0999\u099A]|[A-Fa-f]|[1-6\u09E7-\u09EC])\s*[\)\]\.\u0964:|}]\s*/;
  function wordsOf(dat){if(dat.words&&dat.words.length)return dat.words;var w=[];(dat.blocks||[]).forEach(function(b){(b.paragraphs||[]).forEach(function(p){(p.lines||[]).forEach(function(l){(l.words||[]).forEach(function(x){w.push(x);});});});});return w;}
  /* words (with boxes, in zone pixels) -> questions; k = zoom used for OCR */
  function structure(words,zone,k){
    words=words.filter(function(w){return w&&w.text&&String(w.text).trim()&&w.bbox&&(w.confidence==null||w.confidence>12);}).map(function(w){return{t:String(w.text).trim(),x0:w.bbox.x0,y0:w.bbox.y0,x1:w.bbox.x1,y1:w.bbox.y1};});
    if(!words.length)return[];var hs=words.map(function(w){return w.y1-w.y0;}).sort(function(a,b){return a-b;}),mh=hs[hs.length>>1]||12;
    words.sort(function(a,b){return(a.y0+a.y1)-(b.y0+b.y1);});var lines=[];
    words.forEach(function(w){var cy=(w.y0+w.y1)/2,l=null;for(var i=lines.length-1;i>=0&&i>=lines.length-3;i--)if(Math.abs(lines[i].cy-cy)<mh*.6){l=lines[i];break;}if(!l){l={cy:cy,ws:[]};lines.push(l);}l.ws.push(w);l.cy=(l.cy*(l.ws.length-1)+cy)/l.ws.length;});
    lines.forEach(function(l){l.ws.sort(function(a,b){return a.x0-b.x0;});l.cells=[];var cur=null;l.ws.forEach(function(w){if(cur&&w.x0-cur.x1<mh*2.3){cur.t+=' '+w.t;cur.x1=w.x1;cur.y0=Math.min(cur.y0,w.y0);cur.y1=Math.max(cur.y1,w.y1);}else{cur={t:w.t,x0:w.x0,x1:w.x1,y0:w.y0,y1:w.y1};l.cells.push(cur);}});
      l.x0=l.cells[0].x0;l.y0=Math.min.apply(null,l.cells.map(function(c){return c.y0;}));l.y1=Math.max.apply(null,l.cells.map(function(c){return c.y1;}));});
    lines.sort(function(a,b){return a.cy-b.cy;});var left=Math.min.apply(null,lines.map(function(l){return l.x0;})),starts=[];
    lines.forEach(function(l,i){if(NUMRE.test(l.cells[0].t)&&l.x0-left<mh*3.5)starts.push(i);});
    if(!starts.length)starts=[0];var groups=[];starts.forEach(function(s,i){groups.push(lines.slice(s,i+1<starts.length?starts[i+1]:lines.length));});
    var out=[];
    groups.forEach(function(g){var cells=[],bx={x0:1e9,y0:1e9,x1:0,y1:0};
      g.forEach(function(l,li){l.cells.forEach(function(c){cells.push({t:c.t,li:li,x0:c.x0});});bx.x0=Math.min(bx.x0,l.cells[0].x0);bx.y0=Math.min(bx.y0,l.y0);bx.x1=Math.max(bx.x1,l.cells[l.cells.length-1].x1);bx.y1=Math.max(bx.y1,l.y1);});
      if(!cells.length)return;cells[0].t=cells[0].t.replace(NUMRE,'');
      var ansLine='',cl=[];cells.forEach(function(c){if(/^(ans(wer)?|\u0989\u09A4\u09CD\u09A4\u09B0)\s*[:\-\u0964.]/i.test(c.t))ansLine=c.t;else cl.push(c);});cells=cl;
      var mk=[];cells.forEach(function(c,i){if(i>0&&OPTRE.test(c.t))mk.push(i);});
      var stem='',opts=[];
      if(mk.length>=2){stem=cells.slice(0,mk[0]).map(function(c){return c.t;}).join(' ');mk.forEach(function(ix,j){var end=j+1<mk.length?mk[j+1]:cells.length,t=cells[ix].t.replace(OPTRE,'');for(var z=ix+1;z<end;z++)t+=' '+cells[z].t;opts.push(t.trim());});}
      else{var n=cells.length;if(n>=5){stem=cells.slice(0,n-4).map(function(c){return c.t;}).join(' ');opts=cells.slice(n-4).map(function(c){return c.t.replace(OPTRE,'');});}else if(n>=3){stem=cells[0].t;opts=cells.slice(1).map(function(c){return c.t.replace(OPTRE,'');});}else stem=cells.map(function(c){return c.t;}).join(' ');}
      stem=stem.replace(/\s+/g,' ').trim();var txt=stem;opts.forEach(function(o,i){txt+='\n'+'ABCDEF'.charAt(i)+') '+o;});if(ansLine)txt+='\n'+ansLine;
      out.push({raw:txt,stem:stem,opts:opts,box:{x:zone.x+bx.x0/k-2,y:zone.y+bx.y0/k-2,w:(bx.x1-bx.x0)/k+4,h:(bx.y1-bx.y0)/k+4}});});
    return out;}
  function lensSheet(onItems){
    var PDFJS='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/',TESS='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
    var pv=E('div',{class:'qv qpage qs-ov',style:'z-index:2147483300'}),bx=E('div',{class:'qc'});pv.append(bx);document.body.append(pv);
    var st={cv:null,pdf:null,cur:0,lang:'ben+eng',keep:false,qs:[],bag:[],run:0};
    function close(){st.run++;st.cv=null;pv.remove();}
    function loadScript(src){return new Promise(function(res,rej){if(document.querySelector('script[src="'+src+'"]'))return res();var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=function(){rej(new Error('script'));};document.head.append(s);});}
    function hd(sub){bx.innerHTML='';bx.append(E('div',{class:'qhead'},E('img',{src:'/icon-192.png',alt:''}),E('div',null,E('h2',null,'Scan questions'),E('div',{class:'qm'},sub)),E('button',{class:'q-btn g',style:'margin:0',onclick:function(){if(st.bag.length&&!confirm('Close and drop the '+st.bag.length+' questions already picked?'))return;close();}},'Close')));}
    function fromImage(fo){return new Promise(function(res,rej){var u=URL.createObjectURL(fo),im=new Image();im.onload=function(){var k=Math.min(1,2600/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);res(cv);};im.onerror=function(){rej();};im.src=u;});}
    function renderPage(n){return st.pdf.getPage(n+1).then(function(p){var vp=p.getViewport({scale:1}),k=Math.min(3,2400/vp.width),v=p.getViewport({scale:k}),cv=document.createElement('canvas');cv.width=Math.round(v.width);cv.height=Math.round(v.height);return p.render({canvasContext:cv.getContext('2d'),viewport:v}).promise.then(function(){st.cv=cv;st.cur=n;analyse();});});}
    function openFile(fo){hd('Opening\u2026');bx.append(E('div',{class:'qhint'},'Opening the file\u2026'));
      if(/pdf$/i.test(fo.type)||/\.pdf$/i.test(fo.name)){loadScript(PDFJS+'pdf.min.js').then(function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';return fo.arrayBuffer();}).then(function(b){return window.pdfjsLib.getDocument({data:b}).promise;}).then(function(d){st.pdf=d;return renderPage(0);}).catch(function(){start('Could not open that PDF (opening PDFs needs an internet connection).');});}
      else{st.pdf=null;fromImage(fo).then(function(cv){st.cv=cv;analyse();}).catch(function(){start('Could not open that image.');});}}
    function start(msg){hd('Pick a PDF, a photo or the camera');var pdf=E('input',{type:'file',accept:'application/pdf,image/*',style:'display:none',onchange:function(){var fo=this.files&&this.files[0];this.value='';if(fo)openFile(fo);}}),cam=E('input',{type:'file',accept:'image/*',capture:'environment',style:'display:none',onchange:function(){var fo=this.files&&this.files[0];this.value='';if(fo)openFile(fo);}});
      var lang=E('select',{class:'q-in',style:'width:auto;margin:0',onchange:function(){st.lang=this.value;}},E('option',{value:'ben+eng'},'Bangla + English'),E('option',{value:'eng'},'English only'),E('option',{value:'ben'},'Bangla only'));lang.value=st.lang;
      bx.append(msg?E('div',{class:'qhint'},msg):E('span'),E('div',{class:'qt h0'},E('b',null,'Like Google Lens for questions'),E('div',{class:'qm',style:'margin:4px 0 8px'},'The page is analysed by itself: columns are found, then every numbered question is split into its question text and options. You only tick what you want.'),
        E('div',{class:'qgrid qg2'},E('button',{class:'q-btn',onclick:function(){cam.click();}},'\uD83D\uDCF7 Camera'),E('button',{class:'q-btn g',onclick:function(){pdf.click();}},'\uD83D\uDCC4 PDF or image')),pdf,cam,E('div',{class:'qmark'},E('span',null,'Language on the page'),lang)),
        E('div',{class:'qhint'},'Reading uses the internet (a reading model is downloaded the first time). Nothing is uploaded or saved: the page stays on this device and is dropped when you close this screen.'));}
    function analyse(){var my=++st.run;hd(st.pdf?'PDF page '+(st.cur+1)+' of '+st.pdf.numPages:'Analysing the page');var msg=E('div',{class:'qhint'},'Finding columns and questions\u2026');bx.append(msg);st.qs=[];
      var zones=[];try{zones=findZones(st.cv);}catch(e){}if(!zones.length)zones=[{x:0,y:0,w:st.cv.width,h:st.cv.height}];
      var worker=null,all=[],zi=0;
      function fin(err){if(worker)try{worker.terminate();}catch(e){}if(my!==st.run)return;st.qs=all;if(err&&!all.length){start('Could not read the text. Check your internet connection and try again.');return;}stage(zones);}
      function oneZone(){if(my!==st.run)return;if(zi>=zones.length)return fin();var z=zones[zi++],k=Math.min(3,Math.max(1.4,2000/Math.max(1,z.w))),cv=document.createElement('canvas');cv.width=Math.round(z.w*k);cv.height=Math.round(z.h*k);var c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.imageSmoothingQuality='high';c.drawImage(st.cv,z.x,z.y,z.w,z.h,0,0,cv.width,cv.height);
        msg.textContent='Reading column '+zi+' of '+zones.length+'\u2026';
        worker.recognize(cv,{},{blocks:true}).then(function(r){var ws=wordsOf(r.data||{}),qs=ws.length?structure(ws,z,k):[];if(!qs.length&&r.data&&r.data.text&&r.data.text.trim())qs=[{raw:r.data.text.trim(),stem:r.data.text.trim(),opts:[],box:{x:z.x,y:z.y,w:z.w,h:z.h}}];qs.forEach(function(q){q.zone=zi;all.push(q);});cv.width=cv.height=1;oneZone();}).catch(function(){cv.width=cv.height=1;fin(true);});}
      loadScript(TESS).then(function(){return window.Tesseract.createWorker(st.lang,1,{logger:function(m){if(m&&m.status&&msg.isConnected&&my===st.run)msg.textContent=(m.status==='recognizing text'?'Reading\u2026 '+Math.round((m.progress||0)*100)+'%':String(m.status).replace(/^./,function(c){return c.toUpperCase();})+'\u2026');}});}).then(function(w){worker=w;return w.setParameters({tessedit_pageseg_mode:'6',preserve_interword_spaces:'1'});}).then(oneZone).catch(function(){fin(true);});}
    function stage(zones){var my=st.run;hd((st.pdf?'Page '+(st.cur+1)+' of '+st.pdf.numPages+' \u00B7 ':'')+st.qs.length+' question'+(st.qs.length===1?'':'s')+' found');st.qs.forEach(function(q){q.on=true;});
      var cv=E('canvas',{class:'qscn'}),w=Math.min(window.innerWidth-28,720),k=w/st.cv.width;cv.width=w;cv.height=Math.round(st.cv.height*k);var c=cv.getContext('2d'),list=E('div'),go=E('button',{class:'q-btn big'},'');
      function paint(){c.drawImage(st.cv,0,0,cv.width,cv.height);zones.forEach(function(z){c.strokeStyle='rgba(79,107,240,.45)';c.setLineDash([6,4]);c.lineWidth=1.2;c.strokeRect(z.x*k,z.y*k,z.w*k,z.h*k);c.setLineDash([]);});
        st.qs.forEach(function(q,i){var b=q.box;c.fillStyle=q.on?'rgba(13,190,118,.2)':'rgba(120,120,140,.08)';c.fillRect(b.x*k,b.y*k,b.w*k,b.h*k);c.strokeStyle=q.on?'#0DBE76':'#9aa3bd';c.lineWidth=q.on?2.5:1;c.strokeRect(b.x*k,b.y*k,b.w*k,b.h*k);c.fillStyle=q.on?'#0DBE76':'#9aa3bd';c.fillRect(b.x*k,b.y*k,22,19);c.fillStyle='#fff';c.font='700 12px sans-serif';c.textAlign='center';c.fillText(String(i+1),b.x*k+11,b.y*k+14);});
        var n=st.qs.filter(function(q){return q.on;}).length;go.textContent=n?'Add '+n+' selected question'+(n>1?'s':'')+(st.pdf&&st.cur<st.pdf.numPages-1?' and go to next page':''):'Select at least one question';go.disabled=!n;list.innerHTML='';
        st.qs.forEach(function(q,i){list.append(E('div',{class:'qt h'+(i%4),style:'padding:10px 12px'},E('div',{class:'qrow2',style:'flex-wrap:nowrap'},E('b',null,'Q'+(i+1)),E('button',{class:'q-btn '+(q.on?'':'g'),style:'margin:0;padding:6px 12px',onclick:function(){q.on=!q.on;paint();}},q.on?'Selected':'Skipped')),E('div',{style:'margin:6px 0;font-weight:600'},q.stem||'\u2014'),q.opts.length?E('div',{class:'qm'},q.opts.map(function(o,j){return letter(j)+') '+o;}).join('   \u00B7   ')):E('div',{class:'qm'},'No options found: you can add them in the next step.')));});}
      cv.onclick=function(e){var b=cv.getBoundingClientRect(),px=(e.clientX-b.left)*(cv.width/b.width)/k,py=(e.clientY-b.top)*(cv.height/b.height)/k;st.qs.forEach(function(q){var r=q.box;if(px>=r.x&&px<=r.x+r.w&&py>=r.y&&py<=r.y+r.h)q.on=!q.on;});paint();};
      function take(){var it=[];st.qs.filter(function(q){return q.on;}).forEach(function(q){var a=parseQ(q.raw);var x=a&&a[0]?a[0]:null;if(!x){x=newQ();x.opts=q.opts.length>=2?q.opts.slice():['',''];x.ans=[];x.text=q.stem||q.raw;}x.fresh=true;if(st.keep){var cc=document.createElement('canvas'),r=q.box,kk=Math.min(1,900/Math.max(r.w,r.h));cc.width=Math.max(8,Math.round(r.w*kk));cc.height=Math.max(8,Math.round(r.h*kk));cc.getContext('2d').drawImage(st.cv,r.x,r.y,r.w,r.h,0,0,cc.width,cc.height);x.img=cc.toDataURL('image/jpeg',.72);}it.push(x);});return it;}
      go.onclick=function(){st.bag=st.bag.concat(take());if(st.pdf&&st.cur<st.pdf.numPages-1){renderPage(st.cur+1);return;}var all=st.bag;close();onItems(all);};
      var fin=E('button',{class:'q-btn g big',onclick:function(){var all=st.bag.concat(take());if(!all.length){toast('Nothing selected');return;}close();onItems(all);}},st.pdf?'Add selected and finish now':'Cancel');if(!st.pdf)fin.onclick=close;
      bx.append(E('div',{class:'qhint'},'Green blocks are the questions found. Tap a block on the picture or press its button to include or skip it.'+(st.bag.length?' Already picked from earlier pages: '+st.bag.length+'.':'')),E('div',{class:'qt h1',style:'padding:10px'},cv),list,toggle('Also keep a cropped picture with each question (off = nothing is stored)',st.keep,function(v){st.keep=v;}),go,fin);paint();}
    start();}
  function results(f,L){LG2src=(L.s&&L.s.logo2)||'';
    box.innerHTML='';box.append(E('div',{class:'qm',style:'padding:30px 0;text-align:center'},'Loading\u2026'));var S=SD(L.s);
    f.fs.getDocs(f.fs.collection(f.db,'qresp',L.id,'r')).then(function(sn){var R=[];sn.forEach(function(d){R.push(d.data());});R.sort(function(a,b){return b.score-a.score||a.sec-b.sec;});
      var n=R.length,pc=function(x){return x.total?Math.round(x.score/x.total*100):0;},avg=n?Math.round(R.reduce(function(a,x){return a+pc(x);},0)/n):0,pass=R.filter(function(x){return !S.pass||pc(x)>=S.pass;}).length,top=n?pc(R[0]):0;
      box.innerHTML='';box.append(head(cut(L.title,28),n+' responses',function(){home(f);}));
      box.append(E('div',{class:'qstat'},E('div',null,E('b',null,avg+'%'),E('span',null,'average')),E('div',null,E('b',null,top+'%'),E('span',null,'highest')),E('div',null,E('b',null,n?Math.round(pass/n*100)+'%':'\u2014'),E('span',null,'passed'))));
      var hist=E('div',{class:'qhist'}),bins=[0,0,0,0,0,0,0,0,0,0];R.forEach(function(x){bins[Math.min(9,Math.floor(pc(x)/10))]++;});var mx=Math.max.apply(null,bins.concat([1]));bins.forEach(function(v,i){hist.append(E('i',{style:'height:'+Math.max(3,Math.round(v/mx*100))+'%',title:(i*10)+'-'+(i*10+10)+'%: '+v}));});
      box.append(E('div',{class:'qt h0'},E('b',null,'Score spread'),hist,E('div',{class:'qrow',style:'justify-content:space-between'},E('span',{class:'qm'},'0%'),E('span',{class:'qm'},'100%'))));
      // question analysis
      var an=L.q.map(function(q){var ok=0,cnt=0;R.forEach(function(x){var a;try{a=JSON.parse(x.a||'{}');}catch(e){a={};}if(q.type==='para')return;cnt++;if(grade(q,a[q.id])>0)ok++;});return{q:q,pct:cnt?Math.round(ok/cnt*100):null};});
      if(n&&an.some(function(x){return x.pct!=null;})){var det=E('div',{class:'qt h1'},E('b',null,'Question analysis'),E('div',{class:'qm',style:'margin:2px 0 6px'},'Share of people who answered correctly. Low numbers = hard questions.'));an.forEach(function(x,i){if(x.pct==null)return;det.append(E('div',{style:'margin:6px 0'},E('div',{class:'qrow',style:'justify-content:space-between;flex-wrap:nowrap'},E('span',{style:'font-size:13px'},(i+1)+'. '+cut(x.q.text,52)),E('b',{style:'font-size:13px'},x.pct+'%')),E('div',{class:'qbar2'},E('i',{style:'width:'+x.pct+'%'}))));});box.append(det);}
      var med=function(a){if(!a.length)return 0;a=a.slice().sort(function(x,y){return x-y;});var m=Math.floor(a.length/2);return a.length%2?a[m]:(a[m-1]+a[m])/2;},FF=R.map(function(x){return fastOf(L,x);}),TQ=R.map(function(x){try{return JSON.parse(x.tq||'{}');}catch(e){return{};}});
      var QT=L.q.map(function(q,qi){var ts=[],fast=0;R.forEach(function(x,ri){var t=TQ[ri][q.id];if(t!=null){ts.push(t);if(FF[ri].list.indexOf(qi+1)>=0)fast++;}});return{q:q,n:ts.length,avg:ts.length?ts.reduce(function(a,b){return a+b;},0)/ts.length:0,med:med(ts),fast:fast};});
      var flagged=FF.filter(function(x){return x.flag;}).length,vioTot=R.reduce(function(a,x){return a+(+x.vio||0);},0),autoN=R.filter(function(x){return x.auto;}).length;
      if(n&&(flagged||vioTot))box.append(E('div',{class:'qt h3'},E('b',null,'Fairness check'),E('div',{class:'qm',style:'margin:4px 0'},'🚩 '+flagged+' learner'+(flagged===1?'':'s')+' answered faster than the questions can be read.'),E('div',{class:'qm'},'⚠ '+vioTot+' rule break'+(vioTot===1?'':'s')+' in total'+(autoN?', '+autoN+' quiz'+(autoN===1?'':'zes')+' submitted automatically':'')+'.')));
      if(QT.some(function(x){return x.n>0;})){var mxT=Math.max.apply(null,QT.map(function(x){return x.avg;}).concat([1])),top3=QT.slice().filter(function(x){return x.n>0;}).sort(function(a,b){return b.avg-a.avg;}).slice(0,3).map(function(x){return x.q.id;}),tc=E('div',{class:'qt h2'},E('b',null,'Time per question'),E('div',{class:'qm',style:'margin:2px 0 6px'},'Average seconds spent. The slowest three are marked, so you can see which questions everyone struggles with.'));
        QT.forEach(function(x,i){if(!x.n)return;tc.append(E('div',{style:'margin:6px 0'},E('div',{class:'qrow',style:'justify-content:space-between;flex-wrap:nowrap'},E('span',{style:'font-size:13px'},(i+1)+'. '+cut(x.q.text,46)+(top3.indexOf(x.q.id)>=0?'  🐢':'')),E('b',{style:'font-size:13px;white-space:nowrap'},Math.round(x.avg)+'s'+(x.fast?' 🚩'+x.fast:''))),E('div',{class:'qbar2'},E('i',{style:'width:'+Math.max(2,Math.round(x.avg/mxT*100))+'%'}))));});box.append(tc);}
      function xlsx(){var S2=SD(L.s),pcs=R.map(pc).sort(function(a,b){return a-b;}),dist=[0,0,0,0,0,0,0,0,0,0],now=new Date().toLocaleString(),H=function(a){return a.map(function(v){return{v:v,s:1};});};R.forEach(function(x){dist[Math.min(9,Math.floor(pc(x)/10))]++;});
        var avgSec=n?Math.round(R.reduce(function(a,x){return a+(+x.sec||0);},0)/n):0,sum=[[{v:'Quiz results',s:2}],['Quiz',L.title],['Link code',L.id],['Exported',now],[],H(['Measure','Value']),['Responses',n],['Average %',avg],['Median %',n?med(pcs):''],['Highest %',n?pcs[n-1]:''],['Lowest %',n?pcs[0]:''],['Pass mark %',S2.pass||'none'],['Passed',pass],['Pass rate %',n?Math.round(pass/n*100):''],['Average time (seconds)',avgSec],['Learners flagged 🚩 (too fast)',flagged],['Total rule breaks',vioTot],['Submitted automatically',autoN],[],H(['Score range','Learners'])];
        dist.forEach(function(v,i){sum.push([(i*10)+(i===9?'-100%':'-'+(i*10+9)+'%'),v]);});
        var qs=[H(['#','Type','Question','Marks','Correct','Wrong','Skipped','Correct %','Average time (s)','Median time (s)','Fast answers 🚩','Correct answer','Most common wrong answer'])];
        L.q.forEach(function(q,i){if(q.type==='para'){qs.push([i+1,TYPN[q.type]||q.type,q.text,0,'','','','','','','','(not graded)','']);return;}var ok=0,wr=0,sk=0,fr={},tsa=QT[i];R.forEach(function(x){var a;try{a=JSON.parse(x.a||'{}')[q.id];}catch(e){a=null;}if(!hasAns(q,a))sk++;else if(okOf(q,a))ok++;else{wr++;var y=yourOf(q,a);fr[y]=(fr[y]||0)+1;}});var wk=Object.keys(fr).sort(function(a,b){return fr[b]-fr[a];})[0]||'';
          qs.push([i+1,TYPN[q.type]||q.type,q.text,+q.pts||0,ok,wr,sk,n?Math.round(ok/n*100):'',tsa.n?Math.round(tsa.avg*10)/10:'',tsa.n?Math.round(tsa.med*10)/10:'',tsa.fast||0,ansFull(q),wk?wk+' ('+fr[wk]+')':'']);});
        var hd=['#','Name','Email','Score','Total','Percent','Result','Time (s)','Avg s / question','Rule breaks','Auto-submitted','Fast answers','Flag','Submitted at','Ended because'];L.q.forEach(function(q,i){if(q.type!=='para')hd.push('Q'+(i+1)+' marks');});
        var st=[H(hd)];R.forEach(function(x,ri){var a;try{a=JSON.parse(x.a||'{}');}catch(e){a={};}var np=L.q.filter(function(q){return q.type!=='para';}).length,row=[ri+1,x.name,x.email,x.score,x.total,pc(x),(!S2.pass||pc(x)>=S2.pass)?'Passed':'Not passed',+x.sec||0,np?Math.round((+x.sec||0)/np*10)/10:'',+x.vio||0,x.auto?'Yes':'',FF[ri].list.length,FF[ri].flag?{v:'🚩 flagged',s:4}:'',x.t?new Date(x.t).toLocaleString():'',x.ew||''];
          L.q.forEach(function(q){if(q.type!=='para')row.push(mark(q,a[q.id],S2));});st.push(row);});
        var b=xlsxBlob([{name:'Summary',rows:sum,widths:[34,40]},{name:'By question',rows:qs,widths:[5,16,60,8,9,8,9,10,14,14,14,36,36],freeze:1},{name:'By student',rows:st,widths:[5,24,30,8,8,9,12,10,14,12,14,12,14,20,24],freeze:1}]);saveBlob(b,'results_'+fname(L.title)+'.xlsx');toast('Excel file saved');}
      function extra(x,i){var ff=FF[i],w=E('div',{class:'rtm',style:'flex-wrap:wrap;margin:6px 0 2px'}),det=E('div',{class:'qm',style:'display:none;margin:2px 0'},'Answered faster than the question can be read: Q'+ff.list.join(', Q'));
        w.append(E('span',{class:'qpill'},'⏱ '+fmtT(x.sec||0)));if(x.vio)w.append(E('span',{class:'qpill off'},'⚠ '+x.vio+' rule break'+(x.vio>1?'s':'')+(x.auto?' · auto-submitted':'')));
        if(ff.list.length)w.append(E('span',{class:'qpill'+(ff.flag?' off':''),style:'cursor:pointer',onclick:function(){det.style.display=det.style.display==='none'?'block':'none';}},'🚩 '+ff.list.length+' too fast'));return E('div',null,w,det);}
      var bar=E('div',{style:'margin:6px 0'});
      bar.append(E('button',{class:'q-btn',onclick:xlsx},'Excel (.xlsx)'),E('button',{class:'q-btn g',onclick:function(){var csv='Rank,Name,Email,Score,Total,Percent,Seconds,RuleBreaks,FastAnswers\n'+R.map(function(x,i){return [i+1,x.name,x.email,x.score,x.total,pc(x),x.sec,x.vio||0,FF[i].list.length].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');var a=E('a',{href:URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'})),download:'results.csv'});document.body.append(a);a.click();a.remove();}},'Download CSV'),
        E('button',{class:'q-btn g',onclick:function(){if(!n)return;toast('Preparing result cards\u2026');prep().then(function(){return bulkBlob(R.length,function(i){return cardDoc(L,R[i],{rank:i+1,count:n,pass:S.pass,qr:'https://'+QH+'/?k='+L.id});},{title:L.title+' result cards'});}).then(function(b){saveBlob(b,'result_cards_'+fname(L.title)+'.pdf');});}},'All result cards (PDF)'),
        E('button',{class:'q-btn g',onclick:function(){var ok=R.filter(function(x){return !S.pass||pc(x)>=S.pass;});if(!ok.length)return toast('Nobody has reached the pass mark yet');toast('Preparing '+ok.length+' certificates\u2026');prep().then(function(){return Promise.all(ok.map(function(x){var id=L.id+'_'+x.uid;return f.fs.setDoc(f.fs.doc(f.db,'qverify',id),{code:L.id,uid:x.uid,name:x.name,title:L.title,score:x.score,total:x.total,pct:pc(x),at:x.t||Date.now(),t:Date.now()}).then(function(){return true;},function(){return false;});}));}).then(function(w){return bulkBlob(ok.length,function(i){var x=ok[i];return certDoc(L,x,{id:L.id.toUpperCase()+'-'+String(x.uid).slice(0,6).toUpperCase(),qr:'https://'+QH+'/?v='+L.id+'_'+x.uid});},{title:L.title+' certificates'});}).then(function(b){saveBlob(b,'certificates_'+fname(L.title)+'.pdf');});}},'All certificates (PDF)'));
      box.append(bar);
      R.forEach(function(x,i){var id=L.id+'_'+x.uid,rec={code:L.id,uid:x.uid,name:x.name,title:L.title,score:x.score,total:x.total,pct:pc(x),at:x.t||Date.now(),t:Date.now()};
        function certBuild(){return f.fs.setDoc(f.fs.doc(f.db,'qverify',id),rec).then(function(){return true;},function(){return false;}).then(function(w){return prep().then(function(){return certDoc(L,x,{id:L.id.toUpperCase()+'-'+String(x.uid).slice(0,6).toUpperCase(),qr:'https://'+QH+'/?v='+id});});});}
        box.append(E('div',{class:'qt h'+(i%4)},E('div',{class:'qrow2',style:'flex-wrap:nowrap'},E('div',{style:'min-width:0'},E('b',null,(i+1)+'. '+x.name),E('div',{class:'qm',style:'overflow:hidden;text-overflow:ellipsis'},x.email)),E('span',{class:'qpill'},x.score+' / '+x.total+' \u00B7 '+pc(x)+'%')),extra(x,i),
          pdfRow('\uD83C\uDFC5','Result card','Preview or download',function(){return cardDoc(L,x,{rank:i+1,count:n,pass:S.pass,qr:'https://'+QH+'/?k='+L.id});},'result_card_'+fname(x.name)+'.pdf'),
          pdfRow('\uD83C\uDF93','Certificate','Premium certificate with verify QR',certBuild,'certificate_'+fname(x.name)+'.pdf'),
          E('button',{class:'q-btn r',style:'margin-top:4px',onclick:function(){if(confirm('Delete so this person can retake?'))f.fs.deleteDoc(f.fs.doc(f.db,'qresp',L.id,'r',x.uid)).then(function(){results(f,L);});}},'Reset')));});
    }).catch(fail);
  }
  /* ---- Smart paste: offline reader or AI, then a review screen with a tick box beside every option ---- */
  function smartSheet(Z,sync,after,mode){
    var SS=sheet('Smart paste','Paste questions in any shape. Options and answers are recognised for you.'),sh=SS.sh,body=E('div'),KEY='iqq.ai.key',MOD='iqq.ai.model',SIM='iqq.ai.sim',ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v);}catch(e){return '';}};
    var st={text:'',items:[]};sh.append(body);
    function scanIt(){lensSheet(function(it){st.items=it;review();});}
    function paste(){body.innerHTML='';
      var ta=E('textarea',{class:'q-in',rows:9,placeholder:'Paste questions here, in any shape.\n\n1. Which planet is the Red Planet?\nA) Venus  B) Mars  C) Jupiter\nAns: B\n\nor paste the JSON that Claude gave you.',oninput:function(){st.text=this.value;}});ta.value=st.text;
      var go=E('button',{class:'q-btn big',onclick:function(){var t=st.text.trim();if(!t){toast('Paste some text first');return;}var a=readJsonQ(t)||parseQ(t);if(!a.length){alert('No questions recognised. Put each question on its own line, then its options (A) B) C) or \u0995) \u0996) \u0997)) and an Ans: line.');return;}st.items=a;review();}},'Read questions');
      body.append(E('div',{class:'qgrid qg2'},E('button',{class:'q-btn g',onclick:function(){copy(CPROMPT);toast('Claude prompt copied');}},'\uD83E\uDDE0 Copy Claude prompt'),E('button',{class:'q-btn g',onclick:scanIt},'\uD83E\uDDFE Scan PDF / photo')),ta,
        E('div',{class:'qhint'},'Best result: copy the Claude prompt, run it in Claude chat with your questions, then paste Claude\u2019s answer here. Plain text works too (numbered questions, A) B) C) or \u0995) \u0996) \u0997) options, Ans: lines, answer lists, ticks). You can fix everything before adding.'),go);}
    function review(){body.innerHTML='';var it=st.items;
      body.append(E('div',{class:'qm',style:'margin:2px 0 8px'},it.length+' question'+(it.length===1?'':'s')+' found. Tick the correct answer beside each option, fix anything, then add them.'));
      body.append(toggle('Mark these questions as Required',st.req!==false,function(v){st.req=v;}));it.forEach(function(q,n){var ty=E('select',{class:'q-in',style:'margin:0;width:auto'},E('option',{value:'mcq'},'Multiple choice'),E('option',{value:'multi'},'Checkboxes'),E('option',{value:'tf'},'True / False'),E('option',{value:'short'},'Short answer'),E('option',{value:'blank'},'Fill in the blank'),E('option',{value:'match'},'Matching'),E('option',{value:'order'},'Put in order'),E('option',{value:'num'},'Number answer'));ty.value=q.type;
        ty.onchange=function(){if(NT[ty.value]||NT[q.type]){initType(q,ty.value);review();return;}q.type=ty.value;if(q.type==='tf'){q.opts=[];q.ans=[0];}else if(q.type==='short'){q.opts=[];q.ans=[];}else{if((q.opts||[]).length<2)q.opts=['',''];q.ans=(q.ans||[]).filter(function(x){return typeof x==='number';}).slice(0,q.type==='mcq'?1:9);}review();};
        var need=(q.type==='mcq'||q.type==='multi')&&!(q.ans&&q.ans.length);
        var c=E('div',{class:'qt h'+(n%4)},E('div',{class:'qrow'},E('span',{class:'qnum'},n+1),ty,q.fresh?E('span',{class:'qpill on'},'new'):null,q.guessed?E('span',{class:'qpill off'},'AI guessed \u2014 check'):null,need?E('span',{class:'qpill off'},'tick the answer'):null),
          E('textarea',{class:'q-in',rows:2,value:q.text,oninput:function(){q.text=this.value;}},q.text));c.append(imgBox(q,review));
        if(q.type==='mcq'||q.type==='multi'){(q.opts||[]).forEach(function(o,i){c.append(E('div',{class:'qrow'},E('input',{type:'checkbox',title:'Correct answer',style:'accent-color:#0DBE76;width:22px;height:22px;flex:none',checked:q.ans.indexOf(i)>=0,onchange:function(){if(q.type==='multi')q.ans=this.checked?q.ans.concat(i):q.ans.filter(function(x){return x!==i;});else{q.ans=this.checked?[i]:[];review();}}}),E('input',{class:'q-in',value:o,placeholder:'Option '+(i+1),oninput:function(){q.opts[i]=this.value;}}),E('button',{class:'q-btn g',style:'margin:0',onclick:function(){if(q.opts.length<3)return;q.opts.splice(i,1);q.ans=q.ans.filter(function(x){return x!==i;}).map(function(x){return x>i?x-1:x;});review();}},'\u00D7')));});
          c.append(E('button',{class:'q-btn g',style:'margin:2px 0',onclick:function(){q.opts.push('');review();}},'+ Option'));}
        if(q.type==='tf'){var tf=E('select',{class:'q-in'},E('option',{value:'0'},'Correct answer: True'),E('option',{value:'1'},'Correct answer: False'));tf.value=String(q.ans[0]||0);tf.onchange=function(){q.ans=[+tf.value];};c.append(tf);}
        if(q.type==='short')c.append(E('input',{class:'q-in',placeholder:'Accepted answers, separated by commas',value:(q.ans||[]).join(', '),oninput:function(){q.ans=this.value.split(',').map(function(x){return x.trim();}).filter(Boolean);}}));
        if(NT[q.type])editNew(c,q,review);c.append(E('input',{class:'q-in',placeholder:'Explanation shown after submit (optional)',value:q.ex||'',oninput:function(){q.ex=this.value;}}),E('button',{class:'q-btn r',onclick:function(){it.splice(n,1);if(!it.length)paste();else review();}},'Remove question'));body.append(c);});
      body.append(E('div',{class:'qdock'},E('button',{class:'q-btn',onclick:function(){var out=[];for(var i=0;i<it.length;i++){var q=it[i],cl=JSON.parse(JSON.stringify(q));delete cl.guessed;delete cl.fresh;if(!cl.text.trim()){alert('Question '+(i+1)+' has no text.');return;}
          if(cl.type==='mcq'||cl.type==='multi'){var map={},no=[];cl.opts.forEach(function(o,j){if(String(o).trim()){map[j]=no.length;no.push(String(o).trim());}});cl.ans=cl.ans.filter(function(j){return map[j]!=null;}).map(function(j){return map[j];});cl.opts=no;if(no.length<2||!cl.ans.length){alert('Question '+(i+1)+' needs at least two options and a ticked correct answer.');return;}}
          else if(cl.type==='short'&&!cl.ans.length){alert('Question '+(i+1)+' needs an accepted answer.');return;}else if(NT[cl.type]&&!qReady(cl)){alert('Question '+(i+1)+' is not complete. '+qHelp(cl));return;}cl.req=st.req!==false;out.push(cl);}
          sync();Z.q=Z.q.concat(out);SS.close();after(out.length);}},'Add '+it.length+' question'+(it.length===1?'':'s')+' to quiz'),E('button',{class:'q-btn g',onclick:paste},'\u2190 Back to paste')));}
    paste();if(mode==='scan')setTimeout(scanIt,60);}
  function importSheet(Z,sync,after){
    var SRC=getSources(),st={si:-1,sets:{},kind:'mix',req:true};
    var shade=E('div',{class:'qshade',onclick:function(e){if(e.target===shade)shade.remove();}}),sh=E('div',{class:'qsheet qv'});shade.append(sh);ov.append(shade);
    function draw(){
      sh.innerHTML='';sh.append(E('div',{class:'qhead'},E('div',null,E('h2',null,'Import from app'),E('div',{class:'qm'},'Pick a folder, then its sets')),E('button',{class:'q-btn g',style:'margin:0',onclick:function(){shade.remove();}},'Close')));
      if(!SRC.length){sh.append(E('p',{class:'qm'},'The app data is not loaded. Open the main app once, then try again.'));return;}
      ['Books','Practice banks','More'].forEach(function(g){
        var L=SRC.filter(function(s){return s.group===g;});if(!L.length)return;
        sh.append(E('div',{class:'qm',style:'margin:12px 0 4px;font-weight:600'},g==='Books'?'Vocabulary books':g==='More'?'Extra word lists':g));
        var grid=E('div',{style:'display:grid;grid-template-columns:1fr 1fr;gap:16px 10px'});
        L.forEach(function(s){var i=SRC.indexOf(s);grid.append(E('div',{class:'qt pick h'+(i%4)+(st.si===i?' on':''),style:'margin:14px 0 0;padding:12px',onclick:function(){st.si=i;st.sets={};draw();}},E('div',{style:'font:700 14px var(--fd);margin-bottom:4px'},cut(s.name,34)),E('span',{class:'qpill'},s.count+(s.kind==='mcq'?' questions':' words')+' \u00B7 '+s.sets.length+' sets')));});
        sh.append(grid);});
      if(st.si<0)return;
      var S=SRC[st.si],n=S.sets.length,chips=E('div'),sel=[];
      for(var i=0;i<n;i++)(function(i){if(st.sets[i])sel.push(i);chips.append(E('button',{class:'qchip'+(st.sets[i]?' on':''),onclick:function(){st.sets[i]=!st.sets[i];draw();}},i+1));})(i);
      sh.append(E('div',{class:'qrow',style:'margin-top:16px'},E('b',null,cut(S.name,26)+' \u00B7 sets'),E('button',{class:'qchip',onclick:function(){for(var i=0;i<n;i++)st.sets[i]=true;draw();}},'All'),E('button',{class:'qchip',onclick:function(){st.sets={};draw();}},'None')),chips);
      if(S.kind==='words'){var kd=E('select',{class:'q-in',style:'width:100%',onchange:function(){st.kind=kd.value;}},E('option',{value:'mix'},'Mixed: meaning, Bangla, sentence gap'),E('option',{value:'en'},'English meaning'),E('option',{value:'bn'},'Bangla meaning'),E('option',{value:'gap'},'Sentence gap'));kd.value=st.kind;sh.append(E('div',{class:'qm',style:'margin-top:12px'},'Question style'),kd);}
      function add(qs,label,tm){if(!qs.length){alert('Could not build questions from this selection.');return;}qs.forEach(function(q){q.req=st.req!==false;});sync();Z.q=Z.q.concat(qs);if(!Z.title||Z.title==='Untitled quiz')Z.title=cut(S.name,40)+' \u00B7 '+label;if(tm&&!Z.s.tm)Z.s.tm=tm;shade.remove();after(qs.length);}
      var cnt=setItems(S,sel).length;
      sh.append(E('div',{style:'margin-top:12px'},toggle('Mark these questions as Required',st.req!==false,function(v){st.req=v;}),
        E('button',{class:'q-btn big',onclick:function(){if(!sel.length)return alert('Pick at least one set.');add(genSets(S,sel,st.kind),sel.length===1?'Set '+(sel[0]+1):sel.length+' sets');}},'Add selected sets'+(sel.length?' \u00B7 up to '+cnt+' questions':'')),
        E('button',{class:'q-btn g big',onclick:function(){if(!sel.length)return alert('Pick at least one set.');add(genN(S,sel,40),'Set Mastery',25);}},'Set Mastery \u00B7 40 questions \u00B7 25 min'),
        E('button',{class:'q-btn g big',onclick:function(){var all=[];for(var i=0;i<n;i++)all.push(i);add(genN(S,all,120),'Master Award',80);}},'Master Award \u00B7 120 questions \u00B7 80 min')));
    }
    draw();
  }
  function edit(f,Z,kind){var dr=draftGet(Z);if(dr){askDraft(dr,function(use){if(use){Z.title=dr.z.title;Z.desc=dr.z.desc;Z.s=dr.z.s;Z.q=dr.z.q;}else draftDel(Z);edit0(f,Z,kind);});return;}edit0(f,Z,kind);}
  function edit0(f,Z,kind){
    Z.s=Object.assign({},blank().s,Z.s);box.innerHTML='';box.append(head('Edit quiz','Questions, settings, style and import',function(){home(f);}));
    var ti=E('input',{class:'q-in',value:Z.title,placeholder:'Quiz title'}),de=E('textarea',{class:'q-in',rows:2,placeholder:'Description (optional)'},Z.desc||''),ins=E('textarea',{class:'q-in',rows:3,placeholder:'Instructions shown before the quiz starts (optional)'},Z.s.ins||''),
      tm=E('input',{class:'q-in',type:'number',min:0,value:Z.s.tm,style:'width:90px;flex:none'}),pass=E('input',{class:'q-in',type:'number',min:0,max:100,value:Z.s.pass,style:'width:90px;flex:none'}),
      st={sq:!!Z.s.sq,so:!!Z.s.so,res:Z.s.res,fl:Z.s.fl,an:Z.s.an!==false,cert:!!Z.s.cert,card:Z.s.card!==false,pm:!!Z.s.pm,neg:!!Z.s.neg,nv:Z.s.nv==null?0.25:+Z.s.nv,gm:Z.s.gm!==false,ac:Object.assign({tab:false,fs:false,paste:false,shot:false,max:3},Z.s.ac||{})};
    var prevBtn=E('button',{class:'q-btn g',onclick:function(){preview();}},'\u25B6 Preview demo as a learner');
    box.append(E('div',{class:'qt h0'},E('b',null,'Basics'),ti,de,ins),
      E('div',{class:'qt h1'},E('b',null,'Exam rules'),E('div',{class:'qrow'},E('span',{class:'qm'},'Time limit (minutes, 0 = none)'),tm),E('div',{class:'qrow'},E('span',{class:'qm'},'Pass mark (%)'),pass),toggle('Shuffle the questions',st.sq,function(v){st.sq=v;}),toggle('Shuffle the options',st.so,function(v){st.so=v;})),
      E('div',{class:'qt h2'},E('b',null,'Exam style'),E('div',{class:'qm',style:'margin:2px 0'},'How learners see the quiz on iqraquiz'),seg([['flow','Animated \u00B7 one at a time'],['list','Classic list']],st.fl,function(v){st.fl=v;}),toggle('Animations (slides, progress ring, confetti)',st.an,function(v){st.an=v;}),prevBtn),
      E('div',{class:'qt h3'},E('b',null,'After submitting'),seg([['show','Score and answers'],['score','Score only'],['hide','Nothing']],st.res,function(v){st.res=v;}),toggle('Learners can download their result card (PDF)',st.card,function(v){st.card=v;}),toggle('Learners who pass can download a certificate (PDF)',st.cert,function(v){st.cert=v;})));
    var nvIn=E('input',{class:'q-in',type:'number',min:0,max:5,step:'0.05',value:st.nv,style:'width:90px;flex:none',oninput:function(){st.nv=Math.max(0,+this.value||0);nvHint();}}),nvH=E('div',{class:'qm'}),acMax=E('input',{class:'q-in',type:'number',min:0,max:20,value:st.ac.max,style:'width:90px;flex:none',oninput:function(){st.ac.max=Math.max(0,Math.min(20,Math.floor(+this.value||0)));}});
    function nvHint(){nvH.textContent='Example: a 1-mark question loses '+r2(st.nv)+' mark when answered wrongly, a 4-mark question loses '+r2(st.nv*4)+'. Unanswered questions lose nothing. The total never goes below 0.';}nvHint();
    box.append(E('div',{class:'qt h2'},E('b',null,'Scoring'),toggle('Partial marks for checkbox questions (each correct tick earns marks, wrong ticks cancel)',st.pm,function(v){st.pm=v;}),toggle('Negative marking (wrong answers lose marks)',st.neg,function(v){st.neg=v;}),E('div',{class:'qrow'},E('span',{class:'qm',style:'flex:1'},'Deduct this fraction of the question’s marks (0.25 = one quarter)'),nvIn),nvH),
      E('div',{class:'qt h3'},E('b',null,'Anti-cheating (all off by default)'),toggle('Count leaving the page or switching to another tab or app',st.ac.tab,function(v){st.ac.tab=v;}),toggle('Run in full screen (skipped on browsers that cannot)',st.ac.fs,function(v){st.ac.fs=v;}),toggle('Block copy and paste in answer boxes',st.ac.paste,function(v){st.ac.paste=v;}),toggle('Block screenshots and printing',st.ac.shot,function(v){st.ac.shot=v;}),E('div',{class:'qrow'},E('span',{class:'qm',style:'flex:1'},'Submit automatically after this many rule breaks (0 = never)'),acMax),
        E('div',{class:'qhint'},'A web page cannot stop a screenshot taken with a phone’s buttons. These switches catch desktop screenshot keys and printing, and show the learner’s name faintly on every page so a leaked picture can be traced. Blocking phone screenshots fully needs FLAG_SECURE in the Android app.')),
      E('div',{class:'qt h0'},E('b',null,'Learner extras'),toggle('Streak, XP, level, badges and avatar (kept only on the learner’s own phone)',st.gm,function(v){st.gm=v;})));
    function sync(){Z.title=ti.value.trim()||'Untitled quiz';Z.desc=de.value.trim();Z.s=Object.assign({},Z.s,{tm:+tm.value||0,sq:st.sq,so:st.so,res:st.res,fl:st.fl,an:st.an,ins:ins.value.trim(),pass:Math.max(0,Math.min(100,+pass.value||0)),cert:st.cert,card:st.card,pm:st.pm,neg:st.neg,nv:st.nv,gm:st.gm,ac:{tab:!!st.ac.tab,fs:!!st.ac.fs,paste:!!st.ac.paste,shot:!!st.ac.shot,max:st.ac.max}});}
    function preview(){sync();if(!Z.q.length){toast('Add at least one question first');return;}var pv=E('div',{class:'qv qpage qs-ov',style:'z-index:2147483300'});document.body.append(pv);
      take(pv,null,'demo',{title:Z.title,desc:Z.desc,s:Z.s,q:JSON.parse(JSON.stringify(Z.q))},{uid:'demo',email:'demo@iqra.quiz',displayName:'Demo learner'},'Demo learner',{onClose:function(){pv.remove();}});}
    var list=E('div'),cnt=E('div',{class:'qm',style:'margin:2px 0 8px'});
    box.append(cnt,E('div',{class:'qgrid qg2',style:'margin:0 0 8px'},E('button',{class:'q-btn g',onclick:function(){Z.q.forEach(function(q){q.req=false;});draw();toast('Required removed from all questions');}},'Unmark Required on all'),E('button',{class:'q-btn g',onclick:function(){Z.q.forEach(function(q){q.req=true;});draw();toast('All questions are now Required');}},'Mark all Required')),list,E('div',{class:'qdock'},E('button',{class:'q-btn',onclick:save},'Save quiz'),E('button',{class:'q-btn g',onclick:function(){addSheet();}},'+ Add questions'),E('button',{class:'q-btn g',onclick:function(){var any=Z.q.some(function(q){return q.req;});Z.q.forEach(function(q){q.req=!any;});draw();toast(any?'Required removed from all questions':'All questions are now Required');}},'Required on/off'),E('button',{class:'q-btn g',onclick:function(){preview();}},'\u25B6 Preview')));
    function addSheet(){var S2=sheet('Add questions','Choose how to add them');function row(ic,t,d,fn){S2.sh.append(E('button',{class:'qtool',style:'width:100%;flex-direction:row;align-items:center;gap:12px;margin:8px 0',onclick:function(){S2.close();fn();}},E('i',null,ic),E('div',null,E('b',null,t),E('span',{style:'display:block'},d))));}
      var aft=function(n){ti.value=Z.title;tm.value=Z.s.tm;draw();toast(n+' questions added');};
      row('\u270D\uFE0F','Write a question','Add one blank question',function(){Z.q.push(newQ());draw();});
      row('\u2728','Smart paste','Paste text, or the answer from Claude chat',function(){smartSheet(Z,sync,aft);});
      row('\uD83E\uDDFE','Scan from PDF / photo','Draw a box on a question; it is read for you',function(){smartSheet(Z,sync,aft,'scan');});
      row('\uD83D\uDCE5','Import from the app','Word books, folders and ready banks',function(){importSheet(Z,sync,aft);});
      row('\uD83E\uDDE0','Claude prompt','Copy the prompt for Claude chat',promptSheet);}
    function draw(){cnt.textContent=Z.q.length+(Z.q.length===1?' question':' questions');list.innerHTML='';Z.q.forEach(function(q,n){
      var ty=E('select',{class:'q-in',style:'margin:0'},E('option',{value:'mcq'},'Multiple choice'),E('option',{value:'multi'},'Checkboxes'),E('option',{value:'tf'},'True / False'),E('option',{value:'short'},'Short answer'),E('option',{value:'para'},'Paragraph (not graded)'),E('option',{value:'blank'},'Fill in the blank'),E('option',{value:'match'},'Matching'),E('option',{value:'order'},'Put in order'),E('option',{value:'num'},'Number answer'),E('option',{value:'img'},'Picture choices'));ty.value=q.type;
      ty.onchange=function(){initType(q,ty.value);draw();};
      var c=E('div',{class:'qt h'+(n%4)},E('div',{class:'qrow'},E('span',{class:'qnum'},n+1),ty),E('textarea',{class:'q-in',rows:2,placeholder:'Question',oninput:function(){q.text=this.value;}},q.text));c.append(imgBox(q,draw));
      if(q.type==='mcq'||q.type==='multi'){q.opts.forEach(function(o,i){c.append(E('div',{class:'qrow'},E('input',{type:q.type==='multi'?'checkbox':'radio',name:'a'+q.id,style:'accent-color:#0DBE76;width:18px;height:18px',checked:q.ans.indexOf(i)>=0,onchange:function(){if(q.type==='multi'){q.ans=this.checked?q.ans.concat(i):q.ans.filter(function(x){return x!==i;});}else q.ans=[i];}}),E('input',{class:'q-in',value:o,oninput:function(){q.opts[i]=this.value;}}),E('button',{class:'q-btn g',style:'margin:0',onclick:function(){if(q.opts.length<3)return;q.opts.splice(i,1);q.ans=q.ans.filter(function(x){return x!==i;}).map(function(x){return x>i?x-1:x;});draw();}},'\u2715')));});c.append(E('button',{class:'q-btn g',onclick:function(){q.opts.push('Option '+(q.opts.length+1));draw();}},'+ Option'),E('div',{class:'qm'},'Tick the correct answer(s).'));}
      if(q.type==='tf'){var tf=E('select',{class:'q-in',style:'width:100%'},E('option',{value:'0'},'Correct answer: True'),E('option',{value:'1'},'Correct answer: False'));tf.value=String(q.ans[0]||0);tf.onchange=function(){q.ans=[+tf.value];};c.append(tf);}
      if(q.type==='short')c.append(E('input',{class:'q-in',placeholder:'Accepted answers, separated by commas',value:(q.ans||[]).join(', '),oninput:function(){q.ans=this.value.split(',').map(function(x){return x.trim();}).filter(Boolean);}}));
      if(q.type==='short')c.append(E('div',{class:'qm',style:'margin:2px 0'},'Close spellings are accepted automatically, even Bangla typed in English letters.'),toggle('Strict spelling for this question',!!q.strict,function(v){q.strict=v;}));
      if(NT[q.type])editNew(c,q,draw);
      c.append(E('div',{class:'qrow'},q.type==='para'?null:E('span',{class:'qm'},'Points'),q.type==='para'?null:E('input',{class:'q-in',type:'number',min:0,value:q.pts,style:'width:70px;flex:none',oninput:function(){q.pts=+this.value||0;}}),E('label',{class:'qo',style:'margin:4px 0;padding:6px 10px'},E('input',{type:'checkbox',checked:!!q.req,onchange:function(){q.req=this.checked;}}),'Required')),
        E('input',{class:'q-in',placeholder:'Explanation shown after submit (optional)',value:q.ex||'',oninput:function(){q.ex=this.value;}}),
        E('button',{class:'q-btn g',onclick:function(){if(n){Z.q.splice(n-1,0,Z.q.splice(n,1)[0]);draw();}}},'\u2191'),E('button',{class:'q-btn g',onclick:function(){if(n<Z.q.length-1){Z.q.splice(n+1,0,Z.q.splice(n,1)[0]);draw();}}},'\u2193'),
        E('button',{class:'q-btn g',onclick:function(){var cp=JSON.parse(JSON.stringify(q));cp.id=rid(6);Z.q.splice(n+1,0,cp);draw();}},'Duplicate'),E('button',{class:'q-btn r',onclick:function(){Z.q.splice(n,1);draw();}},'Delete'));
      list.append(c);});}
    draw();
    sync();var lastSn=JSON.stringify(dSnap(Z)),dtm=setInterval(function(){if(!box.contains(list)){clearInterval(dtm);return;}sync();var sn=JSON.stringify(dSnap(Z));if(sn!==lastSn){lastSn=sn;draftPut(Z);}},2500);
    var dvis=function(){if(!box.contains(list)){document.removeEventListener('visibilitychange',dvis);return;}if(document.hidden){sync();var sn=JSON.stringify(dSnap(Z));if(sn!==lastSn){lastSn=sn;draftPut(Z);}}};document.addEventListener('visibilitychange',dvis);
    if(kind==='scan'||kind==='paste')setTimeout(function(){smartSheet(Z,sync,function(n){ti.value=Z.title;tm.value=Z.s.tm;draw();toast(n+' questions added');},kind);},60);
    function save(){
      sync();
      if(!Z.q.length){alert('Add at least one question.');return;}if(JSON.stringify(Z.q).length>900000){alert('This quiz is too large because of its pictures. Remove or shrink some pictures.');return;}
      for(var i=0;i<Z.q.length;i++){var q=Z.q[i];if(!qReady(q)){alert('Question '+(i+1)+' is not complete. '+qHelp(q));return;}}
      f.fs.setDoc(f.fs.doc(f.db,'quizzes',Z.id),{title:Z.title,desc:Z.desc,s:Z.s,q:Z.q,t:Date.now()}).then(function(){draftDel(Z);toast('Quiz saved');home(f);}).catch(fail);
    }
  }
}

/* ================= admin options inside the app's own PDF tool (QR destination and more) ================= */
var PQ={dest:'app',n:20,pace:'standard',types:{gap:true,mean:true,syn:true,ant:true,dw:true,bw:true,wb:true,sm:true,rep:true,opp:true,db:true,bd:true},tm:0,res:'show',fl:'flow',an:true,cert:true,exp:0,codes:{},last:null,ready:false,req:true};
function pdfKey(fid,sets){return [fid,(sets||[]).join('.'),PQ.n,PQ.tm,PQ.res,PQ.fl,PQ.an,PQ.cert,PQ.exp].join('|');}
function rangesTxt(a){var o=[],i=0;a=a.slice().sort(function(x,y){return x-y;});while(i<a.length){var j=i;while(j+1<a.length&&a[j+1]===a[j]+1)j++;o.push(j>i?(a[i]+1)+'-'+(a[j]+1):String(a[i]+1));i=j+1;}return o.join(', ');}
function wrapPdfUrl(){
  var Q=window.IQQL;if(!Q||Q.__iqk||!Q.pdfUrl)return;Q.__iqk=1;var orig=Q.pdfUrl;
  Q.pdfUrl=function(spec,sets){
    if(!isAdminNow()||location.hostname===QH)return orig.apply(this,arguments);
    var A=window.__IQAPP;if(!A||!A.FOLDERS)return orig.apply(this,arguments);
    var fid=spec.k==='bar'?'barrons-1100':((A.FOLDERS[spec.fi]||{}).id);if(!fid)return orig.apply(this,arguments);
    if(PQ.dest==='quiz'&&PQ.ready){var key=pdfKey(fid,sets),code=PQ.codes[key]&&PQ.codes[key].code;if(!code){code=rid(8).replace(/[^a-z0-9]/g,'a');PQ.codes[key]={code:code,fid:fid,sets:(sets||[]).slice(),made:false};}PQ.last=key;return 'https://'+QH+'/?k='+code;}
    if(PQ.dest==='app'&&Q.link){var f=A.FOLDERS.filter(function(x){return x&&x.id===fid;})[0],tot=f&&f.sets,s=(sets||[]).slice(),all=!s.length||(tot&&s.length>=tot);
      return Q.link(fid,all?null:s,{n:PQ.n,pace:PQ.pace,types:PQ.types});}
    return orig.apply(this,arguments);};
}
function flushPdfLink(){
  var rec=PQ.last&&PQ.codes[PQ.last];if(!rec||rec.made||!PQ.f)return;rec.made=true;
  var S=getSources().filter(function(s){return s.id===rec.fid;})[0];if(!S){rec.made=false;toast('Quiz link could not be built for this folder');return;}
  var all=[];for(var i=0;i<S.sets.length;i++)all.push(i);var sel=rec.sets.length?rec.sets:all,qs=genN(S,sel,Math.max(5,Math.min(120,PQ.n)));
  if(!qs.length){rec.made=false;toast('No questions could be built for this selection');return;}
  qs.forEach(function(q){q.req=PQ.req!==false;});qs=JSON.parse(JSON.stringify(qs));var f=PQ.f;f.fs.setDoc(f.fs.doc(f.db,'qlinks',rec.code),{on:true,exp:PQ.exp?Date.now()+PQ.exp*864e5:0,qid:'pdf',title:S.name+' \u00B7 '+(rec.sets.length&&rec.sets.length<S.sets.length?'sets '+rangesTxt(rec.sets):'all sets'),desc:'',s:{tm:PQ.tm,sq:true,so:true,res:PQ.res,fl:PQ.fl,an:PQ.an,ins:'',pass:50,cert:PQ.cert,card:true},q:qs,t:Date.now()}).then(function(){toast('Quiz link for the QR code is live');},function(){rec.made=false;toast('The quiz link could not be saved. Check the Firestore rules and your admin sign-in.');});
}
function pdfPanelAdmin(panel){
  if(panel.querySelector('.qk-adm')||!isAdminNow()||location.hostname===QH)return;
  var sw=[].filter.call(panel.querySelectorAll('.vc-sw'),function(b){return /QR/i.test(b.textContent);})[0];if(!sw)return;
  if(!document.getElementById('iqq-css'))document.head.append(E('style',{id:'iqq-css'},CSS));
  var host=E('div',{class:'qv qk-adm',style:'margin:12px 0;padding:12px;border-radius:18px;background:linear-gradient(145deg,#EEF7F2,#fff);border:1px solid #A8E8CB'}),body=E('div');
  function row(label,el){return E('div',{class:'qrow',style:'justify-content:space-between;flex-wrap:nowrap;margin:3px 0'},E('span',{class:'qm',style:'flex:1'},label),el);}
  function num(v,min,max,on,w){return E('input',{class:'q-in',type:'number',min:min,max:max,value:v,style:'width:'+(w||84)+'px;flex:none;margin:0',oninput:function(){on(Math.max(min,Math.min(max,+this.value||0)));}});}
  function redraw(){body.innerHTML='';
    if(PQ.dest==='app'){
      body.append(E('div',{class:'qm',style:'margin:2px 0 6px'},'The QR opens the quiz inside the IQRA VOCAB app.'),row('Questions',num(PQ.n,5,120,function(v){PQ.n=v;touch();})),
        row('Pace',E('select',{class:'q-in',style:'width:auto;margin:0',onchange:function(){PQ.pace=this.value;touch();}},E('option',{value:'relaxed'},'Relaxed'),E('option',{value:'standard'},'Standard'),E('option',{value:'fast'},'Fast'))));body.lastChild.lastChild.value=PQ.pace;
      var tw=E('div',{class:'qseg',style:'flex-wrap:wrap'});[['gap','Gap'],['mean','Meaning'],['syn','Synonym'],['ant','Antonym'],['dw','Word from meaning'],['bw','Word from Bengali'],['wb','Bengali meaning'],['sm','In context'],['rep','Replace word'],['opp','Opposite in context'],['db','Definition to Bengali'],['bd','Bengali to meaning']].forEach(function(t){var b=E('button',{class:PQ.types[t[0]]?'on':'',onclick:function(){PQ.types[t[0]]=!PQ.types[t[0]];if(!Object.keys(PQ.types).some(function(k){return PQ.types[k]}))PQ.types[t[0]]=true;b.className=PQ.types[t[0]]?'on':'';touch();}},t[1]);tw.append(b);});body.append(row('Question types',tw));
    }else{
      body.append(E('div',{class:'qm',style:'margin:2px 0 6px'},'The QR opens a private IQRA QUIZ link. It is created when you download the PDF.'),row('Questions',num(PQ.n,5,120,function(v){PQ.n=v;touch();})),row('Time limit (min, 0 = none)',num(PQ.tm,0,300,function(v){PQ.tm=v;touch();})),row('Link valid (days, 0 = always)',num(PQ.exp,0,365,function(v){PQ.exp=v;touch();})));
      body.append(row('Exam style',seg([['flow','Animated'],['list','Classic']],PQ.fl,function(v){PQ.fl=v;touch();})),row('Results',seg([['show','Score + answers'],['score','Score only'],['hide','Hidden']],PQ.res,function(v){PQ.res=v;touch();})),toggle('Questions are Required (learners must answer all)',PQ.req!==false,function(v){PQ.req=v;touch();}),toggle('Animations',PQ.an,function(v){PQ.an=v;touch();}),toggle('Passing learners can download a certificate',PQ.cert,function(v){PQ.cert=v;touch();}));}
  }
  function touch(){clearTimeout(touch.t);touch.t=setTimeout(function(){try{if(sw.getAttribute('aria-checked')==='true'){sw.click();sw.click();}}catch(e){}},350);}   /* the app rebuilds the preview and the PDF only when its own QR switch changes, so flick it off and on to make it read the new destination */
  var dseg=seg([['app','IQRA VOCAB app'],['quiz','IQRA QUIZ site']],PQ.dest,function(v){
    if(v==='quiz'&&!PQ.ready){quietAdmin().then(function(f){if(f)return f;toast('Sign in with the admin Google account to create quiz links\u2026');return ensureAdmin().then(function(f2){return who(f2).then(function(u){return(u&&mailIsAdmin(u.email))||(window.IQADM&&IQADM.isMaster&&IQADM.isMaster())?f2:null;});});}).then(function(f){if(!f)throw new Error('not admin');PQ.f=f;PQ.ready=true;PQ.dest='quiz';redraw();touch();}).catch(function(){PQ.dest='app';toast('Admin sign-in is needed for IQRA QUIZ links');var bs=dseg.querySelectorAll('button');bs[0].className='on';bs[1].className='';redraw();touch();});return;}
    PQ.dest=v;redraw();touch();});
  host.append(E('div',{style:'font:700 11px var(--f);letter-spacing:.1em;color:#0E8F63;margin-bottom:6px'},'ADMIN \u00B7 QR CODE DESTINATION'),dseg,body);redraw();
  sw.parentNode.insertBefore(host,sw.nextSibling);
  quietAdmin().then(function(f){if(f){PQ.f=f;PQ.ready=true;}}).catch(function(){});   /* ready before the first tap: no sign-in prompt for a signed-in admin */
}
function hookPdf(){
  installDownloads();
  installPrint();
  try{fb().then(function(f){f.au.onAuthStateChanged(f.auth,function(u){CUREM=u&&u.email?String(u.email).toLowerCase():'';});}).catch(function(){});}catch(e){}   /* know the signed-in account, so an admin signed in as a user gets the admin options */
  var tries=0,iv=setInterval(function(){wrapPdfUrl();if((window.IQQL&&window.IQQL.__iqk)||++tries>40)clearInterval(iv);},500);
  try{var oc=URL.createObjectURL;URL.createObjectURL=function(b){try{if(b&&b.type==='application/pdf'&&PQ.dest==='quiz')flushPdfLink();}catch(e){}return oc.apply(this,arguments);};}catch(e){}
  new MutationObserver(function(){var p=document.querySelector('.pdf-ov .vc-panel');if(p)pdfPanelAdmin(p);}).observe(document.body,{childList:true,subtree:true});
}
window.IQQUIZ={open:studio,_t:{mark:mark,matchOk:matchOk,orderOk:orderOk,numOk:numOk,parseQ:parseQ,readJsonQ:readJsonQ,xlsxBlob:xlsxBlob,take:take,intro:intro,SD:SD,fastOf:fastOf,gRecord:gRecord,practice:practice,paperDoc:paperDoc,solutionDoc:solutionDoc,keySolDoc:keySolDoc,reportDoc:reportDoc,imgsReady:imgsReady,prep:prep,outList:outList,CSS:function(){return CSS;},omrGeom:omrGeom,omrScan:omrScan,grade:grade,skel:skel,sameShort:sameShort},_gen:{getSources:getSources,genSets:genSets,genN:genN},_pdf:{pdfPage:pdfPage,Doc:Doc,prep:prep,paperDoc:paperDoc,keyDoc:keyDoc,solutionDoc:solutionDoc,omrDoc:omrDoc,cardDoc:cardDoc,certDoc:certDoc,pdfBlob:pdfBlob},_pq:PQ};
if(location.hostname===QH&&!window.__IQFULL&&!window.__IQLITE_ON)gate();else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hookPdf);else hookPdf();
})();
