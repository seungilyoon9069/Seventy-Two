/* 거리 물건이 서로 겹치지 않게: 실제로 그려지는 너비로 재서 옮기거나 치운다 */
(function noOverlap(){
 const B=BUILDINGS.find(b=>b.name==="카지노");
 if(B){const hit=(x,y)=>x>B.x-24&&x<B.x+B.w+24&&y>B.y-(B.oh||0)&&y<B.y+B.h+28||x>B.x+B.w/2-120&&x<B.x+B.w/2+120&&y>B.y&&y<B.y+B.h+150;for(const A of[DECOR,PROPS,FACILITIES,TREES,LAMPS])for(let i=A.length;i--;){const q=A[i];if(q.type==="traffic")continue;if(hit(q.x+(q.w||0)/2,q.y+(q.h||0))){A.splice(i,1);if(A===FACILITIES){const k=FAC_SOLIDS.findIndex(s=>Math.abs(s.x-q.x)<6&&s.y>=q.y-4&&s.y<=q.y+q.h);if(k>=0)FAC_SOLIDS.splice(k,1);}}}}
 const G=new Map(),K=(x,y)=>Math.floor(x/200)*4096+Math.floor(y/200),box=(cx,b,w,d)=>[cx-w/2,b-d,cx+w/2,b+3],each=(q,f)=>{for(let i=Math.floor(q[0]/200);i<=Math.floor(q[2]/200);i++)for(let j=Math.floor(q[1]/200);j<=Math.floor(q[3]/200);j++)if(f(i*4096+j))return true;return false;},
  bad=q=>each(q,k=>(G.get(k)||[]).some(o=>q[0]<o[2]&&q[2]>o[0]&&q[1]<o[3]&&q[3]>o[1])),put=q=>{each(q,k=>{const L=G.get(k);if(L)L.push(q);else G.set(k,[q]);});};
 const W0={bench:86,planter:92,subway:96,bus:150,stall:134,sign:30,traffic:16},FD={bench:36,trash:26,planter:34},DW={bike:70,planter:44,crate:50,signboard:44,cone:22,shrub:52,rock:48,flag:24,bollard:12};
 const fb=(f,x,y)=>{const w=f.type==="trash"?(TREE_ART[f.v||"bin_street"]||[40])[0]:W0[f.type]||f.w;return box((x===undefined?f.x:x)+f.w/2,(y===undefined?f.y:y)+f.h,w,FD[f.type]||f.h);};
 TREES.forEach(t=>put(box(t.x,t.y+8,30,22)));LAMPS.forEach(l=>put(box(l.x,l.y+4,18,14)));CIRCLES.forEach(c=>put([c.x-34,c.y-34,c.x+34,c.y+34]));
 FACILITIES.forEach(f=>{if(!/^(bench|trash|planter)$/.test(f.type))put(fb(f));});DECOR.forEach(d=>{if(/flag|bollard/.test(d.type))put(box(d.x,d.y,DW[d.type],12));});PROPS.forEach(p=>{if(p.type==="vending")put(box(p.x+p.w/2,p.y+p.h,70,40));});
 let mv=0,rm=0;for(const T of["bench","planter","trash"])for(let i=FACILITIES.length;i--;){const f=FACILITIES[i];if(f.type!==T)continue;if(!bad(fb(f))){put(fb(f));continue;}
  const S=FAC_SOLIDS.findIndex(s=>Math.abs(s.x-f.x)<8&&s.y>=f.y-4&&s.y<=f.y+f.h),s=FAC_SOLIDS[S];let ok=false;for(const d of[24,-24,44,-44,66,-66,92,-92]){const x=f.x+d;if(bad(fb(f,x))||rectOnRoad(x-8,f.y,f.w+16,f.h+8)||rectInBuilding(x,f.y,f.w,f.h+6)||inParkingBay(x+f.w/2,f.y+f.h/2,40))continue;f.x=x;if(s)s.x+=d;ok=true;break;}
  if(ok){mv++;put(fb(f));}else{rm++;FACILITIES.splice(i,1);if(s)FAC_SOLIDS.splice(S,1);}}
 for(let i=PROPS.length;i--;){const p=PROPS[i];if(p.type!=="crate")continue;const q=box(p.x+p.w/2,p.y+p.h,48,24);if(bad(q)){rm++;PROPS.splice(i,1);}else put(q);}
 for(let i=DECOR.length;i--;){const d=DECOR[i];if(/flag|bollard/.test(d.type))continue;const q=box(d.x,d.y+6,DW[d.type]||40,18);if(bad(q)){rm++;DECOR.splice(i,1);}else put(q);}
 _staticSolids=null;noOverlap.r=[mv,rm];})();
