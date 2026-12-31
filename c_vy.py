import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
a=np.asarray(Image.open('/root/.claude/projects/-home-user/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/tool-results/image-de3aa83621105a62f033b97eea33605ed9157fc6995ed432568d7cf44094300e.webp').convert('RGB')).astype(int);print(a.shape)
l=a.min(2)>=238;lab,n=nd.label(l);e=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}
ob=nd.find_objects(lab);sz=nd.sum(l,lab,range(1,n+1))
for i,s in enumerate(ob):
    x,X=s[1].start,s[1].stop
    if sz[i]>12 and(X<160 or x>1440):e.add(i+1)
bg=nd.binary_dilation(np.isin(lab,list(e)),iterations=2)
o=a.copy();o[bg]=(28,26,38);l2=a.min(2)>=228;lb,n2=nd.label(l2);o2=nd.find_objects(lb);s2=nd.sum(l2,lb,range(1,n2+1))
for i,s in enumerate(o2):
    x,y=(s[1].start+s[1].stop)/2,(s[0].start+s[0].stop)/2
    if s2[i]<8:continue
    for (X0,Y0,X1,Y1),c in (((60,140,325,365),(24,34,24)),((60,715,260,900),(24,34,24)),((60,1180,220,1400),(24,34,24)),((1285,220,1545,440),(24,34,24)),((1395,1075,1530,1270),(24,34,24)),((250,412,436,560),(172,156,146))):
        if X0<x<X1 and Y0<y<Y1:o[nd.binary_dilation(lb==i+1,iterations=2)]=c
im=Image.fromarray(o.astype('uint8'));im=im.crop((60,70,1545,1515));print(im.size);im.save('wk/v3c.png')
