/* ===== 순찰 · 사이렌 · 수색 (교도소 안) =====
   감방에 있을 시간에 밖에서 눈에 띄면 사이렌이 울린다. 교도관은 마지막으로 나를 본 곳부터 찾아다니고,
   오래 들키지 않으면 사이렌이 멎는다. 열쇠는 훔치거나 교도관을 제압해서 얻는다 */
let prSeen={x:0,y:0,t:-99},prSus=0,prEye=0;
const PR_HIDE=45,prSpots=[];
const prSaw=()=>{prSeen={x:player.x,y:player.y,t:timeNow};};
/* 눈길: 긴 벽과 닫힌 문만 가린다. 의자나 화분 같은 작은 것은 넘어 보인다 */
let prWalls=null;
function prLine(ax,ay,bx,by){
 if(!prWalls)prWalls=_prisonSolids.filter(q=>Math.max(q.w,q.h)>42*PRISON.k);
 const cut=q=>{let a=0,b=1;for(const[p,d,l,h]of[[ax,bx-ax,q.x,q.x+q.w],[ay,by-ay,q.y,q.y+q.h]]){if(Math.abs(d)<.01){if(p<=l||p>=h)return false;continue;}let u=(l-p)/d,v=(h-p)/d;if(u>v)[u,v]=[v,u];a=Math.max(a,u);b=Math.min(b,v);if(a>=b)return false;}return true;};
 const c=prisonCellDoor();return!(c&&!c.dead&&!c.open&&cut(c))&&!prWalls.some(cut);}
function prView(n,r,o){const T=o||player,d=Math.hypot(T.x-n.x,T.y-n.y);if(!o&&(stealthT>0||player.prisonSleep))return false;
 return d<r&&(d<70||Math.cos(Math.atan2(T.y-n.y,T.x-n.x)-n.face)>.3)&&prLine(n.x,n.y,T.x,T.y);}
const prCops=()=>prisonFolk.filter(n=>n.f.cop&&!n._ko);
function prKey(n){if(prisonKit.key)return;prisonKit.key=true;floater(n.x,n.y-104,"🗝 열쇠!","#ffd60a");beep(990,.1,"triangle",.05);toast("🗝 <b>열쇠를 얻었다!</b> 감방문과 바깥문을 열 수 있다",4200);saveGame(false);}
function prDown(n){n._ko=timeNow+40;n.vx=n.vy=0;n.hp=undefined;sHit();burst(n.x,n.y-50,"#ffd60a",8,110);floater(n.x,n.y-96,"제압","#ffd60a");prKey(n);}
/* 기절 단추: 등 뒤에서는 조용히, 앞에서는 들키기 쉽다 */
function prKo(){
 if(koCool>0||atkCool>0||player.dead||player.prisonSleep)return;const n=prCops().filter(q=>dist(q,player)<KO_REACH).sort((a,b)=>dist(a,player)-dist(b,player))[0];
 if(!n){koCool=.4;toast("🤫 교도관 등 뒤로 다가가야 제압할 수 있다",1800);return;}
 const back=prisonBehind(n);player.face=Math.atan2(n.y-player.y,n.x-player.x);player.combo=0;player.atkKind="fist";const P=atkP();player.atkDur=P.wind+P.strike+P.rec;player.attackT=player.atkDur;atkCool=player.atkDur;koCool=KO_CD;sSwing();
 if(!back&&Math.random()<.65){prisonBell("교도관을 덮치다 들켰다.");prSaw();return;}
 prDown(n);koRing={x:player.x,y:player.y,t:timeNow};
 if(prCops().some(q=>prView(q,330))){prisonBell("교도관을 쓰러뜨리는 것을 들켰다.");prSaw();}else if(!(prisonAlarm>0))floater(player.x,player.y-112,"아무도 못 봤다","#a7f3c9");}
/* 대놓고 때리면 바로 사이렌이 울린다 */
function prHurt(n,dmg){if(n._ko)return;if(n.hp===undefined)n.hp=Math.max(160+player.level*24,player.maxhp*.9);n.hp-=dmg*(prisonBehind(n)?1.5:1);n.hurtT=.2;floater(n.x,n.y-96,"-"+Math.round(dmg),"#ffb3b3");
 prisonBell("교도관을 때렸다.");prSaw();if(n.hp<=0)prDown(n);}
function prArea(x,y,r,dmg){if(player.prison&&player.jailed)prCops().forEach(n=>{if(Math.hypot(n.x-x,n.y-y)<r)prHurt(n,dmg);});}
/* 추격하는 교도관이 갈 곳: 보이면 나에게, 놓치면 마지막 자리와 그 둘레를 뒤진다 */
function prTarget(p){
 if(!player.prison)return player;if(prView(p,420)){prSaw();p._sp=null;return player;}
 if(timeNow-prSeen.t<1.5)return player;
 if(!p._sp){p._sp={x:prSeen.x,y:prSeen.y};p._spT=timeNow+14;}
 else if(dist(p,p._sp)<46||timeNow>p._spT){if(!prSpots.length)PRISON_FOLK.forEach(f=>f.p.forEach(q=>prSpots.push({x:prX(q[0]),y:prY(q[1])})));
  const R=420+(timeNow-prSeen.t)*30,L=prSpots.filter(q=>Math.hypot(q.x-prSeen.x,q.y-prSeen.y)<R&&dist(q,p)>90);p._sp=pick(L.length?L:prSpots);p._spT=timeNow+16;}
 return p._sp;}
function prWatch(dt){ /* 0.25초마다 눈길을 살핀다 */
 prisonFolk.forEach(n=>{n.hurtT=Math.max(0,(n.hurtT||0)-dt);if(n._ko&&n._ko<=timeNow){n._ko=0;prisonBell("쓰러졌던 교도관이 깨어났다.");}});
 police.forEach(q=>{if(q.prisonGuard&&q.dead&&!q._kd){q._kd=1;if(Math.random()<.35)prKey(q);}});
 if((prEye-=dt)>0)return;prEye=.25;const C=prCops();
 if(prisonAlarm>0){if(C.some(n=>prView(n,420)))prSaw();return;}
 const body=prisonFolk.find(n=>n._ko&&C.some(q=>prView(q,260,n)));if(body){prisonBell("쓰러진 교도관이 발견됐다.");return;}
 if(prisonFree||inCell()){prSus=0;return;}
 const w=C.find(n=>prView(n,340));if(!w){prSus=Math.max(0,prSus-.1);return;}
 if(!prSus)floater(w.x,w.y-104,"?","#ffe27a");prSus+=dist(w,player)<150?.5:.25;
 if(prSus>=1){prSus=0;floater(w.x,w.y-104,"!","#ff8fa3");prisonBell("감방 밖에 있는 것을 들켰다.");prSaw();}}
/* 사이렌이 울리는 동안 안쪽에서만 붉은 경광등이 천천히 돈다 */
const PR_LAMP=[[300,300],[640,300],[897,180],[1160,300],[1440,300],[560,560],[1240,560],[897,440],[640,900],[1150,900],[300,1040],[640,1200],[897,1130],[1240,1200],[1500,1040],[1700,680],[90,680]],JH_LAMP=[[560,640],[1060,640],[1560,640],[900,980]];
function prSiren(){
 const big=player.prison;if(!player.jailed||courtZ||!(big?prisonAlarm>0:jhOn()&&jbT>0))return;const t=timeNow;
 ctx.save();ctx.fillStyle="rgba(190,0,0,"+(.07+.11*(.5+.5*Math.sin(t*4.6))).toFixed(3)+")";ctx.fillRect(0,0,VW,VH);
 ctx.globalCompositeOperation="lighter";
 (big?PR_LAMP:JH_LAMP).forEach((q,i)=>{const x=((big?prX(q[0]):jx(q[0]))-cam.x)*ZOOM+VW/2,y=((big?prY(q[1]):jy(q[1]))-cam.y)*ZOOM+VH/2,R=300*ZOOM;if(x<-R||x>VW+R||y<-R||y>VH+R)return;
  const a=t*3.1+i*.9;ctx.fillStyle="rgba(255,36,24,.13)";for(let k=0;k<2;k++)for(const w of[.42,.22]){const b=a+k*Math.PI;ctx.beginPath();ctx.moveTo(x,y);for(let j=-2;j<=2;j++)ctx.lineTo(x+Math.cos(b+w*j/2)*R,y+Math.sin(b+w*j/2)*R*.72);ctx.closePath();ctx.fill();}
  const z=ZOOM;ctx.fillStyle="rgba(255,60,40,.55)";ctx.fillRect(Math.round(x-7*z),Math.round(y-5*z),Math.round(14*z),Math.round(9*z));ctx.fillStyle="rgba(255,190,170,.8)";ctx.fillRect(Math.round(x-3*z),Math.round(y-3*z),Math.round(5*z),Math.round(4*z));});
 ctx.restore();}
