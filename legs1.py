import numpy as np,cv2,sys
from PIL import Image
a=np.array(Image.open('/tmp/claude-0/-home-user/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/images/18.webp').convert('RGB'));H,W=a.shape[:2];ADD=150
bg=np.median(a[1800:1980].reshape(-1,3),0)
P=lambda L:np.array(L,np.int32)
hand=P([(760,1230),(735,1262),(700,1308),(690,1340),(689,1379),(702,1386),(699,1405),(716,1411),(760,1407),(796,1402),(818,1375),(826,1310),(836,1262),(836,1230)])
fl=P([(637,1311),(653,1302),(684,1304),(690,1330),(690,1348),(697,1412),(690,1422),(661,1419),(651,1385),(643,1340)])
key=P([(594,1268),(604,1256),(634,1260),(638,1300),(634,1318),(638,1355),(633,1369),(617,1365),(609,1326),(600,1300)])
M=np.zeros((H,W),np.uint8);cv2.fillPoly(M,[hand,fl,key],255)
B=a.copy();D=cv2.dilate(M,np.ones((5,5)))
navy=np.array([31,43,72]);yy,xx=np.mgrid[:H,:W];m=(D>0)&(yy>1285)
B[m&(xx<=744)]=navy;B[m&(xx>744)&(xx<=749)]=(8,8,12);B[m&(xx>749)]=bg
# 늘리는 정도: 허리 아래에서 천천히 늘기 시작해 발목에서 끝난다
g=np.zeros(H);r=lambda y,p,q:np.clip((y-p)/(q-p),0,1);ys=np.arange(H);g=r(ys,1290,1345)*(1-r(ys,1530,1640));g=g*ADD/g.sum()
f=ys+np.cumsum(g);src=np.interp(ys,f,ys)
L=cv2.remap(B,np.tile(np.arange(W,dtype=np.float32),(H,1)),np.tile(src.astype(np.float32)[:,None],(1,W)),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
o=L.copy()
Mf=cv2.GaussianBlur(M,(3,3),0)[...,None]/255.;o=(a*Mf+o*(1-Mf))
arm=(xx<363)&(yy<1520);o[arm]=a[arm];o[:1286]=a[:1286]
o=o.clip(0,255).astype(np.uint8);Image.fromarray(o).save('shots/cop-legs.png')
print('최대 배율',1+g.max());b=1760+ADD;print('머리',(835-300)/(b-300),'다리',(b-1230)/(b-300))
S=np.full((1700,W*2,3),255,np.uint8);S[:,:W]=a[270:1970];S[:,W:]=o[270:1970];Image.fromarray(S).save('shots/cop-cmp.png')
