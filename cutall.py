import numpy as np,json
from PIL import Image
from scipy import ndimage as N
P=['/tmp/claude-0/-home-user/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/images/10.webp','/root/.claude/projects/-home-user/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/tool-results/image-8d900690ead55421dc42093b86d07173e20659d3958f36cdf90d1735661d109e.webp','/root/.claude/projects/-home-user/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/tool-results/image-61bc7c75d461e1315d47007dc079e9f7c19d8b3c5ded0f87353e2391a65934fa.webp']
NM0=[['rider-f','store','cafe','bankw','bankm','bankboss','granny','grandpa','market'],['jog','mom','polm','polf','detect','swat2','soldier','doctor','nurse']]
NM=[NM0[0],['fire','mech','taxi','cook','farmer','station','guard','parcel'],NM0[1]]
import os;os.makedirs('wk/c',exist_ok=True)
for p,nm in zip(P,NM):
    A=np.asarray(Image.open(p).convert('RGB')).astype(float);H=A.shape[0];h=H//len(nm)
    
    for r,n in enumerate(nm):
        a=A[r*h:(r+1)*h];m=np.minimum(a[...,0],a[...,2])-a[...,1]
        white=N.binary_dilation((a.min(2)>250),np.ones((1,1)));cols=(m>150).mean(0)>.05;x0,x1=np.where(cols)[0][[0,-1]];a=a[:,x0+3:x1-2];m=m[:,x0+3:x1-2]
        bg=m>62;near=N.binary_dilation(bg,iterations=2)
        al=np.where(near,1-np.clip(m,0,225)/225,1.);al[al<.08]=0
        e=al[...,None];c=a.copy();k=near&(al>0);c[k]=np.clip((a[k]-(1-e[k])*np.array([255,0,255.]))/np.maximum(e[k],.08),0,255)
        t=np.minimum(c[...,0],c[...,2])-c[...,1]-14;s=near&(t>0);c[...,0][s]-=t[s];c[...,2][s]-=t[s]
        o=np.dstack([c,al*255]).clip(0,255).astype('uint8');L,q=N.label(al>.35);z=N.sum(al>.35,L,range(1,q+1));I=np.argsort(-z)[:5]+1;S=N.find_objects(L)
        B=sorted([(S[i-1][1].start,i) for i in I]);out=[]
        for j,(_,i) in enumerate(B):
            b=S[i-1];ms=N.binary_dilation(L==i,iterations=2);w=o.copy();w[...,3]=np.where(ms,w[...,3],0)
            y0,y1,X0,X1=max(0,b[0].start-2),b[0].stop+2,max(0,b[1].start-2),b[1].stop+2;Image.fromarray(w[y0:y1,X0:X1]).save(f'wk/c/{n}_{j}.png');out.append((X1-X0,y1-y0))
        assert len(B)==5,n
        if min(q[1] for q in out)<165:print(n,out,[int(x) for x in sorted(-z)[:6]])
S=Image.new('RGB',(1900,1600),'#7c8f7c')
for i,n in enumerate(sum(NM,[])):
    for j in range(5):
        a=Image.open(f'wk/c/{n}_{j}.png');S.paste(a,(i%4*470+j*90+5,i//4*225+10),a)
S.save('shots/cut.png')
