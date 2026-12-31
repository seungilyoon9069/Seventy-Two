const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();
const P={...devices['iPhone 13']},C={viewport:{width:1280,height:720},deviceScaleFactor:1};
const run=async([n,o,act])=>{const x=await b.newContext(o),p=await x.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1300);
const r=await p.evaluate(async act=>{startNewGame();mode='play';closePanel();const w=ms=>new Promise(r=>setTimeout(r,ms));await w(400);document.head.insertAdjacentHTML('beforeend','<style>#toast{display:none!important}</style>');
if(act==='shop'){const B=BUILDINGS.find(b=>b.name==="🏎 포르쉐 청담");player.x=B.x+B.w/2;player.y=B.y+B.h+30;enterBuilding(B);}
if(act==='home'){enterInterior(homeDesc(PROPERTIES.find(h=>h.id==='home8'),9));}
if(act==='station'){const f=FACILITIES.find(f=>/subway|station|metro/.test(f.type));enterStation(f);}
if(act==='race'){openRace();raceStart(null,0);}
if(act==='conv'){const B=BUILDINGS.find(b=>buildingKind(b)==='conv');player.x=B.x+B.w/2;player.y=B.y+B.h+30;enterBuilding(B);}
if(act==='views'){const o=[];for(let i=0;i<3;i++){$("btnView").click();await w(200);o.push([VIEW_N[viewSize],PIX,+ZOOM.toFixed(2)]);}return JSON.stringify(o)+localStorage.getItem('castle-view');}
await w(1500);closePanel();return JSON.stringify([act,!!inInterior,!!inStation,!!race,+ZOOM.toFixed(2),PIX]);},act).catch(e=>'ERR '+e.message.slice(0,200));await p.waitForTimeout(300);console.log('view',n,r,er);await p.screenshot({path:'../w-'+n+'.png'});await x.close();};
const q=[];for(const a of ['shop','home','station','race','conv','views']){q.push([a+'P',P,a]);q.push([a+'C',C,a]);}await Promise.all([0,1,2,3].map(async()=>{while(q.length)await run(q.shift());}));
// 걷는 동안 한 장면 그리는 시간 (다른 시험이 끝난 뒤 따로 잰다)
for(const pg of ['old.html','','old.html','']){const x=await b.newContext(P),p=await x.newPage();await p.goto('http://localhost:8123/demon/'+pg);await p.waitForTimeout(1200);console.log('speed',pg||'new',await p.evaluate(async()=>{startNewGame();mode='play';closePanel();player.x=10600;player.y=9230;await new Promise(r=>setTimeout(r,2500));closePanel();let n=0,on=1;const t=performance.now();const f=()=>{n++;player.x+=2;if(on)requestAnimationFrame(f);};f();await new Promise(r=>setTimeout(r,2500));on=0;return 'fps '+Math.round(n/(performance.now()-t)*1000)+' mem '+Math.round((_bldBytes+_objBytes)/1048576)+'MB';}));await x.close();}
await b.close();})()
