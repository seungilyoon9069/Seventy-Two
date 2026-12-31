import json,re
p='st/demon/index.html';t=open(p).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:100]);t=t.replace(a,b)
N='jch jss jst farm green mill fix hall mart'.split()
L=json.load(open('land.json'))
R('/케이블카/.test(n)?"cable":null;}','/케이블카/.test(n)?"cable":/장충 ?체육관/.test(n)?"jch":/잠실 ?운동장/.test(n)?"jss":/^잠실 ?타워$/.test(n)?"jst":/농가$/.test(n)?"farm":/비닐하우스/.test(n)?"green":/정미소/.test(n)?"mill":/농기구/.test(n)?"fix":/마을회관/.test(n)?"hall":/직판장/.test(n)?"mart":null;}\nconst landBig=n=>{const k=landKey(n);return k&&!/^(farm|green|mill|fix|hall|mart)$/.test(k)?k:null;}; /* 큰 지도에 이름을 띄우는 명소 */')
from PIL import Image
P=','.join('%s:[%d,%d]'%((k,)+Image.open(f'st/demon/assets/bld-{k}-v1.webp').size) for k in N)
R('cable:[909,571]};','cable:[909,571],'+P+'};')
R('station:[480,250]};','station:[480,250],jch:[400,170],jss:[410,190],jst:[215,120],farm:[250,108],green:[240,110],mill:[300,96],fix:[290,96],hall:[290,106],mart:[280,92]};')
# 이름이 같은 둘째 건물은 다른 이름으로
R('/* 덕수궁은 하나만 둔다.','/* 잠실 타워와 운동장도 하나만 둔다 */\nBUILDINGS.filter(b=>b.name==="잠실 타워").slice(1).forEach(b=>b.name="석촌 오피스타워");BUILDINGS.filter(b=>b.name==="잠실 운동장").sort((a,b)=>b.h-a.h).slice(1).forEach(b=>b.name="송파 빌딩");\n/* 덕수궁은 하나만 둔다.')
i=t.index('/* 시골에서 서로 겹쳐 문이 막힌');j=t.index('const LOT_G=new Map();')
t=t[:i]+'''/* 시골 건물은 문 앞과 지붕이 서로 가리지 않게, 겹치거나 길에 걸리면 옆 빈터로 옮긴다. 산 기록은 KEY_OLD로 이어진다 */
{const FM=/^(farm|green|mill|fix|hall|mart)$/,box=b=>({x:b.x-14,y:b.y-(b.oh||0),w:b.w+28,h:b.h+(b.oh||0)+56}),hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 const road=q=>{for(let x=q.x-20;x<=q.x+q.w+20;x+=30)for(let y=q.y-q.oh+20;y<=q.y+q.h+60;y+=30)if(expOnRoad(x,y))return true;return false;};
 const near=q=>BUILDINGS.filter(o=>o!==q&&Math.abs(o.x-q.x)<1700&&Math.abs(o.y-q.y)<1700);
 BUILDINGS.forEach(b=>{if(!FM.test(b.pic))return;const N=near(b);if(!road(b)&&!N.some(o=>hit(box(b),box(o))))return;
  find:for(let r=40;r<=1300;r+=30)for(let i=0;i<24;i++){const q={x:Math.round(b.x+Math.cos(i*Math.PI/12)*r),y:Math.round(b.y+Math.sin(i*Math.PI/12)*r),w:b.w,h:b.h,oh:b.oh};
   if(q.x<120||q.y<340||q.x+q.w>W-120||q.y+q.h>H-200||expZoneAt(q.x+q.w/2,q.y+q.h/2)!=="field"||N.some(o=>hit(box(q),box(o)))||road(q))continue;
   const k="b|"+b.x+"|"+b.y;KEY_OLD.set("b|"+q.x+"|"+q.y,KEY_OLD.get(k)||k);b.x=q.x;b.y=q.y;break find;}});}
'''+t[j:]
# 방
line='Object.assign(SHOP_R,'+json.dumps({k:L[k] for k in N},ensure_ascii=False,separators=(',',':'))+'); /* 체육관·운동장·잠실 타워·시골 건물 안 */\n'
R('for(const id in SHOP_R){const q=SHOP_R[id],K=SHOP_K,P=a=>',line+'for(const id in SHOP_R){const q=SHOP_R[id],K=SHOP_K,P=a=>')
R('if(L&&L!=="police"&&L!=="fire"&&L!=="army")return 1;}','if(L&&L!=="police"&&L!=="fire"&&L!=="army"&&L!=="jst")return 1;}')
R('비닐|정미소|농기구|회관/.test(d.name||"")','비닐|정미소|농기구|회관|농가|직판장/.test(d.name||"")')
n=t.count('비닐|정미소|농기구|회관/.test(p.n)');assert n==2;t=t.replace('비닐|정미소|농기구|회관/.test(p.n)','비닐|정미소|농기구|회관|농가|직판장/.test(p.n)')
i=t.index(' if(v.z>=2)BUILDINGS.filter(');j=t.index('\n',i);t=t[:i]+t[i:j].replace('landKey(','landBig(')+t[j:]
R('id==="police"?"민원인":id==="station"?"승객":id==="cath"?"신도":"관람객"','{police:"민원인",station:"승객",cath:"신도",jst:"손님",mart:"손님",mill:"손님",fix:"손님",farm:"이웃 주민",green:"이웃 주민",hall:"마을 주민"}[id]||"관람객"')
S=lambda r,sp:'{role:"%s",sprite:()=>%s}'%(r,sp)
C='pick(["cit1","cit6"])'
who={'snack':S('매점 직원','"barista"'),'mart':S('매장 직원','"barista"'),'player':S('선수',C),'runner':S('육상 선수','pick(["cit0","cit1","cit6"])'),'coach':S('체육 코치','"cit1"'),'farmer':S('농부','pick(["cit3","cit1"])'),'miller':S('정미소 직원','"cit1"'),'mech':S('정비사','"cit6"'),'chief':S('마을 이장','"cit3"'),'elder':S('마을 주민','pick(["cit3","cit5","cit0"])'),'cook':S('부엌 도우미','"cit5"'),'office':S('회사원','pick(["bmanager","bteller"])')}
see=dict(court="🏀 <b>코트 한가운데.</b> 관중석이 사방을 둘러싸고 있다",warm="🤸 <b>“무릎부터 천천히!”</b> 코치와 몸을 풀었다",tmodel="🗼 <b>잠실 타워 모형.</b> 높이 555미터, 123층이다",
farmhi="👋 <b>“멀리서 왔네, 밥은 먹었어?”</b> 농부가 반갑게 웃는다",barn="🌾 <b>곳간.</b> 쌀자루와 소쿠리, 마른 채소가 가득하다",quilt="🛏 <b>꽃이불.</b> 햇볕 냄새가 난다",
scale="⚖ <b>저울.</b> 쌀 한 가마는 80kg이다. 올라서니 바늘이 흔들린다",millm="⚙ <b>정미 기계.</b> 껍질이 벗겨지고 하얀 쌀이 쏟아진다",sacks="🍚 <b>쌀 창고.</b> 올가을에 거둔 쌀이 천장까지 쌓였다",
tractor="🚜 <b>트랙터.</b> 뒷바퀴가 사람 키만 하다. 곧 논으로 돌아간다",tiller="🔧 <b>경운기.</b> 엔진을 고치는 중이다",tools="🧰 <b>공구.</b> 크기별로 가지런히 걸려 있다",
villhi="👋 <b>“우리 마을에 잘 왔네!”</b> 이장님이 마을 자랑을 시작했다",board="📌 <b>마을 게시판.</b> “토요일 아침 마을 청소, 끝나고 국수 잔치”",veg="🥬 <b>제철 채소.</b> 아침에 밭에서 바로 온 것들이다")
info=dict(jch="농구 코트로 내려가 공을 던져 볼 수 있다. 앞쪽에 매점이 있다",jss="트랙을 달리고 골대로 공을 찰 수 있다",jst="기념품 매장과 레스토랑, 전망 망원경이 있다. 가운데 엘리베이터로 위층에 간다",farm="주인에게 인사하고 시골 밥상을 먹을 수 있다",green="토마토와 딸기를 따 먹을 수 있다",mill="벼가 쌀이 되는 모습을 볼 수 있다. 갓 지은 밥도 판다",fix="트랙터와 경운기를 고치는 곳이다. 가까이서 구경할 수 있다",hall="이장님과 주민이 모여 있다. 부엌에서 국수를 먹고 무대에서 노래할 수 있다",mart="밭에서 바로 온 채소와 물건을 판다")
R('let landBlessT=-999;','Object.assign(LAND_WHO,{'+','.join(k+':'+v for k,v in who.items())+'});Object.assign(LAND_SEE,'+json.dumps(see,ensure_ascii=False)+');Object.assign(LAND_INFO,'+json.dumps(info,ensure_ascii=False)+''');
let landPickT=-999,landRunT=-999;
function landPlay(k){ /* 체육관·운동장·비닐하우스·마을회관에서 해 보는 일 */
 const up=(h,t)=>{player.hp=Math.min(player.maxhp,player.hp+h);player.mp=Math.min(player.maxmp,player.mp+6);floater(player.x,player.y-92,t,"#ffe9a8");beep(740,.1,"triangle",.045);updateHUD();};
 if(k==="hoop"||k==="kick"){const ok=Math.random()<.6,b=k==="hoop";up(0,b?(ok?"🏀 골인!":"🏀 아깝다!"):(ok?"⚽ 골!":"⚽ 빗나갔다!"));toast(ok?(b?"🏀 <b>쏙!</b> 공이 그물을 갈랐다":"⚽ <b>골!</b> 관중석이 들썩인다"):(b?"🏀 공이 링을 맞고 튕겨 나왔다":"⚽ 공이 골대를 살짝 벗어났다"),2200);return;}
 if(k==="run"){if(timeNow-landRunT<30){toast("😮‍💨 숨을 고르고 다시 달리자",2000);return;}landRunT=timeNow;up(12,"🏃 상쾌하다");toast("🏃 <b>트랙 한 바퀴!</b> 몸이 가벼워졌다 (체력+12)",2600);return;}
 if(k==="sing"){up(0,"🎵 ♪");toast(pick(["🎤 <b>노래를 불렀다.</b> 어르신들이 손뼉을 친다","🎤 <b>앙코르!</b> 이장님이 덩실덩실 춤을 춘다"]),2800);return;}
 if(timeNow-landPickT<45){toast("🌱 방금 땄다. 조금 더 익으면 다시 따자",2200);return;}
 landPickT=timeNow;const n={tomato:"🍅 토마토",berry:"🍓 딸기",lettuce:"🥬 상추"}[k];up(15,n);toast("<b>"+n+"</b>를 따서 맛보았다. 싱싱하다 (체력+15)",2600);}
let landBlessT=-999;''')
R(' else if(k==="firejob")openJobDetail("fire");',' else if(/^(hoop|kick|run|sing|tomato|berry|lettuce)$/.test(k))landPlay(k);else if(k==="dine")eat(15000,60,"타워 레스토랑 식사");else if(k==="farmmeal")eat(7000,45,"시골 밥상");else if(k==="rice")eat(5000,35,"갓 지은 햅쌀밥");else if(k==="noodle")eat(3000,30,"잔치국수");else if(k==="potato")eat(4000,28,"군고구마");\n else if(k==="firejob")openJobDetail("fire");')
R('const IN_SAY=[','const IN_SAY=[[/농부|이웃 주민/,["올해는 비가 알맞게 와서 농사가 잘됐어요.","밭일은 해 뜨기 전에 시작해야 합니다.","서울 한복판보다 공기가 좋지요?"]],[/이장|마을 주민|부엌 도우미/,["우리 마을에 온 걸 환영해요!","토요일에 잔치가 있으니 꼭 들르세요.","젊은 사람이 오니 마을이 환하네요."]],[/정미소 직원/,["이 쌀은 어제 거둔 벼예요.","기계 가까이 가면 위험합니다."]],[/정비사/,["이 트랙터는 엔진만 손보면 십 년은 더 탑니다.","기름칠을 자주 해야 고장이 없어요."]],[/선수|코치/,["다음 경기 준비로 바빠요.","끝까지 뛰는 게 제일 중요합니다.","몸을 먼저 풀고 뛰세요!"]],')
R('const NOTICE={id:"1230k",title:"나가기 버튼",items:[','const NOTICE={id:"1230l",title:"새 건물",items:[\n ["🏟 체육관, 운동장, 잠실 타워","<b>장충 체육관</b>에서 농구공을 던지고, <b>잠실 운동장</b>에서 트랙을 달리고 공을 찬다. <b>잠실 타워</b>에는 기념품 매장, 레스토랑, 전망 망원경이 있다."],\n ["🌾 시골이 새로워졌다","<b>농가, 비닐하우스, 정미소, 농기구 수리점, 마을회관, 농산물 직판장</b>의 바깥과 안이 모두 새 모습이다. 토마토와 딸기를 따고, 시골 밥상과 잔치국수를 먹을 수 있다."],')
R(' {date:"2026-12-30",title:"새 가게와 집 모습"',' {date:"2026-12-30",title:"체육관, 운동장, 잠실 타워와 시골 건물",items:["장충 체육관, 잠실 운동장, 잠실 타워, 농가, 비닐하우스, 정미소, 농기구 수리점, 마을회관, 농산물 직판장의 바깥과 안을 새로 지었다","농구, 달리기, 공 차기, 토마토와 딸기 따기, 노래하기를 할 수 있다","시골 건물이 서로 가리지 않게 자리를 넓혔다. 가지고 있던 건물은 그대로 이어진다"]},\n {date:"2026-12-30",title:"새 가게와 집 모습"')
R('const BUILD="20261230-218"','const BUILD="20261230-219"')
open(p,'w').write(t);open('st/demon/version.json','w').write('{"build": "20261230-219"}\n')
