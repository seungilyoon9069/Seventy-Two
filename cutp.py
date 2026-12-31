import numpy as np,sys
from PIL import Image
from scipy import ndimage as N
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float);print(a.shape)
m=np.minimum(a[...,0],a[...,2])-a[...,1]
bg=m>95;near=N.distance_transform_edt(~bg)<6*a.shape[1]/2000
al=np.where(near|bg,1-np.clip(m,0,235)/235,1.);al[al<.06]=0
c=a.copy();e=al[...,None];B=np.array([255,0,255.]);k=(near&(al>0));c[k]=np.clip((a[k]-(1-e[k])*B)/np.maximum(e[k],.06),0,255)
s=near&(np.minimum(c[...,0],c[...,2])>c[...,1]+18);t=np.minimum(c[...,0],c[...,2])-c[...,1]-18;c[...,0][s]-=t[s];c[...,2][s]-=t[s]
o=np.dstack([c,al*255]).clip(0,255).astype('uint8')
L,n=N.label(al>.3);z=N.sum(al>.3,L,range(1,n+1));I=[i+1 for i in np.argsort(-z)[:5]]
S=N.find_objects(L);B=sorted([S[i-1] for i in I],key=lambda s:s[1].start)
for i,b in enumerate(B):
    y0,y1,x0,x1=b[0].start-8,b[0].stop+8,b[1].start-10,b[1].stop+10;print(i,x0,y0,x1-x0,y1-y0);Image.fromarray(o[max(0,y0):y1,max(0,x0):x1]).save(f'wk/robber/v{i}.png')
