import re,sys
src=lambda f:open(f,encoding='utf-8').read()
def defs(s):return set(re.findall(r'^(?:async )?function (\w+)\(',s,re.M)),set(re.findall(r'^(?:const|let) (\w+)=',s,re.M))
def strip(text,fn,cs):
    c=text.split('\n');out=[];i=0
    while i<len(c):
        L=c[i];m=re.match(r'^(?:async )?function (\w+)\(',L);mc=re.match(r'^(?:const|let) (\w+)=',L)
        if m and m.group(1) in fn:
            if L.count('{')-L.count('}')==0: i+=1;continue
            i+=1
            while i<len(c) and not c[i].startswith('}') and not re.match(r'^(function |async function |const |let |/\*|setInterval|window\.)',c[i]): i+=1
            if i<len(c) and c[i].startswith('}'): i+=1
            continue
        if mc and mc.group(1) in cs:
            names=re.findall(r'(?:^(?:const|let) |,\s*)([A-Za-z_]\w*)\s*=',L.split(';')[0])
            lost=[n for n in names if n not in cs]
            if lost: sys.exit('BUILD ERROR: overriding %s also deletes %s declared on the same line. Rename one of them.'%(mc.group(1),', '.join(lost)))
            i+=1; continue
        out.append(L); i+=1
    return '\n'.join(out)
import os
mods=['app.js']+[m for m in ['x.js','r.js','d.js','t.js','w.js','e.js','xdb.js','l.js','p3data.js','p3ui.js','gs.js','h.js'] if os.path.exists(m)]
texts=[src(m) for m in mods];res=[]
for i,t in enumerate(texts):
    fn=set();cs=set()
    for later in texts[i+1:]:a,b=defs(later);fn|=a;cs|=b
    res.append(strip(t,fn,cs))
html=src('a.html')+src('b.js')+'\n'+src('m.js')+src('f.js')+'\n'.join(res)+'\n'+src('boot.js')+'\n</script></body></html>'
open('forge_v3.html','w',encoding='utf-8').write(html);print('size',len(html.encode()))
