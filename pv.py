from PIL import Image,ImageDraw,ImageFont
import glob
f=[x for x in glob.glob("/usr/share/fonts/**/*",recursive=True) if any(k in x for k in("Nanum","NotoSansCJK","NotoSansKR","unifont")) and x.endswith(("ttf","ttc","otf"))];print(f[:3])
F=ImageFont.truetype(f[0],28) if f else None
S=Image.new("RGB",(1600,1990),(24,22,28));d=ImageDraw.Draw(S)
S.paste(Image.open("st/demon/assets/porsche-front-v1.webp").convert("RGBA").resize((1000,492)),(40,60),Image.open("st/demon/assets/porsche-front-v1.webp").convert("RGBA").resize((1000,492)))
for i in range(5):
  im=Image.open(f"st/demon/assets/shop-porsche{i+1}-v1.webp").convert("RGB");im.thumbnail((500,500));S.paste(im,((i%3)*530+20,600+(i//3)*560-(0)))
  if F:d.text(((i%3)*530+24,566+(i//3)*560),["1 로비","2 레드카펫 홀","3 블랙 라운지","4 그랜드 홀","5 스페셜 룸"][i],font=F,fill="white")
c=Image.open("dmg.png").convert("RGB").crop((0,1110,1000,1470));c=c.resize((1000*24//25,345));S.paste(c.resize((560,202)),(1050,1240))
a=Image.open("dmg.png").convert("RGB").crop((0,1110,1000,1470)).resize((1000,360));S=S.crop((0,0,1600,1990))
S.paste(Image.new("RGB",(560,210),(24,22,28)),(1045,1238));S.paste(a.resize((500,180)),(1080,1230))
b=Image.open("dmg.png").convert("RGB").crop((0,0,1000,335));S.paste(b.resize((500,168)),(1080,1420))
if F:d=ImageDraw.Draw(S);d.text((1084,1126),"차 파손",font=F,fill="white");d.text((1084,1180),"멀쩡 / 앞 / 뒤 / 지붕 / 폭발",font=F,fill="white")
S.crop((0,0,1600,1700)).save("castle_porsche.png")
