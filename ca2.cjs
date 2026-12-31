const{chromium,devices}=require('playwright');const M=process.argv[2];(async()=>{const b=await chromium.launch(),p=await(await b.newContext({...(M==='pc'?{viewport:{width:1200,height:900}}:devices['iPhone 13']),serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,400)));p.on('console',m=>/카지노/.test(m.text())&&er.push(m.text().slice(0,300)));
await p.goto('http://localhost:8123/demon/');await p.waitForFunction(()=>typeof startNewGame==='function');
await p.evaluate(()=>{startNewGame();mode='play';closePanel();setInterval(()=>{enemies.length=0;wanted=0;player.hp=player.maxhp},50)});
const wt=t=>p.waitForTimeout(t),sh=n=>p.screenshot({path:`shots/cg-${M}-${n}.png`}),spot=(...a)=>p.evaluate(L=>L.forEach(s=>{const e=document.querySelector(`[data-s="${s}"]`);e.click();e.click()}),a),go=()=>p.evaluate(()=>document.getElementById('csGo').click()),ov=()=>p.evaluate(()=>{const c=$('uiCard'),t=$('csT');return[c.scrollWidth-c.clientWidth,t.scrollWidth-t.clientWidth,c.scrollHeight,c.clientHeight].join()}),q=i=>p.evaluate(i=>{const b=document.querySelector(`#csCtl [data-q="${i}"]`);b&&b.click()},i),op=async k=>{await p.evaluate(k=>{closePanel();cs.T=.35;csAct(k)},k);await wt(800)};const o={};
const G=process.argv[3].split(',');for(const k of G){await op(k);
 if(k==='bj'){await spot('m');await go();await wt(1700);await sh('bj');}
 if(k==='bac'||k==='vip'){await spot('p','t');o[k]=await ov();await go();await wt(2200);await sh(k);}
 if(k==='rou'){const bx=await p.locator('#rlB').boundingBox();for(const[u,v]of M==='pc'?[[3.5,1.5],[6,2],[1.5,-1.5],[-.5,1.5]]:[[3.5,1.5],[6,2],[1.5,-1.5],[-.5,1.5]]){const X=M==='pc'?bx.x+(u+1)/14*bx.width:bx.x+(v+2)/5*bx.width,Y=M==='pc'?bx.y+(3-v)/5*bx.height:bx.y+(u+1)/14*bx.height;await p.evaluate(([X,Y])=>document.getElementById('rlB').onclick({clientX:X,clientY:Y}),[X,Y]);}o.rou=await ov()+JSON.stringify(await p.evaluate(()=>cs.b));await sh('rou');await go();await wt(2600);await sh('rou2');}
 if(k==='big'){await spot('w0','w4');await sh('big');}
 if(k==='sic'){await spot('big','t3','x1-2','n9');await sh('sic');await go();await wt(1600);}
 if(k==='crap'){await spot('pass','field');await go();await wt(1800);await sh('crap');}
 if(k==='tri'){await spot('a','p');await go();await wt(1000);await sh('tri');await q(0);await wt(1500);}
 if(k==='ken'){await p.evaluate(()=>document.getElementById('knA').click());await spot('m');await go();await wt(2200);await sh('ken');}
 if(k==='slot'){await q(1);await wt(1800);await sh('slot');}
 if(k==='hold'){await q(0);for(let i=0;i<14;i++){await wt(300);if(await p.evaluate(()=>!!document.querySelector('#pkR')))break;}await sh('hold');for(let i=0;i<9;i++){await q(1);await wt(500);}await sh('hold2');}
 if(k==='cage'||k==='bar'){await sh(k);continue;}
 o[k]=await ov();}
console.log(M,JSON.stringify(o),er);await b.close()})()
