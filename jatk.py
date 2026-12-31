# 장천 공격 동작: 세 가지 공격 × 여섯 장 × 일곱 방향 (앞오른쪽은 앞왼쪽을 뒤집는다)
import glob,cv2,json,numpy as np
from PIL import Image
J='jc/art/jangcheon/';D=['SOUTH','SW','WEST','NW','NORTH','NE','EAST'];FR=list(range(7,13))+list(range(25,31))+list(range(36,42));S=262/400*.8;w,h,base=136,232,7.2;W=2000
def load(p):
    a=np.array(Image.open(p).convert('RGBA'));al=a[...,3];n,l,s,c=cv2.connectedComponentsWithStats((al>40).astype(np.uint8));big=1+np.argmax(s[1:,4]);drop=0
    for i in range(1,n): # 얼굴 둘레에 남은 담배 연기 부스러기만 지운다. 주황 불꽃은 둔다
        if i==big or s[i,4]>900:continue
        q=a[l==i][:,:3].astype(float).mean(0)
        if q[0]<q[1]+12 and c[i][1]<330:m=cv2.dilate((l==i).astype(np.uint8),np.ones((5,5)))>0;m&=(l!=big);a[m,3]=0;drop+=1
    return a,drop
A=[];T=[];x=y=rh=0;dr=0
for d in D:
    f=sorted(glob.glob(J+d+'/*.png'));q=np.array(Image.open(f[0]).convert('RGBA'))[...,3]>60;b=np.where(q)[0].max();xs=np.where(q[b-59:b+1])[1];cx=(xs.min()+xs.max())/2;row=[]
    # 도끼날이 발 높이까지 내려온 방향은 가운데를 기준으로 삼는다
    if abs(cx-280)>25:cx=280
    print(d,'발 가운데',cx,'바닥',b)
    for k in FR:
        a,z=load(f[k-1]);dr+=z;ys,xx=np.where(a[...,3]>8);x0,x1,y0,y1=xx.min()-2,xx.max()+3,ys.min()-2,ys.max()+3;x0=max(0,x0);y0=max(0,y0)
        im=Image.fromarray(a[y0:y1,x0:x1]).convert('RGBa');s=(round(im.width*S),round(im.height*S));p=np.array(im.resize(s,Image.LANCZOS).convert('RGBA'));p[p[...,3]<10]=0
        if x+s[0]>W:x=0;y+=rh+2;rh=0
        A.append((p,x,y));row.append([x,y,s[0],s[1],round((x0-cx)*S+w/2,1),round((y0-b)*S+h-base,1)]);x+=s[0]+2;rh=max(rh,s[1])
    T.append(row)
o=np.zeros((y+rh,W,4),np.uint8)
for p,X,Y in A:o[Y:Y+p.shape[0],X:X+p.shape[1]]=p
Image.fromarray(o).save('st/demon/assets/folk8-n-jangatk-v1.webp',quality=88,method=6,alpha_quality=92);json.dump(T,open('jatk.json','w'),separators=(',',':'));print(o.shape,'지운 부스러기',dr)
