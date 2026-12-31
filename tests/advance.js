// node tests/advance.js  : checks the Advance app's JavaScript layer with stand-in plugins
const assert=require('assert'),fs=require('fs');
const log=[],events=[];let printed;
global.Event=class{constructor(t){this.type=t}};
global.dispatchEvent=e=>events.push(e.type);
global.window={Capacitor:{Plugins:{
  IqPrint:{print:()=>{log.push('print');return new Promise(r=>printed=r)}},
  IqSpeak:{speak:o=>{log.push('speak:'+o.text+':'+o.rate);return Promise.resolve()},stop:()=>{log.push('stop');return Promise.resolve()}}
}}};
eval(fs.readFileSync(__dirname+'/../native/advance/advance.js','utf8'));
window.print();window.print();
assert.deepStrictEqual(log,['print']);
printed();
const u=new window.SpeechSynthesisUtterance('candid');u.rate=.9;
u.onend=()=>{assert.deepStrictEqual(events,['beforeprint','afterprint']);console.log('ADVANCE JS PASSED')};
window.speechSynthesis.cancel();window.speechSynthesis.speak(u);
assert.deepStrictEqual(log.slice(1),['stop','speak:candid:0.9']);
