const {chromium}=require('playwright');const pg=process.argv[2]||'',phone=process.argv[3]==='phone';(async()=>{const b=await chromium.launch(),x=await b.newContext({viewport:phone?{width:844,height:390}:{width:1280,height:720},deviceScaleFactor:phone?2:1,hasTouch:phone,isMobile:phone,serviceWorkers:'block'}),p=await x.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/'+(pg.includes('/')?pg:'demon/'+pg));await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{startNewGame();mode='play';closePanel();const w=t=>new Promise(r=>setTimeout(r,t)),out={};
for(const[n,X,Y,h,v]of[['광화문',1300,2300,13,3],['청담',10400,8150,13,9],['청담밤',10400,8150,23,9],['동쪽',14000,3480,13,9],['운전세로',9700,9000,13,0]]){gameHour=()=>h;player.x=X;player.y=Y;await w(1200);closePanel();
 let on=1,k=0,u=0,rd=0,mx=0,last=0;const ou=update,or=render,L=[];update=function(){const t=performance.now();ou.apply(this,arguments);u+=performance.now()-t;};render=function(){const t=performance.now();or.apply(this,arguments);rd+=performance.now()-t;};
 const f=t=>{if(last)L.push(t-last);last=t;k++;if(v)player.x+=v;else player.y+=12;player.hp=player.maxhp;if(on)requestAnimationFrame(f);};requestAnimationFrame(f);const t0=performance.now();await w(3500);on=0;const d=performance.now()-t0;update=ou;render=or;L.sort((a,b)=>a-b);
 out[n]={fps:Math.round(k/d*1000),계산:+(u/k).toFixed(1),그리기:+(rd/k).toFixed(1),'느린1%':Math.round(L[L.length*.99|0])};}
return out;}).catch(e=>e.message);console.log(pg||'new',phone?'폰':'PC',JSON.stringify(r),er.slice(0,3));await b.close();})()
