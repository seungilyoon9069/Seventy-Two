from PIL import Image,ImageDraw,ImageFont
import json,glob
F=ImageFont.truetype(sorted(glob.glob("/usr/share/fonts/opentype/unifont/unifont*.otf"))[0],32)
def fr(p,j,k,r):
    c=json.load(open(j))[k][r][0 if k=='b' else 6];return Image.open(p).convert("RGBA").crop((c[0],c[1],c[0]+c[2],c[1]+c[3]))
S=Image.new("RGB",(1500,760),(70,76,88));d=ImageDraw.Draw(S)
for y,(n,D,v) in enumerate([("전","oldjin/","v1"),("후","st/demon/assets/","v2")]):
    d.text((20,160+y*375),n,font=F,fill="#ffd60a");x=80
    for k,r in [("b",0),("b",2),("b",6),("a",0),("a",2),("a",6)]:
        q=fr(D+(f"folk8-m-jin-{v}.webp" if k=="b" else f"jin-atk-{r}-{v}.webp"),D+f"jin-at-{v}.json",k,r)
        S.paste(q,(x+(235-q.width)//2,365+y*375-q.height),q);x+=235
S.save("jin_before_after.png")
