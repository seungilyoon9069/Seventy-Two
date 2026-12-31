/* ===== 조용한 범죄자들: 소매치기단 · 차 도둑 · 전화 사기 · 변장 도둑 =====
   시민과 똑같이 생겼고 이름표도 예고도 없다. 한 번에 한 사건만 나온다. 저장하지 않는다 */
const SLY_PAY=3000000,SLY_NM={pick:"소매치기",car:"차량 절도",call:"전화 사기",staff:"변장 절도"};
let sly={t:rand(110,170)};
const slyReset=(a,b)=>{citizens.forEach(c=>{c._sly=null;c._slyC=null;});interiorNPCs.forEach(n=>{n._sly=null;});cars.forEach(c=>{c._slyC=null;});sly={t:rand(a||260,b||420),last:sly.k||sly.last};updateHUD();};
const slyOk=c=>!c.dead&&!c.npcId&&!c.fix&&!c.press&&!c.courtSit&&!c._run&&!c._brw&&!c._cuf&&!c._deal&&!isThrall(c)&&!(c.charmedT>0)&&!(c.panic>0)&&!c._enemyOfPlayer;
const slyFree=()=>hkCalm()&&!ride&&!war&&!hkTail()&&!knRunner()&&!enemies.some(e=>!e.dead&&(e.aggro||e._hk)&&dist(e,player)<520);
const slyMe=(c,r)=>{c._sly=r;c.enc=null;c._hey=0;c.act=null;c.chatWith=null;c.path=null;c.wait=0;return c;};
function slyStart(k){ /* 준비가 안 되면 false */
 const near=(a,b,o)=>citizens.filter(c=>slyOk(c)&&dist(c,o)>a&&dist(c,o)<b&&lineOfSight(c.x,c.y,o.x,o.y)).sort((x,y)=>dist(x,o)-dist(y,o));
 if(k==="pick"){if(inInterior||inStation||player.inCar||player.money<500000)return false;const L=near(110,460,player);if(L.length<2)return false;
  sly={k,s:0,a:slyMe(L[1],"pick"),b:slyMe(L[0],"talk"),q:0,end:40};return true;}
 if(k==="car"){if(inInterior||inStation||player.inCar)return false;
  const v=myCars().filter(c=>!c.dead&&!c.burning&&!c.driver&&!c.towT&&!isRudolph(c)&&dist(c,player)>190&&dist(c,player)<950).sort((a,b)=>dist(a,player)-dist(b,player))[0];if(!v)return false;
  const a=near(0,420,v)[0];if(!a)return false;sly={k,s:0,a:slyMe(a,"car"),v,q:0,end:70};return true;}
 if(k==="call"){if(player.inCar||player.money+bank.dep<3000000)return false;sly={k,s:0};slyRing();return true;}
 if(k==="staff"){if(!inInterior||!["shop","conv","food"].includes(inInterior.kind)||foodHall()||(inInterior.floor||1)>1)return false;
  const n=interiorNPCs.filter(n=>!n.dead&&!n.clerk&&n.role==="손님"&&!n.sit)[0];if(!n)return false;n.role="직원";n._sly="staff";n.stay=true;sly={k,s:0,n,at:inInterior.name};return true;}
 return false;}
const slyWalk=(c,x,y,sp,dt)=>{const d=Math.hypot(x-c.x,y-c.y);if(d>10)steer(c,x,y,sp,dt);else{c.vx*=.7;c.vy*=.7;}c.x+=c.vx*dt;c.y+=c.vy*dt;c.walk+=dt*Math.hypot(c.vx,c.vy)*WALK_RATE;collide(c,13);return d;};
function slyMove(c,dt){ /* true면 이 시민의 걸음을 대신했다 */
 if(sly.a!==c&&sly.b!==c){c._sly=null;return false;}if(sly.s!==0)return false;c.act=null;c.chatWith=null;c.path=null;c.needPath=true;
 if(sly.k==="pick"){const d=dist(c,player);
  if(c._sly==="talk"){if(d>74)slyWalk(c,player.x,player.y,112,dt);else{c.vx*=.6;c.vy*=.6;c.face=Math.atan2(player.y-c.y,player.x-c.x);if(!sly.q){sly.q=1;c.waveT=1.4;floater(c.x,c.y-92,pick(["저기요, 역이 어느 쪽이에요?","실례지만 지금 몇 시예요?","사진 한 장만 찍어 주실래요?"]),"#fff");}}return true;}
  const gx=player.x+(c.x<player.x?-34:34);if(sly.q)slyWalk(c,gx,player.y+4,118,dt);else if(d>210)slyWalk(c,player.x,player.y,92,dt);else{c.vx*=.7;c.vy*=.7;}
  if(sly.q&&dist(c,player)<48){const m=Math.max(10000,Math.round(Math.min(player.money*.01,2e7)/1e4)*1e4);player.money-=m;updateHUD();sly.v=m;sly.s=1;sly.w=rand(6,9);sly.end=170;
   [c,sly.b].forEach(o=>{o.needPath=true;o.wait=0;o.zone={x0:Math.max(70,o.x-420),x1:Math.min(W-70,o.x+420),y0:Math.max(120,o.y-320),y1:Math.min(H-70,o.y+320)};o.actCool=20;});saveGame(true);}
  return true;}
 if(sly.k==="car"){const v=sly.v;
  if(sly.q===0){if(slyWalk(c,v.x,v.y+(c.y<v.y?-1:1)*(v.w/2+26),62,dt)<34||dist(c,v)<74){sly.q=1;sly.w=rand(11,15);sly.p=0;}return true;}
  const side=Math.floor(sly.w/3.6)%2?1:-1;slyWalk(c,v.x+side*54,v.y+(c.y<v.y?-1:1)*62,34,dt);if(Math.hypot(c.vx,c.vy)<9)c.face=Math.atan2(v.y-c.y,v.x-c.x);
  if(dist(c,player)<150){sly.p+=dt;if(sly.p>1&&!sly.sh){sly.sh=1;floater(c.x,c.y-90,pick(["아, 차가 멋있어서요","…전화 좀 받을게요"]),"#fff");}return true;} /* 주인이 곁에 있으면 구경하는 척한다 */
  if((sly.w-=dt)<=0)slyDrive(c,v);return true;}
 return false;}
function slyDrive(c,v){ /* 조용히 몰고 간다 */
 sly.s=1;sly.sp=c.sprite;sly.who=c;citizens=citizens.filter(o=>o!==c);sly.a=null;c._sly=null;v.parked=false;v.driver=true;v.traffic=false;v.lane=null;v.speed=0;v._slyC={t:0,c,near:0};sly.end=170;
 sly.w=dist(v,player)<420&&inView(v.x,v.y,-20)?2:7;}
function slyCarTick(v,dt){const q=v._slyC;q.t+=dt;if(sly.v!==v||v.dead||v.burning||v===player.inCar){v._slyC=null;v.driver=false;return;}
 if(!q.g||Math.hypot(q.g.x-v.x,q.g.y-v.y)<170||(q.gt-=dt)<=0){const R=ROADS.map(r=>({x:clamp(player.x+rand(-1900,1900),r.x+34,r.x+r.w-34),y:clamp(player.y+rand(-1900,1900),r.y+34,r.y+r.h-34)})).filter(p=>{const d=dist(p,player);return d>600&&d<2300&&Math.hypot(p.x-v.x,p.y-v.y)>380;});R.sort((a,b)=>dist(b,player)-dist(v,b)*.6-(dist(a,player)-dist(v,a)*.6));q.g=R[Math.min(R.length-1,irand(0,3))]||{x:v.x+400,y:v.y};q.gt=16;}
 const d=dist(v,player),me=player.inCar;driveOnRoad(v,dt,q.g.x,q.g.y,d>900?120:q.near>0?150:205,130);v.driver=true;
 if(d<(me?135:0)){q.near+=dt;if(q.near>1.3)slyCarBack(v,1);}else q.near=Math.max(0,q.near-dt*.5);}
function slyCarBack(v,ram){ /* 도둑을 끌어내리거나 막아 세웠다 */
 const q=v._slyC;if(!q)return;v._slyC=null;v.driver=false;v.parked=true;v.speed=0;v.vx=v.vy=0;const c=q.c,a=Math.atan2(v.y-player.y,v.x-player.x);
 Object.assign(c,{x:v.x+Math.cos(a)*70,y:v.y+Math.sin(a)*70,dead:false,stunT:0,panic:0,_sly:"car"});collide(c,14);citizens.push(c);sly.a=c;sly.s=2;sly.end=60;slyBolt(c,0,1);
 toast(ram?"🚗 <b>차를 막아 세웠다!</b> 도둑이 차를 버리고 뛰어간다":"🚗 <b>내 차를 되찾았다!</b> 도둑이 뛰어간다",3800);carFind=v===player.inCar?null:v;saveGame(true);}
function slyBolt(c,v,quiet){closePanel();c._sly=c._sly||"pick";c._run={v:v||0,t:0,a:Math.atan2(c.y-player.y,c.x-player.x),n:0,sly:sly.k};c.act=null;c.chatWith=null;c.path=null;sly.s=2;sly.a=c;sly.mk=null;
 if(!quiet)toast("🏃 <b>눈치채고 달아난다!</b> 쫓아가서 붙잡자",3000);updateHUD();}
const slyBusT=()=>sly.k==="pick"&&sly.s===1&&sly.told||sly.k==="call"&&sly.s===2&&sly.ps;
function slyTalk(c){ /* 시민에게 말을 걸었을 때. 물어볼 것이 있으면 먼저 묻는다 */
 if(c._free){c._free=0;return false;}if(!slyOk(c)||sly.s===2&&sly.k!=="call")return false;if(!slyBusT())return false;
 const call=sly.k==="call",bye={t:"지나간다",fn:closePanel},chat={t:"💬 그냥 이야기하기",fn:()=>{c._free=1;openTalkPanel(c);}},acc={t:call?"📞 “방금 전화한 사람, 당신이죠?”":"🖐 “주머니 좀 보여 주세요”",fn:()=>slyAccuse(c)};
 if(call){knDlg(c,{t:c===sly.a?pick(["…지금 통화 중이라서요. 나중에요.","고객… 아니, 친구랑 통화하던 중이었어요."]):pick(["안녕하세요. 무슨 일이세요?","전화요? 저는 여기서 친구 기다리는데요."]),btns:[acc,chat,bye]});return true;}
 const T=sly.a,way=T&&!T.dead?knWay(T.x,T.y):"저쪽";
 knDlg(c,{t:"안녕하세요?",btns:[{t:"👛 “혹시 제 지갑 못 보셨어요?”",g:1,fn:()=>knDlg(c,{t:c===T?pick(["지, 지갑이요? 저는 <b>방금 왔는데요</b>. …버스가 와서 이만.","아뇨, 못 봤어요. <b>검은 지갑</b> 같은 건 진짜 못 봤어요."]):c===sly.b?"저는 <b>길만 물어봤는데요</b>? 저랑은 상관없는 일이에요.":"아까 누가 당신 옆에 바짝 붙었다가 <b>"+way+"</b>으로 가던데요. 꽤 서두르더라고요.",btns:[acc,{t:"알겠어요",fn:closePanel}]})},chat,bye]});return true;}
function slyAccuse(c){
 if(c===sly.a){slyBolt(c,sly.v||0);return;}
 if(sly.k==="pick"&&c===sly.b){sly.b=null;c._sly=null;const T=sly.a;knDlg(c,{t:"아, 알았어요! 저는 말만 걸었어요. 지갑은 <b>"+(T?knWay(T.x,T.y):"저쪽")+"</b>으로 간 사람이 갖고 있어요!",btns:[{t:"그쪽으로 간다",g:1,fn:closePanel}]});return;}
 slySorry(c,()=>knDlg(c,{t:pick(["뭐라고요? 사람을 뭘로 보고! 정말 기분 나쁘네요.","제가요? 지금 저를 <b>도둑으로 모는 거예요?</b>"])+"<br><br>사과하며 <b>"+wonKo(slyFine())+"</b>을 건넸다.",btns:[{t:"죄송합니다",g:1,fn:closePanel}]}));}
const slyFine=()=>Math.round(clamp(player.money*.001,20000,500000)/1e4)*1e4;
function slySorry(c,show){const f=Math.min(player.money,slyFine());show();player.money-=f;if(c&&c.enc!==undefined)c.enc=null;updateHUD();}
function slyCatch(c){const R=c._run;if(!R)return;
 if(!R.re&&Math.random()<.35){R.re=1;R.t=0;R.n=0;c.waveT=0;floater(c.x,c.y-94,pick(["이거 놔!","비켜!"]),"#ffd9d9");player.vx-=Math.cos(R.a)*160;player.vy-=Math.sin(R.a)*160;shake=4;beep(170,.12,"square",.05);toast("💢 뿌리치고 다시 달아난다!",1800);return;}
 const v=R.v,why=SLY_NM[R.sly],nm=showName(c);c._run=null;c.vx=c.vy=0;burst(c.x,c.y-30,"#ffd60a",20,180);const back=m=>{const w=v+m;if(w){player.money+=w;sCoin();floater(player.x,player.y-92,"+"+wonKo(w),"#ffd60a");}};
 const got=v?"훔친 <b>"+wonKo(v)+"</b>을 돌려받았다.":"";let done=0;const fin=f=>()=>{if(done)return;done=1;closePanel();f();slyReset();saveGame(true);};
 knDlg(c,{sub:"🖐 붙잡았다 · "+why,t:({pick:"하… 눈썰미가 좋으시네요. 지갑, 여기 있어요.",car:"차 키를 꽂아 두신 줄 알았어요… 죄송합니다.",call:"어떻게 찾았어요? 전화로는 완벽했는데…",staff:"유니폼까지 샀는데… 어디가 어색했어요?"})[R.sly],
  btns:[{t:"🚔 경찰에 넘긴다 (사례금 "+wonKo(SLY_PAY)+")",g:1,fn:fin(()=>{back(SLY_PAY);addKarma("good","robber");c._sly=null;c._cuf={why};lawIn(c);toast("🚔 <b>"+why+"범을 경찰에 넘겼다</b><br>"+got+" 사례금 <b>+"+wonKo(SLY_PAY)+"</b>",4600);})},
   {t:"🙏 다시는 그러지 말라고 하고 보내 준다",fn:fin(()=>{back(0);addKarma("good","help");c.panic=0;c.needPath=true;toast("🙏 고개를 숙이고 돌아갔다. "+got,3200);})}]});}
function slyGone(c){const R=c._run;c._run=null;c._sly=null;toast(R.v?"💨 놓쳤다. <b>"+wonKo(R.v)+"</b>이 그대로 사라졌다":"💨 사람들 사이로 사라졌다",3400);slyReset();saveGame(true);}
/* ---------- 전화 ---------- */
const SLY_CALL=[ /* bad 1: 사기. 진짜 전화도 섞여 온다 */
 {bad:1,n:"한강은행",s:"고객 보호팀",l:["고객님, 한강은행입니다. 방금 고객님 계좌에서 <b>이상한 출금</b>이 확인됐습니다.","지금 바로 저희가 알려 드리는 <b>안전 계좌</b>로 돈을 옮기셔야 합니다. 지점에는 전화하지 마세요."]},
 {bad:1,n:"종로경찰서",s:"수사과",l:["수사과입니다. 고객님 통장이 <b>범죄에 쓰였습니다</b>.","조사가 끝날 때까지 돈을 맡아 두겠습니다. <b>가족에게도 말하지 마시고</b> 지금 보내 주세요."]},
 {bad:1,n:"한강은행",s:"이벤트 담당",l:["축하드립니다! 고객 추첨에서 <b>1등</b>에 뽑히셨어요.","상금을 받으시려면 <b>세금부터 먼저</b> 보내 주셔야 합니다. 오늘까지예요."]},
 {n:"한강은행",s:"고객 보호팀",l:["고객님, 한강은행입니다. 지난번에 <b>두고 가신 봉투</b>를 보관하고 있습니다.","본인 확인만 되면 계좌에 바로 넣어 드릴게요. <b>비밀번호는 여쭤보지 않습니다</b>."],g:"두고 간 돈"},
 {n:"종로경찰서",s:"민원실",l:["민원실입니다. 예전에 도와주신 사건으로 <b>감사금</b>이 나왔습니다.","보내실 돈은 없습니다. 받으시겠다고만 하시면 됩니다."],g:"감사금"}];
function slyRing(i){const C=SLY_CALL[i===undefined?(Math.random()<.65?irand(0,2):irand(3,4)):i];beep(880,.09,"square",.03);setTimeout(()=>beep(880,.09,"square",.03),190);
 const amt=Math.max(100000,Math.round(Math.min((player.money+bank.dep)*.02,3e7)/1e4)*1e4),end=f=>()=>{closePanel();f();};sly.bad=!!C.bad;
 storyDlg({sprite:C.n==="한강은행"?"bteller":"cop0",name:C.n,sub:"📱 전화 · "+C.s,lines:C.l,btns:[
  {t:"📱 시키는 대로 한다",fn:end(()=>{if(!C.bad){const g=irand(5,30)*100000;player.money+=g;sCoin();toast("📱 <b>"+C.n+"</b>에서 "+C.g+" <b>"+wonKo(g)+"</b>이 들어왔다",4200);slyReset();return;}
   let r=amt;const a=Math.min(player.money,r);player.money-=a;r-=a;bank.dep=Math.max(0,bank.dep-r);sly.v=amt;sly.s=1;sly.w=rand(14,20);sly.lost=1;toast("📱 "+wonKo(amt)+"을 보냈다",2600);updateHUD();saveGame(true);})},
  {t:"📵 수상하다. 끊는다",fn:end(()=>{toast(C.bad?"📵 전화를 끊었다":"📵 전화를 끊었다. 잠시 뒤 <b>“받지 않으셔서 다음에 연락드리겠습니다”</b>라는 문자가 왔다",3800);slyReset();})},
  {t:"🎣 속은 척하며 소리를 잘 들어 본다",fn:end(()=>{if(!C.bad){toast("📱 “고객님? …바쁘신가 봐요. 다음에 연락드리겠습니다.” 진짜였다",3800);slyReset();return;}sly.v=0;slyTrace("📱 통화 너머로 <b>거리 소리</b>가 들린다. 멀지 않은 곳이다");})}]});}
function slyTrace(m){const p=knSpot(520,1000);sly.s=2;sly.mk=p;sly.ps=null;sly.a=null;sly.end=420;toast(m+"<br>"+spotTxt(p)+"근처에서 전화하는 사람을 찾아보자",5600);updateHUD();}
/* 사기범이 있는 곳: 셋 가운데 한 사람만 진짜로 통화를 이어 간다 */
function slyPlace(){const p=sly.mk,L=[0,1,2].map(i=>{const c=Object.assign(makeCitizen(),{x:p.x+(i-1)*78,y:p.y+(i%2)*46,wait:999,speed:0,umbrella:false,enc:null,_slyP:1});collide(c,14);c.zone={x0:c.x-30,x1:c.x+30,y0:c.y-30,y1:c.y+30};citizens.push(c);return c;});
 sly.ps=L;sly.a=slyMe(L[irand(0,2)],"call");sly.sayT=1.5;}
function slyStand(c,dt){if(!sly.ps||!sly.ps.includes(c)){c._slyP=0;c.speed=rand(26,44);c.wait=0;c.needPath=true;return false;}c.vx=c.vy=0;c.act=c.chatWith=null;if(dist(c,player)>130)c.face=Math.PI/2;return true;}
/* ---------- 가게 안: 직원인 척하는 사람 ---------- */
function slyStaff(n){player.face=Math.atan2(n.y-player.y,n.x-player.x);
 const show=l=>{openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>💬 직원</h2>'+'<div class="sk">“'+l+'”</div><button class="dBtn" id="inMore">💬 더 이야기하기</button><button class="dBtn" id="slyId">🪪 명찰을 보여 달라고 한다</button>');
  $("uiClose").onclick=closePanel;$("inMore").onclick=()=>show(pick(SLY_SAY.filter(q=>q!==l)));$("slyId").onclick=()=>{closePanel();interiorNPCs=interiorNPCs.filter(o=>o!==n);sly.s=1;sly.n=null;sly.sp=n.sprite;sly.fk=n.fk;sly.end=30;beep(300,.2,"sawtooth",.05);
   toast("🏃 <b>명찰이 없다!</b> 물건을 안고 문으로 달아났다<br>밖으로 쫓아 나가자",4600);updateHUD();};};show(pick(SLY_SAY));}
const SLY_SAY=["어, 어서 오세요. 계산대요? 음… <b>저쪽 어딘가</b>에 있을 거예요.","가격이요? 그게… 비싸요. 아마도요.","저도 여기 <b>오늘 처음</b>… 아니, 오래 일했어요.","사장님이요? 어… 키가 크신 분?","창고는 직원만… 아, 제가 직원이죠. 네."];
function slyBadge(nm){const f=Math.min(player.money,50000);player.money-=f;updateHUD();openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>💬 '+nm+'</h2><div class="sk">“여기 명찰이요. 이 자리에서 <b>'+irand(2,9)+'년째</b> 일하고 있는데요.”<br><br>미안해서 음료수를 샀다. -'+wonKo(f)+'</div><button class="dBtn gold" id="slyOk">죄송합니다</button>');$("uiClose").onclick=$("slyOk").onclick=closePanel;}
/* ---------- 매 순간 ---------- */
function slyTick(dt){if(mode!=="play")return;const pn=$("uiPanel").style.display==="flex";
 if(!sly.k){if(pn||player.dead)return;const at=inInterior&&inInterior.name;if(at!==sly.at0){sly.at0=at;if(at&&sly.t<60&&slyFree()&&Math.random()<.4&&slyStart("staff"))return;} /* 변장 도둑은 가게에 막 들어섰을 때만 */
  if((sly.t-=dt)>0)return;const keep=sly.last,K=["pick","car","call"].sort(()=>Math.random()-.5).sort((a,b)=>(a===keep)-(b===keep));if(slyFree())for(const k of K)if(slyStart(k)){sly.last=k;return;}sly.t=8;return;}
 if(player.dead||player.jailed||player.prison){if(sly.v&&sly.v._slyC)slyCarLost(1);else slyReset();return;}
 const T=sly.a;if(T&&T.dead){const v=T._run?T._run.v:+sly.v||0;T._run=null;if(sly.k!=="car"&&v){player.money+=v;toast("💰 빼앗긴 <b>"+wonKo(v)+"</b>을 되찾았다",2600);}slyReset();return;}
 if(T&&(isThrall(T)||T.charmedT>0||!citizens.includes(T))||T&&!T._run&&dist(T,player)>1450&&!sly.mk){slyReset();return;}
 if(T&&T._run)return;
 if(pn)return;
 if(sly.k==="pick"||sly.k==="car"){if((sly.end-=dt)<=0||!sly.s&&(player.inCar&&sly.k==="pick"||wanted>0)){if(sly.s===1&&sly.k==="car")slyCarLost();else{const s=sly.s;slyReset(...(s?[]:[40,80]));}return;}}
 if(sly.k==="pick"){if(sly.s===1&&!sly.told&&(sly.w-=dt)<=0){sly.told=1;floater(player.x,player.y-92,"…?","#fff");toast("👛 지갑이 가벼워진 것 같다. 조금 전에 <b>누가 옆을 스쳐 갔지?</b>",5200);}}
 else if(sly.k==="car"){if(!sly.s){if(sly.v.dead||sly.v===player.inCar||!cars.includes(sly.v))slyReset(60,120);return;}
  if(sly.s===1){if(!sly.v._slyC){slyReset();return;}if(!sly.told&&(sly.w-=dt)<=0){sly.told=1;carFind=sly.v;toast("🚗 <b>어? 내 "+myCarName(sly.v)+"이(가) 움직이고 있다</b><br>"+spotTxt(sly.v)+"화살표를 따라 쫓아가자",5200);}}}
 else if(sly.k==="call"){if(sly.s===1&&(sly.w-=dt)<=0){if(!slyFree()||inInterior||inStation){sly.w=3;return;}slyTrace("📱 은행에 물어보니 <b>그런 직원은 없다</b>고 한다. 경찰이 전화 건 곳을 알려 줬다");}
  else if(sly.s===2){if((sly.end-=dt)<=0){slyReset();toast("💨 전화 사기범이 자리를 옮겼다",3000);return;}
   if(!sly.ps&&!inInterior&&!inStation&&dist(sly.mk,player)<620&&!inView(sly.mk.x,sly.mk.y,60))slyPlace();else if(!sly.ps&&!inInterior&&!inStation&&dist(sly.mk,player)<260)slyPlace();
   if(sly.ps&&sly.a&&(sly.sayT-=dt)<=0){sly.sayT=rand(3.5,6);const o=Math.random()<.6?sly.a:pick(sly.ps);floater(o.x,o.y-90,o===sly.a?pick(["네, 고객님…","안전 계좌로 보내 주시면…","오늘까지 하셔야 해요"]):pick(["응, 거의 다 왔어?","📱 답장이 없네","배고프다"]),"#fff");}}}
 else if(sly.k==="staff"){if(!sly.s){if(!inInterior||inInterior.name!==sly.at){const nm=sly.at;slyReset();if(Math.random()<.6)news("속보: "+nm+"에서 직원 옷을 입은 사람이 물건을 들고 사라졌습니다. 매장에는 그런 직원이 없었습니다.");}
   else if(sly.n&&(sly.n.dead||!interiorNPCs.includes(sly.n))&&!(inInterior.floor>1))slyReset();}
  else if(sly.s===1){if((sly.end-=dt)<=0){toast("💨 변장한 도둑이 멀리 달아났다",2800);slyReset();}
   else if(!inInterior&&!inStation){const c=Object.assign(makeCitizen(),{x:player.x+pick([-1,1])*120,y:player.y+46,sprite:sly.sp||"cit0",fk:sly.fk||null,_fs:sly.sp||"cit0",enc:null,_sly:"staff"});collide(c,14);citizens.push(c);sly.a=c;slyBolt(c,0,1);toast("🏃 <b>저기 달아난다!</b>",2200);}}}}
function slyCarLost(q){ /* 놓쳐도 차는 잃지 않는다 */
 const v=sly.v;v._slyC=null;v.driver=false;v.speed=0;v.parked=true;const p=garageSpot(),f=Math.min(Math.max(0,player.money),300000);v.x=p.x;v.y=p.y;v.angle=Math.PI/2;player.money-=f;slyReset();carFind=v;
 toast("🚔 경찰이 <b>버려진 내 "+myCarName(v)+"</b>을(를) 찾았다<br>자동차 매장 앞에 세워 뒀다 · 보관료 "+wonKo(f),5200);updateHUD();saveGame(true);}
