/* ===== 3D 레이싱 =====
   경기장과 차는 assets/race3d-v1.js가 그린다. 참가 횟수, 상금, 기록은 여기서 다룬다. 3D가 안 되는 기기에서는 위의 옛 경주가 돈다 */
let r3M=null,r3Bad=false,r3Busy=false;const R3_LAPS=[2,3];
const r3Ok=(()=>{let v=null;return()=>{if(r3Bad)return false;if(v===null)try{const c=document.createElement("canvas"),g=c.getContext("webgl2");v=!!g;const x=g&&g.getExtension("WEBGL_lose_context");if(x)x.loseContext();}catch(e){v=false;}return v;};})();
const r3Load=()=>r3M||(r3M=import(new URL("assets/race3d-v1.js",location.href).href).catch(e=>{r3M=null;throw e;}));
const r3Laps=i=>r3Ok()?R3_LAPS[i]:RACE_MAPS[i].laps;
const R3_FOES=[["한강철",5,"#c8202b"],["장천",2,"#1a1c24"],["한태석",1,"#e9e9ee"],["강유나",0,"#ff5fa2"],["박건우",4,"#1f6fe0"],["최하린",7,"#8a4be0"],["신입 레이서",6,"#ff8610"],["밤도깨비",3,"#2fb36a"],["번개",9,"#ffd914"]];
function r3Car(c,name,col){const m=c.leopard?2:carM(c),M=m!=null?SUPER_MODELS[m]:null,t=raceStat(c);
 return{name,kind:M?M.t:"s",color:col||(c.leopard?"#f1f2f4":c.paint||(M?M.color:sedanCol(c))),top:300*t[0]/606,acc:t[1],grip:t[2],car:M?M.name:raceName(c)};}
function race3Off(){if(race&&race.g3){try{race.g3.destroy();}catch(e){}race.g3=null;}$("wrap").classList.remove("r3on");}
function race3Go(src,fee){
 if(r3Busy)return;r3Busy=true;const mp=raceMap;$("uiCard").querySelectorAll("[data-rm],[data-rr],[data-rmap]").forEach(b=>{b.disabled=true;});
 try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();}catch(e){}
 const slow=setTimeout(()=>toast("🏁 경주장으로 가는 중…",2500),500);
 r3Load().then(M=>{clearTimeout(slow);r3Busy=false;if(race||mp!==raceMap||mode!=="play"||raceBlock()||player.money<fee)return;race3Start(M,src,fee);})
  .catch(()=>{clearTimeout(slow);r3Busy=false;closePanel();toast("경주장을 불러오지 못했다. 인터넷을 확인하고 다시 해 보자",3200);});}
function race3Start(M,src,fee){
 race3Off();clickHeld=false;clickGo=null;cancelAim();const mp=raceMap,used=new Set([carM(src)]);let G;
 const foes=R3_FOES.map(([n,m,c])=>{if(used.has(m))m=(m+5)%14;used.add(m);return r3Car(garageCar(m,0,0,0),n,c);});
 const R={src,fee,me:{},ai:[],all:[],t:0,done:false,mouse:false,d3:1,p:false,at:performance.now()};
 try{G=M.start({root:$("wrap"),pts:RACE_PTS[mp],map:mp,laps:R3_LAPS[mp],me:Object.assign(r3Car(src,"나"),{plate:"캐슬 7272"}),rivals:foes,audio:AC,sound:()=>soundOn,touch:isTouch(),low:isTouch(),
  hard:(mp?.965:.94)+Math.min(6,raceRec.m[mp].win)*.01,onEnd:r=>race3End(r),onQuit:raceQuit});}
 catch(e){const el=$("r3");if(el)el.remove();r3Bad=true;console.error(e);race=null;raceEnter(src,fee);return;}
 player.money-=fee;closePanel();R.g3=G;race=R;const td=raceDay();if(raceRec.day!==td){raceRec.day=td;raceRec.used=0;}if(raceRec.used<RACE_DAY)raceRec.used++;else if(raceRec.gift>0)raceRec.gift--;
 raceRec.m[mp].n++;$("toast").style.display="none";$("wrap").classList.add("racing","r3on");keys.w=keys.a=keys.s=keys.d=false;saveGame(false);}
function race3Tick(){ /* 화면이 그려질 때마다 한 번. 창이 떠 있으면 멈춘다 */
 const R=race,now=performance.now(),dt=Math.min(.05,(now-R.at)/1000);R.at=now;if(R.done){if($("uiPanel").style.display!=="flex")raceExit();return;}
 const p=$("uiPanel").style.display==="flex"||document.hidden;if(p!==R.p)R.g3.pause(R.p=p);
 if(p)return;for(let k=dt;k>1e-4;k-=.0167){R.g3.step(Math.min(k,.0167));if(race!==R||R.done)return;}R.g3.render(dt);R.g3.quality(dt);}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&race&&race.g3&&!race.p)race.g3.pause(race.p=true);});
function race3End(r){
 const R=race;if(!R||!R.d3||R.done)return;R.done=true;R.g3.pause(true);const mr=raceRec.m[raceMap],pz=r.retire?0:RACE_MAPS[raceMap].prize[r.rank-1]||0,rec=!r.retire&&(!mr.b3||r.time<mr.b3);
 if(rec)mr.b3=r.time;if(r.rank===1&&!r.retire)mr.win++;if(pz){player.money+=pz;sCoin();gainExp([80,50,35,20,20][r.rank-1]);}
 let lt=0;for(const c of r.list)if(c.time)lt=c.time=Math.max(c.time,lt+.07); /* 아직 달리는 차의 예상 시간은 등수 순서를 지킨다 */
 const rows=r.list.map((c,i)=>'<div class="rcRow'+(c.me?" on":"")+'"><b>'+(i+1)+'</b><span>'+c.name+' <small style="opacity:.7">'+c.car+'</small></span><i>'+(c.time?raceTime(c.time):"시간 초과")+'</i></div>').join("");
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🏁 '+(r.retire?"시간 안에 못 들어왔다":r.rank===1?"우승!":r.rank+"등으로 들어왔다")+'</h2>'+
  '<div class="raceMoney"><b>'+(pz?"상금 +"+wonKo(pz):"상금은 5등까지 준다")+'</b>'+(r.retire?"":'<span>'+raceTime(r.time)+(rec?" · 내 최고 기록!":"")+'</span>')+'<span>'+(raceLeft()?raceLeftTxt():"오늘 5번을 다 달렸다. 밤 12시에 다시 채워진다")+'</span></div>'+rows+
  '<button class="dBtn gold" id="rcAgain">🏁 한 번 더 '+(R.fee?"(빌리기 "+wonKo(R.fee)+")":"")+'</button><button class="dBtn" id="rcOut">도시로 돌아가기</button>');
 $("uiClose").onclick=$("rcOut").onclick=()=>{closePanel();raceExit();};
 const ag=$("rcAgain");ag.disabled=player.money<R.fee||raceLeft()<1;ag.onclick=()=>{if(player.money<R.fee||raceLeft()<1)return;ag.disabled=true;r3Load().then(M=>race3Start(M,R.src,R.fee));};
 saveGame(false);}
