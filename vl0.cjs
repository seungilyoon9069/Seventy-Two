const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1400,height:900}});await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);const L=await p.evaluate(()=>{startNewGame();mode='play';closePanel();
const out=[],Bs=[...BUILDINGS.map(b=>({x:b.x,y:b.y-(b.oh||0),r:b.x+b.w,b:b.y+b.h})),...PROPERTIES.map(homeBox).filter(Boolean).map(b=>({x:b.x,y:b.y,r:b.x+b.w,b:b.y+b.h}))],P=PROPS.map(q=>[q.x,q.y]);
const w=600,h=400;for(let y=400;y<9000;y+=60)for(let x=200;x<13000;x+=60){ // x..x+w, y..y+h 그림, 아래 90 앞마당
 if(Bs.some(b=>b.x<x+w+30&&b.r>x-30&&b.y<y+h+90&&b.b>y-30))continue;let ok=1;
 for(let i=0;i<=w&&ok;i+=40)for(let j=0;j<=h+40;j+=40){const a=x+i,c=y+j;if(isRoadAt(a,c)||onRoad(a,c,10)||isWaterAt(a,c)){ok=0;break;}}
 if(!ok)continue;player.x=x+w/2;player.y=y+h+60;const np=P.filter(q=>q[0]>x&&q[0]<x+w&&q[1]>y&&q[1]<y+h).length;out.push([x,y,placeName(),np]);}
return out});await b.close();const m={};for(const q of L)(m[q[2]]=m[q[2]]||[]).push([q[0],q[1],q[3]]);for(const k in m)console.log(k,m[k].length,JSON.stringify(m[k].filter((_,i)=>i%Math.ceil(m[k].length/6)==0)))})()
