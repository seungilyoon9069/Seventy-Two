const {chromium}=require('playwright');const dir=process.argv[2]||'demon',phone=process.argv[3]==='phone';(async()=>{const b=await chromium.launch(),c=await b.newContext(phone?{viewport:{width:390,height:780},hasTouch:true,isMobile:true,deviceScaleFactor:2,serviceWorkers:'block'}:{viewport:{width:1280,height:800},serviceWorkers:'block'}),p=await c.newPage();const err=[];p.on('pageerror',e=>err.push(e.message));p.on('response',r=>{if(r.status()>=400&&r.url().includes('localhost'))err.push(r.status()+r.url())});
await p.goto('http://localhost:8123/'+dir+'/');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{startNewGame();const out={bad:[],n:0,min:1e9};const S=staticSolids();
const D=Object.entries(DEALER_OF);out.count=D.length;out.gone=DEALER_GONE.size;player.money=9e11;
for(const [name,q] of D){const b=BUILDINGS.find(b=>b.name===name);if(!b){out.bad.push('없음 '+name);continue;}
 const others=BUILDINGS.filter(o=>o!==b&&o.x<b.x+b.w&&o.x+o.w>b.x&&o.y<b.y+b.h&&o.y+o.h>b.y);if(others.length)out.bad.push(name+' 겹침 '+others.map(o=>o.name));
 if(!q.k.startsWith('porsche')){const y=PARKING_BAYS.find(v=>v[0]===Math.round(b.x)+794&&Math.abs(v[1]-b.y-b.h+150)<2);if(!y)out.bad.push(name+' 칸 없음');else{const hit=S.filter(s=>s.x<y[0]+y[2]&&s.x+s.w>y[0]&&s.y<y[1]+y[3]&&s.y+s.h>y[1]);if(hit.length)out.bad.push(name+' 칸 막힘 '+JSON.stringify(hit[0]));
  const tr=TREES.filter(t=>t.x>y[0]-6&&t.x<y[0]+y[2]+6&&t.y>y[1]-6&&t.y<y[1]+y[3]+20);if(tr.length)out.bad.push(name+' 칸 나무 '+tr.length);}}
 // 문 앞
 const e={x:b.x+b.w/2,y:b.y+b.h+30};const x0=e.x,y0=e.y;collide(e,16);if(Math.hypot(e.x-x0,e.y-y0)>30)out.bad.push(name+' 문앞 막힘');
 player.x=x0;player.y=y0;enterBuilding(b);if(!inInterior){out.bad.push(name+' 못 들어감');continue;}
 const N=q.halls.length-1;const seen=new Set();
 for(let h=1;h<=N;h++){if(h>1)goHall(h);const R=roomMap();if(!R||!R.q){out.bad.push(name+h+' 방');continue;}out.n++;
  const step=12,ok=new Set(),st=[[Math.round(player.x/step),Math.round(player.y/step)]],key=a=>a[0]+','+a[1];
  const free=(gx,gy)=>{const o={x:gx*step,y:gy*step};const a=o.x,c=o.y;collideInterior(o,15);return Math.hypot(o.x-a,o.y-c)<3;};
  ok.add(key(st[0]));while(st.length){const a=st.pop();for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=[a[0]+i,a[1]+j];if(ok.has(key(n))||!free(n[0],n[1]))continue;ok.add(key(n));st.push(n);}}
  const P=[...ok].map(k=>k.split(',').map(v=>v*step)),pts=shopPoints(R);if(ok.size<120)out.bad.push(name+h+' 좁음 '+ok.size);
  for(const t of pts){const d=Math.min(...P.map(a=>Math.hypot(a[0]-t.x,a[1]-t.y)));if(d>t.r*.6)out.bad.push(name+h+' 못감 '+t.label+' '+Math.round(d));
   // 그 자리에서 이 안내가 가장 가깝게 뜨는가
   const best=P.filter(a=>{const l=pts.filter(u=>Math.hypot(u.x-a[0],u.y-a[1])<u.r).sort((u,v)=>Math.hypot(u.x-a[0],u.y-a[1])-Math.hypot(v.x-a[0],v.y-a[1]));return l[0]===t;}).length;out.min=Math.min(out.min,best);if(best<4)out.bad.push(name+h+' 가려짐 '+t.label+' '+best);}
  R.q.show.forEach(s=>{if(s[2]&&SUPER_MODELS.findIndex(m=>m.name===s[2])<0)out.bad.push(name+h+' 모델 '+s[2]);});
  R.q.go.forEach(g=>seen.add(g[2]));}
 if(seen.size<N)out.bad.push(name+' 이어짐');
 openCarShop();const l=[...document.querySelectorAll('[data-buycar]')].map(e=>+e.dataset.buycar);if(!l.length||l.some(m=>!dealerBrands(q).flatMap(z=>CAR_BRANDS[z]).includes(m)))out.bad.push(name+' 파는 차');
 if(garage.length<20){const g0=garage.length;const btn=document.querySelector('[data-buycar]:not([disabled])');btn&&btn.click();const c=garage[garage.length-1].car;const far=Math.hypot(c.x-b.x-b.w,c.y-b.y-b.h);if(garage.length!==g0+1||far>420)out.bad.push(name+' 산 차 '+Math.round(far));}else closePanel();
 if(q.k==='dl-ferrari'){goHall(3);saveGame(true);const s=loadSaveData();applySave(s);out.saved=inInterior&&inInterior.name+(inInterior.ph);}
 exitInterior();if(inInterior||Math.hypot(player.x-x0,player.y-y0)>60)out.bad.push(name+' 나가기');
 cars=cars.filter(c=>!c.bought);garage=[];}
const m=mapPlaces().filter(p=>p.k==='carshop').length;out.map=m;return out;});
console.log(dir,JSON.stringify(r,null,0),'오류',err.slice(0,5));await b.close();})()
