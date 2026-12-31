import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as N
Z=np.load('ffkey.npz')
def erase(a,poly):
    m=Image.new('L',(a.shape[1],a.shape[0]),0);ImageDraw.Draw(m).polygon(poly,fill=255);m=np.asarray(m.filter(ImageFilter.GaussianBlur(1.5)))/255.;a=a.astype(float).copy();a[...,3]*=1-m;return a.astype('uint8')
def big(a,n=1,mn=0):
    L,k=N.label(a[...,3]>70,np.ones((3,3)));z=N.sum(a[...,3]>70,L,range(1,k+1));keep=[i+1 for i in np.argsort(-z)[:n]];m=N.binary_dilation(np.isin(L,keep),iterations=2);a=a.copy();a[~m,3]=0;return a
H1=[(505,1062),(540,1040),(583,1110),(592,1250),(594,1405),(530,1432),(512,1470),(506,1530),(400,1530),(400,1118),(468,1116),(496,1092)]
st=[big(erase(Z['s0'],H1)),big(erase(Z['s1'],[(x+(6 if y<1300 else 6),y-11) for x,y in H1])),big(erase(Z['s2'],[(x+(12 if y<1300 else 18),y-(68 if y<1300 else 0)) for x,y in H1])),
    big(erase(Z['s3'],[(270,860),(338,862),(342,905),(322,945),(324,966),(350,972),(366,935),(376,900),(420,960),(458,1010),(462,1085),(430,1100),(420,1125),(420,1172),(270,1172)]))]
b=Image.new('RGB',(2000,700),(90,120,100))
for i,a in enumerate(st):
    im=Image.fromarray(a);k=1 if i<3 else 1600/1254;c=im.crop((int(200/k),int(800/k),int(1100/k),int(1590/k))).resize((500,440),Image.LANCZOS);b.paste(c,(i*500,0),c)
    c=im.resize((250,250),Image.LANCZOS);b.paste(c,(i*500+100,445),c)
b.save('shots/ffst.png')
np.savez_compressed('ffst.npz',*st)
a=st[3];r=(a[...,0]>70)&(a[...,1]<55)&(a[...,2]<70);m=np.zeros(r.shape,bool);m[1040:1125,405:462]=1;m[895:985,300:368]=1;a[r&m,3]=0
SP=[dict(f='p0',P=[(20,482,30,802),(960,1580,40,802),(0,530,822,1578),(985,1585,822,1578)],nz=[None,(1185,385),(150,1155),(1205,1150)],sg=-1,hw=(617,331),boot=(355,705,470,800)),
    dict(f='p1',P=[(0,523,0,795),(1077,1600,0,795),(0,523,804,1600),(1077,1600,804,1600)],nz=[None,(1205,285),(125,1110),(1210,1110)],sg=-1,hw=(594,325),boot=(372,700,472,790)),
    dict(f='p2',P=[(0,526,0,815),(0,526,826,1600),(536,1062,826,1600),(1070,1600,826,1600)],nz=[(435,330),(345,1145),(872,1145),(1408,1145)],sg=1,hw=(568,298),boot=(55,700,162,782)),
    dict(f='p3',P=[(0,372,150,760),(365,772,150,760),(735,1180,150,760),(1150,1600,150,760),(1150,1600,860,1460)],nz=[None,(625,415),(998,408),(1410,418),(1440,1110)],sg=1,hw=(441,228),boot=(35,685,115,745))]
W=H=300;T=273;BS=9;out={}
bg=Image.new('RGB',(1800,1200),(96,92,110))
for i,(s,q) in enumerate(zip(st,SP)):
    S=Image.new('RGBA',(W*(2+len(q['P'])),H))
    A=s[...,3]>120;ys,xs=np.where(A);v=Image.fromarray(s[ys.min():ys.max()+1,xs.min():xs.max()+1]);k=T/v.height
    w=v.resize((round(v.width*k),T),Image.LANCZOS);Q=np.asarray(w)[...,3]>90;X=np.where(Q[int(T*.88):].any(0))[0];x=round(W/2-(X[0]+X[-1])/2)
    c=Image.new('RGBA',(W,H));c.paste(w,(x,H-BS-T),w);S.paste(c,(0,0));S.paste(c.transpose(Image.FLIP_LEFT_RIGHT),(W,0))
    a=Z[q['f']];K=k*q['hw'][0]/q['hw'][1];x0,y0,x1,y1=q['boot'];tp=a[y0:y1,x0:x1,:3];tm=(a[y0:y1,x0:x1,3]>200).astype('uint8')*255
    nz=[];ref=None
    for j,(l,r,t,bt) in enumerate(q['P']):
        p=a[t:bt,l:r].copy();lab,n=N.label(p[...,3]>60,np.ones((3,3)));z=N.sum(p[...,3]>60,lab,range(1,n+1));m0=1+int(np.argmax(z));O=N.find_objects(lab)[m0-1];bod=lab==m0
        # 몸이 어디쯤인지: 부츠 자리로 맞춘다
        R=cv2.matchTemplate(p[...,:3].astype('uint8'),tp,cv2.TM_CCORR_NORMED,mask=cv2.merge([tm]*3));R=np.nan_to_num(R,posinf=0,neginf=0);R[:int(R.shape[0]*.6)]=0
        if j: R[:,[u for u in range(R.shape[1]) if abs(u-(ref+ (0)))>190]]=0 if q['f']!='p0' else R[:,[u for u in range(R.shape[1]) if abs(u-(ref))>190]]
        by,bx=np.unravel_index(np.argmax(R),R.shape)
        if j==0:
            ref=bx;f=p[int((y1-t)-60):y1-t+8,:,3]>150;fx=np.where((f&bod[int((y1-t)-60):y1-t+8]).any(0))[0]
            lo=[u for u in fx if q['f']!='p1' or u<472];cx=(min(lo)+max(lo))/2-bx;by0=y1-t-by
        ox=bx+cx;oy=by+by0 # 발 가운데와 바닥
        yy,xx=np.mgrid[:p.shape[0],:p.shape[1]];n0=q['nz'][j]
        al=p[...,3].astype(float)
        cent=N.center_of_mass(p[...,3]>60,lab,range(1,n+1));drop=[g+1 for g,(cy,cX) in enumerate(cent) if g+1!=m0 and (n0 is None or (cX-(n0[0]-l))*q['sg']<-6 or cy>oy-(oy-(n0[1]-t))*.62)]
        al[np.isin(lab,drop)]=0;al[(lab==0)]=np.minimum(al[lab==0],al[lab==0]*.8)
        far=N.distance_transform_edt(~np.isin(lab,[g for g in range(1,n+1) if g not in drop]));al[far>2.5]=0
        # 발치의 물보라는 지운다 (그림마다 달라서 깜박인다)
        rgb=p[...,:3].astype(int);pale=(rgb.min(-1)>105)&(rgb.max(-1)-rgb.min(-1)<70)
        if n0: 
            low=(yy>oy-(oy-(n0[1]-t))*.30)&((xx-ox)*q['sg']>(150 if q['f']=='p2' else 9e9));al[low&~((rgb.max(-1)<135))]=0
            d=(xx-(n0[0]-l))*q['sg'];ed=(r-l-(n0[0]-l) if q['sg']>0 else n0[0]-l);ed=min(ed,215 if q['f']!='p3' else 160)
            wz=(d>-7)&(yy<(n0[1]-t)+np.abs(d)*.9+16)&((rgb.max(-1)>95)&(rgb[...,2]>=rgb[...,0]-14)|(d>14));al=np.where(wz,0,al)
        al=al*np.clip((oy+16-yy)/14,0,1)
        blu=(rgb[...,2]>=rgb[...,0]-4)&(rgb.max(-1)>70);al[blu&((xx-ox)*q['sg']<-(150 if q['f']=='p0' else 165))&(q['f'] in('p0','p3'))&(yy<oy-20)]=0
        if q['f']=='p2':al[(xx>ox+175)&(yy>oy-430)&(yy<oy+20)&pale]=0;al[(yy>oy-75)&(np.abs(xx-ox)<100)&pale&(rgb[...,0]-rgb[...,2]<40)]=0
        if q['f']=='p1':al*=np.where((yy>oy-70)&(xx>ox+190),np.clip((ox+232-xx)/42,0,1),1)
        if n0:p[...,3]=al.clip(0,255);p=big(p);al=p[...,3].astype(float)
        im=Image.fromarray(np.dstack([p[...,:3],al.clip(0,255)]).astype('uint8'));g=im.resize((round(im.width*K),round(im.height*K)),Image.LANCZOS)
        px,py=round(W/2-ox*K),round(H-BS-oy*K);c=Image.new('RGBA',(W,H));c.paste(g,(px,py),g);S.paste(c,((2+j)*W,0))
        nz.append(None if n0 is None else [round((n0[0]-l)*K+px-W/2),round(H-BS-((n0[1]-t)*K+py))])
        print(i,j,'boot',bx,by,'nz',nz[-1])
    S.save(f'st/demon/assets/folk8-n-ff{i+1}-v2.webp',quality=92,method=6);bg.paste(S,(0,i*300),S);out[i]=nz
bg.save('shots/ffsh.png');print(out)
