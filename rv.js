/* ===== AI 플레이어와 보스의 속셈 =====
   번호는 AUC_WHO와 같다: 0 한강파 보스 · 1 흑조파 보스 · 2 서울시장 · 3 강유나 · 4 박건우 · 5 최하린.
   story.rv {w [재산], g [나에게 품은 원한], l [시켜서 빼앗아 간 내 돈], t 다음 일까지 남은 초}
   사람을 시켜 불을 지르고, 집과 은행을 털고, 집에 쳐들어온다. 서로에게도 한다. 시킨 놈을 잡아야 누가 시켰는지 안다 */
const RV_W=[150e8,120e8,200e8,90e8,60e8,45e8],RV_CUT=3e7;let rvInc=60,rvG=null;
function rvLoad(d){d=d&&typeof d==="object"?d:{};const a=(q,f,m)=>[0,1,2,3,4,5].map(i=>Array.isArray(q)&&Number.isFinite(+q[i])?clamp(+q[i],0,m):f(i));return{w:a(d.w,i=>RV_W[i],5e10),g:a(d.g,()=>0,6),l:a(d.l,()=>0,1e10),t:Number.isFinite(+d.t)&&d.t!==undefined?clamp(+d.t,30,1800):rand(600,1200)};}
const rvS=()=>story.rv||(story.rv=rvLoad()),rvIx=e=>e.mayor?2:3+(e.rivalIdx|0),rvE=i=>enemies.find(e=>e.rival&&!e.dead&&!isThrall(e)&&rvIx(e)===i),rvUp=i=>i<2?!gangRest(AUC_WHO[i][0])&&!gangThrall(AUC_WHO[i][0]):!!rvE(i);
const rvN=e=>{if(!e.rival)return 0;const g=story.rg,i=rvIx(e);let n=0;if(g)for(const k in g)if(g[k].w===i)n++;return n;},rvMad=(i,v)=>{const S=rvS();if(i>=0&&i<6)S.g[i]=clamp(S.g[i]+v,0,6);};
const rvHomes=()=>hgdHomes().filter(h=>!h.vl&&homeFB().some(b=>b.home===h.id)),rvB=id=>homeFB().find(b=>b.home===id);
const rvGuard=id=>{const L=homeGuards(id);if(!L.length||Math.random()>[0,.6,.78,.9][Math.min(3,L.length)])return null;crewExp(L[0],30);return L[0];};
function rvTake(i,from){ /* 가진 돈이나 예금의 1%까지, 많아야 3,000만 원. 시킨 사람을 쓰러뜨리면 돌아온다 */
 const v=Math.min(RV_CUT,Math.floor((from==="bank"?bank.dep:player.money)*.01/1e4)*1e4);if(!(v>0))return 0;if(from==="bank")bank.dep-=v;else player.money-=v;const S=rvS();S.l[i]+=v;S.w[i]+=v;updateHUD();saveGame(true);return v;}
function rvBack(i,v){const S=rvS();v=Math.min(v,S.l[i]);if(!(v>0))return 0;S.l[i]-=v;S.w[i]=Math.max(0,S.w[i]-v);player.money+=v;sCoin();updateHUD();saveGame(true);return v;}
function rvTick(dt){
 const S=rvS();if((rvInc-=dt)<=0){rvInc=60;for(let i=0;i<6;i++)if(rvUp(i))S.w[i]=Math.min(5e10,S.w[i]+RV_W[i]*rand(.001,.004));}
 if((S.t-=dt)>0)return;if(turfBusy()||war||clash||wanted>0||player.dead||rvG||inInterior&&inInterior.homeId||$("uiPanel").style.display==="flex"){S.t=40;return;}
 const ok=player.level>=5&&Math.random()<.55&&rvPlot();if(!ok)rvFeud();S.t=rand(900,1700);}
function rvPlot(kind,by){
 const S=rvS(),A=[0,1,2,3,4,5].filter(i=>rvUp(i)&&!(i===0&&story.e2==="gang"));if(by===undefined){if(!A.length)return false;let q=Math.random()*A.reduce((a,i)=>a+1+S.g[i],0);by=A[0];for(const i of A)if((q-=1+S.g[i])<=0){by=i;break;}}
 const H=pick(rvHomes()),b=H&&rvB(H.id),K=[];if(b&&arsonOk(b))K.push("fire");if(H&&player.money>=2e7)K.push("home");if(H)K.push("raid");if(bank.dep>=2e7)K.push("bank");kind=kind||pick(K);if(!K.includes(kind))return false;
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
function rvGoonTick(){if(rvG&&!vils("goon").length)rvG=null;}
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
