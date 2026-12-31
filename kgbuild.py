import kgwalk as K,numpy as np,cv2,json
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
A='st/demon/assets/';S=204/401;AX,AY=276,518
DN=dict(SOUTH='front',SW='frontL',WEST='left',NW='backL',NORTH='back',NE='backR',EAST='right',SE='frontR')
F6=lambda n,l:[f'{n}_F0{i}' for i in l]
AT=F6('S2',[1,2,3,5])+F6('S3',[1,2,3,5])+F6('S7',[1,2,3,4,5])+F6('S5',[1,2,3,4,5,6])+F6('S6',[2,5])+F6('RA',range(1,9))
NAMES=[x.split('/')[-1][:-4] for x in sorted(__import__('glob').glob(K.R+'SOUTH/*.png'))]
def atk(k,n):
    f=next(x for x in NAMES if x[3:]==n)
    if n[:2]=='S7' and k in('WEST','NW'): # 원본은 등 뒤를 때린다: 반대쪽 그림을 뒤집는다
        b=K.load({'WEST':'EAST','NW':'NE'}[k],f)[:,::-1];return np.roll(b,2*AX-559,1).astype(np.uint8)
    return K.load(k,f).astype(np.uint8)
def small(a,s=S):
    im=Image.fromarray(a).convert('RGBa');w=round(560*s);im=im.resize((w,w),Image.LANCZOS).convert('RGBA');b=np.array(im);b[b[...,3]<10]=0;return b
def atlas(k):
    c=[K.load(k).astype(np.uint8)]+K.frames(k)+[atk(k,n) for n in AT];T=[];x=y=h=0;P=[]
    for a in c:
        b=small(a);ys,xs=np.where(b[...,3]>0);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;w,hh=x1-x0,y1-y0
        if x+w>1400:x=0;y+=h+2;h=0
        P.append((b[y0:y1,x0:x1],x,y));T.append([int(v) for v in(x,y,w,hh,round(x0-AX*S),round(y0-AY*S))]);x+=w+2;h=max(h,hh)
    o=np.zeros((y+h,1400,4),np.uint8)
    for b,X,Y in P:o[Y:Y+b.shape[0],X:X+b.shape[1]]=b
    Image.fromarray(o).save(A+f'hero10-act-{DN[k]}-v1.webp',quality=88,method=6,alpha_quality=95);return DN[k],T
# 봉을 뺀 모습: out=바깥(투명), inn=몸 위(메운다)
ST={'SOUTH':[('out',(187,268),(236,310)),('inn',(231,304),(288,353)),('inn',(313,367),(330,388)),('out',(141,446),(222,390))],
'WEST':[('out',(160,280),(248,348)),('inn',(248,348),(260,359)),('inn',(280,370),(301,391)),('out',(146,438),(231,391))],
'NW':[('out',(212,298),(233,314)),('out',(142,443),(214,399)),('inn',(238,386),(257,372)),('out',(416,443),(338,388))],
'NORTH':[('out',(138,447),(208,398)),('inn',(231,386),(251,369)),('out',(423,447),(351,396)),('inn',(329,384),(309,368))],
'NE':[('out',(372,270),(324,311)),('out',(230,381),(238,373)),('out',(419,446),(346,401)),('inn',(300,369),(325,388))],
'EAST':[('out',(394,263),(334,341)),('out',(325,357),(309,376)),('out',(374,453),(307,412)),('inn',(307,412),(278,396)),('out',(238,373),(246,379)),('inn',(240,374),(256,386))]}
ST['SW']=ST['SE']=ST['SOUTH']
def bare(k):
    a=K.load(k).astype(np.uint8);o=np.zeros((560,560),np.uint8);n=o.copy()
    for t,p,q in ST[k]:cv2.line(o if t=='out' else n,p,q,255,13 if t=='out' else 17)
    r=a[...,0].astype(int);g=a[...,1].astype(int);skin=(r>225)&(g>150)&(r-a[...,2].astype(int)>40)
    n[(o>0)|(a[...,3]<30)]=0
    bgr=cv2.inpaint(a[...,:3].copy(),n,5,cv2.INPAINT_TELEA);b=a.copy();b[...,:3]=np.where(n[...,None]>0,bgr,b[...,:3])
    b[(o>0)]=0;m=(b[...,3]>30).astype(np.uint8);c,l,s,_=cv2.connectedComponentsWithStats(m,connectivity=8);big=1+int(np.argmax(s[1:,4]));keep=cv2.dilate((l==big).astype(np.uint8),np.ones((3,3)))>0;b[~keep]=0;return b
def main():
    with ProcessPoolExecutor(4) as e:T=dict(e.map(atlas,K.D))
    open('kgt.json','w').write(json.dumps(T,separators=(',',':')))
    B={k:bare(k) for k in K.D};s=183/401
    for n,k in dict(front='SOUTH',frontR='SW',altR='SE',back='NORTH',backR='NE',backL='NW',side='EAST',sideL='WEST').items():
        o=Image.new('RGBA',(2470,192));im=Image.fromarray(small(B[k],s));o.paste(im,(8*190+95-round(AX*s),188-round(AY*s)));o.save(A+f'hero10-{n}-sheet-20261231v1.png',optimize=True)
    a=Image.fromarray(small(K.load('SOUTH').astype(np.uint8),546/401));bb=a.getbbox();a.crop(bb).save(A+'hero10-base-20261231v1.png',optimize=True);print(bb)
    o=Image.new('RGBA',(1200,768));C={}
    for i,(n,k) in enumerate(dict(nw='NW',n='NORTH',ne='NE',w='WEST',e='EAST',sw='SW',s='SOUTH',se='SE').items()):
        im=Image.fromarray(small(K.load(k).astype(np.uint8),.93));im=im.crop(im.getbbox());x,y=i%4*300,i//4*384;o.paste(im,(x,y+384-im.height));C[n]=[x,y,im.width,384]
    o.save(A+'hero10-preview-sheet-v1.png',optimize=True);print(json.dumps(C).replace('"','').replace(' ',''))
    v=Image.new('RGB',(8*280,560),(120,124,130))
    for i,k in enumerate(K.D):
        im=Image.fromarray(B[k]).crop((140,110,420,530));v.paste(im,(i*280,60),im)
    v.save('shots/kgb.png')
if __name__=='__main__':main()
