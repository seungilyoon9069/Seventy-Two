const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),x=await b.newContext({viewport:{width:411,height:765},deviceScaleFactor:2,isMobile:true,hasTouch:true}),p=await x.newPage();const er=[];p.on('pageerror',e=>er.push(e.message+' '+(e.stack||'').split('\n')[1]));
await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1200);
await p.evaluate(()=>{for(const b of document.querySelectorAll('button'))if(/새로|시작/.test(b.textContent)&&b.offsetParent){b.click();break;}});await p.waitForTimeout(1000);
await p.evaluate(()=>{closePanel();player.money=1e9;const b=BUILDINGS.find(b=>/페라리/.test(b.name));player.x=b.x+100;player.y=b.y+b.h+60;interiorReturn={x:player.x,y:player.y};enterInterior({kind:buildingKind(b),name:b.name,shopKey:b.name+"|"+b.x+"|"+b.y});player.x+=60;player.y-=170;});
await p.waitForTimeout(1800);await p.evaluate(()=>closePanel());await p.waitForTimeout(300);await p.screenshot({path:'shots/f0.png'});
// 빙의 길안내: 안에서 누름, 근처에 아무도 없음
console.log(await p.evaluate(()=>{enemies=enemies.filter(e=>!(e.kind==="possessed"||e.kind==="lesser"));const L=storyList(),i=L.findIndex(s=>s.k==="demon");story.i=i;story.on=true;story.cur=0;story.q=0;updateHUD();const s=storyNow();const h=storyHud();storyNav("story");return s.k+' | '+h.slice(0,120)+' | '+(autoNav?autoNav.name+' '+Math.round(dist(autoNav.who,player))+' 길'+(autoNav.path?autoNav.path.length:'찾는중'):'없음')+' 실내'+!!inInterior;}));
let r;for(let i=0;i<22;i++){await p.waitForTimeout(1000);r=await p.evaluate(()=>[!!autoNav,(e=>e?Math.round(dist(e,player)):-1)(storySpot())]);if(!r[0])break;}console.log('도착',r);await p.evaluate(()=>closePanel());await p.screenshot({path:'shots/f1.png'});
console.log(er.join('\n')||'오류 없음');await b.close();})()
