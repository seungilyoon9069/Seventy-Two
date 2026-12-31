# 경찰서 안: 방끼리 이어지게 문을 낸다
from clean import *
a=np.array(Image.open('wk/pin.png'));im=Image.fromarray(a)
door=im.crop((1302,470,1358,530))                      # 증거물보관실 문
im.paste(door.resize((56,78),Image.LANCZOS),(1177,234)) # 생활안전과 ↔ 증거물보관실
fl=im.crop((968,1010,1000,1060)).resize((32,50))        # 로비 바닥
for y in(1024,1064):im.paste(im.crop((1108,1012,1138,1050)).resize((36,46),Image.LANCZOS),(1134,y))
wood=im.crop((1206,1036,1262,1046)).resize((36,60))
im.paste(wood,(1165,1038));w=im.crop((1165,985,1199,996)).resize((36,10));im.paste(w,(1165,1030));im.paste(w,(1165,1098))
g=im.crop((860,1010,916,1012))                          # 개찰구 가운데를 튼다
src=im.crop((630,858,690,906)).resize((60,55));im.paste(src,(846,918))
im.save('wk/pin2.png')
