import numpy as np,cv2,math
from PIL import Image
from collections import deque
R='kgc/art/kim-gangcheol/'
D=['SOUTH','SW','WEST','NW','NORTH','NE','EAST','SE']
U={'SOUTH':(0,1),'SW':(-.7,.7),'WEST':(-1,0),'NW':(-.7,-.7),'NORTH':(0,-1),'NE':(.7,-.7),'EAST':(1,0),'SE':(.7,.7)}
def load(k,f='01_S1_F01'):return np.array(Image.open(R+k+'/'+f+'.png').convert('RGBA')).astype(np.float32)
HEM={'SOUTH':421,'SW':421,'WEST':421,'NW':425,'NORTH':424,'NE':423,'EAST':421,'SE':421}
def premul(a):b=a.copy();b[...,:3]*=b[...,3:]/255;return b
def unpre(b):
    a=b.copy();m=a[...,3:]>0.5;a[...,:3]=np.where(m,a[...,:3]*255/np.maximum(a[...,3:],.5),0);return a.clip(0,255).astype(np.uint8)
def over(d,s):return s+d*(1-s[...,3:]/255)
def poly(p):
    m=np.zeros((560,560),np.uint8);cv2.fillPoly(m,[np.array(p,np.int32)],255);return m>0
NEAR={'WEST':[(278,410),(284,440),(286,460),(289,475),(288,482),(282,485),(276,492),(264,503),(260,512),(260,525),(330,525),(330,410)],
 'EAST':[(289,410),(287,440),(283,460),(279,478),(282,486),(291,497),(304,503),(311,510),(311,525),(235,525),(235,410)]}
def legs(k):
    a=load(k);al=a[...,3]>30
    # 반바지(천) 색: 다리 위 경계를 열마다 찾는다. 바지 밑단의 어두운 선 아래부터가 다리
    zone=np.zeros((560,560),bool);zone[HEM[k]-14:530,232:345]=True
    m=np.zeros((560,560),np.uint8);m[HEM[k]+4:530,212:345]=al[HEM[k]+4:530,212:345]
    n,lab,st,_=cv2.connectedComponentsWithStats(m,connectivity=4)
    L=[i for i in range(1,n) if st[i,1]+st[i,3]>495 and st[i,4]>900]
    L.sort(key=lambda i:st[i,0]);return a,[lab==i for i in L]
def hemline(a,mask,k):
    """다리 조각의 각 열에서 바지 밑단 아래 끝을 찾는다"""
    ys,xs=np.where(mask);x0,x1=xs[ys<HEM[k]+12].min(),xs[ys<HEM[k]+12].max();top={}
    for x in range(x0,x1+1):
        col=a[HEM[k]-12:HEM[k]+14,x];lum=col[:,:3].sum(1);j=int(np.argmin(lum+(col[:,3]<200)*999));top[x]=HEM[k]-12+j
    v=[top[x] for x in range(x0,x1+1)];
    v=np.array([np.median(v[max(0,i-5):i+6]) for i in range(len(v))]);return x0,x1,v
def cut(a,mask,k):
    """다리만 떼고, 바지 속에 숨을 부분을 위로 늘린다"""
    x0,x1,v=hemline(a,mask,k);leg=np.zeros_like(a);leg[mask]=a[mask];full=mask.copy()
    for i,x in enumerate(range(x0,x1+1)):
        t=int(v[i])+3
        col=(np.arange(560)>=t)&(np.arange(560)<=HEM[k]+4)&(a[:,x,3]>30);leg[col,x]=a[col,x];full[col,x]=True
        q=min(t+4,HEM[k]+8);leg[372:q,x]=leg[q,x]
    return leg,full
def warp(leg,dx,dy,knee,hip=392,ank=482):
    p=premul(leg);yy,xx=np.mgrid[0:560,0:560].astype(np.float32)
    # 뒤에서 앞으로: 화면 y -> 원래 y
    ny=ank+dy;s=np.where(yy<=hip,yy,np.where(yy>=ny,yy-dy,hip+(yy-hip)*(ank-hip)/max(20,ny-hip)))
    t=np.clip((s-hip)/(ank-hip),0,1);sx=dx*t+knee*np.sin(np.pi*np.clip(t*1.0,0,1))
    return cv2.remap(p,(xx-sx).astype(np.float32),s.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
def dark(l,f=1):
    q=l.copy();q[...,:3]*=np.float32([.90,.83,.79])+(f-1);return q
def trace(a,k):
    """가까운 다리의 검은 윤곽선을 줄마다 따라가 두 다리를 나눈다"""
    G={'WEST':[(418,279),(424,281),(433,283),(443,286),(458,289),(472,291),(484,292),(486,288),(488,285),(494,280),(502,272),(510,265),(513,262)],'EAST':[(418,288),(425,287),(438,283),(450,279),(466,276),(480,274),(486,275),(489,281),(494,287),(500,297),(504,306),(509,309)]}[k]
    ys=np.arange(418,514);g=np.interp(ys,[p[0] for p in G],[p[1] for p in G]);R=1;lum=cv2.GaussianBlur(a[...,:3].sum(2),(0,0),.8)
    C=np.stack([[lum[y,int(round(g[i]))+d]+abs(d)*6 for d in range(-R,R+1)] for i,y in enumerate(ys)]);n=2*R+1;T=C.copy();B=np.zeros((len(ys),n),int)
    for i in range(1,len(ys)):
        sh=int(round(g[i]))-int(round(g[i-1]))
        for d in range(n):
            best=min(((T[i-1,e]+abs(d+sh-e)*14,e) for e in range(max(0,d+sh-2),min(n,d+sh+3))),default=(1e9,d));T[i,d]=C[i,d]+best[0];B[i,d]=best[1]
    d=int(np.argmin(T[-1]));X=[0]*len(ys)
    for i in range(len(ys)-1,-1,-1):X[i]=int(round(g[i]))+d-R;d=B[i,d]
    m=np.zeros((560,560),bool)
    for y in range(405,530):
        x=X[min(max(y-418,0),len(X)-1)]
        if y>513:x=0 if k=='WEST' else 559
        if k=='WEST':m[y,max(0,x-1):]=True
        else:m[y,:x+2]=True
    return m
def wipe(a,f,k):
    b=a.copy();g=cv2.dilate(f.astype(np.uint8),np.ones((9,9),np.uint8))>0;g[:HEM[k]+3]=False;b[g|f]=0;return b
def parts(k):
    a,L=legs(k)
    if k in NEAR:
        assert len(L)==1,(k,len(L));near=L[0]&trace(a,k);nl,_=cut(a,near,k);allm=L[0]
        _,fa=cut(a,L[0],k)
        if k=='WEST':
            b,B=legs('SW');fl,_=cut(b,B[0],'SW');fl=np.roll(np.roll(fl,14,1),-1,0);fl=dark(fl,1.04)
        else:fl=dark(np.roll(nl,(-5,10),(0,1)))
        nl=np.roll(nl,0,1);body=wipe(a,fa,k)
        # 무릎 위 가운데로 모은다
        return body,[('far',fl),('near',nl)]
    assert len(L)==2,(k,len(L))
    A,fa=cut(a,L[0],k);B,fb=cut(a,L[1],k);body=wipe(a,fa|fb,k)
    o=[('l',A),('r',B)]
    if k in('NE',):o=[('l',A),('r',B)]
    if k=='NW':o=[('r',B),('l',A)]
    return body,o
N=16
def frames(k):
    body,L=parts(k);ux,uy=U[k];side=abs(ux)>.9;out=[]
    A=24 if side else 17 if ux else 0;V=0 if side else 7 if ux else 11
    for i in range(N):
        ph=i/N*2*math.pi;acc=np.zeros((560,560,4),np.float32)
        bob=-3.2*abs(math.sin(ph+math.pi/2)) # 두 발이 모일 때 몸이 올라간다
        for j,(n,leg) in enumerate(L):
            q=ph+(math.pi if j else 0);s=math.sin(q);sw=max(0,math.cos(q)) # s: 앞(+)뒤(-)  sw: 앞으로 옮기는 중
            dx=ux*A*s;dy=uy*V*s-(13 if side else 15)*sw**1.2*(1 if uy>=0 else .9)
            kn=ux*(9 if side else 5)*sw
            if k=='WEST':dx+=(-2 if n=='near' else 0)
            acc=over(acc,warp(leg,dx,dy+bob*.0,kn))
        b=premul(body);M=np.float32([[1,0,1.6*math.sin(ph)*(0 if side else 1)],[0,1,bob+1]]);b=cv2.warpAffine(b,M,(560,560),flags=cv2.INTER_LINEAR)
        out.append(unpre(over(acc,b)))
    return out
if __name__=='__main__':
    C=230;o=Image.new('RGB',(C*8,C*8),(120,124,130))
    for r,k in enumerate(D):
        F=frames(k)
        for c in range(8):
            im=Image.fromarray(F[c*2]).resize((C,C),Image.LANCZOS);o.paste(im,(c*C,r*C),im)
    o.crop((0,0,C*8,C*4)).save('shots/kgw1.png');o.crop((0,C*4,C*8,C*8)).save('shots/kgw2.png')
