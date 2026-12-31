from PIL import Image
import numpy as np, json
from scipy import ndimage as N
from concurrent.futures import ProcessPoolExecutor
from trees import U
T=dict(vend_ice=('f52b037c',430),vend_ramen=('18893c27',450),vend_snack=('54023fb0',440),bin_street=('ef441942',240),bin_park=('da622c60',250),bin_metro=('ced3e23b',240))
def go(k):
    f,H=T[k];a=np.asarray(Image.open(U+f+'-image.webp').convert('RGB')).astype(float);mx,mn=a.max(2),a.min(2)
    lab,n=N.label((mn>=238)&(mx-mn<9));bd=np.setdiff1d(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]),[0]);hole=np.isin(lab,bd)
    h=a.shape[0];row=np.arange(h)[:,None]
    shade=(mx-mn<48)&(mn>125)&(row>h*.68)   # soft ground shadow; the dark outline stops the spread
    g=hole.copy()
    for _ in range(120):
        q=g|(N.binary_dilation(g)&shade)
        if q.sum()==g.sum():break
        g=q
    al=(~g).astype(float);lb,m=N.label(al>0);s=N.sum(al,lb,range(m+1));al=(lb==s.argmax()).astype(float)
    ys,xs=np.where(al>0);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;w=round((x1-x0)*H/(y1-y0));p=np.dstack([a*al[...,None],al*255])[y0:y1,x0:x1]
    q=np.dstack([np.asarray(Image.fromarray(p[...,j].astype('f4'),'F').resize((w,H),Image.LANCZOS)) for j in range(4)]);A=np.clip(q[...,3],0,255);rgb=np.where(A[...,None]>1,q[...,:3]*255/np.maximum(A,1)[...,None],0)
    Image.fromarray(np.dstack([np.clip(rgb,0,255),A]).astype('u1'),'RGBA').save(f'{k}.webp',quality=90,method=6);return k,[w,H]
if __name__=='__main__':
    with ProcessPoolExecutor(4) as e: i=dict(e.map(go,T))
    print(i);json.dump(i,open('goods.json','w'));S=Image.new('RGB',(2000,470),(150,120,110));x=5
    for k in T:
        o=Image.open(k+'.webp');S.paste(o,(x,8),o);x+=o.width+12
    S.save('goods.png')
