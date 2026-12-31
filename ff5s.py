import numpy as np,json
from PIL import Image
from scipy import ndimage as N
Z=np.load('ff5key.npz');S0,P0=Z['S'],Z['P'];W=H=300;T=273;BS=9
def big(a):
    m=a[...,3]>70;L,k=N.label(m,np.ones((3,3)));z=N.sum(m,L,range(1,k+1));M=N.binary_dilation(L==1+int(np.argmax(z)),iterations=2);a[~M,3]=0;return a
SX=[(30,545),(590,1105),(1145,1660),(1705,2220),(2266,2790)];SO=[0,560,1115,1677,2235]
PX=[(0,428),(426,836),(822,1238),(1226,1650),(1642,2048)]
NZ=[[(293,617),(275,998)],[(697,615),(681,997)],[(1109,619),(1091,998)],[(1515,617),(1490,996)],[(1925,617),(1905,996)]]
bg=Image.new('RGB',(1500,1500),(96,92,110));out=[]
for i in range(5):
    l,r=SX[i];a=S0[:,l:r].copy();c=a.astype(int);yy,xx=np.mgrid[:a.shape[0],:a.shape[1]]
    reg=(xx+l-SO[i]<256)&(yy>512);red=reg&(c[...,0]>90)&(c[...,1]<92)&(c[...,2]<92)&(c[...,0]>c[...,1]*1.75)&(c[...,0]-c[...,1]>50)
    L,k=N.label(red);z=N.sum(red,L,range(1,k+1));red=np.isin(L,[j+1 for j in range(k) if z[j]>60])
    ring=N.binary_dilation(red,iterations=6)&reg&(c.max(-1)*0+c[...,:3].max(-1)<120)|N.binary_dilation(red,iterations=2)&reg&((c[...,1]<95)|(xx+l-SO[i]<200))
    a[red|ring,3]=0;a=big(a);A=a[...,3]>120;ys,xs=np.where(A);v=Image.fromarray(a[ys.min():ys.max()+1,xs.min():xs.max()+1]);k=T/v.height
    w=v.resize((round(v.width*k),T),Image.LANCZOS);X=np.where((np.asarray(w)[...,3]>90)[int(T*.88):].any(0))[0];x=round(W/2-(X[0]+X[-1])/2)
    q=Image.new('RGBA',(W,H));q.paste(w,(x,H-BS-T),w);O=Image.new('RGBA',(W*5,H));O.paste(q,(W,0));O.paste(q.transpose(Image.FLIP_LEFT_RIGHT),(0,0)) # 얼굴이 오른쪽을 보는 그림
    K=k*1.825;nz=[]
    for j,(t,b) in enumerate(((384,777),(776,1152))):
        l,r=PX[i];p=P0[t:b,l:r].copy();nx,ny=NZ[i][j][0]-l,NZ[i][j][1]-t;yy,xx=np.mgrid[:p.shape[0],:p.shape[1]]
        wat=(xx>nx-3)&(yy>ny-140)&(yy<ny+175);rgb=p[...,:3].astype(int);wat&=~((xx<nx+9)&(rgb.max(-1)<110)) # 노즐 테두리는 남긴다
        shoe=(yy>p.shape[0]-60)&(rgb[...,0]>rgb[...,2]);wat&=~shoe
        wat&=~((yy>ny+22)&(rgb[...,0]>rgb[...,2]+12)) # 바지는 몸
        bod=p.copy();bod[wat,3]=0;bod[(xx<70)&(rgb[...,2]>=rgb[...,0]-4),3]=0;bod=big(bod);w=p.copy();w[~wat,3]=0
        ys,xs=np.where(bod[...,3]>120);oy=ys.max();fx=np.where((bod[...,3]>150)[oy-14:oy].any(0))[0];ox=(fx[0]+fx[-1])/2
        d=np.hypot(xx-nx,yy-ny);w[...,3]=(w[...,3]*np.clip((118-d)/75,0,1)*(np.abs(yy-ny)<d*.62+6)).astype('uint8')
        def put(A,rot=0):
            im=Image.fromarray(A);
            if rot:im=im.rotate(rot,Image.BICUBIC,center=(nx,ny))
            g=im.resize((round(im.width*K),round(im.height*K)),Image.LANCZOS);C=Image.new('RGBA',(W,H));C.paste(g,(round(W/2-ox*K),round(H-BS-oy*K)));return C
        B=put(bod);F=B
        if j==0:O.paste(B,(2*W,0));nz.append(0)
        O.paste(F,((3+j)*W,0));nz.append([round((nx-ox)*K),round((oy-ny)*K)])
    O.save(f'st/demon/assets/folk8-n-ff{i+5}-v2.webp',quality=92,method=6);bg.paste(O,(0,i*300),O);out.append(nz)
bg.save('shots/ffsh5.png');print(json.dumps(out,separators=(',',':')))
