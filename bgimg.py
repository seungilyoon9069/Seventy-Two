# 국선 변호사 김병구: 초록 바탕을 걷고 여덟 방향을 한 줄씩 쌓는다
import cv2,sys,numpy as np
from PIL import Image
im=cv2.cvtColor(cv2.imread('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'+sys.argv[1]),cv2.COLOR_BGR2RGB).astype(np.float32)
r,g,b=im[...,0],im[...,1],im[...,2];mx=np.maximum(r,b);D=float(np.median((g-mx)[:60]));A=np.clip(1-(g-mx-D*.08)/(D*.62),0,1);print('바탕',D)
C=im.copy();C[...,1]=np.minimum(g,mx+(6 if D>150 else 0));bgc=np.array([30,255,10],np.float32)
m=(A>.5).astype(np.uint8);n,l,s,c=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((5,5),np.uint8)))
I=[i for i in range(1,n) if s[i,4]>60000];print(len(I),im.shape)
I.sort(key=lambda i:(c[i][1]>im.shape[0]/2,c[i][0]))
H=300;W=236;tall=262;base=9;out={}
for k,i in enumerate(I):
    M=(l==i)
    for j in range(1,n): # 떨어진 종이 조각은 가까운 사람 것
        if j not in I and s[j,4]>60 and min(I,key=lambda q:max(0,s[q,0]-c[j][0],c[j][0]-s[q,0]-s[q,2])+max(0,s[q,1]-c[j][1],c[j][1]-s[q,1]-s[q,3]))==i:M|=(l==j)
    x,y,w,h=s[i,:4];a=A*M;foot=np.where(a[y+h-60:y+h,:].sum(0)>8)[0];cx=(foot.min()+foot.max())/2
    ys=np.where((a>.5).sum(1)>0)[0];ys=ys[(ys>=y)&(ys<=y+h)];f=tall/(y+h-y);bot=y+h-3
    T=np.float32([[f,0,W/2-cx*f],[0,f,H-base-bot*f]])
    P=np.dstack([C*a[...,None],a*255]);k2=max(3,int(1/f)|1);P=cv2.GaussianBlur(P,(0,0),.42/f)
    o=cv2.warpAffine(P,T,(W,H),flags=cv2.INTER_LINEAR);q=o[...,3:]/255;o[...,:3]/=np.maximum(q,.01);out[k]=np.clip(o,0,255).astype(np.uint8);print(k,(x,y,w,h),round(f,3),Image.fromarray(out[k]).getbbox())
out[8]=out[1][:,::-1]
if sys.argv[2]=='muhyeok': # 가방은 늘 오른손: 뒤오른쪽은 3번을 뒤집고, 앞오른쪽은 정면 몸에 오른쪽 보는 머리를 얹는다
    out[9]=out[3][:,::-1];h=np.roll(out[8],int(sys.argv[3]),1).astype(np.float32);q=out[0].astype(np.float32);Y=int(sys.argv[4])
    yy=np.arange(H)[:,None];m=((yy<Y-7)|((yy<Y+2)&(h[...,:3].mean(2)>85))|((yy<Y+3)&(np.abs(np.arange(W)[None]-int(sys.argv[5]))<17)&(h[...,0]>h[...,2]+8))).astype(np.float32);m=cv2.GaussianBlur(m,(0,0),.6)[...,None];ha,qa=h[...,3:]*m,q[...,3:]*(1-m);al=ha+qa;z=np.concatenate([(h[...,:3]*ha+q[...,:3]*qa)/np.maximum(al,1),al],2);out[10]=np.clip(z,0,255).astype(np.uint8)
o=np.vstack([out[k] for k in((0,1,6,5,4,9,2,10) if sys.argv[2]=='muhyeok' else (0,1,6,3,4,5,2,8) if sys.argv[2]=='jiho' else (0,1,6,5,4,3,2,8) if sys.argv[2]=='inhye' else (0,1,6,5,4,3,2,7) if sys.argv[2]=='taeho' else (0,7,6,5,4,3,2,1))]);Image.fromarray(o).save('st/demon/assets/folk8-n-'+sys.argv[2]+'-v1.webp',quality=92,method=6)
S=Image.new('RGB',(W*8,H),(96,92,150))
for k in range(8):q=Image.fromarray(o[k*H:k*H+H]);S.paste(q,(k*W,0),q)
S.save('shots/bg-'+sys.argv[2]+'.png')
