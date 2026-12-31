p="demon/index.html";t=open(p,encoding="utf-8").read()
def r(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:80]);t=t.replace(a,b)
r("Math.max(r<.22?4:r<.44?3:r<.65?2:r<.86?1:0,","Math.max(r<=.201?4:r<=.401?3:r<=.601?2:r<=.801?1:0,")
r("const HURT_SP=","""/* 튼튼함: 제 속도로 몇 번 박으면 한 단계 부서지는지. 가벼운 차 12번, 보통 차 20번쯤, 무겁고 튼튼한 차 45번 */
const crashLife=hp=>clamp(Math.round(hp/75),12,45);
/* 한 번 박을 때 깎이는 체력. 살살 박으면 절반, 버스처럼 무거운 차와 박으면 더 많이. 0.5초 안에 겹친 충돌은 한 번으로 친다 */
function crashLoss(c,v,ratio){if(c.kind==="tank"||v<140||timeNow-(c._crT||-9)<.5)return 0;c._crT=timeNow;
 return c.maxhp*.2/crashLife(c.maxhp)*clamp(v/360,.5,1)*clamp(1/ratio,.5,1.6);}
/* 직접 수리: 내가 탄 차나 바로 옆의 내 차를 그 자리에서 고친다. 멈춰 있어야 하고, 움직이거나 맞으면 멈춘다 */
let carFixing=null;
function carFixTarget(){
 if(mode!=="play"||player.dead||player.jailed||inInterior||inStation||race||ride)return null;
 const ok=c=>c&&!toughCar(c)&&!c.dead&&!c.burning&&hurtStage(c)>0,c=player.inCar;
 if(c)return ok(c)&&c.speed<24?c:null;
 let b=null,bd=96;for(const g of garage){const d=Math.hypot(g.car.x-player.x,g.car.y-player.y);if(d<bd&&ok(g.car)){bd=d;b=g.car;}}return b;}
const carFixCost=c=>hurtStage(c)*50000;
function carFixStart(){
 if(carFixing){carFixing=null;return;}const c=carFixTarget();if(!c)return;const cost=carFixCost(c);
 if(player.money<cost){toast("🔧 부품값이 모자란다 ("+wonKo(cost)+")",2600);return;}
 carFixing={c,cost,t:0,T:hurtStage(c)*2,hp:c.hp,x:player.x,y:player.y};}
function carFixTick(dt){
 const B=$("btnFix"),c=carFixTarget(),q=carFixing;
 if(q){q.t+=dt;
  if(c!==q.c||q.c.hp<q.hp||Math.hypot(player.x-q.x,player.y-q.y)>14){carFixing=null;toast("🔧 수리를 멈췄다. 가만히 있어야 고칠 수 있다",2400);}
  else{if(Math.floor(q.t*2.5)!==Math.floor((q.t-dt)*2.5)){burst(c.x+rand(-20,20),c.y-14,"#ffd60a",5,130);beep(rand(500,760),.05,"square",.03);}
   if(q.t>=q.T){carFixing=null;player.money-=q.cost;c.hp=c.maxhp;c.dent=0;burst(c.x,c.y-20,"#7dd3fc",30,220);sCoin();toast("🔧 <b>직접 고쳤다!</b> 새 차처럼 달린다 (부품값 "+wonKo(q.cost)+")",3400);updateHUD();saveGame(false);}}}
 const s=!c||panel||$("uiPanel").style.display==="flex"?"":carFixing?"🔧 고치는 중 "+Math.floor(carFixing.t/carFixing.T*100)+"%":"🔧 직접 수리 "+wonKo(carFixCost(c))+(isTouch()?"":" (H)");
 if(B._s!==s){B._s=s;B.style.display=s?"block":"none";B.textContent=s;}}
const HURT_SP=""")
r("damageCar(c,Math.max(crashDmg,crashMin(c,Math.abs(_preCollideSpeed),1)),{","damageCar(c,crashLoss(c,Math.abs(_preCollideSpeed),1),{")
r("   if(crashDmg>4)damageCar(c,","   damageCar(c,") if "   if(crashDmg>4)damageCar(c," in t else r("if(crashDmg>4)damageCar(c,","damageCar(c,")
i=t.index("   const crashDmg=Math.min(110,");j=t.index("\n",i);t=t[:i].rstrip(" ")+t[j+1:]
r("/* 충돌 피해는 속도에 비례하되 한 번에 터지지는 않는다 */","/* 충돌 피해는 차마다 정해진 튼튼함(crashLife)을 따른다 */")
r("damageCar(c,Math.max(Math.min(90,Math.max(0,rel-80)*0.34/Math.sqrt(ratio)),crashMin(c,rel/CAR_HURT,ratio)),","damageCar(c,crashLoss(c,rel/CAR_HURT,ratio),")
i=t.index("const crashMin=");j=t.index("const CAR_HURT=.55;");t=t[:i]+t[j:]
r('["튼튼",M.tough/3200,M.tough]','["튼튼",crashLife(M.tough)/45,crashLife(M.tough)+"번"]')
r("c.hp<c.maxhp*.86?200000:0;}","c.hp<=c.maxhp*.801?200000:0;}")
r('<div id="driveUI">','<button id="btnFix" type="button" style="display:none"></button>\n<div id="driveUI">')
r('$("btnExitCar").onclick=()=>exitCar();','$("btnExitCar").onclick=()=>exitCar();$("btnFix").onclick=()=>carFixStart();')
r('#driveUI.on{display:none}','#driveUI.on{display:none}\n#btnFix{position:absolute;left:50%;transform:translateX(-50%);bottom:34%;z-index:10;min-height:48px;padding:10px 18px;font-size:15px;white-space:nowrap;border:4px solid transparent;border-image:var(--luxp) 4;background:var(--lac) padding-box;color:var(--g1);pointer-events:auto}\n#wrap.racing #btnFix{display:none!important}')
r(' if(k==="v")koAttack();',' if(k==="h")carFixStart(); /* 차 직접 수리 */\n if(k==="v")koAttack();')
r(" const driving=!!player.inCar;\n const inTank"," carFixTick(dt);\n const driving=!!player.inCar;\n const inTank")
r("고치면 다시 멀쩡해진다.","차마다 <b>튼튼함</b>이 달라서 보통 차는 20번쯤, 튼튼한 차는 40번 넘게 박아야 한 단계 부서진다. 멈춰 서서 <b>직접 수리</b> 단추를 누르면 그 자리에서 고친다.")
open(p,"w",encoding="utf-8").write(t)
