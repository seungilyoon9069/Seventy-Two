# 유성락 공격 동작: 훅 · 어퍼컷 · 연타 · 발차기, 여섯 장씩 여덟 방향
import glob,json,numpy as np
from PIL import Image
J='js/art/yuseongrak/';D=['SOUTH','SW','WEST','NW','NORTH','NE','EAST','SE'];FR=[13,14,15,16,17,18]+list(range(25,37))+[37,38,39,40,41,41];S=272/400*.76;w,h,base=106,220,6.8;W=2000
A=[];T=[];x=y=rh=0
for d in D:
    f=sorted(glob.glob(J+d+'/*.png'));q=np.array(Image.open(f[0]).convert('RGBA'))[...,3]>60;b=np.where(q)[0].max();xs=np.where(q[b-59:b+1])[1];cx=(xs.min()+xs.max())/2;row=[];print(d,cx,b)
    for i,k in enumerate(FR):
        if i and FR[i-1]==k:row.append(row[-1]);continue
        a=Image.open(f[k-1]).convert('RGBA');fl=d=='SW' and k in(29,31,32,33,34,35,36);a=Image.open(sorted(glob.glob(J+'SE/*.png'))[k-1]).convert('RGBA').transpose(Image.FLIP_LEFT_RIGHT) if fl else a;cX=560-276.5 if fl else cx;al=np.array(a)[...,3];ys,xx=np.where(al>8);x0,x1,y0,y1=max(0,xx.min()-2),xx.max()+3,max(0,ys.min()-2),ys.max()+3
        im=a.crop((x0,y0,x1,y1)).convert('RGBa');s=(round(im.width*S),round(im.height*S));p=np.array(im.resize(s,Image.LANCZOS).convert('RGBA'));p[p[...,3]<10]=0
        if x+s[0]>W:x=0;y+=rh+2;rh=0
        up={26:7,27:13}.get(k,0) # 어퍼컷은 살짝 떠오른다
        A.append((p,x,y));row.append([int(x),int(y),*s,round(float((x0-cX)*S+w/2),1),round(float((y0-b)*S+h-base-up),1)]);x+=s[0]+2;rh=max(rh,s[1])
    T.append(row)
o=np.zeros((y+rh,W,4),np.uint8)
for p,X,Y in A:o[Y:Y+p.shape[0],X:X+p.shape[1]]=p
Image.fromarray(o).save('st/demon/assets/folk8-n-seongatk-v1.webp',quality=88,method=6,alpha_quality=92);json.dump(T,open('yatk.json','w'),separators=(',',':'));print(o.shape)
