// Puts every tiny (about 3 KB) picture and the picture lists into www/pics for the Android app.
const fs=require('fs'),path=require('path'),B='https://zahidulislam1801.github.io/iqra-media/';
const get=async p=>{const r=await fetch(B+p);if(!r.ok)throw new Error(p+' '+r.status);return Buffer.from(await r.arrayBuffer());};
const save=(p,b)=>{const f=path.join('www/pics',p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,b);};
(async()=>{const idx=await get('manifest/index.json');save('manifest/index.json',idx);const list=[];
for(const f of JSON.parse(idx).folders){const s=f.slug||f.id||f,m=await get('manifest/'+s+'.json');save('manifest/'+s+'.json',m);for(const i of JSON.parse(m).items)if(i.b)list.push(i.b);}
let n=0,bad=0;const one=async()=>{while(list.length){const p=list.pop();try{save(p,await get(p));n++;}catch(e){bad++;}}};
await Promise.all(Array.from({length:16},one));console.log('pictures saved',n,'failed',bad);})();
