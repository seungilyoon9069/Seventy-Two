import pickle,numpy as np,os,json
from scipy import ndimage as N
from PIL import Image,ImageDraw,ImageFont,ImageFilter
R=pickle.load(open('rl.pkl','rb'))
def arr(n):return np.asarray(R[n]).astype(float).copy()
# 금관 안쪽 초록
A=arr('crown');r,g,b=A[...,0],A[...,1],A[...,2]
m=(g>r*.93)&(b<.7*g)&(A[...,3]>0);m=N.binary_closing(m,iterations=2);L,n=N.label(m);sz=N.sum(m,L,range(n+1));k=np.isin(L,[i for i in range(1,n+1) if sz[i]>60]);k=N.binary_dilation(k)&((g>r*.86)|k)
A[...,3]*=1-np.clip(N.gaussian_filter(k.astype(float),.7)*1.3,0,1);R['crown']=Image.fromarray(A.astype('uint8'))
# 직지 테두리
A=arr('jikji');r,g,b=A[...,0],A[...,1],A[...,2];ol=(g>b*1.45)&(g>=r*.82);on=A[...,3]>90
for _ in range(9):on=on&~((on&~N.binary_erosion(on))&ol)
A[...,3]=np.minimum(A[...,3],np.clip((N.gaussian_filter(on.astype(float),.8)-.3)/.5,0,1)*255);R['jikji']=Image.fromarray(A.astype('uint8'))
# 표지 제목
def coef(dst,src):
    M=[];B=[]
    for(x,y),(u,v)in zip(dst,src):M+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]];B+=[u,v]
    return np.linalg.solve(np.array(M,float),np.array(B,float))
def title(n,t,q,k,ox=0,oy=0,fill=None):
    q=[((x-ox)*k,(y-oy)*k)for x,y in q];S=4;w,h=110,480;im=Image.new('RGBA',(w,h),fill or(0,0,0,0));d=ImageDraw.Draw(im)
    if fill:d.rectangle((7,8,w-8,h-9),outline=(120,86,52,255),width=3)
    c=min(88,(h-44)/len(t));f=ImageFont.truetype('nm.ttf',int(min(c*1.0,84)))
    for i,ch in enumerate(t):d.text((w/2,22+(h-44)*(i+.5)/len(t)),ch,font=f,fill=(42,26,16,255),anchor='mm',stroke_width=1,stroke_fill=(42,26,16,255))
    I=R[n];W,H=I.size;o=im.transform((W*S,H*S),Image.PERSPECTIVE,coef([(x*S,y*S)for x,y in q],[(0,0),(w,0),(w,h),(0,h)]),Image.BICUBIC).resize((W,H),Image.LANCZOS);I=I.copy();I.alpha_composite(o);R[n]=I
title('hunmin','훈민정음',[(172,54),(208,56),(155,230),(119,225)],1.013)
title('dongui','동의보감',[(582,65),(633,57),(722,204),(670,213)],1.241,500)
title('jikji','직지심체요절',[(1124,61),(1167,64),(1142,231),(1095,230)],1.32,1000,0,(226,211,184,255))
title('yusa','삼국유사',[(105,581),(157,573),(243,735),(187,745)],1.086,0,520)
S=R.pop('sword');k=1856/890;half=S.crop((0,0,S.width,int(245*k)))
R['sword2']=S.crop(S.getbbox())
h=half.crop(half.getbbox());h=h.resize((h.width,int(h.height*1.45)),Image.LANCZOS).rotate(43,expand=True,resample=Image.BICUBIC);R['sword']=h.crop(h.getbbox())
os.makedirs('st/demon/assets',exist_ok=True);C=Image.new('RGB',(1740,1220),(24,20,34));tot=0
for i,(n,I) in enumerate(R.items()):
    I=I.crop(I.getbbox());m=640 if n=='sword2' else 288;I.thumbnail((m,m),Image.LANCZOS);p=f'st/demon/assets/rl-{n}-v1.webp';I.save(p,quality=88,alpha_quality=90,method=6);tot+=os.path.getsize(p)
    T=I.copy();T.thumbnail((280,235));C.paste(T,(5+i%6*290,3+i//6*203),T) if 0 else C.paste(T.resize((int(T.width*.8),int(T.height*.8))),(5+i%7*248,5+i//7*240),T.resize((int(T.width*.8),int(T.height*.8))))
C.save('shots/rlf.png');print(len(R),tot)
