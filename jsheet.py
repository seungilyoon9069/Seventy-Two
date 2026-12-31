import numpy as np,json
from PIL import Image
from jbuild import cellof,D
from concurrent.futures import ThreadPoolExecutor
T=json.load(open('jt.json'));H={}
for n,f in(('jangcheon','ic-boss3'),('yuseongrak','ic-1b')): # 대화창 얼굴과, 새 그림이 내려오기 전에 보일 그림
    for v,d in(('','SOUTH'),('-back','NORTH'),('-backD9','NE'),('-frontD10','SE'),('-side','EAST')):
        k=np.load(f'jcz/{n}-{d}.npy');cx,b=cellof(k);s=182/1061;ys,xs=np.where(k[...,3]>8)
        im=Image.fromarray(k).convert('RGBa').resize((round(k.shape[1]*s),round(k.shape[0]*s)),Image.LANCZOS).convert('RGBA')
        o=Image.new('RGBA',(2548,192))
        for i in range(13):
            c=Image.new('RGBA',(196,192));c.paste(im,(round(98-cx*s),round(188-b*s)));o.paste(c,(i*196,0))
        o.save(f'st/demon/assets/npc27-{f}{v}-sheet.png',optimize=True)
tip={'SOUTH':(185,412),'SW':(185,412),'WEST':(137,410),'NW':(147,408),'NORTH':(176,401),'NE':(428,400),'EAST':(465,400),'SE':(376,412)};S=262/1019;L=[]
for d in D:
    k=np.load(f'jcz/jangcheon-{d}.npy');cx,b=cellof(k);L.append([round((tip[d][0]-cx)*S),round((b-tip[d][1])*S)])
A=lambda n:json.dumps(T[n],separators=(',',':'))
js='''/* ===== 장천 · 유성락: 여덟 방향 새 그림 =====
   한 줄에 여섯 장: 0 서기 1 도끼를 뺀 몸(걸을 때 다리만 움직인다) 2 도끼 3 내려치기 4 들어 올리기 5 거두기 */
FOLK8["n-jang"]={im:null,w:170,h:290,tall:266,base:9,n:6,a8:0,wf:1,ax:2,rows:FK_ROWS,at:%s,cig:%s};
FOLK8["n-seong"]={im:null,w:140,h:290,tall:268,base:9,n:6,a8:0,ax:1,rows:FK_ROWS,at:%s};
FW_NONE.push("n-jang","n-seong");
const IC_FK={"ic-boss":"n-jang","ic-1":"n-seong"};
/* 걸을 때 도끼는 다리와 따로 둔다 */
function folkAxe(F,row,d,k){const q=F.at[row][2],c=document.createElement("canvas"),g=c.getContext("2d"),o=(d.width-F.w*k)/2;c.width=d.width;c.height=d.height;g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";if(FW_FLIP[F.rows[row]]){g.translate(c.width,0);g.scale(-1,1);}
 g.drawImage(F.im,q[0],q[1],q[2],q[3],o+q[4]*k,q[5]*k,q[2]*k,q[3]*k);d[F.rows[row]==="backL"?"_heldB":"_held"]=c;}
/* 공격: 장천은 도끼를 들어 올렸다가 내려치고, 유성락은 주먹을 당겼다가 뻗는다 */
function axeAt(e,F,at){if(at>(e._xL||0)+.02)e._xS=timeNow;e._xL=at;const q=timeNow-(e._xS===undefined?-9:e._xS),K=F.ax===2?[.13,.33,.46]:[.07,.24,.34];return q<0||q>=K[2]?-1:q<K[0]?4:q<K[1]?3:5;}
function icFx(e,F,row,x,y,s,f,moving){
 if(F.ax===2&&f===3){const q=(timeNow-e._xS-.13)/.16;if(q>=0&&q<1){const c=Math.cos(e.face),h=c<-.05||c<.3&&row<2?-1:1,sx=x+h*9,sy=y-49;ctx.save(); /* 도끼가 지나간 자리 */
   for(let i=0;i<15;i++){const a=-1.45+i*.105,al=(i/15)*(1-q)*.8;if(al<.04)continue;ctx.globalAlpha=al;for(const[R,z,l]of[[53,5,i>10?"#ffffff":"#e6ebf2"],[47,4,"#aeb7c6"]])px(ctx,snapB(sx+h*Math.cos(a)*R),snapB(sy+Math.sin(a)*R),z,z,l);}ctx.restore();}}
 if(F.cig&&f<3){const p=F.cig[row],X=x+p[0]*s,Y=y+2-p[1]*s,d=row===6||row===5||row===7?1:-1;ctx.save();if(row===4)ctx.globalAlpha=.8;px(ctx,X-1,Y-1,2,2,Math.sin(timeNow*2.3)>.2?"#ff8a3a":"#c8502a"); /* 담배 불씨와 연기 */
  for(let i=0;i<5;i++){const t=((timeNow*.42+i/5+(e.seed||0))%%1),r=2+t*4.5;ctx.globalAlpha=Math.sin(t*Math.PI)*.34;ctx.fillStyle="#eef1f5";ctx.beginPath();ctx.arc(X+d*(t*7+Math.sin(t*7+i)*2.4)-(moving?d*t*9:0),Y-3-t*26,r,0,7);ctx.fill();}ctx.restore();}}
'''%(A('jang'),json.dumps(L).replace(' ',''),A('seong'))
open('jang.js','w').write(js);print(L,len(js))
