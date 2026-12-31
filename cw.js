/* 따라오는 용병이 길을 찾는다: 곧장 갈 수 없으면 내가 걸어온 자취를 밟고, 그것도 막히면 돌아가는 길을 찾는다 */
const cwT=[];
function cwMark(){if(inInterior||inStation||player.dead)return;const z=cwT[cwT.length-1],d=z?Math.hypot(z.x-player.x,z.y-player.y):1e9;if(d<34)return;if(d>900)cwT.length=0;cwT.push({x:player.x,y:player.y});if(cwT.length>90)cwT.shift();}
function crewWay(e,tx,ty,dt,fight){
 if(player.x>W+1000)return null;e._wyT=(e._wyT||0)-dt;if(e._wy&&Math.hypot(e._wy.x-e.x,e._wy.y-e.y)<24)e._wyT=0;if(e._wyT>0)return e._wy;
 e._wyT=rand(.22,.4);const d=Math.hypot(tx-e.x,ty-e.y);if(d<40||d>1600||clickClear(e.x,e.y,tx,ty)){e._wyP=null;return e._wy=null;}
 if(!fight){const q=dist(e,player);if(q<64)return e._wy=null;if(q<700&&clickClear(e.x,e.y,player.x,player.y))return e._wy={x:player.x,y:player.y};
  for(let i=cwT.length-2;i>=0;i-=2){const c=cwT[i],l=Math.hypot(c.x-e.x,c.y-e.y);if(l>30&&l<620&&clickClear(e.x,e.y,c.x,c.y))return e._wy=c;}}
 let P=e._wyP;if(!P||timeNow>P.t||Math.hypot(P.x-tx,P.y-ty)>150){P=e._wyP={x:tx,y:ty,t:timeNow+rand(1.5,2.3),L:clickPath(tx,ty,e)};}
 while(P.L.length&&Math.hypot(P.L[0].x-e.x,P.L[0].y-e.y)<24)P.L.shift();return e._wy=P.L[0]||null;}
function crewGo(e,p,sp,dt){const a=Math.atan2(p.y-e.y,p.x-e.x),k=Math.min(1,dt*9);e.vx+=(Math.cos(a)*sp-e.vx)*k;e.vy+=(Math.sin(a)*sp-e.vy)*k;e.face=angLerp(e.face,a,Math.min(1,dt*9));}
