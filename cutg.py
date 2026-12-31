import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
im=Image.open('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/89698b33-image.webp').convert('RGB');print(im.size)
a=np.asarray(im).astype(int);light=a.min(2)>=236
L,_=nd.label(np.pad(light,1,constant_values=True));bg=(L==L[0,0])[1:-1,1:-1]
# 나뭇잎 사이에 갇힌 흰 배경
l2,n=nd.label(light&~bg&(a.min(2)>=248));s=nd.sum(np.ones_like(l2),l2,range(1,n+1));print('갇힌 흰 조각',sorted(s)[-5:] if n else 0)
fg=~bg;lab,n=nd.label(fg);sz=nd.sum(fg,lab,range(1,n+1));fg=lab==1+int(np.argmax(sz))
al=Image.fromarray((nd.binary_erosion(fg)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7))
o=Image.fromarray(np.dstack([a.astype('uint8'),np.asarray(al)]));o=o.crop(o.getbbox());print(o.size)
w=880;o=o.resize((w,round(o.height*w/o.width)),Image.LANCZOS);o.save('st/demon/assets/bld-golden-v1.webp',quality=90,method=6)
import os;print(o.size,os.path.getsize('st/demon/assets/bld-golden-v1.webp')//1024,'KB')
