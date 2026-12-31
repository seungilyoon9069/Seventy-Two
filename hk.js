/* ===== 숨은 이야기: 주인 없는 물건 =====
   앉거나 자판기·가게를 쓰다가 우연히 단서를 찾으면 열린다. 공지하지 않는다.
   story.hc 나온 사건 수(열 번째면 실패) · story.hk {s 단계, c 세부, k 첫 단서, p 살필 곳} · hkR 저장하지 않는 것 */
let hkR={};
const HK_PART=["발","손","팔","다리","머리카락","허리","엉덩이","가슴","머리","눈"],HK_N=10,HK_AT=["종로","한남동","서울역","왕십리","압구정","동대문","남산","잠실","신림","광화문"];
const hkNews=n=>HK_AT[n-1]+"에서 "+(n===1?"20대 여성이 변사체로 발견됐습니다. 신체 일부가 사라졌습니다.":n===2?"또 20대 여성이 변사체로 발견됐습니다. 수법이 같습니다. 이번에는 "+HK_PART[1]+"이 사라졌습니다.":"20대 여성 피해자가 또 나왔습니다. 벌써 "+n+"명째입니다. 이번에 사라진 것은 "+HK_PART[n-1]+"입니다.");
const HK_WAIT=4; /* 단서를 찾기 전에는 네 번째 사건에서 멈춰 기다린다 */
const HK_CLUE={blood:["🩸","핏자국",{sit:"앉은 자리 모서리에 <b>핏자국</b>이 있다. 닦아 낸 흔적인데 아직 다 마르지 않았다.",vend:"자판기 버튼에 <b>핏자국</b>이 묻어 있다. 누군가 급하게 누르고 간 것 같다.",shop:"계산대 아래에 <b>핏자국</b>이 점점이 떨어져 있다. 직원은 모르는 눈치다."}],
 ear:["💧","귀걸이 한 짝",{sit:"앉은 자리 틈에서 <b>귀걸이 한 짝</b>이 나왔다. 고리에 피가 묻어 있다.",vend:"거스름돈 나오는 곳에 동전 대신 <b>귀걸이 한 짝</b>이 들어 있다. 고리에 피가 묻어 있다.",shop:"진열대 밑에서 <b>귀걸이 한 짝</b>을 밟았다. 고리에 피가 묻어 있다."}],
 btn:["🔘","뜯긴 단추",{sit:"앉은 자리 밑에 <b>뜯긴 단추</b>가 떨어져 있다. 실에 긴 머리카락이 엉켜 있다.",vend:"자판기 옆에 <b>뜯긴 단추</b>가 떨어져 있다. 실에 긴 머리카락이 엉켜 있다.",shop:"바닥에 <b>뜯긴 단추</b>가 떨어져 있다. 실에 긴 머리카락이 엉켜 있다."}],
 rcp:["🧾","찢어진 영수증",{sit:"앉은 자리에 <b>찢어진 영수증</b>이 끼어 있다. 새벽 3시에 산 물건이 표백제 스무 통이다.",vend:"자판기 옆에 <b>찢어진 영수증</b>이 붙어 있다. 새벽 3시에 산 물건이 표백제 스무 통이다.",shop:"내 영수증 뒤에 <b>찢어진 영수증</b>이 딸려 나왔다. 새벽 3시에 산 물건이 표백제 스무 통이다."}]};
const HK_WIT=[3400,1640],HK_PATH=[[2480,2040],[3400,1640],[4080,1360]],HK_END=[3450,4850];
const HK_FIND=["👣 진흙 위에 <b>구두 발자국</b>이 찍혀 있다. 아주 비싼 구두다","🧴 풀숲에 빈 <b>표백제 통</b>이 버려져 있다","🔗 돌 틈에서 <b>맞춤 커프스단추</b>를 찾았다. 피가 묻어 있다"];
const HK_T=[,"단서가 나온 곳 둘레를 살펴라","종로의 <b>노점상</b>에게 그날 밤 일을 물어라","노점상을 노리는 <b>검은 양복</b>들을 막아라","청계천에서 <b>검은 정장의 남자</b>를 멀리서 따라가라","남산공원에서 <b>범인</b>을 잡아라. 마지막 조각이 채워지기 전에"];
const HK_EV=["맞춤 커프스단추","노점상의 진술","작업실의 마네킹"];
const HK_COP={sprite:"cop-detective",name:"윤서연",sub:"📞 강력계 형사"};
function hkLoad(d){if(!d||typeof d!=="object"||!(d.s>=1))return null;const s=clamp(d.s|0,1,6),p=(Array.isArray(d.p)?d.p:[]).filter(q=>Array.isArray(q)&&isFinite(q[0])&&isFinite(q[1])).slice(0,3).map(q=>[clamp(+q[0],60,W-60),clamp(+q[1],80,H-60)]);
 while(p.length<3)p.push(EP_PL.gh[1][p.length].slice());return{s:s===3?2:s,c:clamp(d.c|0,0,2),k:HK_CLUE[d.k]?d.k:"ear",p,on:d.on?1:0,n:clamp(d.n|0,1,9)};}
const hkBoard=()=>story.hc>0&&!(story.hk&&story.hk.s>5)?["📺 뉴스 속보",story.hc===1?"20대 여성 변사체 발견":"20대 여성 "+story.hc+"번째 피해, 수법 동일"]:null;
const hkPanel=()=>$("uiPanel").style.display==="flex";
const hkCalm=()=>mode==="play"&&!player.dead&&!player.jailed&&!player.prison&&!trial&&!(wanted>0)&&!stBusy()&&!race;
function hkFind(w){ /* 앉기·자판기·가게: 가끔 단서가 눈에 띈다 */
 if(story.hk||!story.hc||hkR.f||timeNow<(hkR.cd||0)||!hkCalm())return;hkR.cd=timeNow+20;if(Math.random()<.16)hkR.f={w,k:pick(Object.keys(HK_CLUE)),t:1.6};}
function hkShow(f){const C=HK_CLUE[f.k];beep(196,.35,"triangle",.04);
 openPanel('<div class="dlg"><div class="dlgPortrait" style="display:flex;align-items:center;justify-content:center;font-size:64px">'+C[0]+'</div><div class="dlgBody"><span class="dlgName">???</span><div class="dlgText">'+C[2][f.w]+'</div><button class="dBtn gold" id="hkA">🔎 챙겨서 살펴본다</button><button class="dBtn" id="hkB">못 본 척한다</button></div></div>');
 $("hkB").onclick=closePanel;$("hkA").onclick=()=>{closePanel();if(!story.hk)hkOpen(f.k);};}
function hkOpen(k){const o=inInterior?interiorReturn:inStation?surfaceReturn:player,p=[];
 for(let i=0;i<30&&p.length<3;i++){const q=knSpot(150,430,o.x,o.y);if(i>20||p.every(a=>Math.hypot(a[0]-q.x,a[1]-q.y)>140))p.push([q.x,q.y]);}
 story.hk={s:1,c:0,k,p,on:0};hkR={nu:hkR.nu,nt:hkR.nt,w:1.4};enemies.forEach(e=>{if(e.sub==="killer"&&e.kno===3&&!e.dead&&!isThrall(e)){e._gone=true;e._run=Math.max(e._run||0,8);}});
 beep(220,.5,"sine",.05);toast("🕯 <b>히든 스토리 「주인 없는 물건」</b>",4200);updateHUD();saveGame(true);}
function hkGo(n){const q=story.hk;q.s=n;q.c=0;q.on=0;hkR={nu:hkR.nu,nt:hkR.nt,w:1.6};sCoin();updateHUD();saveGame(true);}
const HK_CALL={1:()=>["이 "+HK_CLUE[story.hk.k][1]+", 어디서 찾았어요? <b>뉴스에 나온 피해자</b>의 것일 수도 있어요.","위에서는 전부 사고라고 덮으래요. 그런데 수법이 똑같아요. 스무 살 갓 넘은 사람들만, <b>한 부위씩</b> 사라졌다고요.","찾은 곳 둘레를 조용히 살펴봐 주세요. 이 일은 우리 둘만 아는 걸로 해요."],
 2:()=>["커프스단추요? 이건 <b>한 벌에 수억 하는 맞춤 정장</b>에만 다는 거예요. 증거 하나 확보.","그날 밤 종로에서 장사하던 <b>노점상</b>이 뭔가 봤다는데, 저한테는 입을 꾹 닫아요. 당신이 가 보세요."],
 4:()=>["검은 정장, 돈으로 입을 막는 남자… 짚이는 사람이 있어요. 하지만 이름을 말할 단계는 아니에요.","오늘 밤 <b>청계천</b>을 지나간대요. 멀리서 따라가세요. <b>너무 가까이 가면 들켜요.</b>"],
 5:()=>["마네킹이라니… <b>사람에게서 하나씩 가져다 맞추고 있었던 거예요.</b> 다 채워지면 그자는 사라질 거예요.","증거 셋이면 이제 돈으로도 못 빠져나가요.","범인은 <b>수천억 자산가</b>예요. 낮에는 기부 천사, 밤에는 <b>연쇄살인범</b>. 처음부터 한 사람 짓이었어요.","영장 나왔습니다. <b>남산공원</b>에 있어요. 쓰러뜨리면 우리가 수갑을 채울게요."]};
function hkTick(dt){
 if(mode!=="play")return;const q=story.hk,panel=hkPanel();
 if(q&&q.s>5){const i=jailed.findIndex(j=>j.hk);if(i<0&&!enemies.some(e=>e._hk&&!e.dead)){const F=FOLK8["n-killer3"];if(F&&!F.im)folkLoad(F,"n-killer3");jailed.push({e:null,why:"연쇄 살인",sprite:"killer3",fk:"n-killer3",_fs:"killer3",name:KILLERS[3].name,until:Infinity,hk:1});}else if(i>=0&&i<jailed.length-5)jailed.push(jailed.splice(i,1)[0]);
  if(hkR.end>0&&!panel&&(hkR.end-=dt)<=0&&!player.dead)hkLast();return;}
 /* 사건 뉴스: 전광판과 짧은 속보 */
 if((q?q.s<6:(story.hc|0)<HK_WAIT)&&!panel&&hkCalm()&&!enemies.some(e=>e._hk==="wait"||e._hk==="boss")&&(hkR.nt=(hkR.nt===undefined?story.hc?160:80:hkR.nt)-dt)<=0){const n=story.hc=(story.hc|0)+1;hkR.nt=q?150:rand(200,300);hkR.nu=timeNow+70;beep(740,.12,"square",.03);
  if(n>=HK_N){hkLost();return;}toast("📺 <b>뉴스 속보</b><br>"+hkNews(n)+(q&&n===HK_N-1?"<br><b>이제 한 조각만 남았다!</b>":""),6000);updateHUD();saveGame(false);}
 if(hkR.f&&!panel&&hkCalm()&&(hkR.f.t-=dt)<=0){const f=hkR.f;hkR.f=null;hkShow(f);return;}
 if(!q)return;if(hkR.w>0)hkR.w-=dt;if(!hkCalm()&&q.s!==5&&q.s!==3)return;
 if(!q.on&&HK_CALL[q.s]){if(hkR.w>0||panel||!hkCalm())return;const s=q.s;hkR.w=2;storyDlg({...HK_COP,lines:HK_CALL[s](),end:()=>{if(story.hk&&story.hk.s===s){story.hk.on=1;hkR.w=0;updateHUD();saveGame(true);}}});return;}
 if(inInterior||inStation||player.dead||player.jailed)return;
 const D=p=>Math.hypot(player.x-p[0],player.y-p[1]);
 if(q.s===1){const p=q.p[q.c];if(p&&D(p)<(player.inCar?120:70)){burst(p[0],p[1]-10,"#ff5a64",24,190);beep(520+q.c*120,.12,"triangle",.05);const m=HK_FIND[q.c];q.c++;if(q.c>2){hkGo(2);m&&toast(m+"<br>📁 증거 1/3 확보",5200);}else{toast(m,4600);updateHUD();}}return;}
 if(q.s===2){if(D(HK_WIT)<1300&&!stOut("hk-w")&&!(hkR.w>0)){hkR.w=2;stPut("hk-w",HK_WIT[0],HK_WIT[1],"talk",true);}return;}
 if(q.s===3){const G=["hk-g1","hk-g2"];if(!hkR.g)hkR.g={};if(D(HK_WIT)>1700){hkR.g=null;q.s=2;updateHUD();return;}
  G.forEach(id=>{const e=hkR.g[id];if(!e||!e.dead&&(!enemies.includes(e)||e._st!=="foe"))hkR.g[id]=stPut(id,HK_WIT[0],HK_WIT[1],"foe",false);});
  if(G.every(id=>hkR.g[id]&&hkR.g[id].dead)&&!panel)hkSaid("이 사람들, 당신이 다 쫓아냈어? …좋아. 이제 안 무서워. 말할게.");return;}
 let e=enemies.find(e=>e._hk&&!e.dead&&!isThrall(e))||null;
 if(q.s===4&&!e&&!(hkR.w>0)){const a=HK_PATH[0],d=D(a);if(d<1000){if(d<240){if(!(hkR.hn>timeNow)){hkR.hn=timeNow+7;toast("👀 여기는 너무 가깝다. <b>몇 걸음 떨어져서</b> 기다리자",3000);}return;}
   e=makeKiller(3,a[0],a[1]);e._hk="tail";e._pi=1;e.hp=e.maxhp;enemies.push(e);toast("🕴 <b>검은 정장의 남자가 나타났다</b><br>너무 가까이 붙지 말고 따라가자",4200);}}
 if(q.s===5){if(!e&&D(HK_END)<520&&!panel&&!player.inCar&&!(hkR.w>0)){e=makeKiller(3,HK_END[0],HK_END[1]);nvFix(e);e._hk="wait";e.maxhp=e.hp=Math.round(1100+player.level*90);enemies.push(e);
   storyDlg({sprite:"killer3",name:"검은 정장의 남자",sub:"수천억 자산가",lines:["제 물건을 모으고 다니는 사람이 당신이군요. <b>전부 돌려받고 싶은데.</b>","얼마면 됩니까? 10억? 100억? 다들 그쯤이면 입을 닫던데요.","…안 통하는군요. 그럼 당신도 <b>사라지면</b> 되겠네요."],end:()=>{hkR.go=1;}});return;}
  if(e&&e._hk==="wait"&&!panel){e._hk="boss";outKiller(e);e._tgt=player;}
  if(e&&!e._cuf&&D([e.x,e.y])>1500){enemies=enemies.filter(o=>o!==e);hkR.w=3;}}}
/* 숨은 작업실: 채워진 곳은 색이 있고, 비어 있는 곳은 점선이다 */
function hkDoll(){const n=clamp(story.hc|0,0,HK_N),on=k=>HK_PART.indexOf(k)<n,A=k=>on(k)?'fill="#e8dcc8" stroke="#6b5f4e" stroke-width="2"':'fill="none" stroke="#8a7f9a" stroke-width="2" stroke-dasharray="4 4"';
 const eye=on("눈")?'#2a2230':'#8a7f9a',svg='<svg viewBox="0 0 120 220" style="width:100%;height:100%;background:#17121f"><path d="M42 34Q40 8 60 8Q80 8 78 34L82 62L72 56V30H48V56L38 62Z" '+A("머리카락")+'/><ellipse cx="60" cy="34" rx="14" ry="18" '+A("머리")+'/><circle cx="54" cy="33" r="2.6" fill="none" stroke="'+eye+'"/><circle cx="66" cy="33" r="2.6" fill="none" stroke="'+eye+'"/><path d="M42 58H78L75 88H45Z" '+A("가슴")+'/><path d="M46 90H74L72 108H48Z" '+A("허리")+'/><path d="M46 110H74L80 130H40Z" '+A("엉덩이")+'/><path d="M38 60L30 106H38L43 80Z M82 60L90 106H82L77 80Z" '+A("팔")+'/><ellipse cx="33" cy="115" rx="5" ry="7" '+A("손")+'/><ellipse cx="87" cy="115" rx="5" ry="7" '+A("손")+'/><path d="M41 133H58L55 192H46Z M62 133H79L74 192H65Z" '+A("다리")+'/><path d="M45 195H55V204H38Z M65 195H75L82 204H65Z" '+A("발")+'/><path d="M60 204V216M40 216H80" stroke="#6b5f4e" stroke-width="3"/></svg>';
 beep(98,.7,"sine",.06);openPanel('<div class="dlg"><div class="dlgPortrait" style="background:#17121f">'+svg+'</div><div class="dlgBody"><span class="dlgName">숨은 작업실</span><div class="dlgText">남자가 나온 셔터 안쪽에 불이 켜져 있다. 한가운데 <b>만들다 만 마네킹</b>이 서 있다.<br><br>채워진 조각 <b>'+n+'/'+HK_N+'</b> · 빈 자리: '+(HK_PART.slice(n).join(", ")||"없음")+'<br><br>벽에는 이렇게 적혀 있다. “<b>마지막은 눈.</b>”</div><button class="dBtn gold" id="hkD">📁 사진을 찍는다 · 증거 3/3 확보</button></div></div>');$("hkD").onclick=closePanel;}
function hkLost(){ /* 열 조각이 모두 채워졌다: 처음부터 다시 찾을 수 있다 */
 enemies.forEach(e=>{if(/^hk-/.test(e.stId||""))e._st="gone";});enemies=enemies.filter(e=>!e._hk||isThrall(e));story.hk=null;story.hc=0;hkR={nt:420};
 beep(80,.9,"sawtooth",.05);toast("🕯 <b>마지막 조각이 채워졌다</b><br>범인은 완성된 마네킹과 함께 사라졌다. 언젠가 또 단서가 나올지도 모른다",7000);updateHUD();saveGame(true);}
/* 이야기 속 범인의 움직임. true면 여기서 끝 */
function hkMove(e,d,dt,finish){
 if(e._hk==="boss"){e._run=0;e._ran=e._gone=false;e._fightT=0;if(!player.dead&&!player.jailed&&stealthT<=0&&!player.inCar){e._tgt=player;playerMoveT=timeNow;}return false;}
 e.aggro=false;
 if(e._hk==="tail"){const P=HK_PATH[e._pi],L=Math.hypot(P[0]-e.x,P[1]-e.y);
  if(d<135)e._sp=(e._sp||0)+dt;else e._sp=Math.max(0,(e._sp||0)-dt*.6);
  if(d<200&&!(e._sy>timeNow)){e._sy=timeNow+2.6;floater(e.x,e.y-104,"…누가 있나?","#ff8fab");}
  if(e._sp>.8){hkBust(e,"들켰다!");return false;}
  if(L<34){if(e._pi<HK_PATH.length-1)e._pi++;else{if(d<760){e._hk=0;e._gone=true;e._run=8;hkGo(5);hkR.w=2.5;hkDoll();return false;}}}
  if(d<640){steer(e,P[0],P[1],96,dt);const m=Math.hypot(e.x-(e._lx||0),e.y-(e._ly||0));if((e._lt=(e._lt||0)+dt)>2){if(m<30)nvFix(e),e._k=(e._k||0)+1;else e._k=0;if(e._k>1&&L>40){e.x+=(P[0]-e.x)/L*70;e.y+=(P[1]-e.y)/L*70;nvFix(e);}e._lt=0;e._lx=e.x;e._ly=e.y;}}
  else{e.vx*=.8;e.vy*=.8;}
  finish(14);return true;}
 e.vx*=.8;e.vy*=.8;if(e._hk==="wait")e.face=Math.atan2(player.y-e.y,player.x-e.x);finish(14);return true;}
function hkBust(e,m){e._hk=0;e._gone=true;e._run=8;hkR.w=9;toast("👁 <b>"+m+"</b><br>남자가 사라졌다. 잠시 뒤 청계천에서 다시 기다려 보자",4200);}
function hkHit(e,mine){ /* 맞았을 때. true면 쓰러지지 않는다 */
 if(e._hk==="tail"){e.hp=e.maxhp;if(mine)hkBust(e,"증거도 없이 손을 댔다!");return true;}
 if(e._hk!=="boss"){e.hp=Math.max(e.hp,e.maxhp*.3);return true;}
 if(e.hp>e.maxhp*.3)return false;hkCaught(e);return true;}
function hkCaught(e){ /* 수갑을 채워 영영 가둔다 */
 e.hp=e.maxhp*.3;e._hk="end";e._run=0;e._tgt=null;const q=story.hk,n=q.s<6;q.s=6;q.on=1;shake=6;burst(e.x,e.y-30,"#ff5a64",40,260);
 const ok=p=>!p.dead&&!p.chase&&!p.soldier&&!p.swat&&!p.boss&&!p.npcId&&!p._esc&&!p.prisonGuard&&!p.tempGuard&&!isThrall(p),p=police.filter(ok).sort((a,b)=>dist(a,e)-dist(b,e))[0];
 if(p){if(dist(p,e)>120){p.x=e.x+54;p.y=e.y+10;p.path=null;p.patrol=null;collide(p,14);}if(!lawBust(e,p))lawIn(e);}else lawIn(e);
 if(n){q.n=clamp(story.hc|0,1,HK_N-1);player.maxhp+=hkPay(q.n);player.hp=player.maxhp;gainExp(900);addKarma("good","killer");hkR.end=3.2;}
 news("속보: 연쇄 살인 사건의 범인이 체포됐습니다. 범인은 수천억 자산가로 밝혀졌습니다.");exposedBillboard=null;toast("🚔 <b>사이코패스 살인마를 잡았다!</b>",4200);updateHUD();saveGame(true);}
const hkPay=n=>50+(HK_N-1-n)*10; /* 조각이 적을 때 잡을수록 크다 */
function hkLast(){storyDlg({...HK_COP,lines:["변호사만 스무 명을 불렀는데, 판사가 보석을 거절했어요. <b>평생 못 나옵니다.</b>","피해자 가족들이 물건을 돌려받았어요. 이제 <b>주인 없는 물건</b>이 아니에요.","당신이 그 단서를 지나쳤다면 아무도 몰랐을 거예요. 고마워요."],
 end:()=>{sCoin();toast("🕯 <b>히든 스토리 「주인 없는 물건」 끝</b><br>칭호 <b>마지막 조각을 막은 자</b> · 최대 체력 +"+hkPay(story.hk.n),7000);}});}
function hkSaid(first){const w=stOut("hk-w");storyDlg({sprite:"cit4",name:"안기태",sub:"종로 노점상",lines:[first,"<b>검은 정장</b>을 입은 젊은 남자였어. 여자를 부축하는 줄 알았는데… 발이 끌리고 있더라고.","눈이 마주치니까 웃으면서 돈다발을 주더라. 밤마다 <b>청계천</b> 쪽에서 걸어와."],end:()=>{if(!story.hk||story.hk.s<2||story.hk.s>3)return;if(w)w._st="gone";hkGo(4);toast("📁 <b>노점상의 진술</b> · 증거 2/3 확보",4600);}});}
function hkWit(){const q=story.hk;if(!q||q.s!==2||!q.on){storyDlg({sprite:"cit4",name:"노점상",lines:[SFOLK["hk-w"].line]});return;}
 storyDlg({sprite:"cit4",name:"노점상",sub:"종로 골목",lines:["그날 밤? …난 아무것도 못 봤어. 가 봐, 장사해야 돼.","…그 사람이 준 돈이 얼만지 알아? 입 열면 나도 <b>사라진다고.</b>"],btns:[
  {t:"💰 1,000만 원을 주고 떠나게 돕는다",fn:()=>{if(player.money<10000000){toast("💰 돈이 모자란다",2200);return;}player.money-=10000000;updateHUD();closePanel();hkSaid("이 돈이면 고향에 갈 수 있겠네. …좋아, 딱 한 번만 말할게.");}},
  {t:"🛡 “제가 지켜 드릴게요”",fn:()=>{closePanel();if(q.s!==2)return;q.s=3;hkR.g=null;toast("🕴 <b>검은 양복들이 다가온다!</b><br>노점상을 지켜라",4200);updateHUD();}},{t:"나중에",fn:closePanel}]});}
function hkSpot(){const q=story.hk;if(!q||q.s>5||!q.on&&q.s!==3||inInterior||inStation)return null;const F=p=>({x:p[0],y:p[1],flag:true});
 if(q.s===1)return q.p[q.c]?F(q.p[q.c]):null;if(q.s===2)return stOut("hk-w")||F(HK_WIT);if(q.s===3)return Object.values(hkR.g||{}).find(e=>e&&!e.dead)||F(HK_WIT);
 return enemies.find(e=>e._hk&&!e.dead)||F(q.s===4?HK_PATH[0]:HK_END);}
function hkNav(){const p=hkSpot();if(!p)return;const q=story.hk;if(q.s===4){if(!p.flag){toast("👀 직접 걸어서 멀리 떨어져 따라가자",2600);return;}startAutoNav({x:p.x-330,y:p.y+40,label:"청계천"});return;}
 startAutoNav({x:p.x,y:p.y+(p.flag?0:44),who:p.flag?null:p,label:["","단서가 나온 곳","노점상","노점상","","남산공원"][q.s]});}
function hkHud(){const q=story.hk;if(!q||q.s>5)return"";if(!q.on&&q.s!==3)return"";const p=hkSpot(),t=q.s===4&&p&&!p.flag;
 return"<br>🕯 "+hkLeft()+" · "+spotTxt(p)+HK_T[q.s]+(q.s===1?" <b>"+q.c+"/3</b>":"")+(p&&!t&&q.s!==3?" <button type='button' class='dgQuit' data-nav='hk'>길안내</button>":"");}
const hkLeft=()=>story.hk.s>4?"🪆 마네킹 <b>"+story.hc+"/"+HK_N+"</b>":"📺 피해자 <b>"+story.hc+"명</b>"; /* 작업실을 찾기 전에는 무엇을 모으는지 모른다 */
function hkHtml(){const q=story.hk;if(!q)return"";const n=q.s>4?3:q.s>3?2:q.s>1?1:0;
 return'<div class="gradeTitle" style="color:#ff8a94">🕯 히든 스토리 「주인 없는 물건」</div><div class="sk" style="text-align:left">'+(q.s>5?"🏅 칭호 <b>마지막 조각을 막은 자</b><br>✅ 조각 "+q.n+"개에서 범인을 잡았다. 범인은 교도소에 있다":HK_T[q.s])+(q.s<6?"<br>"+hkLeft():"")+"<br>"+HK_CLUE[q.k][0]+" 첫 단서: "+HK_CLUE[q.k][1]+"<br>"+HK_EV.map((e,i)=>i<n?"📁 "+e:"▫ ???").join("<br>")+"</div>"+(hkSpot()?'<button class="dBtn" id="hkGo">🕯 길안내</button>':"");}
