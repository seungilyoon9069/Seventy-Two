import numpy as np,cv2,json,sys
from PIL import Image
from scipy import ndimage as nd
D=json.load(open('dept.json'))
def prep(n):
    w,h=D[n]['wh'];s=cv2.cvtColor(np.array(Image.open(f'dp/{n}x4.png').convert('RGB').resize((w,h),1)),cv2.COLOR_RGB2BGR)
    b=cv2.bilateralFilter(s,9,28,7);L=cv2.cvtColor(b.astype('f4')/255,cv2.COLOR_BGR2LAB)
    g=np.sqrt(sum(cv2.Sobel(L[...,i],cv2.CV_32F,1,0,ksize=3)**2+cv2.Sobel(L[...,i],cv2.CV_32F,0,1,ksize=3)**2 for i in range(3)))/8
    return s,L,cv2.GaussianBlur(g,(0,0),2.2)
def comps(n):
    s,L,sm=prep(n);h,w=sm.shape;ok=sm<3.6;P=L[ok];P=P[np.random.default_rng(2).permutation(len(P))[:30000]]*[.8,1.4,1.4]
    cv2.setRNGSeed(3);_,_,ce=cv2.kmeans(P.astype('f4'),12,None,(3,40,.3),3,cv2.KMEANS_PP_CENTERS)
    q=np.argmin(((L[:,:,None]*np.float32([.8,1.4,1.4])-ce[None,None])**2).sum(-1),-1).astype('u1')
    lab=np.zeros((h,w),'i4');c=0;A=np.zeros((h+0,w),bool)
    for s0 in D[n]['s']:A[s0[1]:s0[3],s0[0]:s0[2]]=1  # 지금 막힌 곳
    out=[]
    for i in range(12):
        F=((q==i)&ok&A).astype('u1');F=cv2.morphologyEx(F,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(7,7)));F=cv2.morphologyEx(F,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(17,17)))
        l,m=nd.label(F)
        for j in range(1,m+1):
            z=l==j;a=z.sum()
            if a>900:c+=1;lab[z&(lab==0)]=c;out.append((c,int(a)))
    return s,lab,A
def draw(n):
    s,lab,A=comps(n);np.save(f'dp/lab{n}.npy',lab.astype('i2'));v=s.astype('f4')
    rng=np.random.default_rng(5);C=rng.integers(60,255,(lab.max()+1,3)).astype('f4')
    m=lab>0;v[m]=v[m]*.6+C[lab[m]]*.4;f=~A;v[f]=v[f]*.45+np.float32([120,255,0])*.35;v=v.clip(0,255).astype('u1')
    for i in range(1,lab.max()+1):
        d=cv2.distanceTransform((lab==i).astype('u1'),2,3);y,x=np.unravel_index(d.argmax(),d.shape);t=str(i)
        cv2.putText(v,t,(x-7*len(t),y+7),0,.62,(0,0,0),5);cv2.putText(v,t,(x-7*len(t),y+7),0,.62,(255,255,255),2)
    cv2.imwrite(f'shots/l_{n}.png',v);return n,lab.max()
if __name__=='__main__':
    from multiprocessing import Pool
    with Pool(2) as p:print(p.map(draw,sys.argv[1:]))
