# 양대: 서 있는 그림 여덟 장(초록 바탕) → 한 장, 대화창 얼굴, 공격 네 가지
import glob,json,numpy as np
from PIL import Image
from jkey import key,D
from jbuild import cellof
def pack(L,W): # L: 방향마다 [(RGBA 배열, 가운데 x, 바닥 y, 배율, 위로)]
    A=[];T=[];x=y=rh=0
    for R in L:
        row=[]
        for t in R:
            if t is None:row.append(row[-1]);continue
            a,cx,b,S,up=t;ys,xx=np.where(a[...,3]>8);x0,x1,y0,y1=max(0,xx.min()-2),xx.max()+3,max(0,ys.min()-2),ys.max()+3
            im=Image.fromarray(a[y0:y1,x0:x1]).convert('RGBa');s=(round(im.width*S),round(im.height*S));p=np.array(im.resize(s,Image.LANCZOS).convert('RGBA'));p[p[...,3]<10]=0
            if x+s[0]>W:x=0;y+=rh+2;rh=0
            A.append((p,x,y));row.append([int(x),int(y),*s,float((x0-cx)*S),float((y0-b)*S-up)]);x+=s[0]+2;rh=max(rh,s[1])
        T.append(row)
    o=np.zeros((y+rh,W,4),np.uint8)
    for p,X,Y in A:o[Y:Y+p.shape[0],X:X+p.shape[1]]=p
    return o,T
rel=lambda T,w,h,b:[[[q[0],q[1],q[2],q[3],round(q[4]+w/2,1),round(q[5]+h-b,1)] for q in r] for r in T]
K={d:key('yangdae',d) for d in D};L=[]
hh=[np.where(K[d][...,3].max(1)>60)[0] for d in D];H=float(np.median([q.max()-q.min() for q in hh]));print('키',H)
for d in D:cx,b=cellof(K[d]);L.append([(K[d],cx,b,268/H,0)])
o,T=pack(L,1100);Image.fromarray(o).save('st/demon/assets/folk8-n-yang-v1.webp',quality=92,method=6,alpha_quality=95);S0=rel(T,140,290,9);print('서기',o.shape)
for v,d in(('','SOUTH'),('-back','NORTH'),('-backD9','NE'),('-frontD10','SE'),('-side','EAST')):
    k=K[d];cx,b=cellof(k);s=178/H;im=Image.fromarray(k).convert('RGBa').resize((round(k.shape[1]*s),round(k.shape[0]*s)),Image.LANCZOS).convert('RGBA');q=Image.new('RGBA',(2548,192))
    for i in range(13):c=Image.new('RGBA',(196,192));c.paste(im,(round(98-cx*s),round(188-b*s)));q.paste(c,(i*196,0))
    q.save(f'st/demon/assets/npc27-ic-2b{v}-sheet.png',optimize=True)
J='yd/art/yangdae/';FR=list(range(7,19))+list(range(25,31))+[37,38,39,40,41,0];L=[]
for d in D:
    f=sorted(glob.glob(J+d+'/*.png'));q=np.array(Image.open(f[0]).convert('RGBA'))[...,3]>60;b=np.where(q)[0].max();xs=np.where(q[b-59:b+1])[1];cx=(xs.min()+xs.max())/2
    L.append([None if k==0 else (np.array(Image.open(f[k-1]).convert('RGBA')),cx,b,268/400*.76,0) for k in FR])
o,T=pack(L,2000);Image.fromarray(o).save('st/demon/assets/folk8-n-yangatk-v1.webp',quality=88,method=6,alpha_quality=92);print('공격',o.shape)
json.dump({'s':S0,'a':rel(T,106,220,6.8)},open('dyang.json','w'),separators=(',',':'))
S=Image.new('RGB',(8*220,460),(150,120,160))
for i,d in enumerate(D):q=Image.fromarray(K[d]).resize((K[d].shape[1]*450//K[d].shape[0],450),Image.LANCZOS);S.paste(q,(i*220,5),q)
S.save('shots/yk.png')
