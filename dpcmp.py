from esr import up
from PIL import Image
import time
im=Image.open('dp/21.png').crop((150,100,350,240));t=time.time();v=up(im,'video',4).resize((560,392),3);print(time.time()-t)
a=Image.open('dp/21x4.png').crop((600,400,1400,960)).resize((560,392),3)
P=Image.new('RGB',(1120,392));P.paste(v,(0,0));P.paste(a,(560,0));P.save('dp/cmp.png')
