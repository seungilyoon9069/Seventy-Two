/* ===== 카센터: 수리 · 튜닝 · 도색 · 세차 · 레카차 ===== */
let _ccL=null;const ccList=()=>_ccL||(_ccL=BUILDINGS.filter(b=>b.pic==="car"));
const ccDoor=b=>({x:b.x+b.w/2,y:b.y+b.h+56}),ccNear=p=>ccList().map(b=>[b,Math.hypot(b.x+b.w/2-p.x,b.y+b.h+56-p.y)]).sort((a,b)=>a[1]-b[1])[0];
/* 내 차를 탄 채 카센터 앞에 멈췄는지 */
function ccDrive(){const c=player.inCar;if(!c||mode!=="play"||player.dead||player.jailed||race||ride||c.speed>24||c.burning||wanted>0||!c.bought||isRudolph(c))return false;const n=ccNear(c);return !!n&&n[1]<(n[0].yard?235:190);}
function drawYard(b){const y=b.yard;if(!lawnSee(y.x,y.y,y.x+y.w,y.y+y.h))return;const cx=b.x+b.w/2,t=y.y+30;
 texFill(y.x+4,y.y,y.w-8,y.h-14,"asphalt");for(const s of CC_SP)for(const e of[-29,29])px(ctx,cx+s+e-2,t+16,4,112,"#e9e6da");
 px(ctx,cx-166,t+12,72+58,4,"#f0b429");px(ctx,cx+36,t+12,72+58,4,"#f0b429");}
const CC_SP=[-130,130,-72,72];
function ccSpot(b,me){const d=ccDoor(b),free=(x,y)=>!cars.some(c=>c!==me&&!c.dead&&Math.abs(c.x-x)<46&&Math.abs(c.y-y)<96);
 if(b.yard){const y=b.yard.y+102;for(const s of CC_SP)if(free(d.x+s,y))return{x:d.x+s,y,a:-Math.PI/2};
  const s=pick(CC_SP);cars=cars.filter(c=>c===me||c.owned||c===player.inCar||Math.abs(c.x-d.x-s)>46||Math.abs(c.y-y)>96);if(free(d.x+s,y))return{x:d.x+s,y,a:-Math.PI/2};}
 return carCallSpot(me,{x:d.x,y:d.y+10})||{x:d.x+100,y:d.y+20,a:0};}
function ccPut(c,b){const p=ccSpot(b,c);if(!cars.includes(c))cars.push(c);Object.assign(c,{x:p.x,y:p.y,angle:p.a,speed:0,vx:0,vy:0,parked:true,driver:false,traffic:false,lane:null,_path:null,crook:null,_fitScale:0});}
/* --- 튜닝: 한 부품에 다섯 단계. 끝까지 올려도 두 배쯤 비싼 차의 보통 성능까지만 오른다 --- */
const TUNE=[["엔진","최고 속도",.07],["터보","가속",.12],["타이어","코너링",.12],["브레이크","제동",.12],["차체","튼튼함",.2]],TUNE_MIN=.03,TUNE_FEE=[.01,.015,.025,.04,.06];
const tuneOk=a=>{if(!Array.isArray(a))return null;const l=TUNE.map((_,i)=>clamp(Math.floor(+a[i])||0,0,5));return l.some(v=>v)?l:null;};
const tuneSum=c=>c.tn?c.tn.reduce((a,b)=>a+b,0):0,tuneTag=c=>tuneSum(c)?'<div style="color:#ffd873;font-size:12px">⚙ 튜닝 '+tuneSum(c)+'단계</div>':"";
const tuneBase=m=>[...carFeel0(m<0?{kind:"sedan",gm:m}:{kind:"super",model:m}).slice(0,3),m<0?1300:CAR_FEEL[m][3]||1300,m<0?(m===-2?750:1250):SUPER_MODELS[m].tough||1550];
const TUNE_R={},TUNE_RR={};
/* 1.5~3배 비싼 차들의 가운데 성능. 그런 차가 없으면(가장 비싼 차들) 조금만 오른다 */
function tuneRef(m,f){const p=garagePrice(m),l=[-1,...SUPER_MODELS.keys()].filter(i=>i!==RUDOLPH&&garagePrice(i)>=p*1.5&&garagePrice(i)<=p*3).map(f);
 return l.length<2?null:l[0].map((_,k)=>{const s=l.map(a=>a[k]).sort((a,b)=>a-b);return s[s.length>>1];});}
function tuneRoom(m){if(TUNE_R[m])return TUNE_R[m];const b=tuneBase(m),r=tuneRef(m,tuneBase);return TUNE_R[m]=TUNE.map((t,k)=>clamp(r?r[k]/b[k]-1:0,TUNE_MIN,t[2]));}
function tuneFeel(c,b){const k=c.tn.join();if(c._tk!==k){const g=tuneRoom(c.gm);c._tk=k;c._tf=b.map((v,i)=>i<4?v*(1+g[i]*c.tn[i]/5):v);if(b.length<4&&c.tn[3])c._tf[3]=1300*(1+g[3]*c.tn[3]/5);}return c._tf;}
function tuneRace(c){const b=raceStat0(c),m=c.gm;if(!TUNE_RR[m]){const r=tuneRef(m,i=>RACE_STAT[i]||RACE_STAT[-1]);TUNE_RR[m]=[.03,.08,.06].map((q,k)=>clamp(r?r[k]/b[k]-1:0,q/6,q));}
 const g=TUNE_RR[m],n=c.tn;return[b[0]*(1+g[0]*n[0]/5),b[1]*(1+g[1]*n[1]/5),b[2]*(1+g[2]*(n[2]*.7+n[3]*.3)/5)];}
function carTune(c,tn){const r=c.hp/(c.maxhp||1);if(!c.mh0)c.mh0=c.maxhp;c.tn=tuneOk(tn);c._tk=null;c.maxhp=Math.round(c.mh0*(1+(c.tn?tuneRoom(c.gm)[4]*c.tn[4]/5:0)));c.hp=r*c.maxhp;return c;}
const tuneFee=(m,lv)=>Math.max(300000*(lv+1),Math.round(garagePrice(m)*TUNE_FEE[lv]/100000)*100000);
/* 실제 숫자로 보여 준다 */
function tuneVal(m,k,g){const M=m<0?null:SUPER_MODELS[m];
 if(k===4)return crashLife(tuneBase(m)[4]*(1+g))+"번";if(!M||!M.km||!M.hp)return"+"+(g*100).toFixed(1)+"%";
 return k===0?Math.round(M.km*(1+g))+"km/h":k===1?(M.z/(1+g)).toFixed(2)+"초":k===2?(M.gf*(1+g)).toFixed(2)+"G":(M.br/(1+g)).toFixed(1)+"m";}
const ccFee=c=>c.dead?400000:hurtStage(c)*50000,TOW_FEE=100000;
function ccCars(){const at=inInterior?interiorReturn||player:player,n=ccNear(at);return{b:n&&n[0],l:garage.filter(g=>g.m!==RUDOLPH&&(cars.includes(g.car)||g.car===player.inCar)).map(g=>({c:g.car,g,near:!!n&&(g.car===player.inCar||Math.hypot(g.car.x-n[0].x-n[0].w/2,g.car.y-n[0].y-n[0].h-56)<700)})).sort((a,b)=>b.near-a.near)};}
function openCarCenter(tab){
 const{b,l}=ccCars(),near=l.filter(q=>q.near);
 if(tab&&near.length===1){tab==="paint"?ccPaint(near[0].c):openTune(near[0].c);return;}
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🔧 '+(b?b.name:"카센터")+'</h2><div class="sk">부서진 차는 몇 단계든 새 차처럼 고친다. 멀리 있는 차는 <b>레카차</b>가 끌어다 준다.<br>보유 <b style="color:#e2bd78">'+wonKo(player.money)+'</b></div>'+
  (l.length?'<div class="dgrid">'+l.map(({c,g,near},i)=>{const hs=hurtStage(c),fee=ccFee(c);
   return'<div class="dcell got" style="text-align:center;padding:6px">'+carShopPic(g.m,70,36,c.paint)+'<br><b>'+garageName(g.m)+'</b>'+tuneTag(c)+'<div class="sk">'+(c.dead?"💥 터졌다":c.burning?"🔥 불이 붙었다":hs?"🔨 파손 "+hs+"단계":"✅ 멀쩡하다")+(near?"":" · "+carFar(c).toLocaleString()+"m")+'</div>'+
    (near?(hs||c.dead?'<button class="dBtn gold" data-cfx="'+i+'" style="text-align:center"'+(player.money<fee||c.burning?" disabled":"")+'>🔧 수리 '+wonKo(fee)+'</button>':"")+'<button class="dBtn" data-ctn="'+i+'" style="text-align:center"'+(c.dead||c.burning?" disabled":"")+'>⚙ 튜닝</button><button class="dBtn" data-cpt="'+i+'" style="text-align:center"'+(c.dead||c.burning?" disabled":"")+'>🎨 도색</button>'
     :'<button class="dBtn" data-ctw="'+i+'" style="text-align:center;white-space:nowrap"'+(player.money<TOW_FEE||c.burning?" disabled":"")+'>🛻 가져오기 '+wonKo(TOW_FEE)+'</button>')+'</div>';}).join("")+'</div>':'<div class="sk">아직 내 차가 없다. 브랜드 매장에서 산 차만 맡길 수 있다.</div>'));
 const C=$("uiCard");C.querySelectorAll("[data-carm]").forEach(drawCarPic);$("uiClose").onclick=closePanel;const on=(k,f)=>C.querySelectorAll("[data-"+k+"]").forEach(e=>e.onclick=()=>f(l[+e.dataset[k]].c));
 on("cfx",c=>{if(ccFix(c))openCarCenter();});on("ctn",openTune);on("cpt",ccPaint);
 on("ctw",c=>{if(player.money<TOW_FEE||c.burning)return;player.money-=TOW_FEE;ccPut(c,b);sCoin();toast("🛻 레카차가 <b>내 "+myCarName(c)+"</b>을(를) 카센터 앞에 내려놓았다",3200);updateHUD();saveGame(true);openCarCenter();});}
const ccPaint=c=>openPaint(c,()=>openCarCenter());
function ccFix(c){const fee=ccFee(c),g=garage.find(g=>g.car===c);if(!g||!fee||player.money<fee||c.burning)return false;player.money-=fee;
 if(c.dead){const i=c===player.inCar;cars=cars.filter(q=>q!==c);g.car=garageCar(g.m,c.x,c.y,c.angle,c.paint,c.tn);cars.push(g.car);if(i)player.inCar=null;}
 else{c.hp=c.maxhp;c.dent=0;}
 sCoin();beep(620,.08,"square",.03);toast("🔧 <b>내 "+garageName(g.m)+"</b>을(를) 새 차처럼 고쳤다 (-"+wonKo(fee)+")",3200);updateHUD();saveGame(true);return true;}
function openTune(c){
 const m=c.gm,g=tuneRoom(m),n=c.tn||[0,0,0,0,0],hurt=hurtStage(c)>0;
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>⚙ '+garageName(m)+' 튜닝</h2><div style="text-align:center"><div style="display:inline-block;width:100%;max-width:190px">'+carShopPic(m,70,36,c.paint)+'</div></div><div class="sk" style="text-align:center">보유 <b style="color:#ffe9a8">'+wonKo(player.money)+'</b><br>값은 차값에 따라 다르다. 차마다 한계가 있고, 팔 때 튜닝값은 돌려받지 못한다.</div>'+
  (hurt?'<div class="sk" style="text-align:center;color:#ff9f8a"><b>부서진 차는 먼저 고쳐야 한다</b></div>':"")+
  TUNE.map(([t,s],k)=>{const v=n[k],fee=v<5?tuneFee(m,v):0,now=tuneVal(m,k,g[k]*v/5),nx=v<5?tuneVal(m,k,g[k]*(v+1)/5):"";
   return'<div class="dcell got" style="display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:center;margin:7px 0;padding:9px 11px;text-align:left"><div><b>'+t+'</b> <small style="color:#c9b994">'+s+'</small><div aria-label="'+v+'단계" style="display:flex;gap:4px;margin:6px 0">'+[0,1,2,3,4].map(i=>'<i style="width:24px;height:8px;background:'+(i<v?"#ffcf5c":"#3a3128")+';border:1px solid #6b4a2f"></i>').join("")+'</div><small>'+now+(v<5?' → <b style="color:#8ee6a8">'+nx+'</b>':"")+'</small></div>'+
    '<button class="dBtn gold" data-tu="'+k+'" style="margin:0;min-width:104px;text-align:center;white-space:nowrap"'+(v>=5||hurt||player.money<fee?" disabled":"")+'>'+(v>=5?"최고 단계":wonKo(fee))+'</button></div>';}).join("")+
  '<button class="dBtn" id="tuBk" style="text-align:center">⬅ 뒤로</button>');
 const C=$("uiCard");C.querySelectorAll("[data-carm]").forEach(drawCarPic);$("uiClose").onclick=closePanel;$("tuBk").onclick=()=>openCarCenter();
 C.querySelectorAll("[data-tu]").forEach(e=>e.onclick=()=>{const k=+e.dataset.tu,a=(c.tn||[0,0,0,0,0]).slice(),fee=tuneFee(m,a[k]);if(a[k]>=5||player.money<fee||hurtStage(c)||!garage.some(q=>q.car===c))return;
  player.money-=fee;a[k]++;carTune(c,a);sCoin();beep(400+a[k]*90,.12,"sawtooth",.03);const y=C.scrollTop;updateHUD();saveGame(true);openTune(c);C.scrollTop=y;
  toast("⚙ <b>"+TUNE[k][0]+" "+a[k]+"단계!</b> "+TUNE[k][1]+" "+tuneVal(m,k,g[k]*a[k]/5),2400);});}
function carWash(){const q=ccCars().l.find(q=>q.near&&!q.c.dead);if(!q){toast("🚿 씻을 차가 없다. 내 차를 카센터 앞에 세우자",2600);return;}
 if(!landPay(10000))return;q.c.shineT=timeNow+600;beep(760,.12,"triangle",.04);toast("🚿 <b>내 "+garageName(q.g.m)+"</b>이(가) 반짝반짝해졌다",2800);}
/* --- 레카차: 내 차까지 와서 짐칸에 싣고 가까운 카센터에 내려놓는다 --- */
let towCar=null;
function callTow(c){
 const no=m=>toast("🛻 "+m,3200),g=garage.find(g=>g.car===c),n=ccNear(c);if(!g||!n||isRudolph(c))return;
 if(towCar&&cars.includes(towCar)&&towCar.towT)return no("레카차가 이미 움직이고 있다");
 if(player.jailed||player.dead||ride||race)return no("지금은 부를 수 없다");
 if(wanted>0)return no("경찰에 쫓기는 중에는 레카차가 오지 않는다");
 if(c.burning)return no("불이 붙은 차는 실을 수 없다");
 if(player.money<TOW_FEE)return no("돈이 모자란다 ("+wonKo(TOW_FEE)+")");
 if(c===player.inCar){if(c.speed>24)return no("차를 먼저 멈춰라");exitCar();}
 player.money-=TOW_FEE;sCoin();updateHUD();
 const fast=()=>{ccPut(c,n[0]);carFind=c;toast("🛻 레카차가 <b>내 "+myCarName(c)+"</b>을(를) <b>"+n[0].name+"</b>에 내려놓았다",4200);saveGame(true);};
 if(inInterior||inStation||dist(c,player)>900)return fast();
 const t=makeTrafficCar("truck");workCar(t,"wreck");t.lane=null;placeOnNearestLane(t,c,0);if(!t.lane||Math.hypot(t.x-c.x,t.y-c.y)>1600)return fast();
 cars.push(t);Object.assign(t,{traffic:false,lane:null,driver:true,parked:false,speed:0});t.towT={s:"go",t:0,car:c,to:n[0],p:nearestRoadPoint(c.x,c.y)};towCar=t;
 toast("🛻 <b>레카차가 출발했다!</b> 잠시 기다리자 (-"+wonKo(TOW_FEE)+")",3200);}
function towBed(c){return{x:c.x-Math.cos(c.angle)*c.h*.2,y:c.y-Math.sin(c.angle)*c.h*.2};}
function towFree(c){c.towT=c.tow=null;Object.assign(c,{driver:c!==player.inCar,traffic:false,lane:null,base:108,braking:false});if(towCar===c)towCar=null;}
function towEnd(c){const q=c.towT,v=q.car;if(garage.some(g=>g.car===v)&&v!==player.inCar){ccPut(v,q.to);if(!v.dead)carFind=v;toast("🛻 <b>"+q.to.name+"</b>에 내 "+myCarName(v)+"을(를) 내려놓았다. 화살표를 따라가자",4600);saveGame(true);}towFree(c);}
function towTick(c,dt){
 const q=c.towT,v=q.car;q.t+=dt;
 if(!garage.some(g=>g.car===v)){towFree(c);return;}
 if(q.s==="go"){
  if(v===player.inCar&&v.speed>60||v.burning){player.money+=TOW_FEE;updateHUD();toast("🛻 차가 움직여서 레카차가 돌아갔다. 돈은 돌려받았다",3200);towFree(c);return;}
  const d=driveOnRoad(c,dt,q.p.x,q.p.y,210,150);
  if(d<76||q.t>18){if(v===player.inCar)exitCar();if(d>200){c.x=q.p.x;c.y=q.p.y;}c.speed=0;cars=cars.filter(o=>o!==v);c.tow=v;q.s="hook";q.t=0;q.x=v.x;q.y=v.y;q.a=v.angle;floater(c.x,c.y-80,"🛻 레카차 도착!","#ffe9a8");}
 }else if(q.s==="hook"){
  c.speed=0;c.braking=true;const k=clamp(q.t/2.4,0,1),e=k*k*(3-2*k),b=towBed(c);v.x=q.x+(b.x-q.x)*e;v.y=q.y+(b.y-q.y)*e;v.angle=angLerp(q.a,c.angle,e);
  if(Math.random()<dt*7)beepAt(c,rand(180,240),.05,"square",.02);if(q.t>2.8){q.s="leave";q.t=0;q.p=nearestRoadPoint(ccDoor(q.to).x,ccDoor(q.to).y);c.braking=false;}
 }else{
  const d=driveOnRoad(c,dt,q.p.x,q.p.y,230,150),b=towBed(c);v.x=b.x;v.y=b.y;v.angle=c.angle;
  if(d<90||q.t>7||q.t>1.5&&!inView(c.x,c.y,240)){towEnd(c);return;}}
 c.x=clamp(c.x,-320,W+320);c.y=clamp(c.y,-320,H+320);}
function drawTowed(c){const v=c.tow,q=c.towT;if(!q)return;const on=q.s==="leave",k=on?.84:1-.16*clamp(q.t/2.4,0,1);
 if(!on){ctx.strokeStyle="#2b2d33";ctx.lineWidth=3;ctx.beginPath();const a=towBed(c);ctx.moveTo(a.x+Math.cos(c.angle)*24,a.y+Math.sin(c.angle)*24);ctx.lineTo(v.x,v.y);ctx.stroke();}
 ctx.save();ctx.translate(v.x,v.y);ctx.scale(k,k);ctx.translate(-v.x,-v.y);drawCar(v);ctx.restore();}
