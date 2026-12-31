/* ===== 교도소 풋살 5대5 =====
   그림(prison-soccer) 좌표에 FS_K를 곱해 쓴다. 우리 편은 왼쪽에서 오른쪽으로 공격한다.
   경주처럼 시합 동안에는 바깥 세상이 멈추고 형량만 흐른다. t: 0 우리 편, 1 상대 편 */
const FS_K=1.5,FS_W=1792*FS_K,FS_H=1344*FS_K,FS_T=360*FS_K,FS_B=1027*FS_K,FS_G0=590*FS_K,FS_G1=746*FS_K,FS_MY=(FS_G0+FS_G1)/2,FS_TIME=120,FS_CX=895*FS_K;
const fsL=y=>(325-(y/FS_K-360)*.207)*FS_K,fsR=y=>(1468+(y/FS_K-360)*.2055)*FS_K,fsGoal=t=>({x:t?fsR(FS_MY):fsL(FS_MY),y:FS_MY}); /* t번 골대: 0 왼쪽(우리 골대) */
/* 자리: 자기 골대에서 앞으로 간 정도, 위아래 */
const FS_POS=[[.02,.5],[.24,.5],[.46,.2],[.46,.8],[.66,.5]],FS_US=["f0721","f5192","f4408","f3147"],FS_THEM=["f2084","g1","g2","g3","f0918"];
let fs=null,fsIm=null,fsWait=0;
function fsNow(){try{return!!fs;}catch(e){return false;}}
function fsMan(t,i,k){return{t,i,k:k?"n-"+k:null,sprite:k?"n-"+k:null,gk:i===0,me:!k,x:0,y:0,vx:0,vy:0,face:t?Math.PI:0,walk:0,sp:k?rand(168,190):0,st:100,cd:rand(.3,1),stun:0,lun:0,kick:0,dive:0,th:rand(0,.3),wx:0,wy:0,wt:0,hold:0,no:0,seed:rand(0,9)};}
function fsHome(p,b){ /* 공을 따라 줄 전체가 움직인다 */
 const q=FS_POS[p.i],H=fs,own=H.b.own,att=own?own.t===p.t:H.b.lt===p.t,by=clamp(b.y,FS_T,FS_B),d=p.t?-1:1,L=fsL(FS_MY)+60,R=fsR(FS_MY)-60,W=R-L,bx=clamp((b.x-L)/W,0,1),f=p.t?1-bx:bx;
 let a=clamp(q[0]+(f-.45)*.62+(att?.09:-.07),.05,.93),y=q[1]+((by-FS_T)/(FS_B-FS_T)-.5)*.34;
 return{x:p.t?R-a*W:L+a*W+0*d,y:FS_T+clamp(y,.08,.92)*(FS_B-FS_T)};}
function fsKick(t){ /* 가운데에서 다시 시작 */
 const H=fs;H.all.forEach(p=>{const q=FS_POS[p.i],a=Math.min(q[0],.44),L=fsL(FS_MY)+60,W=fsR(FS_MY)-60-L;p.x=p.t?L+W-a*W:L+a*W;p.y=FS_T+q[1]*(FS_B-FS_T);p.vx=p.vy=0;p.stun=p.lun=p.dive=p.kick=0;p.face=p.t?Math.PI:0;p.cd=rand(.4,1.1);});
 const s=t?H.all.find(p=>p.t===1&&p.i===4):H.me;s.x=FS_CX+(t?26:-26);s.y=670*FS_K;H.b={x:FS_CX,y:670*FS_K,z:0,vx:0,vy:0,vz:0,own:s,lt:t,no:null,nt:0,r:0};H.dead=1.1;H.set=null;}
function fsStart(){
 const imp=()=>{fs={t:FS_TIME,s:[0,0],my:0,end:0,msg:"",mt:0,set:null,dead:0,call:0,pow:-1,all:[],hint:6,hard:Math.min(6,story.fsw|0)};
  fs.me=fsMan(0,4,null);fs.all=[...FS_US.map((k,i)=>fsMan(0,i,k)),fs.me,...FS_THEM.map((k,i)=>fsMan(1,i,k))];fs.all.forEach(p=>{if(p.t)p.sp*=.94+fs.hard*.012;});
  fsKick(0);fs.dead=1.8;fsSay("시합 시작",1.6);fs.cx=FS_CX;fs.cy=670*FS_K;clickHeld=false;clickGo=null;cancelAim();joy.x=joy.y=0;$("toast").style.display="none";$("wrap").classList.add("futsal");resize();particles=[];floaters=[];shake=0;fsHud(1);fsWh(1);};
 if(fs||fsWait)return;fsWait=1;if(!fsIm){fsIm=new Image();fsIm.src="assets/prison-soccer-v1.webp";}
 [...FS_US,...FS_THEM].forEach(k=>{const F=FOLK8["n-"+k];if(!F.im)folkLoad(F,"n-"+k);});
 const t0=performance.now(),chk=()=>{const ok=fsIm.complete&&fsIm.naturalWidth;if(ok&&([...FS_US,...FS_THEM].every(k=>FOLK8["n-"+k].ok)||performance.now()-t0>7000)){fsWait=0;if(player.prison&&player.jailed&&!player.dead&&mode==="play"&&!(prisonAlarm>0)&&!PW&&!race)imp();return;}
  if(performance.now()-t0>15000||fsIm.complete&&!fsIm.naturalWidth){fsWait=0;fsIm=null;toast("⚽ 경기장을 불러오지 못했다. 잠시 뒤 다시 해 보자",2600);return;}setTimeout(chk,80);};chk();}
function fsExit(done){const H=fs;if(!H)return;fs=null;$("wrap").classList.remove("futsal");keys.w=keys.a=keys.s=keys.d=false;for(const k in keys)keys[k]=false;joy.x=joy.y=0;shake=0;particles=[];floaters=[];resize();cam.x=player.x;cam.y=player.y;pwCd.futsal=timeNow+PW_CD;pwEx=timeNow+30;prisonPhaseT=Math.max(prisonPhaseT,35);
 if(done){const w=H.s[0]>H.s[1],d=H.s[0]===H.s[1],lv=player.level,e=Math.round((12+lv*9)*(w?1:d?.5:.25)+Math.min(3,H.my)*(2+lv*1.5)),c=w?pwCut(40,1):0;if(w)story.fsw=Math.min(99,(story.fsw|0)+1);gainExp(e);
  toast("⚽ <b>"+H.s[0]+" : "+H.s[1]+" "+(w?"이겼다":d?"비겼다":"졌다")+"</b>"+(H.my?" · 내 골 "+H.my:"")+" · 경험치 +"+e+(c?" · 형량 -"+c+"초":""),4200);}
 else toast("⚽ 시합을 그만뒀다",1800);updateHUD();saveGame(false);}
function fsSay(t,s){fs.msg=t;fs.mt=s;}
function fsWh(n){beep(2300,.13,"square",.025);if(n>1)setTimeout(()=>beep(2300,.3,"square",.025),190);}
const fsD=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function fsShot(p,tx,ty,v,vz){const b=fs.b,a=Math.atan2(ty-p.y,tx-p.x);p.face=a;p.kick=.24;b.own=null;b.lt=p.t;b.lp=p;b.no=p;b.nt=.38;b.x=p.x+Math.cos(a)*24;b.y=p.y+Math.sin(a)*24;b.z=3;b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.vz=vz||0;b.sv=0;beep(150,.06,"square",.045);beep(90,.09,"triangle",.05);}
function fsGoalShot(p,pw,ay){ /* pw 0~1 힘, ay -1~1 위아래 */
 const g=fsGoal(1-p.t),d=fsD(p,g),e=(p.me?.05:.085-(p.t?fs.hard*.004:0))*(.45+d/620);let ty=g.y+ay*(FS_G1-FS_G0)*.4;const a=Math.atan2(ty-p.y,g.x-p.x)+rand(-e,e),L=Math.hypot(g.x-p.x,ty-p.y);
 fsShot(p,p.x+Math.cos(a)*L,p.y+Math.sin(a)*L,560+pw*300,60+pw*190);if(pw>.75)shake=2;}
function fsOpen(p,q){ /* 패스 길이 트였는가: 상대가 길에서 떨어진 거리 */
 let m=260;const dx=q.x-p.x,dy=q.y-p.y,l2=dx*dx+dy*dy||1;fs.all.forEach(o=>{if(o.t===p.t)return;const u=clamp(((o.x-p.x)*dx+(o.y-p.y)*dy)/l2,.08,1);m=Math.min(m,Math.hypot(p.x+dx*u-o.x,p.y+dy*u-o.y));});return m;}
function fsPassTo(p,q){const d=fsD(p,q),v=clamp(250+d*.95,330,760),t=d/v,x=q.x+q.vx*t*.8,y=q.y+q.vy*t*.8;fsShot(p,x,y,v,d>420?110:0);fs.b.to=q;}
function fsBest(p,face){let b=null,bs=-1e9;const dir=p.t?-1:1;fs.all.forEach(q=>{if(q===p||q.t!==p.t||q.gk&&!p.gk&&face===undefined)return;const d=fsD(p,q);if(d<70||d>900)return;let s=Math.min(fsOpen(p,q),130)*1.6-Math.abs(d-300)*.18+(q.x-p.x)*dir*.22+(q.me?26:0);if(face!==undefined)s=Math.min(fsOpen(p,q),90)*.6+Math.cos(Math.atan2(q.y-p.y,q.x-p.x)-face)*330-d*.12-(q.gk?60:0);if(s>bs){bs=s;b=q;}});return b?{q:b,s:bs}:null;}
function fsTake(p){const b=fs.b;b.own=p;b.lt=p.t;b.to=null;b.z=0;b.vx=b.vy=b.vz=0;p.th=p.gk?.75:rand(.12,.3);if(p.gk)p.hold=.75;if(p.me){beep(420,.04,"triangle",.03);}}
function fsLose(p,q){p.stun=.5;p.cd=1;fsTake(q);q.th=.35;q.safe=.7;beep(200,.07,"square",.04);burst(p.x,p.y-6,"#c9d38a",6,70);}
function fsPlace(t,x,y,txt){ /* 공이 나갔다: 가까운 선수가 가서 다시 찬다 */
 const H=fs,b=H.b,C=H.all.filter(p=>p.t===t&&(txt==="골킥"?p.gk:!p.gk)).sort((a,c)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(c.x-x,c.y-y));let p=C[0];if(p.me&&C[1]&&Math.hypot(p.x-x,p.y-y)>150)p=C[1];
 H.b={x,y,z:0,vx:0,vy:0,vz:0,own:null,lt:t,no:null,nt:0,r:b.r,sv:0};H.set={p,x,y,t:0};fsSay(txt,1);fsWh(1);}
function fsScore(t){const H=fs,b=H.b;H.s[t]++;const p=b.lp,own=p&&p.t!==t;if(p&&p.me&&!own)H.my++;fsSay(own?"자책골":p&&p.me?"골! 내가 넣었다":t?"골을 내줬다":"골!",2);H.goal=2;H.gt=t;fsWh(2);if(!t){[523,659,784].forEach((f,i)=>setTimeout(()=>beep(f,.14,"triangle",.05),i*110+260));shake=4;}fsHud(1);}
function fsIn(){ /* 내 조작 */
 for(const k in keys)if(keys[k]&&keyReleased[k]&&performance.now()>=(keyHold[k]||0))keys[k]=false;
 let x=0,y=0;if(keys.a||keys.arrowleft)x--;if(keys.d||keys.arrowright)x++;if(keys.w||keys.arrowup)y--;if(keys.s||keys.arrowdown)y++;
 if(joy.active){const m=Math.hypot(joy.x,joy.y);if(m>.1){const k=Math.min(1,(m-.1)/.8)/m;x=joy.x*k;y=joy.y*k;}else x=y=0;}const m=Math.hypot(x,y);return m>1?[x/m,y/m]:[x,y];}
function fsDown(k){const H=fs;if(!H||H.end)return;const me=H.me,b=H.b;
 if(k==="s"){if(b.own===me||b.to===me&&fsD(b,me)<150)H.pow=0;else if(me.stun<=0&&me.lun<=0&&me.cd<=0&&!H.set&&H.dead<=0){let a=me.face;const o=b.own&&b.own.t?b.own:b;if(fsD(me,o)<130)a=Math.atan2(o.y-me.y,o.x-me.x);me.face=a;me.lun=.3;me.cd=.85;beep(260,.05,"triangle",.03);}}
 if(k==="p"){if(b.own===me){if(H.dead>0)return;const[ix,iy]=fsIn(),q=fsBest(me,Math.hypot(ix,iy)>.2?Math.atan2(iy,ix):me.face);if(q)fsPassTo(me,q.q);}else{H.call=1.3;floater(me.x,me.y-104,"여기!","#fff");}}}
function fsUp(k){const H=fs;if(!H||k!=="s"||H.pow<0)return;const pw=clamp(H.pow/.65,.18,1),me=H.me;H.pow=-1;if(H.b.own!==me||H.dead>0&&!H.end)return;
 const[ix,iy]=fsIn(),g=fsGoal(1),a=Math.hypot(ix,iy)>.2?Math.atan2(iy,ix):me.face;if(Math.cos(a-Math.atan2(g.y-me.y,g.x-me.x))<-.1){fsShot(me,me.x+Math.cos(a)*200,me.y+Math.sin(a)*200,480+pw*260,80);return;}
 fsGoalShot(me,pw,Math.abs(iy)>.25?clamp(iy*1.2,-1,1):fs.all.find(p=>p.t&&p.gk).y>FS_MY?-.8:.8);}
function fsGo(p,x,y,sp,dt,near){const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy),v=d<(near||10)?0:Math.min(sp,d*5);const tx=d>.1?dx/d*v:0,ty=d>.1?dy/d*v:0,k=Math.min(1,dt*9);p.vx+=(tx-p.vx)*k;p.vy+=(ty-p.vy)*k;}
function fsAi(p,dt){
 const H=fs,b=H.b,o=b.own,dir=p.t?-1:1,g=fsGoal(1-p.t);
 if(H.set){if(H.set.p===p){fsGo(p,H.set.x-dir*6,H.set.y,235,dt,4);return;}const h=fsHome(p,b);let x=h.x,y=h.y;if(p.t!==H.set.p.t&&Math.hypot(x-b.x,y-b.y)<130)x-=dir*130;fsGo(p,x,y,p.sp*.8,dt);return;}
 if(o===p){ /* 공을 가졌다 */
  let nd=1e9,no=null;H.all.forEach(q=>{if(q.t!==p.t&&!(q.stun>0)){const d=fsD(p,q);if(d<nd){nd=d;no=q;}}});
  if(p.gk){p.vx*=.8;p.vy*=.8;if((p.hold-=dt)<0){const q=fsBest(p);fsPassTo(p,q?q.q:H.all.find(z=>z.t===p.t&&z.i===1));}return;}
  const d=fsD(p,g),me=H.me;if((p.th-=dt)<0&&H.dead<=0){p.th=rand(.16,.3);
   if(!p.t&&H.call>0&&fsOpen(p,me)>26&&fsD(p,me)>60){H.call=0;fsPassTo(p,me);return;}
   const ang=Math.abs(p.y-FS_MY)/Math.max(60,Math.abs(g.x-p.x));if(d<560&&ang<1.5&&(Math.random()<(d<330?.85:.36)+(p.t?H.hard*.015:0))&&fsOpen(p,{x:g.x-dir*70,y:g.y})>14){fsGoalShot(p,clamp(d/520,.3,.95),pick([-.85,-.6,.6,.85]));return;}
   const q=fsBest(p);if(q&&(nd<78&&Math.random()<.62||Math.random()<.14)&&fsOpen(p,q.q)>30){fsPassTo(p,q.q);return;}}
  let ax=g.x-p.x,ay=(g.y-p.y)*(d<520?1:.35)+(p.wy||0);const l=Math.hypot(ax,ay)||1;ax/=l;ay/=l;if(no&&nd<120&&(no.x-p.x)*dir>-20){const s=(no.y-p.y)*1>0?-1:1,w=(1-nd/120)*1.25;ay+=s*w;ax*=1-w*.3;}
  if(p.y<FS_T+60&&ay<0||p.y>FS_B-60&&ay>0)ay*=-.4;fsGo(p,p.x+ax*200,p.y+ay*200,p.sp*.93,dt);return;}
 if(p.gk){ /* 골키퍼: 공과 골대 사이 */
  const m=fsGoal(p.t),ln=p.t?fsR:fsL,sh=!o&&b.vx*dir<-220&&Math.abs(b.x-m.x)<620;let y,x;
  if(sh){const t=clamp((b.x-m.x)/-b.vx,0,2);y=clamp(b.y+b.vy*t*.97,FS_G0-6,FS_G1+6);x=ln(y)+dir*20;if(p.dive<=0&&t<.36&&Math.abs(y-p.y)>26&&!b.sv){p.dive=.62;p.dy=Math.sign(y-p.y);p.dv=clamp(Math.abs(y-p.y)/.3,120,p.t?265+H.hard*5:270);}}
  else{const f=clamp((Math.abs(b.x-m.x))/900,.1,1);y=clamp(FS_MY+(b.y-FS_MY)*.42*(1.15-f*.6),FS_G0+22,FS_G1-22);x=ln(y)+dir*(24+f*46);if(!o&&fsD(b,m)<230&&Math.hypot(b.vx,b.vy)<230&&b.z<30){x=b.x;y=b.y;}}
  if(p.dive>.2){p.vx=0;p.vy=p.dy*p.dv;}else fsGo(p,x,y,sh?150:172,dt,3);return;}
 const def=!o||o.t!==p.t,free=H.all.filter(q=>q.t===p.t&&!q.gk&&!q.me).sort((a,c)=>fsD(a,b)-fsD(c,b));
 if(!o&&(free[0]===p||b.to===p)){const s=Math.hypot(b.vx,b.vy),t=clamp(fsD(p,b)/(p.sp+s*.4),0,.7);if(!(b.to&&b.to!==p&&b.to.t===p.t&&s>200)){fsGo(p,b.x+b.vx*t,b.y+b.vy*t,p.sp*1.13,dt,2);return;}}
 if(o&&o.t!==p.t&&!o.gk&&free[0]===p){ /* 붙어서 뺏는다 */
  const og=fsGoal(p.t),a=Math.atan2(og.y-o.y,og.x-o.x),d=fsD(p,o);fsGo(p,o.x+Math.cos(a)*(d>90?34:12),o.y+Math.sin(a)*(d>90?34:12),p.sp*1.05,dt,3);
  if(d<58&&p.cd<=0&&!(o.safe>0)&&H.dead<=0){p.cd=rand(1.1,1.9)-(p.t?H.hard*.04:0);p.lun=.26;p.face=Math.atan2(o.y-p.y,o.x-p.x);}return;}
 const h=fsHome(p,b);if((p.wt-=dt)<0){p.wt=rand(.8,2);p.wx=rand(-70,70);p.wy=rand(-60,60);}
 let x=h.x+p.wx,y=h.y+p.wy;if(def&&o){let q=null,qd=230;H.all.forEach(z=>{if(z.t!==p.t&&!z.gk&&z!==o){const d=Math.hypot(z.x-h.x,z.y-h.y);if(d<qd){qd=d;q=z;}}});if(q){const og=fsGoal(p.t),a=Math.atan2(og.y-q.y,og.x-q.x);x=q.x+Math.cos(a)*52;y=q.y+Math.sin(a)*52;}}
 else if(!def)H.all.forEach(z=>{if(z.t!==p.t&&!z.gk){const d=fsD(z,p);if(d<95){x+=(p.x-z.x)/(d||1)*70;y+=(p.y-z.y)/(d||1)*70;}}});
 fsGo(p,x,y,p.sp*(Math.hypot(x-p.x,y-p.y)>160?1:.72),dt,14);}
function fsUpdate(dt){
 const H=fs;if(!H)return;timeNow+=dt;shake=Math.max(0,shake-dt*22);H.mt-=dt;H.hint-=dt;if(H.call>0)H.call-=dt;particles=particles.filter(p=>{p.t+=dt;p.x+=(p.vx||0)*dt;p.y+=(p.vy||0)*dt;return p.t<p.life;});floaters=floaters.filter(f=>{f.t+=dt;f.y-=22*dt;return f.t<1;});
 sentenceT=Math.max(1,sentenceT-dt);
 if(H.end){if((H.end-=dt)<=0)return fsExit(true);}
 const b=H.b,me=H.me;if(H.dead>0)H.dead-=dt;else if(!H.end&&!H.goal&&!H.set)H.t-=dt;
 if(!H.end&&H.t<=0&&!H.goal){H.t=0;H.end=2.6;H.pow=-1;fsSay(H.s[0]>H.s[1]?"이겼다!":H.s[0]<H.s[1]?"졌다":"비겼다",2.6);fsWh(2);}
 if(H.pow>=0)H.pow=b.own===me?H.pow+dt:-1;
 const still=H.dead>0&&!H.goal;
 H.all.forEach(p=>{
  p.cd-=dt;p.stun-=dt;p.kick-=dt;p.dive-=dt;p.safe=(p.safe||0)-dt;const was=p.lun;p.lun-=dt;
  if(still||H.end){p.vx*=.8;p.vy*=.8;}
  else if(H.goal){if(p.t===H.gt&&!p.gk){fsGo(p,b.lp&&b.lp.t===p.t?b.lp.x+Math.cos(p.seed*7)*56:p.x,b.lp&&b.lp.t===p.t?b.lp.y+Math.sin(p.seed*7)*44:p.y,150,dt,16);}else{p.vx*=.9;p.vy*=.9;}}
  else if(p.stun>0){p.vx*=.86;p.vy*=.86;}
  else if(p.lun>0){p.vx=Math.cos(p.face)*340;p.vy=Math.sin(p.face)*340;
   const o=b.own;if(o&&o.t!==p.t&&!o.gk&&!(o.safe>0)&&fsD(p,o)<37){p.lun=0;if(Math.random()<(p.me?.82:o.me?.46+(H.hard*.015):.5))fsLose(o,p);else{p.stun=.45;o.safe=.5;}}
   else if(!o&&fsD(p,b)<36&&b.z<30)fsTake(p);}
  else if(was>0&&p.lun<=0&&b.own!==p)p.stun=p.me?.22:.4;
  else if(p.me){
   if(H.set&&H.set.p===p)fsGo(p,H.set.x-6,H.set.y,235,dt,4);
   else{const[ix,iy]=fsIn(),il=Math.hypot(ix,iy),run=(keys.shift||H.dash)&&p.st>1&&il>.1;p.st=clamp(p.st+(run?-24:17)*dt,0,100);const v=(run?252:178)*(b.own===p?.93:1)*(H.pow>=0?.8:1)*(1+Math.min(.1,(player.level-1)*.004));
    const dx=ix*v-p.vx,dy=iy*v-p.vy,d=Math.hypot(dx,dy),s=Math.min(d,1500*dt);if(d>.01){p.vx+=dx/d*s;p.vy+=dy/d*s;}if(il>.1)p.face=Math.atan2(iy,ix);}}
  else fsAi(p,dt);
  const sp=Math.hypot(p.vx,p.vy);p.x+=p.vx*dt;p.y+=p.vy*dt;p.mv=sp>14;if(p.mv){p.walk+=sp*dt/96*Math.PI*2;if(!p.me&&p.lun<=0&&p.dive<=0&&sp>26){const a=Math.atan2(p.vy,p.vx);p.face=angLerp(p.face,a,Math.min(1,dt*11));}}
  else if(!p.me&&p.kick<=0){const a=Math.atan2(b.y-p.y,b.x-p.x);if(b.own!==p)p.face=angLerp(p.face,a,Math.min(1,dt*6));}
  p.y=clamp(p.y,FS_T-34,FS_B+26);p.x=clamp(p.x,fsL(p.y)-(p.gk?6:22),fsR(p.y)+(p.gk?6:22));});
 for(let i=0;i<H.all.length;i++)for(let j=i+1;j<H.all.length;j++){const a=H.all[i],c=H.all[j],dx=c.x-a.x,dy=(c.y-a.y)*1.5,d=Math.hypot(dx,dy);if(d<30&&d>.01){const k=(30-d)*.5/d;a.x-=dx*k;c.x+=dx*k;a.y-=dy*k*.6;c.y+=dy*k*.6;}}
 fsBall(dt);
 if(H.goal){if((H.goal-=dt)<=0){H.goal=0;if(H.t>0)fsKick(1-H.gt);else H.dead=0;}}
 const k=Math.min(1,dt*4.2),tx=b.x*.62+me.x*.38,ty=b.y*.6+me.y*.4;H.cx+=(tx-H.cx)*k;H.cy+=(ty-H.cy)*k;const hw=VW/ZOOM/2,hh=VH/ZOOM/2;H.cx=hw*2>=FS_W?FS_W/2:clamp(H.cx,hw,FS_W-hw);H.cy=hh*2>=FS_H?FS_H/2:clamp(H.cy,hh,FS_H-hh);
 if((H.ht=(H.ht||0)-dt)<0){H.ht=.2;fsHud();}}
function fsBall(dt){
 const H=fs,b=H.b;b.nt-=dt;
 if(H.set){const S=H.set;S.t+=dt;if(Math.hypot(S.p.x-S.x,S.p.y-S.y)<26||S.t>3.5){S.p.x=S.t>3.5?S.x:S.p.x;S.p.y=S.t>3.5?S.y:S.p.y;H.set=null;fsTake(S.p);S.p.safe=1.2;S.p.face=S.p.t?Math.PI:0;}return;}
 if(b.own){const o=b.own,q=o.gk?14:23,bx=o.x+Math.cos(o.face)*q,by=o.y+Math.sin(o.face)*q*.8+2;b.x+=(bx-b.x)*Math.min(1,dt*18);b.y+=(by-b.y)*Math.min(1,dt*18);b.z=o.gk?26:o.mv?Math.abs(Math.sin(o.walk))*3:0;b.vx=o.vx;b.vy=o.vy;b.r+=Math.hypot(o.vx,o.vy)*dt*.09;
  if(!H.goal&&!H.end&&!o.gk){if(o.x<fsL(o.y)-2||o.x>fsR(o.y)+2||o.y<FS_T-6||o.y>FS_B+6)fsOut();}return;}
 const f=b.z>1?.25:.95,e=Math.exp(-f*dt);b.vx*=e;b.vy*=e;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vz-=520*dt;b.z+=b.vz*dt;if(b.z<=0){b.z=0;b.vz=b.vz<-70?-b.vz*.45:0;}b.r+=Math.hypot(b.vx,b.vy)*dt*.09;
 if(H.goal){const g=H.gt?fsL:fsR,s=H.gt?-1:1,lx=g(b.y);if((b.x-lx)*s>52){b.x=lx+s*52;b.vx*=-.12;}b.y=clamp(b.y,FS_G0+8,FS_G1-8);b.vx*=1-Math.min(1,dt*5);b.vy*=1-Math.min(1,dt*5);return;}
 if(H.end)return;
 const v=Math.hypot(b.vx,b.vy);
 for(const p of H.all){if(p===b.no&&b.nt>0||p.stun>0)continue;const dx=Math.abs(p.x-b.x),dy=Math.abs(p.y-b.y);
  if(p.gk){const r=p.dive>.1?50:25;if(dx<24+v*dt&&dy<r&&b.z<96&&b.sv!==p){const own=p.t===b.lt;b.sv=p;const c=own?1:clamp((dy<14?.9:dy<26?.62:.42)-(v-520)*.0009-(b.z>62?.12:0)+(p.t?H.hard*.012:0),.12,.94);
     if(Math.random()<c){if(v>640&&!own&&Math.random()<.5){b.vx*=-.28;b.vy=(b.y>FS_MY?1:-1)*rand(120,240);b.lt=p.t;b.lp=p;b.vz=90;b.no=p;b.nt=.3;beep(170,.08,"square",.05);}else{fsTake(p);if(!own){beep(230,.08,"triangle",.05);if(v>380)fsSay(p.t?"막혔다":"막았다!",.9);}}return;}}}
  else if(dx<21&&dy<17&&b.z<34){if(v>600&&p.t!==b.lt){b.vx*=-.25;b.vy=b.vy*.4+rand(-90,90);b.lt=p.t;b.lp=p;b.no=p;b.nt=.22;return;}if(v>600&&p!==b.to&&p.t===b.lt)continue;fsTake(p);return;}}
 const L=fsL(b.y),R=fsR(b.y);
 if(b.x<L-4||b.x>R+4){const t=b.x<L?1:0;if(b.y>FS_G0+4&&b.y<FS_G1-4&&b.z<104)return fsScore(t);
  if(b.z<112&&(Math.abs(b.y-FS_G0)<9||Math.abs(b.y-FS_G1)<9)){b.x=b.x<L?L+4:R-4;b.vx*=-.55;b.vy*=.7;b.lp=null;beep(880,.09,"square",.05);fsSay("골대!",.9);return;}return fsOut();}
 if(b.y<FS_T-5||b.y>FS_B+5)fsOut();}
function fsOut(){const H=fs,b=H.b,o=1-b.lt,y=clamp(b.y,FS_T,FS_B),L=fsL(y),R=fsR(y);if(b.own)b.own.cd=.6;
 if(b.y<FS_T-4||b.y>FS_B+4)return fsPlace(o,clamp(b.x,L+20,R-20),b.y<FS_T?FS_T+4:FS_B-4,"사이드 킥");
 const d=b.x<(L+R)/2?0:1; /* d번 골대 쪽 선 */ if(b.lt===d){const cy=b.y<FS_MY?FS_T+8:FS_B-8;return fsPlace(o,d?fsR(cy)-10:fsL(cy)+10,cy,"코너킥");}
 fsPlace(d,d?R-60:L+60,FS_MY,"골킥");}
function fsKey(k,e){if(!fs)return false;if(e.repeat)return true;if(k==="j"||k===" "||k==="z")fsDown("s");else if(k==="k"||k==="x"||k==="l")fsDown("p");return true;}
function fsHud(){const H=fs;if(!H)return;const t=Math.ceil(H.t),s=H.s[0]+" : "+H.s[1],c=Math.floor(t/60)+":"+String(t%60).padStart(2,"0");if($("fsS").textContent!==s)$("fsS").textContent=s;if($("fsT").textContent!==c)$("fsT").textContent=c;const h=H.b.own===H.me||H.b.to===H.me,a=h?"슛":"태클",p=h?"패스":"여기!";if($("fsA").textContent!==a)$("fsA").textContent=a;if($("fsP").textContent!==p)$("fsP").textContent=p;}
function fsDraw(p){const x=p.x,y=p.y,mv=p.mv&&p.stun<=0;ctx.save();
 ctx.strokeStyle=p.me?"rgba(255,224,102,.95)":p.t?"rgba(255,92,92,.75)":"rgba(120,200,255,.8)";ctx.lineWidth=p.me?3:2.2;ctx.beginPath();ctx.ellipse(x,y+1,21,8.5,0,0,7);ctx.stroke();
 if(p.me){const S=[player._dir,player.walkAmp,player._run,player.moving,player.pose];player._dir=dirFromFace(p.face);player.walkAmp=1;player._run=Math.hypot(p.vx,p.vy)>200;player.moving=mv;player.pose=null;try{drawPlayerSprite(x,y,p.face,p.walk,mv,0,0);}finally{[player._dir,player.walkAmp,player._run,player.moving,player.pose]=S;}}
 else drawFolk8(p,x,y,p.face,p.walk,mv,0,0);ctx.restore();}
function fsRender(){
 const H=fs;if(!H)return;ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle="#3c4a34";ctx.fillRect(0,0,VW,VH);const sh=shake?rand(-shake,shake):0;
 ctx.save();ctx.translate(VW/2+sh,VH/2+sh*.6);ctx.scale(ZOOM,ZOOM);cam.x=H.cx;cam.y=H.cy;ctx.translate(-Math.round(H.cx*ZOOM*DPR)/(ZOOM*DPR),-Math.round(H.cy*ZOOM*DPR)/(ZOOM*DPR));ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="medium";
 {const hw=VW/ZOOM/2+8,hh=VH/ZOOM/2+8,sx=Math.max(0,(H.cx-hw)/FS_K),sy=Math.max(0,(H.cy-hh)/FS_K),ex=Math.min(1792,(H.cx+hw)/FS_K),ey=Math.min(1344,(H.cy+hh)/FS_K);ctx.drawImage(fsIm,sx,sy,ex-sx,ey-sy,sx*FS_K,sy*FS_K,(ex-sx)*FS_K,(ey-sy)*FS_K);}
 const b=H.b,L=[...H.all].map(p=>({y:p.y,f:()=>fsDraw(p)}));L.push({y:b.own&&Math.sin(b.own.face)<-.3?b.own.y-1:b.y+(b.own?6:0),f:()=>{
  ctx.fillStyle="rgba(16,24,12,.34)";ctx.beginPath();ctx.ellipse(b.x+2,b.y+1,8.5-Math.min(3,b.z*.03),4,0,0,7);ctx.fill();const y=b.y-6.5-b.z;ctx.save();ctx.translate(b.x,y);ctx.fillStyle="#15171c";ctx.beginPath();ctx.arc(0,0,8.6,0,7);ctx.fill();ctx.fillStyle="#f6f7f4";ctx.beginPath();ctx.arc(0,0,7.3,0,7);ctx.fill();ctx.save();ctx.clip();ctx.rotate(b.r);ctx.fillStyle="#23262e";for(let i=0;i<6;i++){const a=i*Math.PI/3,r=i?6.6:0;ctx.beginPath();ctx.arc(Math.cos(a)*r,Math.sin(a)*r,i?1.9:2.5,0,7);ctx.fill();}ctx.restore();ctx.restore();}});
 L.sort((a,c)=>a.y-c.y).forEach(d=>d.f());
 particles.forEach(p=>{ctx.globalAlpha=Math.max(0,1-p.t/p.life);ctx.fillStyle=p.col;ctx.fillRect(p.x,p.y,p.size||4,p.size||4);});ctx.globalAlpha=1;
 const me=H.me,my=me.y-104+Math.sin(timeNow*5)*2;ctx.fillStyle="#ffe066";ctx.strokeStyle="rgba(20,20,20,.8)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(me.x-7,my);ctx.lineTo(me.x+7,my);ctx.lineTo(me.x,my+9);ctx.closePath();ctx.stroke();ctx.fill();
 if(H.pow>=0||me.st<60){const w=48,y=me.y+13,v=H.pow>=0?clamp(H.pow/.65,.05,1):me.st/100;ctx.fillStyle="rgba(12,14,18,.6)";ctx.fillRect(me.x-w/2-1,y-1,w+2,6);ctx.fillStyle=H.pow>=0?(v>.8?"#ff7a5c":"#ffe066"):"#8fd3ff";ctx.fillRect(me.x-w/2,y,w*v,4);}
 ctx.textAlign="center";ctx.font="bold 15px sans-serif";floaters.forEach(f=>{ctx.globalAlpha=Math.max(0,1-f.t);ctx.lineWidth=3;ctx.strokeStyle="rgba(0,0,0,.7)";ctx.strokeText(f.txt,f.x,f.y);ctx.fillStyle=f.col;ctx.fillText(f.txt,f.x,f.y);});ctx.globalAlpha=1;ctx.restore();
 /* 화면 밖의 나: 가장자리에 화살표 */
 {const X=(me.x-H.cx)*ZOOM+VW/2,Y=(me.y-40-H.cy)*ZOOM+VH/2;if(X<0||X>VW||Y<0||Y>VH){const x=clamp(X,16,VW-16),y=clamp(Y,16,VH-16),a=Math.atan2(Y-y,X-x);ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle="#ffe066";ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(-6,-8);ctx.lineTo(-6,8);ctx.fill();ctx.restore();}}
 ctx.save();ctx.textAlign="center";if(H.mt>0){ctx.globalAlpha=Math.min(1,H.mt*3);ctx.font="bold "+(VH<520?22:30)+"px sans-serif";ctx.lineWidth=5;ctx.strokeStyle="rgba(10,14,8,.75)";ctx.strokeText(H.msg,VW/2,VH*.27);ctx.fillStyle="#fff";ctx.fillText(H.msg,VW/2,VH*.27);}
 else if(H.hint>0&&!isTouch()){ctx.globalAlpha=Math.min(1,H.hint);ctx.font="14px sans-serif";ctx.lineWidth=4;ctx.strokeStyle="rgba(10,14,8,.75)";const t="방향키 이동 · Shift 달리기 · Space 슛/태클 (길게 누르면 세게) · K 패스/패스 부르기";ctx.strokeText(t,VW/2,VH-22);ctx.fillStyle="#fff";ctx.fillText(t,VW/2,VH-22);}
 ctx.restore();}
{const d=document.createElement("div");d.id="fsUI";d.innerHTML='<div id="fsBox"><i></i><b id="fsS">0 : 0</b><i class="r"></i><span id="fsT">2:00</span></div><button id="fsX" type="button" aria-label="시합 그만두기">✕</button><button id="fsA" class="fb" type="button">슛</button><button id="fsP" class="fb" type="button">패스</button><button id="fsR" class="fb" type="button">달리기</button>';$("wrap").appendChild(d);
 const hold=(id,dn,up)=>{const b=$(id);let pid=null;b.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();pid=e.pointerId;try{b.setPointerCapture(pid);}catch(x){}b.classList.add("on");dn();});const u=e=>{if(e.pointerId!==pid)return;pid=null;b.classList.remove("on");up&&up();};b.addEventListener("pointerup",u);b.addEventListener("pointercancel",u);b.addEventListener("contextmenu",e=>e.preventDefault());};
 hold("fsA",()=>fsDown("s"),()=>fsUp("s"));hold("fsP",()=>fsDown("p"));hold("fsR",()=>{if(fs)fs.dash=1;},()=>{if(fs)fs.dash=0;});
 let qt=0;$("fsX").addEventListener("click",e=>{e.stopPropagation();fsQuit();});window.fsQuit=()=>{if(!fs)return;if(performance.now()-qt<2500){qt=0;fsExit(false);}else{qt=performance.now();fsSay("한 번 더 누르면 그만둔다",2);}};
 addEventListener("keyup",e=>{const k=physKey(e);if(fs&&(k==="j"||k===" "||k==="z"))fsUp("s");});
 addEventListener("pointerdown",e=>{if(!fs||e.target!==cv)return;e.stopImmediatePropagation();e.preventDefault();if(e.pointerType==="mouse")fsDown(e.button===2?"p":"s");},true);addEventListener("pointerup",e=>{if(fs&&e.pointerType==="mouse"&&e.button===0&&e.target===cv)fsUp("s");},true);
 addEventListener("mousedown",e=>{if(fs&&e.target===cv)e.stopImmediatePropagation();},true);addEventListener("blur",()=>{if(fs){fs.dash=0;fs.pow=-1;}});}
