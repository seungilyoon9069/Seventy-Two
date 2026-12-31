p='st/demon/index.html';t=open(p).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
# 매장 안 오류: 사장 업무 자리가 없는 방은 안내대 옆 빈자리로 잡는다
R('{const R=shopRoom();if(R)return{x:R.q.b[0]*SHOP_K,y:R.q.b[1]*SHOP_K};}','''{const R=shopRoom();if(R){const q=R.q;if(!q.b){ /* 자리를 따로 정하지 않은 전시관: 안내대 옆 빈 바닥 */
  let bs=-1;q.b=q.o;for(let i=0;i<16;i++)for(const m of[70,95]){const x=q.o[0]+Math.cos(i*Math.PI/8)*m,y=q.o[1]+Math.sin(i*Math.PI/8)*m,e={x:x*SHOP_K,y:y*SHOP_K};collideInterior(e,15);if(Math.hypot(e.x-x*SHOP_K,e.y-y*SHOP_K)>1)continue;
   const s=Math.min(...[q.door,...(q.go||[]),...(q.show||[])].map(g=>Math.hypot(g[0]-x,g[1]-y)));if(s>bs){bs=s;q.b=[x,y];}}}
  return{x:q.b[0]*SHOP_K,y:q.b[1]*SHOP_K};}}''')
# 영화관과 이름이 겹쳐 상영관에 못 들어가던 것
R('function goHall(n){\n if(!inInterior)return;const from','function goShowHall(n){\n if(!inInterior)return;const from')
R('()=>goHall(g[2])','()=>goShowHall(g[2])')
# 나가기
R('function clickGoDir(dt){','''/* ===== 나가기 버튼: 나가는 문까지 저절로 걸어가 밖으로 나간다 =====
   위층이면 엘리베이터로 1층까지, 안쪽 전시관이면 입구가 있는 방까지 차례로 간다 */
let outNav=null,outMark=null,outMarkT=-9;
function outPlan(){ /* 지금 자리에서 다음에 갈 곳: {x,y,r,fn,n} */
 if(inStation)return{x:150,y:300,r:60,n:"지상으로",fn:exitStation};
 const d=inInterior;if(!d||player.jailed||player.prison)return null;
 if(d.roof)return{x:ROOMS.roof.door.x,y:ROOMS.roof.door.y,r:70,n:"아래로",fn:()=>goRoof(false)};
 const R=roomMap(),D=interiorDoor(),f=d.floor||1;
 if(d.golden&&d.hall)return{x:D.x,y:D.y+18,r:62,n:"대기실",fn:()=>goHall(false)};
 if(f>1&&d.kind!=="zoo"&&(d.golden||d.kind!=="home")){const L=R&&R.lift?R.lift:d.golden?{x:238,y:495}:{x:896,y:392};return{x:L.x,y:L.y+(R?4:0),r:46,n:"1층으로",fn:()=>startElevator(1,"elev")};}
 if(R&&R.q&&R.q.go&&!R.q.out&&(d.ph||1)!==1){ /* 입구가 있는 전시관까지 가장 짧은 길 */
  const base=R.shop.replace(/\\d$/,""),q=[[d.ph,0]],seen=new Set([d.ph]);
  for(let i=0;i<q.length;i++){const[h,first]=q[i],S=SHOP_R[base+h];if(!S)continue;if(h===1||S.out){const g=R.q.go.find(g=>g[2]===first);return{x:g[0]*R.k,y:g[1]*R.k,r:46,n:"입구 쪽",fn:()=>goShowHall(first)};}
   for(const g of S.go||[])if(!seen.has(g[2])){seen.add(g[2]);q.push([g[2],first||g[2]]);}}}
 return{x:D.x,y:D.y,r:R?48:90,n:"나가기",fn:()=>{if(d.kind==="home"&&/ringing|waiting|forcing/.test(homeDoor.phase)){toast("🚔 <b>문 앞에 경찰이 있다.</b> 그래도 나가려면 <b>열고 나가기</b>를 눌러라",4200);return;}exitInterior();}};}
function outStop(msg){if(!outNav)return;outNav=null;clickGo=null;if(msg)toast(msg,2200);outBtn();}
function outStart(){
 if(outNav){outStop("🚪 나가기를 멈췄다");return;}
 if(!inInterior&&!inStation||player.dead||ride||elevatorRide)return;
 closePanel();if(zooRide())safOff();
 outNav={key:"",t:0,all:0};toast("🚶 <b>나가는 문</b>으로 간다. 움직이면 멈춘다",2600);outBtn();}
function outTick(dt){
 outBtn();if(!outNav)return;
 if(player.dead||ride||player.jailed||!inInterior&&!inStation){outStop();return;}
 if(elevatorRide)return;
 if(Math.hypot(joy.active?joy.x:0,joy.active?joy.y:0)>.35||["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].some(k=>keys[k])||clickHeld){outNav=null;outBtn();return;}
 const o=outPlan();if(!o){outStop();return;}
 const key=(inStation?"st":mapCode()+"/"+(inInterior.floor||1)+"/"+(inInterior.ph||1)+"/"+!!inInterior.hall),d=Math.hypot(o.x-player.x,o.y-player.y);
 const go=()=>{clickGo=null;o.fn();if(inInterior||inStation){if(o.n==="나가기")outStop();else if(outNav)outNav.key="";}else{outNav=null;outBtn();}};
 if(outNav.key!==key){outNav.key=key;outNav.t=0;if(d>=o.r){const path=clickPath(o.x,o.y);
   clickGo=path.length?{x:o.x,y:o.y,path,t:0,stuck:0,tries:0,px:player.x,py:player.y,room:inInterior,st:inStation,car:null,mark:timeNow}:null;outNav.lim=d/50+8;}}
 outNav.t+=dt;
 if(d<o.r||outNav.t>.3&&(!clickGo&&!player.pose||outNav.t>outNav.lim))go();} /* 길이 막혀도 갇히지 않는다 */
function outBtn(){const b=$("btnOut"),k=(mode==="play"&&(inInterior||inStation)&&!player.jailed&&!player.prison&&!elevatorRide?1:0)+(outNav?2:0);if(b._k===k)return;b._k=k;b.style.display=k&1?"block":"none";b.classList.toggle("on",!!outNav);b.textContent=outNav?"멈추기":"나가기";}
function outSign(){ /* 나가는 곳 표시: 그림으로 된 방에서만 */
 if(!inInterior||elevatorRide||!roomMap())return;if(timeNow-outMarkT>.3||timeNow<outMarkT){outMarkT=timeNow;outMark=outPlan();}
 const o=outMark;if(!o)return;const up=o.y<cam.y-9999?1:0,b=Math.round(Math.sin(timeNow*4)*3),y=o.y-34+b;
 ctx.font="bold 13px Galmuri11,sans-serif";ctx.textAlign="center";const tw=ctx.measureText("🚪 "+o.n).width;
 px(ctx,o.x-tw/2-8,y-20,tw+16,23,"rgba(15,60,34,.92)");px(ctx,o.x-tw/2-8,y-20,tw+16,2.5,"#6ee7a0");ctx.fillStyle="#fff";ctx.fillText("🚪 "+o.n,o.x,y-4);
 for(let i=0;i<5;i++)px(ctx,o.x-(5-i)*1.6,y+5+i*2.2,(5-i)*3.2,2.4,"#6ee7a0");}
function clickGoDir(dt){''')
R(' if(clickGo&&!clickHeld)drawables.push(',' if(inInterior)drawables.push({y:9e8,f:outSign});\n if(clickGo&&!clickHeld)drawables.push(')
R('(keys.shift||keys[" "]||btnHeld.dash)&&player.st>1','(keys.shift||keys[" "]||btnHeld.dash||outNav)&&player.st>1')
R(' checkObjective();mateBtn();',' checkObjective();mateBtn();outTick(dt);')
R('$("btnMate").onclick=','$("btnOut").onclick=e=>{e.stopPropagation();e.currentTarget.blur();outStart();};\n$("btnMate").onclick=')
R('<button id="btnMate" type="button"','<button id="btnOut" type="button" aria-label="건물 밖으로 나가기">나가기</button>\n<button id="btnMate" type="button"')
R('#wrap.racing :is(#btnMate,','#wrap.racing :is(#btnOut,#btnMate,')
R('/* 큰 지도 */\n','''/* 지도 옆 나가기 */
#btnOut{position:absolute;z-index:8;display:none;top:calc(6px + env(safe-area-inset-top,0px));right:calc(129px + env(safe-area-inset-right,0px));width:58px;height:32px;padding:0;border:1px solid #6ee7a0;background:#134a2b;color:#fff;font-size:13px;font-weight:bold;line-height:30px;box-shadow:0 0 0 2px #0d1a12;white-space:nowrap}
#btnOut.on{background:#5a2020;border-color:#ff9a9a}#btnOut:active{filter:brightness(1.4)}
@media(min-width:761px) and (min-height:521px){#btnOut{right:172px}}@media(pointer:coarse) and (max-height:520px){#btnOut{right:calc(251px + env(safe-area-inset-right,0px))}}
/* 큰 지도 */
''')
R(' const o=outMark;if(!o)return;const up=o.y<cam.y-9999?1:0,b=',' const o=outMark;if(!o)return;const b=')
t=t.replace('20261230-217','20261230-218')
R('id:"1230j",title:"새 가게와 집 모습",items:[','''id:"1230k",title:"나가기 버튼",items:[
 ["🚪 나가기 버튼이 생겼다","건물 안에서 지도 옆 <b>나가기</b>를 누르면 나가는 문까지 저절로 걸어가 밖으로 나간다. 나가는 곳에는 초록색 <b>나가기</b> 표시가 떠 있다. 차 매장에서 나갈 수 없던 문제와 영화관 상영관에 들어갈 수 없던 문제도 고쳤다."],''')
R('{date:"2026-12-30",title:"새 가게와 집 모습",items:[','{date:"2026-12-30",title:"새 가게와 집 모습",items:["건물 안에서 지도 옆 나가기를 누르면 문까지 저절로 걸어가 나간다. 나가는 곳에 표시도 생겼다","차 매장에서 나갈 수 없던 문제와 상영관에 들어갈 수 없던 문제를 고쳤다",')
open(p,'w').write(t)
v='st/demon/version.json';s=open(v).read().replace('-217','-218');open(v,'w').write(s)
