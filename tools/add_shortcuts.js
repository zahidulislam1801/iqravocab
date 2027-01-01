// Adds long-press app-icon shortcuts to the generated Android project, from the "shortcuts" list in manifest.webmanifest.
// All checks run first and files are written last, so a failure leaves the project unchanged.
const fs=require('fs'),path=require('path');
const main='android/app/src/main',mf=main+'/AndroidManifest.xml';
const fail=m=>{console.log('::warning::shortcuts skipped: '+m);process.exit(1);};
const gradle=fs.readFileSync('android/app/build.gradle','utf8'),manifest=fs.readFileSync(mf,'utf8');
const appId=(/applicationId\s+["']([\w.]+)["']/.exec(gradle)||[])[1]||fail('no applicationId');
const find=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?find(path.join(d,e.name)):/^MainActivity\.(java|kt)$/.test(e.name)?[path.join(d,e.name)]:[]);
const act=find(main+'/java')[0]||fail('no MainActivity');
const pkg=(/^\s*package\s+([\w.]+)/m.exec(fs.readFileSync(act,'utf8'))||[])[1]||fail('no package');
const list=(JSON.parse(fs.readFileSync('manifest.webmanifest','utf8')).shortcuts||[]).map(s=>({name:s.name,page:(/#\/([a-z0-9-]+)$/i.exec(s.url)||[])[1]})).filter(s=>s.page).slice(0,4);
if(!list.length)fail('manifest.webmanifest has no shortcuts');
if(manifest.includes('android.app.shortcuts')){console.log('shortcuts already there');process.exit(0);}
// the <activity> that has the LAUNCHER intent filter
const block=(manifest.match(/<activity\b(?:(?!<\/activity>)[\s\S])*<\/activity>/g)||[]).find(b=>b.includes('android.intent.category.LAUNCHER'))||fail('no launcher activity');
const xml=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const str=s=>xml(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/"/g,'\\"');
const strings='<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'+list.map((s,i)=>`    <string name="iq_sc_${i}">${str(s.name)}</string>\n`).join('')+'</resources>\n';
const shortcuts='<?xml version="1.0" encoding="utf-8"?>\n<shortcuts xmlns:android="http://schemas.android.com/apk/res/android">\n'+list.map((s,i)=>
`  <shortcut android:shortcutId="iq_${s.page}" android:enabled="true" android:icon="@mipmap/ic_launcher" android:shortcutShortLabel="@string/iq_sc_${i}">
    <intent android:action="android.intent.action.VIEW" android:targetPackage="${appId}" android:targetClass="${pkg}.MainActivity" android:data="iqshortcut://open/${s.page}" />
  </shortcut>\n`).join('')+'</shortcuts>\n';
const meta='    <meta-data android:name="android.app.shortcuts" android:resource="@xml/iq_shortcuts" />\n        </activity>';
fs.mkdirSync(main+'/res/xml',{recursive:true});fs.mkdirSync(main+'/res/values',{recursive:true});
fs.writeFileSync(main+'/res/values/iq_shortcuts_strings.xml',strings);
fs.writeFileSync(main+'/res/xml/iq_shortcuts.xml',shortcuts);
fs.writeFileSync(mf,manifest.replace(block,()=>block.replace('</activity>',()=>meta)));
console.log('shortcuts added:',list.map(s=>s.name).join(', '),'for',appId);
