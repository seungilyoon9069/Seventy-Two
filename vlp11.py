# 용문산 산길 + 검거 뒤 집 사기
import json
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
    # --- 큰길 끝을 잘라 한 덩어리 산으로
    R(' {x:29600,y:1100,rx:1500,ry:900,name:"용문산"},',' {x:29832,y:1640,rx:1960,ry:1600,name:"용문산"},')
    D=json.load(open('wk/ymr.json'));X0,K=28136,2.112
    R('const EXP_FIELDS=[','''/* 용문산: 큰길이 지나지 않는 외진 산자락. 산길은 서쪽 큰길 끝에서 시작해 숲을 지나 대저택 앞까지 이어진다 */
const YM_X=28136,YM_T=1032,YM_Y=3168,ymIn=(x,y)=>x>YM_X&&x<W&&y>YM_T&&y<YM_Y,ymX=(vx,hy)=>vx>29000&&hy<2400,vxTop=vx=>vx>29000?YM_Y:0,hyEnd=hy=>hy>1500&&hy<2400?YM_X:W;
const YM_TR=%s,YM_S=%s;
let ymIm=null;
function ymDraw(vx,vy,vw,vh){ /* 보이는 만큼만 그린다 */
 if(!ymIm){ymIm=new Image();ymIm.src="assets/mount-ym-v1.webp";}ctx.fillStyle=TEX.lawnDark||"#4c7f3c";ctx.fillRect(YM_X+8,0,W-YM_X-8,768);ctx.fillRect(YM_X+8,YM_T,W-YM_X-8,YM_Y-YM_T);
 if(!ymIm.complete||!ymIm.naturalWidth)return;const k=ymIm.naturalWidth/(W-YM_X),x0=Math.max(YM_X,Math.floor(vx)),y0=Math.max(YM_T,Math.floor(vy)),x1=Math.min(W,vx+vw),y1=Math.min(YM_Y,vy+vh);if(x1<=x0||y1<=y0)return;
 const sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(ymIm,(x0-YM_X)*k,(y0-YM_T)*ymIm.naturalHeight/(YM_Y-YM_T),(x1-x0)*k,(y1-y0)*ymIm.naturalHeight/(YM_Y-YM_T),x0,y0,x1-x0,y1-y0);ctx.imageSmoothingEnabled=sm;}
const EXP_FIELDS=['''%(json.dumps([[a+X0,b] for a,b in D['T']],separators=(',',':')),json.dumps([dict(x=round(X0+i*D['S']*K),y=round(j*D['S']*K),w=round(w*D['S']*K),h=round(h*D['S']*K)) for i,j,w,h in D['R']],separators=(',',':')).replace('"','')))
    R(' for(const vx of EXP_VX_E)if(Math.abs(x-vx)<138)return true;',' for(const vx of EXP_VX_E)if(Math.abs(x-vx)<138&&y>=vxTop(vx))return true;')
    R(' if(x>=CORE_W)for(const hy of EXP_HY_E)if(Math.abs(y-hy)<134)return true;',' if(x>=CORE_W)for(const hy of EXP_HY_E)if(Math.abs(y-hy)<134&&x<=hyEnd(hy))return true;')
    R(' for(const m of EXP_MTNS)if(expEllipseD(m,x,y)<1)return "mountain";',' if(x>YM_X&&x<W&&y<YM_Y)return "mountain";for(const m of EXP_MTNS)if(expEllipseD(m,x,y)<1)return "mountain";')
    R(' for(const m of EXP_MTNS)if(expEllipseD(m,x,y)<0.55)return m.name;',' if(ymIn(x,y))return"용문산";for(const m of EXP_MTNS)if(expEllipseD(m,x,y)<0.55)return m.name;')
    R('expAvenuePlant(vx,0,5540);','expAvenuePlant(vx,vxTop(vx),5540);')
    R('expAvenuePlantH(hy,CORE_W,W)','expAvenuePlantH(hy,CORE_W,hyEnd(hy))')
    R(' if((i+j)%3===0)addProp(vx+158,hy+154',' if((i+j)%3===0&&!ymX(vx,hy))addProp(vx+158,hy+154')
    a=s.index('EXP_VX_E.forEach(vx=>{\n LANES.push(');b=s.index('EXP_VX_S.forEach(vx=>{\n LANES.push(');c=s.index('EXP_HY_E.forEach(hy=>{\n LANES.push(');d=s.index('EXP_HY_S.forEach(hy=>{\n LANES.push(')
    s=s[:a]+s[a:b].replace('1,-260,H+260','1,vxTop(vx)||-260,H+260').replace('H+260,-260','H+260,vxTop(vx)||-260')+s[b:c]+s[c:d].replace('W+260','(hyEnd(hy)<W?YM_X:W+260)')+s[d:]
    R('roadV(vx2-136,0,272,5540);','roadV(vx2-136,vxTop(vx2),272,5540-vxTop(vx2));')
    R('roadH(CORE_W,hy-132,W-CORE_W,264)','roadH(CORE_W,hy-132,hyEnd(hy)-CORE_W,264)')
    R('EXP_HY_E.forEach(hy=>cross(vx2,hy))','EXP_HY_E.forEach(hy=>ymX(vx2,hy)||cross(vx2,hy))')
    R('EXP_VX_E.forEach((vx,i)=>{EXP_HY_E.forEach((hy,j)=>{if((i+j)%2===0)','EXP_VX_E.forEach((vx,i)=>{EXP_HY_E.forEach((hy,j)=>{if((i+j)%2===0&&!ymX(vx,hy))')
    R('ROADS.push({x:vx-136,y:-200,w:272,h:H+400})','ROADS.push({x:vx-136,y:vxTop(vx)||-200,w:272,h:vxTop(vx)?H+200-YM_Y:H+400})')
    R('ROADS.push({x:CORE_W,y:hy-132,w:W-CORE_W,h:264})','ROADS.push({x:CORE_W,y:hy-132,w:hyEnd(hy)-CORE_W,h:264})')
    R('EXP_VX_E.forEach(x=>V(x,0,H))','EXP_VX_E.forEach(x=>V(x,vxTop(x),H))');R('EXP_HY_E.forEach(y=>G(y,CORE_W,W))','EXP_HY_E.forEach(y=>G(y,CORE_W,hyEnd(y)))')
    R(' EXP_FIELDS.forEach(f=>E(f,1,MAP_C.field));',' F(YM_X,YM_T,W-YM_X,YM_Y-YM_T,MAP_C.mtn);F(YM_X,0,W-YM_X,768,MAP_C.mtn);EXP_FIELDS.forEach(f=>E(f,1,MAP_C.field));')
    # 산길 옆 나무와 바위
    R('EXP_FIELDS.forEach(f=>{\n for(let i=0;i<46;i++)','''for(const m of[112,205,300,395])YM_TR.forEach((a,i)=>{const b=YM_TR[i+1];if(!b)return;const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;for(const s of[1,-1])for(let t=0;t<1;t+=.34)TREES.push({x:a[0]+(b[0]-a[0])*t+nx*m*s+Math.sin(i*5+t*9)*16,y:a[1]+(b[1]-a[1])*t+ny*m*s+Math.cos(i*3+t*7)*14,r:24,ym:1});}); /* 산길 양옆 숲 */
for(const[x,y]of[[30820,2500],[30740,2640],[30790,2370],[31545,2560],[31540,2400],[30980,2290],[31180,2270],[31400,2280]])TREES.push({x,y,r:24,ym:1});
for(let y=70;y<740;y+=135)for(let x=YM_X+70;x<W-70;x+=150){const h=hash2(x*.13,y*.29);if(h>.12)TREES.push({x:x+(h-.5)*90,y:y+(hash2(y,x)-.5)*80,r:24});}
EXP_FIELDS.forEach(f=>{\n for(let i=0;i<46;i++)''')
    R(' const old=TREES.slice();TREES.length=0;',' const old=TREES.filter(t=>t.ym||!ymIn(t.x,t.y));TREES.length=0;')
    R('DECOR[i].x,DECOR[i].y,17)','DECOR[i].x,DECOR[i].y,17)||ymIn(DECOR[i].x,DECOR[i].y)');R('LAMPS[i].x,LAMPS[i].y,11)','LAMPS[i].x,LAMPS[i].y,11)||ymIn(LAMPS[i].x,LAMPS[i].y)')
    R('function lawnBit(i,j){','function lawnBit(i,j){if(ymIn(i*150+90,j*130+80))return null;')
    R(' _staticSolids=[...BUILDINGS.map(walkBox),',' _staticSolids=[...YM_S,...BUILDINGS.map(walkBox),')
    R('if(onRoad(nx,ny,14)||inView(nx,ny,70))continue;','if(onRoad(nx,ny,14)||inView(nx,ny,70)||ymIn(nx,ny))continue;')
    R(' for(const m of EXP_MTNS)add(t=>[',' {const n=YM_TR.length-1;add(t=>YM_TR[Math.round(t*n)],n,112);}\n for(const m of EXP_MTNS)if(m.name!=="용문산")add(t=>[')
    R(' EXP_MTNS.forEach(m=>{\n  if(m.x+m.rx<vx',' EXP_MTNS.forEach(m=>{\n  if(m.name==="용문산"||m.x+m.rx<vx')
    R(' EXP_VX_S.forEach(vx2=>EXP_HY_S.forEach(hy=>cross(vx2,hy)));',' EXP_VX_S.forEach(vx2=>EXP_HY_S.forEach(hy=>cross(vx2,hy)));\n if(vx+vw>YM_X&&vy<YM_Y)ymDraw(vx,vy,vw,vh);')
    s=s.replace('반포 대저택','용문산 대저택')
    # --- 검거한 뒤에는 평범한 집. 60억에 살 수 있다
    R('const vlNm=d=>','''const VL_HOME={id:"villa",name:"용문산 대저택",x:VL_FRONT[0],y:VL_FRONT[1],price:6e9,tier:3,vl:1,desc:"용문산 산길 끝에 있는 2층 대저택. 수영장과 연못이 있는 뒷마당, 영화관, 헬스장, 와인바까지 전부 내 것이 된다."};
const vlDone=()=>!!(story.hk&&story.hk.s>5),vlMine=()=>ownedHomes.has("villa"),vlB=()=>BUILDINGS.find(b=>vlIs(b.name));
function vlSale(){const i=PROPERTIES.indexOf(VL_HOME),on=vlDone();if(on&&i<0)PROPERTIES.push(VL_HOME);if(!on){if(i>=0)PROPERTIES.splice(i,1);ownedHomes.delete("villa");}} /* 검거 전에는 매물에 없다 */
const vlDesc=()=>{const b=vlB();return{kind:buildingKind(b),name:b.name,shopKey:b.name+"|"+b.x+"|"+b.y,price:0,heal:0};};
/* 산 뒤에 쓰는 것들 [층, x, y, 글, 이름] */
const VL_OWN={1:[[985,200,"🧊 냉장고 열기","vh-ref"],[1085,1085,"🏋 아령 들기","vh-gym"],[270,1575,"🚿 세수하기","vh-wash"]],2:[[370,418,"🛏 침대에 눕기 (자고 체력 회복)","vh-bed"],[1010,250,"🛁 욕조에 몸 담그기","vh-bath"],[622,300,"👗 옷 갈아입기","vh-cloth"],[118,420,"📺 텔레비전 보기","vh-tv"],[1655,1228,"🍷 와인 한 잔 마시기","vh-wine"],[1620,790,"🏋 운동하기","vh-gym"]],3:[[962,1090,"🐟 잉어 밥 주기","vh-koi"]]};
const VL_FREE={"vl-bed":"🛏 <b>마스터 침실.</b> 넓은 침대와 벽난로가 있다","vl-book":"📚 <b>서재.</b> 천장까지 책이 꽂혀 있다","vl-art":"🖼 <b>아트 갤러리.</b> 조용히 그림을 보기 좋다"};
const vlShow=a=>{const k=a[4];if(!vlDone())return!k.startsWith("vh-")&&(!k.startsWith("vl-o")||!!vlStory());if(k.startsWith("vh-"))return vlMine();return k.startsWith("vd-")||/^vl-(koi|piano|wine|book|art)$/.test(k)||k==="vl-bed"&&!vlMine();};
let vlGymT=0;
function vlHome(k){
 const P=(f,x,y)=>{const p=vlP(f,x,y);return[p[0]*SHOP_K,p[1]*SHOP_K];},up=(h,s,m)=>{player.hp=Math.min(player.maxhp,player.hp+h);player.st=clamp(player.st+s,0,100);player.mp=Math.min(player.maxmp,player.mp+m);updateHUD();saveGame(false);};
 if(k==="vh-koi"){vlFeed(false);beep(700,.06,"sine",.04);floater(player.x,player.y-92,"🐟 모여든다","#ffe9a8");return;}
 if(k==="vh-ref"){openLuxFridge();return;}
 if(k==="vh-cloth"){openClothingShop("wardrobe");return;}
 if(k==="vh-bed"){const a=P(2,...VL_BED),b=P(2,360,345);sleepInBed(a[0],a[1],b[0],b[1]);if(player.pose&&player.pose.type==="sleep"){const k=roomK(roomMap()),c=P(2,274,198),d=P(2,436,276);player.pose.bed={head:"up",at:[a[0]/k,a[1]/k],cover:[c[0]/k,c[1]/k,d[0]/k,d[1]/k]};}return;}
 if(k==="vh-bath"){player.clean=clamp((player.clean||0)+40,0,100);up(20,30,10);beep(520,.2,"sine",.04);toast("🛁 <b>따뜻한 물에 몸을 담갔다.</b> 피로가 풀린다",3000);return;}
 if(k==="vh-wash"){player.clean=clamp((player.clean||0)+25,0,100);up(0,6,0);beep(700,.1,"sine",.04);toast("🚿 세수를 했다. 개운하다",2200);return;}
 if(k==="vh-tv"){up(0,10,8);beep(784,.12,"triangle",.05);toast("📺 "+pick(["뉴스: 용문산 단풍이 절정이다","예능 재방송이 한창이다","날씨: 서울은 오늘도 계약하기 좋은 날"]),3600);return;}
 if(k==="vh-wine"){up(0,8,12);beep(620,.12,"sine",.04);toast("🍷 <b>내 와인 창고에서 한 잔.</b> 향이 깊다",2800);return;}
 if(k==="vh-gym"){if(timeNow<vlGymT){toast("팔이 후들거린다. 조금 쉬자",2000);return;}vlGymT=timeNow+60;gainExp(12);player.st=clamp(player.st-8,0,100);updateHUD();beep(240,.12,"square",.04);toast("🏋 <b>운동을 했다.</b> 경험치 +12",2400);}}
const vlNm=d=>''')
    R('for(const f of[1,2,3]){const q=SHOP_R["villa"+(f>1?f:"")];q.act=[];','for(const f of[1,2,3]){const q=SHOP_R["villa"+(f>1?f:"")];q.act=[];(VL_OWN[f]||[]).forEach(a=>q.act.push([...vlP(f,a[0],a[1]),42,a[2],a[3]]));')
    # VL_OWN이 먼저 있어야 한다
    i=s.index('const VL_OWN={');j=s.index('\n',i);t=s[i:j+1];s=s[:i]+s[j+1:];R('Object.assign(SHOP_R,{"villa"',t+'const VL_BED=[355,172];\nObject.assign(SHOP_R,{"villa"')
    R('q.act.filter(a=>!a[4].startsWith("vl-o")||vlStory())','q.act.filter(vlShow)')
    R('if(/^v[dlc]-/.test(k)){vlAct(k);return;}','if(k.startsWith("vh-")){vlHome(k);return;}if(/^v[dlc]-/.test(k)){vlAct(k);return;}')
    R(' if(VL_SEE[k]){',' if(vlDone()&&VL_FREE[k]){toast(VL_FREE[k],3000);beep(300,.06,"triangle",.03);return;}\n if(VL_SEE[k]){')
    R('if(/^villa/.test(id)&&story.hk&&story.hk.s>5)','if(/^villa/.test(id)&&vlDone()&&!vlMine())')
    R('n=q.s<6;q.s=6;','n=q.s<6;q.s=6;vlSale();')
    R('story.hk=hkLoad(d.hk);','story.hk=hkLoad(d.hk);vlSale();')
    R('   if(PROPERTIES.some(h=>h.id===id))ownedHomes.add(id);});','   if(id==="villa"||PROPERTIES.some(h=>h.id===id))ownedHomes.add(id);});')
    R('resetStory();resetThralls();','resetStory();vlSale();resetThralls();')
    R('const homePrice=h=>bizRound(h.price*homeMood(h));','const homePrice=h=>h.vl?h.price:bizRound(h.price*homeMood(h));')
    R('function homeDesc(h,floor){','function homeDesc(h,floor){\n if(h.vl)return vlDesc();')
    R(' PROPERTIES.forEach(h=>{\n   const B=homeBox(h);',' PROPERTIES.forEach(h=>{\n   if(h.vl){if(inView(h.x,h.y,420))drawables.push({y:h.y-30,f:()=>vlSign(h)});return;}\n   const B=homeBox(h);')
    R('function drawHouseDoors(drawables){','''function vlSign(h){const o=ownedHomes.has(h.id),t=o?"🏠 내 집":"🏠 매물 "+wonKo(homePrice(h));ctx.font="bold 14px Galmuri11,sans-serif";ctx.textAlign="center";const w=ctx.measureText(t).width,x=h.x+190,y=h.y-34;px(ctx,x-2,y+20,5,24,"#4a3524");px(ctx,x-w/2-9,y-4,w+18,27,"rgba(10,14,30,.9)");px(ctx,x-w/2-9,y-4,w+18,3.4,o?"#4ade80":"#e8c84a");ctx.fillStyle="#fff";ctx.fillText(t,x,y+15);}
function drawHouseDoors(drawables){''')
    R("'<img src=\"'+(homeRoomKey(homeDesc(h))?ROOMS[h.room]:ROOMS.pent).img+'\"","'<img src=\"'+(h.vl?\"assets/shop-villa-v1.webp\":(homeRoomKey(homeDesc(h))?ROOMS[h.room]:ROOMS.pent).img)+'\"")
    x="""'🛡 경찰 <b style="color:#7dd3fc">별 '+homeDef(homeDesc(h))+'개까지 방어</b> (넘으면 문을 부순다)<br>'+h.desc"""
    y="""(h.vl?'':'🛡 경찰 <b style="color:#7dd3fc">별 '+homeDef(homeDesc(h))+'개까지 방어</b> (넘으면 문을 부순다)<br>')+h.desc"""
    q="':'')+'🛡 경찰 <b style=\"color:#7dd3fc\">별 '+homeDef"
    if s.count(x)==0:
        x=x[1:];i=s.index(x);print(s[i-20:i+30])
    R(x,y)
    R('(h.id==="home8"?\'<button class="dBtn" data-visit="5">','(h.vl?\'<button class="dBtn" data-visit="1">🚪 집 구경하기</button>\':h.id==="home8"?\'<button class="dBtn" data-visit="5">')
    # 산길이 나무에 가리지 않게, 산은 소나무 숲
    R('&&!nearTrail(x,y,26)&&!HB','&&!nearTrail(x,y,26)&&!(ymIn(x,y)&&(nearTrail(x,y-85,45)||nearTrail(x,y-170,8)||Math.abs(x-31203)<330&&y>2690&&y<2950))&&!HB')
    R('  if(z==="mountain")return h','  if(ymIn(x,y))return h<.42?"pine2":h<.8?"pine3":h<.88?"zelk":h<.94?"ginkgo2":"cherry2";\n  if(z==="mountain")return h')
    R('expZoneAt(t.x,t.y)==="mountain"?120:150','t.ym?92:expZoneAt(t.x,t.y)==="mountain"?120:150')
    R("'</div><div class=\"sk\">'+mkInfo(h.x,h.y,homeMood(h))+'</div>'","(h.vl?'</div>':'</div><div class=\"sk\">'+mkInfo(h.x,h.y,homeMood(h))+'</div>')")
    s=s.replace('pxShadow(ctx,b.x+b.w/2,ey+8,b.w*.52);','if(b.pic!=="villa")pxShadow(ctx,b.x+b.w/2,ey+8,b.w*.52);else pxEllipse(ctx,b.x+b.w/2,ey+4,b.w*.5,16,"rgba(18,22,16,.22)",3);')
    # 잘 때 얼굴이 보이게
    i=s.index('function drawHomeSleep(');j=s.index('function drawPentSleep(');h=s[i:j];n=h.count('CHAR_SHEETS[selChar],-Math.PI/2,HUMAN_H');assert n==1
    h=h.replace('CHAR_SHEETS[selChar],-Math.PI/2,HUMAN_H','CHAR_SHEETS[selChar],Math.PI/2,HUMAN_H').replace('-P.drawH*.2,P.drawW','-P.drawH*SLEEP_UP,P.drawW').replace('my=left?y:c[1]+34','my=left?y:c[1]+24').replace('ctx.globalAlpha=A*.2;','ctx.globalAlpha=A*.11;')
    s=s[:i]+'const SLEEP_UP=.27; /* 머리를 베개 쪽으로 올려 이불이 어깨부터 덮인다 */\n'+h+s[j:]
    i=s.index('function drawPentSleep(');h=s[i:i+900];s=s[:i]+h.replace('CHAR_SHEETS[selChar],-Math.PI/2,HUMAN_H','CHAR_SHEETS[selChar],Math.PI/2,HUMAN_H')+s[i+900:]
    return s
