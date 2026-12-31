import os
from PIL import Image
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
A=Image.open(U+'65156536-image.jpg').convert('RGB');B=Image.open(U+'43763802-image.jpg').convert('RGB');print(A.size,B.size)
C={'duksu':(A,0,0,500,500),'ddp':(A,1000,0,1500,500),'station':(A,0,562,500,937),'tower':(A,1000,500,1500,1000),'cable':(A,0,1062,500,1437),
'police':(B,0,62,500,437),'fire':(B,1000,62,1500,437),'army':(B,0,562,500,937),'museum':(B,1000,562,1500,937),'art':(B,0,1062,500,1437),'cath':(B,1050,1000,1450,1500)}
os.makedirs('icut',exist_ok=True)
from PIL import ImageDraw
for k,(I,*b) in C.items():
    m=I.crop(b);m.save(f'icut/{k}.png');z=m.resize((m.width*3,m.height*3),Image.LANCZOS);d=ImageDraw.Draw(z)
    for x in range(0,m.width,50):d.line([(x*3,0),(x*3,z.height)],fill=(255,255,0) if x%100==0 else (120,255,255),width=1);d.text((x*3+2,2),str(x),fill=(255,60,60))
    for y in range(0,m.height,50):d.line([(0,y*3),(z.width,y*3)],fill=(255,255,0) if y%100==0 else (120,255,255),width=1);d.text((2,y*3+2),str(y),fill=(255,60,60))
    z.save(f'icut/{k}_g.png')
def sh(n,L):
    S=Image.new('RGB',(3010,1510))
    x=0
    for k in L:S.paste(Image.open(f'icut/{k}_g.png'),(x,0));x+=1505
    S.save(f'shots/ic{n}.png')
sh(0,['police','fire']);sh(1,['army','museum']);sh(2,['art','cath']);sh(3,['duksu','ddp']);sh(4,['station','tower']);sh(5,['cable'])
