import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
from scipy.interpolate import splprep,splev
a=np.asarray(Image.open('/root/.claude/projects/-home-user/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/tool-results/image-0e984e35c565818adf6eb88c7e4b0153661470759d194876c5da6a2b97446e45.webp').convert('RGB')).astype(float)
R,G,B=a[...,0],a[...,1],a[...,2];g=G-np.maximum(R,B) # 초록 정도
bgv=np.median(g[:200]);al=np.clip(1-(g-8)/(bgv*.62-8),0,1);al[nd.uniform_filter(al,5)<.12]=0
c=a.copy();c[...,1]=np.minimum(G,np.maximum(R,B)+4) # 초록 번짐 빼기
c2=np.dstack([c*al[...,None],al*255])
L=[[(362,258),(410,322),(458,382),(510,432),(562,480),(622,515),(692,527),(760,512),(826,485)],[(1332,788),(1275,738),(1215,690),(1158,638),(1098,592),(1040,566),(985,562),(930,582),(872,606)],[(845,1003),(780,967),(710,937),(642,900),(585,856),(545,803),(500,772),(445,757),(378,762)]]
N,HW=360,140;S=Image.new("RGBA",(360,3*168))
for k,P in enumerate(L):
    P=np.array(P,float);t,_=splprep(P.T,s=60);u=np.linspace(0,1,1500);x,y=splev(u,t);d=np.r_[0,np.cumsum(np.hypot(np.diff(x),np.diff(y)))]
    print(k,'길이',d[-1]);w=np.interp(np.linspace(d[-1]*1.0,-d[-1]*.05,N),np.r_[-d[-1]*.05,d],np.r_[0-.05,u]) # 왼쪽 꼬리, 오른쪽 머리
    X,Y=splev(w,t);dx,dy=splev(w,t,der=1);n=np.hypot(dx,dy);dx,dy=-dx/n,-dy/n
    v=np.linspace(-HW,HW,280)[:,None];sx=X[None]+(-dy)[None]*v;sy=Y[None]+dx[None]*v
    o=np.dstack([nd.map_coordinates(c2[...,i],[sy,sx],order=1) for i in range(4)]);A=o[...,3:4]/255
    rgb=np.where(A>.02,o[...,:3]/np.maximum(A,.02),0)*.86+np.array([26,74,110])*.14;im=Image.fromarray(np.dstack([rgb,o[...,3]]).clip(0,255).astype('uint8'))
    S.paste(im.resize((360,168),Image.LANCZOS),(0,k*168))
S.save('st/demon/assets/koi-v1.webp',quality=90,method=6);q=Image.new('RGB',S.size,(30,80,120));q.paste(S,(0,0),S);q.resize((900,1050)).save('shots/koi.png')
# 연못 위 연잎만 따로 (잉어가 밑으로 지나간다), 실내 정원 연못은 뒷마당 물로 채운다
y=Image.open('wk/v3c.png').convert('RGB');b=np.asarray(y).astype(int);x0,y0,x1,y1=308,908,852,1192
p=b[y0:y1,x0:x1];m=(p[...,1]>p[...,2]+6)|(p[...,0]>p[...,2]+10);m[230:,:80]|=True
m=nd.binary_dilation(nd.binary_opening(m,iterations=1),iterations=1);lb,n=nd.label(m);z=nd.sum(m,lb,range(1,n+1));m=np.isin(lb,1+np.nonzero(z>60)[0])
Image.fromarray(np.dstack([p.astype('uint8'),(m*255).astype('uint8')])).save('st/demon/assets/koi-pad-v1.webp',quality=88,method=6)
v=Image.open('wk/v1c.png').convert('RGB');w=y.crop((430,930,740,1120)).resize((122,74),Image.LANCZOS);k=Image.new('L',v.size,0)
from PIL import ImageDraw
ImageDraw.Draw(k).polygon([(410,224),(524,224),(524,290),(410,293)],fill=255);k=k.filter(ImageFilter.GaussianBlur(1.5))
l=v.copy();l.paste(w,(406,222));v.paste(l,(0,0),k);v.save('wk/v1d.png');v.crop((380,190,560,320)).resize((720,520)).save('shots/pond.png')
