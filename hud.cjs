const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),x=await b.newContext({viewport:{width:411,height:765},deviceScaleFactor:2,isMobile:true,hasTouch:true}),p=await x.newPage();
await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1200);
await p.evaluate(()=>{for(const b of document.querySelectorAll('button'))if(/새로|시작/.test(b.textContent)&&b.offsetParent){b.click();break;}});await p.waitForTimeout(1200);
await p.evaluate(()=>{closePanel();player.money=50198880000;player.exp=30;kills;updateHUD();});await p.waitForTimeout(300);
console.log(await p.evaluate(()=>{const s=getComputedStyle($("statBox"));const q=e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.width,r.height].map(v=>+v.toFixed(1)).join()};return s.boxSizing+' '+s.borderWidth+' '+s.borderImageSource.slice(0,80)+' '+s.background.slice(0,200)+'\n'+['statBox','hpBar','hpTxt','infoBox','clock','minimap','btnMate','btnGm','objective','btnHome'].map(i=>i+' '+q($(i))).join('\n')}));
await p.screenshot({path:'shots/h.png',clip:{x:0,y:0,width:411,height:130}});await b.close();})()
