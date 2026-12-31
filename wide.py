import numpy as np,cv2,json
from PIL import Image
from scipy import ndimage as nd
def widen(n,a,w,h,esc,lf,seeds=(),block=(),T=13.0):
    """a: 통로 마스크(w×h). 같은 바닥으로 이어지는 빈 곳을 넓힌다"""
    s=cv2.cvtColor(np.array(Image.open(f'dp/{n}x4.png').convert('RGB').resize((w,h),Image.LANCZOS)),cv2.COLOR_RGB2BGR)
    b=cv2.bilateralFilter(s,9,28,7);L=cv2.cvtColor(b.astype('f4')/255,cv2.COLOR_BGR2LAB)
    gx=np.sqrt(sum(cv2.Sobel(L[...,i],cv2.CV_32F,1,0,ksize=3)**2+cv2.Sobel(L[...,i],cv2.CV_32F,0,1,ksize=3)**2 for i in range(3)))/8
    smooth=cv2.GaussianBlur(gx,(0,0),2.2)
    lane=cv2.erode((a>128).astype('u1'),np.ones((9,9),'u1'))>0
    for x,y,r in seeds:cv2.circle(a_:=np.zeros_like(a,dtype='u1'),(int(x),int(y)),int(r),1,-1);lane|=a_>0
    P=L[lane&(smooth<2.2)].reshape(-1,3)
    if len(P)<50:return a
    P=P[np.random.default_rng(1).permutation(len(P))[:20000]]
    _,lb,ce=cv2.kmeans(P.astype('f4'),10,None,(3,30,.5),2,cv2.KMEANS_PP_CENTERS);sh=np.bincount(lb.ravel(),minlength=10)/len(P)
    D=np.min([np.sqrt(((L-c)*[1.0,1.4,1.4])**2@np.ones(3)) for c,q in zip(ce,sh) if q>.03],0)
    F=(D<T)&(smooth<3.4)
    F=cv2.morphologyEx(F.astype('u1'),cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(9,9)))
    for e in esc:
        x0,x1=sorted((e[2],e[4]));y0,y1=sorted((e[3],e[5]));cv2.line(F,(int(e[2]),int(e[3])),(int(e[4]),int(e[5])),0,56)
    cv2.rectangle(F,(int(lf[0]-42),int(lf[1]-125)),(int(lf[0]+42),int(lf[1]+2)),0,-1)
    for x0,y0,x1,y1 in block:F[int(y0):int(y1),int(x0):int(x1)]=0
    # 사람 폭보다 좁은 틈은 버린다
    F=cv2.morphologyEx(F,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(21,21)))
    U=F|(a>128);lab,c=nd.label(U);keep=np.unique(lab[a>128]);U=np.isin(lab,keep[keep>0])
    return np.where(U,255,0).astype('u1')
