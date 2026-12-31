const{chromium}=require('playwright');const U='http://127.0.0.1:8123/online/',S=Date.now().toString(36).slice(-5);
(async()=>{const b=await chromium.launch(),E=[];
const mk=async(n,ph)=>{const c=await b.newContext(ph?{viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1200,height:760}}),p=await c.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>E.push(n+' '+e.message.slice(0,200)));p.on('console',m=>/온라인/.test(m.text())&&E.push(n+' '+m.text().slice(0,200)));await p.goto(U,{waitUntil:'load'});await p.waitForSelector('#onId',{timeout:20000});return p;};
const say=(k,v)=>console.log(k,JSON.stringify(v)),w=ms=>new Promise(r=>setTimeout(r,ms));
const up=async(p,id,nm,ch)=>{await p.fill('#onId',id);await p.fill('#onPw','pass12');await p.click('#onUp');await p.waitForSelector('#onOut',{timeout:20000});await p.fill('#nameInput',nm);await p.evaluate(c=>{selChar=c},ch);await p.click('#startBtn');await p.waitForFunction(()=>mode==='play');await p.evaluate(()=>{closePanel();const i=document.querySelector('#introScr');});};
const [A,B]=await Promise.all([mk('A'),mk('B',1)]);await A.screenshot({path:'shots/on-t1.png'});
const a='aa'+S,z='bb'+S;await Promise.all([up(A,a,'민수<b>',1),up(B,z,'영희',8)]);
await Promise.all([A,B].map(p=>p.evaluate(()=>{window.__q=setInterval(()=>{const o=$("uiPanel").style.display==="flex";if(o&&!$("onPan")&&!$("onWon"))closePanel();player.hp=player.maxhp},300)})));
await B.evaluate(()=>{player.x=1390;player.y=1450});await A.evaluate(()=>{player.x=1310;player.y=1450});await w(2500);
say('시작',await A.evaluate(()=>({lv:player.level,돈:player.money,cell:ON.st.cell,본사람:[...ON.R.values()].map(q=>[q.n,q.c,Math.round(q.x),q.y|0])})));
const C=async(p,q,n=1)=>{await w(120);for(let i=0;i<n;i++){const r=await p.evaluate(q=>{const e=document.querySelector(q);if(e)e.click();return e?0:$('uiCard').innerText.slice(0,260)+' | '+$('toast').textContent.slice(0,80)+JSON.stringify([ON.st.freq,ON.st.friends])},q);if(r!==0)throw Error(q+' 없음: '+r);await w(60)}};
// 친구
await A.evaluate(()=>{ON.panel()});await w(800);await A.fill('#onAdd',z);await A.click('#onAddGo');await w(700);
await B.evaluate(()=>ON.panel());await B.screenshot({path:'shots/on-f.png'});await C(B,'[data-ok]');await w(700);
say('친구',[await A.evaluate(()=>Object.keys(ON.st.friends).length+' '+Object.values(ON.st.pub).map(q=>q.n)),await B.evaluate(()=>Object.keys(ON.st.friends).length)]);
// 채팅
await C(A,'[data-tb=c]');await w(800);await A.fill('#onSay','안녕 <img src=x onerror=alert(1)> 반가워');await A.click('#onSayGo');await w(900);
await B.evaluate(()=>{closePanel()});await w(400);await B.screenshot({path:'shots/on-b.png'});say('채팅',await B.evaluate(()=>[ON.st.chat.map(q=>q.n+':'+q.m),[...ON.R.values()].map(q=>q.s)]));
await B.evaluate(()=>ON.panel());await C(B,'[data-tb=c]');await w(300);await B.screenshot({path:'shots/on-c.png'});
// 선물
await A.evaluate(()=>{closePanel();const h=hgOf();h.team.push({k:'merc',z:-1,r:0,u:1});(story.rl||(story.rl={})).jar=1;ON.panel()});await C(A,'[data-tb=f]');await C(A,'[data-gf]');await w(800);await A.screenshot({path:'shots/on-g.png'});
await A.fill('#onWon','300');await A.click('#onWonGo');await A.click('#onWonGo');await w(1500);
await A.evaluate(()=>ON.panel());await C(A,'[data-gf]');await C(A,'[data-m]',2);await w(1500);
await A.evaluate(()=>ON.panel());await C(A,'[data-gf]');await C(A,'[data-r=jar]',2);await w(1500);
say('보낸 뒤 A',await A.evaluate(()=>({돈:player.money,용병:crewAll().map(m=>m.k),유물:Object.keys(story.rl),상자:ONS.o.length})));
const m0=await B.evaluate(()=>player.money);await C(B,'[data-tb=g]');await w(300);await B.screenshot({path:'shots/on-gb.png'});
for(let i=0;i<3;i++){await B.evaluate(()=>{const b=document.querySelector('[data-tk]');if(b){const k=b.dataset.tk;b.click();ON.take(k)}});await w(1300);}
say('받은 뒤 B',await B.evaluate(m0=>({늘어난돈:player.money-m0,용병:crewAll().map(m=>m.k+(m.u||'')),유물:Object.keys(story.rl||{}),남은선물:Object.keys(ON.st.gifts).length,받은번호:ONS.c.length}),m0));
// 움직임, 차
await A.evaluate(()=>{closePanel();player.x=1330;player.y=1500;player.face=0});await w(900);say('움직임',await B.evaluate(()=>[...ON.R.values()].map(q=>[q.x|0,q.y|0])));
await A.evaluate(()=>{const c=garageCar(8,1330,1500,0);cars.push(c);player.inCar=c});await w(900);await B.evaluate(()=>closePanel());await w(400);await B.screenshot({path:'shots/on-car.png'});say('차',await B.evaluate(()=>[...ON.R.values()].map(q=>[q.v,!!q.car])));
await A.evaluate(()=>{player.inCar=null});
// 다른 기기
await A.evaluate(()=>{player.money=12345678;ON.cloud()});await w(1200);
const A2=await mk('A2',1);await A2.fill('#onId',a);await A2.fill('#onPw','wrong1');await A2.click('#onIn');await w(1200);say('틀린비번',await A2.textContent('#onMsg'));
await A2.fill('#onPw','pass12');await A2.click('#onIn');await A2.waitForSelector('#onOut',{timeout:20000});await w(600);await A2.screenshot({path:'shots/on-t2.png'});await A2.click('#continueBtn');await w(1500);
say('다른기기',await A2.evaluate(()=>({돈:player.money,이름:playerName,새로시작숨김:getComputedStyle($("startBtn")).display})));say('원래기기 멈춤',await A.evaluate(()=>[!!document.querySelector('#onDead'),saveGame(false)]));
await B.close();await w(800);say('B 나간뒤',await A2.evaluate(()=>[ON.R.size,Object.values(ON.st.on)]));
say('오류',E);await b.close();})().catch(e=>{console.log('실패',e.message.slice(0,500));process.exit(1)});
