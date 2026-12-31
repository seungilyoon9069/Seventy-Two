const{chromium}=require('playwright');const U='http://127.0.0.1:8123/online/',S=Date.now().toString(36).slice(-5);
(async()=>{const b=await chromium.launch(),E=[];
const mk=async(n,ph)=>{const c=await b.newContext(ph?{viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1200,height:760}}),p=await c.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>E.push(n+' '+e.message.slice(0,200)));p.on('console',m=>/온라인/.test(m.text())&&E.push(n+' '+m.text().slice(0,200)));await p.goto(U,{waitUntil:'load'});await p.waitForSelector('#onId',{timeout:20000});return p;};
const say=(k,v)=>console.log(k,JSON.stringify(v)),w=ms=>new Promise(r=>setTimeout(r,ms));
const up=async(p,id,nm,ch)=>{await p.fill('#onId',id);await p.fill('#onPw','pass12');await p.click('#onUp');await p.waitForSelector('#onOut',{timeout:20000});await p.fill('#nameInput',nm);await p.evaluate(c=>{selChar=c},ch);await p.click('#startBtn');await p.waitForFunction(()=>mode==='play');await p.evaluate(()=>{closePanel();const i=document.querySelector('#introScr');});};
const [A,B]=await Promise.all([mk('A'),mk('B',1)]);await A.screenshot({path:'shots/on-t1.png'});
const a='aa'+S,z='bb'+S;await Promise.all([up(A,a,'민수<b>',1),up(B,z,'영희',8)]);
await Promise.all([A,B].map(p=>p.evaluate(()=>{window.__q=setInterval(()=>{const o=$("uiPanel").style.display==="flex";if(o&&!$("onPan")&&!$("onWon"))closePanel();player.hp=player.maxhp},300)})));
await B.evaluate(()=>{player.x=1390;player.y=1450});await A.evaluate(()=>{player.x=1310;player.y=1450});await w(2500);
const C=async(p,q,n=1)=>{await w(120);for(let i=0;i<n;i++){const r=await p.evaluate(q=>{const e=document.querySelector(q);if(e)e.click();return e?0:$('uiCard').innerText.slice(0,260)+' | '+$('toast').textContent.slice(0,80)+JSON.stringify([ON.st.freq,ON.st.friends])},q);if(r!==0)throw Error(q+' 없음: '+r);await w(60)}};
// 친구
await A.evaluate(()=>{ON.panel()});await w(800);await A.fill('#onAdd',z);await A.click('#onAddGo');await w(700);
await B.evaluate(()=>ON.panel());await B.screenshot({path:'shots/on-f.png'});await C(B,'[data-ok]');await w(700);
say('친구',[await A.evaluate(()=>Object.keys(ON.st.friends).length+' '+Object.values(ON.st.pub).map(q=>q.n)),await B.evaluate(()=>Object.keys(ON.st.friends).length)]);

const ua=await A.evaluate(()=>ON.st.uid),ub=await B.evaluate(()=>ON.st.uid);
// 1 보내는 중 꺼짐: 상자에만 적히고 저장된 채 새로고침
await A.evaluate(ub=>{player.money-=1000000;ONS.o.push({id:'crash1',to:ub,k:'money',v:'1000000'});saveGame(false);return ON.cloud()},ub);await A.reload();await A.waitForSelector('#onOut');await w(500);await A.click('#continueBtn');await w(3000);
say('꺼졌다 켜도 보내짐',[await A.evaluate(()=>[player.money,ONS.o.length]),await B.evaluate(()=>Object.keys(ON.st.gifts))]);
// 2 받은 직후 꺼짐(상자에 아직 남음): 두 번 안 들어감
const m=await B.evaluate(()=>{ONS.c.push('crash1');const m=player.money;ON.take('crash1');return m});await w(700);say('두 번 안 받음',await B.evaluate(m=>[player.money-m,Object.keys(ON.st.gifts).length],m));
// 3 돌려보내기
await A.evaluate(ub=>{closePanel();ON.give(ub,'money',500000)},ub);await w(1500);await B.evaluate(()=>ON.back(Object.keys(ON.st.gifts)[0]));await w(900);await A.evaluate(()=>ON.take(Object.keys(ON.st.gifts)[0]));await w(1200);say('돌려받음 A돈',await A.evaluate(()=>player.money));
// 4 이미 있는 유물
await B.evaluate(()=>{story.rl={jar:1}});await A.evaluate(ub=>{story.rl={jar:1};ON.give(ub,'relic','jar')},ub);await w(1500);await B.evaluate(()=>ON.take(Object.keys(ON.st.gifts)[0]));await w(700);say('이미 있는 유물은 상자에 남음',await B.evaluate(()=>[Object.keys(ON.st.gifts).length,ONS.c.length]));
// 5 친구 끊긴 사이에 보냄 → 환불
await A.evaluate(ub=>{window.__f=ON.st.friends;player.money=5000000;ONS.o.push({id:'nof',to:'nobodyuid',k:'money',v:'700000'});player.money-=700000;return ON.flush()});await w(1200);say('못 보낸 선물 환불',await A.evaluate(()=>[player.money,ONS.o.length]));
// 6 차, 크기
await A.evaluate(()=>{const c=garageCar(8,1390,1530,0);cars.push(c);player.inCar=c;player.x=1390;player.y=1530});await w(1500);await B.evaluate(()=>{closePanel();player.x=1330;player.y=1470;cam.x=1330;cam.y=1470});await w(500);await B.screenshot({path:'shots/on-car.png'});
say('크기',await A.evaluate(async()=>{const c=await moveCode();return{저장KB:Math.round(c.code.length/1024)}}));say('fps',await B.evaluate(()=>window._fps));
say('오류',E);await b.close();})().catch(e=>{console.log('실패',e.message.slice(0,500));process.exit(1)});
