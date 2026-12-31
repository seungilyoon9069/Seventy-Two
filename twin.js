/* ===== 쌍둥이 불량배 =====
   늘 둘이 붙어 다닌다. 나에게 먼저 덤비지 않고 시민을 조용히 불러 세워 돈을 뺏는다.
   한 명을 건드리면 둘 다 맞서고, 한 명만 쓰러뜨리면 10초 뒤 한 번 다시 일어난다 */
let twinT=rand(80,130),twinR=null;
const TWIN_NM=["민국","민정"],twins=()=>vils("twin"),TWIN_SAY=[["심심한데.","오늘 바람 좋네.","저기 봐 봐."],["뭐, 재밌는 거 없어?","배고파.","담배 좀 그만 피워."]];
/* 편: 구역이 제일 적은 세력에 붙는다. 내 구역이 하나라도 있으면 나도 후보다. 같으면 있던 쪽, 그다음 팀원이 적은 쪽 */
let twinOut=0,twST=0;
const twPick=()=>{const h=hgOf(),L=["hg","mayor","ic"].concat(tfN("my")?["my"]:[]),m=Math.min(...L.map(tfN)),A=L.filter(f=>tfN(f)===m);return A.includes(h.tw)?h.tw:A.sort((a,b)=>h.n[a]-h.n[b])[0];};
const twSide=()=>{const h=hgOf();return h.tw||(h.tw=twPick());},twOk=()=>timeNow>=twinOut&&!jailed.some(q=>q.e&&q.e.vil==="twin");
const twJosa=f=>f==="my"?"내 편이 됐다!</b><br>싸움이 나면 곁에서 도와준다":TF[f].n+" 쪽으로 옮겼다</b><br>구역이 제일 적은 편에 붙는다";
function twSideTick(dt){if((twST-=dt)>0||war||clash)return;twST=5;const h=hgOf(),a=twSide(),b=twPick();if(a===b||twins().some(e=>e.aggro||e._help>timeNow))return;h.tw=b;if(h.twm)toast("👥 <b>쌍둥이 민국과 민정이 "+twJosa(b),4200);}
function twJoin(){ /* 자기 편의 싸움이 벌어지면 나타난다 */ if(!twOk()||twinR)return;const L=twins();if(!L.length){twinStart();return;}if(L.length<2||L.some(e=>e.aggro||e._cuf||e.heat>0||inView(e.x,e.y,60)))return;if(dist(L[0],player)<800)return;const p=gangSpot(player.x,player.y,430,760);if(p)L.forEach((e,i)=>{e.x=p.x+i*54;e.y=p.y;e._tq=null;collide(e,14);});}
function twFoe(e){ /* 편을 들어 싸울 상대 */ const s=twSide();let L=[];
 if(s==="my"){if(player.jailed||player.dead)return null;L=enemies.filter(o=>o.vil!=="twin"&&!o.dead&&!isThrall(o)&&!koOn(o)&&!(o.charmedT>0)&&(o._tw&&war&&war.on&&dist(o,e)<1500||crewNear(o)&&dist(o,e)<760));}
 else if((s==="hg"||s==="ic")&&clash&&clash.go<=0)L=clashSide(s==="hg").filter(o=>dist(o,e)<1100);
 return L.sort((a,b)=>dist(a,e)-dist(b,e))[0]||null;}
function twinStart(){const p=gangSpot(player.x,player.y,430,760);if(!p)return false;const L=[0,1].map(i=>{
  const e=makeVil("twin",p.x+i*54,p.y+i*6,{name:"불량배 "+TWIN_NM[i],hp:1900,up:45,sp:148+i*6,dm:Math.round(31+player.level*.4),tier:3,col:"#c9a2ff",sprite:"twin"+(i+1)});
  return Object.assign(e,{_ti:i,pname:TWIN_NM[i],fk:"n-twin"+(i+1),_fs:"twin"+(i+1),_w:rand(6,12),seed:i*3+1});});
 L[0]._tn=L[1];L[1]._tn=L[0];L.forEach(e=>{const F=FOLK8[e.fk];if(!F.im)folkLoad(F,e.fk);collide(e,14);enemies.push(e);});return true;}
function twinRage(e,say){hgOf().twm=1;[e,e._tn].forEach((o,i)=>{if(!o||o.dead||o._cuf||isThrall(o))return;o._help=0;o._hf=null;if(say){if(!i)floater(o.x,o.y-100,say,"#ffb3b3");}else if(!o.outed||!o.aggro)floater(o.x,o.y-100,i?"지금 "+hkGa(TWIN_NM[e._ti])+" 맞는 거 봤어?":"하, 지금 친 거야?","#ffb3b3");o._rg=true;o.aggro=true;o.outed=true;o._tq=null;});}
function twinStuck(e,f,dt){ /* 싸우러 가다 걸리면 옆으로 돌아 나온다. 끝내 못 나오면 안 보일 때 짝 곁으로 온다 */
 if((e._wk=(e._wk===undefined?1:e._wk)-dt)>0)return;e._wk=1;const D=dist(e,f),q=e._wq,mv=q?Math.hypot(e.x-q.x,e.y-q.y):99;e._wq={x:e.x,y:e.y};if(D<90){e._wn=0;return;}
 if(D<(e._wb===undefined?1e9:e._wb)-40){e._wb=D;e._wn=0;}else e._wn=(e._wn||0)+1;
 if(mv<24){e._dash=0;e._sd=.8;e._sk=-(e._sk||1);}
 const o=e._tn;if(e._wn>=4&&(e._wn>=9||!inView(e.x,e.y,60))){let b=o&&!o.dead&&dist(o,f)<D-60?{x:o.x+40,y:o.y+10}:knSpot(60,200,f.x,f.y);if(b){e.x=b.x;e.y=b.y;collide(e,14);e.vx=e.vy=0;}e._wn=0;e._wb=undefined;e._wq=null;}}
function twinMove(e,d,t,dt,finish,see){const o=e._tn&&!e._tn.dead&&enemies.includes(e._tn)&&!e._tn._cuf?e._tn:null,hit=timeNow-(e._lastHitT===undefined?-99:e._lastHitT)<6;
 if(e.aggro&&!e._rg)e.aggro=false; /* 남에게 맞았다고 나에게 덤비지는 않는다 */
 const wr=war&&war.on&&war.f===twSide(); /* 자기 편이 내 구역에 왔다. 내가 그 편을 때려야 나선다 */
 if(wr&&!e.aggro&&see&&d<640&&!player.inCar&&warFoes().some(o=>timeNow-(o._lastHitT===undefined?-99:o._lastHitT)<1.5&&dist(o,player)<280))twinRage(e,"우리 편을 건드려?");
 if((!e.aggro||!e.outed||o&&!o.aggro)&&hit&&e._playerHitT!==undefined&&timeNow-e._playerHitT<6&&see&&d<640)twinRage(e);
 if(e.aggro){if(see&&!player.inCar&&d<700){twinStuck(e,player,dt);fightMove(e,player,t,dt,finish);return;}e._cal=(e._cal||0)+dt;if(e._cal>5||!see){e._cal=0;e.aggro=false;e._rg=false;}}
 const cop=e.heat>0&&police.find(q=>!q.dead&&!isThrall(q)&&dist(q,e)<330);if(cop){e._tq=null;vilRun(e,cop,136,dt);finish(14);return;}
 if((e._hc=(e._hc||0)-dt)<=0){e._hc=.5;const f=twFoe(e);if(f&&!e._hf){e._tq=null;if(!e._ti||!o)floater(e.x,e.y-100,twSide()==="my"?"야, 우리도 끼자!":"약한 쪽 편드는 게 재밌잖아.","#e7dcf5");if(twSide()==="my")hgOf().twm=1;}e._hf=f;}
 if(e._hf&&!e._hf.dead&&enemies.includes(e._hf)){e._help=timeNow+3;twinStuck(e,e._hf,dt);fightMove(e,e._hf,t,dt,finish);return;}
 if(wr){const m=warFoes()[0];if(m){const x=m.x+(e._ti?70:-70),y=m.y-46;if(Math.hypot(x-e.x,y-e.y)>60)steer(e,x,y,130,dt);else{e.vx*=.6;e.vy*=.6;}finish(14);return;}}
 if(e._ti&&o){ /* 둘째는 첫째 곁을 지킨다 */ const q=o._tq,v=q&&q.v,x=v?v.x+(v.x>o.x?46:-46):o.x+54,y=v?v.y+10:o.y+6,D=Math.hypot(x-e.x,y-e.y);
  if(D>16)steer(e,x,y,D>160?150:v?98:Math.max(60,Math.min(110,D*1.6)),dt);else{e.vx*=.6;e.vy*=.6;e.face=v?Math.atan2(v.y-e.y,v.x-e.x):Math.PI/2;}finish(14);return;}
 const q=e._tq;
 if(!q){e.vx*=.7;e.vy*=.7;if(d<200&&see&&!player.inCar)e.face=Math.atan2(player.y-e.y,player.x-e.x);else if(Math.hypot(e.vx,e.vy)<6)e.face=Math.PI/2;
  if(Math.random()<dt*.07&&d<560){const s=o&&Math.random()<.5?o:e;floater(s.x,s.y-98,pick(TWIN_SAY[s._ti]),"#e7dcf5");}
  if((e._w-=dt)<=0){e._w=rand(5,9);const L=citizens.filter(c=>crookVictim(c)&&!c._sly&&!c._slyP&&!c._run&&!(c.panic>0)&&dist(c,e)>60&&dist(c,e)<460&&lineOfSight(c.x,c.y,e.x,e.y)).sort((a,b)=>dist(a,e)-dist(b,e));
   if(L.length&&!police.some(p=>!p.dead&&dist(p,e)<300))e._tq={v:L[irand(0,Math.min(2,L.length-1))],t:0,n:0};else{const p=knSpot(120,320,e.x,e.y);if(p)e._tq={p,t:0};}}
  finish(14);return;}
 q.t+=dt;if(q.t>18){e._tq=null;e._w=rand(4,8);finish(14);return;}
 if(q.p){if(Math.hypot(q.p.x-e.x,q.p.y-e.y)>26)steer(e,q.p.x,q.p.y,64,dt);else{e._tq=null;e._w=rand(9,17);}finish(14);return;}
 const v=q.v;if(v.dead||!citizens.includes(v)){e._tq=null;finish(14);return;}
 if(!q.n&&dist(e,v)>50){steer(e,v.x,v.y,96,dt);finish(14);return;}
 e.vx*=.6;e.vy*=.6;e.face=Math.atan2(v.y-e.y,v.x-e.x);
 if(!q.n){q.n=1;q.w=3;v.act=null;v.chatWith=null;floater(e.x,e.y-98,pick(["잠깐 얘기 좀 하자.","어디 가? 잠깐만."]),"#e7dcf5");}
 v.stunT=Math.max(v.stunT||0,.3);v.face=Math.atan2(e.y-v.y,e.x-v.x);
 if(q.n===1&&q.w<1.6){q.n=2;const s=o||e;floater(s.x,s.y-98,pick(["지갑 두고 가면 돼.","조용히 하면 금방 끝나."]),"#e7dcf5");floater(v.x,v.y-92,"…여, 여기요","#fff");}
 if((q.w-=dt)<=0){const m=irand(6,24)*10000;e.loot=(e.loot||0)+m;v.stunT=0;v.needPath=true;v.wait=0;e._tq=null;e._w=rand(16,28);
  if(Math.random()<.45&&crookSeen(e,v,16,"저기… 저 둘이 돈을 뺏었어요"))if(o)o.heat=Math.max(o.heat||0,16);
  const p=knSpot(160,380,e.x,e.y);if(p)e._tq={p,t:0};}
 finish(14);}
function twinDown(e,mine){mkCrime(e.x,e.y,mine?-8:0);if(e.gone)return;const o=e._tn;
 if(o&&!o.dead&&enemies.includes(o)&&!o._cuf&&!isThrall(o)&&!e._tr){e._tr=o._tr=1;twinR={e,o,t:10};o.speed*=1.15;o.mtype={...o.mtype,dmg:Math.round(o.mtype.dmg*1.35)};if(mine||e._rg){o.outed=true;o._rg=true;o.aggro=true;}
  floater(o.x,o.y-102,TWIN_NM[e._ti]+"아, 일어나. 아직 안 끝났어.","#ffb3b3");if(dist(e,player)<800)toast("👥 <b>"+hkGa(TWIN_NM[e._ti])+" 쓰러졌다!</b><br>10초 안에 "+TWIN_NM[o._ti]+"도 쓰러뜨리지 않으면 다시 일어난다",4200);return;}
 twinR=null;if(o&&!o.dead&&enemies.includes(o))return;twinT=rand(420,620);twinOut=timeNow+480;if(!mine)return;player.money+=VIL_PAY;sCoin();addKarma("good","robber");
 toast("🏅 <b>쌍둥이 불량배 민국과 민정을 쓰러뜨렸다!</b><br>사례금 <b>+"+wonKo(VIL_PAY)+"</b>",4200);updateHUD();}
function twinTick(dt){twSideTick(dt);if(twinR){const{e,o}=twinR;if(o.dead||!enemies.includes(o)||o._cuf||isThrall(o))twinR=null;
  else if((twinR.t-=dt)<=0){twinR=null;Object.assign(e,{dead:false,hp:Math.round(e.maxhp*.45),stunT:0,hurtT:0,vx:0,vy:0,cool:1,_lastHitT:-99,aggro:o.aggro,_rg:o._rg,_help:0,_hf:null,outed:true,_tq:null});if(!enemies.includes(e))enemies.push(e);collide(e,14);burst(e.x,e.y-34,"#c9a2ff",30,220);floater(e.x,e.y-102,"아야… 이제 진짜 화났어.","#ffb3b3");}
  return;}
 const L=twins();if(L.length){if(L.every(e=>dist(e,player)>1500&&!inView(e.x,e.y,60))){L.forEach(e=>{e.dead=true;e.gone=true;});twinT=rand(90,160);}return;}
 if((twinT-=dt)<=0)twinT=wanted<=0&&twinStart()?rand(420,620):10;}
function twinTouch(){const e=twins().find(e=>!e.aggro&&!e._cuf&&!(e.heat>0)&&!(e.stunT>0)&&!(e.charmedT>0)&&dist(e,player)<66);return e?{label:"E 💬 말 걸기",x:e.x,y:e.y,fn:()=>twinTalk(e)}:null;}
function twinTalk(e){const S=twSide();hgOf().twm=1;const L=[e,e._tn].find(o=>o&&!o.dead&&o.loot>0),m=[e,e._tn].reduce((a,o)=>a+(o&&!o.dead&&o.loot||0),0),D={sprite:e.sprite,name:TWIN_NM[e._ti],sub:"쌍둥이 불량배"},q=L&&player.level>=15&&Math.random()<.35;
 storyDlg({...D,lines:[pick(e._ti?["왜, 할 말 있어?","우리 쌍둥이 처음 봐?"]:["…뭘 봐.","불 있어? 없으면 가."]),S==="my"?"요즘은 네 편이야. 구역이 제일 적잖아. 싸움 나면 불러.":"지금은 "+TF[S].n+" 쪽이야. 제일 작은 편에 붙어야 재밌거든."],btns:[
  L?{t:"💰 “시민에게 뺏은 돈, 돌려줘”",fn:()=>{closePanel();if(q){[e,e._tn].forEach(o=>{if(o)o.loot=0;});addKarma("good","loot");player.money+=Math.round(m*.3);sCoin();updateHUD();toast("🙏 순순히 돈을 내놓았다. 시민들에게 돌려주고 사례금 <b>+"+wonKo(Math.round(m*.3))+"</b>을 받았다",4200);}else{e._playerHitT=timeNow;twinRage(e);}}}:null,
  {t:"그냥 지나간다",fn:closePanel}].filter(Boolean)});}
/* 공격 모션: 민국은 어깨로 들이받고, 민정은 허리의 체인을 휘두른다. 웅크렸다가 튀어 나가고, 천천히 돌아온다 */
const twS=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
function twinDraw(e,x,y,fn){if(e.attackT>(e._aL||0)+.02){e._aS=timeNow;e._aN=(e._aN||0)+1;e._aF=e.face;}e._aL=e.attackT;const q=timeNow-(e._aS===undefined?-9:e._aS),T=e._ti?.62:.56;if(!(q>=0&&q<T)){fn();return;}
 const F=e._aF===undefined?e.face:e._aF,c=Math.cos(F),s=Math.sin(F),f=c<-.05?-1:c>.05?1:e._aN%2?1:-1,w=.1,h=e._ti?.32:.21,side=Math.abs(c)>.3; /* 도중에 고개가 돌아가지 않게 방향을 붙잡아 둔다 */
 const k=q<w?-.38*twS(q/w):q<h?-.38+1.38*twS((q-w)/(h-w)):1-twS((q-h)/(T-h)),M=e._ti?11:25,lx=c*M*k,ly=s*M*.6*k,lean=f*(side?e._ti?.15:.22:.05)*k,sq=1-(k<0?-k*.13:-k*.025),back=s<-.5;
 const body=(X,Y,L,Q)=>{ctx.save();ctx.translate(X,Y);ctx.rotate(L);ctx.scale(2-Q,Q);ctx.translate(-x,-y);fn();ctx.restore();};
 const fx=()=>{const X=x+lx,Y=y+ly;if(!e._ti){ /* 부딪히는 순간 */ const p=(q-h+.05)/.2;if(p<=0||p>=1)return;const hx=X+c*24,hy=Y-42+s*18,o=1-Math.pow(1-p,2);ctx.globalAlpha=(1-p)*.85;
   for(let i=0;i<7;i++){const a=F-1.05+i*.35,R=7+o*20,z=i%2?3:5;px(ctx,snapB(hx+Math.cos(a)*R)-2,snapB(hy+Math.sin(a)*R*.85)-2,z,z,i%2?"#ffe9a8":"#ffffff");}
   for(let i=0;i<4;i++)px(ctx,snapB(X-c*(16+i*6+o*10))-3,snapB(Y-3-i*2-o*4),5,4,"#b9b2a6");ctx.globalAlpha=1;return;}
  const p=twS((q-w*.6)/(h-w*.6+.04)),dir=e._aN%2?1:-1,A=F+dir*(1.5-2.9*p),ext=q<w?twS(q/w):q>h+.04?1-twS((q-h-.04)/(T-h-.12)):1,R=12+42*ext,sx=X+f*9,sy=Y-37;if(ext<=.02)return; /* 체인: 풀려 나왔다가 감겨 들어간다 */
  const sp=Math.sin(Math.PI*clamp((q-w*.6)/(h-w*.6+.1),0,1));for(let j=1;j<9;j++){const b=A+dir*j*.11;ctx.globalAlpha=sp*(.3-j*.034);if(ctx.globalAlpha<.02||j*.11>2.9*p)break;for(let r=R*.5;r<=R;r+=5)px(ctx,snapB(sx+Math.cos(b)*r)-2,snapB(sy+Math.sin(b)*r*.8)-2,5,5,"#cdb4ff");}
  ctx.globalAlpha=Math.min(1,ext*2.2);const at=r=>{const b=A+dir*(1-r/R)*-.1+dir*sp*.5*Math.pow(r/R,2)-dir*(1-sp)*.25*Math.sin(r/R*3);return[sx+Math.cos(b)*r,sy+Math.sin(b)*r*.8+(1-sp)*7*Math.sin(r/R*Math.PI)];}; /* 끝이 뒤따라오며 휜다 */
  for(let r=4,i=0;r<=R;r+=4,i++){const[a,b]=at(r);px(ctx,snapB(a)-2,snapB(b)-2,5,5,"#16131a");}for(let r=4,i=0;r<=R;r+=4,i++){const[a,b]=at(r);px(ctx,snapB(a)-1,snapB(b)-1,3,3,i%2?"#9aa1b0":"#eef1f7");}
  const[a,b]=at(R+5),tx=snapB(a),ty=snapB(b);px(ctx,tx-2,ty-6,5,13,"#16131a");px(ctx,tx-5,ty-4,11,5,"#16131a");px(ctx,tx-1,ty-5,3,11,"#f4f6fb");px(ctx,tx-4,ty-3,9,3,"#f4f6fb");ctx.globalAlpha=1;};
 if(!e._ti&&q>w&&q<h+.06)for(let i=2;i>0;i--){const z=twS((q-w)/(h-w))*(1-twS((q-h)/.06));ctx.save();ctx.globalAlpha=.13*(3-i)*z;body(x+lx-c*i*9,y+ly-s*i*6,lean*.85,sq);ctx.restore();}
 if(back)fx();body(x+lx,y+ly,lean,sq);if(!back)fx();}
