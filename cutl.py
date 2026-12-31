import numpy as np,os
from PIL import Image,ImageFilter
from scipy import ndimage as nd
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
S=Image.new('RGB',(1500,640),(150,60,170));x=0
for n,f,cut in(('cityhall','f95f5d7a',None),('river','e455510c',None),('myeong','89662ce9',1722)):
    im=Image.open(U+f+'-image.webp').convert('RGB')
    if cut:im=im.crop((0,0,im.width,cut))
    a=np.asarray(im).astype(int);light=a.min(2)>=(236 if n=='river' else 240)
    L,_=nd.label(np.pad(light,((1,0),(1,1)),constant_values=True));bg=(L==L[0,0])[1:,1:-1]
    lab,k=nd.label(~bg);sz=nd.sum(~bg,lab,range(1,k+1));fg=lab==1+int(np.argmax(sz))
    x0,x1={'cityhall':(362,1048),'river':(312,1100),'myeong':(346,1074)}[n];y1={'cityhall':1300,'river':1290,'myeong':1250}[n];y0=300
    z=fg[y0:y1,x0:x1];fg[y0:y1,x0:x1]=nd.binary_closing(np.pad(z,((40,40),(0,0)),mode='edge'),np.ones((41,1)))[40:-40]
    er=nd.binary_erosion(fg,border_value=1)
    al=Image.fromarray((er*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7))
    o=Image.fromarray(np.dstack([a.astype('uint8'),np.asarray(al)]));bb=o.getbbox();o=o.crop(bb)
    w=700;o=o.resize((w,round(o.height*w/o.width)),Image.LANCZOS);p=f'st/demon/assets/bld-{n}-v1.webp';o.save(p,quality=89,method=6)
    print(n,bb,o.size,os.path.getsize(p)//1024,'KB');t=o.copy();t.thumbnail((490,630));S.paste(t,(x,5),t);x+=500
S.save('shots/lux.png')
