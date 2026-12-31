const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const run=async(n,vp,m)=>{const p=await(await b.newContext({viewport:vp,isMobile:m,hasTouch:m,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto('http://localhost:8123/demon/');await p.waitForFunction(()=>typeof startNewGame==='function');
await p.evaluate(()=>{startNewGame();mode='play';closePanel();setInterval(()=>{enemies.length=0;wanted=0;player.hp=player.maxhp},50);csV().ch=1e9;window._cr=cr;});
if(n!=='sim'){await p.evaluate(()=>{const o=Math.floor;csAct('hold')});await p.waitForTimeout(200);
 // 9명 꽉 찬 모습도 본다
 await p.evaluate(()=>{const f=[...document.querySelectorAll('#uiCard button')].find(b=>/1만 \/ 2만/.test(b.textContent));const r=Math.random;1&&(Math.random=()=>.95);f.click();setTimeout(()=>Math.random=r,30)});
 const t0=Date.now();for(;Date.now()-t0<30000;){await p.waitForTimeout(300);const r=await p.evaluate(()=>{const B=[...document.querySelectorAll('#csCtl button')].filter(b=>!b.disabled),c=B.find(b=>/^콜|^체크/.test(b.textContent));if(c&&document.querySelectorAll('#pkB .csK').length>=4&&0)return 1;if(/카지노 몫/.test($('csSay').textContent))return 1;if(c)c.click();const n=B.find(b=>/다음 판/.test(b.textContent));if(n)n.click();return 0});if(r)break}
 await p.screenshot({path:'shots/hd_'+n+'.jpg',type:'jpeg',quality:80});}
else{await p.evaluate(()=>{cs.T=0;const st=window.QQ={h:0,n:{},flop:[],bad:0,vp:0,seen:0};csAct('hold');});await p.waitForTimeout(200);
 await p.evaluate(()=>{const f=[...document.querySelectorAll('#uiCard button')].find(b=>/1만 \/ 2만/.test(b.textContent));f.click();cs.T=0;let lastB=0;setInterval(()=>{const B=[...document.querySelectorAll('#csCtl button')].filter(b=>!b.disabled);const n=B.find(b=>/다음 판|다시/.test(b.textContent));const k=document.querySelectorAll('#pkB .csK').length;if(n){QQ.h++;const q=document.querySelectorAll('.csPk .st:not(.em)').length;QQ.n[q]=(QQ.n[q]||0)+1;const sh=document.querySelectorAll('.csPk .st:not(.em):not(.fo)').length;QQ.flop.push([k,sh]);if(k===5&&sh>1)QQ.seen++;n.click();return}const c=B.find(b=>/^체크/.test(b.textContent))||B.find(b=>/^폴드/.test(b.textContent));if(c)c.click()},2)});
 await p.waitForTimeout(40000);console.log(await p.evaluate(()=>{const F=QQ.flop;return JSON.stringify({판:QQ.h,인원:QQ.n,플랍없이끝:F.filter(f=>f[0]===0).length,끝까지:QQ.seen,평균남은:F.filter(f=>f[0]===5).reduce((a,f)=>a+f[1],0)/F.filter(f=>f[0]===5).length,내칩:csV().ch,pk:csV().pk})}))}
console.log(n,er)};
await run('m',{width:390,height:844},true);await b.close()})()
