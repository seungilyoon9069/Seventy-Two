from PIL import Image
import glob,json,os
F='st/demon/index.html';t=open(F).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a);t=t.replace(a,b)
D=['hyundai','lotte','shinsegae','galleria','ak','nc']
H={'semi','one','two','three','jamsil'}
sz={os.path.basename(f)[4:-8]:Image.open(f).size for f in sorted(glob.glob('st/demon/assets/bld-*-v1.webp'))}
shop={k:v for k,v in sz.items() if k not in H}
js=lambda d:'{'+','.join(f'{k}:[{v[0]},{v[1]}]' for k,v in d.items())+'}'
R('const LOT_G=new Map();','''/* 가게 정면 그림: 이름으로 고른다 (안쪽 그림을 고르는 shopRoomKey와 같은 갈래). 명품샵·백화점·관청·유명한 건물은 원래 모습 그대로 */
const BLD_PIC='''+js(shop)+''';
function bldPic(b){const n=b.name||"";if(b.dept)return b.dept;if(b.art||b.zoo||b.lux||b.police||/백화점|케이블카|비닐|정미소|농기구|회관$|직판장|경찰|소방|군부대/.test(n)&&!/세종문화회관/.test(n))return null;
 if(b.cloth)return"cloth";if(/은행/.test(n))return"bank";if(/병원/.test(n))return"hosp";if(/편의점/.test(n))return"conv";
 if(b.food||/카페|찻집|떡|국밥|맛집|먹거리|먹자|족발|분식|디저트|노포|호프|갈치|포장마차|순대/.test(n))return/고깃|갈비|맛집|먹자|족발|순대/.test(n)?"gogi":/카페|커피|찻집|디저트/.test(n)?"cafe":/버거/.test(n)?"burger":/치킨|호프|포장마차/.test(n)?"chick":/분식|떡|먹거리|만두/.test(n)?"snack":"soup";
 return/약국/.test(n)?"pharm":/서점/.test(n)?"book":/꽃/.test(n)?"flower":/시장/.test(n)?"market":isClothingShop(n)?"cloth":/호텔/.test(n)?"hotel":/극장|세종문화회관/.test(n)?"theater":/테크노|법조|오피스|무역|빌딩|학원가|프레스|한강물산/.test(n)?"office":null;}
/* 그림이 늘어나지 않게 건물 자리를 그림 비율에 맞춘다. 문 앞줄은 그대로 두고 뒤쪽을 줄인다. 가게 주인 기록은 옛 자리 열쇠(KEY_OLD)로 이어진다 */
/* 백화점 여섯 곳: 실제 동네 빈자리에 세운다. 롯데는 명동 백화점 자리를 그대로 잇고, 갤러리아 자리의 사무실은 산 값을 돌려준다 */
{const m=BUILDINGS.find(b=>b.name==="명동 백화점");if(m)Object.assign(m,{name:"롯데백화점 본점",dept:"lotte"});
 for(const[k,n,x,y,w]of[["galleria","갤러리아백화점 명품관",10010,8312,776],["hyundai","현대백화점 무역센터점",10430,9512,364],["shinsegae","신세계백화점 강남점",6766,8312,300],["nc","NC백화점 송파점",12406,13540,364],["ak","AK플라자 백화점 분당점",10006,17140,364]]){
  const c=o=>o.x<x+w&&o.x+o.w>x&&o.y<y+358&&o.y+o.h>y;
  for(let i=BUILDINGS.length;i--;)if(c(BUILDINGS[i])){DEALER_GONE.add("b|"+Math.round(BUILDINGS[i].x)+"|"+Math.round(BUILDINGS[i].y));BUILDINGS.splice(i,1);}
  for(let i=LOTS.length;i--;)if(c(LOTS[i]))LOTS.splice(i,1);
  BUILDINGS.push({x,y:y+3,w,h:355,name:n,c:"#cfc6b4",roof:"#8a8478",sign:"#fff",dept:k});}}
const KEY_OLD=new Map();
BUILDINGS.forEach(b=>{const k=bldPic(b);if(!k)return;const[iw,ih]=BLD_PIC[k],a=ih/iw*.955,ey=b.y+b.h,ox=b.x,oy=b.y,ow=b.w;
 const oh=BUILDINGS.some(o=>o!==b&&o.x<b.x+b.w&&o.x+o.w>b.x&&o.y<b.y&&o.y+o.h>b.y-190)||expOnRoad(b.x+b.w/2,b.y-110)||expOnRoad(b.x+b.w/2,b.y-60)||b.x<CORE_W&&b.y<CORE_H?60:120;
 const w=Math.round(Math.min(b.w,(b.h+oh-4)/a)),h=Math.round(Math.min(b.h,w*a*.84));
 Object.assign(b,{x:Math.round(ox+(ow-w)/2),w,h,y:Math.round(ey-h),art:"assets/bld-"+k+"-v1.webp",ab:Math.round(ih*.955),oh,pic:k});
 KEY_OLD.set("b|"+b.x+"|"+b.y,"b|"+Math.round(ox)+"|"+Math.round(oy));
 if(b.y-oy>=150)LOTS.push({x:ox,y:oy,w:ow,h:b.y-oy-46,back:1});});
const LOT_G=new Map();''')
R('const LOTS=[{x:130,y:1130,w:360,h:260}]','const LOTS=[{x:120,y:1130,w:170,h:260}]')
R('립밤은 <b>명동 백화점</b>에서','립밤은 <b>백화점</b>에서')
R('const bizKey=(x,y)=>"b|"+Math.round(x)+"|"+Math.round(y);','const bizKey=(x,y)=>{const k="b|"+Math.round(x)+"|"+Math.round(y);return KEY_OLD.get(k)||k;};')
R('b.y-60>cam.y+VH/ZOOM/2+8','b.y-(b.oh||60)>cam.y+VH/ZOOM/2+8')
R('oy=snapB(b.y-60)','oy=snapB(b.y-(b.oh||60))')
R('if(i%2===0&&!rectOnRoad(x,y,76,34)','if(!l.back&&i%2===0&&!rectOnRoad(x,y,76,34)')
# 집
R('function drawHouseDoors(drawables){\n PROPERTIES.forEach(h=>{\n','''function homeBox(h){const q=h.pw&&HOME_PIC[h.room];return q?{x:h.x-h.pw*q[2],y:h.y+6-h.pw*q[1]/q[0],w:h.pw,h:h.pw*q[1]/q[0]}:null;}
function drawHomePic(h,B,im){const owned=ownedHomes.has(h.id);
 pxShadow(ctx,B.x+B.w/2,h.y+2,B.w*.5);px(ctx,B.x+B.w,B.y+B.h*.3,16,B.h*.7-6,"rgba(22,26,20,.16)");
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(im,B.x,B.y,B.w,B.h);ctx.imageSmoothingEnabled=false;
 const label=owned?"🏠 내 집":"🏠 매물 "+wonKo(homePrice(h)),cx=B.x+B.w/2;ctx.font="bold 14px Galmuri11,sans-serif";ctx.textAlign="center";
 const tw=ctx.measureText(label).width;px(ctx,cx-tw/2-9,B.y-30,tw+18,27,"rgba(10,14,30,.85)");px(ctx,cx-tw/2-9,B.y-30,tw+18,3.4,owned?"#4ade80":"#e8c84a");
 ctx.fillStyle="#fff";ctx.fillText(label,cx,B.y-11);ctx.font="bold 11.5px Galmuri11,sans-serif";ctx.fillStyle="#cfd3ff";ctx.fillText(h.name,h.x,h.y+24);}
function drawHouseDoors(drawables){
 PROPERTIES.forEach(h=>{
   const B=homeBox(h);if(B){if(!inView(B.x+B.w/2,B.y+B.h/2,B.h*.6+60))return;const im=bldArt({art:"assets/bld-"+h.room+"-v1.webp"});if(im){drawables.push({y:h.y-18,f:()=>drawHomePic(h,B,im)});return;}}
''');HP=('''const HOME_PIC={semi:[%d,%d,.37],one:[%d,%d,.5],two:[%d,%d,.56],three:[%d,%d,.42],jamsil:[%d,%d,.5]};
'''%tuple(v for k in ('semi','one','two','three','jamsil') for v in sz[k]))
R('/* 가게 정면 그림: 이름으로','/* 집 정면 그림 크기와 문이 있는 가로 자리. 문이 h.x에 오게 놓는다 */\n'+HP+'/* 가게 정면 그림: 이름으로')
R('   ...hanRiverSolids(),','   ...PROPERTIES.map(homeBox).filter(Boolean).map(B=>({x:B.x+4,y:B.y+B.h*.35,w:B.w-8,h:B.h*.65-24})), /* 그림으로 선 집 */\n   ...hanRiverSolids(),')
P=json.load(open('homes.json')) if os.path.exists('homes.json') else {}
import re
for i,(x,y,w) in P.items():
    t,n=re.subn(r'(\{id:"%s",name:"[^"]+",)x:\d+,y:\d+,'%i,r'\g<1>x:%d,y:%d,pw:%d,'%(x,y,w),t);assert n==1,i
R('const NOTICE={id:"1230i",title:"새 나무와 잔디밭",items:[\n','const NOTICE={id:"1230j",title:"새 가게와 집 모습",items:[\n ["🏪 가게와 집의 바깥 모습이 바뀌었다","카페, 시장, 고깃집, 회사, 분식집, 약국, 서점, 치킨집, 옷가게, 버거집, 편의점, 꽃집, 국밥집, 극장, 은행, 병원, 호텔이 새 모습으로 섰다. 백화점도 여섯 곳이 생겼다. 롯데(명동), 갤러리아(청담), 현대(삼성), 신세계(서초), NC(문정), AK플라자(분당). 반지하, 원룸, 투룸, 쓰리룸, 잠실 아파트도 진짜 건물이 됐다. 가지고 있던 가게와 집은 그대로다."],\n')
R(' {date:"2026-12-30",title:"광화문 자동차 매장 없앰"',' {date:"2026-12-30",title:"새 가게와 집 모습",items:["카페, 시장, 고깃집, 회사, 분식집, 약국, 서점, 치킨집, 옷가게, 버거집, 편의점, 꽃집, 국밥집, 극장, 은행, 병원, 호텔의 바깥 모습을 새로 그렸다","반지하, 원룸, 투룸, 쓰리룸, 잠실 아파트가 진짜 건물 모습이 됐다","롯데, 갤러리아, 현대, 신세계, NC, AK플라자 백화점이 생겼다"]},\n {date:"2026-12-30",title:"광화문 자동차 매장 없앰"')
R('20261230-213','20261230-214');open(F,'w').write(t);open('st/demon/version.json','w').write('{"build": "20261230-214"}\n')
t=open(F).read()
R('&&!nearPond(x,y,34)&&!nearTrail(x,y,26);\n const wild','&&!nearPond(x,y,34)&&!nearTrail(x,y,26)&&!HB.some(B=>x>B.x-40&&x<B.x+B.w+40&&y>B.y&&y<B.y+B.h+150);\n const wild')
R('(function placeTrees(){\n','(function placeTrees(){\n const HB=PROPERTIES.map(homeBox).filter(Boolean);\n')
open(F,'w').write(t)
t=open(F).read()
R(' for(let i=DECOR.length;i--;){const d=DECOR[i];if(crowd(d.x,d.y,d.type==="shrub"?58:44))DECOR.splice(i,1);}\n',''' for(let i=DECOR.length;i--;){const d=DECOR[i];if(crowd(d.x,d.y,d.type==="shrub"?58:44))DECOR.splice(i,1);}
 /* 새 그림에는 메뉴판과 화분이 이미 있다. 가게와 집 문 앞을 가리는 옛 상자·간판·고깔·화분은 치운다 */
 for(let i=DECOR.length;i--;){const d=DECOR[i];if(d.type==="bollard")continue;if(HB.some(B=>d.x>B.x-14&&d.x<B.x+B.w+14&&d.y>B.y+B.h*.3&&d.y<B.y+B.h+50)||d.type!=="bike"&&cB(d.x,d.y).some(b=>(b.pic||b.zoo===undefined&&b.art)&&d.x>b.x-14&&d.x<b.x+b.w+14&&d.y>b.y+b.h-60&&d.y<b.y+b.h+56))DECOR.splice(i,1);}
''')
# 집 앞의 부서지는 상자
R(' const old=TREES.slice();TREES.length=0;\n',' for(let i=PROPS.length;i--;){const p=PROPS[i],x=p.x+p.w/2,y=p.y+p.h;if(p.type==="crate"&&HB.some(B=>x>B.x-20&&x<B.x+B.w+20&&y>B.y+B.h*.3&&y<B.y+B.h+60))PROPS.splice(i,1);}\n const old=TREES.slice();TREES.length=0;\n')
R('BUILDINGS.forEach(initBuildingState);\n','BUILDINGS.forEach(initBuildingState);\nsetTimeout(()=>{for(const k in BLD_PIC)bldArt({art:"assets/bld-"+k+"-v1.webp"});for(const k in HOME_PIC)bldArt({art:"assets/bld-"+k+"-v1.webp"});},1500); /* 걷다가 옛 모습이 잠깐 보이지 않게 미리 받아 둔다 */\n')
open(F,'w').write(t)
