import numpy as np,os,glob
from PIL import Image,ImageFilter,ImageDraw,ImageFont
from scipy import ndimage as nd
from esr import up
N='duksu ddp station tower cable police fire army museum art cath'.split();S=Image.new('RGB',(2000,1500),(150,60,170))
FT=[f for f in glob.glob('st/demon/assets/**/*',recursive=True) if 'almuri' in f and f.endswith(('ttf','woff2','woff'))]
import sys
N=sys.argv[1:] or N
for i,n in enumerate(N):
    im=Image.open(f'icut/ex_{n}.png').convert('RGB')
    a0=np.asarray(im).astype(int);im=up(im,'video2',4)
    if n=='cable':
        d=ImageDraw.Draw(im);d.rectangle((384,430,686,478),fill=im.getpixel((720,455)))
        try:F=ImageFont.truetype('gb.ttf',36)
        except Exception as e:print(FT,e);F=None
        if F:d.text((536,455),'남산 케이블카',font=F,fill=(28,36,64),anchor='mm')
    a=np.asarray(im).astype(int);light=a.min(2)>=(251 if n=='green' else 246)
    extra=np.zeros_like(light)
    if n=='hall':extra[338:490,40:170]=(a.min(2)>=238)[338:490,40:170]
    L,_=nd.label(np.pad(light,1,constant_values=True));bg=(L==L[0,0])[1:-1,1:-1]
    bg|=extra;fg=~bg;fg=nd.binary_opening(fg,np.ones((2,2)));lab,k=nd.label(nd.binary_dilation(fg,iterations=3));sz=nd.sum(fg,lab,range(1,k+1));fg&=np.isin(lab,[j+1 for j in range(k) if sz[j]>max(sz)*(.012 if n=='cable' else .5)])
    # 바닥 근처의 옅은 그림자 테두리 정리
    er=nd.binary_erosion(fg);al=Image.fromarray((er*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7))
    o=Image.fromarray(np.dstack([a.astype('uint8'),np.asarray(al)]));bb=o.getbbox();o=o.crop(bb);p=f'st/demon/assets/bld-{n}-v1.webp';o.save(p,quality=86,method=6)
    print(n,bb,o.size,os.path.getsize(p)//1024,'KB');t=o.copy();t.thumbnail((490,490));S.paste(t,(i%4*500+5,i//4*500+5),t)
S.save('shots/ex2.png')
