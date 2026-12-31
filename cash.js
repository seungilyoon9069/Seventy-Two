/* ===== 현금 수송차 =====
   가끔 한 대가 은행 돈을 싣고 도로를 다닌다. 부수면 돈 가방이 쏟아진다. 클수록 단단하고 경비가 많고 돈이 많다.
   체력은 내 레벨에서 쉬지 않고 때릴 때 sec초쯤 걸리게 맞춘다 */
const CASH={cash1:{hp:12,men:2,tr:2,star:2,bag:5,v:[2000,4000],w:40,xp:3},cash2:{hp:20,men:3,tr:2,star:3,bag:8,v:[5000,9000],w:30,xp:5},
 cash3:{hp:30,men:4,tr:3,star:3,bag:11,v:[10000,16000],w:20,xp:8},cash4:{hp:50,men:6,tr:3,star:4,bag:16,v:[25000,40000],w:10,xp:14}};
let cashT=rand(100,200),cashBags=[];
const cashOn=()=>cars.find(c=>c.cash&&!c.dead),cashHp=k=>Math.round(CASH[k].hp*(590+50*player.level));
function cashMake(k){const c=makeTrafficCar("truck"),M=CASH[k];workCar(c,k);Object.assign(c,{cash:k,cashV:Math.round(rand(M.v[0],M.v[1]))*10000,base:rand(84,96)});c.hp=c.maxhp=cashHp(k);return c;}
function cashPick(){let r=Math.random()*100;for(const k in CASH)if((r-=CASH[k].w)<0)return k;return"cash1";}
/* 맞기 시작하면 차가 서고 경비원이 내린다. 살짝 스친 것은 넘어간다 */
function cashHurt(c,dmg){
 c._chit=(c._chit||0)+dmg;c._cT=timeNow;if(c.cashA||c._chit<c.maxhp*.03)return;c.cashA=true;
 const M=CASH[c.cash];c.driver=false;c.traffic=false;c.lane=null;c._path=null;c.braking=true;
 for(let i=0;i<M.men;i++){const s=i%2?1:-1,f=(Math.floor(i/2)-.6)*46,ca=Math.cos(c.angle),sa=Math.sin(c.angle),e=cashMan(c,M,c.x+ca*f-sa*s*(c.w*.5+30),c.y+sa*f+ca*s*(c.w*.5+30));e._foe=player;e.aggro=true;enemies.push(e);if(!i)floater(e.x,e.y-108,"수송차를 지켜라!","#ffd9d9");}
 {const d=makeCitizen();fkSet(d,"taxi");d.x=c.x+Math.cos(c.angle)*c.h*.3+Math.sin(c.angle)*(c.w*.5+22);d.y=c.y+Math.sin(c.angle)*c.h*.3-Math.cos(c.angle)*(c.w*.5+22);d.panic=8;d.needPath=true;citizens.push(d);floater(d.x,d.y-88,"살려 주세요! 저는 운전만 해요!","#ffd9d9");} /* 운전기사는 달아난다 */
 beepAt(c,980,.25,"square",.05);addCrime(20,"현금 수송차 강도",c.x,c.y);if(wanted<M.star)raiseStar("현금 수송차 습격",M.star-wanted);}
function cashMan(c,M,x,y){const T=GANG_TIER[M.tr],hp=Math.round(T.hp*(.45+.035*player.level)),e=makeEnemy("city",x,y,"guard");
 e.mtype={...CITY_TYPES.guard,name:"수송 경비원",hp,speed:T.sp,dmg:T.dm,exp:90+player.level*4,money:[300000,900000],col:"#9fb4c8"};
 Object.assign(e,{_cg:c,title:"수송 경비원",tier:M.tr,sprite:"cit1",fk:"n-guard",_fs:"cit1",hp,maxhp:hp,speed:T.sp});collide(e,14);return e;}
function cashGuard(e,t,dt,finish){
 let f=e._foe;e._blCd=Math.max(0,(e._blCd||0)-dt);
 if(f&&(f.dead||!f.dead&&f!==player&&!enemies.includes(f)||f===player&&(player.jailed||stealthT>0)||dist(e,f)>1000))f=e._foe=null;
 e.aggro=f===player;if(f){fightMove(e,f,t,dt,finish);return;}
 const c=e._cg;if(c&&!c.dead&&dist(e,c)>90)steer(e,c.x,c.y,110,dt);else{e.vx*=.8;e.vy*=.8;}finish(14);}
function cashBurst(c){ /* 뒷문이 터지고 돈 가방이 쏟아진다 */
 const M=CASH[c.cash];c.hp=0;c.dead=true;c.burning=false;c.speed=0;c.driver=c.traffic=false;c.lane=null;c.braking=false;destroyCount++;dgameHit("car");addKarma("bad","car");
 const bx=c.x-Math.cos(c.angle)*c.h*.42,by=c.y-Math.sin(c.angle)*c.h*.42;let left=c.cashV;
 for(let i=0;i<M.bag;i++){const v=i===M.bag-1?left:Math.round(c.cashV/M.bag*rand(.8,1.2)/10000)*10000,a=c.angle+Math.PI+rand(-1.15,1.15),s=rand(90,300);left-=v;cashBags.push({x:bx,y:by,vx:Math.cos(a)*s,vy:Math.sin(a)*s,z:8,vz:rand(120,220),v,t:0});}
 burst(bx,by-16,"#ffd60a",40,300);burst(c.x,c.y-20,"rgba(70,70,78,.9)",22,170);shakeAt(c,8);beepAt(c,90,.35,"sawtooth",.08);sCoin();
 gainExp(M.xp*(20+player.level*6));cashT=rand(360,600);updateHUD();}
function cashTick(dt){
 if(inInterior||inStation||player.jailed||mode!=="play")return;
 for(let i=cashBags.length-1;i>=0;i--){const b=cashBags[i];b.t+=dt;
  if(b.z>0||b.vz>0){b.z+=b.vz*dt;b.vz-=620*dt;const x=b.x+b.vx*dt,y=b.y+b.vy*dt;if(lineOfSight(b.x,b.y,x,y)){b.x=x;b.y=y;}else b.vx=b.vy=0;if(b.z<=0&&b.vz<0){b.z=0;b.vz=b.vz<-60?-b.vz*.35:0;b.vx*=.4;b.vy*=.4;}}
  const d=Math.hypot(player.x-b.x,player.y-b.y);
  if(b.t>.7&&!player.dead){if(d<120){b.x+=(player.x-b.x)*dt*6;b.y+=(player.y-b.y)*dt*6;}
   if(d<34){cashBags.splice(i,1);player.money+=b.v;cashSum=timeNow-cashSumT<4?cashSum+b.v:b.v;cashSumT=timeNow;sCoin();floater(player.x,player.y-104,"💰 +"+wonKo(cashSum),"#ffd60a");updateHUD();if(!cashBags.length){checkQuests();saveGame(true);}continue;}}
  if(b.t>150)cashBags.splice(i,1);}
 cars.forEach(c=>{if(!c.cash)return;const far=dist(c,player),out=!inView(c.x,c.y,200);
  if(c.dead||c.cashA){if(out&&far>1500)c._gone=true;}else if(out&&(far>3200||c.lane&&(lanePosOf(c)-c.lane.to)*c.lane.dir>-60))c._gone=true;});
 if(cars.some(c=>c._gone)){cars=cars.filter(c=>!c._gone);if(cashT<=0)cashT=rand(300,480);}
 if(enemies.some(e=>e._cg&&e._cg._gone&&!inView(e.x,e.y,120)))enemies=enemies.filter(e=>!(e._cg&&e._cg._gone&&!inView(e.x,e.y,120)));
 if((cashT-=dt)>0)return;if(race||cashOn()||cashBags.length){cashT=30;return;}
 const c=cashMake(cashPick());if(placeTrafficNear(c,player,false)){cars.push(c);cashT=0;}else cashT=5;}
let cashSum=0,cashSumT=-9;
function drawCashBag(b){const x=b.x,y=b.y-b.z;if(b.t>135&&Math.floor(b.t*5)%2)return;pxEllipse(ctx,b.x,b.y+7,10,4,"rgba(14,18,14,.3)",3);
 px(ctx,x-9,y-9,18,15,"#3b2a14");px(ctx,x-7,y-7,14,11,"#c79a4b");px(ctx,x-7,y-7,14,3,"#e2bd74");px(ctx,x-4,y-14,8,5,"#3b2a14");px(ctx,x-3,y-13,6,3,"#a97c34");px(ctx,x-2,y-4,4,6,"#2f7d3c");}
/* 앞유리 안의 운전기사와 경비원. 습격당하면 모두 내린다 */
const CASH_GLASS={cash1:[.29,.19],cash2:[.28,.2],cash3:[.295,.2],cash4:[.196,.19]};
function drawCashCrew(c){if(c.cashA||c.dead)return;const g=CASH_GLASS[c.cash],f=c.h*(.5-g[0]);ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.angle);
 for(const k of[-1,1]){const y=k*c.w*g[1],b=(x,q,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(f+x,y+q,w,h);};b(-4,-7,4,14,k<0?"#39506e":"#1d222b");b(-1,-4.5,6,9,"#f0c39c");b(-2.5,-5,4,10,k<0?"#24344c":"#101318");b(1.5,-5,1.4,10,"#0b0d12");if(k>0)b(-3.6,4,1.6,2,"#d8b13c");}
 ctx.fillStyle="rgba(200,225,245,.16)";ctx.fillRect(f-4,-c.w*.33,9,c.w*.66);ctx.restore();}
function drawCashBar(c){if(!c.cash||c.dead||timeNow-(c._cT||-99)>6)return;const w=64,x=c.x-w/2,y=c.y-Math.max(46,Math.abs(Math.sin(c.angle))*c.h*.5+16);px(ctx,x-2,y-2,w+4,9,"rgba(16,14,28,.75)");px(ctx,x,y,w*clamp(c.hp/c.maxhp,0,1),5,"#ffd60a");}
function mapCash(c,X,Y,r,far){const q=cashOn();if(q&&(!far||dist(q,player)<2600))mapDot(c,X(q.x),Y(q.y),r,"#f0b400");}
