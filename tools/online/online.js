/* 온라인: 계정, 온라인 저장, 친구, 선물, 채팅, 같은 서울에서 서로 보기. 싱글 게임과 저장이 완전히 다르다 */
"use strict";
const ON=(()=>{
const EMU=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&!window.FB_REAL,CFG=EMU?{apiKey:"demo",projectId:"demo-castle",databaseURL:"http://127.0.0.1:9000?ns=demo-castle-default-rtdb"}:window.FB_CONFIG;
const CELL=1500,SEND=333,CLOUD=180000,MAIL="@id.castle-online.app",G={money:"💰",merc:"⚔",relic:"🏺"};
let fb=null,uid="",ready=false,dead=false,linked=false,sid="",cell="",subs={},last="",lastAt=0,cloudAt=0,cloudBusy=null,say="",sayT=0,chatT=0;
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
 fb.on("friends/"+uid,v=>{friends=v||{};for(const f in friends)if(!fOff[f]){const a=fb.on("pub/"+f,q=>{pub[f]=q;redraw();}),b=fb.on("on/"+f,q=>{const was=on[f];on[f]=!!q;if(q&&was===false&&mode==="play")toast("🟢 <b>"+nick(pub[f])+"</b>이(가) 접속했다",2200);redraw();});fOff[f]=()=>{a();b();};}
  for(const f in fOff)if(!friends[f]){fOff[f]();delete fOff[f];}redraw();});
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
 if(cell){fb.bye("pos/"+cell+"/"+uid).cancel();fb.del("pos/"+cell+"/"+uid).catch(()=>{});}
 cell=c;last="";const want=[];if(c){fb.bye("pos/"+c+"/"+uid).remove();if(c[0]==="i")want.push(c);else{const[a,b]=c.split("_").map(Number);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)want.push((a+i)+"_"+(b+j));}}
 for(const k in subs)if(!want.includes(k)){subs[k]();delete subs[k];for(const[u,q]of R)if(q.cell===k)R.delete(u);}
 for(const k of want)if(!subs[k])subs[k]=fb.on("pos/"+k,v=>seen(k,v||{}));}
const N=(v,a,b)=>{v=+v;return isFinite(v)?Math.min(b,Math.max(a,v)):a;};
function seen(k,v){
 for(const[u,q]of R)if(q.cell===k&&!v[u])R.delete(u);
 for(const u in v){if(u===uid)continue;const p=v[u],x=N(p.x,0,W),y=N(p.y,0,H);let q=R.get(u);if(!q){q={x,y,walk:0,face:0};R.set(u,q);}
  if(Math.hypot(q.x-x,q.y-y)>700){q.x=x;q.y=y;}
  q.cell=k;q.tx=x;q.ty=y;q.tf=N(p.f,-7,7);q.c=N(p.c,0,CHAR_SHEETS.length-1)|0;q.n=cut(p.n,12)||"누군가";q.l=N(p.l,1,9999)|0;q.at=performance.now();
  const g=p.v===undefined?null:N(p.v,-2,999)|0;if(g!==q.v){q.v=g;q.car=null;if(g!==null)try{q.car=garageCar(g,x,y,q.tf);q.car.owned=q.car.bought=false;}catch(e){q.car=null;}}
  const s=cut(p.s,60);if(s!==q.s){q.s=s;q.st=performance.now()+7000;}}}
function send(){
 if(!ready||dead||mode!=="play"||!linked)return;const c=where();if(c!==cell)move(c);if(!c)return;
 const now=performance.now();if(say&&now>sayT)say="";const k=player.inCar,p={x:Math.round(k?k.x:player.x),y:Math.round(k?k.y:player.y),f:Math.round((k?k.angle:player.face)*100)/100,c:selChar,n:me(),l:player.level|0};
 if(k)p.v=k.gm!==undefined?k.gm:k.mi!=null&&isFinite(k.mi)?+k.mi:-1;if(say)p.s=say;
 const s=JSON.stringify(p);if(s===last)return;if(now-lastAt<(R.size?SEND-20:1900))return;last=s;lastAt=now;fb.set("pos/"+c+"/"+uid,p).catch(()=>{last="";});}
let dT=0;
function draw(L){const now=performance.now(),dt=Math.min(.1,(now-dT)/1000);dT=now;if(!R.size)return;let n=0;
 for(const[u,q]of R){const d=Math.hypot(q.tx-q.x,q.ty-q.y),k=1-Math.exp(-dt*7);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k;q.mv=d>3;if(q.mv)q.walk+=dt*Math.min(16,7+d*.06);let a=q.tf-q.face;a=Math.atan2(Math.sin(a),Math.cos(a));q.face+=a*Math.min(1,dt*12);
  if(!inView(q.x,q.y,130)||n++>24)continue;
  L.push({y:q.y+2,f:()=>{if(q.car){q.car.x=q.x;q.car.y=q.y;q.car.angle=q.face;drawCar(q.car);}else{pxEllipse(ctx,q.x,q.y+2,18,6,"rgba(20,24,16,.3)",BLOCK);drawSheet(q,CHAR_SHEETS[q.c],q.x,q.y,q.face,q.walk,q.mv,0,0,HUMAN_H,{noShadow:1});}
   const Y=q.y-(q.car?66:HUMAN_H*1.12+8);ctx.save();ctx.font="bold 11px Galmuri11,sans-serif";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="rgba(0,0,0,.8)";ctx.fillStyle=friends[u]?"#8ff0b0":"#ffffff";ctx.strokeText(q.n,q.x,Y);ctx.fillText(q.n,q.x,Y);
   if(q.s&&now<q.st)bub(q.x,Y-14,q.s);ctx.restore();}});}
 }
function bub(x,y,s){const T=[];for(let i=0;i<s.length;i+=16)T.push(s.slice(i,i+16));const w=Math.max(...T.map(t=>ctx.measureText(t).width))+14,h=T.length*14+7;ctx.fillStyle="rgba(255,250,238,.95)";ctx.fillRect(x-w/2,y-h,w,h);ctx.fillStyle="#1c1512";T.forEach((t,i)=>ctx.fillText(t,x,y-h+14+i*14));}
function mine(){if(say&&performance.now()<sayT&&!player.dead){ctx.save();ctx.font="bold 11px Galmuri11,sans-serif";ctx.textAlign="center";bub(player.x,player.y-HUMAN_H*1.12-22,say);ctx.restore();}}
/* ---------- 선물 ---------- */
const mercOut=m=>{const o={k:m.k};for(const k of["u","i","x"])if(m[k])o[k]=+m[k];return o;};
function mercFit(o){const D=TM[o&&o.k];if(!D||o.k==="jin")return"받을 수 없는 용병이다";const h=hgOf(),A=crewAll();if(A.length>=CREW_CAP+CREW_REST)return"용병 자리가 가득 찼다";
 if((D.nm||D.one)&&A.some(m=>m.k===o.k))return"이미 있는 용병이다";if(rvOf(o.k))return"다른 세력과 계약 중인 용병이다";if(D.ns&&gdNext(o.k)<0)return"이 용병은 더 데려올 수 없다";return"";}
const read=g=>{try{if(g.k==="money"){const v=Math.floor(+g.v);return v>0&&v<=1e13?v:null;}if(g.k==="relic")return RELICS[g.v]?g.v:null;if(g.k==="merc"){const o=JSON.parse(g.v);return TM[o.k]?{k:o.k,...(o.u?{u:1}:{}),...(o.x?{x:N(o.x,0,1e5)}:{}),...(o.i?{i:N(o.i,0,99)|0}:{})}:null;}}catch(e){}return null;};
const gName=(k,v)=>k==="money"?wonKo(v):k==="relic"?RELICS[v].n:tmName(v);
function put(k,v){ /* 내 게임에 넣는다. 돌려주는 말이 있으면 못 넣은 것 */
 if(k==="money"){player.money+=v;}
 else if(k==="relic"){if(rlHas(v))return"이미 가지고 있다";(story.rl||(story.rl={}))[v]=1;delete rlGone()[v];rlHp();}
 else{const e=mercFit(v);if(e)return e;const h=hgOf(),D=TM[v.k],m={z:-1,r:0,...v};if(D.ns&&(m.i===undefined||m.i>=D.ns.length||crewAll().some(q=>q.k===m.k&&(q.i||0)===(m.i||0))))m.i=gdNext(m.k);if(h.team.length<CREW_CAP)h.team.push(m);else h.bn.push(m);crewFix(h);tfMenT=0;}
 updateHUD();return"";}
async function give(to,k,v,raw){ /* 먼저 내 것에서 빼고 보낼 상자에 적어 저장한 뒤 보낸다. 중간에 꺼져도 다시 보내지고, 두 번 들어가지 않는다 */
 if(!friends[to]||dead)return;if(!linked){toast("📡 인터넷이 끊겨 있다. 잠시 뒤에 다시 보내 줘",2400);return;}
 if(ONS.o.length>=20)return;
 if(k==="money"){if(!(v>0)||player.money<v){toast("돈이 부족하다",2000);return;}player.money-=v;}
 else if(k==="relic"){if(!rlHas(v))return;delete story.rl[v];rlHp();}
 else{const h=hgOf(),L=h.team.includes(raw)?h.team:h.bn,i=L.indexOf(raw);if(i<0||raw.j)return;L.splice(i,1);h.n.my=h.team.length;crewFix(h);tfMenT=0;}
 const g={id:fb.key("gifts/"+to),to,k,v:k==="merc"?JSON.stringify(v):String(v)};ONS.o.push(g);saveGame(false);updateHUD();closePanel();toast("🎁 <b>"+nick(pub[to])+"</b>에게 <b>"+gName(k,v)+"</b> 보내는 중…",1800);
 await cloud();await flush(true);}
let fl=false;
async function flush(show){if(fl||dead||!linked||!ready||mode!=="play")return;fl=true;try{for(const g of ONS.o.slice()){let ok=1;try{await fb.set("gifts/"+g.to+"/"+g.id,{u:uid,k:g.k,v:g.v,t:fb.now()});}catch(e){ok=/permission/i.test(String(e&&(e.code||e.message)))?0:-1;}
   if(ok<0)break;
   if(!ok&&(await fb.get("friends/"+uid+"/"+g.to).catch(()=>1))){ONS.o.splice(ONS.o.indexOf(g),1);continue;} /* 아직 친구인데 막혔으면 이미 도착해 있는 선물이다 */
   ONS.o.splice(ONS.o.indexOf(g),1);const v=read(g);if(!ok){if(v!==null)put(g.k,v);toast("친구가 아니라서 선물이 돌아왔다",2600);}else if(show)toast("🎁 <b>"+nick(pub[g.to])+"</b>에게 선물을 보냈다",2600);saveGame(false);await cloud();}}finally{fl=false;}}
async function take(id){const g=gifts[id];if(!g||dead||!linked||mode!=="play")return;
 if(!ONS.c.includes(id)){const v=read(g);if(v===null){await fb.del("gifts/"+uid+"/"+id).catch(()=>{});return;}const e=put(g.k,v);if(e){toast("🎁 "+e,2600);return;}
  ONS.c.push(id);if(ONS.c.length>200)ONS.c.shift();saveGame(false);sCoin();toast("🎁 <b>"+gName(g.k,v)+"</b>을(를) 받았다!",2800);
  if(!await cloud()){redraw();return;}} /* 온라인 저장이 된 뒤에만 상자에서 지운다 */
 await fb.del("gifts/"+uid+"/"+id).catch(()=>{});redraw();}
async function back(id){const g=gifts[id];if(!g||ONS.c.includes(id))return;const k=fb.key("gifts/"+g.u);try{await fb.up({["gifts/"+g.u+"/"+k]:{u:uid,k:g.k,v:g.v,b:1,t:fb.now()},["gifts/"+uid+"/"+id]:null});toast("선물을 돌려보냈다",2000);}catch(e){toast("돌려보내지 못했다. 친구가 아니면 보낼 수 없다",2400);}}
/* ---------- 창 ---------- */
function ping(t){fresh=true;badge();if(mode==="play")toast(t,3000);}
function badge(){const n=Object.keys(freq).length+Object.keys(gifts).filter(k=>!ONS.c.includes(k)).length,b=$("btnOnline"),m=$("btnMenu");if(b)b.querySelector("span").textContent="온라인"+(n?" "+n:"");if(m)m.style.boxShadow=n?"0 0 0 2px #4ade80":"";}
const isOpen=()=>$("uiPanel").style.display==="flex"&&!!$("onPan");
function redraw(){badge();if(!isOpen()||$("onPan").dataset.v!==tab)return;const a=document.activeElement;if(a&&a.tagName==="INPUT"&&a.closest("#onPan")&&tab!=="c")return;if(tab==="c"){const l=$("onLog");if(l){l.innerHTML=log();l.scrollTop=l.scrollHeight;}return;}panel();}
const log=()=>chat.length?chat.map(q=>'<div style="margin:4px 0;word-break:break-word"><b style="color:'+(q.u===uid?"#ffe08a":friends[q.u]?"#8ff0b0":"#c9b899")+'">'+escHtml(cut(q.n,12))+'</b> '+escHtml(cut(q.m,60))+'</div>').join(""):'<div class="sk">아직 아무도 말하지 않았다</div>';
const row=(a,b)=>'<div style="display:flex;gap:6px;align-items:center;margin:6px 0;padding:8px;background:#14100e;border:2px solid #3a302a"><div style="flex:1;min-width:0;line-height:1.4;font-size:14px;overflow-wrap:anywhere">'+a+'</div>'+b+'</div>',sb=(d,t,g)=>'<button class="dBtn'+(g?" gold":"")+'" '+d+' style="width:auto;margin:0;padding:9px 11px;min-height:42px;text-align:center;flex:none">'+t+'</button>',hd=t=>'<div class="gradeTitle" style="color:#e2bd78;margin:12px auto 4px">'+t+'</div>';
function panel(){fresh=false;const F=Object.keys(friends).sort((a,b)=>(on[b]?1:0)-(on[a]?1:0)),Q=Object.keys(freq),I=Object.keys(gifts).filter(k=>!ONS.c.includes(k)),near=[...R].filter(([u])=>!friends[u]).slice(0,12);let H="";
 if(tab==="f"){H=(Q.length?hd("친구 신청")+Q.map(u=>row("<b>"+nick(pub[u])+"</b> Lv."+((pub[u]||{}).l|0),sb('data-ok="'+u+'"',"수락",1)+sb('data-no="'+u+'"',"거절"))).join(""):"")+
   hd("친구")+(F.map(u=>row((on[u]?"🟢":"⚫")+" <b>"+nick(pub[u])+"</b> <small>Lv."+((pub[u]||{}).l|0)+(on[u]?"":" · 접속 안 함")+"</small>",sb('data-gf="'+u+'"',"🎁 선물",1)+sb('data-rm="'+u+'" aria-label="친구 끊기"',"✕"))).join("")||'<div class="sk">아직 친구가 없다</div>')+
   hd("친구 추가")+'<div style="display:flex;gap:6px"><input id="onAdd" aria-label="친구 아이디" placeholder="친구 아이디" autocapitalize="off" autocomplete="off" spellcheck="false" maxlength="12" '+IN+'>'+sb('id="onAddGo"',"신청",1)+'</div>'+(near.length?hd("가까이 있는 사람")+near.map(([u,q])=>row("<b>"+escHtml(q.n)+"</b> Lv."+q.l,sb('data-ad="'+u+'"',"친구 신청"))).join(""):"");}
 else if(tab==="c")H='<div id="onLog" style="height:min(46vh,340px);overflow:auto;padding:8px;background:#14100e;border:2px solid #3a302a;font-size:14px;line-height:1.45;margin-top:8px">'+log()+'</div><div style="display:flex;gap:6px"><input id="onSay" aria-label="할 말" placeholder="할 말" maxlength="60" autocomplete="off" '+IN+'>'+sb('id="onSayGo"',"보내기",1)+'</div>';
 else H=(I.map(k=>{const g=gifts[k],v=read(g);return row((G[g.k]||"🎁")+" <b>"+(v===null?"알 수 없는 선물":gName(g.k,v))+"</b><br><small>"+nick(pub[g.u])+(g.b?"이(가) 돌려보냄":"")+"</small>",sb('data-tk="'+k+'"',"받기",1)+(g.b?"":sb('data-bk="'+k+'"',"돌려보내기")));}).join("")||'<div class="sk" style="margin-top:10px">받은 선물이 없다</div>');
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🌐 온라인</h2><div class="sk">내 아이디 <b>'+escHtml(ON.id)+'</b>'+(linked?"":' · <b style="color:#ff8fa3">연결 끊김</b>')+'</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px">'+[["f","친구"+(Q.length?" "+Q.length:"")],["c","채팅"],["g","선물함"+(I.length?" "+I.length:"")]].map(([k,t])=>'<button class="dBtn'+(tab===k?" gold":"")+'" data-tb="'+k+'" style="margin:0;padding:10px 2px;text-align:center">'+t+'</button>').join("")+'</div><div id="onPan" data-v="'+tab+'">'+H+'</div>');
 const C=$("uiCard"),A=(s,f)=>C.querySelectorAll("["+s+"]").forEach(b=>b.onclick=()=>f(b.getAttribute(s),b));$("uiClose").onclick=closePanel;A("data-tb",k=>{tab=k;panel();});
 A("data-ok",u=>fb.up({["friends/"+uid+"/"+u]:true,["friends/"+u+"/"+uid]:true,["freq/"+uid+"/"+u]:null}).then(()=>toast("🤝 <b>"+nick(pub[u])+"</b>와(과) 친구가 됐다",2400)).catch(oops));
 A("data-no",u=>fb.del("freq/"+uid+"/"+u).catch(oops));A("data-ad",ask);A("data-gf",pickGift);A("data-tk",(k,b)=>{b.disabled=true;take(k);});A("data-bk",(k,b)=>{b.disabled=true;back(k);});
 A("data-rm",(u,b)=>{if(b.dataset.s){fb.up({["friends/"+uid+"/"+u]:null,["friends/"+u+"/"+uid]:null}).catch(oops);return;}b.dataset.s=1;b.textContent="친구 끊기";});
 if($("onAddGo")){const go=async()=>{const id=$("onAdd").value.trim().toLowerCase();if(!/^[a-z0-9]{4,12}$/.test(id)){toast("아이디를 다시 확인해 줘",2000);return;}const u=await fb.get("ids/"+id).catch(()=>null);if(!u){toast("그런 아이디가 없다",2000);return;}if($("onAdd"))$("onAdd").value="";ask(u);};$("onAddGo").onclick=go;$("onAdd").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)go();};}
 if($("onSay")){const l=$("onLog");l.scrollTop=l.scrollHeight;$("onSayGo").onclick=talk;$("onSay").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)talk();};}}
const oops=e=>{console.warn("온라인",e);toast("지금은 안 된다. 잠시 뒤에 다시 해 줘",2200);};
function ask(u){if(u===uid){toast("내 아이디다",1800);return;}if(friends[u]){toast("이미 친구다",1800);return;}fb.set("freq/"+u+"/"+uid,fb.now()).then(()=>toast("👋 친구 신청을 보냈다",2200)).catch(oops);}
function talk(){const i=$("onSay"),m=cut(i.value,60);if(!m)return;if(Date.now()-chatT<1200)return;chatT=Date.now();i.value="";say=m;sayT=performance.now()+7000;last="";fb.set("chat/"+fb.key("chat"),{u:uid,n:me(),m,t:fb.now()}).catch(oops);}
function pickGift(to){const M=crewAll().filter(m=>m.k!=="jin"&&!m.j),L=Object.keys(RELICS).filter(rlHas);
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🎁 '+nick(pub[to])+'에게 선물</h2>'+hd("돈")+'<div class="sk">가진 돈 <b>'+wonKo(player.money)+'</b></div><div style="display:flex;gap:6px"><input id="onWon" aria-label="보낼 돈" inputmode="numeric" placeholder="보낼 돈 (만 원)" maxlength="9" '+IN+'>'+sb('id="onWonGo"',"보내기",1)+'</div>'+
  hd("용병")+(M.map((m,i)=>row("<b>"+tmName(m)+"</b> <small>"+escHtml(TM[m.k].gr||"")+"</small>",sb('data-m="'+i+'"',"보내기",1))).join("")||'<div class="sk">보낼 용병이 없다</div>')+(L.length?hd("유물")+L.map(k=>row("<b>"+RELICS[k].n+"</b>",sb('data-r="'+k+'"',"보내기",1))).join(""):""));
 $("uiClose").onclick=()=>{tab="f";panel();};const sure=(b,f)=>{if(b.dataset.s)return f();b.dataset.s=1;b.textContent="정말 보내기";};
 $("onWonGo").onclick=e=>{const v=Math.floor(+$("onWon").value.replace(/[^\d]/g,""))*10000;if(!(v>0)){toast("보낼 돈을 적어 줘",1800);return;}if(v>player.money){toast("돈이 부족하다",1800);return;}sure(e.currentTarget,()=>give(to,"money",v));};
 $("uiCard").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>sure(b,()=>{const m=M[+b.dataset.m];give(to,"merc",mercOut(m),m);}));$("uiCard").querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>sure(b,()=>give(to,"relic",b.dataset.r)));}
/* ---------- 시작 ---------- */
document.head.append(el("div",'<style id="onHide"></style>'));titleUi();
const btn=el("div",'<button id="btnOnline"><i class="ui" style="--i:17"></i><span>온라인</span></button>');$("topBtns").prepend(btn);btn.onclick=()=>{if(ready&&mode==="play"){if(Object.keys(gifts).some(k=>!ONS.c.includes(k)))tab="g";else if(Object.keys(freq).length)tab="f";panel();}};
if(!CFG)form("온라인은 아직 열리지 않았다");else{fb=window.FB(CFG,EMU);form("");$("onMsg").textContent="확인하는 중…";let first=true;fb.watch(async u=>{if(!first)return;first=false;if(!u){form("");return;}busy=true;try{await open(u);}catch(e){console.warn("온라인",e);ready=false;form(e&&e.ko||"접속하지 못했다. 다시 로그인해 줘");}busy=false;});}
setInterval(()=>{try{send();if(!ready||dead||mode!=="play")return;const p=me()+"|"+(player.level|0)+"|"+selChar;if(p!==pubSent&&linked){pubSent=p;fb.set("pub/"+uid,{n:me(),l:Math.max(1,player.level|0),c:selChar}).catch(()=>{pubSent="";});}
 if(linked&&ONS.o.length&&!fl)flush();if(Date.now()-cloudAt>CLOUD&&linked&&!cloudBusy){cloudAt=Date.now()-CLOUD+20000;cloud();}}catch(e){console.warn("온라인",e);}},SEND);
document.addEventListener("visibilitychange",()=>{if(document.hidden){cloud();}});addEventListener("pagehide",()=>{cloud();});
return{id:"",draw,mine,R,get st(){return{uid,ready,dead,linked,cell,friends,freq,gifts,chat,pub,on,subs:Object.keys(subs)};},cloud,panel,give,take,back,flush};
})();
