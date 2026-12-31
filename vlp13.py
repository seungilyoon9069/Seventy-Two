# 숨은 이야기 새 흐름: 단서 → 노점상 지키기 → 미행 → 외딴 창고 → 전투·조사 → 대저택의 칼 → 범인 확정
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
    def L(head,new): # 한 줄 통째로
        nonlocal s
        assert s.count('\n'+head)==1,(s.count('\n'+head),head);i=s.index('\n'+head)+1;j=s.index('\n',i);s=s[:i]+new+s[j:]
    R('새벽 3시에 산 물건이 표백제 스무 통이다.','새벽 3시에 산 물건이 비닐 한 상자다.',3)
    R('🧴 풀숲에 빈 <b>표백제 통</b>이 버려져 있다','🧤 풀숲에 얇은 <b>가죽 장갑 한 짝</b>이 버려져 있다')
    R('HK_END=[3450,4850];','HK_END=[31134,2835],HK_DEN=[[4215,13668],[4665,13612],[4432,13652]],HK_GT=90;')
    R('를 멀리서 따라가라","남산공원에서 <b>범인</b>을 잡아라. 마지막 조각이 채워지기 전에"]','를 멀리서 따라가라","용문산 대저택 앞에서 기다리는 <b>유영칠</b>을 쓰러뜨려라"]')
    R('"노점상의 진술","짝이 안 맞는 귀걸이들","흙 묻은 열쇠","연못에서 건진 범인의 칼"]','"노점상의 진술","검은 차의 번호와 이름","창고에 숨긴 피해자들의 물건","연못에서 건진 범인의 칼"]')
    R('const q=story.hk,v=q.v|0;return q.s>4?[1,1,1,1,1]:[q.s>1,q.s>3,q.s===4&&v&2,q.s===4&&v&4,0].map(Boolean);}','const q=story.hk;return[q.s>1,q.s>3,q.s>4||q.s===4&&q.c>0,q.s>4||q.s===4&&q.c>1,q.s>5].map(Boolean);}')
    R('iv:s===4?clamp(+d.iv||0,0,HK_ASK):0,n:clamp(d.n|0,1,9)};}','iv:s===4?clamp(+d.iv||0,0,HK_ASK):0,n:clamp(d.n|0,1,9),...(s===4&&(d.c|0)===2&&!(d.iv>0)?{s:5,c:0,on:0}:{})};}')
    R('const hkVl=()=>!!(story.hk&&story.hk.s===4&&story.hk.c>0),','const hkVl=()=>!!(story.hk&&story.hk.s===4&&story.hk.c===2),hkDen=()=>!!(story.hk&&story.hk.s===4&&story.hk.c===1),')
    R(':story.hk.c>1?"<b>용문산 대저택</b>에서 <b>마지막 증거물</b>을 찾아라":"<b>용문산 대저택</b>에 몰래 들어가 증거를 찾아라":HK_T[story.hk.s];',':"<b>용문산 대저택</b>에서 <b>마지막 증거물</b>을 찾아라":hkDen()?"과천의 <b>외딴 창고</b> 둘레를 살펴라 <b>"+(story.hk.f|0)+"/3</b>":HK_T[story.hk.s];')
    R('k===3?!!(story.hk&&story.hk.s>=5)','k===3?!!(story.hk&&(story.hk.s>4||hkVl()))')
    R('if(n&&kKnown(e.kno)&&!(exposedBillboard','if(n&&!e._hk&&kKnown(e.kno)&&!(exposedBillboard')
    R('function lawIn(e){','function lawIn(e){if(e._hk&&story.hk&&story.hk.s<6){e._cuf=null;enemies=enemies.filter(o=>o!==e);return;}')
    R('hkR={nu:hkR.nu,nt:hkR.nt,w:1.6};sCoin();','hkR={nu:hkR.nu,nt:hkR.nt,vq:hkR.vq,w:1.6};sCoin();')
    # 전화
    i=s.index(' 4:()=>hkVl()&&story.hk.c>1?');j=s.index('\nfunction hkTick(dt){',i)
    s=s[:i]+''' 4:()=>hkVl()?["<b>해냈어요!</b> 증거 네 개와 함께 유영칠을 데려왔어요. 지금 <b>광화문 경찰서</b>에서 조사하고 있어요.","그런데 변호사가 벌써 스무 명이에요. <b>20분</b> 안에 결정적인 증거가 안 나오면 풀려나요. 그러면 또 누가 죽어요.","집이 비었어요. <b>용문산 대저택</b>에서 <b>마지막 증거물</b>을 찾아 주세요. 그게 뭔지는 저도 몰라요."]:hkDen()?["그 차, 번호를 조회했어요. 주인 이름은 <b>유영칠</b>. 수천억 자산가예요. 낮에는 기부 천사로 유명한 사람이에요. 이게 세 번째 증거예요.","돈도 집도 다 가진 사람인데, 그 차가 밤마다 <b>과천 들판 끝의 외딴 창고</b>에 섰어요. 문 닫은 지 오래된 농기구 수리점이에요.","거기 뭔가 숨겨 뒀을 거예요. 둘레부터 살펴봐 주세요."]:["검은 정장, 돈으로 입을 막는 남자… 짚이는 사람이 있어요. 하지만 이름을 말할 단계는 아니에요.","오늘 밤 <b>청계천</b>을 지나간대요. 멀리서 따라가세요. <b>너무 가까이 가면 들키고, 너무 멀어지면 놓쳐요.</b>","조심하세요. 우리가 놓칠 때마다 <b>한 명씩</b> 더 당할 거예요."],
 5:()=>story.hk.v?["…풀려났어요. 변호사들이 한 시간도 안 돼서 데리고 나갔어요.","그자가 다시 <b>용문산 대저택</b>으로 돌아갔어요. 한 번 더 쓰러뜨리면 다시 붙잡아 조사할 수 있어요. 집에서 찾은 실마리는 그대로 남아 있어요."]:["피해자들 물건이 맞아요. <b>증거 네 개!</b> 이 정도면 불러서 조사할 수 있어요.","그런데 유영칠이 <b>눈치챘어요.</b> 처음부터 당신이 증거를 모으는 걸 지켜보고 있었던 것 같아요. <b>용문산 대저택</b> 앞에서 당신을 혼자 기다린대요.","산속 외딴집이라 보는 사람도, 신고할 사람도 없어요. 우리도 알 수가 없어요.","쓰러뜨리면 <b>바로 전화 주세요.</b> 증거물과 함께 데려갈게요. 조심하세요."]};
/* 증거가 모일수록 유영칠이 눈치챈다 */
const HK_TXT={2:"“길에 떨어진 물건은 함부로 줍는 게 아닙니다.”",4:"“노점상이 뭐라고 하던가요? 그 사람, 거짓말을 잘해요.”",41:"“오늘 밤길에 누가 따라오더군요. <b>당신이었나요?</b>”<br>🚗 검은 차 한 대가 천천히 지나간다",5:"“제 창고까지 다녀가셨네요. <b>직접 뵙죠.</b>”"};
function hkCase(q){ /* 새 사건: 열 번째면 놓친다 */
 const n=story.hc=(story.hc|0)+1;hkR.nt=q?240:rand(200,300);hkR.nu=timeNow+70;beep(740,.12,"square",.03);
 if(n>=HK_N){hkLost();return;}toast("📺 <b>뉴스 속보</b><br>"+hkNews(n)+(q&&n===HK_N-1?(q.v&8?"<br><b>이제 한 조각만 남았다!</b>":"<br><b>시간이 얼마 남지 않았다!</b>"):""),6000);updateHUD();saveGame(true);}
function hkFail(){hkR.vq=5;hkR.w=Math.max(hkR.w||0,20);updateHUD();} /* 놓치거나 못 지키면 피해자가 한 명 늘어난다 */
const hkTail=()=>enemies.find(e=>e._hk==="tail"&&!e.dead);
function hkGuardFail(){enemies.forEach(e=>{if(/^hk-/.test(e.stId||""))e._st="gone";});enemies=enemies.filter(e=>!/^hk-g/.test(e.stId||""));story.hk.s=2;hkR.g=null;
 toast("💥 <b>노점상을 지키지 못했다</b><br>크게 다쳐 숨어 버렸다. 잠시 뒤 다시 찾아가 보자",5000);hkFail();saveGame(true);}
function hkDenFound(){beep(98,.7,"sine",.06);
 openPanel('<div class="dlg"><div class="dlgPortrait" style="background:#17121f"><svg viewBox="0 0 120 220" style="width:100%;height:100%;background:#17121f"><path d="M0 0H120V150H0Z" fill="#2a2430"/><path d="M0 40H120M0 80H120M0 120H120M30 0V40M80 0V40M10 40V80M60 40V80M100 40V80M30 80V120M80 80V120" stroke="#221c28" stroke-width="2"/><rect y="150" width="120" height="70" fill="#3a2c20"/><rect x="14" y="96" width="92" height="84" fill="#6b4c2e" stroke="#2c1d10" stroke-width="3"/><rect x="20" y="102" width="80" height="72" fill="#241a12"/><path d="M20 126H100M20 150H100M47 102V174M73 102V174" stroke="#6b4c2e" stroke-width="3"/><circle cx="33" cy="113" r="4" fill="none" stroke="#e8c15a" stroke-width="2.4"/><rect x="54" y="107" width="13" height="14" fill="#d8d2c4"/><circle cx="60" cy="112" r="2.6" fill="#8a7f6e"/><path d="M80 118Q86 106 94 110" fill="none" stroke="#d76a7a" stroke-width="4"/><circle cx="34" cy="138" r="5" fill="#b9c4d0"/><path d="M54 144L60 132L67 144Z" fill="#7aa0c8"/><circle cx="87" cy="138" r="4" fill="none" stroke="#f0ead8" stroke-width="2.4"/><rect x="27" y="157" width="14" height="10" fill="#a34a56"/><path d="M55 162H67" stroke="#e8c15a" stroke-width="3"/><rect x="80" y="157" width="13" height="11" fill="#5c7a5a"/><path d="M60 0V26" stroke="#111" stroke-width="2"/><path d="M50 34Q60 18 70 34Z" fill="#c9b06a"/><path d="M50 34L14 96H106L70 34Z" fill="#ffe9a8" opacity=".13"/></svg></div><div class="dlgBody"><span class="dlgName">외딴 창고</span><div class="dlgText">자물쇠가 헐겁다. 문을 밀자 먼지 쌓인 농기구 사이에 <b>칸을 나눈 나무 상자</b>가 하나 있다.<br><br>귀걸이 한 짝, 머리끈, 학생증, 반지… 칸마다 <b>날짜</b>가 붙어 있다. 뉴스에 나온 날과 같다.<br><br><b>피해자들의 물건이다.</b></div><button class="dBtn gold" id="hkW">📁 상자를 챙긴다</button></div></div>');
 $("hkW").onclick=()=>{closePanel();const q=story.hk;if(!hkDen())return;hkGo(5);Object.assign(q,{v:0,w:0,f:0,o:0,r:0},vlRoll());saveGame(true);toast("📁 <b>피해자들의 물건</b> · 증거 4/5 확보",4600);};}'''+s[j:]
    # 한 박자
    R('if(q&&q.s===4&&q.c>0&&q.on&&!panel)vlTick(q,dt);','if(q&&hkVl()&&q.on&&!panel)vlTick(q,dt);\n if(hkR.vq>0&&!panel&&(hkR.vq-=dt)<=0){hkCase(q);if(q&&!story.hk)return;}')
    i=s.index('  if(q.iv<=0){q.iv=0;{const z=q.z;');j=s.index('\n if(hkR.f&&!panel',i)
    s=s[:i]+'''  if(q.iv<=0){q.iv=0;{const z=q.z;const g=q.g;do Object.assign(q,vlRoll());while(q.z===z);q.g=g;while(q.j===g)q.j=pick(VL_JAR);}q.w=0;q.v=q.v&215|128;const v=q.v;if(inInterior&&vlIs(inInterior.name)){VLS=VLN=null;exitInterior();}hkGo(5);q.v=v;hkR.w=9;hkFail();
   toast("🚗 <b>시간이 다 됐다. 유영칠이 풀려났다</b><br>집으로 돌아오는 차 소리에 서둘러 빠져나왔다",6000);updateHUD();saveGame(true);return;}}
 if(!hkAsk()&&!(hkR.vq>0)&&!(q&&q.s===5&&q.f)&&(q?q.s<6:(story.hc|0)<HK_WAIT)&&!panel&&hkCalm()&&q?.s!==3&&!hkTail()&&!enemies.some(e=>e._hk==="wait"||e._hk==="boss")&&(hkR.nt=(hkR.nt===undefined?story.hc?160:80:hkR.nt)-dt)<=0){hkCase(q);if(q&&!story.hk)return;}'''+s[j:]
    R(' if(!q)return;if(hkR.w>0)hkR.w-=dt;if(!hkCalm()&&q.s!==5&&q.s!==3)return;',''' if(!q)return;if(hkR.w>0)hkR.w-=dt;
 if(hkR.tk>0&&!panel&&(hkR.tk-=dt)<=0)hkTake();
 {const B=enemies.find(e=>e._hk==="boss"&&!e.dead);if(B&&(player.dead||player.jailed)){enemies=enemies.filter(e=>e!==B);hkR.lose=1;hkFail();saveGame(true);}
  if(hkR.lose&&!player.dead&&!player.jailed&&!panel){hkR.lose=0;hkR.vq=5;toast("💀 <b>유영칠에게 졌다</b><br>그가 웃으며 어둠 속으로 사라졌다. 잠시 뒤 <b>용문산 대저택</b> 앞에서 다시 맞서자",5000);}}
 {const x=enemies.find(e=>e._hk==="end"&&!e._cuf);if(x)enemies=enemies.filter(e=>e!==x);const T=hkTail();
  if(T&&!panel){const d=dist(T,player);if(inInterior||inStation||player.dead||d>1250){if((hkR.lo=(hkR.lo||0)+dt)>4){hkBust(T,"놓쳤다!");enemies=enemies.filter(e=>e!==T);}}else hkR.lo=0;if((hkR.hd=(hkR.hd||0)-dt)<=0){hkR.hd=.4;updateHUD();}}
  if(q.s===3&&!panel){if(hkR.gt===undefined)hkR.gt=HK_GT;const a=Math.ceil(hkR.gt);hkR.gt-=dt;if(Math.ceil(hkR.gt)!==a)updateHUD();if(hkR.gt<=0||player.dead||player.jailed||Math.hypot(player.x-HK_WIT[0],player.y-HK_WIT[1])>1100&&!inInterior){hkGuardFail();return;}}
  if(hkR.tx&&q.on&&!panel&&hkCalm()&&(hkR.tx.t-=dt)<=0){const m=hkR.tx.m;hkR.tx=null;beep(660,.08,"square",.03);setTimeout(()=>beep(660,.08,"square",.03),160);toast("📱 <b>모르는 번호</b><br>"+m,6500);}}
 if(!hkCalm()&&q.s!==5&&q.s!==3)return;''')
    R('story.hk.on=1;hkR.w=0;updateHUD();saveGame(true);}}});return;}','story.hk.on=1;hkR.w=0;const x=HK_TXT[s*(hkDen()?10:1)+(hkDen()?1:0)];if(x&&!hkVl()&&!story.hk.v)hkR.tx={t:s===5?3:9,m:x};updateHUD();saveGame(true);}}});return;}')
    R('if(D(HK_WIT)>1700){hkR.g=null;q.s=2;updateHUD();return;}','')
    R(' let e=enemies.find(e=>e._hk&&!e.dead&&!isThrall(e))||null;\n',''' if(hkDen()){const p=HK_DEN[q.f|0];if(p&&D(p)<(player.inCar?130:75)){if((q.f|0)>1){if(!player.inCar&&!panel)hkDenFound();return;}burst(p[0],p[1]-10,"#ff5a64",24,190);beep(520+q.f*120,.12,"triangle",.05);toast(["🛞 비싼 차의 <b>바퀴 자국</b>이 창고 앞까지 이어진다. 어젯밤 것이다","🪟 창문이 안쪽에서 <b>검은 천</b>으로 가려져 있다. 안에 불빛이 샌다"][q.f|0],4600);q.f=(q.f|0)+1;updateHUD();saveGame(true);}return;}
 let e=enemies.find(e=>e._hk&&!e.dead&&!isThrall(e))||null;\n''')
    R('너무 가까이 붙지 말고 따라가자",4200)','너무 가까우면 들키고, 너무 멀면 놓친다",4200)')
    R('lines:["제 물건을 모으고 다니는 사람이 당신이군요. <b>전부 돌려받고 싶은데.</b>",','lines:q.v?["또 왔군요. 경찰서 커피가 어찌나 맛이 없던지.","우리 집을 뒤졌다면서요? <b>아무것도 못 찾았겠지만.</b>","이번엔 조용히 보내 드리죠."]:["귀걸이, 노점상, 제 차, 창고까지… <b>하나씩 모으는 걸 다 보고 있었어요.</b>",')
    # 유영칠은 언제나 나와 같은 레벨
    R('e._hk="wait";e.maxhp=e.hp=Math.round(1100+player.level*90);','e._hk="wait";e._lv=player.level;e.maxhp=e.hp=Math.round(1100+player.level*140);e.mtype={...(e.mtype||CITY_TYPES.killer),dmg:Math.max(12,Math.round(player.maxhp*.085))};if(q.f){hkDrop(e);enemies.push(e);return;}')
    R('hurtPlayer(Math.min(t.dmg,Math.max(6,player.maxhp*.11)),e.face,e)','hurtPlayer(e._lv?t.dmg:Math.min(t.dmg,Math.max(6,player.maxhp*.11)),e.face,e)')
    R('e.sub==="killer"?killerFull(e):e.sub==="gang"','e.sub==="killer"?killerFull(e)+(e._lv?" · Lv."+e._lv:""):e.sub==="gang"')
    # 경찰이 대신 이겨 주지 않는다. 나와 내 팀의 공격만 통한다
    R(' e.hp-=dmg;if(e._hk&&hkHit(e,byPlayer))return;',' if(e._hk==="boss"&&dmg>0){const me=byPlayer||src===player;if(!me&&!crewSrc&&!isCrew(src)&&!isThrall(src))return;dmg=hkCap(e,me?dmg:dmg*.08);}e.hp-=dmg;if(e._hk&&hkHit(e,byPlayer))return;')
    R('e.sub==="killer"&&e.outed&&!(e.charmedT>0);}','e.sub==="killer"&&e.outed&&!e._hk&&!(e.charmedT>0);}')
    R('function hkMove(e,d,dt,finish){\n if(e._hk==="boss"){','function hkMove(e,d,dt,finish){\n if(e._hk==="boss"){if(!e._mad&&e.hp<e.maxhp*.6){e._mad=1;e.mtype={...e.mtype,speed:e.mtype.speed*1.14,cool:e.mtype.cool*.85};floater(e.x,e.y-104,"…이제 진심으로 하죠","#ff8fab");shake=5;beep(92,.4,"sawtooth",.05);}')
    # 이기고 나면 밖에서도 휴대폰이 보인다
    R('&&!player.dead?vlStory():null;\n if(!e)','&&!player.dead?vlStory():!panel&&!player.dead&&!(hkR.tk>0)&&hkDown()?{o:1,r:0}:null;\n if(!e)')
    R('function vlCall(){\n','function vlCall(){\n if(hkDown()&&!inInterior){hkTell();return;}\n')
    R(':HK_T[story.hk.s];',':story.hk.s===5&&story.hk.f?"<b>📱 휴대폰</b>으로 형사에게 알려라":HK_T[story.hk.s];')
    # 쓰러지면 바닥에 눕는다
    R(' else drawCityHuman(c,e);\n const topY',' else if(e._hk==="down"){c.save();c.translate(e.x,e.y);c.rotate(Math.PI/2);c.translate(-e.x+6,-e.y+34);e.face=Math.PI/2;e.vx=e.vy=0;e.attackT=0;drawCityHuman(c,e);c.restore();labelQueue.push(()=>{c.font="bold 11px Galmuri11,sans-serif";c.textAlign="center";px(c,e.x-24,e.y-66,48,15,"rgba(8,10,20,.75)");c.fillStyle="#ffd60a";c.fillText("쓰러짐",e.x,e.y-54.5);});return;}\n else drawCityHuman(c,e);\n const topY')
    # 숨은 방
    R('function hkDoll(){','function hkDoll(fin){')
    R("철문 아래 계단을 내려가자 불이 켜진 방이 나온다. 한가운데 <b>만들다 만 마네킹</b>이 서 있다.","'+(fin?'집을 수색하던 경찰이 연못 옆 철문을 열었다. 계단 아래 불이 켜진 방 한가운데':'철문 아래 계단을 내려가자 불이 켜진 방이 나온다. 한가운데')+' <b>만들다 만 마네킹</b>이 서 있다. 몸 곳곳이 <b>굵은 실로 꿰매져</b> 있다.")
    R("“<b>마지막은 눈.</b>”<br><br>작업대 구석에 <b>젖은 메모</b>가 붙어 있다.<br>“<b>'+VL_Z[0][story.hk.z>>2&1]+'</b>”</div><button class=\"dBtn gold\" id=\"hkD\">📝 메모를 기억한다</button>","“<b>마지막은 눈.</b>”'+(fin?'<br><br>사라진 것들은 <b>전부 여기 있었다.</b>':'<br><br>작업대 구석에 <b>젖은 메모</b>가 붙어 있다.<br>“<b>'+VL_Z[0][story.hk.z>>2&1]+'</b>”')+'</div><button class=\"dBtn gold\" id=\"hkD\">'+(fin?'🕯 불을 끄고 나온다':'📝 메모를 기억한다')+'</button>")
    R('const seen=story.hk&&story.hk.s>4;','const seen=story.hk&&story.hk.v&8;')
    # 미행
    R('  if(d<640){steer(e,P[0],P[1],96,dt)','  if(d>760){e._far=(e._far||0)+dt;if(!(e._fy>timeNow)){e._fy=timeNow+4;toast("👀 <b>너무 멀다!</b> 이러다 놓치겠다",2400);}if(e._far>7){hkBust(e,"놓쳤다!");return false;}}else e._far=0;\n  if(d<900){steer(e,P[0],P[1],96,dt)')
    R('e._hk=0;e._gone=true;e._run=8;hkGo(4);Object.assign(story.hk,{c:1,v:0,w:0,f:0,o:0,r:0},vlRoll());hkR.w=2.5;saveGame(true);toast("🚗 <b>남자가 검은 차를 타고 떠났다</b><br>차 번호를 외웠다",4200)','e._hk=0;e._gone=true;e._run=8;hkGo(4);Object.assign(story.hk,{c:1,v:0,w:0,f:0,o:0,r:0});hkR.w=2.5;saveGame(true);toast("🚗 <b>남자가 검은 차를 타고 떠났다</b><br>차 번호를 외웠다 · 증거 3/5 확보",4600)')
    L('function hkBust(e,m){','function hkBust(e,m){e._hk=0;e._gone=true;e._run=8;toast("👁 <b>"+m+"</b><br>남자가 사라졌다. 잠시 뒤 청계천에서 다시 기다려 보자",4200);hkFail();}')
    # 쓰러뜨리면 증거물과 함께 조사, 칼을 찾으면 확정
    i=s.index('function hkCaught(e){');j=s.index('\nfunction hkLast(){',i)
    s=s[:i]+'''const hkDown=()=>enemies.find(e=>e._hk==="down"&&!e.dead);
function hkCaught(e){ /* 이겼다. 보는 사람이 없으니 내가 전화해야 형사가 온다 */
 hkDrop(e);story.hk.f=1;shake=6;burst(e.x,e.y-30,"#ff5a64",40,260);beep(988,.1,"square",.04);
 toast("🏆 <b>유영칠을 쓰러뜨렸다!</b><br>여기는 보는 사람이 없다. 왼쪽 <b>📱 휴대폰</b>으로 형사에게 알리자",6500);updateHUD();saveGame(true);}
function hkDrop(e){e.hp=e.maxhp*.3;e._hk="down";e._run=0;e._tgt=null;e._dash=0;e.vx=e.vy=0;e.outed=true;e.stunT=9999;e._ko=timeNow+9999;}
function hkTell(){const e=hkDown(),q=story.hk;if(!e||!q||q.s!==5||hkR.tk>0)return;beep(880,.07,"square",.03);
 storyDlg({...HK_COP,lines:["정말요? <b>유영칠을 쓰러뜨렸다고요?</b> 다친 데는 없어요?","거기 그대로 계세요. 지금 바로 갈게요."],end:()=>{closePanel();if(hkDown())hkR.tk=2.5;}});}
function hkTake(){const e=hkDown(),q=story.hk;if(!e||!q)return;e._hk="end";e.stunT=0;e._ko=0;
 const ok=p=>!p.dead&&!p.chase&&!p.soldier&&!p.swat&&!p.boss&&!p.npcId&&!p._esc&&!p.prisonGuard&&!p.tempGuard&&!isThrall(p),p=police.filter(ok).sort((a,b)=>dist(a,e)-dist(b,e))[0];
 if(p){if(dist(p,e)>120){p.x=e.x+54;p.y=e.y+10;p.path=null;p.patrol=null;collide(p,14);}lawBust(e,p);}
 q.s=4;q.f=0;vlAsk(q);toast("🚔 <b>형사가 도착했다!</b><br>유영칠을 증거물과 함께 데려간다",4600);updateHUD();saveGame(true);}
const hkCap=(e,d)=>{ /* 아무리 세도 순식간에 끝나지 않는다 */
 const m=e.maxhp;e._bk=Math.min(m*.09,(e._bk===undefined?m*.09:e._bk)+(timeNow-(e._bt||timeNow))*m*.03);e._bt=timeNow;const a=Math.min(d,e._bk);e._bk-=a;return a+(d-a)*.15;};
function hkEnd(){ /* 범인 확정. 조사실에서 그대로 교도소로 */
 const q=story.hk;q.s=6;q.c=0;q.on=1;q.iv=0;q.n=clamp(story.hc|0,1,HK_N-1);vlSale();player.hp=player.maxhp;gainExp(900);addKarma("good","killer");hkR.end=3.2;
 news("속보: 연쇄 살인 사건의 범인이 밝혀졌습니다. 범인은 수천억 자산가 유영칠입니다. 연못에서 나온 칼에서 지문과 피해자들의 혈흔이 나왔습니다.");exposedBillboard={crook:true,sprite:"killer3",name:"유영칠",n:q.n,until:timeNow+80};
 toast("🚔 <b>범인은 유영칠!</b><br>조사실에서 그대로 교도소에 갇혔다",5200);updateHUD();saveGame(true);}'''+s[j:]
    # 표시
    R('q.s=3;hkR.g=null;toast(','q.s=3;hkR.g=null;hkR.gt=HK_GT;toast(')
    R('(hkVl()?F(VL_FRONT):enemies','(hkVl()?F(VL_FRONT):hkDen()?F(HK_DEN[q.f|0]||HK_DEN[2]):enemies')
    R('label:["","단서가 나온 곳","노점상","노점상","용문산 대저택","남산공원"][q.s]','label:hkDen()?"외딴 창고":["","단서가 나온 곳","노점상","노점상","용문산 대저택","용문산 대저택"][q.s]')
    R('const p=hkSpot(),t=q.s===4&&p&&!p.flag;','const p=hkSpot(),t=q.s===4&&p&&!p.flag,D=t?dist(p,player):0;')
    R('(q.s===1?" <b>"+q.c+"/3</b>":"")+(p&&!t','(q.s===1?" <b>"+q.c+"/3</b>":q.s===3?" · 남은 시간 <b>"+Math.max(0,Math.ceil(hkR.gt||0))+"초</b>":t?" · <b style=\\"color:"+(D<200||D>760?"#ff8fa3":"#4ade80")+"\\">"+(D<200?"너무 가깝다":D>760?"너무 멀다":"거리 좋음")+"</b>":"")+(p&&!t')
    R('const hkLeft0=()=>story.hk.s>4?','const hkLeft0=()=>story.hk.v&8?')
    R('(q.s===4&&q.c>1?"<br>"+["🪆','(hkVl()?"<br>"+["🪆');R('(q.s===4&&q.c>0&&q.o?','(hkVl()&&q.o?')
    # 대저택은 조사받는 동안에만
    R('return!!q&&(q.s>4||q.s===4&&q.c>0);}','return!!q&&(q.s>5||hkVl());}')
    R('return q&&q.s===4&&q.c>0&&q.on?q:null;','return q&&hkVl()&&q.on?q:null;')
    R('toast(m+(b?"<br>📁 증거 "+hkEvN()+"/5 확보":""),6000);if(q.c===1&&hkEvN()>3)vlAsk(q);','toast(m,6000);')
    R('집 안에 아직 못 찾은 증거가 있다. 더 뒤져 보고','집 안에 아직 살피지 못한 곳이 있다. 더 뒤져 보고')
    R('진열장 맨 아래 칸에 <b>서로 짝이 안 맞는 귀걸이</b>들이 있다. 칸마다 날짜가 붙어 있다. 피해자들이 사라진 날이다','진열장 맨 아래 칸에 <b>날짜만 붙은 빈 칸</b>들이 있다. 아직 오지 않은 날짜도 있다. <b>다음 차례</b>를 정해 둔 것이다')
    R('q.c=2;q.on=0;q.w=0;q.iv=HK_ASK;hkR.w=3;','q.c=2;q.on=0;q.w=0;q.iv=HK_ASK;hkR.w=5;hkR.vq=0;')
    R('"칼이요? <b>Y.Y.C</b>라고 새겨져 있다고요? 잠깐만요, 피해자들 기록이랑 맞춰 볼게요.","…맞아요. 날 모양이 상처랑 똑같아요. <b>찾았어요! 이게 마지막 증거물이에요.</b>"],end:()=>{closePanel();hkGo(5);hkR.w=2;toast("📁 <b>증거 5/5 확보</b>",3600);}','"칼이요? <b>Y.Y.C</b>라고 새겨져 있다고요? 바로 보내 주세요. 감식반이 기다리고 있어요.","…나왔어요. 손잡이에서 <b>유영칠의 지문</b>, 칼날에서 <b>피해자들의 혈흔</b>. 전부 일치해요.","<b>찾았어요! 이게 마지막 증거물이에요.</b> 범인은 유영칠. 조사실에서 바로 수갑 채울게요. 이제 돈으로도 못 빠져나가요."],end:()=>{closePanel();const seen=q.v&8;hkEnd();if(!seen)hkDoll(1);}')
    return s
