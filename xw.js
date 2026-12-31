/* ===== 횡단보도: 큰길마다 촘촘히 두고, 사람들은 신호와 오는 차를 보고 건넌다 =====
   v: 남북 길을 동서로 건넌다. h: 동서 길을 남북으로 건넌다 */
const XW=[],XWN=[];
(function(){
 const add=(ax,x,y,l,nw)=>{const q={ax,x,y,a:ax==="v"?{x:x-l/2,y}:{x,y:y-l/2},b:ax==="v"?{x:x+l/2,y}:{x,y:y+l/2}};XW.push(q);if(nw)XWN.push(q);return q;};
 const X=[...EXP_VX_E],XS=[...EXP_VX_S,...EXP_VX_E],cross=(x,y)=>{if(ymX(x,y))return;add("v",x,y-149,304);add("v",x,y+149,304);add("h",x-155,y,304);add("h",x+155,y,304);};
 X.forEach(x=>EXP_HY_E.forEach(y=>cross(x,y)));XS.forEach(x=>EXP_HY_S.forEach(y=>cross(x,y)));
 [3890,4406,4926].forEach(x=>[3200,3650,4100].forEach(y=>add("v",x+80,y,196)));[3364,3800].forEach(y=>[3700,4200,4700,5200].forEach(x=>add("h",x,y+60,156)));
 [2585,3485,4385,5185].forEach(x=>add("h",x,1830,336));[5830,6730].forEach(x=>[[3364,120],[3800,120],[4546,228],[5086,228]].forEach(([y,h])=>{add("v",x+75,y-35,186);add("v",x+75,y+h+35,186);}));
 /* 빈 구간 채우기: 약 600마다 하나 */
 const S=[];X.forEach(x=>{S.push(["v",x,vxTop(x)||0,5480,272],["v",x,6480,H,272]);});EXP_VX_S.forEach(x=>S.push(["v",x,6480,H,272]));EXP_HY_E.forEach(y=>S.push(["h",y,CORE_W,hyEnd(y),272]));EXP_HY_S.forEach(y=>S.push(["h",y,0,W,272]));
 S.push(["v",5905,300,5480,150],["v",6805,300,5480,150],["h",1830,5300,7560,300],["h",337,2000,7560,146],["h",4660,0,7560,228],["h",5200,0,2280,228],["h",5200,4420,7560,228],["v",3970,3920,5480,160],["v",4486,3920,5480,160],["v",5006,3920,5480,160],["h",3424,5260,7560,120],["h",3860,5260,7560,120]);
 for(const[ax,f,p0,p1,w]of S){const at=(p)=>ax==="v"?[f,p]:[p,f],have=XW.filter(q=>q.ax===ax&&Math.abs((ax==="v"?q.x:q.y)-f)<20).map(q=>ax==="v"?q.y:q.x).sort((a,b)=>a-b);
  const ok=p=>{const[x,y]=at(p),l=w/2+18,A=ax==="v"?[x-l,y]:[x,y-l],B=ax==="v"?[x+l,y]:[x,y+l];if(!/^(core|city|field)$/.test(expZoneAt(x,y)))return false;
   for(const[u,v]of[A,B]){if(onRoad(u,v,6)||rectInBuilding(u-22,v-22,44,44)||inParkingBay(u,v,34)||isWaterAt(u,v)||ymIn(u,v)||u<60||v<60||u>W-60||v>H-60)return false;}
   for(const[u,v]of[A,B])if(BUILDINGS.some(b=>Math.abs(u-b.x-b.w/2)<120&&v>b.y+b.h-20&&v<b.y+b.h+190))return false; /* 가게 문 앞은 비운다 */
   if(!onRoad(x,y,-4))return false;for(const r of ROADS){const across=ax==="v"?r.w>r.h:r.h>r.w;if(across&&x>r.x-90&&x<r.x+r.w+90&&y>r.y-90&&y<r.y+r.h+90)return false;} /* 교차로 가까이는 원래 있는 횡단보도를 쓴다 */
   return !FACILITIES.some(q=>q.type==="subway"&&[A,B].some(([u,v])=>u>q.x-30&&u<q.x+q.w+30&&v>q.y-20&&v<q.y+q.h+30));};
  const P=[p0,...have.filter(p=>p>p0&&p<p1),p1];for(let i=0;i+1<P.length;i++){const g=P[i+1]-P[i],n=Math.floor(g/620);for(let k=1;k<=n;k++){const m=P[i]+g*k/(n+1);for(const d of[0,40,-40,80,-80,130,-130])if(ok(m+d)){const[x,y]=at(m+d),q=add(ax,x,y,w+36,1);q.w=w;break;}}}}
 for(const q of XWN){const v=q.ax==="v",f=v?q.x:q.y,p=v?q.y:q.x;for(const l of LANES)if(l.axis===(v?"ns":"ew")&&Math.abs(l.fixed-f)<q.w/2&&p>Math.min(l.from,l.to)&&p<Math.max(l.from,l.to))l.stops=[...l.stops,p-l.dir*43];
  const s=v?[{x:q.x-q.w/2-22,y:q.y-52,arm:1},{x:q.x+q.w/2+6,y:q.y+36,arm:-1}]:[{x:q.x-54,y:q.y-q.w/2-22,arm:1},{x:q.x+38,y:q.y+q.w/2+6,arm:-1}];for(const o of s)if(!rectInBuilding(o.x,o.y,16,16)){FACILITIES.push({type:"traffic",x:o.x,y:o.y,w:16,h:16,arm:o.arm,axis:v?"ns":"ew"});FAC_SOLIDS.push({x:o.x,y:o.y,w:16,h:16});}
  const z=v?[q.x-q.w/2-40,q.y-34,q.w+80,68]:[q.x-34,q.y-q.w/2-40,68,q.w+80];for(const A of[TREES,DECOR,PROPS,LAMPS])for(let i=A.length;i--;){const o=A[i],a=o.x+(o.w||0)/2,b=o.y+(o.h||0)/2;if(a>z[0]&&a<z[0]+z[2]&&b>z[1]&&b<z[1]+z[3])A.splice(i,1);}}
 XW.g=new Map();for(const q of XW)for(let i=Math.floor((q.x-700)/700);i<=Math.floor((q.x+700)/700);i++)for(let j=Math.floor((q.y-700)/700);j<=Math.floor((q.y+700)/700);j++){const k=i*999+j,L=XW.g.get(k);L?L.push(q):XW.g.set(k,[q]);}})();
function xwDraw(){ctx.fillStyle=TEX.zebra||"rgba(255,255,255,.88)";for(const q of XWN){if(!inView(q.x,q.y,220))continue;const n=Math.floor((q.w-14)/52),o=(q.w-n*52+20)/2;for(let i=0;i<n;i++)if(q.ax==="v")ctx.fillRect(q.x-q.w/2+o+i*52,q.y-28,32,56);else ctx.fillRect(q.x-28,q.y-q.w/2+o+i*52,56,32);
  if(q.ax==="v"){ctx.fillRect(q.x-q.w/2+6,q.y-40,q.w/2-12,6);ctx.fillRect(q.x+6,q.y+34,q.w/2-12,6);}else{ctx.fillRect(q.x-40,q.y+6,6,q.w/2-12);ctx.fillRect(q.x+34,q.y-q.w/2+6,6,q.w/2-12);}}}
/* 길을 건너야 하면 가까운 횡단보도로 돌아가는 길. 못 찾으면 null */
function xwRoute(e,tx,ty){let p={x:e.x,y:e.y};const P=[];for(let n=0;n<4;n++){if(!segCrossesRoad(p.x,p.y,tx,ty)){P.push({x:tx,y:ty,cw:null});return P;}
  let b=null,bd=1500;for(const q of XW.g.get(Math.floor(p.x/700)*999+Math.floor(p.y/700))||[])for(const[a,c]of[[q.a,q.b],[q.b,q.a]]){const d=Math.hypot(a.x-p.x,a.y-p.y),t=Math.hypot(c.x-tx,c.y-ty);if(d>760||P.length&&d<20||t>Math.hypot(a.x-tx,a.y-ty)+20||d+t>=bd||segCrossesRoad(p.x,p.y,a.x,a.y))continue;bd=d+t;b=[a,c,q.ax];}
  if(!b)return null;const j=rand(-16,16),v=b[2]==="v";P.push({x:b[0].x+(v?0:j),y:b[0].y+(v?j:0),cw:null},{x:b[1].x+(v?0:j),y:b[1].y+(v?j:0),cw:b[2]});p=b[1];}return null;}
/* 가끔은 길 건너편으로 간다 */
function xwOver(c){let b=null,bd=520;for(const q of XW.g.get(Math.floor(c.x/700)*999+Math.floor(c.y/700))||[])for(const[a,z]of[[q.a,q.b],[q.b,q.a]]){const d=Math.hypot(a.x-c.x,a.y-c.y);if(d<bd&&d>30&&!segCrossesRoad(c.x,c.y,a.x,a.y)){bd=d;b=[a,z,q.ax];}}
 if(!b)return false;const[a,z,x]=b,v=x==="v",j=rand(-16,16),k=rand(60,150),s=v?Math.sign(z.x-a.x):Math.sign(z.y-a.y);let tx=z.x+(v?s*24:rand(-1,1)*k),ty=z.y+(v?rand(-1,1)*k:s*24);if(onRoad(tx,ty,8)||rectInBuilding(tx-10,ty-10,20,20)){tx=z.x;ty=z.y;}
 setPedTarget(c,c.x,c.y);c._jay=false;c.tx=tx;c.ty=ty;c.path=[{x:a.x+(v?0:j),y:a.y+(v?j:0),cw:null},{x:z.x+(v?0:j),y:z.y+(v?j:0),cw:x},{x:tx,y:ty,cw:null}];c.zone={x0:Math.max(70,tx-320),x1:Math.min(W-70,tx+320),y0:Math.max(120,ty-260),y1:Math.min(H-70,ty+260)};return true;}
/* 오는 차: s초 안에 이 자리를 지나갈 차가 있나 */
let _xwC=[],_xwT=-1;
function carNear(x,y,s,side){if(_xwT!==timeNow){_xwT=timeNow;_xwC=cars.filter(c=>!c.dead&&Math.abs(c.speed)>24&&Math.abs(c.x-player.x)<1700&&Math.abs(c.y-player.y)<1700);}
 for(const c of _xwC){const v=Math.abs(c.speed),a=c.vx!==undefined&&v>1?Math.atan2(c.vy||0,c.vx||0):c.angle,ca=Math.cos(a),sa=Math.sin(a),dx=x-c.x,dy=y-c.y,lo=dx*ca+dy*sa,la=-dx*sa+dy*ca;if(lo>-(c.h||90)/2&&lo<v*s+(c.h||90)/2+16&&Math.abs(la)<side)return{c,la,lo,ca,sa};}return null;}
/* 걷기 전에 살핀다. 무단횡단하는 몇 사람도 차가 없을 때만 건너고, 차가 오면 물러선다 */
function walkSafe(c,dt){if(c.charmedT>0||c.fix||c.dead)return;const v=Math.hypot(c.vx,c.vy),on=onRoad(c.x,c.y,-4);
 if(on){const d=carNear(c.x,c.y,1.1,(46/2)+20);if(d){const s=d.la>=0?1:-1;c.vx=-d.sa*s*190;c.vy=d.ca*s*190;c._dg=1;return;}
  if(v>8){const f=carNear(c.x+c.vx/v*46,c.y+c.vy/v*46,.95,38);if(f){c.vx*=.4;c.vy*=.4;}}return;}
 if(v<4)return;const nx=c.x+c.vx/v*20,ny=c.y+c.vy/v*20;if(!onRoad(nx,ny,-4))return;
 if(c.crossing&&c.path||c.panic>0||c._jay){if(!carNear(c.x+c.vx/v*70,c.y+c.vy/v*70,c._jay&&!c.crossing?3:1.3,c._jay&&!c.crossing?150:80))return;}
 if(!onRoad(c.x+Math.sign(c.vx)*20,c.y,-4)&&Math.abs(c.vx)>6){c.vy=0;c.vx=Math.sign(c.vx)*Math.min(v,70);}else if(!onRoad(c.x,c.y+Math.sign(c.vy)*20,-4)&&Math.abs(c.vy)>6){c.vx=0;c.vy=Math.sign(c.vy)*Math.min(v,70);}else c.vx=c.vy=0;
 if(!c.crossing&&!c.panic&&!c.act&&(c._kb1=(c._kb1||0)+dt)>1.2){c._kb1=0;c.needPath=true;}}
/* 차에 치이면 속도만큼 체력이 줄고 먼지가 인다 */
function carHurt(c,e,k){if(e._chT>timeNow)return 0;e._chT=timeNow+.7;const v=Math.abs(c.speed||0),d=clamp(v*.42*Math.sqrt(carMass(c)),26,190),a=c.angle+(c.speed<0?Math.PI:0);
 for(let i=0;i<9;i++){const q=a+rand(-.8,.8),s=rand(60,260);particles.push({x:e.x+rand(-6,6),y:e.y-rand(14,52),vx:Math.cos(q)*s,vy:Math.sin(q)*s-60,t:0,life:rand(.35,.7),col:pick(["#d8d2c4","#b9b3a6","#ece7da"]),size:rand(3,6)});}
 const nx=e.x+Math.cos(a)*26,ny=e.y+Math.sin(a)*26;if(!rectInBuilding(nx-8,ny-8,16,16)){e.x=nx;e.y=ny;}return d;}
