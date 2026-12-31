from PIL import Image,ImageFilter
import numpy as np
im=Image.open('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/4a0cab6f-image.webp').convert('RGB')
def wrap(a,o): # 가장자리 o픽셀을 겹쳐 이음매를 없앤다
    a=a.astype(float);h,w=a.shape[:2];t=np.linspace(0,1,o);t=t*t*(3-2*t)
    b=a[:,:w-o].copy();b[:,:o]=a[:,:o]*t[None,:,None]+a[:,w-o:]*(1-t)[None,:,None]
    c=b[:h-o].copy();c[:o]=b[:o]*t[:,None,None]+b[h-o:]*(1-t)[:,None,None];return c
def flat(a,s,k=.8): # 큰 얼룩을 줄여 되풀이가 눈에 덜 띄게
    P=Image.fromarray(np.tile(a.clip(0,255).astype('uint8'),(3,3,1)));B=np.asarray(P.filter(ImageFilter.GaussianBlur(s))).astype(float);h,w=a.shape[:2];B=B[h:2*h,w:2*w];return a-(B-B.mean((0,1)))*k
C=lambda *b:np.asarray(im.crop(b))
S={'road':flat(wrap(C(33,33,522,783),70),50),'grass2':flat(wrap(C(1078,33,1567,783),80),45,.75),'dirt2':flat(wrap(C(1078,817,1567,1567),80),45,.6),
 'walk':(lambda a:(a.mean(2,keepdims=True)*.45+a*.55)*np.array([1.01,1.0,.975]))(flat(C(693,94,975,649).astype(float),90,.7)),'plaza':flat(C(146,930,404,1445).astype(float),110,.5)}
for k,a in S.items():
    i=Image.fromarray(a.clip(0,255).astype('uint8'));i.save(f'gt/{k}.png');i.save(f'gt/{k}.webp',quality=86);print(k,i.size)
Image.open('gt/road.png')
i=im.crop((580,868,1020,932));i.save('gt/zebra.png');print(i.size)
sh=Image.new('RGB',(1500,900));x=0
for k in S:
    t=Image.open(f'gt/{k}.png').resize([v//2 for v in Image.open(f'gt/{k}.png').size]);
    for a in range(0,300,t.width):
        for b in range(0,900,t.height): sh.paste(t.crop((0,0,min(t.width,300-a),t.height)),(x+a,b))
    x+=300
sh.save('shots/gt.png')
