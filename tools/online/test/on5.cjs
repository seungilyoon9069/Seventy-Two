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

await A.evaluate(()=>{closePanel();player.money=1e10;turfSet(2,'my');turfSet(4,'my')});await w(2500);await adm('zones/z2/t',Date.now()-700000);await adm('zones/z4/t',Date.now()-700000);await w(600);
say('보호 전',await B.evaluate(()=>[hgOf().o[2],ON.zBtn(2).replace(/<[^>]+>/g,'')]));
await A.evaluate(()=>{openTurf();document.querySelector('#shB').click()});await A.evaluate(()=>{document.querySelector('#shB').click()});await w(2500);
say('보호 중',[await adm('shield/'+ua)>Date.now()+28e6,await B.evaluate(()=>[ON.zBtn(2).replace(/<[^>]+>/g,''),(ON.raidGo(2),!!ON.raid)])]);
await B.evaluate(()=>{closePanel();openTurf();const e=[...document.querySelectorAll('.dcell')][2];e.scrollIntoView({block:'center'})});await w(300);await B.screenshot({path:'shots/on-sh.png'});
// B 구역을 A가 공격하면 보호가 풀림
await B.evaluate(()=>{closePanel();turfSet(5,'my')});await w(2500);await adm('zones/z5/t',Date.now()-700000);await w(700);
say('한 번 누름',await A.evaluate(()=>{closePanel();player.inCar=null;ON.raidGo(5);return[!!ON.raid,shOn()]}));say('두 번 누름',await A.evaluate(()=>{ON.raidGo(5);return[!!ON.raid,shOn()]}));await w(2200);
say('풀림',[await adm('shield/'+ua)<=Date.now(),await B.evaluate(()=>ON.zBtn(2).replace(/<[^>]+>/g,''))]);say('오류',E);await b.close();})().catch(e=>{console.log('실패',e.message.slice(0,500));process.exit(1)});
