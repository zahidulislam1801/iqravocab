// Collects every data block the app loads and prints it as one JSON object {name: text}
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const out={},take=e=>{if(e&&e.id&&typeof e.textContent==='string')out[e.id]=e.textContent};
const node={appendChild:take,insertBefore:take};
global.window=global;
global.document={createElement:()=>({}),head:node,body:node,documentElement:node,currentScript:{parentNode:node,after:take}};
for(const f of fs.readdirSync(path.join(root,'data')).filter(f=>/^pack\d+\.js$/.test(f)).sort())
  (0,eval)(fs.readFileSync(path.join(root,'data',f),'utf8'));
// attributes can be in either order; text that only sits inside a JavaScript string is skipped
for(const m of fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script\b([^<>]*)>([\s\S]*?)<\/script>/g)){
  const id=/\bid="([\w-]+)"/.exec(m[1]);
  if(!id||!/type="application\/json"/.test(m[1]))continue;
  try{JSON.parse(m[2])}catch(e){continue}
  out[id[1]]=m[2];
}
for(const f of fs.readdirSync(path.join(root,'data','d')).filter(f=>f.endsWith('.json')).sort())
  out['d/'+f]=fs.readFileSync(path.join(root,'data','d',f),'utf8');
process.stdout.write(JSON.stringify(out));
