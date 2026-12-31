const{chromium,devices}=require('playwright');(async()=>{const g=process.argv[2],ph=process.argv[3]==='p',b=await chromium.launch(),c=await b.newContext(ph?{...devices['iPhone 13 landscape'],serviceWorkers:'block'}:{viewport:{width:1100,height:760},serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>console.log('오류',e.message));
await p.goto('http://127.0.0.1:8123/'+g+'/');await p.waitForFunction(()=>typeof startNewGame==='function');
const r=await p.evaluate(async()=>{startNewGame();mode='play';closePanel();const o={},K="daedong mongyu miin danwon inwang uigwe sagi chilji cannon bomb rain sundial smile seal watch".split(" ");
o.total=Object.keys(RELICS).length;o.img=(await Promise.all(K.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>r(1);i.onerror=()=>r(0);i.src=rlSrc(k)})))).reduce((a,b)=>a+b);
const only=(...k)=>{story.rl={};k.forEach(q=>story.rl[q]=1);};const T=(k,f)=>{only();const a=f();only(k);const b=f();o[k]=(b/a).toFixed(3);};
T('daedong',()=>rlUp('map'));T('mongyu',()=>rlUp('regen'));
T('miin',()=>{rvS().f[0]=0;rvLike(0,1);const v=rvS().f[0];rvS().f[0]=0;return v});
hgOf().o[0]='my';T('uigwe',()=>tfTaxOf(0));
const M=crewAll()[0];T('sagi',()=>{const m={k:Object.keys(TM)[0],l:1,x:0};crewExp(m,1);return m.x||m.l});
T('seal',()=>{const m={k:Object.keys(TM).find(k=>TM[k].on),l:5,x:0,z:0};const e=crewMake(m,0,0);return e.maxhp});
const w=weather;try{weather='rain'}catch(e){}T('inwang',()=>1+rlB('spd')/100);weather='clear';only('inwang');o.inwangClear=rlB('spd');weather=w;
only('chilji');let n=0;for(let i=0;i<20000;i++)if(rlHit({maxhp:10})>1.2)n++;o.crit=(n/200).toFixed(1)+'%';
only('sundial');o.day=[isNight(),rlHit({maxhp:10})];
const z=bizList()[3];T('rain',()=>{ownedHomes.add('home8');return rlBurn({home:'home8',name:'x'})});only('rain');o.rainOther=rlBurn({name:'zz',x:1,y:1,w:9,h:9});
T('smile',()=>rlCut('fine'));T('watch',()=>rlCut('heal'));T('cannon',()=>rlUp('shell'));T('bomb',()=>rlUp('boom'));T('danwon',()=>rlUp('biz'));
only('daedong','mongyu','miin','danwon','inwang','uigwe');o.f6=rlFull(1);story.rl.sagi=1;o.f7=rlFull(1);
saveGame(true);const L=rlLoad(JSON.parse(JSON.stringify(story.rl)));o.save=Object.keys(L).length;story.rl.seal=story.rl.watch=story.rl.bomb=1;openRelics();return o;});
console.log(g,JSON.stringify(r));await p.waitForTimeout(900);await p.screenshot({path:`shots/nr-${g}${ph?'p':''}.png`});await b.close()})().catch(e=>console.log('실패',e.message.slice(0,400)))
