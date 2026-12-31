const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1000,height:640},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1300);console.log(await p.evaluate(async()=>{startNewGame();mode='play';closePanel();stealthT=1e9;outlawAt=brawlT=1e9;const o=[],T=[],t0=toast;toast=(m,a)=>{T.push(m.replace(/<[^>]+>/g,' '));t0(m,a)};const z=ms=>new Promise(r=>setTimeout(r,ms));
 for(const k of [1,2,3]){enemies=enemies.filter(e=>e.sub!=='killer');const e=makeKiller(k,player.x+70,player.y);enemies.push(e);e._tgt=citizens[0];e._kst=5;const a=killerFull(e);e._dash=5;await z(150);const h=e.hp;damageEntity(e,100,0,'city',true,player);const hit=h-e.hp;outKiller(e);const c=police.find(q=>!q.soldier&&!q.npcId&&!q.dead);c.x=e.x+40;c.y=e.y;const bust=lawBust(e,c);const why=e._cuf&&e._cuf.why;lawIn(e);const q=jailed[jailed.length-1];o.push([k,'이름표:'+a,'맞은 피해:'+(hit|0),'체포:'+bust,'갇힌 이름:'+q.name,q.why,Math.round(q.until-timeNow)].join(' '));}
 // 발견 확률과 막혀야 할 때
 story.hc=0;let n=0;for(let i=0;i<400;i++){hkR={};hkFind('sit');if(hkR.f)n++;}o.push('뉴스 전 발견 '+n);story.hc=2;n=0;const S={};for(let i=0;i<2000;i++){hkR={};hkFind('vend');if(hkR.f){n++;S[hkR.f.k]=(S[hkR.f.k]||0)+1}}o.push('발견 확률 '+(n/20)+'% '+JSON.stringify(S));
 hkR={nt:0};story.hc=4;hkTick(.1);o.push('찾기 전 멈춤 '+story.hc);
 hkR={};story.hk={s:2,c:0,k:'ear',p:[],on:1};story.hc=4;hkR.nt=0;hkTick(.1);o.push('4→'+story.hc+' '+T.slice(-1));hkR.nt=0;hkTick(.1);o.push('마지막 '+story.hc+' '+story.hk+' '+T.slice(-1));
 for(let i=1;i<=6;i++)o.push(hkNews(i));
 const rl=[];[undefined,null,5,{},{s:99,p:[[NaN,1]]},{s:3,p:'x',k:'zz'}].forEach(d=>rl.push(JSON.stringify(hkLoad(d))));o.push(rl.join(' '));
 o.push('공지 '+/히든|주인 없는|마네킹|살인마/.test(JSON.stringify(NOTICE)));return o.join('\n');}));console.log(er);await b.close();})()
