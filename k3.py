import numpy as np
from PIL import Image
from scipy import ndimage as N
A=np.asarray(Image.open('/tmp/claude-0/-home-user/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/images/15.webp').convert('RGB')).astype(float);print(A.shape)
def cut(x0,y0,x1,y1,gl):
    c=A[y0:y1,x0:x1].copy();BG=np.median(c[:5].reshape(-1,3),0);d=np.abs(c-BG).max(2);lum=c.min(2);sat=c.max(2)-c.min(2)
    H=y1-y0;yy=np.arange(H)[:,None]
    key=(d<34)|((yy>H*.90)&(lum>120)&(sat<60))
    # 치수선: 그 줄의 밝은 회색·초록 가는 선
    for y in range(gl-y0-3,gl-y0+4):key[y]|=(lum[y]>95)&(sat[y]<60)
    L,n=N.label(key);z=N.sum(key,L,range(n+1));ok=np.zeros(n+1,bool);ok[np.unique(np.r_[L[0],L[-1],L[:,0],L[:,-1]])]=1
    cy=np.array([0]+[p[0] for p in N.center_of_mass(key,L,range(1,n+1))]);ok[(z>12)&(cy<H*.18)]=1;ok[(z>40)&(cy>H*.47)]=1;ok[0]=0;bg=ok[L]
    dk=np.clip((BG.min()-lum)/(BG.min()-45),0,1);near=N.distance_transform_edt(~bg)<3
    al=np.where(bg,0,np.where(near&(sat<48),np.clip(dk*1.25,0,1),1.));k=near&~bg;e=al[...,None];c[k]=np.clip((c[k]-(1-e[k])*BG)/np.maximum(e[k],.2),0,255)
    M=al>.3;L,n=N.label(M);z=N.sum(M,L,range(1,n+1));al=al*N.binary_dilation(L==1+z.argmax(),iterations=2)
    ys,xs=np.where(al>.25);return Image.fromarray(np.dstack([c,al*255]).clip(0,255).astype('uint8')).crop((xs.min()-1,ys.min()-1,xs.max()+2,ys.max()+2))
P=[cut(*b) for b in [(140,384,364,898,402),(470,384,690,898,402),(790,384,1003,898,402),(1078,384,1300-6,898,402),(135,956,364,1428,976),(455,956,690,1428,976),(785,956,1003,1428,976),(1092,956,1293,1428,976)]]
print([p.size for p in P]);F=lambda i:i.transpose(0)
f,b,l,r,fl,fr,bl,br=P;R=[f,fl,l,bl,b,F(br),F(r),F(fr)]
W,H,T=112,200,182;st=Image.new('RGBA',(W,H*8));big=Image.new('RGB',(1700,760),(110,160,100))
for i,v in enumerate(R):
    w=v.resize((round(v.width*T/v.height),T),1);q=np.asarray(w)[...,3]>90;xs=np.where(q[int(T*.62):].any(0))[0];x=max(0,min(W-w.width,round(W/2-(xs[0]+xs[-1])/2)));st.paste(w,(x,i*H+H-6-T),w)
    y=v.resize((v.width*480//v.height,480),1);big.paste(y,(8+i*210,10),y);y=st.crop((0,i*H,W,i*H+H));big.paste(y,(40+i*210,530),y)
st.save('st/demon/assets/folk8-n-killer3-v1.webp',quality=92,method=6);big.save('shots/k3.png')
