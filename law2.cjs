const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1000,height:700},deviceScaleFactor:1,serviceWorkers:'block'})).newPage();const er={};p.on('pageerror',e=>{const k=e.message+' '+(e.stack||'').split('\n')[1];er[k]=(er[k]||0)+1});
await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
await p.evaluate(()=>{startNewGame();mode='play';closePanel();});await p.waitForTimeout(2500);
for(let k=0;k<4;k++){await p.evaluate(()=>{[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/^확인$|^✕$/.test(b.textContent.trim())).forEach(x=>x.click());closePanel();});await p.waitForTimeout(250);}
const what=process.argv[2];
await p.evaluate(()=>{window.PX=1300;window.PY=640;});await p.evaluate(w=>{window.T=[];const n0=news;news=m=>{T.push('뉴스 '+m);n0(m)};const t0=toast;toast=(m,a)=>{T.push('알림 '+m);t0(m,a)};
 player.x=PX;player.y=PY;wanted=0;clashT=999;brawlT=9999;outlawAt=1e9;enemies.length=0;Object.keys(FOLK8).filter(k=>/^n-/.test(k)).forEach(k=>FOLK8[k].im||folkLoad(FOLK8[k],k));
 // 가짜 시간 가속: update를 직접 부른다
 hgOf().team=[];enemies.length=0;setInterval(()=>{enemies=enemies.filter(e=>!isCrew(e));if($('uiPanel').style.display==='flex'){[...document.querySelectorAll('#uiPanel button')].forEach(b=>/^확인$|^✕$/.test(b.textContent.trim())&&b.click());closePanel();}},200);window.near=(e,x,y)=>{e.x=x;e.y=y;return e;};
 if(w==='brawl'){const c=citizens.filter(c=>!c.npcId);near(c[0],PX-40,PY+70);near(c[1],PX+30,PY+70);c[0].act=c[1].act=null;brawlOn(c[0],c[1]);const q=police.filter(q=>!q.soldier).slice(0,2);near(q[0],PX+330,PY+60);near(q[1],PX-330,PY+40);q.forEach(q=>{q._go=c[0];q.path=null;q.patrol=null});window.A=c[0];window.B=c[1];}
 if(w==='out'){outlawAt=0;const q=police.filter(q=>!q.soldier).slice(0,3);window.Q=q;}
 if(w==='mix'){const r=makeEnemy('city',PX-40,PY+70,'robber'),d=makeEnemy('city',PX+30,PY+70,'drunk');enemies.push(r,d);brawlOn(r,d);const q=police.filter(q=>!q.soldier).slice(0,2);near(q[0],PX+330,PY+60);near(q[1],PX-330,PY+40);q.forEach(x=>x._go=r);window.A=r;window.B=d;}
},what);
if(what==='out'){await p.waitForTimeout(1200);await p.evaluate(()=>{const o=enemies.find(e=>e.out);if(o){near(o,PX,PY+60);Q.forEach((q,i)=>{near(q,PX+(i-1)*230,PY-130);q.path=null;});window.A=o;setInterval(()=>{if(enemies.includes(o)&&!o.dead){player.x=o.x+4;player.y=o.y+150;}},16);}});}
await p.evaluate(()=>{for(const n of document.querySelectorAll('body *'))if(!n.querySelector('canvas')&&n.tagName!=='CANVAS')n.style.visibility='hidden';const m=ctx.canvas;document.querySelectorAll('canvas').forEach(c=>{if(c!==m)c.style.visibility='hidden';});stealthT=1e9;});const S=[];const t0=Date.now();let i=0;const lim=+process.argv[3]||22000;while(Date.now()-t0<lim){const f='wk/l5/'+what+String(i).padStart(3,0)+'.jpg';const t=Date.now()-t0;await p.screenshot({path:f,type:'jpeg',quality:85});S.push(t);i++;
 if(i%12===0)console.log((t/1000).toFixed(1),await p.evaluate(()=>[A&&(A._cuf?'수갑':A._brw?'싸움':'-')+(A.hp|0),window.B&&(B._cuf?'수갑':B._brw?'싸움':'-')+(B.hp|0),'갇힘'+jailed.map(q=>q.name+q.why).join(','),mode,$('uiPanel').style.display].join(' ')));}
S.push(Date.now()-t0);fs.writeFileSync('wk/l5/'+what+'.txt',S.slice(0,-1).map((t,k)=>"file '"+what+String(k).padStart(3,0)+".jpg'\nduration "+((S[k+1]-t)/1000).toFixed(3)).join('\n'));
console.log(i,JSON.stringify(er),(await p.evaluate(()=>T.slice(0,8))).join('\n'));await b.close();})()
