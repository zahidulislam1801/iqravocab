/* Makes quizlite/<folder>.json (word + English meaning only) for the quiz site's quick start.
   Run again after words change:  node tools/make_quizlite.js   (needs Playwright).
   If it is not run, the quiz still works: changed words are simply skipped by the quick start. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
const root=path.resolve(__dirname,'..'),TYPE={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json'};
const server=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
  if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(ok=>server.listen(0,ok));const base='http://localhost:'+server.address().port+'/';
  const b=await chromium.launch(),p=await b.newPage({serviceWorkers:'block'});
  await p.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
  await p.goto(base);await p.waitForFunction(()=>window.__IQAPP&&window.IQQL,null,{timeout:90000});await p.waitForTimeout(3000);
  const list=await p.evaluate(()=>__IQAPP.FOLDERS.filter(f=>f&&f.id&&!f.custom&&f.words&&f.words.length>=4)
    .map(f=>({id:f.id,name:f.name,size:25,w:f.words.map(w=>[w.i,w.w,w.d||'',w.t||''])})));
  fs.mkdirSync(path.join(root,'quizlite'),{recursive:true});
  list.forEach(f=>{fs.writeFileSync(path.join(root,'quizlite',f.id+'.json'),JSON.stringify({name:f.name,size:f.size,w:f.w}));
    console.log(f.id,f.w.length,'words', f.w.every((x,i)=>x[0]===i)?'':'(ids differ from positions)')});
  await b.close();server.close()})();
