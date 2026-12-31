from PIL import Image
import numpy as np
im=np.asarray(Image.open('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/141cfb7a-image.webp').convert('RGB')).astype(float)
bg=np.median(im[:200].reshape(-1,3),0);k=bg[1]-max(bg[0],bg[2])
a=1-np.clip((im[...,1]-np.maximum(im[...,0],im[...,2])-3)/(k-14),0,1)
a[a<.05]=0
c=np.where(a[...,None]>0,(im-(1-a[...,None])*bg)/np.maximum(a[...,None],.05),0).clip(0,255)
c[...,0]=np.maximum(c[...,0],c[...,2]*.6);c[...,1]=np.minimum(c[...,1],c[...,0]*.86)
C=[(197,632),(599,632),(996,632),(1396,632),(197,1152),(597,1152),(996,1152),(1396,1152)]
S=320;A=np.zeros((800,1600,4));B=A.copy()
lum=c.max(2);fl=np.clip((lum-105)/70,0,1)
for i,(x,y) in enumerate(C):
    x0,x1=x-200,x+200;y0,y1=y-287,y+113
    sx0,sx1=max(0,x0),min(1600,x1);X=i%4*400;Y=i//4*400
    r=c[y0:y1,sx0:sx1];al=a[y0:y1,sx0:sx1].copy()
    A[Y:Y+400,X+sx0-x0:X+sx1-x0]=np.dstack([r,al*255])
    B[Y:Y+400,X+sx0-x0:X+sx1-x0]=np.dstack([r,al*fl[y0:y1,sx0:sx1]*255])
O=Image.fromarray(np.vstack([A,B]).round().astype('uint8'),'RGBA').resize((1280,1280),Image.LANCZOS)
O.save('st/demon/assets/luc-q-v1.webp',quality=88,method=6)
g=Image.new('RGB',(1280,1280),(120,130,120));g.paste(O,(0,0),O);g.save('shots/lq.png')
