let EXC=null;
function excMark(x,y){ /* 말을 걸 수 있는 직원 머리 위: 금빛 느낌표 */
 if(!EXC){const c=EXC=document.createElement("canvas"),g=c.getContext("2d");c.width=96;c.height=144;g.translate(48,8);
  const body=new Path2D("M-13 6Q-14 -1 0 -1Q14 -1 13 6L6 76Q5 82 0 82Q-5 82 -6 76Z"),dot=new Path2D("M0 92L13 105L0 118L-13 105Z"),L=g.createLinearGradient(-14,0,14,0);[[0,"#9a6a22"],[.28,"#ffe9a6"],[.48,"#fffbe6"],[.62,"#f0c45c"],[1,"#8a5a18"]].forEach(q=>L.addColorStop(...q));
  g.lineJoin="round";g.shadowColor="rgba(255,196,84,.75)";g.shadowBlur=16;g.strokeStyle="#1d1206";g.lineWidth=10;g.stroke(body);g.stroke(dot);g.shadowBlur=0;g.fillStyle=L;g.fill(body);g.fill(dot);
  g.strokeStyle="rgba(255,240,190,.9)";g.lineWidth=1.6;g.stroke(body);g.stroke(dot);}
 const s=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(EXC,x-10,y-30+Math.sin(timeNow*2.6+x)*1.6,20,30);ctx.imageSmoothingEnabled=s;}
