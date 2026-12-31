/* ===== 전과 =====
   story.rec 0~3: 징역을 살 때마다 하나 는다. 다음 형이 길어진다. 바깥에서 REC_DAY초 동안 안 잡히면 하나 준다 */
const REC_X=[1,1.5,2,3],REC_DAY=1440,recN=()=>clamp(story.rec|0,0,3),recTx=n=>n>=3?"전과 3범 이상":"전과 "+n+"범";
function recAdd(){story.rec=Math.min(3,recN()+1);story.rt=0;}
function recTick(dt){if(!recN()||player.jailed||player.dead||wanted>0)return;story.rt=(+story.rt||0)+dt;if(story.rt>=REC_DAY){story.rt=0;story.rec=recN()-1;toast("📋 조용히 지낸 덕에 전과가 하나 지워졌다"+(recN()?" · "+recTx(recN()):""),3600);}}
/* ===== 교도소에서 할 일 =====
   E로 시작하고, 머리 위 막대의 바늘이 초록에 올 때 E를 누른다. 창을 띄우지 않는다.
   prisonKit.wk 일해서 줄인 초(형의 절반까지) · pl 반성문을 냈다 · vi 면회를 했다 */
const PW_AT={
 cook:{x:219,y:1172,n:"🍳 주방 일 돕기",say:"🔪",ok:"밥 짓기를 마쳤다"},
 wash:{x:722,y:280,n:"🧺 빨래하기",say:"🫧",ok:"빨래를 다 널었다"},
 pack:{x:470,y:1150,n:"📦 채소 상자 나르기",say:"📦",ok:"상자를 다 옮겼다"},
 wood:{x:1548,y:1165,n:"🪑 의자 만들기",say:"🔨",ok:"의자를 하나 만들었다"},
 plea:{x:1240,y:1195,n:"✍️ 소장에게 반성문 쓰기",say:"✍️",once:"pl",ok:"소장이 반성문을 끝까지 읽었다"},
 ball:{x:318,y:578,n:"🏀 농구 하기",ball:1},
 meet:{x:896,y:1165,n:"☎️ 변호사 면회 부르기",once:"vi"},
 heal:{x:1035,y:235,n:"💊 치료받기"}};
const PW_CUT=25,PW_CD=40,PW_HOOP=[424,556];
let PW=null,pwCd={},pwEx=0;
const pwBusy=()=>!!PW||timeNow<pwEx&&timeNow>pwEx-60;
const pwZone=w=>({a:rand(.12,.88-w),w}),pwPos=()=>{const u=(PW.t*PW.v)%2;return u<1?u:2-u;};
function pwCut(n,cap){ /* 형을 줄인다. 일로는 형의 절반까지만 */
 if(cap){n=Math.min(n,Math.max(0,Math.floor(sentenceTotal*.5)-(prisonKit.wk|0)));prisonKit.wk=(prisonKit.wk|0)+n;}
 n=Math.min(n,Math.max(0,Math.floor(sentenceT-1)));sentenceT-=n;return n;}
function pwStart(k){const D=PW_AT[k];player.vx=player.vy=0;clickGo=null;PW={k,D,t:0,v:D.ball?.95:.8,hit:0,miss:0,shot:0,z:pwZone(D.ball?.2:.24),x:player.x,y:player.y,by:null};player.face=D.ball?0:-Math.PI/2;beep(520,.08,"triangle",.04);}
function pwTap(){const P=PW;if(!P||P.by||P.t<.25)return;const u=pwPos(),ok=u>=P.z.a-.015&&u<=P.z.a+P.z.w+.015;
 if(P.D.ball){P.by={t:0,ok};P.shot++;if(ok)P.hit++;beep(330,.06,"square",.03);return;}
 if(ok){P.hit++;floater(player.x,player.y-96,P.D.say,"#fff");beep(660+P.hit*90,.09,"triangle",.05);}else{P.miss++;floater(player.x,player.y-96,"앗!","#ff9a9a");beep(190,.12,"square",.04);}
 if(P.hit>=3)return pwDone();P.v+=.08;P.t=0;P.z=pwZone(Math.max(.15,.24-P.hit*.035));}
function pwDone(){const P=PW,D=P.D;PW=null;pwCd[P.k]=timeNow+PW_CD;pwEx=timeNow+30;
 if(D.ball){const e=Math.round((2+player.level*1.5)*P.hit),w=P.hit>=3,c=w?pwCut(15,1):0;if(P.hit)gainExp(e);
  toast("🏀 <b>5번 던져 "+P.hit+"골!</b> "+(w?"이겼다":"아깝다")+(P.hit?" · 경험치 +"+e:"")+(c?" · 형량 -"+c+"초":""),3600);beep(w?990:300,.16,"triangle",.05);}
 else if(P.k==="plea"){prisonKit.pl=1;const c=pwCut(Math.round(sentenceTotal*(P.miss?.07:.1)));toast("✍️ <b>"+D.ok+"</b> · 형량 -"+koT(c),3800);beep(880,.14,"triangle",.05);}
 else{const c=pwCut(Math.max(12,PW_CUT-P.miss*4),1),m=c?50000:20000;player.money+=m;toast("<b>"+D.ok+"</b> · "+(c?"형량 -"+c+"초 · ":"더는 형을 줄일 수 없다 · ")+"품삯 "+m.toLocaleString()+"원",3200);sCoin();}
 updateHUD();saveGame(false);}
function pwMeet(){const L=Object.keys(LAWT).filter(id=>mnCan(lwKey(id))&&mnI(lwKey(id)).up);
 if(!L.length){toast("☎️ 부를 변호사가 없다. 밖에서 변호사 <b>번호</b>를 받아 두면 면회를 와 준다",3800);return;}
 const id=pick(L),K=lwKey(id);prisonKit.vi=1;const c=pwCut(Math.round(sentenceTotal*.15));mnLike(K,.2,6);pwEx=timeNow+30;
 toast("☎️ <b>"+LAWT[id].n+"</b> 변호사가 면회를 왔다 · 형량 -"+koT(c)+"<br>“"+escHtml(mnSay(K,"tip"))+"”",5600);beep(740,.1,"triangle",.05);updateHUD();saveGame(false);}
function pwAct(){ /* 가까운 일거리 */
 if(PW)return{label:"E 지금!",x:player.x,y:player.y,fn:pwTap};if(prisonAlarm>0)return null;
 for(const k in PW_AT){const D=PW_AT[k],x=prX(D.x),y=prY(D.y);if(Math.hypot(x-player.x,y-player.y)>(D.ball?120:88))continue;
  if(D.once&&prisonKit[D.once])return null;const cd=Math.ceil((pwCd[k]||0)-timeNow);
  if(cd>0&&cd<=90)return{label:D.n+" — "+cd+"초 뒤",x,y:y-20,fn:()=>{}};
  return{label:"E "+D.n+(k==="plea"?" (한 번만, 형량 -10%)":k==="meet"?" (한 번만, 형량 -15%)":k==="heal"?"":D.ball?" (경험치)":" (형량 -"+PW_CUT+"초)"),x,y:y-20,fn:()=>{
   if(k==="meet")return pwMeet();
   if(k==="heal"){if(player.hp>=player.maxhp){toast("💊 다친 곳이 없다",2000);return;}pwCd[k]=timeNow+60;player.hp=player.maxhp;floater(player.x,player.y-92,"💊 다 나았다","#4ade80");updateHUD();return;}
   pwStart(k);}};}
 return null;}
function pwTick(dt){const P=PW;if(!P)return;
 if(!player.jailed||!player.prison||prisonAlarm>0||player.dead||player.prisonSleep||Math.hypot(player.x-P.x,player.y-P.y)>34){PW=null;return;}
 pwEx=timeNow+30;P.t+=dt;if(!P.by)return;P.by.t+=dt/.75;
 if(P.by.t>=1&&!P.by.s){P.by.s=1;const x=prX(PW_HOOP[0]),y=prY(PW_HOOP[1]);floater(x,y-50,P.by.ok?"🏀 골!":"빗나갔다",P.by.ok?"#ffd60a":"#cfd6de");beep(P.by.ok?880:200,.1,P.by.ok?"triangle":"square",.05);}
 if(P.by.t>=1.45){P.by=null;if(P.shot>=5)return pwDone();P.t=0;P.v=.95+P.shot*.07;P.z=pwZone(.2-P.shot*.012);}}
function pwDraw(){const P=PW;if(!P||!player.prison)return;const x=player.x,y=player.y-112,w=84;ctx.save();
 if(P.D.ball){const hx=prX(PW_HOOP[0]),hy=prY(PW_HOOP[1]);let bx=x+13,by=player.y-44+Math.abs(Math.sin(timeNow*6))*22,b=P.by;
  if(b){const u=Math.min(1,b.t),m=b.ok?0:26;bx=x+(hx+m-x)*u;by=player.y-62+(hy-player.y+62-m*.3)*u-Math.sin(u*Math.PI)*110;if(b.t>1)by+=(b.t-1)*120;}
  ctx.fillStyle="#1c120a";ctx.beginPath();ctx.arc(bx,by,9,0,7);ctx.fill();ctx.fillStyle="#e07a2c";ctx.beginPath();ctx.arc(bx,by,7.4,0,7);ctx.fill();ctx.strokeStyle="#7a3a12";ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(bx-7,by);ctx.lineTo(bx+7,by);ctx.moveTo(bx,by-7);ctx.lineTo(bx,by+7);ctx.stroke();}
 if(!P.by){ctx.fillStyle="rgba(12,12,18,.72)";ctx.fillRect(x-w/2-3,y-3,w+6,13);ctx.fillStyle="#4a4f5c";ctx.fillRect(x-w/2,y,w,7);ctx.fillStyle="#4ade80";ctx.fillRect(x-w/2+P.z.a*w,y,P.z.w*w,7);ctx.fillStyle="#fff";ctx.fillRect(x-w/2+pwPos()*w-1.5,y-3,3,13);}
 const n=P.D.ball?5:3;for(let i=0;i<n;i++){ctx.fillStyle=i<P.hit?"#ffd60a":P.D.ball&&i<P.shot?"#7a4040":"rgba(20,20,28,.7)";ctx.beginPath();ctx.arc(x+(i-(n-1)/2)*11,y-11,3.6,0,7);ctx.fill();}
 ctx.restore();}
