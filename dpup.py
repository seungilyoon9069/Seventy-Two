import sys,os
sys.path.insert(0,'.')
from esr import up
from PIL import Image
for k in sys.argv[1:]:
    o=f'dp/{k}x4.png'
    if not os.path.exists(o):up(Image.open(f'dp/{k}.png'),'x4plus-anime',th=1).save(o)
    print(k,flush=True)
