import sys;sys.path.insert(0,'.')
from esr import *;import os
n,o,w=sys.argv[1:];r=run(net('dl/esr/realesr-general-x4v3.pth'),Image.open(f'wk/{n}.png'));r=r.resize((int(w),round(r.height*int(w)/r.width)),Image.LANCZOS)
p='st/demon/assets/'+o;r.save(p,quality=82,method=5);print(o,r.size,os.path.getsize(p)//1024,'KB')
