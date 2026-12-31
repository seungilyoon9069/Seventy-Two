// 렉: 느린 폰 흉내(4배 느리게)로 장면별 초당 그림 수와 가장 오래 걸리는 함수
const {chromium}=require('playwright');const[u,only]=process.argv.slice(2);(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:411,height:765},deviceScaleFactor:2,serviceWorkers:'block'})).newPage();const c=await p.context().newCDPSession(p);await p.goto('http://localhost:8123/demon/'+u);await p.waitForTimeout(2500);
await p.evaluate(()=>{startNewGame();mode='play';closePanel();gameHour=()=>13;player.hp=player.maxhp=1e9;});
const S={도심:[1300,1416],명동:[4460,3560],강남:[11180,8980],한강:[3350,5190]};
for(const k of only?[only]:Object.keys(S)){await p.evaluate(([x,y])=>{player.x=x;player.y=y;cam.x=x;cam.y=y;closePanel();},S[k]);await p.waitForTimeout(1800);await c.send('Profiler.enable');await c.send('Profiler.start');
const r=await p.evaluate(()=>new Promise(res=>{let n=0,t0=performance.now(),l=t0,mx=0,L=[];const f=()=>{const t=performance.now();L.push(t-l);l=t;if(t-t0<4000)requestAnimationFrame(f);else{L.sort((a,b)=>a-b);res([(L.length/(t-t0)*1000).toFixed(0)+'fps','중간'+L[L.length>>1].toFixed(0),'느린5%'+L[Math.floor(L.length*.95)].toFixed(0),'최대'+L[L.length-1].toFixed(0),'사람'+citizens.length+' 차'+cars.length+' 적'+enemies.length].join(' '));}};requestAnimationFrame(f);}));
const{profile:q}=await c.send('Profiler.stop');const self={},dt=q.timeDeltas,id={};q.nodes.forEach(n=>id[n.id]=n);let tot=0;q.samples.forEach((s,i)=>{const n=id[s].callFrame.functionName||'?';self[n]=(self[n]||0)+dt[i];tot+=dt[i];});
console.log(u||'새것',k,r,'|',Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,11).map(([n,t])=>n+' '+(t/tot*100).toFixed(1)).join(', '));}
await b.close();})()
