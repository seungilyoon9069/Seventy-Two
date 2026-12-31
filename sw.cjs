const [,,G,M]=process.argv,{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1000,height:700},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto(`http://localhost:8123/${G}/`);await p.waitForTimeout(1500);const ev=(f,a)=>p.evaluate(f,a),w=t=>p.waitForTimeout(t);
await ev(()=>{startNewGame();mode='play';closePanel();player.maxhp=player.hp=99999;brawlT=gangT=bankT=arsonT=1e9;outlawAt=1e9;enemies=[];player.money=3e9;window.TT=[];const o=toast;toast=(m,t)=>{TT.push(String(m).replace(/<[^>]+>/g,' '));o(m,t)};setInterval(()=>closePanel(),50);
 window.P=(x,y)=>{player.x=x;player.y=y;cam.x=x;cam.y=y};window.S=()=>{const e=enemies.find(e=>e.out);return JSON.stringify({e:e&&[e.x|0,e.y|0,e.crime&&e.crime.v.n,e._take||0,!!e._cuf],in:!!outIn,brk:crookLog.brk||0,sw:swOf(),money:player.money,dep:bank.dep})}});
if(M==='rob')for(const [n,x,y,d] of [['은행 광화문',2290,1650,0],['내 예금 강남',11388,9350,5e9],['내 집 골든',11380,8700,0],['정동',2612,3250,0],['한남',4240,6000,0],['잠실',16270,9000,0]]){
 await ev(([x,y,d])=>{P(x,y);police=[];enemies=[];outIn=null;bank.dep=d;story.sw=swLoad();outlawAt=0;window.B0=crookLog.brk||0},[x,y,d]);let ok=0,t=0;
 for(;t<26;t++){await w(1000);await ev(()=>{police=[]});if(await ev(()=>(crookLog.brk||0)>B0)){ok=1;break}}
 if(ok&&n==='은행 광화문'){await ev(()=>{const e=enemies.find(e=>e.out);cam.x=player.x=e.x;cam.y=player.y=e.y+70});await w(250);await p.screenshot({path:'shots/swo.png'});}
 console.log(n,ok,t+'초',await ev(()=>S()));
 if(n==='내 집 골든'||n==='내 예금 강남')console.log('  잡음',await ev(()=>{const e=enemies.find(e=>e.out),a=player.money+bank.dep;e.hp=1;damageEntity(e,9999,0,'enemy',true,player);return[player.money+bank.dep-a,JSON.stringify(swOf()),TT.slice(-2).join(' / '),jailed.filter(q=>q.name===outlawName).map(q=>Math.round(q.until-timeNow)),Math.round(outlawAt-timeNow)].join(' | ')}));
 await ev(()=>{jailed=[];outlawAt=1e9});}
if(M==='far'){await ev(()=>{P(29000,7000);outlawAt=0;Math._r=Math.random});let n=0;for(let i=0;i<12;i++){await ev(()=>{police=[];outlawAt=0;outFar=-999});await w(400);}
 console.log(await ev(()=>S()+' '+TT.filter(t=>/신창완/.test(t)).slice(0,3).join(' / ')));
 console.log('저장',await ev(()=>{const s=JSON.parse(JSON.stringify(storySave()));return JSON.stringify([s.sw,swLoad(s.sw),swLoad(null)])}));
 // 경찰 체포 → 탈옥
 console.log('체포',await ev(()=>{enemies=[];TT=[];const e=makeEnemy('city',player.x+300,player.y,'robber');e.out=1;e.title=outlawName;fkSet(e,'robber2');enemies.push(e);story.sw={h:3e7,b:2e7,t:Date.now()};const m=player.money;lawIn(e);return[player.money-m,JSON.stringify(swOf()),TT.join('/'),Math.round(jailed[0].until-timeNow)].join(' | ')}));
 for(let i=0;i<40&&!(await ev(()=>TT.some(t=>/또 탈옥/.test(t))));i++)await w(1000);console.log('탈옥',await ev(()=>TT.slice(-1)[0]+' 숨음 '+Math.round(outlawAt-timeNow)));}
if(M==='run'){ // 내가 뒤에서 끝까지 달려 쫓는다 + 시민·나를 안 건드리는지
 await ev(()=>{P(2290,1650);police=[];const e=makeEnemy('city',player.x+150,player.y+10,'robber');e.out=1;e.title=outlawName;e.hp=e.maxhp=420;fkSet(e,'robber2');e.ccd=99;enemies.push(e);window.M0=player.money});
 let ag=0;for(let i=0;i<20;i++){await w(500);ag+=await ev(()=>{police=[];const e=enemies.find(e=>e.out);return e&&(e.aggro||e.crime)?1:0})}
 console.log('가만히 있으면 덤빔',ag,'돈 변화',await ev(()=>player.money-M0));
 console.log('속도',await ev(()=>{const e={out:1,x:0,y:0};let s=0,l=0,n=0;for(let i=0;i<1050;i++){const v=outSpd(e,.01,0);s+=v;if(v<200)l++;n++}return[Math.round(s/n),(l/100).toFixed(1)+'초 숨참'].join()}));}
console.log(JSON.stringify(er));await b.close()})()
