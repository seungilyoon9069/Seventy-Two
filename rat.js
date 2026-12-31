/* 쥐: 새 그림(rat-v2). 한 칸 176×96, 오른쪽을 본다. 0 서기 1 앞발 들기 2 몸 모으기 3·4 뻗기 5 딛기.
   키는 사람 발목쯤이라 작다. RAT_Q = 그림 1점이 게임에서 차지하는 크기 */
const RAT_IMG=new Image(),RAT_Q=.212,RAT_RUN=[2,3,4,5];RAT_IMG.src="assets/rat-v2.webp";
RAT_IMG.onload=()=>{const t=document.createElement("canvas");
 t.width=RAT_IMG.naturalWidth;t.height=RAT_IMG.naturalHeight;
 const tc=t.getContext("2d");tc.drawImage(RAT_IMG,0,0);
 tc.globalCompositeOperation="source-in";tc.fillStyle="#ff2244";
 tc.fillRect(0,0,t.width,t.height);RAT_IMG._tint=t;};
function drawRat(c,e){
 const moving=Math.hypot(e.vx,e.vy)>8;
 if(Math.abs(Math.cos(e.face))>0.25)e._ratFx=Math.cos(e.face)<0?-1:1;
 const fx=e._ratFx||1;
 if(!RAT_IMG.complete||!RAT_IMG.naturalWidth)return; /* 로딩 중엔 다른 그림체로 대체하지 않는다 */
 const at=e.attackT>0,T=Math.PI*2,ph=((e.walk%T)+T)%T/T,idle=(timeNow*.45+(e.seed||0))%1;
 const frame=at?e.attackT>.13?3:1:moving?RAT_RUN[Math.floor(ph*4)%4]:idle>.72&&Math.sin(timeNow*9)>-.2?1:0;
 const hop=moving&&!at?Math.max(0,Math.sin(ph*T-.6))*1.6:0,lunge=at?Math.sin((1-e.attackT/0.26)*Math.PI)*5:0,br=moving||at?1:1+Math.sin(timeNow*4+(e.seed||0))*.018;
 c.save();c.fillStyle="rgba(16,20,14,.32)";c.beginPath();c.ellipse(e.x+fx*lunge,e.y+.6,9-hop,2.3,0,0,T);c.fill();
 c.translate(e.x+fx*lunge,e.y+1-hop);
 c.scale(fx,br);c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
 const dr=m=>c.drawImage(m,frame*176,0,176,96,-100*RAT_Q,-78*RAT_Q,176*RAT_Q,96*RAT_Q);
 dr(RAT_IMG);
 if(e.hurtT>0&&RAT_IMG._tint){c.globalAlpha=Math.min(.6,e.hurtT*2.2);dr(RAT_IMG._tint);}
 c.restore();
}
