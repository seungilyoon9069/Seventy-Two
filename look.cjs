const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1000,height:700}})).newPage();await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
const P=process.argv.slice(2).map(s=>s.split(',').map(Number));
await p.evaluate(()=>{startNewGame();mode='play';closePanel();gameHour=()=>13;});
for(let i=0;i<P.length;i++){await p.evaluate(([x,y])=>{player.x=x;player.y=y;cam.x=x;cam.y=y;closePanel();},P[i]);await p.waitForTimeout(1400);await p.evaluate(()=>{for(const e of document.body.querySelectorAll('*'))if(e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden';});await p.screenshot({path:'../shots/l'+i+'.png'});}await b.close();})()
