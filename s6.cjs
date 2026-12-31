const {chromium}=require('playwright');const O='/tmp/claude-0/s/015027925502/scratchpad/shots/';(async()=>{const b=await chromium.launch();
const job=async(part)=>{const x=await b.newContext({viewport:{width:1280,height:720},serviceWorkers:'block'}),p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
if(!part)console.log(await p.evaluate(()=>{const c={};TREES.forEach(t=>c[t.k]=(c[t.k]||0)+1);const z={};TREES.forEach(t=>{const q=expZoneAt(t.x,t.y);z[q]=(z[q]||0)+1});return JSON.stringify({n:TREES.length,c,z});}));
await p.evaluate(()=>{startNewGame();mode='play';});await p.waitForTimeout(500);
for(let i=part;i<12;i+=3){await p.evaluate(i=>{const h=i===6?22:13;gameHour=()=>h;const N=(f,x,y)=>TREES.filter(f).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0],k=n=>t=>t.k===n;
 const P=EXP_PARKS,m=EXP_MTNS[0],f=EXP_FIELDS[0],c=k=>({x:(k.x0+k.x1)/2,y:(k.y0+k.y1)/2});
 const l=[c(P[0]),PONDS[0]?{x:PONDS[0].x,y:PONDS[0].y+170}:c(P[1]),{x:P[2].x0+240,y:P[2].y0+120},{x:1300,y:2560},{x:1100,y:1450},{x:3000,y:5300},{x:3600,y:5600},{x:m.x,y:m.y+m.ry*.2},{x:m.x,y:m.y+m.ry-60},{x:f.x+300,y:f.y+100},{x:f.x-f.rx*.7,y:f.y-f.ry*.6},{x:470,y:4300}][i];
 player.x=l.x+(l.k?90:0);player.y=l.y+50;cam.x=player.x;cam.y=player.y;closePanel();},i);await p.waitForTimeout(1500);
 await p.evaluate(()=>{for(const e of document.body.querySelectorAll('*'))if(e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden';});await p.screenshot({path:O+'t'+i+'.png'});}};
await Promise.all([job(0),job(1),job(2)]);await b.close();})()
