const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:411,height:765},hasTouch:true,isMobile:true,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>console.log('오류',e.message));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1800);
console.log(await p.evaluate(()=>{startNewGame();mode='play';closePanel();let n=0;const o0=hurtPlayer;hurtPlayer=function(d,a){if(d===16)n++;};const out={};
 const c=cars.find(c=>!c.dead&&c!==player.inCar&&(c.h||0)>60);
 const run=(px,cx)=>{n=0;for(const q of cars)if(q!==c)q.dead=true;for(let y=-260;y<260;y+=12){player.x=px;player.y=1500;player.vx=player.vy=0;c.dead=false;c.x=cx;c.y=1500+y;c.angle=Math.PI/2;c.speed=260;update(1/60);}return n;};
 // 세종대로 x680~940
 out.인도5px=run(672,680+30);out.인도20px=run(660,680+30);out.차도=run(720,720);out.차크기=[c.w,c.h];return out;}));await b.close();})()
