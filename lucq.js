/* ===== 루시퍼 Q: 보라색 지옥불 =====
   한 칸 320. 0 바닥 1 폭발 2 번짐 3·4 잦아듦 5 불씨 6 연기 7 빈 바닥, 8~23 타는 불꽃(바닥 없이, 사람 앞뒤로 나눠 그린다)
   끝날 때는 테두리부터 안으로 오므라들며 사라진다 */
const LQ=new Image();LQ.src="assets/luc-q-v2.webp";let lqL=[],_lqT=0;
const LQ_IN=5.5,LQ_END=3.2,LQ_PRE=1.4,lqHere=()=>inInterior||inStation||null;
function lqAdd(x,y,r){lqL.push({x,y,r,t:0,in:lqHere(),life:lqHere()?LQ_IN:LUC_FIRE});const on=lqL.filter(q=>q.t<q.life-LQ_PRE);if(on.length>6)on[0].t=on[0].life-LQ_PRE;}
const lqU=q=>clamp((q.t-q.life+LQ_PRE)/LQ_END,0,1),lqS=q=>{const u=lqU(q);return 1-.94*u*u*(1.6-.6*u);},lqM=(a,b,t)=>clamp((t-a)/(b-a),0,1);
function lqTick(dt){if(!lqL.length)return;const h=lqHere();lqL=lqL.filter(q=>{if(q.in!==h)return !q.in;q.t+=dt;return lqU(q)<1;});
 if((_lqT-=dt)<=0){_lqT=.3;for(const q of lqL)if(q.in===h&&q.t>.2&&q.t<q.life)flameLists().forEach(([l])=>l.forEach(e=>{if(!e.dead&&!(e.flame&&e.flame.k==="lucifer")&&Math.hypot(e.x-q.x,(e.y-q.y)*1.65)<q.r*lqS(q))setFlame(e,"lucifer",1);}));}}
function lqCell(q,f,a,y0,y1){if(a<=.01)return;y0=y0||0;y1=y1||320;const k=q.r*lqS(q)/147;ctx.globalAlpha=a;ctx.drawImage(LQ,f%4*320,(f>>2)*320+y0,320,y1-y0,q.x-160*k,q.y+(y0-208)*k,320*k,(y1-y0)*k);}
function lqBase(q){const t=q.t,u=lqU(q);
 if(t<.12)lqCell(q,0,lqM(0,.05,t));else if(t<.27)lqCell(q,1,1);else if(t<.45)lqCell(q,2,1);
 else if(u<=0){lqCell(q,7,1);if(t<.8)lqCell(q,2,1-lqM(.45,.8,t));}
 else{const F=[7,3,4,5,6],i=Math.min(3,Math.floor(u*4.6)),w=clamp(u*4.6-i,0,1),A=1-lqM(.86,1,u);lqCell(q,F[i],A);lqCell(q,F[i+1],A*w);}}
const lqFire=(q,y0,y1)=>{const a=lqM(.4,.62,q.t)*(1-lqM(.3,.78,lqU(q)));lqCell(q,8+(Math.floor(q.t*12+q.x*.05)%16+16)%16,a,y0,y1);};
const lqSee=()=>{const h=lqHere();return LQ.complete&&LQ.naturalWidth?lqL.filter(q=>q.in===h&&inView(q.x,q.y-60,q.r*1.6)):[];},lqOn=f=>{const sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;f();ctx.globalAlpha=1;ctx.imageSmoothingEnabled=sm;};
function lqGround(){if(lqL.length)lqOn(()=>lqSee().forEach(lqBase));}
function lqFlames(D){if(lqL.length)for(const q of lqSee()){const k=q.r*lqS(q)/147;D.push({y:q.y-20*k,f:()=>lqOn(()=>lqFire(q,0,204))},{y:q.y+62*k,f:()=>lqOn(()=>lqFire(q,204,320))});}}
