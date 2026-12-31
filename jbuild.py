import numpy as np,cv2,json
from PIL import Image
from jkey import D
S=262/1019
def pm(shape,p):
    m=np.zeros(shape,np.uint8);cv2.fillPoly(m,[np.array(p,np.int32)],255);return m>0
def fill(k,hole,sil):
    """팔이나 도끼를 들어낸 자리: 몸이 있어야 할 곳(sil)은 둘레 색으로 메우고 나머지는 비운다"""
    o=k.copy();o[hole]=0
    if sil is not None:
        m=(hole&sil).astype(np.uint8);
        if m.any():
            src=k[...,:3].copy();bad=((hole&~sil)|(k[...,3]<40)&~sil).astype(np.uint8);src[bad>0]=(22,18,18)
            q=cv2.inpaint(src,m,9,cv2.INPAINT_TELEA);mm=m>0;o[mm,:3]=q[mm];o[mm,3]=255
            e=cv2.dilate((~sil).astype(np.uint8),np.ones((9,9)))>0;e&=mm;o[e,:3]=(16,13,13) # 바깥 선
    return o
def over(a,b):
    A=a[...,3:].astype(float)/255;B=b[...,3:].astype(float)/255;o=A+B*(1-A);c=np.where(o>0,(a[...,:3]*A+b[...,:3]*B*(1-A))/np.maximum(o,1e-6),0);return np.dstack([c,o*255]).clip(0,255).astype(np.uint8)
P=700 # 휘두르는 팔이 잘리지 않게 넓힌 여백
def pad(k):return np.pad(k,((P,P),(P,P),(0,0)))
def rot(k,piv,deg):
    M=cv2.getRotationMatrix2D((piv[0]+P,piv[1]+P),deg,1);p=k.astype(np.float32);p[...,:3]*=p[...,3:]/255
    q=cv2.warpAffine(p,M,(k.shape[1],k.shape[0]),flags=cv2.INTER_AREA);al=np.maximum(q[...,3:],1);q[...,:3]=q[...,:3]*255/al;return q.clip(0,255).astype(np.uint8)
C={'jangcheon':dict(
 SW=dict(arm=[(180,430),(216,455),(214,520),(206,580),(203,640),(198,690),(214,715),(214,800),(192,960),(0,985),(0,700),(130,650)],piv=(200,485),a=(-120,-62,-18),front=0),
 WEST=dict(arm=[(205,470),(210,500),(207,560),(202,640),(202,700),(214,715),(214,800),(196,960),(0,985),(0,700),(130,650)],piv=(208,510),a=(-128,-66,-20),front=0),
 NORTH=dict(arm=[(412,440),(402,500),(398,560),(391,640),(388,690),(388,830),(430,975),(561,975),(561,440)],piv=(412,490),a=(35,112,140),front=0),
 NE=dict(arm=[(372,436),(345,455),(325,520),(330,590),(348,650),(357,690),(300,690),(300,750),(362,800),(396,985),(561,985),(561,436)],piv=(368,480),a=(140,72,25),front=1,sil=[(300,430),(366,436),(376,500),(364,600),(358,668),(352,672),(352,900),(290,900)])),
'yuseongrak':dict(
 SW=dict(arm=[(100,425),(119,450),(117,520),(112,600),(104,690),(100,720),(100,800),(0,800),(0,425)],piv=(112,475),a=(28,-80,-35),front=0),
 WEST=dict(arm=[(300,395),(262,420),(252,460),(260,540),(250,640),(232,700),(208,730),(208,800),(290,800),(340,730),(400,395)],piv=(296,450),a=(38,-90,-40),front=1,sil=[(200,395),(300,404),(322,440),(322,500),(312,600),(306,700),(300,722),(278,735),(280,830),(200,830)]),
 NORTH=dict(arm=[(345,405),(328,450),(318,510),(309,580),(312,640),(320,700),(313,730),(313,800),(419,800),(419,405)],piv=(346,455),a=(-12,128,60),front=0),
 NE=dict(arm=[(300,415),(276,450),(264,520),(268,600),(292,680),(316,730),(316,800),(419,800),(419,415)],piv=(302,460),a=(-22,98,40),front=1,sil=[(240,405),(306,418),(318,470),(312,560),(312,640),(318,735),(240,735)]))}
# 팔은 온전히 보이는 NE 그림의 것을 모든 방향에 쓴다 (왼쪽을 볼 때는 뒤집는다)
ARMP={'jangcheon':([(380,430),(345,445),(325,520),(330,590),(348,650),(357,690),(367,724),(334,699),(320,696),(303,722),(306,740),(368,780),(384,806),(396,985),(561,985),(561,430)],(368,482),46),
 'yuseongrak':([(306,412),(276,440),(264,520),(268,600),(292,680),(318,728),(318,800),(419,800),(419,412)],(303,462),44)}
SW={'jangcheon':dict(SW=((226,484),(150,72,25),0),WEST=((236,488),(150,72,25),0),NORTH=((392,486),(150,104,55),0),NE=((368,482),(140,72,25),1)),
 'yuseongrak':dict(SW=((132,470),(12,84,36),0),WEST=((288,456),(-40,84,36),1),NORTH=((340,460),(14,112,50),0),NE=((302,460),(-22,90,40),1))}
def armof(n):
    p,v,r=ARMP[n];k=np.load(f'jcz/{n}-NE.npy');m=pm(k.shape[:2],p);yy,xx=np.mgrid[:k.shape[0],:k.shape[1]];m&=(yy>v[1])|((xx-v[0])**2+(yy-v[1])**2<r*r);o=k.copy();o[~m]=0;return o,v
AX={'SW':([(0,700),(206,760),(200,985),(0,985)],None),'SOUTH':([(0,700),(206,760),(200,985),(0,985)],None),'WEST':([(0,700),(206,760),(200,985),(0,985)],None),
 'NORTH':([(402,700),(561,700),(561,985),(404,985)],None),'NE':([(372,700),(561,700),(561,985),(380,985)],None),
 'EAST':([(250,745),(290,770),(388,785),(452,820),(440,890),(400,962),(372,950),(312,889),(340,870),(356,845),(262,800)],[(238,745),(392,745),(388,800),(374,860),(372,925),(372,965),(345,965),(308,965),(308,925),(306,850),(316,800),(300,860),(286,925),(238,925)]),
 'NW':([(299,790),(330,790),(346,800),(350,852),(362,900),(366,915),(330,952),(312,948),(299,880)],None)}
def cellof(k):
    al=k[...,3]>60;ys,xs=np.where(al);b=ys.max();f=xs[ys>b-150];return (f.min()+f.max())/2,b
def build(n):
    c=C[n];K={d:np.load(f'jcz/{n}-{d}.npy') for d in D};R={}
    for d in D:
        k=K[d];cx,b=cellof(k);L=[pad(k)]
        if n=='jangcheon':
            d0={'SE':'SW'}.get(d,d);k0=K[d0];hip=b-round((b-45)*.268);poly,sil=AX[d0];m=pm(k0.shape[:2],poly);m[:hip]=False
            if d0=='EAST': m=cv2.dilate(m.astype(np.uint8),np.ones((5,5)))>0;m[:hip]=False
            ax=k0.copy();ax[~m]=0;bd=fill(k0,m,pm(k0.shape[:2],sil) if sil else None)
            if d=='SE':ax,bd=ax[:,::-1],bd[:,::-1]
            L+=[pad(bd),pad(ax)]
        else:L+=[None,None]
        d0={'SOUTH':'SW','SE':'SW','EAST':'WEST','NW':'NE'}.get(d,d);q=c[d0];k0=K[d0];m=pm(k0.shape[:2],q['arm']);piv,ang,front=SW[n][d0];lf=d0 in('SW','WEST')
        body=pad(fill(k0,m,pm(k0.shape[:2],q['sil']) if 'sil' in q else None));arm,v=armof(n);W0=arm.shape[1]
        if lf:arm=arm[:,::-1];v=(W0-1-v[0],v[1])
        arm=pad(arm);M=np.float32([[1,0,piv[0]-v[0]],[0,1,piv[1]-v[1]]]);arm=cv2.warpAffine(arm,M,(arm.shape[1],arm.shape[0]),flags=cv2.INTER_NEAREST);fl=d in('SE','EAST','NW')
        for a in(ang[1],ang[0],ang[2]):
            r=rot(arm,piv,-a if lf else a);f=over(r,body) if front else over(body,r);L.append(f[:,::-1] if fl else f)
        cx0,b0=cellof(k0);cx0=(k0.shape[1]-1-cx0) if fl else cx0
        R[d]=[(f,(cx if i<3 else cx0)+P,(b if i<3 else b0)+P) for i,f in enumerate(L)]
    return R
W=1400
def atlas(n,name,w,h,base):
    R=build(n);A=[];T=[];x=y=rh=0
    for d in D:
        row=[]
        for t in R[d]:
            f,cx,b=t
            if f is None:row.append(None);continue
            ys,xs=np.where(f[...,3]>8);x0,x1,y0,y1=xs.min()-4,xs.max()+5,ys.min()-4,ys.max()+5
            im=Image.fromarray(f[y0:y1,x0:x1]).convert('RGBa');s=(max(1,round((x1-x0)*S)),max(1,round((y1-y0)*S)));q=np.array(im.resize(s,Image.LANCZOS).convert('RGBA'));q[q[...,3]<10]=0
            if x+s[0]>W:x=0;y+=rh+2;rh=0
            A.append((q,x,y));row.append([x,y,s[0],s[1],round((x0-cx)*S+w/2,1),round((y0-b)*S+h-base,1)]);x+=s[0]+2;rh=max(rh,s[1])
        T.append([r or row[0] for r in row])
    o=np.zeros((y+rh,W,4),np.uint8)
    for q,X,Y in A:o[Y:Y+q.shape[0],X:X+q.shape[1]]=q
    Image.fromarray(o).save(f'st/demon/assets/folk8-n-{name}-v1.webp',quality=90,method=6,alpha_quality=95);print(name,o.shape)
    # 확인 그림
    v=Image.new('RGB',(8*330,4*300),(120,124,130));im=Image.fromarray(o)
    for r in range(8):
        for i,f in enumerate((2,3,4,5)):
            q=T[r][f];p=im.crop((q[0],q[1],q[0]+q[2],q[1]+q[3]));v.paste(p,(int(r*330+165-w/2+q[4]),int(i*300+5+q[5])),p)
    v.save(f'shots/a-{name}.png');return T
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(2) as e:
        a=e.submit(atlas,'jangcheon','jang',170,290,9);b=e.submit(atlas,'yuseongrak','seong',140,290,9);json.dump({'jang':a.result(),'seong':b.result()},open('jt.json','w'),separators=(',',':'))
