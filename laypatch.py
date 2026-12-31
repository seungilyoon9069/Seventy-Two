p='st/demon/index.html';t=open(p).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
# 옛 모습 건물 → 새 그림
R('const BLD_PIC={','const BLD_PIC={gov:[442,418],post:[442,418],city:[442,418],kyobo:[442,418],')
R('function bldPic(b){const n=b.name||"";','const OLD_PIC={"정부서울청사":"gov","광화문 우체국":"post","서울시청":"city","교보문고 광화문점":"kyobo"};\nfunction bldPic(b){const n=b.name||"";if(OLD_PIC[n])return OLD_PIC[n];')
R('|하남 쇼핑몰|천호 로데오)$/','|하남 쇼핑몰|천호 로데오|탑골공원|한강공원 안내)$/')
# 바깥 동네: 건물 너비를 줄여 골목을 넓힌다
R('const LS=LAND_SIZE[k],w=LS?LS[0]:Math.round(Math.min(b.w,(b.h+oh-4)/a)),h=','''const LS=LAND_SIZE[k],w0=Math.round(Math.min(b.w,(b.h+oh-4)/a)),w=LS?LS[0]:b.dept||b.x<CORE_W&&b.y<CORE_H?w0:Math.min(w0,306),h=''')
R(' KEY_OLD.set("b|"+b.x+"|"+b.y,b.k0||"b|"+Math.round(ox)+"|"+Math.round(oy));',''' {const K0=b.k0||"b|"+Math.round(ox)+"|"+Math.round(oy);KEY_OLD.set("b|"+b.x+"|"+b.y,K0);if(w<w0&&!LS)KEY_OLD.set("b|"+Math.round(ox+(ow-w0)/2)+"|"+Math.round(ey-Math.min(oh_h0(ow,w0,a,ey-oy))),K0);}''')
R('const KEY_OLD=new Map(),','const oh_h0=(ow,w0,a,h0)=>Math.round(Math.min(h0,w0*a*.84));\nconst KEY_OLD=new Map(),')
t=t.replace('Math.round(ey-Math.min(oh_h0(ow,w0,a,ey-oy)))','Math.round(ey-oh_h0(ow,w0,a,ey-oy))')
R('const LOT_G=new Map();','''/* ===== 골목 내기: 길가에 다닥다닥 붙어 있던 가게를 빈 땅으로 옮긴다. [이름, 옛 x, 옛 아랫줄, 새 x, 새 아랫줄, 새 너비]. 가게 주인 기록은 KEY_OLD로 이어진다 */
for(const[n,ox,oy,x,y,w]of[
 ["한복 상가",2062,790,2590,722,240],["🍔 버거광장",1937,1462,3010,722,240],["🍜 광화문 국밥",512,882,3430,722,240],["👕 옷가게",505,1675,3850,722,240],
 ["☕ 카페 세종",1937,882,2590,1022,240],["정동 카페",160,2222,3850,1022,240],["🏪 편의점",512,1462,372,1376,146],["🥟 만두집",4614,2978,4752,722,280],
 ["명동 패션",3597,2978,3860,2822,250],["명동 운동화",5157,2978,5157,2998,0],["시청 앞 호텔",494,2222,160,2222,0],["🚒 광화문 소방서",1952,2202,2044,2202,0],
 ["인사동 찻집",2460,1343,2552,1310,0],["인사동 떡카페",2460,1583,2552,1583,0],["갈치골목",2452,4191,2130,4191,0],["아동복 상가",2562,4191,2490,4191,0],["🍢 분식",2842,4191,2860,4191,0],
 ["정동 카페",532,4491,2490,4490,240]]){
 const b=BUILDINGS.find(b=>b.name===n&&Math.abs(b.x-ox)<14&&Math.abs(b.y+b.h-oy)<14);if(!b){console.warn("옮길 건물 없음",n);continue;}
 const k="b|"+b.x+"|"+b.y,K=KEY_OLD.get(k)||k,q=BLD_PIC[b.pic];if(w&&q){b.w=w;b.h=Math.round(w*q[1]/q[0]*.955*.84);}
 b.x=x;b.y=y-b.h;KEY_OLD.set("b|"+b.x+"|"+b.y,K);}
/* 대학로·동대문·을지로·한남: 오른쪽 줄을 옮겨 골목을 두 배로 */
for(const b of BUILDINGS)if(b.y<CORE_H&&(b.x>7180&&b.x<7400||b.x>6340&&b.x<6400&&b.w<300)){const k="b|"+b.x+"|"+b.y,K=KEY_OLD.get(k)||k;b.x+=b.x>7000?58:24;KEY_OLD.set("b|"+b.x+"|"+b.y,K);}
const LOT_G=new Map();''')
# 집
R('name:"햇살빌라 반지하",x:540,y:1940,','name:"햇살빌라 반지하",x:3500,y:1016,')
R('name:"광화문 온유 원룸",x:400,y:1385,pw:196,','name:"광화문 온유 원룸",x:240,y:1385,pw:196,')
R('name:"광화문 늘푸른빌라",x:2042,y:1080,pw:150,','name:"광화문 늘푸른빌라",x:3116,y:1016,pw:180,')
R('desc:"세종대로가 보이는 투룸. 악마들과 살기 넉넉하다."','desc:"광화문 옆 조용한 골목의 투룸. 악마들과 살기 넉넉하다."')
R('name:"아틀리에 명동",x:5382,','name:"아틀리에 명동",x:5322,')
R('name:"팰리스 정동",x:2482,','name:"팰리스 정동",x:2612,')
R('name:"동대문 스테이온",x:5650,y:3090,','name:"동대문 스테이온",x:5650,y:3160,')
R('sprite:"cit5",x:2005,y:935,','sprite:"cit5",x:2710,y:1072,')
# 골목과 건물 뒤에 낀 자판기·상자·나무를 치운다
R(' const keep=[],ok=l=>',''' clearAlleys();
 const keep=[],ok=l=>''')
R('(function placeStreet(){\n','''/* 건물 사이 골목은 비운다: 좌우나 위아래로 건물이 가까우면 그 사이 물건을 치운다 */
function clearAlleys(){
 const top=b=>b.pic?b.y+b.h-b.w*BLD_PIC[b.pic][1]/BLD_PIC[b.pic][0]*.955:b.y,G=new Map(),L=[...BUILDINGS.map(b=>({x:b.x,y:top(b),r:b.x+b.w,b:b.y+b.h})),...PROPERTIES.map(homeBox).filter(Boolean).map(b=>({x:b.x,y:b.y,r:b.x+b.w,b:b.y+b.h}))];
 for(const q of L)for(let i=Math.floor((q.x-200)/500);i<=(q.r+200)/500;i++)for(let j=Math.floor((q.y-200)/500);j<=(q.b+200)/500;j++){const k=i*1000+j;G.has(k)?G.get(k).push(q):G.set(k,[q]);}
 const tight=(x,y,w,h)=>{const cx=x+w/2,cy=y+h/2;let l=999,r=999,u=999,d=999;for(const q of G.get(Math.floor(cx/500)*1000+Math.floor(cy/500))||[]){
   if(cx>q.x&&cx<q.r&&cy>q.y+6&&cy<q.b)return true;
   if(cy>q.y-10&&cy<q.b+16){if(q.r<=cx)l=Math.min(l,cx-q.r);if(q.x>=cx)r=Math.min(r,q.x-cx);}
   if(cx>q.x-10&&cx<q.r+10){if(q.b<=cy)u=Math.min(u,cy-q.b);if(q.y>=cy)d=Math.min(d,q.y-cy);}}
  return l+r<190||u+d<150;};
 const cut=(A,f)=>{for(let i=A.length;i--;)if(f(A[i]))A.splice(i,1);};
 cut(PROPS,p=>p.type==="barrier"||(p.type==="vending"||p.type==="crate")&&tight(p.x,p.y,p.w,p.h));
 cut(FACILITIES,f=>(f.type==="trash"||f.type==="bench")&&tight(f.x,f.y,f.w,f.h));
 cut(TREES,q=>tight(q.x-8,q.y-8,16,16));cut(DECOR,q=>tight(q.x-8,q.y-8,16,16));}
(function placeStreet(){
''')
i=t.index('const NOTICE={id:"1230o"');j=t.index('\n',i)+1
t=t[:j]+''' ["🏘 골목이 넓어졌다","길가에 다닥다닥 붙어 있던 가게와 집을 떼어 놓았다. <b>카페 세종, 버거광장, 광화문 국밥, 옷가게, 한복 상가</b>는 박물관 오른쪽 새 거리로 옮겼다. 내 가게와 내 집은 그대로 내 것이다."],
 ["🏛 새 모습","<b>정부서울청사, 우체국, 교보문고, 서울시청</b>이 새 모습으로 바뀌었다."],
'''+t[j:]
open(p,'w').write(t)
t=open(p).read()
R('{type:"subway",x:3300,y:2010,','{type:"subway",x:3340,y:1490,')
open(p,'w').write(t)
t=open(p).read()
R('["정동 카페",532,4491,2490,4490,240]]','["정동 카페",532,4491,2490,4490,240],["🍰 정동 디저트",490,3712,448,3700,190],["서울병원",162,4590,150,4522,0],["명동성당",4579,3388,4550,3348,0],["장충동 족발",5062,5030,5108,5030,280],["후암 시장",5062,5580,5104,5580,240]]')
R('w0:Math.min(w0,306),h=','w0:k==="army"?w0:Math.min(w0,306),h=')
R('name:"덕수궁 돌담채",x:585,y:3890,','name:"덕수궁 돌담채",x:585,y:3925,')
open(p,'w').write(t)
