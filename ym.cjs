const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1400,height:900},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,300)));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
await p.evaluate(()=>{startNewGame();mode='play';closePanel();player.maxhp=player.hp=99999;brawlT=outlawAt=gangT=1e9;document.querySelectorAll('#wrap>div').forEach(e=>e.style.visibility='hidden')});
console.log(await p.evaluate(()=>{const f=(L,n)=>L.filter(o=>ymIn(o.x,o.y)).map(o=>[o.name||o.type||o.demon||o.k,Math.round(o.x),Math.round(o.y)].join()).slice(0,20);return JSON.stringify({b:f(BUILDINGS),fac:f(FACILITIES),pr:f(PROPS),c:f(CIRCLES),lamp:f(LAMPS).length,pole:f(POLES).length,tree:f(TREES).length,dec:f(DECOR).length,treeN:TREES.filter(o=>ymIn(o.x,o.y)).length,road:onRoad(29200,1000)||onRoad(30000,900),gz:GANG_ZONES.filter(z=>ymIn(z[1],z[2]))})}));
const P=[[28200,2100],[28900,2350],[29500,2250],[30000,2100],[30400,2450],[31134,2800],[30200,1500]];
for(let i=0;i<7;i++){await p.evaluate(([x,y])=>{gameT=0;player.x=x;player.y=y;cam.x=x;cam.y=y;closePanel();toast('')},P[i]);await p.waitForTimeout(1000);await p.screenshot({path:`shots/ym${i}.png`})}
await p.evaluate(()=>{const c=document.createElement('canvas');});
await b.close()})()
