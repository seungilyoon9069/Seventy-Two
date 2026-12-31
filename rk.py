from PIL import Image
import numpy as np
from scipy import ndimage as N
im=Image.open('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/ec19445c-image.webp').convert('RGB');a=np.asarray(im).astype(float);H,W=a.shape[:2];print(W,H)
names='daedong mongyu miin danwon inwang uigwe sagi chilji cannon bomb rain sundial smile seal watch'.split()
mn=a.min(2);sat=a.max(2)-mn
# 흰 배경과 옅은 회색 그림자: 바깥에서 이어진, 색이 없고 밝은 곳
rb=a[...,0]-a[...,2]
free=(mn>238)&(sat<14)|(mn>112)&(sat<25)&(rb>=1)
free=N.binary_closing(free,iterations=1)&(mn>105)&(sat<28)
yy,xx=np.mgrid[0:H,0:W]
met=(xx>1040)&(yy>500)&(yy<920)|(xx<710)&(yy>930)|(xx>1100)&(yy>930)&((xx-1586)**2+(yy-1140)**2>125**2)
free|=met&(mn>88)&(sat<34)&(rb>=0)
sw=(xx>735)&(xx<1060)&(yy>490)&(yy<760);free=np.where(sw,mn>232,free)
free[:3]=free[-3:]=True;free[:,:3]=free[:,-3:]=True
yy,xx=np.mgrid[0:H,0:W]
free&=~(((xx-900)**2+(yy-1120)**2)<128**2)
L,n=N.label(free);ids=set(L[0])|set(L[-1])|set(L[:,0])|set(L[:,-1]);ids.discard(0);bg=np.isin(L,list(ids))
sz0=N.sum(free,L,range(n+1));hole=np.isin(L,[k for k in range(1,n+1) if k not in ids and sz0[k]>30])&((xx>1120)&(xx<1400)&(yy>640)&(yy<880)|(xx>1160)&(xx<1330)&(yy>930)&(yy<1120)|(xx>1560)&(yy>930)&((xx-1586)**2+(yy-1140)**2>122**2))
bg|=hole;bg=bg|(N.binary_dilation(bg,iterations=2)&(mn>150)&(sat<26))
# 고리 안처럼 갇힌 흰 곳(시계 고리·사슬)은 아주 하얄 때만
Lw,nw=N.label((mn>246)&(sat<6)&~bg)
fg=~bg;fg=N.binary_opening(fg,iterations=1)
D=N.binary_dilation(fg,iterations=7);L2,n2=N.label(D);sz=N.sum(fg,L2,range(1,n2+1));idx=np.argsort(-sz)[:15]+1;bx=N.find_objects(L2)
it=sorted([(bx[i-1],i) for i in idx],key=lambda q:((q[0][0].start+q[0][0].stop)//2*3//H,q[0][1].start+q[0][1].stop));print(sorted(sz)[-17:])
sh=Image.new('RGB',(5*330,3*330),(23,18,31))
for k,((sy,sx),i) in enumerate(it):
    M=(L2==i)&fg;lb,nb=N.label(M);zz=N.sum(M,lb,range(nb+1));M=np.isin(lb,[q for q in range(1,nb+1) if zz[q]>400]);al=np.clip((N.gaussian_filter(M.astype(float),.9)-.45)/.4,0,1)
    c=a.copy()
    if names[k]=='bomb': # 불꽃: 흰 바탕을 빛의 투명도로 바꾼다
        d=np.hypot(xx-1720,yy-560);q=(d<64)&(a[...,2]>150);g=np.clip((252-a[...,2])/95,0,1)*np.clip((64-d)/18,0,1);core=np.clip(1.6-d/14,0,1);al=np.where(q,np.maximum(g,core),al);c=np.where(q[...,None],np.array([255,205,120])*(1-core[...,None])+np.array([255,250,225])*core[...,None],c)
    r=np.dstack([c,al*255]).clip(0,255).astype('uint8')[sy,sx];o=Image.fromarray(r,'RGBA');o.thumbnail((420,420),Image.LANCZOS);o.save(f'gt/rl-{names[k]}-v1.webp',quality=88);v=o.copy();v.thumbnail((310,310));sh.paste(v,(k%5*330+10,k//5*330+10),v);print(names[k],o.size)
sh.save('shots/rk.png')
