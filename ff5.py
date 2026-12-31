import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from ffcut import key
S=key('9e32fb69-image.webp');P=key('db1d3296-image.webp');print(S.shape,P.shape)
np.savez_compressed('ff5key.npz',S=S.clip(0,255).astype('uint8'),P=P.clip(0,255).astype('uint8'))
b=Image.new('RGB',(2000,1750),(96,92,140))
for a,y in((S,0),(P,625)):
    im=Image.fromarray(a.clip(0,255).astype('uint8'));b.paste(im,(0,y),im)
b.crop((0,0,900,625)).resize((1800,1250),Image.LANCZOS).save('shots/f5a.png');b.crop((0,1000,900,1750)).resize((1800,1500),Image.LANCZOS).save('shots/f5b.png')
