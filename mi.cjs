const{chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({...devices['iPhone 13'],serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,400)));
await p.goto('http://localhost:8123/demon/');await p.waitForFunction(()=>typeof startNewGame==='function');
console.log(JSON.stringify(await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));startNewGame();mode='play';closePanel();setInterval(()=>{enemies.length=0;wanted=0;player.hp=player.maxhp},50);const o={};
const vis=()=>{const c=$('uiCard');c.scrollTop=c.scrollHeight;const x=[...c.querySelectorAll('#codexX,.panelX,#uiClose')].find(e=>{const r=e.getBoundingClientRect(),q=c.getBoundingClientRect();return r.height&&r.top>=q.top-4&&r.bottom<=q.bottom+4&&r.top>=0});return[c.scrollHeight>c.clientHeight+4,!!x]};
for(const[n,f]of[['도감',()=>openCodex()],['용병',()=>openMerc()],['변경내역',()=>typeof openChangelog==='function'?openChangelog():0],['주식',()=>typeof openStocks==='function'?openStocks():0]]){try{closePanel();f();await w(500);o[n]=vis().join()}catch(e){o[n]=''+e}}closePanel();
/* 용병 따라오기: 건물 뒤로 */
const g=(typeof guards!=='undefined'?guards:[]);o.g=g.length;return o})),er);await b.close()})()
