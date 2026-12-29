#!/usr/bin/env python3
"""index.full.html -> index.html + data/pack1..4.js  (usage: python3 split.py [full.html] [outdir])
pack1-3 are loaded straight away (the app needs them to start); pack4 holds the late data (dictionary, Vocabulary-Builder chapters)
and is fetched by the page itself after it has finished loading (see the iq-lazy script in index.html). Each pack gets ?v=<hash> so a changed
file is downloaded again and an unchanged one stays in the cache."""
import re,sys,os,json,hashlib
src=sys.argv[1] if len(sys.argv)>1 else 'index.full.html'; out=sys.argv[2] if len(sys.argv)>2 else '.'
LAZY=['iq-dict-data','sf-ch-data','sf-d-data']          # ids that go to pack4.js (late data)
s=open(src,encoding='utf-8',newline='').read()
PAT=re.compile(r'<script type="application/json" id="([\w-]+)">(.*?)</script>',re.S)
# not needed by the first screen: each goes to data/d/<id>.json and is read only when a screen asks for it (see iq-ondemand in index.html)
ONDEMAND="pvw-data ws2ctx mgctx ws1ctx misc-data qb-exam-index iq-key-data iq-wp-data iq-wp2-data wbp-data bssdata bwsdata gre333ctx".split()
os.makedirs(os.path.join(out,'data','d'),exist_ok=True)
def ondemand(m):
    i,t=m.group(1),m.group(2)
    if i not in ONDEMAND: return m.group(0)
    open(os.path.join(out,'data','d',i+'.json'),'w',encoding='utf-8',newline='').write(t)
    return '<script>(window.IQD||function(){})(%s,%s);</script>'%(json.dumps(i),json.dumps('data/d/%s.json?v=%s'%(i,hashlib.sha1(t.encode('utf-8')).hexdigest()[:8])))
s=PAT.sub(ondemand,s)
allbig=[m for m in PAT.finditer(s) if len(m.group(2))>150000]
lazy=sorted([m for m in allbig if m.group(1) in LAZY],key=lambda m:LAZY.index(m.group(1)))
big=[m for m in allbig if m.group(1) not in LAZY]
total=sum(len(m.group(2).encode()) for m in big); packs=[[]]; n=0
for m in big:
    z=len(m.group(2).encode())
    if n+z>total/3*1.05 and packs[-1] and len(packs)<3: packs.append([]); n=0
    packs[-1].append(m); n+=z
os.makedirs(os.path.join(out,'data'),exist_ok=True); edits=[]; ver={}
def pack_js(p): return ''.join('(function(){var s=document.createElement("script");s.type="application/json";s.id=%s;s.textContent=%s;document.head.appendChild(s)})();\n'%(json.dumps(m.group(1)),json.dumps(m.group(2),ensure_ascii=False)) for m in p)
def write(k,p):
    js=pack_js(p); f=os.path.join(out,'data','pack%d.js'%k)
    open(f,'w',encoding='utf-8',newline='').write(js); ver[k]=hashlib.sha1(js.encode('utf-8')).hexdigest()[:8]
for k,p in enumerate(packs,1): write(k,p)
if lazy: write(4,lazy)
for k,p in enumerate(packs,1):
    for i,m in enumerate(p): edits.append((m.start(),m.end(),('<script src="data/pack%d.js?v=%s"></script>'%(k,ver[k]) if i==0 else '')+'<!--iqra:%s-->'%m.group(1)))
for m in lazy: edits.append((m.start(),m.end(),'<!--iqra:%s-->'%m.group(1)))
for a,b,r in sorted(edits,reverse=True): s=s[:a]+r+s[b:]
if lazy: s=re.sub(r"P='data/pack4\.js(\?v=\w*)?'","P='data/pack4.js?v=%s'"%ver[4],s,1)
open(os.path.join(out,'index.html'),'w',encoding='utf-8',newline='').write(s)
for f in ['index.html']+['data/pack%d.js'%k for k in range(1,len(packs)+(2 if lazy else 1))]: print(f,round(os.path.getsize(os.path.join(out,f))/1048576,1),'MiB')
import splitcode; splitcode.run(out)   # big scripts -> code/*.js
