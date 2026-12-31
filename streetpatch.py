p='st/demon/index.html';t=open(p).read()
def R(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:90]);t=t.replace(a,b)
# 차 모양 그대로 닿았을 때만 치인다 (전에는 차 길이만 한 동그라미라 인도에서도 치였다)
R('if(Math.hypot(c.x-player.x,c.y-player.y)<c.h/2+10){hurtPlayer(16,c.angle);','if(Math.abs(c.x-player.x)<120&&Math.abs(c.y-player.y)<120&&carPush(c,player,5)&&onRoad(player.x,player.y,-6)){hurtPlayer(16,c.angle);')
R('if(!ci.dead&&dist(c,ci)<c.h/2+6){','if(!ci.dead&&dist(c,ci)<c.h/2+20&&carPush(c,ci,8)){')
R('if(!e.dead&&dist(c,e)<c.h/2+6)damageEntity','if(!e.dead&&dist(c,e)<c.h/2+20&&carPush(c,e,8))damageEntity')
# 길거리 물건은 길을 막지 않는다
R('/* 충돌 격자: 맵이','/* 충돌 격자: 맵이')
R('function staticSolids(){\n','''/* 인도 넓히기: 쓰레기통·벤치·신호등·정류장은 그냥 지나가고, 노점과 지하철 입구는 몸통만 막는다. 차도에 바짝 붙은 건물은 옆을 비워 준다 */
function walkSolids(){
 const at=new Map(FACILITIES.map(f=>[f.x+","+Math.round(f.y),f])),L=[];
 for(const s of FAC_SOLIDS){const f=at.get(s.x+","+Math.round(s.y))||at.get(s.x+","+Math.round(s.y-8));
  if(!f&&s.h===22&&(s.w===30||s.w===34||s.w===62))continue;
  if(f&&/^(trash|bench|traffic|bus|phone|planter)$/.test(f.type))continue;
  if(f&&f.type==="stall"){L.push({x:s.x+14,y:s.y+s.h*.35,w:Math.max(20,s.w-28),h:Math.max(12,s.h*.65-10)});continue;}
  if(f&&f.type==="subway"){L.push({x:s.x+10,y:s.y+10,w:Math.max(20,s.w-20),h:Math.max(12,s.h-20)});continue;}
  L.push(s);}
 return L;}
function walkBox(b){const s={x:b.x,y:b.y+b.h*.16,w:b.w,h:b.h*.84},N=70;
 for(const r of ROADS){const oy=Math.min(s.y+s.h,r.y+r.h)-Math.max(s.y,r.y),ox=Math.min(s.x+s.w,r.x+r.w)-Math.max(s.x,r.x);let g;
  if(oy>10){g=s.x-r.x-r.w;if(g>-30&&g<N){const d=Math.min(N-g,s.w*.2);s.x+=d;s.w-=d;}g=r.x-s.x-s.w;if(g>-30&&g<N)s.w-=Math.min(N-g,s.w*.2);}
  if(ox>10){g=s.y-r.y-r.h;if(g>-30&&g<N){const d=Math.min(N-g,s.h*.45);s.y+=d;s.h-=d;}g=r.y-s.y-s.h;if(g>-30&&g<N)s.h-=Math.min(N-g,s.h*.3);}}
 return s;}
function staticSolids(){
''')
R('_staticSolids=[...BUILDINGS.map(b=>({x:b.x,y:b.y+b.h*0.16,w:b.w,h:b.h*0.84})),','_staticSolids=[...BUILDINGS.map(walkBox),')
R('   ...FAC_SOLIDS];\n _treeGrid','   ...walkSolids()];\n _treeGrid')
R('if(d<r+1&&d>0.01){e.x=t.x+dx/d*(r+1);e.y=t.y+8+dy/d*(r+1);}','if(d<r*.45&&d>0.01){e.x=t.x+dx/d*r*.45;e.y=t.y+8+dy/d*r*.45;}')
R(' ["🏗 현대백화점 판교점"',' ["🚶 인도가 넓어졌다","쓰레기통, 벤치, 신호등에 막히지 않고 지나간다. 건물과 차도 사이도 넓혔다. <b>인도에서는 차에 치이지 않는다</b>."],\n ["🏗 현대백화점 판교점"')
R('KM=pent?14000:2600','KM=pent?pent.q&&pent.q.lf?42000:14000:2600')
R('(function placeStreet(){\n','''/* 차도 바로 옆 인도와 지하철 입구 옆 쓰레기통은 치운다 */
for(let i=FACILITIES.length;i--;){const f=FACILITIES[i];if(f.type==="trash"&&(onRoad(f.x+f.w/2,f.y+f.h/2,40)||FACILITIES.some(q=>q.type==="subway"&&f.x+f.w>q.x-26&&f.x<q.x+q.w+26&&f.y+f.h>q.y-20&&f.y<q.y+q.h+20)))FACILITIES.splice(i,1);}
(function placeStreet(){
''')
open(p,'w').write(t)
