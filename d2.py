import numpy as np,sys,math
from PIL import Image
from scipy import ndimage as N
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float)
m=np.minimum(a[...,0],a[...,2])-a[...,1]
bg=m>62;near=N.distance_transform_edt(~bg)<5
al=np.where(bg,0,np.where(near,1-np.clip(m,0,170)/170,1.));al[826:]=0
BG=np.array([222,0,178.]);c=a.copy();k=near&(al>0);e=al[...,None];c[k]=np.clip((a[k]-(1-e[k])*BG)/np.maximum(e[k],.1),0,255)
t=np.minimum(c[...,0],c[...,2])-c[...,1];s=near&(t>10);c[...,0][s]-=(t[s]-10);c[...,2][s]-=(t[s]-10)
o=np.dstack([c,al*255]).clip(0,255).astype('uint8')
L,n=N.label(al>.3);z=N.sum(al>.3,L,range(1,n+1));I=[i+1 for i in np.argsort(-z)[:5]];S=N.find_objects(L)
I.sort(key=lambda i:S[i-1][1].start);k=172/680;out=[]
for j,i in enumerate(I):
    b=S[i-1];keep=N.binary_dilation(L==i,iterations=2);q=o.copy();q[...,3]=np.where(keep,q[...,3],0)
    im=Image.fromarray(q[b[0].start-3:b[0].stop+3,max(0,b[1].start-3):b[1].stop+3]);im.save(f'wk/drunk2/v{j}.png');print(j,b[1].start,b[0].start,im.size)
    im=im.resize((round(im.width*k),round(im.height*k)),1);out.append(im)
# 발 가운데(원본 가로 위치)
fx=[215,540,885,1255,1670];ax=[(fx[j]-S[I[j]-1][1].start+3)*k for j in range(5)]
W,H=210,200;cell=[]
for j in range(5):
    c=Image.new('RGBA',(W,H));c.paste(out[j],(round(W/2-ax[j]),H-6-out[j].height));cell.append(c)
S2=Image.new('RGBA',(W*2,H*8))
for r,(j,mi) in enumerate([(0,0),(1,0),(2,1),(3,0),(3,0),(3,1),(2,0),(1,1)]):
    f=[cell[j],cell[4] if j==2 else cell[j]]
    for q in(0,1):S2.paste(f[q].transpose(0) if mi else f[q],(q*W,r*H))
S2.save('wk/s2-drunk2.webp',quality=92,method=6)
# 걷는 모습: 몸이 좌우로 기울며 걷고 옆으로 갈 때는 휘청이는 자세가 섞인다
from PIL import ImageDraw
def draw(F,row,col,x,y,rot,lift):
    s=S2.crop((col*W,row*H,col*W+W,row*H+H)).resize((W*2,H*2),1).rotate(rot,3,center=(W,H*2-12))
    ImageDraw.Draw(F).ellipse((x-62,y-16,x+62,y+14),fill=(108,118,104));F.paste(s,(round(x-W),round(y-H*2+12-lift)),s)
for t in range(96):
    F=Image.new('RGB',(1280,860),(143,155,138));p=t/24*math.pi*1.6
    sw=math.sin(p);lf=abs(math.sin(p))*7
    q=(t%96)/96;R=q<.5;u=q*2 if R else 2-q*2;col=1 if math.sin(p)>.25 else 0
    draw(F,6 if R else 2,col,230+u*820,410,(-3 if R else 3)*(1+sw)*(0 if col else 1),lf)
    for i,r in enumerate((0,1,7,4)):draw(F,r,0,190+i*300+sw*10,830,sw*6,lf)
    F.save(f'wk/d2/{t:02d}.png')
