from PIL import Image
import numpy as np, json
from scipy import ndimage as N
from trees import U
a=np.asarray(Image.open(U+'412891a7-image.webp').convert('RGB')).astype(float);print(a.shape)
rs=np.random.RandomState(3)
def noise(sh,s):
    z=N.gaussian_filter(rs.randn(*sh),s,mode='wrap');return z/z.std()
def synth(cands,S,R,out,flat=.9):
    t=np.zeros((S,S,3));t[:]=np.mean([a[y,x] for x,y in cands],0)
    P=[]
    for x,y in cands:
        p=a[y-R:y+R,x-R:x+R];P.append(p)
    mean=np.mean([p.mean((0,1)) for p in P],0)
    yy,xx=np.mgrid[-R:R,-R:R];st=R*.8;n=int(np.ceil(S/st));pts=[(i*S/n+rs.randint(-6,6),j*S/n+rs.randint(-6,6)) for i in range(n) for j in range(n)]*2;rs.shuffle(pts)
    for cx,cy in pts:
        cx,cy=int(cx),int(cy);p=P[rs.randint(len(P))];p=p*(1+(mean/p.mean((0,1))-1)*flat)
        lo=np.dstack([N.gaussian_filter(p[...,i],22) for i in range(3)]);p=p*(1+(mean/lo-1)*.8)
        if rs.rand()<.5:p=p[:,::-1]
        th=np.arctan2(yy,xx);r=R*.8+R*.09*sum(np.sin((k+2)*th+rs.rand()*6.28) for k in range(3));m=np.clip((r-np.hypot(xx,yy))/6,0,1)[...,None]
        g=np.ix_((np.arange(-R,R)+cy)%S,(np.arange(-R,R)+cx)%S);t[g]=t[g]*(1-m)+p*m
    Image.fromarray(np.clip(t,0,255).astype('u1')).save(out,quality=86,method=6);return mean
# clean grass spots / trail spots
mg=a[430:560,690:860].mean((0,1))
def pick(ref,R,tol,frac,step,box=(0,0,1600,1600)):
    sm=np.dstack([N.gaussian_filter(a[...,c],3) for c in range(3)]);d=np.sqrt(((sm-ref)**2).sum(2));bad=(d>tol).astype(float);o=[]
    I=np.pad(bad.cumsum(0).cumsum(1),((1,0),(1,0)))
    for y in range(R,1600-R,step):
        for x in range(R,1600-R,step):
            f=(I[y+R,x+R]-I[y-R,x+R]-I[y+R,x-R]+I[y-R,x-R])/(4*R*R)
            if f<frac:o.append((x,y))
    print(len(o));return o
synth(pick(mg,40,34,.004,14),768,40,'lawn.webp',.95)
mt=a[955:990,180:320].mean((0,1));synth(pick(mt,22,40,.01,5),384,22,'trail.webp',.8);print(mg,mt)
# sprites: matte = difference from grass colour, grown a little and feathered; keeps its own bit of grass so it sits in the lawn
SP=dict(fl_daisy=(292,284,425,396),fl_red=(350,560,488,680),fl_mix=(465,1180,685,1310),fl_white=(680,130,835,240),fl_yellow=(905,720,1090,835),fl_blue=(1205,1465,1385,1570),fl_wild=(1120,22,1250,120),fl_gold=(1370,435,1470,520),
 rock_a=(598,548,690,615),rock_b=(1090,770,1190,855),rock_c=(1058,295,1115,345),rock_d=(490,110,565,165),stump=(395,1458,495,1535),pond=(1155,930,1600,1330),
 sun_a=(530,40,690,265),sun_b=(540,330,665,400),sun_c=(340,1185,465,1285),sun_d=(600,1090,740,1195),sun_e=(790,1210,930,1310),tuft_a=(860,495,945,560),tuft_b=(960,395,1050,475))
at={};items=[]
for k,(x0,y0,x1,y1) in SP.items():
    p=a[y0:y1,x0:x1].copy();d=np.sqrt(((p-mg)**2).sum(2));lum=N.gaussian_filter(p,(2,2,0))
    sun=k.startswith('sun');ds=np.sqrt(((lum-mg)**2).sum(2))
    X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1));wob=6*np.sin(X/7.)+5*np.sin(Y/9.)
    drop={'pond':((Y>1262)&(X<1292))|(Y>1290-(X-1370)*.12+wob*.7)|(X>1590),'fl_red':(X>468)&(Y<628),'fl_daisy':(Y<348-(X-296)*1.15)|(X<297),'fl_blue':(X<1235)&(Y<1500),'sun_a':X>660+wob*1.6,'sun_e':(X>895+wob*1.4)|(Y>1296+wob)|(X<803+wob),'sun_d':X>722+wob,'sun_c':(X<350+wob)|(X>452+wob)|(Y<1193+wob*.6)}.get(k,np.zeros(X.shape,bool))
    core=(ds>(38 if sun else 42));core=N.binary_opening(core&~drop,iterations=1)
    lb,n=N.label(N.binary_dilation(core,iterations=6 if not sun else 3));s=N.sum(core,lb,range(n+1))
    keep=np.isin(lb,[i for i in range(1,n+1) if s[i]>(s.max()*.03 if not sun else s.max()*.3)])&core
    m=N.binary_closing(np.pad(keep,12),iterations=6 if k!='pond' else 10)[12:-12,12:-12];m=(N.binary_fill_holes(m)|keep)&~drop
    e=np.minimum.reduce([np.arange(p.shape[1])[None]*np.ones((p.shape[0],1)),np.arange(p.shape[1])[::-1][None]*np.ones((p.shape[0],1)),np.arange(p.shape[0])[:,None]*np.ones((1,p.shape[1])),np.arange(p.shape[0])[::-1][:,None]*np.ones((1,p.shape[1]))])
    f=np.clip(1-N.distance_transform_edt(~m)/(4 if not sun else 5),0,1)*(~drop)*np.clip(e/(16 if sun else 6) if k!='pond' else e/3,0,1)
    items.append((k,Image.fromarray(np.dstack([p,f*255]).astype('u1'),'RGBA')))
x=y=h=0;W=1000;S=Image.new('RGBA',(W,1400))
for k,i in sorted(items,key=lambda q:-q[1].height):
    if x+i.width>W:x=0;y+=h+2;h=0
    S.paste(i,(x,y));at[k]=[x,y,i.width,i.height];x+=i.width+2;h=max(h,i.height)
S=S.crop((0,0,W,y+h));S.save('parkbits.webp',quality=88,method=6);json.dump(at,open('parkbits.json','w'));print(S.size)
v=Image.new('RGB',(1500,1300));L=Image.open('lawn.webp')
for i in range(2):
    for j in range(2):v.paste(L,(i*768,j*768))
T=Image.open('trail.webp');v.paste(T,(1100,0));v.paste(T,(1100,384));v.paste(S,(20,300),S);v.paste(Image.open('forest.webp').crop((0,0,380,500)),(1100,780));v.save('park.png')
