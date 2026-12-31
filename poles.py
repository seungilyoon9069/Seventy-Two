from PIL import Image
import numpy as np
from scipy import ndimage as N
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
fs=dict(pole1='9d2759a5',pole2='9ee270f5',lamp1='52209c4c',lamp2='03868270',lamp3='235035e6')
out=[]
for k,f in fs.items():
    a=np.asarray(Image.open(U+f+'-image.webp').convert('RGB')).astype(int)
    print(k,a.shape,a[5,5])
    bg=a.min(2)>=236
    lab,n=N.label(bg)                      # white areas; keep small bright areas inside (lamp glass, signs)
    e=np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]);e=e[e>0]
    hole=np.isin(lab,e)
    sz=N.sum(bg,lab,range(n+1))
    for i in np.where(sz>250)[0]:
        if i and i not in e:
            ys,xs=np.where(lab==i);print('  inner',int(sz[i]),xs.min(),ys.min(),xs.max(),ys.max())
    m=~hole
    np.save(f'm_{k}.npy',m)
    ys,xs=np.where(m);print('  box',xs.min(),ys.min(),xs.max(),ys.max())
import json
H=dict(pole1=900,pole2=900,lamp1=700,lamp2=700,lamp3=700)
info={}
for k,f in fs.items():
    a=np.asarray(Image.open(U+f+'-image.webp').convert('RGB')).astype(float)
    bg=a.min(2)>=236;lab,n=N.label(bg);e=np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]);e=set(e[e>0])
    hole=np.isin(lab,list(e));sz=N.sum(bg,lab,range(n+1))
    for i in range(1,n+1):
        if i in e or sz[i]<12: continue
        ys,xs=np.where(lab==i);c=a[ys,xs];cy,cx=ys.mean(),xs.mean()
        neutral=(c.max(1)-c.min(1)).mean()<7 and c.mean()>243
        if k.startswith('pole') and neutral and not(k=='pole2' and cx>1060) : hole|=lab==i
        if k=='lamp3' and 640<cx<735 and 265<cy<315: hole|=lab==i
    al=(~hole).astype(float)
    lb,m=N.label(al>0,np.ones((3,3)));s=N.sum(al,lb,range(m+1));al[s[lb]<60]=0
    near=N.binary_dilation(hole,iterations=2)&(a.min(2)>205)&(al>0)   # light fringe next to the cutout
    if k.startswith('pole'): al[near&(a.min(2)>222)]=0
    if k=='lamp1':
        lo=(a.min(2)>150)&((a.max(2)-a.min(2))<22)&(np.arange(a.shape[0])[:,None]>1615);g=hole.copy()
        for _ in range(60): g|=N.binary_dilation(g)&lo&(a.min(2)>172)
        al[g]=0
    ys,xs=np.where(al>0);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    p=np.dstack([a*al[...,None],al*255])[y0:y1,x0:x1]
    s=H[k]/(y1-y0);w=round((x1-x0)*s)
    im=[Image.fromarray(p[...,j].astype('f4'),'F').resize((w,H[k]),Image.LANCZOS) for j in range(4)]
    q=np.dstack([np.asarray(z) for z in im]);A=np.clip(q[...,3],0,255);rgb=np.where(A[...,None]>1,q[...,:3]*255/np.maximum(A,1)[...,None],0)
    o=Image.fromarray(np.dstack([np.clip(rgb,0,255),A]).astype('u1'),'RGBA');o.save(f'{k}.webp',quality=92,method=6)
    info[k]=dict(w=w,h=H[k],x0=int(x0),y0=int(y0),s=s)
print(info);json.dump(info,open('poles.json','w'))
S=Image.new('RGB',(2700,1000),(70,90,70));x=10
for k in fs:
    o=Image.open(k+'.webp').convert('RGBA');S.paste(o,(x,50),o);x+=o.width+20
S.crop((0,0,x,1000)).save('poles.png')
G=dict(lamp1=(805,95,1100,225),lamp2=(810,90,1125,210),lamp3=(895,125,1130,222))
import shutil
D='st/demon/assets/'
for k in fs:
    shutil.copy(k+'.webp',D+f'street-{k}-v1.webp')
    if k in G:
        i=info[k];q=np.asarray(Image.open(k+'.webp').convert('RGBA')).astype(float).copy()
        b=[round((v-(i['x0'] if n%2==0 else i['y0']))*i['s']) for n,v in enumerate(G[k])]
        r=q[b[1]:b[3],b[0]:b[2]];lum=r[...,:3].mean(2);g=(lum>150)&(r[...,0]>r[...,2]+4)
        for c,t in enumerate((.70,.75,.80)): r[...,c][g]=(lum*t)[g]
        Image.fromarray(q.astype('u1'),'RGBA').save(D+f'street-{k}-off-v1.webp',quality=92,method=6)
P=dict(pole1=dict(b=(700,1700),h=270,L=[(341,159),(392,195),(645,960)],R=[(1070,203),(1003,235),(750,960)]),
 pole2=dict(b=(707,1722),h=270,L=[(105,298),(140,352),(200,381)],R=[(1306,346),(1262,379),(1192,395)],lt=(1135,165)),
 lamp1=dict(b=(546,1665),h=205,lt=(950,165)),lamp2=dict(b=(456,1685),h=205,lt=(970,150)),lamp3=dict(b=(477,1680),h=205,lt=(1010,175)))
o={}
for k,v in P.items():
    i=info[k];u=v['h']/i['h'];f=lambda p:[round((p[0]-v['b'][0])*i['s']*u,1),round((p[1]-v['b'][1])*i['s']*u,1)]
    o[k]=dict(w=round(i['w']*u,1),h=v['h'],ox=round((v['b'][0]-i['x0'])*i['s']*u,1),oy=round((v['b'][1]-i['y0'])*i['s']*u,1),**{q:[f(p) for p in v[q]] for q in 'LR' if q in v},**({'lt':f(v['lt'])} if 'lt' in v else {}))
json.dump(o,open('street.json','w'),separators=(',',':'))
