exec(open('lucq2.py').read().split("O=Image")[0])
from scipy.ndimage import map_coordinates,gaussian_filter,grey_dilation
cell=lambda i:A[i//4*400:i//4*400+400,i%4*400:i%4*400+400]/255
pm=lambda q:np.dstack([q[...,:3]*q[...,3:],q[...,3]])
F=[pm(cell(i)) for i in range(12)]
# 바닥 원판: 연기를 뺀 마지막 장
D=F[11].copy();yy,xx=np.mgrid[0:400,0:400];e=((xx-200)/186)**2+((yy-260)/118)**2
D*=np.clip((1.08-e)/.08,0,1)[...,None]
# 타는 장면에서 원판을 뺀 불꽃과 연기
OUT=np.clip((.5-grey_dilation(D[...,3],(13,13)))/.4,0,1)
def over(f):
    m=np.clip((gaussian_filter((f[...,:3].max(2)-D[...,:3].max(2)),1.2)-.1)/.2,0,1)
    m=np.maximum(m,OUT*np.clip((292-yy)/12,0,1));return f*m[...,None]
L=[over(F[i]) for i in(3,4,5,6,7,6,5,4)]
rng=np.random.default_rng(4);P=100;N=16
def noise(sx,sy):
    n=rng.standard_normal((400,480));n=gaussian_filter(n,(sy,sx),mode='wrap');return n/n.std()
n1,n2,n3=noise(16,11),noise(11,16),noise(26,26)
def samp(n,sh):return n[np.ix_((np.arange(400)+sh)%400,np.arange(400))]
out=[]
for t in range(N):
    p=t/N;q=p*len(L);i=int(q);w=q-i;w=w*w*(3-2*w);S=L[i%8]*(1-w)+L[(i+1)%8]*w
    # 위로 흐르는 일렁임. 한 바퀴에 딱 이어진다
    s=int(round(p*400));a1=samp(n1,s);a2=samp(n2,s);a3=samp(n3,s)
    g=np.clip((345-yy)/60,.15,1)
    dx=(a1*4.2+a3*3)*g;dy=(a2*8+3*np.sin(2*np.pi*(p*2+xx/90)))*g
    W=np.dstack([map_coordinates(S[...,c],[yy+dy,xx+dx],order=1,mode='constant') for c in range(4)])
    fl_=np.clip((W[...,:3].max(2)-.45)/.3,0,1)[...,None]
    W[...,:3]*=1+fl_*(.07*np.sin(2*np.pi*(p*3+xx[...,None]/70)));out.append(W)
cells=[F[0],F[1],F[2],F[8],F[9],F[10],F[11],D]+out
G=np.zeros((2400,1600,4))
for i,q in enumerate(cells):
    al=q[...,3:].clip(0,1);G[i//4*400:i//4*400+400,i%4*400:i%4*400+400]=np.dstack([np.where(al>.01,q[...,:3]/np.maximum(al,.01),0).clip(0,1),al])
O=Image.fromarray((G*255).round().astype('uint8'),'RGBA').resize((1280,1920),Image.LANCZOS)
O.save('st/demon/assets/luc-q-v2.webp',quality=84,method=6)
g=Image.new('RGB',(1280,1920),(120,130,120));g.paste(O,(0,0),O);g.save('shots/lq.png')
