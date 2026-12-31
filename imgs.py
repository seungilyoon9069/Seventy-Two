from PIL import Image,ImageFilter
import numpy as np
from scipy import ndimage as N
A='st/demon/assets/'
def cut(n,o,W):
    a=np.array(Image.open(f'wk/{n}.png'));d=a.min(2);L,k=N.label(d>236);e=set(np.r_[L[0],L[-1],L[:,0],L[:,-1]])-{0}
    bg=np.isin(L,list(e));bg=N.binary_dilation(bg,iterations=1)&(d>150)|bg
    if n=='prout':
        w=d>214;w[:680]=0;w[800:]=0;bg|=N.binary_dilation(w)&(d>150)
    al=(~bg).astype('uint8')*255;L,k=N.label(al>0);s=N.sum(al>0,L,range(1,k+1));al[~np.isin(L,[i+1 for i,v in enumerate(s) if v>400])]=0
    im=Image.fromarray(np.dstack([a,np.array(Image.fromarray(al).filter(ImageFilter.GaussianBlur(.6)))]));im=im.crop(im.getchannel('A').point(lambda v:255*(v>40)).getbbox())
    im=im.resize((W,round(im.height*W/im.width)),Image.LANCZOS);im.save(A+o,quality=90,method=6);print(o,im.size);return im
p=cut('pout','bld-police-v2.webp',1100);q=cut('prout','bld-prison-v1.webp',1300)
def big(n,o,s,cr=None):
    im=Image.open(n).convert('RGB');im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6,70,2));im.save(A+o,quality=84,method=6)
    import os;print(o,im.size,os.path.getsize(A+o)//1024,'KB')

if __import__('sys').argv[1:]:
    big('wk/pin2.png','shop-police-v4.webp',1.6);big('wk/cell2.png','shop-cell-v2.webp',1.0);big('wk/prin2.png','prison-v4.webp',1.7)
o=Image.new('RGB',(1800,760),(110,150,90));p.thumbnail((880,740));q.thumbnail((880,740));o.paste(p,(5,5),p);o.paste(q,(900,5),q);o.save('shots/e.png')
