import numpy as np
from PIL import Image
from scipy import ndimage as N
a=np.asarray(Image.open('/tmp/claude-0/-home-user/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/images/14.webp').convert('RGB')).astype(float)
def cut(x0,y0,x1,y1,floor):
    c=a[y0:y1,x0:x1].copy();BG=np.median(c[:6].reshape(-1,3),0);g=c[...,1]-np.maximum(c[...,0],c[...,2]);full=BG[1]-max(BG[0],BG[2])
    key=g>full*.62;yy=np.arange(y1-y0)[:,None]>(floor-y0);key|=yy&(g>7) # 발밑 그림자
    L,n=N.label(key);z=N.sum(key,L,range(n+1));ok=np.zeros(n+1,bool);e=np.unique(np.r_[L[0],L[-1],L[:,0],L[:,-1]]);ok[e]=1;ok[z>25]=1;ok[0]=0;bg=ok[L]
    near=N.distance_transform_edt(~bg)<3.5;al=np.where(bg,0,np.where(near,1-np.clip(g-3,0,full)/full,1.))
    k=near&~bg;e=al[...,None];c[k]=np.clip((c[k]-(1-e[k])*BG)/np.maximum(e[k],.15),0,255);t=c[...,1]-np.maximum(c[...,0],c[...,2]);s=(t>0)&(k|yy);c[...,1][s]-=t[s]
    M=al>.3;L,n=N.label(M);z=N.sum(M,L,range(1,n+1));M=N.binary_dilation(L==1+z.argmax(),iterations=2);al=al*M
    ys,xs=np.where(al>.2);o=Image.fromarray(np.dstack([c,al*255]).clip(0,255).astype('uint8'));return o.crop((xs.min()-1,ys.min()-1,xs.max()+2,ys.max()+2))
f=cut(60,900,290,1408,1355);s=cut(312,905,528,1408,1355);b=cut(545,905,760,1408,1355);q=cut(314,55,664,930,850)
print(f.size,s.size,b.size,q.size)
F=lambda i:i.transpose(0)
R=[f,q,s,F(b),b,b,F(s),F(q)] # 앞 앞왼 왼 뒤왼 뒤 뒤오 오 앞오
W,H,T=112,200,182;st=Image.new('RGBA',(W,H*8));big=Image.new('RGB',(1700,1020),(200,190,170))
for r,v in enumerate(R):
    k=T/v.height;w=v.resize((round(v.width*k),T),1);print(r,w.size);A=np.asarray(w)[...,3]>90;xs=np.where(A[int(T*.62):].any(0))[0]
    x=round(W/2-(xs[0]+xs[-1])/2);st.paste(w,(max(0,min(W-w.width,x)),r*H+H-6-T),w);y=v.resize((v.width*480//v.height,480),1);big.paste(y,(10+r*210,20),y)
r2=Image.open('wk/s/robber2.webp').convert('RGBA');rb=Image.open('wk/s/robber.webp').convert('RGBA')
for r in range(8):
    for j,S in enumerate((st,r2)):
        c=S.crop((0,r*H,W,r*H+H)).resize((130,232),1);big.paste(c,(30+r*210+0,520+j*240),c)
st.save('wk/s/killer.webp',quality=92,method=6);big.save('shots/kl.png')
