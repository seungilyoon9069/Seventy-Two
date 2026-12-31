from PIL import Image
import numpy as np
from scipy import ndimage as N
from trees import U
rs=np.random.RandomState(5)
q=np.asarray(Image.open(U+'a688b948-image.webp').convert('RGB')).astype(float)[256:1346,254:1346]
low=np.dstack([N.gaussian_filter(q[...,i],70,mode='reflect') for i in range(3)])
q=np.clip(q*(1+(low.mean((0,1))/low-1)*.95),0,255)
q=np.asarray(Image.fromarray(q.astype('u1')).resize((512,512),Image.LANCZOS)).astype(float)
S=1024;t=np.zeros((S,S,3));n=np.tile(q,(2,2,1));t[:]=n
R=150;yy,xx=np.mgrid[-R:R,-R:R]
pts=[(x*128+(y%2)*64+rs.randint(-25,25),y*128+rs.randint(-25,25)) for y in range(8) for x in range(8)];rs.shuffle(pts)
for cx,cy in pts:
    a=np.arctan2(yy,xx);ph=rs.rand(4)*6.28
    r=105+sum((9-2*k)*np.sin((k+2)*a+ph[k]) for k in range(4));m=np.clip((r-np.hypot(xx,yy))/7,0,1)[...,None]
    sx,sy=rs.randint(0,512-2*R,2);p=q[sy:sy+2*R,sx:sx+2*R]
    if rs.rand()<.5:p=p[:,::-1]
    iy=(np.arange(-R,R)+cy)%S;ix=(np.arange(-R,R)+cx)%S;g=np.ix_(iy,ix);t[g]=t[g]*(1-m)+p*m
Image.fromarray(t.astype('u1')).save('lawn.webp',quality=84,method=6)
o=Image.open('tree-bush3.webp');a=np.asarray(o).copy();c=a.astype(int);bad=(c[...,0]>120)&(c[...,2]>95)&(np.arange(a.shape[1])[None]>250);bad=N.binary_dilation(bad,iterations=5);a[...,3][bad&(np.arange(a.shape[0])[:,None]>150)]=0
Image.fromarray(a).save('tree-bush3.webp',quality=88,method=6)
v=Image.new('RGB',(1500,1024),(120,110,100));v.paste(Image.open('lawn.webp'),(0,0));v.paste(Image.open('lawn.webp'),(1024,0));z=Image.open('tree-bush3.webp');v.paste(z,(1100,300),z);v.save('lawn.png')
