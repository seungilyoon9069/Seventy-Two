exec(open('gt.py').read().split("S={")[0].replace('4a0cab6f','0a60bc5e'))
def fit(a,o):return wrap(a,o)
# 타일 하나 폭 46.5: 화강암은 12칸, 나무는 12줄. 끝을 겹치지 않고 칸 경계에서 잘라 그대로 잇는다
G=flat(C(62,58,619,609).astype(float),90,.7);G=G.mean(2,keepdims=True)*.35+G*.65
S={'granite':G*np.array([.955,.935,.90]),'slate':flat(wrap(C(684,58,1236,609),6),110,.6)*np.array([1.03,1.0,.96]),
'stream':flat(wrap(C(62,671,619,1222),110),60,.55),'conc':flat(C(684,671,1236,1222).astype(float),36,.92),'deck':flat(wrap(C(1301,671,1858,1222),2),100,.5),'braille':C(1302,64,1395,156)}
for k,a in S.items():
    i=Image.fromarray(a.clip(0,255).astype('uint8'));i.save(f'gt/{k}.webp',quality=88);print(k,i.size)
sh=Image.new('RGB',(1800,900));x=0
for k in S:
    t=Image.open(f'gt/{k}.webp').convert('RGB');t=t.resize([max(1,v//3) if k!='braille' else v//2 for v in t.size])
    for a in range(0,300,t.width):
        for b in range(0,900,t.height): sh.paste(t.crop((0,0,min(t.width,300-a),t.height)),(x+a,b))
    x+=300
sh.save('shots/gt2.png')
