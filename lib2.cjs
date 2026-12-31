const{chromium}=require('playwright');module.exports=async(vp,fn)=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:vp,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,400)));
await p.goto('http://localhost:8123/demon/');await p.waitForFunction(()=>typeof startNewGame==='function');
await p.evaluate(()=>{window.w=t=>new Promise(r=>setTimeout(r,t));startNewGame();mode='play';closePanel();setInterval(()=>{if(window.noC)return;if(!window.keepE)enemies.filter(e=>!isCrew(e)).length&&(enemies=enemies.filter(e=>isCrew(e)));wanted=0;player.hp=player.maxhp;player.mp=player.maxmp;if($('uiPanel').style.display==='flex')closePanel()},30)});
await fn(p);console.log(er.length?er:'오류 없음');await b.close()}
