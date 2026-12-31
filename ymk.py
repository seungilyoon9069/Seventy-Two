import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as N
I=Image.open('wk/ym.webp').convert('RGB');print(I.size)
I=I.resize((1500,1500),Image.LANCZOS) if I.size[0]!=1500 else I
a=np.asarray(I).astype(int)
h=np.asarray(I.convert('HSV')).astype(int)
# 침엽수: 청록이고 어둡다
t=(h[...,0]>96)&(h[...,0]<150)&(h[...,1]>90)&(h[...,2]<190)
f=N.uniform_filter(t.astype(float),13)
m=f>.42
m=N.binary_opening(m,iterations=5);L,n=N.label(m);sz=N.sum(m,L,range(1,n+1));m=np.isin(L,[i+1 for i,s in enumerate(sz) if s>600])
np.save('wk/ymt.npy',m)
o=a.copy();o[m]=o[m]//2+np.array([120,0,0]);Image.fromarray(o.astype('uint8')).save('shots/ymm.png')
import json
rng=np.random.default_rng(3)
a=np.asarray(I).copy();P=140
def ragged(shape,cx,r,amp=9):
    pass
# 아래쪽 큰길로 뚫린 곳은 숲으로 막는다 (산길로 들어오게)
src=a.copy();sm=N.binary_dilation(m,iterations=3)
for dx,dy in((310,238),(500,262),(690,244)):
    ys,xs=np.mgrid[1130:1262,215:432];k=sm[ys,xs];Y=ys+dy;X=xs+dx;ok=k&(Y<1500)&(X<1100)
    a[Y[ok],X[ok]]=src[ys[ok],xs[ok]];m[Y[ok],X[ok]]=True
# 왼쪽으로 숲을 거울처럼 늘린다
a=np.concatenate([a[:,1:P+1][:,::-1],a],1);m=np.concatenate([m[:,1:P+1][:,::-1],m],1)
H,Wd=m.shape
from math import hypot
PTS=[(-150,994),(-60,994),(40,1008),(140,1075),(280,1140),(430,1112),(570,1050),(700,985),(800,985),(880,1050),(935,1125),(995,1195),(1090,1225),(1200,1300),(1312,1318)]
pts=[]
for i in range(len(PTS)-1):
    p0,p1,p2,p3=PTS[max(0,i-1)],PTS[i],PTS[i+1],PTS[min(len(PTS)-1,i+2)]
    for t in np.linspace(0,1,14,endpoint=False):
        f=lambda j:.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t*t+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t**3)
        pts.append((f(0)+P,f(1)))
pts.append((PTS[-1][0]+P,PTS[-1][1]))
g=np.ones((H,Wd),bool)
yy,xx=np.mgrid[0:H,0:Wd]
D=np.full((H,Wd),999.)
for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
    dx,dy=x1-x0,y1-y0;L=dx*dx+dy*dy or 1
    X0,X1=int(max(0,min(x0,x1)-90)),int(min(Wd,max(x0,x1)+90));Y0,Y1=int(max(0,min(y0,y1)-90)),int(min(H,max(y0,y1)+90))
    if X1<=X0:continue
    sx,sy=xx[Y0:Y1,X0:X1],yy[Y0:Y1,X0:X1];t=np.clip(((sx-x0)*dx+(sy-y0)*dy)/L,0,1)
    D[Y0:Y1,X0:X1]=np.minimum(D[Y0:Y1,X0:X1],np.hypot(sx-x0-dx*t,sy-y0-dy*t))
def noise(s,seed):
    n=N.gaussian_filter(np.random.default_rng(seed).standard_normal((H,Wd)),s);return n/n.std()
nz=noise(5,1)*4+noise(1.2,2)*1.6
# 길 옆 숲은 풀밭으로 틔운다: 그림 안 풀밭 조각을 이어 깐다
gy,gx=1190-14,1200+P;G=a[1150:1270,1170+P:1430+P]
grass=np.tile(G,(H//120+1,Wd//260+1,1))[:H,:Wd]
op=(D+nz<38)&N.binary_dilation(m,iterations=9)
op=N.binary_opening(op,iterations=2)
edge=N.binary_dilation(op,iterations=3)&~op
a[op]=grass[op];m[N.binary_dilation(op,iterations=4)]=False
# 흙길: 바깥은 어두운 테, 안은 모래색 + 바퀴 자국
base=np.array([206,166,106.]);t1=noise(2.2,5);t2=noise(.8,6);d=D+nz*.75
road=d<23;rim=(d<27)&~road
a[rim]=(a[rim]*.45+np.array([112,78,44])*.55).astype(int)
c=base+t1[...,None]*np.array([9,8,6])+np.round(t2)[...,None]*np.array([7,6,5])
rut=(np.abs(D-10)<3.2)&(nz>-4);c[rut]-=np.array([24,22,17])
sp=(t2>2.1)[...,None];c=np.where(sp,np.array([150,122,86]),c)
c=np.round(c/6)*6
# 저택 앞마당
a[road]=np.clip(c[road],0,255).astype(int)
m[(D<34)]=False
a=a[488:];im=Image.fromarray(np.clip(a,0,255).astype('uint8'));im.save('st/demon/assets/mount-ym-v1.webp',quality=84,method=6);im.save('shots/ymf.png')
# 부딪히는 숲: 칸으로 나누고 네모로 묶는다
S=12;gh,gw=H//S,(Wd)//S;c=m[:gh*S,:gw*S].reshape(gh,S,gw,S).mean((1,3))>.5
R=[];u=c.copy()
for j in range(gh):
    for i in range(gw):
        if not u[j,i]:continue
        w=1
        while i+w<gw and u[j,i+w]:w+=1
        h=1
        while j+h<gh and u[j+h,i:i+w].all():h+=1
        u[j:j+h,i:i+w]=False
        if j+h>41:R.append([i,j,w,h])
# 저택 자리
print(len(R),im.size);json.dump(dict(R=R,S=S,T=[[round(x*2.112),round(y*2.112)] for x,y in pts[::4]+pts[-1:]]),open('wk/ymr.json','w'),separators=(',',':'))
import os;print(os.path.getsize('st/demon/assets/mount-ym-v1.webp'))
