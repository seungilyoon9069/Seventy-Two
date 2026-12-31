from PIL import Image
L=[f'{s}{f}' for s in range(1,7) for f in range(1,8)]
for i in range(0,42,6):
    S=Image.new('RGB',(2000,1950 if i in(6,12) or 1 else 0))
    y=0
    for j,n in enumerate(L[i:i+6]):
        m=Image.open(f'shots/w_{n}.png').resize((1000,round(1000*Image.open(f'shots/w_{n}.png').height/Image.open(f'shots/w_{n}.png').width)));m.thumbnail((1000,650));S.paste(m,(j%2*1000,j//2*650))
    S.save(f'shots/dq{i//6}.png')
