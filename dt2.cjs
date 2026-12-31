const {chromium}=require('playwright');const S=process.argv[2].split(',').map(Number);(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1,serviceWorkers:'block'});const p=await c.newPage();p.on('pageerror',e=>console.log('오류',e.message+(e.stack||'').split('\n')[1]));
await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
await p.evaluate(()=>{startNewGame();mode='play';closePanel();gameHour=()=>13;player.money=1e9;});
for(const s of S){const nm={1:'현대백화점 무역센터점',2:'현대백화점 판교점',3:'롯데백화점 본점',4:'신세계백화점 강남점',5:'갤러리아백화점 명품관',6:'AK플라자 백화점 분당점'}[s];
 await p.evaluate(nm=>{if(inInterior)exitInterior();closePanel();const b=BUILDINGS.find(b=>b.name===nm);player.x=b.x+b.w/2;player.y=b.y+b.h+40;interiorReturn={x:player.x,y:player.y};enterInterior({kind:buildingKind(b),name:b.name,shopKey:b.name+"|"+b.x+"|"+b.y});},nm);
 for(const f of [1,2,3,4,5,6,7]){
  const o=await p.evaluate(f=>{const R0=roomMap();if(f>1){inInterior.floor=f;pixTrim();makeInteriorNPCs(inInterior.kind,inInterior);}const R=roomMap();player.x=R.lift.x;player.y=R.lift.y+4;cam.x=player.x;cam.y=player.y;closePanel();
   const bad=[],K=R.k,pts=interiorPoints();if(f===1&&!pts.some(p=>/밖으로/.test(p.label)))bad.push('출구 없음');if(f>1&&pts.some(p=>/밖으로/.test(p.label)))bad.push('출구 있음');
   for(const q of pts){const path=clickPath(q.x,q.y,player),e=path[path.length-1]||player;if(Math.hypot(e.x-q.x,e.y-q.y)>q.r-4)bad.push(q.label+Math.round(Math.hypot(e.x-q.x,e.y-q.y)));}
   return placeName()+' 사람'+interiorNPCs.length+' 할일'+pts.length+(bad.length?' !! '+bad.join('/'):'');},f);
  await p.waitForFunction(()=>pixelRoom(roomMap().img),null,{timeout:8000});await p.waitForTimeout(500);
  console.log(s,f,o);await p.screenshot({path:`shots/d/${s}${f}.png`});}
}await b.close();})()
