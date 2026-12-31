import json,re
p='st/demon/index.html';t=open(p).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:110])
    t=t.replace(a,b)
# ── 화면 크기
R('const VIEW_N=["넓게","크게","아주 크게"],VIEW_Z=[[.8,.9,1.08],[1.1,1.15,1.55],[1.42,1.42,2.2]];','const VIEW_N=["넓게","보통","크게"],VIEW_Z=[[.78,.86,1.08],[.93,1,1.3],[1.14,1.15,1.7]];')
R('/* 화면 크기: 0 넓게 · 1 크게(기본) · 2 아주 크게.','/* 화면 크기: 0 넓게 · 1 보통(기본) · 2 크게.')
R('PIX=Math.max(2,Math.min(8,Math.round(wantZoom*DPR*BLOCK)));','{const q=DPR>=1.5?4:2;PIX=Math.max(2,Math.min(8,Math.round(wantZoom*DPR*BLOCK*q)/q));}')
# ── 실내 그림 (또렷하게 다시 만든 것)
R('"assets/shop-"+id+"-v1.webp"','"assets/shop-"+id+"-v2.webp"')
for a,b,n in[('penthouse-v4','penthouse-v5',1),('cafe.webp','cafe-v2.webp',1),('bank.webp','bank-v2.webp',1),('roof-night-v1','roof-night-v2',1),('roof-day-v1','roof-day-v2',1),('cinema-lobby-v1','cinema-lobby-v2',1),('cinema-hall-v2','cinema-hall-v3',1),('home-jamsil-v1','home-jamsil-v2',1),('home-jamsil-night-v1','home-jamsil-night-v2',1)]:R('"assets/'+a,'"assets/'+b,n)
R('img:"assets/home-"+n+".webp"','img:"assets/home-"+n+"-v2.webp"')
R('const s=o.im.naturalWidth>1100?1:SPRITE_RES;','const s=o.im.naturalWidth>700?1:SPRITE_RES;')
# ── 명소
R('/* 가게 정면 그림: 이름으로 고른다','''/* 명소: 이름으로 바깥 그림과 1층 안 그림을 고른다 */
function landKey(n){n=n||"";return/경찰서/.test(n)?"police":/소방서/.test(n)?"fire":/군부대/.test(n)?"army":/역사박물관/.test(n)?"museum":/시립미술관/.test(n)?"art":/^명동성당$/.test(n)?"cath":/^덕수궁$/.test(n)?"duksu":/동대문디자인플라자/.test(n)?"ddp":/^서울역$/.test(n)?"station":/남산서울타워/.test(n)?"tower":/케이블카/.test(n)?"cable":null;}
/* 가게 정면 그림: 이름으로 고른다''')
R('theater:[480,298]};','theater:[480,298],museum:[990,628],police:[946,673],army:[974,512],fire:[967,778],cath:[944,986],duksu:[970,626],art:[1000,673],ddp:[957,318],station:[810,609],tower:[406,972],cable:[909,571]};')
R('function bldPic(b){const n=b.name||"";if(b.dept)return b.dept;','function bldPic(b){const n=b.name||"";if(b.dept)return b.dept;if(!b.zoo&&landKey(n))return landKey(n);')
R('const KEY_OLD=new Map();\nBUILDINGS.forEach(b=>{const k=bldPic(b);if(!k)return;','''/* 덕수궁은 하나만 둔다. 소방서는 차고 문까지 보이게 오른쪽 빈터로 넓힌다 */
for(let i=BUILDINGS.length;i--;){const b=BUILDINGS[i];if(b.name==="덕수궁"&&b.y>4000)BUILDINGS.splice(i,1);if(b.fireStation)b.w=320;if(landKey(b.name)==="cable"){b.x-=10;b.w=320;}}
const KEY_OLD=new Map(),LAND_SIZE={duksu:[460,180],tower:[220,110],station:[480,250]}; /* [그림 너비, 막히는 깊이] */
BUILDINGS.forEach(b=>{const k=bldPic(b);if(!k)return;''')
R(' const w=Math.round(Math.min(b.w,(b.h+oh-4)/a)),h=Math.round(Math.min(b.h,w*a*.84));\n Object.assign(b,{x:Math.round(ox+(ow-w)/2),w,h,y:Math.round(ey-h),art:"assets/bld-"+k+"-v1.webp",ab:Math.round(ih*.955),oh,pic:k});',
 ' const LS=LAND_SIZE[k],w=LS?LS[0]:Math.round(Math.min(b.w,(b.h+oh-4)/a)),h=LS?LS[1]:Math.round(Math.min(b.h,w*a*.84));\n Object.assign(b,{x:Math.round(ox+(ow-w)/2),w,h,y:Math.round(ey-h),art:"assets/bld-"+k+"-v1.webp",ab:Math.round(ih*.955),oh:LS?Math.max(60,Math.ceil(w*a-h+8)):oh,pic:k});')
# 옛 탑(위에서 본 모습)
R(''' /* 남산서울타워 (위에서 본 모습: 동심 네모 + 안테나) */
 px(ctx,3290,4990,120,120,"#9aa0aa");px(ctx,3312,5012,76,76,"#c9ccd4");
 px(ctx,3332,5032,36,36,"#e8ecf2");px(ctx,3344,5044,12,12,"#c22f3d");
''','')
R(' ctx.drawImage(e.cv,e.ox,e.oy,e.cv.width/SCALE,e.cv.height/SCALE);\n /* 깜박이는 불빛 */',''' const veil=b.oh>70&&b.pic&&!inInterior&&player.y<b.y+4&&player.y>b.y-b.oh+20&&Math.abs(player.x-b.x-b.w/2)<(b.pic==="tower"?46:b.w*.42); /* 높은 건물 뒤로 가면 비친다 */
 if(veil)ctx.globalAlpha=.45;ctx.drawImage(e.cv,e.ox,e.oy,e.cv.width/SCALE,e.cv.height/SCALE);if(veil)ctx.globalAlpha=1;
 /* 깜박이는 불빛 */''')
R(' if(b.police){const f=Math.floor(timeNow*6)%2,signY',' if(b.police&&!b.pic){const f=Math.floor(timeNow*6)%2,signY')
# 층수
R(' if(desc.golden)return 9;\n if(desc.floors)return desc.floors;',' if(desc.golden)return 9;\n {const L=landKey(desc.name);if(L&&L!=="police"&&L!=="fire"&&L!=="army")return 1;} /* 명소는 한 층 */\n if(desc.floors)return desc.floors;')
R(' desc.floor=desc.floor||1;desc.floors=buildingFloors(desc);',' desc.floors=buildingFloors(desc);desc.floor=clamp(desc.floor||1,1,Math.max(1,desc.floors));')
R('  if(k==="food")r=foodHall(d)?','  if(landKey(n)&&k!=="home")r=landKey(n);\n  else if(k==="food")r=foodHall(d)?')
land=json.load(open('land.json'))
c=land['cable'];kx=c['door'][0]/182;c['b']=[round(235*kx),round(520*kx)]
R('for(const id in SHOP_R){const q=SHOP_R[id],K=SHOP_K,P=a=>','/* 명소 안: 경찰서·소방서·군부대·박물관·미술관·성당·궁·DDP·서울역·타워·케이블카. pp 서 있는 사람, act 할 수 있는 일 */\nObject.assign(SHOP_R,'+json.dumps(land,ensure_ascii=False,separators=(',',':'))+');\nfor(const id in SHOP_R){const q=SHOP_R[id],K=SHOP_K,P=a=>')
R('function shopPeople(mk,R,desc){\n','''const LAND_WHO={cop:{role:"경찰관",hostileKind:"police",hp:95,sprite:()=>"pol"+irand(0,1)},det:{role:"수사관",hostileKind:"police",hp:125,sprite:()=>"pol"+irand(2,3)},sol:{role:"군인",hostileKind:"soldier",hp:300,sprite:()=>"army-maj",look:5,acc:"cap",accCol:"#4a5d3a"},
 guard:{role:"경비",hostileKind:"police",hp:110},priest:{role:"신부님",sprite:()=>"bmanager"},nun:{role:"수녀님",sprite:()=>"cit5"},fire:{role:"소방관",hp:90,sprite:()=>pick(["cit1","cit6"])},baker:{role:"빵집 직원",sprite:()=>"barista"},barista:{role:"카페 직원",sprite:()=>"barista"},
 palace:{role:"궁궐 직원",sprite:()=>"cit3"},curator:{role:"문화 해설사",sprite:()=>"bteller"},clerk:{role:"역무원",sprite:()=>"bmanager"},staff2:{role:"케이블카 승무원",sprite:()=>"bteller"},staff:{role:"안내원",sprite:()=>"bteller"}};
function landPeople(mk,R,desc){
 const q=R.q,id=R.shop,z=bizInside(),o=z&&bizOwn(z),who=(s,t,x)=>{const w=LAND_WHO[t];if(!w){const n=mk(s[0]*SHOP_K,s[1]*SHOP_K,{role:id==="police"?"민원인":id==="station"?"승객":id==="cath"?"신도":"관람객"});n.wait=rand(0,5);return n;}
  const n=shopStay(mk,s,{...w,sprite:t==="guard"?gdPick(desc):w.sprite?w.sprite():undefined,...x});return n;};
 q.c.forEach((c,i)=>{const n=who(c,c[3]||"staff",{clerk:true,...(i===0&&o?{role:"매니저"}:{})});if(c[2])n.front=c[2];n.face=Math.PI/2;if(!i&&o)n.boss=true;});
 q.pp.forEach(s=>who(s,s[2]));
 (q.st||[]).forEach(s=>{if(Math.random()<.6){const n=shopStay(mk,s,{role:s[4]});n.face=s[2];n.sit={face:s[2],front:null};}});}
/* 명소에서 할 수 있는 일 */
const LAND_SEE={guard:"🪖 <b>위병이 경례한다.</b> 훈련 중이라 조용히 둘러보자",arms:"🔫 <b>무기고.</b> 총과 장비가 가지런하다. 자물쇠가 단단히 걸려 있다",map:"🗺 <b>작전 지도.</b> 수도방위 초소가 빨간 핀으로 꽂혀 있다",
 gold:"👑 <b>신라 금관.</b> 나뭇가지 모양 금장식이 반짝인다",crown:"👑 <b>신라 금관.</b> 나뭇가지 모양 금장식이 반짝인다",joseon:"🏺 <b>조선의 보물.</b> 백자와 병풍, 옛 책이 놓여 있다",dino:"🦖 <b>공룡 뼈.</b> 1억 년 전 한반도에도 공룡이 살았다",buddha:"🙏 <b>금동 불상.</b> 은은한 미소에 마음이 가라앉는다",bust:"🗿 <b>대리석 흉상.</b> 눈빛이 살아 있는 것 같다",paint:"🖼 <b>옛 그림.</b> 붓 자국이 그대로 남아 있다",mammoth:"🦣 <b>매머드 뼈.</b> 엄니가 사람 키보다 길다",
 p1:"🖼 <b>산수화.</b> 먹의 짙고 옅음으로 산과 안개를 그렸다",p2:"🐯 <b>민화 호랑이.</b> 무섭기보다 귀엽게 웃고 있다",p3:"📜 <b>족자 그림.</b> 꽃과 새가 세로로 길게 이어진다",p4:"🖼 <b>초상화.</b> 수염 한 올까지 그렸다",p5:"🌸 <b>매화도.</b> 눈 속에서 핀 꽃이다",p6:"🕊 <b>학 조각.</b> 금방 날아오를 것 같다",p7:"🏺 <b>도자기.</b> 비 온 뒤 하늘빛이다",p8:"💎 <b>청자와 옥.</b> 푸른빛이 은은하다",
 confess:"🕯 <b>고해소.</b> 마음속 이야기를 털어놓으니 한결 가볍다",glass:"🌈 <b>스테인드글라스.</b> 오색 빛이 바닥에 내려앉는다",water:"💧 <b>성수.</b> 손끝이 시원하다",throne:"👑 <b>용상과 일월도.</b> 해와 달, 다섯 봉우리가 임금님 뒤를 지킨다",guide:"🎎 <b>“덕수궁은 대한제국의 황궁이었어요.”</b> 해설사가 옛이야기를 들려준다",rug:"🐉 <b>용무늬 양탄자.</b> 발가락이 다섯인 용은 임금님을 뜻한다",books:"📚 <b>옛 책.</b> 한 장 한 장 손으로 썼다",
 d1:"🎨 <b>현대 미술.</b> 색이 벽에서 흘러내린다",d2:"🗿 <b>조각 전시.</b> 보는 자리마다 모양이 바뀐다",d3:"💡 <b>빛의 전시.</b> 손을 뻗으면 빛이 따라온다",d4:"🪑 <b>디자인 의자.</b> 앉고 싶지만 전시품이다",d5:"✨ <b>빛나는 바닥.</b> 걸음마다 물결이 번진다",
 t1:"🔭 <b>북악산.</b> 산자락 아래로 광화문이 보인다",t2:"🔭 <b>청와대.</b> 푸른 지붕이 또렷하다",t3:"🔭 <b>동대문.</b> 은빛 디자인플라자가 물결친다",t4:"🔭 <b>잠실.</b> 높은 탑이 구름에 닿아 있다",t5:"🔭 <b>한강.</b> 다리마다 불빛이 흐른다",t6:"🔭 <b>용산.</b> 기차가 장난감처럼 지나간다",
 truck:"🚒 <b>소방차.</b> 사다리를 펴면 아파트 15층까지 닿는다",amb:"🚑 <b>구급차.</b> 언제든 나갈 준비가 되어 있다",gear:"🧯 <b>출동 장비.</b> 방화복과 산소통이 걸려 있다. 다 합치면 30kg이 넘는다",pcar:"🚓 <b>경찰차.</b> 방금 닦아서 반짝인다",cell:"⛓ <b>유치장.</b> 잡히면 여기서 형량을 산다. 안 잡히는 게 제일이다"};
const LAND_INFO={museum:"전시실마다 유물 앞에서 자세히 볼 수 있다",art:"그림과 도자기 앞에서 감상할 수 있다",ddp:"전시실과 카페, 디자인 가게가 있다",station:"승강장 쪽에서 기차를 타면 서울 곳곳으로 바로 간다",cable:"안쪽 승강장에서 케이블카를 타면 남산서울타워로 올라간다"};
let landBlessT=-999;
function landGo(x,y,msg){inInterior=null;interiorNPCs=[];inStation=false;indoorZoom=false;resize();player.pose=null;const o={x,y};collide(o,18);player.x=o.x;player.y=o.y;player.vx=player.vy=0;player.face=Math.PI/2;player._dir="front";
 followers.forEach((f,i)=>{f.x=player.x-40-i*36;f.y=player.y+30;});cam.x=player.x;cam.y=player.y;$("minimap").style.display="block";sContract();toast(msg,4200);updateHUD();saveGame(false);}
function landPay(n){if(player.money<n){toast("💰 돈이 모자란다 ("+n.toLocaleString()+"원)",2200);return false;}player.money-=n;updateHUD();return true;}
function landFront(k){const b=BUILDINGS.find(b=>b.pic===k);return b?[b.x+b.w/2,b.y+b.h+56]:[player.x,player.y];}
function landAct(k,d){
 const cheer=()=>{player.mp=Math.min(player.maxmp,player.mp+8);updateHUD();beep(660,.08,"triangle",.04);};
 if(k==="desk")toast("🚔 <b>"+d.name+"</b> 민원실<br>"+(wanted>0?"수배 <b>"+wanted+"단계</b> — 경찰이 건물 안까지 쫓아온다":"현재 수배 없음. 엘리베이터로 위층에 갈 수 있다"),4600);
 else if(k==="firejob")openJobDetail("fire");
 else if(k==="mess")eat(6000,40,"군대 급식");else if(k==="coffee")eat(5500,32,"디자인 카페 커피");else if(k==="coffee2")eat(4500,26,"역 카페 커피");else if(k==="coffee3")eat(6000,34,"전망대 커피");else if(k==="bread")eat(4500,28,"갓 구운 빵");
 else if(k==="shop")openShop();else if(k==="snack")openShop(null,VEND.vend_snack);
 else if(k==="bless"){if(timeNow-landBlessT<180){toast("⛪ 신부님이 미소 짓는다. 축복은 조금 뒤에 다시 받을 수 있다",2600);return;}landBlessT=timeNow;player.hp=player.maxhp;player.mp=player.maxmp;floater(player.x,player.y-92,"✨ 축복","#ffe9a8");beep(880,.2,"triangle",.05);toast("⛪ <b>“평화가 함께하기를.”</b><br>체력과 마나가 모두 찼다",3600);updateHUD();}
 else if(k==="candle"){if(landPay(1000)){cheer();floater(player.x,player.y-92,"🕯 촛불을 켰다","#ffd9a0");toast("🕯 <b>촛불을 켰다.</b> 작은 소원을 빌었다",2800);}}
 else if(k==="lock"){if(landPay(10000)){cheer();floater(player.x,player.y-92,"🔒 영원히!","#ff9ab8");toast("🔒 <b>자물쇠를 걸었다.</b> 열쇠는 남산 아래로 던졌다",3200);}}
 else if(k==="up"){if(landPay(15000)){const p=landFront("tower");landGo(p[0],p[1],"🚡 <b>케이블카를 타고 올라왔다.</b><br>남산서울타워 앞이다. 들어가면 서울이 한눈에 보인다");}}
 else if(k==="down"){const p=landFront("cable");landGo(p[0],p[1],"🚡 <b>케이블카를 타고 내려왔다.</b> 남산 케이블카 앞이다");}
 else if(k==="train"){openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🚄 기차 타기</h2><div class="sk">내릴 곳을 고르면 바로 간다. 요금 5,000원</div><div class="dgrid">'+DESTINATIONS.map((q,i)=>'<button class="dBtn" data-tr="'+i+'">🚉 '+q.name+'<br><small>'+q.desc+'</small></button>').join("")+'</div>');
  $("uiClose").onclick=closePanel;$("uiCard").querySelectorAll("[data-tr]").forEach(b=>b.onclick=()=>{const q=DESTINATIONS[+b.dataset.tr];if(!landPay(5000))return;closePanel();landGo(q.x,q.y,"🚄 <b>"+q.name+"</b>에 도착했다<br>"+q.desc);});}
 else if(k==="info")toast("🛎 <b>"+d.name+"</b><br>"+(LAND_INFO[landKey(d.name)]||"천천히 둘러보자"),4200);
 else{toast(LAND_SEE[k]||"천천히 둘러보았다",3600);cheer();}}
function shopPeople(mk,R,desc){
 if(R.q.land){landPeople(mk,R,desc);return;}
''')
R(' if(q.show){const D=dealerOf(d);P(...q.o,64,"🏎 "',' if(q.act)q.act.forEach(a=>P(a[0],a[1],a[2],a[3],()=>landAct(a[4],d)));\n else if(q.show){const D=dealerOf(d);P(...q.o,64,"🏎 "')
R('(q.sit||[]).forEach(s=>P(s[3],s[4],40,"🪑 "+s[5],','(q.sit||[]).forEach(s=>P(s[3],s[4],40,(q.land&&s[5][0]>"\\ud7ff"?"":"🪑 ")+s[5],')
R('     :desc.kind==="police"?"🚔 <b>"+desc.name+"</b> 민원실에','     :landKey(desc.name)&&desc.floors===1?"🚪 <b>"+desc.name+"</b>에 들어왔다<br>"+(LAND_INFO[landKey(desc.name)]||{cath:"신부님께 축복을 받거나 촛불을 켤 수 있다",duksu:"임금님 자리에 앉아 볼 수 있다. 차방과 책방도 있다",tower:"망원경으로 서울을 내려다보고 사랑의 자물쇠를 걸 수 있다"}[landKey(desc.name)])\n     :desc.kind==="police"?"🚔 <b>"+desc.name+"</b> 민원실에')
# ── 빙의된 사람 길안내
R('enemies.forEach(e=>{if(e.dead||!(e.kind==="possessed"||e.kind==="lesser")||e.owner)return;const d=dist(e,player);','enemies.forEach(e=>{if(e.dead||!(e.kind==="possessed"||e.kind==="lesser")||e.owner||isThrall(e))return;const d=dist(e,player);')
R('function storyHud(){\n const s=storyNow(),nav=','''function demonHunt(){ /* 빙의된 사람 찾기: 가장 가까운 상대에게 데려간다. 근처에 없으면 걸어갈 만한 곳에 나타난다 */
 const o=inInterior?interiorReturn:inStation?surfaceReturn:player;let b=null,bd=2600;
 enemies.forEach(e=>{if(e.dead||!(e.kind==="possessed"||e.kind==="lesser")||e.owner||isThrall(e))return;const d=Math.hypot(e.x-o.x,e.y-o.y);if(d<bd){bd=d;b=e;}});
 if(!b){let p=null;for(let i=0;i<12&&!p;i++)p=gangSpot(o.x,o.y,380+i*20,680+i*60);if(!p)p={x:clamp(o.x+420,110,W-110),y:o.y};b=makePossessed(p.x,p.y);nvFix(b);b.homeX=b.x;b.homeY=b.y;enemies.push(b);}
 startAutoNav({x:b.x,y:b.y+44,who:b,label:b.kind==="lesser"?"하급 악마":b.host==="human"||!b.host?"빙의된 사람":"빙의된 동물"});}
function storyHud(){
 const s=storyNow(),nav=''')
R(':nav("story",p));}\n else out=',':"");if(p||s.k==="demon")out=nav("story",1).trim()+" "+out;}\n else out=')
R(' const p=w==="side"?sideSpot():storySpot();if(p)startAutoNav(',' if(w==="story"&&(storyNow()||{}).k==="demon"){demonHunt();return;}\n const p=w==="side"?sideSpot():storySpot();if(p)startAutoNav(')
R("(s&&(storySpot()||s.npc)?'<button class=\"dBtn gold\" id=\"stGo\">'+(storySpot()?","(s&&(storySpot()||s.npc||s.k===\"demon\")?'<button class=\"dBtn gold\" id=\"stGo\">'+(storySpot()||s.k===\"demon\"?")
R('$("stGo").onclick=()=>{if(storySpot())storyNav("story");','$("stGo").onclick=()=>{if(storySpot()||storyNow().k==="demon")storyNav("story");')
# ── 지도
i=t.index('function drawMinimap(target){');j=t.index('/* ================= HUD ================= */',i)
t=t[:i]+open('map.js').read()+t[j:]
R('width="180" height="144" role="button" aria-label="지도 크게 보기"','width="192" height="150" role="button" aria-label="지도 크게 보기"')
R('<canvas id="bigmap" width="720" height="576" role="button" aria-label="지도에서 목적지 찍기"></canvas>','<div id="mapBox"><canvas id="bigmap" width="1080" height="864" role="button" aria-label="지도에서 목적지 찍기"></canvas><div id="mapZoom"><button type="button" data-z="in" aria-label="크게">＋</button><button type="button" data-z="out" aria-label="작게">－</button><button type="button" data-z="me" aria-label="내 위치">◎</button></div></div>')
R(' if(!mapMode)return;ev.stopPropagation();\n const r=$("bigmap").getBoundingClientRect();\n pickMapPoint((ev.clientX-r.left)/r.width*W,(ev.clientY-r.top)/r.height*H);});',''' ev.stopPropagation();if(!mapMode||mapDrag.moved){mapDrag.moved=0;return;}
 const r=$("bigmap").getBoundingClientRect();
 pickMapPoint(mapV.x+(ev.clientX-r.left)/r.width*W/mapV.z,mapV.y+(ev.clientY-r.top)/r.height*H/mapV.z);});
mapTouch();''')
R(' $("mapOverlay").style.display="flex";drawMinimap($("bigmap"));\n beep(660',' $("mapOverlay").style.display="flex";mapZoomTo(1);drawMinimap($("bigmap"));\n beep(660')
R('"가고 싶은 곳을 지도에서 눌러라 · 🟡 나 · 🏠 내 집<br>"+\n','"가고 싶은 곳을 눌러라 · 두 손가락이나 ＋ 로 크게<br>"+\n')
R('mapHits=[];$("mapQ").blur();setMapList(false);updateMapPickUI();drawMinimap($("bigmap"));}','mapHits=[];$("mapQ").blur();setMapList(false);if(mapPick)mapZoomTo(Math.max(3,mapV.z),mapPick.x,mapPick.y);updateMapPickUI();drawMinimap($("bigmap"));}')
R('"🗺 지도 — 가고 싶은 곳을 눌러라 "','"🗺 지도 "')
# ── 모양
R('</style>',open('hud.css').read()+'</style>')
# ── 알림
R('id:"1230j",title:"새 가게와 집 모습",items:[','''id:"1230j",title:"새 가게와 집 모습",items:[
 ["🏛 서울 명소가 새로 지어졌다","경찰서, 소방서, 군부대, 박물관, 미술관, 명동성당, 덕수궁, 동대문디자인플라자, 서울역, 남산서울타워, 남산 케이블카의 바깥과 안이 모두 새 모습이다. 서울역에서 <b>기차</b>를, 케이블카에서 <b>남산 꼭대기</b>까지 타고 갈 수 있다. 덕수궁에서는 <b>임금님 자리</b>에 앉아 보자."],
 ["🗺 화면과 지도가 편해졌다","주변이 더 넓게 보이고, 모든 건물 안 그림이 또렷해졌다. 체력 칸과 작은 지도는 작아졌다. 지도를 누르면 나오는 <b>큰 지도</b>는 새로 그렸고 확대해서 볼 수 있다. 빙의된 사람을 찾는 임무도 <b>길안내</b>를 누르면 데려다준다."],''')
R('{date:"2026-12-30",title:"새 가게와 집 모습",items:[','{date:"2026-12-30",title:"새 가게와 집 모습",items:["경찰서, 소방서, 군부대, 박물관, 미술관, 명동성당, 덕수궁, 동대문디자인플라자, 서울역, 남산서울타워, 남산 케이블카의 바깥과 안을 새로 만들었다","화면이 주변을 더 넓게 보여 주고, 건물 안 그림이 또렷해졌다","체력 칸과 작은 지도를 줄이고, 큰 지도를 새로 그렸다. 확대와 이동이 된다","빙의된 사람과 동물을 찾는 임무에 길안내가 생겼다",')
t=t.replace('20261230-216','20261230-217')
open(p,'w').write(t)
v='st/demon/version.json';s=open(v).read().replace('-216','-217');open(v,'w').write(s)
q='st/demon/sw.js';s=open(q).read()
for i in range(1,6):s=s.replace(f'shop-porsche{i}-v1',f'shop-porsche{i}-v2')
for a,b in[('penthouse-v4','penthouse-v5'),('assets/cafe.webp','assets/cafe-v2.webp'),('assets/bank.webp','assets/bank-v2.webp'),('roof-night-v1','roof-night-v2'),('roof-day-v1','roof-day-v2'),('cinema-lobby-v1','cinema-lobby-v2'),('cinema-hall-v2','cinema-hall-v3'),('home-semi.','home-semi-v2.'),('home-one.','home-one-v2.'),('home-two.','home-two-v2.'),('home-three.','home-three-v2.'),('home-jamsil-v1','home-jamsil-v2'),('home-jamsil-night-v1','home-jamsil-night-v2')]:
    assert a in s,a
    s=s.replace(a,b)
open(q,'w').write(s)
