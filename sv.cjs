const{chromium}=require('playwright'),g=process.argv[2]||'demon';(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:390,height:780},isMobile:true,hasTouch:true,serviceWorkers:'block'}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,300)));
const go=async()=>{await p.goto('http://localhost:8123/'+g+'/');await p.waitForFunction(()=>typeof startNewGame==='function');await p.waitForTimeout(900)};
const info=()=>p.evaluate(()=>{const d=loadSaveData();return d?'Lv'+d.player.level+' '+d.player.money:'없음'});
await go();await p.evaluate(()=>{startNewGame();mode='play';closePanel();player.level=7;player.money=777;saveGame(true)});await p.waitForTimeout(400);console.log('저장',await info());
const wipe=f=>p.evaluate(f=>{window._noSave=true;(0,eval)(f)},f);
await wipe("localStorage.removeItem(SAVE_KEY);localStorage.removeItem(SAVE_BACKUP_KEY)");await go();console.log('다 사라짐 →',await info());
await wipe("localStorage.setItem(SAVE_KEY,'{깨짐');localStorage.setItem(SAVE_BACKUP_KEY,'{깨짐')");await go();console.log('깨짐 →',await info());
await p.evaluate(()=>{$("continueBtn").click()});await p.waitForTimeout(400);console.log('이어하기',await p.evaluate(()=>player.level+' '+player.money));
await p.evaluate(()=>{player.money=5;svAt=0;saveGame(true)});await p.waitForTimeout(300);
await p.evaluate(()=>{deleteSave();window._noSave=true});await go();console.log('스스로 지움 →',await info());
await p.evaluate(()=>openVault());await p.waitForTimeout(300);console.log('목록',await p.evaluate(()=>[...document.querySelectorAll('[data-v]')].map(b=>b.textContent).join(' / ')));await p.screenshot({path:'shots/sv.jpg',type:'jpeg',quality:75});
await p.evaluate(()=>{const B=document.querySelector('[data-v]');B.click()});const n=p.waitForNavigation();await p.evaluate(()=>{setTimeout(()=>document.querySelector('[data-v]').click(),10)});await n;await p.waitForFunction(()=>typeof startNewGame==='function');await p.waitForTimeout(500);console.log('되돌림 →',await info());
/* 용량이 꽉 찬 경우 */
await p.evaluate(()=>{$("continueBtn").click()});console.log('꽉 참',await p.evaluate(async()=>{let n=1<<20;while(n>64){try{localStorage.setItem('fill'+Math.random(),'x'.repeat(n))}catch(e){n>>=1}}player.money=4242;svAt=0;const r=saveGame(true);await new Promise(r=>setTimeout(r,400));const L=await svList();return r+' 창고 '+JSON.parse(L.find(o=>o.k==='now').raw).player.money}));
console.log(er.length?er:'오류 없음');await b.close()})()
