# 현금 수송차 그림 네 대: 회색 바탕과 그림자를 걷어 낸다
import cv2,numpy as np,glob
im=cv2.imread(glob.glob('/root/.claude/uploads/*/11a19e76-image.webp')[0]);H,W=im.shape[:2]
g=cv2.bilateralFilter(im,7,12,5);m=np.zeros((H+2,W+2),np.uint8)
for p in[(2,2),(W-3,2),(2,H-3),(W-3,H-3),(W//2,H//2),(W//2,2),(W//2,H-3)]:cv2.floodFill(g,m,p,0,(3,3,3),(3,3,3),4|cv2.FLOODFILL_MASK_ONLY|(255<<8))
bg=m[1:-1,1:-1]>0;f=(~bg).astype(np.uint8);f=cv2.morphologyEx(f,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
n,l,s,_=cv2.connectedComponentsWithStats(f);I=sorted(range(1,n),key=lambda i:-s[i,4])[:4];I=sorted(I,key=lambda i:s[i,3]*1000+0);K=.42;out=[]
for j,i in enumerate(I):
    x,y,w,h=s[i,:4];a=(l==i).astype(np.uint8)
    c,_=cv2.findContours(a,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);a[:]=0;cv2.drawContours(a,c,-1,1,-1);a=cv2.erode(a,np.ones((3,3),np.uint8))
    A=a[y-4:y+h+4,x-4:x+w+4].astype(np.float32);C=im[y-4:y+h+4,x-4:x+w+4].astype(np.float32)*A[...,None]
    sz=(round(A.shape[1]*K),round(A.shape[0]*K));A=cv2.resize(A,sz,interpolation=cv2.INTER_AREA);C=cv2.resize(C,sz,interpolation=cv2.INTER_AREA)/np.maximum(A,.01)[...,None]
    A=np.clip((A-.25)/.55,0,1);o=np.dstack([np.clip(C,0,255),A*255]).astype(np.uint8);out.append(o);print(j,(x,y,w,h),o.shape)
order=out
from PIL import Image
P=[]
for j,o in enumerate(out):
    q=Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGRA2RGBA));q=q.crop(q.getbbox());P.append(q);q.save(f'shots/ct{j}.png');print(j,q.size)
S=Image.new('RGB',(1000,640),(196,170,120));x=20
for q in P:S.paste(q.resize((q.width*2,q.height*2),Image.LANCZOS),(x,20),q.resize((q.width*2,q.height*2),Image.LANCZOS));x+=q.width*2+20
S.save('shots/ct.png')
