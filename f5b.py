# 풋살 선수: 서기 1 + 달리기 6, 여덟 방향 → 한 장
import json,sys,numpy as np
from PIL import Image
D=['SOUTH','SW','WEST','NW','NORTH','NE','EAST','SE'];S=.55
def make(B,name,W=1600):
    A=[];T=[];x=y=rh=0
    for d in D:
        row=[]
        for p in [f'idle/IDLE_{d}.png']+[f'run/{d}/run_{i:02}.png' for i in range(1,7)]:
            im=Image.open(B+p).convert('RGBA');a=np.asarray(im)[...,3]>8;ys,xs=np.where(a);x0,x1,y0,y1=max(0,xs.min()-2),xs.max()+3,max(0,ys.min()-2),min(560,ys.max()+3)
            q=im.crop((x0,y0,x1,y1)).convert('RGBa');q=q.resize((round(q.width*S),round(q.height*S)),Image.LANCZOS).convert('RGBA')
            if x+q.width>W:x=0;y+=rh+2;rh=0
            A.append((q,x,y));row.append([x,y,q.width,q.height,round(float((x0-280)*S+70),1),round(float((y0-518)*S+232),1)]);x+=q.width+2;rh=max(rh,q.height)
        T.append(row)
    o=Image.new('RGBA',(W,y+rh));[o.paste(q,(X,Y)) for q,X,Y in A];o.save(f'st/demon/assets/folk8-{name}-v1.webp',quality=88,method=6,alpha_quality=92);print(o.size);return T
if __name__=='__main__':
    N={'5192':'f5192','2084':'f2084','4408':'f4408','0721':'f0721','0918':'f0918','3147':'f3147','guard1':'g1','guard2':'g2','guard3':'g3'}
    json.dump({k:make(f'fz/art/futsal-{a}/','n-'+k) for a,k in N.items()},open('fz.json','w'),separators=(',',':'))
