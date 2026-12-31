import json,re
p='st/demon/index.html';t=open(p).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
D=json.load(open('dept.json'))
def free(s,wh,x,y,m=13):
    return 12<x<wh[0]-12 and 12<y<wh[1]-8 and not any(a[0]-m<x<a[2]+m and a[1]-m<y<a[3]+m for a in s)
for k,q in D.items():
    if k[1]=='1':
        dx,dy=q['door'];b=[(x,y) for r in(46,56,68) for x,y in((dx-r,dy-8),(dx+r,dy-8),(dx-r,dy-30),(dx+r,dy-30),(dx-28,dy-r),(dx+28,dy-r)) if free(q['s'],q['wh'],x,y)]
        if not b:
            import math
            b=[(x,y) for r in range(40,120,6) for a in range(0,360,20) for x,y in((dx+r*math.cos(a/57.3),dy+r*math.sin(a/57.3)),) if free(q['s'],q['wh'],x,y,9)]
        if b:q['pp'].append([round(b[0][0]),round(b[0][1]),"guard"])
        else:print('경비 자리 없음',k)
    q['hd'][2]='진열대 뒤'
data='const DEPT_R='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n'
code=r'''/* ===== 백화점 안: 여섯 곳(세트)마다 일곱 층. 층 번호 7은 지하 식품관이고, 오르내릴 때는 0층으로 센다 ===== */
const DEPT_ACT={ /* 하는 일: [버튼 글, 직원, 종류, 값] */
 cos:["💄 화장품 고르기","화장품 매장 직원","list",[["향수",24000],["립스틱",38000],["수분크림",45000],["파운데이션",52000],["선크림",9000],["립밤",6000]]],
 bag:["👜 명품 가방·장신구 보기","명품 매장 직원","cloth",["acc","lux"]],lux:["✨ 명품 옷 보기","명품 매장 직원","cloth",["top","lux"]],wat:["⌚ 시계 보기","시계 매장 직원","cloth",["watch",null]],
 wo:["👗 여성복 보기","여성복 매장 직원","cloth",["top",null]],men:["👔 남성복 보기","남성복 매장 직원","cloth",["top",null]],shoe:["👞 신발 보기","신발 매장 직원","cloth",["shoes",null]],tie:["🧣 넥타이·장신구 보기","잡화 매장 직원","cloth",["acc",null]],sun:["🕶 선글라스 보기","안경 매장 직원","cloth",["acc",null]],sport:["🏃 운동복 보기","스포츠 매장 직원","cloth",["top",null]],
 rest:["🪞 피팅룸 거울 보기","피팅룸 직원","say","🪞 <b>거울 앞에 섰다.</b> 오늘따라 옷이 잘 어울린다"],info:["🛎 층 안내 보기","백화점 안내원","info"],
 ball:["⚽ 공과 운동용품 고르기","스포츠 매장 직원","list",[["축구공",32000],["농구공",35000],["아령",28000],["에너지드링크",2500]]],golf:["⛳ 골프용품 고르기","골프 매장 직원","list",[["골프공 세트",45000],["골프 장갑",28000]]],camp:["⛺ 캠핑용품 고르기","캠핑 매장 직원","list",[["캠핑 등불",39000],["보온병",32000],["담요",29000]]],yoga:["🧘 요가 해 보기","요가 강사","rest","🧘 <b>천천히 숨을 들이쉰다.</b> 몸이 가벼워졌다"],
 kid:["🧸 아동용품 고르기","아동 매장 직원","list",[["동화책",12000],["딸랑이",9000],["곰인형",35000]]],toy:["🤖 장난감 고르기","장난감 매장 직원","list",[["곰인형",35000],["로봇 장난감",48000],["블록 세트",59000]]],
 tv:["📺 텔레비전 보기","가전 매장 직원","say",["📺 <b>화면이 벽만큼 크다.</b> 바다가 눈앞에서 출렁인다","📺 <b>뉴스가 나온다.</b> 광화문에 또 악마가 나타났단다","📺 <b>축구 중계.</b> 모르는 사람들과 함께 소리를 질렀다"]],appl:["🔌 가전제품 고르기","가전 매장 직원","list",[["헤어드라이어",59000],["토스터",45000],["스피커",89000]]],phone:["📱 전자기기 고르기","전자기기 매장 직원","list",[["이어폰",99000],["보조 배터리",39000],["스피커",89000]]],furn:["🛋 가구와 소품 고르기","가구 매장 직원","list",[["쿠션",25000],["향초",19000],["담요",29000],["탁상 조명",49000]]],
 korean:["🍚 한상차림 먹기 18,000원","한식당 직원","eat",[18000,60,"한상차림"]],chinese:["🥟 중화요리 먹기 22,000원","중식당 직원","eat",[22000,64,"중화요리"]],sushi:["🍣 초밥 먹기 32,000원","초밥 요리사","eat",[32000,72,"초밥 한 상"]],western:["🍝 스테이크 먹기 45,000원","레스토랑 직원","eat",[45000,82,"스테이크"]],cafe:["☕ 커피와 케이크 9,000원","카페 직원","eat",[9000,38,"커피와 케이크"]],
 culture:["🎓 문화센터 수업 듣기 15,000원","문화센터 강사","learn",[15000,45,"🎓 <b>수업을 들었다.</b> 새로 배우니 머리가 맑다"]],paint:["🎨 그림 그리기 12,000원","미술 강사","learn",[12000,36,"🎨 <b>한 점 완성!</b> 선생님이 색감이 좋다고 했다"]],book:["📚 책 읽기","문화센터 사서","learn",[0,12,"📚 <b>책장을 넘겼다.</b> 어느새 한 장이 끝났다"]],piano:["🎹 피아노 치기","피아노 강사","say",["🎹 <b>도 미 솔.</b> 지나가던 손님이 멈춰 섰다","🎹 <b>짧은 곡을 쳤다.</b> 어디선가 박수가 들린다"]],
 meat:["🥩 정육 코너 보기","정육 코너 직원","list",[["한우 세트",59000],["삼겹살",18000]]],fish:["🐟 생선 코너 보기","생선 코너 직원","list",[["연어회",28000],["새우튀김",12000]]],fruit:["🍓 과일과 채소 고르기","과일 코너 직원","list",[["과일",6000],["딸기 한 팩",12000],["샐러드",9000]]],bread:["🥐 빵 고르기","빵집 직원","list",[["소금빵",3500],["크루아상",4500],["바게트",5000]]],cake:["🍰 케이크 고르기","케이크 매장 직원","list",[["케이크",8000],["디저트",3500],["초콜릿",1200]]],deli:["🍱 반찬과 도시락 고르기","반찬 코너 직원","list",[["도시락",5500],["냉장고 반찬",7000],["김밥",4000]]],
 gro:["🛒 식료품 고르기","식품관 직원","list",[["컵라면",1800],["우유",1800],["초콜릿",1200],["과일",6000],["비타민",8000]]],pay:["🧾 계산대에서 고르기","계산대 직원","list",[["도시락",5500],["과일",6000],["케이크",8000],["생수",1000],["음료",1500],["우유",1800]]],drink:["🥤 음료 고르기","음료 코너 직원","list",[["생수",1000],["음료",1500],["오렌지주스",2500],["우유",1800],["에너지드링크",2500]]],wine:["🍷 와인 고르기","와인 매장 직원","list",[["와인",39000],["고급 와인",120000]]],gift:["🎁 선물 고르기","선물 매장 직원","list",[["꽃다발",5000],["기념품",8000],["향초",19000]]]};
Object.assign(ITEM_DEFS,{"립스틱":{mp:24},"수분크림":{st:28,mp:10},"파운데이션":{mp:32},"축구공":{st:30},"농구공":{st:32},"아령":{st:28},"골프공 세트":{st:36},"골프 장갑":{st:26},"캠핑 등불":{mp:30},"보온병":{heal:20,st:24},"담요":{heal:24,st:20},"동화책":{exp:14},"딸랑이":{mp:12},"곰인형":{mp:34},"로봇 장난감":{exp:22},"블록 세트":{exp:26},"헤어드라이어":{st:30},"토스터":{heal:30},"스피커":{mp:44},"이어폰":{mp:46},"보조 배터리":{st:50},"쿠션":{heal:22},"향초":{mp:24},"탁상 조명":{mp:30},"한우 세트":{heal:88},"삼겹살":{heal:56},"연어회":{heal:64},"새우튀김":{heal:42},"딸기 한 팩":{heal:36},"샐러드":{heal:32,st:12},"소금빵":{heal:24},"크루아상":{heal:27},"바게트":{heal:29},"김밥":{heal:34},"와인":{mp:50},"고급 와인":{mp:90,st:20}});
Object.assign(ITEM_EMO,{"립스틱":"💄","수분크림":"🧴","파운데이션":"🪞","축구공":"⚽","농구공":"🏀","아령":"🏋","골프공 세트":"⛳","골프 장갑":"🧤","캠핑 등불":"🏮","보온병":"🫖","담요":"🧶","동화책":"📖","딸랑이":"🪇","곰인형":"🧸","로봇 장난감":"🤖","블록 세트":"🧱","헤어드라이어":"💨","토스터":"🍞","스피커":"🔊","이어폰":"🎧","보조 배터리":"🔋","쿠션":"🛋","향초":"🕯","탁상 조명":"💡","한우 세트":"🥩","삼겹살":"🥓","연어회":"🍣","새우튀김":"🍤","딸기 한 팩":"🍓","샐러드":"🥗","소금빵":"🥯","크루아상":"🥐","바게트":"🥖","김밥":"🍙","와인":"🍷","고급 와인":"🍾"});
for(const k in DEPT_ACT){const w=DEPT_ACT[k][1];LAND_WHO["dw-"+k]={role:w,sprite:()=>/요리사|식당|레스토랑|카페|빵집|케이크|반찬/.test(w)?"barista":/정육|생선|스포츠|캠핑/.test(w)?"cit6":pick(["bteller","bmanager","bteller"])};}
for(const k in DEPT_R){const q=DEPT_R[k];q.act=q.act.map(a=>[a[0],a[1],46,DEPT_ACT[a[2]][0],"dp-"+a[2]]);q.c=q.c.map(c=>[c[0],c[1],null,"dw-"+c[2]]);SHOP_R["d"+k]=q;}
let deptT={};
function deptAct(k,d){
 const a=DEPT_ACT[k],v=a[3],up=(h,m,t)=>{player.hp=Math.min(player.maxhp,player.hp+h);player.mp=Math.min(player.maxmp,player.mp+m);if(t)floater(player.x,player.y-92,t,"#ffe9a8");beep(660,.08,"triangle",.04);updateHUD();};
 if(a[2]==="list")openShop(null,{kind:"shop",dept:1,name:a[0].replace(/ (고르기|보기)$/,""),list:v});
 else if(a[2]==="cloth")openClothingShop("shop",v[0],v[1]||"");
 else if(a[2]==="eat")eat(v[0],v[1],v[2]);
 else if(a[2]==="info")toast("🛎 <b>"+d.name+"</b><br>"+[1,2,3,4,5,6,7].map(f=>floorNm(d,f)+" "+floorLabel(d,f)).join(" · "),6500);
 else if(a[2]==="learn"){if(timeNow-(deptT[k]===undefined?-999:deptT[k])<60){toast("😌 방금 했다. 조금 쉬었다 다시 하자",2200);return;}if(v[0]&&!landPay(v[0]))return;deptT[k]=timeNow;gainExp(v[1]);up(0,10,"경험치+"+v[1]);toast(v[2],3200);}
 else if(a[2]==="rest"){up(10,8);toast(v,3000);}
 else{up(0,6);toast(Array.isArray(v)?pick(v):v,3200);}}
/* 엘리베이터 문: 사용자가 준 그림. 가까이 가면 양쪽으로 열린다 */
let DEPT_DOOR=null,deptDoorO=0;
function drawDeptDoor(R){
 if(!DEPT_DOOR){DEPT_DOOR=new Image();DEPT_DOOR.src="assets/dept-door-v1.webp";}
 if(!DEPT_DOOR.complete||!DEPT_DOOR.naturalWidth)return;
 const q=R.q,x=q.lf[0]*R.k,y=q.lf[1]*R.k,s=92/330,X=x-46,Y=y-525*s,near=Math.hypot(player.x-R.lift.x,player.y-R.lift.y)<76;
 deptDoorO+=clamp((near?1:0)-deptDoorO,-.06,.06);const o=deptDoorO*104,I=DEPT_DOOR;
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(I,X,Y,330*s,525*s);
 if(o>1){const r=(a,b,w,h,c)=>px(ctx,X+a*s,Y+b*s,w*s,h*s,c);ctx.save();ctx.beginPath();ctx.rect(X+46*s,Y+62*s,238*s,449*s);ctx.clip();
  r(46,62,238,449,"#c9d0da");r(46,62,238,34,"#f4f7fb");r(104,62,122,16,"#ffffff");for(const c of[46,125,204])r(c,96,3,330,"#a4adba");r(46,268,238,9,"#8a93a1");r(46,426,238,85,"#e4e8ee");r(46,426,238,5,"#7d8694");
  ctx.imageSmoothingEnabled=true;ctx.drawImage(I,46,62,119,449,X+(46-o)*s,Y+62*s,119*s,449*s);ctx.drawImage(I,165,62,119,449,X+(165+o)*s,Y+62*s,119*s,449*s);ctx.restore();}
 ctx.imageSmoothingEnabled=false;}
/* 에스컬레이터: 그림 속 계단을 따라 미끄러지듯 오르내린다 */
let escRide=null;
const deptLv=f=>f===7?0:f,deptFl=l=>l===0?7:l;
function startEsc(dir){
 const R=shopRoom(),d=inInterior;if(escRide||elevatorRide||!R||!R.q.esc)return;const to=deptLv(d.floor||1)+dir;if(to<0||to>6)return;
 const e=R.q.esc[dir>0?0:1].map(v=>v*R.k);player.pose=null;clickGo=null;player.vx=player.vy=0;pixelRoom(deptPic(d,deptFl(to)));
 escRide={room:d,to:deptFl(to),dir,e,t:0,ph:0,x:player.x,y:player.y,seen:interiorNPCs.some(n=>!n.dead&&n.hostileKind&&n.aiState==="chase"&&Math.hypot(n.x-player.x,n.y-player.y)<420)};beep(520,.1,"triangle",.035);}
const deptPic=(d,f)=>"assets/shop-d"+deptSet(d)+f+"-v3.webp";
function escMove(dt){
 const r=escRide;if(r.room!==inInterior||player.dead){escRide=null;return;}
 r.t+=dt;player.vx=player.vy=0;const e=r.e,L=(a,b,u)=>a+(b-a)*clamp(u,0,1);
 if(r.ph===0){const a=.35,b=1.7;if(r.t<a){player.x=L(r.x,e[2],r.t/a);player.y=L(r.y,e[3],r.t/a);}else{const u=(r.t-a)/b*.8;player.x=L(e[2],e[4],u);player.y=L(e[3],e[5],u);}
  player.face=Math.atan2(e[5]-e[3],e[4]-e[2]);player._dir=dirFromFace(player.face);
  if(r.t>=a+b){const d=inInterior;d.floor=r.to;pixTrim();makeInteriorNPCs(d.kind,d);const R=shopRoom(),n=R.q.esc[r.dir>0?1:0].map(v=>v*R.k);r.e=n;r.ph=1;r.t=0;player.x=n[2];player.y=n[3];cam.x=player.x;cam.y=player.y;
   const p={x:n[0],y:n[1]};followers.forEach((f,i)=>{f.x=p.x-(i%2?-40:40);f.y=p.y+18;});
   if(r.seen&&wanted>0){indoorPursuitT=2.5;interiorEntrySeen=true;interiorNPCs.forEach(n=>{if(n.hostileKind){n.sawChase=true;n.aiState="search";n.lastSeen={...p};n.searchT=22;}});}else indoorPursuitT=Math.max(indoorPursuitT,5);
   toast("<b>"+floorNm(d)+" "+floorLabel(d)+"</b>",2400);}}
 else{player.x=L(e[2],e[0],r.t/.4);player.y=L(e[3],e[1],r.t/.4);player.face=Math.atan2(e[1]-e[3],e[0]-e[2]);player._dir=dirFromFace(player.face);
  if(r.t>=.45){escRide=null;collideInterior(player,15);saveGame(false);updateHUD();}}}
function drawEscFade(){const r=escRide;if(!r)return;const a=r.ph===0?clamp((r.t-1.65)/.35,0,1):clamp(1-r.t/.35,0,1);if(a>0){ctx.globalAlpha=a;ctx.fillStyle="#14121c";ctx.fillRect(0,0,VW,VH);ctx.globalAlpha=1;}}
/* 백화점 엘리베이터 안: 사용자가 준 그림(위에서 본 모습, 문이 위쪽) */
function drawDeptRide(r){
 const W2=VW,H2=VH,IW=560,IH=700,room=pixelRoom(LIFT_IMG3);px(ctx,0,0,W2,H2,"#14161c");if(!room)return;
 let s=W2<H2?Math.min(W2/IW,H2*.72/IH):H2*.98/IH;const sway=r.phase==="travel"?Math.sin(timeNow*9)*.6:0,ox=(W2-IW*s)/2,oy=(W2<H2?(H2-IH*s)/2-H2*.05:H2*.01)+sway;
 ctx.save();ctx.translate(ox,oy);ctx.scale(s,s);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(room,0,0,IW,IH);
 const op=r.door*112,k=room.width/IW;
 if(op>.5){ctx.save();ctx.beginPath();ctx.moveTo(154,0);ctx.lineTo(406,0);ctx.lineTo(372,167);ctx.lineTo(188,167);ctx.closePath();ctx.clip();
  const f=deptFl(r.phase==="closing"?r.from:r.dest),S=ROOMS["shop-d"+deptSet(r.desc)+f],c=S&&pixelRoom(S.img);px(ctx,150,0,260,170,"#e9dcc4");
  if(c){const q=c.width/S.w,w=250,h=164,x=clamp(S.lift.x-w/2,0,S.w-w),y=clamp(S.lift.y-14,0,S.h-h);ctx.imageSmoothingEnabled=true;ctx.drawImage(c,x*q,y*q,w*q,h*q,150,0,260,170);}
  ctx.imageSmoothingEnabled=true;ctx.drawImage(room,150*k,0,130*k,168*k,150-op,0,130,168);ctx.drawImage(room,280*k,0,130*k,168*k,280+op,0,130,168);ctx.restore();}
 const cy=440,dy=150;let py=cy,face=Math.PI/2,mv=false,offK=1;const rt=r.t*.9/liftDoor(r.desc);
 if(r.phase==="closing"){const t=clamp(rt/.8,0,1);py=dy+(cy-dy)*t;mv=t<1;}else if(r.phase==="opening"){const t=clamp((rt-.3)/.6,0,1);py=cy+(dy-cy)*t;face=-Math.PI/2;mv=t>0;offK=1-t;}
 if(r.moving){face=r.face;mv=true;}
 const z=1.75,man=(x,y,f)=>{ctx.save();ctx.translate(x,y);ctx.scale(z,z);f();ctx.restore();};
 if(followers.length&&demonOut()&&!demonForm)man(196,py-20,()=>drawDemonImg(ctx,0,0,followers[0].d,0,face,timeNow*2,followers[0]));
 if(thrall&&!thrall.dead&&!thrallStowed&&!thrallJob&&thrall.thrallFollow)man(364,py-14,()=>drawHuman(thrall,0,0,face,timeNow*10,mv,0,0));
 man(280+(r.px||0)*offK,py+(r.py||0)*offK,()=>{pxEllipse(ctx,0,2,18,6,"rgba(40,50,70,.28)",BLOCK);drawPlayerSprite(0,0,face,timeNow*10,mv,0,0);});
 ctx.restore();
 const l=clamp(Math.round(r.cur),0,6),nm=v=>v===0?"지하":v+"층",ar=r.phase==="travel"?(r.dest>r.cur?"▲ ":"▼ "):"",bx=W2<H2?W2/2:Math.min(W2-118,ox+IW*s+126),ty=W2<H2?Math.min(H2-190,oy+IH*s+14):H2*.42;
 px(ctx,bx-112,ty,224,44,"#8d97a5");px(ctx,bx-109,ty+3,218,38,"#10151f");ctx.textAlign="center";ctx.fillStyle="#9fe3ff";ctx.font="bold 23px Galmuri11,sans-serif";ctx.fillText(ar+nm(l),bx-52,ty+31);
 ctx.fillStyle="#fff";ctx.font="bold 13px Galmuri11,sans-serif";ctx.fillText("→ "+nm(r.dest),bx+52,ty+20);ctx.font="11px Galmuri11,sans-serif";ctx.fillText(floorLabel(r.desc,deptFl(r.dest)),bx+52,ty+35);}
'''
i=t.index('for(const id in SHOP_R){const q=SHOP_R[id],K=SHOP_K,P=a=>')
# LAND_WHO는 뒤에 정의되므로 데이터만 앞에, 만든 방은 뒤에서 다시 돈다
a=t.index('for(const id in SHOP_R){const q=SHOP_R[id],K=SHOP_K');b=t.index('function shopRoomKey(d)',a)
loop=t[a:b]
new=loop.replace('for(const id in SHOP_R){const q=SHOP_R[id]','function shopRoomMake(id){const q=SHOP_R[id]').replace(':q.up[0]<0?[]:','q.esc?0:q.up[0]<0?[]:') if 0 else loop
new='function shopRoomMake(id){'+loop[len('for(const id in SHOP_R){'):]
new=new.replace('signs:q.out?','signs:q.lf?deptSigns(q,+id[2]):q.out?')
assert '-v2.webp' in new;new=new.replace('id+"-v2.webp"','id+(q.lf?"-v3.webp":"-v2.webp")')
new=new.rstrip()+'\nfor(const id in SHOP_R)shopRoomMake(id);\nfunction deptSigns(q,f){const m=e=>[(e[2]*.35+e[4]*.65),(e[3]*.35+e[5]*.65)];return[f===6?null:[...m(q.esc[0]),"▲ 위층"],f===7?null:[...m(q.esc[1]),"▼ 아래층"]].filter(Boolean);}\n'
t=t[:a]+new+t[b:]
R('let landPickT=-999,landRunT=-999;',data+code+'for(const k in DEPT_R)shopRoomMake("d"+k);\nlet landPickT=-999,landRunT=-999;')
R(' const n=d.name||"",k=d.kind;let r=null;\n if(!d.golden',' const n=d.name||"",k=d.kind;let r=null;\n if(deptSet(d))r="d"+deptSet(d)+(d.floor||1);else if(!d.golden')
R('car:"손님",farm:"이웃 주민"','car:"손님",[id[0]==="d"&&id[1]>0?id:"-"]:"손님",farm:"이웃 주민"')
R(' const cheer=()=>{player.mp=Math.min(player.maxmp,player.mp+8);updateHUD();beep(660,.08,"triangle",.04);};\n',' const cheer=()=>{player.mp=Math.min(player.maxmp,player.mp+8);updateHUD();beep(660,.08,"triangle",.04);};\n if(k.startsWith("dp-")){deptAct(k.slice(3),d);return;}\n')
R('if(buildingFloors(d)>1)P(...q.up,50,"🛗 엘리베이터 (1층 · 총 "+buildingFloors(d)+"층)",openElevator);',
 'if(buildingFloors(d)>1)P(...q.up,50,q.lf?"🛗 엘리베이터 ("+floorNm(d)+" "+floorLabel(d)+")":"🛗 엘리베이터 (1층 · 총 "+buildingFloors(d)+"층)",openElevator);\n if(q.esc){const l=deptLv(d.floor||1);if(l<6)P(q.esc[0][0],q.esc[0][1],40,"▲ 에스컬레이터로 "+floorNm(d,deptFl(l+1))+" "+floorLabel(d,deptFl(l+1)),()=>startEsc(1));if(l>0)P(q.esc[1][0],q.esc[1][1],40,"▼ 에스컬레이터로 "+floorNm(d,deptFl(l-1))+" "+floorLabel(d,deptFl(l-1)),()=>startEsc(-1));}')
R('if(!q.go||q.out||(d.ph||1)===1)P(...q.door,54','if((!q.lf||(d.floor||1)===1)&&(!q.go||q.out||(d.ph||1)===1))P(...q.door,54')
# 층 이름
R('function buildingFloors(desc){\n','''/* 백화점: 이름으로 안쪽 모습(세트)을 고른다 */
function deptSet(d){const n=d&&d.kind==="shop"&&d.name||"";return !/백화점/.test(n)?0:/^현대.*판교/.test(n)?2:/^현대/.test(n)?1:/^롯데/.test(n)?3:/^신세계/.test(n)?4:/^갤러리아/.test(n)?5:/^(AK|NC)/.test(n)?6:0;}
const DEPT_FL=["화장품·명품","여성복","남성복","스포츠·아동","가전·가구","식당가·문화센터","식품관"];
const floorNm=(d,f)=>{f=f||d.floor||1;return f===7&&deptSet(d)?"지하":f+"층";};
function buildingFloors(desc){
 if(deptSet(desc))return 7;
''')
R(' if(desc.golden){const th=GOLDEN_FLOORS[clamp(f,1,9)];return th.icon+" "+th.name;}',' if(deptSet(desc))return DEPT_FL[f-1]||"";\n if(desc.golden){const th=GOLDEN_FLOORS[clamp(f,1,9)];return th.icon+" "+th.name;}')
R('" "+(inInterior.floor||1)+"층 "+floorLabel(inInterior):"");','" "+floorNm(inInterior)+" "+floorLabel(inInterior):"");')
R('     :isClothingShop(desc.name)?"👕 <b>"','     :deptSet(desc)?"🏬 <b>"+desc.name+"</b>에 들어왔다<br>지하 식품관부터 6층 식당가까지 <b>엘리베이터</b>나 <b>에스컬레이터</b>로 오르내린다"\n     :isClothingShop(desc.name)?"👕 <b>"')
# 엘리베이터
R(' const top=buildingFloors(desc),cur=desc.floor||1;\n let btns="";\n for(let f=1;f<=top;f++)\n',' const top=buildingFloors(desc),cur=desc.floor||1,dp=deptSet(desc);\n let btns="";\n for(const f of dp?[6,5,4,3,2,1,7]:Array.from({length:top},(_,i)=>i+1))\n')
R('     f+"층 · "+floorLabel(desc,f)+(f===cur?" (현재)"','     floorNm(desc,f)+" · "+floorLabel(desc,f)+(f===cur?" (현재)"')
R('desc.name+" · 총 "+top+"층 · 지금 "+cur+"층 "+floorLabel(desc,cur)','desc.name+(dp?" · 지금 "+floorNm(desc,cur)+" ":" · 총 "+top+"층 · 지금 "+cur+"층 ")+floorLabel(desc,cur)')
R(' const cur=desc.floor||1;if(dest===cur)return;\n',' const dp=deptSet(desc);let cur=desc.floor||1;if(dest===cur)return;if(dp){if(escRide)return;pixelRoom(deptPic(desc,dest));cur=deptLv(cur);dest=deptLv(dest);}\n')
R(' elevatorRide={desc:desc,from:cur',' elevatorRide={lo:dp?0:1,hi:dp?6:buildingFloors(desc),desc:desc,from:cur')
R(' for(let f=1;f<=top;f++)\n   if(floorOk(r.desc,f))h+=\'<button data-ef="\'+f+\'" class="\'+(f===r.dest?"on":"")+\'">\'+f+\'층</button>\';',' for(let f=r.lo;f<=r.hi;f++)\n   if(floorOk(r.desc,f))h+=\'<button data-ef="\'+f+\'" class="\'+(f===r.dest?"on":"")+\'">\'+(f?f+\'층\':\'지하\')+\'</button>\';')
R('Math.min(buildingFloors(r.desc),Math.floor(r.cur)+1)','Math.min(r.hi,Math.floor(r.cur)+1)')
R(':Math.max(1,Math.ceil(r.cur)-1);',':Math.max(r.lo,Math.ceil(r.cur)-1);')
R('const r=elevatorRide,desc=r.desc,f=r.dest;','const r=elevatorRide,desc=r.desc,f=deptSet(r.desc)?deptFl(r.dest):r.dest;')
R('toast("🛗 <b>"+f+"층 "+floorLabel(desc,f)+"</b> 도착','toast("🛗 <b>"+floorNm(desc,f)+" "+floorLabel(desc,f)+"</b> 도착')
R('"🪜 ":"🛗 ")+"<b>"+f+"층 "','"🪜 ":"🛗 ")+"<b>"+floorNm(desc,f)+" "')
R('clamp(Math.round(r.cur),1,buildingFloors(r.desc));\n   if(shown','clamp(Math.round(r.cur),r.lo,r.hi);\n   if(shown')
R('    r.px=clamp((r.px||0)+ix*72*dt,-148,148);\n    r.py=clamp((r.py||0)+iy*40*dt,-50,28);','    const D=r.lo===0;r.px=clamp((r.px||0)+ix*(D?170:72)*dt,D?-120:-148,D?120:148);\n    r.py=clamp((r.py||0)+iy*(D?170:40)*dt,D?-190:-50,D?170:28);')
R('const liftImg=d=>d&&d.golden?LIFT_IMG:LIFT_IMG2;','const LIFT_IMG3="assets/elevator-dept-v1.webp",liftImg=d=>d&&d.golden?LIFT_IMG:deptSet(d)?LIFT_IMG3:LIFT_IMG2;')
R(' if(r.mode!=="stairs"){drawLiftRide(r);return;}',' if(r.mode!=="stairs"){if(r.lo===0)drawDeptRide(r);else drawLiftRide(r);return;}')
R(' if(elevatorRide)drawElevatorCabin();',' if(elevatorRide)drawElevatorCabin();else if(escRide)drawEscFade();')
R('else if(inInterior)collideInterior(player,15);','else if(inInterior){if(escRide)escMove(dt);else collideInterior(player,15);}')
R(' if(elevatorRide)return;\n if(Math.hypot(joy.active',' if(elevatorRide||escRide)return;\n if(Math.hypot(joy.active')
R('function interiorInteract(){\n','function interiorInteract(){\n if(escRide)return null;\n')
R(' drawPixelRoom(R.img,0,0,RW,RH);\n if(R.night)',' drawPixelRoom(R.img,0,0,RW,RH);\n if(R.q&&R.q.lf)drawDeptDoor(R);\n if(R.night)')
R("(vd?'🕐 24시간 판매'","(vd&&!vd.dept?'🕐 24시간 판매'")
R('shopHours(desc.kind,desc.name).label+\n','shopHours(desc.kind,desc.dept?"":desc.name).label+\n')
R('["ak","AK플라자 백화점 분당점",10006,17140,364]]','["ak","AK플라자 백화점 분당점",10006,17140,364],["hyundai","현대백화점 판교점",7486,17140,300]]')
R(' const o=outMark;if(!o)return;',' const o=outMark;if(!o||o.n==="1층으로"&&deptSet(inInterior)&&!outNav&&Math.hypot(o.x-player.x,o.y-player.y)<90)return;')
# 방 안 화질
R('DPR=Math.min(devicePixelRatio||1,dprLow?1.5:2);','DPR=Math.min(devicePixelRatio||1,dprLow?1.5:pentNow()&&!window.dprIn?3:2);')
R('+(dprLow?"L":"")+','+(dprLow?"L":window.dprIn?"I":"")+')
R('if(loop.slow>12)dprLow=true;','if(loop.slow>12){if(DPR>2){window.dprIn=1;loop.slow=0;resize();}else dprLow=true;}')
# 공지
i=t.index('const NOTICE={id:"1230m"');j=t.index('\n',i)+1
t=t[:i]+'''const NOTICE={id:"1230n",title:"백화점이 층마다 열렸다",items:[
 ["🏬 백화점 안을 새로 만들었다","<b>현대, 롯데, 신세계, 갤러리아, AK플라자, NC</b> 백화점이 저마다 다른 모습이다. <b>1층</b> 화장품·명품, <b>2층</b> 여성복, <b>3층</b> 남성복, <b>4층</b> 스포츠·아동, <b>5층</b> 가전·가구, <b>6층</b> 식당가·문화센터, <b>지하</b> 식품관이 모두 열렸다."],
 ["🛗 엘리베이터와 에스컬레이터","엘리베이터 문 앞에 가면 문이 열린다. 타고 층을 고르면 된다. <b>에스컬레이터</b>를 타면 한 층씩 오르내린다."],
 ["🪑 구석구석 들어간다","매장 안쪽 진열대 사이까지 걸어 들어간다. <b>의자와 소파</b>에 앉으면 체력이 찬다."],
 ["🏗 현대백화점 판교점","판교에 <b>현대백화점 판교점</b>이 새로 섰다."],
'''+t[j:]
i=t.index('{date:"2026-12-30",title:"카센터, 튜닝, 레카차"')
t=t[:i]+'{date:"2026-12-30",title:"백화점 모든 층, 엘리베이터와 에스컬레이터",items:["백화점마다 1층부터 6층, 지하 식품관까지 안이 모두 새로 생겼다","백화점 엘리베이터 문과 안쪽이 새 모습이다. 에스컬레이터로도 오르내린다","판교에 현대백화점 판교점이 생겼다","층마다 화장품, 옷, 장난감, 가전, 식사, 문화센터 수업, 식료품을 살 수 있다"]},\n '+t[i:]
t=t.replace('const BUILD="20261230-220"','const BUILD="20261230-221"');open(p,'w').write(t)
v='st/demon/version.json';s=open(v).read();open(v,'w').write(s.replace('20261230-220','20261230-221'))
