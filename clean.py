# 그림 속에 굳은 사람·글자를 둘레와 가장 잘 맞는 바닥 조각으로 덮는다
import numpy as np,sys
from PIL import Image,ImageFilter
def heal(a,boxes,R=130,keep=()):
    H,W=a.shape[:2];bad=np.zeros((H,W),bool)
    for x0,y0,x1,y1 in list(boxes)+list(keep):bad[y0:y1,x0:x1]=1
    I=np.pad(np.cumsum(np.cumsum(bad,0),1),((1,0),(1,0)))
    src=a.copy()
    for x0,y0,x1,y1 in boxes:
        m=5;X0,Y0,X1,Y1=max(0,x0-m),max(0,y0-m),min(W,x1+m),min(H,y1+m);h,w=Y1-Y0,X1-X0
        ring=np.ones((h,w),bool);ring[y0-Y0:h-(Y1-y1),x0-X0:w-(X1-x1)]=0
        ring&=~(bad[Y0:Y1,X0:X1]);T=src[Y0:Y1,X0:X1].astype(np.float32)[ring];best=(1e18,0,0)
        for st,cent,rad in((3,(0,0),R),(1,None,3)):
            cx,cy=cent or(best[1],best[2])
            for dy in range(cy-rad,cy+rad+1,st):
                if Y0+dy<0 or Y1+dy>H:continue
                for dx in range(cx-rad,cx+rad+1,st):
                    if X0+dx<0 or X1+dx>W:continue
                    u,v,p,q=X0+dx,Y0+dy,X1+dx,Y1+dy
                    if I[q,p]-I[v,p]-I[q,u]+I[v,u]:continue
                    s=((src[v:q,u:p][ring].astype(np.float32)-T)**2).mean()*(1+(abs(dx)+abs(dy))/900)
                    if s<best[0]:best=(s,dx,dy)
        s,dx,dy=best
        if s>1e17:print('못 찾음',(x0,y0,x1,y1));continue
        al=Image.new('L',(w,h),0);al.paste(255,(x0-X0,y0-Y0,x1-X0,y1-Y0));al=np.asarray(al.filter(ImageFilter.GaussianBlur(1.6)),np.float32)[...,None]/255
        a[Y0:Y1,X0:X1]=(a[Y0:Y1,X0:X1]*(1-al)+src[Y0+dy:Y1+dy,X0+dx:X1+dx]*al).astype(np.uint8)
        if s>1500:print('덜 맞음',(x0,y0,x1,y1),int(s))
    return a
