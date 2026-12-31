import icon,numpy as np
from PIL import Image,ImageDraw
S=icon.S;y,x=np.mgrid[0:S,0:S];t=np.clip(1-np.hypot(x-S/2,y-S*.42)/(S*.52),0,1)[...,None]**1.1
B=Image.fromarray(np.dstack([np.array([20,15,12.])+(np.array([196,142,66.])-np.array([20,15,12.]))*t,np.full((S,S,1),255.)]).astype('uint8'),'RGBA')
B.alpha_composite(icon.fg(1.5,492,232));R='app/res/'
B.convert('RGB').resize((432,432),Image.LANCZOS).save(R+'drawable-nodpi/icf.png')
v=B.crop((180,180,900,900));m=Image.new('L',(720,720),0);ImageDraw.Draw(m).rounded_rectangle((0,0,719,719),250,fill=255);v.putalpha(m)
v.resize((192,192),Image.LANCZOS).save(R+'mipmap-xxxhdpi/ic.png');v.resize((96,96),Image.LANCZOS).save(R+'mipmap-xhdpi/ic.png')
o=Image.new('RGB',(560,400),(225,228,232));q=v.resize((340,340),Image.LANCZOS);o.paste(q,(20,30),q);q=v.resize((130,130),Image.LANCZOS);o.paste(q,(395,135),q);o.save('shots/icon-final.png')
