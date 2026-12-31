const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),x=await b.newContext({viewport:{width:411,height:765},deviceScaleFactor:2,isMobile:true,hasTouch:true}),p=await x.newPage();const er=[];p.on('pageerror',e=>er.push(e.message+' '+(e.stack||'').split('\n')[1]));p.on('response',r=>{if(r.status()==404)er.push('404 '+r.url())});
await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
await p.evaluate(()=>{for(const b of document.querySelectorAll('button'))if(/새로|시작/.test(b.textContent)&&b.offsetParent){b.click();break;}});await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>mode+' '+ZOOM+' '+PIX));
await p.evaluate(()=>{closePanel();player.x=1300;player.y=1416;cam.x=player.x;cam.y=player.y;});await p.waitForTimeout(1500);await p.screenshot({path:'shots/n0.png'});
await p.evaluate(()=>{$("minimap").click();});await p.waitForTimeout(500);await p.screenshot({path:'shots/n1.png'});
await p.evaluate(()=>{document.querySelector('[data-z=me]').click();});await p.waitForTimeout(500);await p.screenshot({path:'shots/n2.png'});
const r=await p.evaluate(()=>{const r=$("bigmap").getBoundingClientRect();return[r.left+r.width*.3,r.top+r.height*.4]});await p.touchscreen.tap(r[0],r[1]);await p.waitForTimeout(400);await p.screenshot({path:'shots/n3.png'});
console.log(await p.evaluate(()=>JSON.stringify(mapPick)));
await p.evaluate(()=>{closeMapPick();$("minimap").click();closeMapPick();});
console.log(er.join('\n')||'오류 없음');await b.close();})()
