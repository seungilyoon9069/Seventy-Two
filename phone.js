/* ===== 휴대전화와 AI봇의 마음 =====
   story.rv.f [나와의 친분 -5~10] · ph [{o 번호를 받았는지, q 거절한 때, u 안 읽은 수, l 돈을 준 날, bl 나를 무시하는 때까지, m [[0 나 / 1 상대, 말, 시각]]}] · g 는 원한.
   글을 읽고 무슨 이야기인지 고른 뒤 지금 형편(재산 · 하는 일 · 원한 · 친분 · 날씨)에 맞춰 답한다 */
const phNew=()=>[0,1,2,3,4,5].map(()=>({o:0,q:0,u:0,l:"",bl:0,m:[]}));
function phLoad(d){const L=phNew();if(Array.isArray(d))L.forEach((p,i)=>{const q=d[i];if(!q||typeof q!=="object")return;p.o=q.o?1:0;p.q=+q.q||0;p.u=clamp(q.u|0,0,99);p.l=String(q.l||"").slice(0,10);p.bl=+q.bl||0;p.m=Array.isArray(q.m)?q.m.filter(a=>Array.isArray(a)&&typeof a[1]==="string").slice(-40).map(a=>[a[0]?1:0,a[1].slice(0,300),+a[2]||0]):[];});return L;}
const rvLike=(i,v)=>{const S=rvS();if(i>=0&&i<6)S.f[i]=clamp(S.f[i]+v,-5,10);};
let phP=[],phLast=[],phT=240,phLive=null,phBad=[0,0,0,0,0,0],bvTm=3;
/* 먼저 덤빌지는 그때그때 스스로 정한다: 성격 · 원한 · 친분 · 힘 차이 */
function rvWill(e){const i=rvIx(e),S=rvS();if(e._jrA)return false;if(alOn(i)){if(timeNow-(e._playerHitT===undefined?-999:e._playerHitT)<4&&!jr)alEnd(i,"alEnd");else return false;}if(timeNow-(e._playerHitT===undefined?-999:e._playerHitT)<90)return true;if(e._hs&&timeNow<e._hs.t&&timeNow>e._hs.t-400)return e._hs.v;
 let p=({전투:.42,영역:.22,탐욕:.1}[e.person]||.15)+S.g[i]*.12-S.f[i]*.09;if(e.rivalLv<player.level-4)p*=.35;if(S.f[i]>=4)p=0;const v=player.level>=5&&Math.random()<p;e._hs={v,t:timeNow+rand(100,240)};
 if(!v&&dist(e,player)<330&&!(e._hiT>timeNow)){e._hiT=timeNow+60;floater(e.x,e.y-106,pick(S.f[i]>=4?["왔어?","오랜만이다"]:S.g[i]>=2?["오늘은 봐준다","눈에 띄지 마라"]:["지나가라","볼일 있으면 말로 해","싸울 기분 아니야"]),"#e9d5ff");}return v;}
function bvTemper(){ /* 보스와 시장은 원한이 깊을 때만, 그것도 가끔 먼저 덤빈다 */
 if(player.level<5||player.dead||player.jailed||inInterior||inStation||stealthT>0||stBusy()||$("uiPanel").style.display==="flex")return;const S=rvS();
 for(const i of[0,1,2]){if(S.g[i]<3||S.f[i]>=2||alOn(i)||i===0&&story.e2==="gang")continue;const e=i===2?rvE(2):bvBody(i);if(!e||e._st||e._foe||e.aggro||isThrall(e)||e.charmedT>0||dist(e,player)>300||homeTruce(e)||Math.random()>.05+S.g[i]*.015)continue;if(i===2){e._playerHitT=timeNow;e.goal="fight";floater(e.x,e.y-110,"더는 못 참겠군","#ffd60a");}else(i?icRage:gangRage)(e,player);return;}}
const bvBody=i=>i<2?enemies.find(e=>e.npcId===AUC_WHO[i][0]&&!e.dead):rvE(i);
const bvCalm=e=>!e.dead&&!e.aggro&&!e._foe&&!isThrall(e)&&!(e.charmedT>0)&&!(e.stunT>0)&&!["fight","duel"].includes(e.goal)&&!(timeNow-(e._playerHitT===undefined?-999:e._playerHitT)<90);
function bvAct(){for(const i of[3,4,5]){const e=rvE(i);if(e&&bvCalm(e)&&dist(e,player)<84)return{label:"E 💬 "+showName(e)+"에게 말 걸기",x:e.x,y:e.y,by:e.y-140,fn:()=>bvTalk(i,e)};}return null;}
const bvIx=e=>e.mayor?2:["hg-boss","ic-boss"].indexOf(e.npcId);
const phNo=i=>"010-****-"+String(1000+bizHash("ph"+i+AUC_WHO[i][0])%9000);
/* ===== 말 =====
   여섯 사람의 말투: 한강철 · 장천 · 한태석 · 강유나 · 박건우 · 최하린. |로 나눈 것 가운데 하나를 쓴다 */
const BT={
hi:["그래, 무슨 일인가.|잘 지냈나.|한강 바람이 차군. 말해 보게.","왜, 돈 빌리러 왔니.|말해라, 듣고 있다.|또 너니.","오, 자네군. 용건이 있나?|시민의 이야기는 언제나 듣네.|바쁘지만 잠깐은 괜찮네.","응, 돈 되는 얘기야?|왜? 짧게 해.|안녕. 오늘은 바빠.","어, 왜.|명동 일이면 나한테 말해.|그래, 뭔데.","어, 안녕!|왔네. 심심했는데.|왜? 붙자고?"],
hiF:["자네 왔나. 밥은 먹었나.|반갑네. 별일 없지?","오, 왔니. 앉아라.|너 전화는 받는다.","자네라면 언제든 환영하네.|마침 자네 생각을 하던 참이네.","어, 너구나. 잘 지냈어?|네 연락은 받아야지.","왔냐. 밥 먹었어?|오, 너냐. 잘 왔다.","왔다! 뭐 하고 놀까.|네가 제일 반갑다."],
hiM:["…자네와 할 말은 없네.|그날 일, 잊지 않았네.","간도 크다. 나한테 말을 거니.|네 빚은 아직 남았다.","자네가 무슨 낯으로 연락하나.|용건만 말하게.","너 때문에 손해 본 거 다 적어 놨어.|뭐야, 사과하려고?","네가 감히 나한테 말을 걸어?|할 말 있으면 빨리 해.","너 저번에 재밌었어. 다시 붙어.|뭐, 이번엔 안 져."],
how:["나야 늘 같지. 요즘은 {do}이네.|그럭저럭이네. {do}이라 한가하진 않아.","살 만하다. 지금 {do}이다.|바쁘다. {do}이라서.","시장 일이 다 그렇지. 요즘은 {do}이네.|도시가 조용하면 나도 편하네. {do}일세.","돈이 잘 돌면 기분도 좋지. 지금 {do}이야.|괜찮아. {do}이라 바쁘긴 해.","바빠. 지금 {do}이야.|구역 챙기느라 정신없다. {do}이거든.","심심해 죽겠어. {do}인데 재미없어.|좋아! {do}이야."],
do_:["지금 {do}이네.{n}","{do}이다. 왜, 도와줄 거니.{n}","{do}이네. 시민은 몰라도 되는 일이지만.{n}","{do}. 시간은 돈이야.{n}","{do}이야. 방해하지 마.{n}","{do}! 너는 뭐 해?{n}"],
where:["{at}에 있네. 할 말이 있으면 오게.","{at}이다. 올 거면 혼자 와라.","{at}에 있네. 늘 그 자리지.","지금 {at} 근처. 왜, 오게?","{at}. 내 동네니까 조심해서 와.","{at}! 붙으러 올 거야?"],
name:["한강철이네. 한강파를 맡고 있지.","장천이다. 다른 사람이랑 헷갈리지 마라.","한태석일세. 서울시장이지.","강유나. 청담에서는 다 알아.","박건우. 명동은 내가 본다.","최하린! 동대문이야."],
me:["자네는 {me} 아닌가. 이름은 기억하는 편이네.","{me}. 이름은 외워 뒀다.","{me}, 맞지? 서류에서 본 것 같네.","{me}. 돈 될 사람 이름은 안 까먹어.","{me}잖아. 내 구역 드나드는 놈은 다 알아.","{me}! 싸움 잘하는 애 이름은 다 외워."],
rich:["남의 지갑은 왜 묻나. {w}쯤 되네.|먹고살 만하네. 식구들이 많아서 나가는 돈도 많지.","{w}. 뺏어 갈 생각이면 관둬라.|바다에서 버는 돈은 세지 않는다.","공직자 재산은 공개돼 있네. {w} 정도지.|시장 월급이야 뻔하지 않나.","{w}. 아직 모자라.|통장 볼 때가 제일 좋아. {w}쯤.","{w} 정도. 명동이 돈이 되거든.|왜, 빌려 달라고?","몰라, {w}쯤? 돈은 싸우다 보면 들어와.|{w}. 근데 돈보다 싸움이지."],
stk:["나는 {s}{를} 가지고 있네. 오래 들고 가는 편이지. 자네 돈이니 자네가 정하게.","{s} 봐라. 나는 샀다. 잃어도 나 찾아오지 마라.","{s}{가} 괜찮아 보이더군. 내가 말했다고는 하지 말게.","{s}. 난 이미 들어가 있어. 늦게 타면 손해야.","나는 {s} 샀어. 떨어지면 더 살 거야.","{s} 샀는데 잘 모르겠어. 그냥 이름이 멋있잖아."],
stk0:["지금은 주식을 다 정리했네. 이럴 땐 쉬는 것도 방법이지.","지금은 안 들고 있다. 현금이 제일이다.","요즘은 지켜보는 중이네.","지금은 현금 들고 기다리는 중. 떨어지면 들어갈 거야.","다 팔았어. 건물이 낫더라.","지금 없어. 그래프 보면 졸려."],
bld:["{b}{를} 가지고 있네. 욕심나는 곳이라도 있나?","{b}, 다 내 거다. 살 돈은 있니.","{b}{를} 갖고 있네만, 싸게 넘길 생각은 없네.","{b}. 값만 맞으면 팔아. 어디?","{b}. 내 구역에서 장사하려면 나를 거쳐야지. 사고 싶은 데 있어?","{b}{가} 내 거야. 관리하기 귀찮아. 살래?"],
bld0:["지금은 가진 건물이 없네.","건물은 다 팔았다.","개인 건물은 정리했네.","지금은 없어. 싸게 나온 거 찾는 중이야.","지금은 없어. 곧 살 거야.","없어. 건물은 귀찮아."],
ask:["{x} 말인가. {v}이면 넘기겠네.","{x}? {v} 가져와라.","{x}{라} 했나. {v}은 받아야겠네.","{x}. {v}. 그 밑으로는 안 돼.","{x}? {v} 주면 넘길게.","{x} 살 거야? {v}만 줘."],
nosell:["그건 팔 생각이 없네.","안 판다.","지금은 넘길 뜻이 없네.","지금 팔면 손해야. 안 팔아.","안 팔아. 내 거야.","싫어. 그건 마음에 들어."],
hagY:["허, 좋네. {v}. 이게 마지막이네.","질기다. {v}. 더는 없다.","자네 흥정을 잘하는군. {v}으로 하지.","…{v}. 이번만이야.","알았어, {v}. 됐지?","그래, {v}! 귀찮으니까."],
hagN:["더는 못 깎네.","깎아 달라는 놈이 제일 싫다.","그 값이 맞는 값일세.","안 깎아. 싫으면 말고.","한 푼도 못 빼.","안 돼. 그 값이야."],
deal:["좋네. 서류는 보내 두지. 이제 자네 것이네.","돈 받았다. 이제 네 거다.","거래가 끝났군. 잘 쓰게.","입금 확인했어. 거래 끝.","받았어. 잘 관리해.","됐다! 이제 네 거야."],
poor:["돈이 모자라 보이는군. 채워서 다시 오게.","돈도 없이 말을 꺼냈니.","준비가 되면 다시 이야기하세.","잔고부터 채우고 와.","돈이 모자라잖아.","어, 돈 없네? 모아서 와."],
buyY:["{x} 말인가. {v}이면 내가 사겠네.","{x}? {v} 준다. 팔아라.","{x}{라}. {v}이면 어떤가.","{x}, {v}. 바로 보낼 수 있어.","{x}? {v}이면 살게.","{x}! {v} 줄게."],
buyN:["지금은 살 생각이 없네.","관심 없다.","지금은 여유가 없네.","그 값엔 안 사.","지금은 됐어.","필요 없어."],
rel:["{r}{를} 가지고 있네. 귀한 물건이지. {v}이면 생각해 보겠네.","{r}? {v} 내놔라. 그럼 준다.","{r} 말인가. {v}은 돼야 하네.","{r}. {v}. 깎지 마.","{r}{를} 갖고 싶어? {v}.","{r}! 예쁘지. {v} 주면 줄게."],
rel0:["유물은 지금 없네. 자네가 가졌다면 구경이나 시켜 주게.","없다. 있으면 네가 가져와라.","지금은 없네. 좋은 물건이 있으면 알려 주게.","지금은 없어. 있으면 나한테 팔아.","없어. 어디 있는지 알면 말해.","없어! 넌 있어?"],
auc:["경매는 토요일 밤이네. 갈지 말지는 그날 정하지.","토요일 밤에 보자. 나보다 많이 부를 자신 있니.","조용히 하게. 토요일 밤에 알게 될 걸세.","토요일. 돈 모으는 중이야. 내 거 뺏지 마.","토요일에 갈 거야. 마음에 드는 게 나오면.","토요일 밤! 부르는 맛이 있지."],
aucX:["무슨 경매 말인가.","처음 듣는다.","글쎄, 모르는 이야기네.","무슨 소리야?","몰라, 그런 거.","경매? 그게 뭔데?"],
turf:["지금 우리 구역은 {t}이네. 지키는 게 넓히는 것보다 어렵지.","구역은 {t}이다. 곧 더 늘어난다.","시에서 맡은 구역이 {t}이네. 원래 다 시의 것이지만.","나는 구역보다 건물이야. 땅싸움은 돈이 안 돼.","명동은 내 거야. 넘보지 마.","구역은 관심 없어. 센 놈이 있는 데가 내 구역이지."],
frY:["좋네. 자네와는 다투지 않겠네.","좋다. 네 등은 안 친다. 나도 치지 마라.","좋네, 당분간은 서로 돕는 걸로 하지.","좋아. 서로 돈 벌게 해 주는 사이로.","그래, 너는 내 동네 드나들어도 돼.","좋아! 대신 가끔 붙어 줘."],
frN:["아직 자네를 잘 모르네. 조금 더 두고 보지.","친구? 돈부터 보여 줘라.","정치에 친구는 없네. 서로 필요한 사이가 있을 뿐이지.","친구가 되면 나한테 뭐가 남는데?","아직은 아니야. 하는 거 봐서.","나 이기면 생각해 볼게."],
peace0:["마음에 담아 둔 것 없네.","화낸 적 없다. 화나면 너도 알게 된다.","무슨 말인가. 우리 사이에 문제는 없네.","사과할 일 없어. 있으면 청구했지.","됐어, 별일 아니야.","뭐가? 난 재밌었는데."],
peace:["말로 끝날 일은 아니네. {v}을 보내면 없던 일로 하지.","미안하면 돈으로 해라. {v}.","성의를 보이게. {v}이면 덮어 두겠네.","사과는 {v}어치만 받을게.","{v}. 그럼 잊어 줄게.","음… {v} 주면 봐줄게."],
peaceF:["됐네. 자네니까 넘어가지.","너니까 한 번 봐준다.","자네라면 덮어 두겠네.","이번 한 번만 넘어갈게.","됐어. 다음엔 조심해.","괜찮아! 다 풀렸어."],
peaceY:["받았네. 이 일은 끝났네.","받았다. 이제 빚 없다.","좋네. 서로 잊도록 하지.","확인했어. 장부에서 지웠어.","됐어. 없던 일로 하자.","오케이, 끝!"],
sorryN:["지금은 듣고 싶지 않네.","늦었다.","때가 아니네.","싫어. 아직 화났어.","꺼져.","싫어, 다시 붙어."],
giftQ:["{v}을 보내겠다고? 이유 없는 돈은 무겁네만.","{v}? 진짜 보내는 거니.","{v}이라. 후원금으로 처리하면 되겠나.","{v}? 진짜면 받을게.","{v}? 갑자기 왜? 준다면 받지.","{v}? 나 주는 거야?"],
giftY:["고맙네. 잊지 않겠네.","받았다. 기억해 둔다.","고맙네. 자네 이름을 적어 두지.","고마워. 너 마음에 든다.","고맙다. 명동 오면 밥 살게.","와, 고마워!"],
loanY:["{v} 보냈네. 갚을 생각 말고 밥이나 먹게.","{v} 보냈다. 이번만 이자 없다.","{v}을 보냈네. 조용히 쓰게.","{v} 보냈어. 이런 일 잘 없어.","{v} 보냈어. 아껴 써.","{v} 보냈어! 맛있는 거 먹어."],
loanN:["돈을 빌려주면 사람을 잃는 법이네.","내 돈 빌리면 이자가 세다. 관둬라.","은행에 가 보게.","나한테서 돈을 빌려? 재밌네. 싫어.","나도 쓸 데 많아.","나도 돈 없어. 거짓말이야. 싫어."],
loan2:["오늘은 이미 줬네.","하루에 한 번이다.","오늘은 그만하게.","오늘 줬잖아.","아까 줬잖아.","또? 내일 와."],
fightY:["피할 생각은 없네. {at}{로} 오게.","좋다. {at}{로} 와라. 도망가지 말고.","시장에게 싸움을 거는 건가. {at}에 있네.","내 시간 비싼데. {at}{로} 와.","좋아. {at}{로} 와. 거기서 끝내자.","진짜? {at}{로} 와! 기다릴게."],
fightNow:["","","","후회하지 마.","덤벼 봐.","좋아, 지금!"],
fightN:["주먹은 마지막에 쓰는 걸세. 오늘은 아니네.","오늘은 기분이 아니다.","품위를 지키게.","싸워서 돈이 나와? 됐어.","지금은 바빠. 나중에.","오늘은 쉴래. 다음에 꼭."],
meet:["{at}에 있네. 차나 한잔하세.","{at}{로} 와라. 혼자.","{at}{로} 오게. 잠깐은 볼 수 있네.","{at}. 늦으면 간다.","{at}에 있어. 와.","{at}{로} 와! 기다릴게."],
hit:["우리는 그런 식으로 일하지 않네. 다른 데를 알아보게.","증거 있니. 없으면 조용히 해라.","시장에게 할 소리가 아니군.","내가 왜? 돈 안 되는 일은 안 해.","몰라. 네가 원한 산 데가 한둘이야?","아니야! 난 직접 가지, 사람 안 시켜."],
hitY:["…자네가 먼저 선을 넘었네.","그래, 내가 시켰다. 어쩔 거니.","세상일은 돌고 도는 법이지.","손해 본 만큼 가져온 것뿐이야.","그러게 왜 내 구역을 건드려.","맞아. 화났었거든."],
ins:["입이 거칠군. 나이 먹으면 후회하네.|그쯤 하게.","혀 조심해라. 바다는 깊다.|한 번만 더 해라.","말을 가려 하게.|기록해 두겠네.","욕도 돈 내고 해.|수준하고는.","너 방금 뭐라고 했냐.|명동 오지 마라.","뭐? 나와!|한 번만 더 해 봐."],
block:["더 들을 것 없네.","끊는다.","대화는 여기까지네.","차단할게.","연락하지 마.","너랑 말 안 해."],
love:["허, 늙은이한테 무슨 소리인가.","미쳤니.","나는 가정이 있는 사람이네.","나 비싸.","갑자기 뭐냐.","엥? 갑자기?"],
nice:["빈말이라도 고맙군.","아부하지 마라. 나쁘진 않다.","시민의 응원이 힘이 되네.","알아. 그래도 고마워.","뭐, 내가 좀 하지.","헤헤, 그치?"],
ty:["별말을.","됐다.","당연한 일이네.","말로만?","됐어.","응!"],
bye:["들어가게.","끊는다.","살펴 가게.","응. 끊을게.","그래, 가라.","잘 가! 또 연락해."],
wx:["{wx} 강가는 더하지.","{wx} 항구 쪽은 늘 이렇다.","{wx} 시설 점검을 시켜야겠군.","{wx} 이런 날은 손님이 줄어.","{wx} 거리에 사람이 없어.","{wx} 싸우기 딱 좋아."],
eat:["국밥 한 그릇이면 족하네. 자네는 먹었나?","회 먹었다. 인천 게 제일이다.","도시락으로 때웠네.","청담에 괜찮은 데 있어. 네가 사.","명동 칼국수. 줄 서도 먹을 만해.","떡볶이! 동대문 게 맛있어."],
job:["식구들을 먹이는 일이지. 구역을 지키고 가게를 돌보네.","돈 빌려주고 받는다. 그게 다다.","이 도시를 굴리는 일이네.","돈 버는 거. 건물이랑 주식.","명동 관리. 여긴 내가 없으면 엉망이야.","싸우는 거. 그게 일이야."],
age:["마흔아홉이네. 비 오면 무릎이 먼저 알지.","마흔하나다.","쉰둘일세.","스물아홉. 그런 건 왜 물어.","서른넷.","스물일곱!"],
car:["{c}{를} 타네. 조용해서 좋아.","{c}. 빌려 달라는 소리는 하지 마라.","{c}{를} 타고 다니네.","{c}. 예쁘지?","{c}. 명동에서 제일 눈에 띄지.","{c}! 엄청 빨라."],
car0:["차는 식구들이 몰아 주네.","차는 많다. 내 이름으로 된 게 없을 뿐이다.","관용차를 쓰네.","지금 고르는 중이야.","요즘은 걸어 다녀. 구역이 좁아서.","차 없어. 뛰면 돼."],
dem:["그런 이야기는 전화로 하는 게 아니네.","악마? 사람이 더 무섭다.","시민들이 들으면 곤란한 이야기군.","더 강한 악마가 필요해. 소문 들으면 알려 줘.","강한 놈 소문 있으면 나한테 먼저 말해.","내 악마는 늘 배고파해."],
sleep:["나이가 들면 잠이 줄지. 자네는 쉬게.","밤에 일하는 사람이 자면 되겠니.","시장은 늦게 자네.","아직 할 일 있어. 먼저 자.","밤이 진짜 장사지.","안 졸려! 너는?"],
lol:["허허.","웃기니.","즐거워 보이는군.","뭐가 웃겨.","웃지 마, 정든다.","ㅋㅋㅋ"],
why:["이유야 살다 보면 생기는 법이지.","이유 없다.","깊은 뜻이 있네.","돈 되니까.","그냥 그런 거야.","그냥!"],
yes:["좋네.","그래.","알겠네.","응.","그래.","응!"],
no:["알겠네.","그럼 말아라.","그럼 다음에 하지.","그래, 그럼.","싫으면 말고.","아쉽네."],
friend:["{o}? 가까이 지내는 편이네.","{o}? 지금은 손잡았다. 지금은.","{o}{과}는 협력하는 사이일세.","{o}? 지금은 같은 편.","{o}? 나쁘지 않아.","{o}? 괜찮은 애야."],
other:["{o}? 만만한 사람은 아니지. 조심하게.","{o}? 곧 내 밑으로 들어온다.","{o}? 좋게 말해 줄 게 별로 없군.","{o}? 돈 쓰는 법을 몰라.","{o}? 내 구역만 안 건드리면 상관없어.","{o}? 붙어 보고 싶어."],
top:["요즘 제일 큰 건 {o}이지.","{o}{가} 제일 크다. 그래서 먼저 칠 거다.","{o}{가} 신경 쓰이는군.","돈은 {o}{가} 제일 많아. 곧 바뀌어.","{o}. 근데 명동은 못 들어와.","{o}! 그래서 붙고 싶어."],
unk:["무슨 뜻인지 조금 더 말해 보게.|흠, 그런가.|그 이야기는 다음에 하세.|나는 그쪽은 잘 모르네.","똑바로 말해라. 못 알아듣겠다.|그래서 뭐.|그런 건 모른다.|돈 얘기 아니면 짧게 해라.","좀 더 정확히 말해 주게.|그건 검토해 보겠네.|그런 일은 아래 사람에게 묻게.|흥미롭군. 계속해 보게.","무슨 말이야?|그래서 돈이 돼?|그건 몰라. 관심 없어.|음, 그래.","뭔 소리야.|그래서?|그건 모르겠고.|명동 얘기 아니면 나는 몰라.","응? 다시 말해 봐.|몰라, 그런 거.|그런가?|어려운 얘기네."],
unkQ:["글쎄, 그건 나도 모르겠군.|자네 생각은 어떤가?","내가 그걸 어떻게 아니.|네가 알아봐라.","답하기 곤란한 질문이군.|확인해 봐야겠네.","몰라. 정보도 돈이야.|그건 네가 알아봐.","몰라.|그걸 왜 나한테 물어.","몰라! 너는 알아?|글쎄?"],
numY:["적어 두게. 급한 일이 있으면 연락하게.","번호 준다. 돈 얘기할 때만 걸어라.","자네라면 괜찮겠지. 아무에게나 주는 번호가 아니네.","좋아. 대신 쓸데없는 얘기는 하지 마.","그래, 저장해. 명동 일 있으면 연락하고.","좋아! 심심하면 연락해."],
numN:["아직 그럴 사이는 아닌 것 같네.|조금 더 지켜보고 정하겠네.","내 번호는 비싸다.|처음 보는 놈한테 안 준다.","공식 창구로 연락하게.|곤란하네. 다음에 다시 이야기하지.","싫어. 이득이 없잖아.|번호? 나중에.","내가 왜?|아직 너를 못 믿겠어.","싫은데? 다음에 물어봐.|음, 오늘은 싫어."],
numM:["자네에게 줄 번호는 없네.","네 번호는 이미 안다. 밤길 조심해라.","무슨 낯으로 묻나.","네가 끼친 손해부터 갚아.","꺼져.","이기고 나서 물어봐."],
numW:["방금 말하지 않았나. 다음에 묻게.","두 번 말하게 하지 마라.","조급하군. 다음에 하세.","아까 싫다고 했잖아.","또 물어? 다음에.","아까 물어봤잖아!"]};
const phFill=(t,o)=>t.replace(/\{(\w+|[가-힣]+)\}/g,(m,k)=>{if(o[k]!==undefined)return o[k];return m;}).replace(/([^\s])\{(를|을|가|은|라|과|로|랑)\}/g,(m,c,j)=>{const q=c.charCodeAt(0)-44032,b=q>=0&&q<11172&&q%28>0;return c+({를:b?"을":"를",을:b?"을":"를",은:b?"은":"는",가:b?"이":"가",라:b?"이라":"라",과:b?"과":"와",랑:b?"이랑":"랑",로:b&&q%28!==8?"으로":"로"})[j];});
const phPlace=i=>{const e=i>2?rvE(i):null;return e?mkZone(e.x,e.y):(whoAt(i)||{n:"서울"}).n;};
const RV_DOT={men:"사람을 모으는 중",train:"힘을 기르는 중",war:"다른 구역을 보는 중",pact:"손잡을 곳을 찾는 중",earn:"돈을 버는 중",save:"돈을 모으는 중",hold:"구역을 지키는 중"};
const phShort=v=>v>=1e8?Math.round(v/1e8).toLocaleString()+"억 원":wonKo(v);
function phSay(i,k,o){const S=rvS(),md=phMood(i),Q=md<0?BTC[k]:md>0?BTW[k]:null,L=String((Q||BT[k])[i]||"").split("|"),L2=L.length>1?L.filter(t=>t!==phLast[i]):L,t=pick(L2);phLast[i]=t;
 const own=bvStkBest(i),B=bvBiz(i),wx={rain:"비가 오는군.",snow:"눈이 오는군.",clear:"맑군.",cloud:"흐리군."}[weather]||"날이 이렇군.";
 return (md<0&&!Q&&TN_K.test(k)&&Math.random()<.7?TN_C[i]:"")+phFill(t,{do:RV_DOT[S.d[i]]||"쉬는 중",at:phPlace(i),w:phShort(bvWorth(i)),me:displayName(),n:S.n[i]&&Math.random()<.6?" "+S.n[i].replace(/다$/,i===0||i===2?"네":i===1?"다":"어")+".":"",s:own||"",b:B.slice(0,3).map(z=>bvNm(z.n)).join(", "),t:i<3?tfN(RVF[i])+"곳":"",c:S.c[i][0]||"",wx,...o})+(md>0&&!Q&&TN_K.test(k)&&Math.random()<.4?TN_W[i]:"");}
const bvStkBest=i=>{const q=rvS().s[i],k=Object.keys(q).filter(k=>bvCode(k)>=0).sort((a,b)=>q[b][0]*q[b][1]-q[a][0]*q[a][1])[0];return k?STOCK_DEFS[bvCode(k)].name:"";};
function phWon(t){let v=0,m;const q=t.replace(/[,\s]/g,""),r=/(\d+(?:\.\d+)?)(조|억|천만|백만|십만|만|천)?/g,U={조:1e12,억:1e8,천만:1e7,백만:1e6,십만:1e5,만:1e4,천:1e3};while(m=r.exec(q))v+=parseFloat(m[1])*(U[m[2]]||1);return Math.floor(v);}
const phNorm=t=>t.toLowerCase().replace(/[^가-힣a-z0-9ㄱ-ㅎㅏ-ㅣ]/g,"");
const phZ=(L,t)=>L.map(z=>[z,phNorm(bvNm(z.n||z.name))]).filter(a=>a[1].length>1&&t.includes(a[1])).sort((a,b)=>b[1].length-a[1].length).map(a=>a[0])[0];
const PH_ALIAS=[/한강철|한강파/,/장천|흑조파/,/한태석|시장님|서울시장/,/강유나|유나/,/박건우|건우/,/최하린|하린/];
/* 내 말을 읽고 답을 정한다. {t 답, a 할 일} */
function phReply(i,text){const u=phU[i],r=phRead(i,text);if(phU[i]===u&&u)phU[i]=0;return r;}
/* 못 알아듣는 말이 이어지면 처음엔 되묻고, 답답해하고, 화를 낸다 */
function phHuh(i,k){const n=++phU[i],lim=[5,3,4,3,3,4][i];phP[i]=null;if(n>=lim){phU[i]=Math.max(1,n-2);rvLike(i,-.15);return phSay(i,"nag2");}if(k==="gib")return phSay(i,"gib");return phSay(i,n>1?"nag":k);}
function phRead(i,text){
 const S=rvS(),raw=text.trim(),t=phNorm(raw),f=S.f[i],g=S.g[i],mad=g>=2.5&&f<4,fr=f>=4,P=phP[i]&&Date.now()<phP[i].x?phP[i]:null,say=(k,o,p)=>{phP[i]=p?{...p,x:Date.now()+9e5}:null;return phSay(i,k,o);},keep=(k,o)=>phSay(i,k,o),has=r=>r.test(t);
 const yes=/^(응|어|ㅇㅇ|ㅇㅋ|웅|그래|좋아|좋다|좋지|콜|ok|오케이|네|넵|예|살게|살래|산다|사겠|할게|팔게|판다|팔래|보낼게|보낸다|낼게|줄게|알겠|알았|받아)/.test(t)&&t.length<14,no=/^(아니|아냐|싫|안해|안사|안팔|안보|됐어|됐다|노|ㄴㄴ|필요없|그만|다음에|나중에)/.test(t);
 {const r=phRude(t);if(r)return phInsult(i,r,raw);}
 if(/^[ㄱ-ㅎㅏ-ㅣ]{3,}$/.test(t)&&!/^[ㅋㅎㅠㅜㅇㄴ]+$|^ㄱㅅ|^ㅂㅂ|^ㅈㅅ/.test(t)||/^[a-z]{5,}$/.test(t)&&!/hello|thank|sorry|please/.test(t)||/^(.)\1{4,}$/.test(t)&&!/^[ㅋㅎㅠㅜ]/.test(t))return phHuh(i,"gib");
 if(P){
  if(P.k==="go"&&yes){phP[i]=null;setTimeout(()=>phGo(i),400);return keep("yes");}
  if(/깎|비싸|싸게|할인|조금만|네고/.test(t)&&(P.k==="biz"||P.k==="home"||P.k==="relic"||P.k==="peace")){if(!P.h&&Math.random()<.35+f*.06){P.h=1;const lo=P.k==="biz"&&bizGet(P.id)?bizPrice(bizGet(P.id)):P.k==="home"?homePrice(PROPERTIES.find(h=>h.id===P.id)):0,nv=Math.max(lo,aucWon(P.v*rand(.88,.95)));if(nv>=P.v)return keep("hagN");P.v=nv;return keep("hagY",{v:wonKo(P.v)});}P.h=1;return keep("hagN");}
  if(yes&&P.k!=="go"){phP[i]=null;return phDeal(i,P);}
  if(no){phP[i]=null;return keep("no");}
 }
 /* 동맹 · 같이 공격 · 도움 */
 if(has(/동맹|손잡|한편하|편먹|같은편|우리편|연합|협력하/)){if(has(/깨자|끊|끝내|그만|취소|깰래|배신|해제/)){if(!alOn(i))return say("no");S.al[i]=0;if(jr&&jr.i===i)jrStop();rvLike(i,-1);return say("alBye");}if(!has(/공격|치자|뺏/))return alAsk(i,say);}
 if(has(/(공격|점령|습격|침공|정복)(하자|할래|하러|갈래|해줘|해줄|하고싶|가자|가줘|하면|하는|어때|좀|할까|$)|쳐들어가|치러가|치러갈|뺏자|뺏으러|뺏을래|빼앗자|빼앗으러|밀어버리자|같이싸우|같이싸울/)||/(^|[^고합])치자/.test(t))return raAsk(i,raw,t,say);
 if(has(/도와줘|도와주|도와줄|구해줘|살려줘|지켜줘|지원좀|지원해|지원와/)&&!has(/돈|빌려/))return heAsk(i,say);
 /* 사고팔기 */
 const mine=phZ(bizMine().filter(z=>!z.gold),t),his=phZ(bvBiz(i),t),hh=phZ(bvHomes(i),t);
 if(his||hh){const z=his||hh,x=bvNm(z.n||z.name);if(g>=4||!fr&&Math.random()<.12)return say("nosell");const v=his?bizAsk(z):homeAsk(z);return say("ask",{x,v:wonKo(v)},{k:his?"biz":"home",id:z.id,v});}
 if(mine&&!/사고싶|얼마에샀/.test(t)){const v=aucWon(bizPrice(mine)*(rand(.92,.97)+Math.max(0,f)*.003));if(S.w[i]<v*1.4||mad||bvBiz(i).length>=BV_MAX)return say("buyN");return say("buyY",{x:bvNm(mine.n),v:wonKo(v)},{k:"sell",id:mine.id,v});}
 const o=PH_ALIAS.findIndex((r,j)=>j!==i&&r.test(raw));
 if(PH_ALIAS[i].test(raw)&&/누구|어때|어떻|생각|맞|이지|이야|인가/.test(raw))return say("name");
 if(o>=0&&!/팔|경매/.test(t)){const al=i<3&&o<3&&rvAlly(RVF[i],RVF[o]);return say(al?"friend":"other",{o:/한강파|흑조파/.test(raw)&&o<2?["한강파","흑조파"][o]:whoN(o)});}
 if(has(/유물|국보|보물|골동/)){const k=Object.keys(rlGone()).find(k=>rlGone()[k].w===i);if(!k)return say("rel0");if(mad)return say("nosell");const v=aucWon(rlGone()[k].v*rand(1.5,2.1)*(fr?.88:1));return say("rel",{r:RELICS[k].n,v:wonKo(v)},{k:"relic",id:k,v});}
 if(has(/경매|암시장/))return say(vlDone()?"auc":"aucX");
 if(has(/빌려|꿔줘|꿔주|돈좀|돈줘|용돈|도와줘돈/)){if(mad||f<3)return say("loanN");const d=aucDay();if(S.ph[i].l===d)return say("loan2");const v=Math.min(3e7,Math.max(1e6,Math.floor(S.w[i]*.001*(f/4)/1e6)*1e6));S.ph[i].l=d;S.w[i]-=v;player.money+=v;rvLike(i,-1);sCoin();updateHUD();return say("loanY",{v:wonKo(v)});}
 {const v=phWon(raw);if(v>=1e5&&has(/줄게|줄께|보낼|보내줄|선물|송금|입금|드릴|드려|받아|후원|가져/)){if(player.money<v)return say("poor");return say("giftQ",{v:wonKo(v)},{k:"gift",v});}}
 if(has(/미안|죄송|사과(해|할|하|드|합)|^사과$|ㅈㅅ|잘못했|화해|용서|휴전|화풀|그만싸우|싸우지말|공격하지|때리지마|덤비지|괴롭히지|오지마|봐줘|봐주/)&&(S.vs&&S.vs.i===i||!has(/오지마|봐줘|봐주/))){
  if(S.vs&&S.vs.i===i){if(!S.vs.r&&Math.random()<TMP[i].sorry){S.vs=null;phBad[i]=0;S.g[i]=Math.min(.6,S.g[i]);return say("visY");}S.vs.r=1;const v=aucWon(clamp(player.money*.01,2e6,2e8));return say("visX",{v:wonKo(v)},{k:"peace",v});}
  phBad[i]=0;if(g<.8){if(g>0)S.g[i]=0;return say("peace0");}if(fr){S.g[i]=0;return say("peaceF");}if(g>4.5&&Math.random()<.4)return say("sorryN");const v=aucWon(clamp(player.money*.012*g,5e6,3e8));return say("peace",{v:wonKo(v)},{k:"peace",v});}
 if(has(/네가시켰|니가시켰|너가시켰|시킨거|시켰지|불질렀|불냈|털었|훔쳤|쳐들어|범인이|네짓|니짓|왜공격|왜때/)){return say(S.l[i]>0&&(g>=2||Math.random()<.35)?"hitY":"hit");}
 if(has(/붙자|싸우자|싸울래|덤벼|결투|한판|맞짱|때려줄|이길수있|싸움하자/)){const e=bvBody(i),will=Math.random()<({전투:.85,영역:.5,탐욕:.25}[e&&e.person]||.35)+g*.1-(fr?.2:0);if(!will||!e)return say("fightN");
  if(i>2){e._hs={v:true,t:timeNow+300};if(phLive===i&&!homeTruce(e)){setTimeout(()=>{closePanel();e._playerHitT=timeNow;e.goal="fight";e.aggro=true;},1500);return say("fightNow");}}return say("fightY",{},{k:"go"});}
 if(has(/만나|볼래|보자|갈게|놀자|놀러|찾아갈|데이트|한잔/)){if(phLive===i)return say(fr?"hiF":"hi");return mad?say("sorryN"):say("meet",{},{k:"go"});}
 if(has(/어디|위치|어딨|어느동네/))return mad?say("sorryN"):say("where",{},phLive===i?null:{k:"go"});
 if(has(/친구|친하게/)){if(mad)return say("sorryN");if(f>=2.5&&Math.random()<.5+f*.07){rvLike(i,1.2);return say("frY");}if(alQ[i]<=timeNow)rvLike(i,.1);return say("frN");}
 if(has(/주식|종목|투자|코인|상한가|떡상/))return say(bvStkBest(i)&&!(mad&&Math.random()<.5)?"stk":"stk0");
 if(has(/건물|부동산|가게|상가|빌딩|땅|집있|무슨집|매물/))return say(bvBiz(i).length?"bld":"bld0");
 if(has(/차뭐|무슨차|차있|차종|타고다|슈퍼카|자동차|차좋|네차|니차/))return say(S.c[i].length?"car":"car0");
 if(has(/구역|세력|전쟁|쟁탈|영역|조직/))return say("turf");
 if(has(/누가제일|누가가장|제일세|제일강|제일부자|일등|1등|최고부자/)){const L=[0,1,2,3,4,5].filter(j=>j!==i).sort((a,b)=>bvWorth(b)-bvWorth(a));return say("top",{o:whoN(L[0])});}
 if(has(/재산|얼마있|돈많|부자|통장|돈얼마|얼마벌|자산/))return say("rich");
 if(has(/악마|계약자|마법진|루시퍼/))return say("dem");
 if(has(/내이름|나누구|내가누구|나알아|나기억/))return say("me");
 if(has(/이름|누구|정체/))return say("name");
 if(has(/몇살|나이|연세/))return say("age");
 if(has(/무슨일해|직업|일이뭐|뭐하는사람|뭐해먹고/))return say("job");
 if(has(/날씨|비와|비오|눈와|눈오|춥|추워|덥|더워/))return say("wx");
 if(has(/밥|먹었|먹을|배고|점심|저녁|아침|맛집|식사|술/)){rvLike(i,.05);return say("eat");}
 if(has(/잘자|졸려|잠|자니|자냐|안자/))return say("sleep");
 if(has(/사랑|좋아해|사귀|결혼|예쁘|이쁘|잘생/)&&!has(/뭐좋아/))return say(has(/예쁘|이쁘|잘생/)?"nice":"love");
 if(has(/멋있|멋져|최고|대단|존경|짱|잘하|훌륭/)){if(Math.random()<.6)rvLike(i,.15);return say("nice");}
 if(has(/고마|감사|땡큐|ㄱㅅ/)){rvLike(i,.05);return say("ty");}
 if(has(/잘가|잘있|끊|바이|안녕히|이만|다음에봐|나중에봐|ㅂㅂ|ㅃ/))return say("bye");
 if(has(/뭐해|뭐하|뭐함|모해|머해|바빠|뭐하는중/))return say("do_");
 if(has(/잘지|어때|요즘|어떻게지|별일|괜찮아|근황/))return say("how");
 if(has(/안녕|하이|ㅎㅇ|헬로|여보세요|반가|저기|있잖|야$|보스|형님|누나|언니|오빠|사장/))return say(mad?"hiM":fr?"hiF":"hi");
 if(/^[ㅋㅎ]+$/.test(t))return say("lol");
 if(has(/왜/))return say("why");
 if(yes)return say("yes");if(no)return say("no");
 return phHuh(i,/\?|까$|니$|냐$|나요$|가요$|어요$|뭐|무엇|언제|어떻/.test(raw)?"unkQ":"unk");}
function phDeal(i,P){ /* 정해진 거래를 마친다 */
 const S=rvS(),poor=()=>phSay(i,"poor"),sy=(k,o)=>phSay(i,k,o);if(P.k==="ally")return alMake(i,sy);if(P.k==="alpay"||P.k==="raid"){if(P.v){if(player.money<P.v)return poor();if(P.k==="raid"&&(jr||war||!raOk(i,P.z)))return sy("raNo");player.money-=P.v;S.w[i]+=P.v;updateHUD();}return P.k==="raid"?raGo(i,P.z,sy):alMake(i,sy);}
 if(P.k==="sell"){const z=bizGet(P.id),o=z&&bizOwn(z);if(!o||S.w[i]<P.v)return phSay(i,"buyN");const v=P.v+Math.round(o.up*.7+o.fund)+Math.floor(o.till);delete biz.own[z.id];S.w[i]-=P.v;S.b[z.id]=[i,P.v];player.money+=v;sCoin();bvTell(i,josa(bvNm(z.n),"을","를")+" 샀다");rvLike(i,.4);updateHUD();toast("💸 <b>"+escHtml(bvNm(z.n))+"</b>을(를) 팔았다. <b>+"+wonKo(v)+"</b>",3600);return phSay(i,"deal").replace("이제 자네 것이네","잘 쓰겠네").replace("이제 네 거다","이제 내 거다").replace("이제 네 거야","이제 내 거야").replace("잘 쓰게","고맙네").replace("잘 관리해","내가 잘 관리할게").replace("돈 받았다","돈 보냈다").replace("입금 확인했어","입금했어").replace("받았어","보냈어");}
 if(player.money<P.v)return poor();
 if(P.k==="biz"){const z=bizGet(P.id),q=z&&bvOwn(P.id);if(!q||q[0]!==i)return phSay(i,"nosell");player.money-=P.v;bvPaid("b",P.id,P.v);biz.own[P.id]=bizNew(z,P.v);}
 else if(P.k==="home"){const q=bvHome(P.id);if(!q||q[0]!==i)return phSay(i,"nosell");player.money-=P.v;bvPaid("m",P.id,P.v);ownedHomes.add(P.id);}
 else if(P.k==="relic"){const q=rlGone()[P.id];if(!q||q.w!==i)return phSay(i,"nosell");player.money-=P.v;S.w[i]+=P.v;setTimeout(()=>rlGet(P.id),1200);}
 else if(P.k==="peace"){player.money-=P.v;S.w[i]+=P.v;S.g[i]=0;phBad[i]=0;if(S.vs&&S.vs.i===i)S.vs=null;S.f[i]=Math.max(0,S.f[i]);const e=bvBody(i);if(e)e._hs={v:false,t:timeNow+300};sCoin();updateHUD();return phSay(i,"peaceY");}
 else if(P.k==="gift"){if(S.vs&&S.vs.i===i&&P.v>=2e6)S.vs=null;player.money-=P.v;S.w[i]+=P.v;rvLike(i,clamp(Math.log10(P.v/1e5)*.55,.1,2.5));S.g[i]=Math.max(0,S.g[i]-clamp(P.v/1e8,.1,2));sCoin();updateHUD();return phSay(i,"giftY");}
 rvLike(i,.5);sContract();updateHUD();return phSay(i,"deal");}
function phGo(i){const e=bvBody(i),p=e||whoAt(i);if(!p||inInterior||inStation||player.jailed)return;closePanel();startAutoNav({x:p.x,y:p.y+(e?30:0),label:whoN(i)});}
/* ===== 직접 만나 말 걸기 ===== */
function bvTalk(i,e){
 e.vx=e.vy=0;const S=rvS(),sp=AUC_WHO[i][0],known=()=>i===2||nameKnownIds.has(i<2?AUC_WHO[i][0]:"r"+(i-3)),sub=()=>["한강파 보스","흑조파 보스","서울시장","청담의 계약자","명동의 계약자","동대문의 계약자"][i]+" · "+(S.f[i]>=6?"아주 가깝다":S.f[i]>=3?"가깝다":S.g[i]>=2.5?"나에게 화가 나 있다":S.f[i]<=-2?"나를 싫어한다":"잘 모르는 사이");
 if(i===2)tfMeet("mayor");else if(i<2)tfMeetE(e);
 const show=l=>storyDlg({sprite:sp,name:whoN(i),sub:sub(),lines:[l],btns:[{t:"💬 말하기 (직접 쓰기)",fn:()=>openChat(i,true)},...(S.ph[i].o?[]:[{t:"📱 번호 물어보기",fn:()=>show(bvAskNo(i))}]),...(known()?[]:[{t:"📇 이름 물어보기",fn:()=>{if(S.g[i]>=2.5){show(phSay(i,"sorryN"));return;}nameKnownIds.add(i<2?AUC_WHO[i][0]:"r"+(i-3));show(phSay(i,"name"));}}]),...(i<3?[{t:"🗨 다른 이야기",fn:()=>i===2?mayorTalk(e):openGangPanel(e)}]:[]),{t:"대화 끝내기",fn:closePanel}]});
 show(phSay(i,S.g[i]>=2.5&&S.f[i]<4?"hiM":S.f[i]>=4?"hiF":"hi"));}
function bvAskNo(i){ /* 줄지 말지는 그 사람 마음 */
 const S=rvS(),p=S.ph[i];if(p.q&&Date.now()-p.q<6e5&&Date.now()>p.q)return phSay(i,"numW");
 if(S.g[i]>=2.5){p.q=Date.now();return phSay(i,"numM");}
 if(Math.random()<[.4,.35,.3,.35,.4,.55][i]+S.f[i]*.12-S.g[i]*.15+(player.level>=20?.12:0)){p.o=1;p.q=0;if(i!==2)nameKnownIds.add(i<2?AUC_WHO[i][0]:"r"+(i-3));rvLike(i,.3);sCoin();toast("📱 <b>"+whoN(i)+"</b>의 번호를 받았다<br>화면의 <b>휴대폰</b>에서 문자를 보낼 수 있다",4800);saveGame(true);return phSay(i,"numY")+"<br><b>"+phNo(i)+"</b>";}
 p.q=Date.now();rvLike(i,.15);return phSay(i,"numN");}
/* ===== 휴대폰 화면 ===== */
const phUn=()=>(story.rv?rvS().ph.reduce((a,p)=>a+(p.o?p.u:0),0):0)+mnUn(),phTime=t=>{const d=new Date(t+(9+timeOffsetH)*36e5);return String(d.getUTCHours()).padStart(2,"0")+":"+String(d.getUTCMinutes()).padStart(2,"0");};
const phFace=(i,z)=>'<div style="flex:0 0 '+z+'px;height:'+z+'px;border-radius:50%;background-color:#2a2230;background-image:url('+npcArt(AUC_WHO[i][0])+');background-size:1300% auto;background-position:66.666% 0;background-repeat:no-repeat"></div>';
function phBadge(){const m=$("btnPh"),n=phUn();if(m&&m._n!==n){const up=n>(m._n||0);m._n=n;{m.classList.toggle("phNew",n>0);m.querySelector("b").textContent=n>9?"9+":n||"";m.setAttribute("aria-label",n?"휴대폰 열기, 새 문자 "+n+"개":"휴대폰 열기");if(up){m.classList.remove("phRing");void m.offsetWidth;m.classList.add("phRing");}else m.classList.remove("phRing");}}}
function openPhone(){
 if(player.jailed||player.prison){toast("📱 갇혀 있는 동안에는 휴대폰을 쓸 수 없다",2400);return;}
 const S=rvS(),L=[0,1,2,3,4,5].filter(i=>S.ph[i].o).sort((a,b)=>{const q=i=>{const m=S.ph[i].m;return m.length?m[m.length-1][2]:0;};return q(b)-q(a);});phLive=null;const MNL=mnList();
 openPanel(phBar()+'<div class="phTop"><div><b>문자</b><small>번호를 아는 사람</small></div><button class="panelX" id="uiClose" aria-label="닫기">✕</button></div><div id="phList">'+(L.length?L.map(i=>{const p=S.ph[i],m=p.m[p.m.length-1];return'<button class="dBtn" data-ph="'+i+'" style="display:flex;align-items:center;gap:11px;text-align:left">'+phFace(i,46)+'<span style="flex:1;min-width:0"><b>'+whoN(i)+'</b> <small style="opacity:.6">'+phNo(i)+'</small><br><small style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.8">'+(m?(m[0]?"":"나: ")+escHtml(m[1]):"아직 나눈 문자가 없다")+'</small></span>'+(p.u?'<i class="phDot">'+p.u+'</i>':"")+'</button>';}).join(""):MNL?"":'<div class="sk" style="line-height:1.6">아직 아는 번호가 없다.<br>조직 사람이나 서울시장, 악마 계약자, 가게 주인과 직원을 만나 <b>말 걸기</b>를 누르고 번호를 물어보자. 줄지 말지는 그 사람 마음이다.</div>')+MNL+'</div><button class="dBtn" id="phRich">🏙 서울 부자 순위</button>');phSkin();
 $("uiClose").onclick=closePanel;$("phRich").onclick=()=>openRich();$("uiCard").querySelectorAll("[data-ph]").forEach(b=>b.onclick=()=>openChat(+b.dataset.ph));$("uiCard").querySelectorAll("[data-mn]").forEach(b=>b.onclick=()=>openMan(b.dataset.mn));}
let phTmp=[],phBusy=0,_phS="";
/* 휴대폰 그림(phone-v1)을 테두리로 쓰는 화면 */
const phBar=()=>'<div class="phBar"><span>'+phTime(Date.now())+'</span><i></i><span><svg width="38" height="12" viewBox="0 0 38 12"><path d="M1 11V8M5 11V6M9 11V3.5M13 11V1" stroke="#fff" stroke-width="2.4"/><rect x="19" y="1.5" width="16" height="9" rx="2" fill="none" stroke="#fff"/><rect x="21" y="3.5" width="10" height="5" fill="#fff"/><path d="M37 4.5v3" stroke="#fff" stroke-width="1.6"/></svg></span></div>';
const phSkin=()=>$("uiCard").classList.add("phone");
function phFit(){const v=window.visualViewport,P=$("uiPanel"),on=v&&$("phIn")&&P.style.display==="flex",k=on?Math.round(innerHeight-v.height-v.offsetTop):0;P.style.bottom=k>120?k+"px":"";P.classList.toggle("phKb",k>120);const L=$("phLog");if(on&&L)L.scrollTop=L.scrollHeight;} /* 글자판이 올라오면 그 위로 올린다 */
if(window.visualViewport)visualViewport.addEventListener("resize",phFit);
function phBtn(){ /* 게임 화면에 늘 보이는 작은 휴대폰 단추: 오른쪽 끝, 지도·메뉴 바로 아래 */
 const b=$("btnPh"),T=$("topBtns"),M=$("minimap");if(!b||!M)return;const box=e=>e&&getComputedStyle(e).display!=="none"?e.getBoundingClientRect():{height:0},w=$("wrap").getBoundingClientRect(),t=box(T),m=box(M),hide=mode!=="play"||player.dead||player.jailed||player.prison||race||$("uiPanel").style.display==="flex"||t.height&&isTouch();
 const R=m.height?m.right:w.right-6,y=Math.max(...[m,t,box($("btnMenu")),box($("btnGm"))].map(r=>r.height&&r.right>R-24?r.bottom:0)),s=hide||!y?"":Math.round(y-w.top+6)+","+Math.max(2,Math.round(w.right-R-4));
 if(s===_phS)return;_phS=s;b.style.display=s?"block":"none";if(s){const a=s.split(",");b.style.top=a[0]+"px";b.style.right=a[1]+"px";}}
function openChat(i,live){
 const S=rvS(),p=S.ph[i];phLive=live?i:null;if(live)phTmp=[];const M=()=>live?phTmp:p.m;p.u=live?p.u:0;phBadge();
 openPanel((live?'<button class="panelX" id="uiClose" aria-label="닫기">✕</button>':phBar())+'<div id="phBox"><div class="phTop">'+(live?"":'<button id="phBk" type="button" aria-label="뒤로">‹</button>')+phFace(i,42)+'<div><b>'+whoN(i)+'</b><small>'+(live?"마주 보고 이야기하는 중":phNo(i))+'</small></div>'+(live?"":'<button class="panelX" id="uiClose" aria-label="닫기">✕</button>')+'</div><div id="phLog" aria-live="polite"></div><div id="phChip"></div><form id="phForm"><input id="phIn" type="text" maxlength="120" enterkeyhint="send" autocomplete="off" placeholder="하고 싶은 말을 쓰기" aria-label="하고 싶은 말"><button class="dBtn gold" type="submit">'+(live?"말하기":"보내기")+'</button></form></div>');if(!live)phSkin();
 const draw=w=>{const L=$("phLog");if(!L||L._i!==i)return;L.innerHTML=M().map(m=>'<div class="phM'+(m[0]?"":" me")+'"><span>'+escHtml(m[1])+'</span>'+(m[2]&&!live?'<small>'+phTime(m[2])+'</small>':"")+'</div>').join("")+(w?'<div class="phM"><span class="phW">· · ·</span></div>':"");L.scrollTop=L.scrollHeight;
  const P=phP[i]&&Date.now()<phP[i].x?phP[i]:null,C=P&&!w?P.k==="go"?["🧭 찾아가기","다음에"]:P.k==="gift"?[wonKo(P.v)+" 보내기","안 보낸다"]:P.k==="sell"?[wonKo(P.v)+"에 팔기","안 판다"]:P.k==="peace"||P.k==="alpay"||P.k==="raid"&&P.v?[wonKo(P.v)+" 주기","안 준다"]:P.k==="raid"?["⚔ 같이 치러 가기","다음에"]:P.k==="ally"?["🤝 손잡기","안 한다"]:[wonKo(P.v)+"에 사기","깎아 줘","안 산다"]:["뭐 해?","주식 추천해 줘","건물 있어?",alOn(i)?"같이 공격하자":"동맹하자"];
  $("phChip").innerHTML=C.map((c,k)=>'<button type="button" class="dBtn'+(P&&!k?" gold":"")+'">'+c+'</button>').join("");$("phChip").querySelectorAll("button").forEach((b,k)=>b.onclick=()=>send(P?k===C.length-1?"아니, 됐어":k?"깎아 줘":"그래, 좋아":C[k]));};
 $("phLog")._i=i;
 const send=t=>{t=t.replace(/\s+/g," ").trim().slice(0,120);if(!t||phBusy>Date.now())return;const now=Date.now(),A=M();A.push([0,t,now]);if(!live&&A.length>40)A.splice(0,A.length-40);
  if(!live&&!rvUp(i)){draw();saveGame(false);phNote("지금은 답이 없다");return;}
  if(p.bl>now){draw();saveGame(false);phNote("답을 하지 않는다");return;}
  const r=phReply(i,t),wait=live?500:clamp(500+r.length*28,800,2200);phBusy=now+wait;draw(true);
  setTimeout(()=>{phBusy=0;A.push([1,r,Date.now()]);if(!live&&A.length>40)A.splice(0,A.length-40);beep(740,.06,"triangle",.04);const L=$("phLog"),on=L&&L._i===i&&$("uiPanel").style.display==="flex";if(on)draw();else if(!live){p.u++;phBadge();toast("📱 <b>"+whoN(i)+"</b><br>"+escHtml(r),4600);}saveGame(false);},wait);};
 const phNote=t=>{const c=$("phChip");if(c)c.innerHTML='<small style="opacity:.7">'+t+'</small>';};
 $("uiClose").onclick=closePanel;if($("phBk"))$("phBk").onclick=openPhone;$("phForm").onsubmit=e=>{e.preventDefault();const q=$("phIn"),v=q.value;if(phBusy>Date.now())return;q.value="";send(v);};draw();if(!isTouch())$("phIn").focus();}
/* 먼저 오는 문자: 번호를 준 사람이 할 말이 있을 때만 */
const PM={bought:["얼마 전 {x}{를} 샀네. 지나가다 들르게.","{x} 샀다. 이제 내 거다.","{x}{를} 새로 맡게 됐네.","{x} 샀어. 싸게 잘 샀지.","{x} 내가 샀어. 근처 오면 연락해.","나 {x} 샀어! 구경 와."],
 want:["자네 {x} 말일세, {v}에 넘기지 않겠나?","네 {x}, {v}에 팔아라.","{x}{를} {v}에 양보할 생각 없나?","{x} 팔아. {v} 바로 보낼게.","{x} 나한테 팔 생각 없어? {v}.","{x} 나 줘! {v} 줄게."],
 offer:["{x}{를} 정리하려 하네. {v}이면 자네에게 먼저 넘기지.","{x} 살래? {v}.","{x}{를} 내놓을까 하네. {v}이면 어떤가.","{x} 팔려고. {v}. 너한테 먼저 말하는 거야.","{x} 살 생각 있어? {v}.","{x} 귀찮아졌어. {v}에 살래?"],
 mad:["자네가 한 일, 아직 기억하네.","밤길 조심해라.","지켜보고 있네.","손해 본 거 꼭 받아 낼 거야.","명동 오지 마라.","다음에 보면 제대로 붙어."],
 hi:["별일 없나. 요즘 조용하군.","살아 있니.","시정에 협조해 줘서 고맙네.","요즘 어디서 돈 벌어?","명동 언제 와?","심심해. 뭐 해?"],
 auc:["오늘 밤 거기서 보겠군.","오늘 밤 온다며. 돈은 챙겼니.","오늘 밤, 자네도 오나?","오늘 밤 내 거 뺏지 마.","오늘 밤에 갈 거야?","오늘 밤 갈 거지?"]};
function phPing(i){const S=rvS(),p=S.ph[i],f=S.f[i],g=S.g[i];let k="",o={},P=null;
 const cap=/^(?!.*주식).+[을를] 샀다$/.test(S.n[i])&&S.n[i]!==p._n;
 if(g>=2.5&&f<4)k="mad";else if(!jr&&!war&&jrC<=timeNow&&alOn(i)&&alMind(i).gain>.12&&Math.random()<.4&&raBest(i)!==undefined&&(i<3||rvE(i)&&rvE(i).hp>rvE(i).maxhp*.6)){const z=raBest(i);phP[i]={k:"raid",z,x:Date.now()+9e5};phPush(i,phSay(i,"raP",{z:GANG_ZONES[z][0]}));return;}
 else if(!alOn(i)&&alQ[i]<=timeNow&&player.level>=8&&(m=>m.gain>.28&&m.s>.3&&Math.random()<m.s*.7)(alMind(i))){phP[i]={k:"ally",x:Date.now()+9e5};phPush(i,phSay(i,"alP"));return;}else if(blackOpen()&&p._a!==aucDay()){k="auc";p._a=aucDay();}
 else{const M=bizMine().filter(z=>!z.gold&&S.w[i]>bizPrice(z)*1.6),B=bvBiz(i).filter(z=>bizAsk(z)<player.money*1.2),r=Math.random();
  if(M.length&&r<.34&&bvBiz(i).length<BV_MAX){const z=pick(M),v=aucWon(bizPrice(z)*rand(1.02,1.16));k="want";o={x:bvNm(z.n),v:wonKo(v)};P={k:"sell",id:z.id,v};}
  else if(B.length&&r<.58){const z=pick(B),v=aucWon(bizPrice(z)*rand(1.01,1.08));k="offer";o={x:bvNm(z.n),v:wonKo(v)};P={k:"biz",id:z.id,v};}
  else if(cap&&r<.85){k="bought";p._n=S.n[i];o={x:S.n[i].replace(/[을를] 샀다$/,"")};}else k="hi";}
 const t=phFill(PM[k][i],o);if(P)phP[i]={...P,x:Date.now()+9e5};phPush(i,t);}
function phPush(i,t){const p=rvS().ph[i];p.m.push([1,t,Date.now()]);if(p.m.length>40)p.m.shift();p.u++;phBadge();beep(880,.07,"square",.03);toast("📱 <b>"+whoN(i)+"</b><br>"+escHtml(t),5200);saveGame(false);}
function phTick(dt){
 vsTick(dt);jrTick(dt);mnTick(dt);
 if((bvTm-=dt)<=0){bvTm=3;bvTemper();phBadge();const S=rvS();for(let i=0;i<6;i++)if(S.f[i]<0)S.f[i]=Math.min(0,S.f[i]+.004);}
 if((phT-=dt)>0)return;phT=rand(420,780);if(player.dead||player.jailed||player.prison||wanted>0||race||dgame||war||$("uiPanel").style.display==="flex")return;
 const S=rvS(),L=[0,1,2,3,4,5].filter(i=>S.ph[i].o&&rvUp(i)&&S.ph[i].u<3&&S.ph[i].bl<Date.now());if(L.length)phPing(pick(L));}
