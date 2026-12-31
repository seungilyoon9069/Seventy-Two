from PIL import Image,ImageFilter
import numpy as np
a=np.asarray(Image.open('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/d3b78c4d-image.webp').convert('RGB')).astype(float)
print(a.shape)
r,g,b=a[...,0],a[...,1],a[...,2]
k=np.clip((g-np.maximum(r,b)-10)/90,0,1);al=1-k
o=a.copy();o[...,1]=np.minimum(g,np.maximum(r,b)+ (1-k)*(g-np.maximum(r,b)))
edge=k>0.02;o[edge]=np.array([8,10,14])
# 카메라 지우기: 양옆 색을 이어 준다
x0,x1=770,830
for y in range(148,210):
    for x in range(x0,x1):
        t=(x-x0)/(x1-x0);o[y,x]=o[y,x0-3]*(1-t)+o[y,x1+3]*t
im=Image.fromarray(np.dstack([o,al*255]).clip(0,255).astype('uint8'),'RGBA');bb=im.split()[3].point(lambda v:255 if v>40 else 0).getbbox();print(bb)
im=im.crop(bb);im=im.resize((im.width*480//im.width,round(im.height*480/im.width)),Image.LANCZOS);print(im.size)
im.save('st/demon/assets/phone-v1.webp',quality=88)
bg=Image.new('RGBA',im.size,(200,120,200,255));bg.alpha_composite(im);bg.save('shots/phone.png')
