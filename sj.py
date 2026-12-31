from PIL import Image,ImageFilter
import numpy as np
from scipy import ndimage as N
im=Image.open('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/1c308954-image.webp').convert('RGB');a=np.asarray(im).astype(int);H,W=a.shape[:2];print(W,H)
mn=a.min(2);sat=a.max(2)-mn;yy=np.arange(H)[:,None]
w=(mn>236)&(sat<14)
sh=(yy>H*.84)&(mn>150)&(sat<75)&(a[:,:,2]>=a[:,:,0]) # 바닥 그림자
L,n=N.label(w|sh);e=set(np.r_[L[0],L[-1],L[:,0],L[:,-1]])-{0};out=np.isin(L,list(e))
# 의자 뒤판 구멍의 흰 곳
M,k=N.label((mn>225)&(sat<20)&~out);c=N.center_of_mass(M>0,M,range(1,k+1));s=N.sum(M>0,M,range(1,k+1))
for i,(cc,z) in enumerate(zip(c,s),1):
    if z>25 and .35*H<cc[0]<.40*H: out|=M==i
m=~out;M,k=N.label(m);s=N.sum(m,M,range(k+1));m=N.binary_opening(M==np.argmax(s),iterations=3);M,k=N.label(m);s=N.sum(m,M,range(k+1));m=M==np.argmax(s)
al=Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8));o=im.convert('RGBA');o.putalpha(al)
bb=Image.fromarray((np.asarray(al)>120).astype(np.uint8)*255).getbbox();o=o.crop(bb);print(bb)
o=o.resize((560,round(560*o.height/o.width)),Image.LANCZOS);o.save('st/demon/assets/statue-sejong-v1.webp',quality=90,method=6);print(o.size)
b=Image.new('RGB',o.size,(90,150,70));b.paste(o,(0,0),o);b.save('shots/sj.png')
