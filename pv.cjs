const {chromium}=require('playwright'),fs=require('fs');(async()=>{const N=JSON.parse(fs.readFileSync('wk/names.json'));const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:900,height:900},deviceScaleFactor:2,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>console.log('오류',e.message));
await p.route(/folk8-n-/,r=>{const n=r.request().url().match(/folk8-n-(.*)-v1/)[1];r.fulfill({path:'wk/s/'+n+'.webp',contentType:'image/webp'});});
await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1800);
console.log(await p.evaluate(async N=>{startNewGame();mode='play';closePanel();
 for(const n of N){const k='n-'+n;FOLK8[k]={im:null,w:112,h:200,tall:182,base:6,n:1,a8:0,rows:["front","frontL","left","backL","back","backR","right","frontR"],at:[...Array(8)].map((_,i)=>[[0,i*200,112,200,0,0]])};FW_NONE.push(k);folkLoad(FOLK8[k],k);}
 await new Promise(r=>setTimeout(r,2500));return N.filter(n=>!FOLK8['n-'+n].ok)+' 못 읽음'},N));
// 걷는 그림 표
await p.evaluate(N=>{const c=document.createElement('canvas');c.width=1960;c.height=27*150/3+40;c.height=9*215;const o=ctx;ctx=c.getContext('2d');ctx.fillStyle='#8a9a86';ctx.fillRect(0,0,c.width,c.height);ctx.scale(2,2);
 N.forEach((n,i)=>{const X=(i%3)*326,Y=(i/3|0)*107;[Math.PI/2,Math.PI*.75,Math.PI,-Math.PI*.75,-Math.PI/2,-Math.PI/4,0].forEach((f,j)=>{const e={sprite:'n-'+n,x:0,y:0,vx:Math.cos(f)*60,vy:Math.sin(f)*60};drawFolk8(e,X+24+j*46,Y+98,f,j%2?1.57:4.71,true,0,0);});});ctx=o;window._c=c.toDataURL();},N);
fs.writeFileSync('shots/w27.png',Buffer.from((await p.evaluate(()=>_c)).split(',')[1],'base64'));
// 거리
await p.evaluate(N=>{player.x=1300;player.y=1180;cam.x=1300;cam.y=1180;enemies.length=0;citizens.length=Math.max(27,0);for(let i=0;i<27;i++){const c=citizens[i]=makeCitizen();c.sprite='n-'+N[i];c.x=1300+((i%7)-3)*95+(i/7|0)%2*40;c.y=1180+((i/7|0)-1.5)*115;c.zone={x0:1000,x1:1600,y0:900,y1:1450};c.tx=c.x+(Math.random()-.5)*500;c.ty=c.y+(Math.random()-.5)*400;c.wait=0;c.acc=null;}},N);
await p.waitForTimeout(1500);await p.evaluate(()=>closePanel());const R=[];fs.mkdirSync('wk/g',{recursive:true});for(let i=0;i<24;i++){await p.screenshot({path:'wk/g/'+String(i).padStart(2,0)+'.png'});}
await b.close();})()
