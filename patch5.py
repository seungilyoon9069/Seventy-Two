F='st/demon/index.html';t=open(F).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a);t=t.replace(a,b)
R('const REST={x:130,y:1130,w:360,h:260};','''/* 하는 일이 없던 상가와 작은 가게도 없앤다. 빈자리(LOTS)는 나무와 잔디로 채우고, 산 사람은 bizLoad에서 돈을 돌려받는다 */
const LOTS=[{x:130,y:1130,w:360,h:260}],SHOP_GONE=/^(위례 상가|광주 상가|과천 상가|반포 한강상가|서울역 상가|조명 상가|공구 상가|타일 상가|전자 상가|원단 상가|남대문 수입상가|남대문 그릇상가|전통 공예품|부채 가게|귀금속 상가|종로 악기점|명동 기념품|명동 환전소|K-POP 스토어|명동 화장품|의류 도매|동대문 악세서리|을지로 인쇄|연극 포스터|하남 쇼핑몰|천호 로데오)$/;
for(let i=BUILDINGS.length;i--;){const b=BUILDINGS[i];if(b.art||b.zoo||!SHOP_GONE.test(b.name))continue;BUILDINGS.splice(i,1);DEALER_GONE.add("b|"+Math.round(b.x)+"|"+Math.round(b.y));
 if(!BUILDINGS.some(o=>o.x<b.x+b.w&&o.x+o.w>b.x&&o.y<b.y+b.h&&o.y+o.h>b.y))LOTS.push({x:b.x,y:b.y,w:b.w,h:b.h});}
const LOT_G=new Map();for(const l of LOTS)for(let i=Math.floor(l.x/400);i<=(l.x+l.w)/400;i++)for(let j=Math.floor(l.y/400);j<=(l.y+l.h)/400;j++){const k=i*1000+j;LOT_G.has(k)?LOT_G.get(k).push(l):LOT_G.set(k,[l]);}
const inLot=(x,y)=>{const L=LOT_G.get(Math.floor(x/400)*1000+Math.floor(y/400));return !!L&&L.some(l=>x>l.x&&x<l.x+l.w&&y>l.y&&y<l.y+l.h);};''')
R('x>REST.x&&x<REST.x+REST.w&&y>REST.y&&y<REST.y+REST.h','inLot(x,y)')
R(' lawnRect(REST.x,REST.y,REST.w,REST.h,TEX.grass,8,16,60); /* 옛 자동차 매장 자리 쉼터 */\n','')
R(' drawExpansion(vx,vy,vw,vh);\n drawLawnBits();\n',' drawExpansion(vx,vy,vw,vh);\n for(const l of LOTS)lawnRect(l.x,l.y,l.w,l.h,TEX.grass,8,16,60); /* 없앤 가게 자리의 쉼터 */\n drawLawnBits();\n')
R('TREES.push({x:210,y:1215,r:22},{x:410,y:1250,r:22},{x:250,y:1360,r:22}); /* 쉼터 나무 */','for(const l of LOTS)for(const[a,b]of[[.22,.36],[.78,.5],[.36,.92]])TREES.push({x:Math.round(l.x+l.w*(a+hash2(l.x,l.y+a)*.08-.04)),y:Math.round(l.y+l.h*(b+hash2(l.y,l.x+b)*.08-.04)),r:22}); /* 쉼터 나무 */')
R('FACILITIES.push({type:"bench",x:300,y:1290,w:76,h:30});\n','')
R('/* 연못: 물에는','''/* 쉼터 벤치: 한 곳 걸러 하나. 차도나 건물에 걸치면 놓지 않는다 */
LOTS.forEach((l,i)=>{const x=Math.round(l.x+l.w*.47),y=Math.round(l.y+l.h*.62);if(i%2===0&&!rectOnRoad(x,y,76,34)&&!rectInBuilding(x,y,76,34)&&!inParkingBay(x+38,y+15,40)){FACILITIES.push({type:"bench",x,y,w:76,h:30});FAC_SOLIDS.push({x,y:y+8,w:76,h:22});}});
/* 연못: 물에는''')
R(' if(/화장품/.test(name))return[["선크림",9000],["립밤",6000],["향수",24000]];',' if(/화장품|백화점/.test(name))return[["향수",24000],["선크림",9000],["립밤",6000],["기념품",8000],["우산",7000],["초콜릿",1500]];')
R('이 매장을 가지고 있었다면 산 값을 돌려받는다."],\n','이 매장을 가지고 있었다면 산 값을 돌려받는다."],\n ["🌿 빈 상가를 정리했다","들어가도 할 일이 없던 상가와 작은 가게를 없애고 나무와 벤치가 있는 쉼터로 바꿨다. 그 가게를 가지고 있었다면 산 값과 쌓인 돈을 돌려받는다. 향수와 선크림, 립밤은 <b>명동 백화점</b>에서 판다."],\n')
R('현대 매장에서 판다","매장을','현대 매장에서 판다","할 일이 없던 상가와 작은 가게를 없애고 쉼터로 바꿨다. 향수와 선크림, 립밤은 명동 백화점에서 판다","매장이나 가게를')
R('expZoneAt(t.x,t.y)==="mountain"?120:150)','inLot(t.x,t.y)?105:expZoneAt(t.x,t.y)==="mountain"?120:150)')
R('20261230-212','20261230-213');open(F,'w').write(t);open('st/demon/version.json','w').write('{"build": "20261230-213"}\n')
