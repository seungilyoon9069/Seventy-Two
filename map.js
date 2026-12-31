/* ===== 지도: 밝은 종이 지도. 큰 지도는 확대·이동이 되고, 작은 지도는 내 둘레만 보여 준다 ===== */
const mapV={z:1,x:0,y:0},mapDrag={moved:0};let mapBaseCv=null,mapWorldCv=null;
const MAP_C={land:"#e9e1cb",park:"#bfd6a2",mtn:"#a9c58c",top:"#93b277",field:"#e8d79b",water:"#93c3dd",road:"#fffdf6",edge:"#cdbf9f",hw:"#f2b45c",hwE:"#c98a35",bld:"#d8cbae"};
const MAP_NAMES=[["광화문",1300,900,1],["명동",4460,3500,1],["강남",11180,8980,1],["잠실",15980,7780,1],["동대문",6350,2300,1],["건대",11180,4180,1],["하남",20780,4180,1],["사당",3980,7780,1],["과천",3980,12580,1],["성남",10200,15100,1],["판교",8600,16700,1],["천호",17180,4180,2],["왕십리",8780,3180,2],["남산",3350,5200,2],["한강",15000,5990,2,1],["관악산",2600,9900,2,2],["청계산",7600,14000,2,2],["수락산",14200,700,2,2],["남한산성",20600,12600,2,2]];
function mapZoomTo(z,x,y){ /* x,y를 한가운데에 두고 z배 */
 mapV.z=clamp(z,1,9);if(x===undefined){x=mapV.x+W/mapV.z/2;y=mapV.y+H/mapV.z/2;}
 mapV.x=clamp(x-W/mapV.z/2,0,W-W/mapV.z);mapV.y=clamp(y-H/mapV.z/2,0,H-H/mapV.z);}
function mapBase(c,w,h,v,u){ /* 땅·물·길. u: 화면 1px이 그림 몇 점인지 */
 const s=w/(W/v.z),sy=h/(H/v.z),X=x=>(x-v.x)*s,Y=y=>(y-v.y)*sy,E=(o,k,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(X(o.x),Y(o.y),o.rx*k*s,o.ry*k*sy,0,0,7);c.fill();},F=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(X(x),Y(y),a*s,b*sy);};
 c.fillStyle=MAP_C.land;c.fillRect(0,0,w,h);
 EXP_FIELDS.forEach(f=>E(f,1,MAP_C.field));EXP_MTNS.forEach(m=>{E(m,1,MAP_C.mtn);E(m,.6,MAP_C.top);});
 [[960,540,680,980],[820,2420,960,620],[3620,1240,480,460],[2300,4750,2100,970],[2400,30,5200,270],[0,5560,W,220],[0,6200,W,140]].forEach(q=>F(...q,MAP_C.park));
 F(0,5780,W,420,MAP_C.water);[[2300,2310,5100,140],[15150,6200,100,7800],[3800,10750,11400,100],[9130,0,100,5780]].forEach(q=>F(...q,MAP_C.water));
 if(v.z>=2)BUILDINGS.forEach(b=>{const x=X(b.x),y=Y(b.y);if(x>w||y>h||x+b.w*s<0||y+b.h*sy<0)return;c.fillStyle=MAP_C.bld;c.fillRect(x,y,Math.max(1,b.w*s),Math.max(1,b.h*sy));});
 const L=[],V=(x,y0,y1,k)=>L.push([x,y0,x,y1,k||0]),G=(y,x0,x1,k)=>L.push([x0,y,x1,y,k||0]);
 EXP_VX_E.forEach(x=>V(x,0,H));EXP_VX_S.forEach(x=>V(x,CORE_H,H));EXP_HY_E.forEach(y=>G(y,CORE_W,W));EXP_HY_S.forEach(y=>G(y,0,W));
 V(810,0,5780);V(1790,0,5780);V(1300,1520,6900);[3970,4486,5006].forEach(x=>V(x,3000,5760));V(4486,5760,6900);[5905,6805].forEach(x=>V(x,300,5780));V(6805,5780,6900);
 G(337,0,CORE_W);G(1830,1920,CORE_W);G(1600,940,1660);[3424,3860].forEach(y=>G(y,3460,CORE_W));G(4660,0,CORE_W);G(5200,0,2300);G(5200,4400,CORE_W);
 const wd=Math.max(1.5*u,170*s),hw=Math.max(3*u,230*s),ln=(q,col,k)=>{c.strokeStyle=col;c.lineWidth=k;c.beginPath();c.moveTo(X(q[0]),Y(q[1]));c.lineTo(X(q[2]),Y(q[3]));c.stroke();};
 c.lineCap="butt";if(v.z>=1.6||u<1)L.forEach(q=>ln(q,MAP_C.edge,wd+1.6*u));L.forEach(q=>ln(q,MAP_C.road,wd));
 const HW=EXP_HIGHWAYS.map(q=>q.axis==="v"?[q.at,q.from,q.at,q.to]:[q.from,q.at,q.to,q.at]);HW.forEach(q=>ln(q,MAP_C.hwE,hw+1.4*u));HW.forEach(q=>ln(q,MAP_C.hw,hw));}
function mapPin(c,x,y,r,col,em){ /* 물방울 핀 */
 c.beginPath();c.arc(x,y-r*1.55,r,Math.PI*.82,Math.PI*2.18);c.lineTo(x,y);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle="#fff";c.lineWidth=r*.24;c.stroke();
 if(em){c.font=r*1.25+"px Galmuri11,sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff";c.fillText(em,x,y-r*1.5);c.textBaseline="alphabetic";}
 else{c.beginPath();c.arc(x,y-r*1.55,r*.38,0,7);c.fillStyle="#fff";c.fill();}}
function mapDot(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill();c.strokeStyle="#fff";c.lineWidth=r*.42;c.stroke();}
function mapGoals(){return[[storySpot(),"#e0a100","!"],[sideSpot(),"#2f8fd0","?"],[seraSpot(),"#e0457b","♥"],[clashSpot(),"#e8741a","!"],[warSpot(),"#d8303f","!"],...ops.map(M=>[msLead(M),"#2f9e55","!"]),[dgame?dgameSpot():null,"#d8303f","!"],[devil,"#8b2fb0","!"]].filter(q=>q[0]);}
function mapMe(c,x,y,r){ /* 나: 바라보는 쪽을 가리키는 화살표 */
 c.save();c.translate(x,y);c.beginPath();c.arc(0,0,r*1.9,0,7);c.fillStyle="rgba(214,58,58,.2)";c.fill();c.rotate((player.face||0)+Math.PI/2);c.beginPath();c.moveTo(0,-r*1.35);c.lineTo(r,r);c.lineTo(0,r*.5);c.lineTo(-r,r);c.closePath();c.fillStyle="#d63a3a";c.fill();c.strokeStyle="#fff";c.lineWidth=r*.34;c.lineJoin="round";c.stroke();c.restore();}
function mapWanted(c,X,Y,s){if(!(wanted>0&&lastKnown))return;const bl=Math.floor(timeNow*2.4)%2===0; /* 수색 구역: 안에 있으면 별이 안 식는다 */
 c.beginPath();c.arc(X(lastKnown.x),Y(lastKnown.y),searchRadius()*s,0,7);c.fillStyle="rgba(230,40,50,.15)";c.fill();c.strokeStyle=bl?"#e02638":"rgba(224,38,56,.4)";c.lineWidth=2;c.stroke();}
function drawMinimap(target){
 const m=target||$("minimap");if(!target&&m.style.display==="none")return;const c=m.getContext("2d");c.setTransform(1,0,0,1,0,0);
 const w=m.width,h=m.height,me=mapSelfPos();
 if(!target){ /* 작은 지도: 내 둘레만 */
  if(!mapWorldCv){mapWorldCv=document.createElement("canvas");mapWorldCv.width=1824;mapWorldCv.height=1453;
   const g=mapWorldCv.getContext("2d");mapBase(g,1824,1453,{z:1,x:0,y:0},.9);}
  const vw=5200,vh=vw*h/w,x0=clamp(me.x-vw/2,0,W-vw),y0=clamp(me.y-vh/2,0,H-vh),s=w/vw,X=x=>(x-x0)*s,Y=y=>(y-y0)*s,k=1824/W;
  c.imageSmoothingEnabled=true;c.drawImage(mapWorldCv,x0*k,y0*k,vw*k,vh*k,0,0,w,h);
  mapWanted(c,X,Y,s);if(wanted>0)police.forEach(p=>{if(!p.dead)mapDot(c,X(p.x),Y(p.y),5,"#2f7fe0");});
  cars.forEach(q=>{if(q.owned&&!q.dead&&q!==player.inCar)mapDot(c,X(q.x),Y(q.y),5,"#2f9e55");});
  mapGoals().forEach(([p,col])=>{const x=clamp(X(p.x),11,w-11),y=clamp(Y(p.y),26,h-6);mapPin(c,x,y,9,col);});
  const pin=mapPick||(autoNav?autoNav:null);if(pin)mapPin(c,clamp(X(pin.x),11,w-11),clamp(Y(pin.y),26,h-6),9,"#d63a3a");
  mapMe(c,X(me.x),Y(me.y),9);return;}
 const v=mapV,u=w/(m.clientWidth||360),s=w/(W/v.z),sy=h/(H/v.z),X=x=>(x-v.x)*s,Y=y=>(y-v.y)*sy,key=[v.z,v.x|0,v.y|0,u.toFixed(2)].join();
 if(!mapBaseCv){mapBaseCv=document.createElement("canvas");mapBaseCv.width=w;mapBaseCv.height=h;}
 if(mapBaseCv._k!==key){mapBaseCv._k=key;mapBase(mapBaseCv.getContext("2d"),w,h,v,u);}
 c.drawImage(mapBaseCv,0,0);
 const on=p=>{const x=X(p.x),y=Y(p.y);return x>-20&&y>-20&&x<w+20&&y<h+40;},bus=mapMode&&mapMode.mode==="bus",box=[];
 const free=(x,y,a,b)=>!box.some(q=>x<q[2]&&x+a>q[0]&&y<q[3]&&y+b>q[1]),hold=(x,y,r)=>box.push([x-r,y-r,x+r,y+r]);
 const label=(t,x,y,z,col,must)=>{c.font=(z*u)+"px Galmuri11,sans-serif";const a=c.measureText(t).width+6*u,b=(z+4)*u;x=clamp(x,a/2+2*u,w-a/2-2*u);y=clamp(y,b/2+2*u,h-b/2-2*u);
  if(!must&&!free(x-a/2,y-b/2,a,b))return false;box.push([x-a/2,y-b/2,x+a/2,y+b/2]);c.textAlign="center";c.textBaseline="middle";c.lineJoin="round";c.strokeStyle="rgba(255,253,244,.95)";c.lineWidth=3.4*u;c.strokeText(t,x,y);c.fillStyle=col;c.fillText(t,x,y);c.textBaseline="alphabetic";return true;};
 mapWanted(c,X,Y,s);
 /* 작은 점: 많이 확대했을 때만 */
 if(v.z>=2)FACILITIES.forEach(f=>{if(f.type!=="subway"||!on(f))return;const x=X(f.x+f.w/2),y=Y(f.y+f.h/2);mapDot(c,x,y,4*u,"#8b62d6");hold(x,y,5*u);});
 if(bus||v.z>=3)FACILITIES.forEach(f=>{if(f.type!=="bus"||!on(f))return;const x=X(f.x+f.w/2),y=Y(f.y+f.h/2);mapDot(c,x,y,(bus?5:3.4)*u,"#2f7fe0");hold(x,y,5*u);});
 if(v.z>=2)CIRCLES.forEach(q=>{if(circleActive(q)&&on(q)){c.save();c.translate(X(q.x),Y(q.y));c.rotate(.785);c.fillStyle=q.d.g.color;c.fillRect(-3*u,-3*u,6*u,6*u);c.strokeStyle="#fff";c.lineWidth=1.2*u;c.strokeRect(-3*u,-3*u,6*u,6*u);c.restore();}});
 enemies.forEach(e=>{if(e.dead||e.mayor||!on(e)||!contractorSeen(e)||(e.sub==="killer"||e.vil==="fire")&&!e.outed)return;if(e.kind==="possessed"&&!e.revealed)return;if(!(e.rival||detectT>0||v.z>=2))return;
  mapDot(c,X(e.x),Y(e.y),(e.rival?4:3)*u,e.rival?"#a04fd0":e.kind==="possessed"?"#d052c8":"#8d6cc0");});
 if(wanted>0){police.forEach(p=>{if(!p.dead&&on(p))mapDot(c,X(p.x),Y(p.y),3*u,"#2f7fe0");});if(helicopter)mapDot(c,X(helicopter.x),Y(helicopter.y),4*u,"#e02638");}
 /* 내 것 */
 const icon=(e,x,y)=>{c.font=15*u+"px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText(e,x,y);c.textBaseline="alphabetic";hold(x,y,8*u);};
 cars.forEach(q=>{if(q.owned&&!q.dead&&q!==player.inCar&&on(q)&&(v.z>=1.8||free(X(q.x)-6*u,Y(q.y)-6*u,12*u,12*u))){mapDot(c,X(q.x),Y(q.y),4*u,"#2f9e55");hold(X(q.x),Y(q.y),5*u);}});
 PROPERTIES.forEach(p=>{if(ownedHomes.has(p.id)&&on(p))icon("🏠",X(p.x),Y(p.y));});
 const my=enemies.find(e=>e.mayor&&!e.dead);if(my&&on(my))icon("👑",X(my.x),Y(my.y));
 const G=mapGoals();G.forEach(([p,col,em])=>{if(!on(p))return;mapPin(c,X(p.x),Y(p.y),8*u,col,em);hold(X(p.x),Y(p.y)-10*u,11*u);});
 /* 이름: 겹치면 덜 중요한 것을 뺀다 */
 const mx=X(me.x),my2=Y(me.y);hold(mx,my2,9*u);
 MAP_NAMES.forEach(([t,x,y,p,k])=>{if(on({x,y}))label(t,X(x),Y(y),p===1?12:11,k===1?"#2b6f93":k===2?"#4b6b35":"#3a2c1c");});
 if(v.z>=2)BUILDINGS.filter(b=>on(b)&&(landKey(b.name)||b.dept||b.zoo||b.golden||/은행|병원|시장/.test(b.name)||v.z>=5)).sort((a,b)=>(landKey(b.name)?2:b.dept||b.zoo?1:0)-(landKey(a.name)?2:a.dept||a.zoo?1:0)).forEach(b=>label(b.name.replace(/^[^가-힣A-Za-z0-9]+/,""),X(b.x+b.w/2),Y(b.y+b.h/2),10,landKey(b.name)||b.dept?"#7a3b1d":"#5d5140"));
 if(v.z>=2)enemies.forEach(e=>{if(e.rival&&!e.dead&&!e.mayor&&on(e))label(showName(e),X(e.x),Y(e.y)+11*u,10,"#7a2fa8");});
 for(let i=mapHits.length-1;i>=0;i--){const p=mapHits[i];if(!on(p))continue;const x=X(p.x),y=Y(p.y);mapDot(c,x,y,8*u,i<3?"#d63a3a":"#e8741a");c.fillStyle="#fff";c.font=10*u+"px Galmuri11,sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText(i+1,x,y);c.textBaseline="alphabetic";}
 const pin=mapPick||(autoNav?{x:autoNav.x,y:autoNav.y}:null);
 if(pin){c.strokeStyle="#d63a3a";c.lineWidth=2*u;c.setLineDash([5*u,4*u]);c.beginPath();c.moveTo(mx,my2);if(!mapPick&&autoNav.path)for(let i=autoNav.pathI;i<autoNav.path.length;i++)c.lineTo(X(autoNav.path[i].x),Y(autoNav.path[i].y));c.lineTo(X(pin.x),Y(pin.y));c.stroke();c.setLineDash([]);mapPin(c,X(pin.x),Y(pin.y),9*u,"#d63a3a");}
 mapMe(c,mx,my2,7*u);}
function mapTouch(){ /* 끌어서 옮기고 두 손가락·바퀴·버튼으로 확대 */
 const m=$("bigmap"),P=new Map(),re=()=>drawMinimap(m),at=(x,y)=>{const r=m.getBoundingClientRect();return[(x-r.left)/r.width,(y-r.top)/r.height,r];};
 const zoomAt=(z,fx,fy)=>{const wx=mapV.x+fx*W/mapV.z,wy=mapV.y+fy*H/mapV.z;z=clamp(z,1,9);mapZoomTo(z,wx+(.5-fx)*W/z,wy+(.5-fy)*H/z);re();};
 let pin=null;
 m.addEventListener("pointerdown",e=>{P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1)mapDrag.moved=0;mapDrag.s=[e.clientX,e.clientY];try{m.setPointerCapture(e.pointerId);}catch(_){}
  if(P.size===2){const[a,b]=[...P.values()];pin={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:mapV.z};mapDrag.moved=1;}});
 m.addEventListener("pointermove",e=>{const o=P.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];
  if(P.size===1){if(!mapDrag.moved&&Math.hypot(e.clientX-mapDrag.s[0],e.clientY-mapDrag.s[1])<8)return;P.set(e.pointerId,[e.clientX,e.clientY]);mapDrag.moved=1;const r=m.getBoundingClientRect();mapZoomTo(mapV.z,mapV.x+W/mapV.z/2-dx/r.width*W/mapV.z,mapV.y+H/mapV.z/2-dy/r.height*H/mapV.z);re();}
  else{P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2&&pin){const[a,b]=[...P.values()],q=at((a[0]+b[0])/2,(a[1]+b[1])/2);zoomAt(pin.z*Math.hypot(a[0]-b[0],a[1]-b[1])/Math.max(20,pin.d),q[0],q[1]);}}});
 const up=e=>{P.delete(e.pointerId);if(P.size<2)pin=null;};m.addEventListener("pointerup",up);m.addEventListener("pointercancel",up);
 m.addEventListener("wheel",e=>{e.preventDefault();const q=at(e.clientX,e.clientY);zoomAt(mapV.z*(e.deltaY<0?1.3:1/1.3),q[0],q[1]);},{passive:false});
 $("mapZoom").addEventListener("click",e=>{e.stopPropagation();const k=e.target.dataset.z;if(!k)return;if(k==="me"){const p=mapSelfPos();mapZoomTo(Math.max(3,mapV.z),p.x,p.y);}else if(k==="in"&&mapV.z===1){const p=mapPick||mapSelfPos();mapZoomTo(2,p.x,p.y);}else mapZoomTo(mapV.z*(k==="in"?1.6:1/1.6));re();});
 $("mapCard").addEventListener("click",e=>{if(mapMode)e.stopPropagation();});}
