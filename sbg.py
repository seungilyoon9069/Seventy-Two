import cv2,numpy as np
from PIL import Image,ImageDraw
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
A=Image.open(U+'e265d73c-image.webp').convert('RGB');B=Image.open(U+'0789e7bf-image.webp').convert('RGB')
B.save('st/demon/assets/prison-soccer-v1.webp',quality=86,method=6)
C=np.array(Image.open(U+'42ec0386-image.webp').convert('RGB')).astype(np.float32)
v=C.min(2);sat=C.max(2)-v;H,W=v.shape;yy,xx=np.mgrid[0:H,0:W]
w=np.clip((v-205)/40,0,1)*(sat<14)
cand=(v>232)&(sat<14);n,l=cv2.connectedComponents(cand.astype(np.uint8));edge=np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]);bg=np.isin(l,edge[edge>0])
near=cv2.dilate(bg.astype(np.uint8),np.ones((5,5)))>0
fence=(yy<300)|((xx<290)&(yy<1090)&(xx<300-(yy-200)*.24))|((xx>1500)&(yy<1090)&(xx>1500+(yy-200)*.24))
w=w*(near|fence);D=np.array([34,37,44],np.float32)
O=(C-255*w[...,None])+D*w[...,None];Image.fromarray(O.clip(0,255).astype(np.uint8)).save('st/demon/assets/prison-basket-v1.webp',quality=86,method=6)
