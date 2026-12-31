import numpy as np,json
from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage as N
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
S=[('8ea86d49',['jar','eye',None,None,'crown']),('f80e2155',['censer','crane','lion','duck','hunmin']),('fa65f74d',['nanjung','sillok','jingbi','clock',None]),
('246a8545',['pole']),('113b3a22',['silver','neck','belt','sarira','dragon']),('be122e11',['tripi','maitreya','bell','dongui']),('d191e1cf',['jikji',None,None,None]),
('29ab82e7',['sword']),('4b798834',['horse','rider','mask','star',None,'yusa']),('04931a4d',['beast'])]
def key(im):
    a=np.asarray(im.convert('RGB')).astype(float);r,g,b=a[...,0],a[...,1],a[...,2]
    bg=np.median(np.concatenate([a[:12].reshape(-1,3),a[-12:].reshape(-1,3)]),0)
    # 초록이 다른 색보다 튀는 정도로 투명도
    ex=g-np.maximum(r,b);e0=bg[1]-max(bg[0],bg[2])
    al=1-np.clip((ex-18)/(e0*.62-18),0,1)
    g2=np.where(al>.97,np.minimum(g,np.maximum(r,b)+24),np.minimum(g,np.maximum(r,b)+6))
    k=al[...,None];rgb=np.stack([r,g2,b],-1)
    rgb=np.where((k<.98)&(k>.05),np.clip((rgb-(1-k)*np.array([bg[0],min(bg[1],max(bg[0],bg[2])+6),bg[2]]))/np.maximum(k,.2),0,255),rgb)
    return np.dstack([rgb,al*255])
out={}
if __name__=='__main__':
    for f,names in S:
        im=Image.open(U+f+'-image.webp');A=key(im);H,W=A.shape[:2]
        O=np.asarray(im.convert('RGB')).astype(float);r,g,b=O[...,0],O[...,1],O[...,2]
        # 빛 테두리와 초록 그림자: 바깥에서 이어진 부분만 지운다
        if f in('8ea86d49','113b3a22','d191e1cf','246a8545','04931a4d'):
            gl=(g>r+14)&(r<.8*np.maximum(g,b)) if f!='d191e1cf' else (g>r+12)&(g>b+12)|(r+g>b*2+60)&(g>r*.8)&(A[...,3]<250)
            if f=='113b3a22':gl&=(r<.42*np.maximum(g,b))
            if f=='246a8545'or f=='04931a4d':gl=(g>r+30)&(g>b+30)
            free=(A[...,3]<40)|gl;L0,n0=N.label(free);ids=set(L0[0])|set(L0[-1])|set(L0[:,0]);ids.discard(0)
            out0=np.isin(L0,list(ids));sf=N.gaussian_filter((~out0).astype(float),1.0);A[...,3]*=np.clip((sf-.35)/.4,0,1)
        if f=='8ea86d49': # 유리 눈: 동그란 공만 남긴다
            yy,xx=np.mgrid[0:H,0:W];z=W/2000;d=np.hypot(xx-637*z,yy-467*z);eye=(xx>420*z)&(xx<850*z)
            A[...,3]=np.where(eye,np.clip((164*z-d),0,1)*255,A[...,3])
        m=A[...,3]>150
        m=N.binary_opening(m,iterations=2)
        if names==['sword']:parts=[(slice(0,H),slice(0,W),m)]
        else:
            d=N.binary_dilation(m,iterations=9);L,n=N.label(d);sz=N.sum(d,L,range(1,n+1));idx=np.argsort(-np.array(sz))[:len(names)]+1
            bx=N.find_objects(L);it=[(bx[i-1],i) for i in idx]
            if f=='4b798834':it.sort(key=lambda q:((q[0][0].start+q[0][0].stop)/2>H/2,q[0][1].start))
            else:it.sort(key=lambda q:q[0][1].start)
            parts=[(q[0][0],q[0][1],L==q[1]) for q in it]
        print(f,[ (p[1].start,p[1].stop,p[0].start,p[0].stop) for p in parts])
        for nm,(sy,sx,M) in zip(names,parts):
            if not nm:continue
            B=A.copy();B[...,3]*=M
            out[nm]=Image.fromarray(np.clip(B,0,255).astype('uint8'),'RGBA').crop((sx.start,sy.start,sx.stop,sy.stop))
    import pickle;pickle.dump(out,open('rl.pkl','wb'))
    C=Image.new('RGB',(6*300,5*300),(23,18,31))
    for i,(k,v) in enumerate(out.items()):
        v=v.copy();v.thumbnail((280,280),Image.LANCZOS);C.paste(v,(i%6*300+10,i//6*300+10),v)
    C.save('shots/rl.png')
