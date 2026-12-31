from PIL import Image
import numpy as np
im=np.asarray(Image.open('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/7a308566-image.webp').convert('RGB')).astype(float)
bg=np.median(im[:150].reshape(-1,3),0);k=bg[1]-max(bg[0],bg[2])
a=1-np.clip((im[...,1]-np.maximum(im[...,0],im[...,2])-3)/(k-14),0,1);a[a<.05]=0
c=np.where(a[...,None]>0,(im-(1-a[...,None])*bg)/np.maximum(a[...,None],.05),0).clip(0,255)
c[...,0]=np.maximum(c[...,0],c[...,2]*.6);c[...,1]=np.minimum(c[...,1],c[...,0]*.86)
R=[426,898,1353];A=np.zeros((1200,1600,4));B=A.copy();fl=np.clip((c.max(2)-105)/70,0,1)
for i in range(12):
    r,q=divmod(i,4);y=R[r];s=a[y-15:y+15,q*400:q*400+400].mean(0)>.75;xs=np.where(s)[0];x=q*400+(xs.min()+xs.max())//2
    b=np.where((a[y:y+140,x-60:x+60]>.8).mean(1)>.5)[0].max();print(i,x-q*400,xs.max()-xs.min(),b)
    x0,x1=x-200,x+200;u,v=max(q*400-8,x0,0),min(q*400+408,x1,1600);Y=r*400;X=q*400
    al=a[y-260:y+140,u:v];rgb=c[y-260:y+140,u:v]
    A[Y:Y+400,X+u-x0:X+v-x0]=np.dstack([rgb,al*255]);B[Y:Y+400,X+u-x0:X+v-x0]=np.dstack([rgb,al*fl[y-260:y+140,u:v]*255])
O=Image.fromarray(np.vstack([A,B]).round().astype('uint8'),'RGBA').resize((1280,1920),Image.LANCZOS)
O.save('st/demon/assets/luc-q-v2.webp',quality=86,method=6)
g=Image.new('RGB',(1280,1920),(120,130,120));g.paste(O,(0,0),O);g.save('shots/lq.png')
