from PIL import Image,ImageDraw,ImageFilter
import numpy as np
rd=lambda n:[list(map(int,l.split())) for l in open(f'wk/{n}/b.txt')]
B=rd('drunk');im=Image.open('wk/drunk/v2.png').convert('RGBA');x0,y0=B[2][1],B[2][2];W,H=im.size
S=4;P=lambda L:[((x/4+900-x0)*S,(y/4+300-y0)*S) for x,y in L]
front=[(357,272),(335,340),(318,420),(306,540),(300,700),(292,850),(276,985)]
hem=[(276,985),(340,1000),(412,1002),(540,1000),(620,1022),(720,1030)]
M=Image.new('L',(W*S,H*S),0);d=ImageDraw.Draw(M)
d.polygon(P([(612,132),(560,136),(500,138),(440,175),(395,235)]+front+hem+[(760,900),(760,130)]),fill=255)
d.polygon(P([(385,800),(400,768),(440,752),(530,776),(600,806),(648,806),(608,908),(560,914),(480,890),(410,900),(388,870)]),fill=0)
m=np.array(M.resize((W,H),1)).astype(float)/255
a=np.array(im).astype(float);rgb=a[...,:3];sat=rgb.max(2)-rgb.min(2);lum=rgb.mean(2)
m*=np.clip((70-sat)/25,0,1)
g=np.clip(lum/238,0,1)**1.25
t=np.stack([17+g*38,18+g*39,20+g*42],2)
rgb[:]=rgb*(1-m[...,None])+t*m[...,None]
im=Image.fromarray(a.clip(0,255).astype('uint8'))
L=Image.new('L',(W*S,H*S),0);d=ImageDraw.Draw(L);d.line(P(front),fill=255,width=8,joint='curve');d.line(P(hem),fill=255,width=8,joint='curve')
d2=P([(276,962),(340,975),(405,978)]);d.line(d2,fill=130,width=4)
L=np.array(L.resize((W,H),1)).astype(float)/255*np.clip((70-sat)/25,0,1)
a=np.array(im).astype(float);a[...,:3]=a[...,:3]*(1-L[...,None])+18*L[...,None]
Image.fromarray(a.clip(0,255).astype('uint8')).save('wk/drunk/v2.png')
B=rd('robber');im=Image.open('wk/robber/v3.png').convert('RGBA');a=np.array(im).astype(float);x0,y0=B[3][1],B[3][2]
Y,X=np.mgrid[0:a.shape[0],0:a.shape[1]];rgb=a[...,:3];lum=rgb.mean(2);z=((Y+y0)>585)&((Y+y0)<662)&((X+x0)>1245)&((X+x0)<1310)
k=np.clip((rgb[...,0]-rgb[...,2]-12)/25,0,1)*z;g=np.clip(lum/215,0,1)**1.6
t=np.stack([14+g*36,12+g*31,18+g*38],2);rgb[:]=rgb*(1-k[...,None])+t*k[...,None]
Image.fromarray(a.clip(0,255).astype('uint8')).save('wk/robber/v3.png')
for j in range(5):
  p=f'wk/robber/v{j}.png';a=np.array(Image.open(p).convert('RGBA')).astype(float);z=(np.minimum(a[...,0],a[...,2])-a[...,1])>28;a[z,:3]=[26,23,28];Image.fromarray(a.astype('uint8')).save(p)
for n in('drunk','robber'):
  for j in range(5):
    a=Image.open(f'wk/{n}/v{j}.png').convert('RGBA');q=a.getchannel('A').point(lambda v:255 if v>150 else 0).getbbox();c=a.crop((0,q[1],a.width,q[3]));k=182/c.height
    c.resize((round(c.width*k),182),1).save(f'wk/c/{n}_{j}.png')
