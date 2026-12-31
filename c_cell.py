from clean import *
a=np.array(Image.open('wk/cell.png'))
heal(a,[(916,604,1002,738),(760,692,836,760),(962,1190,1048,1324)],R=420)
F=a[960:1166,420:592].copy() # 4번 방 빈 바닥
def pave(x0,y0,x1,y1):
    T=a[y0-5:y1+5,x0-5:x1+5].astype(float);h,w=T.shape[:2];r=np.ones((h,w),bool);r[5:-5,5:-5]=0;b=(1e18,0,0)
    for v in range(0,F.shape[0]-h+1):
        for u in range(0,F.shape[1]-w+1):
            s=np.median(((F[v:v+h,u:u+w].astype(float)-T)**2).sum(2)[r])
            if s<b[0]:b=(s,u,v)
    s,u,v=b;P=F[v:v+h,u:u+w].astype(float);P+=np.clip(np.median(T[r]-P[r],0),-14,14)
    m=Image.new('L',(w,h),0);m.paste(255,(5,5,w-5,h-5));m=np.asarray(m.filter(ImageFilter.GaussianBlur(3)),float)[...,None]/255
    a[y0-5:y1+5,x0-5:x1+5]=np.clip(T*(1-m)+P*m,0,255).astype('uint8');print(b)
pave(938,226,1034,300);pave(938,300,1034,378);pave(1024,312,1064,352);pave(914,332,962,372)
pave(1582,236,1682,380);pave(1422,882,1504,992)
Image.fromarray(a).save('wk/cell2.png')
# 자는 사람 둘: 빈 침대(6번 방)로 바꾼다
im=Image.fromarray(a);bed=lambda b,s:im.crop(b).resize(s,Image.LANCZOS)
im.paste(im.crop((352,1083,412,1091)).point(lambda v:int(v*.72)),(136,1083))
b1=bed((1209,853,1408,960),(196,168));b2=bed((1209,853,1408,934),(275,86))
im.paste(b1,(72,208));im.paste(b2,(68,1089))
im.save('wk/cell2.png');im.crop((40,180,640,400)).resize((1200,440)).save('shots/ca.png');im.crop((40,1040,640,1210)).resize((1200,340)).save('shots/cb.png')
