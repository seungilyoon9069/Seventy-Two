from PIL import Image
import numpy as np, json
from scipy import ndimage as N
from concurrent.futures import ProcessPoolExecutor
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
# name: file, output height
T=dict(bush1=('be181d13',330),bush2=('5bf64514',300),ginkgo1=('b7a0de03',760),cherry1=('aa20bf6c',700),pine1=('d0b41992',640),
 ginkgo2=('c81beb93',760),cherry2=('6f2c958d',720),pine2=('a2373f1d',700),zelk=('7d128305',760),ginkgo3=('6bff7c6a',640),pine3=('9cc235a3',720),plane=('3fc3a007',780))
def go(k):
    f,H=T[k];a=np.asarray(Image.open(U+f+'-image.webp').convert('RGB')).astype(float)
    mx,mn=a.max(2),a.min(2);h=a.shape[0];rows=np.arange(h)[:,None]
    white=(mn>=238)&(mx-mn<9)
    lab,n=N.label(white);sz=N.sum(white,lab,range(n+1));bd=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}
    mean=N.mean(mn,lab,range(n+1));mean=np.nan_to_num(mean)
    hole=np.zeros_like(white)
    for i in range(1,n+1):
        if i in bd or (sz[i]>=(40 if 'bush' in k or 'cherry' in k else 9) and mean[i]>246): hole|=lab==i
    # keep the bright sign plates
    for kk,b in dict(bush1=(1320,880,1510,1030),bush2=(1070,1135,1170,1210),cherry1=(760,910,875,1055)).items():
        if kk==k:
            x0,y0,x1,y1=b;keep=~np.isin(lab,list(bd));hole[y0:y1,x0:x1]&=~keep[y0:y1,x0:x1]
    # pale painted shadow next to the background: spread through light, nearly grey pixels
    shade=(mx-mn<34)&(mn>150)
    if k in('ginkgo1','bush1','bush2','cherry1','ginkgo3'): shade&=(mn>176)
    g=hole.copy()
    for _ in range(90):
        q=g|(N.binary_dilation(g)&shade)
        if q.sum()==g.sum():break
        g=q
    if k=='bush1': g[880:1035,1318:1512]=hole[880:1035,1318:1512]
    if k=='cherry1': g[905:1060,755:880]=hole[905:1060,755:880]; 
    if k.startswith('cherry'): g[:int(h*.76)]=hole[:int(h*.76)]
    if k=='bush2': g[1130:1212,1065:1175]=hole[1130:1212,1065:1175]
    al=(~g).astype(float);lb,m=N.label(al>0,np.ones((3,3)));s=N.sum(al,lb,range(m+1));al[s[lb]<90]=0
    # loose petals and specks far away make the picture box too big: keep only what is near the main body
    ys,xs=np.where(al>0);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    p=np.dstack([a*al[...,None],al*255])[y0:y1,x0:x1];S=H/(y1-y0);w=round((x1-x0)*S)
    q=np.dstack([np.asarray(Image.fromarray(p[...,j].astype('f4'),'F').resize((w,H),Image.LANCZOS)) for j in range(4)])
    A=np.clip(q[...,3],0,255);rgb=np.where(A[...,None]>1,q[...,:3]*255/np.maximum(A,1)[...,None],0)
    Image.fromarray(np.dstack([np.clip(rgb,0,255),A]).astype('u1'),'RGBA').save(f'tree-{k}.webp',quality=88,method=6)
    return k,dict(w=w,h=H,x0=int(x0),y0=int(y0),s=float(S))
if __name__=='__main__':
    with ProcessPoolExecutor(4) as e: info=dict(e.map(go,T))
    json.dump(info,open('trees.json','w'));print(info)
    S=Image.new('RGB',(2700,2500),(86,84,96));x=y=10
    for k in T:
        o=Image.open(f'tree-{k}.webp').convert('RGBA')
        if x+o.width>2690:x=10;y+=790
        S.paste(o,(x,y),o);x+=o.width+15
    S.resize((2025,1875)).save('trees.png')
    # bush without its flower bed, for grass
    a=np.asarray(Image.open('tree-bush1.webp').convert('RGBA')).astype(float);r,g,b,A=[a[...,i] for i in range(4)]
    m=(A>90)&(g>r+4)&(g>b-2)&(np.arange(a.shape[0])[:,None]<262);m=N.binary_closing(m,iterations=3);m=N.binary_opening(m,iterations=2);l,n=N.label(m);z=N.sum(m,l,range(n+1));m=l==z.argmax();m=N.binary_fill_holes(m)
    m[:,316:]&=~(np.arange(a.shape[0])[:,None]>172)
    a[...,3]=A*N.gaussian_filter(m.astype(float),.6);ys,xs=np.where(a[...,3]>20);Image.fromarray(a[ys.min():ys.max()+1,xs.min():xs.max()+1].astype('u1'),'RGBA').save('tree-bush3.webp',quality=88,method=6)
    # seamless lawn: level out the big light/dark patches, blend top to bottom, mirror left to right
    q=np.asarray(Image.open(U+'a688b948-image.webp').convert('RGB')).astype(float)[256:1346,254:1346]
    low=np.dstack([N.gaussian_filter(q[...,i],95,mode='reflect') for i in range(3)]);q=np.clip(q*(1+(low.mean((0,1))/low-1)*.85),0,255)
    L=970;f=q.shape[0]-L;w=np.linspace(0,1,f)[:,None,None];t=q[:L].copy();t[:f]=q[:f]*w+q[L:L+f]*(1-w)
    t=np.asarray(Image.fromarray(t.astype('u1')).resize((512,456),Image.LANCZOS)).astype(float);t=np.concatenate([t,t[:,::-1]],1)
    Image.fromarray(t.astype('u1')).save('lawn.webp',quality=86,method=6)
    o=Image.open('lawn.webp');P=Image.new('RGB',(2048,912+330),(120,110,100));[P.paste(o,(x,y)) for x in(0,1024) for y in(0,456)];z=Image.open('tree-bush3.webp');P.paste(z,(20,920),z);P.save('lawn.png')
