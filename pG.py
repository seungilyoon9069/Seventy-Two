import re
p='st/demon/index.html';t=open(p).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
R(''' if(c===player.inCar){ctx.strokeStyle="#ffd60a";ctx.lineWidth=3;
  ctx.setLineDash([8,6]);ctx.strokeRect(-w/2-6,-h/2-6,w+12,h+12);ctx.setLineDash([]);}
''','')
R(''' if(c===player.inCar){ctx.strokeStyle="#ffd60a";ctx.lineWidth=3;
  ctx.setLineDash([8,6]);ctx.strokeRect(-h/2-6,-w/2-6,h+12,w+12);ctx.setLineDash([]);}
''','')
R(''' if(c===player.inCar){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.angle);
  ctx.strokeStyle="#ffd60a";ctx.lineWidth=3;ctx.setLineDash([8,6]);
  ctx.strokeRect(-c.h/2-6,-c.w/2-6,c.h+12,c.w+12);ctx.setLineDash([]);ctx.restore();}
''','')
# 걸어갈 때: 차는 둥근 원이 아니라 차 모양 그대로 막는다
R('''/* ===== 수배·신고·출동 =====''','''/* 사람과 차: 차 모양 그대로 비켜 간다. 차와 가게 사이 좁은 틈도 지나간다 */
function carPush(c,e,m){const ca=Math.cos(c.angle),sa=Math.sin(c.angle),dx=e.x-c.x,dy=e.y-c.y,lo=dx*ca+dy*sa,la=-dx*sa+dy*ca,A=(c.h||90)/2*.92+m,B=(c.w||44)/2*.92+m;
 if(Math.abs(lo)>=A||Math.abs(la)>=B)return null;const a=A-Math.abs(lo),b=B-Math.abs(la);return a<b?{x:ca*a*(lo<0?-1:1),y:sa*a*(lo<0?-1:1)}:{x:-sa*b*(la<0?-1:1),y:ca*b*(la<0?-1:1)};}
/* ===== 수배·신고·출동 =====''')
R('''       const rr=c.kind==="bus"?58:c.kind==="super"?52:46;
       const dx=player.x-c.x,dy=player.y-c.y,d=Math.hypot(dx,dy);
       if(d<rr&&d>0.1){player.x=c.x+dx/d*rr;player.y=c.y+dy/d*rr;}});}''','''       if(Math.abs(c.x-player.x)>130||Math.abs(c.y-player.y)>130||player.wedge>0)return;
       const q=carPush(c,player,9);if(q){player.x+=q.x;player.y+=q.y;}});}
   /* 끼임: 움직이려는데 제자리면 잠깐 차 사이를 빠져나간다 */
   player.wedge=Math.max(0,(player.wedge||0)-dt);if(!inInterior&&!inStation&&il>.35&&Math.hypot(player.x-(player._wx||0),player.y-(player._wy||0))<sp*dt*.25){player._wt=(player._wt||0)+dt;if(player._wt>.45){player._wt=0;player.wedge=.9;}}else player._wt=0;player._wx=player.x;player._wy=player.y;''')
R('if(Math.hypot(x-c.x,y-c.y)<(c.kind==="bus"?58:c.kind==="super"?52:46))return true;}}','if(player.inCar?Math.hypot(x-c.x,y-c.y)<(c.kind==="bus"?58:c.kind==="super"?52:46):carPush(c,{x,y},9))return true;}}')
# 운전할 때
R('const before={x:c.x,y:c.y};collide(c,tank?46:34);','''const before={x:c.x,y:c.y},go0=Math.hypot(c.x-(c._wx===undefined?-1e4:c._wx),c.y-(c._wy===undefined?-1e4:c._wy)); /* 끼임: 달리려는데 제자리면 잠깐 다른 차를 통과하고 몸집을 줄여 빠져나온다 */
 c.free=Math.max(0,(c.free||0)-dt);if(gasIn&&hs<5&&go0<dt*22){c._wt=(c._wt||0)+dt;if(c._wt>.5){c._wt=0;c.free=1.4;}}else c._wt=0;
 collide(c,tank?46:c.free?16:27);c._wx=c.x;c._wy=c.y;''')
R(' cars.forEach(o=>{if(o===c||o.dead)return;\n   const dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy);\n',' cars.forEach(o=>{if(o===c||o.dead||c.free>0&&!tank)return;\n   const dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy);\n')
i=t.index('function updateDriving(');k='const lonR=(c.h+o.h)/2*0.82,latR=(c.w+o.w)/2*0.92;';j=t.index(k,i);t=t[:j]+k.replace('0.82','0.8').replace('0.92','0.8')+t[j+len(k):]
R('if(isTouch()&&!(courtZ&&player.pose)){ /* 말풍선은','if(isTouch()&&!player.inCar&&!(courtZ&&player.pose)){ /* 말풍선은')
R('ctx.fillStyle="#ffd60a";ctx.beginPath();\n   ctx.moveTo(bx-7,by-2)','ctx.fillStyle="#1b1613";ctx.beginPath();\n   ctx.moveTo(bx-7,by-2)')
R('ctx.closePath();ctx.fill();\n   ctx.strokeStyle="#000";ctx.lineWidth=2.4;ctx.stroke();\n   px(ctx,bx-bw/2,by-bh,bw,bh,"#ffd60a");\n   ctx.strokeStyle="#000";ctx.lineWidth=2.4;ctx.strokeRect(bx-bw/2,by-bh,bw,bh);\n   ctx.fillStyle="#111";','ctx.closePath();ctx.fill();\n   ctx.strokeStyle="#d2ab68";ctx.lineWidth=1.4;ctx.stroke();\n   px(ctx,bx-bw/2,by-bh,bw,bh,"#1b1613");\n   ctx.strokeStyle="#d2ab68";ctx.lineWidth=1.4;ctx.strokeRect(bx-bw/2,by-bh,bw,bh);\n   ctx.fillStyle="#f6e3b4";')
R('["건물 안 직원과 손님','["차에 탔을 때 둘레에 뜨던 노란 점선을 없앴다","좁은 길에서 덜 걸린다. 차 사이로 걸어 지나갈 수 있고, 끼이면 잠깐 통과해서 빠져나온다","건물 안 직원과 손님')
R(' ["💬 직원에게 말을 걸 수 있다"',' ["🚗 좁은 길에서 끼이지 않는다","차와 사람이 덜 걸리고, 끼이면 저절로 빠져나온다. 차 둘레의 노란 점선도 없앴다."],\n ["💬 직원에게 말을 걸 수 있다"')
open(p,'w').write(t)
