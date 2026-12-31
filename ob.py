from PIL import Image
import numpy as np
from scipy import ndimage as N
a=np.asarray(Image.open('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/204a5c27-image.webp').convert('RGB')).astype(float);H,W=a.shape[:2]
mn=a.min(2);sat=a.max(2)-mn;yy,xx=np.mgrid[0:H,0:W]
free=(mn>236)&(sat<14);free[:2]=free[-2:]=True;free[:,:1]=free[:,-1:]=True
L,n=N.label(free);sz=N.sum(free,L,range(n+1));ids=set(L[0])|set(L[-1]);ids.discard(0);bg=np.isin(L,list(ids))
# 막힌 흰 곳: 자전거·벤치만 비운다 (꽃과 태극기는 그대로)
box=(xx>585)&(xx<680)&(yy>780)&(yy<830)|(xx>885)&(xx<950)&(yy>800)&(yy<875)|(xx>20)&(xx<495)&(yy>880)&(yy<1140)|(xx>1350)&(yy>220)&(yy<545)|(xx>330)&(xx<350)&(yy>770)&(yy<900)
bg|=np.isin(L,[k for k in range(1,n+1) if sz[k]>14])&box
fg=~bg;D=N.binary_dilation(fg,iterations=4);L2,n2=N.label(D);s2=N.sum(fg,L2,range(1,n2+1));idx=np.argsort(-s2)[:8]+1;bx=N.find_objects(L2)
it=sorted([(bx[i-1],i) for i in idx],key=lambda q:((q[0][0].start+q[0][0].stop)//2>H/2,q[0][1].start))
nm='bed pot crate bench bike stop flag light'.split();HT=dict(bed=170,pot=150,crate=150,bench=150,bike=190,stop=330,flag=420,light=300)
sh=Image.new('RGB',(1900,480),(120,120,116));x=8
for k,((sy,sx),i) in enumerate(it):
    M=(L2==i)&fg;er=N.binary_erosion(M);edge=M&~er&(mn>200)&(sat<30);M&=~edge if nm[k]!='flag' else True
    al=M*255.;r=np.dstack([a,al]);ys,xs=np.where(M);r=r[ys.min():ys.max()+1,xs.min():xs.max()+1].copy()
    r[...,:3]*=1;pm=r.copy();pm[...,:3]*=r[...,3:]/255
    h=HT[nm[k]];w=round(r.shape[1]*h/r.shape[0]);A=Image.fromarray(r.astype('uint8'),'RGBA').resize((w,h),Image.LANCZOS)
    A.save(f'gt/ob-{nm[k]}.png');A.save(f'gt/ob-{nm[k]}.webp',quality=90);sh.paste(A,(x,470-h),A);x+=w+14;print(nm[k],A.size)
sh.save('shots/ob.png')
