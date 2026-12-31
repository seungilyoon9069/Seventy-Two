import json
p="st/demon/index.html";t=open(p,encoding="utf-8").read()
def r(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:70]);t=t.replace(a,b)
q=open("porsche.json",encoding="utf-8").read()
r("/* 한강 충돌: 다리 구간만 비워둔다","""/* 포르쉐 매장: 골든캐슬 왼쪽, 큰길 쪽 상가 한 채와 옆 빈터를 합쳐 그림 건물로 세운다 (왼쪽 위 자리는 그대로라 저장된 가게 주인도 이어진다) */
{const b=BUILDINGS.find(b=>b.name==="청담 패션"&&Math.abs(b.x-10006)<9&&Math.abs(b.y-8740)<9);
 if(b)Object.assign(b,{name:"🏎 포르쉐 청담",porsche:true,w:750,c:"#6e6670",roof:"#4a4650",art:"assets/porsche-front-v1.webp",food:false,cloth:false,price:0,heal:0});}
/* 한강 충돌: 다리 구간만 비워둔다""")
r('"|"+b.c+"|"+b.roof;\n','"|"+b.c+"|"+b.roof+(b.art?"|"+(bldArt(b)?1:0):"");\n')
r("function paintBuilding(b){\n","""const BLD_ART={};
function bldArt(b){let im=BLD_ART[b.art];if(!im){im=BLD_ART[b.art]=new Image();im.src=b.art;}return im.complete&&im.naturalWidth?im:null;}
function paintArtBuilding(b,im){ /* 정면 그림 한 장짜리 건물. 그림 709줄이 벽 끝, 그 아래는 계단과 화분 */
 const ey=b.y+b.h,k=b.w/im.naturalWidth,h=im.naturalHeight*k;
 pxShadow(ctx,b.x+b.w/2,ey+8,b.w*.52);
 px(ctx,b.x+b.w,ey-b.h*.7,22,b.h*.7,"rgba(22,26,20,.16)");px(ctx,b.x+14,ey,b.w,12,"rgba(22,26,20,.18)");
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(im,b.x,ey-709*k,b.w,h);ctx.imageSmoothingEnabled=false;}
function paintBuilding(b){
 if(b.art){const im=bldArt(b);if(im){paintArtBuilding(b,im);return;}}
""")
r("const storefront=b.food||b.cloth,seed=b.x*0.013+b.y*0.007;\n if(!storefront&&hash2","const storefront=b.food||b.cloth||b.art,seed=b.x*0.013+b.y*0.007;\n if(!storefront&&hash2")
r(' if(b.cloth)return"shop";\n',' if(b.cloth||b.porsche)return"shop";\n')
r('/한강물산/.test(name||"")||kind==="conv"','/한강물산|포르쉐/.test(name||"")||kind==="conv"')
r(' if(desc.kind==="home"||desc.kind==="bank"||desc.kind==="zoo")return 1;',' if(desc.kind==="home"||desc.kind==="bank"||desc.kind==="zoo"||isPorsche(desc))return 1;')
r("function buildingFloors(desc){",'const isPorsche=d=>!!d&&d.kind==="shop"&&/포르쉐/.test(d.name||"");\nfunction buildingFloors(desc){')
r(' if(desc.kind==="bank")return"영업장";',' if(desc.kind==="bank")return"영업장";if(isPorsche(desc))return"전시장";')
r('"wh":[784,782]},"burger"','"wh":[784,782]},'+q[1:-1]+',"burger"')
r('signs:[[q.up[0],q.up[1]-14,"🛗 위층"]]','signs:q.up[0]<0?[]:[[q.up[0],q.up[1]-14,"🛗 위층"]]')
r(' if(d._sr!==undefined&&d._srf===d.floor)',' if(isPorsche(d))return"shop-porsche"+(d.ph||1);\n if(d._sr!==undefined&&d._srf===d.floor)')
r('flower:"꽃집 직원"}[id]','flower:"꽃집 직원"}[id]||(q.go?"포르쉐 딜러":0)')
r(' if(q.fs)P(...q.o,64,"🍽 주문하기',' if(q.show){P(...q.o,64,"🏎 포르쉐 사기 · 내 차 부르기",()=>openCarShop());q.show.forEach(s=>{const m=SUPER_MODELS.findIndex(c=>c.name===s[2]);P(s[0],s[1],62,"🏎 "+s[2]+" 보기 · "+wonKo(garagePrice(m)),()=>openCarShop(m));});q.go.forEach(g=>P(g[0],g[1],50,"🚪 "+PO_HALL[g[2]]+(g[2]===5?"으":"")+"로 가기",()=>goPorsche(g[2])));}\n else if(q.fs)P(...q.o,64,"🍽 주문하기')
r(' P(...q.door,54,"🚪 밖으로 나가기",exitInterior);',' if(!q.go||(d.ph||1)===1)P(...q.door,54,"🚪 밖으로 나가기",exitInterior);')
r("const shopRoom=d=>",'''/* 포르쉐 매장: 그림 다섯 장을 문으로 이은 전시관 (ph 1~5) */
const PO_HALL=["","로비","레드카펫 홀","블랙 라운지","그랜드 홀","스페셜 룸"];
function goPorsche(n){
 if(!inInterior)return;const from=inInterior.ph||1;player.pose=null;player.vx=player.vy=0;inInterior.ph=n;makeInteriorNPCs(inInterior.kind,inInterior);
 for(const k in PIX_CACHE)if(/shop-porsche/.test(k)&&!k.includes("porsche"+n+"-"))delete PIX_CACHE[k]; /* 지나온 방 그림은 비워 메모리를 아낀다 */
 const R=roomMap(),g=R.q.go.find(g=>g[2]===from)||R.q.door;player.x=g[0]*R.k;player.y=g[1]*R.k;collideInterior(player,15);
 followers.forEach((fo,i)=>{fo.x=player.x+(i%2?-1:1)*44;fo.y=player.y+14;});cam.x=player.x;cam.y=player.y;
 beep(587,.1,"triangle",.04);toast("🏎 <b>포르쉐 "+PO_HALL[n]+"</b>",2200);saveGame(false);updateHUD();}
const shopRoom=d=>''')
r('hall:!!inInterior.hall,film:filmNo','hall:!!inInterior.hall,ph:inInterior.ph||0,film:filmNo')
r('     golden:d.inInterior.homeId==="home8"||','     ph:clamp(d.inInterior.ph|0,0,5),golden:d.inInterior.homeId==="home8"||')
r('     :desc.brand?"✨ <b>"','     :isPorsche(desc)?"🏎 <b>포르쉐 청담</b>에 들어왔다<br>전시관 다섯 곳이 문으로 이어진다. 전시차 앞이나 안내대에서 살 수 있다"\n     :desc.brand?"✨ <b>"')
r('n.face=Math.PI/2;if(!i&&o)n.boss=true;','n.face=Math.PI/2;if(q.go)n.sprite=/[135]$/.test(id)?"bteller":"bmanager";if(!i&&o)n.boss=true;')
# 매장 화면
r("""function openCarShop(){
 const won=wonKo;
 const where=c=>Math.round(Math.hypot(c.x-player.x,c.y-player.y)/10);""","""function openCarShop(show){ /* 포르쉐 매장 안에서는 포르쉐만 판다. show: 먼저 보여 줄 차 */
 const won=wonKo,po=inPorsche(),tab=po?"포르쉐":carTab,at=inInterior&&interiorReturn||player;
 const where=c=>Math.round(Math.hypot(c.x-at.x,c.y-at.y)/10),way=c=>po?"매장에서":devilWay(c.x,c.y);""")
r("<h2>🏎 자동차 매장</h2>'+","<h2>'+(po?'🏎 포르쉐 청담':'🏎 자동차 매장')+'</h2>'+")
r("""(carTab?carTab+" · "+CAR_BRANDS[carTab].length+"대":"전체 브랜드")+'</div>'+brandBar("data-ctab",carTab)+
  (carTab?brandCars(carTab,""","""(tab?tab+" · "+CAR_BRANDS[tab].length+"대":"전체 브랜드")+'</div>'+(po?"":brandBar("data-ctab",carTab))+
  (tab?brandCars(tab,""")
r(' brandBarShow($("uiCard").querySelector(".carBar"));\n document.querySelectorAll("[data-ctab]")',' if(!po)brandBarShow($("uiCard").querySelector(".carBar"));\n if(show>=0){const b=document.querySelector(\'[data-buycar="\'+show+\'"]\');if(b){const c=b.parentElement;c.style.outline="2px solid #ffd60a";c.scrollIntoView({block:"center"});}}\n document.querySelectorAll("[data-ctab]")')
r('openPaint(garage[+b.dataset.pt].car,openCarShop)','openPaint(garage[+b.dataset.pt].car,()=>openCarShop())')
r('를 샀다! "+devilWay(c.x,c.y)+" "+where(c)','를 샀다! "+way(c)+" "+where(c)') if t.count('를 샀다! "+devilWay(c.x,c.y)+" "+where(c)')==1 else r('샀다! "+devilWay(c.x,c.y)+" "+where(c)','샀다! "+way(c)+" "+where(c)')
r('가져왔다 — "+devilWay(g.car.x,g.car.y)+" "','가져왔다 — "+way(g.car)+" "')
r("""const b=BUILDINGS.find(b=>b.carshop),fx=714,fy=b.y+b.h/2;""","""const po=inPorsche(),b=BUILDINGS.find(b=>po?b.porsche:b.carshop),fx=po?b.x+b.w:714,fy=b.y+b.h/2;""")
r("function garageSpot(){","const inPorsche=()=>isPorsche(inInterior);\nfunction garageSpot(){")
r('   if(b.carshop){L.push(','   if(b.porsche){L.push({k:"carshop",n:b.name,x:b.x+b.w/2,y:b.y+b.h+34,d:"포르쉐 사기 · 24시간"});return;}\n   if(b.carshop){L.push(')
r('/백화점/.test(b.name)?1.2e10','b.porsche||/백화점/.test(b.name)?1.2e10')

# ===== 파손 단계 =====
r("function drawCarSprite(c,sprite,beamD,extra){",open("hurt.js",encoding="utf-8").read()+"function drawCarSprite(c,sprite,beamD,extra){\n const hs=hurtStage(c);if(hs)sprite=hurtImg(c,sprite,hs);")
r(""" if(c.dead)ctx.filter="grayscale(1) brightness(.55)";
 ctx.drawImage(sprite,-w/2,-h/2,w,h);
 ctx.filter="none";""",""" ctx.drawImage(sprite,-w/2,-h/2,w,h);""")
r(""" if(c.dent>0.2&&!c.dead){const dn=Math.min(7,Math.floor(c.dent*2.4));
  for(let i=0;i<dn;i++)px(ctx,-w/2+5+((i*31)%Math.max(8,w-18)),-h/2+8+((i*47)%Math.max(8,h-24)),8,5.4,"rgba(28,28,32,.6)");}
""","")
r(""" if(c.dent>0.2&&!c.dead){const dn=Math.min(7,Math.floor(c.dent*2.4));
  for(let i=0;i<dn;i++)px(ctx,-h/2+8+((i*47)%Math.max(8,h-24)),-w/2+5+((i*31)%Math.max(8,w-18)),5.4,8,"rgba(28,28,32,.6)");}
""","")
r(" const im=imgs.k?imgs.U:imgs[pd.dir],ck="," const hs=hurtStage(c),im=hs&&imgs.k&&imgs.U.complete&&imgs.U.width?hurtImg(c,imgs.U,hs):imgs.k?imgs.U:imgs[pd.dir],ck=")
r("""  if(c.dead)ctx.filter="grayscale(1) brightness(.55)";
  const dw""","""  const dw""")
r("""  ctx.drawImage(im,-dw/2,-dh/2,dw,dh);
  ctx.filter="none";""","""  ctx.drawImage(im,-dw/2,-dh/2,dw,dh);""")
r(""" c.hp-=dmg;
 burst(c.x+rand(-18,18),c.y-14,opts.col||"#ffd60a",opts.quiet?4:9,190);""",""" const hs0=hurtStage(c);c.hp-=dmg;
 burst(c.x+rand(-18,18),c.y-14,opts.col||"#ffd60a",opts.quiet?4:9,190);
 if(c.hp>0&&c.kind!=="tank"){const hs=hurtStage(c);if(hs>hs0){burst(c.x,c.y-10,hs>2?"#8b9099":"#dfe6ee",8+hs*4,170); /* 조각이 튄다 */
   if(c===player.inCar)floater(c.x,c.y-96,["","","🔧 앞범퍼가 찌그러졌다","🔨 뒷범퍼까지 찌그러졌다","💥 지붕까지 부서졌다! 곧 터진다"][hs],hs>2?"#ff9f8a":"#ffd9a0");}}""")
r(' const hs0=hurtStage(c);c.hp-=dmg;',' const hs0=hurtStage(c);c.hp-=dmg;if(opts.dent)c.dent=Math.min(3,(c.dent||0)+opts.dent);')
r('damageCar(c,crashDmg,{byPlayer:false,','damageCar(c,crashDmg,{byPlayer:false,dent:.2,')
r('''damageCar(c,Math.min(90,Math.max(0,rel-80)*0.34/Math.sqrt(ratio)),
         {byPlayer:false,''','''damageCar(c,Math.min(90,Math.max(0,rel-80)*0.34/Math.sqrt(ratio)),
         {byPlayer:false,dent:clamp(.13/ratio,.03,.3),''')
r('const NOTICE={id:"1230d",title:"초고가 새 차",items:[\n','const NOTICE={id:"1230e",title:"포르쉐 청담",items:[\n ["🏎 포르쉐 매장이 문을 열었다","골든캐슬 왼쪽 큰길에 <b>포르쉐 청담</b>이 생겼다. 로비, 레드카펫 홀, 블랙 라운지, 그랜드 홀, 스페셜 룸까지 <b>전시관 다섯 곳</b>이 이어진다. 전시차 앞에서 바로 살 수 있고, 산 차는 매장 옆 주차칸에 나온다."],\n ["💥 차가 부서지는 모습","부딪히거나 공격받으면 <b>앞범퍼, 뒷범퍼, 지붕</b> 순서로 세 단계에 걸쳐 부서진다. 고치면 다시 깨끗해진다."],\n')
r(' {date:"2026-12-30",title:"새 차 2종"',' {date:"2026-12-30",title:"포르쉐 청담 · 차 파손 모습",items:["골든캐슬 왼쪽에 전시관 다섯 곳이 이어진 포르쉐 매장이 생겼다","차가 부딪히거나 공격받으면 앞범퍼, 뒷범퍼, 지붕 순서로 부서진다"]},\n {date:"2026-12-30",title:"새 차 2종"')
r('const BUILD="20261228-207"','const BUILD="20261229-208"')
open(p,"w",encoding="utf-8").write(t)
