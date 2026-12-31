const {chromium}=require('playwright');const O='/tmp/claude-0/s/015027925502/scratchpad/shots/';(async()=>{const b=await chromium.launch();
const job=async(part)=>{const x=await b.newContext({viewport:{width:1280,height:720},serviceWorkers:'block'}),p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
if(!part)console.log(await p.evaluate(()=>{const c={};[...PROPS.filter(p=>p.type==='vending'),...FACILITIES.filter(f=>f.type==='trash')].forEach(t=>c[t.v]=(c[t.v]||0)+1);
 return JSON.stringify({c,road:PROPS.filter(p=>p.type==='vending'&&rectOnRoad(p.x,p.y,p.w,p.h,0)).length+FACILITIES.filter(p=>p.type==='trash'&&rectOnRoad(p.x,p.y,p.w,p.h,0)).length,trees:TREES.length});}));
await p.evaluate(()=>{startNewGame();mode='play';});await p.waitForTimeout(500);
for(let i=part;i<12;i+=3){await p.evaluate(i=>{const h=i===5?22:13;gameHour=()=>h;const V=PROPS.filter(p=>p.type==='vending'),T=FACILITIES.filter(f=>f.type==='trash'),wall=V.filter(p=>rectInBuilding(p.x,p.y,p.w,10));
 const l=[wall.filter(p=>p.v==='vend_ramen')[2],wall.filter(p=>p.v==='vend_ice')[3],wall.filter(p=>p.v==='vend_snack')[4],T.filter(f=>f.v==='bin_metro')[1],T.filter(f=>f.v==='bin_park')[6],V.filter(p=>!wall.includes(p))[40],{x:2600,y:9700,w:0,h:0},T.filter(f=>f.v==='bin_street').pop(),V[0],V[20],T.filter(f=>f.v==='bin_metro')[5],{x:3100,y:5240,w:0,h:0}][i];
 player.x=l.x+l.w/2+(i%2?70:-60);player.y=l.y+l.h+45;cam.x=player.x;cam.y=player.y;closePanel();},i);await p.waitForTimeout(1500);
 await p.evaluate(()=>{for(const e of document.body.querySelectorAll('*'))if(e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden';});await p.screenshot({path:O+'t'+i+'.png'});}};
await Promise.all([job(0),job(1),job(2)]);await b.close();})()
