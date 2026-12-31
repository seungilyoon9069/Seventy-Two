from PIL import Image
import os
A='st/demon/assets/';S=Image.open(A+'cars-v2.webp').convert('RGBA');B=Image.open(A+'cars-body-v2.webp').convert('RGBA')
for n,x,w,h in(('boattail',0,96,222),('noire',98,98,180),('droptail',198,99,203)):
    o=Image.new('RGBA',(w*2,h));b=(x,2999,x+w,2999+h);o.paste(S.crop(b),(0,0));o.paste(B.crop(b),(w,0));f=A+'car-%s-v1.webp'%n;o.save(f,lossless=True,quality=100,method=6);print(f,os.path.getsize(f))
os.remove(A+'cars-v2.webp');os.remove(A+'cars-body-v2.webp')
