from PIL import Image
import numpy as np,base64,io
from scipy.ndimage import label,binary_dilation
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
def make(f,tag,H):
    p=np.asarray(Image.open(U+f).convert('RGB')).astype(float);r,g,b=p[...,0],p[...,1],p[...,2];ex=np.clip(g-np.maximum(r,b),0,None);a=1-np.clip((ex-12)/100,0,1)
    l,_=label(a>.55);n=np.bincount(l.ravel());n[0]=0;a*=binary_dilation(l==n.argmax(),iterations=3)
    c=p.copy();c[...,1]=np.minimum(g,np.maximum(r*.95,b));gd=(c[...,0]>120)&(c[...,0]>c[...,2]*1.5)
    if tag=='k':c[gd]=(c[gd]*1.22).clip(0,255)
    im=Image.fromarray(np.dstack([c,a*255]).clip(0,255).astype('uint8'),'RGBA');im=im.crop(im.getbbox());print(im.size);u=[]
    for z in(1,2,3):
        h=H*z;w=round(im.width*h/im.height);pm=np.asarray(im).astype(float);pm[...,:3]*=pm[...,3:]/255;q=np.dstack([np.asarray(Image.fromarray(pm[...,i].astype('float32')).resize((w,h),Image.LANCZOS)) for i in range(4)]);al=q[...,3:].clip(1,255);q[...,:3]=q[...,:3]*255/al
        cv=np.zeros((30*z,24*z,4));cv[z:z+h,z:z+w]=q.clip(0,255);o=Image.fromarray(cv.clip(0,255).astype('uint8'),'RGBA');bf=io.BytesIO();o.save(bf,'PNG',optimize=True);u.append('url(data:image/png;base64,'+base64.b64encode(bf.getvalue()).decode()+')');o.save('shots/cu%s%d.png'%(tag,z))
    return u
w=make('bf3fc44e-image.webp','w',27);k=make('cf170bce-image.webp','k',27)
T="input[type=text],input[type=search],input[type=password],input[type=email],input:not([type]),textarea"
S="html,body,#wrap,#wrap *";B="#wrap :is(button,label,select,summary,a,.charCard,[role=button],[onclick],input):not(:disabled),#wrap :is(button,label,a,.charCard,[role=button],[onclick]):not(:disabled) *"
one=lambda s,u,d:s+"{cursor:"+u[0]+" 1 1,"+d+"!important}"
st=lambda s,u,d:s+"{cursor:-webkit-image-set("+",".join(x+' %dx'%(i+1) for i,x in enumerate(u))+") 1 1,"+d+"!important}"
css=one(S,w,"default")+"\n@supports(cursor:-webkit-image-set(url(a.png) 1x) 1 1,default){"+st(S,w,"default")+"}\n#wrap :is("+T+"){cursor:text!important}\n"
open('cur.css','w').write(css);print(len(css))
W=Image.new('RGB',(1200,420),(60,56,66))
for j,t in enumerate('wk'):
  for bg,x in(((40,38,46),0),((235,235,230),400),((90,140,70),800)):
    W.paste(bg,(x,j*210,x+400,j*210+210))
    for z,xx in((1,20),(2,70),(3,140)):
        o=Image.open('shots/cu%s%d.png'%(t,z));W.paste(o,(x+xx,j*210+30),o)
    o=Image.open('shots/cu%s2.png'%t).resize((144,180),0);W.paste(o,(x+240,j*210+15),o)
W.save('shots/cur.png')
