const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const run=async(dir)=>{const p=await b.newPage({viewport:{width:1000,height:800}});const er=[];p.on('pageerror',e=>er.push(e.message));
 await p.goto('http://localhost:8765/'+dir+'/',{waitUntil:'load'});await p.waitForTimeout(1500);
 const r=await p.evaluate(`(()=>{startNewGame();const o={n:SUPER_MODELS.length,last:SUPER_MODELS.slice(-3).map(m=>[m.name,m.g,m.won,m.hp,m.km,m.tough,m.road,m.imgs.U.complete,m.imgs.U.width]),spec:CAR_SPEC.length,garage:garage.map(g=>[garageName(g.m),g.car.x,g.car.y]),nan:SUPER_MODELS.filter(m=>!(m.road>=0)).length};
  dexCar="롤스로이스";codexShow(true);$("codex").style.display;return o;})()`);
 console.log(dir,JSON.stringify(r,null,0));
 await p.waitForTimeout(700);await p.screenshot({path:'../'+dir+'_codex.png'});
 await p.evaluate(`dexCar="부가티";codexShow(true);$("codexBody").scrollTop=99999`);await p.waitForTimeout(500);await p.screenshot({path:'../'+dir+'_bug.png'});
 if(dir==='demon'){
  const s=await p.evaluate(`(()=>{mode="play";saveGame(false);const d=JSON.parse(localStorage.getItem(SAVE_KEY));const had=d.drop1;delete d.drop1;d.garage=[];return{had,s:JSON.stringify(d),fns:[typeof loadGame,typeof applySave,typeof readSave]}})()`);
  console.log('drop1 saved',s.had,s.fns);require('fs').writeFileSync('../old.json',s.s);}
 console.log(dir,'errors',er);await p.close();};
await Promise.all(['demon','castle','castle2'].map(run));await b.close();})();
