import os
from PIL import Image
for f in sorted(os.listdir('bcut')):
    n=f[:-4];im=Image.open('bcut/'+f);im.save(f'st/demon/assets/bld-{n}-v1.webp',quality=90,method=6)
print(sum(os.path.getsize('st/demon/assets/'+f) for f in os.listdir('st/demon/assets') if f.startswith('bld-'))//1024,'KB')
