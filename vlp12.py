# 신창완: 서민은 안 건드리고 고위층만 턴다. 잡혀도 금방 탈옥
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    # 나를 먼저 털지 않는다 (맞으면 맞서지만 돈은 안 가져간다)
    R('e._mineT=rand(16,28);e._mine=Math.random()<.4;','e._mineT=rand(16,28);e._mine=!e.out&&Math.random()<.4;')
    R('if(e.fleeT<=0&&!copNear)e.aggro=true;','if(e.fleeT<=0&&!copNear&&!e.out)e.aggro=true;')
    R('floater(e.x,e.y-92,e.mayorHireT>0?"💰 시장님이','floater(e.x,e.y-92,e.out?"서민 돈은 관심 없어. 비켜!":e.mayorHireT>0?"💰 시장님이')
    R('if(e.stealCd<=0&&player.money>0){ /* 맞으면','if(!e.out&&e.stealCd<=0&&player.money>0){ /* 맞으면')
    R('let robbers=enemies.filter(o=>!o.dead&&o.kind==="city"&&o.sub==="robber"&&!o.vil','let robbers=enemies.filter(o=>!o.dead&&o.kind==="city"&&o.sub==="robber"&&!o.vil&&!o.out')
    # 집과 은행을 턴다
    R(' if(!e.crime){if(e.ccd>0||crookGap>0||d>1300)return false;',' if(e.out)return outAct(e,d,dt);\n if(!e.crime){if(e.ccd>0||crookGap>0||d>1300)return false;')
    R('story.rl=rlLoad(d.rl,story.hk);','story.rl=rlLoad(d.rl,story.hk);story.sw=swLoad(d.sw);')
    R('function resetStory(){knReset();','function resetStory(){outIn=null;outFar=0;knReset();')
    i=s.index('function outSpd(');j=s.index('\n',i)
    s=s[:i]+'function outSpd(e,dt,v){if(!e.out)return v;e._rn=(e._rn||0)+dt;if(e._rn>10.5)e._rn=0;if(e._rn>8.2){if(Math.random()<dt*1.2)floater(e.x,e.y-92,"헉… 헉…","#ffd9d9");return 112;}return e._take?238:250;} /* 내 달리기(224)보다 빠르다. 숨이 찰 때만 따라잡힌다 */'+s[j:]
    R('/* 신창완: 아주 빠르지만 오래 뛰면 숨이 찬다 */\n',r"""/* 신창완: 서민은 건드리지 않는다. 부잣집과 은행만 턴다. 내가 부자면 내 집과 은행 돈도 노린다 */
const OUT_IN=[22,38],OUT_HIDE=[45,75],OUT_RICH=5e8,OUT_ME=1e8,SW_REST=900000;let outIn=null,outFar=0;
const swLoad=d=>{const n=v=>Number.isFinite(+v)?clamp(Math.floor(+v),0,2e8):0;d=d&&typeof d==="object"?d:{};return{h:n(d.h),b:n(d.b),t:Math.min(+d.t||0,Date.now())};};
const swOf=()=>story.sw||(story.sw=swLoad()),swOk=()=>Date.now()-swOf().t>SW_REST;
function outSpots(){const L=[],in1=inInterior&&inInterior.homeId;
 PROPERTIES.forEach(h=>{const me=ownedHomes.has(h.id);if(me?!(player.money>=OUT_ME&&swOk())||in1===h.id:h.vl||h.price<OUT_RICH)return;L.push({k:"home",n:h.name,x:h.x,y:h.y+16,me});});
 BUILDINGS.forEach(b=>{if(/한강은행/.test(b.name)&&!(b.fire>0)&&!(inInterior&&inInterior.kind==="bank"))L.push({k:"bank",n:b.name.replace(/^\S+ /,""),x:b.x+b.w/2,y:b.y+b.h+26,me:bank.dep>=OUT_ME&&swOk()});});return L;}
const outNear=(o,r,see)=>outSpots().map(t=>[t,dist(t,o)]).filter(a=>a[1]<r&&(!see||lineOfSight(o.x,o.y,a[0].x,a[0].y+20))).sort((a,b)=>a[1]-b[1]).map(a=>a[0])[0];
/* 턴 돈. 내 것이면 가진 돈의 2%까지만 (많아야 5,000만 원) 가져가고, 신창완이 잡히면 돌아온다 */
function outTake(T){let m=irand(8,50)*1e7;const q=swOf(),where=T.k==="bank"?T.n:T.me?T.n:T.n+"의 부잣집";
 if(T.me&&swOk()){const mine=Math.min(5e7,Math.floor((T.k==="bank"?bank.dep:player.money)*.02/1e4)*1e4);q.t=Date.now();
  if(T.k==="bank"){bank.dep-=mine;q.b+=mine;}else{player.money-=mine;q.h+=mine;m=mine;}
  toast("🏃 <b>신창완이 "+(T.k==="bank"?T.n+"을 털었다!</b><br>내 예금에서 <b>":"내 집을 털었다!</b> ("+T.n+")<br><b>")+wonKo(mine)+"</b>이 사라졌다. 신창완이 잡히면 돌려받는다",6000);updateHUD();saveGame(true);}
 else if(dist(T,player)<1500&&!inInterior)toast("🏃 <b>신창완이 "+(T.k==="bank"?T.n:T.n+" 부잣집")+"을 털었다!</b> "+spotTxt(T)+"<br>잡으면 현상금 <b>"+wonKo(OUT_PAY)+"</b>",4600);
 news("속보: 탈옥수 신창완이 "+where+"에 들어가 "+wonKo(m)+"을 훔쳐 달아났습니다. 다친 사람은 없습니다.");crookLog.brk=(crookLog.brk||0)+1;return m;}
function swBack(){const q=swOf(),v=q.h+q.b;if(!v)return"";player.money+=q.h;bank.dep+=q.b;q.h=q.b=0;updateHUD();saveGame(true);return"<br>신창완이 훔쳐 간 내 돈 <b>"+wonKo(v)+"</b>을 돌려받았다";}
function outAct(e,d,dt){
 if(!e.crime){if(e.ccd>0){const c=e.wt<.1&&citizens.find(c=>!c.dead&&dist(c,e)<90);if(c&&Math.random()<.02)floater(e.x,e.y-96,pick(["서민 돈은 안 건드려","걱정 마세요. 부자만 텁니다"]),"#ffe9a8");return false;}
  const T=outNear(e,900,1);e.ccd=rand(5,9);if(!T||e._take||police.some(q=>!q.dead&&dist(q,T)<260))return false;e.crime={k:"break",v:T,t:0,n:0};}
 const q=e.crime,T=q.v;q.t+=dt;if(q.t>40){e.crime=null;e.ccd=rand(20,40);return false;}
 if(dist(T,e)>(q.t>13?240:46)){steer(e,T.x,T.y,150,dt);return true;}
 e.vx*=.6;e.vy*=.6;e.face=-Math.PI/2;
 if(!q.n){q.n=1;q.w=2.8;floater(e.x,e.y-98,"🔧 철컥… 철컥…","#ffe9a8");}
 if((q.w-=dt)>0)return true;
 floater(e.x,e.y-98,T.k==="bank"?"금고 구경 좀 하겠습니다":"실례합니다","#ffe9a8");e.crime=null;enemies=enemies.filter(o=>o!==e);outIn={e,T,end:timeNow+rand(5,8)};return true;}
function outlawTick(){
 if(outIn&&timeNow>outIn.end){const{e,T}=outIn;outIn=null;e.x=T.x;e.y=T.y+6;e.vx=e.vy=0;e._take=(e._take||0)+outTake(T);e._rn=0;e.crimeRun=9;e.crimeFrom={x:T.x+rand(-60,60),y:T.y-60};e.ccd=rand(90,150);enemies.push(e);
  floater(e.x,e.y-98,"💰 잘 쓰겠습니다!","#ffd60a");crookSeen(e,T,40,"신창완이다! 부자만 턴다더니!");}
 const o=enemies.find(e=>e.out&&!e.dead);
 if(o&&o._take&&!o._cuf&&!isThrall(o)&&dist(o,player)>1150&&!inView(o.x,o.y,60)){o._gt=(o._gt||0)+1;if(o._gt>20){if(Math.random()<.4)lawIn(o);else{enemies=enemies.filter(q=>q!==o);outlawAt=timeNow+rand(60,110);}}} /* 멀리 달아나면 잡히거나 숨는다 */
}
/* 신창완: 아주 빠르지만 오래 뛰면 숨이 찬다 */
""")
    # 나타나는 곳: 가까운 부잣집·은행 근처. 가끔은 먼 곳에서 털고 뉴스만 나온다
    R('if(timeNow>outlawAt&&!enemies.some(e=>e.out&&!e.dead)','if(!outIn&&timeNow>outlawAt&&!enemies.some(e=>e.out&&!e.dead)')
    R('{outlawAt=timeNow+6;\n  for(let i=0;i<14;i++){const a=rand(0,6.28),x=clamp(player.x+Math.cos(a)*rand(560,820),110,W-110),y=clamp(player.y+Math.sin(a)*rand(450,680),150,H-150);',
      """{outlawAt=timeNow+6;const T0=outNear(player,1100),far=outSpots().filter(t=>dist(t,player)>1500);
  if(!T0&&far.length&&timeNow-outFar>240&&Math.random()<.5){outFar=timeNow;const mine=far.filter(t=>t.me);outTake(pick(mine.length&&Math.random()<.5?mine:far));outlawAt=timeNow+rand(50,90);return;}
  for(let i=0;i<40;i++){const a=T0?rand(.05,3.09):rand(0,6.28),c=T0||player,k=T0?.55+i*.016:1,x=clamp(c.x+Math.cos(a)*rand(560,820)*k,110,W-110),y=clamp(c.y+Math.sin(a)*rand(450,680)*k,150,H-150);""")
    i=s.index('c=T0||player');a='if(inView(x,y,80)||onRoad(x,y,16)';j=s.index(a,i);assert j-i<300;s=s[:j]+'if(inView(x,y,80)||T0&&!lineOfSight(x,y,T0.x,T0.y+20)||onRoad(x,y,16)'+s[j+len(a):]
    R('e.title=outlawName;e.hp=e.maxhp=420;','e.title=outlawName;if(T0)e.ccd=3;e.hp=e.maxhp=420;')
    R('function drawCuff(e){if(!e._cuf)return;','function drawCuff(e){if(e.out&&e._take&&!e._cuf){const f=Math.cos(e.face)<0?1:-1,x=snapB(e.x+f*15),y=snapB(e.y-30);px(ctx,x-9,y,19.25,17.5,"#4a3820");px(ctx,x-7.25,y+1.75,15.75,14,"#a8834a");px(ctx,x-3.75,y-3.5,8.75,3.5,"#4a3820");px(ctx,x-1.75,y+5.25,5.25,5.25,"#ffe08a");}if(!e._cuf)return;')
    # 숨긴 이야기는 아직 열지 않는다. 진행하던 기록은 따로 두었다가 열 때 이어 준다
    R('let hkR={};\n','const HK_OPEN=false;let hkR={},hkZ=null;\n')
    R('story.sw=swLoad(d.sw);','story.sw=swLoad(d.sw);hkZ=null;if(!HK_OPEN&&!(story.hk&&story.hk.s>5)){hkZ={hc:story.hc,hk:story.hk};story.hc=0;story.hk=null;vlSale();}')
    R('function storySave(){return{...story,','function storySave(){return{...story,...hkZ,')
    R('function resetStory(){outIn=null;','function resetStory(){hkZ=null;outIn=null;')
    R('if(mode!=="play")return;const q=story.hk,panel=hkPanel();','if(mode!=="play")return;if(inInterior&&vlIs(inInterior.name)&&!vlOpen()){exitInterior();toast(VL_NO,3000);return;}if(!HK_OPEN&&!(story.hk&&story.hk.s>5))return;const q=story.hk,panel=hkPanel();')
    R('if(k===3&&story.hk)continue;','if(k===3&&(story.hk||!HK_OPEN))continue;')
    R('vlOpen=()=>{const q=story.hk;return','VL_NO="🔒 <b>사유지입니다</b><br>들어갈 수 없습니다",vlOpen=()=>{const q=story.hk;if(!HK_OPEN)return vlDone()&&vlMine();return')
    R('if(!vlOpen()){toast("🔒 <b>"+d.name+"</b><br>문이 굳게 잠겨 있다. 초인종을 눌러도 대답이 없다",3000);','if(!vlOpen()){toast(HK_OPEN?"🔒 <b>"+d.name+"</b><br>문이 굳게 잠겨 있다. 초인종을 눌러도 대답이 없다":VL_NO,3000);')
    R('on=vlDone();if(on&&i<0)','on=vlDone()&&(HK_OPEN||vlMine());if(on&&i<0)')
    R('" · 초인종 누르기"','(HK_OPEN?" · 초인종 누르기":" 들어가기")')
    # 뉴스에는 사라진 부위까지만. 마네킹 이야기는 숨은 방을 찾은 뒤에만 나온다
    i=s.index('const hkNews=n=>');j=s.index('\n',i)
    s=s[:i]+'const hkGa=w=>w+((w.charCodeAt(w.length-1)-44032)%28?"이":"가"),hkNews=n=>HK_AT[n-1]+"에서 "+(n===1?"20대 여성이 숨진 채 발견됐습니다. ":"또 20대 여성이 숨진 채 발견됐습니다. 벌써 "+n+"명째입니다. ")+"이번 피해자는 "+hkGa(HK_PART[n-1])+" 없었습니다. "+["시민들이 두려움에 떨고 있습니다.","밤거리를 걷는 사람이 크게 줄었습니다.","경찰은 아직 범인을 찾지 못했습니다."][(n-1)%3];'+s[j:]
    R('"20대 여성 "+story.hc+"번째 피해, 수법 동일"','story.hc+"번째 피해자, 시민들 두려움에 떨어"')
    R('"<br><b>이제 한 조각만 남았다!</b>"','(q.s>4?"<br><b>이제 한 조각만 남았다!</b>":"<br><b>시간이 얼마 남지 않았다!</b>")')
    R(';story.hk=null;story.hc=0;hkR={nt:420};',';const seen=story.hk&&story.hk.s>4;story.hk=null;story.hc=0;hkR={nt:420};')
    R('toast("🕯 <b>마지막 조각이 채워졌다</b><br>범인은 완성된 마네킹과 함께 사라졌다. 언젠가 또 단서가 나올지도 모른다",7000)','toast(seen?"🕯 <b>마지막 조각이 채워졌다</b><br>범인은 완성된 마네킹과 함께 사라졌다. 언젠가 또 단서가 나올지도 모른다":"🕯 <b>범인을 놓쳤다</b><br>흔적도 없이 사라졌다. 언젠가 또 단서가 나올지도 모른다",7000)')
    # 금방 탈옥: 갇히는 시간은 짧고, 나온 뒤 잠깐 숨어 있다가 나타난다
    R('if(e.out){outlawAt=timeNow+rand(80,140);q.until=outlawAt;}','if(e.out){q.until=timeNow+rand(...OUT_IN);outlawAt=q.until+rand(...OUT_HIDE);}')
    R('sCoin();outlawAt=timeNow+rand(80,140);jailed.push({','sCoin();const until=timeNow+rand(...OUT_IN);outlawAt=until+rand(...OUT_HIDE);jailed.push({')
    R('name:outlawName,until:outlawAt});','name:outlawName,until});')
    R('을 받았다",5200);updateHUD();}\nfunction tickLaw','을 받았다"+(swBack()||(e._take?"<br>훔친 돈은 주인에게 돌아갔다":"")),6000);updateHUD();}\nfunction tickLaw')
    R('news("속보: 탈옥수 신창완이 또 탈옥했습니다. 화려한','news("속보: 탈옥수 신창완이 수감된 지 얼마 안 돼 또 탈옥했습니다. 화려한')
    R('if(inInterior||inStation||mode!=="play")return;\n enemies.concat(citizens).forEach(e=>{if(e._cuf','if(inInterior||inStation||mode!=="play")return;\n outlawTick();\n enemies.concat(citizens).forEach(e=>{if(e._cuf')
    R('이 경찰에 잡혔다</b><br>얼마나 버틸까?",3600)','이 경찰에 잡혔다</b>'+'"+(swBack()||"<br>얼마나 버틸까?"),4600)')
    R('"아주 빠르다. 잡혀도 또 달아난다. 직접 잡으면 현상금을 받는다."','"훔친 돈이 많은 부자다. 서민은 건드리지 않고 부잣집과 은행만 턴다. 나보다 빨라서 숨이 찰 때 잡아야 한다. 잡혀도 금방 탈옥한다. 직접 잡으면 현상금을 받는다."')
    i=s.index(' {date:"2026-12-30",title:"신창완 모습 수정"')
    s=s[:i]+' {date:"2026-12-30",title:"신창완은 부잣집과 은행만 턴다",items:["신창완이 서민은 건드리지 않고 부잣집과 은행만 턴다","내가 부자면 내 집이나 은행 예금도 털린다. 신창완이 잡히면 돈을 돌려받는다","달리기가 더 빨라져서 잡기 어려워졌다","잡혀도 금방 탈옥한다"]},\n'+s[i:]
    return s
