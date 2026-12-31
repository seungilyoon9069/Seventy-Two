/* ===== 용병이 차에 함께 탄다 =====
   따라다니는 용병은 차 옆으로 뛰어와 올라타고, 내가 내리면 같이 내린다. 타고 있는 동안에는 거리(enemies)에 없다 */
let crIn=[],crCar=null,crT=0;
const crGo=e=>!!crCar&&!!e._mm&&!!e._mm.f&&!e._ms&&!e._bye&&!e._mm.j&&e._tf==="my";
function crDoor(e){const c=crCar,s=(e.x-c.x)*-Math.sin(c.angle)+(e.y-c.y)*Math.cos(c.angle)<0?-1:1,d=(c.w||44)/2+22;return{x:c.x-Math.sin(c.angle)*s*d,y:c.y+Math.cos(c.angle)*s*d};}
function crOut(L){ /* 차 옆 빈 바닥에 내린다 */
 const P=crewSpots(L.length),out=tfMen("my");L.forEach((e,i)=>{if(out.some(o=>o._mm===e._mm))return;crewReset(e,P[i]);e.homeX=e.wx=e.x;e.homeY=e.wy=e.y;e._tz=e._mm.z;collide(e,14);enemies.push(e);});}
function crewRideTick(dt){
 const c=player.inCar||ride&&ride.car||null,T=hgOf().team;
 if(!c||player.dead||player.jailed||player.prison||inInterior||inStation){
  const L=crIn.filter(e=>T.includes(e._mm));crIn=[];crCar=null;crT=0;if(L.length&&!player.jailed&&!player.prison&&!inInterior&&!inStation)crOut(L);return;}
 if(crCar!==c){crCar=c;crT=0;}crT+=dt;
 const off=crIn.filter(e=>!T.includes(e._mm)||!e._mm.f||e._mm.j||e._mm.r>0);if(off.length){crIn=crIn.filter(e=>!off.includes(e));crOut(off.filter(e=>T.includes(e._mm)&&!e._mm.j&&!(e._mm.r>0)));}
 crIn.forEach(e=>{e.x=c.x;e.y=c.y;e.hp=Math.min(e.maxhp,e.hp+e.maxhp*.02*dt);});
 for(const e of tfMen("my")){if(!crGo(e))continue;e._foe=null;const p=crDoor(e),q=Math.hypot(p.x-e.x,p.y-e.y);
  if(q>46&&!(Math.abs(c.speed||0)>60&&dist(e,c)<150)&&inView(e.x,e.y,50)&&crT<4)continue;
  if(inView(e.x,e.y,0))beepAt(c,150,.07,"square",.03);
  enemies=enemies.filter(o=>o!==e);e.vx=e.vy=0;e._roof=null;e._hop=0;crIn.push(e);}}
