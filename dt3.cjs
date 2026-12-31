const {chromium}=require('playwright');const S=+process.argv[2],LS=process.argv[3]==='l';(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:LS?{width:844,height:390}:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1,serviceWorkers:'block'});const p=await c.newPage();p.on('pageerror',e=>console.log('오류',e.message+(e.stack||'').split('\n')[1]));
await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);const L=[];
const nm={1:'현대백화점 무역센터점',2:'현대백화점 판교점',3:'롯데백화점 본점',4:'신세계백화점 강남점',5:'갤러리아백화점 명품관',6:'NC백화점 송파점'}[S];
await p.evaluate(nm=>{startNewGame();mode='play';closePanel();gameHour=()=>13;player.money=1e9;openNews=()=>{};const b=BUILDINGS.find(b=>b.name===nm);player.x=b.x+b.w/2;player.y=b.y+b.h+40;interiorReturn={x:player.x,y:player.y};enterInterior({kind:buildingKind(b),name:b.name,shopKey:b.name+"|"+b.x+"|"+b.y});},nm);
const st=()=>p.evaluate(()=>{closePanel();return placeName()+' '+[player.x|0,player.y|0]});
// 빠르게 돌리기: update를 직접 여러 번
const run=n=>p.evaluate(async n=>{for(let i=0;i<n&&(elevatorRide||escRide||outNav);i++){update(1/30);closePanel();if(i%30===29)await new Promise(r=>setTimeout(r,0));}},n);
// 에스컬레이터 끝까지 위로, 끝까지 아래로
const esc=async dir=>{const o=await p.evaluate(dir=>{closePanel();const e=roomMap().q.esc[dir>0?0:1],K=roomMap().k;player.x=e[0]*K;player.y=e[1]*K;collideInterior(player,15);const i=interiorInteract(),a=interiorPoints().find(q=>q.label.includes(dir>0?'▲':'▼'));if(!a)return'없음';a.fn();return i&&i.label;},dir);return o;};
let o=[];for(let i=0;i<7;i++){const l=await esc(1);if(i===2&&!LS){await p.waitForTimeout(900);await p.screenshot({path:`shots/d/esc${S}.png`});}await run(200);o.push(l+'→'+await st());if(l==='없음')break;}
for(let i=0;i<8;i++){const l=await esc(-1);await run(200);o.push(l+'→'+await st());if(l==='없음')break;}
console.log(S,o.join('\n '));
// 엘리베이터: 지하→6→지하→3, 취소
o=[];for(const f of[6,7,3]){await p.evaluate(f=>{closePanel();const R=roomMap();player.x=R.lift.x;player.y=R.lift.y+4;openElevator();document.querySelector('[data-floor="'+f+'"]').click();},f);if(f===6){await p.waitForTimeout(350);await p.screenshot({path:`shots/d/el${S}${LS?'l':''}a.png`});await p.waitForTimeout(1800);await p.screenshot({path:`shots/d/el${S}${LS?'l':''}b.png`});}await run(600);o.push(await st());}
await p.evaluate(()=>{startElevator(6,'elev');for(let i=0;i<45;i++)update(1/30);cancelElevator();});await run(600);o.push('취소 '+await st());
await p.evaluate(()=>{startElevator(7,'elev');for(let i=0;i<75;i++)update(1/30);cancelElevator();});await run(600);o.push('취소 '+await st());console.log(S,o.join(' | '));
// 모든 할 일
console.log(S,await p.evaluate(()=>{const bad=[],n={};for(let f=1;f<=7;f++){inInterior.floor=f;makeInteriorNPCs(inInterior.kind,inInterior);for(const q of interiorPoints()){if(/나가기|엘리베이터|에스컬/.test(q.label))continue;closePanel();player.pose=null;player.hp=player.maxhp/2;try{q.fn();n[q.label]=1;const b=document.getElementById('uiBuy');if(b)b.click();closePanel();}catch(e){bad.push(q.label+e.message);}}}return Object.keys(n).length+'가지 '+bad.join()+' 가방 '+Object.keys(inv).filter(k=>inv[k]).length;}));
// 저장·불러오기, 나가기 단추
for(const f of[7,5]){await p.evaluate(f=>{closePanel();inInterior.floor=f;makeInteriorNPCs(inInterior.kind,inInterior);const e=roomMap().q.esc[1];player.x=e[0]*1.3;player.y=e[1]*1.3;player.pose=null;collideInterior(player,15);saveGame(false);},f);
 const a=await st();await p.evaluate(()=>{const d=loadSaveData();inInterior=null;applySave(d);});const b2=await st();console.log(S,'저장',a,'→',b2);
 await p.evaluate(()=>{mode='play';closePanel();outStart();});await run(3600);console.log(S,'나가기',await p.evaluate(()=>inInterior?'안에 있음 '+placeName():'밖'));
 await p.evaluate(nm=>{const b=BUILDINGS.find(b=>b.name===nm);enterInterior({kind:buildingKind(b),name:b.name,shopKey:b.name+"|"+b.x+"|"+b.y});},nm);}
await b.close();})()
