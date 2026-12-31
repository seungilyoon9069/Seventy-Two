from PIL import Image
import numpy as np
D=['SOUTH','SW','WEST','NW','NORTH','NE','EAST','SE'];N=['5192','2084','4408','0721','0918','3147','guard1','guard2','guard3']
S=Image.new('RGB',(9*200,8*150),(90,120,90));R=Image.new('RGB',(12*150,9*150),(90,120,90))
for i,n in enumerate(N):
    B=f'fz/art/futsal-{n}/';bad=[];lg=[]
    for r,d in enumerate(D):
        g=[]
        for k in range(7):
            a=Image.open(B+(f'run/{d}/run_{k:02}.png' if k else f'idle/IDLE_{d}.png')).convert('RGBA');m=np.asarray(a)
            if a.size!=(560,560):bad.append(('크기',d,k,a.size))
            al=m[...,3]>60;ys,xs=np.where(al);h=ys.max()-ys.min()+1
            if not 362<=h<=406 or not 503<=ys.max()<=520 or abs((xs.min()+xs.max())/2-280)>8:bad.append((d,k,int(h),int(ys.max()),int((xs.min()+xs.max())/2)))
            ex=(m[...,1].astype(int)-np.maximum(m[...,0],m[...,2])>50)&al
            if ex.sum()>40:bad.append(('초록',d,k,int(ex.sum())))
            g.append(al)
            if k==0:q=a.crop((130,100,430,530)).resize((105,150),Image.LANCZOS);S.paste(q,(i*200+40,r*150),q)
            if d in('SW','EAST') and k:q=a.crop((80,100,480,530)).resize((140,150),Image.LANCZOS);R.paste(q,((k-1+(6 if d=='EAST' else 0))*150,i*150),q)
        f=lambda a,b:(a!=b)[380:].sum()/b[380:].sum();lg.append(round(float(np.mean([f(g[j],g[j+3]) for j in(1,2,3)])),2))
    print(n,'이상',bad[:8],len(bad),'다리바뀜',dict(zip(D,lg)))
S.save('shots/fz1.png');R.save('shots/fz2.png')
