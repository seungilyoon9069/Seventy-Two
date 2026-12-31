const{chromium}=require('playwright');const U='http://127.0.0.1:8123/online/',S=Date.now().toString(36).slice(-5);
(async()=>{const b=await chromium.launch(),E=[];
const mk=async(n,ph)=>{const c=await b.newContext(ph?{viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1200,height:760}}),p=await c.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>E.push(n+' '+e.message.slice(0,200)));p.on('console',m=>/온라인/.test(m.text())&&E.push(n+' '+m.text().slice(0,200)));await p.goto(U,{waitUntil:'load'});await p.waitForSelector('#onId',{timeout:20000});return p;};
const say=(k,v)=>console.log(k,JSON.stringify(v)),w=ms=>new Promise(r=>setTimeout(r,ms));
const up=async(p,id,nm,ch)=>{await p.fill('#onId',id);await p.fill('#onPw','pass12');await p.click('#onUp');await p.waitForSelector('#onOut',{timeout:20000});await p.fill('#nameInput',nm);await p.evaluate(c=>{selChar=c},ch);await p.click('#startBtn');await p.waitForFunction(()=>mode==='play');await p.evaluate(()=>{closePanel();const i=document.querySelector('#introScr');});};
const [A,B]=await Promise.all([mk('A'),mk('B',1)]);await A.screenshot({path:'shots/on-t1.png'});
const a='aa'+S,z='bb'+S;await Promise.all([up(A,a,'민수<b>',1),up(B,z,'영희',8)]);
await Promise.all([A,B].map(p=>p.evaluate(()=>{window.__q=setInterval(()=>{const o=$("uiPanel").style.display==="flex";if(o&&!$("onPan")&&!$("onWon"))closePanel();player.hp=player.maxhp},300)})));
await B.evaluate(()=>{player.x=1390;player.y=1450});await A.evaluate(()=>{player.x=1310;player.y=1450});await w(2500);
const C=async(p,q,n=1)=>{await w(120);for(let i=0;i<n;i++){const r=await p.evaluate(q=>{const e=document.querySelector(q);if(e)e.click();return e?0:$('uiCard').innerText.slice(0,260)+' | '+$('toast').textContent.slice(0,80)+JSON.stringify([ON.st.freq,ON.st.friends])},q);if(r!==0)throw Error(q+' 없음: '+r);await w(60)}};

const ua=await A.evaluate(()=>ON.st.uid),ub=await B.evaluate(()=>ON.st.uid),adm=(q,v)=>fetch('http://127.0.0.1:9000/'+q+'.json?ns=demo-castle-default-rtdb',{method:v===undefined?'GET':'PUT',headers:{Authorization:'Bearer owner'},body:v===undefined?undefined:JSON.stringify(v)}).then(r=>r.json());
await Promise.all([A,B].map(p=>p.evaluate(()=>{ON.safe=1;player.level=20;enemies.length=0})));
await A.evaluate(()=>{player.x=1330;player.y=1450});await B.evaluate(()=>{player.x=1375;player.y=1450});await w(1200);
const hitB=()=>A.evaluate(()=>{ON.safe=1;player.face=0;player.combo=0;const q=[...ON.R.values()].find(q=>q.n==='영희');return ON.strike(e=>e===q,20)});
await B.evaluate(()=>{clearInterval(__q);ON.safe=1;player.hp=player.maxhp;player.dashT=0});
const f=await hitB();await w(500);say('동맹 전 맞음',[f,await B.evaluate(()=>player.hp<player.maxhp)]);await B.screenshot({path:'shots/on-pvp.png'});
// 동맹 신청·수락 (창으로)
await A.evaluate(()=>{ON.panel()});await C(A,'[data-tb=a]');await C(A,'[data-ad="'+ub+'"]');await w(700);await B.evaluate(()=>{closePanel();ON.panel()});await C(B,'[data-tb=a]');await w(200);await B.screenshot({path:'shots/on-al.png'});await C(B,'[data-ok]');await w(800);
say('동맹',[await A.evaluate(()=>Object.keys(ON.st.allies).length),await B.evaluate(()=>Object.keys(ON.st.allies).length)]);
await B.evaluate(()=>{closePanel();ON.safe=1;player.hp=player.maxhp});const g=await hitB();await w(500);say('동맹 후',[g,await B.evaluate(()=>player.hp===player.maxhp)]);
// 구역: 광화문(2)을 A가 차지 → B에게도 보임, 동맹이라 공격 불가
await A.evaluate(()=>{closePanel();turfSet(2,'my')});await w(2500);say('구역',[await A.evaluate(()=>hgOf().o[2]+'/'+ON.st.held[2]),await B.evaluate(()=>[hgOf().o[2],ON.zn(2),ON.zBtn(2).replace(/<[^>]+>/g,'')])]);
await adm('zones/z2/t',Date.now()-700000);await A.evaluate(ub=>{ON.panel()},ub);await C(A,'[data-tb=a]');await C(A,'[data-rm]',2);await w(900);
await B.evaluate(()=>{ON.safe=1;closePanel();player.x=1300;player.y=1330;ON.raidGo(2)});await w(1800);say('공격 시작',await B.evaluate(()=>[ON.raid&&ON.raid.on,ON.raid&&ON.raid.e&&ON.raid.e.length,ON.raid&&ON.raid.e&&ON.raid.e[0].maxhp]));await B.screenshot({path:'shots/on-raid.png'});say('A 알림',await A.evaluate(()=>$('toast').textContent));
await w(1500);say('용병이 쫓아옴',await B.evaluate(()=>ON.raid.e.map(e=>Math.round(dist(e,player)))));
await B.evaluate(()=>{player.hp=player.maxhp;ON.raid.e.forEach(e=>damageEntity(e,99999,0,e.kind))});await w(3000);say('뺏은 뒤',[await B.evaluate(()=>hgOf().o[2]+' '+$('toast').textContent.slice(0,30)),await A.evaluate(()=>hgOf().o[2]+' '+ON.zn(2))]);
await B.evaluate(()=>{closePanel();player.hp=player.maxhp});await B.evaluate(()=>{turfTake('hg',2)});await w(2500);say('봇에게 짐',[(await adm('zones/z2')).u,await A.evaluate(()=>hgOf().o[2])]);
// 용병: A가 고용하면 B는 못 함
await A.evaluate(()=>{hgOf().team.push({k:'swallow',z:-1,r:0,u:1})});await w(2300);say('용병',[(await adm('own/m_swallow_0'))===ua,await B.evaluate(()=>tmFree('swallow'))]);
await B.evaluate(()=>{hgOf().team.push({k:'swallow',z:-1,r:0})});await w(2300);say('B가 억지로',await B.evaluate(()=>[crewAll().some(m=>m.k==='swallow')]));
await A.evaluate(()=>{const h=hgOf();h.team=h.team.filter(m=>m.k!=='swallow')});await w(2300);say('A가 내보내면',[await adm('own/m_swallow_0'),await B.evaluate(()=>tmFree('swallow')||!!rvOf('swallow'))]);
// 유물: A 소유 → B 못 얻음 → A 판매 → 경매
await A.evaluate(()=>{delete rlGone().sword;(story.rl||(story.rl={})).sword=1});await w(2300);say('유물',[(await adm('own/r_sword'))===ua,await B.evaluate(()=>[drumFree(),aucLeft().includes('sword')])]);
await A.evaluate(()=>raDrop('sword'));await w(2500);say('팔면',[await adm('own/r_sword'),await B.evaluate(()=>[raOn('sword'),aucLeft().includes('sword')])]);await B.evaluate(()=>{ON.pay('sword',1e6);rlGet('sword')});await w(2300);say('B가 경매로',[(await adm('own/r_sword'))===ub,await A.evaluate(()=>aucLeft().includes('sword'))]);
say('오류',E);await b.close();})().catch(e=>{console.log('실패',e.message.slice(0,500));process.exit(1)});
