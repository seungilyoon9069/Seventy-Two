import numpy as np,json
from PIL import Image
from scipy import ndimage as N
import cv2
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
def key(f):
    a=np.asarray(Image.open(U+f).convert('RGB')).astype(float);R,G,B=a[...,0],a[...,1],a[...,2]
    bg=np.median(a[:40].reshape(-1,3),0);full=bg[1]-max(bg[0],bg[2]);ex=G-np.maximum(R,B)
    low=(R<G*.42)&(G>60) # 초록 바탕과 그 그림자
    al=1-np.clip(ex/(full*.72),0,1);al=np.where(low&(ex>full*.3),0,al);al=np.where(al<.12,0,al)
    al=np.where((R<G*.3)&(G>90),0,al)
    e=np.maximum(al,.25)[...,None];c=np.where((al<1)[...,None],np.clip((a-(1-al[...,None])*bg)/e,0,255),a)
    t=c[...,1]-np.maximum(c[...,0],c[...,2]);yel=(c[...,0]>120)&(c[...,2]<c[...,0]*.75)
    s=(t>0)&~(yel&(al>=1));c[...,1][s]-=t[s]
    q=(c[...,1]>c[...,0]+10)&(c[...,2]<c[...,1]+4)&(c.max(-1)<215);c[...,1][q]=c[...,0][q]+6;c[...,2][q]=np.minimum(c[...,2][q],c[...,0][q]+18)
    return np.dstack([c,al*255])
if __name__=='__main__':
    st=[key(f) for f in('bf1fb224-image.jpg','415b6176-image.jpg','78454cb2-image.webp','9a06bd51-image.png')]
    sp=[key(f) for f in('5debc293-image.webp','ecee50a6-image.webp','50180efc-image.webp','8401426e-image.webp')]
    np.savez_compressed('ffkey.npz',**{f's{i}':v.astype('uint8') for i,v in enumerate(st)},**{f'p{i}':v.astype('uint8') for i,v in enumerate(sp)})
    b=Image.new('RGB',(2000,1000),(70,60,90))
    for j,L in enumerate((st,sp)):
        for i,v in enumerate(L):
            im=Image.fromarray(v.clip(0,255).astype('uint8')).resize((500,500),Image.LANCZOS);b.paste(im,(i*500,j*500),im)
    b.save('shots/ffkey.png')
