from PIL import Image
import numpy as np
B='f5/art/futsal-5192/';D=['SOUTH','SW','WEST','NW','NORTH','NE','EAST','SE']
S=Image.new('RGB',(7*200,8*200),(90,120,90))
for r,d in enumerate(D):
    L=[]
    for c,p in enumerate([f'idle/IDLE_{d}.png']+[f'run/{d}/run_{i:02}.png' for i in range(1,7)]):
        a=Image.open(B+p).convert('RGBA');n=np.array(a);b=a.getchannel('A').point(lambda v:255*(v>40)).getbbox();x=n[...,3]>200
        g=((n[...,1].astype(int)-np.maximum(n[...,0],n[...,2]))>50)&x
        L.append((b[1],b[3],b[3]-b[1],(b[0]+b[2])//2,int(g.sum())))
        q=a.resize((200,200),Image.LANCZOS);S.paste(q,(c*200,r*200),q)
    print(d,L)
S.save('shots/f5.png')
