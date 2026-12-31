const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message+(e.stack||'').slice(0,400)));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{const R=[];startNewGame();mode='play';closePanel();player.money=5e8;player.level=15;bvSeed();const S=rvS();
const clr=i=>{S.vs=null;vsC=[0,0,0,0,0,0];S.g[i]=0;S.f[i]=0;phBad[i]=0;S.ph[i].bl=0;phU[i]=0};
for(let i=0;i<6;i++){clr(i);R.push('== '+whoN(i));R.push('  욕 연속: '+['바보야','씨발','개새끼야','죽여버린다','니애미'].map(q=>q+' → '+phReply(i,q)+(S.vs?'['+S.vs.k+' '+Math.round(S.vs.t)+'초]':'')).join(' / '));
S.vs=S.vs||{i,k:'me',t:60,a:0};R.push('  사과: '+phReply(i,'미안해')+' '+!!S.vs+' / '+phReply(i,'진짜 미안')+' / '+phReply(i,'그래 좋아')+' '+!!S.vs);clr(i);
S.f[i]=5;R.push('  친할 때: '+phReply(i,'야 바보야'));clr(i);R.push('  남 욕: '+phReply(i,i===1?'한강철 개새끼':'장천 개새끼'));
R.push('  헛소리: '+['ㅁㄴㅇㄹ','오징어가 하늘을 걷는다','파란 숟가락 셋','달걀이 노래해','구름 신발','안녕','구름 신발'].map(q=>q+' → '+phReply(i,q)).join(' / '))}
const c=[];for(let i=0;i<6;i++){let n=[0,0,0],K={};for(let k=0;k<400;k++)for(const[j,q]of[[0,'바보'],[1,'씨발'],[2,'니애미']]){clr(i);phReply(i,q);if(S.vs){n[j]++;K[S.vs.k]=(K[S.vs.k]||0)+1}}c.push(whoN(i)+' 한마디에 움직일 확률 가벼운 '+Math.round(n[0]/4)+'% 심한 '+Math.round(n[1]/4)+'% 가족 '+Math.round(n[2]/4)+'% '+JSON.stringify(K));clr(i)}R.push(c.join('\n'));
R.push('욕 아님: '+['불이 꺼져 있어','새끼손가락 다쳤어','돼지국밥 먹자','죽여주네','다시 발표해','시발점','1등신나','미친 듯이 바빠','ㅋㅋㅋㅋ','ㅇㅇㅇ','사과 먹었어','hello','ㅎㅇ','배고파 죽겠다','사기꾼 아니지'].map(q=>q+':'+phRude(phNorm(q))+' '+phReply(3,q)).join(' | '));
return R.join('\n')}).catch(e=>e.message+e.stack));console.log(er.slice(0,3));await b.close()})()
