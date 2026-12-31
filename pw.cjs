/* 교도소 할 일: 걸어서 닿는지, 다 되는지, 전과 배수 */
const{chromium}=require('playwright');const G=process.argv[2];(async()=>{const b=await chromium.launch(),er=[];const p=await b.newPage({viewport:{width:800,height:380}});p.on('pageerror',e=>er.push(e.message));await p.goto('http://localhost:8123/'+G+'/');await p.waitForFunction(()=>typeof startNewGame==='function');
console.log(G,await p.evaluate(()=>{startNewGame();mode='play';closePanel();toast=(t)=>{window.LT=t.replace(/<[^>]+>/g,'')};const RR=render;render=()=>{};loop.x=1;const o=[];
crimeLog={"시민 살해":1};
for(const r of[0,1,2,3])for(const st of[4,7]){closePanel();player.jailed=false;player.prison=false;extraSentence=0;crimeLog={"시민 살해":1};wanted=st;crimePoints=40;story.rec=r;arrestPlayer();o.push('전과'+r+' 별'+st+' '+koT(trial.base)+' '+trial.last);}
story.rec=0;openTrial();document.getElementById('trPlea').click();closePanel();o.push('들어간 뒤 전과 '+recN()+' 형 '+koT(sentenceT));
const S=()=>{update(1/60)};
prisonFree=true;prisonPhaseT=80;prisonDoor();prisonCellDoor().open=true;
for(const k in PW_AT){prisonPhaseT=80;prisonFree=true;S();const D=PW_AT[k];player.x=prX(466);player.y=prY(207);const P=clickPath(prX(D.x),prY(D.y))||[];const e=P[P.length-1]||{x:0,y:0};const d=Math.round(Math.hypot(e.x-prX(D.x),e.y-prY(D.y)));player.x=e.x;player.y=e.y;const ln=P.reduce((a,q,i)=>a+(i?Math.hypot(q.x-P[i-1].x,q.y-P[i-1].y):0),0);S();const x0=player.x,a=prisonInteract();if(!a){o.push(k+' 안 뜸 거리'+d);continue}
 const s0=sentenceT,m0=player.money,x1=player.exp;if(k==='heal')player.hp=10;if(k==='meet'){LT='';a.fn();const no=LT;const K=lwKey('lawyer06');mnP(K).o=1;a.fn();o.push(k+' 거리'+d+' ['+no.slice(0,20)+'] '+LT.slice(0,60));continue}
 a.fn();if(PW){let n=0;while(PW&&n++<4000){S();closePanel();const z=PW&&PW.z;if(PW&&!PW.by&&PW.t>.3){const u=pwPos();if(u>z.a+.02&&u<z.a+z.w-.02)prisonInteract().fn();}}o.push(k+' 길'+Math.round(ln/138)+'초 거리'+d+' 걸린 '+(n/60).toFixed(1)+'초 형 '+(sentenceT-s0).toFixed(0)+' 돈 '+(player.money-m0)+' | '+a.label+' | '+LT);}else o.push(k+' 거리'+d+' 체력 '+(player.hp===player.maxhp)+' '+a.label);}
prisonFree=true;prisonPhaseT=.01;const hp=player.x;S();o.push('일한 직후 점호: 끌려감 '+inCell());
for(let i=0;i<60;i++)pwCut(25,1);o.push('일로 줄인 최대 '+prisonKit.wk+' / 형 '+sentenceTotal);
story.rec=2;const s=JSON.parse(JSON.stringify(storySave()));storyLoad&&0;o.push('저장 전과 '+s.rec);
player.jailed=false;leavePrison();story.rt=1439.9;wanted=0;recTick(1);o.push('조용히 지내면 전과 '+recN());
render=RR;return '\n'+o.join('\n')}));
if(G==='demon'){await p.evaluate(()=>{player.jailed=true;sentenceT=sentenceTotal=300;enterPrison();prisonFree=true;prisonPhaseT=80;pwCd={};player.x=prX(318);player.y=prY(578);cam.x=player.x;cam.y=player.y;loop.x=0;closePanel()});await p.waitForTimeout(900);await p.evaluate(()=>{const a=prisonInteract();a&&a.fn()});await p.waitForTimeout(500);await p.screenshot({path:'shots/pw1.png'});await p.evaluate(()=>{PW.z.a=0;PW.z.w=1;pwTap()});await p.waitForTimeout(420);await p.screenshot({path:'shots/pw2.png'});
await p.evaluate(()=>{PW=null;player.x=prX(PW_AT.cook.x);player.y=prY(PW_AT.cook.y);cam.x=player.x;cam.y=player.y});await p.waitForTimeout(500);await p.evaluate(()=>prisonInteract().fn());await p.waitForTimeout(400);await p.screenshot({path:'shots/pw3.png'});}
console.log(er.join()||'오류 없음');await b.close()})()
