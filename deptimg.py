import json,os,sys
from multiprocessing import Pool
from PIL import Image
D=json.load(open('dept.json'));A='st/demon/assets/'
def go(k):
    o=f'{A}shop-d{k}-v2.webp'
    if os.path.exists(o):return 0
    if not os.path.exists(f'dp/{k}x4.png'):return -1
    im=Image.open(f'dp/{k}x4.png').convert('RGB');w,h=D[k]['wh'];W=round(w*1.3*1.11);H=round(W*h/w)
    im.resize((W,H),Image.LANCZOS).save(o,quality=76,method=5);return os.path.getsize(o)
with Pool(4) as p:z=p.map(go,D)
print(sum(1 for a in z if a<0),'남음',sum(a for a in z if a>0)//1024,'KB',max(z)//1024)
