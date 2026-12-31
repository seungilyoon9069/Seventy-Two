const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1800);
console.log(await p.evaluate(()=>{const o={};
const pic=BUILDINGS.filter(b=>b.pic);o.그림=pic.length;o.다름=[...new Set(BUILDINGS.filter(b=>!b.zoo&&!dealerOf(b)&&!b.lux).map(b=>{let r=shopRoomKey({kind:buildingKind(b),name:b.name});r=r&&r.slice(5).replace('dump','snack');return (r||null)===(b.pic||null)?null:b.name+':'+r+'/'+b.pic}).filter(Boolean))];
const W={};pic.forEach(b=>{const k=Math.round(b.w/40)*40;W[k]=(W[k]||0)+1});o.폭=W;o.쉼터=LOTS.length;
o.도로덮음=pic.map(b=>[b.name,b.x,b.y,b.w,b.oh,Math.round(b.w*BLD_PIC[b.pic][1]/BLD_PIC[b.pic][0]*.955)]).filter(q=>{const top=BUILDINGS.find(b=>b.x===q[1]&&b.y===q[2]);const t=top.y+top.h-q[5];return rectOnRoad(q[1]+10,t+14,q[3]-20,30)}).length;
const hit=(x,y,w,h)=>rectOnRoad(x,y,w,h)||BUILDINGS.some(b=>x<b.x+b.w&&x+w>b.x&&y<b.y+b.h&&y+h>b.y-(b.oh?30:20))||PARKING_BAYS.some(r=>x<r[0]+r[2]&&x+w>r[0]&&y<r[1]+r[3]&&y+h>r[1])||FACILITIES.some(f=>x<f.x+(f.w||20)&&x+w>f.x&&y<f.y+(f.h||30)&&y+h>f.y)||LOTS[0].x<x+w&&LOTS[0].x+360>x&&LOTS[0].y<y+h&&LOTS[0].y+260>y;
const res={},cap={semi:240,one:240,two:240,three:270,jamsil:340},done=[];
for(const h of PROPERTIES.filter(h=>h.room)){const q=HOME_PIC[h.room];let best=null;for(let w=cap[h.room];w>=130;w-=10){const H=w*q[1]/q[0];for(let dy=-240;dy<=240;dy+=20)for(let dx=-300;dx<=300;dx+=10){const X=h.x+dx,Y=h.y+dy,x=X-w*q[2],y=Y+6-H,d=Math.hypot(dx,dy);if(best&&d+ (cap[h.room]-w)*2>=best.s)continue;if(hit(x-8,y,w+16,H+46))continue;best={s:d+(cap[h.room]-w)*2,v:[X,Y,w]};}}
 res[h.id]=best&&best.v;o[h.name]=[h.x,h.y,'→',best&&best.v];}
o.R=res;return JSON.stringify(o);}),er);await b.close();})()
