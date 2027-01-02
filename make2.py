import os,io,urllib.request,time
from PIL import Image,ImageFilter
from concurrent.futures import ThreadPoolExecutor as T
def go(l):
    k,key=l.split();d,i=k.split('/');os.makedirs('ex-gs/'+d,exist_ok=True)
    for a in range(4):
        try:b=urllib.request.urlopen(urllib.request.Request(f'https://app-uploads.krea.ai/public/{key}.png',headers={'User-Agent':'Mozilla/5.0'}),timeout=60).read();break
        except Exception:
            if a==3:raise
            time.sleep(2)
    im=Image.open(io.BytesIO(b)).convert('RGB');w,h=im.size
    if w>h:
        # wide picture: keep a square around the body
        x=max(0,min(w-h,int(w*.485-h/2)));im=im.crop((x,0,x+h,h))
    assert im.size[0]==im.size[1],(k,w,h)
    for p,s,q in(('',1024,87),('m',640,87),('t',240,86)):
        x=im.resize((s,s),Image.LANCZOS).filter(ImageFilter.UnsharpMask(.6,40,0))
        x.save(f'ex-gs/{d}/{p}{i}.webp',quality=q,method=6,use_sharp_yuv=True)
with T(8) as t:list(t.map(go,[l for l in open('urls2.txt') if l.strip()]))
