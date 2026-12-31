import numpy as np,cv2,math,sys
from PIL import Image
OUT=.5 # 출력 배율
CW,CH=300,460
GY=446
V=[dict(psi=0,cx=159,ank=796,hip=530,
  legs=dict(R=dict(c=[(530,107),(660,115),(796,118)],side=-1),L=dict(c=[(530,207),(660,216),(796,226)],side=1)),
  split=[(500,157),(560,157),(700,170),(860,170)],
  arms=dict(R=dict(p=[(82,300),(60,300),(40,430),(20,520),(25,600),(66,600),(70,585),(67,525),(73,500),(88,450),(95,420),(92,380),(84,335)],c=[(318,72),(425,68),(522,48)],clip=None),
            L=dict(p=[(236,300),(262,300),(280,430),(300,520),(295,600),(250,600),(248,585),(251,525),(246,500),(232,450),(227,420),(229,380),(235,335)],c=[(318,246),(425,252),(522,270)],clip=None))),
 dict(psi=42,cx=165,ank=796,hip=530,
  legs=dict(R=dict(c=[(530,115),(660,128),(796,134)],side=-1),L=dict(c=[(530,196),(660,212),(796,226)],side=1)),
  split=[(500,152),(600,154),(650,163),(700,175),(800,178),(860,168)],
  arms=dict(R=dict(p=[(95,300),(80,330),(75,380),(60,420),(45,470),(40,515),(40,560),(60,595),(80,592),(77,530),(70,505),(79,470),(82,440),(83,400),(90,360),(96,330)],c=[(318,92),(425,78),(522,64)],clip=None),
            L=dict(p=[(222,330),(240,308),(262,300),(280,350),(292,430),(292,525),(285,560),(265,600),(238,600),(228,575),(230,545),(237,525),(234,510),(232,460),(228,430),(221,400),(218,370)],c=[(322,244),(425,255),(522,258)],clip=[(218,300),(230,300),(234,500),(243,530),(241,605),(218,605)]))),
 dict(psi=90,cx=160,ank=796,hip=530,near=[(500,84),(520,90),(570,96),(620,104),(680,113),(720,122),(790,130),(797,127),(812,111),(822,102),(832,86),(840,74),(860,70)],
  legs=dict(L=dict(c=[(530,150),(660,148),(796,153)],side=0)),
  arms=dict(L=dict(p=[(150,330),(162,305),(185,298),(208,320),(216,345),(212,380),(204,420),(199,450),(188,490),(180,528),(172,530),(174,570),(152,594),(133,588),(120,562),(123,535),(137,522),(133,510),(142,470),(148,430),(145,400),(143,370)],c=[(322,182),(425,174),(522,156)],clip=[(100,300),(202,300),(196,400),(200,440),(212,500),(212,600),(100,600)]))),
 dict(psi=138,cx=152,ank=798,hip=530,
  legs=dict(R=dict(c=[(530,183),(660,175),(798,182)],side=1),L=dict(c=[(530,108),(660,100),(798,106)],side=-1)),
  split=[(500,150),(560,148),(610,140),(650,141),(720,146),(790,146),(830,134),(860,134)],
  arms=dict(R=dict(p=[(222,310),(236,335),(248,400),(252,460),(252,525),(246,565),(228,592),(211,588),(214,540),(219,525),(217,505),(207,470),(197,430),(200,400),(210,360)],c=[(325,218),(425,222),(522,232)],clip=[(190,300),(208,300),(214,500),(219,530),(215,605),(190,605)]),
            L=dict(p=[(65,312),(85,302),(100,312),(112,350),(108,400),(100,440),(92,480),(80,520),(74,530),(71,545),(70,575),(62,597),(43,592),(24,558),(26,530),(26,512),(34,470),(44,430),(52,400),(57,350)],c=[(325,84),(425,76),(522,54)],clip=[(76,300),(112,300),(112,520),(80,600),(62,600),(66,530),(74,510)]))),
 dict(psi=180,cx=152,ank=796,hip=530,
  legs=dict(R=dict(c=[(530,200),(660,196),(796,192)],side=1),L=dict(c=[(530,107),(660,102),(796,98)],side=-1)),
  split=[(500,151),(560,151),(860,148)],
  arms=dict(L=dict(p=[(86,300),(60,300),(40,430),(18,520),(20,600),(62,600),(65,585),(62,525),(68,500),(84,445),(92,410),(90,380),(86,335)],c=[(318,74),(425,66),(522,44)],clip=None),
            R=dict(p=[(218,300),(245,300),(265,430),(285,520),(285,600),(238,600),(236,585),(240,525),(233,500),(217,445),(210,410),(212,380),(216,335)],c=[(318,230),(425,238),(522,256)],clip=None)))]
def poly(sh,p):
    m=np.zeros(sh,'uint8');cv2.fillPoly(m,[np.array(p,'int32')],1);return m>0
def split(sh,pl):
    y=np.arange(sh[0]);x=np.interp(y,[q[0] for q in pl],[q[1] for q in pl]);return np.arange(sh[1])[None]<x[:,None]
class View:
    def __init__(s,i,src='wk'):
        s.d=d=V[i];im=np.asarray(Image.open(f'{src}/v{i}.png')).astype('float32');s.im=im;sh=im.shape[:2];Y=np.arange(sh[0])[:,None]*np.ones(sh)
        s.arm={k:poly(sh,a['p'])&(im[...,3]>0) for k,a in d['arms'].items()}
        body=im.copy();allarm=np.zeros(sh,bool);fill=np.zeros(sh,bool)
        for k,a in d['arms'].items():
            allarm|=s.arm[k]
            if a['clip']:fill|=s.arm[k]&poly(sh,a['clip'])
        if i==2:
            far=(im[...,3]>0)&(np.arange(sh[1])[None]<93)&(Y>523)&(Y<578);allarm|=far;
        lo=im[...,3]>250;med=lambda m:np.median(im[m&lo][:,:3],axis=0)
        XX=np.arange(sh[1])[None]*np.ones(sh);jk=(im[...,2]>im[...,0]+45)&(im[...,2]>90)&(Y>330)&(Y<510);pt=(np.ptp(im[...,:3],axis=2)<14)&(im[...,0]>95)&(im[...,0]<130)&(Y>540)&(Y<760)
        J,Pn=med(jk),med(pt);fi=np.where((Y<518)[...,None],J,np.where((Y<523)[...,None],np.array([26,30,46.]),Pn))
        keep=cv2.dilate(allarm.astype('uint8'),np.ones((3,3)))>0
        up=Y<np.where(fill,345 if i==2 else 385,345 if i in(1,2,3) else 385) # 어깨는 그대로 둔다
        body[keep&~up]=0;body[fill&~up]=np.dstack([fi,np.full(sh,255)])[fill&~up];
        # 다리 층은 허리 아래 전부, 몸 층은 그 위
        s.legs={}
        if i==2:
            near=~split(sh,d['near']);s.legs['L']=np.where((near&(Y>505))[...,None],body,0)
            f=s.legs['L'].copy();f[...,:3]*=.78;s.legs['R']=f
        else:
            L=split(sh,d['split']);a,b=('R','L') if d['legs']['R']['side']<0 else ('L','R')
            s.legs[a]=np.where((L&(Y>505))[...,None],body,0);s.legs[b]=np.where((~L&(Y>505))[...,None],body,0)
        s.body=body.copy();w=((Y>524) if i!=2 else (Y>526));gray=np.ptp(body[...,:3],axis=2)<26
        s.body[w]=0
        s.armim={k:np.where(m[...,None],im,0) for k,m in s.arm.items()}
        if i==2:
            f=s.armim['L'].copy();f[...,:3]*=.78;s.armim['R']=f
    def splat(s,cv,img,X,Yy):
        a=img[...,3]/255;m=a>0;H,W=CH,CW;x=X[m];y=Yy[m];A=a[m];C=img[...,:3][m];acc=np.zeros((H*W,4));
        for ox in(-.25,.25):
          for oy in(-.25,.25):
            xx=x+ox*OUT;yy=y+oy*OUT;x0=np.floor(xx).astype(int);y0=np.floor(yy).astype(int);fx=xx-x0;fy=yy-y0
            for dx,wx in((0,1-fx),(1,fx)):
                for dy,wy in((0,1-fy),(1,fy)):
                    q=(x0+dx>=0)&(x0+dx<W)&(y0+dy>=0)&(y0+dy<H);w=(wx*wy*A/4)[q];ix=((y0+dy)*W+x0+dx)[q]
                    for c in range(3):acc[:,c]+=np.bincount(ix,w*C[q,c],H*W)
                    acc[:,3]+=np.bincount(ix,w,H*W)
        acc=acc.reshape(H,W,4);al=np.clip(acc[...,3]*OUT*OUT*1.12,0,1);rgb=acc[...,:3]/np.maximum(acc[...,3:],1e-6)
        cv[...,:3]=rgb*al[...,None]+cv[...,:3]*(1-al[...,None]);cv[...,3]=al+cv[...,3]*(1-al)
    def limb(s,cv,img,cl,J,rigid,ty,tx,sc=1):
        """cl: 원래 관절[(y,x)x3], J: 새 관절[(x,y)x3], rigid: 끝마디 각도"""
        h,w=img.shape[:2];Y,X=np.mgrid[0:h,0:w].astype('float32');ys=[c[0] for c in cl];xs=[c[1] for c in cl]
        t=np.linspace(ys[0]-40,h,h+40);k=26
        # 관절 사이를 부드럽게 잇는 중심선
        rx=np.interp(t,ys,xs);bx=np.interp(t,ys,[j[0] for j in J]);by=np.interp(t,ys,[j[1] for j in J])
        up=t<ys[0];bx[up]=J[0][0]+rx[up]-xs[0];by[up]=J[0][1]+t[up]-ys[0]
        n=int(k/(t[1]-t[0]));ker=np.hanning(2*n+1);ker/=ker.sum();P=lambda v:np.convolve(np.pad(v,n,mode='reflect',reflect_type='odd'),ker,'valid')
        lo=t>ys[2];a=rigid
        c0=(J[2][0],J[2][1]);bx[lo]=c0[0]-np.sin(a)*(t[lo]-ys[2]);by[lo]=c0[1]+np.cos(a)*(t[lo]-ys[2])
        bx,by,rx=P(bx),P(by),P(rx);gx=np.gradient(bx-(rx),t);gy=np.gradient(by,t);th=np.arctan2(-gx,np.maximum(gy,.2))
        cx=np.interp(Y,t,bx);cy=np.interp(Y,t,by);r=np.interp(Y,t,rx);u=X-r;T=np.interp(Y,t,th)
        nx=cx+u*np.cos(T);ny=cy+u*np.sin(T)
        f=Y>ys[2]-2 # 발과 손은 모양 그대로
        dx=X-xs[2];dy=Y-ys[2];nx2=c0[0]+dx*np.cos(a)-dy*np.sin(a);ny2=c0[1]+dx*np.sin(a)+dy*np.cos(a)
        z=np.clip((Y-(ys[2]-14))/14,0,1);nx=nx*(1-z)+nx2*z;ny=ny*(1-z)+ny2*z
        s.splat(cv,img,nx*OUT+tx,ny*OUT+ty)
    def frame(s,ph,A=58,walk=True,sw=24):
        d=s.d;ps=math.radians(d['psi']);sn,cs=math.sin(ps),math.cos(ps);cv=np.zeros((CH,CW,4));L=d['ank']-d['hip'];l=L/2+.6
        def foot(p):
            p%=1
            if p<.5:q=p*2;f=A*(1-2*q);pit=.26*max(0,1-q*5)-.5*max(0,(q-.7)/.3)**1.5;lift=16*max(0,(q-.75)/.25)**1.5;return f,lift,pit
            q=(p-.5)*2;f=-A*math.cos(math.pi*q);lift=16*(1-q)**2+34*math.sin(math.pi*q)**1.1;pit=-.5*(1-q)**2+.26*q**3-.15*math.sin(math.pi*q);return f,lift,pit
        F={'R':foot(ph),'L':foot(ph+.5)};drop=0
        if walk:
            st=min(abs(F['R'][0]),abs(F['L'][0]));fs=max(abs(v[0]) for v in F.values() if v[1]<1) if any(v[1]<1 for v in F.values()) else A
            drop=9*(fs/A)**2-1
        else:F={'R':(0,0,0),'L':(0,0,0)}
        tx=CW/2-d['cx']*OUT;ty=GY-(d.get('bot',845))*OUT
        def leg(k):
            g=d['legs'].get(k,d['legs']['L']);f,li,pit=F[k];far=d['psi']==90 and k=='R';ox=-9 if far else 0;oy=-7 if far else 0
            vx,vy=f,L-li-drop;D=min(math.hypot(vx,vy),2*l-.01);b=math.acos(D/2/l);a=math.atan2(vx,vy);kx,ky=l*math.sin(a+b),l*math.cos(a+b)
            c=g['c'];H=(c[0][1]+ox,c[0][0]+drop+oy);T=.3*cs
            pr=lambda q,fw,v:(q[1]-c[0][1]+H[0]-sn*fw,H[1]+v+T*fw)
            if not walk:J=[(c[i][1]+ox,c[i][0]+oy) for i in range(3)]
            else:J=[H,pr(c[1],kx,ky),pr(c[2],vx,vy)]
            s.limb(cv,s.legs[k],c,J,pit*sn,ty,tx)
        def arm(k):
            g=d['arms'].get(k,d['arms']['L']);o='L' if k=='R' else 'R';far=d['psi']==90 and k=='R';ox=-12 if far else 0
            f=F[k][0]/A if walk else 0;sw={42:1.5 if k=='R' else 9,138:4 if k=='R' else 11,90:17}.get(int(d['psi']),20);al=math.radians(-f*sw+(3 if walk else 0));be=al+math.radians((10 if d['psi']==90 else 4)*max(0,-f)+(5 if d['psi']==90 else 1) if walk else 0);c=g['c'];l1=c[1][0]-c[0][0];l2=c[2][0]-c[1][0]
            x1,y1=l1*math.sin(al),l1*math.cos(al);x2,y2=x1+l2*math.sin(be),y1+l2*math.cos(be);T=.3*cs;w=1
            J=[(c[0][1]+ox,c[0][0]+drop),(c[1][1]+ox-sn*x1,c[0][0]+drop+y1+T*x1),(c[2][1]+ox-sn*x2,c[0][0]+drop+y2+T*x2)]
            s.limb(cv,s.armim[k],c,J,be*sn,ty,tx)
        h,w=s.im.shape[:2];Y,X=np.mgrid[0:h,0:w].astype('float32')
        B=lambda:s.splat(cv,s.body,X*OUT+tx,(Y+drop)*OUT+ty)
        p=d['psi']
        if p==90:arm('R');leg('R');leg('L');B();arm('L')
        elif p==42:
            leg('R');leg('L');arm('R');B();arm('L')
        elif p==138:
            arm('R');leg('R');leg('L');B();arm('L')
        else:
            o=sorted('RL',key=lambda k:F[k][0]*cs);[leg(k) for k in o];B();arm('R');arm('L')
        a=cv[...,3:];rgb=np.where(a>0,cv[...,:3]/np.maximum(a,1e-6),0);return Image.fromarray(np.dstack([rgb,a*255]).clip(0,255).astype('uint8'))
if __name__=='__main__':
    N=8;S=Image.new('RGB',(CW*9,CH*5),'#7d8f7d')
    for i in range(5):
        v=View(i);fr=[v.frame(0,walk=False)]+[v.frame(k/N) for k in range(N)]
        for k,f in enumerate(fr):f.save(f'wk/f{i}_{k}.png');S.paste(f,(k*CW,i*CH),f)
    S.save('shots/rig.png');S.resize((1890,1610)).save('shots/rigs.png')
