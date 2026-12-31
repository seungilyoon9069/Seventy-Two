const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message+(e.stack||'').slice(0,400)));await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{const R=[];startNewGame();mode='play';closePanel();player.money=5e9;bvSeed();const S=rvS();for(let k=0;k<60;k++)bvLife(k%6);
const Q=['안녕','뭐해?','지금 어디야','돈 얼마나 있어','주식 추천해줘','건물 있어?','경매 언제 가?','장천 어때?','한강철 어떻게 생각해','친구하자','유물 있어?','무슨 차 타?','ㅋㅋㅋ','밥 먹었어?','네가 불 질렀지','돈 좀 빌려줘','1억 보낼게','응','오늘 날씨 어때','나 오늘 학교에서 넘어졌어','우주에는 끝이 있을까?','사랑해','만나자','누가 제일 부자야','악마 알아?','몇 살이야','고마워','잘 있어'];
for(const i of [0,1,2,3,4,5]){R.push('== '+whoN(i));Q.forEach(q=>R.push('  '+q+' → '+phReply(i,q)))}
R.push('== 원한');S.g=[4,4,4,4,4,4];S.f=[0,0,0,0,0,0];for(const i of[0,1,2,3,4,5])R.push(['안녕','미안해','깎아줘','좋아','붙자'].map(q=>q+' → '+phReply(i,q)).join(' / ')+' g='+S.g[i]);
R.push('== 거래');S.g=[0,0,0,0,0,0];player.money=9e10;for(const i of[0,1,2,3,4,5]){const z=bvBiz(i)[0];if(!z)continue;const n=bvNm(z.n);let t='';for(let k=0;k<4;k++){t=phReply(i,n+' 팔아');if(phP[i])break}R.push(n+' 팔아 → '+t+' / 비싸 → '+phReply(i,'비싸 깎아줘')+' / 살게 → '+phReply(i,'살게')+' '+!!biz.own[z.id]);R.push('  되팔기: '+phReply(i,n+' 살래?')+' / '+phReply(i,'팔게')+' '+!biz.own[z.id])}
S.ph.forEach(q=>q.o=1);for(let k=0;k<14;k++)phPing(k%6);S.ph.forEach((q,i)=>R.push(whoN(i)+' 먼저: '+q.m.map(m=>m[1]).join(' | ')));
const c=[0,0,0,0,0,0];for(let k=0;k<3000;k++){const i=k%6;S.ph[i].o=0;S.ph[i].q=0;S.f[i]=0;bvAskNo(i);c[i]+=S.ph[i].o}R.push('번호 줄 확률 '+c.map(v=>Math.round(v/5)+'%'));
player.level=15;const w=[0,0,0];for(const j of[0,1,2])for(let k=0;k<600;k++){const e=rvE(3+j);e._hs=null;e._playerHitT=undefined;if(rvWill(e))w[j]++}R.push('먼저 덤빌 확률 '+w.map(v=>Math.round(v/6)+'%'));
return R.join('\n')}).catch(e=>e.message+e.stack));console.log(er.slice(0,3));await b.close()})()
