/* ---------- 보이스피싱 조직 ----------
   속은 시민(s0) → 은행 앞 수거책 찾기(s1) → 몰래 뒤쫓기(s2) → 사무실(s3) → 우두머리가 달아나면 잡기(s4)
   bank.sm {m:[{k 0 진짜·1 가짜·2 고마운 시민·3 사기꾼의 인사, o 보낸 곳, a 주소, t 말, d 시각, v 금액, s 0 그대로·1 끝남}], u 안 읽은 수} · bank.vl 속아서 빼앗긴 내 돈 */
const VP_ORG=[
 {n:"한강은행",w:["한강은헹","힌강은행","한강은행-환급","한걍은행"],l:["받지 않으신 이자 {v}이 있습니다. 오늘까지 아래 주소에서 받아 주세요.","수수료 환급금 {v}이 남아 있습니다. 아래 주소에서 받으실 수 있습니다."]},
 {n:"서울시청",w:["서을시청","서울시쳥","서울시청-환급","서울시첨"],l:["더 내신 세금 {v}을 돌려드립니다. 아래 주소에서 확인해 주세요.","취소된 주차 과태료 {v}을 돌려드립니다. 아래 주소에서 받아 주세요."]},
 {n:"서울택배",w:["서울택베","서울텍배","서울택배-반송","서율택배"],l:["배송 중 물건이 상해 보상금 {v}이 나왔습니다. 아래 주소에서 받아 주세요.","늦은 배송에 대한 보상금 {v}이 있습니다. 아래 주소에서 받아 주세요."]}];
const VP_T0=["어떡해… 돈이 다 나갔어…","은행이라고 했는데…","왜 전화를 안 받지…"],VP_TW=["네, 고객님. 한강은행입니다","안전 계좌로 옮기셔야 합니다","오늘까지 안 하시면 큰일 납니다","네, 어머님. 천천히 누르세요"];
let vpSmsT=rand(420,780),vpRv=0;
const vpBox=()=>bank.sm||(bank.sm={m:[],u:0}),vpV=(a,lo,hi)=>Math.round(clamp(player.money*a,lo,hi)/1e4)*1e4;
function vpPush(o){const B=vpBox();B.m.push({s:0,d:Date.now(),...o});if(B.m.length>12)B.m.shift();B.u++;phBadge();saveGame(false);}
function vpSms(bad){const i=irand(0,2),O=VP_ORG[i];if(bad===undefined)bad=Math.random()<.6;const v=vpV(.004,1e5,3e6);vpPush({k:bad?1:0,o:O.n,a:(bad?pick(O.w):O.n)+".kr",t:pick(O.l).replace("{v}",wonKo(v)),v});}
function vpTick(dt){
 if(player.dead||player.jailed||player.prison)return;
 if((vpSmsT-=dt)<=0){vpSmsT=rand(1100,1900);if(vpBox().u<1&&player.money>=3e6)vpSms();}
 const B=vpBox();if(B.g&&Date.now()>B.g.d){const v=B.g.v;B.g=null;vpPush({k:2,o:"도와주신 분께",a:"",t:"그때 돈을 되찾아 주셔서 정말 고맙습니다. 가게가 다시 문을 열었어요. 작은 마음이지만 "+wonKo(v)+"을 보냅니다.",v});}
 if(vpRv>0&&(vpRv-=dt)<=0){if(inInterior||inStation||player.inCar||!slyFree()||wanted>0){vpRv=12;return;}vpRv=0;
  for(let i=0;i<3;i++){const p=knSpot(300,430),e=makeEnemy("city",p.x,p.y,"robber");e.aggro=true;enemies.push(e);if(!i)floater(e.x,e.y-90,"우리 돈 들고 간 게 너지!","#ff8fa3");}
  toast("💢 <b>전화 사기 조직이 돈을 찾으러 왔다</b>",3200);}}
const vpRow=()=>{const B=vpBox(),m=B.m[B.m.length-1];return m?'<button class="dBtn" data-vp="1" style="display:flex;align-items:center;gap:11px;text-align:left"><span style="flex:0 0 46px;height:46px;border-radius:50%;background:#3b4a63;display:flex;align-items:center;justify-content:center;font-size:22px">✉</span><span style="flex:1;min-width:0"><b>알림 문자</b><br><small style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.8">['+escHtml(m.o)+'] '+escHtml(m.t)+'</small></span>'+(B.u?'<i class="phDot">'+B.u+'</i>':"")+'</button>':"";};
function vpInbox(){const B=vpBox();B.u=0;phBadge();
 openPanel(phBar()+'<div class="phTop"><button id="phBk" type="button" aria-label="뒤로">‹</button><div><b>알림 문자</b><small>모르는 주소는 잘 보고 누르기</small></div><button class="panelX" id="uiClose" aria-label="닫기">✕</button></div><div id="phList">'+
  B.m.map((m,i)=>({m,i})).reverse().map(({m,i})=>'<div class="sk" style="margin-bottom:9px"><b>['+escHtml(m.o)+']</b> <small style="opacity:.7">'+phTime(m.d)+'</small><br>'+escHtml(m.t)+(m.a?'<br><b style="letter-spacing:.5px">'+escHtml(m.a)+'</b>':"")+
   (m.s||m.k===3?(m.s&&m.r?'<br><small>'+escHtml(m.r)+'</small>':""):m.k===2?'<button class="dBtn gold" data-vo="'+i+'">받기</button>':'<button class="dBtn" data-vo="'+i+'">주소 열기</button><button class="dBtn" data-vr="'+i+'">🚔 사기로 신고하기</button>')+'</div>').join("")+'</div>');phSkin();
 $("uiClose").onclick=closePanel;$("phBk").onclick=openPhone;const C=$("uiCard");
 C.querySelectorAll("[data-vo]").forEach(b=>b.onclick=()=>vpOpen(B.m[+b.dataset.vo]));C.querySelectorAll("[data-vr]").forEach(b=>b.onclick=()=>vpReport(B.m[+b.dataset.vr]));}
const vpEnd=(m,r)=>{m.s=1;m.r=r;},vpGet=v=>{player.money+=v;sCoin();updateHUD();saveGame(true);};
function vpOpen(m){if(!m||m.s)return;
 if(m.k===2){vpEnd(m,"받았다");vpGet(m.v);toast("💛 고마운 시민에게서 <b>+"+wonKo(m.v)+"</b>을 받았다",3200);vpInbox();return;}
 openPanel(phBar()+'<div class="phTop"><button id="phBk" type="button" aria-label="뒤로">‹</button><div><b>'+escHtml(m.a)+'</b><small>'+escHtml(m.o)+'</small></div><button class="panelX" id="uiClose" aria-label="닫기">✕</button></div><div id="phList"><div class="sk">받으실 금액<br><b style="font-size:22px">'+wonKo(m.v)+'</b><br><br>'+(m.k?"돈을 받으려면 <b>확인 앱을 설치</b>하고 계좌 비밀번호를 눌러 주세요.":"본인 이름만 확인하면 바로 넣어 드립니다.")+'</div><button class="dBtn gold" id="vpGo">'+(m.k?"설치하고 비밀번호 누르기":"이름 확인하고 받기")+'</button><button class="dBtn" id="vpNo">그만두기</button></div>');phSkin();
 $("uiClose").onclick=closePanel;$("phBk").onclick=$("vpNo").onclick=vpInbox;$("vpGo").onclick=()=>{if(m.s)return;if(!m.k){vpEnd(m,"진짜였다. 돈을 받았다");vpGet(m.v);toast("✅ 진짜였다. <b>+"+wonKo(m.v)+"</b>",3000);vpInbox();return;}vpHit(m);};}
function vpHit(m){ /* 속았다: 돈은 바로 빠지고 화면은 천천히 보여 준다 */
 const v=Math.min(Math.max(0,player.money),vpV(.05,1e5,5e7)),was=player.money;vpEnd(m,"가짜였다. "+wonKo(v)+"을 빼앗겼다");player.money-=v;bank.vl=(bank.vl||0)+v;updateHUD();saveGame(true);
 openPanel(phBar()+'<div id="phList"><div class="sk" id="vpS" aria-live="polite"><b id="vpT">확인 앱을 설치하고 있습니다</b><div style="height:12px;border-radius:6px;background:rgba(0,0,0,.35);margin:12px 0;overflow:hidden"><div id="vpP" style="height:100%;width:0;background:#4ade80"></div></div><span id="vpN">가진 돈 '+wonKo(was)+'</span></div></div>');phSkin();
 const P=$("vpP"),t0=Date.now(),step=()=>{if(!P.isConnected)return;const t=(Date.now()-t0)/1000;P.style.width=Math.min(99,t*45)+"%";
  if(t>2.2){const k=Math.min(1,(t-2.2)/1.8);$("vpT").textContent=k<1?"…어? 돈이 빠져나가고 있다":"이체가 끝났습니다";P.style.background="#ff3b4a";$("vpN").innerHTML="가진 돈 "+wonKo(Math.round(was-v*k));if(Math.random()<.5)beep(300-k*140,.05,"square",.03);if(k>=1){fin();return;}}setTimeout(step,70);},
 fin=()=>{shake=7;$("vpS").innerHTML='<b style="font-size:19px">🎣 보이스피싱에 당했다!</b><br><br><b>-'+wonKo(v)+'</b><br><br>주소를 다시 보니 <b>'+escHtml(m.a)+'</b>이었다. 진짜는 '+escHtml(m.o)+'.kr이다.<br><br>새 문자: “고객님 덕분에 오늘 점심은 소고기 먹습니다 ^^”';
  const L=$("phList"),b=(t,g,f)=>{const e=document.createElement("button");e.className="dBtn"+(g?" gold":"");e.textContent=t;e.onclick=f;L.appendChild(e);};b("🔎 내 돈을 찾으러 간다",1,()=>{closePanel();vpBank("📱 경찰이 말했다. <b>수거책</b>이 곧 은행에서 돈을 뽑는다");});b("오늘은 잊는다",0,closePanel);};step();}
function vpReport(m){if(!m||m.s)return;if(!m.k){vpEnd(m,"진짜 문자였다. 받을 돈을 놓쳤다");toast("🚔 확인해 보니 <b>진짜 문자</b>였다. 받을 돈을 놓쳤다",3400);saveGame(false);vpInbox();return;}
 vpEnd(m,"가짜였다. 신고했다");vpGet(5e5);closePanel();vpBank("🚔 <b>가짜 문자를 알아봤다!</b> 신고 보상 +"+wonKo(5e5)+"<br><b>수거책</b>이 곧 은행에서 돈을 뽑는다고 한다");}
/* ---- 사건 ---- */
const VP_HQ=/오피스|빌딩|테크노|법조|무역|타워|학원가|프레스|교보/;
const vpFront=b=>{const o={x:b.x+b.w/2,y:b.y+b.h+44};collide(o,16);return o;};
function vpBank(msg){ /* 가까운 은행 앞으로 */
 if(sly.k&&sly.k!=="vp"){toast(msg+"<br>지금 하던 일이 끝나면 다시 알아보자",4600);return;}
 const near=(L,o)=>L.sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y)),K=near(BUILDINGS.filter(b=>/한강은행/.test(b.name)),player)[0];if(!K)return;
 const H=pick(near(BUILDINGS.filter(b=>VP_HQ.test(b.name)&&buildingKind(b)==="lobby"&&!landKey(b.name)&&!(b.fire>0)&&buildingFloors({name:b.name,kind:"lobby"})>4),K).slice(0,3).filter((b,i)=>!i||Math.hypot(b.x-K.x,b.y-K.y)<2000));if(!H)return;
 slyReset();const p=vpFront(K);sly={k:"vp",s:1,mk:p,H,f:irand(2,Math.min(7,buildingFloors({name:H.name,kind:"lobby"})-2)),m:vpV(.01,3e6,3e7),end:900};slyCallSet();toast(msg+"<br>"+spotTxt(p)+"은행 앞에서 돈을 뽑아 나오는 사람을 찾자",5600);updateHUD();}
function vpAsk(c){const v=vpV(.01,3e6,3e7);knDlg(c,{t:"방금 은행이라는 전화를 받고… 시키는 대로 <b>"+wonKo(v)+"</b>을 보냈어요. 다시 거니까 없는 번호래요.<br><br>돈 뽑으러 온 사람만 잡아도 찾을 수 있다는데… 혹시 도와주실 수 있어요?",btns:[
  {t:"🔎 제가 찾아볼게요",g:1,fn:()=>{closePanel();c._sly=null;c.waveT=1.2;sly.a=null;vpBank("🙏 “정말요? 고맙습니다. <b>한강은행</b>에서 뽑는다고 들었어요.”");}},
  {t:"경찰에 먼저 신고하세요",fn:()=>{closePanel();floater(c.x,c.y-90,"네… 그럴게요","#fff");slyReset();}}]});}
function vpMove(c,dt){ /* 사건에 나오는 사람의 걸음 */
 if(sly.s===0){c.act=null;c.chatWith=null;c.path=null;c.vx*=.7;c.vy*=.7;if(dist(c,player)<200)c.face=Math.atan2(player.y-c.y,player.x-c.x);if((sly.sayT-=dt)<=0){sly.sayT=rand(6,9);if(inView(c.x,c.y,0))floater(c.x,c.y-90,pick(VP_T0),"#fff");}return true;}
 if(sly.s===1&&sly.ps){c.vx=c.vy=0;c.face=Math.PI/2;return true;}
 if(sly.s!==2)return false;c.act=null;c.chatWith=null;c.panic=0;
 const g=sly.g;sly.t2=(sly.t2||0)+dt;if(!sly.P||!sly.P.length||(sly.pt-=dt)<=0){sly.pt=9;sly.P=clickPath(g.x,g.y,c);}
 while(sly.P.length>1&&Math.hypot(sly.P[0].x-c.x,sly.P[0].y-c.y)<16)sly.P.shift();const w=sly.P[0]||g,ox=c.x,oy=c.y;slyWalk(c,w.x,w.y,104,dt);if(sly.P.length===1&&Math.hypot(w.x-c.x,w.y-c.y)<14)sly.P=[];
 if(Math.hypot(c.x-ox,c.y-oy)<12*dt){if((sly.sk=(sly.sk||0)+dt)>1.5){sly.sk=0;sly.P=null;const o={x:c.x+rand(-60,60),y:c.y+rand(-60,60)};collide(o,14);c.x=o.x;c.y=o.y;}}else sly.sk=0;
 const D=dist(c,player);if(Math.hypot(g.x-c.x,g.y-c.y)<46||sly.t2>95&&!inView(c.x,c.y,40)){citizens=citizens.filter(o=>o!==c);sly.a=null;vpHere("🏢 <b>"+sly.H.name+" "+sly.f+"층</b>으로 올라갔다");return true;}
 if(D<125&&stealthT<=0&&sly.t2>6){if((sly.sus=(sly.sus||0)+dt)>1.6){slyBolt(c,0);return true;}if(!sly.w1&&sly.sus>.5){sly.w1=1;floater(c.x,c.y-90,"…누가 따라오나?","#ffd9d9");}}else sly.sus=Math.max(0,(sly.sus||0)-dt*.6);
 if(D>980){if((sly.far=(sly.far||0)+dt)>6){slyReset();toast("💨 수거책을 놓쳤다"+(bank.vl?"<br>빼앗긴 돈은 다음에 다시 찾을 수 있다":""),3400);}}else sly.far=0;return true;}
function vpHere(m){sly.s=3;sly.ps=null;sly.mk=vpFront(sly.H);sly.end=600;toast(m+"<br>"+spotTxt(sly.mk)+"건물 앞에서 따라 올라가자",5200);updateHUD();}
function vpSpawn(){ /* 은행 앞 세 사람 가운데 한 사람만 수거책 */
 const p=sly.mk;sly.ps=[0,1,2].map(i=>{const c=Object.assign(makeCitizen(),{x:p.x+(i-1)*84,y:p.y+(i%2)*30,umbrella:false,enc:null});collide(c,14);citizens.push(c);return c;});
 sly.a=slyMe(sly.ps[irand(0,2)],"vp");sly.w=5;sly.sayT=1.2;}
function vpStep(dt){ /* slyTick에서 부른다 */
 if(sly.s===4){if((sly.end-=dt)<=0){slyReset();toast("💨 멀리 달아났다",2400);return;}if(!inInterior&&!inStation&&!sly.a){const c=Object.assign(makeCitizen(),{x:player.x+pick([-1,1])*130,y:player.y+50,sprite:sly.sp||"cit0",fk:sly.fk||null,_fs:sly.sp||"cit0",enc:null,_sly:"vp"});collide(c,14);citizens.push(c);slyBolt(c,0,1);toast("🏃 <b>저기 돈 가방을 들고 뛴다!</b>",2400);}return;}
 if((sly.end-=dt)<=0){const s=sly.s;slyReset();if(s)toast("💨 전화 사기 조직이 자리를 옮겼다",3000);return;}
 if(!sly.s){if(player.inCar||wanted>0)slyReset(60,120);return;}
 if(sly.s===1&&!inInterior&&!inStation){const D=dist(sly.mk,player);if(!sly.ps){if(D<640&&!inView(sly.mk.x,sly.mk.y,60)||D<300)vpSpawn();return;}
  if(D>560)return;if((sly.sayT-=dt)<=0){sly.sayT=2.1;const o=pick(sly.ps.filter(c=>c!==sly.a));if(o)floater(o.x,o.y-90,pick(["비밀번호가 뭐였더라","월급 들어왔다","응, 은행 앞이야"]),"#fff");}
  if((sly.w-=dt)<=0){const c=sly.a;floater(c.x,c.y-92,pick(["네, 방금 다 뽑았어요. 지금 올라갈게요","실장님, 현금 찾았습니다. 갑니다"]),"#ffe08a");sly.ps.forEach(o=>{o.needPath=true;o.wait=rand(1,4);});sly.ps=null;sly.mk=null;sly.s=2;sly.g=vpFront(sly.H);sly.t2=0;sly.end=240;toast("👀 <b>저 사람이다.</b> 너무 가까이 가지 말고 뒤따라가자",3800);updateHUD();}}
 else if(sly.s===3&&inInterior&&interiorNPCs.some(n=>n._vp)&&(sly.sayT=(sly.sayT||0)-dt)<=0){sly.sayT=rand(2.4,4);const n=pick(interiorNPCs.filter(n=>n._vp&&!n._vb&&!n.dead));if(n)floater(n.x,n.y-90,pick(VP_TW),"#fff");}}
const vpDoor=()=>sly.k==="vp"&&sly.s===3&&sly.mk&&!player.inCar&&Math.hypot(sly.mk.x-player.x,sly.mk.y-player.y)<84?{label:"E 🏢 "+sly.f+"층으로 따라 올라가기",x:sly.mk.x,y:sly.mk.y,fn:()=>{const b=sly.H;if(b.fire>0){toast("🔥 건물에 불이 났다",2200);return;}interiorReturn={x:player.x,y:player.y};enterInterior({kind:"lobby",zoo:null,name:b.name,shopKey:b.name+"|"+b.x+"|"+b.y,price:0,heal:0,brand:null,floor:sly.f},true);toast("🏢 <b>"+b.name+" "+sly.f+"층</b><br>평범한 사무실 같은데, 모두 은행원처럼 통화하고 있다",4400);}}:null;
function vpRoom(d){if(!d||sly.k!=="vp"||sly.s!==3||d.kind!=="lobby"||d.shopKey!==sly.H.name+"|"+sly.H.x+"|"+sly.H.y||(d.floor||1)!==sly.f)return;const L=interiorNPCs.filter(n=>!n.hostileKind);L.forEach(n=>{n._vp=1;n._sly="vp";n.stay=true;n.wait=999;fkSet(n,pick(["office-f","store"]));});const b=L.find(n=>/팀장|임원|대표/.test(n.role||""))||L[L.length-1];if(b){b._vb=1;b.role="실장";fkSet(b,"bankm");}}
const vpSum=()=>Math.round(sly.m*3/1e4)*1e4;
function vpTalk(n){player.face=Math.atan2(n.y-player.y,n.x-player.x);const P=(t,B)=>{openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>💬 '+(n._vb?"실장":"직원")+'</h2><div class="sk">“'+t+'”</div>'+B.map((b,i)=>'<button class="dBtn'+(b.g?" gold":"")+'" data-vb="'+i+'">'+b.t+'</button>').join(""));$("uiClose").onclick=closePanel;$("uiCard").querySelectorAll("[data-vb]").forEach(e=>e.onclick=()=>{const f=B[+e.dataset.vb].f;closePanel();f();});};
 if(!n._vb){P(pick(["네, 고객님, 잠시만요… 어떻게 오셨어요? 여기는 <b>평범한 회사</b>인데요.","저는 시키는 대로 전화만 했어요. 돈은 전부 <b>실장님</b>이 갖고 있어요."]),[{t:"알겠어요",f:()=>{}}]);return;}
 const V=vpSum(),own=bank.vl||0;P("…여기까지 어떻게 왔어요? 하, 좋아요. 금고에 <b>"+wonKo(V)+"</b> 있습니다. 어떻게 할까요?"+(own?"<br><br>아, 장부를 보니 당신이 보낸 <b>"+wonKo(own)+"</b>도 여기 있네요.":""),[
  {t:"🚔 경찰에 모두 넘긴다 (사례금 "+wonKo(SLY_PAY*2)+")",g:1,f:()=>vpDo("cop",n)},{t:"🙏 속은 사람들에게 돈을 돌려준다",f:()=>vpDo("back",n)},{t:"💰 금고의 돈을 내가 챙긴다 (+"+wonKo(V)+")",f:()=>vpDo("take",n)},{t:"조금 더 둘러본다",f:()=>{}}]);}
function vpDo(k,n){if(sly.k!=="vp"||sly.s!==3||!interiorNPCs.includes(n)||n.dead)return;sly.ch=k;
 if(k!=="take"&&Math.random()<.45){sly.s=4;sly.mk=null;sly.a=null;sly.sp=n.sprite;sly.fk=n.fk;sly.end=45;interiorNPCs=interiorNPCs.filter(o=>o!==n);beep(300,.2,"sawtooth",.05);toast("🏃 <b>실장이 돈 가방을 들고 문으로 뛰었다!</b><br>밖으로 쫓아 나가자",4200);updateHUD();return;}vpWin();}
function vpWin(){const k=sly.ch,V=vpSum(),own=bank.vl||0;bank.vl=0;player.money+=own;const mine=own?"<br>빼앗겼던 내 돈 <b>+"+wonKo(own)+"</b>도 되찾았다":"";interiorNPCs=interiorNPCs.filter(n=>!n._vp);
 if(k==="take"){player.money+=V;addKarma("bad","scam");vpRv=rand(150,280);toast("💰 <b>+"+wonKo(V)+"</b>을 챙겼다. 조직이 가만있지 않을 것이다"+mine,5000);}
 else if(k==="back"){addKarma("good","loot");vpBox().g={d:Date.now()+rand(6,14)*6e4,v:Math.round(V*.35/1e4)*1e4};toast("🙏 <b>속은 사람들이 돈을 돌려받았다</b>"+mine,5000);news("속보: 전화 사기로 빼앗긴 돈이 피해자들에게 돌아갔습니다. 도와준 사람은 이름을 밝히지 않았습니다.");}
 else{player.money+=SLY_PAY*2;addKarma("good","robber");toast("🚔 <b>전화 사기 조직을 경찰에 넘겼다</b><br>사례금 <b>+"+wonKo(SLY_PAY*2)+"</b>"+mine,5000);news("속보: "+sly.H.name+"에 숨어 있던 전화 사기 조직이 붙잡혔습니다.");}
 sCoin();slyReset();saveGame(true);}
function vpCatch(c){c._run=null;c.vx=c.vy=0;burst(c.x,c.y-30,"#ffd60a",20,180);const cuf=()=>{c._sly=null;c._cuf={why:"전화 사기"};lawIn(c);};
 if(sly.ch){knDlg(c,{sub:"🖐 붙잡았다 · 전화 사기 조직 실장",t:"헉… 헉… 알았어요. 돈 가방, 여기 있어요.",btns:[{t:sly.ch==="cop"?"🚔 경찰에 넘긴다":"🙏 돈을 돌려주러 간다",g:1,fn:()=>{closePanel();if(sly.k!=="vp"||!sly.ch)return;cuf();vpWin();}}]});return;}
 let done=0;const one=f=>()=>{if(done)return;done=1;closePanel();f();};
 knDlg(c,{sub:"🖐 붙잡았다 · 수거책",t:"저는 돈만 옮겼어요! 시키는 사람은 따로 있어요.",btns:[{t:"🏢 사무실이 어디인지 말하게 한다",g:1,fn:one(()=>{cuf();sly.a=null;vpHere("🏢 “<b>"+sly.H.name+" "+sly.f+"층</b>이에요. 진짜예요!”");})},
  {t:"🚔 여기서 경찰에 넘기고 끝낸다 (사례금 "+wonKo(SLY_PAY)+")",fn:one(()=>{cuf();player.money+=SLY_PAY;addKarma("good","robber");toast("🚔 수거책을 넘겼다. 사례금 <b>+"+wonKo(SLY_PAY)+"</b>",3200);slyReset();saveGame(true);})}]});}
function vpHud(){const g=" <button type='button' class='dgQuit' data-nav='kn'>길안내</button>",x=" <button type='button' class='dgQuit' data-nav='knx'>그만</button>";
 if(sly.s===1&&sly.mk)return"<br>🏦 "+spotTxt(sly.mk)+"<b>돈 뽑는 사람</b> 찾기"+g+x;if(sly.s===2&&sly.a){const D=dist(sly.a,player),n=D<170,f=D>720;return"<br>👀 "+spotTxt(sly.a)+"<b>뒤쫓기</b> · <b style=\"color:"+(n||f?"#ff8fa3":"#4ade80")+"\">"+(n?"너무 가깝다":f?"너무 멀다":"거리 좋음")+"</b>"+x;}
 if(sly.s===3)return"<br>🏢 "+(inInterior?"<b>실장</b>과 이야기하기":spotTxt(sly.mk)+"<b>"+sly.H.name+" "+sly.f+"층</b>"+g)+x;return"";}
