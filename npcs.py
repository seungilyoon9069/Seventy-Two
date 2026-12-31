from PIL import Image,ImageDraw
import os
L='cit0 cit1 cit2 cit3 cit4 cit5 cit6 cit7 pol0 pol1 pol2 pol3 con0 con1 bteller bmanager barista army-maj army-sf army-cmd swat killer1 killer2 reporter cameraman paparazzi less0 less1'.split()
S=Image.new('RGB',(14*130,2*330),'#8a8a8a');d=ImageDraw.Draw(S)
for i,n in enumerate(L):
    p=f'st/demon/assets/npc27-{n}-sheet.png'
    if not os.path.exists(p):p=f'st/demon/assets/npc-{n}-sheet.png'
    x,y=i%14*130,i//14*330;d.text((x+4,y+4),n,fill='white')
    if not os.path.exists(p):continue
    a=Image.open(p).convert('RGBA');w=a.width//13;print(n,a.size,w)
    c=a.crop((0,0,w,a.height));c=c.crop(c.getbbox());k=min(290/c.height,126/c.width);c=c.resize((int(c.width*k),int(c.height*k)),0);S.paste(c,(x+(130-c.width)//2,y+26),c)
S.save('shots/npcs.png')
