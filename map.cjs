const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:900}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>JSON.stringify({b:BUILDINGS.map((b,i)=>[i,b.name,Math.round(b.x),Math.round(b.y),Math.round(b.w),Math.round(b.h),buildingKind(b)]).filter(q=>q[2]>10000&&q[2]<12700&&q[3]>6700&&q[3]<9400),bays:PARKING_BAYS.filter(q=>q[0]>9800&&q[0]<12900&&q[1]>6500&&q[1]<9600),n:BUILDINGS.length})));await b.close();})()
