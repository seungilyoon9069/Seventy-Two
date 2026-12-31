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
function rvLoad(d){d=d&&typeof d==="object"?d:{};const a=(q,f,m)=>[0,1,2,3,4,5].map(i=>Array.isArray(q)&&Number.isFinite(+q[i])?clamp(+q[i],0,m):f(i));return{w:a(d.w,i=>RV_W[i],5e10),g:a(d.g,()=>0,6),l:a(d.l,()=>0,1e10),t:Number.isFinite(+d.t)&&d.t!==undefined?clamp(+d.t,30,1800):rand(600,1200),d:[0,1,2,3,4,5].map(i=>Array.isArray(d.d)&&RV_DO[d.d[i]]?d.d[i]:""),...bvLoad(d),f:[0,1,2,3,4,5].map(i=>Array.isArray(d.f)&&Number.isFinite(+d.f[i])?clamp(+d.f[i],-5,10):0),ph:phLoad(d.ph),al:a(d.al,()=>0,1500),vs:d.vs&&[0,1,2,3,4,5].includes(d.vs.i)&&["me","men","plot","law"].includes(d.vs.k)?{i:d.vs.i,k:d.vs.k,t:clamp(+d.vs.t||0,3,300),a:clamp(+d.vs.a||0,0,1500),r:d.vs.r?1:0}:null,p:d.p&&RVF.includes(d.p.a)&&RVF.includes(d.p.b)&&d.p.a!==d.p.b?{a:d.p.a,b:d.p.b,t:clamp(+d.p.t||0,0,1500)}:null};}
const rvS=()=>story.rv||(story.rv=rvLoad()),rvIx=e=>e.mayor?2:3+(e.rivalIdx|0),rvE=i=>enemies.find(e=>e.rival&&!e.dead&&!isThrall(e)&&rvIx(e)===i),rvUp=i=>i<2?!gangRest(AUC_WHO[i][0])&&!gangThrall(AUC_WHO[i][0]):!!rvE(i);
const rvN=e=>{if(!e.rival)return 0;const g=story.rg,i=rvIx(e);let n=0;if(g)for(const k in g)if(g[k].w===i)n++;return n;},rvMad=(i,v)=>{const S=rvS();if(i>=0&&i<6)S.g[i]=clamp(S.g[i]+v,0,6);};
const rvHomes=()=>hgdHomes().filter(h=>!h.vl&&homeFB().some(b=>b.home===h.id)),rvB=id=>homeFB().find(b=>b.home===id);
const rvGuard=id=>{const L=homeGuards(id);if(!L.length||Math.random()>[0,.6,.78,.9][Math.min(3,L.length)])return null;crewExp(L[0],30);return L[0];};
function rvTake(i,from){ /* 가진 돈이나 예금의 1%까지, 많아야 3,000만 원. 시킨 사람을 쓰러뜨리면 돌아온다 */
 const v=Math.min(RV_CUT,Math.floor((from==="bank"?bank.dep:player.money)*.01/1e4)*1e4);if(!(v>0))return 0;if(from==="bank")bank.dep-=v;else player.money-=v;const S=rvS();S.l[i]+=v;S.w[i]+=v;updateHUD();saveGame(true);return v;}
function rvBack(i,v){const S=rvS();v=Math.min(v,S.l[i]);if(!(v>0))return 0;S.l[i]-=v;S.w[i]=Math.max(0,S.w[i]-v);player.money+=v;sCoin();updateHUD();saveGame(true);return v;}
function aibTick(dt){
 rvBrainTick(dt);const S=rvS();phTick(dt);if(!S.sd)bvSeed();if((rvInc-=dt)<=0){rvInc=60;bvRent();for(let i=0;i<6;i++)if(rvUp(i))S.w[i]=Math.min(5e10,S.w[i]+RV_W[i]*rand(.001,.004));}
 if((S.t-=dt)>0)return;if(turfBusy()||war||clash||wanted>0||player.dead||rvG||inInterior&&inInterior.homeId||$("uiPanel").style.display==="flex"){S.t=40;return;}
 const ok=player.level>=5&&Math.random()<.55&&rvPlot();if(!ok)rvFeud();S.t=rand(900,1700);}
function rvPlot(kind,by){
 const S=rvS(),A=[0,1,2,3,4,5].filter(i=>rvUp(i)&&S.f[i]<5&&!alOn(i)&&!(i===0&&story.e2==="gang"));if(by===undefined){if(!A.length)return false;let q=Math.random()*A.reduce((a,i)=>a+1+S.g[i],0);by=A[0];for(const i of A)if((q-=1+S.g[i])<=0){by=i;break;}}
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
 if(rvAlly(f,o)||o==="my"&&alF(f))return 0;const q=o==="my"?clamp(.5+.03*(tfStr(f)-tfStr(o)),.2,.8):rvWin(f,o),h=hgOf(),L=rvLeader();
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
