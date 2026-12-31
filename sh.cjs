const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:900,height:600},deviceScaleFactor:2,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1300);
await p.evaluate(()=>{startNewGame();mode='play';closePanel();player.maxhp=player.hp=99999;brawlT=outlawAt=gangT=1e9;nightFactor=()=>0;document.querySelectorAll('#wrap>div').forEach(e=>e.style.visibility='hidden');setInterval(()=>{followers=[];closePanel()},30)});
const P=[[28230,2120],[29500,2290],[30150,2130],[31000,2790]];
for(let i=0;i<4;i++){await p.evaluate(([x,y])=>{player.x=x;player.y=y;cam.x=x;cam.y=y},P[i]);await p.waitForTimeout(1100);await p.screenshot({path:`shots/sh${i}.png`})}
const fps=await p.evaluate(()=>new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t>2000?r(Math.round(n/2)):requestAnimationFrame(f)};f()}));console.log('fps',fps);
await b.close()})()
