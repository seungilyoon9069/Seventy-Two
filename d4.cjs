const {chromium}=require('playwright');const part=+process.argv[2],O='/tmp/claude-0/s/015027925502/scratchpad/shots/';(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:900,height:900},deviceScaleFactor:2,serviceWorkers:'block'}),p=await c.newPage();
await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1000);
const ks=await p.evaluate(()=>{startNewGame();viewSize=0;resize();gameHour=()=>13;return Object.keys(DEALER_OF).filter(k=>DEALER_OF[k].k!=='porsche');});await p.waitForTimeout(800);
const L=[[0,1],[1,1],[2,2],[11,1],[12,3],[15,1],[16,1],[7,1]];
const shot=async f=>{await p.evaluate(()=>{for(const e of document.body.querySelectorAll('*'))if(e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden';});await p.screenshot({path:O+f});};
for(let i=part;i<L.length;i+=4){const [k,h]=L[i];
 await p.evaluate(n=>{if(inInterior)exitInterior();const b=BUILDINGS.find(b=>b.name===n);player.x=b.x+b.w/2+120;player.y=b.y+b.h+40;cam.x=player.x;cam.y=player.y;},ks[k]);await p.waitForTimeout(1500);await shot('p'+i+'a.png');
 await p.evaluate(([n,h])=>{const b=BUILDINGS.find(b=>b.name===n);enterBuilding(b);if(h>1)goHall(h);const R=roomMap();player.x=R.w*.5;player.y=R.h*.55;collideInterior(player,15);cam.x=player.x;cam.y=player.y;},[ks[k],h]);await p.waitForTimeout(1300);await shot('p'+i+'b.png');}
await b.close();})()
