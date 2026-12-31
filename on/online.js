/* 온라인: 계정, 온라인 저장, 친구, 선물, 채팅, 같은 서울에서 서로 보기. 싱글 게임과 저장이 완전히 다르다 */
"use strict";
const ON=(()=>{
const EMU=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&!window.FB_REAL,CFG=EMU?{apiKey:"demo",projectId:"demo-castle",databaseURL:"http://127.0.0.1:9000?ns=demo-castle-default-rtdb"}:window.FB_CONFIG;
const CELL=1500,SEND=333,CLOUD=180000,MAIL="@id.castle-online.app",G={money:"💰",merc:"⚔",relic:"🏺"};
let fb=null,uid="",ready=false,dead=false,linked=false,sid="",cell="",subs={},last="",lastAt=0,cloudAt=0,cloudBusy=null,say="",sayT=0,chatT=0;
let allies={},areq={},zones=null,held={},zBusy={},raid=null,safeT=0,hitN=0,swing=0,hitSeen=null,alSeen=null,zSent={},zT=0;
let cutBy={};
let friends={},freq={},gifts={},chat=[],pub={},on={},fOff={},tab="f",fresh=false,seenChat=0,busy=false,pubSent="";
const R=new Map(),cut=(s,n)=>String(s??"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,n),nick=p=>escHtml(cut(p&&p.n,12)||"누군가"),me=()=>cut(displayName(),12)||"계약자";
const el=(t,h)=>{const e=document.createElement("div");e.innerHTML=h;return e.firstElementChild;};
const setKey=u=>{SAVE_KEY="castle-online-"+u;SAVE_BACKUP_KEY=SAVE_KEY+"-backup";};
/* 로그인 전에는 저장을 읽지도 쓰지도 않는다. 옆 게임 저장도 끌어오지 않는다 */
const save0=saveGame,apply0=applySave;
saveGame=s=>ready&&!dead?save0(s):false;
loadSaveData=()=>{if(!ready)return null;try{return parseSaveRaw(localStorage.getItem(SAVE_KEY))||parseSaveRaw(localStorage.getItem(SAVE_BACKUP_KEY));}catch(e){return null;}};
applySave=d=>{const q=d&&d.on||{};ONS.o=Array.isArray(q.o)?q.o.filter(x=>x&&x.id&&x.to&&G[x.k]).slice(0,20):[];ONS.c=Array.isArray(q.c)?q.c.map(String).slice(-200):[];return apply0(d);};
/* ---------- 첫 화면 ---------- */
const IN='style="display:block;box-sizing:border-box;width:100%;min-height:48px;margin:7px 0;padding:9px 12px;font-size:16px;background:#100a09;color:#f3e6c8;border:2px solid #6b4a2f"';
function titleUi(){
 const T=$("titleScr"),box=el("div",'<div id="onBox" style="width:min(380px,92vw);margin:4px auto 12px;padding:12px;background:#1a130f;border:3px solid #6b4a2f;text-align:center;color:#e0d3b8"></div>');
 $("saveBox").before(box);T.classList.add("onl");$("onHide").textContent="#titleScr.onl>:not(.titleKicker):not(h1):not(#onBox){display:none!important}#btnMoveTitle,#btnMove{display:none!important}#titleScr.onSaved #startBtn,#titleScr.onSaved #confirmNew{display:none!important}";
}
function form(msg){const b=$("onBox");if(!b)return;
 b.innerHTML='<b style="font-size:17px;color:#ffe08a">🌐 온라인</b><div id="onMsg" role="status" style="font-size:13px;margin:6px 0;min-height:1.4em;color:#ffb4a0">'+(msg||"")+'</div>'+(CFG?'<input id="onId" aria-label="아이디" placeholder="아이디 (영어 소문자와 숫자 4~12자)" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="12" '+IN+'><input id="onPw" aria-label="비밀번호" type="password" placeholder="비밀번호 (6자 이상)" autocomplete="current-password" maxlength="40" '+IN+'><button class="dBtn gold" id="onIn" style="text-align:center">로그인</button><button class="dBtn" id="onUp" style="text-align:center">처음이에요 · 계정 만들기</button>':"")+'<a href="../castle/" style="display:none">싱글</a>';
 if(!CFG)return;$("onIn").onclick=()=>enter(false);$("onUp").onclick=()=>enter(true);$("onPw").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)enter(false);};}
const ERR={"auth/email-already-in-use":"이미 있는 아이디다","auth/invalid-credential":"아이디나 비밀번호가 다르다","auth/wrong-password":"아이디나 비밀번호가 다르다","auth/user-not-found":"아이디나 비밀번호가 다르다","auth/too-many-requests":"너무 많이 틀렸다. 조금 뒤에 다시 해 줘","auth/network-request-failed":"인터넷 연결을 확인해 줘"};
async function enter(up){if(busy)return;const id=$("onId").value.trim().toLowerCase(),pw=$("onPw").value,m=t=>{const q=$("onMsg");if(q)q.textContent=t;};
 if(!/^[a-z0-9]{4,12}$/.test(id))return m("아이디는 영어 소문자와 숫자로 4~12자");if(pw.length<6)return m("비밀번호는 6자 이상");
 busy=true;m("접속하는 중…");
 try{const c=up?await fb.join(id+MAIL,pw):await fb.login(id+MAIL,pw);await open(c.user);}catch(e){console.warn("온라인",e&&e.code||e);ready=false;m(ERR[e&&e.code]||e&&e.ko||"접속하지 못했다. 다시 눌러 줘");}
 busy=false;}
const wait=(p,ms,ko)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n({ko}),ms))]);
async function open(user){
 uid=user.uid;const id=user.email.split("@")[0],full="지금 사람이 꽉 찼거나 인터넷이 느리다. 조금 뒤에 다시 해 줘";
 if(!await wait(fb.get("ids/"+id),12000,full))await fb.set("ids/"+id,uid);
 sid=Math.random().toString(36).slice(2)+Date.now().toString(36);setKey(uid);
 const c=await wait(fb.get("saves/"+uid),20000,full);await fb.set("sess/"+uid,sid);
 let mine=null;try{mine=parseSaveRaw(localStorage.getItem(SAVE_KEY));}catch(e){}
 if(c&&c.d&&!(mine&&(mine.savedAt||0)>=(c.t||0))){const q=await moveRead(c.d);if(!q.d)throw{ko:"온라인 저장을 읽지 못했다. 다시 눌러 줘"}; /* 못 읽은 채 새로 시작해 덮어쓰지 않는다 */
  localStorage.removeItem(SAVE_BACKUP_KEY);localStorage.setItem(SAVE_KEY,JSON.stringify(q.d));}
 ready=true;ON.id=id;const has=refreshSaveBox();$("titleScr").classList.remove("onl");$("titleScr").classList.toggle("onSaved",!!has);
 $("onBox").innerHTML='🌐 <b style="color:#ffe08a">'+escHtml(id)+'</b> 접속됨 <button id="onOut" type="button" style="margin-left:8px;min-height:36px;padding:4px 10px;background:#2a2119;color:#fff;border:2px solid #6b4a2f">로그아웃</button>';
 $("onOut").onclick=async()=>{ready=false;await fb.out();location.reload();};
 fb.on("sess/"+uid,v=>{if(v&&v!==sid&&!dead)kicked();});
 fb.on(".info/connected",v=>{linked=!!v;if(v&&!dead){cell="";last="";fb.bye("on/"+uid).remove();fb.set("on/"+uid,true).catch(()=>{});}});
 const people=()=>{const P={...friends,...allies};for(const f in P)if(!fOff[f]){const a=fb.on("pub/"+f,q=>{pub[f]=q;redraw();}),b=fb.on("on/"+f,q=>{const was=on[f];on[f]=!!q;if(q&&was===false&&mode==="play")toast("🟢 <b>"+nick(pub[f])+"</b>이(가) 접속했다",2200);redraw();});fOff[f]=()=>{a();b();};}
  for(const f in fOff)if(!P[f]){fOff[f]();delete fOff[f];}redraw();};
 fb.on("friends/"+uid,v=>{friends=v||{};people();});
 let al0=false;fb.on("allies/"+uid,v=>{const old=allies;allies=v||{};if(al0){for(const f in old)if(!allies[f]&&!cutBy[f])ping("💔 <b>"+nick(pub[f])+"</b>와(과) 동맹이 끝났다");for(const f in allies)if(!old[f]&&!cutBy[f]){const q=R.get(f);if(q)q.foe=0;fb.get("pub/"+f).then(p=>{pub[f]=p;ping("🤝 <b>"+nick(p)+"</b>와(과) 동맹이 됐다");}).catch(()=>{});}}al0=true;cutBy={};if(raid&&zones&&zones["z"+raid.z]&&allies[zones["z"+raid.z].u])raidEnd();people();});
 fb.on("areq/"+uid,async v=>{const n=Object.keys(v||{}).filter(k=>!areq[k]);areq=v||{};for(const k of n)if(!pub[k])pub[k]=await fb.get("pub/"+k).catch(()=>null);if(n.length)ping("🤝 <b>"+nick(pub[n[0]])+"</b>이(가) 동맹을 신청했다");redraw();});
 fb.on("zones",v=>{if(v||zones===null)zones=v||{};});fb.on("own",v=>{own=v||{};});fb.on("shield",v=>{shs=v||{};});
 fb.on("hits/"+uid,v=>{v=v||{};const f=!hitSeen;hitSeen=hitSeen||{};for(const u in v){const t=v[u].t;if(hitSeen[u]===t)continue;hitSeen[u]=t;if(!f)struck(u,v[u]);}});
 fb.on("cops/"+uid,v=>{v=v||{};const f=!cSeen.on;cSeen.on=1;for(const u in v){const t=v[u].t;if(cSeen[u]===t)continue;cSeen[u]=t;if(!f)copMsg(u,v[u]);}});
 fb.on("alert/"+uid,v=>{v=v||{};const f=!alSeen;alSeen=alSeen||{};for(const u in v){const q=v[u];if(alSeen[u]===q.t)continue;alSeen[u]=q.t;if(f)continue;fb.get("pub/"+u).then(p=>{if(mode!=="play")return;if(q.k===2)toast("🏆 <b>"+nick(p)+"</b>을(를) 쓰러뜨렸다!",2600);else if(GANG_ZONES[q.z]){toast("⚔ <b>"+nick(p)+"</b>이(가) 내 <b>"+GANG_ZONES[q.z][0]+"</b> 구역을 공격하고 있다!<br>가서 막자",4200);beep(110,.3,"sawtooth",.05);}}).catch(()=>{});}});
 fb.on("freq/"+uid,async v=>{const n=Object.keys(v||{}).filter(k=>!freq[k]);freq=v||{};for(const k of n)if(!pub[k])pub[k]=await fb.get("pub/"+k).catch(()=>null);if(n.length)ping("👋 <b>"+nick(pub[n[0]])+"</b>이(가) 친구가 되고 싶어 한다");redraw();});
 fb.on("gifts/"+uid,async v=>{const n=Object.keys(v||{}).filter(k=>!gifts[k]&&!ONS.c.includes(k));gifts=v||{};for(const k of n){const u=gifts[k]&&gifts[k].u;if(u&&!pub[u])pub[u]=await fb.get("pub/"+u).catch(()=>null);}if(n.length)ping("🎁 <b>"+nick(pub[(gifts[n[0]]||{}).u])+"</b>이(가) 선물을 보냈다");redraw();});
 fb.on("chat",v=>{chat=Object.entries(v||{}).map(([k,q])=>({k,...q})).sort((a,b)=>a.t-b.t);const o=Date.now()-864e5-6e4;chat.filter(q=>q.t<o).slice(0,5).forEach(q=>fb.del("chat/"+q.k).catch(()=>{}));if(tab==="c")redraw();},40);}
function kicked(){dead=true;window._noSave=true;leave();fb.off();document.body.append(el("div",'<div id="onDead" style="position:fixed;inset:0;z-index:99999;background:rgba(8,5,4,.92);color:#f3e6c8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;text-align:center;font-size:17px;word-break:keep-all"><div>다른 곳에서 같은 아이디로 접속했다.<br>여기는 멈췄다.</div><button class="dBtn gold" style="width:auto;padding:12px 24px;text-align:center" onclick="location.reload()">여기서 다시 접속</button></div>'));}
/* ---------- 온라인 저장 ---------- */
function cloud(){if(!ready||dead||mode!=="play"||!linked)return Promise.resolve(false);if(cloudBusy)return cloudBusy.then(()=>cloud());
 return cloudBusy=(async()=>{try{if(!saveGame(false))return false;const c=await moveCode();if(!c||dead)return false;await fb.set("saves/"+uid,{s:sid,t:c.d.savedAt||Date.now(),d:c.code});cloudAt=Date.now();return true;}catch(e){console.warn("온라인 저장",e);return false;}finally{cloudBusy=null;}})();}
/* ---------- 서로 보기 ---------- */
function where(){if(inStation||player.jailed||player.prison||player.dead||ride)return"";
 if(inInterior){if(inInterior.homeId||/home|hall|pent/.test(inInterior.kind)||inInterior.hall)return""; /* 남의 집 안은 보이지 않는다 */
  let h=7;for(const c of inInterior.kind+"|"+inInterior.name+"|"+(inInterior.floor||1))h=(h*31+c.charCodeAt(0))>>>0;return"i"+h.toString(36);}
 return Math.floor(player.x/CELL)+"_"+Math.floor(player.y/CELL);}
function leave(){if(cell&&fb){fb.bye("pos/"+cell+"/"+uid).cancel();fb.del("pos/"+cell+"/"+uid).catch(()=>{});}cell="";for(const k in subs){subs[k]();delete subs[k];}R.clear();}
function move(c){
 if(/_/.test(cell)&&!/_/.test(c)&&R.size)police=police.filter(p=>!(myCop(p)&&near(p,1100)));
 if(cell){fb.bye("pos/"+cell+"/"+uid).cancel();fb.del("pos/"+cell+"/"+uid).catch(()=>{});}
 cell=c;last="";const want=[];if(c){fb.bye("pos/"+c+"/"+uid).remove();if(c[0]==="i")want.push(c);else{const[a,b]=c.split("_").map(Number);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)want.push((a+i)+"_"+(b+j));}}
 for(const k in subs)if(!want.includes(k)){subs[k]();delete subs[k];for(const[u,q]of R)if(q.cell===k)R.delete(u);}
 for(const k of want)if(!subs[k])subs[k]=fb.on("pos/"+k,v=>seen(k,v||{}));}
const N=(v,a,b)=>{v=+v;return isFinite(v)?Math.min(b,Math.max(a,v)):a;};
function seen(k,v){
 for(const[u,q]of R)if(q.cell===k&&!v[u])R.delete(u);
 for(const u in v){if(u===uid)continue;const p=v[u],x=N(p.x,0,W),y=N(p.y,0,H);let q=R.get(u);if(!q){q={x,y,walk:0,face:0};R.set(u,q);}
  if(Math.hypot(q.x-x,q.y-y)>700){q.x=x;q.y=y;}
  q.cell=k;q.tx=x;q.ty=y;q.tf=N(p.f,-7,7);q.c=N(p.c,0,CHAR_SHEETS.length-1)|0;q.n=cut(p.n,12)||"누군가";q.l=N(p.l,1,9999)|0;q.at=performance.now();q.hp=p.h===undefined?100:N(p.h,0,100);q.w=N(p.w,0,7)|0;copsIn(u,q,p.k);if(p.a!==undefined&&p.a!==q.a){if(q.a!==undefined)q.atk=.3;q.a=p.a;}
  const g=p.v===undefined?null:N(p.v,-2,999)|0;if(g!==q.v){q.v=g;q.car=null;if(g!==null)try{q.car=garageCar(g,x,y,q.tf);q.car.owned=q.car.bought=false;}catch(e){q.car=null;}}
  const s=cut(p.s,60);if(s!==q.s){q.s=s;q.st=performance.now()+7000;}}}
function send(){
 if(!ready||dead||mode!=="play"||!linked)return;const c=where();if(c!==cell)move(c);if(!c)return;
 const now=performance.now();if(say&&now>sayT)say="";const k=player.inCar,p={x:Math.round(k?k.x:player.x),y:Math.round(k?k.y:player.y),f:Math.round((k?k.angle:player.face)*100)/100,c:selChar,n:me(),l:player.level|0};
 if(player.hp<player.maxhp)p.h=Math.ceil(player.hp/player.maxhp*20)*5;if(swing)p.a=swing;const st=starOf(),ks=copOutS();if(st)p.w=st;if(ks)p.k=ks;if(k)p.v=k.gm!==undefined?k.gm:k.mi!=null&&isFinite(k.mi)?+k.mi:-1;if(say)p.s=say;
 const s=JSON.stringify(p);if(s===last)return;if(now-lastAt<(R.size?SEND-20:1900))return;last=s;lastAt=now;fb.set("pos/"+c+"/"+uid,p).catch(()=>{last="";});}
let dT=0;
function draw(L){const now=performance.now(),dt=Math.min(.1,(now-dT)/1000);dT=now;for(const c of ghCar.values()){const m=c.m,k=1-Math.exp(-dt*7);m.x+=(c.t[0]-m.x)*k;m.y+=(c.t[1]-m.y)*k;m.angle=angLerp(m.angle,c.t[2],Math.min(1,dt*8));if(inView(m.x,m.y,130))L.push({y:m.y+2,f:()=>drawCar(m)});}if(!R.size)return;let n=0;
 for(const[u,q]of R){const d=Math.hypot(q.tx-q.x,q.ty-q.y),k=1-Math.exp(-dt*7);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k;q.mv=d>3;if(q.mv)q.walk+=dt*Math.min(16,7+d*.06);let a=q.tf-q.face;a=Math.atan2(Math.sin(a),Math.cos(a));q.face+=a*Math.min(1,dt*12);q.atk=Math.max(0,(q.atk||0)-dt);q.hurt=Math.max(0,(q.hurt||0)-dt);
  if(!inView(q.x,q.y,130)||n++>24)continue;
  L.push({y:q.y+2,f:()=>{if(q.car){q.car.x=q.x;q.car.y=q.y;q.car.angle=q.face;drawCar(q.car);}else{pxEllipse(ctx,q.x,q.y+2,18,6,"rgba(20,24,16,.3)",BLOCK);drawSheet(q,CHAR_SHEETS[q.c],q.x,q.y,q.face,q.walk,q.mv,q.atk,q.hurt,HUMAN_H,{noShadow:1,atkDur:.3});}
   const Y=q.y-(q.car?66:HUMAN_H*1.12+8);ctx.save();ctx.font="bold 11px Galmuri11,sans-serif";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="rgba(0,0,0,.8)";ctx.fillStyle=allies[u]?"#7dc4ff":q.foe>now?"#ff8f8f":friends[u]?"#8ff0b0":"#ffffff";ctx.strokeText(q.n,q.x,Y);ctx.fillText(q.n,q.x,Y);
   if(q.hp<100&&!q.car){ctx.fillStyle="rgba(0,0,0,.7)";ctx.fillRect(q.x-17,Y+3,34,5);ctx.fillStyle=allies[u]?"#7dc4ff":"#ff5a5a";ctx.fillRect(q.x-16,Y+4,32*q.hp/100,3);}
   if(q.s&&now<q.st)bub(q.x,Y-14,q.s);ctx.restore();}});}
 }
function bub(x,y,s){const T=[];for(let i=0;i<s.length;i+=16)T.push(s.slice(i,i+16));const w=Math.max(...T.map(t=>ctx.measureText(t).width))+14,h=T.length*14+7;ctx.fillStyle="rgba(255,250,238,.95)";ctx.fillRect(x-w/2,y-h,w,h);ctx.fillStyle="#1c1512";T.forEach((t,i)=>ctx.fillText(t,x,y-h+14+i*14));}
function mine(){if(say&&performance.now()<sayT&&!player.dead){ctx.save();ctx.font="bold 11px Galmuri11,sans-serif";ctx.textAlign="center";bub(player.x,player.y-HUMAN_H*1.12-22,say);ctx.restore();}}
/* ---------- 사람끼리 싸우기: 동맹이면 서로 공격이 안 된다(서버 규칙도 막는다). 맞은 쪽이 자기 체력을 깎는다 ---------- */
function hit(u,q,d){const now=performance.now();q.foe=now+20000;if(now-(q.hz||0)<260)return;q.hz=now;q.hurt=.3;sHit();burst(q.x,q.y-26,"#ff4d6d",8,150);fb.set("hits/"+u+"/"+uid,{d:Math.round(Math.min(1e5,Math.max(1,d))),t:fb.now()}).catch(()=>{});}
const canHit=(u,q)=>!allies[u]&&!q.car&&q.hp>0;
function strike(inArc,dmg){swing=swing%999+1;if(!ready||dead||!linked)return false;let n=0;for(const[u,q]of R)if(canHit(u,q)&&inArc(q)){hit(u,q,dmg*rand(.9,1.15));n++;}return n>0;}
function shot(p){if(!R.size||!ready||dead||!linked)return false;for(const[u,q]of R)if(canHit(u,q)&&!(p._on&&p._on[u])&&Math.hypot(q.x-p.x,q.y-26-p.y)<32){(p._on=p._on||{})[u]=1;hit(u,q,p.dmg);return true;}return false;}
function aoe(x,y,r,d){if(!R.size||!ready||dead||!linked)return 0;let n=0;for(const[u,q]of R){const D=Math.hypot(q.x-x,q.y-y);if(canHit(u,q)&&D<r){hit(u,q,d*skillFalloff(D,r)*rand(.9,1.12));n++;}}if(n)swing=swing%999+1;return n;}
const fight=()=>{const now=performance.now();for(const q of R.values())if(q.foe>now)return true;return false;};
function foe(m){const now=performance.now();let b=null,bd=m;for(const[u,q]of R)if(q.foe>now&&canHit(u,q)){const d=Math.hypot(q.x-player.x,q.y-player.y);if(d<bd){bd=d;b=q;}}return b;}
function struck(u,h){const q=R.get(u);if(!q||allies[u]||dead||mode!=="play"||player.dead||player.inCar||player.jailed||player.prison||race||performance.now()<safeT)return; /* 곁에 없는 사람의 공격은 받지 않는다 */
 if(Math.hypot(q.tx-player.x,q.ty-player.y)>1500)return;q.foe=performance.now()+20000;hurtPlayer(Math.min(N(h.d,1,1e5),player.maxhp*.15),Math.atan2(player.y-q.y,player.x-q.x),null);
 if(player.dead){fb.set("alert/"+u+"/"+uid,{k:2,t:fb.now()}).catch(()=>{});setTimeout(()=>toast("💥 <b>"+escHtml(q.n)+"</b>에게 쓰러졌다",2600),400);}}
/* ---------- 경찰은 모두에게 같다: 경찰 한 명은 한 사람의 화면이 움직이고(주인), 곁의 사람들은 받아서 본다(_on). 때린 것·물린 것은 서로 알려 준다 ---------- */
let copN=0,out={},gone={},ghCar=new Map(),cSeen={};
const KD=["cop-detective","cop-captain","cop-swat","cop-chief"],sh6=u=>u.slice(0,7),street=()=>/_/.test(cell),FKN=COP_FK.map(q=>q[0]);
const kOf=p=>p.boss?4+Math.max(0,KD.indexOf(p.npcId)):p.soldierSF?3:p.soldier?2:p.swat?1:0,bHp=k=>k>3?NAMED_COPS[KD[k-4]].hp:Math.round((k>1?300:k?320:150)*copLv());
const starOf=()=>stealthT>0||player.dead||player.jailed?0:wanted|0,tell=(u,s)=>{const L=out[u]||(out[u]=[]);if(L.length<30)L.push(s);};
const myCop=p=>!p.dead&&!p._on&&!p.tempGuard&&!p.prisonGuard&&!isThrall(p)&&!(p.charmedT>0),near=(p,m)=>{let b=null;for(const[u,q]of R){const d=Math.hypot(q.tx-p.x,q.ty-p.y);if(d<m&&/_/.test(q.cell)){m=d;b=u;}}return b;};
/* 누구를 쫓나: 방금 때린 사람 → 별이 많은 사람 → 가까운 사람 */
function pick1(p){const now=performance.now();if(p._by&&now-p._by.t<12000){if(p._by.u===uid)return dist(p,player)<900?uid:null;const q=R.get(p._by.u);if(q&&!q.car&&q.hp>0&&Math.hypot(q.x-p.x,q.y-p.y)<900)return p._by.u;}
 let b=null,s=0;if(p.chase&&wanted>0&&stealthT<=0&&dist(p,player)<900){b=uid;s=wanted*1e4-dist(p,player);}
 for(const[u,q]of R){const d=Math.hypot(q.x-p.x,q.y-p.y);if(!(q.w>0)||q.car||!(q.hp>0)||!/_/.test(q.cell)||d>(p.chase?800:420))continue;const v=q.w*1e4-d;if(v>s){s=v;b=u;}}return b;}
function copGo(p,dt){if(!R.size||!linked||!street()||!myCop(p)||p._esc||p._car&&!p.chase)return false;const now=performance.now();if(!(p._pk>now)){p._pk=now+500;p._tg=pick1(p);}
 const u=p._tg;if(!u||u===uid)return false;const q=R.get(u);if(!q){p._tg=null;return false;}
 p.path=p.patrol=p.investigate=null;const d=Math.hypot(q.x-p.x,q.y-p.y),w=Math.max(1,q.w||0),fa=p._fa===undefined?p._fa=rand(0,6.28):p._fa,f=w>=3&&d>120&&!p.boss;
 steer(p,q.x+(f?Math.cos(fa)*105:0),q.y+(f?Math.sin(fa)*70:0),Math.min(p.boss?176:p.soldierSF?172:p.swat?158:p.soldier?142:124,(p.boss?p.speed:p.soldierSF?165:p.swat?150:p.soldier?134:p.speed)+(w-1)*2),dt);
 const pw=p.pw||(p.soldierSF?1.9:p.swat?1.6:p.soldier?1.35:1),B=p.boss?NAMED_COPS[p.npcId]:null;
 if(d<54&&p.attackT<=0){p.attackT=B?B.cd:1.25;p.face=Math.atan2(q.y-p.y,q.x-p.x);tell(u,"b"+cid(p)+":"+Math.round(pw*100));}
 else if(d>110&&d<(B?400:p.soldierSF?390:340)&&p.attackT<=0&&(p.soldier||p.swat||B)&&lineOfSight(p.x,p.y,q.x,q.y)){p.attackT=B?B.cd:p.soldierSF?1.3:p.swat?1.6:2;p.face=Math.atan2(q.y-p.y,q.x-p.x);shootGun(p,q,p.face,{sp:540,dmg:0,far:d+20});if(Math.random()<.55)tell(u,"b"+cid(p)+":"+Math.round(pw*70));}
 if(Math.random()<dt*.22)floater(p.x,p.y-72,pick(["멈춰라!","체포하겠다!","손 들어!","도망 못 간다!"]),"#bfe0ff");
 const s=p.slowT>0?.45:1;p.x+=p.vx*dt*s;p.y+=p.vy*dt*s;p.walk+=dt*Math.hypot(p.vx,p.vy)*s*WALK_RATE;collide(p,14);return true;}
const cid=p=>p._i||(p._i=(++copN).toString(36));
/* 내보낼 경찰: 곁에 사람이 있을 때만. 나에게서 멀고 그 사람에게 가까운 경찰은 그 사람에게 넘긴다 */
function copOutS(){if(!R.size||!street())return"";const now=performance.now(),L=[];for(const p of police){if(!myCop(p))continue;const u=near(p,1100);if(u)L.push([p,u,Math.hypot(R.get(u).tx-p.x,R.get(u).ty-p.y)]);}
 L.sort((a,b)=>a[2]-b[2]);const S=L.slice(0,16).map(([p,u,d])=>{let t=p._tg===undefined||p._tg===null?(p.chase&&wanted>0?uid:""):p._tg;if(dist(p,player)>1050&&d<800){p._gv=p._gv||now;t="!"+sh6(u);}else p._gv=0;
  return[cid(p),Math.round(p.x),Math.round(p.y),Math.round(p.face*10),Math.max(1,Math.ceil(p.hp/p.maxhp*100)),kOf(p),Math.max(0,FKN.indexOf((p.fk||"").replace(/^n-/,""))),p.attackT>.8?1:0,t[0]==="!"?t:sh6(t),p.stunT>0?1:0].join(",");});
 let c=0;for(const k of cars)if(c<3&&k.police&&k.chaseCar&&!k.dead&&near(k,1100)){c++;S.push(["C",k._ci||(k._ci=(++copN).toString(36)),Math.round(k.x),Math.round(k.y),Math.round((k.angle||0)*100)].join(","));}
 police=police.filter(p=>!(p._gv&&now-p._gv>1500));return S.join(";");}
function mkGhost(u,i,k,fk,x,y){const p=makePolice(x,y,k===1);if(k>3){const id=KD[k-4],d=NAMED_COPS[id];Object.assign(p,{boss:true,npcId:id,npcName:d.name,title:d.title,speed:d.speed,pw:d.pw,sprite:copSprite(id)});}
 else{p.fk="n-"+(FKN[fk]||FKN[0]);if(k>1){p.soldier=true;p.soldierSF=k===3;p.look=5;p.acc="cap";p.accCol="#4a5d3a";}}
 p._on=u;p._oi=i;p._k=k;p.maxhp=p.hp=bHp(k);p.tx=x;p.ty=y;police.push(p);return p;}
function own1(p){gone[p._on+p._oi]=performance.now();p._on=null;p._i=null;p._lost=0;p.path=p.patrol=null;p.chase=!!p.chase&&wanted>0;}
function copsIn(u,q,s){if(typeof s!=="string"||!street())s="";const now=performance.now(),me7=sh6(uid),seenI=new Set(),cr=new Map();
 for(const e of s.slice(0,1500).split(";").slice(0,20)){const a=e.split(",");if(a[0]==="C"){if(a.length>4)cr.set(cut(a[1],6),[N(a[2],0,W),N(a[3],0,H),N(a[4],-1e3,1e3)/100]);continue;}if(a.length<10)continue;const i=cut(a[0],6),k=N(a[5],0,7)|0,x=N(a[1],0,W),y=N(a[2],0,H);seenI.add(i);if(gone[u+i]>now-6e4)continue;
  let p=police.find(p=>p._on===u&&p._oi===i);if(p&&p._k!==k){police=police.filter(o=>o!==p);p=null;}
  if(k>3){const o=police.find(o=>o!==p&&o.npcId===KD[k-4]&&!o.dead&&!isThrall(o));if(o){if(!o._on&&uid>u)police=police.filter(z=>z!==o);else continue;}}
  if(!p)p=mkGhost(u,i,k,N(a[6],0,9)|0,x,y);if(Math.hypot(p.x-x,p.y-y)>500){p.x=x;p.y=y;}
  p.tx=x;p.ty=y;p.tf=N(a[3],-90,90)/10;p._lost=0;if(!(now-(p._lh||-9e9)<1300))p.hp=p.maxhp*N(a[4],1,100)/100;if(a[7]==="1"&&!p._oa)p.attackT=.3;p._oa=a[7]==="1";p._tm=a[8]===me7;p.chase=p._tm&&wanted>0;p._os=a[9]==="1";
  if(a[8]==="!"+me7)own1(p);}
 police=police.filter(p=>!(p._on===u&&!seenI.has(p._oi)));
 for(const[k,c]of ghCar)if(c.u===u&&!cr.has(c.i))ghCar.delete(k);
 for(const[i,v]of cr){let c=ghCar.get(u+i);if(!c){const m=makeCar(0);Object.assign(m,{x:v[0],y:v[1],angle:v[2],police:true,color:"#2a4a7a",driver:true,parked:false});c={u,i,m};ghCar.set(u+i,c);}c.t=v;}}
/* 받아서 보는 경찰의 한 걸음 */
function ghost(p,dt){const now=performance.now(),k=1-Math.exp(-dt*7),dx=p.tx-p.x,dy=p.ty-p.y;p.x+=dx*k;p.y+=dy*k;p.vx=dx*k/Math.max(dt,.001);p.vy=dy*k/Math.max(dt,.001);const v=Math.hypot(p.vx,p.vy);if(v<9)p.vx=p.vy=0;p.walk+=dt*Math.min(180,v)*WALK_RATE;p.face=angLerp(p.face,p.tf||0,Math.min(1,dt*10));
 p.hurtT=Math.max(0,p.hurtT-dt);p.attackT=Math.max(0,p.attackT-dt);p.blink-=dt;if(p.blink<-.14)p.blink=rand(2,5);p.fearT=p.slowT=0;p.path=p.patrol=p.investigate=null;
 if(p.charmedT>0||isThrall(p)){const u=p._on,i=p._oi;own1(p);p.chase=false;tell(u,"c"+i);return false;} /* 내가 홀리면 내 편이 된다: 이제 내 화면이 움직인다 */
 if(p.stunT>0&&!p._ts){p._ts=1;tell(p._on,"s"+p._oi+":"+Math.min(60,Math.round(p.stunT*10)));}else if(!(p.stunT>0))p._ts=0;p.stunT=Math.max(0,(p.stunT||0)-dt);
 if(wanted>0&&stealthT<=0&&!inStation&&!inInterior&&dist(p,player)<390*detectRangeMul()&&lineOfSight(p.x,p.y,player.x,player.y)){policeAlert=true;lastKnown={x:player.x,y:player.y};unseenT=0;lastPoliceSeenT=timeNow;}
 return true;}
/* 내 화면을 움직이던 사람이 떠나면 남은 사람 가운데 한 명이 그 경찰을 이어받는다 */
function copTick(){const now=performance.now(),st=street();if(police.some(p=>p._on))police=police.filter(p=>{if(!p._on)return true;if(!st)return false;if(R.has(p._on)){p._lost=0;return true;}if(!p._lost){p._lost=now;return true;}if(now-p._lost<1500)return true;
   for(const[u,q]of R)if(u<uid&&Math.hypot(q.tx-p.x,q.ty-p.y)<1100)return false;if(dist(p,player)>1100)return false;own1(p);return true;});
 for(const[k,c]of ghCar)if(!st||!R.has(c.u))ghCar.delete(k);for(const k in gone)if(now-gone[k]>6e4)delete gone[k];
 if(linked)for(const u in out){const L=out[u];delete out[u];if(L.length)fb.set("cops/"+u+"/"+uid,{k:L.join(";").slice(0,480),t:fb.now()}).catch(()=>{});}}
function copMsg(u,v){const q=R.get(u);if(dead||mode!=="play"||typeof v.k!=="string"||!street())return;const now=performance.now();
 for(const e of v.k.slice(0,500).split(";")){const c=e[0],a=e.slice(1).split(":"),i=a[0];
  if(c==="b"){if(!q||player.dead||player.jailed||performance.now()<safeT||!(wanted>0||now-(copsIn.hit||-9e9)<15000)||Math.hypot(q.tx-player.x,q.ty-player.y)>2300)continue;const p=police.find(p=>p._on===u&&p._oi===i);if(!p||dist(p,player)>560)continue;p.attackT=.3;hurtPlayer((5+Math.max(1,wanted)*1.2)*N(a[1],50,500)/100,Math.atan2(player.y-p.y,player.x-p.x),p);continue;}
  const p=police.find(p=>!p._on&&p._i===i&&!p.dead);if(!p)continue;
  if(c==="c"){police=police.filter(o=>o!==p);continue;}
  if(c==="s"){p.stunT=Math.max(p.stunT||0,N(a[1],0,60)/10);continue;}
  if(c==="h"){p._by={u,t:now};damageEntity(p,p.maxhp*N(a[1],1,9999)/1000,0,"police",false);}}}
const dmg0=damageEntity,resp0=queueRespawn,spawn0=spawnPolice;let noQ=false;
queueRespawn=k=>{if(!noQ)resp0(k);};
damageEntity=function(e,d,ang,kind,by,src){if(!e||kind!=="police"&&!e._on)return dmg0(e,d,ang,kind,by,src);
 const mineHit=by===undefined||by||src===player||src&&(isThrall(src)||isCrew(src));if(!e._on){dmg0(e,d,ang,kind,by,src);if(mineHit)e._by={u:uid,t:performance.now()};return;}
 if(!mineHit||e.dead)return;const h=e.hp;noQ=true;try{dmg0(e,d,ang,kind,by,src);}finally{noQ=false;}copsIn.hit=e._lh=performance.now();
 if(e.dead){tell(e._on,"h"+e._oi+":9999");gone[e._on+e._oi]=performance.now();e._on=null;}else if(h>e.hp)tell(e._on,"h"+e._oi+":"+Math.max(1,Math.round((h-e.hp)/e.maxhp*1000)));};
spawnPolice=()=>{const g=police.filter(q=>q._on&&!q.boss);if(!g.length)return spawn0();police=police.filter(q=>!q._on||q.boss);try{spawn0();}finally{police.push(...g);}};
/* ---------- 구역 전쟁: 구역 주인은 서버에 한 명씩. "pl"은 다른 플레이어의 구역이다 ---------- */
const REST=600000,zo=i=>zones&&zones["z"+i],zMine=i=>({u:uid,n:me(),p:Math.min(20,crewOk(i).length),l:Math.max(1,player.level|0)});
const zn=i=>{const q=zo(i);return q?cut(q.n,12)||"누군가":"다른 플레이어";},zl=i=>{const q=zo(i);return q?N(q.l,1,9999)|0:1;};
const loc=(i,f)=>{const h=hgOf();if(h.o[i]===f)return;h.o[i]=f;crewFix(h);tfMenT=0;updateHUD();};
const zF=s=>!s?"":s.u===uid?"my":/^b-/.test(s.u)&&TF[s.u.slice(2)]?s.u.slice(2):"pl",isU=s=>!!s&&!/^b-/.test(s.u);
async function pushZ(i,f){if(zBusy[i])return false;zBusy[i]=1;let ok=false;try{await fb.set("zones/z"+i,f==="my"?{...zMine(i),t:fb.now()}:{u:"b-"+f,n:TF[f].n.slice(0,12),p:Math.min(20,hgOf().n[f]|0),l:1,t:fb.now()});ok=true;}catch(e){}zBusy[i]=0;return ok;}
/* 서버의 주인과 내 세상의 주인을 맞춘다. 내 쪽에서 바뀌면(보스를 이겼거나 봇에게 졌거나) 서버에 올리고, 서버에서 바뀌면 따라간다 */
function zoneTick(){if(shs&&linked){const v=+shs[uid]||0;if(shOn()&&v<Date.now()&&!shB2){shB2=1;shield(true).then(k=>{shB2=0;if(!k){story.sh=Math.min(Date.now(),v||Date.now()-SH_R);story.shn=1;toast("보호권을 지금은 쓸 수 없다",2400);}});}else if(!shOn()&&v>Date.now()&&!shB2){if((story.sh||0)>v-SH_T){shB2=1;shield(false).then(()=>shB2=0);}else story.sh=v;}}
 if(!zones||!linked||player.dead)return;const h=hgOf();for(let i=0;i<8;i++){if(zBusy[i])continue;const s=zo(i),f=zF(s),l=h.o[i],w=held[i];
  if(!f){const g=TF[l]&&l!=="pl"&&l!=="my"?l:TF_NEW().o[i];if(l==="my"&&w!==undefined)pushZ(i,"my").then(k=>{held[i]=k?"my":undefined;});else{held[i]=g;loc(i,g);pushZ(i,g);}continue;} /* 아직 아무도 없는 새 서버 */
  if(w===undefined){loc(i,f);held[i]=f;}
  else if(f!==w){if(w==="my")toast("🏴 <b>"+escHtml(zn(i))+"</b>에게 <b>"+GANG_ZONES[i][0]+"</b> 구역을 빼앗겼다!",3600);loc(i,f);held[i]=f;}
  else if(l!==w){if(l==="pl"||w==="pl"&&l!=="my"){loc(i,f);continue;}pushZ(i,l).then(k=>{if(k)held[i]=l;else{loc(i,w);if(l==="my")toast("구역을 차지하지 못했다. 그 사이에 주인이 바뀌었다",3000);}});}
  else if(f==="my"){const k=zMine(i),j=JSON.stringify(k);if((k.p!==s.p||k.l!==s.l||k.n!==s.n)&&zSent[i]!==j){zSent[i]=j;fb.set("zones/z"+i,{...k,t:s.t}).catch(()=>{});}}}
 raidTick();}
/* ---------- 용병과 유물은 서버에 하나씩: 누가 가지면 버리거나 팔거나 선물하기 전에는 남이 얻지 못한다 ---------- */
let shB2=0,own=null,ownW={},ownB={},paid={};
const uq=k=>TM[k]&&k!=="jin"&&!TM[k].nm&&(TM[k].one||TM[k].ns),mid=m=>"m_"+m.k+"_"+(TM[m.k].ns?m.i|0:0),gid=(k,v)=>k==="relic"?"r_"+v:k==="merc"&&uq(v.k)?mid(v):"";
const tk=(k,i)=>{if(!uq(k))return false;const q=own&&own["m_"+k+"_"+(i|0)];return!!q&&q!==uid;},rt=k=>{const q=own&&own["r_"+k];return!!q&&q!==uid&&q!=="p"&&!/^b\d:/.test(q);};
const IDS=(()=>{const L=Object.keys(RELICS).map(k=>({id:"r_"+k,r:k}));for(const k in TM)if(uq(k))for(let i=0;i<(TM[k].ns?TM[k].ns.length:1);i++)L.push({id:"m_"+k+"_"+i,m:k,i});return L;})();
const srv=q=>!q?"":q===uid?"me":q==="g-"+uid?"gift":q==="p"||/^b\d:/.test(q)?q:"x";
const here=q=>{if(q.r){if(rlHas(q.r))return"me";const g=rlGone()[q.r];return g?"b"+(g.w|0)+":"+Math.min(1e11,Math.round(g.v||1e8)):raOn(q.r)?"p":"";}return crewAll().some(m=>m.k===q.m&&(TM[m.k].ns?m.i|0:0)===q.i)?"me":"";};
function fit(q,s,say){ /* 내 세상을 서버에 맞춘다 */
 if(q.r){if(rlHas(q.r)&&s!=="me"){delete story.rl[q.r];rlHp();updateHUD();if(say)lost(q.id,"<b>"+RELICS[q.r].n+"</b>");}if(/^b/.test(s)){const[a,v]=s.slice(1).split(":");rlGone()[q.r]={...rlGone()[q.r],w:+a,v:+v};}else delete rlGone()[q.r];if(s==="p")(story.ra||(story.ra={}))[q.r]=1;else if(story.ra)delete story.ra[q.r];return;}
 if(s!=="me"){const h=hgOf(),m=crewAll().find(m=>m.k===q.m&&(TM[m.k].ns?m.i|0:0)===q.i);if(m){const L=h.team.includes(m)?h.team:h.bn;L.splice(L.indexOf(m),1);h.n.my=h.team.length;crewFix(h);tfMenT=0;if(say){if(!paid[q.id])paid[q.id]=TM[m.k].fee?tmFee(m.k,m.u):0;lost(q.id,"용병 <b>"+tmName(m)+"</b>");}}}}
function lost(id,n){const v=paid[id]||0;delete paid[id];if(v)player.money+=v;toast(n+"은(는) 다른 사람이 먼저 가져갔다"+(v?"<br>낸 돈 <b>"+wonKo(v)+"</b>을 돌려받았다":""),3600);updateHUD();}
function ownTick(){if(!own||!linked)return;const out=new Set(ONS.o.map(g=>{const v=read(g);return v===null?"":gid(g.k,v);}));
 const h=hgOf();if(h.rv&&h.rv.some(c=>tk(c.k,c.i)))h.rv=h.rv.filter(c=>!tk(c.k,c.i)); /* 봇이 데리고 있던 용병을 다른 사람이 고용했다 */
 for(const q of IDS){const id=q.id;if(ownB[id]||out.has(id))continue;const s=srv(own[id]),l=here(q),w=ownW[id];
  const push=(v,back)=>{ownB[id]=1;fb.set("own/"+id,v==="me"?uid:v||null).then(()=>{ownW[id]=v;},()=>{ownW[id]=srv(own[id]);fit(q,ownW[id],true);if(back)saveGame(false);}).then(()=>{ownB[id]=0;});};
  if(w===undefined){if(l==="me"&&s!=="x"){if(s==="me")ownW[id]="me";else push("me");}else if(s==="me")push(l==="p"?"p":"");else{fit(q,s,true);ownW[id]=s;}}
  else if(s!==w){if(s!=="me"&&l==="me"&&s!=="gift")fit(q,s,true);else if(s!=="me"&&s!=="gift")fit(q,s);ownW[id]=s;}
  else if(l!==(w==="x"||w==="gift"?"":w)){if(l===""&&w!=="me"){fit(q,s);continue;}push(l,true);}}}
let shs=null;const shU=u=>Math.max(0,(+(shs&&shs[u])||0)-fbNow()),fbNow=()=>Date.now();
const zWait=i=>{const q=zo(i);return q?Math.max(0,Math.ceil((REST-(Date.now()-q.t))/60000)):0;};
function zBtn(i){const q=zo(i);if(!isU(q)||q.u===uid)return"";if(allies[q.u])return'<div class="sk" style="color:#7dc4ff;margin-top:5px">🤝 동맹의 구역</div>';const sh=shU(q.u);if(sh)return'<div class="sk" style="color:#7dc4ff;margin-top:5px">🛡 보호 중 · '+shTm(sh)+'</div>';const w=zWait(i);return w?'<div class="sk" style="margin-top:5px">🛡 '+w+'분 뒤에 공격할 수 있다</div>':'<button class="dBtn gold" data-rz="'+i+'" style="margin:5px 0 0;padding:9px 2px;text-align:center">⚔ '+(raid&&raid.z===i?"공격하러 가는 중":"구역 뺏기")+'</button>';}
function zBind(){$("uiCard").querySelectorAll("[data-rz]").forEach(b=>b.onclick=()=>raidGo(+b.dataset.rz));}
let aAt=0;function ask2(){if(performance.now()-aAt<8000){shOff();return true;}aAt=performance.now();toast("🛡 공격하면 <b>내 구역 보호가 풀린다</b><br>그래도 하려면 한 번 더 누르기",3600);return false;}
async function shield(on){try{await fb.set("shield/"+uid,on?Math.round(Date.now()+SH_T):fb.now());return true;}catch(e){return false;}}
function raidGo(i){const q=zo(i);if(!isU(q)||q.u===uid||allies[q.u]||zWait(i)||shU(q.u))return;if(player.inCar){toast("🚗 타고 있는 차에서 먼저 내려라",3000);return;}if(war&&war.on){toast("지금은 싸우는 중이다",2000);return;}
 if(shOn()&&!ask2(i))return;raidEnd();raid={z:i,on:false,at:performance.now()};closePanel();const z=GANG_ZONES[i];toast("⚔ <b>"+escHtml(zn(i))+"</b>의 <b>"+z[0]+"</b> 구역을 뺏으러 간다<br>지키는 용병을 모두 물리치면 내 구역이 된다",3400);if(Math.hypot(z[1]-player.x,z[2]-player.y)>420)startAutoNav({x:z[1],y:z[2]+60,label:z[0]+" 구역"});}
function raidEnd(){if(!raid)return;(raid.e||[]).forEach(e=>{if(!e.dead){e.dead=true;e.gone=true;}});raid=null;}
function raidTick(){const w=raid;if(!w)return;const s=zo(w.z),z=GANG_ZONES[w.z],d=Math.hypot(z[1]-player.x,z[2]-player.y),now=performance.now();
 if(!isU(s)||s.u===uid||allies[s.u]||shU(s.u)||player.jailed||player.prison||now-w.at>(w.on?240000:600000)){raidEnd();return;}
 if(!w.on){if(d>620||inInterior||inStation||player.inCar||ride)return;const k=3+Math.min(4,N(s.p,0,20)>>1);w.e=[];for(let i=0;i<k;i++){const p=warWay();if(!p)continue;const e=turfMan("pl",i%2,clamp(p.x+(i%3-1)*50,110,W-110),clamp(p.y+(i>2?30:0),150,H-150));collide(e,14);e._tw="pl";e._cl="war";e._foe=player;e.aggro=true;enemies.push(e);w.e.push(e);}
  if(!w.e.length)return;w.on=true;w.at=now;fb.set("alert/"+s.u+"/"+uid,{k:1,z:w.z,t:fb.now()}).catch(()=>{});toast("⚔ <b>"+escHtml(zn(w.z))+"의 용병 "+w.e.length+"명</b>이 막아섰다!",3000);beep(98,.35,"sawtooth",.05);return;}
 if(d>1700){toast("🏳 구역에서 너무 멀어졌다. 공격이 끝났다",2600);raidEnd();return;}
 w.e.forEach(e=>{if(!e.dead&&!(e.charmedT>0)&&!isThrall(e))e._foe=player;});
 if(w.e.every(e=>e.dead||isThrall(e))){const i=w.z;raid=null;pushZ(i,"my").then(ok=>{if(!ok){toast("구역을 차지하지 못했다. 그 사이에 주인이 바뀌었다",3000);return;}held[i]="my";loc(i,"my");gainExp(120);sCoin();toast("⭐ <b>"+z[0]+" 구역을 빼앗았다!</b><br>10분 동안은 다른 사람이 다시 공격할 수 없다",3600);saveGame(true);});}}
/* ---------- 선물 ---------- */
const mercOut=m=>{const o={k:m.k};for(const k of["u","l","x"])if(m[k])o[k]=+m[k];if(TM[m.k].ns)o.i=m.i|0;return o;};
function mercFit(o){const D=TM[o&&o.k];if(!D||o.k==="jin")return"받을 수 없는 용병이다";const h=hgOf(),A=crewAll();if(A.length>=CREW_CAP+CREW_REST)return"용병 자리가 가득 찼다";
 if((D.nm||D.one)&&A.some(m=>m.k===o.k))return"이미 있는 용병이다";return"";}
const read=g=>{try{if(g.k==="money"){const v=Math.floor(+g.v);return v>0&&v<=1e13?v:null;}if(g.k==="relic")return RELICS[g.v]?g.v:null;if(g.k==="merc"){const o=JSON.parse(g.v);return TM[o.k]?{k:o.k,...(o.u?{u:1}:{}),...(o.l?{l:N(o.l,1,200)|0,x:N(o.x||0,0,1e5)}:{}),...(TM[o.k].ns?{i:N(o.i||0,0,TM[o.k].ns.length-1)|0}:{})}:null;}}catch(e){}return null;};
const gName=(k,v)=>k==="money"?wonKo(v):k==="relic"?RELICS[v].n:tmName(v);
function put(k,v,re){ /* 내 게임에 넣는다. 돌려주는 말이 있으면 못 넣은 것 */
 if(k==="money"){player.money+=v;}
 else if(k==="relic"){if(rlHas(v))return"이미 가지고 있다";if(!re&&RELICS[v].w!=="h"&&rlFull(1))return"유물함이 가득 찼다. 팔거나 버린 뒤에 받을 수 있다";(story.rl||(story.rl={}))[v]=1;delete rlGone()[v];rlHp();}
 else{const e=mercFit(v);if(e)return e;const h=hgOf(),D=TM[v.k],m={z:-1,r:0,...v};if(h.team.length<CREW_CAP)h.team.push(m);else h.bn.push(m);crewFix(h);tfMenT=0;}
 updateHUD();return"";}
async function give(to,k,v,raw){ /* 먼저 내 것에서 빼고 보낼 상자에 적어 저장한 뒤 보낸다. 중간에 꺼져도 다시 보내지고, 두 번 들어가지 않는다 */
 if(!friends[to]||dead)return;if(!linked){toast("📡 인터넷이 끊겨 있다. 잠시 뒤에 다시 보내 줘",2400);return;}
 if(ONS.o.length>=20)return;{const id=gid(k,v);if(id&&(!own||own[id]!==uid)){toast("잠시 뒤에 다시 보내 줘",2000);return;}}
 if(k==="money"){if(!(v>0)||player.money<v){toast("돈이 부족하다",2000);return;}player.money-=v;}
 else if(k==="relic"){if(!rlHas(v))return;delete story.rl[v];rlHp();}
 else{const h=hgOf(),L=h.team.includes(raw)?h.team:h.bn,i=L.indexOf(raw);if(i<0||raw.j)return;L.splice(i,1);h.n.my=h.team.length;crewFix(h);tfMenT=0;}
 const g={id:fb.key("gifts/"+to),to,k,v:k==="merc"?JSON.stringify(v):String(v)};ONS.o.push(g);saveGame(false);updateHUD();closePanel();toast("🎁 <b>"+nick(pub[to])+"</b>에게 <b>"+gName(k,v)+"</b> 보내는 중…",1800);
 await cloud();await flush(true);}
let fl=false;
async function flush(show){if(fl||dead||!linked||!ready||mode!=="play")return;fl=true;try{for(const g of ONS.o.slice()){let ok=1;const gv=read(g),oi=gv===null?"":gid(g.k,gv);try{await fb.up({["gifts/"+g.to+"/"+g.id]:{u:uid,k:g.k,v:g.v,t:fb.now()},...(oi?{["own/"+oi]:"g-"+g.to}:{})});}catch(e){ok=/permission/i.test(String(e&&(e.code||e.message)))?0:-1;}
   if(ok<0)break;
   if(!ok&&(oi?(await fb.get("own/"+oi).catch(()=>0))!==uid:await fb.get("friends/"+uid+"/"+g.to).catch(()=>1))){ONS.o.splice(ONS.o.indexOf(g),1);continue;} /* 아직 친구인데 막혔으면 이미 도착해 있는 선물이다 */
   ONS.o.splice(ONS.o.indexOf(g),1);const v=read(g);if(!ok){if(v!==null)put(g.k,v,1);toast("친구가 아니라서 선물이 돌아왔다",2600);}else if(show)toast("🎁 <b>"+nick(pub[g.to])+"</b>에게 선물을 보냈다",2600);saveGame(false);await cloud();}}finally{fl=false;}}
async function take(id){const g=gifts[id];if(!g||dead||!linked||mode!=="play")return;
 if(!ONS.c.includes(id)){const v=read(g);if(v===null){await fb.del("gifts/"+uid+"/"+id).catch(()=>{});return;}const e=put(g.k,v);if(e){toast("🎁 "+e,2600);return;}
  ONS.c.push(id);if(ONS.c.length>200)ONS.c.shift();saveGame(false);sCoin();toast("🎁 <b>"+gName(g.k,v)+"</b>을(를) 받았다!",2800);
  if(!await cloud()){redraw();return;}} /* 온라인 저장이 된 뒤에만 상자에서 지운다 */
 await fb.del("gifts/"+uid+"/"+id).catch(()=>{});redraw();}
async function back(id){const g=gifts[id];if(!g||ONS.c.includes(id))return;const k=fb.key("gifts/"+g.u),gv=read(g),oi=gv===null?"":gid(g.k,gv);try{await fb.up({...(oi?{["own/"+oi]:"g-"+g.u}:{}),["gifts/"+g.u+"/"+k]:{u:uid,k:g.k,v:g.v,b:1,t:fb.now()},["gifts/"+uid+"/"+id]:null});toast("선물을 돌려보냈다",2000);}catch(e){toast("돌려보내지 못했다. 친구가 아니면 보낼 수 없다",2400);}}
/* ---------- 창 ---------- */
function ping(t){fresh=true;badge();if(mode==="play")toast(t,3000);}
function badge(){const n=Object.keys(freq).length+Object.keys(areq).length+Object.keys(gifts).filter(k=>!ONS.c.includes(k)).length,b=$("btnOnline"),m=$("btnMenu");if(b)b.querySelector("span").textContent="온라인"+(n?" "+n:"");if(m)m.style.boxShadow=n?"0 0 0 2px #4ade80":"";}
const isOpen=()=>$("uiPanel").style.display==="flex"&&!!$("onPan");
function redraw(){badge();if(!isOpen()||$("onPan").dataset.v!==tab)return;const a=document.activeElement;if(a&&a.tagName==="INPUT"&&a.closest("#onPan")&&tab!=="c")return;if(tab==="c"){const l=$("onLog");if(l){l.innerHTML=log();l.scrollTop=l.scrollHeight;}return;}panel();}
const log=()=>chat.length?chat.map(q=>'<div style="margin:4px 0;word-break:break-word"><b style="color:'+(q.u===uid?"#ffe08a":friends[q.u]?"#8ff0b0":"#c9b899")+'">'+escHtml(cut(q.n,12))+'</b> '+escHtml(cut(q.m,60))+'</div>').join(""):'<div class="sk">아직 아무도 말하지 않았다</div>';
const row=(a,b)=>'<div style="display:flex;gap:6px;align-items:center;margin:6px 0;padding:8px;background:#14100e;border:2px solid #3a302a"><div style="flex:1;min-width:0;line-height:1.4;font-size:14px;overflow-wrap:anywhere">'+a+'</div>'+b+'</div>',sb=(d,t,g)=>'<button class="dBtn'+(g?" gold":"")+'" '+d+' style="width:auto;margin:0;padding:9px 11px;min-height:42px;text-align:center;flex:none">'+t+'</button>',hd=t=>'<div class="gradeTitle" style="color:#e2bd78;margin:12px auto 4px">'+t+'</div>';
function panel(){fresh=false;const F=Object.keys(friends).sort((a,b)=>(on[b]?1:0)-(on[a]?1:0)),Q=Object.keys(freq),AQ=Object.keys(areq),I=Object.keys(gifts).filter(k=>!ONS.c.includes(k)),near=[...R].filter(([u])=>!friends[u]).slice(0,12);let H="";
 if(tab==="f"){H=(Q.length?hd("친구 신청")+Q.map(u=>row("<b>"+nick(pub[u])+"</b> Lv."+((pub[u]||{}).l|0),sb('data-ok="'+u+'"',"수락",1)+sb('data-no="'+u+'"',"거절"))).join(""):"")+
   hd("친구")+(F.map(u=>row((on[u]?"🟢":"⚫")+" <b>"+nick(pub[u])+"</b> <small>Lv."+((pub[u]||{}).l|0)+(on[u]?"":" · 접속 안 함")+"</small>",sb('data-gf="'+u+'"',"🎁 선물",1)+sb('data-rm="'+u+'" aria-label="친구 끊기"',"✕"))).join("")||'<div class="sk">아직 친구가 없다</div>')+
   hd("친구 추가")+'<div style="display:flex;gap:6px"><input id="onAdd" aria-label="친구 아이디" placeholder="친구 아이디" autocapitalize="off" autocomplete="off" spellcheck="false" maxlength="12" '+IN+'>'+sb('id="onAddGo"',"신청",1)+'</div>'+(near.length?hd("가까이 있는 사람")+near.map(([u,q])=>row("<b>"+escHtml(q.n)+"</b> Lv."+q.l,sb('data-ad="'+u+'"',"친구 신청"))).join(""):"");}
 else if(tab==="a"){const L=Object.keys(allies),C=[...R].filter(([u])=>!allies[u]).map(([u,q])=>[u,q.n,q.l]).concat(F.filter(u=>!allies[u]&&!R.has(u)).map(u=>[u,(pub[u]||{}).n,(pub[u]||{}).l])).slice(0,20);
  H='<div class="sk" style="margin-top:8px">동맹끼리는 서로 공격할 수 없고, 구역도 뺏을 수 없다</div>'+(AQ.length?hd("동맹 신청")+AQ.map(u=>row("<b>"+nick(pub[u])+"</b> Lv."+((pub[u]||{}).l|0),sb('data-ok="'+u+'"',"수락",1)+sb('data-no="'+u+'"',"거절"))).join(""):"")+
   hd("내 동맹")+(L.map(u=>row((on[u]?"🟢":"⚫")+" <b>"+nick(pub[u])+"</b> <small>Lv."+((pub[u]||{}).l|0)+"</small>",sb('data-rm="'+u+'"',"동맹 끊기"))).join("")||'<div class="sk">아직 동맹이 없다</div>')+
   hd("동맹 신청하기")+'<div style="display:flex;gap:6px"><input id="onAdd" aria-label="상대 아이디" placeholder="상대 아이디" autocapitalize="off" autocomplete="off" spellcheck="false" maxlength="12" '+IN+'>'+sb('id="onAddGo"',"신청",1)+'</div>'+C.map(([u,n,l])=>row("<b>"+nick({n})+"</b> Lv."+(l|0),sb('data-ad="'+u+'"',"🤝 신청"))).join("");}
 else if(tab==="c")H='<div id="onLog" style="height:min(46vh,340px);overflow:auto;padding:8px;background:#14100e;border:2px solid #3a302a;font-size:14px;line-height:1.45;margin-top:8px">'+log()+'</div><div style="display:flex;gap:6px"><input id="onSay" aria-label="할 말" placeholder="할 말" maxlength="60" autocomplete="off" '+IN+'>'+sb('id="onSayGo"',"보내기",1)+'</div>';
 else H=(I.map(k=>{const g=gifts[k],v=read(g);return row((G[g.k]||"🎁")+" <b>"+(v===null?"알 수 없는 선물":gName(g.k,v))+"</b><br><small>"+nick(pub[g.u])+(g.b?"이(가) 돌려보냄":"")+"</small>",sb('data-tk="'+k+'"',"받기",1)+(g.b?"":sb('data-bk="'+k+'"',"돌려보내기")));}).join("")||'<div class="sk" style="margin-top:10px">받은 선물이 없다</div>');
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🌐 온라인</h2><div class="sk">내 아이디 <b>'+escHtml(ON.id)+'</b>'+(linked?"":' · <b style="color:#ff8fa3">연결 끊김</b>')+'</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px">'+[["f","친구"+(Q.length?" "+Q.length:"")],["a","동맹"+(AQ.length?" "+AQ.length:"")],["c","채팅"],["g","선물함"+(I.length?" "+I.length:"")]].map(([k,t])=>'<button class="dBtn'+(tab===k?" gold":"")+'" data-tb="'+k+'" style="margin:0;padding:10px 2px;text-align:center">'+t+'</button>').join("")+'</div><div id="onPan" data-v="'+tab+'">'+H+'</div>');
 const C=$("uiCard"),A=(s,f)=>C.querySelectorAll("["+s+"]").forEach(b=>b.onclick=()=>f(b.getAttribute(s),b));$("uiClose").onclick=closePanel;const[K1,K2]=tab==="a"?["allies/","areq/"]:["friends/","freq/"];A("data-tb",k=>{tab=k;panel();});
 A("data-ok",u=>(cutBy[u]=K1==="allies/",fb.up({[K1+uid+"/"+u]:true,[K1+u+"/"+uid]:true,[K2+uid+"/"+u]:null})).then(()=>toast("🤝 <b>"+nick(pub[u])+"</b>와(과) "+(K1==="allies/"?"동맹이":"친구가")+" 됐다",2400)).catch(oops));
 A("data-no",u=>fb.del(K2+uid+"/"+u).catch(oops));A("data-ad",ask);A("data-gf",pickGift);A("data-tk",(k,b)=>{b.disabled=true;take(k);});A("data-bk",(k,b)=>{b.disabled=true;back(k);});
 A("data-rm",(u,b)=>{if(b.dataset.s){cutBy[u]=1;fb.up({[K1+uid+"/"+u]:null,[K1+u+"/"+uid]:null}).catch(oops);return;}b.dataset.s=1;b.textContent=K1==="allies/"?"정말 끊기":"친구 끊기";});
 if($("onAddGo")){const go=async()=>{const id=$("onAdd").value.trim().toLowerCase();if(!/^[a-z0-9]{4,12}$/.test(id)){toast("아이디를 다시 확인해 줘",2000);return;}const u=await fb.get("ids/"+id).catch(()=>null);if(!u){toast("그런 아이디가 없다",2000);return;}if($("onAdd"))$("onAdd").value="";ask(u);};$("onAddGo").onclick=go;$("onAdd").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)go();};}
 if($("onSay")){const l=$("onLog");l.scrollTop=l.scrollHeight;$("onSayGo").onclick=talk;$("onSay").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)talk();};}}
const oops=e=>{console.warn("온라인",e);toast("지금은 안 된다. 잠시 뒤에 다시 해 줘",2200);};
function ask(u){if(u===uid){toast("내 아이디다",1800);return;}const a=tab==="a";if((a?allies:friends)[u]){toast(a?"이미 동맹이다":"이미 친구다",1800);return;}fb.set((a?"areq/":"freq/")+u+"/"+uid,fb.now()).then(()=>toast(a?"🤝 동맹을 신청했다. 상대가 수락하면 동맹이 된다":"👋 친구 신청을 보냈다",2200)).catch(oops);}
function talk(){const i=$("onSay"),m=cut(i.value,60);if(!m)return;if(Date.now()-chatT<1200)return;chatT=Date.now();i.value="";say=m;sayT=performance.now()+7000;last="";fb.set("chat/"+fb.key("chat"),{u:uid,n:me(),m,t:fb.now()}).catch(oops);}
function pickGift(to){const M=crewAll().filter(m=>m.k!=="jin"&&!m.j),L=Object.keys(RELICS).filter(rlHas);
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🎁 '+nick(pub[to])+'에게 선물</h2>'+hd("돈")+'<div class="sk">가진 돈 <b>'+wonKo(player.money)+'</b></div><div style="display:flex;gap:6px"><input id="onWon" aria-label="보낼 돈" inputmode="numeric" placeholder="보낼 돈 (만 원)" maxlength="9" '+IN+'>'+sb('id="onWonGo"',"보내기",1)+'</div>'+
  hd("용병")+(M.map((m,i)=>row("<b>"+tmName(m)+"</b> <small>"+escHtml(TM[m.k].gr||"")+"</small>",sb('data-m="'+i+'"',"보내기",1))).join("")||'<div class="sk">보낼 용병이 없다</div>')+(L.length?hd("유물")+L.map(k=>row("<b>"+RELICS[k].n+"</b>",sb('data-r="'+k+'"',"보내기",1))).join(""):""));
 $("uiClose").onclick=()=>{tab="f";panel();};const sure=(b,f)=>{if(b.dataset.s)return f();b.dataset.s=1;b.textContent="정말 보내기";};
 $("onWonGo").onclick=e=>{const v=Math.floor(+$("onWon").value.replace(/[^\d]/g,""))*10000;if(!(v>0)){toast("보낼 돈을 적어 줘",1800);return;}if(v>player.money){toast("돈이 부족하다",1800);return;}sure(e.currentTarget,()=>give(to,"money",v));};
 $("uiCard").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>sure(b,()=>{const m=M[+b.dataset.m];if(!crewAll().includes(m))return;give(to,"merc",mercOut(m),m);}));$("uiCard").querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>sure(b,()=>give(to,"relic",b.dataset.r)));}
/* ---------- 시작 ---------- */
document.head.append(el("div",'<style id="onHide"></style>'));titleUi();
const btn=el("div",'<button id="btnOnline"><i class="ui" style="--i:17"></i><span>온라인</span></button>');$("topBtns").prepend(btn);btn.onclick=()=>{if(ready&&mode==="play"){if(Object.keys(gifts).some(k=>!ONS.c.includes(k)))tab="g";else if(Object.keys(areq).length)tab="a";else if(Object.keys(freq).length)tab="f";panel();}};
if(!CFG)form("온라인은 아직 열리지 않았다");else{fb=window.FB(CFG,EMU);form("");$("onMsg").textContent="확인하는 중…";let first=true;fb.watch(async u=>{if(!first)return;first=false;if(!u){form("");return;}busy=true;try{await open(u);}catch(e){console.warn("온라인",e);ready=false;form(e&&e.ko||"접속하지 못했다. 다시 로그인해 줘");}busy=false;});}
setInterval(()=>{try{send();copTick();if(!ready||dead||mode!=="play")return;if(!safeT||player.dead)safeT=performance.now()+20000;if(performance.now()-zT>900){zT=performance.now();zoneTick();ownTick();}const p=me()+"|"+(player.level|0)+"|"+selChar;if(p!==pubSent&&linked){pubSent=p;fb.set("pub/"+uid,{n:me(),l:Math.max(1,player.level|0),c:selChar}).catch(()=>{pubSent="";});}
 if(linked&&ONS.o.length&&!fl)flush();if(Date.now()-cloudAt>CLOUD&&linked&&!cloudBusy){cloudAt=Date.now()-CLOUD+20000;cloud();}}catch(e){console.warn("온라인",e);}},SEND);
document.addEventListener("visibilitychange",()=>{if(document.hidden){cloud();}});addEventListener("pagehide",()=>{cloud();});
return{id:"",shield,shU,tk,rt,pay(k,v){paid["r_"+k]=v;},draw,mine,R,strike,aoe,fight,ghost,copGo,shot,foe,zn,zl,zBtn,zBind,raidGo,ask,get raid(){return raid;},set safe(v){safeT=v;},get st(){return{own,held,allies,areq,zones,uid,ready,dead,linked,cell,friends,freq,gifts,chat,pub,on,subs:Object.keys(subs),pcars:ghCar.size};},cloud,panel,give,take,back,flush};
})();
