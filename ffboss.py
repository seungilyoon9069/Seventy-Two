import numpy as np,cv2,json
from PIL import Image,ImageDraw
from scipy import ndimage as N
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/';W=H=300;T=273;BS=9
def rd(f):
    a=cv2.imread(U+f+'-image.png',-1);return cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA)
def big(a):
    m=a[...,3]>70;L,k=N.label(m,np.ones((3,3)));z=N.sum(m,L,range(1,k+1));M=N.binary_dilation(L==1+int(np.argmax(z)),iterations=2);a[~M,3]=0;return a
s=rd('4b24df5b');print('투명',(s[...,3]<10).mean());s0=s.copy()
yy,xx=np.mgrid[:s.shape[0],:s.shape[1]];c=s.astype(int);R,G,B=c[...,0],c[...,1],c[...,2]
reg=(xx<190)&(yy>712)|(xx>452)&(yy>742)|(yy>1080)&(xx>185)&(xx<425)
ho=reg&(R>50)&(G>R*.6)&(G<R*.9)&(B<R*.5)&(R<235)&~((yy>1000)&(yy<1066)&(xx>165))&~((yy>1075)&(((xx>108)&(xx<306)&(yy<1172)&(xx<292))|(xx>405)))
L,k=N.label(N.binary_closing(ho,iterations=4)&reg);z=N.sum(ho,L,range(1,k+1));ho=np.isin(L,[i+1 for i in range(k) if z[i]>250])
ring=N.binary_dilation(ho,iterations=7)&reg&(c[...,:3].max(-1)<95);s[ho|ring|(N.binary_dilation(ho,iterations=2)&reg),3]=0;s=big(s)
wh=(c[...,:3].min(-1)>225)&(yy>520);Lw,k=N.label(wh);np.save('ffb.npy',s)
b=Image.new('RGB',(1400,1200),(96,92,150));
for i,a in enumerate((s0,s)):im=Image.fromarray(a);b.paste(im,(i*700,0),im)
b.save('shots/fb1.png')
fr=[];b=Image.new('RGB',(1800,600),(110,140,110))
for i,f in enumerate(('78c7ae22','e7b56af1','ce88907e','f2a77224')):
    a=rd(f).astype(int);R,G,B=a[...,0],a[...,1],a[...,2];mx=a[...,:3].max(-1)
    bg=(B>R*1.28+3)&(mx<175)&(B>=G-2);bg|=(mx<30)&(B>R+3);yy,xx=np.mgrid[:896,:768]
    bg|=(yy<335)|(xx<228);L,k=N.label(bg);z=N.sum(bg,L,range(1,k+1));bg=np.isin(L,[j+1 for j in range(k) if z[j]>45])
    o=a.astype('uint8').copy();fg=~bg;fg=N.binary_opening(fg,iterations=1)
    al=cv2.GaussianBlur(fg.astype('float32'),(0,0),.8);o[...,3]=(np.clip(al*1.6-.45,0,1)*255).astype('uint8');fr.append(o)
    im=Image.fromarray(o).crop((200,300,768,896)).resize((450,472));b.paste(im,(i*450,50),im)
np.save('ffbf.npy',np.stack(fr));b.save('shots/fb2.png')
s=np.load('ffb.npy') if 0 else s
yy,xx=np.mgrid[:s.shape[0],:s.shape[1]];c=s0.astype(int);mn=c[...,:3].min(-1)
s=s0.copy();s[ho|ring|(N.binary_dilation(ho,iterations=2)&reg),3]=0
kill=Image.new('L',(s.shape[1],s.shape[0]),0);d=ImageDraw.Draw(kill)
for P in([(0,720),(160,720),(172,770),(168,900),(168,1000),(168,1082),(118,1104),(108,1130),(108,1179),(0,1179)],
         [(556,800),(545,830),(500,830),(523,880),(526,935),(521,975),(538,1010),(536,1075),(541,1092),(552,1130),(552,1179),(651,1179),(651,800)],
         [(303,1060),(306,1179),(408,1179),(408,1120),(410,1090),(386,1082),(386,1064)],[(466,545),(496,590),(488,640),(462,655)]):d.polygon(P,fill=255)
m=np.asarray(kill)>0;boot=(xx<306)&(xx>280)&(yy>1085);m&=~boot;s[m&~((yy<660)&(mn<215)),3]=0
s[boot]=s0[boot];s[boot&((c[...,1]>c[...,0]*.6)&(c[...,0]>60)&(c[...,2]<c[...,0]*.5)|(xx>302)),3]=0
s[(mn>150)&(xx>512)&(yy>840)&(yy<1000)&(c.max(-1)*0+c[...,:3].max(-1)-mn<30),3]=0;s=big(s);A=s[...,3]>120;ys,xs=np.where(A);v=Image.fromarray(s[ys.min():ys.max()+1,xs.min():xs.max()+1]);k=T/v.height
w=v.resize((round(v.width*k),T),Image.LANCZOS);X=np.where((np.asarray(w)[...,3]>90)[int(T*.93):].any(0))[0];x=round(W/2-(X[0]+X[-1])/2)
q=Image.new('RGBA',(W,H));q.paste(w,(x,H-BS-T),w);O=Image.new('RGBA',(W*6,H));O.paste(q,(0,0));O.paste(q.transpose(Image.FLIP_LEFT_RIGHT),(W,0))
K=k*1.986;out=[0];NZ=[None,(303,366),(302,363),(306,371)];ox,oy=490,853;yy,xx=np.mgrid[:896,:768]
def put(a):
    im=Image.fromarray(a);g=im.resize((round(im.width*K),round(im.height*K)),Image.LANCZOS);C=Image.new('RGBA',(W,H));C.paste(g,(round(W/2-ox*K),round(H-BS-oy*K)));return C
for i,(o,f) in enumerate(zip(fr,('78c7ae22','e7b56af1','ce88907e','f2a77224'))):
    b=o.copy();a=b[...,:3].astype(int);wat=(yy<385)&(xx<322)&(a[...,2]>a[...,0]+8)&(a.max(-1)>90)
    b[wat,3]=0;b=big(b);C=put(b)
    if i:
        nx,ny=NZ[i];r=rd(f).astype(int);d=np.hypot(xx-nx,yy-ny);mx=r[...,:3].max(-1);al=np.clip((mx-88)/85,0,1)*(r[...,2]>r[...,0]-6)*np.clip((112-d)/70,0,1)*((yy<ny+6)&(xx<nx+14))
        w=r.astype('uint8').copy();out.append([round((nx-ox)*K),round((oy-ny)*K)])
    O.paste(C,((2+i)*W,0))
O.save('st/demon/assets/folk8-n-ff10-v2.webp',quality=92,method=6);bg=Image.new('RGB',O.size,(96,92,150));bg.paste(O,(0,0),O);bg.save('shots/fb3.png');print(json.dumps(out,separators=(',',':')))
