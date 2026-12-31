import icon
from PIL import Image
c=icon.c.crop(icon.c.getbbox());w,h=c.size;H=296;q=c.resize((round(w*H/h),H),Image.LANCZOS)
o=Image.new('RGBA',(q.width+6,300),(0,0,0,0));o.paste(q,(3,2));o.save('st/demon/assets/face-m-sua-v1.png');print(o.size)
