import sys,numpy as np
from PIL import Image
a=np.array(Image.open('/root/.claude/projects/-home-user/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/tool-results/image-d5c6b35e7b04f98491221e5c4d2970f71b3725c00f93eb1f3ecf90db9d10ac72.webp').convert('RGB')).astype(np.float32);H,W=a.shape[:2];print(W,H)
bg=np.median(a[1200:1600,850:1050].reshape(-1,3),0)
gr=a[...,1]-np.maximum(a[...,0],a[...,2]);a[gr>62]=bg;lw=gr>22;lw[:1780]=0;a[lw]=bg;fg=gr<=40
U0,U1,C=1215,1300,int(sys.argv[1])
sep=lambda y:np.interp(y,[1100,1215,1590],[522,531,585])
def edge(y,s):
    x=np.arange(W);m=fg[y]&((x<sep(y))&(x>372) if s==0 else x>=sep(y));q=np.where(m)[0];return q.min(),q.max()+1
sm=lambda E:np.convolve(np.pad(E,6,'edge'),np.ones(13)/13,'valid')
o=a.copy();o[U0:]=bg;arm=np.zeros((H,W),bool);arm[:1345,:366]=1
X=np.arange(W,dtype=np.float32)
def row(y,l,r,L,R): # 원본 한 줄의 [l,r]을 [L,R]에 맞춘다
    s=np.interp(X,[L-60,L,R,R+60],[l-60,l,r,r+60]);return np.stack([np.interp(s,X,a[int(y),:,c]) for c in range(3)],1)
for s in(0,1):
    ys=np.arange(U0,U1+1);up=np.array([edge(y,s) for y in ys],float);lo=np.array([edge(y+C,s) for y in ys],float);up=np.stack([sm(up[:,0]),sm(up[:,1])],1);lo=np.stack([sm(lo[:,0]),sm(lo[:,1])],1)
    cu=up.mean(1);k=np.polyfit(ys,cu,1);dx=np.polyval(k,U1)-lo[-1].mean();dx=round(float(dx));lo2=lo+dx;print('다리',s,'옆으로',dx)
    for i,y in enumerate(ys):
        t=i/(len(ys)-1);t=t*t*(3-2*t);E=up[i]*(1-t)+lo2[i]*t;v=np.clip((i/(len(ys)-1)-.38)/.24,0,1)
        r=row(y,*up[i],*E)*(1-v)+row(y+C,*lo[i],*E)*v
        z=(X>=E[0]-5)&(X<=E[1]+5);o[y,z]=r[z]
    for y in range(U1+1,H-C):
        q=a[y+C];x=np.arange(W);m=(x<sep(y+C)) if s==0 else (x>=sep(y+C));m&=(np.abs(q-bg).sum(1)>6);X2=x[m]+dx;ok=(X2>=0)&(X2<W);o[y,X2[ok]]=q[m][ok]
o[arm]=a[arm];o=o.clip(0,255).astype(np.uint8);b=np.where((np.abs(o.astype(int)-bg).sum(2)>90).sum(1)>8)[0];b0,b1=b[0],b[-1];print('머리',(550-b0)/(b1-b0),'다리',(b1-930)/(b1-b0),'키',b1-b0)
pad=np.zeros_like(o);pad[:]=bg.astype(np.uint8);sh=(H-(b1-b0))//2-b0;src=o[:H-sh] if sh>0 else o;pad[sh:sh+len(src)]=src if sh>0 else o
Image.fromarray(pad).save('shots/'+sys.argv[2]+'.png')
S=np.zeros((H,W*2,3),np.uint8);S[:,:W]=a.clip(0,255);S[:,W:]=pad;Image.fromarray(S).save('shots/cmp-'+sys.argv[2]+'.png')
