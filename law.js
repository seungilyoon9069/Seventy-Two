/* ===== 새 사람 그림: 예전 이름(sprite)은 그대로 두고 겉모습만 바꾼다. 그림이 덜 내려왔으면 예전 모습으로 보인다 ===== */
const FK_ROWS=["front","frontL","left","backL","back","backR","right","frontR"];
["bankboss","bankm","bankw","cafe","cook","detect","doctor","farmer","fire","grandpa","granny","guard","jog","market","mech","mom","nurse","office-f","parcel","polf","polm","polm2","polm3","polv","polv2","polv3","rider-f","soldier","station","store","swat2","taxi","drunk","robber","robber2"].forEach(n=>{
 FOLK8["n-"+n]={im:null,w:112,h:200,tall:182,base:6,n:1,a8:0,rows:FK_ROWS,at:FK_ROWS.map((_,i)=>[[0,i*200,112,200,0,0]])};FW_NONE.push("n-"+n);});
FOLK8["n-drunk2"]={im:null,w:210,h:200,tall:182,base:6,n:2,sway:1,rows:FK_ROWS,at:FK_ROWS.map((_,i)=>[[0,i*200,210,200,0,0],[210,i*200,210,200,0,0]])};
/* [이름, 예전 그림 번호, 얼마나 자주] */
const CIT_FK=[["office-f",5,5],["mom",3,3],["jog",0,3],["cafe",7,2],["granny",2,3],["grandpa",4,3],["market",2,2],["store",6,2],["parcel",1,2],["rider-f",7,2],["taxi",1,2],["cook",6,1],["nurse",0,1],["doctor",1,1],["bankm",1,2],["bankw",3,2],["bankboss",1,1],["guard",1,1],["station",6,1],["fire",6,1],["mech",1,1],["farmer",4,1]];
const COP_FK=[["polv",0,8],["polv2",0,5],["polv3",0,5],["polm",0,1],["polm2",0,1],["polm3",0,1],["polf",0,1]];
function fkPick(L){let r=Math.random()*L.reduce((a,q)=>a+q[2],0);for(const q of L)if((r-=q[2])<0)return q;return L[0];}
function fkSet(e,k){e.fk="n-"+k;e._fs=e.sprite;return e;}
function fkOf(e){if(!e.fk||e._fs!==e.sprite)return null;let k=e.fk;if(/^n-pol/.test(k)){if(e.soldierSF)return null;if(e.soldier)k="n-soldier";else if(e.swat)k="n-swat2";}
 const F=FOLK8[k];if(!F)return null;if(!F.im)folkLoad(F,k);return F.ok?k:null;}
function fkDraw(e,fn){const k=fkOf(e);if(!k)return false;const s=e.sprite;e.sprite=k;try{fn();}finally{e.sprite=s;}return true;}
/* ===== 사고 친 사람은 누구든 경찰에 잡혀 감옥에 간다 =====
   _brw 몸싸움 중 · _cuf 수갑 차고 끌려가는 중 · jailed 갇힌 사람들. 저장하지 않는다 */
const outlawName="탈옥수 신창운",OUT_PAY=10000000;
let jailed=[],brawlT=70,lawNewsT=0,outlawAt=45,lawSaid=-99;
const lawFar=e=>/^hg-(boss|shadow|ace|sera)$|^ic-boss$/.test(e.npcId||""); /* 이야기에 나오는 우두머리는 잡혀가지 않는다 */
const lawSkip=e=>!e||e.dead||e._cuf||isThrall(e)||isCrew(e)||e.charmedT>0||e._st||e._ms||e._tf||e.vil||e.rival||e.mayor||e.press||e.courtSit||e._mine;
function lawBad(e){ /* 경찰이 잡으러 갈 만한 사람인가 */
 if(lawSkip(e))return 0;if(e._brw)return e._brw.t0<timeNow-3?3:0;if(e.kind!=="city")return 0;
 if(e.sub==="robber")return e.out||crookOpen(e)?2:0;if(e.sub==="drunk")return e.heat>0?2:0;if(e.sub==="killer")return crookOpen(e)?2:0;
 return clash&&(e.sub==="gang"||e.sub==="guard")&&e._cl===clash.id&&clash.t>5&&!lawFar(e)&&e._foe!==player?1:0;}
function lawWhy(e){return e._brw?"싸움":e.out?"탈옥":e.sub==="robber"?"강도":e.sub==="drunk"?"술 취해 난동":e.sub==="killer"?"연쇄 살인":"조직 싸움";}
function lawBust(e,p){if(lawSkip(e))return false;const why=lawWhy(e),o=e._brw&&e._brw.o;
 e._brw=null;e.crime=null;e.crimeRun=0;e.fleeT=0;e.aggro=false;e._foe=null;e.panic=0;e.act=null;e.path=null;e.stunT=0;e.counterTarget=null;e.counterT=0;e.vx=e.vy=0;
 const a=Math.atan2(p.y-player.y,p.x-player.x);e._cuf={p,why,t:0,t0:timeNow,x:clamp(p.x+Math.cos(a)*900,120,W-120),y:clamp(p.y+Math.sin(a)*700,160,H-160)};p._esc=e;p.path=null;p.patrol=null;p.investigate=null;
 floater(p.x,p.y-100,pick(["체포합니다!","손 뒤로!","서까지 갑시다"]),"#bfe0ff");floater(e.x,e.y-92,e.out?"쳇, 또 잡혔네":pick(["아, 놔!","제가 안 그랬어요!","억울합니다…"]),"#ffd9d9");
 if(o&&!o.dead&&o._brw){o._brw.end=timeNow+(Math.random()<.5?2:5);if(Math.random()<.4){o._brw=null;o.panic=5;o.crimeRun=3;o.crimeFrom=p;}}
 return true;}
function lawIn(e){const c=e._cuf||{why:lawWhy(e)};e._cuf=null;e._brw=null;const cit=citizens.includes(e),q={e,cit,why:c.why,sprite:e.sprite,fk:e.fk,_fs:e._fs,name:e.out?outlawName:e.npcId?e.title||"조직원":cit?"시민":plainName(e),until:timeNow+(cit?rand(90,160):rand(150,260))};
 if(e.out){outlawAt=timeNow+rand(80,140);q.until=outlawAt;}
 else if(e.sub==="killer"){const k=e.kno||1;(story.ko||(story.ko={}))[k]=Date.now();killerHp[k]=0;(story.kl||(story.kl={}))[k]=0;}
 else if(e.npcId&&(e.sub==="gang"||e.sub==="guard"))hgOf().ko[e.npcId]=koAt(e);
 if(cit)citizens=citizens.filter(o=>o!==e);else enemies=enemies.filter(o=>o!==e);
 jailed.push(q);if(jailed.length>14){const i=jailed.findIndex(o=>!o.cit&&o.name!==outlawName);if(i>=0)jailed.splice(i,1);}
 if(e.out){news("속보: 탈옥수 신창운이 경찰에 붙잡혀 다시 수감됐습니다.");toast("🚔 <b>"+outlawName+"이 경찰에 잡혔다</b><br>얼마나 버틸까?",3600);}
 else if(lawNewsT<=0){lawNewsT=60;news("속보: "+placeName()+" 인근에서 "+(c.why==="싸움"?"싸움을 벌이던 "+q.name:c.why+" 혐의로 "+q.name)+"이(가) 경찰에 체포돼 수감됐습니다.");}}
/* 수갑 찬 사람과 싸우는 사람의 한 걸음. true면 이 사람은 처리했다 */
function lawTick(e,dt){const c=e._cuf,b=e._brw;if(!c&&!b)return false;if(!c&&(e.charmedT>0||isThrall(e))){e._brw=null;return false;}
 const go=()=>{e.x+=e.vx*dt;e.y+=e.vy*dt;e.walk+=dt*Math.hypot(e.vx,e.vy)*WALK_RATE;collide(e,14);return true;};
 e.hurtT=Math.max(0,(e.hurtT||0)-dt);if(!citizens.includes(e))e.attackT=Math.max(0,(e.attackT||0)-dt);
 if(c){const p=c.p;if(p.dead||p._esc!==e||p.chase||!police.includes(p)){if(p._esc===e)p._esc=null;e._cuf=null;e.crimeRun=4;e.crimeFrom=p;e.panic=4;floater(e.x,e.y-92,"지금이다!","#ffd9d9");return true;}
  if(c.t>1.4){const a=p.face,x=p.x-Math.cos(a)*30,y=p.y-Math.sin(a)*24;if(Math.hypot(x-e.x,y-e.y)>12)steer(e,x,y,96,dt);else{e.vx*=.7;e.vy*=.7;}}else{e.vx*=.6;e.vy*=.6;}
  return go();}
 const o=b.o;if(!o||o.dead||o._cuf||o._brw&&o._brw.o!==e||timeNow>b.end||dist(o,e)>420){e._brw=null;if(o&&o._brw&&o._brw.o===e&&timeNow>b.end)o._brw=null;e.needPath=true;e.wait=1;e.ccd=rand(15,30);if(!e.dead)floater(e.x,e.y-92,pick(["다음에 보자!","내가 참는다","에이, 재수 없어"]),"#fff");return false;}
 if(dist(e,o)>50)steer(e,o.x,o.y,96,dt);else{e.vx*=.75;e.vy*=.75;e.face=Math.atan2(o.y-e.y,o.x-e.x);
  if((b.cd-=dt)<=0){b.cd=rand(.8,1.4);e.attackT=.26;const m=o.maxhp||CIT_HP,dm=Math.min(irand(5,9),Math.floor(o.hp-m*.3));o.hurtT=.3;o.vx+=Math.cos(e.face)*90;o.vy+=Math.sin(e.face)*60;if(dm>0)o.hp-=dm;
   burst(o.x,o.y-34,"#ffe9a8",7,130);if(inView(o.x,o.y,20)&&dist(o,player)<520)sHit();
   if(Math.random()<.4)floater(e.x,e.y-92,pick(["뭘 봐!","네가 먼저 쳤잖아!","이게 진짜!","덤벼!"]),"#ffb3b3");}}
 return go();}
function brawlOn(a,b){const T=timeNow+rand(24,32);[[a,b],[b,a]].forEach(([e,o],i)=>{e._brw={o,t0:timeNow,end:T,cd:.6+i*.5};e.act=null;e.path=null;e.chatWith=null;e.panic=0;e.crime=null;e.crimeRun=0;e.wait=0;});
 floater(a.x,a.y-96,pick(["어깨 치고 그냥 가?","지금 나 봤어?","뭐라고 했어!"]),"#ffb3b3");
 citizens.forEach(c=>{if(!c._brw&&!c._cuf&&!c.dead&&!c.npcId&&dist(c,a)<200)c.face=Math.atan2(a.y-c.y,a.x-c.x);});
 police.filter(q=>!q.dead&&!q.chase&&!q.soldier&&!q._esc&&!isThrall(q)&&dist(q,a)<1500).sort((x,y)=>dist(x,a)-dist(y,a)).slice(0,2).forEach(q=>q._go=a);
 if(!police.some(q=>q._go===a)){for(let i=0;i<14;i++){const r=rand(0,6.28),x=clamp(a.x+Math.cos(r)*rand(560,760),120,W-120),y=clamp(a.y+Math.sin(r)*rand(460,640),160,H-160);
   if(inView(x,y,70)||onRoad(x,y,10)||BUILDINGS.some(q=>x>q.x-16&&x<q.x+q.w+16&&y>q.y-10&&y<q.y+q.h+16))continue;
   const q=police.filter(q=>!q.dead&&!q.chase&&!q.soldier&&!q.swat&&!q.boss&&!q.npcId&&!q._esc&&!q.prisonGuard&&!q.tempGuard&&!isThrall(q)&&dist(q,player)>1300)[0];if(q){q.x=x;q.y=y;q.path=null;q.patrol=null;q._go=a;}break;}}}
function brawlPick(){const ok=e=>!lawSkip(e)&&!e._brw&&dist(e,player)<700&&dist(e,player)>90,
  P=citizens.filter(c=>ok(c)&&!c.npcId&&!(c.panic>0)&&!c.act&&!c.chatWith&&!c.crook).concat(enemies.filter(e=>ok(e)&&e.kind==="city"&&(e.sub==="robber"||e.sub==="drunk")&&!e.out&&!e.aggro&&!e.crime));
 P.sort(()=>Math.random()-.5);for(const a of P){const b=P.filter(o=>o!==a&&dist(o,a)<300&&lineOfSight(o.x,o.y,a.x,a.y)).sort((x,y)=>dist(x,a)-dist(y,a))[0];if(b){brawlOn(a,b);return true;}}return false;}
/* 경찰의 한 걸음: 끌고 가거나, 잡으러 간다. true면 처리했다 */
function copLaw(p,dt){const free=p.chase||p.soldier||p.charmedT>0||isThrall(p)||p.mayorGuardT>0||p.mayorOrderT>0||p.prisonGuard||p.tempGuard||p.stunT>0;if(free){p._esc=null;p._go=null;return false;}
 const go=()=>{const s=p.slowT>0?.45:1;p.x+=p.vx*dt*s;p.y+=p.vy*dt*s;p.walk+=dt*Math.hypot(p.vx,p.vy)*s*WALK_RATE;collide(p,14);return true;};
 let e=p._esc;if(e){const c=e._cuf;if(!c||c.p!==p||e.dead){p._esc=null;return false;}c.t+=dt;
  if(c.t<1.4){p.vx*=.6;p.vy*=.6;p.face=Math.atan2(e.y-p.y,e.x-p.x);}else steer(p,c.x,c.y,84,dt);
  if(e.out&&c.t>3.2&&!c.r){c.r=1;if(Math.random()<.35){e._cuf=null;p._esc=null;p.stunT=1.4;e._rn=0;e.crimeRun=6;e.crimeFrom=p;floater(e.x,e.y-96,"🔓 이까짓 수갑쯤이야!","#ffe9a8");floater(p.x,p.y-100,"어? 어디 갔어!","#bfe0ff");return true;}}
  if(c.t>3&&(!inView(e.x,e.y,60)||c.t>14)){p._esc=null;lawIn(e);}return go();}
 e=p._lw;if(!e||!lawBad(e)||dist(p,e)>900||(p._lwT-=dt)<=0){p._lwT=.5;e=p._lw=null;let b=1e9;const g=p._go;if(g&&(!g._brw||g.dead))p._go=null;
  const see=o=>{const w=lawBad(o);if(!w)return;const d=dist(p,o),lim=o._brw?(p._go?1500:640):o.sub==="killer"?460:o.out?560:460;if(d>lim||d>b)return;const n=police.filter(q=>q!==p&&!q.dead&&q._lw===o).length;if(n>=(o.out||o.sub==="killer"?3:1))return;
    if(w===1&&police.filter(q=>q!==p&&q._lw&&q._lw._cl).length>1)return;b=d;e=p._lw=o;};
  enemies.forEach(see);citizens.forEach(o=>{if(o._brw)see(o);});}
 if(!e){if(p._go){steer(p,p._go.x,p._go.y,136,dt);return go();}return false;}
 p.path=null;p.patrol=null;p.investigate=null;steer(p,e.x,e.y,e.out?150:138,dt);
 if(Math.random()<dt*.5)floater(p.x,p.y-92,pick(e._brw?["그만하세요!","떨어지세요!","거기 두 분!"]:e.out?["신창운이다! 잡아라!","이번엔 안 놓친다!"]:["경찰이다!","거기 서!","멈춰라!"]),"#bfe0ff");
 if(dist(p,e)<54&&p.attackT<=0){p.attackT=1;
  if(e._brw||e.sub==="drunk")lawBust(e,p);
  else{const cut=e.sub==="killer"?.35:.45,dm=e.sub==="killer"?60:e.sub==="robber"?55:e.maxhp*.12;e.hurtT=.3;e.hp=Math.max(e.maxhp*.2,e.hp-dm);burst(e.x,e.y-30,"#bfe0ff",9,150);if(e.hp<=e.maxhp*cut)lawBust(e,p);}}
 return go();}
/* 신창운: 아주 빠르지만 오래 뛰면 숨이 찬다 */
function outSpd(e,dt,v){if(!e.out)return v;e._rn=(e._rn||0)+dt;if(e._rn>10.5)e._rn=0;if(e._rn>8){if(Math.random()<dt*.8)floater(e.x,e.y-92,"헉… 헉…","#ffd9d9");return 92;}return 212;}
function outlawDown(e){player.money+=OUT_PAY;sCoin();outlawAt=timeNow+rand(80,140);jailed.push({e:null,why:"탈옥",sprite:e.sprite,fk:e.fk,_fs:e._fs,name:outlawName,until:outlawAt});
 toast("🏅 <b>"+outlawName+"을 잡았다!</b><br>경찰에 넘기고 현상금 <b>"+wonKo(OUT_PAY)+"</b>을 받았다",5200);updateHUD();}
function tickLaw(dt){lawNewsT-=dt;if(inInterior||inStation||mode!=="play")return;
 enemies.concat(citizens).forEach(e=>{if(e._cuf&&timeNow>e._cuf.t0+18){if(e._cuf.p)e._cuf.p._esc=null;lawIn(e);}});
 const back=jailed.filter(q=>timeNow>=q.until);if(back.length){jailed=jailed.filter(q=>timeNow<q.until);
  back.forEach(q=>{if(q.cit&&q.e&&citizens.length<120){const c=q.e,a=rand(0,6.28);c.x=clamp(player.x+Math.cos(a)*rand(900,1300),90,W-90);c.y=clamp(player.y+Math.sin(a)*rand(700,1000),130,H-90);c.hp=CIT_HP;c.panic=0;c.needPath=true;
    c.zone={x0:Math.max(70,c.x-320),x1:Math.min(W-70,c.x+320),y0:Math.max(120,c.y-260),y1:Math.min(H-70,c.y+260)};citizens.push(c);}
   if(q.name===outlawName){news("속보: 탈옥수 신창운이 또 탈옥했습니다. 화려한 티셔츠를 입은 남자를 보면 신고해 주시기 바랍니다.");toast("🚨 <b>신창운이 또 탈옥했다!</b><br>잡으면 현상금 <b>"+wonKo(OUT_PAY)+"</b>",5200);}});}
 if(player.dead||player.jailed||player.prison||trial)return;
 if(timeNow>outlawAt&&!enemies.some(e=>e.out&&!e.dead)&&!jailed.some(q=>q.name===outlawName)){outlawAt=timeNow+6;
  for(let i=0;i<14;i++){const a=rand(0,6.28),x=clamp(player.x+Math.cos(a)*rand(560,820),110,W-110),y=clamp(player.y+Math.sin(a)*rand(450,680),150,H-150);
   if(inView(x,y,80)||onRoad(x,y,16)||BUILDINGS.some(b=>x>b.x-14&&x<b.x+b.w+14&&y>b.y-8&&y<b.y+b.h+14))continue;
   const e=makeEnemy("city",x,y,"robber");e.out=1;e.title=outlawName;e.hp=e.maxhp=420;fkSet(e,"robber2");enemies.push(e);outlawAt=timeNow+rand(50,90);break;}}
 const o=enemies.find(e=>e.out&&!e.dead);if(o&&inView(o.x,o.y,-60)&&timeNow-lawSaid>240){lawSaid=timeNow;toast("👀 <b>탈옥수 신창운이다!</b><br>아주 빠르다. 잡으면 현상금 <b>"+wonKo(OUT_PAY)+"</b>",4600);}
 if((brawlT-=dt)<=0){brawlT=12;if(!(wanted>0)&&!clash&&!enemies.concat(citizens).some(e=>e._brw||e._cuf)&&brawlPick())brawlT=rand(170,300);}}
function drawCuff(e){if(!e._cuf)return;const x=snapB(e.x),y=snapB(e.y-31);px(ctx,x-7,y,5.25,5.25,"#e8edf4");px(ctx,x+3.5,y,5.25,5.25,"#e8edf4");px(ctx,x-1.75,y+1.75,5.25,1.75,"#9aa5b4");}
/* 유치장: 최근에 잡힌 사람들이 안에 서 있다 */
function jailShow(){return jailed.slice(-4).map((q,i)=>({sprite:q.sprite,fk:q.fk,_fs:q._fs,x:JAIL.x+62+i*92,y:JAIL.y+158-(i%2)*12,face:Math.PI/2,walk:0,vx:0,vy:0,why:q.why,name:q.name}));}
