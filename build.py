import cv2,numpy as np,os
from PIL import Image
A='st/demon/assets/'
print(open(A+'cars-v1.webp','rb').read(16)[12:],open(A+'cars-body-v1.webp','rb').read(16)[12:])
S=Image.open(A+'cars-v1.webp').convert('RGBA');B=Image.open(A+'cars-body-v1.webp').convert('RGBA')
print('alpha',np.unique(np.array(S)[...,3])[:6],np.unique(np.array(B)[...,3])[:6])
Y=2999;NS=Image.new('RGBA',(1024,Y+222));NS.paste(S,(0,0));NB=Image.new('RGBA',NS.size);NB.paste(B,(0,0))
def P(m,*ps):
    for p in ps: cv2.fillPoly(m,[np.array(p,np.int32)],0)
def R(x0,y0,x1,y1): return [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
C=[('boat',222,[[(75,380),(240,345),(405,380),(420,500),(420,760),(62,760),(65,500)],R(160,0,330,55),R(65,35,150,90),R(330,35,415,90),R(0,155,24,312),R(458,155,484,312),R(0,770,30,930),R(450,770,484,930)]),
 ('noire',180,[[(110,440),(160,330),(305,265),(450,330),(500,440),(475,500),(305,440),(140,500)],R(250,0,365,24),R(0,150,42,360),R(570,150,614,360),R(0,790,40,985),R(572,790,614,985),R(45,110,115,200),R(505,110,575,200),R(185,690,425,865),R(50,965,565,1123),R(58,470,95,670),R(520,470,560,670)]),
 ('rose',203,[[(95,385),(285,350),(485,385),(505,520),(505,820),(480,945),(285,988),(90,945),(65,820),(75,520)],R(175,0,395,80),R(60,55,165,110),R(405,55,510,110),R(0,150,24,350),R(546,150,571,350),R(0,815,24,1000),R(546,815,571,1000),R(60,1035,150,1120),R(420,1035,510,1120),R(185,1100,385,1140)])]
x=0
for n,h,ex in C:
    im=np.array(Image.open(n+'.png')).astype(np.float32);a=im[...,3]/255;H0,W0=a.shape;w=round(W0*h/H0)
    rgb=cv2.resize(im[...,:3]*a[...,None],(w,h),interpolation=cv2.INTER_AREA);al=cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)
    rgb/=np.maximum(al,1e-3)[...,None];bl=cv2.GaussianBlur(rgb,(0,0),.8);rgb=np.clip(rgb+.35*(rgb-bl),0,255)
    m=np.ones((H0,W0),np.uint8);P(m,*ex);m=cv2.resize(m.astype(np.float32),(w,h),interpolation=cv2.INTER_AREA)>.5
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2];L=.3*r+.59*g+.11*b
    ok={'boat':(b-r>14)|((L<70)&(b>=r)),'noire':(b>=r-6)&(L<200),'rose':(np.abs(r-b)<16)&(L<120)}[n]
    on=al>.5;body=on&m&ok
    s=np.dstack([rgb,on*255]).astype(np.uint8);s[~on]=0
    NS.paste(Image.fromarray(s),(x,Y));bb=np.zeros((h,w,4),np.uint8);bb[body,3]=255;NB.paste(Image.fromarray(bb),(x,Y))
    print(n,'r:[%d,%d,%d,%d,%d]'%(x,Y,w,h,round(L[body].mean())),'body%%=%.2f'%(body.sum()/on.sum()));x+=w+2
NS.save(A+'cars-v2.webp',lossless=True,quality=100,method=6);NB.save(A+'cars-body-v2.webp',lossless=True,quality=100,method=6)
t=np.array(Image.open(A+'cars-v2.webp').convert('RGBA'))[:2997];o=np.array(S);v=o[...,3]>0
print('old art identical',(t[v]==o[v]).all(),os.path.getsize(A+'cars-v2.webp'),os.path.getsize(A+'cars-body-v2.webp'))
