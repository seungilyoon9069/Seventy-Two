import numpy as np,cv2
from PIL import Image
a=cv2.cvtColor(cv2.imread('shots/cop-castle.png'),cv2.COLOR_BGR2RGB);H,W=a.shape[:2];bg=a[50,50].copy();o=a.copy()
P=lambda L:np.array([L],np.int32)
def mk(L,b=0):
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,P(L),255);return m
# 왼쪽(총 든 팔): 손과 총을 위로 올리고 팔뚝을 그만큼 줄인다
DX,DY=12,-68
hand=mk([(190,1520),(190,1225),(300,1225),(326,1193),(340,1192),(362,1198),(376,1204),(367,1209),(364,1218),(363,1300),(366,1340),(368,1352),(330,1420),(290,1520)])
fore=mk([(330,1204),(345,1150),(359,1080),(383,1080),(377,1116),(379,1118),(377,1152),(382,1164),(391,1171),(390,1182),(379,1204),(366,1210)])
base=o.copy();old=(hand>0)|(fore>0);clr=old.copy();clr[:1136]=False
base[clr]=bg
I=base.astype(int);warm=(I[...,0]>I[...,2]+14)&(I[...,0]>I[...,1]+6)&(I[...,0]>45);nr=cv2.dilate(fore,np.ones((9,9)))>0;nr[:1130]=False;base[nr&warm]=(14,14,18)
J=a.astype(int);pale=(J.min(2)>90)&(np.arange(H)[:,None]>1090)&(np.arange(H)[:,None]<1330)&(np.arange(W)[None]>=362)&(np.arange(W)[None]<396)&~old;pale&=(cv2.dilate(old.astype(np.uint8),np.ones((9,9)))>0);base[pale]=(20,20,24)
free=old|((np.abs(a.astype(int)-bg).sum(2)<60)) # 주머니·권총집보다 뒤에 있다
M=np.float32([[1,0,DX],[0,1,DY]]);h2=cv2.warpAffine(a,M,(W,H),borderValue=tuple(int(v) for v in bg));m2=cv2.warpAffine(hand,M,(W,H))>0
ink=np.abs(h2.astype(int)-bg).sum(2)>25
fr=cv2.erode(free.astype(np.uint8),np.ones((1,1)))>0
sk=(h2.min(2)>120)&(h2[...,0].astype(int)>h2[...,2]+22);sk[1140:]=False;u=m2&ink&fr&~sk;base[u]=h2[u];o=base
# 오른쪽(주머니에 넣은 팔): 팔꿈치를 몸 쪽으로 당겨 올린다
yy,xx=np.mgrid[:H,:W].astype(np.float32);g=np.exp(-((xx-770)**2+(yy-1015)**2)/(2*82**2))
src=o.copy();w=cv2.remap(src,xx+34*g,yy+34*g,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
bd=np.interp(yy[:,0],[700,870,905,920,940,960,1000,1030,1058,1061],[640,642,655,680,687,684,676,667,665,560]);use=(xx>bd[:,None])&(yy>700)&(yy<1330)&(xx>560)
e=cv2.GaussianBlur(use.astype(np.float32),(3,3),0)[...,None];o=(w*e+o*(1-e)).clip(0,255).astype(np.uint8)
Image.fromarray(o).save('shots/cop-arm.png')
S=np.concatenate([a[250:1750],o[250:1750]],1);Image.fromarray(S).save('shots/arm-cmp.png')
