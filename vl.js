/* ===== 대저택: 1층 · 2층(vf 2) · 뒷마당(vf 3) =====
   VL_D: 문으로 이어진 두 자리 [층, x, y, 글, 층, x, y, 글]. 자리는 방 그림 자리 */
const VL_K={1:2,2:2,3:1.7},VL_O={1:[0,0],2:[0,0],3:[60,70]},vlP=(f,x,y)=>[(x-VL_O[f][0])*VL_K[f]/SHOP_K,(y-VL_O[f][1])*VL_K[f]/SHOP_K];
const VL_D=[[1,290,458,"📚 책장 밀어 보기",1,300,285,"📚 서재로 돌아가기"],[1,1175,1128,"🚪 게스트룸으로",1,1112,1262,"🚪 헬스장으로"],[1,1058,1552,"🚪 게스트룸으로",1,1102,1415,"🚪 욕실로"],[1,1060,1636,"🚪 세탁실로",1,1165,1634,"🚪 욕실로"],
 [1,686,782,"⬆ 2층으로 올라가기",2,640,912,"⬇ 1층으로 내려가기"],[1,862,142,"🚪 뒷마당으로",3,595,293,"🚪 거실로"],[2,465,488,"🚪 복도로",2,465,642,"🚪 마스터 침실로"],[2,700,488,"🚪 복도로",2,640,642,"🚪 드레스룸으로"],
 [2,1030,425,"⬇ 로비로 내려가기",2,965,608,"⬆ 스파 욕실로 올라가기"],[2,1205,274,"🚪 사우나로",2,1188,478,"🚪 스파 욕실로"],[2,1248,720,"🚪 복도로",2,1330,850,"🚪 게스트룸으로"],[2,1464,850,"🚪 헬스장으로",2,1550,822,"🚪 복도로"],
 [2,1120,850,"🎬 영화관으로",2,1100,1092,"🚪 복도로"],[2,1456,1130,"🍷 와인바로",2,1600,1228,"🎬 영화관으로"],[2,592,808,"🛋 라운지로",2,503,897,"🚪 복도로"],[2,470,1115,"🖼 아트 갤러리로",2,606,1158,"🛋 라운지로"]];
const VL_X={1:[[262,612,"✉ 책상 위 우편물 살펴보기","vc-0"],[396,1290,"🔒 금고 살펴보기","vc-2"],[355,232,"🐟 잉어 밥 주기","vl-koi"],[675,1054,"🎹 피아노 쳐 보기","vl-piano"],[475,600,"🍷 와인 둘러보기","vl-wine"]],
 2:[[622,300,"💎 유리 진열장 살펴보기","vc-1"],[370,418,"🛏 침실 둘러보기","vl-bed"],[1360,300,"📚 책 꺼내 보기","vl-book"],[670,1145,"🖼 그림 감상하기","vl-art"]],3:[[550,912,"🪨 돌바닥 살펴보기","vc-3"],[962,1090,"🐟 잉어 밥 주기","vl-koi"]]};
const VL_SEE={"vl-piano":"🎹 <b>피아노.</b> 건반 하나를 누르자 넓은 집에 소리가 길게 울린다","vl-wine":"🍷 <b>와인 창고.</b> 한 병에 수천만 원짜리가 줄지어 있다","vl-bed":"🛏 <b>마스터 침실.</b> 침대에 누웠던 흔적이 없다. 모델하우스 같다","vl-book":"📚 <b>서재.</b> 해부학 책만 유난히 손때가 묻었다","vl-art":"🖼 <b>아트 갤러리.</b> 그림 속 사람마다 눈이 비어 있다"};
const VL_FRONT=[%FX%,%FY%],vlIs=n=>/대저택$/.test(n||""),vlOpen=()=>{const q=story.hk;return!!q&&(q.s>4||q.s===4&&q.c===1);};
Object.assign(SHOP_R,%ROOMS%);
for(const f of[1,2,3]){const q=SHOP_R["villa"+(f>1?f:"")];q.act=[];VL_D.forEach((d,i)=>[0,1].forEach(s=>{const o=s*4;if(d[o]===f)q.act.push([...vlP(f,d[o+1],d[o+2]),40,d[o+3],"vd-"+i+"-"+s]);}));VL_X[f].forEach(a=>q.act.push([...vlP(f,a[0],a[1]),42,a[2],a[3]]));}
function vlDoor(d){ /* 문 앞. 들어가도 되면 true */
 if(!vlOpen()){toast("🔒 <b>"+d.name+"</b><br>문이 굳게 잠겨 있다. 초인종을 눌러도 대답이 없다",3000);beep(220,.14,"square",.04);return false;}
 if(wanted>0){toast("🚔 쫓기는 동안에는 들어갈 수 없다",2400);return false;}
 [2,3].forEach(f=>{const i=new Image();i.src="assets/shop-villa"+f+"-v1.webp";});return true;}
function vlGo(f,x,y){ /* 같은 층이면 자리만, 다른 층이면 방을 바꾼다 */
 const d=inInterior;if(!d||player.dead)return;player.pose=null;player.vx=player.vy=0;clickGo=null;const ch=(d.vf||1)!==f;
 if(ch){d.vf=f;makeInteriorNPCs(d.kind,d);pixTrim();}
 const p=vlP(f,x,y);player.x=p[0]*SHOP_K;player.y=p[1]*SHOP_K;collideInterior(player,15);
 followers.forEach((o,i)=>{o.x=player.x+(i%2?-1:1)*36;o.y=player.y+10;o.trail=null;});cam.x=player.x;cam.y=player.y;beep(ch?420:330,.1,"triangle",.04);
 if(ch){toast("🏛 <b>"+d.name+" "+vlNm(d)+"</b>",1800);saveGame(false);}updateHUD();}
const vlNm=d=>["","1층","2층","뒷마당"][d.vf||1];
const vlStory=()=>{const q=story.hk;return q&&q.s===4&&q.c===1&&q.on?q:null;};
function vlAct(k){
 if(k.startsWith("vd-")){const a=k.split("-"),d=VL_D[+a[1]],o=a[2]==="0"?4:0;vlGo(d[o],d[o+1],d[o+2]);return;}
 if(k==="vl-koi"){KOI.food=timeNow+9;KOI.fx=player.x;KOI.fy=player.y;beep(700,.06,"sine",.04);floater(player.x,player.y-92,"🐟 모여든다","#ffe9a8");return;}
 if(VL_SEE[k]){if(k==="vl-piano")[262,330,392,523].forEach((f,i)=>setTimeout(()=>beep(f,.35,"sine",.05),i*170));toast(VL_SEE[k],3400);return;}
 const q=vlStory(),i=+k.slice(3),has=b=>q&&(q.v>>b&1),got=(m,b)=>{q.v|=1<<b;beep(520+b*110,.14,"triangle",.05);toast(m,6000);updateHUD();saveGame(true);};
 if(i===3){if(!q){toast("🪨 연못 옆 돌바닥이다",2200);return;}if(!has(2)){toast("🚪 돌 틈 사이로 <b>철문</b>이 보인다. 잠겨 있다. 열쇠가 필요하다",3400);return;}hkGo(5);hkR.w=2.5;hkDoll();return;}
 if(!q){toast(["✉ 책상이 깨끗이 치워져 있다","💎 시계와 보석이 가지런히 놓여 있다","🔒 단단히 잠긴 금고다"][i],2400);return;}
 if(has(i)){toast("이미 살펴본 곳이다",1800);return;}
 if(i===0)got("✉ 기부 단체에서 온 감사 편지다. 받는 사람은 <b>유영칠</b>. 봉투 뒤에 <b>숫자 네 자리</b>가 적혀 있다",0);
 else if(i===1)got("💎 진열장 맨 아래 칸에 <b>서로 짝이 안 맞는 귀걸이</b>들이 있다. 칸마다 날짜가 붙어 있다. 피해자들이 사라진 날이다",1);
 else if(!has(0))toast("🔒 숫자 네 자리를 눌러야 열린다. <b>서재</b>에 적어 두지 않았을까?",3400);
 else got("🔓 편지에 적힌 숫자로 금고가 열렸다. <b>흙 묻은 열쇠</b>가 들어 있다. 이름표에는 <b>“연못 옆”</b>이라고 적혀 있다",2);}
const vlLeft=()=>{const q=story.hk,v=q.v|0;return!(v&1)?"1층 <b>서재</b>를 살펴라":!(v&2)?"2층 <b>드레스룸</b>을 살펴라":!(v&4)?"1층 <b>옷방 금고</b>를 열어라":"뒷마당 <b>연못 옆</b> 돌바닥을 살펴라";};
/* 잉어: 곧게 편 그림을 세로로 잘게 나눠 머리에서 꼬리로 물결이 지나가게 휜다 */
const KOI={im:null,pad:null,food:0};
function koiDraw(R){
 const c=R.q.koi,K=SHOP_K,B=c.r.map(v=>v*K);if(!inView((B[0]+B[2])/2,(B[1]+B[3])/2,(B[2]-B[0])/2+60))return;
 if(!KOI.im){KOI.im=new Image();KOI.im.src="assets/koi-v1.webp";}if(c.pad&&!KOI.pad){KOI.pad=new Image();KOI.pad.src="assets/koi-pad-v1.webp";}
 const I=KOI.im;if(!I.complete||!I.naturalWidth)return;
 if(KOI.id!==R.shop){KOI.id=R.shop;KOI.t=timeNow;KOI.L=Array.from({length:c.n},(_,i)=>({x:rand(B[0]+30,B[2]-30),y:rand(B[1]+20,B[3]-20),h:rand(-3.1,3.1),k:i%3,l:c.l*rand(.82,1.12),v:0,b:0,ph:rand(0,6),w:0,tx:0,ty:0}));}
 const dt=clamp(timeNow-KOI.t,0,.05);KOI.t=timeNow;const food=KOI.food>timeNow,m=c.l*.42;
 for(const f of KOI.L){
  if((f.w-=dt)<=0||Math.hypot(f.tx-f.x,f.ty-f.y)<c.l*.4){f.w=rand(3,8);f.tx=rand(B[0]+m,B[2]-m);f.ty=rand(B[1]+m*.7,B[3]-m*.7);f.go=rand(.35,1);if(Math.random()<.2)f.go=1.7;}
  let tx=f.tx,ty=f.ty,go=f.go;if(food){tx=clamp(KOI.fx+Math.cos(f.ph)*c.l*.5,B[0]+m*.6,B[2]-m*.6);ty=clamp(KOI.fy+Math.sin(f.ph*.7)*c.l*.4,B[1]+m*.5,B[3]-m*.5);go=Math.hypot(tx-f.x,ty-f.y)>c.l?1.9:.35;}
  for(const o of KOI.L)if(o!==f){const dx=f.x-o.x,dy=f.y-o.y,d=Math.hypot(dx,dy)||1;if(d<f.l*.62){tx+=dx/d*f.l*(1-d/(f.l*.62))*2;ty+=dy/d*f.l*(1-d/(f.l*.62))*2;}}
  let a=Math.atan2(ty-f.y,tx-f.x)-f.h;a=Math.atan2(Math.sin(a),Math.cos(a));const tr=clamp(a*1.3,-1.5,1.5)*(.45+go*.45);f.b+=(tr-f.b)*Math.min(1,dt*2.6);f.h+=f.b*dt;
  f.v+=(c.l*.42*go*(1-Math.min(.5,Math.abs(a)*.2))-f.v)*Math.min(1,dt*1.5);f.x=clamp(f.x+Math.cos(f.h)*f.v*dt,B[0]+m*.5,B[2]-m*.5);f.y=clamp(f.y+Math.sin(f.h)*f.v*dt,B[1]+m*.4,B[3]-m*.4);f.ph+=dt*(2.2+f.v/c.l*9);}
 ctx.save();ctx.beginPath();ctx.rect(B[0],B[1],B[2]-B[0],B[3]-B[1]);ctx.clip();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
 for(const f of KOI.L){pxEllipse(ctx,f.x+f.l*.05,f.y+f.l*.11,f.l*.36,f.l*.11,"rgba(4,16,34,.26)",3);}
 for(const f of KOI.L){const L=f.l,H=L*168/360,N=18,A=L*(.05+Math.min(.05,f.v/c.l*.06));ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.h);
  for(let i=0;i<N;i++){const u=(i+.5)/N,r=1-u,y=A*(.12+r*r*1.5)*Math.sin(f.ph-r*3.4)-f.b*L*.13*(r-.35)*Math.abs(r-.35)*2.2;ctx.drawImage(I,i*360/N,f.k*168,360/N,168,(i/N-.5)*L-.3,y-H/2,L/N+.7,H);}
  ctx.restore();}
 if(c.pad&&KOI.pad.complete&&KOI.pad.naturalWidth){const p=c.pad.map(v=>v*K);ctx.drawImage(KOI.pad,p[0],p[1],p[2],p[3]);}
 ctx.restore();ctx.imageSmoothingEnabled=false;}
