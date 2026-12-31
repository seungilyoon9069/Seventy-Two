from PIL import Image
import glob,os,json
import numpy as np
os.makedirs('wk/s',exist_ok=True);T=182;W,H,B=112,200,6;names=sorted({os.path.basename(p)[:-6] for p in glob.glob('wk/c/*_0.png')})
for j in range(5):
    a=Image.open(f'wk/v{j}.png');a=a.crop(a.getbbox());k=T/a.height;a.resize((round(a.width*k),T),1).save(f'wk/c/office-f_{j}.png')
names=sorted(set(names)|{'office-f'})
for n in names:
    S=Image.new('RGBA',(W,H*8))
    for r,(j,m) in enumerate([(0,0),(1,0),(2,0),(3,0),(4,0),(3,1),(2,1),(1,1)]):
        a=Image.open(f'wk/c/{n}_{j}r.png' if m and os.path.exists(f'wk/c/{n}_{j}r.png') else f'wk/c/{n}_{j}.png').convert('RGBA');q=np.asarray(a)[...,3]>90;ys=np.where(q.any(1))[0];a=a.crop((0,ys[0],a.width,ys[-1]+1));k=T/a.height
        a=a.resize((round(a.width*k),T),1);q=np.asarray(a)[...,3]>90;xs=np.where(q[int(T*.62):].any(0))[0];cx=(xs[0]+xs[-1])/2
        c=Image.new('RGBA',(W,H));c.paste(a,(round(W/2-cx),H-B-T),a);S.paste(c.transpose(0) if m else c,(0,r*H))
    S.save(f'wk/s/{n}.webp',quality=92,method=6,exact=False)
print(len(names),names,sum(os.path.getsize(p) for p in glob.glob('wk/s/*'))//1024,'KB');json.dump(names,open('wk/names.json','w'))
