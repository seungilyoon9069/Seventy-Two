const{chromium}=require('playwright'),g=process.argv[2]||'demon';(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:390,height:780},isMobile:true,hasTouch:true,serviceWorkers:'block'}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,300)));
await p.addInitScript(()=>{Element.prototype.requestFullscreen=undefined});await p.goto('http://localhost:8123/'+g+'/');await p.waitForFunction(()=>typeof startNewGame==='function');await p.waitForTimeout(500);await p.screenshot({path:'shots/dr0.jpg',type:'jpeg',quality:75});
await p.evaluate(()=>{startNewGame();mode='play';closePanel();player.money=123456789;saveGame(true);});await p.waitForTimeout(600);await p.evaluate(()=>{closePanel();openDir()});await p.waitForTimeout(200);await p.screenshot({path:'shots/dr1.jpg',type:'jpeg',quality:75});
await p.evaluate(()=>{setTimeout(()=>document.querySelector('[data-dir=land]').click(),20)});await p.waitForSelector('#castleHost',{timeout:8000});await p.waitForTimeout(5000);
const F=()=>p.frames().find(f=>f!==p.mainFrame());let f=F();const st=()=>f.evaluate(()=>[mode,innerWidth+'x'+innerHeight,VW+'x'+VH,player.money,player.x|0,player.y|0].join());
console.log('가로',await st());await p.screenshot({path:'shots/dr2.jpg',type:'jpeg',quality:75});
await f.evaluate(()=>{closePanel();enemies=[];citizens=[];});
/* 조이스틱: 게임 안 오른쪽 = 폰에서 아래쪽 */
const cdp=await c.newCDPSession(p);const T=(t,x,y)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y}]});const map=(gx,gy)=>[390-gy,gx];
const s0=await f.evaluate(()=>{const r=$('stick').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2,player.x,player.y]});const P=map(s0[0],s0[1]),Q=map(s0[0]+45,s0[1]);await T('touchStart',...P);await p.waitForTimeout(80);await T('touchMove',...Q);await p.waitForTimeout(700);console.log('조이스틱',await f.evaluate(()=>[joy.x.toFixed(2),joy.y.toFixed(2)].join()));await T('touchEnd');
console.log('이동',await f.evaluate(s=>[(player.x-s[2])|0,(player.y-s[3])|0].join(),s0));
const m=await f.evaluate(()=>{closePanel();const r=$('btnMenu').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});await p.touchscreen.tap(...map(...m));await p.waitForTimeout(400);await p.screenshot({path:'shots/dr3.jpg',type:'jpeg',quality:75});
console.log('메뉴 열림',await f.evaluate(()=>$('topBtns').classList.contains('open')||getComputedStyle($('topBtns')).display));
/* 글쓰기 → 잠깐 세로 */
await f.evaluate(()=>{const S=rvS();S.ph[0].o=1;openChat(0);$('phIn').focus();});await p.waitForTimeout(500);console.log('글쓰기',await st());await p.screenshot({path:'shots/dr4.jpg',type:'jpeg',quality:75});await f.evaluate(()=>{$('phIn').blur();closePanel()});await p.waitForTimeout(800);console.log('다 쓰고',await st());
await p.setViewportSize({width:780,height:390});await p.waitForTimeout(500);console.log('폰 눕힘',await st());
await f.evaluate(()=>setDir('port'));await p.waitForTimeout(500);console.log('세로 고정',await st());await p.setViewportSize({width:390,height:780});await p.waitForTimeout(400);console.log('폰 세움',await st());await f.evaluate(()=>setDir('auto'));await p.waitForTimeout(300);console.log('자동',await st(),await f.evaluate(()=>loadSaveData().player.money).catch(e=>'save'));
console.log(er.length?er:'오류 없음');await b.close()})()
