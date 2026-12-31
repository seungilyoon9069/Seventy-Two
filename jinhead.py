import cv2,numpy as np,json,sys
from multiprocessing import Pool
A="st/demon/assets/";J=json.loads(open("jin0.json").read()) if 0 else json.load(open(A+"jin-at-v1.json"))
G=1.28;BV=.86;HD=80;EN=128;R0,R1=62,84;P=24
def load(f):
    im=cv2.imread(f,cv2.IMREAD_UNCHANGED).astype(np.float32);im[...,:3]*=im[...,3:]/255;return im
def g(t,a,b):
    u=np.clip((t-HD)/(EN-HD),0,1);u=u*u*(3-2*u);return a+(b-a)*u
ts=np.arange(-140,420,.25);V=np.cumsum(g(ts,G,BV))*.25
V-=np.interp(0,ts,V)                       # 정수리부터의 새 거리
def head(im,c):
    q=im[c[1]:c[1]+c[3],c[0]:c[0]+c[2]];a=q[...,3]>150
    m=(a&(q[...,:3].min(2)>118)).astype(np.uint8)       # 은발
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(m)
    k=1+s[1:,4].argmax();m=l==k;w=m.sum(1);T=int(np.argmax(w>26));T0=T
    while T>0 and w[T-1]>3:T-=1
    xs=[];
    for y in range(T0+8,T0+40):
        z=np.where(m[y])[0];
        if len(z):xs.append((z[0]+z[-1])/2)
    return float(np.median(xs))+c[4],T+c[5]
def hx(d):                                   # 새 좌우 거리 -> 옛 거리
    pass
def fwd(x,y,cx,T):
    t=y-T;H=np.interp(-T,ts,V);y2=np.interp(t,ts,V)-H;k=g(t,G,1.)
    d=x-cx;e=np.abs(d);return cx+np.sign(d)*(e+(k-1)*np.minimum(e,R0+(R1-R0)*.5*(1-np.exp(-np.maximum(e-R0,0)/((R1-R0)*.5))))),y2
def warp(im,c,cx,T):
    x0,x1=int(c[4])-P,int(c[4]+c[2])+P;H=np.interp(-T,ts,V);y0=int(np.floor(np.interp(c[5]-T,ts,V)-H))-2;y1=int(np.ceil(np.interp(c[5]+c[3]-T,ts,V)-H))+2
    ys=np.arange(y0,y1)+.5;t=np.interp(ys+H,V,ts);k=g(t,G,1.);xs=np.arange(x0,x1)+.5
    e=np.arange(0,900,.5);es=np.minimum(e,R0+(R1-R0)*.5*(1-np.exp(-np.maximum(e-R0,0)/((R1-R0)*.5))))
    mx=np.zeros((len(ys),len(xs)),np.float32);my=np.repeat((t+T-c[5]-.5)[:,None],len(xs),1).astype(np.float32)
    d=xs-cx
    for i in range(len(ys)):mx[i]=cx+np.sign(d)*np.interp(np.abs(d),e+(k[i]-1)*es,e)-c[4]-.5
    q=im[c[1]:c[1]+c[3],c[0]:c[0]+c[2]];o=np.clip(cv2.remap(q,mx,my,cv2.INTER_CUBIC,borderValue=(0,0,0,0)),0,255)
    z=np.where(o[...,3]>6);a,b,f,h=z[0].min(),z[0].max()+1,z[1].min(),z[1].max()+1
    return o[a:b,f:h],float(x0+f),float(y0+a)
def sheet(src,lists,out,W):
    im=load(src);u={}
    for L in lists:
        hs=[head(im,c) for c in L];n=len(hs)
        for i,c in enumerate(L):
            S=hs[max(0,i-3):i+4] if n>10 else [hs[i]]
            cx,T=np.median([s[0] for s in S]),hs[i][1]
            u.setdefault(tuple(c),(warp(im,c,cx,T),cx,T))
    x=y=h=0;pos={}
    for c in sorted(u,key=lambda c:-u[c][0][0].shape[0]):
        q=u[c][0][0]
        if x+q.shape[1]>W:x=0;y+=h+2;h=0
        pos[c]=(x,y);x+=q.shape[1]+2;h=max(h,q.shape[0])
    S=np.zeros((y+h,W,4),np.float32)
    for c,(a,b) in pos.items():
        q=u[c][0][0];S[b:b+q.shape[0],a:a+q.shape[1]]=q
    al=S[...,3:];S[...,:3]=np.where(al>0,S[...,:3]*255/np.maximum(al,1),0);S=np.clip(S+.5,0,255).astype(np.uint8)
    from PIL import Image
    Image.fromarray(cv2.cvtColor(S,cv2.COLOR_BGRA2RGBA)).save(out,quality=90,method=4)
    return [[[*pos[tuple(c)],u[tuple(c)][0][0].shape[1],u[tuple(c)][0][0].shape[0],round(u[tuple(c)][0][1],1),round(u[tuple(c)][0][2],1)] for c in L] for L in lists],[[u[tuple(c)][1:] for c in L] for L in lists]
def job(r):
    if r==8:return sheet(A+"folk8-m-jin-v1.webp",J['b'],A+"folk8-m-jin-v2.webp",1900)
    return sheet(A+f"jin-atk-{r}-v1.webp",[J['a'][r]],A+f"jin-atk-{r}-v2.webp",2040)
if __name__=="__main__":
    TT=[0,71,142,214,285,344,403,462,521,580,636,692,748,803,859,915,968,1020,1072,1125,1178,1230,1285,1340,1395,1450,1505,1560,1609,1658,1708,1757,1806,1855,1912,1970,2028,2085,2142,2200,2269,2338,2408,2477,2546,2615]
    C=[.285,.58,.915,1.23,1.56,1.855,2.2,2.615]
    with Pool(4) as p:R=p.map(job,range(9),1)
    O={"b":R[8][0],"a":[R[r][0][0] for r in range(8)],"m":[]}
    for r in range(8):
        M=[]
        for i,m in enumerate(J['m'][r]):
            k=max(j for j,t in enumerate(TT) if t<=C[i]*1000+.5);cx,T=R[r][1][0][k];x,y=fwd(m[0],-m[1],cx,T);M.append([round(float(x)),round(float(-y))])
        O["m"].append(M)
    json.dump(O,open(A+"jin-at-v2.json","w"),separators=(",",":"))
    print(O['m'][2],J['m'][2]);print([[round(c) for c in np.ptp([h for h in R[r][1][0]],axis=0)] for r in range(8)])
    from PIL import Image
    S=Image.new("RGB",(1980,9*300),(110,115,125))
    for r in range(8):
        im=Image.open(A+f"jin-atk-{r}-v2.webp").convert("RGBA");print(im.size,end=" ")
        for j,k in enumerate([0,3,6,12,30,44,50,56,60]):
            c=O['a'][r][k];q=im.crop((c[0],c[1],c[0]+c[2],c[1]+c[3]));S.paste(q,(110+j*220+int(c[4]),r*300+290+int(c[5])),q)
    im=Image.open(A+"folk8-m-jin-v2.webp")
    for r in range(8):
        c=O['b'][r][0];q=im.crop((c[0],c[1],c[0]+c[2],c[1]+c[3]));S.paste(q,(110+r*220+int(c[4]),8*300+290+int(c[5])),q)
    S.save("osheet.png")
