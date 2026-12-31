import re
F='st/demon/index.html';t=open(F).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a);t=t.replace(a,b)
R(',jamsil:[386,483,.5]};',',jamsil:[386,483,.5],cityhall:[700,911,.5],river:[700,852,.5],myeong:[700,842,.554]};')
R('const q=h.pw&&HOME_PIC[h.room];','const q=h.pw&&HOME_PIC[h.pic||h.room];')
R('bldArt({art:"assets/bld-"+h.room+"-v1.webp"})','bldArt({art:"assets/bld-"+(h.pic||h.room)+"-v1.webp"})')
R('ctx.imageSmoothingQuality="high";ctx.drawImage(im,B.x,B.y,B.w,B.h);ctx.imageSmoothingEnabled=false;\n','ctx.imageSmoothingQuality="high";if(player.y<h.y-20&&player.y>B.y&&player.x>B.x+B.w*.1&&player.x<B.x+B.w*.9)ctx.globalAlpha=.4; /* 높은 집 뒤로 지나가면 비친다 */\n ctx.drawImage(im,B.x,B.y,B.w,B.h);ctx.globalAlpha=1;ctx.imageSmoothingEnabled=false;\n')
P={'home14':'햇살빌라 반지하','home1':'광화문 온유 원룸','home2':'광화문 늘푸른빌라','home3':'덕수궁 돌담채','home4':'아틀리에 명동','home5':'팰리스 정동','home6':'동대문 스테이온','home7':'리버 그랑 한남','home9':'리버스카이 잠실','home10':'방배 서리풀채','home11':'과천 청계뜰','home12':'하남 늘푸른빌라','home13':'성남 늘푸른빌라'}
for i,n in P.items():
    t,k=re.subn(r'(\{id:"%s",name:)"[^"]+"'%i,r'\g<1>"%s"'%n,t);assert k==1,i
for i,x,y,w,p in(('home4',5382,2740,300,'myeong'),('home5',2482,2900,270,'cityhall'),('home7',4240,5630,330,'river')):
    t,k=re.subn(r'(\{id:"%s",name:"[^"]+",)x:\d+,y:\d+,(pw:\d+,)?'%i,r'\g<1>x:%d,y:%d,pw:%d,pic:"%s",'%(x,y,w,p),t);assert k==1,i
R('골든캐슬</b>은 금빛 유리 탑으로 새로 섰다.','골든캐슬</b>은 금빛 유리 탑으로 새로 섰다."],\n ["🏙 고급 주택에 이름이 생겼다","한강뷰 펜트하우스는 <b>리버 그랑 한남</b>, 시청 펜트하우스는 <b>팰리스 정동</b>, 잠실 한강뷰 아파트는 <b>리버스카이 잠실</b>, 명동 아파트는 <b>아틀리에 명동</b>이 됐다. 다른 집도 새 이름을 받았다. 건물이 커져서 자리를 근처로 옮긴 집이 있으니 지도에서 확인하자.')
R('골든캐슬도 새 모습이다"','골든캐슬도 새 모습이다","리버 그랑 한남(옛 한강뷰 펜트하우스), 팰리스 정동(옛 시청 펜트하우스), 아틀리에 명동(옛 명동 아파트)이 높은 건물로 서고, 모든 집에 이름이 생겼다"')
R('20261230-215','20261230-216');open(F,'w').write(t);open('st/demon/version.json','w').write('{"build": "20261230-216"}\n')
t=open(F).read()
R('/* 끝은 골든캐슬 정원 */\n','/* 끝은 골든캐슬 정원 */\n for(let i=LAMPS.length;i--;){const l=LAMPS[i];if(HB.some(B=>Math.abs(l.x-B.x-B.w/2)<90&&l.y>B.y+B.h*.6&&l.y<B.y+B.h+100))LAMPS.splice(i,1);} /* 집 문 앞을 가리는 가로등 */\n')
open(F,'w').write(t)
