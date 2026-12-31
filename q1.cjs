const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{startNewGame();const o={cars:{},b:[]};for(const k in CAR_BRANDS)o.cars[k]=CAR_BRANDS[k].filter(i=>i>=0).map(i=>garageName(i).replace(k,'').trim());
BUILDINGS.forEach((q,i)=>{const near=(dx0,dy0,dx1,dy1)=>0;
 // 양옆 여유: 다른 건물까지 거리
 let L=9999,R=9999,T=9999,B=9999;for(const z of BUILDINGS){if(z===q)continue;if(z.y<q.y+q.h&&z.y+z.h>q.y){if(z.x>=q.x+q.w)R=Math.min(R,z.x-q.x-q.w);if(z.x+z.w<=q.x)L=Math.min(L,q.x-z.x-z.w);}if(z.x<q.x+q.w&&z.x+z.w>q.x){if(z.y>=q.y+q.h)B=Math.min(B,z.y-q.y-q.h);if(z.y+z.h<=q.y)T=Math.min(T,q.y-z.y-z.h);}}
 o.b.push([i,q.name,q.x,q.y,q.w,q.h,buildingKind(q),L,R,T,B,typeof areaName==='function'?areaName(q.x,q.y):''].join('|'));});return o;});
console.log(JSON.stringify(r.cars));require('fs').writeFileSync('../blds.txt',r.b.join('\n'));console.log(r.b.length);await b.close();})()
