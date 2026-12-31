p='st/demon/index.html';t=open(p).read()
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
# ── 이름과 그림
r('/직판장/.test(n)?"mart":null;}','/직판장/.test(n)?"mart":/^카센터/.test(n)?"car":null;}')
r('/^(farm|green|mill|fix|hall|mart)$/.test(k)?k:null','/^(farm|green|mill|fix|hall|mart|car)$/.test(k)?k:null')
r('mart:[916,408]};','mart:[916,408],car:[1000,485]};');r('mart:[280,92]};','mart:[280,92],car:[306,104]};')
r('/* 잠실 타워와 운동장도 하나만 둔다 */','''/* 카센터: 빈자리에 세운다. 자리가 깊은 곳은 앞마당에 차를 세울 수 있다 */
for(const[n,x,y]of[["시청",2562,2637],["명동",3562,3518],["왕십리",8062,3940],["천호",16006,3940],["하남",21230,2740],["미사",19606,8740],["사당",4430,7112],["대청",10006,12340],["신림",2030,12340],["위례",16430,13540],["남한산성",22430,14312],["분당",9264,17140],["안양",1606,16712]]){
 const i=LOTS.findIndex(l=>!l.back&&l.x===x&&l.y===y);if(i<0)continue;const l=LOTS.splice(i,1)[0],deep=l.h>300;
 BUILDINGS.push({x:l.x+Math.round((l.w-306)/2),y:deep?l.y+60:l.y+l.h-107,w:306,h:104,name:"카센터 "+n+"점",c:"#e8e8e6",roof:"#8a8f96",sign:"#fff",yard:deep?{x:l.x,y:l.y+168,w:l.w,h:l.h-168}:null});}
/* 잠실 타워와 운동장도 하나만 둔다 */''')
r('drawLawnBits();\n /* 세종대로','for(const b of ccList())if(b.yard)drawYard(b);\n drawLawnBits();\n /* 세종대로')
r('수입상가|시장|상가|서점','카센터|수입상가|시장|상가|서점')
r('if(kind==="zoo"||kind==="bank"||/한강물산|^🏎 /','if(kind==="zoo"||kind==="bank"||/한강물산|^카센터|^🏎 /')
r(' [/버거/,p=>/버거/.test(p.n)],',' [/카센터|정비|수리|튜닝|레카|견인|세차/,p=>/카센터/.test(p.n)],\n [/버거/,p=>/버거/.test(p.n)],')
# ── 안쪽
r('fix:"손님",farm:','fix:"손님",car:"손님",farm:')
r('const LAND_INFO={','Object.assign(LAND_WHO,{ccdesk:{role:"정비 접수 직원",sprite:()=>"bteller"},cmech:{role:"자동차 정비사",sprite:()=>"cit6"}});Object.assign(LAND_SEE,{engine:"⚙ <b>분해한 엔진.</b> 피스톤과 밸브가 그대로 보인다",caroil:"🛢 <b>자동차 용품.</b> 엔진오일과 워셔액, 광택제가 줄지어 있다"});\nconst LAND_INFO={car:"내 차를 고치고 튜닝하고 칠할 수 있다. 멀리 있는 차는 레카차로 가져온다",')
r(' else if(k==="firejob")',' else if(k==="cc")openCarCenter();else if(k==="cct")openCarCenter("tune");else if(k==="ccp")openCarCenter("paint");else if(k==="ccw")carWash();\n else if(k==="firejob")')
r('const IN_SAY=[','const IN_SAY=[[/자동차 정비사|정비 접수/,["차가 많이 부서졌으면 레카차를 부르세요. 여기까지 끌어다 드려요.","튜닝은 다섯 단계까지예요. 차마다 버티는 한계가 달라요.","타이어만 바꿔도 코너가 달라집니다."]],')
# ── 레카차 그림
r('wreck:{name:"레카차",r:[0,301,107,238]}','wreck:{name:"레카차",r:[0,0,106,268],img:"car-wreck-v1.webp"}')
r(' im.onload=()=>{for(const k in WORK){const [x,y,w,h]',' for(const k in WORK)if(WORK[k].img){const q=new Image(),cv=WORK[k].imgs.U;q.onload=()=>{cv.width=q.width;cv.height=q.height;cv.getContext("2d").drawImage(q,0,0);cv.complete=true;};q.src="assets/"+WORK[k].img;}\n im.onload=()=>{for(const k in WORK){if(WORK[k].img)continue;const [x,y,w,h]')
r('if(wk==="mbike"&&c===player.inCar)drawRider(c,-10,4);','if(wk==="mbike"&&c===player.inCar)drawRider(c,-10,4);if(c.tow)drawTowed(c);')
# ── 튜닝 저장
r('function garageCar(m,x,y,angle,paint){','function garageCar(m,x,y,angle,paint,tn){')
r('c.owned=c.bought=true;if(paint)carPaint(c,paint);return c;}','c.owned=c.bought=true;if(paint)carPaint(c,paint);if(tn)carTune(c,tn);return c;}')
r('c.angle,c.paint);cars.push(g.car);','c.angle,c.paint,c.tn);cars.push(g.car);')
r('Math.PI/2,old.paint)','Math.PI/2,old.paint,old.tn)')
r('p.a,c.paint);cars.push(n);','p.a,c.paint,c.tn);cars.push(n);')
r('...(g.car.paint?{p:g.car.paint}:{})','...(g.car.paint?{p:g.car.paint}:{}),...(g.car.tn?{t:g.car.tn}:{})')
r('n(s.a,-7,7,Math.PI/2),paintOk(s.p));','n(s.a,-7,7,Math.PI/2),paintOk(s.p),tuneOk(s.t));')
# ── 튜닝 효과
r('function carFeel(c){const cm','function carFeel(c){const b=carFeel0(c);return c.tn?tuneFeel(c,b):b;}\nfunction carFeel0(c){const cm')
r('superModel(_c).km/carCap(_c)','superModel(_c).km/carFeel0(_c)[0]')
r('const raceStat=c=>RACE_STAT[','const raceStat=c=>c.tn?tuneRace(c):raceStat0(c),raceStat0=c=>RACE_STAT[')
# ── 레카차와 버튼
r('if(ride&&ride.car===c)return; /* 타고 있는 택시·버스는','if(c.towT){if(c.dead||c.burning||c===player.inCar)towEnd(c);else{towTick(c,dt);return;}}\n   if(ride&&ride.car===c)return; /* 타고 있는 택시·버스는')
r(' if(carFixing)return;const c=carFixTarget();if(!c)return;\n',' if(carFixing)return;if(ccDrive()){openCarCenter();return;}const c=carFixTarget();if(!c)return;\n if(hurtStage(c)>CAR_FIX_MAX&&garage.some(g=>g.car===c)){callTow(c);return;}\n')
r(' const s=!c||$("uiPanel").style.display==="flex"?"":',' const s=$("uiPanel").style.display==="flex"?"":!q&&ccDrive()?"🔧 카센터 · 수리와 튜닝"+(isTouch()?"":" (H)"):!c?"":')
r('hurtStage(c)>CAR_FIX_MAX?"🔨 파손 "','hurtStage(c)>CAR_FIX_MAX&&garage.some(g=>g.car===c)?"🛻 레카차 부르기 "+wonKo(TOW_FEE)+(isTouch()?"":" (H)"):hurtStage(c)>CAR_FIX_MAX?"🔨 파손 "')
r('+(garage.some(g=>g.car===c)?"<br>메뉴의 <b>내 차</b>에서 부르거나 자동차 매장에서 고칠 수 있다":"")','')
r('''+(isRudolph(c)?"":'<button class="dBtn" data-pt=''','''+(g&&!me&&!isRudolph(c)&&(bad||hurtStage(c)>0)?'<button class="dBtn" data-tw="'+i+'" style="white-space:nowrap">🛻 카센터로 견인 '+wonKo(TOW_FEE)+'</button>':"")+(isRudolph(c)?"":'<button class="dBtn" data-pt=''')
r("'<b>'+myCarName(c)+'</b><div class=\"sk\">'+(me?\"🚗 지금 타고","'<b>'+myCarName(c)+'</b>'+tuneTag(c)+'<div class=\"sk\">'+(me?\"🚗 지금 타고")
r('on("cc",callMyCar);on("pt"','on("cc",callMyCar);on("tw",c=>{closePanel();callTow(c);});on("pt"')
r('function carCallSpot(me){','function carCallSpot(me,at){const player=at||window._me();')
r('/* 도색 비용: 차값의 3%','@@/* 도색 비용: 차값의 3%')
t=t.replace('function carCallSpot(me,at){const player=at||window._me();','function carCallSpot(me,at){at=at||player;')
i=t.index('function carCallSpot(me,at)');j=t.index('function callMyCar(c)');b=t[i:j];h='function carCallSpot(me,at){at=at||player;'
t=t[:i]+h+b[len(h):].replace('player.','at.').replace(',player)',',at)')+t[j:]
code=open('cc.js').read()
r('@@',code+'\n')
# ── 알림
r('const NOTICE={id:"1230l",title:"새 건물",items:[','const NOTICE={id:"1230m",title:"카센터와 레카차",items:[\n ["🔧 카센터가 문을 열었다","시청, 명동, 왕십리, 천호, 하남, 사당, 대청, 신림, 위례, 분당 같은 동네에 <b>카센터</b>가 생겼다. 지도에서 <b>카센터</b>를 찾으면 된다. 안에 들어가거나, 내 차를 탄 채 앞에 멈춰도 이용할 수 있다. 부서진 차는 몇 단계든 새 차처럼 고친다."],\n ["⚙ 차 튜닝","엔진, 터보, 타이어, 브레이크, 차체를 <b>다섯 단계</b>까지 올린다. 값은 차값에 따라 다르고 단계마다 비싸진다. 차마다 한계가 있어서 싼 차를 끝까지 올려도 훨씬 비싼 차만큼 빨라지지는 않는다. 튜닝한 성능은 <b>레이싱</b>에서도 그대로다."],\n ["🛻 레카차 부르기","3단계 넘게 부서진 내 차 옆에서 <b>레카차 부르기</b>를 누르면 레카차가 와서 가까운 카센터로 끌고 간다. 메뉴의 <b>내 차</b>에서도 부를 수 있다."],')
r('3단계부터는 매장이나 메뉴의 <b>내 차</b>에서 고친다.','3단계부터는 <b>레카차</b>를 불러 카센터에서 고친다.')
r('...(MY_GAME?[{date:"2026-12-30",title:"롤스로이스','{date:"2026-12-30",title:"카센터, 튜닝, 레카차",items:["카센터에서 차를 고치고 튜닝하고 칠하고 세차할 수 있다","엔진, 터보, 타이어, 브레이크, 차체를 다섯 단계까지 튜닝한다. 차값에 따라 비용과 한계가 다르다","레카차를 부르면 부서진 차를 카센터로 끌고 간다","거리의 레카차 모습이 새로워졌다"]},\n ...(MY_GAME?[{date:"2026-12-30",title:"롤스로이스')
r('const BUILD="20261230-219"','const BUILD="20261230-220"')
open(p,'w').write(t);open('st/demon/version.json','w').write('{"build": "20261230-220"}\n')
