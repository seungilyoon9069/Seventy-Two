// 지도: 끌기·두 손가락·가로 화면·작은 화면
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const er=[];
await Promise.all([[844,390,'land',true],[360,640,'small',true],[1400,850,'pc',false]].map(async([w,h,n,t])=>{const x=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:t?2:1,isMobile:t,hasTouch:t}),p=await x.newPage();p.on('pageerror',e=>er.push(n+e.message));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
await p.evaluate(()=>{startNewGame();mode='play';closePanel();});await p.waitForTimeout(700);await p.screenshot({path:`shots/m_${n}0.png`});await p.evaluate(()=>{$("minimap").click();document.querySelector('[data-z=in]').click();});await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const r=$("bigmap").getBoundingClientRect(),c=$("mapCard").getBoundingClientRect();return[r.left,r.top,r.width,r.height,c.top,c.bottom].map(Math.round)});const v0=await p.evaluate(()=>[mapV.x,mapV.y]);
await p.mouse.move(r[0]+r[2]*.5,r[1]+r[3]*.5);await p.mouse.down();await p.mouse.move(r[0]+r[2]*.3,r[1]+r[3]*.4,{steps:5});await p.mouse.up();await p.waitForTimeout(150);
const a=await p.evaluate(()=>[Math.round(mapV.x),Math.round(mapV.y),!!mapPick]);await p.mouse.click(r[0]+r[2]*.4,r[1]+r[3]*.4);await p.waitForTimeout(150);
console.log(n,h,'지도',r.join(),'끌기',v0.map(Math.round).join(),'→',a.join(),'찍기',await p.evaluate(()=>mapPick&&mapPick.label));await p.screenshot({path:`shots/m_${n}1.png`});}));console.log(er);await b.close();})()
