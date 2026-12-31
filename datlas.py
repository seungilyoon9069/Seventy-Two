from PIL import Image,ImageDraw,ImageFilter
import numpy as np, json
from collections import deque
S={i:Image.open(f'dmg/s{i}.webp').convert('RGB') for i in range(1,5)}
def key(im):
    a=np.asarray(im).astype(int);mn=a.min(2);sat=a.max(2)-mn
    bg=((mn>236)&(sat<9)).astype(np.uint8)*255
    p=Image.new('L',(im.width+2,im.height+2),255);p.paste(Image.fromarray(bg),(1,1))
    ImageDraw.floodfill(p,(0,0),128);m=np.asarray(p)[1:-1,1:-1]==128
    al=Image.fromarray((~m*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7))
    # 바닥 그림자(밝은 회색) 지우기
    al=np.asarray(al).astype(float);al[(mn>205)&(sat<12)&near(m,5)]=0
    o=im.convert('RGBA');o.putalpha(Image.fromarray(al.astype(np.uint8)));return o
def near(m,n): return np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(n*2+1)))>0
def poly(im,pts):
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).polygon(pts,fill=255);m=m.filter(ImageFilter.GaussianBlur(.8))
    a=np.minimum(np.asarray(im.getchannel('A')),np.asarray(m));im.putalpha(Image.fromarray(a));return im
out={}
panes=[(2,447,612,620,759),(2,447,858,620,1003),(2,893,858,1033,1003),(3,447,366,620,513),(3,697,366,824,509),(3,447,612,620,759),(3,893,366,1033,513),(2,230,1395,450,1545),(3,985,1396,1186,1510)]
for i,(s,*b) in enumerate(panes): out[f'p{i}']=S[s].crop(b).convert('RGBA').resize((150,int(150*(b[3]-b[1])/(b[2]-b[0]))),Image.LANCZOS)
webs=[(228,1352,452,1552),(970,1396,1190,1552),(760,1108,824,1215),(968,858,1033,1003),(447,612,522,759)]
for i,b in enumerate(webs):
    im=S[1].crop(b);l=np.asarray(im.convert('L')).astype(float);bl=np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(9))).astype(float)
    a=np.clip((l-bl-16)*6.5,0,255);k=np.clip((bl-l-26)*5,0,200)
    # 창틀(세로줄)은 뺀다
    fr=(l<62).mean(0)>.6;k[:,near(fr[None].repeat(3,0),2)[1]]=0;a[:,near(fr[None].repeat(3,0),2)[1]]*=.35
    if (l>60).any():
        r=(l<62).mean(1)>.6;k[near(r[:,None].repeat(3,1),2)[:,1]]=0
    rgb=np.zeros((*l.shape,4),np.uint8);w=a>=k;rgb[...,:3]=np.where(w[...,None],[236,246,252],[22,28,40]);rgb[...,3]=np.maximum(a,k)
    hh,ww=l.shape;yy,xx=np.mgrid[0:hh,0:ww];e=np.minimum(np.minimum(xx,ww-1-xx)/(ww*.1),np.minimum(yy,hh-1-yy)/(hh*.1)).clip(0,1);q=rgb[...,3].astype(float);q[q<70]=0;rgb[...,3]=q*e
    im=Image.fromarray(rgb)
    if im.width>150:im=im.resize((150,int(150*im.height/im.width)),Image.LANCZOS)
    out[f'w{i}']=im
c=key(S[4].crop((140,195,1275,1075)));out['c']=c.resize((620,int(620*c.height/c.width)),Image.LANCZOS)
L=poly(key(S[4].crop((0,1400,560,1650))),[(0,150),(50,148),(80,110),(75,100),(125,25),(155,25),(190,60),(215,20),(235,15),(240,105),(262,100),(275,125),(330,135),(380,120),(400,110),(440,100),(470,105),(480,125),(420,160),(405,180),(405,225),(400,250),(0,250)])
R=poly(key(S[4].crop((840,1400,1408,1650))),[(150,150),(175,132),(210,118),(240,128),(262,112),(300,98),(340,75),(375,70),(375,25),(440,20),(470,75),(460,115),(480,130),(505,140),(565,165),(565,248),(100,248),(100,190)])
for n,im in(('l',L),('r',R)):
    z=np.array(im);g=z.astype(int);z[...,3][near((g[...,1]>g[...,2]+22)&(g[...,1]>g[...,0]-4),2)]=0;im=Image.fromarray(z)
    im=im.crop(im.getbbox());out[n]=im.resize((int(im.width*.62),int(im.height*.62)),Image.LANCZOS)
t=S[4].crop((560,700,1130,1050)).convert('RGBA');out['t']=t.resize((360,int(360*350/570)),Image.LANCZOS)
FI={1:'f1.webp',2:'f2.webp',3:'f3.webp',4:'f4.jpg'}
FI={k:Image.open('dmg/'+f).convert('RGB') for k,f in FI.items()}
fl=[(2,448,322,526,514),(2,528,362,614,514),(2,972,1392,1100,1552),(3,185,138,342,234),(3,222,565,390,762),(1,445,648,526,762),(4,890,78,1072,252),(4,182,60,408,250)]
for i,(s,*b) in enumerate(fl):
    im=FI[s].crop(b);a=np.asarray(im).astype(float);r,g,bb=a[...,0],a[...,1],a[...,2]
    al=np.clip((g-78)/62,0,1)*np.clip((r-bb-62)/60,0,1);hh,ww=al.shape;xx=np.arange(ww);al*=np.clip(np.minimum(xx,ww-1-xx)/(ww*.07),0,1)[None]
    al*=np.clip(np.arange(hh)/(hh*.06),0,1)[:,None];al*=np.clip((hh-1-np.arange(hh))/(hh*.04),0,1)[:,None]
    o=np.dstack([a,al*255]).astype(np.uint8);im=Image.fromarray(o);k=min(1,110/im.width);out[f'f{i}']=im.resize((int(im.width*k),int(im.height*k)),Image.LANCZOS)
for i,(s,*b) in enumerate([(3,862,0,1090,212),(3,540,70,665,178),(2,948,92,1096,246)]):
    l=np.asarray(FI[s].crop(b).convert('L')).astype(float);al=np.clip((250-l)/(250-60),0,1)**.8;hh,ww=al.shape;yy,xx=np.mgrid[0:hh,0:ww];al*=np.clip(np.minimum(np.minimum(xx,ww-1-xx)/(ww*.14),np.minimum(yy,hh-1-yy)/(hh*.12)),0,1)
    o=np.zeros((hh,ww,4),np.uint8);o[...,:3]=(52,50,56);o[...,3]=al*255;im=Image.fromarray(o);k=min(1,150/im.width);out[f's{i}']=im.resize((int(im.width*k),int(im.height*k)),Image.LANCZOS)
x=y=h=0;W=1024;pos={}
for n in sorted(out,key=lambda n:-out[n].height):
    im=out[n]
    if x+im.width+2>W:x=0;y+=h+2;h=0
    pos[n]=[x,y,im.width,im.height];x+=im.width+2;h=max(h,im.height)
at=Image.new('RGBA',(W,y+h),(0,0,0,0))
for n in out:at.paste(out[n],pos[n][:2])
at.save('st/demon/assets/ruin-v1.webp',quality=84,method=6);json.dump(pos,open('dmg/pos.json','w'));print(at.size,pos)
bg=Image.new('RGB',at.size,(90,140,90));bg.paste(at,(0,0),at);bg.save('dmg/atlas.png')
