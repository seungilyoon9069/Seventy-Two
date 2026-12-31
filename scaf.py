from PIL import Image
import numpy as np
from scipy.ndimage import label,gaussian_filter
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
p=np.asarray(Image.open(U+'d62ed354-image.webp').convert('RGB')).astype(float)
mn=p.min(2);mx=p.max(2);sat=mx-mn;g=(p[...,1]-np.maximum(p[...,0],p[...,2]))
a=np.clip((250-mn)/250,0,1);C=np.clip((p-(1-a[...,None])*255)/np.maximum(a[...,None],.02),0,255)
green=np.clip((g-6)/14,0,1);solid=np.clip((246-mn)/26,0,1)
band=(green>.5)&(mn>18)
A=solid*(1-green)+np.clip(a*.66,0,1)*green;K=p*(1-green[...,None])+(C*.45+p*.55)*green[...,None]
yy=np.mgrid[0:1344,0:1792][0];sh=(yy>1236)&(sat<14)&(mn>196);A[sh]*=.0
o=np.dstack([K,A*255]).clip(0,255).astype('uint8');Image.fromarray(o,'RGBA').resize((1075,806),Image.LANCZOS).save('st/demon/assets/scaffold-v1.webp',quality=90)
def white(f,name,w):
    q=np.asarray(Image.open(U+f).convert('RGB')).astype(float);m=q.min(2);l,_=label(m>236);e=np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]);bg=np.isin(l,e[e>0])
    # 그물 사이로 보이는 바깥 흰 바탕도 비운다
    if name.endswith('a-v1'):
        n=np.bincount(l.ravel());
        zone=np.zeros_like(bg);zone[:215]=True;zone[:,:215]=True;bg|=(m>240)&zone
    if name.endswith('b-v1'):
        zone=np.zeros_like(bg);zone[:,1300:]=True;zone[:,:325]=True;zone[:260]=True;bg|=(m>243)&zone
    if name.endswith('a-v1'):bg[1630:]|=(q[1630:].max(2)-m[1630:]<16)&(m[1630:]>165)
    al=1-gaussian_filter(bg.astype(float),.9);al=np.clip((al-.45)/.5,0,1);im=Image.fromarray(np.dstack([q,al*255]).astype('uint8'),'RGBA');b=im.getbbox();im=im.crop(b);im=im.resize((w,round(w*im.height/im.width)),Image.LANCZOS);im.save('st/demon/assets/'+name+'.webp',quality=90);print(name,b,im.size);return im
A1=white('8673c3a6-image.webp','site-a-v1',760);B1=white('edda9e2a-image.webp','site-b-v1',900)
W=Image.new('RGB',(1900,1000),(120,150,90));s=Image.open('st/demon/assets/scaffold-v1.webp');s=s.resize((700,525));W.paste(s,(0,0),s);W.paste(A1.resize((500,int(500*A1.height/A1.width))),(720,0),A1.resize((500,int(500*A1.height/A1.width))));q=B1.resize((660,int(660*B1.height/B1.width)));W.paste(q,(1230,0),q);W.save('shots/scaf.jpg')
