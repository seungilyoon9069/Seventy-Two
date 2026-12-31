import time
from PIL import Image,ImageFilter
from sheet import cell
from esr import up
c=cell('ferrari',1);q=c.crop((200,150,500,400));print(c.size);L=[]
L.append(q.resize((1200,1000),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6,60,2)))
for m in('video','x4plus-anime','x4plus'):
    t=time.time();L.append(up(q,m));print(m,round(time.time()-t,1),'s')
S=Image.new('RGB',(2400,2000))
for i,m in enumerate(L):S.paste(m,(i%2*1200,i//2*1000))
S.save('shots/esr.png')
