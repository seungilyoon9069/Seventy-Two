import sys,os,json,re
from multiprocessing import Pool
from PIL import Image,ImageFilter
from sheet import cell,B
from esr import up
A='st/demon/assets/';Q=1.6
D=json.load(open('dealers.json'));land=json.load(open('land.json'))
t=open('st/demon/index.html').read();line=[l for l in t.split('\n') if l.startswith('const SHOP_K=1.3,SHOP_R=')][0]
WH={m[0]:int(m[1]) for m in re.findall(r'"([a-z0-9]+)":\{"door".*?"wh":\[(\d+),',line)}
J=[]
for b in B:
    for i in(1,2,3):J.append(('d',f'{b}|{i}',f'shop-dl-{b}{i}-v2',D[f'dl-{b}{i}']['wh'][0]*1.3))
P={1:"58b446c6",2:"ad3b614d",3:"3e774eca",4:"97450ce8",5:"54cf750e"}
for k,w in WH.items():J.append(('a',f'shop-{k}-v1.webp',f'shop-{k}-v2',w*1.3))
for k in land:J.append(('i',k,f'shop-{k}-v2',land[k]['wh'][0]*1.3))
for o,n,w in[('penthouse-v4','penthouse-v5',1360),('cafe','cafe-v2',1015),('bank','bank-v2',1015),('roof-night-v1','roof-night-v2',1680),('roof-day-v1','roof-day-v2',1680),('cinema-lobby-v1','cinema-lobby-v2',1280),('cinema-hall-v2','cinema-hall-v3',1680),('home-semi','home-semi-v2',560),('home-one','home-one-v2',525),('home-two','home-two-v2',637),('home-three','home-three-v2',700),('home-jamsil-v1','home-jamsil-v2',700),('home-jamsil-night-v1','home-jamsil-night-v2',700)]:J.append(('a',o+'.webp',n,w))
NW='jch jss jst farm green mill fix hall mart car'.split();J=[q for q in J if q[0]=='i' and q[1] in NW]
def go(j):
    k,s,n,w=j
    if os.path.exists(A+n+'.webp') and '-f' not in sys.argv:return n,0
    im=cell(*(lambda q:(q[0],int(q[1])))(s.split('|'))) if k=='d' else Image.open(f'icut/{s}.png') if k=='i' else Image.open(A+s)
    im=im.convert('RGB');W=round(w*(1.1 if n=='shop-car-v2' else Q));H=round(im.height*W/im.width);v=up(im,'video',1)
    v.resize((W,H),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,40,2)).save(A+n+'.webp',quality=82,method=5)
    return n,os.path.getsize(A+n+'.webp')
if __name__=='__main__':
    print(len(J),'장');tot=0
    with Pool(4) as p:
        for n,z in p.imap_unordered(go,J):tot+=z
    print(tot//1024,'KB 끝')
