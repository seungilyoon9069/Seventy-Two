from PIL import Image,ImageDraw,ImageFilter
import numpy as np
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
im=Image.open(U+'9841da30-image.webp').convert('RGB');a=np.asarray(im).astype(int);H,W=a.shape[:2]
mx,mn=a.max(2),a.min(2)
bg=(mn>205)&((mx-mn)<38)   # 흰 바탕과 옅은 푸른 그림자
from collections import deque
seen=np.zeros((H,W),bool);dq=deque()
for x in range(W):
    for y in(0,H-1):
        if bg[y,x]:seen[y,x]=1;dq.append((y,x))
for y in range(H):
    for x in(0,W-1):
        if bg[y,x] and not seen[y,x]:seen[y,x]=1;dq.append((y,x))
while dq:
    y,x=dq.popleft()
    for v,u in((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
        if 0<=v<H and 0<=u<W and bg[v,u] and not seen[v,u]:seen[v,u]=1;dq.append((v,u))
al=Image.fromarray(((~seen)*255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
o=im.convert('RGBA');o.putalpha(al);bb=Image.fromarray(((np.asarray(al)>120)*255).astype('uint8')).getbbox();print(bb)
o=o.crop(bb);k=1000/o.width;o=o.resize((1000,round(o.height*k)),Image.LANCZOS);print(o.size);o.save('st/demon/assets/bld-casino-v1.webp',quality=90,method=6)
r=Image.open(U+'21cc824a-image.webp').convert('RGB');r.save('st/demon/assets/shop-casino-v1.webp',quality=88,method=6);print(r.size)
bgp=Image.new('RGB',o.size,(110,150,90));bgp.paste(o,(0,0),o);bgp.save('wk/o/cas-b.png')
# 좌표 눈금
g=r.resize((2000,1125));d=ImageDraw.Draw(g)
for x in range(0,2000,100):d.line([(x,0),(x,1125)],fill=(0,255,255),width=1);d.text((x+2,2),str(x),fill=(255,255,0))
for y in range(0,1125,100):d.line([(0,y),(2000,y)],fill=(0,255,255),width=1);d.text((2,y+2),str(y),fill=(255,255,0))
g.save('wk/o/cas-g.png')
