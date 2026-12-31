/* ===== 집에도 불이 난다 =====
   집은 BUILDINGS에 없어서 불이 붙지 않았다. 집마다 건물과 같은 칸을 하나씩 두고 화재만 함께 계산한다.
   불타는 동안에는 집에 못 들어간다. 불이 꺼지면 바로 들어갈 수 있다 */
const homeFB=(()=>{let L=null;return()=>{if(!L)L=PROPERTIES.filter(h=>!h.vl).map(h=>{const g=h.id==="home8",B=g?{x:h.x-GOLD_W*.4,y:h.y+98-GOLD_H,w:GOLD_W*.8,h:GOLD_H-98}:homeBox(h)||{x:h.x-60,y:h.y-90,w:120,h:100};return initBuildingState({name:h.name,home:h.id,x:B.x,y:B.y,w:B.w,h:B.h});});return L;};})();
const fireB=()=>BUILDINGS.concat(homeFB()),homeFire=id=>{const b=id==="villa"?vlB():homeFB().find(b=>b.home===id);return b&&b.fire>0?b:null;};
function homeShut(id){const b=homeFire(id);if(!b)return false;toast("🔥 <b>"+b.name+"</b>이(가) 불타고 있다! 들어갈 수 없다<br>불을 끄거나 꺼질 때까지 기다려야 한다",4200);beep(150,.25,"sawtooth",.05);return true;}
/* ===== 불 끄기 =====
   끄지 않으면 10초에 2%씩 커진다 · 30% 전: 작은 불 · 30%: 잘 안 꺼진다 · 50%: 대형 화재 · 70%: 소방차가 와야 꺼진다 · 100%: 다 탄다(내 집이면 전 재산의 5%를 잃는다)
   물은 여섯 번 뿌리면 다시 채운다. 불길은 자리를 옮겨 다니고 30%부터는 치솟는다 */
const FW_MAX=6,FW_FILL=4,FW_GAP=.55;
const fireLv=b=>b.fire<30?0:b.fire<50?1:b.fire<70?2:3,FIRE_NM=["작은 불","번지는 불","대형 화재","초대형 화재"],FIRE_POW=[2.6,1.3,.6,0],FIRE_GROW=.2,FIRE_HOT=[0,82,100,115];
let fireW={n:FW_MAX,re:0,cd:0,id:0};
const fireSpot=b=>({x:b.x+b.w*(b._hs===undefined?.5:b._hs),y:b.y+b.h+18}),fireNear=b=>(FIRE_HOT[fireLv(b)]||90)+32;
function fireTick(dt){if(citizens.some(c=>c._ffOut))citizens=citizens.filter(c=>!c._ffOut);fireW.cd-=dt;if(fireW.n<FW_MAX){if(fireW.n>0)fireW.id+=dt;if(!fireW.n||fireW.id>2.5){fireW.re+=dt;if(fireW.re>=FW_FILL){fireW.n=FW_MAX;fireW.re=fireW.id=0;beep(740,.12,"sine",.04);}}}}
function fireSpotTick(b,dt){const lv=fireLv(b),mine=b.home?ownedHomes.has(b.home):vlIs(b.name)&&vlMine();
 if(lv>(b._lv||0)&&b.hp>0){if(mine||Math.hypot(b.x+b.w/2-player.x,b.y+b.h-player.y)<900)toast("🔥 <b>"+b.name+" 화재 "+Math.round(b.fire)+"%</b><br>"+["","불이 번져서 잘 꺼지지 않는다","<b>대형 화재</b>가 됐다! 물을 계속 뿌려야 한다","<b>이제 소방차가 와야 끌 수 있다!</b>"][lv],4200);if(lv===2)news("속보: "+b.name+" 화재가 대형 화재로 번졌습니다.");}b._lv=lv;
 if((b._ht=(b._ht||0)-dt)<=0){b._ht=rand(4.5,6.5);const o=b._hs===undefined?.5:b._hs,g=Math.min(.42,170/b.w);let n=o;for(let i=0;i<9&&Math.abs(n-o)<g;i++)n=rand(.12,.88);b._hs=n;}
 fireReport(b,lv,dt);
 if(!lv){b._fw=0;b._fl=undefined;return;}
 const P=fireSpot(b),hot=FIRE_HOT[lv];
 if(b._fl===undefined)b._fl=rand(3,5);if((b._fl-=dt)<=0){b._fl=rand(5,8);b._fw=0;
  if(inView(P.x,P.y,80)){for(let i=0;i<34;i++){const a=rand(0,Math.PI*2);particles.push({x:P.x+Math.cos(a)*rand(0,60),y:P.y+Math.sin(a)*rand(0,26),vx:Math.cos(a)*rand(20,120),vy:rand(-220,-90),t:0,life:rand(.4,.9),col:pick(["#ff7b3c","#ffb347","#ff4d2e","#ffe08a"]),size:rand(7,13)});}beepAt({x:P.x,y:P.y},120,.3,"sawtooth",.05);}
  if(!player.inCar&&!player.dead&&Math.hypot(player.x-P.x,(player.y-P.y)*1.25)<hot){const v=Math.min(player.hp-1,player.maxhp*(.04+.04*lv));if(v>0){player.hp-=v;player.hurtT=.3;const a=Math.atan2(player.y-P.y,player.x-P.x);player.x+=Math.cos(a)*34;player.y+=Math.sin(a)*34;collide(player,15);floater(player.x,player.y-92,"앗 뜨거! -"+Math.round(v),"#ff8a5c");shake=Math.max(shake||0,4);updateHUD();}}}
 else b._fw=b._fl<1.1?1:0;}
/* 다 탔다: 내 집이면 전 재산(돈·예금·주식·집·차, 빚은 뺀다)의 5%를 잃는다 */
const myWealth=()=>Math.max(0,player.money+bank.dep-bank.loan+reservedBuyCash()+stockValue()+PROPERTIES.filter(h=>ownedHomes.has(h.id)).reduce((a,h)=>a+homeSell(h),0)+garage.reduce((a,g)=>a+(g&&g.car?garageSell(g):0),0));
function burnDown(b){if(b._ash)return;b._ash=1;b.hp=0;if(b.fire<99){if(dist({x:b.x+b.w/2,y:b.y+b.h},player)<1200)toast("💥 <b>"+b.name+"</b>이(가) 공격을 받아 크게 부서졌다",3800);return;}news("속보: "+b.name+"이(가) 화재로 모두 탔습니다.");const id=b.home||(vlIs(b.name)?"villa":"");if(!id||!ownedHomes.has(id)){if(dist({x:b.x+b.w/2,y:b.y+b.h},player)<1200)toast("🔥 <b>"+b.name+"</b>이(가) 모두 타 버렸다",3800);return;}
 let v=Math.round(myWealth()*.05),r=v;const a=Math.min(Math.max(0,player.money),r);player.money-=a;r-=a;const q=Math.min(bank.dep,r);bank.dep-=q;r-=q;v-=r;shake=Math.max(shake||0,8);beep(90,.6,"sawtooth",.06);
 toast("🔥 <b>내 집 "+b.name+"이(가) 모두 타 버렸다!</b><br>재산 피해 <b>-"+wonKo(v)+"</b> "+(r>0?"(가진 돈과 예금을 모두 잃었다)":"(전 재산의 5%)"),7000);updateHUD();saveGame(true);}
/* ===== 신고와 출동 =====
   누군가 불을 보고 119에 신고해야 소방차가 온다. 둘레에 사람이 없으면 늦게 신고된다
   소방차는 50% 전 한 대, 50%부터 두 대, 70%부터 세 대. 한 대에 소방관 세 명이 탄다. 쓰러진 만큼 불이 안 꺼진다 */
const FT_N=[1,1,2,3],FF_ONE=.35,fireTrucks=b=>cars.filter(c=>c.kind==="fire"&&!c.dead&&c.fireTarget===b&&(c.fireState==="go"||c.fireState==="spray"));
function fireReport(b,lv,dt){
 if(!b._rep){if(b._rT===undefined)b._rT=rand(60,110);if(b._cry||b._hT||b._gTold)b._rT=Math.min(b._rT,b._rS||(b._rS=rand(14,24)));if(lv>1)b._rT=Math.min(b._rT,5);if((b._rT-=dt)>0)return;
  b._rep=1;b._cT=0;ffLoad();const c=citizens.filter(c=>!c.dead&&c.act&&c.act.type==="fire"&&c.act.b===b)[0],id=b.home||(vlIs(b.name)?"villa":"");if(c)floater(c.x,c.y-98,"📞 119죠? 여기 불났어요!","#ffe9a8");
  if(ownedHomes.has(id)||Math.hypot(b.x+b.w/2-player.x,b.y+b.h-player.y)<1100)toast("📞 "+(c?"시민이":homeGuards(id).length||b._hM?"용병이":"누군가")+" <b>119에 신고했다</b><br>"+b.name+"(으)로 소방차 <b>"+FT_N[lv]+"대</b>가 출동한다",4200);news("속보: "+b.name+" 화재 신고가 들어와 소방대가 출동했습니다.");}
 if((b._cT=(b._cT||0)-dt)>0)return;b._cT=2.5;const n=fireTrucks(b).length;if(n>=FT_N[lv])return;
 if(b._tN&&FT_N[lv]>b._tN&&Math.hypot(b.x+b.w/2-player.x,b.y+b.h-player.y)<1300)toast("🚒 불이 커져서 <b>소방차가 더 온다</b> (모두 "+FT_N[lv]+"대)",3200);b._tN=Math.max(b._tN||0,FT_N[lv]);dispatchFireTruck(b);}
/* 여러 대가 겹치지 않게 나눠 선다 */
function truckStop(b,c){if(c._fsB===b&&c._fs)return c._fs;const U=fireTrucks(b).filter(o=>o!==c&&o._fsB===b&&o._fs).map(o=>o._fs),ok=p=>p&&U.every(u=>Math.hypot(u.x-p.x,u.y-p.y)>165),cx=b.x+b.w/2,y=b.y+b.h+30;let best=nearestRoadPoint(cx,y);if(!ok(best))for(const[a,q]of[[230,0],[-230,0],[0,230],[0,-230],[420,0],[-420,0],[0,420],[0,-420]]){const p=nearestRoadPoint(best.x+a,best.y+q);if(ok(p)){best=p;break;}}c._fsB=b;return c._fs=best;}
const ffLive=b=>(b._ff||[]).filter(c=>!c.dead).length,FF_AT=[[-78,84],[78,84],[-120,104],[120,104],[-160,126],[160,126],[-40,132],[40,132],[-200,110],[-114,26],[114,26],[-152,54],[152,54],[-198,36],[198,36],[-190,72],[190,72],[-236,54]],ffLow=k=>k>4&&k<10,ffSlot=(b,k)=>{const o=ffLow(k)?9:0,U=(b._ff||[]).filter(c=>!c.dead).map(c=>c._ffA);for(let i=0;i<9;i++)if(!U.includes(o+i))return o+i;return o;} /* 앞 아홉 자리: 노즐을 위로 겨누는 사람(불 아래쪽 비스듬히), 뒤 아홉 자리: 옆으로 겨누는 사람(불 옆) */;
function ffDrop(b,t){const bk=t.y<b.y+b.h-10,sx=t.x<b.x+b.w/2?-1:1,X=bk?(sx<0?b.x-24:b.x+b.w+24):t.x,Y=bk?b.y+b.h+46:t.y+26,k=Math.max(0,fireTrucks(b).indexOf(t))%3;
 if(b._ffQ===undefined)b._ffQ=irand(0,8);ffLoad();t._ffB=b;t._ff=[0,1,2].map(i=>{const c=makeCitizen();Object.assign(c,{x:X+(i-1)*30,y:Y+(bk?i*18:0),fk:"n-ff"+(1+(b._ffQ+(k*3+i)*4)%9),_ffB:b,_ffI:k*3+i,_ffC:t,speed:92,acc:null,act:null,hp:CIT_HP*1.6});c._fs=c.sprite;collide(c,13);citizens.push(c);return c;});t._ffN=3;b._ff=(b._ff||[]).filter(c=>!c.dead);
 if(fireLv(b)>1&&!b._ffBs){ /* 큰불에는 소방대장 소방구가 직접 온다. 세 사람 몫으로 물을 뿌리고 잘 안 쓰러진다 */ b._ffBs=1;const c=t._ff[0];Object.assign(c,{fk:"n-ff10",_ffBs:1,_ffH:rand(2,4),hp:CIT_HP*6,maxhp:CIT_HP*6,speed:104});
  if(Math.hypot(t.x-player.x,t.y-player.y)<1500){toast("👨‍🚒 소방대장 <b>소방구</b>가 직접 왔다!<br>불이 더 빨리 꺼진다",4200);floater(c.x,c.y-100,"소방대장 소방구다! 다들 물러서요!","#ffb347");}news("속보: 소방대장 소방구가 "+b.name+" 화재 현장에 직접 나섰습니다.");}
 t._ff.forEach(c=>{c._ffA=ffSlot(b,+c.fk.slice(4));b._ff.push(c);});}
const FB_SAY=["물 더 세게! 물러서지 마!","왼쪽 불길부터 잡아!","다 같이 한 번 더!"];
/* 소방대는 자리를 잡으면 서서 물줄기만 돌려 불길을 쫓는다. 불길이 멀리 옮겨 갔을 때만 자리를 옮긴다 */
function ffBase(b){const P=fireSpot(b);if(b._ffPt!==timeNow){const d=b._ffPt?Math.min(.1,timeNow-b._ffPt):0;b._ffPt=timeNow;if(!b._ffP||!b._ffGo||Math.abs(P.x-b._ffP.x)>210&&timeNow-b._ffP.t>10||Math.abs(P.y-b._ffP.y)>60){b._ffP={x:P.x,y:P.y,t:timeNow};if(b._ffAx===undefined||!b._ffGo)b._ffAx=P.x;}b._ffAx+=clamp(P.x-b._ffAx,-130*d,130*d);}return b._ffP;}
function ffMove(c,dt){const b=c._ffB,on=b.fire>0,t=c._ffC,P=ffBase(b),tx=on?P.x+FF_AT[c._ffA][0]:t.x+(c._ffI%3-1)*34,ty=on?P.y+FF_AT[c._ffA][1]:t.y+26,D=Math.hypot(tx-c.x,ty-c.y);c.act=c.chatWith=null;c.panic=0;c.path=null;c._ffT=(c._ffT||0)+(on?0:dt);
 if(!on&&(D<50||c._ffT>9||c._ffT>3&&!inView(c.x,c.y,60))){c._ffOut=1;c.vx=c.vy=0;return;}
 if(on&&(D<26||c._ffS&&D<44)){c._ffS=1;c.vx=c.vy=0;c.face=Math.atan2(P.y-40-c.y,b._ffAx-c.x);if(!c._ffT0)c._ffT0=timeNow;if(c._ffBs&&(c._ffH-=dt)<=0){c._ffH=rand(8,14);floater(c.x,c.y-100,pick(FB_SAY),"#ffb347");}if(b._ffGo&&timeNow-c._ffT0>.45&&inView(c.x,c.y,80)&&Math.random()<dt*9)particles.push({x:c._ffPx+rand(-14,14),y:P.y-34+rand(-10,10),vx:rand(-60,60),vy:rand(-110,-30),t:0,life:rand(.3,.6),col:pick(["#bfe0ff","#ffffff","#dfe6ee"]),size:rand(3,6)});return;}
 c._ffS=0;c._ffT0=0;steer(c,tx,ty,c.speed,dt);c.x+=c.vx*dt;c.y+=c.vy*dt;c.walk+=dt*Math.hypot(c.vx,c.vy)*WALK_RATE;collide(c,13);
 if((c._ffW=(c._ffW||0)+dt)>1){c._ffW=0;if(c._ffX!==undefined&&Math.hypot(c.x-c._ffX,c.y-c._ffY)<14){c._ffK=(c._ffK||0)+1;if(c._ffK>1){c.x=tx;c.y=ty;collide(c,13);c._ffK=0;}}c._ffX=c.x;c._ffY=c.y;}}
function ffSpray(b,t,dt){ /* 소방차 한 대가 서 있는 동안 */ if(!t._ff||t._ffB!==b)ffDrop(b,t);const n=t._ff.filter(c=>!c.dead).length;b._ffGo=1;
 const bs=t._ff.find(c=>c._ffBs);if(bs&&bs.dead&&!bs._ffDn){bs._ffDn=1;t._ffN=n;toast("👨‍🚒 <b>소방대장 소방구가 쓰러졌다!</b><br>불이 훨씬 천천히 꺼진다",4600);news("속보: "+b.name+" 화재 현장에서 소방대장 소방구가 쓰러졌습니다.");}
 if(n<t._ffN){t._ffN=n;const a=ffLive(b);if(Math.hypot(t.x-player.x,t.y-player.y)<1500)toast("🚒 <b>소방관이 쓰러졌다!</b><br>"+(a?"남은 소방관 "+a+"명. 불이 더 천천히 꺼진다":"불을 끌 사람이 없다. 불이 다시 커진다!"),4200);news("속보: "+b.name+" 화재 현장에서 소방관이 쓰러졌습니다.");if(!n)t._ffR=35;}
 if(!n&&(t._ffR=(t._ffR||0)-dt)<=0){ffDrop(b,t);toast("🚒 다른 소방관들이 도착했다",2600);}
 return(n+(bs&&!bs.dead?2:0))*FF_ONE;}
function fireTruckAt(t,b){ /* 멀면 가까운 소방서에서 출발한 것으로 친다 */ t._goT=0;if(Math.hypot(t.x-b.x,t.y-b.y)<2300)return;for(let i=0;i<24;i++){const a=rand(0,6.28),R=rand(1300,1900),p=nearestRoadPoint(clamp(b.x+Math.cos(a)*R,200,W-200),clamp(b.y+Math.sin(a)*R,200,H-200));if(p&&!inView(p.x,p.y,160)&&Math.hypot(p.x-b.x,p.y-b.y)<2200){t.x=p.x;t.y=p.y;t.speed=60;return;}}}
function flame(x,y,w,h,i){ /* 아래는 넓고 위로 갈수록 흔들리며 가늘어지는 불꽃 */
 const n=Math.max(5,Math.min(12,h/6|0)),e=h/n;for(let L=0;L<3;L++){const H=h*[1,.72,.42][L],W=w*[1,.66,.36][L];ctx.fillStyle=["#e8401f","#ff8a2e","#ffe08a"][L];ctx.beginPath();for(let k=0;k<n;k++){const q=k*e;if(q>=H)break;const u=q/H,ww=W*(u<.25?.8+u*.8:1-Math.pow((u-.25)/.75,1.3)*.92),sx=Math.sin(timeNow*8+i*1.7+u*4)*u*w*.22;ctx.rect(x-ww/2+sx,y-q-e-.4,ww,e+.8);}ctx.fill();}}
function fireMark(b){const P=fireSpot(b);if(Math.hypot(player.x-P.x,player.y-P.y)>620)return;const k=.5+.5*Math.sin(timeNow*7);
 if(b._fw){ctx.globalAlpha=.25+.25*k;pxEllipse(ctx,P.x,P.y,FIRE_HOT[fireLv(b)],FIRE_HOT[fireLv(b)]*.8,"#ff3b2e",4);ctx.globalAlpha=1;}
 for(let i=0;i<4;i++){const H=(.6+fireLv(b)*.25)*(34+14*Math.sin(timeNow*9+i*2))*(b._fw?1.5:1);flame(P.x-27+i*18,P.y+(i%2)*4,24,H*1.15,i);}
 labelQueue.push(()=>{const t=b._fw?"⚠ 불길이 치솟는다! 물러나!":fireLv(b)>2?b._ffGo&&ffLive(b)?"🚒 소방관이 끄는 중":"🚒 소방차가 와야 꺼진다":"🎯 여기에 물 뿌리기";ctx.font="bold 13px Galmuri11,sans-serif";ctx.textAlign="center";const w=ctx.measureText(t).width+14,y=P.y+30;px(ctx,P.x-w/2,y,w,20,b._fw?"rgba(150,20,14,.92)":"rgba(20,24,32,.88)");ctx.fillStyle=b._fw?"#fff":"#bfe0ff";ctx.fillText(t,P.x,y+15);
  if(fireW.n<FW_MAX){const W=66,y2=player.y+16;px(ctx,player.x-W/2-2,y2-2,W+4,10,"rgba(10,14,30,.85)");px(ctx,player.x-W/2,y2,W*(fireW.n?fireW.n/FW_MAX:fireW.re/FW_FILL),6,fireW.n?"#7dd3fc":"#8a93a8");}});}
function homeFlames(b){ /* 집 그림 위로 창문마다 불길이 새어 나온다 */
 for(let r=0;r<3;r++)for(let i=0;i<4;i++){if(hash2(i+r*4,b.x)*70>b.fire+14)continue;const x=b.x+b.w*(.17+i*.2+hash2(r,i)*.06),y=b.y+b.h*(.36+r*.24),H=(16+b.fire*.4)*(.8+hash2(i+r*5,3)*.4+Math.sin(timeNow*7+i*2+r)*.12);flame(x,y,14+b.fire*.12,H,i+r*4);}}
/* 내가 건물 안이나 지하철역에 있는 동안에도 불은 커진다. 소방차가 움직일 수 없으니 69%에서 멈춘다 */
function fireAway(dt){for(const b of fireB()){if(!(b.fire>0)||b._luc>0||!(b.hp>0))continue;hgdFire(b,dt);if(!(b.fire>0))continue;if(b.fire<69)b.fire=Math.min(69,b.fire+dt*FIRE_GROW);b.hp=Math.min(b.hp,b.maxhp*(1-b.fire/104));const lv=fireLv(b),id=b.home||(vlIs(b.name)?"villa":"");if(lv>(b._lv||0)&&ownedHomes.has(id))toast("🔥 <b>내 집 "+b.name+" 화재 "+Math.round(b.fire)+"%</b><br>불이 계속 커지고 있다!",4600);b._lv=Math.max(lv,b._lv||0);}}

/* 소방관 아홉 사람(8번은 50대, 9번은 60대라 키가 작다): 달려갈 때는 노즐을 들고, 자리를 잡으면 두 손으로 물을 뿌린다. 물줄기는 노즐에서 불길까지 휘어 간다
   그림 순서: 왼쪽 보기, 오른쪽 보기, 준비, 뿌리기 세 장(여자는 네 장). nz=노즐 끝 [발 가운데에서 옆, 바닥에서 위] */
const FF_NZ=[[0,[-52,136],[-50,135],[-47,138]],[0,[-62,165],[-56,152],[-52,154]],[[58,152],[40,139],[39,140],[36,139]],[0,[31,153],[25,156],[31,150],[30,154]],[0,[71,88],[66,87]],[0,[68,89],[64,87]],[0,[69,87],[65,87]],[0,[71,88],[65,88]],[0,[69,88],[64,88]],[0,[-86,225],[-87,226],[-85,222]]],ffLoad=()=>{for(let i=1;i<11;i++){const n="n-ff"+i,F=FOLK8[n];if(!F.im)folkLoad(F,n);}};
[1,2,3,4,5,6,7,8,9,10].forEach(i=>{FOLK8["n-ff"+i]={im:null,w:300,h:300,v:2,tall:[268,264,264,270,262,262,268,279,292,262][i-1],base:9,n:1,a8:0,rows:FK_ROWS,at:FK_ROWS.map((d,r)=>[[r>4?300:0,0,300,300,0,0]]),ff:FF_NZ[i-1]};FW_NONE.push("n-ff"+i);});
const FF_AN=[.8,.84,.64,.6,.1,.1,.1,.1,.1,.98]; /* 노즐이 향한 각도 */
/* 물줄기: 노즐 방향으로 뻗어 나가 끝으로 갈수록 퍼지고, 물결이 흐르며, 닿는 곳에서 튄다 */
function ffWater(ax,ay,dir,an,tx,ty,grow,sd){const c=ctx,L=Math.hypot(tx-ax,ty-ay);if(L<6)return;const ad=Math.atan2(ay-ty,Math.max(1,(tx-ax)*dir)),A=clamp(an,ad-.12,ad+.42),cx=ax+dir*Math.cos(A)*L*.5,cy=ay-Math.sin(A)*L*.5,T=timeNow,
  at=u=>{const v=1-u;return[ax*v*v+2*cx*u*v+tx*u*u,ay*v*v+2*cy*u*v+ty*u*u];},nm=u=>{const dx=2*(1-u)*(cx-ax)+2*u*(tx-cx),dy=2*(1-u)*(cy-ay)+2*u*(ty-cy),d=Math.hypot(dx,dy)||1;return[-dy/d,dx/d];},W=u=>1.8+Math.min(13,L*.1)*Math.pow(u,1.15),
  pt=(u,o)=>{const p=at(u),n=nm(u),w=W(u)*o;return[p[0]+n[0]*w,p[1]+n[1]*w];},
  body=(o,col)=>{c.beginPath();const N=12;for(let i=0;i<=N;i++){const u=i/N*grow,q=pt(u,o*(1+Math.sin(T*19-u*13+sd)*.13*u));i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);}for(let i=N;i>=0;i--){const u=i/N*grow,q=pt(u,-o*(1+Math.sin(T*17-u*15+sd*2)*.13*u));c.lineTo(q[0],q[1]);}c.closePath();c.fillStyle=col;c.fill();};
 c.save();c.lineCap="round";c.lineJoin="round";body(1,"rgba(70,168,240,.6)");body(.72,"rgba(150,218,255,.72)");body(.34,"rgba(244,252,255,.88)");
 for(let i=0;i<13;i++){const o=-.95+i*.158,u0=((T*(2.1+i%3*.35)+i*.377+sd*.21)%1.25)-.2,u1=Math.min(grow,u0+.2+i%4*.04),a=Math.max(0,u0);if(u1<=a)continue;c.strokeStyle=i%3===0?"rgba(255,255,255,.95)":i%3===1?"rgba(174,226,255,.9)":"rgba(58,146,222,.75)";c.lineWidth=i%3===0?1.7:1.3;c.beginPath();for(let j=0;j<=4;j++){const q=pt(a+(u1-a)*j/4,o);j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);}c.stroke();}
 for(let i=0;i<7;i++){const p=(T*1.5+i*.143+sd*.3)%1,u=(.35+p*.65)*grow,q=pt(u,(i%2?1:-1)*(1.12+p*.35));c.globalAlpha=.85*(1-p*.6);c.fillStyle=i%3?"#d8f1ff":"#fff";c.beginPath();c.arc(q[0],q[1]+p*p*7,1+i%3*.45,0,7);c.fill();}
 if(grow>=1){const r0=W(1); /* 닿는 곳 */ for(let i=0;i<5;i++){const p=(T*2.2+i*.2+sd*.17)%1,a=i*1.26+sd;c.globalAlpha=.42*(1-p);c.fillStyle="#eaf7ff";c.beginPath();c.arc(tx+Math.cos(a)*r0*.7*p+dir*2,ty+Math.sin(a)*r0*.5*p-p*4,r0*(.35+p*.5),0,7);c.fill();}
  for(let i=0;i<8;i++){const p=(T*2.6+i*.125+sd*.4)%1,a=-Math.PI/2+(-1.25+i*.36),R=r0*.5+p*20;c.globalAlpha=.9*(1-p);c.fillStyle=i%2?"#bfe6ff":"#fff";c.beginPath();c.arc(tx+Math.cos(a)*R,ty+Math.sin(a)*R*.8+p*p*18,1.7-p*.7,0,7);c.fill();}}
 c.restore();}
function ffDraw(e,x,y,fn){const F=FOLK8[e.sprite],b=e._ffB;if(!F||!F.ff||!F.ok||!b||!e._ffS||!(b.fire>0)||e.dead){fn();return;}
 const q=timeNow-(e._ffT0||timeNow),on=b._ffGo&&q>.4,Z=F.ff,n=Z.length-1,P={x:b._ffAx===undefined?fireSpot(b).x:b._ffAx,y:fireSpot(b).y},nat=e.sprite<"n-ff3"?-1:1,dx=P.x-x,dir=Math.abs(dx)<26?nat:dx<0?-1:1,f=on?1+Math.floor((timeNow*7+e._ffI*1.7)%n):0,s=(HUMAN_H+4)/F.tall,kick=on&&Math.sin(timeNow*23+e._ffI)>.55?-dir*1.5:0,X=snapB(x)+kick,Y=snapB(y);
 if(on){const z=Z[f],k=+e.sprite.slice(4),ax=X+dir*Math.abs(z[0])*s,ay=Y+2-(z[1]-F.base)*s,low=ffLow(k),sd=x<P.x?-1:1,tx=P.x+sd*(6+(e._ffI*7)%22),ty=low?clamp(ay-8,P.y-30,P.y+2):P.y-30-(e._ffI%3)*8;e._ffPx=tx;ffWater(ax-dir*2,ay,dir,FF_AN[k-1],tx,ty,clamp((q-.4)/.35,0,1),e._ffI);}
 pxEllipse(ctx,X+3,Y+2,28,8,"rgba(16,20,14,.32)",3);ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.translate(X,Y+2+F.base*s);if(dir!==nat)ctx.scale(-1,1);ctx.drawImage(F.im,(2+f)*300,0,300,300,-150*s,-300*s,300*s,300*s);ctx.restore();}
