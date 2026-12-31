import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
a=np.asarray(Image.open('/root/.claude/projects/-home-user/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/tool-results/image-444e988b84a9623150191de935d6c71bf1de1010e96a3cfc8fc1d86d20e703a2.webp').convert('RGB')).astype(int)
light=(a.min(2)>=241);lab,n=nd.label(light);e=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0};ob=nd.find_objects(lab);sz=nd.sum(light,lab,range(1,n+1))
for i,s in enumerate(ob):
    h,w=s[0].stop-s[0].start,s[1].stop-s[1].start;x,y=s[1].start,s[0].start
    if sz[i]>14 and h>3 and w>3 and((x<228 and y>660)or(x>1530 and y>740)or(630<x<670 and 370<y<420)or(1190<x<1290 and 320<y<345)):e.add(i+1)
bg=np.isin(lab,list(e))
al=nd.binary_erosion(~bg,iterations=1);l2,m=nd.label(nd.binary_dilation(al,iterations=3));z=nd.sum(al,l2,range(1,m+1));al&=np.isin(l2,1+np.nonzero(z>4000)[0])
al=np.asarray(Image.fromarray((al*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7)))
im=Image.fromarray(np.dstack([a.astype('uint8'),al]));im=im.crop(im.getbbox()).resize((1300,747),Image.LANCZOS);im.save('st/demon/assets/bld-villa-v1.webp',quality=86,method=6)
q=Image.new('RGB',im.size,(90,140,70));q.paste(im,(0,0),im);q.save('shots/vout.png')
