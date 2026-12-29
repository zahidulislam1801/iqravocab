#!/usr/bin/env python3
"""index.html + data/pack*.js -> index.full.html  (usage: python3 merge.py [repo_dir] [out.html])"""
import re,sys,os,json,glob
root=sys.argv[1] if len(sys.argv)>1 else '.'; out=sys.argv[2] if len(sys.argv)>2 else 'index.full.html'
s=open(os.path.join(root,'index.html'),encoding='utf-8',newline='').read(); data={}
# code/*.js (see splitcode.py) goes back inline first
s=re.sub(r'<script([^>]*?) src="code/([\w-]+)\.js\?v=\w+" data-code></script>',lambda m:'<script%s>%s</script>'%(m.group(1),open(os.path.join(root,'code',m.group(2)+'.js'),encoding='utf-8',newline='').read()),s)
for f in glob.glob(os.path.join(root,'data','pack*.js')):
    for line in open(f,encoding='utf-8',newline='').read().split('\n'):
        m=re.match(r'\(function\(\)\{.*?s\.id=("[\w-]+");s\.textContent=(".*");document\.head',line)
        if m: data[json.loads(m.group(1))]=json.loads(m.group(2))
for f in glob.glob(os.path.join(root,'data','d','*.json')):
    data[os.path.basename(f)[:-5]]=open(f,encoding='utf-8',newline='').read()
s=re.sub(r'<script>\(window\.IQD\|\|function\(\)\{\}\)\("([\w-]+)","[^"]*"\);</script>',lambda m:'<script type="application/json" id="%s">%s</script>'%(m.group(1),data[m.group(1)]),s)
s=re.sub(r'<script src="data/pack\d\.js(?:\?v=\w+)?"></script>(?=<!--iqra:)','',s)
s=re.sub(r'<!--iqra:([\w-]+)-->',lambda m:'<script type="application/json" id="%s">%s</script>'%(m.group(1),data[m.group(1)]),s)
open(out,'w',encoding='utf-8',newline='').write(s); print('OK',out,len(data),'blocks')
