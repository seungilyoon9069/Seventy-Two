from PIL import Image,ImageFilter
import numpy as np
from scipy import ndimage as N
im=Image.open('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/cde4ecbd-image.webp').convert('RGB');a=np.asarray(im).astype(int)
mn=a.min(2);w=(mn>240)&(a.max(2)-mn<10)
L,n=N.label(w);out=np.zeros(w.shape,bool);H,Wd=w.shape
edge=set(np.r_[L[0],L[-1],L[:,0],L[:,-1]])-{0}
sz=N.sum(w,L,range(n+1));cy=N.center_of_mass(w,L,range(n+1))
for i in range(1,n+1):
    # 바깥 배경 + 동상(받침 위쪽 y<556) 사이에 갇힌 흰 곳
    if i in edge or (sz[i]>60 and cy[i][0]<556): out|=L==i
m=~out;M,k=N.label(m);s=N.sum(m,M,range(k+1));m=M==np.argmax(s)
al=Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8));o=im.convert('RGBA');o.putalpha(al)
bb=Image.fromarray((np.asarray(al)>120).astype(np.uint8)*255).getbbox();o=o.crop(bb);print(bb)
o=o.resize((560,round(560*o.height/o.width)),Image.LANCZOS);o.save('st/demon/assets/statue-yi-v1.webp',quality=90,method=6);print(o.size)
b=Image.new('RGB',o.size,(90,150,70));b.paste(o,(0,0),o);b.crop((100,0,440,420)).resize((680,840)).save('shots/yi.png')
