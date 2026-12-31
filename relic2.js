/* ===== 유물 =====
   story.rl {이름: 1} 가진 유물 · story.rq [이름] 장착한 유물(다섯 개까지) · story.rs 사리호를 마지막으로 쓴 때 · story.rf 마지막으로 우연히 찾은 때.
   장착한 것만 효과가 난다. b는 rlB("이름")으로 더해 쓰는 %값. w 얻는 길: h 히든 a 경매 r 우연 · p 어림값(억) */
let rlT={},auc=null,aucT=20,aucEl=null;
const RL_LUCK=.06,RL_MAX=5,RELICS={
 jar:{n:"백자 달항아리",w:"h",b:{hp:10},d:["최대 체력 +10%"]},
 eye:{n:"유리 눈알",w:"h",b:{},d:["지도에 주변 경찰과 적이 보인다","가까운 계약자와 빙의된 존재가 있는 방향을 알려 준다"]},
 sword:{n:"이순신 장군 장검",w:"a",p:20,b:{melee:12,strong:8},d:["근접 공격력 +12%","강한 적에게 주는 피해 +8%"]},
 crown:{n:"천마총 금관",w:"a",p:25,b:{shop:5,wage:10},d:["가게에서 사는 값 -5%","수하 알바 수입 +10%"]},
 censer:{n:"백제 금동대향로",w:"a",p:30,b:{magi:10},d:["7초 동안 다치지 않으면 체력이 1초에 2%씩 회복","마기 차는 속도 +10%"]},
 crane:{n:"청자 상감운학문 매병",w:"r",b:{spd:5,hide:15},d:["이동 속도 +5%","은신 지속시간 +15%"]},
 lion:{n:"청자 사자형 향로",w:"r",b:{def:8},d:["방어력 +8%"]},
 duck:{n:"청자 오리형 연적",w:"r",b:{food:20},d:["음식과 음료 회복량 +20%"]},
 hunmin:{n:"훈민정음 해례본",w:"a",p:40,b:{exp:10},d:["레벨업 속도 +10%"]},
 nanjung:{n:"난중일기",w:"r",b:{},d:["체력이 30% 이하일 때 공격력과 방어력 +10%"]},
 sillok:{n:"조선왕조실록",w:"a",p:30,b:{quest:10,men:15},d:["모든 퀘스트 보상 +10%","수하 경험치 +15%"]},
 jingbi:{n:"징비록",w:"r",b:{jail:20,law:20},d:["재판 형량 -20%","변호사 비용 -20%"]},
 clock:{n:"보루각 자격루",w:"r",b:{cd:8},d:["스킬 쿨타임 -8%"]},
 pole:{n:"금동 용두보당",w:"r",b:{thr:10,come:20},d:["수하 능력 +10%","수하가 부르면 오는 속도 +20%"]},
 silver:{n:"은입사 정병",w:"r",b:{mana:10},d:["마기 소모 -10%"]},
 neck:{n:"무령왕릉 금목걸이",w:"a",p:6,b:{quest:10,job:10},d:["퀘스트와 알바 돈 보상 +10%"]},
 belt:{n:"천마총 금제 허리띠",w:"a",p:12,b:{hp:5,def:5},d:["최대 체력 +5%","방어력 +5%"]},
 sarira:{n:"금제 사리호",w:"a",p:18,b:{},d:["쓰러지면 체력 30%로 되살아난다. 1시간에 한 번"]},
 dragon:{n:"청자 구룡형 주전자",w:"r",b:{skill:8},d:["스킬 피해 +8%"]},
 tripi:{n:"팔만대장경",w:"a",p:35,b:{skill:5,mana:5},d:["스킬 피해 +5%","마기 소모 -5%"]},
 maitreya:{n:"금동미륵보살반가사유상",w:"a",p:40,b:{def:5,star:10},d:["받는 피해 -5%","수배 별 줄어드는 속도 +10%"]},
 bell:{n:"성덕대왕신종",w:"a",p:28,b:{area:15},d:["스킬 범위 +15%"]},
 dongui:{n:"동의보감",w:"r",b:{regen:20,food:10},d:["체력 재생 속도 +20%","음식과 음료 회복량 +10%"]},
 jikji:{n:"직지심체요절",w:"r",b:{cd:5,exp:5},d:["스킬 쿨타임 -5%","레벨업 속도 +5%"]},
 horse:{n:"천마도",w:"a",p:9,b:{spd:8,car:5},d:["이동 속도 +8%","차량 최고속도 +5%"]},
 rider:{n:"기마인물형 토기",w:"r",b:{carhp:15,crash:10},d:["차량 체력 +15%","차량 충돌 피해 -10%"]},
 mask:{n:"하회탈",w:"r",b:{wit:20,hide:15},d:["시민 목격과 신고 반경 -20%","은신 지속시간 +15%"]},
 star:{n:"천상열차분야지도",w:"a",p:15,b:{},nb:{magi:15,skill:5},d:["밤에 마기 차는 속도 +15%","밤에 스킬 피해 +5%"]},
 beast:{n:"무령왕릉 석수",w:"a",p:12,b:{hp:8,def:5},d:["최대 체력 +8%","방어력 +5%"]},
 yusa:{n:"삼국유사",w:"r",b:{devil:10},d:["계약자와 빙의된 존재에게 주는 피해 +10%"]}};
const rlSrc=k=>"assets/rl-"+k+"-v1.webp",rlPic=(k,s)=>'<img src="'+rlSrc(k)+'" alt="" style="width:'+(s||"100%")+';height:'+(s||"100%")+';object-fit:contain;image-rendering:auto;display:block">';
for(const k in RELICS)RELICS[k].svg=rlPic(k);
const rlHas=k=>!!(story.rl&&story.rl[k]),rlOn=k=>!!story.rq&&story.rq.includes(k)&&rlHas(k);
function rlB(s){const q=story.rq;if(!q||!q.length)return 0;let v=0;for(const k of q){const D=RELICS[k];if(!D||!rlHas(k))continue;v+=D.b[s]||0;if(D.nb&&D.nb[s]&&isNight())v+=D.nb[s];}return v;}
const rlLow=()=>rlOn("nanjung")&&player.hp<=player.maxhp*.3?1.1:1,rlCut=s=>1-Math.min(60,rlB(s))/100,rlUp=s=>1+rlB(s)/100;
const rlTake=()=>rlCut("def")/rlLow(),rlPay=v=>Math.round(v*rlCut("shop")),rlMp=v=>Math.ceil(v*rlCut("mana")-1e-6);
const rlStrong=e=>!!(e.rival||e.mayor||e._hk||e.kind==="contractor"||e.sub==="killer"||e.vil||(e.tier|0)>=4||e.maxhp>=400);
function rlHit(e){const q=story.rq;if(!q||!q.length)return 1;return rlLow()*(rlStrong(e)?rlUp("strong"):1)*(e.kind==="contractor"||e.kind==="possessed"||e.rival?rlUp("devil"):1);}
function rlHp(){ /* 최대 체력: 덤으로 붙은 만큼을 따로 적어 두고 저장할 때는 뺀다 */
 const had=player._rlHp||0,base=player.maxhp-had,w=Math.round(base*rlB("hp")/100);if(w===had)return;
 const r=player.hp/Math.max(1,player.maxhp);player.maxhp=base+w;player._rlHp=w;if(!player.dead&&player.hp>0)player.hp=clamp(player.hp<=0?0:player.maxhp*r,1,player.maxhp);updateHUD();}
function rlTick(dt){
 rlHp();aucTick(dt);rlStealTick(dt);if(player.dead||!rlOn("censer"))return;
 if(player.hp<(rlT.hp||0)-.01)rlT.q=7;else if(rlT.q>0)rlT.q-=dt;else if(player.hp>0&&player.hp<player.maxhp)player.hp=Math.min(player.maxhp,player.hp+player.maxhp*.02*dt);rlT.hp=player.hp;}
function rlSave(){ /* 금제 사리호: 쓰러지는 순간 되살린다. 실제 시간으로 1시간에 한 번 */
 if(!rlOn("sarira")||rlLeft()>0)return;story.rs=Date.now();player.hp=Math.round(player.maxhp*.3);player.dashT=1.5;burst(player.x,player.y-34,"#ffd60a",60,320);shake=7;beep(523,.5,"sine",.06);
 toast(rlPic("sarira","54px").replace("display:block","display:block;margin:0 auto 4px")+"<b>금제 사리호가 빛났다!</b><br>쓰러지지 않고 체력 30%로 되살아났다",3800);saveGame(true);}
const rlLeft=()=>{const t=story.rs?3600-(Date.now()-story.rs)/1000:0;return t>3600?3600:t;};
function rlLoad(d,hk,gone){const o={};if(d&&typeof d==="object")for(const k in RELICS)if(+d[k]>0)o[k]=1;if(hk&&hk.s>5&&!(gone&&gone.eye))o.eye=1;return o;}
function rlEqLoad(d,own){const all=Object.keys(own||{});return(Array.isArray(d)?d:all).filter((k,i,a)=>RELICS[k]&&own&&own[k]&&a.indexOf(k)===i).slice(0,RL_MAX);}
function rlGet(k){const D=RELICS[k];if(!D||rlHas(k))return;(story.rl||(story.rl={}))[k]=1;delete rlGone()[k];const q=story.rq||(story.rq=[]),on=q.length<RL_MAX;if(on)q.push(k);rlHp();
 sContract();burst(player.x,player.y-34,"#ffd60a",60,300);updateHUD();saveGame(true);
 openPanel('<div style="text-align:center"><div class="sk" style="text-align:center;color:#ffd98a">유물을 얻었다</div><div style="height:min(34vh,230px);margin:6px 0 10px;filter:drop-shadow(0 0 22px rgba(255,214,120,.45))">'+rlPic(k==="sword"?"sword2":k)+'</div><h2 style="margin:0 0 6px;text-align:center">'+D.n+'</h2><div class="dlgText" style="text-align:center">'+D.d.join("<br>")+'</div><div class="sk" style="text-align:center;margin-top:8px">'+(on?"바로 장착했다 ("+q.length+"/"+RL_MAX+")":"장착 칸이 가득 찼다. 가방의 유물함에서 바꿔 낄 수 있다")+'</div><button class="dBtn gold" id="rlOk" style="text-align:center">확인</button></div>');$("rlOk").onclick=closePanel;}
function rlFind(ch){ /* 우연히 얻는 유물. 아주 드물고 하루 여덟 시간씩 해도 한 달에 네 개쯤이다(RL_LUCK으로 맞춘다). 어디서 나오는지는 알려 주지 않는다 */
 if(player.dead||player.jailed||dgame)return false;const now=Date.now(),f=story.rf||0;if(f<=now&&now-f<36e5||Math.random()>=ch*RL_LUCK)return false;
 const L=Object.keys(RELICS).filter(k=>RELICS[k].w==="r"&&!rlHas(k)&&!rlGone()[k]);if(!L.length)return false;story.rf=now;const k=pick(L);let n=0;
 const go=()=>{if(rlHas(k)||rlGone()[k]||n++>120)return;if(mode!=="play"||player.dead||$("uiPanel").style.display==="flex"){setTimeout(go,1000);return;}rlGet(k);};setTimeout(go,900);return true;}
function rlHtml(){const n=Object.keys(RELICS).filter(rlHas).length,q=(story.rq||[]).filter(rlHas);
 return'<div class="gradeTitle" style="color:#ffd98a">🏺 유물 <small style="opacity:.75">장착 '+q.length+"/"+RL_MAX+'</small></div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:6px 0;max-width:440px">'+
  [0,1,2,3,4].map(i=>'<div data-rlbox="1" title="'+(q[i]?RELICS[q[i]].n:"빈 칸")+'" style="aspect-ratio:1;padding:5px;box-sizing:border-box;background:rgba(0,0,0,.42);border:1.5px solid '+(q[i]?"#c9a35a":"#4c3f2c")+';cursor:pointer;min-width:0">'+(q[i]?rlPic(q[i]):"")+'</div>').join("")+'</div><button class="dBtn" id="rlOpen" style="text-align:center">🏺 유물함 열기 · 가진 유물 '+n+'개</button>';}
function rlBind(){const b=$("rlOpen");if(!b)return;b.onclick=()=>openRelics();$("uiCard").querySelectorAll("[data-rlbox]").forEach(x=>x.onclick=()=>openRelics());}
function openRelics(msg){
 const q=story.rq||(story.rq=[]),L=Object.keys(RELICS).filter(rlHas).sort((a,b)=>rlOn(b)-rlOn(a)),t=$("uiCard").scrollTop,was=!!$("rlBox");
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🏺 유물함</h2><div class="sk" id="rlBox">장착한 유물만 능력이 나온다. <b>'+q.filter(rlHas).length+"/"+RL_MAX+'</b> 장착'+(msg?'<br><b style="color:#ff9f8a">'+msg+"</b>":"")+'</div>'+
  (L.length?'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin:8px 0">'+L.map(k=>{const D=RELICS[k],on=rlOn(k),l=k==="sarira"?rlLeft():0;return'<div style="display:flex;gap:9px;align-items:center;padding:8px;background:rgba(0,0,0,.38);border:1.5px solid '+(on?"#c9a35a":"#4c3f2c")+'"><div style="flex:0 0 64px;height:64px">'+rlPic(k)+'</div><div style="flex:1;min-width:0;text-align:left"><div class="nm" style="color:#ffd98a">'+D.n+'</div><div class="ds">'+D.d.join("<br>")+(l>0?'<br><span style="color:#ff9f8a">다시 쓰기까지 '+Math.ceil(l/60)+"분</span>":"")+'</div><button class="dBtn'+(on?"":" gold")+'" data-rl="'+k+'" style="margin:5px 0 0;padding:6px;text-align:center">'+(on?"빼기":"장착")+'</button></div></div>';}).join("")+'</div>':'<div class="sk" style="padding:26px 0;text-align:center">아직 가진 유물이 없다</div>')+
  rlOwners()+'<button class="dBtn" id="rlBk" style="text-align:center">⬅ 가방</button>');if(was)$("uiCard").scrollTop=t;
 $("uiClose").onclick=closePanel;$("rlBk").onclick=()=>openInventory();rlOwnBind();
 $("uiCard").querySelectorAll("[data-rl]").forEach(b=>b.onclick=()=>{const k=b.dataset.rl,i=q.indexOf(k);let m="";if(i>=0)q.splice(i,1);else if(q.filter(rlHas).length>=RL_MAX)m="다섯 개까지만 장착할 수 있다. 먼저 하나를 빼자";else q.push(k);
  if(!m){beep(i>=0?420:720,.08,"triangle",.05);rlHp();updateSkillUI(true);updateHUD();saveGame(true);}openRelics(m);});}
/* 유리 눈알: 지도에 주변 경찰과 적. 숨어 있는 범죄자는 나오지 않고, 계약자와 빙의된 존재는 방향만 */
function rlEyeMap(c,X,Y,w,h,u,big){
 if(!rlOn("eye"))return;const me=mapSelfPos(),R=2600,near=e=>!e.dead&&Math.hypot(e.x-me.x,e.y-me.y)<R;
 if(!(wanted>0))police.forEach(p=>{if(near(p)&&!isThrall(p))mapDot(c,X(p.x),Y(p.y),(big?3:4)*u,"#2f7fe0");});
 const T={};enemies.forEach(e=>{if(e.dead||isThrall(e)||isCrew(e))return;const dv=e.kind==="contractor"||e.rival?"c":e.kind==="possessed"?"p":"";
  if(dv){const d=Math.hypot(e.x-me.x,e.y-me.y);if(!e.mayor&&d<7000&&(!T[dv]||d<T[dv].d))T[dv]={d,e};return;}
  if((e.sub==="killer"||e.vil||e._hk)&&!e.outed||!near(e)||e.kind==="animal"||e.bird||e.mtype)return;mapDot(c,X(e.x),Y(e.y),(big?3:4)*u,"#e0483a");});
 for(const k in T){const e=T[k].e,a=Math.atan2(e.y-me.y,e.x-me.x),r=(big?26:Math.min(w,h)*.3),x=clamp(X(me.x)+Math.cos(a)*r*(big?u:1),9*u,w-9*u),y=clamp(Y(me.y)+Math.sin(a)*r*(big?u:1),9*u,h-9*u),z=(big?8:11)*u;
  c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(z,0);c.lineTo(-z*.7,-z*.75);c.lineTo(-z*.3,0);c.lineTo(-z*.7,z*.75);c.closePath();c.fillStyle=k==="c"?"#8b2fd6":"#e04fb8";c.strokeStyle="#fff";c.lineWidth=z*.2;c.stroke();c.fill();c.restore();}}
/* ===== 암시장 경매 =====
   히든 퀘스트를 깬 사람만, 현실 시간 토요일 밤 8시부터 12시까지 들어갈 수 있다. 하룻밤에 유물 세 개에서 다섯 개가 한 개씩 나온다.
   AI 플레이어와 지역 보스가 저마다 정한 돈까지 부르고, 남이 가져간 유물은 다시 나오지 않는다(story.rg).
   story.ac {d 날짜, k [오늘 나온 유물], m 문자를 받았는지, n 오늘 나올 개수} · auc {k 물건, v 지금 값, lead 부른 사람(99 나), R 상대들, c 망치 수} · story.ac.g 오늘 온 손님 */
const isBlack=n=>/^암시장$/.test(n||""),aucN=()=>aucToday().n,blackB=()=>BUILDINGS.find(b=>isBlack(b.name)),blackAt=()=>{const b=blackB();return{x:b.x+b.w*.5,y:b.y+b.h+34};};
const nowClock=()=>{const t=new Date(Date.now()+(9+timeOffsetH)*3600000);return{getFullYear:()=>t.getUTCFullYear(),getMonth:()=>t.getUTCMonth(),getDate:()=>t.getUTCDate(),getDay:()=>t.getUTCDay(),getHours:()=>t.getUTCHours()};}; /* 한국 시간 */
const aucDay=()=>{const t=nowClock();return t.getFullYear()+"-"+(t.getMonth()+1)+"-"+t.getDate();},aucTime=()=>{const t=nowClock();return t.getDay()===6&&t.getHours()>=20;};
function aucToday(){const d=aucDay();if(!story.ac||story.ac.d!==d){story.ac={d,k:[],m:0,n:irand(3,5),r:Math.random()<.3?1:0};}return story.ac;}
const aucLeft=()=>Object.keys(RELICS).filter(k=>RELICS[k].w==="a"&&!rlHas(k)&&!rlGone()[k]&&!aucToday().k.includes(k));
const blackOpen=()=>vlDone()&&aucTime(),aucBack=()=>Object.keys(rlGone()).filter(k=>!aucToday().k.includes(k)),aucMore=()=>blackOpen()&&aucToday().k.length<aucN()&&(aucLeft().length>0||aucBack().length>0&&!!aucToday().r);
/* 남이 가진 유물 story.rg {유물: {w 주인 번호, v 산 값, t 훔치려 한 날, b 사겠다고 전화한 날}}. 저절로 다시 나오지 않고 사거나 훔치거나, 주인이 경매에 내놓아야 얻는다 */
const AUC_WHO=[["hg-boss","한강파 보스",1.05],["ic-boss","흑조파 보스",1.1],["mg-mayor","서울시장",1.1],["cit0","청담의 큰손",1.2],["cit1","명동의 큰손",1],["cit3","동대문의 큰손",.9]];
const whoN=i=>i<2?nameKnownIds.has(AUC_WHO[i][0])?(GANG[AUC_WHO[i][0]]||GUARDS[AUC_WHO[i][0]]).name:AUC_WHO[i][1]:i>2&&nameKnownIds.has("r"+(i-3))?RIVAL_DEFS[i-3].name:AUC_WHO[i][1];
const whoB=i=>{if(i===0)return BUILDINGS.find(b=>isGangHQ(b));if(i===2)return BUILDINGS.find(b=>b.name==="서울시청");const P=i===1?IC_POST:RIVAL_DEFS[i-3];return BUILDINGS.filter(b=>b.w>=140&&!isBlack(b.name)&&!/경찰|소방/.test(b.name)).sort((a,b)=>Math.hypot(a.x+a.w/2-P.x,a.y+a.h-P.y)-Math.hypot(b.x+b.w/2-P.x,b.y+b.h-P.y))[0];},whoAt=i=>{const b=whoB(i);return b?{x:b.x+b.w/2,y:b.y+b.h+30,n:b.name.replace(/^[^가-힣A-Za-z0-9]+/,"")}:null;};
const rlGone=()=>story.rg||(story.rg={}),rlP=k=>RELICS[k].p||(RELICS[k].w==="h"?45:5);
function rgLoad(d,own){const o={};if(d&&typeof d==="object")for(const k in RELICS){const q=d[k];if(q&&!own[k]&&AUC_WHO[q.w])o[k]={w:q.w|0,v:Math.max(1e8,+q.v||1e8),t:String(q.t||"").slice(0,10),b:String(q.b||"").slice(0,10)};}return o;}
function acLoad(d){return d&&typeof d==="object"&&typeof d.d==="string"&&Array.isArray(d.k)?{d:d.d.slice(0,10),k:d.k.filter(k=>RELICS[k]).slice(0,9),m:d.m?1:0,n:clamp(d.n|0,3,5),r:d.r?1:0,...(Array.isArray(d.g)?{g:d.g.map(i=>i|0).filter((i,j,a)=>i>=0&&i<6&&a.indexOf(i)===j).slice(0,5)}:{})}:null;}
const aucWon=v=>{const p=v>=1e10?1e9:v>=1e9?1e8:v>=1e8?1e7:1e6;return Math.round(v/p)*p;};
function aucGuests(){const T=aucToday();return T.g||(T.g=shuffleArr([0,1,2,3,4,5].filter(i=>rvUp(i)&&rvS().w[i]>=5e8&&Math.random()<.75)).slice(0,5));} /* 올지 말지는 저마다 정한다 */
function aucStart(my){let k=my,from;if(!my){if(!aucMore())return false;const L=aucLeft(),O=aucToday().r?aucBack():[];if(O.length&&(!L.length||Math.random()<.35)){k=pick(O);from=rlGone()[k].w;aucToday().r=0;}else k=pick(L);aucToday().k.push(k);saveGame(false);}
 auc={k,my:!!my,from,v:aucBase(k,my),lead:-1,R:aucGuests().filter(i=>i!==from).map(i=>({i,s:AUC_WHO[i][0],n:whoN(i),m:aucWant(i,k)})),c:0,w:1.8,on:1};auc.said="“시작 값은 "+wonKo(auc.v)+"입니다.”";return true;}
function aucTick(dt){if((aucT-=dt)>0)return;aucT=5;if(auc||player.dead||player.jailed||trial||dgame||!blackOpen()||story.ac.m)return;story.ac.m=1;sCoin();
 toast("📱 <b>모르는 번호</b><br>“토요일 밤입니다. <b>암시장</b>의 문을 열었습니다. 12시까지 기다리겠습니다.”",7600);saveGame(false);updateHUD();}
function blackDoor(){ /* 문 앞. 들어가도 되면 true */
 if(!vlDone()){toast("🔒 문이 굳게 닫혀 있다. 두드려도 대답이 없다",2600);return false;}
 if(!blackOpen()){toast("🔒 문이 닫혀 있다. 작은 쪽지에 <b>토요일 밤 8시</b>라고 적혀 있다",3200);return false;}
 if(wanted>0){toast("🔒 “경찰을 달고 오시면 안 됩니다.” 문이 열리지 않는다",3000);return false;}
 aucGuests();return true;}
function openAuc(my){if(auc)return;if(!aucStart(my)){toast("🔨 “오늘 경매는 끝났습니다. 다음 토요일에 뵙겠습니다.”",3000);return;}aucDraw();clearInterval(aucEl);aucEl=setInterval(aucStep,100);}
function blackPeople(mk,R){ /* 자리에 앉은 손님: 오늘 값을 부를 사람들과 구경꾼 */
 const S=R.q.seats,L=[...(blackOpen()?aucGuests():[]).map(i=>[AUC_WHO[i][0],whoN(i)]),["cit6","구경꾼"],["cit4","구경꾼"]];
 L.forEach((p,i)=>{if(!S[i])return;const n=shopStay(mk,S[i],{role:p[1],sprite:p[0]});n.face=-Math.PI/2;n.sit={face:-Math.PI/2,front:S[i][2]};});}
const aucNext=x=>aucWon(auc.v*x)>auc.v?aucWon(auc.v*x):auc.v+1e6,aucBidV=x=>auc.lead<0&&x<1.2?auc.v:aucNext(x);
function aucStep(){
 if(!auc||!auc.on){clearInterval(aucEl);return;}if(!$("aucBox")||$("uiPanel").style.display!=="flex"){aucQuit();return;}
 if((auc.w-=.1)>0)return;const q=aucPick();
 if(q){auc.v=q.v;auc.lead=q.i;auc.c=0;auc.said="<b>"+auc.R[q.i].n+"</b> “"+wonKo(q.v)+"!”"+(q.j?" <small>크게 불렀다</small>":"");auc.w=rand(1,2);beep(392,.08,"triangle",.05);}
 else{auc.c++;auc.w=1.5;beep(auc.c>2?180:260,.12,"square",.05);auc.said=auc.lead<0?["","“더 없으십니까?”","“마지막입니다.”"][auc.c]||"":"“"+wonKo(auc.v)+", "+(auc.c===1?"한 번":auc.c===2?"두 번":"낙찰!")+"”";if(auc.c>=3){aucEnd();return;}}
 aucDraw();}
function aucEnd(quiet){clearInterval(aucEl);const A=auc;if(!A)return;auc=null;const left=aucMore()?aucN()-aucToday().k.length:0;
 if(A.lead===99&&player.money>=A.v){player.money-=A.v;if(A.from>=0)rvS().w[A.from]+=A.v;else A.R.forEach(r=>{if(r.m>A.v*.8)rvMad(r.i,.5);});sCoin();updateHUD();rlGet(A.k);news("소문: "+RELICS[A.k].n+"이(가) 비밀 경매에서 "+wonKo(A.v)+"에 팔렸다고 합니다.");return;}
 const who=A.R[A.lead];if(who){rlGone()[A.k]={w:who.i,v:A.v};rvS().w[who.i]=Math.max(0,rvS().w[who.i]-A.v);}if(who&&A.from>=0)rvS().w[A.from]+=A.v;
 if(A.my&&who){delete story.rl[A.k];story.rq=(story.rq||[]).filter(k=>k!==A.k);rlHp();player.money+=A.v;sCoin();updateSkillUI(true);updateHUD();}saveGame(true);if(quiet){toast(who?"🔨 낙찰 · <b>"+who.n+"</b> · "+wonKo(A.v):"🔨 아무도 사지 않았다",3400);saveGame(false);return;}
 openPanel('<div style="text-align:center"><h2 style="text-align:center">🔨 경매 끝</h2><div style="height:120px;margin:8px 0;opacity:.55">'+rlPic(A.k)+'</div><div class="dlgText" style="text-align:center">'+(who?"낙찰 · <b>"+who.n+"</b><br><b>"+wonKo(A.v)+"</b>":"아무도 사지 않았다")+(A.my?who?"<br>내 유물이 팔렸다. 돈을 받았다":"<br>유물은 그대로 내 것이다":left?"<br>오늘 남은 물건 "+left+"개":"<br>오늘 물건은 모두 나갔다")+'</div><button class="dBtn gold" id="aucOk" style="text-align:center">확인</button></div>');$("aucOk").onclick=closePanel;}
function aucQuit(){ /* 자리를 뜨면 남은 사람끼리 마저 끝낸다. 내가 부른 값이 가장 높으면 그대로 산다 */
 if(!auc)return;for(let g=0;g<400;g++){const v=aucBidV(1.1),L=auc.R.map((r,i)=>i).filter(i=>aucCan(auc.R[i],i,v));if(!L.length)break;auc.v=v;auc.lead=pick(L);}aucEnd(true);}
function aucBid(x){if(!auc||auc.my||auc.lead===99)return;const v=aucBidV(x);if(player.money<v){toast("돈이 부족하다",1800);return;}auc.v=v;auc.lead=99;auc.c=0;auc.w=rand(1.3,2.2);auc.said="<b>나</b> “"+wonKo(v)+"!”";sCoin();aucDraw();}
const aucFace=s=>'<div style="width:46px;height:46px;margin:0 auto;background-image:url('+npcArt(s)+');background-size:1300% auto;background-position:66.666% 0;background-repeat:no-repeat"></div>';
function aucDraw(){const D=RELICS[auc.k],me=auc.lead===99,a=aucBidV(1.1),b=aucBidV(1.3),old=$("aucBox");
 const h='<div class="sk" style="text-align:center;color:#ff9f8a">'+(auc.my?'내가 내놓은 유물':'오늘의 '+aucToday().k.length+"/"+aucN()+'번째 물건')+(auc.from>=0?' · '+whoN(auc.from)+' 내놓음':'')+'</div><div style="display:flex;gap:12px;align-items:center;margin:6px 0"><div style="flex:0 0 min(36%,150px);height:min(24vh,150px)">'+rlPic(auc.k)+'</div><div style="flex:1;min-width:0;text-align:left"><h2 style="margin:0 0 4px;text-align:left">'+D.n+'</h2><div class="ds">'+D.d.join("<br>")+'</div></div></div>'+
  '<div class="taskBox" style="text-align:center;margin:8px 0"><div style="font-size:1.35em;color:#ffd60a"><b>'+wonKo(auc.v)+'</b></div><div style="min-height:1.5em">'+auc.said+'</div></div>'+
  '<div style="display:grid;grid-template-columns:repeat('+(auc.R.length>3?3:auc.R.length+1)+',1fr);gap:5px;margin:8px 0">'+auc.R.map((r,i)=>'<div style="min-width:0;text-align:center;padding:5px 2px;background:rgba(0,0,0,.38);border:1.5px solid '+(auc.lead===i?"#ffd60a":"#4c3f2c")+';'+(auc.lead!==i&&r.m<a?"opacity:.4":"")+'">'+aucFace(r.s)+'<small style="display:block;line-height:1.25">'+r.n+'</small></div>').join("")+
  '<div style="min-width:0;text-align:center;padding:5px 2px;display:flex;flex-direction:column;justify-content:center;background:rgba(0,0,0,.38);border:1.5px solid '+(me?"#ffd60a":"#4c3f2c")+'"><b>나</b><small style="line-height:1.25">'+wonKo(player.money)+'</small></div></div>'+
  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="dBtn gold" id="aucA" style="margin:0;text-align:center"'+(auc.my||me||player.money<a?" disabled":"")+'>'+wonKo(a)+' 부르기</button><button class="dBtn" id="aucB" style="margin:0;text-align:center"'+(auc.my||me||player.money<b?" disabled":"")+'>'+wonKo(b)+' 크게 부르기</button></div><button class="dBtn" id="aucX" style="text-align:center">'+(auc.my||me?"맡겨 두고 닫기":"포기하기")+'</button>';
 if(old&&$("uiPanel").style.display==="flex")old.innerHTML=h;else openPanel('<div id="aucBox">'+h+"</div>");
 $("aucA").onclick=()=>aucBid(1.1);$("aucB").onclick=()=>aucBid(1.3);$("aucX").onclick=closePanel;}
/* 내 유물 내놓기 */
function openAucSell(){if(auc)return;if(!blackOpen()){toast("🔨 “오늘은 끝났습니다. 다음 토요일에 뵙겠습니다.”",2600);return;}const L=Object.keys(RELICS).filter(rlHas);
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🔨 내 유물 내놓기</h2><div class="sk">가장 높은 값을 부른 사람이 바로 사 간다. 판 유물은 능력도 사라진다</div>'+(L.length?'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin:8px 0">'+L.map(k=>'<div style="display:flex;gap:9px;align-items:center;padding:8px;background:rgba(0,0,0,.38);border:1.5px solid #4c3f2c"><div style="flex:0 0 56px;height:56px">'+rlPic(k)+'</div><div style="flex:1;min-width:0;text-align:left"><div class="nm" style="color:#ffd98a">'+RELICS[k].n+'</div><div class="ds">시작 값 '+wonKo(aucBase(k,1))+'</div><button class="dBtn" data-sl="'+k+'" style="margin:5px 0 0;padding:6px;text-align:center">내놓기</button></div></div>').join("")+'</div>':'<div class="sk" style="padding:26px 0;text-align:center">내놓을 유물이 없다</div>'));
 $("uiClose").onclick=closePanel;$("uiCard").querySelectorAll("[data-sl]").forEach(b=>b.onclick=()=>{const k=b.dataset.sl;if(b._ok){if(rlHas(k))openAuc(k);return;}b._ok=1;b.classList.add("gold");b.textContent="정말 내놓을까? 한 번 더 누르기";});}
/* 남이 가진 유물: 전화해서 사거나, 있는 곳에 가서 훔친다. 유물마다 하루에 한 번 */
let rlS=null;
function rlOwners(){const g=rlGone(),L=Object.keys(g),d=aucDay();return L.length?'<div class="gradeTitle" style="color:#ff9f8a">남이 가진 유물</div>'+L.map(k=>{const q=g[k],p=whoAt(q.w),bt=q.b===d,st=q.t===d;return'<div style="display:flex;gap:9px;align-items:center;padding:8px;margin:6px 0;background:rgba(0,0,0,.38);border:1.5px solid #4c3f2c"><div style="flex:0 0 56px;height:56px;opacity:.8">'+rlPic(k)+'</div><div style="flex:1;min-width:0;text-align:left"><div class="nm" style="color:#ffd98a">'+RELICS[k].n+'</div><div class="ds">'+whoN(q.w)+(p?" · "+p.n:"")+'</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:5px"><button class="dBtn" data-gb="'+k+'" style="margin:0;padding:6px;text-align:center"'+(bt?" disabled":"")+'>'+(bt?"내일 다시":"📞 사겠다고 하기")+'</button><button class="dBtn" data-gs="'+k+'" style="margin:0;padding:6px;text-align:center"'+(st||!p?" disabled":"")+'>'+(st?"내일 다시":rlS&&rlS.k===k?"길안내 다시":"🖐 훔치러 가기")+'</button></div></div></div>';}).join(""):"";}
function rlOwnBind(){const g=rlGone();$("uiCard").querySelectorAll("[data-gb]").forEach(b=>b.onclick=()=>rlBuyCall(b.dataset.gb));
 $("uiCard").querySelectorAll("[data-gs]").forEach(b=>b.onclick=()=>{const k=b.dataset.gs,q=g[k];if(!q||q.t===aucDay())return;const p=whoAt(q.w);rlS={k,p:0,on:0,x:p.x,y:p.y,n:p.n};closePanel();if(!inInterior&&!inStation&&!player.jailed)startAutoNav({x:p.x,y:p.y,label:p.n});toast("🖐 <b>"+RELICS[k].n+"</b><br>"+p.n+" 앞에서 몰래 훔칠 수 있다. 밤이거나 은신 중이면 덜 들킨다",4600);updateHUD();});}
function rlBuyCall(k){const q=rlGone()[k];if(!q||q.b===aucDay())return;q.b=aucDay();saveGame(false);const o={sprite:AUC_WHO[q.w][0],name:whoN(q.w),sub:"📞 전화"};
 if(Math.random()<.35){storyDlg({...o,lines:["<b>"+RELICS[k].n+"</b>? 팔 생각 없소."],btns:[{t:"알겠소",fn:()=>openRelics()}]});return;}
 const v=aucWon(q.v*rand(1.6,2.6));storyDlg({...o,lines:["<b>"+RELICS[k].n+"</b> 말이오? 좋소. <b>"+wonKo(v)+"</b>이면 넘기겠소."],btns:[{t:"💰 "+wonKo(v)+"에 산다",fn:()=>{if(player.money<v){toast("돈이 부족하다",2000);return;}if(!rlGone()[k])return;player.money-=v;rvS().w[q.w]+=v;closePanel();sCoin();rlGet(k);}},{t:"너무 비싸다",fn:()=>openRelics()}]});}
function rlStealAct(){if(!rlS||rlS.on||inInterior||inStation||player.inCar||player.jailed||Math.hypot(player.x-rlS.x,player.y-rlS.y)>90)return null;return{label:"E 🖐 "+RELICS[rlS.k].n+" 훔치기",x:rlS.x,y:rlS.y-20,fn:()=>{const q=rlS&&rlGone()[rlS.k];if(!q){rlS=null;return;}if(wanted>0){toast("경찰에게 쫓기는 중에는 훔칠 수 없다",2200);return;}q.t=aucDay();rlS.on=1;rlS.p=0;rlS.t=0;saveGame(false);toast("🖐 숨을 죽이고 문을 딴다. 자리를 뜨면 실패한다",2600);}};}
function rlStealTick(dt){const S=rlS;if(!S)return;if(!rlGone()[S.k]){rlS=null;return;}if(!S.on)return;
 const fail=t=>{rlS=null;toast(t,3600);updateHUD();};if(player.dead||player.jailed||player.inCar||inInterior||Math.hypot(player.x-S.x,player.y-S.y)>110){fail("🖐 자리를 떠나서 실패했다. 내일 다시 노려 보자");return;}
 S.p+=dt/(stealthT>0?8:12)*100;if((S.t+=dt)<1)return;S.t=0;floater(player.x,player.y-96,"🖐 "+Math.min(100,Math.round(S.p))+"%","#ffd98a");
 const see=q=>!q.dead&&!isThrall(q)&&!isCrew(q)&&Math.hypot(q.x-player.x,q.y-player.y)<260&&lineOfSight(q.x,q.y,player.x,player.y),eye=stealthT<=0&&(citizens.some(see)||police.some(see));
 const w=rlGone()[S.k].w,r=((stealthT>0?.02:isNight()?.04:.07)+(eye?.09:0))*1.3;
 if(Math.random()<r){fail("🚨 <b>들켰다!</b> 경비가 경찰을 불렀다. 도망쳐라!");beep(880,.5,"square",.05);addCrime(8,"유물 절도",player.x,player.y);return;}
 if(S.p>=100){const k=S.k;rvMad(rlGone()[k].w,2);rlS=null;addKarma("bad","heist");rlGet(k);}}
/* ===== AI 플레이어와 보스의 속셈 =====
   번호는 AUC_WHO와 같다: 0 한강파 보스 · 1 흑조파 보스 · 2 서울시장 · 3 강유나 · 4 박건우 · 5 최하린.
   story.rv {w [재산], g [나에게 품은 원한], l [시켜서 빼앗아 간 내 돈], t 다음 일까지 남은 초}
   사람을 시켜 불을 지르고, 집과 은행을 털고, 집에 쳐들어온다. 서로에게도 한다. 시킨 놈을 잡아야 누가 시켰는지 안다 */
const RV_W=[150e8,120e8,200e8,90e8,60e8,45e8],RV_CUT=3e7;let rvInc=60,rvG=null;
function rvLoad(d){d=d&&typeof d==="object"?d:{};const a=(q,f,m)=>[0,1,2,3,4,5].map(i=>Array.isArray(q)&&Number.isFinite(+q[i])?clamp(+q[i],0,m):f(i));return{w:a(d.w,i=>RV_W[i],5e10),g:a(d.g,()=>0,6),l:a(d.l,()=>0,1e10),t:Number.isFinite(+d.t)&&d.t!==undefined?clamp(+d.t,30,1800):rand(600,1200),d:[0,1,2,3,4,5].map(i=>Array.isArray(d.d)&&RV_DO[d.d[i]]?d.d[i]:""),...bvLoad(d),f:[0,1,2,3,4,5].map(i=>Array.isArray(d.f)&&Number.isFinite(+d.f[i])?clamp(+d.f[i],-5,10):0),ph:phLoad(d.ph),p:d.p&&RVF.includes(d.p.a)&&RVF.includes(d.p.b)&&d.p.a!==d.p.b?{a:d.p.a,b:d.p.b,t:clamp(+d.p.t||0,0,1500)}:null};}
const rvS=()=>story.rv||(story.rv=rvLoad()),rvIx=e=>e.mayor?2:3+(e.rivalIdx|0),rvE=i=>enemies.find(e=>e.rival&&!e.dead&&!isThrall(e)&&rvIx(e)===i),rvUp=i=>i<2?!gangRest(AUC_WHO[i][0])&&!gangThrall(AUC_WHO[i][0]):!!rvE(i);
const rvN=e=>{if(!e.rival)return 0;const g=story.rg,i=rvIx(e);let n=0;if(g)for(const k in g)if(g[k].w===i)n++;return n;},rvMad=(i,v)=>{const S=rvS();if(i>=0&&i<6)S.g[i]=clamp(S.g[i]+v,0,6);};
const rvHomes=()=>hgdHomes().filter(h=>!h.vl&&homeFB().some(b=>b.home===h.id)),rvB=id=>homeFB().find(b=>b.home===id);
const rvGuard=id=>{const L=homeGuards(id);if(!L.length||Math.random()>[0,.6,.78,.9][Math.min(3,L.length)])return null;crewExp(L[0],30);return L[0];};
function rvTake(i,from){ /* 가진 돈이나 예금의 1%까지, 많아야 3,000만 원. 시킨 사람을 쓰러뜨리면 돌아온다 */
 const v=Math.min(RV_CUT,Math.floor((from==="bank"?bank.dep:player.money)*.01/1e4)*1e4);if(!(v>0))return 0;if(from==="bank")bank.dep-=v;else player.money-=v;const S=rvS();S.l[i]+=v;S.w[i]+=v;updateHUD();saveGame(true);return v;}
function rvBack(i,v){const S=rvS();v=Math.min(v,S.l[i]);if(!(v>0))return 0;S.l[i]-=v;S.w[i]=Math.max(0,S.w[i]-v);player.money+=v;sCoin();updateHUD();saveGame(true);return v;}
function rvTick(dt){
 rvBrainTick(dt);const S=rvS();phTick(dt);if(!S.sd)bvSeed();if((rvInc-=dt)<=0){rvInc=60;bvRent();for(let i=0;i<6;i++)if(rvUp(i))S.w[i]=Math.min(5e10,S.w[i]+RV_W[i]*rand(.001,.004));}
 if((S.t-=dt)>0)return;if(turfBusy()||war||clash||wanted>0||player.dead||rvG||inInterior&&inInterior.homeId||$("uiPanel").style.display==="flex"){S.t=40;return;}
 const ok=player.level>=5&&Math.random()<.55&&rvPlot();if(!ok)rvFeud();S.t=rand(900,1700);}
function rvPlot(kind,by){
 const S=rvS(),A=[0,1,2,3,4,5].filter(i=>rvUp(i)&&S.f[i]<5&&!(i===0&&story.e2==="gang"));if(by===undefined){if(!A.length)return false;let q=Math.random()*A.reduce((a,i)=>a+1+S.g[i],0);by=A[0];for(const i of A)if((q-=1+S.g[i])<=0){by=i;break;}}
 const H=pick(rvHomes()),b=H&&rvB(H.id),K=[];if(b&&arsonOk(b))K.push("fire");if(H&&player.money>=2e7)K.push("home");if(H)K.push("raid");if(bank.dep>=2e7)K.push("bank");kind=kind||rvKind(by,K);if(!K.includes(kind))return false;
 const out=!inInterior&&!inStation,D=H?Math.hypot(H.x-player.x,H.y-player.y):1e9;
 if(kind==="bank"){if(out&&!vils("bank").length&&bankRaid()){const v=rvTake(by,"bank");vils("bank").forEach(e=>{e._by=by;e._cut=v;});if(v)setTimeout(()=>toast("🏦 <b>내 예금 "+wonKo(v)+"도 사라졌다</b><br>달아나는 강도를 모두 잡으면 되찾는다",4600),5400);return true;}
  const v=rvTake(by,"bank");toast("🏦 <b>한강은행이 털렸다!</b><br>내 예금 <b>"+wonKo(v)+"</b>이 사라졌다. 누군가 시킨 일 같다",5600);news("속보: 한강은행 금고가 털렸습니다. 경찰은 배후가 있는 것으로 보고 있습니다.");return true;}
 if(out&&D<1050){
  if(kind==="raid"){rvRaid(H,by);return true;}
  const p=gangSpot(H.x,H.y+60,380,640);if(p){const e=makeVil("fire",p.x,p.y,{name:kind==="fire"?"방화범":"도둑",hp:190,up:14,sp:152,dm:10,tier:2,col:"#ff7b3c",sprite:pick(["con0","con1"])});e.tb=b;e._by=by;if(kind==="home")e._job="home";enemies.push(e);return true;}}
 const g=rvGuard(H.id);if(g){hgdCall(g,kind==="fire"?"<b>"+H.name+"</b>에 불을 지르려던 놈을 막았습니다! 누가 시킨 것 같습니다.":kind==="raid"?"<b>"+H.name+"</b>에 괴한들이 쳐들어왔는데 쫓아냈습니다!":"<b>"+H.name+"</b>을(를) 털려던 도둑을 쫓아냈습니다!");return true;}
 if(kind==="fire"){startBuildingFire(b,false);news("속보: "+H.name+" 화재는 누군가 일부러 지른 불로 보입니다.");return true;}
 const v=rvTake(by,"home");toast(kind==="raid"?"💥 <b>괴한들이 내 집에 쳐들어왔다!</b> ("+H.name+")<br>집을 뒤져 <b>"+wonKo(v)+"</b>을 가져갔다. 누군가 시킨 일 같다":"🏠 <b>내 집에 도둑이 들었다!</b> ("+H.name+")<br><b>"+wonKo(v)+"</b>이 사라졌다. 누군가 시킨 일 같다",6000);news("속보: "+H.name+"에 "+(kind==="raid"?"괴한들이 쳐들어왔습니다.":"도둑이 들었습니다.")+" 경찰이 조사하고 있습니다.");return true;}
/* 집에 쳐들어오는 무리: 문을 부수고 들어가 돈을 챙겨 달아난다. 가까이 가면 덤빈다 */
function rvRaid(H,by){const p=gangSpot(H.x,H.y+60,420,680)||{x:H.x,y:H.y+420};rvG={by,H,t:0,n:0,cut:0};
 for(let i=0;i<4;i++){const e=makeVil("goon",p.x+(i%2)*46-23,p.y+(i>>1)*34,i?{name:"괴한",hp:230,up:18,sp:138,dm:12,tier:2,col:"#ff5a5a"}:{name:"괴한 두목",hp:360,up:26,sp:134,dm:15,tier:3,col:"#ff3b3b"});e.look=i*2+1;e._by=by;e._gi=i;collide(e,14);enemies.push(e);}
 toast("💥 <b>괴한들이 내 집으로 몰려간다!</b> ("+H.name+")<br>문이 부서지기 전에 막자",5000);beep(110,.3,"sawtooth",.05);}
function rvGoon(e,d,t,dt,finish,see){
 const G=rvG;if(!G){vilRun(e,player,132,dt);e._go=(e._go||0)+dt;finish(14);return;}
 const f=tfMen("my").filter(o=>!o.dead&&dist(o,e)<230).sort((a,b)=>dist(a,e)-dist(b,e))[0];tfMen("my").forEach(o=>{if(!o.dead&&!o._ms&&(!o._foe||o._foe.dead)&&dist(o,e)<520)o._foe=e;});
 if(see&&!player.inCar&&(d<200||timeNow-(e._lastHitT===undefined?-99:e._lastHitT)<6&&d<520||e.aggro&&d<360)){e.aggro=true;fightMove(e,player,t,dt,finish);return;}
 e.aggro=false;if(f){fightMove(e,f,t,dt,finish);return;}
 const x=G.H.x+(e._gi-1.5)*40,y=G.H.y+34+(e._gi%2)*14,q=Math.hypot(x-e.x,y-e.y);if(q>40&&!(q<130&&(e._nr=(e._nr||0)+dt)>2)){steer(e,x,y,112,dt);finish(14);return;}
 e.vx*=.7;e.vy*=.7;e.face=angLerp(e.face,-Math.PI/2,dt*8);G.n+=dt;if((e._sm=(e._sm||.5)-dt)<=0){e._sm=1.1;e.attackT=.26;burst(e.x+rand(-14,14),e.y-46,"#c9a86a",7,150);if(d<700)sHit();}
 if(G.n>34){const v=rvTake(G.by,"home"),by=G.by;rvG=null;vils("goon").forEach(o=>{o._cut=v;o.heat=40;});toast("💥 <b>문이 부서졌다!</b><br>괴한들이 <b>"+wonKo(v)+"</b>을 들고 달아난다. 모두 잡으면 되찾는다",5000);}
 finish(14);}
function rvGoonTick(){const G=rvG;if(!G||vils("goon").length)return;rvG=null;if(G.dn>=4){rvMad(G.by,.5);toast("💪 <b>괴한들을 모두 막아 냈다!</b> ("+G.H.name+")<br>시킨 사람: <b>"+whoN(G.by)+"</b>",5000);return;}
 const v=rvTake(G.by,"home");toast("💥 <b>괴한들이 집을 뒤지고 떠났다</b> ("+G.H.name+")<br><b>"+wonKo(v)+"</b>이 사라졌다",5000);}
function rvCaught(e){ /* 시킨 일을 하던 사람을 내가 잡았다. 마지막 한 명이 누가 시켰는지 털어놓는다 */
 const i=e._by;if(i===undefined||e._told)return;const L=e.vil==="fire"?[]:vils(e.vil).filter(o=>o!==e&&o._by===i);if(L.length)return;e._told=1;if(e.vil==="goon")rvG=null;
 const v=e._cut?rvBack(i,e._cut):0;rvMad(i,.5);setTimeout(()=>toast("🗣 <b>붙잡힌 "+e.mtype.name.replace(/ 두목/,"")+"이 털어놓았다</b><br>시킨 사람: <b>"+whoN(i)+"</b>"+(v?"<br>빼앗긴 돈 "+wonKo(v)+"을 되찾았다":""),5600),4300);}
function rvDown(i){if(i<0)return;rvMad(i,1.5);const v=rvBack(i,rvS().l[i]);if(v)setTimeout(()=>toast("💰 <b>"+whoN(i)+"</b> 쪽이 빼앗아 간 내 돈 <b>"+wonKo(v)+"</b>을 되찾았다",4600),5200);}
function rvFeud(){ /* 저희끼리도 유물과 돈을 뺏고 불을 지른다 */
 const S=rvS(),A=shuffleArr([0,1,2,3,4,5].filter(rvUp));if(A.length<2)return false;const[a,b]=A,g=rlGone(),k=Object.keys(g).find(k=>g[k].w===b&&!(rlS&&rlS.k===k)&&!(auc&&auc.k===k));
 if(k&&Math.random()<.35){g[k].w=a;news("소문: "+whoN(b)+" 쪽이 갖고 있던 "+RELICS[k].n+", 도둑맞아 "+whoN(a)+" 손에 들어갔다고 합니다.");}
 else{const v=Math.round(Math.min(1e9,S.w[b]*rand(.03,.1))/1e6)*1e6,fire=Math.random()<.4;S.w[b]-=v;if(!fire)S.w[a]=Math.min(5e10,S.w[a]+v);news(fire?"속보: "+whoN(b)+" 쪽 창고에 누군가 불을 질렀습니다. 피해액은 "+wonKo(v)+"입니다.":"속보: "+whoN(b)+" 쪽 금고가 털렸습니다. "+wonKo(v)+"이 사라졌습니다.");}
 rvE(a)&&rivalGainExp(rvE(a),40,"");return true;}
/* 싸움 실력: 날아오는 내 공격을 옆으로 피하고, 움직일 곳을 내다보고 쏜다 */
function rvDodge(e,dt){e._dg=(e._dg||0)-dt;if(e._dg>0||e.stunT>0)return;for(const p of projectiles){if(!p.friendly)continue;const dx=e.x-p.x,dy=e.y-32-p.y,q=Math.hypot(dx,dy),v=Math.hypot(p.vx,p.vy);if(q>210||v<60||(dx*p.vx+dy*p.vy)/(q*v+.01)<.9)continue;
  e._dg=e.mayor?1.5:2;if(Math.random()>.6)return;const s=dx*p.vy-dy*p.vx>0?1:-1,X=e.x+p.vy/v*70*s,Y=e.y-p.vx/v*70*s,o={x:X,y:Y};collide(o,16);if(Math.hypot(o.x-X,o.y-Y)>24)return;e._dx=[(o.x-e.x)/.16,(o.y-e.y)/.16,.16];return;}}
function rvSlide(e,dt){const q=e._dx;if(!q)return;const s=Math.min(dt,q[2]);e.x+=q[0]*s;e.y+=q[1]*s;if((q[2]-=dt)<=0)e._dx=null;}
const rvLead=t=>{const c=t===player&&player.inCar||t;return{x:t.x+clamp((c.vx||0)*.35,-90,90),y:t.y+clamp((c.vy||0)*.35,-90,90)};};
/* ===== 스스로 판단하는 여섯 명 =====
   15초마다 한 명씩 돌아가며 지금 형편(재산 · 팀원 · 힘 · 구역 · 원한)을 보고 가장 이로운 일을 고른다.
   story.rv.d [요즘 하는 일] · story.rv.p {a, b, t} 손을 잡은 두 세력과 남은 초 · hgOf().pl {f, i} 다음에 노리는 구역 */
const RVF=["hg","ic","mayor"],RV_DO={men:"팀원을 모으는 중",train:"힘을 기르는 중",war:"다른 구역을 노리는 중",pact:"다른 세력과 손을 잡았다",earn:"돈을 버는 중",save:"큰돈을 아껴 두는 중",hold:"구역을 지키는 중"};
const RV_LOVE=[["men","quest","def","hp"],["melee","strong","thr","spd"],["shop","wage","star","law","magi"],["shop","wage","quest","job"],["def","hp","star","regen"],["melee","skill","area","strong","spd","mana"]];
let rvBt=20,rvBi=0;
const rvAlly=(a,b)=>{const p=story.rv&&story.rv.p;return!!p&&p.t>0&&(p.a===a&&p.b===b||p.a===b&&p.b===a);};
const rvWin=(f,o)=>clamp(.5+.03*(tfStr(f)-tfStr(o))-.05*(tfN(f)-tfN(o)),.2,.8);
const rvLeader=()=>["hg","ic","mayor","my"].filter(f=>tfN(f)>=4).sort((a,b)=>tfN(b)-tfN(a))[0];
function rvWarW(f,o,i){ /* 이길 만하고 값나가는 구역부터. 손잡은 세력은 치지 않고 가장 큰 세력을 먼저 견제한다 */
 if(rvAlly(f,o))return 0;const q=o==="my"?clamp(.5+.03*(tfStr(f)-tfStr(o)),.2,.8):rvWin(f,o),h=hgOf(),L=rvLeader();
 return(q<.38?.2:q*2)*(TF_TAX[i]/4)*(L===o&&L!==f?1.6:1)*(o==="my"?.36+rvS().g[RVF.indexOf(f)]*.05:1)*(h.pl&&h.pl.f===f&&h.pl.i===i?5:1);}
function rvBrain(i){
 const S=rvS(),h=hgOf(),U=[],add=(k,u,fn)=>U.push([k,u+rand(0,.18),fn]);if(!rvUp(i))return"";const day=nowClock().getDay(),near=day===5||day===6,w=S.w[i];
 if(i<3){const f=RVF[i],n=h.n[f],cap=tfCap(f),me=tfStr(f),foes=["hg","ic","mayor"].filter(o=>o!==f&&!rvAlly(f,o)),top=Math.max(...foes.map(tfStr),0),L=rvLeader();
  S.w[i]=Math.min(5e10,w+tfList(f).split(", ").filter(Boolean).length*4e6);
  if(n<cap&&w>8e8)add("men",.25+(1-n/cap)*1.1+(top>me?.2:0),()=>{const v=Math.min(irand(1,3),cap-n);tfMenN(f,v);S.w[i]-=v*8e7;});
  if(w>1.2e9)add("train",.35+clamp((top-me)*.07,-.2,.5),()=>{S.w[i]-=2.5e8;if(i===2){const m=getMayor();if(m)rivalGainExp(m,90,"");}else tfExp(f,16);});
  let b=null,bw=0;h.o.forEach((o,z)=>{if(o===f||o!=="my"&&z===TF[o].hq||o==="my"&&f==="hg"&&story.e2==="gang")return;const q=rvWarW(f,o,z)*(o==="my"?.7:1);if(q>bw){bw=q;b=z;}});
  if(b!==null&&!war)add("war",clamp(bw*.42,0,1.15)-(n<8?.3:0),()=>{h.pl={f,i:b};if(h.o[b]!=="my"&&h.wt>70&&Math.random()<.5)h.wt=Math.max(60,h.wt*.6);});
  const o=foes.filter(o=>o!==L).sort((a,b)=>tfStr(b)-tfStr(a))[0];if(L&&L!==f&&o&&!(S.p&&S.p.t>0))add("pact",.55+(tfN(L)-4)*.2,()=>{S.p={a:f,b:o,t:1500};news("소문: "+TF[f].n+" 쪽과 "+TF[o].n+" 쪽이 손을 잡고 "+(L==="my"?"새로 뜨는 세력":TF[L].n+" 쪽")+"을 견제한다고 합니다.");});
  if(near&&w<1.2e10)add("save",.7,()=>{S.w[i]+=3e7;});add("hold",.45+(tfN(f)<2?.3:0),()=>{tfExp(f,4);});}
 else{const e=rvE(i),P=e.person,free=!e.aggro&&!["fight","duel","seekDemon","retreat"].includes(e.goal),go=g=>{if(free){e.goal=g;e.goalT=rand(18,30);rivalSetGoalPoint(e);}};
  add("earn",.5+(w<6e9?.35:0)+(P==="탐욕"?.2:0),()=>{S.w[i]=Math.min(5e10,w+RV_W[i]*.0025);go("earn");});
  if(w>2e9)add("train",.45+(e.rivalLv<player.level+6?.3:0)+(P==="전투"?.2:0),()=>{S.w[i]-=2e8;rivalGainExp(e,60,"");});
  add("war",.35+(P==="영역"?.3:0),()=>go("expand"));if(near&&w<8e9)add("save",.6,()=>{S.w[i]+=3e7;});}
 U.sort((a,b)=>b[1]-a[1]);const c=U[0];c[2]();S.d[i]=c[0];return c[0];}
function rvBrainTick(dt){const S=rvS();if(S.p&&(S.p.t-=dt)<=0)S.p=null;if((rvBt-=dt)>0)return;rvBt=15;rvBrain(rvBi);bvLife(rvBi);rvBi=(rvBi+1)%6;}
const rvPlan=f=>{const i=RVF.indexOf(f),S=story.rv;if(i<0||!S||!rvUp(i))return"";const p=S.p&&S.p.t>0&&(S.p.a===f?S.p.b:S.p.b===f?S.p.a:"");return(S.d[i]?"<br>🧠 "+RV_DO[S.d[i]]:"")+(p?"<br>🤝 "+TF[p].n+" 쪽과 손잡음":"");};
/* 무슨 일을 시킬지: 돈이 아쉬우면 털고, 원한이 깊으면 불을 지르거나 쳐들어온다 */
function rvKind(i,K){const S=rvS(),mad=S.g[i],poor=S.w[i]<RV_W[i]*.8,w=k=>k==="fire"?.6+mad*.35:k==="raid"?.5+mad*.45:1+(poor?1.2:0);let q=Math.random()*K.reduce((a,k)=>a+w(k),0);for(const k of K)if((q-=w(k))<=0)return k;return K[0];}
/* 우두머리의 싸움: 날아오는 공격을 피하고, 밀리면 한 번 물러나 숨을 고르며 부하를 부른다. 내가 약해지면 몰아붙인다 */
function bossWit(e,t,dt,finish){
 if(e.npcId!=="hg-boss"&&e.npcId!=="ic-boss"||e._st)return false;rvDodge(e,dt);rvSlide(e,dt);
 if(e.hp>e.maxhp*.8)e._rt=undefined;
 if(e._rt===undefined&&e.hp<e.maxhp*.32&&!(e.stunT>0)){e._rt=5;floater(e.x,e.y-112,"숨 좀 고르자","#ffe9a8");(e.npcId==="hg-boss"?gangRage:icRage)(e,player);}
 if(e._rt>0){e._rt-=dt;e.hp=Math.min(e.maxhp*.55,e.hp+e.maxhp*.035*dt);if(dist(e,player)<420)vilRun(e,player,t.speed*1.1,dt);else{e.vx*=.8;e.vy*=.8;e.face=Math.atan2(player.y-e.y,player.x-e.x);}finish(14);return true;}
 return false;}
/* ===== 경매에서 겨루기 =====
   저마다 탐내는 유물이 다르다. 값을 매겨 두고 그 안에서 겨루며, 부르는 버릇도 다르다 */
const AUC_ST=[{p:.75,j:0},{p:.8,j:.45},{p:.18,j:.1},{p:.8,j:.15},{p:.65,j:0},{p:.85,j:.3}]; /* p 바로 받아칠 확률 · j 크게 부를 확률. 시장은 끝까지 기다렸다가 부른다 */
const aucBase=(k,my)=>aucWon(Math.max(my?2e8:3e8,rlP(k)*(my?5e7:7e7)));
function aucWant(i,k){const S=rvS(),b={...RELICS[k].b,...(RELICS[k].nb||{})},m=RV_LOVE[i].filter(q=>b[q]).length;if(!m&&Math.random()<.22)return 0;
 return Math.min(S.w[i]*(m?.8:.55),rlP(k)*1e8*(.95+.3*Math.min(2,m)+rand(-.12,.3))*AUC_WHO[i][2]);}
const aucCan=(r,i,v)=>{if(i===auc.lead||r.m<=0)return false;const L=auc.R[auc.lead];if(L&&r.i<3&&L.i<3&&rvAlly(RVF[r.i],RVF[L.i]))return false;return r.m*(auc.lead===99?1+rvS().g[r.i]*.025:1)>=v;}; /* 손잡은 사이끼리는 값을 올리지 않는다. 나에게 원한이 있으면 조금 더 부른다 */
function aucPick(){ /* 이번에 부를 사람과 값. 없으면 null */
 const v=aucBidV(1.1),L=shuffleArr(auc.R.map((r,i)=>i)).filter(i=>aucCan(auc.R[i],i,v)&&Math.random()<(auc.c>=2?.97:auc.c===1?Math.max(.55,AUC_ST[auc.R[i].i].p):AUC_ST[auc.R[i].i].p));if(!L.length)return null;
 const i=L[0],r=auc.R[i],big=aucBidV(1.25);return Math.random()<AUC_ST[r.i].j&&r.m*.9>=big?{i,v:big,j:big>v}:{i,v};}
/* ===== AI봇의 살림 =====
   여섯 명이 플레이어처럼 건물 · 집 · 주식 · 차를 사고팔고 용병을 고용한다. 퀘스트만 하지 않는다. 번호는 AUC_WHO와 같다.
   story.rv.b {건물: [주인, 산 값]} · m {집: [주인, 산 값]} · s [주식 {종목 코드: [주식 수, 평균 값]}] · c [차 이름들] · h [용병 수] · n [요즘 산 것] · sd 처음 나눠 줬는지 */
const BV_ST=[{b:1.2,s:.6,c:1.1,m:.7,tp:.14,sl:.09,mo:1},{b:.8,s:1.1,c:.7,m:.6,tp:.25,sl:.15,mo:1},{b:1.5,s:.9,c:.4,m:1,tp:.1,sl:.07,mo:0},{b:.9,s:1.4,c:1.3,m:1.2,tp:.18,sl:.1,mo:1},{b:1,s:.9,c:.8,m:.7,tp:.12,sl:.12,mo:-1},{b:1.3,s:1,c:.6,m:.9,tp:.1,sl:.08,mo:-1}]; /* 저마다 다른 버릇: b 건물 s 주식 c 차 m 집을 좋아하는 정도 · tp 이만큼 벌면 판다 sl 이만큼 잃으면 판다 · mo 1 오르는 주식 -1 떨어진 주식을 산다 */
const BV_MAX=9,bvNew=()=>({b:{},m:{},s:[{},{},{},{},{},{}],c:[[],[],[],[],[],[]],h:[0,0,0,0,0,0],n:["","","","","",""],sd:0});
function bvLoad(d){const o=bvNew(),t=v=>Math.max(0,Math.min(1e12,+v||0)),own=(q,to,n)=>{if(q&&typeof q==="object")for(const k of Object.keys(q).slice(0,n)){const a=q[k];if(Array.isArray(a)&&AUC_WHO[a[0]])to[k.slice(0,40)]=[a[0]|0,t(a[1])];}};
 if(!d||typeof d!=="object"||!d.sd)return o;o.sd=1;own(d.b,o.b,80);own(d.m,o.m,20);
 for(let i=0;i<6;i++){const q=Array.isArray(d.s)&&d.s[i];if(q&&typeof q==="object")for(const k of Object.keys(q).slice(0,8)){const a=q[k];if(Array.isArray(a)&&a[0]>0&&a[1]>0)o.s[i][k.slice(0,10)]=[Math.floor(t(a[0])),t(a[1])];}
  if(Array.isArray(d.c)&&Array.isArray(d.c[i]))o.c[i]=d.c[i].filter(n=>bvCar(n)).slice(0,3);if(Array.isArray(d.h))o.h[i]=clamp(d.h[i]|0,0,5);if(Array.isArray(d.n))o.n[i]=String(d.n[i]||"").replace(/[<>&"]/g,"").slice(0,40);}
 return o;}
const bvCar=n=>SUPER_MODELS.find(m=>m.name===n&&m.won>0&&!/드롭테일/.test(n)),bvCode=k=>STOCK_DEFS.findIndex(d=>d.code===k);
const bvOwn=id=>{const q=!biz.own[id]&&rvS().b[id];return q||null;},bvHome=id=>{const q=!ownedHomes.has(id)&&rvS().m[id];return q||null;};
const bvBiz=i=>Object.keys(rvS().b).filter(k=>rvS().b[k][0]===i&&!biz.own[k]).map(bizGet).filter(Boolean),bvHomes=i=>PROPERTIES.filter(h=>{const q=bvHome(h.id);return q&&q[0]===i;});
const bvStk=i=>{const q=rvS().s[i];return stocks?Object.keys(q).reduce((a,k)=>{const j=bvCode(k);return a+(j<0?0:q[k][0]*stocks.p[j]);},0):0;};
const bvWorth=i=>rvS().w[i]+bvBiz(i).reduce((a,z)=>a+bizPrice(z),0)+bvHomes(i).reduce((a,h)=>a+homePrice(h),0)+bvStk(i)+rvS().c[i].reduce((a,n)=>a+bvCar(n).won*.8,0);
/* AI봇이 가진 건물은 시세보다 조금 더 줘야 판다. 나에게 원한이 있으면 더 비싸게 부른다 */
const bvUp=q=>1.1+rvS().g[q[0]]*.05,bizAsk=z=>{const q=bvOwn(z.id);return q?bizRound(bizPrice(z)*bvUp(q)):bizPrice(z);},homeAsk=h=>{const q=bvHome(h.id);return q?bizRound(homePrice(h)*bvUp(q)):homePrice(h);};
function bvPaid(kind,id,v){ /* 내가 AI봇의 것을 샀다: 돈은 그 사람에게 간다 */
 const S=rvS(),q=S[kind][id];if(!q)return"";delete S[kind][id];S.w[q[0]]=Math.min(5e10,S.w[q[0]]+v);return whoN(q[0]);}
function bvTake(kind,id,v,not){ /* 매물이 나왔다: 돈이 넉넉한 AI봇이 산다 */
 const S=rvS(),L=shuffleArr([0,1,2,3,4,5]).filter(i=>i!==not&&rvUp(i)&&S.w[i]>v*1.8&&(kind==="b"?bvBiz(i).length<BV_MAX:bvHomes(i).length<3));if(!L.length||Math.random()>.7)return-1;
 const i=L[0];S.w[i]-=v;S[kind][id]=[i,v];return i;}
let bvNews=0;
const bvTell=(i,t,big)=>{rvS().n[i]=t.slice(0,40);if(big&&timeNow>bvNews){bvNews=timeNow+300;news("소문: "+whoN(i)+" 쪽이 "+t+"고 합니다.");}};
const bvNm=n=>String(n).replace(/^[^\w가-힣]+\s*/,"");
function bvSeed(){ /* 처음부터 가지고 있던 건물: 저마다 자기 동네에서 재산의 3분의 1쯤 */
 const S=rvS();S.sd=1;for(let i=0;i<6;i++){const p=whoAt(i);if(!p)continue;let left=Math.min(S.w[i],RV_W[i])*.35,n=0;
  for(const z of shuffleArr(bizList().filter(z=>!z.gold&&!biz.own[z.id]&&!S.b[z.id]&&z.k!=="stall").sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y)).slice(0,30))){const v=bizPrice(z);if(v>left||n>=4)continue;left-=v;S.w[i]-=v;S.b[z.id]=[i,v];n++;}}}
function bvSell(i,z,why){const S=rvS(),v=Math.round(bizPrice(z)*.97);delete S.b[z.id];S.w[i]=Math.min(5e10,S.w[i]+v);const j=bvTake("b",z.id,bizPrice(z),i);bvTell(i,bvNm(z.n)+"을(를) "+(j>=0?whoN(j)+"에게 ":"")+"팔았다",v>=1e9);return why||"sell";}
function bvStock(i,sum){ /* 버릇대로 고른 주식을 산다 */
 const S=rvS(),st=BV_ST[i],own=S.s[i];if(!stocks||Object.keys(own).length>=5)return"";
 const L=STOCK_DEFS.map((d,j)=>({j,u:(st.mo?st.mo*clamp(chgPct(j),-12,12):6-d.vol*200)+(d.div||0)*.6+rand(0,7)})).filter(o=>!own[STOCK_DEFS[o.j].code]&&stocks.p[o.j]>0&&Math.abs(chgPct(o.j))<25).sort((a,b)=>b.u-a.u),o=L[0];if(!o)return"";
 const p=stocks.p[o.j],n=Math.floor(sum/(p*(1+FEE_RATE)));if(n<1)return"";S.w[i]-=Math.ceil(n*p*(1+FEE_RATE));own[STOCK_DEFS[o.j].code]=[n,p];bvTell(i,STOCK_DEFS[o.j].name+" 주식을 샀다",sum>=1e9);return"stock";}
function bvStkSell(i,all){const S=rvS(),own=S.s[i],st=BV_ST[i];if(!stocks)return"";let r="";for(const k of Object.keys(own)){const j=bvCode(k);if(j<0){delete own[k];continue;}const[n,a]=own[k],p=stocks.p[j],g=p/a-1;if(!all&&g<st.tp&&g>-st.sl)continue;
  S.w[i]=Math.min(5e10,S.w[i]+Math.floor(n*p*(1-FEE_RATE-TAX_RATE)));delete own[k];bvTell(i,STOCK_DEFS[j].name+" 주식을 팔았다",n*p>=1e9&&Math.abs(g)>.1);r="stkSell";if(all)break;}return r;}
function bvLife(i){ /* 한 번에 한 가지씩 살림을 한다 */
 const S=rvS(),st=BV_ST[i];if(!rvUp(i))return"";const tot=bvWorth(i),w=S.w[i],B=bvBiz(i),day=nowClock().getDay(),keep=tot*(day===5||day===6?.55:.3);
 const cut=bvStkSell(i,false);if(cut)return cut;
 if(w<tot*.12||w<2e8){ /* 돈이 마르면 주식, 차, 건물 차례로 판다 */
  if(bvStkSell(i,true))return"stkSell";if(S.c[i].length){const n=S.c[i].pop();S.w[i]+=Math.round(bvCar(n).won*.8);bvTell(i,n+"을(를) 팔았다");return"carSell";}
  const z=B.sort((a,b)=>bizPrice(b)/S.b[b.id][1]-bizPrice(a)/S.b[a.id][1])[0];return z?bvSell(i,z):"";}
 const hot=B.find(z=>bizPrice(z)>S.b[z.id][1]*1.35);if(hot&&Math.random()<.35)return bvSell(i,hot);
 const H=bvHomes(i),hh=H.find(h=>homePrice(h)>S.m[h.id][1]*1.4);if(hh&&Math.random()<.3){const v=Math.round(homePrice(hh)*.97);delete S.m[hh.id];S.w[i]+=v;bvTell(i,hh.name+"을(를) 팔았다",v>=1e9);return"homeSell";}
 const free=w-keep;if(free<5e7)return"";const U=[["stock",st.s],["biz",B.length<BV_MAX?st.b:0],["home",H.length<3?st.m*.35:0],["car",S.c[i].length<3?st.c*.35:0],["crew",i>2&&S.h[i]<5?.4:0],["",.8]];
 let q=Math.random()*U.reduce((a,u)=>a+u[1],0),k="";for(const u of U)if((q-=u[1])<=0){k=u[0];break;}
 if(k==="stock")return bvStock(i,Math.min(free*.6,tot*rand(.03,.1)));
 if(k==="biz"){const L=[];for(let t=0;t<26;t++){const z=pick(bizList());if(z.gold||biz.own[z.id]||S.b[z.id]||z.k==="stall"||L.includes(z))continue;const v=bizPrice(z);if(v>free*.8||v<tot*.004)continue;L.push(z);}
  const z=L.map(z=>[z,BIZ_KIND[z.k][2]*30-bizMood(z)*(st.mo<0?1.6:1)+Math.min(.6,bizPrice(z)/tot*4)+rand(0,.3)]).sort((a,b)=>b[1]-a[1])[0];if(!z)return"";const v=bizPrice(z[0]);S.w[i]-=v;S.b[z[0].id]=[i,v];bvTell(i,bvNm(z[0].n)+"을(를) 샀다",v>=1e9);return"biz";}
 if(k==="home"){const h=pick(PROPERTIES);if(h.vl||h.golden||h.id==="home1"||h.id==="home14"||ownedHomes.has(h.id)||S.m[h.id]||homePrice(h)>free*.7)return"";const v=homePrice(h);S.w[i]-=v;S.m[h.id]=[i,v];bvTell(i,h.name+"을(를) 샀다",v>=1e9);return"home";}
 if(k==="car"){const m=pick(SUPER_MODELS);if(!bvCar(m.name)||S.c[i].includes(m.name)||m.won>free*.25)return"";S.w[i]-=m.won;S.c[i].push(m.name);bvTell(i,m.name+"을(를) 샀다",m.won>=1e9);return"car";}
 if(k==="crew"){S.w[i]-=6e7;S.h[i]++;bvTell(i,"용병을 새로 고용했다");return"crew";}
 return"";}
function bvRent(){const S=rvS();for(const k in S.b){if(biz.own[k]||!bizGet(k)){delete S.b[k];continue;}const i=S.b[k][0],z=bizGet(k);S.w[i]=Math.min(5e10,S.w[i]+z.v*BIZ_KIND[z.k][2]*.08);}for(const k in S.m)if(ownedHomes.has(k)||!PROPERTIES.some(h=>h.id===k))delete S.m[k];} /* 1분마다 건물에서 들어오는 돈 */
/* ===== 가게 정보: 주인 · 지금 시세 · 뭐 하는 곳인지 ===== */
const BO_F="강고권남문민배백서손송신안양오우유윤임장전정조주차최한허홍황",BO_G=["미숙","정호","영란","태식","순자","경수","혜경","상철","은주","병철","명희","동욱","선영","기훈","옥순","재석","지혜","용만","수정","종철","현숙","성민","복남","윤정","광수","미란","덕배","소영","창식","보라"];
const boName=id=>{const h=bizHash(id+"주인");return BO_F[h%BO_F.length]+BO_G[(h>>>6)%BO_G.length];};
function shopBoss(z,b){ /* [주인, 어떤 사람인지] */
 const n=b?b.name:z.n;if(z){if(biz.own[z.id])return["나 ("+escHtml(displayName())+")","내 사업",1];const q=bvOwn(z.id);if(q)return[whoN(q[0]),"AI봇",2];if(z.gold)return ownedHomes.has("home8")?["나","",1]:["골든캐슬 주인",""];}
 if(!z)return isGangHQ(b)?[whoN(0),"한강파"]:/대저택$|^암시장$/.test(n)?["알려지지 않았다",""]:/경찰|소방|군부대|정부|우체국|박물관|교도소|법조|덕수궁|서울역/.test(n)?["나라","공공 건물"]:/성당/.test(n)?["성당",""]:["서울시","공공 건물"];
 if(z.k==="bank")return["한강금융","회사"];if(z.k==="hospital")return["서울의료재단","재단"];if(z.k==="zoo")return["서울시","맡아 운영할 사람을 찾는다"];if(/백화점/.test(n))return["백화점 본사","회사"];if(b&&b.lux||z.k==="shop"&&/명품|^🏎/.test(n))return[bvNm(n).split(" ")[0]+" 본사","회사"];
 return[boName(z.id),z.k==="tower"?"건물주":"개인 사장"];}
const SI_T=[[/대저택$/,"사유지다. 아무나 들어갈 수 없다."],[/^암시장$/,"늘 문이 닫혀 있다."],[/카센터/,"부서진 차를 고치고 색칠과 튜닝을 한다."],[/🏎/,"새 차를 전시하고 판다. 마음에 들면 바로 살 수 있다."],[/에르메스|샤넬|디올|프라다|구찌|루이비통|나이키|발렌시아가|명품/,"비싼 옷과 가방, 시계를 파는 브랜드 매장이다."],[/백화점/,"여러 매장이 모인 큰 백화점이다."],[/옷가게|패션|의류|아동복|청담 패션/,"옷과 신발을 고르고 바로 갈아입을 수 있다."],[/운동화|신발/,"신발을 판다."],[/액세서리|귀금속|안경/,"몸에 걸치는 장신구를 판다."],[/약국/,"약과 치료제를 판다. 다쳤을 때 들르자."],[/서점|교보/,"책을 파는 곳이다."],[/꽃/,"꽃을 판다."],[/한복/,"한복을 판다."],[/수산/,"싱싱한 생선과 해산물을 판다."],[/시장/,"여러 가게가 모인 시장이다."],[/카페|커피|찻집/,"커피와 차, 디저트를 판다. 먹으면 체력이 찬다."],[/디저트|떡/,"달콤한 간식을 판다. 먹으면 체력이 찬다."],[/호프|포장마차/,"안주와 술을 파는 곳이다."],[/편의점/,"도시락과 음료, 생활용품을 판다."],[/극장/,"연극과 영화를 보는 곳이다."],[/호텔/,"손님이 묵어 가는 호텔이다."],[/학원/,"학원이 모인 건물이다."],[/정미소/,"쌀을 찧는 곳이다."],[/비닐하우스|농가/,"채소를 기르는 곳이다."],[/농산물/,"농부가 기른 것을 바로 판다."],[/농기구/,"농기구를 고친다."],[/한강물산/,"겉으로는 무역 회사다. 한강파 사람들이 드나든다."],[/경찰/,"경찰이 일하는 곳이다. 유치장이 있다."],[/소방/,"소방차가 불이 나면 바로 나간다."],[/교도소/,"죄를 지은 사람이 갇히는 곳이다."],[/군부대/,"군인이 지키는 곳이다."],[/시청/,"서울시장이 일하는 곳이다."],[/세종문화회관/,"공연을 하는 큰 극장이다."],[/박물관|미술관|플라자/,"전시를 보는 곳이다."],[/우체국/,"편지와 소포를 보내는 곳이다."],[/성당/,"오래된 성당이다."],[/경마/,"말이 달리는 경주를 보고 돈을 건다."]];
const SI_K={stall:"길에서 먹을거리를 파는 노점이다.",food:"음식을 파는 곳이다. 먹으면 체력이 찬다.",shop:"물건을 파는 가게다.",tower:"회사들이 세 들어 있는 건물이다. 주인은 임대료를 받는다.",bank:"돈을 맡기고 찾는 은행이다.",hospital:"다친 몸을 치료하는 병원이다.",zoo:"동물을 구경하는 곳이다.",cine:"영화를 보는 곳이다.",conv:"도시락과 음료, 생활용품을 판다.",car:"차를 파는 곳이다."};
const siAt=o=>o.b?bizGet(bizKey(o.b.x,o.b.y))||null:bizGet("st|"+o.f.x+"|"+o.f.y)||null;
function siAbout(o,z){const n=o.b?o.b.name:o.f.name,t=SI_T.find(q=>q[0].test(n)),s=t&&!(z&&z.k==="stall")?t[1]:z&&SI_K[z.k]||"서울에 있는 건물이다.";return s+(o.b&&o.b.food&&o.b.price&&z&&/food|conv/.test(z.k)?"<br>대표 메뉴 "+rlPay(o.b.price).toLocaleString()+"원":o.f&&o.f.price?"<br>"+rlPay(o.f.price).toLocaleString()+"원":"");}
function siNear(){ /* 지금 앞에 선 가게나 건물 */
 const q=window._inter;return!q||inInterior||inStation||player.inCar||player.dead||player.jailed||player.prison?null:q.si||null;}
function openShopInfo(o){
 const z=siAt(o),b=o.b,n=b?b.name:o.f.name,W=shopBoss(z,b),kd=b?buildingKind(b):"",hh=b?shopHours(kd,n):{label:"8~23시"},op=b?shopOpen(kd,n):gameHour()>=8&&gameHour()<23,hid=/대저택$|^암시장$/.test(n),mood=z?bizMood(z):1,d=Math.round((mood-1)*100),i=z&&!z.gold?turfAt(z.x,z.y):-1,mine=z&&biz.own[z.id],ask=z?bizAsk(z):0,q=z&&bvOwn(z.id);
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><div style="font-size:13px;color:#e2bd78">ℹ️ 가게 정보</div><h2>'+escHtml(mine&&mine.nm||n)+'</h2><div class="sk" style="font-size:15px;line-height:1.55;color:#f3e6c8">'+siAbout(o,z)+'</div><div class="sk">'+
  bizRow("주인",W[0]+(W[1]?' <small style="opacity:.75">· '+W[1]+"</small>":""),W[2]===1?"#4ade80":W[2]===2?"#ff9f8a":"#ffd98a")+(z?bizRow("종류",BIZ_KIND[z.k][1]):"")+
  (z?bizRow("지금 시세",wonKo(bizPrice(z))+' <small style="color:'+(d>0?"#ff8fa3":d<0?"#7dd3fc":"#cbbf9f")+'">'+(d>0?"▲ +":d<0?"▼ ":"")+d+"%</small>","#ffd60a"):hid?"":bizRow("지금 시세","팔지 않는 건물"))+
  (q&&ask!==bizPrice(z)?bizRow("주인이 부르는 값",wonKo(ask)):"")+(hid?"":bizRow("영업 시간",hh.label+(op?" · 영업 중":" · 닫음"),op?"#4ade80":"#ff8fa3"))+
  (z?bizRow("10분에 버는 돈","약 "+wonKo(z.v*BIZ_KIND[z.k][2])):"")+(i>=0?bizRow("구역 주인",tfTxt(hgOf().o[i])):"")+'</div>'+(z&&!z.gold?mkChart(z.x,z.y):"")+
  (b?'<button class="dBtn gold" id="siIn">🚪 들어가기</button>':"")+(z?'<button class="dBtn'+(mine?" gold":"")+'" id="siBuy">'+(mine?"👑 운영하기 · 팔기":"🤝 사기 "+wonKo(ask))+'</button>':"")+'<button class="dBtn" id="siRich">🏙 서울 부자 순위</button>');
 $("uiClose").onclick=closePanel;const a=$("siIn");if(a)a.onclick=()=>{closePanel();enterBuilding(b);};if($("siBuy"))$("siBuy").onclick=()=>openBizOne(z);$("siRich").onclick=()=>openRich();}
/* 가게 앞에 서면 들어가기와 함께 뜨는 단추 */
let _siS="";function siBtn(){const o=siNear(),b=$("btnInfo"),on=o&&$("uiPanel").style.display!=="flex"&&mode==="play",p=$("prompt"),pc=!isTouch(),s=on?(pc?"p"+p.offsetTop+"|"+VW+"|"+VH:"t"+VW+"x"+VH):"";if(s===_siS)return;_siS=s;if(!on){b.style.display="none";return;}
 b.textContent=pc?"ℹ️ 가게 정보 (N)":"ℹ️ 가게 정보";b.style.display="block";b.style.bottom=pc?Math.round(b.offsetParent.clientHeight-p.offsetTop+8)+"px":getComputedStyle(p).bottom;}
/* 서울 부자 순위 */
const bvMe=()=>player.money+(bank.dep||0)+(stocks?stockValue():0)+bizMine().reduce((a,z)=>a+bizSell(z),0)+PROPERTIES.filter(h=>ownedHomes.has(h.id)).reduce((a,h)=>a+homeSell(h),0);
function openRich(sel){
 const S=rvS(),L=[0,1,2,3,4,5].map(i=>({i,n:whoN(i),v:bvWorth(i)})).concat([{i:99,n:"나",v:bvMe()}]).sort((a,b)=>b.v-a.v);
 const more=i=>{const B=bvBiz(i),H=bvHomes(i),K=Object.keys(S.s[i]).filter(k=>bvCode(k)>=0),g=rlGone(),R=Object.keys(g).filter(k=>g[k].w===i);
  return'<div class="sk" style="text-align:left">'+bizRow("현금",wonKo(S.w[i]))+bizRow("건물과 가게",B.length?wonKo(B.reduce((a,z)=>a+bizPrice(z),0)):"없음")+B.map(z=>'<button class="dBtn" data-rz="'+escHtml(z.id)+'" style="margin:3px 0;padding:6px 9px;font-size:12.5px">'+BIZ_KIND[z.k][0]+" "+escHtml(bvNm(z.n))+" · "+wonKo(bizPrice(z))+'</button>').join("")+(H.length?bizRow("집",H.map(h=>h.name).join(", ")):"")+
   (K.length?bizRow("주식",wonKo(bvStk(i)))+K.map(k=>{const j=bvCode(k),r=(stocks.p[j]/S.s[i][k][1]-1)*100;return'<div style="display:flex;justify-content:space-between;opacity:.85"><small>'+STOCK_DEFS[j].name+" "+fmtQty(S.s[i][k][0])+'</small><small style="color:'+(r>=0?"#ff8fa3":"#7dd3fc")+'">'+(r>=0?"+":"")+r.toFixed(1)+"%</small></div>";}).join(""):bizRow("주식","없음"))+
   (S.c[i].length?bizRow("차",S.c[i].join(", ")):"")+(R.length?bizRow("유물",R.map(k=>RELICS[k].n).join(", ")):"")+(i<3?bizRow("팀원",hgOf().n[RVF[i]]+"명"):S.h[i]?bizRow("용병",S.h[i]+"명"):"")+(S.n[i]?bizRow("요즘",S.n[i]):"")+'</div>';};
 const t=$("uiCard").scrollTop,was=!!$("richBox");openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🏙 서울 부자 순위</h2><div class="sk" id="richBox">누르면 무엇을 가졌는지 볼 수 있다</div>'+L.map((o,r)=>'<button class="dBtn'+(o.i===99?" gold":"")+'" data-rc="'+o.i+'" style="display:flex;justify-content:space-between;gap:8px"><span>'+(r+1)+"위 · "+o.n+'</span><b>'+wonKo(o.v)+'</b></button>'+(o.i===sel?more(o.i):"")).join("")+'<button class="dBtn" id="richBk">🏢 내 사업</button>');
 if(was)$("uiCard").scrollTop=t;$("uiClose").onclick=closePanel;$("richBk").onclick=()=>openBiz("mine");$("uiCard").querySelectorAll("[data-rc]").forEach(b=>b.onclick=()=>{const i=+b.dataset.rc;if(i===99)openBiz("mine");else openRich(i===sel?undefined:i);});
 $("uiCard").querySelectorAll("[data-rz]").forEach(b=>b.onclick=()=>openBizOne(bizGet(b.dataset.rz)));}
/* ===== 휴대전화와 AI봇의 마음 =====
   story.rv.f [나와의 친분 -5~10] · ph [{o 번호를 받았는지, q 거절한 때, u 안 읽은 수, l 돈을 준 날, bl 나를 무시하는 때까지, m [[0 나 / 1 상대, 말, 시각]]}] · g 는 원한.
   글을 읽고 무슨 이야기인지 고른 뒤 지금 형편(재산 · 하는 일 · 원한 · 친분 · 날씨)에 맞춰 답한다 */
const phNew=()=>[0,1,2,3,4,5].map(()=>({o:0,q:0,u:0,l:"",bl:0,m:[]}));
function phLoad(d){const L=phNew();if(Array.isArray(d))L.forEach((p,i)=>{const q=d[i];if(!q||typeof q!=="object")return;p.o=q.o?1:0;p.q=+q.q||0;p.u=clamp(q.u|0,0,99);p.l=String(q.l||"").slice(0,10);p.bl=+q.bl||0;p.m=Array.isArray(q.m)?q.m.filter(a=>Array.isArray(a)&&typeof a[1]==="string").slice(-40).map(a=>[a[0]?1:0,a[1].slice(0,300),+a[2]||0]):[];});return L;}
const rvLike=(i,v)=>{const S=rvS();if(i>=0&&i<6)S.f[i]=clamp(S.f[i]+v,-5,10);};
let phP=[],phLast=[],phT=240,phLive=null,phBad=[0,0,0,0,0,0],bvTm=3;
/* 먼저 덤빌지는 그때그때 스스로 정한다: 성격 · 원한 · 친분 · 힘 차이 */
function rvWill(e){const i=rvIx(e),S=rvS();if(timeNow-(e._playerHitT===undefined?-999:e._playerHitT)<90)return true;if(e._hs&&timeNow<e._hs.t&&timeNow>e._hs.t-400)return e._hs.v;
 let p=({전투:.42,영역:.22,탐욕:.1}[e.person]||.15)+S.g[i]*.12-S.f[i]*.09;if(e.rivalLv<player.level-4)p*=.35;if(S.f[i]>=4)p=0;const v=player.level>=5&&Math.random()<p;e._hs={v,t:timeNow+rand(100,240)};
 if(!v&&dist(e,player)<330&&!(e._hiT>timeNow)){e._hiT=timeNow+60;floater(e.x,e.y-106,pick(S.f[i]>=4?["왔어?","오랜만이다"]:S.g[i]>=2?["오늘은 봐준다","눈에 띄지 마라"]:["지나가라","볼일 있으면 말로 해","싸울 기분 아니야"]),"#e9d5ff");}return v;}
function bvTemper(){ /* 보스와 시장은 원한이 깊을 때만, 그것도 가끔 먼저 덤빈다 */
 if(player.level<5||player.dead||player.jailed||inInterior||inStation||stealthT>0||stBusy()||$("uiPanel").style.display==="flex")return;const S=rvS();
 for(const i of[0,1,2]){if(S.g[i]<3||S.f[i]>=2||i===0&&story.e2==="gang")continue;const e=i===2?rvE(2):bvBody(i);if(!e||e._st||e._foe||e.aggro||isThrall(e)||e.charmedT>0||dist(e,player)>300||homeTruce(e)||Math.random()>.05+S.g[i]*.015)continue;if(i===2){e._playerHitT=timeNow;e.goal="fight";floater(e.x,e.y-110,"더는 못 참겠군","#ffd60a");}else(i?icRage:gangRage)(e,player);return;}}
const bvBody=i=>i<2?enemies.find(e=>e.npcId===AUC_WHO[i][0]&&!e.dead):rvE(i);
const bvCalm=e=>!e.dead&&!e.aggro&&!e._foe&&!isThrall(e)&&!(e.charmedT>0)&&!(e.stunT>0)&&!["fight","duel"].includes(e.goal)&&!(timeNow-(e._playerHitT===undefined?-999:e._playerHitT)<90);
function bvAct(){for(const i of[3,4,5]){const e=rvE(i);if(e&&bvCalm(e)&&dist(e,player)<84)return{label:"E 💬 "+showName(e)+"에게 말 걸기",x:e.x,y:e.y,by:e.y-140,fn:()=>bvTalk(i,e)};}return null;}
const bvIx=e=>e.mayor?2:["hg-boss","ic-boss"].indexOf(e.npcId);
const phNo=i=>"010-****-"+String(1000+bizHash("ph"+i+AUC_WHO[i][0])%9000);
/* ===== 말 =====
   여섯 사람의 말투: 한강철 · 장천 · 한태석 · 강유나 · 박건우 · 최하린. |로 나눈 것 가운데 하나를 쓴다 */
const BT={
hi:["그래, 무슨 일인가.|잘 지냈나.|한강 바람이 차군. 말해 보게.","왜, 돈 빌리러 왔니.|말해라, 듣고 있다.|또 너니.","오, 자네군. 용건이 있나?|시민의 이야기는 언제나 듣네.|바쁘지만 잠깐은 괜찮네.","응, 돈 되는 얘기야?|왜? 짧게 해.|안녕. 오늘은 바빠.","어, 왜.|명동 일이면 나한테 말해.|그래, 뭔데.","어, 안녕!|왔네. 심심했는데.|왜? 붙자고?"],
hiF:["자네 왔나. 밥은 먹었나.|반갑네. 별일 없지?","오, 왔니. 앉아라.|너 전화는 받는다.","자네라면 언제든 환영하네.|마침 자네 생각을 하던 참이네.","어, 너구나. 잘 지냈어?|네 연락은 받아야지.","왔냐. 밥 먹었어?|오, 너냐. 잘 왔다.","왔다! 뭐 하고 놀까.|네가 제일 반갑다."],
hiM:["…자네와 할 말은 없네.|그날 일, 잊지 않았네.","간도 크다. 나한테 말을 거니.|네 빚은 아직 남았다.","자네가 무슨 낯으로 연락하나.|용건만 말하게.","너 때문에 손해 본 거 다 적어 놨어.|뭐야, 사과하려고?","네가 감히 나한테 말을 걸어?|할 말 있으면 빨리 해.","너 저번에 재밌었어. 다시 붙어.|뭐, 이번엔 안 져."],
how:["나야 늘 같지. 요즘은 {do}이네.|그럭저럭이네. {do}이라 한가하진 않아.","살 만하다. 지금 {do}이다.|바쁘다. {do}이라서.","시장 일이 다 그렇지. 요즘은 {do}이네.|도시가 조용하면 나도 편하네. {do}일세.","돈이 잘 돌면 기분도 좋지. 지금 {do}이야.|괜찮아. {do}이라 바쁘긴 해.","바빠. 지금 {do}이야.|구역 챙기느라 정신없다. {do}이거든.","심심해 죽겠어. {do}인데 재미없어.|좋아! {do}이야."],
do_:["지금 {do}이네.{n}","{do}이다. 왜, 도와줄 거니.{n}","{do}이네. 시민은 몰라도 되는 일이지만.{n}","{do}. 시간은 돈이야.{n}","{do}이야. 방해하지 마.{n}","{do}! 너는 뭐 해?{n}"],
where:["{at}에 있네. 할 말이 있으면 오게.","{at}이다. 올 거면 혼자 와라.","{at}에 있네. 늘 그 자리지.","지금 {at} 근처. 왜, 오게?","{at}. 내 동네니까 조심해서 와.","{at}! 붙으러 올 거야?"],
name:["한강철이네. 한강파를 맡고 있지.","장천이다. 다른 사람이랑 헷갈리지 마라.","한태석일세. 서울시장이지.","강유나. 청담에서는 다 알아.","박건우. 명동은 내가 본다.","최하린! 동대문이야."],
me:["자네는 {me} 아닌가. 이름은 기억하는 편이네.","{me}. 이름은 외워 뒀다.","{me}, 맞지? 서류에서 본 것 같네.","{me}. 돈 될 사람 이름은 안 까먹어.","{me}잖아. 내 구역 드나드는 놈은 다 알아.","{me}! 싸움 잘하는 애 이름은 다 외워."],
rich:["남의 지갑은 왜 묻나. {w}쯤 되네.|먹고살 만하네. 식구들이 많아서 나가는 돈도 많지.","{w}. 뺏어 갈 생각이면 관둬라.|바다에서 버는 돈은 세지 않는다.","공직자 재산은 공개돼 있네. {w} 정도지.|시장 월급이야 뻔하지 않나.","{w}. 아직 모자라.|통장 볼 때가 제일 좋아. {w}쯤.","{w} 정도. 명동이 돈이 되거든.|왜, 빌려 달라고?","몰라, {w}쯤? 돈은 싸우다 보면 들어와.|{w}. 근데 돈보다 싸움이지."],
stk:["나는 {s}{를} 가지고 있네. 오래 들고 가는 편이지. 자네 돈이니 자네가 정하게.","{s} 봐라. 나는 샀다. 잃어도 나 찾아오지 마라.","{s}{가} 괜찮아 보이더군. 내가 말했다고는 하지 말게.","{s}. 난 이미 들어가 있어. 늦게 타면 손해야.","나는 {s} 샀어. 떨어지면 더 살 거야.","{s} 샀는데 잘 모르겠어. 그냥 이름이 멋있잖아."],
stk0:["지금은 주식을 다 정리했네. 이럴 땐 쉬는 것도 방법이지.","지금은 안 들고 있다. 현금이 제일이다.","요즘은 지켜보는 중이네.","지금은 현금 들고 기다리는 중. 떨어지면 들어갈 거야.","다 팔았어. 건물이 낫더라.","지금 없어. 그래프 보면 졸려."],
bld:["{b}{를} 가지고 있네. 욕심나는 곳이라도 있나?","{b}, 다 내 거다. 살 돈은 있니.","{b}{를} 갖고 있네만, 싸게 넘길 생각은 없네.","{b}. 값만 맞으면 팔아. 어디?","{b}. 내 구역에서 장사하려면 나를 거쳐야지. 사고 싶은 데 있어?","{b}{가} 내 거야. 관리하기 귀찮아. 살래?"],
bld0:["지금은 가진 건물이 없네.","건물은 다 팔았다.","개인 건물은 정리했네.","지금은 없어. 싸게 나온 거 찾는 중이야.","지금은 없어. 곧 살 거야.","없어. 건물은 귀찮아."],
ask:["{x} 말인가. {v}이면 넘기겠네.","{x}? {v} 가져와라.","{x}{라} 했나. {v}은 받아야겠네.","{x}. {v}. 그 밑으로는 안 돼.","{x}? {v} 주면 넘길게.","{x} 살 거야? {v}만 줘."],
nosell:["그건 팔 생각이 없네.","안 판다.","지금은 넘길 뜻이 없네.","지금 팔면 손해야. 안 팔아.","안 팔아. 내 거야.","싫어. 그건 마음에 들어."],
hagY:["허, 좋네. {v}. 이게 마지막이네.","질기다. {v}. 더는 없다.","자네 흥정을 잘하는군. {v}으로 하지.","…{v}. 이번만이야.","알았어, {v}. 됐지?","그래, {v}! 귀찮으니까."],
hagN:["더는 못 깎네.","깎아 달라는 놈이 제일 싫다.","그 값이 맞는 값일세.","안 깎아. 싫으면 말고.","한 푼도 못 빼.","안 돼. 그 값이야."],
deal:["좋네. 서류는 보내 두지. 이제 자네 것이네.","돈 받았다. 이제 네 거다.","거래가 끝났군. 잘 쓰게.","입금 확인했어. 거래 끝.","받았어. 잘 관리해.","됐다! 이제 네 거야."],
poor:["돈이 모자라 보이는군. 채워서 다시 오게.","돈도 없이 말을 꺼냈니.","준비가 되면 다시 이야기하세.","잔고부터 채우고 와.","돈이 모자라잖아.","어, 돈 없네? 모아서 와."],
buyY:["{x} 말인가. {v}이면 내가 사겠네.","{x}? {v} 준다. 팔아라.","{x}이라. {v}이면 어떤가.","{x}, {v}. 바로 보낼 수 있어.","{x}? {v}이면 살게.","{x}! {v} 줄게."],
buyN:["지금은 살 생각이 없네.","관심 없다.","지금은 여유가 없네.","그 값엔 안 사.","지금은 됐어.","필요 없어."],
rel:["{r}{를} 가지고 있네. 귀한 물건이지. {v}이면 생각해 보겠네.","{r}? {v} 내놔라. 그럼 준다.","{r} 말인가. {v}은 돼야 하네.","{r}. {v}. 깎지 마.","{r}{를} 갖고 싶어? {v}.","{r}! 예쁘지. {v} 주면 줄게."],
rel0:["유물은 지금 없네. 자네가 가졌다면 구경이나 시켜 주게.","없다. 있으면 네가 가져와라.","지금은 없네. 좋은 물건이 있으면 알려 주게.","지금은 없어. 있으면 나한테 팔아.","없어. 어디 있는지 알면 말해.","없어! 넌 있어?"],
auc:["경매는 토요일 밤이네. 갈지 말지는 그날 정하지.","토요일 밤에 보자. 나보다 많이 부를 자신 있니.","조용히 하게. 토요일 밤에 알게 될 걸세.","토요일. 돈 모으는 중이야. 내 거 뺏지 마.","토요일에 갈 거야. 마음에 드는 게 나오면.","토요일 밤! 부르는 맛이 있지."],
aucX:["무슨 경매 말인가.","처음 듣는다.","글쎄, 모르는 이야기네.","무슨 소리야?","몰라, 그런 거.","경매? 그게 뭔데?"],
turf:["지금 우리 구역은 {t}이네. 지키는 게 넓히는 것보다 어렵지.","구역은 {t}이다. 곧 더 늘어난다.","시에서 맡은 구역이 {t}이네. 원래 다 시의 것이지만.","나는 구역보다 건물이야. 땅싸움은 돈이 안 돼.","명동은 내 거야. 넘보지 마.","구역은 관심 없어. 센 놈이 있는 데가 내 구역이지."],
pactY:["좋네. 자네와는 다투지 않겠네.","좋다. 네 등은 안 친다. 나도 치지 마라.","좋네, 당분간은 서로 돕는 걸로 하지.","좋아. 서로 돈 벌게 해 주는 사이로.","그래, 너는 내 동네 드나들어도 돼.","좋아! 대신 가끔 붙어 줘."],
pactN:["아직 자네를 잘 모르네. 조금 더 두고 보지.","친구? 돈부터 보여 줘라.","정치에 친구는 없네. 서로 필요한 사이가 있을 뿐이지.","친구가 되면 나한테 뭐가 남는데?","아직은 아니야. 하는 거 봐서.","나 이기면 생각해 볼게."],
peace0:["마음에 담아 둔 것 없네.","화낸 적 없다. 화나면 너도 알게 된다.","무슨 말인가. 우리 사이에 문제는 없네.","사과할 일 없어. 있으면 청구했지.","됐어, 별일 아니야.","뭐가? 난 재밌었는데."],
peace:["말로 끝날 일은 아니네. {v}을 보내면 없던 일로 하지.","미안하면 돈으로 해라. {v}.","성의를 보이게. {v}이면 덮어 두겠네.","사과는 {v}어치만 받을게.","{v}. 그럼 잊어 줄게.","음… {v} 주면 봐줄게."],
peaceF:["됐네. 자네니까 넘어가지.","너니까 한 번 봐준다.","자네라면 덮어 두겠네.","이번 한 번만 넘어갈게.","됐어. 다음엔 조심해.","괜찮아! 다 풀렸어."],
peaceY:["받았네. 이 일은 끝났네.","받았다. 이제 빚 없다.","좋네. 서로 잊도록 하지.","확인했어. 장부에서 지웠어.","됐어. 없던 일로 하자.","오케이, 끝!"],
sorryN:["지금은 듣고 싶지 않네.","늦었다.","때가 아니네.","싫어. 아직 화났어.","꺼져.","싫어, 다시 붙어."],
giftQ:["{v}을 보내겠다고? 이유 없는 돈은 무겁네만.","{v}? 진짜 보내는 거니.","{v}이라. 후원금으로 처리하면 되겠나.","{v}? 진짜면 받을게.","{v}? 갑자기 왜? 준다면 받지.","{v}? 나 주는 거야?"],
giftY:["고맙네. 잊지 않겠네.","받았다. 기억해 둔다.","고맙네. 자네 이름을 적어 두지.","고마워. 너 마음에 든다.","고맙다. 명동 오면 밥 살게.","와, 고마워!"],
loanY:["{v} 보냈네. 갚을 생각 말고 밥이나 먹게.","{v} 보냈다. 이번만 이자 없다.","{v}을 보냈네. 조용히 쓰게.","{v} 보냈어. 이런 일 잘 없어.","{v} 보냈어. 아껴 써.","{v} 보냈어! 맛있는 거 먹어."],
loanN:["돈을 빌려주면 사람을 잃는 법이네.","내 돈 빌리면 이자가 세다. 관둬라.","은행에 가 보게.","나한테서 돈을 빌려? 재밌네. 싫어.","나도 쓸 데 많아.","나도 돈 없어. 거짓말이야. 싫어."],
loan2:["오늘은 이미 줬네.","하루에 한 번이다.","오늘은 그만하게.","오늘 줬잖아.","아까 줬잖아.","또? 내일 와."],
fightY:["피할 생각은 없네. {at}으로 오게.","좋다. {at}으로 와라. 도망가지 말고.","시장에게 싸움을 거는 건가. {at}에 있네.","내 시간 비싼데. {at}으로 와.","좋아. {at}으로 와. 거기서 끝내자.","진짜? {at}으로 와! 기다릴게."],
fightNow:["","","","후회하지 마.","덤벼 봐.","좋아, 지금!"],
fightN:["주먹은 마지막에 쓰는 걸세. 오늘은 아니네.","오늘은 기분이 아니다.","품위를 지키게.","싸워서 돈이 나와? 됐어.","지금은 바빠. 나중에.","오늘은 쉴래. 다음에 꼭."],
meet:["{at}에 있네. 차나 한잔하세.","{at}으로 와라. 혼자.","{at}으로 오게. 잠깐은 볼 수 있네.","{at}. 늦으면 간다.","{at}에 있어. 와.","{at}으로 와! 기다릴게."],
hit:["우리는 그런 식으로 일하지 않네. 다른 데를 알아보게.","증거 있니. 없으면 조용히 해라.","시장에게 할 소리가 아니군.","내가 왜? 돈 안 되는 일은 안 해.","몰라. 네가 원한 산 데가 한둘이야?","아니야! 난 직접 가지, 사람 안 시켜."],
hitY:["…자네가 먼저 선을 넘었네.","그래, 내가 시켰다. 어쩔 거니.","세상일은 돌고 도는 법이지.","손해 본 만큼 가져온 것뿐이야.","그러게 왜 내 구역을 건드려.","맞아. 화났었거든."],
ins:["입이 거칠군. 나이 먹으면 후회하네.|그쯤 하게.","혀 조심해라. 바다는 깊다.|한 번만 더 해라.","말을 가려 하게.|기록해 두겠네.","욕도 돈 내고 해.|수준하고는.","너 방금 뭐라고 했냐.|명동 오지 마라.","뭐? 나와!|한 번만 더 해 봐."],
block:["더 들을 것 없네.","끊는다.","대화는 여기까지네.","차단할게.","연락하지 마.","너랑 말 안 해."],
love:["허, 늙은이한테 무슨 소리인가.","미쳤니.","나는 가정이 있는 사람이네.","나 비싸.","갑자기 뭐냐.","엥? 갑자기?"],
nice:["빈말이라도 고맙군.","아부하지 마라. 나쁘진 않다.","시민의 응원이 힘이 되네.","알아. 그래도 고마워.","뭐, 내가 좀 하지.","헤헤, 그치?"],
ty:["별말을.","됐다.","당연한 일이네.","말로만?","됐어.","응!"],
bye:["들어가게.","끊는다.","살펴 가게.","응. 끊을게.","그래, 가라.","잘 가! 또 연락해."],
wx:["{wx} 강가는 더하지.","{wx} 항구 쪽은 늘 이렇다.","{wx} 시설 점검을 시켜야겠군.","{wx} 이런 날은 손님이 줄어.","{wx} 거리에 사람이 없어.","{wx} 싸우기 딱 좋아."],
eat:["국밥 한 그릇이면 족하네. 자네는 먹었나?","회 먹었다. 인천 게 제일이다.","도시락으로 때웠네.","청담에 괜찮은 데 있어. 네가 사.","명동 칼국수. 줄 서도 먹을 만해.","떡볶이! 동대문 게 맛있어."],
job:["식구들을 먹이는 일이지. 구역을 지키고 가게를 돌보네.","돈 빌려주고 받는다. 그게 다다.","이 도시를 굴리는 일이네.","돈 버는 거. 건물이랑 주식.","명동 관리. 여긴 내가 없으면 엉망이야.","싸우는 거. 그게 일이야."],
age:["마흔아홉이네. 비 오면 무릎이 먼저 알지.","마흔하나다.","쉰둘일세.","스물아홉. 그런 건 왜 물어.","서른넷.","스물일곱!"],
car:["{c}{를} 타네. 조용해서 좋아.","{c}. 빌려 달라는 소리는 하지 마라.","{c}{를} 타고 다니네.","{c}. 예쁘지?","{c}. 명동에서 제일 눈에 띄지.","{c}! 엄청 빨라."],
car0:["차는 식구들이 몰아 주네.","차는 많다. 내 이름으로 된 게 없을 뿐이다.","관용차를 쓰네.","지금 고르는 중이야.","요즘은 걸어 다녀. 구역이 좁아서.","차 없어. 뛰면 돼."],
dem:["그런 이야기는 전화로 하는 게 아니네.","악마? 사람이 더 무섭다.","시민들이 들으면 곤란한 이야기군.","더 강한 악마가 필요해. 소문 들으면 알려 줘.","강한 놈 소문 있으면 나한테 먼저 말해.","내 악마는 늘 배고파해."],
sleep:["나이가 들면 잠이 줄지. 자네는 쉬게.","밤에 일하는 사람이 자면 되겠니.","시장은 늦게 자네.","아직 할 일 있어. 먼저 자.","밤이 진짜 장사지.","안 졸려! 너는?"],
lol:["허허.","웃기니.","즐거워 보이는군.","뭐가 웃겨.","웃지 마, 정든다.","ㅋㅋㅋ"],
why:["이유야 살다 보면 생기는 법이지.","이유 없다.","깊은 뜻이 있네.","돈 되니까.","그냥 그런 거야.","그냥!"],
yes:["좋네.","그래.","알겠네.","응.","그래.","응!"],
no:["알겠네.","그럼 말아라.","그럼 다음에 하지.","그래, 그럼.","싫으면 말고.","아쉽네."],
friend:["{o}? 가까이 지내는 편이네.","{o}? 지금은 손잡았다. 지금은.","{o}{과}는 협력하는 사이일세.","{o}? 지금은 같은 편.","{o}? 나쁘지 않아.","{o}? 괜찮은 애야."],
other:["{o}? 만만한 사람은 아니지. 조심하게.","{o}? 곧 내 밑으로 들어온다.","{o}? 좋게 말해 줄 게 별로 없군.","{o}? 돈 쓰는 법을 몰라.","{o}? 내 구역만 안 건드리면 상관없어.","{o}? 붙어 보고 싶어."],
top:["요즘 제일 큰 건 {o}이지.","{o}가 제일 크다. 그래서 먼저 칠 거다.","{o}{가} 신경 쓰이는군.","돈은 {o}{가} 제일 많아. 곧 바뀌어.","{o}. 근데 명동은 못 들어와.","{o}! 그래서 붙고 싶어."],
unk:["무슨 뜻인지 조금 더 말해 보게.|흠, 그런가.|그 이야기는 다음에 하세.|나는 그쪽은 잘 모르네.","똑바로 말해라. 못 알아듣겠다.|그래서 뭐.|그런 건 모른다.|돈 얘기 아니면 짧게 해라.","좀 더 정확히 말해 주게.|그건 검토해 보겠네.|그런 일은 아래 사람에게 묻게.|흥미롭군. 계속해 보게.","무슨 말이야?|그래서 돈이 돼?|그건 몰라. 관심 없어.|음, 그래.","뭔 소리야.|그래서?|그건 모르겠고.|명동 얘기 아니면 나는 몰라.","응? 다시 말해 봐.|몰라, 그런 거.|그런가?|어려운 얘기네."],
unkQ:["글쎄, 그건 나도 모르겠군.|자네 생각은 어떤가?","내가 그걸 어떻게 아니.|네가 알아봐라.","답하기 곤란한 질문이군.|확인해 봐야겠네.","몰라. 정보도 돈이야.|그건 네가 알아봐.","몰라.|그걸 왜 나한테 물어.","몰라! 너는 알아?|글쎄?"],
numY:["적어 두게. 급한 일이 있으면 연락하게.","번호 준다. 돈 얘기할 때만 걸어라.","자네라면 괜찮겠지. 아무에게나 주는 번호가 아니네.","좋아. 대신 쓸데없는 얘기는 하지 마.","그래, 저장해. 명동 일 있으면 연락하고.","좋아! 심심하면 연락해."],
numN:["아직 그럴 사이는 아닌 것 같네.|조금 더 지켜보고 정하겠네.","내 번호는 비싸다.|처음 보는 놈한테 안 준다.","공식 창구로 연락하게.|곤란하네. 다음에 다시 이야기하지.","싫어. 이득이 없잖아.|번호? 나중에.","내가 왜?|아직 너를 못 믿겠어.","싫은데? 다음에 물어봐.|음, 오늘은 싫어."],
numM:["자네에게 줄 번호는 없네.","네 번호는 이미 안다. 밤길 조심해라.","무슨 낯으로 묻나.","네가 끼친 손해부터 갚아.","꺼져.","이기고 나서 물어봐."],
numW:["방금 말하지 않았나. 다음에 묻게.","두 번 말하게 하지 마라.","조급하군. 다음에 하세.","아까 싫다고 했잖아.","또 물어? 다음에.","아까 물어봤잖아!"]};
const phFill=(t,o)=>t.replace(/\{(\w+|[가-힣]+)\}/g,(m,k)=>{if(o[k]!==undefined)return o[k];return m;}).replace(/([^\s])\{(를|가|라|과)\}/g,(m,c,j)=>{const q=c.charCodeAt(0)-44032,b=q>=0&&q<11172&&q%28>0;return c+({를:b?"을":"를",가:b?"이":"가",라:b?"이라":"라",과:b?"과":"와"})[j];});
const phPlace=i=>{const e=i>2?rvE(i):null;return e?mkZone(e.x,e.y):(whoAt(i)||{n:"서울"}).n;};
const RV_DOT={men:"사람을 모으는 중",train:"힘을 기르는 중",war:"다른 구역을 보는 중",pact:"손잡을 곳을 찾는 중",earn:"돈을 버는 중",save:"돈을 모으는 중",hold:"구역을 지키는 중"};
const phShort=v=>v>=1e8?Math.round(v/1e8).toLocaleString()+"억 원":wonKo(v);
function phSay(i,k,o){const S=rvS(),L=String(BT[k][i]||"").split("|"),L2=L.length>1?L.filter(t=>t!==phLast[i]):L,t=pick(L2);phLast[i]=t;
 const own=bvStkBest(i),B=bvBiz(i),wx={rain:"비가 오는군.",snow:"눈이 오는군.",clear:"맑군.",cloud:"흐리군."}[weather]||"날이 이렇군.";
 return phFill(t,{do:RV_DOT[S.d[i]]||"쉬는 중",at:phPlace(i),w:phShort(bvWorth(i)),me:displayName(),n:S.n[i]&&Math.random()<.6?" 얼마 전에는 "+S.n[i]+"네.".slice(i===0||i===2?0:1):"",s:own||"",b:B.slice(0,3).map(z=>bvNm(z.n)).join(", "),t:i<3?tfN(RVF[i])+"곳":"",c:S.c[i][0]||"",wx,...o});}
const bvStkBest=i=>{const q=rvS().s[i],k=Object.keys(q).filter(k=>bvCode(k)>=0).sort((a,b)=>q[b][0]*q[b][1]-q[a][0]*q[a][1])[0];return k?STOCK_DEFS[bvCode(k)].name:"";};
function phWon(t){let v=0,m;const q=t.replace(/[,\s]/g,""),r=/(\d+(?:\.\d+)?)(조|억|천만|백만|십만|만|천)?/g,U={조:1e12,억:1e8,천만:1e7,백만:1e6,십만:1e5,만:1e4,천:1e3};while(m=r.exec(q))v+=parseFloat(m[1])*(U[m[2]]||1);return Math.floor(v);}
const phNorm=t=>t.toLowerCase().replace(/[^가-힣a-z0-9ㄱ-ㅎㅏ-ㅣ]/g,"");
const phZ=(L,t)=>L.map(z=>[z,phNorm(bvNm(z.n||z.name))]).filter(a=>a[1].length>1&&t.includes(a[1])).sort((a,b)=>b[1].length-a[1].length).map(a=>a[0])[0];
const PH_ALIAS=[/한강철|한강파/,/장천|흑조파/,/한태석|시장님|서울시장/,/강유나|유나/,/박건우|건우/,/최하린|하린/];
/* 내 말을 읽고 답을 정한다. {t 답, a 할 일} */
function phReply(i,text){
 const S=rvS(),raw=text.trim(),t=phNorm(raw),f=S.f[i],g=S.g[i],mad=g>=2.5&&f<4,fr=f>=4,P=phP[i]&&Date.now()<phP[i].x?phP[i]:null,say=(k,o,p)=>{phP[i]=p?{...p,x:Date.now()+9e5}:null;return phSay(i,k,o);},keep=(k,o)=>phSay(i,k,o),has=r=>r.test(t);
 const yes=/^(응|어|ㅇㅇ|ㅇㅋ|웅|그래|좋아|좋다|좋지|콜|ok|오케이|네|넵|예|살게|살래|산다|사겠|할게|팔게|판다|팔래|보낼게|보낸다|낼게|줄게|알겠|알았|받아)/.test(t)&&t.length<14,no=/^(아니|아냐|싫|안해|안사|안팔|안보|됐어|됐다|노|ㄴㄴ|필요없|그만|다음에|나중에)/.test(t);
 if(/씨발|시발|ㅅㅂ|ㅆㅂ|개새|새끼|병신|ㅂㅅ|지랄|ㅈㄹ|좆|닥쳐|꺼져|죽여|죽인|죽을래|멍청|바보|쓰레기같/.test(t)){phBad[i]++;rvMad(i,.25);rvLike(i,-.6);if(phBad[i]>=3){phBad[i]=0;S.ph[i].bl=Date.now()+6e5;return say("block");}return say("ins");}
 if(P){
  if(P.k==="go"&&yes){phP[i]=null;setTimeout(()=>phGo(i),400);return keep("yes");}
  if(/깎|비싸|싸게|할인|조금만|네고/.test(t)&&(P.k==="biz"||P.k==="home"||P.k==="relic"||P.k==="peace")){if(!P.h&&Math.random()<.35+f*.06){P.h=1;P.v=aucWon(P.v*rand(.88,.95));return keep("hagY",{v:wonKo(P.v)});}P.h=1;return keep("hagN");}
  if(yes&&P.k!=="go"){phP[i]=null;return phDeal(i,P);}
  if(no){phP[i]=null;return keep("no");}
 }
 /* 사고팔기 */
 const mine=phZ(bizMine().filter(z=>!z.gold),t),his=phZ(bvBiz(i),t),hh=phZ(bvHomes(i),t);
 if(his||hh){const z=his||hh,x=bvNm(z.n||z.name);if(g>=4||!fr&&Math.random()<.12)return say("nosell");const v=his?bizAsk(z):homeAsk(z);return say("ask",{x,v:wonKo(v)},{k:his?"biz":"home",id:z.id,v});}
 if(mine&&!/사고싶|얼마에샀/.test(t)){const v=aucWon(bizPrice(mine)*(1+rand(-.06,.08)+Math.max(0,f)*.008));if(S.w[i]<v*1.4||mad||bvBiz(i).length>=BV_MAX)return say("buyN");return say("buyY",{x:bvNm(mine.n),v:wonKo(v)},{k:"sell",id:mine.id,v});}
 const o=PH_ALIAS.findIndex((r,j)=>j!==i&&r.test(raw));
 if(o>=0&&!/팔|경매/.test(t)){const al=i<3&&o<3&&rvAlly(RVF[i],RVF[o]);return say(al?"friend":"other",{o:/한강파|흑조파/.test(raw)&&o<2?["한강파","흑조파"][o]:whoN(o)});}
 if(has(/유물|국보|보물|골동/)){const k=Object.keys(rlGone()).find(k=>rlGone()[k].w===i);if(!k)return say("rel0");if(mad)return say("nosell");const v=aucWon(rlGone()[k].v*rand(1.5,2.1)*(fr?.88:1));return say("rel",{r:RELICS[k].n,v:wonKo(v)},{k:"relic",id:k,v});}
 if(has(/경매|암시장/))return say(vlDone()?"auc":"aucX");
 if(has(/빌려|꿔줘|꿔주|돈좀|돈줘|용돈|도와줘돈/)){if(mad||f<3)return say("loanN");const d=aucDay();if(S.ph[i].l===d)return say("loan2");const v=Math.min(3e7,Math.max(1e6,Math.floor(S.w[i]*.001*(f/4)/1e6)*1e6));S.ph[i].l=d;S.w[i]-=v;player.money+=v;rvLike(i,-1);sCoin();updateHUD();return say("loanY",{v:wonKo(v)});}
 {const v=phWon(raw);if(v>=1e5&&has(/줄게|줄께|보낼|보내줄|선물|송금|입금|드릴|드려|받아|후원|가져/)){if(player.money<v)return say("poor");return say("giftQ",{v:wonKo(v)},{k:"gift",v});}}
 if(has(/미안|죄송|사과|잘못했|화해|용서|휴전|화풀|그만싸우|싸우지말/)){if(g<.8){if(g>0)S.g[i]=0;return say("peace0");}if(fr){S.g[i]=0;return say("peaceF");}if(g>4.5&&Math.random()<.4)return say("sorryN");const v=aucWon(clamp(player.money*.012*g,5e6,3e8));return say("peace",{v:wonKo(v)},{k:"peace",v});}
 if(has(/네가시켰|니가시켰|너가시켰|시킨거|시켰지|불질렀|불냈|털었|훔쳤|쳐들어|범인이|네짓|니짓|왜공격|왜때/)){return say(S.l[i]>0&&(g>=2||Math.random()<.35)?"hitY":"hit");}
 if(has(/붙자|싸우자|싸울래|덤벼|결투|한판|맞짱|때려줄|이길수있|싸움하자/)){const e=bvBody(i),will=Math.random()<({전투:.85,영역:.5,탐욕:.25}[e&&e.person]||.35)+g*.1-(fr?.2:0);if(!will||!e)return say("fightN");
  if(i>2){e._hs={v:true,t:timeNow+300};if(phLive===i&&!homeTruce(e)){setTimeout(()=>{closePanel();e._playerHitT=timeNow;e.goal="fight";e.aggro=true;},1500);return say("fightNow");}}return say("fightY",{},{k:"go"});}
 if(has(/만나|볼래|보자|갈게|놀자|놀러|찾아갈|데이트|한잔/)){if(phLive===i)return say(fr?"hiF":"hi");return mad?say("sorryN"):say("meet",{},{k:"go"});}
 if(has(/어디|위치|어딨|어느동네/))return mad?say("nosell").replace(/.*/,phSay(i,"sorryN")):say("where",{},phLive===i?null:{k:"go"});
 if(has(/친구|동맹|손잡|같은편|한편|친하게|우리편|편먹/)){if(mad)return say("sorryN");if(f>=2.5&&Math.random()<.5+f*.07){rvLike(i,1.2);return say("pactY");}return say("pactN");}
 if(has(/주식|종목|투자|코인|상한가|떡상/))return say(bvStkBest(i)&&!(mad&&Math.random()<.5)?"stk":"stk0");
 if(has(/건물|부동산|가게|상가|빌딩|땅|집있|무슨집|매물/))return say(bvBiz(i).length?"bld":"bld0");
 if(has(/차뭐|무슨차|차있|차종|타고다|슈퍼카|자동차|차좋|네차|니차/))return say(S.c[i].length?"car":"car0");
 if(has(/구역|세력|전쟁|쟁탈|영역|조직/))return say("turf");
 if(has(/누가제일|누가가장|제일세|제일강|제일부자|일등|1등|최고부자/)){const L=[0,1,2,3,4,5].filter(j=>j!==i).sort((a,b)=>bvWorth(b)-bvWorth(a));return say("top",{o:whoN(L[0])});}
 if(has(/재산|얼마있|돈많|부자|통장|돈얼마|얼마벌|자산/))return say("rich");
 if(has(/악마|계약자|마법진|루시퍼/))return say("dem");
 if(has(/내이름|나누구|내가누구|나알아|나기억/))return say("me");
 if(has(/이름|누구|정체/))return say("name");
 if(has(/몇살|나이|연세/))return say("age");
 if(has(/무슨일해|직업|일이뭐|뭐하는사람|뭐해먹고/))return say("job");
 if(has(/날씨|비와|비오|눈와|눈오|춥|추워|덥|더워/))return say("wx");
 if(has(/밥|먹었|먹을|배고|점심|저녁|아침|맛집|식사|술/)){rvLike(i,.05);return say("eat");}
 if(has(/잘자|졸려|잠|자니|자냐|안자/))return say("sleep");
 if(has(/사랑|좋아해|사귀|결혼|예쁘|이쁘|잘생/)&&!has(/뭐좋아/))return say(has(/예쁘|이쁘|잘생/)?"nice":"love");
 if(has(/멋있|멋져|최고|대단|존경|짱|잘하|훌륭/)){if(Math.random()<.6)rvLike(i,.15);return say("nice");}
 if(has(/고마|감사|땡큐|ㄱㅅ/)){rvLike(i,.05);return say("ty");}
 if(has(/잘가|잘있|끊|바이|안녕히|이만|다음에봐|나중에봐|ㅂㅂ|ㅃ/))return say("bye");
 if(has(/뭐해|뭐하|뭐함|모해|머해|바빠|뭐하는중/))return say("do_");
 if(has(/잘지|어때|요즘|어떻게지|별일|괜찮아|근황/))return say("how");
 if(has(/안녕|하이|ㅎㅇ|헬로|여보세요|반가|저기|있잖|야$|보스|형님|누나|언니|오빠|사장/))return say(mad?"hiM":fr?"hiF":"hi");
 if(/^[ㅋㅎ]+$/.test(t))return say("lol");
 if(has(/왜/))return say("why");
 if(yes)return say("yes");if(no)return say("no");
 return say(/\?|까$|니$|냐$|나요$|가요$|어요$|뭐|무엇|언제|어떻/.test(raw)?"unkQ":"unk");}
function phDeal(i,P){ /* 정해진 거래를 마친다 */
 const S=rvS(),poor=()=>phSay(i,"poor");
 if(P.k==="sell"){const z=bizGet(P.id),o=z&&bizOwn(z);if(!o||S.w[i]<P.v)return phSay(i,"buyN");const v=P.v+Math.round(o.up*.7+o.fund)+Math.floor(o.till);delete biz.own[z.id];S.w[i]-=P.v;S.b[z.id]=[i,P.v];player.money+=v;sCoin();bvTell(i,bvNm(z.n)+"을(를) 샀다");rvLike(i,.4);updateHUD();toast("💸 <b>"+escHtml(bvNm(z.n))+"</b>을(를) 팔았다. <b>+"+wonKo(v)+"</b>",3600);return phSay(i,"deal").replace("이제 자네 것이네","잘 쓰겠네").replace("이제 네 거다","이제 내 거다").replace("이제 네 거야","이제 내 거야").replace("잘 쓰게","고맙네").replace("잘 관리해","내가 잘 관리할게").replace("돈 받았다","돈 보냈다").replace("입금 확인했어","입금했어").replace("받았어","보냈어");}
 if(player.money<P.v)return poor();
 if(P.k==="biz"){const z=bizGet(P.id),q=z&&bvOwn(P.id);if(!q||q[0]!==i)return phSay(i,"nosell");player.money-=P.v;bvPaid("b",P.id,P.v);biz.own[P.id]=bizNew(z,P.v);}
 else if(P.k==="home"){const q=bvHome(P.id);if(!q||q[0]!==i)return phSay(i,"nosell");player.money-=P.v;bvPaid("m",P.id,P.v);ownedHomes.add(P.id);}
 else if(P.k==="relic"){const q=rlGone()[P.id];if(!q||q.w!==i)return phSay(i,"nosell");player.money-=P.v;S.w[i]+=P.v;setTimeout(()=>rlGet(P.id),1200);}
 else if(P.k==="peace"){player.money-=P.v;S.w[i]+=P.v;S.g[i]=0;S.f[i]=Math.max(0,S.f[i]);const e=bvBody(i);if(e)e._hs={v:false,t:timeNow+300};sCoin();updateHUD();return phSay(i,"peaceY");}
 else if(P.k==="gift"){player.money-=P.v;S.w[i]+=P.v;rvLike(i,clamp(Math.log10(P.v/1e5)*.55,.1,2.5));S.g[i]=Math.max(0,S.g[i]-clamp(P.v/1e8,.1,2));sCoin();updateHUD();return phSay(i,"giftY");}
 rvLike(i,.5);sContract();updateHUD();return phSay(i,"deal");}
function phGo(i){const e=bvBody(i),p=e||whoAt(i);if(!p||inInterior||inStation||player.jailed)return;closePanel();startAutoNav({x:p.x,y:p.y+(e?30:0),label:whoN(i)});}
/* ===== 직접 만나 말 걸기 ===== */
function bvTalk(i,e){
 e.vx=e.vy=0;const S=rvS(),sp=AUC_WHO[i][0],known=()=>i===2||nameKnownIds.has(i<2?AUC_WHO[i][0]:"r"+(i-3)),sub=()=>["한강파 보스","흑조파 보스","서울시장","청담의 계약자","명동의 계약자","동대문의 계약자"][i]+" · "+(S.f[i]>=6?"아주 가깝다":S.f[i]>=3?"가깝다":S.g[i]>=2.5?"나에게 화가 나 있다":S.f[i]<=-2?"나를 싫어한다":"잘 모르는 사이");
 if(i===2)tfMeet("mayor");else if(i<2)tfMeetE(e);
 const show=l=>storyDlg({sprite:sp,name:whoN(i),sub:sub(),lines:[l],btns:[{t:"💬 말하기 (직접 쓰기)",fn:()=>openChat(i,true)},...(S.ph[i].o?[]:[{t:"📱 번호 물어보기",fn:()=>show(bvAskNo(i))}]),...(known()?[]:[{t:"📇 이름 물어보기",fn:()=>{if(S.g[i]>=2.5){show(phSay(i,"sorryN"));return;}nameKnownIds.add(i<2?AUC_WHO[i][0]:"r"+(i-3));show(phSay(i,"name"));}}]),...(i<3?[{t:"🗨 다른 이야기",fn:()=>i===2?mayorTalk(e):openGangPanel(e)}]:[]),{t:"대화 끝내기",fn:closePanel}]});
 show(phSay(i,S.g[i]>=2.5&&S.f[i]<4?"hiM":S.f[i]>=4?"hiF":"hi"));}
function bvAskNo(i){ /* 줄지 말지는 그 사람 마음 */
 const S=rvS(),p=S.ph[i];if(p.q&&Date.now()-p.q<6e5&&Date.now()>p.q)return phSay(i,"numW");
 if(S.g[i]>=2.5){p.q=Date.now();return phSay(i,"numM");}
 if(Math.random()<[.4,.35,.3,.35,.4,.55][i]+S.f[i]*.12-S.g[i]*.15+(player.level>=20?.12:0)){p.o=1;p.q=0;if(i!==2)nameKnownIds.add(i<2?AUC_WHO[i][0]:"r"+(i-3));rvLike(i,.3);sCoin();toast("📱 <b>"+whoN(i)+"</b>의 번호를 받았다<br>메뉴의 <b>휴대폰</b>에서 문자를 보낼 수 있다",4800);saveGame(true);return phSay(i,"numY")+"<br><b>"+phNo(i)+"</b>";}
 p.q=Date.now();rvLike(i,.15);return phSay(i,"numN");}
/* ===== 휴대폰 화면 ===== */
const phUn=()=>story.rv?rvS().ph.reduce((a,p)=>a+(p.o?p.u:0),0):0,phTime=t=>{const d=new Date(t+(9+timeOffsetH)*36e5);return String(d.getUTCHours()).padStart(2,"0")+":"+String(d.getUTCMinutes()).padStart(2,"0");};
const phFace=(i,z)=>'<div style="flex:0 0 '+z+'px;height:'+z+'px;border-radius:50%;background-color:#2a2230;background-image:url('+npcArt(AUC_WHO[i][0])+');background-size:1300% auto;background-position:66.666% 0;background-repeat:no-repeat"></div>';
function phBadge(){const b=$("btnPhone"),n=phUn();if(b&&b._n!==n){b._n=n;b.querySelector("span").textContent=n?"휴대폰 "+n:"휴대폰";b.classList.toggle("phNew",n>0);const m=$("btnMenu");if(m)m.classList.toggle("phNew",n>0);}}
function openPhone(){
 if(player.jailed||player.prison){toast("📱 갇혀 있는 동안에는 휴대폰을 쓸 수 없다",2400);return;}
 const S=rvS(),L=[0,1,2,3,4,5].filter(i=>S.ph[i].o).sort((a,b)=>{const q=i=>{const m=S.ph[i].m;return m.length?m[m.length-1][2]:0;};return q(b)-q(a);});phLive=null;
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>📱 휴대폰</h2>'+(L.length?'<div class="sk">번호를 아는 사람</div>'+L.map(i=>{const p=S.ph[i],m=p.m[p.m.length-1];return'<button class="dBtn" data-ph="'+i+'" style="display:flex;align-items:center;gap:11px;text-align:left">'+phFace(i,46)+'<span style="flex:1;min-width:0"><b>'+whoN(i)+'</b> <small style="opacity:.6">'+phNo(i)+'</small><br><small style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.8">'+(m?(m[0]?"":"나: ")+escHtml(m[1]):"아직 나눈 문자가 없다")+'</small></span>'+(p.u?'<i class="phDot">'+p.u+'</i>':"")+'</button>';}).join(""):'<div class="sk" style="line-height:1.6">아직 아는 번호가 없다.<br>한강파 보스, 흑조파 보스, 서울시장, 악마 계약자를 만나 <b>말 걸기</b>를 누르고 번호를 물어보자. 줄지 말지는 그 사람 마음이다.</div>')+'<button class="dBtn" id="phRich">🏙 서울 부자 순위</button>');
 $("uiClose").onclick=closePanel;$("phRich").onclick=()=>openRich();$("uiCard").querySelectorAll("[data-ph]").forEach(b=>b.onclick=()=>openChat(+b.dataset.ph));}
let phTmp=[],phBusy=0;
function openChat(i,live){
 const S=rvS(),p=S.ph[i];phLive=live?i:null;if(live)phTmp=[];const M=()=>live?phTmp:p.m;p.u=live?p.u:0;phBadge();
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><div id="phBox"><div class="phTop">'+phFace(i,42)+'<div><b>'+whoN(i)+'</b><small>'+(live?"마주 보고 이야기하는 중":phNo(i))+'</small></div></div><div id="phLog" aria-live="polite"></div><div id="phChip"></div><form id="phForm"><input id="phIn" type="text" maxlength="120" enterkeyhint="send" autocomplete="off" placeholder="하고 싶은 말을 쓰기" aria-label="하고 싶은 말"><button class="dBtn gold" type="submit">'+(live?"말하기":"보내기")+'</button></form>'+(live?"":'<button class="dBtn" id="phBk">⬅ 휴대폰</button>')+'</div>');
 const draw=w=>{const L=$("phLog");if(!L||L._i!==i)return;L.innerHTML=M().map(m=>'<div class="phM'+(m[0]?"":" me")+'"><span>'+escHtml(m[1])+'</span>'+(m[2]&&!live?'<small>'+phTime(m[2])+'</small>':"")+'</div>').join("")+(w?'<div class="phM"><span class="phW">· · ·</span></div>':"");L.scrollTop=L.scrollHeight;
  const P=phP[i]&&Date.now()<phP[i].x?phP[i]:null,C=P&&!w?P.k==="go"?["🧭 찾아가기","다음에"]:P.k==="gift"?[wonKo(P.v)+" 보내기","안 보낸다"]:P.k==="sell"?[wonKo(P.v)+"에 팔기","안 판다"]:P.k==="peace"?[wonKo(P.v)+" 주기","안 준다"]:[wonKo(P.v)+"에 사기","깎아 줘","안 산다"]:["뭐 해?","주식 추천해 줘","건물 있어?","우리 친하게 지내자"];
  $("phChip").innerHTML=C.map((c,k)=>'<button type="button" class="dBtn'+(P&&!k?" gold":"")+'">'+c+'</button>').join("");$("phChip").querySelectorAll("button").forEach((b,k)=>b.onclick=()=>send(P?k===C.length-1?"아니, 됐어":k?"깎아 줘":"그래, 좋아":C[k]));};
 $("phLog")._i=i;
 const send=t=>{t=t.replace(/\s+/g," ").trim().slice(0,120);if(!t||phBusy>Date.now())return;const now=Date.now(),A=M();A.push([0,t,now]);if(!live&&A.length>40)A.splice(0,A.length-40);
  if(!live&&!rvUp(i)){draw();saveGame(false);phNote("지금은 답이 없다");return;}
  if(p.bl>now){draw();saveGame(false);phNote("답을 하지 않는다");return;}
  const r=phReply(i,t),wait=live?500:clamp(500+r.length*28,800,2200);phBusy=now+wait;draw(true);
  setTimeout(()=>{phBusy=0;A.push([1,r,Date.now()]);if(!live&&A.length>40)A.splice(0,A.length-40);beep(740,.06,"triangle",.04);const L=$("phLog"),on=L&&L._i===i&&$("uiPanel").style.display==="flex";if(on)draw();else if(!live){p.u++;phBadge();toast("📱 <b>"+whoN(i)+"</b><br>"+escHtml(r),4600);}saveGame(false);},wait);};
 const phNote=t=>{const c=$("phChip");if(c)c.innerHTML='<small style="opacity:.7">'+t+'</small>';};
 $("uiClose").onclick=closePanel;if($("phBk"))$("phBk").onclick=openPhone;$("phForm").onsubmit=e=>{e.preventDefault();const q=$("phIn"),v=q.value;if(phBusy>Date.now())return;q.value="";send(v);};draw();if(!isTouch())$("phIn").focus();}
/* 먼저 오는 문자: 번호를 준 사람이 할 말이 있을 때만 */
const PM={bought:["얼마 전 {x}{를} 샀네. 지나가다 들르게.","{x} 샀다. 이제 내 거다.","{x}{를} 새로 맡게 됐네.","{x} 샀어. 싸게 잘 샀지.","{x} 내가 샀어. 근처 오면 연락해.","나 {x} 샀어! 구경 와."],
 want:["자네 {x} 말일세, {v}에 넘기지 않겠나?","네 {x}, {v}에 팔아라.","{x}{를} {v}에 양보할 생각 없나?","{x} 팔아. {v} 바로 보낼게.","{x} 나한테 팔 생각 없어? {v}.","{x} 나 줘! {v} 줄게."],
 offer:["{x}{를} 정리하려 하네. {v}이면 자네에게 먼저 넘기지.","{x} 살래? {v}.","{x}{를} 내놓을까 하네. {v}이면 어떤가.","{x} 팔려고. {v}. 너한테 먼저 말하는 거야.","{x} 살 생각 있어? {v}.","{x} 귀찮아졌어. {v}에 살래?"],
 mad:["자네가 한 일, 아직 기억하네.","밤길 조심해라.","지켜보고 있네.","손해 본 거 꼭 받아 낼 거야.","명동 오지 마라.","다음에 보면 제대로 붙어."],
 hi:["별일 없나. 요즘 조용하군.","살아 있니.","시정에 협조해 줘서 고맙네.","요즘 어디서 돈 벌어?","명동 언제 와?","심심해. 뭐 해?"],
 auc:["오늘 밤 거기서 보겠군.","오늘 밤 온다며. 돈은 챙겼니.","오늘 밤, 자네도 오나?","오늘 밤 내 거 뺏지 마.","오늘 밤에 갈 거야?","오늘 밤 갈 거지?"]};
function phPing(i){const S=rvS(),p=S.ph[i],f=S.f[i],g=S.g[i];let k="",o={},P=null;
 const cap=/산 것|을\(를\) 샀다$/.test(S.n[i])&&S.n[i]!==p._n;
 if(g>=2.5&&f<4)k="mad";else if(blackOpen()&&p._a!==aucDay()){k="auc";p._a=aucDay();}
 else{const M=bizMine().filter(z=>!z.gold&&S.w[i]>bizPrice(z)*1.6),B=bvBiz(i).filter(z=>bizAsk(z)<player.money*1.2),r=Math.random();
  if(M.length&&r<.34&&bvBiz(i).length<BV_MAX){const z=pick(M),v=aucWon(bizPrice(z)*rand(1.02,1.16));k="want";o={x:bvNm(z.n),v:wonKo(v)};P={k:"sell",id:z.id,v};}
  else if(B.length&&r<.58){const z=pick(B),v=aucWon(bizPrice(z)*rand(.98,1.08));k="offer";o={x:bvNm(z.n),v:wonKo(v)};P={k:"biz",id:z.id,v};}
  else if(cap&&r<.85){k="bought";p._n=S.n[i];o={x:S.n[i].replace(/을\(를\) 샀다$/,"")};}else k="hi";}
 const t=phFill(PM[k][i],o);if(P)phP[i]={...P,x:Date.now()+9e5};p.m.push([1,t,Date.now()]);if(p.m.length>40)p.m.shift();p.u++;phBadge();beep(880,.07,"square",.03);toast("📱 <b>"+whoN(i)+"</b><br>"+escHtml(t),5200);saveGame(false);}
function phTick(dt){
 if((bvTm-=dt)<=0){bvTm=3;bvTemper();phBadge();const S=rvS();for(let i=0;i<6;i++)if(S.f[i]<0)S.f[i]=Math.min(0,S.f[i]+.004);}
 if((phT-=dt)>0)return;phT=rand(420,780);if(player.dead||player.jailed||player.prison||wanted>0||race||dgame||war||$("uiPanel").style.display==="flex")return;
 const S=rvS(),L=[0,1,2,3,4,5].filter(i=>S.ph[i].o&&rvUp(i)&&S.ph[i].u<3&&S.ph[i].bl<Date.now());if(L.length)phPing(pick(L));}
