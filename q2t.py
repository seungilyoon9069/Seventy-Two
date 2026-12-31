import sys,time
from PIL import Image,ImageFilter
from esr import up
im=Image.open('dp/31x4.png').convert('RGB').crop((500,500,1100,900));t=time.time()
a=up(im,'video',2);print('video',time.time()-t,a.size);t=time.time()
b=up(im.resize((300,200),1),'x4plus-anime',th=2);print('x4 half',time.time()-t,b.size)
src=Image.open('dp/31.png').convert('RGB').crop((125,125,275,225))
Z=(1050,700);S=Image.new('RGB',(2100,1400))
cur=Image.open('st/demon/assets/shop-d31-v2.webp').convert('RGB');k=cur.width/2000;cur=cur.crop((round(500*k),round(500*k),round(1100*k),round(900*k)))
for i,m in enumerate([src,cur,a,b]):S.paste(m.resize(Z,Image.BICUBIC),(i%2*1050,i//2*700))
S.save('shots/q2t.png')
