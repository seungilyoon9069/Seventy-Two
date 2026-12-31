const {chromium}=require('playwright');const O='/tmp/claude-0/s/015027925502/scratchpad/shots/';(async()=>{const b=await chromium.launch();
const job=async(part)=>{const x=await b.newContext({viewport:{width:1280,height:720},serviceWorkers:'block'}),p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
if(!part)console.log(await p.evaluate(()=>{const c={};TREES.forEach(t=>c[t.k]=(c[t.k]||0)+1);const z={};TREES.forEach(t=>{const q=expZoneAt(t.x,t.y);z[q]=(z[q]||0)+1});return JSON.stringify({n:TREES.length,c,z});}));
await p.evaluate(()=>{startNewGame();mode='play';});await p.waitForTimeout(500);
for(let i=part;i<12;i+=3){await p.evaluate(i=>{const h=i===5||i===9?22:13;gameHour=()=>h;const N=(f,x,y)=>TREES.filter(f).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0],k=n=>t=>t.k===n;
 const l=[N(k('ginkgo1'),10400,8250),N(k('cherry1'),10400,8250),{x:1300,y:1450},N(k('plane'),12000,8000),N(k('pine1'),9000,8000),N(k('cherry2'),3000,5700),{x:2600,y:9500},{x:1300,y:2700},{x:19800,y:4350},N(k('ginkgo3'),14000,3400),{x:EXP_PARKS[0].x0+160,y:EXP_PARKS[0].y0+220},{x:3300,y:5250}][i];
 player.x=l.x+(l.k?90:0);player.y=l.y+50;cam.x=player.x;cam.y=player.y;closePanel();},i);await p.waitForTimeout(1500);
 await p.evaluate(()=>{for(const e of document.body.querySelectorAll('*'))if(e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden';});await p.screenshot({path:O+'t'+i+'.png'});}};
await Promise.all([job(0),job(1),job(2)]);await b.close();})()
