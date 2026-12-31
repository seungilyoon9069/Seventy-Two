from PIL import Image,ImageDraw
import subprocess,os,shutil
# 걷는 모습 영상: 다섯 방향 + 뒤집은 세 방향
os.makedirs('wk/o',exist_ok=True)
order=[(0,0),(1,0),(2,0),(3,0),(4,0),(3,1),(2,1),(1,1)]
F=[[Image.open(f'wk/f{i}_{k}.png') for k in range(9)] for i in range(5)]
for t in range(8):
    S=Image.new('RGB',(4*270,2*470),'#8fa08a')
    for n,(i,m) in enumerate(order):
        a=F[i][t+1]
        if m:a=a.transpose(0)
        S.paste(a,(n%4*270-15,n//4*470),a)
    S.save(f'wk/o/{t}.png')
