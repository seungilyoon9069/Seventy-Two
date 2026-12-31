const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{startNewGame();const c=document.createElement('canvas'),s=1/14;c.width=W*s;c.height=H*s;const x=c.getContext('2d');x.fillStyle='#9c9';x.fillRect(0,0,c.width,c.height);x.scale(s,s);
x.fillStyle='#888';ROADS.forEach(r=>x.fillRect(r.x,r.y,r.w,r.h));x.fillStyle='#48f';hanRiverSolids().forEach(r=>x.fillRect(r.x,r.y,r.w,r.h));
if(typeof solids!=='undefined'){x.fillStyle='#f80';solids.forEach(r=>x.fillRect(r.x,r.y,r.w,r.h));}
x.fillStyle='#ff0';PARKING_BAYS.forEach(r=>x.fillRect(...r));BUILDINGS.forEach(b=>{x.fillStyle=buildingKind(b)==='home'||/아파트|빌라|캐슬/.test(b.name)?'#a5a':buildingKind(b)==='lobby'?'#36c':'#c33';x.fillRect(b.x,b.y,b.w,b.h);});
x.fillStyle='#000';x.font='260px sans-serif';for(let i=0;i<W;i+=2000)for(let j=0;j<H;j+=2000)x.fillText(i/1000+','+j/1000,i,j+250);
return c.toDataURL();});
require('fs').writeFileSync('../map.png',Buffer.from(r.split(',')[1],'base64'));await b.close();})()
