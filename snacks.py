from PIL import Image
import numpy as np
from scipy import ndimage as N
from trees import U
C=128
def sheet(f,out,tint):
    a=np.asarray(Image.open(U+f).convert('RGB')).astype(float);H,W=a.shape[:2];cw,ch=W/5,H/2
    S=Image.new('RGBA',(C*10,C));mx,mn=a.max(2),a.min(2)
    bg=(mn>=236)&(mx-mn<14)
    lab,n=N.label(bg);bd=np.setdiff1d(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]),[0]);fg=~np.isin(lab,bd)
    lb,m=N.label(fg,np.ones((3,3)));sz=N.sum(fg,lb,range(m+1));cm=N.center_of_mass(fg,lb,range(1,m+1))
    cell={}
    for i in range(1,m+1):
        if sz[i]<60:continue
        y,x=cm[i-1];cell.setdefault((int(y//ch),int(x//cw)),[]).append(i)
    print(f,W,H,{k:[int(sz[i]) for i in v] for k,v in sorted(cell.items())})
    for (r,c),v in cell.items():
        al=np.isin(lb,v);al=N.binary_erosion(al,iterations=1)
        ys,xs=np.where(al);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        p=np.dstack([a*al[...,None],al*255.])[y0:y1,x0:x1];s=min((C-6)/(x1-x0),(C-6)/(y1-y0));w,h=round((x1-x0)*s),round((y1-y0)*s)
        q=np.dstack([np.asarray(Image.fromarray(p[...,j].astype('f4'),'F').resize((w,h),Image.LANCZOS)) for j in range(4)]);A=np.clip(q[...,3],0,255)
        rgb=np.where(A[...,None]>1,q[...,:3]*255/np.maximum(A,1)[...,None],0)
        o=Image.fromarray(np.dstack([np.clip(rgb,0,255),A]).astype('u1'),'RGBA');S.paste(o,((r*5+c)*C+(C-w)//2,(C-h)//2))
    S.save(out+'.webp',quality=90,method=6);return S
A=sheet('4a676240-image.jpg','item-ice',0);B=sheet('2992164a-image.jpg','item-ramen',0)
v=Image.new('RGB',(1280,260),(40,46,70));v.paste(A,(0,0),A);v.paste(B,(0,130),B);v.save('snacks.png')
