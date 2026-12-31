const{chromium}=require('playwright');const[G,ph]=process.argv.slice(2);(async()=>{const b=await chromium.launch(),c=await b.newContext({...(ph?{viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1200,height:800}}),serviceWorkers:'block'}),p=await c.newPage(),E=[];p.on('pageerror',e=>E.push(e.message.slice(0,200)));await p.goto('http://127.0.0.1:8123/'+G+'/');await p.waitForFunction(()=>typeof startNewGame==='function');
await p.evaluate(()=>{startNewGame();mode='play';closePanel();player.level=40;player.money=1e10;});await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));closePanel();
 // 신청 6명 모두 여러 번
 const R=Math.random;o.신청=[];for(let i=0;i<6;i++){if(!rvUp(i)){o.신청.push('쉼');continue;}rvS().al[i]=0;alQ[i]=0;openTurf();const b=document.querySelector('[data-al="'+i+'"]');Math.random=()=>.001;b.click();Math.random=R;o.신청.push(alOn(i)?'수락':'거절');closePanel();}
 rvS().al=[0,0,0,0,0,0];alQ=[0,0,0,0,0,0];Math.random=()=>.999;alTalk(2);Math.random=R;o.거절됨=!alOn(2);closePanel();
 // 서로 공격
 const e=turfMan('hg',0,player.x+40,player.y);e._tw='hg';enemies.push(e);const h0=e.hp;rvS().al[0]=900;damageEntity(e,50,0,e.kind);o.동맹때림=h0-e.hp;const p0=player.hp;player.dashT=0;hurtPlayer(50,0,e);o.동맹에게맞음=p0-player.hp;o.자동조준제외=nearestEnemy(560)!==e;
 rvS().al[0]=0;damageEntity(e,50,0,e.kind);o.동맹아님때림=h0-e.hp>0;hurtPlayer(50,0,e);o.동맹아님맞음=p0-player.hp>0;e.dead=true;e.gone=true;
 const rv=enemies.find(x=>x.rival&&!x.dead);if(rv){const i=rvIx(rv);rvS().al[i]=900;const q=rv.hp;damageEntity(rv,50,0,rv.kind);o.AI봇동맹=q-rv.hp;rvS().al[i]=0;damageEntity(rv,50,0,rv.kind);o.AI봇적=q-rv.hp>0;}
 // 끊기
 rvS().al[1]=900;openTurf();let b=document.querySelector('[data-al="1"]');b.click();const mid=alOn(1);b.click();o.끊기=[mid,alOn(1)];closePanel();
 // 유물 버리기
 story.rl={sword:1,jar:1};openRelics();b=document.querySelector('[data-rx="sword"]');o.항아리버리기단추=!!document.querySelector('[data-rx="jar"]');b.click();b.click();o.버린뒤=Object.keys(story.rl);o.경매에나옴=[aucLeft().includes('sword'),drumFree()];story.rl.gold=0;{const k=Object.keys(RELICS).find(k=>RELICS[k].w==='r');story.rl={[k]:1};const m=player.money;openRelics();const q=document.querySelector('[data-rs]');o.팔기글=q.textContent;q.click();q.click();const L=storySave();storyLoad(JSON.parse(JSON.stringify(L)));o.판뒤=[player.money-m,rlHas(k),aucLeft().includes(k),raOn('sword')];rlGet(k);o.다시사면=[rlHas(k),raOn(k)];closePanel();}closePanel();
 rvS().al[3]=900;openTurf();document.querySelector('[data-al="0"]').scrollIntoView({block:'center'});await w(300);return o;});
await p.screenshot({path:'shots/al-'+G+'.png'});console.log(G,JSON.stringify(r),E);await b.close()})().catch(e=>{console.log('실패',e.message.slice(0,400));process.exit(1)})
