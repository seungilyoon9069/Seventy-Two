import numpy as np
from PIL import Image
from scipy import ndimage as N
a=np.asarray(Image.open('/tmp/claude-0/-home-user/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/images/13.webp').convert('RGB')).astype(float)
BG=np.median(a[:60].reshape(-1,3),0);print(a.shape,BG)
for X,Y in [(45,144),(374,144),(701,144),(998,144),(46,1042),(373,1042),(685,1042),(981,1042)]:
    yy,xx=np.ogrid[:1920,:1280];a[(xx-X)**2+(yy-Y)**2<21.5**2]=BG
g=a[...,1]-np.maximum(a[...,0],a[...,2]);full=g[:60].mean()
key=(np.abs(a-BG).max(2)<38);L,n=N.label(key);z=N.sum(key,L,range(n+1));edge=np.unique(np.r_[L[0],L[-1],L[:,0],L[:,-1]])
ok=np.zeros(n+1,bool);ok[edge]=1;ok[z>140]=1;ok[0]=0;bg=ok[L]
YY=np.arange(1920)%900;shirt=((YY>395)&(YY<585)&(np.arange(1920)<900))|((np.arange(1920)>1290)&(np.arange(1920)<1475))
bg|=(g>45)&~shirt[:,None]
near=N.distance_transform_edt(~bg)<4
al=np.where(bg,0,np.where(near,1-np.clip(g-6,0,full)/full,1.))
c=a.copy();k=near&~bg;e=al[...,None];c[k]=np.clip((a[k]-(1-e[k])*BG)/np.maximum(e[k],.12),0,255)
t=c[...,1]-np.maximum(c[...,0],c[...,2]);s=k&(t>0);c[...,1][s]-=t[s]
o=np.dstack([c,al*255]).clip(0,255).astype('uint8')
M=al>.35;L,n=N.label(M);z=N.sum(M,L,range(1,n+1));I=[i+1 for i in np.argsort(-z)[:8]];S=N.find_objects(L)
I.sort(key=lambda i:(S[i-1][0].start>900,S[i-1][1].start))
W,H=112,200;T=182;st=Image.new('RGBA',(W,H*8));big=Image.new('RGB',(1700,560),(143,155,138));im={}
for j,i in enumerate(I):
    b=S[i-1];q=o.copy();q[...,3]=np.where(N.binary_dilation(L==i,iterations=2),q[...,3],0)
    im[j+1]=Image.fromarray(q[b[0].start-2:b[0].stop+2,b[1].start-2:b[1].stop+2]);print(j+1,b[1].start,b[0].start,im[j+1].size)
for r,j in enumerate([1,8,7,6,5,4,3,2]):
    v=im[j];v.save(f'wk/robber2/{j}.png');k=T/v.height;v=v.resize((round(v.width*k),T),1);q=np.asarray(v)[...,3]>90;xs=np.where(q[int(T*.62):].any(0))[0]
    st.paste(v,(round(W/2-(xs[0]+xs[-1])/2),r*H+H-6-T),v);w=im[j].resize((im[j].width*520//im[j].height,520),1)
    if r<8:x=im[j].resize((im[j].width*480//im[j].height,480),1);big.paste(x,(10+r*210,40),x)
st.save('wk/s/robber2.webp',quality=92,method=6);big.save('shots/rb2.png')
