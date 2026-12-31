import numpy as np,json
from PIL import Image,ImageFilter
from scipy import ndimage as nd
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
names={'a8668249':[['cafe','market','gogi','office'],['snack','pharm','book','chick'],['cloth','burger','conv','flower']],
'd6bafabd':[['soup','theater','bank','hosp'],['hotel',None,'semi','one'],['two','three','jamsil',None]]}
import os;os.makedirs('bcut',exist_ok=True)
for f,g in names.items():
    a=np.asarray(Image.open(U+f+'-image.jpg').convert('RGB')).astype(int)
    fg0=(a.min(2)<232)
    big=nd.binary_dilation(fg0,iterations=5)
    lab,n=nd.label(big);ob=nd.find_objects(lab)
    sz=nd.sum(fg0,lab,range(1,n+1))
    for i,s in enumerate(ob):
        if sz[i]<9000:
            if sz[i]>60:print('작은조각',f,s,sz[i])
            continue
        cy=(s[0].start+s[0].stop)/2;cx=(s[1].start+s[1].stop)/2
        r,c=min(2,int(cy//500)),min(3,int(cx//500));nm=g[r][c]
        print(f,r,c,nm,s[1].stop-s[1].start,s[0].stop-s[0].start)
        if not nm:continue
        y0,y1,x0,x1=s[0].start,s[0].stop,s[1].start,s[1].stop
        sub=a[y0:y1,x0:x1];mine=lab[y0:y1,x0:x1]==i+1
        light=(sub.min(2)>=238)|~mine
        L,m=nd.label(np.pad(light,1,constant_values=True));bg=(L==L[0,0])[1:-1,1:-1]
        al=nd.binary_erosion(~bg,iterations=1,border_value=0)
        al=nd.binary_opening(al,iterations=1)|(al&nd.binary_erosion(~bg,iterations=2))
        al=np.asarray(Image.fromarray((al*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.6)))
        im=Image.fromarray(np.dstack([sub.astype('uint8'),al]))
        im=im.crop(im.getbbox());im.save(f'bcut/{nm}.png')
fs=sorted(os.listdir('bcut'));S=Image.new('RGB',(6*340,4*340),(150,60,170))
for i,f in enumerate(fs):
    m=Image.open('bcut/'+f);print(f,m.size);m.thumbnail((330,330));S.paste(m,(i%6*340+5,i//6*340+5),m)
S.save('shots/cut.png')
