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
 return(q<.38?.2:q*2)*(TF_TAX[i]/4)*(L===o&&L!==f?1.6:1)*(o==="my"?1+rvS().g[RVF.indexOf(f)]*.12:1)*(h.pl&&h.pl.f===f&&h.pl.i===i?5:1);}
function rvBrain(i){
 const S=rvS(),h=hgOf(),U=[],add=(k,u,fn)=>U.push([k,u+rand(0,.18),fn]);if(!rvUp(i))return"";const day=nowClock().getDay(),near=day===5||day===6,w=S.w[i];
 if(i<3){const f=RVF[i],n=h.n[f],cap=tfCap(f),me=tfStr(f),foes=["hg","ic","mayor"].filter(o=>o!==f&&!rvAlly(f,o)),top=Math.max(...foes.map(tfStr),0),L=rvLeader();
  S.w[i]=Math.min(5e10,w+tfList(f).split(", ").filter(Boolean).length*4e6);
  if(n<cap&&w>8e8)add("men",.25+(1-n/cap)*1.1+(top>me?.2:0),()=>{const v=Math.min(irand(1,3),cap-n);tfMenN(f,v);S.w[i]-=v*8e7;});
  if(w>1.2e9)add("train",.35+clamp((top-me)*.07,-.2,.5),()=>{S.w[i]-=2.5e8;if(i===2){const m=getMayor();if(m)rivalGainExp(m,90,"");}else tfExp(f,16);});
  let b=null,bw=0;h.o.forEach((o,z)=>{if(o===f||o!=="my"&&z===TF[o].hq||o==="my"&&f==="hg"&&story.e2==="gang")return;const q=rvWarW(f,o,z)*(o==="my"?.7:1);if(q>bw){bw=q;b=z;}});
  if(b!==null&&!war)add("war",clamp(bw*.42,0,1.15)-(n<8?.3:0),()=>{h.pl={f,i:b};if(h.wt>70&&Math.random()<.5)h.wt=Math.max(60,h.wt*.6);});
  const o=foes.filter(o=>o!==L).sort((a,b)=>tfStr(b)-tfStr(a))[0];if(L&&L!==f&&o&&!(S.p&&S.p.t>0))add("pact",.55+(tfN(L)-4)*.2,()=>{S.p={a:f,b:o,t:1500};news("소문: "+TF[f].n+" 쪽과 "+TF[o].n+" 쪽이 손을 잡고 "+(L==="my"?"새로 뜨는 세력":TF[L].n+" 쪽")+"을 견제한다고 합니다.");});
  if(near&&w<1.2e10)add("save",.7,()=>{S.w[i]+=3e7;});add("hold",.45+(tfN(f)<2?.3:0),()=>{tfExp(f,4);});}
 else{const e=rvE(i),P=e.person,free=!e.aggro&&!["fight","duel","seekDemon","retreat"].includes(e.goal),go=g=>{if(free){e.goal=g;e.goalT=rand(18,30);rivalSetGoalPoint(e);}};
  add("earn",.5+(w<6e9?.35:0)+(P==="탐욕"?.2:0),()=>{S.w[i]=Math.min(5e10,w+RV_W[i]*.0025);go("earn");});
  if(w>2e9)add("train",.45+(e.rivalLv<player.level+6?.3:0)+(P==="전투"?.2:0),()=>{S.w[i]-=2e8;rivalGainExp(e,60,"");});
  add("war",.35+(P==="영역"?.3:0),()=>go("expand"));if(near&&w<8e9)add("save",.6,()=>{S.w[i]+=3e7;});}
 U.sort((a,b)=>b[1]-a[1]);const c=U[0];c[2]();S.d[i]=c[0];return c[0];}
function rvBrainTick(dt){const S=rvS();if(S.p&&(S.p.t-=dt)<=0)S.p=null;if((rvBt-=dt)>0)return;rvBt=15;rvBrain(rvBi);rvBi=(rvBi+1)%6;}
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
