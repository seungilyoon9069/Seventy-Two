/* 탈옥 난이도: 가만히 문만 때리는 사람 / 싸우며 가는 사람이 얼마나 걸리는지 레벨별로 */
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),er=[];
await Promise.all([['jail',1],['jail',60],['prison',1],['prison',60]].map(async([k,L])=>{const p=await(await b.newContext({viewport:{width:800,height:360},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>er.push(e.message));await p.goto('http://localhost:8123/demon/');await p.waitForFunction(()=>typeof startNewGame==='function');
console.log(await p.evaluate(async([k,L])=>{startNewGame();mode='play';closePanel();render=()=>{};loop.x=1;for(let i=1;i<L;i++){gainExp(player.level*60+1)}player.hp=player.maxhp;const lv=player.level;player.jailed=true;sentenceT=sentenceTotal=600;let sub=0,bell=0;const ps=prisonSubdue;prisonSubdue=function(){sub++;ps()};
 police.length=0;if(k==='prison'){enterPrison();}else{fixJailWall();jailPut();}
 const W=()=>k==='prison'?prisonCellDoor():jailWall();let t=0,td=0,tg=0,mx=0;const U=()=>{update(1/60);t+=1/60;mx=Math.max(mx,police.filter(q=>q.prisonGuard&&!q.dead).length)};
 const at=(x,y)=>{player.x=x;player.y=y};k==='prison'?at(prX(467),prY(222)):at(jx(893),jy(910));player.face=-Math.PI/2;if(k==='prison')player.face=Math.PI/2;
 while(!W().dead&&t<60&&player.jailed){closePanel();doAttackX();U();}
 td=t;const s1=sub;let out='';if(W().dead){if(k==='prison')at(prX(897),prY(76));
  while(player.jailed&&t<150&&sub===s1){closePanel();if(k==='prison'){player.face=-Math.PI/2;doAttackX();if(prisonDoor().dead)player.y-=3;}else{const g=police.filter(q=>q.prisonGuard&&!q.dead).sort((a,b)=>dist(a,player)-dist(b,player))[0];if(g&&dist(g,player)<80){player.face=Math.atan2(g.y-player.y,g.x-player.x);doAttackX();}else{const T=player.y>jy(745)?[jx(893),jy(735)]:[jx(1735),jy(655)],a=Math.atan2(T[1]-player.y,T[0]-player.x);player.x+=Math.cos(a)*3;player.y+=Math.sin(a)*3;}}U();if(t%1<1/60)await 0;}}
 return[k,'Lv'+lv,'체력 '+player.maxhp,'안쪽 문 '+(W().dead||!player.jailed?td.toFixed(1)+'초':'못 부숨 '+(W().hp/W().maxhp).toFixed(2)),player.jailed?'못 나감':'나감 '+(t-td).toFixed(1)+'초','제압 '+sub,'경비 최대 '+mx].join(' · ');
 function doAttackX(){if(typeof attack==='function')attack();else playerAttack();}},[k,L]));}));
console.log([...new Set(er)].join()||'오류 없음');await b.close()})()
