import json,os,sys
from multiprocessing import Pool
from PIL import Image,ImageFilter
from esr import up
D=json.load(open('dept.json'));A='st/demon/assets/';os.makedirs('dp/hi',exist_ok=True)
def go(k):
    o=f'dp/hi/{k}.webp'
    if os.path.exists(o):return
    a=Image.open(f'dp/{k}x4.png').convert('RGB');w,h=D[k]['wh'];W=2800 if w>1300 else 2500;H=round(W*h/w)
    b=up(a,'video',1).resize((W,H),Image.LANCZOS);c=a.resize((W,H),Image.LANCZOS)
    Image.blend(c,b,.65).filter(ImageFilter.UnsharpMask(1.3,45,2)).save(o,quality=78,method=5);print(k,os.path.getsize(o)//1024,flush=True)
if __name__=='__main__':
    with Pool(3) as p:p.map(go,D,chunksize=1)
    print('끝',flush=True)
