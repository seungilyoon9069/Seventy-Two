const m=process.argv[2]==='m';require('./lib.cjs')(m?{width:844,height:390}:{width:1200,height:800},async p=>{
const S=n=>p.screenshot({path:'shots/r_'+n+'.jpg',type:'jpeg',quality:75});
console.log(await p.evaluate(async()=>{player.x=2600;player.y=1560;player.money=1e9;const h=hgOf();h.team=[];for(const k of ['lisa','merc','b3','c2']){h.team.push({k,z:-1,r:0,f:1});}h.n.my=4;await w(300);crewCall();await w(1200);
 cars=cars.filter(c=>Math.hypot(c.x-player.x,c.y-player.y)>500);const c=garageCar(3,player.x+110,player.y+230,0,null,null);c.x=2720;c.y=1790;cars.push(c);window.C=c;return '용병 '+tfMen('my').length+' 차 '+carLabel(c)}));
await S('0');await p.evaluate(()=>enterCar(C));await p.waitForTimeout(350);await S('1');
console.log(await p.evaluate(async()=>{const o=[];for(let i=0;i<8;i++){await w(400);o.push(crIn.length+"/"+tfMen('my').length)}return '타는 중 '+o.join(' ')+' 안내 '+($('prompt')||{}).textContent}));await S('2');
await p.keyboard.down('d');await p.waitForTimeout(2500);await p.keyboard.up('d');
console.log(await p.evaluate(()=>'달린 뒤 x '+(player.x|0)+' 탄 용병 '+crIn.length+' 거리 '+tfMen('my').length));await p.waitForTimeout(900);
await p.keyboard.press('KeyF');await p.waitForTimeout(500);
console.log(await p.evaluate(()=>'F 뒤 차 '+!!player.inCar+' 용병 '+tfMen('my').map(e=>Math.round(dist(e,player)))+' 안 '+crIn.length+' 차도 겹침 '+tfMen('my').map(e=>Math.round(Math.hypot(e.x-C.x,e.y-C.y)))));await S('3');
/* 바로 출발 */console.log(await p.evaluate(async()=>{enterCar(C);C.angle=0;keys.d=true;await w(1500);keys.d=false;const a=crIn.length;const m=hgOf().team[0];crewOrder(m,0);await w(300);const b=crIn.length;crewOrder(m,1);
 /* 차 폭발 */await w(300);explodeCar(C);await w(400);const c=[!!player.inCar,crIn.length,tfMen('my').length];
 /* 택시 */const t=garageCar(3,player.x,player.y+90,0,null,null);t.kind='taxi';t.driver=true;t.parked=false;cars.push(t);player.dead=false;startRide('taxi',{x:player.x+2500,y:1790,fare:1000,name:'시험',car:t});await w(2600);const d=[crIn.length,tfMen('my').length];return JSON.stringify({바로출발:a,내보냄:b,폭발:c,택시:d})}));
await p.keyboard.press('KeyF');await p.waitForTimeout(500);console.log(await p.evaluate(async()=>{const a=[!!ride,crIn.length,tfMen('my').length];
 /* 탱크 F */const k=cars.find(c=>c.kind==='tank');let t='탱크 없음';if(k){player.x=k.x+80;player.y=k.y;k.driver=false;k.parked=true;enterCar(k);t=!!player.inCar;}return JSON.stringify({택시내림:a,탱크:t})}));
await p.keyboard.press('KeyF');await p.waitForTimeout(300);console.log(await p.evaluate(()=>'탱크 내림 '+!player.inCar+' 용병 중복 '+(tfMen('my').length-new Set(tfMen('my').map(e=>e._mm)).size)));})
