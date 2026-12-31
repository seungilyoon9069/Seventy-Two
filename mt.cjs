const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1400,height:900},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1300);
await p.evaluate(()=>{startNewGame();mode='play';closePanel();player.maxhp=player.hp=99999;brawlT=outlawAt=gangT=1e9;document.querySelectorAll('#wrap>div').forEach(e=>e.style.visibility='hidden')});
console.log(JSON.stringify(await p.evaluate(()=>EXP_MTNS)));
const M=await p.evaluate(()=>EXP_MTNS.map(m=>[m.x,m.y]));
for(let i=0;i<Math.min(9,M.length);i++){await p.evaluate(([x,y])=>{player.x=x;player.y=y;cam.x=x;cam.y=y;closePanel()},M[i]);await p.waitForTimeout(1100);await p.screenshot({path:`shots/mt${i}.png`})}await b.close()})()
