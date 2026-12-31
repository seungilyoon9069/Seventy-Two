# 집 화재 · 불 끄기 난이도
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
    R('const RAIN_OUT=10;',open('fire.js',encoding='utf8').read()+'const RAIN_OUT=10;')
    # 화재 계산에 집도 넣는다
    R('function damageBuildings(cx,cy,radius,dmg,ignite,byPlayer){\n if(angelAtk)return;\n if(inInterior||inStation)return;\n BUILDINGS.forEach','function damageBuildings(cx,cy,radius,dmg,ignite,byPlayer){\n if(angelAtk)return;\n if(inInterior||inStation)return;\n fireB().forEach')
    R('function updateBuildingsFire(dt){\n BUILDINGS.forEach(b=>{initBuildingState(b);\n  if(b.fire>0){','function updateBuildingsFire(dt){fireTick(dt);\n fireB().forEach(b=>{initBuildingState(b);\n  if(b.fire>0){fireSpotTick(b,dt);')
    R('    const o=BUILDINGS.filter(o=>o!==b&&o.fire<=0&&o.hp>0','    const o=fireB().filter(o=>o!==b&&o.fire<=0&&o.hp>0')
    R('    const near=BUILDINGS.filter(o=>o!==b&&o.fire<=0&&','    const near=fireB().filter(o=>o!==b&&o.fire<=0&&')
    R(' BUILDINGS.forEach(b=>{initBuildingState(b);if(b.fire<=0)return;',' fireB().forEach(b=>{initBuildingState(b);if(b.fire<=0)return;')
    R(' BUILDINGS.forEach(b=>{initBuildingState(b);b.hp=b.maxhp;b.fire=0;b.repairT=0;});',' fireB().forEach(b=>{initBuildingState(b);b.hp=b.maxhp;b.fire=0;b.repairT=0;});',2)
    # 저장
    R('buildings:BUILDINGS.map((b,i)=>{initBuildingState(b);\n   return(b.hp<b.maxhp||b.fire>0||b.repairT>0)?{i:i,','buildings:fireB().map((b,i)=>{initBuildingState(b);\n   return(b.hp<b.maxhp||b.fire>0||b.repairT>0)?{i:b.home?"h:"+b.home:i,')
    R('(d.buildings||[]).forEach(s=>{const b=BUILDINGS[s.i];','(d.buildings||[]).forEach(s=>{const b=/^h:/.test(s.i)?homeFB().find(b=>"h:"+b.home===s.i):BUILDINGS[s.i];')
    # 방화범
    R(' if(BUILDINGS.some(b=>b.fire>0&&Math.hypot(b.x-player.x',' if(fireB().some(b=>b.fire>0&&Math.hypot(b.x-player.x')
    R('const arsonOk=b=>b.fire<=0','const arsonOk=b=>b.home?b.fire<=0&&!(b.repairT>0)&&ownedHomes.has(b.home):b.fire<=0')
    R('e.tb=BUILDINGS.filter(arsonOk).map(b=>[b,Math.hypot(b.x+b.w/2-e.x,b.y+b.h-e.y)])','if(e._hm===undefined)e._hm=Math.random()<.3?1:0;e.tb=fireB().filter(arsonOk).map(b=>[b,Math.hypot(b.x+b.w/2-e.x,b.y+b.h-e.y)-(b.home&&e._hm?600:0)])')
    # 못 들어감
    R('function enterInterior(desc,quiet){','function enterInterior(desc,quiet){if(desc&&desc.kind==="home"&&!inInterior&&(desc.homeId?homeShut(desc.homeId):vlIs(desc.name)&&homeShut("villa")))return;')
    R('enterInterior(homeDesc(h,9));\n   toast("🏠 <b>"+h.name+"</b>에 도착했다",4200);','enterInterior(homeDesc(h,9));\n   if(inInterior)toast("🏠 <b>"+h.name+"</b>에 도착했다",4200);')
    R('enterInterior(homeDesc(r.home,9));\n   toast(','enterInterior(homeDesc(r.home,9));\n   if(inInterior)toast(')
    R('function openProperty(h){\n','function openProperty(h){\n if(homeShut(h.id))return;\n')
    R('toast("🔥 <b>"+b.name+" 화재!</b> 소방차가 출동한다",4200);','toast(b.home&&ownedHomes.has(b.home)?"🔥 <b>내 집 "+b.name+"에 불이 났다!</b><br>끄지 않으면 계속 커진다. 꺼질 때까지 집에 들어갈 수 없다":"🔥 <b>"+b.name+" 화재!</b> 끄지 않으면 계속 커진다",4200);')
    # 그림
    R(' BUILDINGS.forEach(b=>{if(inView(b.x+b.w/2,b.y+b.h/2,620))drawables.push(',' homeFB().forEach(b=>{if((b.fire>0||b.repairT>0)&&inView(b.x+b.w/2,b.y+b.h/2,620))drawables.push({y:b.y+b.h+(b.home==="home8"?60:14),f:()=>drawBuildingDamage(b)});});\n BUILDINGS.forEach(b=>{if(inView(b.x+b.w/2,b.y+b.h/2,620))drawables.push(')
    R(' if(dmg>0.03){\n  /* 그을음',' if(dmg>0.03&&!b.home){\n  /* 그을음')
    R(' if(b.fire>0){\n  for(let i=0;i<9;i++){const fx=',' if(b.fire>0){fireMark(b);if(b.home)homeFlames(b);\n  else for(let i=0;i<9;i++){const fx=')
    # 난이도
    R('b.fire=Math.min(100,b.fire+dt*1.6);\n   b.hp=Math.max(0,b.hp-dt*(6+b.fire*0.55));}','if(b.hp>0){b.fire=Math.min(100,b.fire+dt*FIRE_GROW);b.hp=b.fire>=100?0:Math.min(b.hp,b.maxhp*(1-b.fire/104));}}')
    R('if(b.hp<=0&&b.fire>0&&!(b._luc>0)){b.fire=','if(b.hp<=0&&b.fire>0&&!(b._luc>0)){burnDown(b);b.fire=')
    R('b.fire=28;b._wet=0;','b.fire=b.hp<b.maxhp*.5?35:8;b._hs=b._fl=b._cT=undefined;b._ht=b._fw=b._lv=b._ash=0;b._ff=null;b._ffGo=0;b._rep=b._tN=b._rS=b._ffBs=0;b._rT=undefined;b._wet=0;')
    R(' setTimeout(()=>dispatchFireTruck(b),2500);\n','')
    R('function onFireOut(b,who){\n b.fire=0;','function onFireOut(b,who){\n b.fire=0;b._ffGo=0;')
    R('b._fk=flameK;if(flameK==="lucifer")b._fk=flameK;b._fgen=0;}','b._fk=flameK;if(flameK==="lucifer")b._fk=flameK;b._fgen=0;if(b.hp>0)b.fire=Math.max(b.fire,28);}')
    R('startBuildingFire(o,false);o._fk="satan";','startBuildingFire(o,false);o.fire=Math.max(o.fire,28);o._fk="satan";')
    R('let truck=cars.find(c=>c.kind==="fire"&&!c.dead&&c!==player.inCar);','if(!b||!(b.fire>0))return;let truck=cars.find(c=>c.kind==="fire"&&!c.dead&&c!==player.inCar&&(!c.fireTarget||!(c.fireTarget.fire>0)));if(!truck&&cars.filter(c=>c.kind==="fire"&&!c.dead).length>6)return;')
    R('cars.push(truck);}\n if(truck.fireState==="spray"&&truck.fireTarget&&truck.fireTarget.fire>0)return;','cars.push(truck);}\n if(truck.fireTarget===b&&(truck.fireState==="spray"||truck.fireState==="go"))return;fireTruckAt(truck,b);')
    R(' if(c.fireState==="go"&&b){\n',' if(c.fireState==="go"&&b){if(!(b.fire>0)){c.fireState="return";return;}c._goT=(c._goT||0)+dt;\n')
    R('  if(dd<70){c.fireState="spray";','  if(c._goT>42||c._goT>24&&!inView(c.x,c.y,120)&&!inView(stop.x,stop.y,120)){c.x=stop.x;c.y=stop.y;}\n  if(dd<70||c._goT>42){c.fireState="spray";')
    R('if(!(b._luc>0))b.fire=Math.max(0,b.fire-dt*7);\n   for(let i=0;i<3;i++)particles','const fp=ffSpray(b,c,dt);if(!(b._luc>0))b.fire=Math.max(0,b.fire-dt*fp);\n   if(fp)for(let i=0;i<3;i++)particles')
    R('  const dd=driveOnRoad(c,dt,FIRE_STATION.x,FIRE_STATION.y+165,150,105);','  if(!inView(c.x,c.y,220)&&!inView(FIRE_STATION.x,FIRE_STATION.y+165,120)){c.x=FIRE_STATION.x;c.y=FIRE_STATION.y+165;}\n  const dd=driveOnRoad(c,dt,FIRE_STATION.x,FIRE_STATION.y+165,150,105);')
    R('if(c._slyP&&slyStand(c,dt))return;','if(c._slyP&&slyStand(c,dt))return;if(c._ffB){ffMove(c,dt);return;}')
    R(' const power=isFireJob?16:10;',''' if(!fireW.n){toast("🪣 물을 채우는 중이다… "+Math.ceil(FW_FILL-fireW.re)+"초",1200);return;}if(fireW.cd>0)return;
 const SP=fireSpot(b),lv=fireLv(b),on=Math.hypot(player.x-SP.x,player.y-SP.y)<fireNear(b);player.face=Math.atan2(SP.y-30-player.y,SP.x-player.x);fireW.n--;fireW.cd=FW_GAP;fireW.id=fireW.re=0;
 const power=FIRE_POW[lv]*(isFireJob?1.3:1)*(on?1:.25);if(lv>2)floater(player.x,player.y-104,"불이 너무 크다! 소방차가 와야 한다","#ff8a5c");else if(!on)floater(player.x,player.y-104,"불길에서 멀다! 🎯 쪽으로","#ffb347");''')
    R('else toast("💦 물을 뿌렸다 — 화재 "+Math.round(b.fire)+"% (계속 뿌리자)",1800);','else if(!fireW.n)toast("🪣 물이 떨어졌다! 다시 채우는 동안 기다리자",1800);')
    R('" 불 끄기 (화재 "+Math.round(bb.fire)+"%)",\n     x:bb.x+bb.w/2,y:bb.y+bb.h,','" 불 끄기 ("+(fireW.n?"물 "+fireW.n+"/"+FW_MAX:"물 채우는 중")+")",\n     x:fireSpot(bb).x,y:fireSpot(bb).y,')
    R('ctx.fillText("🔥 화재 "+Math.round(b.fire)+"%",','ctx.fillText("🔥 "+(b.hp>0?FIRE_NM[fireLv(b)]:"모두 탔다")+" "+Math.round(b.fire)+"%",')
    R('repairT:Math.round(b.repairT)}:null','repairT:Math.round(b.repairT),...(b._ash?{a:1}:{})}:null')
    R('b.fire=clamp(+s.fire||0,0,100);','b.fire=clamp(+s.fire||0,0,100);b._ash=s.a?1:0;b._ff=null;b._lv=fireLv(b);b._rep=b.fire>0?1:0;b._cT=3;')
    R('b._fireNews=false;}\n return b;}','b._fireNews=false;}\n return b;}')
    R('cars=cars.filter(c=>!(c.driver&&!c._slyC&&','cars=cars.filter(c=>!(c.driver&&!c._slyC&&!(c.fireTarget&&(c.fireState==="go"||c.fireState==="spray"))&&')
    R('   px(ctx,fx,b.y+20-fh,13,fh,pick(b._fk','   if(b._fk!=="lucifer"){flame(fx+6,b.y+20,20,26+b.fire*.8*(.8+Math.sin(timeNow*7+i*2)*.12),i);continue;}\n   px(ctx,fx,b.y+20-fh,13,fh,pick(b._fk')
    R('if(b.fire>72&&Math.random()<dt*0.012)','if(b.fire>72&&Math.random()<dt*0.0014)')
    R(' if(typeof updateBuildingsFire==="function"&&!inInterior&&!inStation)updateBuildingsFire(dt);',' if(typeof updateBuildingsFire==="function"){if(!inInterior&&!inStation)updateBuildingsFire(dt);else fireAway(dt);}')
    R('  if(b.fire>0)setTimeout(()=>dispatchFireTruck(b),3000);});}','  });}')
    R('truck.fireState="go";truck.fireTarget=b;','truck.fireState="go";truck.fireTarget=b;truck._ff=truck._fs=null;')
    R('  const stop=nearestRoadPoint(b.x+b.w/2,b.y+b.h+30);','  const stop=truckStop(b,c);')
    return s
