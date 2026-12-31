import json,re,numpy as np
P='st/demon/index.html';s=open('wk/base2.html').read()
def R(a,b,n=1):
    global s;c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s;i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
J=lambda n:json.load(open(f'wk/{n}.json'))
# ---------- 건물 겉모습
R("police:[946,673]","police:[1100,724],prison:[1300,721]")
R('const BLD_PIC=','const BLD_VER={police:2},bldFile=k=>"assets/bld-"+k+"-v"+(BLD_VER[k]||1)+".webp";\nconst BLD_PIC=')
R('art:"assets/bld-"+k+"-v1.webp",ab:','art:bldFile(k),ab:')
R('for(const k in BLD_PIC)bldArt({art:"assets/bld-"+k+"-v1.webp"})','for(const k in BLD_PIC)bldArt({art:bldFile(k)})')
R('return/경찰서/.test(n)?"police":','return/경찰서/.test(n)?"police":/교도소/.test(n)?"prison":')
R('car:[306,104]};','car:[306,104],prison:[600,130]};')
R('const oh_h0=','BUILDINGS.push({x:2350,y:4840,w:600,h:330,name:"서울교도소",c:"#8a8a86",roof:"#4a505c",sign:"#fff"}); /* 남산 자락 */\nconst oh_h0=')
# ---------- 유치장(경찰서 안)
R('const JAIL={x:2140,y:1780,w:400,h:190};\naddProp(JAIL.x+150,JAIL.y+150,110,26,"jailwall","감옥 벽",700);',
'''/* 유치장 안: 그림 좌표(1792x1344)로 적고 jx·jy로 바꾼다. 내가 잡히면 5번 방에 들어간다 */
const JAIL={x:W+3000,y:1200,k:.8,w:1433.6,h:1075.2},jx=v=>JAIL.x+v*JAIL.k,jy=v=>JAIL.y+v*JAIL.k;
const POLICE_FRONT=[2290,1666],prisonFront=()=>{const b=BUILDINGS.find(b=>b.pic==="prison");return b?[b.x+b.w/2,b.y+b.h+46]:POLICE_FRONT;};
addProp(jx(834),jy(764),118*JAIL.k,118*JAIL.k,"jailwall","유치장 철창문",700);''')
cut(' /* 유치장 바닥·침대·창살 */\n','}\n\n/* ===== 확장 지역 바닥','')
i=s.index(' if(player.jailed&&e===player&&!trial){ /* 유치장 안');j=s.index(' const _near=_nearBuf',i);s=s[:i]+s[j:]
R('if(e.y>7600)collideCourt(e,r);else collidePrison(e,r);return;}','if(e.y>7600)collideCourt(e,r);else if(e.y<2700)collideJail(e,r);else collidePrison(e,r);return;}')
R('player.x=JAIL.x+120;player.y=JAIL.y+90;','jailPut();',2)
R('function fixJailWall(){','''const jhOn=()=>player.jailed&&!player.prison&&!courtZ&&player.x>W+1000&&player.y<2700;
function jailPut(){player.x=jx(900);player.y=jy(1005);player.vx=player.vy=0;player.face=Math.PI/2;clickGo=null;player.pose=null;followers.forEach((fo,i)=>{fo.x=player.x-44-i*30;fo.y=player.y+14;fo.trail=null;});}
const _jailSolids=JAIL_WALLS.map(q=>({x:jx(q[0]),y:jy(q[1]),w:(q[2]-q[0])*JAIL.k,h:(q[3]-q[1])*JAIL.k}));
function collideJail(e,r){r*=.75;const w=PROPS.find(p=>p.type==="jailwall"&&!p.prison);
 for(let i=0;i<2;i++){_jailSolids.forEach(s=>pushOut(e,r,s));if(w&&!w.dead)pushOut(e,r,w);}
 e.x=clamp(e.x,jx(60),jx(1742));e.y=clamp(e.y,jy(230),jy(1165));
 if(e===player&&player.jailed&&!trial&&w&&w.dead&&e.x>jx(1690)){player.jailed=false;extraSentence+=60;sentenceT=0;
  [player.x,player.y]=POLICE_FRONT;cam.x=player.x;cam.y=player.y;followers.forEach((fo,i)=>{fo.x=player.x-40-i*36;fo.y=player.y+30;fo.trail=null;});
  reportCrime(8,"탈옥",{auto:true});while(wanted<3)raiseStar("탈옥");
  toast("⛓ <b>탈옥 성공!</b> 경찰이 쫓아온다<br>다음 체포 시 형량 +60초 추가",4600);saveGame(true);
  news("속보: 광화문 유치장에서 피의자가 철창문을 부수고 탈옥했습니다. 경찰이 추격 중입니다.");}}
function jailBroken(x,y,k){ /* 부서진 5번 방 철창문 */
 const q=(a,b,w,h,c)=>px(ctx,x+a*k,y+b*k,w*k,h*k,c);q(834,768,118,112,"#76746f");q(834,768,118,16,"#4b4a48");[[838,800,8,78],[862,850,60,8],[930,782,8,70],[880,866,50,8]].forEach(a=>{q(a[0]-2,a[1]-2,a[2]+4,a[3]+4,"#16181d");q(...a,"#7b8794");});}
function drawJailHouse(){const vx=cam.x-VW/ZOOM/2-60,vy=cam.y-VH/ZOOM/2-60;px(ctx,vx,vy,VW/ZOOM+120,VH/ZOOM+120,"#050507");
 drawPixelRoom("assets/shop-cell-v2.webp",JAIL.x,JAIL.y,JAIL.w,JAIL.h);const w=jailWall();if(w&&w.dead)jailBroken(JAIL.x,JAIL.y,JAIL.k);}
/* 갇힌 사람이 서 있는 자리: 2·3·4·6번 방 */
const JAIL_SPOTS=[[880,400],[1460,370],[430,1030],[1500,1060],[980,365],[1600,350],[320,1020],[1440,1010]];
function fixJailWall(){''')
R('const PRISON_GATE=new Image();PRISON_GATE.src="assets/prison-gate.png";\n','const JAIL_WALLS=%s;\n'%json.dumps(J('cell'),separators=(',',':')))
# JAIL_WALLS가 먼저 있어야 하므로 앞으로 옮긴다
i=s.index('const JAIL_WALLS=');j=s.index('\n',i)+1;jw=s[i:j];s=s[:i]+s[j:];R('/* 유치장 안: 그림 좌표',jw+'/* 유치장 안: 그림 좌표')
R('(p.type==="jailwall"){\n   const r=p.hp/p.maxhp;','(p.type==="jailwall"){\n   const r=p.hp/p.maxhp;if(r<1){const o=p.shake>0?rand(-2,2):0;ctx.strokeStyle="#0c0d10";ctx.lineWidth=4;ctx.beginPath();[[14,20,30,44,20,78],[70,16,58,50,76,84],[44,8,48,40,40,70]].slice(0,Math.ceil((1-r)*3)).forEach(q=>{ctx.moveTo(p.x+q[0]+o,p.y+q[1]);ctx.lineTo(p.x+q[2]+o,p.y+q[3]);ctx.lineTo(p.x+q[4]+o,p.y+q[5]);});ctx.stroke();hpBar(p.x+p.w/2,p.y-10,r,80,"#ffb020");}return;')
R('"🧱 감옥 벽이 무너졌다! 밖으로 나가라"','p.prison?"🧱 문이 부서졌다! 밖으로 나가라":"⛓ <b>철창문이 부서졌다!</b> 오른쪽 <b>사무실</b> 쪽 문으로 달아나라"')
R('벽을 공격해서 탈옥하라','철창문을 공격해서 탈옥하라')
R('makePolice(JAIL.x+318,JAIL.y+JAIL.h+14)','makePolice(jx(1060),jy(690))')
R('makePolice(prX(850),prY(745))','makePolice(prX(520),prY(270))')
R('player.prison?prX(go?997:850):JAIL.x+(go?205:318),ty=player.prison?prY(745):JAIL.y+JAIL.h+14','player.prison?prX(go?468:520):jx(go?892:1060),ty=player.prison?prY(268):jy(go?738:690)')
R('if(big)leavePrison();releaseFromJail();','releaseFromJail();if(big)leavePrison();')
R('     if(!big){player.x=JAIL.x+205;player.y=JAIL.y+JAIL.h+44;}cam.x=player.x;cam.y=player.y;\n','')
R(' if(!player.prison&&jailed.length&&inView(JAIL.x+200,JAIL.y+100,330))jailShow()',' if(jhOn()&&jailed.length)jailShow()')
R('''return jailed.slice(-4).map((q,i)=>({sprite:q.sprite,fk:q.fk,_fs:q._fs,x:JAIL.x+62+i*92,y:JAIL.y+158-(i%2)*12,''','''return jailed.slice(-8).map((q,i)=>({sprite:q.sprite,fk:q.fk,_fs:q._fs,x:jx(JAIL_SPOTS[i][0]),y:jy(JAIL_SPOTS[i][1]),''')
R('''   player.x=clamp(px0,JAIL.x+24,JAIL.x+JAIL.w-24);
   player.y=clamp(py0,JAIL.y+30,JAIL.y+JAIL.h-44);
''','''   indoorZoom=false;resize();jailPut();cam.x=player.x;cam.y=player.y;
''')
R(' if(player.prison||courtZ||_bake){GND',' if(player.prison||courtZ||_bake||jhOn()){GND')
R(' if(player.prison){drawPrison();return;}\n',' if(player.prison){drawPrison();return;}\n if(jhOn()){drawJailHouse();return;}\n')
R(' if(player.prison){const hw=VW/ZOOM/2,hh=VH/ZOOM/2; /* 감옥 그림',''' if(jhOn()){const hw=VW/ZOOM/2,hh=VH/ZOOM/2;tx=hw*2>=JAIL.w?JAIL.x+JAIL.w/2:clamp(player.x,JAIL.x+hw,JAIL.x+JAIL.w-hw);ty=hh*2>=JAIL.h?JAIL.y+JAIL.h/2:clamp(player.y-20,JAIL.y+hh,JAIL.y+JAIL.h-hh);}
 if(player.prison){const hw=VW/ZOOM/2,hh=VH/ZOOM/2; /* 감옥 그림''')
R('player.prison||courtZ)?0:','player.prison||courtZ||jhOn())?0:',2)
R('&&!player.prison&&!courtZ&&weather','&&!player.prison&&!courtZ&&!jhOn()&&weather',2)
R(' if(!on&&!player.prison&&player.x>W+1000&&player.y>7600&&!inInterior&&!inStation){',' if(!on&&!player.prison&&player.x>W+1000&&(player.y>7600||!player.jailed)&&!inInterior&&!inStation){')
R('''player.jailed=false;sentenceT=0;trial=null;
 player.x=2020;player.y=1830;''','''player.jailed=false;sentenceT=0;trial=null;
 [player.x,player.y]=player.prison?prisonFront():POLICE_FRONT;''')
R('''     player.x=2020;player.y=1830;player.vx=player.vy=0;player.face=Math.PI/2;
     followers.forEach((fo,i)=>{fo.x=player.x-40-i*36;fo.y=player.y+30;});
     cam.x=player.x;cam.y=player.y;
     toast("🔓 <b>형량을 다 채우고 석방됐다!</b><br>경찰서 앞에서 다시 시작한다",4600);''','''     const big=player.prison;[player.x,player.y]=big?prisonFront():POLICE_FRONT;player.vx=player.vy=0;player.face=Math.PI/2;
     followers.forEach((fo,i)=>{fo.x=player.x-40-i*36;fo.y=player.y+30;});
     cam.x=player.x;cam.y=player.y;
     toast("🔓 <b>형량을 다 채우고 석방됐다!</b><br>"+(big?"교도소":"경찰서")+" 앞에서 다시 시작한다",4600);''')
R('if(player.x>W){player.x=2020;player.y=1830;player.vx','if(player.x>W){[player.x,player.y]=prisonFront();player.vx')
# ---------- 교도소 안
R('const PRISON={x:W+3000,y:6000,k:0.75,w:1500,h:703.5};','const PRISON={x:W+3000,y:3200,k:2.2,w:3942.4,h:2956.8};')
cut('const PRISON_WALLS=[','const prisonDoor=','const PRISON_WALLS=%s;\n'%json.dumps(J('prison'),separators=(',',':')))
R(''' _prisonSolids.forEach(s=>pushOut(e,r,s));
''',''' r*=.6;for(const s of _prGrid[(e.x-PRISON.x>>7)+","+(e.y-PRISON.y>>7)]||[])pushOut(e,r,s); /* 가까운 벽만 본다 */
''')
R('function collidePrison(e,r){','''const _prGrid={};_prisonSolids.forEach(s=>{for(let i=s.x-PRISON.x-16>>7;i<=s.x+s.w-PRISON.x+16>>7;i++)for(let j=s.y-PRISON.y-16>>7;j<=s.y+s.h-PRISON.y+16>>7;j++)(_prGrid[i+","+j]=_prGrid[i+","+j]||[]).push(s);});
function collidePrison(e,r){''')
R('d.dead&&player.jailed&&e.y>prY(850))','d.dead&&player.jailed&&e.y<prY(44))')
R('PRISON.y+60,PRISON.y+PRISON.h);','PRISON.y+60,PRISON.y+PRISON.h-60);')
cut('const PRISON_FOLK=[','let prisonFolk=[];','''const PRISON_FOLK=[
 {s:"cit1",k:"mech",p:[[560,214],[564,196]],say:"식당에서 밥을 먹고 나면 숟가락 하나쯤은… 숨길 수 있지. 감방 바닥이 의외로 무르거든."},
 {s:"cit6",k:"cook",p:[[700,215],[820,215]],say:"샤워실 청소를 도우면 형량을 깎아 줘. 여기가 제일 쉬워."},
 {s:"cit4",k:"grandpa",p:[[455,350],[466,325]],say:"침대에서 자면 시간이 빨리 간다네. 땅 파는 소리는 교도관이 가까우면 들려."},
 {s:"cit5",k:"farmer",p:[[540,590],[720,590]],say:"정문은 맨 위 가운데야. 두꺼워. 건드리는 순간 비상벨이 울리고 교도관이 몰려올걸."},
 {s:"cit7",k:"jog",p:[[660,760],[660,980],[720,1015],[900,1018],[1010,1012],[1110,900]],say:"순찰 도는 교도관 뒤로 바짝 붙으면 허리춤 열쇠가 보여. 앞에서는 절대 안 돼."},
 {s:"cit2",k:"taxi",p:[[830,920],[960,920]],say:"형을 어느 정도 살아야 가운데 통제실에서 보석을 받아 줘."},
 {s:"cit1",k:"parcel",p:[[200,560],[340,600],[260,620]],say:"체육관에서 농구나 하자고. 시간이 잘 가."},
 {s:"cit6",k:"market",p:[[330,550],[180,620]],say:"공 이리 줘!"},
 {s:"cit4",k:"guard",p:[[1340,515],[1560,520]],say:"오늘 반찬은 뭐래?"},
 {s:"cit6",k:"cook",p:[[180,1110],[280,1110],[280,1185]],say:"주방은 바빠. 나가 있어."},
 {s:"cit1",k:"doctor",p:[[990,235],[1040,235]],say:"다치면 의무실로 오세요."},
 {s:"cit1",k:"bankboss",cop:true,p:[[1300,1165]],say:"내가 소장이다. 조용히 지내면 금방 나간다."},
 {s:"pol1",k:"polm",cop:true,p:[[120,270],[600,270],[640,270],[640,425],[560,425],[640,425],[640,270],[600,270]],say:"정해진 곳만 다녀라. 난동을 부리면 형량이 늘어난다."},
 {s:"pol0",k:"polm2",cop:true,p:[[897,648]],say:"보석금은 여기 통제실에서 받는다."},
 {s:"pol1",k:"polm3",cop:true,p:[[1240,270],[1660,270]],say:"B동은 조용하군."},
 {s:"pol0",k:"polf",cop:true,p:[[1140,800],[1140,890]],say:"운동 시간은 짧다. 뛰어라."},
 {s:"pol1",k:"polm",cop:true,p:[[1440,715],[1230,715],[1230,470]],say:"식당에서 소란 피우지 마라."}];
''')
R('sprite:f.s,x:prX(f.p[0][0])','sprite:f.s,fk:f.k?"n-"+f.k:null,_fs:f.s,x:prX(f.p[0][0])')
R('[[620,560],[900,420],[900,700],[560,740],[1010,540]][i]','[[250,580],[830,940],[980,940],[1420,520],[590,700]][i]')
R('player.x=prX(290);player.y=prY(432)','player.x=prX(466);player.y=prY(207)',2)
R('player.x=prX(262);player.y=prY(430)','player.x=prX(464);player.y=prY(207)')
R('PRISON_LOCK=30,PRISON_FREE=50','PRISON_LOCK=25,PRISON_FREE=90')
R('const DIG_AT=[404,440];','const DIG_AT=[474,196];')
R('function inCell(){return player.x<prX(492);}','function inCell(){return player.x>prX(412)&&player.x<prX(518)&&player.y<prY(246);}')
R('prisonPhaseT<10&&','prisonPhaseT<20&&');R('🔔 10초 뒤 자유시간이','🔔 20초 뒤 자유시간이')
cut(' const at=[[640,360],[1040,250]',' for(let i=0;i<n;i++){const q=at[',''' const at=[[130,270],[600,270],[560,425],[897,120],[897,440],[672,590],[1080,580],[1230,715],[1140,820],[897,1025],[340,715],[628,1100],[1168,1150],[1440,270]]
  .sort((a,b)=>{const f=q=>{const d=Math.hypot(prX(q[0])-player.x,prY(q[1])-player.y);return d<260?9e9:d;};return f(a)-f(b);});
''')
i=s.index('function prisonInteract(){');j=s.index('function drawPrison(){',i);b=s[i:j]
def B(a,c,n=1):
    global b;assert b.count(a)==n,(b.count(a),a);b=b.replace(a,c)
B('at(404,440,','at(DIG_AT[0],DIG_AT[1],',2);B('prX(404),prY(440)','prX(DIG_AT[0]),prY(DIG_AT[1])');B('다시 F를','다시 E를')
B('near(700,335,150)||near(900,335,80)','near(897,625,90)||near(897,715,60)');B('at(700,250,','at(897,640,',2)
B('near(215,430,46))return at(124,350,','near(446,186,34))return at(431,170,');B('player.x=prX(124);player.y=prY(372)','player.x=prX(431.5);player.y=prY(177)')
B('near(745,815,86))return at(745,800,','near(755,215,130))return at(755,200,')
B('near(1700,735,110)||near(1590,660,80)','near(1400,510,170)||near(1560,510,120)||near(1290,540,90)',2);B('at(1700,640,','at(player.x>prX(1480)?1560:1400,495,',2)
B('near(492,410,86)','near(467,236,44)',2);B('at(492,410,','at(467,232,',2)
B('near(997,745,100)','near(897,88,110)',2);B('at(997,790,','at(897,84,',2)
s=s[:i]+b+s[j:]
R('숟가락을 숨겼다</b><br>내 감방 오른쪽 바닥','숟가락을 숨겼다</b><br>내 감방 위쪽 바닥')
R('drawPixelRoom("assets/prison-v3.webp"','drawPixelRoom("assets/prison-v4.webp"')
cut(' const gx=PRISON.x+193*BLOCK',' if(cd&&!cd.dead&&!cd.open&&cd.hp<cd.maxhp)hpBar(',''' const gx=prX(455),gy=prY(232),GW=25*PRISON.k,GH=24*PRISON.k; /* 내 감방 철창문: 닫힘·열림(옆으로 밀림)·부서짐 */
 if(cd){if(cd.dead)[[4,8,24,5],[30,30,5,20],[10,42,30,5]].forEach(q=>{px(ctx,gx+q[0]-1,gy+q[1]-1,q[2]+2,q[3]+2,"#1b1f27");px(ctx,gx+q[0],gy+q[1],q[2],q[3],"#8b96a1");});
  else{const o=clamp((cd.slide||0)+(cd.open?1:-1)*Math.min(.05,Math.max(0,timeNow-(cd._st||timeNow)))*3,0,1);cd.slide=o;cd._st=timeNow;
   const jx0=cd.shake>0?rand(-1.5,1.5):0,w=GW*(1-o*.86);px(ctx,gx+jx0,gy,w,5,"#2a2f38");px(ctx,gx+jx0,gy+GH-6,w,6,"#2a2f38");
   for(let i=0;i<6;i++){const x=gx+jx0+i*(w-5)/5;px(ctx,x-1,gy,6,GH,"#15181e");px(ctx,x,gy+2,3.5,GH-4,"#8b96a1");}
   if(o<.5){px(ctx,gx+w-14,gy+GH/2-6,11,14,"#3b424e");px(ctx,gx+w-10,gy+GH/2-2,4,4,cd.open?"#4ade80":"#ff5a5a");}}}
''')
R(''' if(d&&d.dead){px(ctx,d.x+6,d.y,d.w-12,d.h+12,"#0b0a10");
   [[10,96],[60,108],[120,92],[140,110]].forEach(''',''' if(d&&d.dead){px(ctx,prX(858),prY(16),78*PRISON.k,50*PRISON.k,"#6d6a66");
   [[10,46],[60,58],[120,42],[140,60]].forEach(''')
R('hpBar(p.x+p.w/2,p.y-10,r,90,"#ffb020");}\nfunction drawPrisonSleeper','hpBar(p.x+p.w/2,p.y+p.h+14,r,90,"#ffb020");}\nfunction drawPrisonSleeper')
R('px(ctx,player.x-30,player.y-3+b,60,9,"#8f9b80")','px(ctx,player.x-23,player.y-3+b,46,60,"#6d84a3");px(ctx,player.x-23,player.y-3+b,46,8,"#dfe6f2")')
R('PROPS.push({x:prX(885),y:prY(770),w:225*PRISON.k,h:160*PRISON.k,','PROPS.push({x:prX(853),y:prY(20),w:87*PRISON.k,h:42*PRISON.k,')
R('PROPS.push({x:prX(478),y:prY(345),w:28*PRISON.k,h:130*PRISON.k,','PROPS.push({x:prX(455),y:prY(236),w:25*PRISON.k,h:16*PRISON.k,')
R('player.x=clamp(px0,PRISON.x+40,PRISON.x+PRISON.w-40);player.y=clamp(py0,PRISON.y+60,PRISON.y+PRISON.h-40);\n   if(px0<=W)toCell();else collidePrison(player,15);','toCell();')
R('G=pent?zooOn()?16:(pentMap()||inInterior.roof?8:6):24,KM=pent?pent.q&&pent.q.lf?42000:14000:2600','G=pent?zooOn()?16:(pentMap()||inInterior.roof?8:6):player.prison?12:24,KM=pent?pent.q&&(pent.q.lf||pent.q.big)?42000:14000:player.prison?30000:2600')
# ---------- 경찰서 안
S=1.7/1.3;T=.8/1.3;f=lambda v,k:round(v*k,1)
def rc(n,k):return [[f(v,k) for v in r] for r in J(n)]
seen=np.load('wk/police.npy')
def ok(p,name=''):
    x,y=p[0],p[1];ys,xs=np.nonzero(seen);d=np.hypot(xs*2-x,ys*2-y);i=d.argmin()
    if d[i]>26:print('멀다',name,p,(xs[i]*2,ys[i]*2),round(d[i]))
    return [int(xs[i]*2),int(ys[i]*2)]
q=dict(land=1,v=4,big=1,door=[888,1126],up=[768,640],b=ok([240,806],'b'),hd=[1560,930,"무기고 구석"],
 c=[[110,745,[62,734,424,786],"cop"],[230,745,[62,734,424,786],"cop"],[350,745,[62,734,424,786],"cop"]],
 pp=[ok(p,'pp')+[p[2]] for p in [[530,270,"det"],[676,270,"det"],[805,200,"det"],[925,270,"det"],[190,215,"det"],[820,470,"det"],[1200,190,"cop"],[1600,560,"cop"],[1600,800,"cop"],[768,720,"cop"],[1250,890,"cop"],[1330,500,"cop"],[880,740,"cop"],[1460,200,"cop"],[930,1010,"cop"],[1000,1030,"guest"],[450,880,"guest"],[110,850,"guest"],[300,900,"guest"],[700,1035,"guest"],[290,1100,"guest"]]],
 act=[ok(p,p[3])+p[2:] for p in [[240,806,60,"민원 안내데스크","desk"],[327,302,70,"유치장으로 들어가기","cellin"],[890,740,50,"112 상황실 화면 보기","ctrl"],[1600,712,60,"무기고 구경하기","arms"],[1310,470,50,"증거물 보기","evid"],[676,262,60,"수사 보드 보기","board"],[1190,1060,60,"휴게실 간식 고르기","snack"],[1690,555,50,"서장실 둘러보기","chief"]]],
 sit=[[668,1088,1.57,790,1088,"대기 의자에 앉기"],[762,1088,1.57,790,1092,"대기 의자에 앉기"],[1016,1088,1.57,984,1088,"대기 의자에 앉기"],[400,842,0,430,870,"민원실 의자에 앉기"],[276,842,0,303,842,"민원실 의자에 앉기"]],
 se=[ok(p,'se') for p in [[520,200],[740,270],[90,180],[470,560],[768,700],[1340,400],[1640,760],[1210,300],[1700,240],[560,890],[1320,1150]]],
 wh=[1792,1344],vend=[1214,1050],j=ok([560,885]))
q['o']=q['b'];q['s']=J('police')
def sc(q,k):
    F=lambda v:f(v,k)
    for key in('door','up','b','o','wh','vend','j'):
        if key in q:q[key]=[F(v) for v in q[key]]
    if 'hd' in q:q['hd']=[F(q['hd'][0]),F(q['hd'][1]),q['hd'][2]]
    q['c']=[[F(c[0]),F(c[1]),c[2] and [F(v) for v in c[2]],c[3]] for c in q['c']]
    q['pp']=[[F(c[0]),F(c[1]),c[2]] for c in q['pp']];q['act']=[[F(c[0]),F(c[1])]+c[2:] for c in q['act']]
    q['sit']=[[F(c[0]),F(c[1]),c[2],F(c[3]),F(c[4]),c[5]] for c in q['sit']];q['se']=[[F(a),F(b)] for a,b in q['se']];q['s']=[[F(v) for v in r] for r in q['s']];return q
c=dict(land=1,big=1,door=[1716,668],up=[-99,-99],b=[620,690],o=[620,690],hd=[470,330,"빈 유치장 안"],c=[[560,690,None,"cop"]],pp=[[1230,640,"cop"],[900,700,"cop"]],
 act=[[1716,668,64,"사무실로 돌아가기","cellout"],[640,330,60,"빈 유치장 둘러보기","cell"]],sit=[],se=[[620,330],[1000,680],[1500,680]],wh=[1792,1344],s=J('cell')+[[834,764,952,882]])
i=s.index('Object.assign(SHOP_R,{"police":');j=s.index('},"fire":',i)
js=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
s=s[:i]+'Object.assign(SHOP_R,{"cell":'+js(sc(c,T))+',"police":'+js(sc(q,S))[:-1]+s[j:]
R('(q.lf?"-v3.webp":"-v2.webp")','(q.lf?"-v3.webp":"-v"+(q.v||2)+".webp")')
R('{const q=dealerOf(d);if(q)return"shop-"+q.k+clamp(d.ph||1,1,q.halls.length-1);}','if(d.cell)return"shop-cell";\n {const q=dealerOf(d);if(q)return"shop-"+q.k+clamp(d.ph||1,1,q.halls.length-1);}')
R('(!q.go||q.out||(d.ph||1)===1))P(...q.door,54,','(!q.go||q.out||(d.ph||1)===1)&&id!=="cell")P(...q.door,54,')
R(' if(R&&R.q&&R.q.go&&!R.q.out&&(d.ph||1)!==1){',' if(d.cell)return{x:D.x,y:D.y,r:58,n:"사무실로",fn:()=>cellGo(0)};\n if(R&&R.q&&R.q.go&&!R.q.out&&(d.ph||1)!==1){')
R(' if(k==="desk")toast(',' if(k==="cellin"){cellGo(1);return;}if(k==="cellout"){cellGo(0);return;}\n if(k==="desk")toast(')
R('cell:"⛓ <b>유치장.</b>','ctrl:"📡 <b>112 종합상황실.</b> 서울 곳곳의 화면이 쉬지 않고 바뀐다",evid:"🗃 <b>증거물 보관실.</b> 꼬리표가 붙은 상자가 가득하다",board:"📌 <b>수사 보드.</b> 사진과 빨간 실이 얽혀 있다. 한가운데에 신창운 사진이 있다",chief:"🎖 <b>서장실.</b> 책상 위에 서장 명패가 반짝인다",cell:"⛓ <b>유치장.</b>')
R('function goShowHall(n){','''function cellGo(on){ /* 경찰서 ↔ 유치장 */
 const d=inInterior;if(!d||player.dead)return;player.pose=null;player.vx=player.vy=0;clickGo=null;d.cell=on?1:0;d._sr=undefined;makeInteriorNPCs(d.kind,d);pixTrim();
 const R=roomMap(),a=R.q.act.find(a=>a[4]===(on?"cellout":"cellin"));player.x=a[0]*SHOP_K-(on?44:0);player.y=a[1]*SHOP_K;collideInterior(player,15);player.face=on?Math.PI:Math.PI/2;
 followers.forEach((fo,i)=>{fo.x=player.x+(i%2?-1:1)*40;fo.y=player.y+12;fo.trail=null;});cam.x=player.x;cam.y=player.y;beep(300,.1,"square",.04);
 toast(on?"⛓ <b>경찰서 유치장</b><br>"+(jailed.length?"사고 친 사람들이 갇혀 있다":"지금은 조용하다"):"🚔 <b>"+d.name+"</b> 사무실",2400);updateHUD();}
function goShowHall(n){''')
R(' q.pp.forEach(s=>who(s,s[2]));',''' q.pp.forEach(s=>who(s,s[2]));
 if(id==="cell")jailed.slice(-8).forEach((j,i)=>{const n=shopStay(mk,[JAIL_SPOTS[i][0]*.8/SHOP_K,JAIL_SPOTS[i][1]*.8/SHOP_K],{role:j.name,sprite:j.sprite});n.fk=j.fk;n._fs=j._fs;n.inJail=j.why;n.face=Math.PI/2;});''')
# ---------- 건물 안 사람들도 새 모습
R('function makeInteriorNPCs(kind,desc){','''const FK_IN={bteller:["bankw","station","office-f"],bmanager:["bankm","bankm","bankboss"],barista:["cafe","store"],"army-maj":["soldier"]},FK_ROLE=[[/간호/,"nurse"],[/의사|약사/,"doctor"],[/경비/,"guard"],[/요리|주방|부엌/,"cook"],[/정비|정미소/,"mech"],[/농부/,"farmer"],[/이장|어르신/,"grandpa"],[/수사관|형사/,"detect"],[/시장 상인/,"market"],[/역무원/,"station"],[/소방/,"fire"]];
function fkInside(n){if(n.fk||n.npcId||n.sit||n.inJail||!n.sprite)return;const r=n.role||"",q=FK_ROLE.find(q=>q[0].test(r));let k=null;
 if(/^pol[0-3]$/.test(n.sprite))k=q?q[1]:fkPick(COP_FK)[0];else if(FK_IN[n.sprite])k=q?q[1]:pick(FK_IN[n.sprite]);
 else{const m=/^cit([0-7])$/.exec(n.sprite);if(m){if(q)k=q[1];else{const L=CIT_FK.filter(c=>c[1]===+m[1]);if(L.length)k=fkPick(L)[0];}}}
 if(k)fkSet(n,k);}
function makeInteriorNPCs(kind,desc){makeInteriorNPCs0(kind,desc);interiorNPCs.forEach(fkInside);}
function makeInteriorNPCs0(kind,desc){''')
# ---------- 교도소 면회
i=s.index('function enterInterior(');j=s.index('{',i)+1
s=s[:j]+'if(desc_&&/^서울교도소$/.test(desc_.name)){prisonVisit();return;}'.replace('desc_',re.match(r'function enterInterior\((\w+)',s[i:]).group(1))+s[j:]
R('function leavePrison(){','''function prisonVisit(){ /* 바깥에서 교도소 문을 두드리면 면회 */
 const L=jailed.slice(-8);
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>⛓ 서울교도소 면회</h2><div class="sk">'+(L.length?'누구를 만날까?':'지금은 면회할 사람이 없다. 거리에서 사고 친 사람이 잡히면 이곳에 들어온다')+'</div>'+L.map((q,i)=>'<button class="dBtn" data-pv="'+i+'">🧑 '+escHtml(q.name)+' <small>'+escHtml(q.why)+' · '+Math.max(1,Math.ceil(q.until-timeNow))+'초 뒤 나옴</small></button>').join(""));
 $("uiClose").onclick=closePanel;$("uiCard").querySelectorAll("[data-pv]").forEach(b=>b.onclick=()=>{const q=L[+b.dataset.pv];closePanel();toast("🧑 <b>"+escHtml(q.name)+"</b>: “"+(q.name===outlawName?"곧 나갈 거야. 여긴 문이 너무 약해.":q.why==="싸움"?"먼저 때린 건 그쪽이라니까요…":pick(["밥은 잘 나와요.","나가면 착하게 살게요.","변호사 좀 불러 줘요."]))+"”",4200);});}
function leavePrison(){''')
# 경찰서를 찻길에서 인도로 올린다
R('{x:2100,y:1460,w:380,h:300,name:"광화문 경찰서"','{x:2100,y:1460,w:380,h:180,name:"광화문 경찰서"')
s=s.replace('player.x=2020;player.y=1830;','[player.x,player.y]=POLICE_FRONT;').replace('at:[2290,1810]','at:[2290,1662]')
R('jailGuard.x=2070;jailGuard.y=1850;','jailGuard.x=2350;jailGuard.y=1668;')
print('남은 옛 자리',s.count('2020,1830'),s.count('2290,1810'),s.count('x=2020'))
open(P,'w').write(s)
# ---------- 넓은 방 길찾기
s=open(P).read()
R(' else{collide(e,15);\n   for(const c of cars)',' else{collide(e,15);if(player.prison)return Math.hypot(e.x-x,e.y-y)>1.5;\n   for(const c of cars)')
R('function clickPath(tx,ty,from){\n','''/* 교도소·경찰서처럼 넓은 곳은 바닥 칸을 한 번만 만들어 두고 길을 찾는다 */
let wideG=null;
function wideMap(){
 const pr=player.prison&&!inInterior&&!inStation,R=pr?null:roomMap();if(!pr&&!(R&&R.q&&(R.q.big||R.q.lf)))return null;
 const S=pr?_prisonSolids.concat([prisonDoor(),prisonCellDoor()].filter(d=>d&&!d.dead&&!d.open)):interiorSolids(),key=pr?"p"+S.length:R.shop+"/"+S.length;if(wideG&&wideG.key===key)return wideG;
 const C=pr?12:10,B=pr?{x0:PRISON.x+16,y0:PRISON.y+16,x1:PRISON.x+PRISON.w-16,y1:PRISON.y+PRISON.h-16}:interiorBox(),N=Math.ceil((B.x1-B.x0)/C)+1,M=Math.ceil((B.y1-B.y0)/C)+1,g=new Uint8Array(N*M).fill(1),r=9.6;
 for(const s of S)for(let j=Math.max(0,Math.floor((s.y-r-B.y0)/C));j<M&&B.y0+j*C<=s.y+s.h+r;j++)for(let i=Math.max(0,Math.floor((s.x-r-B.x0)/C));i<N&&B.x0+i*C<=s.x+s.w+r;i++){
  const x=B.x0+i*C,y=B.y0+j*C;if(Math.hypot(x-clamp(x,s.x,s.x+s.w),y-clamp(y,s.y,s.y+s.h))<r)g[j*N+i]=0;}
 return wideG={key,C,N,M,g,x0:B.x0,y0:B.y0,fr:null,e:-1};}
function widePath(W0,tx,ty,f){
 const{C,N,M,g}=W0,near=(x,y,ok)=>{const a=clamp(Math.round((x-W0.x0)/C),0,N-1),b=clamp(Math.round((y-W0.y0)/C),0,M-1);
  for(let s=0;s<30;s++){let q=-1,bd=1e9;for(let j=Math.max(0,b-s);j<=Math.min(M-1,b+s);j++)for(let i=Math.max(0,a-s);i<=Math.min(N-1,a+s);i++)if(Math.max(Math.abs(i-a),Math.abs(j-b))===s&&g[j*N+i]&&(!ok||ok[j*N+i]>=0)){const d=(W0.x0+i*C-x)**2+(W0.y0+j*C-y)**2;if(d<bd){bd=d;q=j*N+i;}}if(q>=0)return q;}return-1;};
 const flood=e=>{const F=new Int32Array(N*M).fill(-1),Q=new Int32Array(N*M);let n=1;Q[0]=e;F[e]=e;
  for(let h=0;h<n;h++){const c=Q[h],i=c%N,j=c/N|0,l=i>0&&g[c-1],r=i<N-1&&g[c+1],u=j>0&&g[c-N],d=j<M-1&&g[c+N];
   const put=(k)=>{if(F[k]<0&&g[k]){F[k]=c;Q[n++]=k;}};if(l)put(c-1);if(r)put(c+1);if(u)put(c-N);if(d)put(c+N);if(l&&u)put(c-N-1);if(r&&u)put(c-N+1);if(l&&d)put(c+N-1);if(r&&d)put(c+N+1);}
  return F;};
 const s0=near(f.x,f.y);let e=near(tx,ty);if(s0<0||e<0)return[];
 if(W0.e!==e||!W0.fr){W0.fr=flood(e);W0.e=e;}
 let s=s0;if(W0.fr[s]<0){const F=flood(s0);e=near(tx,ty,F);if(e<0)return[];W0.fr=flood(e);W0.e=e;} /* 못 가는 곳이면 가장 가까운 데까지 */
 const P=[];for(let c=s;;c=W0.fr[c]){P.push({x:W0.x0+c%N*C,y:W0.y0+(c/N|0)*C});if(c===e)break;}
 if(!clickBlocked(tx,ty)&&Math.hypot(P[P.length-1].x-tx,P[P.length-1].y-ty)<C*2)P.push({x:tx,y:ty});
 const o=[];let ax=f.x,ay=f.y;for(let i=0;i<P.length;){let j=i;for(const k0 of[40,20,10,5,2,1]){const k=Math.min(P.length-1,i+k0);if(k>j&&clickClear(ax,ay,P[k].x,P[k].y)){j=k;break;}}o.push(P[j]);ax=P[j].x;ay=P[j].y;i=j+1;}
 return o;}
function clickPath(tx,ty,from){
 {const w=wideMap();if(w){const f=from||player;return Math.hypot(tx-f.x,ty-f.y)<260&&clickClear(f.x,f.y,tx,ty)?[{x:tx,y:ty}]:widePath(w,tx,ty,f);}}
''')
open(P,'w').write(s)
