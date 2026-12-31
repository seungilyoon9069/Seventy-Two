const {chromium}=require('playwright');const G=process.argv[2]||'demon';(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:900,height:640},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message+(e.stack||'').slice(0,200)));await p.goto(`http://localhost:8123/${G}/`);await p.waitForTimeout(1200);
const out=await p.evaluate(async()=>{const O=[];const L=(...a)=>O.push(a.join(' '));startNewGame();mode='play';closePanel();sly.t=brawlT=outlawAt=gangT=bankT=arsonT=clashT=twinT=1e9;const W=ms=>new Promise(r=>setTimeout(r,ms));setInterval(()=>{enemies=[];police=[]},50);
const on=(...k)=>{story.rl={};k.forEach(x=>story.rl[x]=1);story.rq=k;rlHp()},T=(n,k,f,exp)=>{let r0,r1;try{on();r0=f();on(...k);r1=f();on()}catch(e){L('ERR',n,e.message);return}const r=r1/r0;L(Math.abs(r-exp)<.012?'OK ':'BAD',n,(+r0).toFixed(2),'→',(+r1).toFixed(2),'x'+r.toFixed(3),'기대',exp)};
const E=o=>Object.assign(makeEnemy('city',player.x+40,player.y,'robber'),{hp:9999,maxhp:100,shieldHp:0},o),hit=(o)=>{const e=E(o);enemies.push(e);damageEntity(e,100,0,'city',true);return 9999-e.hp};
T('달항아리',['jar'],()=>player.maxhp,1.1);T('허리띠',['belt'],()=>player.maxhp,1.05);T('석수',['beast'],()=>player.maxhp,1.08);
const dmg=()=>{player.hp=player.maxhp;player.dashT=0;player.invT=0;shieldHp=0;const h=player.hp;hurtPlayer(60,0);const d=h-player.hp;player.hurtT=0;player.hp=player.maxhp;return d};
T('사자 방어',['lion'],dmg,.92);T('반가사유상',['maitreya'],dmg,.95);T('허리띠 방어',['belt'],dmg,.95);
T('난중일기 방어',['nanjung'],()=>{player.hp=player.maxhp*.25;const h=player.hp;hurtPlayer(20,0);const d=h-player.hp;player.hp=player.maxhp;return d},1/1.1);
T('난중일기 공격',['nanjung'],()=>{player.hp=player.maxhp*.2;const v=hit({});player.hp=player.maxhp;return v},1.1);T('난중일기 체력 많을 때',['nanjung'],()=>hit({}),1);
T('장검 강한 적',['sword'],()=>hit({rival:true,kind:'contractor'}),1.08);T('장검 약한 적',['sword'],()=>hit({}),1);T('삼국유사 빙의',['yusa'],()=>{const e=E({kind:'possessed',maxhp:100});enemies.push(e);damageEntity(e,100,0,'possessed',true);return 9999-e.hp},1.1);T('삼국유사 강도',['yusa'],()=>hit({}),1);
T('이동 매병',['crane'],()=>1+(outfitStats().spd+petB('spd')+rlB('spd'))/100,1.05);
T('마기 향로',['censer'],()=>{magi=0;gainMagi(10,'t');const v=magi;magi=0;return v},1.1);
T('경험치 해례본',['hunmin'],()=>{player.exp=0;followers.length=1;const o=crewFol;player.level=20;const h=hgOf().team;hgOf().team=[];gainExp(100);const v=player.exp;player.exp=0;hgOf().team=h;return v},1.1);T('경험치 직지',['jikji'],()=>{player.exp=0;const h=hgOf().team;hgOf().team=[];gainExp(100);const v=player.exp;player.exp=0;hgOf().team=h;return v},1.05);
T('수하 경험치 실록',['sillok'],()=>{const m={k:'jin',l:30,x:0};crewExp(m,100);return m.x},1.15);
T('음식 오리',['duck'],()=>healAmt(200),1.2);T('음식 동의보감',['dongui'],()=>healAmt(200),1.1);T('약은 그대로',['duck'],()=>healAmt(200,1),1);
T('가게 금관',['crown'],()=>rlPay(100000),.95);T('알바 금관',['crown'],()=>thrallWage(),1.1);
T('쿨타임 자격루',['clock'],()=>{followers=followers.slice(0,1);player.mp=player.maxmp;skillCool=0;skill2Cool=0;playerSkill(1);const v=skillCoolMax;skillCool=0;return v},.92);
T('스킬 피해 주전자',['dragon'],()=>{const e=E({});enemies=[e];const r=Math.random;Math.random=()=>.5;skillDamageEnemies(e.x,e.y,100,100,{});Math.random=r;return 9999-e.hp},1.08);T('스킬 범위 종',['bell'],()=>skillRadius('blast',3),1.15);
T('마력 정병',['silver'],()=>rlMp(100),.9);T('마력 대장경',['tripi'],()=>rlMp(100),.95);T('은신 하회탈',['mask'],()=>{player.mp=player.maxmp;stealthT=0;skill3Cool=0;playerSkill(3);const v=stealthT;stealthT=0;return v},21/18);
T('차 체력 토기',['rider'],()=>{const c={hp:1000,maxhp:1000,x:0,y:0,kind:'car'};player.inCar=c;damageCar(c,100,{byPlayer:false,quiet:true});player.inCar=null;return 1000-c.hp},1/1.15);
T('목걸이+실록 퀘스트',['neck','sillok'],()=>rlUp('quest'),1.2);T('징비록',['jingbi'],()=>rlCut('jail'),.8);
{const n=isNight;timeOffsetH=(22-gameHour()+24)%24;_phaseCache=null;L('밤',isNight());T('천문도 밤 마기',['star'],()=>rlUp('magi'),1.15);T('천문도 밤 스킬',['star'],()=>rlUp('skill'),1.05);timeOffsetH=(13-(Date.now()/3600000+9)%24+24)%24;_phaseCache=null;L('낮',!isNight());T('천문도 낮',['star'],()=>rlUp('skill'),1);timeOffsetH=0;_phaseCache=null}
// 사리호
on('sarira');closePanel();player.hp=5;player.dead=false;hurtPlayer(500,0);L('사리호 1번',player.dead?'죽음 BAD':'삶 '+(player.hp/player.maxhp).toFixed(2),'남은',Math.round(rlLeft()));player.dashT=0;player.hp=3;hurtPlayer(500,0);L('사리호 2번',player.dead?'죽음 OK':'BAD',player.hp);player.dead=false;player.hp=player.maxhp;
// 저장
on('jar','belt','beast');const m1=player.maxhp;saveGame(true);const S=JSON.parse(localStorage.getItem(SAVE_KEY));L('저장 체력',S.player.maxhp,'지금',m1,'장착',JSON.stringify(S.story.rq));for(let i=0;i<3;i++){applySave(JSON.parse(localStorage.getItem(SAVE_KEY)));rlHp();saveGame(true)}L('불러오기 3번 뒤',player.maxhp,player.maxhp===m1?'OK':'BAD',JSON.stringify(story.rq));
// 5개 제한·우연
on();story.rl={};story.rq=[];closePanel();mode='play';['lion','duck','clock','pole','silver','dragon'].forEach(k=>{rlGet(k);closePanel()});L('6개 얻음 장착',story.rq.length);story.rl={};story.rq=[];story.rf=0;L('우연',rlFind(99));await W(1600);L('우연 결과',Object.keys(story.rl).join(),'창',$('uiPanel').style.display);L('바로 또',rlFind(99));closePanel();
let c=0;story.rl={};for(let i=0;i<14;i++){story.rf=0;const R=Object.keys(RELICS).filter(k=>RELICS[k].w==='r'&&!rlHas(k));c+=R.length>0;story.rl[R[0]]=1}story.rf=0;L('우연 다 모은 뒤',rlFind(99),Object.values(RELICS).map(r=>r.w).join('').replace(/[^h]/g,'').length,Object.values(RELICS).filter(r=>r.w==='a').length,Object.values(RELICS).filter(r=>r.w==='r').length);
const miss=[];for(const k of [...Object.keys(RELICS),'sword2']){const r=await fetch(rlSrc(k));if(!r.ok)miss.push(k)}L('없는 그림',miss.join()||'없음');return O.join('\n')}).catch(e=>'EVAL '+e.message);console.log(out,'\n에러',er.slice(0,4));await b.close()})()
