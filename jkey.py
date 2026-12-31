import numpy as np,cv2
from PIL import Image
D=['SOUTH','SW','WEST','NW','NORTH','NE','EAST','SE']
def key(n,d):
    if d=='SE':return key(n,'SW')[:,::-1].copy()
    im=np.asarray(Image.open(f'jcz/{n}/IDLE_{d}.png').convert('RGB')).astype(np.float32);r,g,b=im[...,0],im[...,1],im[...,2]
    ex=g-np.maximum(r,b);bx=float(np.median(ex[:30]));ex=ex*(118/bx)
    a=np.clip((98-ex)/72,0,1)
    if n=='jangcheon': # 담배 연기: 초록이 비쳐 보이는 희뿌연 점은 버린다
        smoke=(ex>12)&(g>120);a[smoke]=0
    hard=(a>.35).astype(np.uint8);c,l,s,_=cv2.connectedComponentsWithStats(hard,connectivity=4)
    big=1+int(np.argmax(s[1:,4]));keep=cv2.dilate((l==big).astype(np.uint8),np.ones((3,3)))>0;a[~keep]=0
    o=im.copy();o[...,1]=np.minimum(g,np.maximum(r,b)+2)
    ed=cv2.erode((a>.97).astype(np.uint8),np.ones((9,9)))==0;o[ed,1]=np.minimum(o[ed,1],o[ed,0]+4);o[ed,2]=np.minimum(o[ed,2],o[ed,0]+8)
    if n=='jangcheon' and d in('SOUTH','SW'): # 볼에 걸친 연기 고리를 살빛으로 메운다
        m=np.zeros(a.shape,np.uint8);cv2.ellipse(m,(203,369),(16,20),0,0,360,255,-1);m[a<.5]=0;q=cv2.inpaint(o.clip(0,255).astype(np.uint8),m,7,cv2.INPAINT_TELEA);o[m>0]=q[m>0]
    return np.dstack([o,a*255]).clip(0,255).astype(np.uint8)
if __name__=='__main__':
    for n in('jangcheon','yuseongrak'):
        o=None
        for i,d in enumerate(D):
            k=key(n,d);np.save(f'jcz/{n}-{d}.npy',k);h,w=k.shape[:2]
            if o is None:o=Image.new('RGB',(w*4,h*2),(200,90,200))
            im=Image.fromarray(k);o.paste(im,(i%4*w,i//4*h),im);al=k[...,3]>60;ys,xs=np.where(al);print(n,d,(w,h),xs.min(),xs.max(),ys.min(),ys.max())
        o.resize((o.width*7//10,o.height*7//10)).save(f'shots/k-{n}.png')
