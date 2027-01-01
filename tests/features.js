// Opens the app in a real browser and tries the main features. Any JavaScript error fails the run.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
const root=path.resolve(__dirname,'..');
const TYPE={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png'};
const server=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
  if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(ok=>server.listen(0,ok));const base='http://localhost:'+server.address().port+'/';
  const browser=await chromium.launch(),page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  /* the Welcome (sign in) sheet opens by itself after a few seconds and covers the buttons, so mark it as already seen */
  await page.addInitScript(()=>{try{localStorage.setItem('gsync.welcome','{"done":1}')}catch(e){}});
  await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
  async function step(name,fn){try{await fn();console.log('PASS',name)}catch(e){console.log('FAIL',name,e.message.split('\n')[0]);process.exitCode=1}}
  await step('app opens',async()=>{await page.goto(base);await page.waitForFunction(()=>window.__IQAPP&&window.VCard&&window.IQSP&&window.IQQC,null,{timeout:90000});await page.waitForTimeout(3000);await page.screenshot({path:'smoke-home.png'})});
  await step('sidebar and PowerPoint',async()=>{await page.evaluate(()=>__IQAPP.menuSet(true));await page.locator('.iqppt-cat button').click();await page.locator('.ipp-pick').waitFor();await page.locator('.ipp-top button').click()});
  await step('smart practice',async()=>{await page.evaluate(()=>IQSP.start(0,0));await page.locator('#iqsp .sb .go').click();await page.locator('#iqsp .sp-q').waitFor();await page.locator('#iqsp .sx').click()});
  await step('quote card',async()=>{await page.evaluate(()=>IQQC.open({q:1,e:'Keep learning.',r:'Test',h:30}));await page.locator('canvas[aria-label="Preview of the card"]').waitFor();await page.getByRole('button',{name:'Close'}).last().click()});
  await step('V-card',async()=>{await page.evaluate(()=>VCard.open(__IQAPP.FOLDERS[0].words[0],{folder:'Word Smart 1',ref:''}));await page.locator('.vc-panel canvas').first().waitFor()});
  await step('no JavaScript errors',async()=>{if(errors.length)throw new Error(errors.slice(0,5).join(' | '))});
  await browser.close();server.close()})();
