import base64,io,json,glob,os,re
from PIL import Image
S='/home/claude/work/site/assets/ex-gs/';b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
def full(p):
    o=io.BytesIO();Image.open(p).convert('RGB').resize((800,800),Image.LANCZOS).save(o,'webp',quality=84,method=6);return base64.b64encode(o.getvalue()).decode()
P={}
for d in sorted(os.listdir(S)):
    P[d]=[b(S+d+'/t0.webp'),b(S+d+'/m0.webp'),full(S+d+'/0.webp')]+([full(S+d+'/1.webp')] if os.path.exists(S+d+'/1.webp') else [])
h=open('/home/claude/work/site/index.html',encoding='utf-8').read()
i=h.index('<script>\n',h.index('</style>')) if '<script>\n' in h else h.index('<script>')
h=h[:i]+'<script>const GS_PACK='+json.dumps(P,separators=(',',':'))+';for(const k in GS_PACK)GS_PACK[k]=GS_PACK[k].map(x=>"data:image/webp;base64,"+x);</script>\n'+h[i:]
a=h.index("const b='assets/ex-gs/'");z=h.index('}}',a)+2
h=h[:a]+"const p=GS_PACK[GS_IMG[n]];return{t:[p[0]],m:[p[1]],f:p.slice(2)}}"+h[h.index('\n',a):]
h=h.replace("function artTiers(s){","function artTiers(s){if(s.slice(0,5)==='data:'){for(const k in GS_PACK){const p=GS_PACK[k];if(p[0]===s)return[p[1],p[2]];if(p[1]===s)return[p[2]]}return[]}",1)
os.makedirs('/home/claude/work/prev',exist_ok=True)
for n in('app','index'):open(f'/home/claude/work/prev/{n}.html','w',encoding='utf-8').write(h)
print(len(h)/1e6)
