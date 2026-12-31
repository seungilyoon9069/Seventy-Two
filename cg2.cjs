require('./lib2.cjs')({width:1200,height:800},async p=>{console.log(await p.evaluate(async()=>{const K=1.7;const B=BUILDINGS.find(b=>b.name==='카지노');player.x=B.x+B.w/2;player.y=B.y+B.h+42;await w(500);nearestInteract().fn();await w(1200);
player.x=1000*K;player.y=930*K;await w(400);const o=[];o.push('계단 옆:'+((nearestInteract()||{}).label||'없음'));
clickGo=null;const hold=async(k,t)=>{keys[k]=true;const T=performance.now();while(performance.now()-T<t)await w(30);keys[k]=false;o.push(k+' '+(player.x/K|0)+','+(player.y/K|0));};
player.x=990*K;player.y=1030*K;await w(200);await hold('a',2200);o.push((nearestInteract()||{}).label);return o.join(' | ')}));await p.screenshot({path:'shots/cg2.jpg',type:'jpeg',quality:75})})
