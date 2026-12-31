F='st/demon/index.html';t=open(F).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a);t=t.replace(a,b)
R(' {x:120,y:1140,w:380,h:240,name:"🏎 광화문 자동차 매장",c:"#5f7fae",roof:"#3d5478",sign:"#fff",carshop:true},\n','')
R('const dealerOf=d=>d&&DEALER_OF[d.name]||null;','''const dealerOf=d=>d&&DEALER_OF[d.name]||null;
/* 광화문 자동차 매장은 없앴다. 매장이 따로 없는 브랜드는 관계있는 매장에서 함께 판다. 매장을 가지고 있었다면 산 값을 돌려받는다 */
DEALER_GONE.add("b|120|1140");
const DEALER_MORE={BMW:["롤스로이스"],재규어:["랜드로버"],르노:["닛산"],쉐보레:["대우"],현대:["KG","기타"]},dealerBrands=q=>[q.brand,...(DEALER_MORE[q.brand]||[])];
/* 매장이 있던 자리는 작은 쉼터 */
const REST={x:130,y:1130,w:360,h:260};''')
R('fx=po?b.x+b.w:714,fy=b.y+b.h/2;','fx=b?b.x+b.w:714,fy=b?b.y+b.h/2:1260;')
R('BUILDINGS.find(b=>po?b.name===inInterior.name:b.carshop)','po&&BUILDINGS.find(b=>b.name===inInterior.name)')
R('let carTab=""; /* 고른 브랜드. 비어 있으면 브랜드 목록 */\n','')
R('const won=wonKo,po=dealerOf(inInterior),tab=po?po.brand:carTab,at=inInterior&&interiorReturn||player;','const won=wonKo,po=dealerOf(inInterior),at=interiorReturn||player;if(!po)return;')
R('way=c=>po?"매장에서":devilWay(c.x,c.y);','way=()=>"매장에서";')
R("""<h2>'+(po?inInterior.name:'🏎 자동차 매장')+'</h2>'""","""<h2>'+inInterior.name+'</h2>'""")
a=t.index("""  '<div class="gradeTitle" id="carSale" style""");b=t.index(' $("uiClose").onclick=closePanel;',a)
t=t[:a]+"""  dealerBrands(po).map(tab=>'<div class="gradeTitle" style="color:#e2bd78;padding-right:48px">'+(tab==="기타"?"승용차":tab)+' · '+CAR_BRANDS[tab].length+'대</div>'+
  brandCars(tab,m=>'<button class="dBtn gold" data-buycar="'+m+'" style="text-align:center;padding:10px 2px;white-space:nowrap;font-size:14px" '+(player.money<garagePrice(m)||garage.length>=21?"disabled":"")+'>'+won(garagePrice(m))+'</button>')).join(""));
"""+t[b:]
R(' if(!po)brandBarShow($("uiCard").querySelector(".carBar"));\n','')
a=t.index(' document.querySelectorAll("[data-ctab]")');t=t[:a]+t[t.index('\n',a)+1:]
R('광화문 <b>자동차 매장</b>에서 살 수 있다.','<b>자동차 매장</b>에서 살 수 있다. 중고 승용차는 <b>현대 건대</b> 매장에 있다.')
R('  else if(b.carshop)add(id,b.name,"car",x,y,8e9,{b});\n','')
R('   if(b.carshop){L.push({k:"carshop",n:b.name,x:b.x+b.w+30,y:b.y+60,d:"차 사기 · 24시간"});return;}\n','')
R('d:dealerOf(b).brand+" 사기 · 24시간"','d:dealerBrands(dealerOf(b)).map(q=>q==="기타"?"승용차 · 중고차":q).join(" · ")+" 사기 · 24시간"')
a=t.index(' if(nearB&&nearB.carshop)return');b=t.index('fn:openCarShop};',a)+len('fn:openCarShop};\n');t=t[:a]+t[b:]
R('  ||EXP_PARKS.some(p=>x>p.x0','  ||x>REST.x&&x<REST.x+REST.w&&y>REST.y&&y<REST.y+REST.h\n  ||EXP_PARKS.some(p=>x>p.x0')
R(' /* 광화문광장 잔디 */\n',' lawnRect(REST.x,REST.y,REST.w,REST.h,TEX.grass,8,16,60); /* 옛 자동차 매장 자리 쉼터 */\n /* 광화문광장 잔디 */\n')
R('(function placeTrees(){\n','TREES.push({x:210,y:1215,r:22},{x:410,y:1250,r:22},{x:250,y:1360,r:22}); /* 쉼터 나무 */\n(function placeTrees(){\n')
R('/* 공원 벤치·쓰레기통 */\n','FACILITIES.push({type:"bench",x:300,y:1290,w:76,h:30});\n/* 공원 벤치·쓰레기통 */\n')
R('/* 자동차 매장 앞: 산 차가 나오는 자리 */','/* 세종대로 주차칸 */')
R('const NOTICE={id:"1230h",title:"새 나무와 잔디밭",items:[\n','const NOTICE={id:"1230i",title:"새 나무와 잔디밭",items:[\n ["🏎 광화문 자동차 매장이 없어졌다","차는 브랜드 매장에서 산다. 롤스로이스는 <b>BMW</b>, 랜드로버는 <b>재규어</b>, 닛산은 <b>르노</b>, 대우는 <b>쉐보레</b>, KG와 승용차·중고 승용차는 <b>현대</b> 매장에서 함께 판다. 이 매장을 가지고 있었다면 산 값을 돌려받는다."],\n')
R(' {date:"2026-12-30",title:"새 나무와 잔디밭"',' {date:"2026-12-30",title:"광화문 자동차 매장 없앰",items:["광화문 자동차 매장을 없애고 작은 쉼터를 만들었다. 롤스로이스는 BMW, 랜드로버는 재규어, 닛산은 르노, 대우는 쉐보레, KG와 승용차·중고 승용차는 현대 매장에서 판다","매장을 가지고 있었다면 산 값과 쌓인 돈을 돌려받는다"]},\n {date:"2026-12-30",title:"새 나무와 잔디밭"')
R('20261229-211','20261230-212')
assert 'carTab' not in t and 'data-ctab' not in t.replace('brandGrid("data-ctab")',''),'left'
open(F,'w').write(t);open('st/demon/version.json','w').write('{"build": "20261230-212"}\n')
import re;print([l[:120] for l in t.split('\n') if '.carshop' in l or 'carshop:true' in l])
