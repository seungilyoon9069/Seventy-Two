import json,re
F="st/demon/index.html";t=open(F,encoding="utf-8").read()
def R(a,b,n=1):
  global t
  assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
ext=json.load(open("ext.json"));halls=json.load(open("dealers.json"))
SITE='''ferrari 페라리 청담 10006 7540
lambo 람보르기니 삼성 10006 9940
bugatti 부가티 잠실 12406 7540
pagani 파가니 석촌 12406 9940
koenigsegg 코닉세그 잠실 13606 7540
rimac 리막 송파 13606 9940
mclaren 맥라렌 잠실 16006 8740
bentley 벤틀리 방이 16006 9940
aston 애스턴마틴 둔촌 17206 7540
maserati 마세라티 둔촌 17206 8740
jaguar 재규어 둔촌 18406 7540
benz 메르세데스 건대 11206 3940
bmw BMW 건대 11206 5086
audi 아우디 자양 12406 3940
genesis 제네시스 자양 12406 5086
hyundai 현대 건대 10006 5086
kia 기아 자양 13606 5086
tesla 테슬라 자양 13606 3940
porsche2 포르쉐 암사 16006 5086
vw 폭스바겐 건대 11206 2740
toyota 토요타 망우 12406 1540
honda 혼다 자양 13606 2740
chevrolet 쉐보레 암사 16006 2740
renault 르노 상계 14806 1540
fiat 피아트 청량리 10006 1540'''
rows=[]
for l in SITE.split("\n"):
  k,b,p,x,y=l.split();e=ext[k];rows.append([k,b,p,int(x),int(y),e["w"],e["ab"]])
R('/* 한강 충돌: 다리 구간만 비워둔다','''/* 브랜드 자동차 매장 25곳: 큰길가 가게 두 칸을 합쳐 그림 건물 하나로 세운다. [그림 이름, 브랜드, 동네, x, y, 폭, 그림에서 벽이 끝나는 줄]
   왼쪽 가게 자리를 그대로 써서 저장된 주인이 이어지고, 없어진 오른쪽 가게는 산 값을 돌려준다 (bizLoad) */
const DEALERS='''+json.dumps(rows,ensure_ascii=False,separators=(",",":"))+''',DEALER_GONE=new Set(),DEALER_OF={"🏎 포르쉐 청담":{k:"porsche",brand:"포르쉐",halls:["","로비","레드카펫 홀","블랙 라운지","그랜드 홀","스페셜 룸"]}};
for(const [k,brand,town,x,y,w,ab] of DEALERS){
 const at=q=>BUILDINGS.findIndex(b=>Math.abs(b.x-q)<9&&Math.abs(b.y-y)<9),i=at(x),j=at(x+424);if(i<0||j<0)continue;
 const g=BUILDINGS[j],b=BUILDINGS[i],n="🏎 "+brand+" "+town;DEALER_GONE.add("b|"+Math.round(g.x)+"|"+Math.round(g.y));
 Object.assign(b,{name:n,w,c:"#6e6670",roof:"#4a4650",art:"assets/dealer-"+k+"-v1.webp",ab,food:false,cloth:false,price:0,heal:0});BUILDINGS.splice(j,1);
 PARKING_BAYS.push([x+794,Math.round(b.y+b.h-150),76,124]); /* 산 차가 나오는 칸 */
 DEALER_OF[n]={k:"dl-"+k,brand,halls:["","1전시관","2전시관","3전시관"]};}
const dealerOf=d=>d&&DEALER_OF[d.name]||null;
/* 한강 충돌: 다리 구간만 비워둔다''')
R('porsche:true,w:750','w:750');
R('ctx.drawImage(im,b.x,ey-709*k,b.w,h)','ctx.drawImage(im,b.x,ey-(b.ab||709)*k,b.w,h)')
R('/* 정면 그림 한 장짜리 건물. 그림 709줄이 벽 끝, 그 아래는 계단과 화분 */','/* 정면 그림 한 장짜리 건물. 그림 ab줄이 벽 끝, 그 아래는 계단과 화분 */')
R('/한강물산|포르쉐/.test(name||"")','/한강물산|^🏎 /.test(name||"")')
R('if(b.cloth||b.porsche)return"shop"','if(b.cloth||dealerOf(b))return"shop"')
R('const isPorsche=d=>!!d&&d.kind==="shop"&&/포르쉐/.test(d.name||"");\n','')
R('desc.kind==="zoo"||isPorsche(desc))return 1','desc.kind==="zoo"||dealerOf(desc))return 1')
R('if(isPorsche(desc))return"전시장"','if(dealerOf(desc))return"전시장"')
R(':isPorsche(desc)?"🏎 <b>포르쉐 청담</b>에 들어왔다<br>전시관 다섯 곳이 문으로 이어진다.',':dealerOf(desc)?"<b>"+desc.name+"</b>에 들어왔다<br>전시관 "+(dealerOf(desc).halls.length-1)+"곳이 문으로 이어진다.')
R('b.lux?(4+q*3)*1e9:b.porsche||','b.lux?(4+q*3)*1e9:dealerOf(b)||')
R('if(b.porsche){L.push({k:"carshop",n:b.name,x:b.x+b.w/2,y:b.y+b.h+34,d:"포르쉐 사기 · 24시간"});return;}','if(dealerOf(b)){L.push({k:"carshop",n:b.name,x:b.x+b.w/2,y:b.y+b.h+34,d:dealerOf(b).brand+" 사기 · 24시간"});return;}')
R('const inPorsche=()=>isPorsche(inInterior);\n','')
R('const po=inPorsche(),b=BUILDINGS.find(b=>po?b.porsche:b.carshop),','const po=dealerOf(inInterior),b=BUILDINGS.find(b=>po?b.name===inInterior.name:b.carshop),')
R('/* 포르쉐 매장 안에서는 포르쉐만 판다. show','/* 브랜드 매장 안에서는 그 브랜드만 판다. show')
R('po=inPorsche(),tab=po?"포르쉐":carTab','po=dealerOf(inInterior),tab=po?po.brand:carTab')
R("(po?'🏎 포르쉐 청담':'🏎 자동차 매장')","(po?inInterior.name:'🏎 자동차 매장')")
R('if(isPorsche(d))return"shop-porsche"+(d.ph||1);','{const q=dealerOf(d);if(q)return"shop-"+q.k+clamp(d.ph||1,1,q.halls.length-1);}')
R('/* 포르쉐 매장: 그림 다섯 장을 문으로 이은 전시관 (ph 1~5) */\nconst PO_HALL=["","로비","레드카펫 홀","블랙 라운지","그랜드 홀","스페셜 룸"];\nfunction goPorsche(n){','/* 브랜드 매장: 그림 여러 장을 문으로 이은 전시관 (ph 1~) */\nfunction goHall(n){')
R('if(/shop-porsche/.test(k)&&!k.includes("porsche"+n+"-"))delete PIX_CACHE[k];','if(/shop-(dl-|porsche)/.test(k)&&!k.includes(shopRoomKey(inInterior)+"-"))delete PIX_CACHE[k];')
R('toast("🏎 <b>포르쉐 "+PO_HALL[n]+"</b>",2200)','{const q=dealerOf(inInterior);toast("🏎 <b>"+q.brand+" "+q.halls[n]+"</b>",2200);}')
R('(q.go?"포르쉐 딜러":0)','(q.go?dealerOf(desc).brand+" 딜러":0)')
R('if(q.show){P(...q.o,64,"🏎 포르쉐 사기 · 내 차 부르기",()=>openCarShop());','if(q.show){const D=dealerOf(d);P(...q.o,64,"🏎 "+D.brand+" 사기 · 내 차 부르기",()=>openCarShop());')
R('q.show.forEach(s=>{const m=SUPER_MODELS.findIndex(c=>c.name===s[2]);','q.show.forEach(s=>{if(!s[2]){P(s[0],s[1],62,"🏎 전시차 구경 · "+D.brand+" 차 보기",()=>openCarShop());return;}const m=SUPER_MODELS.findIndex(c=>c.name===s[2]);')
R('"🚪 "+PO_HALL[g[2]]+(g[2]===5?"으":"")+"로 가기",()=>goPorsche(g[2])','"🚪 "+D.halls[g[2]]+(/[룸관]$/.test(D.halls[g[2]])?"으":"")+"로 가기",()=>goHall(g[2])')
R('if(!q.go||(d.ph||1)===1)P(...q.door','if(!q.go||q.out||(d.ph||1)===1)P(...q.door')
R('signs:q.up[0]<0?[]:','signs:q.out?q.go.map(g=>[g[0],g[1]-20,"🚪 "+g[2]+"전시관"]):q.up[0]<0?[]:')
for k in halls:halls[k]["out"]=1
m=re.search(r'"porsche5":\{',t);assert m
# SHOP_R 끝에 붙인다
i=t.index("SHOP_R={");d=0;j=i+7
while 1:
  c=t[j]
  if c=="{":d+=1
  elif c=="}":
    d-=1
    if d==0:break
  j+=1
body=json.dumps(halls,ensure_ascii=False,separators=(",",":"))[1:-1].replace('"dl-','\n "dl-').replace("\n","",0)
t=t[:j]+","+body+t[j:]
R('c.width=o.im.naturalWidth*SPRITE_RES;c.height=o.im.naturalHeight*SPRITE_RES;','const s=o.im.naturalWidth>1100?1:SPRITE_RES;c.width=o.im.naturalWidth*s;c.height=o.im.naturalHeight*s; /* 큰 그림은 키우지 않고 그대로 (메모리 절약) */')
R('const z=bizGet(k),a=d.own[k];if(z&&','const z=bizGet(k),a=d.own[k];if(!z&&DEALER_GONE.has(k)&&Array.isArray(a)){player.money+=n(a[7],0,1e13)+n(a[5],0,1e13)+n(a[10],0,1e13);continue;} /* 자동차 매장이 들어서며 없어진 가게: 산 값과 쌓인 돈을 돌려준다 */\n   if(z&&')
R('부가티|페라리|람보|포르쉐/,p=>p.k==="carshop"','부가티|페라리|람보|포르쉐|벤츠/,p=>p.k==="carshop"')
R('"메르세데스","건대"','"메르세데스","건대"')
open(F,"w",encoding="utf-8").write(t)
