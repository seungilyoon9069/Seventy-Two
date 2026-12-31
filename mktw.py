import numpy as np
from PIL import Image
from scipy import ndimage as N
a=np.asarray(Image.open('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/3b6e3c1f-image.webp').convert('RGB')).astype(float)
R,G,B=a[...,0],a[...,1],a[...,2]
g=np.minimum(G-R,G-0.75*B) # 배경은 초록, 그림은 갈색·보라·살색
fg=G-np.maximum(R,B)<28
fg=N.binary_opening(fg,iterations=1)
L,n=N.label(fg,np.ones((3,3)));z=N.sum(fg,L,range(1,n+1));big=[i+1 for i in np.argsort(-z)[:16]]
o=N.find_objects(L)
for i in big:print(i,int(z[i-1]),o[i-1][1].start,o[i-1][1].stop,o[i-1][0].start,o[i-1][0].stop)
print(np.median(a[:20].reshape(-1,3),0))
import sys
def cut(ids,x0,x1,y0,y1,drop=()):
    m=np.isin(L,ids);m[:,:x0]=0;m[:,x1:]=0
    # 구멍(팔 사이 초록)은 그대로 비운다. 가장자리는 부드럽게
    c=a[y0:y1,x0:x1].copy();M=m[y0:y1,x0:x1]
    BG=np.array([2.,198,137]);ex=np.maximum(0,c[...,1]-np.maximum(c[...,0],c[...,2]));full=61.
    near=N.distance_transform_edt(M)<=3
    al=np.where(M,1.,0.);al=np.where(M&near,1-np.clip(ex/full,0,.85),al)
    k=M&near;e=al[...,None];c[k]=np.clip((c[k]-(1-e[k])*BG)/np.maximum(e[k],.2),0,255)
    t=c[...,1]-np.maximum(c[...,0],c[...,2]);s=t>0;c[...,1][s]-=t[s]
    q=(c[...,1]>c[...,0]+6)&(c.max(-1)<200);c[...,1][q]=c[...,0][q]+4;c[...,2][q]=np.minimum(c[...,2][q],c[...,0][q]+26) # 청록 기운
    im=Image.fromarray(np.dstack([c,al*255]).clip(0,255).astype('uint8'));return im
def fig(ids,x0,x1,y0,y1):
    im=cut(ids,x0,x1,y0-2,y1+2);A=np.asarray(im)[...,3]>120;ys,xs=np.where(A);return im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
men=[fig([i],x0-2,x1+2,144,843) for i,x0,x1 in((10,47,287),(11,302,541),(9,568,800),(12,823,1058),(8,1080,1306),(13,1329,1564))]
m=L==64;col=m[885:1562,1040:1085].sum(0);print(col.tolist())
sp=1040+int(np.argmin(col));print('split',sp)
wom=[fig([66],4,278,891,1562),fig([65],268,561,890,1566),fig([67],554,821,892,1564),fig([64],819,sp,885,1562),fig([64],sp,1304,885,1562),fig([68],1304,1590,896,1562)]
W,H,T,Bs=264,300,273,9
def sheet(P,nm):
    f,fl,l,bk,r,fr=P;R=[f,fl,l,bk,bk,bk,r,fr];S=Image.new('RGBA',(W,H*8))
    hh=[p.height for p in P]
    for i,v in enumerate(R):
        k=T/v.height;w=v.resize((round(v.width*k),T),Image.LANCZOS);A=np.asarray(w)[...,3]>90;xs=np.where(A[int(T*.8):].any(0))[0];x=round(W/2-(xs[0]+xs[-1])/2)
        if x<0 or x+w.width>W:print(nm,i,'넘침',x,w.width)
        S.paste(w,(max(0,min(W-w.width,x)),i*H+H-Bs-T),w)
    S.save(f'st/demon/assets/folk8-n-{nm}-v1.webp',quality=92,method=6);return S
A=sheet(men,'twin1');Z=sheet(wom,'twin2')
b=Image.new('RGB',(W*8//1,640),(150,140,120))
for i in range(8):
    for j,s in enumerate((A,Z)):c=s.crop((0,i*H,W,i*H+H));b.paste(c,(i*W,j*315+5),c)
b.save('shots/tw.png')
