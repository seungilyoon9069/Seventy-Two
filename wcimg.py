from PIL import Image,ImageDraw,ImageFilter
import numpy as np
k=1.024;im=Image.open('st/demon/assets/shop-casino-v1.webp');mode=im.mode;im=im.convert('RGB');A=np.asarray(im).astype(float).copy();O=A.copy()
P=lambda v:int(round(v*k))
def quad(pts,sf):
    m=Image.new('L',(im.width*1,im.height),0);ImageDraw.Draw(m).polygon([(x*k,y*k) for x,y in pts],fill=255);return np.asarray(m.filter(ImageFilter.GaussianBlur(sf))).astype(float)/255
def lay(m,src):A[:]=A*(1-m[...,None])+src*m[...,None]
# 서쪽 문: 안쪽 바닥 무늬를 문턱까지 잇는다
src=O.copy();w=P(1650)-P(1606);x1=P(1606)
for x in range(P(1560),x1):src[:,x]=O[:,x1+(x-x1)%w]
fade=np.ones(im.width);xs=np.arange(im.width);fade=np.clip((xs-P(1571))/(P(1604)-P(1571)),0,1)*.5+.5;src*=fade[None,:,None]
lay(quad([(1571,990),(1605,990),(1606,1034),(1575,1034)],.6),src)
# 가운데 문: 양쪽 바닥을 섞는다
src=O.copy();a0,a1=P(1694),P(1733);b0,b1=P(1769),P(1800);x0,x1=P(1733),P(1769)
for x in range(x0,x1):
    t=(x-x0)/(x1-x0);t=t*t*(3-2*t);src[:,x]=O[:,a1-1-(x-x0)%(a1-a0)]*(1-t)+O[:,b0+(x1-1-x)%(b1-b0)]*t
lay(quad([(1731,1018),(1768,1018),(1769,1054.5),(1731,1054.5)],.6),src)
im=Image.fromarray(A.clip(0,255).astype('uint8'));z=4;L=im.resize((im.width*z,im.height*z),3);d=ImageDraw.Draw(L,'RGBA');q=lambda *v:[c*k*z for c in v]
def jamb(xa,xb,yt,yb):
    # 위쪽 벽 끝(정면이 보인다)과 금테, 아래쪽 금테
    d.polygon(q(xa,yt)+q(xb,yt)+q(xb,yt+7)+q(xa,yt+7),fill=(38,34,36,255));d.rectangle(q(xa,yt-1.6,xb,yt+.6),fill=(214,160,74,255));d.rectangle(q(xa,yt-1.3,xb,yt-.5),fill=(255,226,150,255));d.rectangle(q(xa,yt+6.4,xb,yt+7.4),fill=(150,98,36,255))
    for i in range(10):d.rectangle(q(xa,yt+7.4+i*.6,xb,yt+8+i*.6),fill=(0,0,0,int(90-9*i)))
    d.rectangle(q(xa,yb-.8,xb,yb+1.4),fill=(214,160,74,255));d.rectangle(q(xa,yb-.5,xb,yb+.3),fill=(255,226,150,255))
jamb(1583,1602,984,1035);jamb(1746,1764.5,1011,1055.5)
im2=L.resize(im.size,Image.LANCZOS)
B=np.asarray(im).copy();C=np.asarray(im2);m=np.zeros(B.shape[:2],bool)
for a,b,c,e in((1580,980,1606,1039),(1743,1007,1768,1059)):m[P(b):P(e),P(a):P(c)]=True
B[m]=C[m];o=Image.fromarray(B);o.save('st/demon/assets/shop-casino-v2.webp',quality=92,method=6)
c=o.crop([P(v) for v in(1500,860,1990,1115)]);c.resize((c.width*3,c.height*3),3).save('shots/wc2.jpg')
