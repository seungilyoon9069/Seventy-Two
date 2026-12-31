/* ===== 용병에게 집 맡기기 =====
   m.g = 지키는 집. 구역 순찰에서 빠져 집 앞에 선다. 불이 나면 전화로 알리고 직접 끄며, 방화범과 신창완을 막는다 */
const hgdOn=m=>!!m.g&&ownedHomes.has(m.g)&&!(m.r>0)&&!m.f&&!m.j,homeGuards=id=>id?hgOf().team.filter(m=>m.g===id&&hgdOn(m)):[],hgdName=id=>(PROPERTIES.find(h=>h.id===id)||{name:"집"}).name,hgdHomes=()=>PROPERTIES.filter(h=>ownedHomes.has(h.id)),hgdNick=m=>tmName(m).split(" ").pop();
function crewGuard(m,id){const h=hgOf();if(!h.team.includes(m)||m.j||m.r>0)return;const e=tfMen("my").find(e=>e._mm===m);
 if(id&&ownedHomes.has(id)){m.g=id;m.f=0;if(e){e._foe=null;floater(e.x,e.y-112,"집은 제가 지키겠습니다!","#a7f3c9");if(dist(e,player)<900&&!e._ms)e._bye=0;}toast("🏠 <b>"+tmName(m)+"</b>이(가) <b>"+hgdName(id)+"</b>을(를) 지킨다<br>불이 나거나 도둑이 오면 바로 알려 준다",3400);}
 else{m.g=0;if(e){e._tz=m.z;e.homeX=e.x;e.homeY=e.y;e.wt=0;}toast("🧭 <b>"+tmName(m)+"</b>이(가) 집 지키기를 끝냈다",2400);}
 tfMenT=0;saveGame(true);}
let hgdT=0;
function hgdTick(dt){if((hgdT-=dt)>0)return;hgdT=.6;const h=hgOf();for(const m of h.team)if(m.g&&!ownedHomes.has(m.g))m.g=0;
 if(inInterior||inStation||player.dead||sera.s===2)return;for(const b of fireB())if(b.fire>0)fireHelpTick(b);const out=tfMen("my");
 for(const H of hgdHomes()){const L=homeGuards(H.id);if(!L.length)continue;const D=Math.hypot(H.x-player.x,H.y-player.y);
  L.slice(0,3).forEach((m,i)=>{let e=out.find(e=>e._mm===m);const X=H.x+[-78,78,0][i],Y=H.y+[74,74,104][i];
   if(e&&e._ms)return;
   if(!e){if(D>1350||TM[m.k].nm&&citizens.some(c=>c.npcId===m.k&&!c.dead&&inView(c.x,c.y,60)))return;e=crewMake(m,X,Y);e._tz=m.z;e.wx=X;e.wy=Y;e.face=Math.PI/2;collide(e,14);enemies.push(e);}
   else if(Math.hypot(e.x-H.x,e.y-H.y)>620&&!e._foe&&!inView(e.x,e.y,60)&&!inView(X,Y,60)){e.x=X;e.y=Y;e.vx=e.vy=0;collide(e,14);}
   e.homeX=H.x;e.homeY=H.y+90;e._hgd=H.id;if(e._foe)return;
   const b=homeFire(H.id);if(b){const P=fireSpot(b);e.wx=P.x+(i===1?80:i?0:-80);e.wy=P.y+78;e.wt=2;if(Math.hypot(P.x-e.x,P.y-e.y)<190)fhPour(e,P);}
   else if((e.wt||0)<1||Math.hypot(e.wx-H.x,e.wy-H.y-90)>240){e.wt=rand(5,10);e.wx=X+rand(-46,46);e.wy=Y+rand(-12,26);}});}}
/* 불이 났을 때: 집을 지키는 용병, 그 구역을 순찰하는 용병, 가까이 있는 용병과 부하가 직접 끈다 (70% 전까지) */
const FH_R=650,fhPour=(e,P)=>{e.face=Math.atan2(P.y-30-e.y,P.x-e.x);if(inView(e.x,e.y,60))for(let k=0;k<14;k++)particles.push({x:e.x+Math.cos(e.face)*18,y:e.y-34,vx:Math.cos(e.face)*rand(140,230)+rand(-18,18),vy:Math.sin(e.face)*rand(110,190)-rand(40,100),t:-k*.04,life:rand(.35,.6),col:pick(["#7dd3fc","#bfe0ff","#ffffff"]),size:rand(4,7)});};
const fhZone=b=>turfAt(b.x+b.w/2,b.y+b.h+30);
const fhMen=()=>tfMen("my").filter(e=>e._mm&&!e.dead&&!e._ms&&!e._bye&&!e._foe&&!hgdOn(e._mm)),fhThr=()=>thralls.length?enemies.concat(citizens,police).filter(e=>!e.dead&&!e._foe&&isThrall(e)):[];
/* 둘레를 살핀다: 보이는 용병은 불로 달려가고, 화면 밖 순찰조는 잠시 뒤 발견한다 */
function fireHelpTick(b){if(b._luc>0)return;const P=fireSpot(b),H=[];
 for(const e of fhMen().concat(fhThr())){const D=Math.hypot(e.x-P.x,e.y-P.y),mv=e._mm&&!e._mm.f;if(D>(mv?FH_R:260)||H.length>2)continue;H.push(e);
  if(mv){const i=H.length-1;e.wx=P.x+[-46,46,0][i];e.wy=P.y+[92,92,112][i];e.wt=2.5;}
  if(D<190&&fireLv(b)<3)fhPour(e,P);}
 const near=H.filter(e=>Math.hypot(e.x-P.x,e.y-P.y)<260),z=fhZone(b),off=z>=0?crewOk(z).filter(m=>!H.some(e=>e._mm===m)):[];
 if(!b._gPt&&off.length&&(b._gSee=(b._gSee===undefined?rand(8,22):b._gSee)-.6)<=0)b._gPt=1;
 const pt=b._gPt?off.slice(0,2):[];b._hN=Math.min(3,near.length+pt.length);
 const f=(near.find(e=>e._mm)||{})._mm||pt[0]||null;if(b._hN&&!b._hT){b._hT=1;if(f&&!homeGuards(b.home).length)hgdCall(f,(f.f?"":f.z>=0?GANG_ZONES[f.z][0]+" 순찰 중에 ":"")+"<b>"+b.name+"</b>에 불이 난 걸 봤습니다! 제가 끄겠습니다!");else if(!f&&near[0])floater(near[0].x,near[0].y-104,"제가 끄겠습니다!","#a7f3c9");}
 b._hM=f;}
function hgdFire(b,dt){const id=b.home||(vlIs(b.name)?"villa":""),L=homeGuards(id),n=L.length+(b._hN||0);if(!n)return;
 if(L.length&&!b._gTold){b._gTold=1;hgdCall(L[0],"<b>"+hgdName(id)+"</b>에 불이 났습니다! 제가 끄고 있을 테니 빨리 와 주세요!");}
 const m=L[0]||b._hM;
 if(fireLv(b)>2){if(b._gTold<2||!L.length&&!b._gBig){b._gTold=2;b._gBig=1;if(m)hgdCall(m,"불이 너무 커졌습니다! 저희로는 못 끕니다. 소방차가 와야 합니다!");}return;}
 if(!(b._luc>0)){b.fire=Math.max(0,b.fire-dt*Math.min(1.1,.45*n));if(b.fire<=0){onFireOut(b,m?"용병 "+hgdNick(m):"내 부하");if(m){hgdCall(m,b.home&&ownedHomes.has(b.home)?"불을 껐습니다. 이제 들어오셔도 됩니다.":"불을 껐습니다. 다친 사람은 없습니다.");crewExp(m,25);}L.slice(1).forEach(m=>crewExp(m,25));}}}
function hgdCall(m,t){toast("📞 <b>"+tmName(m)+"</b><br>“"+t+"”",6500);beep(880,.12,"triangle",.05);setTimeout(()=>beep(1046,.14,"triangle",.05),150);}
/* 막을 확률: 한 명 60%, 두 명 78%, 세 명부터 90% */
function hgdStop(id,e){const L=homeGuards(id),n=L.length;if(!n||Math.random()>[0,.6,.78,.9][Math.min(3,n)])return null;crewExp(L[0],30);tfMen("my").forEach(o=>{if(o._hgd===id&&!o.dead&&dist(o,e)<700)o._foe=e;});return L[0];}
/* ===== 불구경: 시민들이 "불이야!" 하고 떨어져서 모여 수군거린다. 한 번에 여덟 명까지 ===== */
const FC_CRY=["불이야!!","불이야! 불!","불났다! 다들 피하세요!","119! 119 불러요!"],FC_SAY=[["어머, 저 연기 좀 봐","저기 불난 거 맞지?","누가 물 좀 부어요!","119에 신고했어요","웅성웅성…","안에 사람 없겠죠?"],["불이 점점 커지는데?","어떡해, 번지겠어","웅성웅성…","누가 불을 질렀대…","아까 수상한 사람이 있었어","가까이 가지 마세요!"],["세상에, 다 타겠네","소방차는 언제 와?","옆 건물로 번지면 큰일이야","웅성웅성…","무서워… 더 물러나자","이거 뉴스에 나오겠다"],["건물이 무너질 것 같아!","다들 더 물러나세요!","이제 소방차밖에 답이 없어","웅성웅성…","하늘까지 빨개졌어…"]];
const fcFree=c=>!c.dead&&!c.npcId&&!(c.panic>0)&&!c._sly&&!c._slyP&&!c._run&&!c.press&&!c._ffB&&!c._cuf&&!c._brw&&!c.fightWith&&!c.enc&&!c.fix&&!(c._hey>0)&&!(c.act&&c.act.type==="fire")&&!(c._fcT>timeNow)&&!isThrall(c);
function fireCrowd(b,dt){if((b._cw=(b._cw||0)-dt)>0)return;b._cw=1;const P=fireSpot(b);if(Math.hypot(P.x-player.x,P.y-player.y)>1300)return;
 let n=citizens.filter(c=>!c.dead&&c.act&&c.act.type==="fire"&&c.act.b===b).length;if(n>=8)return;
 const L=citizens.filter(c=>fcFree(c)&&Math.hypot(c.x-P.x,c.y-P.y)<620).sort((p,q)=>Math.hypot(p.x-P.x,p.y-P.y)-Math.hypot(q.x-P.x,q.y-P.y)).slice(0,b._cry?1:3);
 for(const c of L){if(n>=8)break;const cx=b.x+b.w/2,y0=b.y+b.h+18;let tx=c.x,ty=c.y;for(let i=0;i<12;i++){const x=clamp(cx+rand(-1,1)*(b.w/2+130),110,W-110),y=clamp(y0+rand(165,270),150,H-150);tx=x;ty=y;if(!onRoad(x,y,10)&&!citizens.some(o=>o!==c&&o.act&&o.act.type==="fire"&&Math.hypot(o.act.x-x,o.act.y-y)<52))break;}
  if(c.chatWith){c.chatWith.act=null;c.chatWith.chatWith=null;}c.chatWith=null;c.path=null;c.act={type:"fire",phase:"go",t:rand(22,40),b,x:tx,y:ty,s:rand(1,4),st:0};n++;if(!b._cry||Math.random()<.35)floater(c.x,c.y-96,pick(FC_CRY),"#ffb347");b._cry=1;}}
function fireWatch(c,a,dt){const b=a.b;
 if(!(b.fire>0)){c.act=null;c.needPath=true;c.actCool=rand(8,18);c._fcT=timeNow+20;if(Math.random()<.6)floater(c.x,c.y-92,pick(["꺼졌다! 다행이다…","휴, 큰일 날 뻔했네","고생하셨어요!"]),"#a7f3c9");return;}
 const D=Math.hypot(a.x-c.x,a.y-c.y);
 if(a.phase==="go"){a.st+=dt;if(D<24||a.st>9){a.phase="do";}else{steer(c,a.x,a.y,82,dt);return;}}
 c.vx*=.8;c.vy*=.8;c.face=angLerp(c.face,Math.atan2(b.y+b.h-20-c.y,b.x+b.w/2-c.x),dt*5);
 if((a.s-=dt)<=0){a.s=rand(4.5,9);const o=citizens.find(o=>o!==c&&!o.dead&&o.act&&o.act.type==="fire"&&dist(o,c)<130);if(o&&Math.random()<.4)c.face=Math.atan2(o.y-c.y,o.x-c.x);c.nodT=.6;floater(c.x,c.y-92,Math.random()<.18?pick(FC_CRY):pick(FC_SAY[fireLv(b)]),"#fff");}
 if(a.t<1)c._fcT=timeNow+45;}
