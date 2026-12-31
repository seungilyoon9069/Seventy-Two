const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),er=[];
await Promise.all(['prison','jail'].map(async kind=>{const p=await(await b.newContext({viewport:{width:1500,height:1100},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/demon/');await p.waitForFunction(()=>typeof startNewGame==='function');await p.evaluate(()=>{startNewGame();mode='play';closePanel()});await p.waitForTimeout(1500);
const r=await p.evaluate(k=>{const big=k==='prison';closePanel();player.jailed=true;player.jailT=0;sentenceT=sentenceTotal=900;if(big)enterPrison();else{fixJailWall();jailPut()}
 const C=big?collidePrison:collideJail,S=8,O=big?PRISON:JAIL;const ok=(x,y)=>{const e={x,y};C(e,18);return Math.hypot(e.x-x,e.y-y)<.6};
 const go=()=>{const a=Math.round(player.x/S),b=Math.round(player.y/S),seen=new Set([a+','+b]),q=[[a,b]],ex=[1e9,-1e9,1e9,-1e9];while(q.length){const[c,d]=q.pop(),X=(c*S-O.x)/O.k,Y=(d*S-O.y)/O.k;ex[0]=Math.min(ex[0],X);ex[1]=Math.max(ex[1],X);ex[2]=Math.min(ex[2],Y);ex[3]=Math.max(ex[3],Y);for(const[e,f]of[[1,0],[-1,0],[0,1],[0,-1]]){const K=(c+e)+','+(d+f);if(!seen.has(K)&&seen.size<60000&&ok((c+e)*S,(d+f)*S)){seen.add(K);q.push([c+e,d+f])}}}return ex.map(Math.round).join()+' 칸 '+seen.size};
 const o=[k,'처음 '+go()];if(big)prisonCellDoor().dead=true;else jailWall().dead=true;o.push('감방문 부숨 '+go());if(big){prisonDoor().dead=true;o.push('정문 부숨 '+go())}return o.join('\n')},kind);
console.log(r);await p.evaluate(()=>{prisonAlarm=0;police=[]});await p.evaluate(()=>{const J=JAIL,z=ZOOM;window.__z=1;});await p.waitForTimeout(1200);await p.screenshot({path:'shots/esc_'+kind+'.png'});
console.log(kind,await p.evaluate(()=>{const i=window._inter;return[player.jailed,player.prison,player.x|0,player.y|0,i&&i.label].join()}));}));
console.log(er.join()||'오류 없음');await b.close()})()
