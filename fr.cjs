const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1300);
console.log(await p.evaluate(()=>{startNewGame();const o=[];const S=40;
for(const m of EXP_MTNS){const x0=Math.max(0,m.x-m.rx),y0=Math.max(0,m.y-m.ry),nx=Math.floor((Math.min(W,m.x+m.rx)-x0)/S),ny=Math.floor((Math.min(H,m.y+m.ry)-y0)/S);
const hb=Array(nx).fill(0);let best=[0];for(let j=0;j<ny;j++){for(let i=0;i<nx;i++){const x=x0+i*S,y=y0+j*S;const bad=onRoad(x,y,30)||BUILDINGS.some(b=>x>b.x-40&&x<b.x+b.w+40&&y>b.y-160&&y<b.y+b.h+40);hb[i]=bad?0:hb[i]+1;}
for(let i=0;i<nx;i++){let h=1e9;for(let k=i;k<nx;k++){h=Math.min(h,hb[k]);if(!h)break;const a=h*(k-i+1);if(a>best[0])best=[a,x0+i*S,y0+(j-h+1)*S,(k-i+1)*S,h*S];}}}
o.push(m.name+' '+[m.x,m.y,m.rx,m.ry]+' 빈네모 '+best.slice(1).map(Math.round));}
return o.join('\n')+'\nVX '+[EXP_VX_E,EXP_VX_S,EXP_HY_E,EXP_HY_S].map(a=>a.join()).join(' | ')+'\n'+JSON.stringify(EXP_HIGHWAYS)}));await b.close()})()
