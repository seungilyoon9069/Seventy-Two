from clean import *
H={'v1':[(334,129,436,159),(868,834,936,872),(208,1621,285,1655),(630,1203,734,1238)],'v2':[(968,230,1044,257),(1436,205,1557,231),(1238,840,1311,866)]}
# 옮겨 덮기 (dx,dy) / 옆 띠를 뒤집어 이어 붙이기 (x0,x1)
O={'v1':[((340,264,432,296),(0,-37)),((425,592,519,624),(0,-37)),((1090,432,1160,466),(-80,0)),((1078,1053,1156,1088),(0,38))],'v2':[((1006,428,1073,454),(0,-33))]}
T={'v1':[((715,402,808,434),(812,832)),((1182,614,1291,648),(1294,1308)),((1186,751,1294,785),(1160,1182)),((1180,1440,1294,1476),(1146,1176)),((1207,1620,1282,1658),(1142,1202)),((168,804,243,836),(248,272)),((188,1300,316,1331),(322,408))],
'v2':[((313,60,401,87),(405,428)),((345,475,429,502),(285,340)),((669,184,739,210),(743,798)),((1204,1040,1333,1067),(1112,1198)),((214,1115,312,1142),(318,358)),((618,980,705,1005),(740,762))]}
import sys
def put(a,b,P,soft=1.6):
    x,y,X,Y=b;m=5;h,w=Y-y+2*m,X-x+2*m
    al=Image.new('L',(w,h),0);al.paste(255,(m,m,w-m,h-m));al=np.asarray(al.filter(ImageFilter.GaussianBlur(soft)),np.float32)[...,None]/255
    a[y-m:Y+m,x-m:X+m]=(a[y-m:Y+m,x-m:X+m]*(1-al)+P*al).astype('uint8')
for n in H:
    a=np.array(Image.open(f'wk/{n}.png'));o=a.copy();m=5;L=lambda b:(b[0]-3,b[1]-3,b[2]+3,b[3]+3)
    allb=[L(b) for b in H[n]]+[L(b) for b,_ in O[n]+T[n]]
    for b,(dx,dy) in O[n]:
        x,y,X,Y=L(b);put(a,(x,y,X,Y),o[y-m+dy:Y+m+dy,x-m+dx:X+m+dx])
    for b,(s0,s1) in T[n]:
        x,y,X,Y=L(b);k=np.arange(X-x+2*m);W=s1-s0
        if s0>=X-6:k=k[::-1]
        p=k%(2*W);p=np.where(p<W,p,2*W-1-p);xs=s0+p if s0>=X-6 else s1-1-p
        put(a,(x,y,X,Y),o[y-m:Y+m][:,xs])
    heal(a,[L(b) for b in H[n]],R=150,keep=[b for b in allb])
    if n=='v1': # 계단 위 난간 한 칸을 열어 안쪽 복도와 잇는다
        src=o[640:706,640:668].copy()
        put(a,(699,738,721,790),np.concatenate([src[:62,:32] if src.shape[1]>=32 else np.pad(src[:62],((0,0),(0,4),(0,0)),'reflect')],0)[:62,:32],2.5)
    Image.fromarray(a).save(f'wk/{n}c.png')
    B=H[n]+[b for b,_ in O[n]+T[n]];S=Image.new('RGB',(1500,((len(B)+3)//4)*240))
    for i,(x,y,X,Y) in enumerate(B):
        cx,cy=(x+X)//2,(y+Y)//2;c=Image.fromarray(a).crop((cx-93,cy-60,cx+93,cy+60)).resize((372,240));S.paste(c,(i%4*375,i//4*240))
    S.save(f'shots/heal-{n}.png')
