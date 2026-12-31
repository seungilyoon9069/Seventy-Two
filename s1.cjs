const {chromium}=require('playwright');const O='/tmp/claude-0/s/015027925502/scratchpad/shots/';(async()=>{const b=await chromium.launch();
const job=async(part)=>{const x=await b.newContext({viewport:{width:1280,height:720},serviceWorkers:'block'}),p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1200);
if(!part)console.log(await p.evaluate(()=>JSON.stringify({lamps:LAMPS.length,poles:POLES.length,wires:POLES.filter(p=>p.nx).length,k:[1,2,3].map(i=>LAMPS.filter(l=>l.k==='lamp'+i).length)})));
await p.evaluate(()=>{startNewGame();mode='play';});await p.waitForTimeout(600);
for(let i=part;i<8;i+=2){await p.evaluate(i=>{const h=i%4>1?23:13;gameHour=()=>h;const P=POLES.filter(p=>p.nx),near=(L,x,y)=>L.slice().sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
 const l=[near(P,10400,8250),near(P,3000,2000),near(P,12800,7050),near(P,4500,4800),near(LAMPS,10400,7950),near(LAMPS.filter(l=>l.f<0),9900,8600),near(LAMPS.filter(l=>l.k==='lamp1'),1300,2300),near(P,14200,3440)][i];
 player.x=l.x+(i===7?5:120);player.y=l.y+(i===7?-40:20);cam.x=player.x;cam.y=player.y;closePanel();},i);await p.waitForTimeout(1500);
 await p.evaluate(()=>{for(const e of document.body.querySelectorAll('*'))if(e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden';});await p.screenshot({path:O+'s'+i+'.png'});}};
await Promise.all([job(0),job(1)]);await b.close();})()
