import glob
from PIL import Image
L=sorted(glob.glob('st/demon/assets/folk8-m-jin*'))+sorted(glob.glob('st/demon/assets/face-m-jin*'))
S=Image.new('RGB',(1500,900),'#888');x=0
for p in L[:2]:
    a=Image.open(p).convert('RGBA');print(p,a.size);a.thumbnail((1000,880));S.paste(a,(x,0),a);x+=a.width+10
S.save('shots/jin.png')
