from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy.ndimage import label,gaussian_filter
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
A=np.asarray(Image.open(U+'7a4f6a9b-image.webp').convert('RGB').resize((2000,1125),Image.LANCZOS)).astype(float)
def cut(x0,y0,x1,y1):
    c=A[y0:y1,x0:x1];bg=c[2,2];d=np.abs(c-bg).max(2);l,_=label(d<62);e=np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]);out=np.isin(l,e[e>0])
    a=1-gaussian_filter(out.astype(float),1.1);a=np.clip((a-.55)/.4,0,1)
    c=c.copy();g=(c[...,1]>c[...,0]+25)&(a<1)&(a>0);c[g]=[22,24,28];return c,a
yy=lambda h,w:np.mgrid[0:h,0:w]
def disc(shape,cx,cy,r,s=3):
    Y,X=yy(*shape);return np.clip((r-np.hypot(X-cx,Y-cy))/s+.5,0,1)[...,None]
def glow(c,cx,cy,r,pct):
    Y,X=yy(*c.shape[:2]);d=np.hypot(X-cx,Y-cy);k=np.array([np.percentile(c[(d>=i)&(d<i+1.5)],pct,axis=0) for i in range(int(r)+4)]);k=gaussian_filter(k,(3,0))
    i=np.clip(d,0,len(k)-1);return np.dstack([np.interp(i,range(len(k)),k[:,j]) for j in range(3)])
def hue(g,m):
    v=g[...,1:2]/255;return np.clip(np.concatenate([m[0]*v,m[1]*v,m[2]*v],2)*255*1.25+60*v**2.2*np.array(m)[None,None],0,255)
def save(fr,a,w,name):
    im=[Image.fromarray(np.dstack([f,a*255]).round().clip(0,255).astype('uint8'),'RGBA') for f in fr];h=round(w*im[0].height/im[0].width);o=Image.new('RGBA',(w*len(im),h))
    for i,q in enumerate(im):o.paste(q.resize((w,h),Image.LANCZOS),(i*w,0))
    o.save('st/demon/assets/'+name,quality=94);print(name,o.size)
# 차량 신호등: 꺼짐 빨강 노랑 초록
c,a=cut(1146,28,1346,538);R,Y_,G=(101,143),(101,274),(101,412);r=57
base=c.copy();sh=c.shape[:2]
def patch(src,frm,to,f):
    d=np.roll(src,(to[1]-frm[1],to[0]-frm[0]),(0,1));return f(d)
og=patch(c,R,G,lambda d:d[...,[1,0,2]]*.95);m=disc(sh,*G,68,6);off=base*(1-m)+og*m
gl=glow(c,*G,64,40)
def on(b,to,col):
    d=np.roll(hue(gl,col),(to[1]-G[1],to[0]-G[0]),(0,1));m=disc(sh,*to,r,3);return b*(1-m)+d*m
save([off,on(off,R,(1,.10,.12)),on(off,Y_,(1,.70,.08)),c],a,84,'sig-car-v1.webp')
# 보행 신호등: 꺼짐 빨강 초록
c,a=cut(1614,604,1866,1084);sh=c.shape[:2];P=(124,171);gl=glow(c,*P,82,35)
Y,X=yy(*sh);box=(X>52)&(X<192)&(Y>288)&(Y<412);c2=c.copy();bm=gaussian_filter(box.astype(float),2)[...,None];c2=c2*(1-bm)+np.array([14,17,18])*bm
md=disc(sh,*P,72,3);offl=np.array([26,30,30])*(1.15-np.hypot(X-P[0],Y-P[1])[...,None]/160)
man=Image.new('L',(sh[1]*4,sh[0]*4));d=ImageDraw.Draw(man);q=lambda *v:[k*4 for k in v]
d.ellipse(q(114,117,134,137),fill=255);d.rounded_rectangle(q(110,141,138,186),6*4,fill=255);d.rounded_rectangle(q(101,142,109,184),4*4,fill=255);d.rounded_rectangle(q(139,142,147,184),4*4,fill=255);d.rectangle(q(104,142,144,150),fill=255);d.rounded_rectangle(q(111,176,122,226),4*4,fill=255);d.rounded_rectangle(q(126,176,137,226),4*4,fill=255)
mm=np.asarray(man.resize((sh[1],sh[0]),Image.LANCZOS)).astype(float)[...,None]/255
red=hue(gl,(1,.10,.12));red=red*(1-mm)+np.array([255,236,232])*mm
O=c2*(1-md)+offl*md;save([O,c2*(1-md)+red*md,c2],a,100,'sig-ped-v1.webp')
# 기둥: 주신 신호등 기둥을 길게
b=Image.open('st/demon/assets/ob-light-v1.webp').convert('RGBA');bot=b.crop((0,262,84,300));sf=b.crop((0,215,84,216));bb=np.asarray(b)[215,:,3].nonzero()[0];print('기둥',bb.min(),bb.max(),np.asarray(b)[290,:,3].nonzero()[0][[0,-1]])
H=632;o=Image.new('RGBA',(300,H));cx=(bb.min()+bb.max())/2;o.paste(sf.resize((84,H-60)),(0,24));o.paste(bot,(0,H-38))
arm=b.crop((int(bb.min()),215,int(bb.max())+1,216)).resize((int(bb.max()-bb.min()+1),240)).rotate(90,expand=True).resize((240,9),Image.LANCZOS);o.alpha_composite(arm,(int(cx),30));o.save('st/demon/assets/sig-pole-v1.webp',quality=94);print('축',cx,o.size)
# 횡단보도 줄
Z=Image.open(U+'c398fd67-image.webp').convert('RGB').crop((262,0,508,1600));z=np.asarray(Z).astype(float);al=np.clip((z.mean(2)-70)/90,0,1);z=np.dstack([np.maximum(z,150),al*255]);Image.fromarray(z.astype('uint8'),'RGBA').resize((112,728),Image.LANCZOS).save('st/demon/assets/road-bar-v1.webp',quality=90)
# 화살표: 직진, 직진+좌, 직진+우, 좌, 우
B=np.asarray(Image.open(U+'da4f5178-image.webp').convert('L').resize((2000,1000),Image.LANCZOS)).astype(float);B=np.clip((B-95)/95,0,1)
def ar(x0,sx,y0=60,y1=432):
    w=np.zeros((520,640));t=B[y0:y1,x0+12:x0+432].copy();t[:30]=0;L=x0+12-sx;w[520-(y1-y0):, 320+L:320+L+420]=t;return w
S=ar(1026,1246);L=ar(44,344);Rr=ar(536,683)
up=np.zeros_like(S);up[:-118]=S[118:];up[380:]=np.maximum(up[380:],S[380:]);
cells=[S,np.maximum(up,L),np.maximum(up,Rr),L,Rr]
o=Image.new('L',(5*256,208))
for i,m in enumerate(cells):o.paste(Image.fromarray((m*255).astype('uint8')).resize((256,208),Image.LANCZOS),(i*256,0))
w=Image.new('RGBA',o.size,(240,240,236,255));w.putalpha(o);w.save('st/demon/assets/road-arrow-v1.webp',quality=92)
W=Image.new('RGB',(1150,760),(70,72,80));W.paste(w,(10,540),w);x=10
for n in('sig-car-v1','sig-ped-v1'):
    q=Image.open('st/demon/assets/'+n+'.webp');q=q.resize((q.width*1,q.height*1));W.paste(q,(x,10),q);x+=q.width+20
q=Image.open('st/demon/assets/sig-pole-v1.webp');q=q.resize((q.width*3//4,q.height*3//4));W.paste(q,(x,10),q);q=Image.open('st/demon/assets/road-bar-v1.webp').resize((56,364));W.paste(q,(1050,10),q);W.save('shots/sig.png')
