const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();
const run=async([n,o,pg,act])=>{const x=await b.newContext(o),p=await x.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('http://localhost:8123/'+pg);await p.waitForTimeout(1500);
const r=await p.evaluate(async act=>{startNewGame();mode='play';player.x=10600;player.y=9230;closePanel();const w=ms=>new Promise(r=>setTimeout(r,ms));await w(1500);
if(act==='shop'){const b=BUILDINGS.find(b=>b.porsche);try{goPorsche(1)}catch(e){}}
if(act==='car'){const c=garageCar(82,10600,9290,0);cars.push(c);garage.push({m:82,car:c});enterCar(c);}
if(act==='day')gameHour=()=>13;
await w(1500);closePanel();const t0=performance.now();for(let i=0;i<15;i++)render();const ms=(performance.now()-t0)/15;return JSON.stringify({ZOOM:+ZOOM.toFixed(2),DPR,PIX,px:Math.round(84*ZOOM),jin:Math.round(102*ZOOM),ms:+ms.toFixed(1)});},act).catch(e=>'ERR '+e.message.slice(0,200));await p.waitForTimeout(500);console.log('view',n,r,er);await p.screenshot({path:'../v-'+n+'.png'});await x.close();};
const P={...devices['iPhone 13']},L={...devices['iPhone 13 landscape']},C={viewport:{width:1440,height:810},deviceScaleFactor:1};
const all=[['oldP',P,'demon/old.html'],['newP',P,'demon/'],['newL',L,'demon/'],['oldC',C,'demon/old.html'],['newC',C,'demon/'],['dayP',P,'demon/','day'],['shopP',P,'demon/','shop'],['carP',P,'demon/','car'],['shopC',C,'castle/','shop'],['pubP',P,'castle2/']];
const q=all.slice();await Promise.all([0,1,2,3].map(async()=>{while(q.length)await run(q.shift());}));await b.close();})()
