import json,numpy as np
from PIL import Image,ImageDraw
K=1.6/1.3;W,H=1792,1008;C=8
hall=[(430,645),(540,524),(596,506),(668,390),(735,398),(1172,508),(1215,500),(1150,640),(1095,745),(1050,800),(985,938),(872,895),(872,778),(850,736),(740,700),(660,682),(480,652)]
L=[(712,416),(876,460),(876,486),(738,656),(690,642),(552,602),(552,588),(630,510)]
RR=[(958,476),(1130,520),(1130,552),(1022,744),(970,716),(848,674),(840,650)]
P=[(908,822,932,840),(970,846,994,862),(872,896,896,912),(942,922,966,938)]
m=Image.new('1',(W,H),0);d=ImageDraw.Draw(m);d.polygon(hall,fill=1)
for q in(L,RR):d.polygon(q,fill=0)
for q in P:d.rectangle(q,fill=0)
a=np.asarray(m);g=np.array([[a[y*C+C//2,x*C+C//2]for x in range(W//C)]for y in range(H//C)]);b=~g;rs=[];used=np.zeros_like(b)
for y in range(b.shape[0]):
    x=0
    while x<b.shape[1]:
        if b[y,x]and not used[y,x]:
            x2=x
            while x2<b.shape[1]and b[y,x2]and not used[y,x2]:x2+=1
            y2=y+1
            while y2<b.shape[0]and b[y2,x:x2].all()and not used[y2,x:x2].any():y2+=1
            used[y:y2,x:x2]=1;rs.append([x*C,y*C,x2*C,y2*C]);x=x2
        else:x+=1
S=lambda v:round(v*K,1);X=lambda *v:[S(q)for q in v]
U=-1.571
q=dict(v=1,land=1,big=1,door=X(522,632),up=[-99,-99],b=X(915,470),o=X(915,470),hd=X(900,860)+['차단봉 뒤'],c=[X(1182,350)+[None,'auct']],pp=[X(905,775)+['bguard'],X(1170,560)+['bguard'],X(470,622)+['bguard']],
 sit=[X(757,606)+[U]+X(800,622)+['🪑 의자에 앉기'],X(875,640)+[U]+X(828,646)+['🪑 의자에 앉기']],
 act=[X(912,470)+[78,'🔨 경매 참가하기','auc'],X(700,402)+[56,'진열품 구경하기','auc1'],X(1100,502)+[64,'🏺 내 유물 내놓기','aucs']],
 se=[X(905,560),X(780,740),X(1100,640),X(930,870),X(600,470)],seats=[X(x,y+9)+[X(x-37,y-13,x+37,y+40)]for x,y in((790,448),(715,428),(1040,512),(1113,532),(828,516),(935,540),(755,492),(1015,558))],
 wh=X(W,H),s=[X(*r)for r in rs])
json.dump(q,open('blroom.json','w'),ensure_ascii=False,separators=(',',':'));print(len(rs))
im=Image.open('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/2d7e60e9-image.webp').convert('RGB')
im.save('st/demon/assets/shop-black-v1.webp',quality=90,method=6)
o=im.copy().convert('RGBA');t=Image.new('RGBA',im.size,(0,0,0,0));t.paste((0,255,120,90),mask=m);o.alpha_composite(t);d=ImageDraw.Draw(o)
for x,y in((522,632),(1182,350),(905,775),(1170,560),(470,622),(862,462),(905,482),(912,466),(700,402),(1100,500)):d.ellipse((x-5,y-5,x+5,y+5),fill=(255,255,0,255))
o.convert('RGB').save('shots/blmask.png')
