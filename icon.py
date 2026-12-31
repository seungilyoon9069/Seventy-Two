from PIL import Image,ImageDraw,ImageFilter
import numpy as np,glob
im=Image.open(glob.glob('/root/.claude/uploads/*/c63c5b0f-image.png')[0]).convert('RGB')
a=np.asarray(im).astype(float);r,g,b=a[...,0],a[...,1],a[...,2];K=np.median(a[:40,:40].reshape(-1,3),0)
# 초록이 섞인 만큼 비우고, 가장자리에 남은 초록빛을 뺀다
ex=g-np.maximum(r,b);k=K[1]-max(K[0],K[2]);al=np.clip(1-(ex-6)/(k*.82-6),0,1)
o=np.where(al[...,None]>.02,(a-(1-al[...,None])*K)/np.maximum(al[...,None],.02),0);o[...,1]=np.minimum(o[...,1],np.maximum(o[...,0],o[...,2])+4)
c=Image.fromarray(np.dstack([np.clip(o,0,255),al*255]).astype('uint8'),'RGBA')
S=1080
def bg():
    y,x=np.mgrid[0:S,0:S];d=np.hypot(x-S/2,y-S*.45)/(S*.62);t=np.clip(1-d,0,1)[...,None]**1.3
    A=np.array([14,12,12.]);B=np.array([122,84,38.]);return Image.fromarray(np.dstack([A+(B-A)*t,np.full((S,S,1),255.)]).astype('uint8'),'RGBA')
def fg(z,cx,cy,dy=0):
    n=Image.new('RGBA',(S,S),(0,0,0,0));w=int(1024*z);q=c.resize((w,w),Image.LANCZOS);p=(int(S/2-cx*z),int(S/2-cy*z+dy))
    gl=Image.new('RGBA',(S,S),(0,0,0,0));gl.paste((240,200,120,255),p,q.getchannel('A'));gl=gl.filter(ImageFilter.GaussianBlur(11));gl.putalpha(gl.getchannel('A').point(lambda v:int(v*.55)));n.alpha_composite(gl)
    t=Image.new('RGBA',(S,S),(0,0,0,0));t.paste(q,p);n.alpha_composite(t);return n
if __name__=='__main__':
    B=bg();out=Image.new('RGB',(1080,620),(225,228,232));d=ImageDraw.Draw(out)
    for i,(z,cx,cy) in enumerate([(1.32,492,215),(1.02,510,290),(.66,512,510)]):
        f=B.copy();f.alpha_composite(fg(z,cx,cy));f.save(f'shots/icon{i}.png');v=f.crop((180,180,900,900))
        m=Image.new('L',(720,720),0);ImageDraw.Draw(m).rounded_rectangle((0,0,719,719),250,fill=255)
        x=20+i*355;out.paste(v.resize((320,320),Image.LANCZOS),(x,30),m.resize((320,320)));out.paste(v.resize((110,110),Image.LANCZOS),(x+105,420),m.resize((110,110)))
    out.save('shots/icons.png')
