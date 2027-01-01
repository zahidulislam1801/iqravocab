/* Smoke test (node tests/smoke.js). Opens the app on a phone and on a desktop screen and fails on any page error.
   Steps: home, folder, set, lesson card, offline reload, desktop home. Saves smoke-home.png. */
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const ROOT=path.join(__dirname,'..'),TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webp':'image/webp','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]).slice(1)||'index.html';const f=path.join(ROOT,p);
  if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end();}
  r.setHeader('content-type',TYPES[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r);});
(async()=>{
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const url='http://localhost:'+server.address().port+'/';
  const browser=await chromium.launch();const errors=[];let step='start';
  async function open(viewport){const c=await browser.newContext({viewport});await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/,r=>r.abort());
    /* the Welcome (sign in) sheet would cover the buttons: mark it as already seen */
    await c.addInitScript(()=>{try{localStorage.setItem('gsync.welcome','{"done":1}')}catch(e){}});
    const p=await c.newPage();p.on('pageerror',e=>errors.push(step+': '+e.message));return{c,p};}
  const ok=(v,what)=>{if(!v)errors.push(step+': '+what);else console.log('ok',step,what);};
  try{
    const{c,p}=await open({width:390,height:844});
    step='1 home';await p.goto(url,{timeout:90000});await p.waitForSelector('.folders .folder',{timeout:60000});ok(true,'folders shown');
    await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(4000);await p.screenshot({path:'smoke-home.png'});
    step='2 folder';await p.locator('.folders .folder').first().click();await p.waitForSelector('.sets>*',{timeout:30000});ok(true,'sets shown');
    step='3 set';await p.locator('.sets>*').first().click();await p.waitForSelector('.steps',{timeout:30000});ok(true,'set page shown');
    step='4 lesson';await p.getByText('Start studying').first().click();await p.waitForSelector('article.wcard',{timeout:30000});ok(true,'word card shown');
    step='5 offline';await c.setOffline(true);await p.reload({timeout:60000});await p.waitForSelector('#app main',{timeout:60000});await p.waitForTimeout(2000);
    ok(await p.evaluate(()=>!document.getElementById('iq-net')),'opens without internet');await c.close();
    const d=await open({width:1440,height:900});step='6 desktop';await d.p.goto(url,{timeout:90000});await d.p.waitForSelector('.folders .folder',{timeout:60000});await d.p.waitForTimeout(2000);
    ok(await d.p.evaluate(()=>document.documentElement.classList.contains('dk')&&document.documentElement.scrollWidth<=innerWidth),'desktop layout, no sideways scroll');await d.c.close();
  }catch(e){errors.push(step+': '+e.message.split('\n')[0]);}
  await browser.close();server.close();
  if(errors.length){console.error('FAILED\n'+errors.join('\n'));process.exit(1);}console.log('ALL PASSED');
})();
