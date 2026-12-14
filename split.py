#!/usr/bin/env python3
"""index.full.html -> index.html + data/pack1..3.js  (usage: python3 split.py [full.html] [outdir])"""
import re,sys,os,json,hashlib
src=sys.argv[1] if len(sys.argv)>1 else 'index.full.html'; out=sys.argv[2] if len(sys.argv)>2 else '.'
s=open(src,encoding='utf-8',newline='').read()
PAT=re.compile(r'<script type="application/json" id="([\w-]+)">(.*?)</script>',re.S)
big=[m for m in PAT.finditer(s) if len(m.group(2))>150000]
# keep every block in the pack it is already in, so one edit changes only one pack
old={}
for k in (1,2,3):
    f=os.path.join(out,'data','pack%d.js'%k)
    if os.path.exists(f):
        for i in re.findall(r'^\(function\(\)\{.*?s\.id="([\w-]+)"',open(f,encoding='utf-8').read(),re.M): old[i]=k
packs=[[],[],[]]; size=[0,0,0]
for m in big:
    k=old.get(m.group(1),0)-1
    if k<0: k=size.index(min(size))
    packs[k].append(m); size[k]+=len(m.group(2).encode())
packs=[p for p in packs if p]
os.makedirs(os.path.join(out,'data'),exist_ok=True); edits=[]
for k,p in enumerate(packs,1):
    js=''.join('(function(){var s=document.createElement("script");s.type="application/json";s.id=%s;s.textContent=%s;document.head.appendChild(s)})();\n'%(json.dumps(m.group(1)),json.dumps(m.group(2),ensure_ascii=False)) for m in p)
    open(os.path.join(out,'data','pack%d.js'%k),'w',encoding='utf-8',newline='').write(js)
    for i,m in enumerate(p): edits.append((m.start(),m.end(),('<script src="data/pack%d.js?v=%s"></script>'%(k,hashlib.md5(js.encode()).hexdigest()[:8]) if i==0 else '')+'<!--iqra:%s-->'%m.group(1)))
for a,b,r in sorted(edits,reverse=True): s=s[:a]+r+s[b:]
open(os.path.join(out,'index.html'),'w',encoding='utf-8',newline='').write(s)
for f in ['index.html']+['data/pack%d.js'%k for k in range(1,len(packs)+1)]: print(f,round(os.path.getsize(os.path.join(out,f))/1048576,1),'MiB')
