#!/usr/bin/env python3
"""Move the big inline scripts of index.html into code/<name>.js (usage: python3 splitcode.py [repo_dir]).
They stay in the same place and order as <script ... src="code/x.js?v=hash" data-code></script>, so the app runs exactly as before,
but the browser can keep each file and an update only downloads the files that changed.
merge.py puts them back inline; split.py runs this by itself. Data blocks (JSON) and packs are not touched."""
import re,sys,os,hashlib
MIN=20000                      # smaller scripts stay inside index.html
KEEP={'iq-updater'}            # the Windows build writes its build number into this one
TOKEN=re.compile(r'<!--.*?-->|<style\b[^>]*>.*?</style>|<script\b([^>]*)>(.*?)</script>',re.S)
def run(root):
    path=os.path.join(root,'index.html'); s=open(path,encoding='utf-8',newline='').read()
    out=os.path.join(root,'code'); os.makedirs(out,exist_ok=True)
    used=set(re.findall(r'src="code/([\w-]+)\.js',s)); made=[]; n=[0]
    def one(m):
        attrs,body=m.group(1),m.group(2)
        if attrs is None or 'src=' in attrs or len(body.encode('utf-8'))<MIN or '__IQ_' in body: return m.group(0)
        t=re.search(r'\btype="([^"]*)"',attrs)
        if t and t.group(1) not in ('','text/javascript'): return m.group(0)
        i=re.search(r'\bid="([\w-]+)"',attrs)
        if i and i.group(1) in KEEP: return m.group(0)
        name=i.group(1) if i else None
        while name is None or name in used:
            n[0]+=1; name=(i.group(1)+'-' if i else 'app-')+str(n[0])
        used.add(name)
        open(os.path.join(out,name+'.js'),'w',encoding='utf-8',newline='').write(body); made.append(name)
        return '<script%s src="code/%s.js?v=%s" data-code></script>'%(attrs,name,hashlib.sha1(body.encode('utf-8')).hexdigest()[:8])
    s=TOKEN.sub(one,s)
    # a code/ file edited by hand gets its new ?v= here, so browsers fetch the new copy
    s=re.sub(r'src="code/([\w-]+)\.js\?v=\w+" data-code>',lambda m:'src="code/%s.js?v=%s" data-code>'%(m.group(1),hashlib.sha1(open(os.path.join(out,m.group(1)+'.js'),'rb').read()).hexdigest()[:8]),s)
    open(path,'w',encoding='utf-8',newline='').write(s)
    for f in os.listdir(out):   # remove files that index.html no longer names
        if f.endswith('.js') and 'src="code/%s?v='%f not in s: os.remove(os.path.join(out,f))
    print('code/: %d files moved, index.html %.1f MiB'%(len(made),os.path.getsize(path)/1048576))
if __name__=='__main__': run(sys.argv[1] if len(sys.argv)>1 else '.')
