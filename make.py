import os,io,urllib.request
from PIL import Image,ImageFilter
from concurrent.futures import ThreadPoolExecutor as T
def go(l):
    k,key=l.split();d,i=k.split('/');os.makedirs('ex-gs/'+d,exist_ok=True)
    b=urllib.request.urlopen(urllib.request.Request(f'https://app-uploads.krea.ai/public/{key}-image.png',headers={'User-Agent':'Mozilla/5.0'}),timeout=60).read()
    im=Image.open(io.BytesIO(b)).convert('RGB');assert im.size==(1024,1024),(k,im.size)
    for p,s,q in(('',1024,87),('m',640,87),('t',240,86)):
        x=im if s==1024 else im.resize((s,s),Image.LANCZOS).filter(ImageFilter.UnsharpMask(.6,45,0))
        x.save(f'ex-gs/{d}/{p}{i}.webp',quality=q,method=6,use_sharp_yuv=True)
with T(8) as t:list(t.map(go,[l for l in open('urls.txt') if l.strip()]))
