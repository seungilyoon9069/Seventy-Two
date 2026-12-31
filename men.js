/* ===== 보스 말고 다른 사람들과의 대화 =====
   조직 사람(오른팔 · 왼팔 · 조장 · 조원 · 경호원) · 내 용병 · 다른 조직의 용병 · 가게 주인과 직원.
   story.mf = {열쇠:{f 친분, o 번호, q 거절한 때, bd 욕한 횟수, bl 말하지 않는 때까지, u 안 읽은 수, n·r·h·sp 가게 사람의 이름·하는 일·가게·얼굴, m [[0 나/1 상대, 말, 시각]]}}
   story.mq = [{i 보스, k 심부름꾼, q 말, t 남은 초}] : 보스에게 가고 있는 말.
   열쇠  g:조직 사람 · c:용병:번호 · s:건물:순번 · t:(저장하지 않는 신입)
   성격  0 충직 1 소심 2 다정 3 계산 4 욱함 5 능글 6 무뚝뚝 */
const MN_P={"hg-shadow":0,"hg-ace":6,"hg-red":4,"hg-gold":3,"hg-pink":5,"hg-blue":1,"hg-m1":2,"hg-m2":4,"hg-m3":6,"hg-m4":5,"hg-n1":0,"hg-n2":0,"hg-n3":1,"mg-1":0,"mg-2":6,"hg-sera":5,"ic-1":4,"ic-2":1,
 staff:2,guard:0,merc:0,swallow:2,owl:6,falcon:4,heron:2,crow:6,kite:5,peacock:2,eagle:6,hawk:6,turna:6,sahin:6,sniper:6,jin:6,lisa:5,c4:6,c5:5,c6:6,c7:6,c1:6,c2:4,c3:6,b6:4,b4:4,b5:2,b2:6,b3:3,b1:6,gu1:0,gu2:0,gu3:2,gu4:1,gu5:0,gu6:1,gu7:3,gu8:0,gu9:2,h1:6,h2:2,h3:5,h4:6,h5:4,hit:6,jiwoo:2,dohyun:1,youngsoo:2,harin:2,minjun:2,yuna:2};
const MT={
hi:["무슨 일이십니까.|말씀하십시오.","아, 네! 저요?|네, 네. 무슨 일이세요?","안녕하세요! 잘 지내셨어요?|어, 반가워요.","네, 용건이 있으세요?|안녕하세요. 좋은 이야기인가요?","어, 왜.|뭔데, 말해.","오, 왔어?|나 보고 싶었구나?","…용건.|왜."],
hiF:["오셨습니까. 기다렸습니다.|연락 주셔서 반갑습니다.","아, 다행이다. 안 그래도 심심했어요.|헤헤, 안녕하세요!","와, 반가워요! 밥은 먹었어요?|목소리 들으니까 좋네요.","단골손님 오셨네요. 뭐든 말씀하세요.|제일 반가운 분이네요.","어, 너냐! 잘 왔다.|야, 안 그래도 연락하려고 했다.","내 최애 왔네.|왔다, 왔어. 오늘은 무슨 재밌는 얘기야?","왔군. 앉아.|…반갑다."],
hiM:["하실 말씀이 남았습니까.","저, 저한테 왜 그러세요…","또 무슨 말을 하시려고요.","손님하고는 할 이야기가 없는데요.","뭐. 또 시비 걸러 왔냐.","아, 분위기 깨는 사람 왔네.","꺼져."],
bye:["살펴 가십시오.","네, 안녕히 가세요!","조심히 가요. 또 봐요!","네, 다음에 뵐게요.","그래, 가라.","벌써? 또 놀러 와.","그래."],
ty:["당연한 일입니다.","아, 아니에요. 제가 뭘요.","에이, 뭘요. 언제든 말해요.","말보다 자주 와 주시는 게 좋죠.","됐어, 낯간지럽게.","고마우면 밥 사.","됐다."],
nice:["과찬이십니다.","진짜요? 그런 말 처음 들어요…","헤헤, 기분 좋네요. 고마워요.","칭찬에는 값이 없어서 좋네요.","뭐, 내가 좀 하지.","알아. 근데 한 번 더 말해 봐.","…실없긴."],
name:["{n}입니다.","{n}이라고 해요. 저 진짜 수상한 사람 아니에요.","{n}이에요. 편하게 불러요.","{n}입니다. 명함 드릴까요?","{n}. 외워 둬.","{n}. 예쁘게 불러 줘.","{n}."],
nameN:["아직은 말씀드리기 어렵습니다.","이름은… 조금 더 친해지면요.","우리 조금 더 친해지면 알려 줄게요.","이름도 정보예요. 다음에요.","이름은 왜 물어?","맞혀 봐. 세 번 기회 준다.","알 거 없다."],
age:["{a}살입니다.","{a}살이요. 어려 보이죠?","{a}살이에요. 시간 참 빠르죠?","{a}살이요. 나이는 숫자, 통장도 숫자죠.","{a}살. 왜, 형이라고 부르게?","{a}. 근데 마음은 스무 살.","{a}."],
job:["{j} 일을 맡고 있습니다.","{j}요. 매일 배우는 중이에요.","{j} 하고 있어요. 힘들어도 할 만해요.","{j}요. 월급만큼은 확실히 합니다.","{j}. 보면 몰라?","{j}. 멋지지?","{j}."],
do_:["자리를 지키고 있습니다. 이상 없습니다.|맡은 일을 하는 중입니다.","혼나지 않으려고 열심히 하는 중이에요.|몰래 쉬고 있었어요. 비밀이에요.","일하다가 잠깐 숨 돌리는 중이에요.|커피 한잔하고 있었어요.","정산하던 중이에요. 숫자가 안 맞네요.|돈 될 일을 찾는 중이죠.","몸 풀고 있었다. 왜.|심심해 죽겠다.","네 연락 기다리고 있었지. 농담이고.|사람 구경 중. 재밌어.","일.|서 있다."],
eat:["교대하고 먹을 생각입니다. 식사는 하셨습니까.","아직요… 배고파요.","먹었어요! 끼니 거르지 마요.","먹었죠. 구내식당이 제일 싸요.","국밥 두 그릇 먹었다.","아직. 네가 사 주면 먹을게.","먹었다."],
sleep:["저는 괜찮습니다. 먼저 쉬십시오.","저도 졸려요… 안녕히 주무세요.","푹 자요. 좋은 꿈 꾸고요.","쉬는 것도 투자죠. 주무세요.","벌써 자냐? 약하네.","잘 자. 꿈에 나갈게.","자라."],
how:["별일 없습니다.","오늘은 아직 안 혼났어요!","좋아요! 그쪽은 어때요?","나쁘지 않아요. 벌이가 조금 아쉽지만.","몸이 근질근질하다.","최고지. 방금 더 좋아졌고.","그대로다."],
wx:["비가 와도 자리는 지킵니다.","날씨 때문에 머리가 다 뻗쳤어요.","옷 따뜻하게 입고 다녀요.","날씨가 좋아야 손님도 많죠.","이런 날은 뛰어야지.","날씨 얘기? 할 말 없구나?","날씨는 관심 없다."],
friend:["저 같은 사람도 괜찮으시다면.","정말요? 저 친구 별로 없는데…","좋아요! 우리 자주 봐요.","친구 할인은 없습니다. 그래도 좋아요.","좋다. 친구 하자!","이미 친구 아니었어? 서운하네.","…마음대로 해라."],
friendN:["조금 더 뵙고 답하겠습니다.","저, 아직은 좀 어색해서요…","천천히 친해져요, 우리.","관계는 신용이죠. 쌓아 가시죠.","갑자기? 좀 더 보고.","튕기는 게 아니라, 아직은 이르지.","친구는 필요 없다."],
love:["농담이 지나치십니다.","네?! 저, 저 지금 얼굴 빨개졌어요?","어머, 마음만 받을게요.","사랑도 계약서 쓰실 건가요?","뭐, 뭐래! 징그럽게.","줄 서. 네 앞에 많아.","…머리 다쳤나."],
sorry:["받아들이겠습니다.","괜찮아요! 저 금방 잊어요.","괜찮아요. 그럴 수도 있죠.","알겠어요. 다음부터는 조심해 주세요.","됐다. 남자답게 끝내자.|됐어. 뒤끝 없다, 나.","음, 봐줄까 말까… 봐줬다.","알았다."],
sorry0:["사과하실 일이 없습니다.","네? 저한테 뭐 잘못하셨어요?","미안할 거 없는데요?","무슨 일로요?","뭐가 미안해?","갑자기 왜 그래? 무섭게.","뭐가."],
sorryN:["말씀은 들었습니다. 시간이 필요합니다.","조금 무서웠어요… 나중에 이야기해요.","아직은 속상해요.","말로는 조금 부족한데요.","아직 화 안 풀렸다.","안 돼. 나 삐졌어.","늦었다."],
money:["드릴 수 없습니다.","저도 월급날만 기다려요…","미안해요. 저도 빠듯해요.","이자는 얼마 생각하세요? 농담이에요. 안 돼요.","내가 은행이냐?","나도 없어. 있으면 여기 있겠어?","없다."],
hire:["저는 {b}께 충성하기로 했습니다.","헉, 그런 말 하면 저 혼나요!","마음은 고맙지만 여기가 좋아요.","연봉 조건만 듣죠. …아니에요, 못 들은 걸로 할게요.","우릴 뭘로 보고. 안 가.","스카우트? 듣기만 할게. 근데 안 가.","관심 없다."],
hireS:["지금 자리에 만족합니다.","제가요? 저 싸움 못하는데요…","저는 장사가 좋아요. 고마워요.","가게가 더 남아요.","나 바쁘다. 가게 봐야 돼.","나 비싼데? 농담이야.","안 한다."],
where:["{p}에 있습니다.","{p}요. 어, 말해도 되나?","{p}에 있어요.","{p}요. 근처 오시면 들르세요.","{p}. 왜, 오게?","{p}. 데리러 올래?","{p}."],
stk:["주식은 하지 않습니다.","저 그거 했다가 라면만 먹었어요…","잘 몰라요. 무리하지 마요.","분산하세요. 한 종목에 다 넣지 말고요.","그런 거 머리 아파.","그걸 알면 내가 여기 있겠니?","안 한다."],
fight:["싸울 까닭이 없습니다.","싫어요! 저 약해요!","싸우지 말아요. 다쳐요.","치료비는 누가 냅니까?","오, 좋지. 근데 지금은 일하는 중이다.","얼굴은 안 돼. 얼굴은.","다친다. 관둬라."],
why:["그럴 까닭이 있었습니다.","그, 그냥요…","음, 그냥 그런 거예요.","이유를 말하면 길어요.","그냥.","궁금하면 오백 원.","그냥이다."],
yes:["알겠습니다.","네!","좋아요.","좋습니다.","그래.","콜.","그래."],no:["알겠습니다.","아, 네…","괜찮아요.","그러시죠.","싫으면 말고.","에이, 재미없게.","알았다."],
lol:["…웃음이 나십니까.","왜, 왜 웃으세요?","하하, 저도 웃기네요.","웃는 건 공짜니까요.","뭐가 웃겨.","나 웃긴 거 이제 알았어?","…"],
unk:["무슨 말씀이신지 잘 모르겠습니다.|다시 말씀해 주시겠습니까.","네? 무슨 말이에요?|어… 제가 이해를 못 했어요.","음? 무슨 말이에요?|미안해요, 잘 못 알아들었어요.","요점만 말씀해 주시겠어요?|무슨 이야기죠?","뭔 소리야?|뭐라고?","무슨 소리야? 새로운 개그야?|해석 좀 해 줘.","무슨 말이냐.|…뭐?"],
nag:["계속 알아듣기 어렵습니다. 천천히 부탁드립니다.","저 놀리시는 거죠…? 진짜 모르겠어요.","아까부터 무슨 말인지 모르겠어요. 괜찮아요?","시간이 돈인데요. 알아듣게 부탁드려요.","아까부터 뭔 소리냐고. 답답하네.","개그라면 실패야. 진짜로.","똑바로 말해라."],
nag2:["장난이시라면 여기까지 하겠습니다.","저 바보 취급하지 마세요…","계속 그러면 저 갈래요.","장난은 다른 데서 하시죠.","야, 장난하냐? 짜증 나네.","아, 나 이제 재미없어.","끊는다."],
gib:["글자가 잘못된 것 같습니다.","어, 이거 암호예요?","글자가 깨졌나 봐요.","오타 같은데요?","뭐라고 쓴 거야.","고양이가 밟았어?","못 읽겠다."],
ins:["말씀을 삼가 주십시오.","너, 너무하세요…","왜 그런 말을 해요. 속상하게.","그런 말씀은 손해만 봅니다.","뭐? 다시 말해 봐.","와, 말 예쁘게 하네.","한 번은 넘어간다."],
ins2:["두 번은 참지 않습니다.","저 진짜 화낼 거예요!","그만해요. 저도 사람이에요.","더 하시면 저도 가만있지 않아요.","너 진짜 맞고 싶냐?","이제 하나도 안 웃겨. 그만해.","경고했다."],
insT:["협박으로 듣겠습니다.","사, 살려 주세요…","무서운 말 하지 마요.","협박은 죄예요. 다 적어 뒀어요.","해 봐. 누가 죽나.","무섭네. 하나도 안 무섭지만.","해 봐라."],
insP:["가족 이야기는 용납하지 않습니다.","우리 엄마 욕하지 마세요!","가족 욕은 정말 아니에요.","선을 넘으셨네요.","가족 건드렸냐? 너 끝났다.","그건 진짜 아니지. 사과해.","…방금 그 말, 후회할 거다."],
bl:["더 드릴 말씀이 없습니다.","저 이제 말 안 할래요…","당분간 말 걸지 마세요.","거래 끝입니다.","말 걸지 마라. 진짜 친다.","나 너랑 안 놀아.","사라져라."],
boss:["{b}은 존경하는 분입니다. 더는 말씀드리지 않겠습니다.","{b}요? 무섭지만… 밥은 잘 사 주세요. 비밀이에요.","{b}요? 겉은 무서워도 속은 따뜻한 분이에요.","{b}요? 월급은 밀린 적 없어요. 그게 중요하죠.","{b}? 최고다. 나쁜 말은 꺼내지도 마라.","{b}? 잔소리만 빼면 최고지.","{b} 이야기는 안 한다."],
bossF:["{b}은 지금 {do}이십니다. 저한테 들었다고는 하지 마십시오.","저, {b} 지금 {do}이래요. 저 말한 거 아니에요!","{b}은 요즘 {do}이에요. 우리끼리만 알아요.","공짜로 알려 드리는 거예요. {b}은 {do}입니다.","{b} 지금 {do}이다. 너니까 말한다.","쉿. {b}, 지금 {do}이래. 재산은 {w}쯤?","{do}. 여기까지만."],
bossW:["{b}은 {bp}에 계십니다.","{bp}에 계실 거예요. 아마도요.","{bp}에 있을 거예요.","{bp}요. 정보값은 다음에 받을게요.","{bp}. 가면 예의 지켜라.","{bp}에 있을걸? 눈치 봐서 가.","{bp}."],
bossS:["사장님은 {b}입니다.","사장님은 {b}이요. 가끔 오세요.","사장님은 {b}이에요. 좋은 분이에요.","{b} 사장님이요. 돈 계산이 빨라요.","{b}. 자주는 안 온다.","{b}. 잔소리꾼이야.","{b}."],
bossMe:["사장님이십니다. 저를 시험하시는 겁니까.","네? 사장님이 사장님이잖아요…","여기 사장님은 그쪽이잖아요!","사장님 가게잖아요. 매출 말씀드릴까요?","너잖아. 어디 아프냐?","거울 봐. 거기 있어.","너다."],
bossC:["대장이 제 대장입니다.","대, 대장이 대장이잖아요!","우리 대장은 그쪽이잖아요.","월급 주는 사람이 대장이죠. 그쪽이요.","너잖아.","너. 가끔 잊어버리는 것 같아서 걱정이야.","너다."],
ownB:["제가 사장입니다. 저에게 바로 말씀하십시오.","저, 제가 사장인데요…","제가 사장이에요. 저한테 바로 말해요!","사장이 저예요. 바로 말씀하세요.","내가 사장이다. 나한테 말해.","사장? 지금 보고 있잖아.","내가 사장이다."],
meMine:["사장님이십니다.","사장님이요!","우리 사장님이죠!","월급 주시는 분이요.","사장이지 뭐.","우리 사장. 맞지?","사장."],
no_:["번호는 드리기 어렵습니다.","아직 번호는 좀… 죄송해요.","번호는 조금 더 친해지면요.","개인 번호는 안 드려요. 아직은요.","번호? 됐어.","공짜로? 조금 더 친해지고.","안 준다."],
noW:["조금 전에 말씀드렸습니다.","아까 물어보셨잖아요…","아까 말했잖아요. 다음에요.","같은 질문은 답도 같아요.","아까 안 된다고 했다.","끈질기네. 그래도 아직은 아니야.","두 번 말하게 하지 마라."],
noY:["적어 두십시오. 급한 일이면 바로 받겠습니다.","여, 여기요! 밤늦게는 안 돼요.","여기 제 번호예요. 자주 연락해요!","여기요. 좋은 일로 연락 주세요.","적어. 심심하면 연락해.","자, 여기. 아무한테나 주는 거 아니다?","…적어라."],
/* 보스에게 말 전하기 */
rlQ:["무엇이라고 전하면 되겠습니까.","뭐, 뭐라고 전할까요?","뭐라고 전해 줄까요?","전할 말씀이 정확히 뭐죠?","뭐라고 전할까?","뭐라고 전할까? 연기까지 해 줄게.","할 말이 뭐냐."],
rlY:["“{q}”{ra} 그대로 전하겠습니다.","“{q}”{ra}… 떨리지만 전해 볼게요!","“{q}”{ra} 전해 줄게요. 답 오면 알려 줄게요.","“{q}”{ra} 전하죠. 이번 한 번은 무료예요.","“{q}”{ra}? 알았다. 전한다.","“{q}”{ra}. 접수! 표정까지 전달할게.","“{q}”. 전한다."],
rlN:["제가 전할 말씀은 아닌 것 같습니다. 직접 말씀하십시오.","저 그런 거 전하면 혼나요… 죄송해요.","그건 직접 말하는 게 좋겠어요.","제가 얻는 게 없네요. 직접 하세요.","내가 심부름꾼이냐? 직접 해.","싫은데? 직접 말해 봐.","직접 해라."],
rlR:["그런 말씀은 전할 수 없습니다.","그, 그대로 전하면 제가 맞아요!","그런 말은 못 전해요. 큰일 나요.","그 말을 전하면 저도 손해예요.","미쳤냐? {b}한테 그런 말을 왜 해.","나 아직 살고 싶은데?","못 들은 걸로 한다."],
rlT:["수고비 없이 하는 일이 맞습니까.","저, 심부름값은…","조금만 챙겨 주면 바로 다녀올게요.","전하는 데 {v}입니다. 선불이고요.","{v}이면 전해 준다.","{v}. 배달비야.","{v}."],
rlB:["앞서 부탁하신 말씀을 전하는 중입니다.","아직 가는 중이에요! 조금만요.","아직 전하는 중이에요.","앞에 부탁하신 게 먼저예요.","가는 중이다. 보채지 마.","하나씩 하자, 하나씩.","기다려라."],
rlX:["저희 쪽과는 말을 섞지 않는 곳입니다.","그, 그쪽은 무서워서 못 가요.","그쪽은 제가 아는 사람이 없어요.","그쪽은 거래처가 아니라서요.","그놈들한테? 말 안 섞는다.","그쪽 가면 나 못 돌아와.","그쪽은 안 간다."],
rlD:["{b}께 전했습니다. “{r}”라고 하셨습니다.","전했어요! “{r}”래요. 휴, 살았다.","전해 줬어요. “{r}”라고 하네요.","전달 끝났어요. 답은 “{r}”입니다.","전했다. “{r}”란다.","배달 완료. “{r}”래.","“{r}”. 이상."],
rlF:["{b}을 뵙지 못했습니다. 다음에 다시 전하겠습니다.","{b}이 안 계세요… 죄송해요.","{b}을 못 만났어요. 미안해요.","{b}이 자리에 없네요. 환불은 안 됩니다.","{b}이 없더라. 나중에.","못 만났어. 헛걸음했네.","없더라."],
/* 귀띔 */
tipT:["조심하십시오. {b}께서 {z} 구역을 보고 계십니다.","저, 이거 말하면 안 되는데… {b}이 {z} 노려요!","걱정돼서 연락했어요. {b}이 {z} 구역을 노려요.","귀한 정보예요. {b}이 곧 {z}{를} 칩니다.","야, {z} 비워 두지 마라. 우리 쪽이 간다.","쉿. {z} 조심해. {b}이 눈독 들였어.","{z}. 지켜라."],
tipV:["{b}께서 화가 많이 나셨습니다. 당분간 조심하십시오.","{b} 엄청 화났어요. 도망가세요!","{b}이 단단히 화났어요. 얼른 사과해요.","{b} 기분이 안 좋아요. 사과가 제일 싸게 먹힐 거예요.","너 뭐라고 했냐? {b}이 사람 보낸다.","큰일 났다. {b}이 너 찾는대.","곧 간다. 피해라."],
ping:["별일 없으십니까.","저, 그냥 연락해 봤어요!","밥은 먹었어요?","요즘 뭐 하고 지내세요?","야, 뭐 하냐.","심심한데 놀아 줘.","살아 있나."],
pingC:["{z}, 이상 없습니다.","대장, 저 오늘 잘하고 있어요!","대장, 무리하지 마요.","오늘 몫은 했어요. 보너스는 기대해도 되죠?","대장, 싸울 일 없냐. 심심하다.","대장, 나 안 보고 싶어?","이상 없다."],
pingS:["오늘도 문 열었습니다.","사장님 안 계실 때 연락드려요. 심심해서요.","가게에 놀러 와요!","오늘 물건 좋아요. 들르세요.","가게 한번 와라.","단골이 안 오니까 심심하네.","문 열었다."],
/* 내 용병에게 시키기 */
odF:["바로 가겠습니다.","네, 네! 지금 가요!","지금 갈게요. 거기 있어요.","이동합니다.","간다. 기다려.","부르면 가야지. 딱 기다려.","간다."],
odP:["제 구역을 지키겠습니다.","네, 여기 있을게요!","알았어요. 여기는 걱정 마요.","자리 지키죠.","알았다. 내가 본다.","알았어. 심심하면 다시 불러.","알았다."],
odR:["작전을 멈추고 돌아가겠습니다.","도, 돌아갈게요!","알았어요. 바로 돌아갈게요.","철수합니다.","쳇, 간다.","아쉽네. 돌아갈게.","돌아간다."],
odA:["목표를 정해 주십시오.","누, 누구요?","조심히 다녀올게요. 누구예요?","대상만 말씀하세요.","좋지! 누구야?","오, 재밌겠다. 누군데?","누구냐."],
odS:["잠시 쉬겠습니다.","정말요? 감사합니다!","고마워요. 조금만 쉴게요.","유급인가요?","벌써? 알았다.","휴가다!","쉰다."],
odX:["지금은 움직일 수 없습니다. 치료 중입니다.","아직 아파요… 조금만요.","아직 다 안 나았어요. 미안해요.","치료 중이에요. 산재예요, 이거.","다쳤다. 좀 기다려.","나 환자야. 살살 해.","치료 중이다."],
odB:["쉬는 중입니다. 용병 창에서 팀에 넣어 주십시오.","저 지금 쉬는 날인데… 팀에 넣어 주시면 갈게요!","쉬는 중이에요. 팀에 넣어 주면 갈게요.","비번이에요. 팀에 넣어 주세요.","쉬는 중이다. 팀에 넣어 줘.","나 휴가 중. 팀에 넣어 주면 갈게.","쉬는 중이다."],
odN:["지금은 자리가 없습니다. 네 명이 이미 따라가고 있습니다.","네 명이 벌써 따라가고 있대요.","이미 네 명이 따라가고 있어요.","정원이 찼어요. 네 명까지예요.","네 명 다 찼다며.","자리가 없대. 서운하네.","자리 없다."],
odQ:["…지금은 따르기 어렵습니다.","저, 지금은 못 하겠어요.","지금은 마음이 상해서 못 하겠어요.","욕하는 사람 일은 안 합니다. 오늘은요.","욕해 놓고 시키냐? 싫다.","사과부터 해. 나 파업이야.","싫다."],
tm:["힘들지 않습니다. 믿고 맡겨 주십시오.","조금 힘들지만 괜찮아요!","괜찮아요. 신경 써 줘서 고마워요.","월급이 오르면 덜 힘들 것 같네요.","이 정도로 힘들면 관둬야지.","힘들지. 근데 네가 물어보니까 괜찮아졌어.","괜찮다."],
/* 가게 */
sales:["꾸준합니다.","오늘은 좀 한가해요…","덕분에 잘되고 있어요!","나쁘지 않아요. 더 팔아 주시면 좋고요.","그럭저럭이다.","네가 자주 오면 대박 나.","보통이다."],
salesM:["10분에 약 {v}입니다. 이상 없습니다.","사장님, 10분에 {v} 정도 나와요!","10분에 {v}쯤이에요. 잘되고 있어요!","10분에 {v}입니다. 직원 보너스도 생각해 주세요.","10분에 {v}. 괜찮지?","10분에 {v}. 나 잘하지?","10분에 {v}."],
menu:["{h}에서는 다 자신 있습니다.","저는 제일 싼 거요…","다 맛있고 좋아요. 직접 와서 봐요!","제일 비싼 게 제일 좋죠. 농담 반이에요.","아무거나 골라. 다 좋다.","나? 나는 안 파는데.","다 똑같다."],
hours:["{t}까지 엽니다.","{t} 영업이에요!","{t}에 열어요. 편할 때 와요.","{t}요. 시간 지나면 안 받아요.","{t}.","{t}. 나 보러 오는 거지?","{t}."],
disc:["정해진 값입니다. 죄송합니다.","제가 마음대로 못 깎아요…","깎아 주고 싶은데 어려워요. 미안해요.","깎는 건 안 되고, 더 내시는 건 돼요.","깎을 거면 가라.","얼굴로 깎아 달라고? 용기는 인정.","안 된다."],
sellO:["가게를 사시려면 정식으로 말씀하십시오. 지금 시세는 {v}입니다.","가, 가게를요? 시세가 {v}인데…","정든 가게라 고민되네요. 시세는 {v}예요.","{v}이면 이야기가 되죠. 가게 앞에서 보시죠.","{v}. 그 밑으로는 안 판다.","{v} 가져오면 진지하게 들어 줄게.","{v}."],
sellW:["저는 직원이라 정할 수 없습니다. 주인은 {b}입니다.","그건 사장님이 정하세요…","그건 사장님께 물어봐야 해요.","제 가게면 벌써 팔았죠. 사장님은 {b}입니다.","난 직원이다. {b}한테 물어봐.","내 거면 너 줬지. 사장은 {b}.","주인한테 물어라."],
part:["지금은 사람을 구하지 않습니다.","저도 겨우 붙었어요…","지금은 자리가 없어요. 나면 알려 줄게요!","시급부터 물어보셔야죠. 지금은 자리 없어요.","일할 수 있겠냐? 자리 없다.","나랑 일하고 싶어? 아쉽다, 자리가 없네.","자리 없다."],
gift:["이런 것까지… 감사히 받겠습니다.","저, 저한테요? 진짜 감사합니다!","어머, 안 이러셔도 되는데. 고마워요!","좋은 거래 상대네요. 고맙습니다.","오, 통 크네. 고맙다!","나 지금 감동했어. 진짜로.","…고맙다."],
poor:["마음만 받겠습니다. 돈이 모자라신 것 같습니다.","어… 돈이 없으신데요?","마음만으로 고마워요.","잔액부터 확인하세요.","돈도 없으면서.","지갑이 울고 있는데?","돈이 없지 않나."]};
const MN_O=["어르신 말씀대로 하라고 하시네요.","생각해 보겠대요.","고맙다고 전해 달래요.","나중에 직접 보자고 하세요.","알겠다고 하시네요."],MN_OS=["가게는 정식으로 값을 부르면 생각해 보겠대요.","팔 마음이 아주 없지는 않대요. 가게 정보에서 값을 보래요."];
let mnE={},mnL={},mnQ={},mnBz=0,mnT=300,mnV=5,mnTip="",mnNg={};
const MN_YN="민준서연지훈수빈예린도윤하은현우유진태민소희재민다은승호지민가은준영나연시우채원".match(/../g);
const mnS=()=>story.mf||(story.mf={}),mnP=K=>K[0]==="t"?(mnE[K].p||(mnE[K].p={f:0,o:0,u:0,m:[]})):mnS()[K]||(mnS()[K]={f:0,o:0,u:0,m:[]});
const mnKey=e=>{if(!e)return null;if(isCrew(e)&&e._mm)return"c:"+e._mm.k+":"+(e._mm.i||0);if(e._rv)return"c:"+e._rv.k+":"+(e._rv.i||0);if(e._tf&&e._tf!=="my"){const K="t:"+(e._mnk||(e._mnk=Math.random().toString(36).slice(2,8)));mnE[K]=mnE[K]||{f:e._tf,sp:e.sprite,ti:e.title};return K;}return e.npcId&&MN_P[e.npcId]!==undefined?"g:"+e.npcId:null;};
/* 이 사람이 지금 누구인지: 이름 · 하는 일 · 성격 · 보스 번호(없으면 -1) · 내 사람인지 */
function mnI(K){const a=K.split(":"),p=a[0]==="t"?{}:mnS()[K]||{};
 if(a[0]==="g"){const D=GANG[a[1]]||GUARDS[a[1]],kn=nameKnownIds.has(a[1]),b=/^hg/.test(a[1])?0:/^ic/.test(a[1])?1:2;return{n:kn?D.name:D.title,tn:D.name,kn,j:D.title,a:D.age,p:MN_P[a[1]],b,bn:a[1]==="hg-sera"?"아빠":b===1?"형님":b?"시장님":"보스",sp:a[1],up:!gangRest(a[1])&&!gangThrall(a[1])&&!(a[1]==="hg-sera"&&sera.s===2),tier:D.tier};}
 if(a[0]==="c"){const i=a[2]|0,D=TM[a[1]];if(!D)return null;const m=crewAll().find(m=>m.k===a[1]&&(m.i||0)===i),r=m?null:rvAll().find(c=>c.k===a[1]&&(c.i||0)===i),b=r?RVF.indexOf(r.f):-1,n=tmName({k:a[1],i});return{n,tn:n.split(" ").pop(),kn:1,j:m?"대장을 지키는 "+(D.b||D.q?"팀원":"용병"):"용병",a:22+bizHash(K)%17,p:MN_P[a[1]]===undefined?0:MN_P[a[1]],b,bn:m?"대장":b===1?"형님":b===2?"시장님":"보스",m,c:a[1],up:m||r?!(r&&r.r>0):true,tier:4,free:!m&&!r};}
 if(a[0]==="s"){const z=bizGet(a[1]),W=z?shopBoss(z):["",""],mine=W[2]===1,own=!mine&&a[2]==="0"&&W[1]==="개인 사장"&&bizHash(a[1]+"p")%5<3,h=bizHash(K+"n"),q=z&&bvOwn(z.id),nm=own?boName(a[1]):BO_F[h%BO_F.length]+MN_YN[(h>>>5)%MN_YN.length];
  return{n:nm,tn:nm,kn:1,j:own?"사장":p.r||"직원",a:own?41+h%24:20+h%12,p:own?[2,3,4,0,2][h%5]:[2,1,5,2,3,0][h%6],b:q?q[0]:-1,bn:own?"나":mine?"사장님":W[0]||"사장님",sh:z?bvNm(mine&&biz.own[z.id].nm||z.n):p.h||"가게",z,own,mine,w:W,shop:1,sp:p.sp,up:true,tier:0};}
 const E=mnE[K];if(!E)return null;const b=RVF.indexOf(E.f);return{n:E.ti||"팀원",tn:"",kn:0,j:"신입",a:21+bizHash(K)%9,p:bizHash(K)%2?1:[0,2,4,5][bizHash(K)%4],b,bn:b===1?"형님":b===2?"시장님":"보스",sp:E.sp,up:true,tier:1};}
const mnFace=(I,z)=>I.c?'<div style="flex:0 0 '+z+'px;height:'+z+'px;overflow:hidden;border-radius:50%;display:flex;justify-content:center;background:#2a2230">'+tmFace(I.c,z)+'</div>':I.sp?'<div style="flex:0 0 '+z+'px;height:'+z+'px;border-radius:50%;background-color:#2a2230;background-image:url('+npcArt(I.sp)+');background-size:1300% auto;background-position:66.666% 0;background-repeat:no-repeat"></div>':'<div style="flex:0 0 '+z+'px;height:'+z+'px;border-radius:50%;background:#2a2230;display:flex;align-items:center;justify-content:center;font-size:'+Math.round(z*.5)+'px">🏪</div>';
const mnNo=K=>"010-****-"+String(1000+bizHash("mn"+K)%9000),mnUn=()=>story.mf?Object.keys(story.mf).reduce((a,k)=>a+(mnCan(k)&&story.mf[k].u|0),0):0;
const mnCan=K=>{const p=story.mf&&story.mf[K];return K[0]==="c"?!!(p&&p.o)||!!mnMine(K):!!(p&&p.o);},mnMine=K=>{const a=K.split(":");return crewAll().find(m=>m.k===a[1]&&(m.i||0)===(a[2]|0));};
const mnSub=I=>I.shop?I.sh+" · "+I.j:I.m?"내 "+(TM[I.c].gr?TM[I.c].gr+" 용병":"팀원"):I.c?(I.b>=0?["한강파","흑조파","서울시장"][I.b]+"에 고용된 용병":"용병"):I.kn?I.j:["한강파","흑조파","서울시장 쪽"][I.b];
function mnFill(I,t,o){const jo=(w,a,b)=>josa(w,a,b).slice(w.length),b=I.bn,S=rvS();o={n:I.tn||"이름은 비밀",a:I.a,j:I.j,b,...o};
 t=t.replace(/\{b\}(은|이|을)(?= |\?)/g,(_,c)=>josa(o.b,c,{은:"는",이:"가",을:"를"}[c]));
 t=t.replace(/\{(p|bp|j|b)\}요/g,(_,k)=>josa(String(o[k]),"이요","요"));t=t.replace(/\{(z)\}\{를\}/g,(_,k)=>josa(String(o[k]),"을","를")).replace(/\{(n|b)\}이(라고 해요|에요)/g,(_,k,c)=>josa(String(o[k]),"이","").replace(/$/,"")+(c==="에요"?(josa(String(o[k]),"1","0").endsWith("1")?"에요":"예요"):c));
 return t.replace(/\{(\w+)\}/g,(_,k)=>o[k]===undefined?"":String(o[k]));}
function mnSay(K,k,o){const I=mnI(K),L=String((MT[k]||MT.unk)[I.p]).split("|"),L2=L.length>1?L.filter(t=>t!==mnL[K]):L,t=pick(L2);mnL[K]=t;return mnFill(I,t,o);}
const mnLike=(K,v,cap)=>{const p=mnP(K);if(v>0&&cap!==undefined&&p.f>=cap)return;p.f=clamp(p.f+v,-5,10);};
function mnTrim(){const M=mnS(),k=Object.keys(M).filter(k=>!M[k].o&&!mnMine(k));if(k.length>60)k.sort((a,b)=>(M[a].t||0)-(M[b].t||0)).slice(0,k.length-60).forEach(q=>delete M[q]);}
function mnLoad(d){const o={};if(d&&typeof d==="object")for(const k of Object.keys(d).slice(0,160)){const q=d[k];if(!/^[gcs]:/.test(k)||!q||typeof q!=="object")continue;if(k[0]==="g"&&MN_P[k.slice(2)]===undefined||k[0]==="c"&&!TM[k.split(":")[1]])continue;const s=(v,n)=>v?String(v).slice(0,n):undefined;
 o[k]={f:clamp(+q.f||0,-5,10),o:q.o?1:0,q:+q.q||0,bd:clamp(q.bd|0,0,9),bl:+q.bl||0,u:clamp(q.u|0,0,99),t:+q.t||0,r:s(q.r,20),h:s(q.h,40),kd:s(q.kd,12),sp:/^[\w-]{1,20}$/.test(q.sp||"")?q.sp:undefined,m:Array.isArray(q.m)?q.m.filter(a=>Array.isArray(a)&&typeof a[1]==="string").slice(-20).map(a=>[a[0]?1:0,a[1].slice(0,300),+a[2]||0]):[]};}return o;}
const mqLoad=d=>Array.isArray(d)?d.filter(q=>q&&typeof q.q==="string"&&/^[gcs]:/.test(q.k||"")&&q.i>=-1&&q.i<6).slice(0,3).map(q=>({i:q.i|0,k:String(q.k).slice(0,60),q:q.q.slice(0,120),t:clamp(+q.t||0,3,200)})):[];
/* "보스한테 동맹하자고 전해줘" 에서 전할 말만 꺼낸다 */
const MN_WHO="(?:보스|형님|두목|대장님?|회장님?|시장님?|사장님?|주인|한강철|장천|한태석|서울시장|강유나|박건우|최하린|대표님?|윗사람|윗분|아빠|아버지)",MN_TELL=/(전해|전달|말해|말좀|얘기해|이야기해|알려|일러|말씀드려|말씀해)/;
function mnMsg(raw){
 const w=new RegExp("(?:(?:너네|너희|니네|니|네|그쪽|당신네?|느그|거기)\\s*)?"+MN_WHO+"\\s*(?:한테|에게|께|보고|더러)(?:는|도|만)?\\s*");
 let q=raw.replace(w," ").replace(/\s*(이?라고|)\s*(좀|꼭|빨리)?\s*(전해|전달\s*(좀\s*)?해|전달|말\s*(좀\s*)?해|얘기\s*(좀\s*)?해|이야기\s*(좀\s*)?해|알려|일러|말씀\s*(드려|해))\s*(줘|주라|줄래|줄 수 있|달라|주세요|주십시오|봐|라)?[^가-힣]*(요|어|어요|니|냐)?[?!.~\s]*$/,"$1").replace(/\s+/g," ").trim().replace(/^["'“”‘’]+|["'“”‘’]+$/g,"");
 q=q.replace(/^전(해|달)[^\s]*\s*(줘|주세요|주라)?\s*/,"").replace(/\s말씀?$/,"").replace(/["”’']\s*(이?라고|고)$/,"").replace(/([요까다죠지줘])라고$/,"$1").replace(/^["'“‘]+/,"").trim();const by=q;q=q.replace(/(다|자|냐|라)고$/,"$1").replace(/이라$/,"").trim();return{q,by};}
const mnWho=(I,raw)=>{const o=PH_ALIAS.findIndex(r=>r.test(raw));return o>=0?o:I.b;};
function mnRelay(K,q,raw){ /* 전해 줄지 말지는 그 사람 마음 */
 const I=mnI(K),p=mnP(K),i=mnWho(I,raw),bad=phRude(phNorm(q)),mq=story.mq||(story.mq=[]);
 if(I.own&&i===I.b)return mnSay(K,"ownB");
 if(I.mine&&i===I.b)return mnSay(K,"bossMe");
 if(i!==I.b&&!I.m&&!(I.free&&i>=0))return mnSay(K,"rlX");
 if(I.m&&i<0)return mnSay(K,"bossC");
 if(mq.some(m=>m.k===K)||mq.length>2)return mnSay(K,"rlB");
 if(p.f<=-1.5)return mnSay(K,"rlN");
 const o={b:i>=0&&i!==I.b?whoN(i):I.bn};
 if(bad&&!I.m&&Math.random()>[.12,.05,.1,.2,.35,.4,.35][I.p]+p.f*.05)return mnSay(K,"rlR",o);
 if(!bad&&!I.m){if(I.p===3&&p.f<4||[4,5,6].includes(I.p)&&p.f<1&&Math.random()<.4){const v=I.tier>3?1e6:3e5;mnQ[K]={k:"tip",q,raw,v,x:Date.now()+6e5};return mnSay(K,"rlT",{v:wonKo(v)});}
  if(Math.random()>[.9,.8,.95,.9,.75,.85,.75][I.p]+p.f*.06)return mnSay(K,"rlN");}
 return mnSend(K,i,q);}
function mnSend(K,i,q){const I=mnI(K);story.mq=story.mq||[];if(K[0]==="t"){mnE[K].nm=I.n;}
 story.mq.push({i,k:K,q,t:I.tier>=4||I.tier===0?rand(18,35):rand(30,55)});mnLike(K,.1,3);const e=q.slice(-1);
 return mnSay(K,"rlY",{q,ra:/(다|자|냐|라)$/.test(q)?"고":josa(q,"이라고","라고").slice(q.length)});}
function mnGo(M){ /* 말이 보스에게 닿았다. 답은 보스가 스스로 정한다 */
 const I=mnI(M.k);if(!I)return;const who=I.n;
 if(M.i<0){const t=/팔|사고싶|인수/.test(M.q)?pick(MN_OS):phRude(phNorm(M.q))?"그런 말 할 거면 가게에 오지 말래요.":pick(MN_O.slice(1));mnBack(M.k,t);return;}
 const S=rvS(),p=S.ph[M.i];if(!rvUp(M.i)){mnBack(M.k,mnSay(M.k,"rlF",{b:whoN(M.i)}));return;}
 const r=phReply(M.i,M.q);
 if(!p.o&&(phP[M.i]&&!["go"].includes(phP[M.i].k)||S.f[M.i]>=2&&S.g[M.i]<1)){p.o=1;p.q=0;toast("📱 "+escHtml(who)+"이(가) 말을 전하자<br><b>"+whoN(M.i)+"</b>에게서 직접 연락이 왔다",5000);}
 if(p.o){p.m.push([0,"("+who+" 편에 전한 말) "+M.q,Date.now()]);phPush(M.i,r);}
 else mnBack(M.k,mnSay(M.k,"rlD",{b:mnI(M.k).b===M.i?I.bn:whoN(M.i),r:r.replace(/<[^>]+>/g,"").replace(/[.\s]+$/,"")}));}
function mnBack(K,t){if(K[0]!=="t"&&mnCan(K))mnPush(K,t);else{const I=mnI(K);if(!I)return;mnP(K).m.push([1,t,Date.now()]);toast("🗣 <b>"+escHtml(I.n)+"</b>이(가) 사람을 보내 전했다<br>“"+escHtml(t)+"”",6200);beep(740,.06,"triangle",.04);saveGame(false);}}
function mnPush(K,t){const p=mnP(K),I=mnI(K);p.m.push([1,t,Date.now()]);if(p.m.length>20)p.m.splice(0,p.m.length-20);p.t=Date.now();p.u=(p.u|0)+1;phBadge();beep(880,.07,"square",.03);toast("📱 <b>"+escHtml(I.n)+"</b><br>"+escHtml(t),5200);saveGame(false);}
function mnInsult(K,r,live,e){
 const p=mnP(K),I=mnI(K);p.bd=(p.bd|0)+1;mnLike(K,-[0,.3,.7,.9,1.4][r]);mnQ[K]=null;
 if(I.b>=0&&!I.shop&&I.tier>=3&&K!=="g:hg-sera")rvLike(I.b,-.1);
 if(I.m&&I.m.f&&p.bd>=2&&!I.m.j)crewOrder(I.m,false);
 if(live&&e&&!e.dead&&!I.m&&I.b>=0&&I.b<2&&!I.shop&&K!=="g:hg-sera"&&player.level>=5&&!alOn(I.b)&&!(I.b===0&&story.e2==="gang")&&!inInterior&&!war&&!stBusy()&&(p.bd>1||r>2)&&Math.random()<[.12,0,.05,.05,.55,.15,.4][I.p]){ /* 얼굴을 보고 한 욕은 싸움이 된다 */
  setTimeout(()=>{if(e.dead)return;closePanel();if(e.npcId)(I.b?icRage:gangRage)(e,player);else{e._foe=player;e._foeT=0;e._pw=1;}},1300);return mnSay(K,r===4?"insP":"ins2");}
 if(p.bd>=[5,4,4,4,3,4,3][I.p]){p.bd=0;p.bl=Date.now()+(I.m?12e4:4e5);return mnSay(K,"bl");}
 return mnSay(K,r===4?"insP":r===3?"insT":p.bd>1?"ins2":"ins");}
function mnHuh(K,k){const n=mnNg[K]=(mnNg[K]||0)+1;if(n>=4){mnNg[K]=2;mnLike(K,-.15);return mnSay(K,"nag2");}return mnSay(K,k==="gib"?"gib":n>1?"nag":"unk");}
function mnReply(K,text,live,e){const n=mnNg[K]|0,r=mnRead(K,text.trim(),live,e);if((mnNg[K]|0)===n)mnNg[K]=0;const p=mnP(K);p.t=Date.now();return r;}
function mnRead(K,raw,live,e){
 const I=mnI(K),p=mnP(K),t=phNorm(raw),has=r=>r.test(t),f=p.f,mad=f<=-1.5,fr=f>=4,say=(k,o)=>{mnLike(K,.08,2.5);return mnSay(K,k,o);},Q=mnQ[K]&&Date.now()<mnQ[K].x?mnQ[K]:null;
 const yes=/^(응|어|ㅇㅇ|ㅇㅋ|웅|그래|좋아|좋다|콜|ok|오케이|네|넵|예|알겠|알았|줄게|낼게)/.test(t)&&t.length<14,no=/^(아니|아냐|싫|안해|됐어|됐다|노|ㄴㄴ|필요없|그만|다음에|나중에)/.test(t);
 const rel=(MN_TELL.test(t)||has(/전달|전해/))&&(has(/전해|전달/)||new RegExp(MN_WHO+"(한테|에게|께|보고|더러)").test(t));
 if(rel){const m=mnMsg(raw);if(phNorm(m.q).length<2){mnQ[K]={k:"what",raw,x:Date.now()+6e5};return mnSay(K,"rlQ");}return mnRelay(K,m.q,raw);}
 if(Q&&Q.k==="what"&&!no){mnQ[K]=null;return mnRelay(K,mnMsg(raw).q||raw,Q.raw);}
 {const r=phRude(t);if(r)return mnInsult(K,r,live,e);}
 if(/^[ㄱ-ㅎㅏ-ㅣ]{3,}$/.test(t)&&!/^[ㅋㅎㅠㅜㅇㄴ]+$|^ㄱㅅ|^ㅂㅂ|^ㅈㅅ/.test(t)||/^[a-z]{5,}$/.test(t)&&!/hello|thank|sorry|please/.test(t)||/^(.)\1{4,}$/.test(t)&&!/^[ㅋㅎㅠㅜ]/.test(t))return mnHuh(K,"gib");
 if(Q&&Q.k==="tip"){if(yes){mnQ[K]=null;if(player.money<Q.v)return mnSay(K,"poor");player.money-=Q.v;updateHUD();mnLike(K,.3);return mnSend(K,mnWho(I,Q.raw),Q.q);}if(no){mnQ[K]=null;return mnSay(K,"no");}}
 if(has(/미안|죄송|사과(해|할|하|드|합)|ㅈㅅ|잘못했|용서|화풀/)){if(!(p.bd>0)&&f>-1)return mnSay(K,"sorry0");if(Math.random()<.65){p.bd=0;p.f=Math.max(p.f,-.5);return mnSay(K,"sorry");}return mnSay(K,"sorryN");}
 {const v=phWon(raw);if(v>=1e4&&has(/줄게|줄께|보낼|보내줄|선물|송금|입금|드릴|드려|받아|보너스|용돈|팁|가져/)){if(player.money<v)return mnSay(K,"poor");player.money-=v;updateHUD();sCoin();p.bd=0;mnLike(K,clamp(Math.log10(v/1e4)*.6,.2,2.4));saveGame(false);return mnSay(K,"gift");}}
 /* 내 용병에게 시키기 */
 if(I.m){const m=I.m,od=has(/따라와|따라다|이리와|이리로|일로와|여기로|나한테와|내옆|와줘|와라|와봐|도와줘|도와주|구해줘|살려줘/)?"F":has(/공격|처리해|제거|없애|죽이고|손봐|혼내줘|잡아와/)?"A":has(/돌아와|철수|작전그만|취소/)?"R":has(/순찰|지켜|기다려|거기있어|가있어|대기|따라오지|가봐|돌아가/)?"P":has(/쉬어|쉬게|휴가|쉴래/)?"S":"";
  if(od){if(p.bl>Date.now()||p.bd>1&&Math.random()<.5)return mnSay(K,"odQ");if(m.r>0)return mnSay(K,"odX");const bn=hgOf().bn.includes(m);if(bn)return mnSay(K,od==="S"?"yes":"odB");
   if(od==="R"){const M=m.j&&opOf(m);if(M){opRecall(M);return mnSay(K,"odR");}crewOrder(m,true);return mnSay(K,m.f?"odF":"odN");}
   if(od==="F"){if(m.j){const M=opOf(m);if(M)opRecall(M);return mnSay(K,"odR");}if(!m.f&&crewFol().length>=TM_FOL)return mnSay(K,"odN");crewOrder(m,true);return mnSay(K,"odF");}
   if(od==="P"){if(!m.j)crewOrder(m,false);return mnSay(K,"odP");}
   if(od==="S"){if(m.j||!crewSwap([m],[],-1))return mnSay(K,"tm");return mnSay(K,"odS");}
   if(m.j)return mnSay(K,"do_");setTimeout(()=>openOps([m],()=>openMerc()),1500);return mnSay(K,"odA");}
  if(has(/힘들|피곤|괜찮니|고생|수고/))return say("tm");}
 /* 가게 */
 if(I.shop){const z=I.z;
  if(has(/알바|일자리|채용|사람구|뽑/)&&has(/구해|구하|할래|시켜|있어|뽑|하고싶|자리/))return say("part");
  if(z&&has(/가게.*(팔|살래|사고싶|넘겨|인수)|팔생각|인수|(팔아|넘겨)(줘|라)/))return I.own?say("sellO",{v:wonKo(bizAsk(z))}):I.mine?say("bossMe"):say("sellW",{b:I.w[0]});
  if(has(/매출|장사|손님많|얼마벌|잘돼|잘되|잘팔/))return I.mine&&z?say("salesM",{v:wonKo(bizRound(z.v*BIZ_KIND[z.k][2]))}):say("sales");
  if(has(/몇시|영업|언제열|언제닫|문열/)){const s=p.kd?shopHours(p.kd,z?z.n:""):null;return say("hours",{t:s?s.label:"늦게"});}
  if(has(/깎아|할인|싸게|서비스|공짜/))return say("disc");if(has(/추천|메뉴|뭐가맛|맛있|뭐팔|뭐가좋/))return say("menu",{h:I.sh});}
 if(has(/보스|형님|두목|사장|주인|회장|시장님|아빠|아버지|대장/)&&!(I.b===1&&/^형님$/.test(t))){
  if(I.m)return say("bossC");if(I.shop)return I.own?say("ownB"):I.mine?say("bossMe"):say("bossS",{b:I.w[0]||"비밀"});
  if(has(/번호|연락처|전화/))return say("rlN");if(I.b<0)return say("boss",{b:"그분"});if(has(/어디|어딨|있어|계셔|만나/))return say(mad?"rlN":"bossW",{bp:phPlace(I.b)});
  return say(f>=3&&!mad?"bossF":"boss",{do:RV_DOT[rvS().d[I.b]]||"쉬는 중",w:phShort(bvWorth(I.b))});}
 if(has(/번호|연락처|전화번|폰번/)&&!has(/몇번/))return K[0]==="t"?mnSay(K,"no_"):p.o||I.m?mnSay(K,"yes"):mnAsk(K);
 if(has(/내밑|우리팀|우리쪽|스카우트|스카웃|넘어와|배신|내부하|같이일|나랑일|이직/))return I.m?say("bossC"):say(I.shop?"hireS":"hire");
 if(has(/빌려|꿔줘|돈좀|돈줘|용돈/))return say("money");
 if(has(/친구|친하게/)){if(!mad&&f>=1.2&&Math.random()<.7){mnLike(K,.8,6);return mnSay(K,"friend");}return say("friendN");}
 if(has(/붙자|싸우자|싸울래|덤벼|결투|한판|맞짱/))return say("fight");
 if(has(/주식|종목|투자|코인|떡상/))return say("stk");
 if(has(/내이름|나누구|내가누구/)&&I.mine)return say("meMine");
 if(has(/이름|누구|정체/)){if(!I.kn&&K[0]==="g"){if(!mad&&Math.random()<.5+f*.1){nameKnownIds.add(K.slice(2));return say("name");}return say("nameN");}return say(I.tn?"name":"nameN");}
 if(has(/몇살|나이|연세/))return say("age");if(has(/무슨일해|직업|일이뭐|뭐하는사람|무슨일하/))return say("job");
 if(has(/날씨|비와|비오|눈와|눈오|춥|추워|덥|더워/))return say("wx");if(has(/밥|먹었|배고|점심|저녁|아침|맛집|식사|술|커피/))return say("eat");
 if(has(/잘자|졸려|잠|자니|자냐/))return say("sleep");if(has(/사랑|좋아해|사귀|결혼|데이트/)&&!has(/뭐좋아/))return say("love");
 if(has(/멋있|멋져|최고|대단|존경|짱|잘하|훌륭|예쁘|이쁘|잘생|착하/)){mnLike(K,.1,4);return say("nice");}
 if(has(/고마|감사|땡큐|ㄱㅅ|수고|고생/))return say("ty");if(has(/잘가|잘있|끊|바이|안녕히|이만|다음에봐|나중에봐|또올|ㅂㅂ/))return say("bye");
 if(has(/어디|위치|어딨/))return say("where",{p:mnAt(K,I)});
 if(has(/뭐해|뭐하|뭐함|모해|머해|바빠/))return say("do_");if(has(/잘지|어때|요즘|별일|괜찮|근황|힘들/))return say("how");
 if(has(/안녕|하이|ㅎㅇ|헬로|여보세요|반가|저기|있잖|야$|누나|언니|오빠|^형님?$|^형아/))return say(mad?"hiM":fr?"hiF":"hi");
 if(/^[ㅋㅎ]+$/.test(t))return say("lol");if(has(/왜/))return say("why");if(yes)return say("yes");if(no)return say("no");return mnHuh(K,"unk");}
const mnAt=(K,I)=>{if(I.shop)return I.sh;const id=K.slice(2),e=enemies.find(e=>!e.dead&&(K[0]==="g"?e.npcId===id:mnKey(e)===K));if(e)return mkZone(e.x,e.y);return I.m&&I.m.z>=0&&GANG_ZONES[I.m.z]?GANG_ZONES[I.m.z][0]:["한강물산","인천","시청","","",""][I.b]||"서울";};
function mnAsk(K){const p=mnP(K),I=mnI(K);if(p.q&&Date.now()-p.q<3e5&&Date.now()>p.q)return mnSay(K,"noW");
 if(p.f>-1.5&&Math.random()<[.4,.5,.6,.5,.45,.5,.3][I.p]+p.f*.12){p.o=1;p.q=0;p.t=Date.now();if(K[0]==="g")nameKnownIds.add(K.slice(2));mnLike(K,.3);sCoin();toast("📱 <b>"+escHtml(mnI(K).n)+"</b>의 번호를 받았다<br><b>휴대폰</b>에서 문자를 보낼 수 있다",4600);saveGame(true);return mnSay(K,"noY");}
 p.q=Date.now();mnLike(K,.2,3);return mnSay(K,"no_");}
function openMan(K,live,e){
 const I=mnI(K),p=I&&mnP(K);if(!I)return;p.u=0;phLive=null;const tmp=[];phTmp=tmp;const M=()=>live?tmp:p.m;phBadge();mnTrim();const id="m"+K+(live?1:0);if(live&&e){e.vx=e.vy=0;}
 openPanel((live?'<button class="panelX" id="uiClose" aria-label="닫기">✕</button>':phBar())+'<div id="phBox"><div class="phTop">'+(live?"":'<button id="phBk" type="button" aria-label="뒤로">‹</button>')+mnFace(I,42)+'<div><b>'+escHtml(I.n)+'</b><small style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+escHtml(live?mnSub(I):mnNo(K)+" · "+mnSub(I))+'</small></div>'+(live?"":'<button class="panelX" id="uiClose" aria-label="닫기">✕</button>')+'</div><div id="phLog" aria-live="polite"></div><div id="phChip"></div><form id="phForm"><input id="phIn" type="text" maxlength="120" enterkeyhint="send" autocomplete="off" placeholder="하고 싶은 말을 쓰기" aria-label="하고 싶은 말"><button class="dBtn gold" type="submit">'+(live?"말하기":"보내기")+'</button></form></div>');if(!live)phSkin();
 const draw=w=>{const L=$("phLog");if(!L||L._i!==id)return;L.innerHTML=M().map(m=>'<div class="phM'+(m[0]?"":" me")+'"><span>'+escHtml(m[1])+'</span>'+(m[2]&&!live?'<small>'+phTime(m[2])+'</small>':"")+'</div>').join("")+(w?'<div class="phM"><span class="phW">· · ·</span></div>':"");L.scrollTop=L.scrollHeight;
  const J=mnI(K)||I,Q=mnQ[K]&&Date.now()<mnQ[K].x&&mnQ[K].k==="tip"&&!w?mnQ[K]:null,C=Q?[wonKo(Q.v)+" 주기","안 준다"]:J.m?["따라와","순찰해","돌아와","힘들지 않아?"]:J.shop?[J.own||J.mine?"장사 어때?":"사장님 누구야?","몇 시까지 해?",p.o?"뭐 해?":"번호 알려 줘"]:[J.bn+"한테 전해 줘",J.bn+" 요즘 어때?",p.o||K[0]==="t"?"뭐 해?":"번호 알려 줘"];
  $("phChip").innerHTML=C.map((c,k)=>'<button type="button" class="dBtn'+(Q&&!k?" gold":"")+'">'+escHtml(c)+'</button>').join("");$("phChip").querySelectorAll("button").forEach((b,k)=>b.onclick=()=>send(Q?k?"아니, 됐어":"그래, 좋아":C[k]));};
 $("phLog")._i=id;
 const note=t=>{const c=$("phChip");if(c)c.innerHTML='<small style="opacity:.7">'+t+'</small>';};
 const send=t=>{t=t.replace(/\s+/g," ").trim().slice(0,120);if(!t||mnBz>Date.now())return;const now=Date.now(),A=M(),J=mnI(K);if(!J)return;A.push([0,t,now]);if(A.length>20)A.splice(0,A.length-20);
  if(!live&&!J.up){draw();saveGame(false);note("지금은 답이 없다");return;}
  if(p.bl>now&&!/미안|죄송|사과|용서|줄게|선물|잘못/.test(t)){draw();saveGame(false);note(live?"고개를 돌리고 대답하지 않는다":"답을 하지 않는다");return;}
  const r=mnReply(K,t,live,e);if(/미안|죄송|사과|용서|줄게|선물|잘못/.test(t)&&!(p.bd>0))p.bl=0;const w=live?500:clamp(500+r.length*28,800,2200);mnBz=now+w;draw(true);
  setTimeout(()=>{mnBz=0;A.push([1,r,Date.now()]);if(A.length>20)A.splice(0,A.length-20);beep(740,.06,"triangle",.04);const L=$("phLog"),on=L&&L._i===id&&$("uiPanel").style.display==="flex";if(on)draw();else if(!live){p.u++;phBadge();toast("📱 <b>"+escHtml(J.n)+"</b><br>"+escHtml(r),4600);}saveGame(false);},w);};
 if(live)tmp.push([1,mnSay(K,p.f<=-1.5?"hiM":p.f>=4?"hiF":"hi"),0]);
 $("uiClose").onclick=closePanel;if($("phBk"))$("phBk").onclick=openPhone;$("phForm").onsubmit=v=>{v.preventDefault();const q=$("phIn"),x=q.value;if(mnBz>Date.now())return;q.value="";send(x);};draw();if(!isTouch())$("phIn").focus();}
/* 실내에서 말을 건 사람이 가게 주인이나 직원이면 열쇠를 준다 */
function mnShop(n){const d=inInterior;if(!d||!d.shopKey||/^(home|zoo|bank|police|prison|hospital)$/.test(d.kind)||n._sly||n.hostileKind||n.rival)return null;const R=/직원|점원|매니저|알바|주인|사장|점장|정비사|셰프|요리|바리스타|주방/;if(!(R.test(n.role||"")))return null;
 const s=d.shopKey.split("|"),z=bizGet(bizKey(+s[s.length-2],+s[s.length-1]));if(!z||z.gold)return null;const L=interiorNPCs.filter(q=>R.test(q.role||"")&&!q._sly&&!q.hostileKind),i=((d.floor||1)-1)*10+L.indexOf(n),K="s:"+z.id+":"+i,p=mnP(K);p.r=(n.role||"직원").replace(/ 알바생$/," 알바").slice(0,20);p.h=bvNm(z.n);p.kd=d.kind;p.sp=n.sprite&&/^[\w-]+$/.test(n.sprite)?n.sprite:undefined;p.t=Date.now();return K;}
function mnList(){ /* 휴대폰 목록 */
 const M=mnS(),A=Object.keys(M).filter(k=>mnCan(k)&&k[0]!=="c"||M[k].o&&!mnMine(k)&&mnI(k)),C=crewAll().map(m=>"c:"+m.k+":"+(m.i||0)),row=K=>{const I=mnI(K);if(!I)return"";const p=M[K]||{m:[],u:0},m=p.m[p.m.length-1];return'<button class="dBtn" data-mn="'+escHtml(K)+'" style="display:flex;align-items:center;gap:11px;text-align:left">'+mnFace(I,46)+'<span style="flex:1;min-width:0"><b>'+escHtml(I.n)+'</b> <small style="opacity:.6">'+escHtml(mnSub(I))+'</small><br><small style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.8">'+(m?(m[0]?"":"나: ")+escHtml(m[1]):"아직 나눈 문자가 없다")+'</small></span>'+(p.u?'<i class="phDot">'+p.u+'</i>':"")+'</button>';},
 by=(a,b)=>((M[b]||{}).t||0)-((M[a]||{}).t||0),sec=(t,L)=>L.length?'<div style="color:#fff;font-weight:bold;margin:12px 4px 5px;font-size:14.5px;text-shadow:0 1px 2px rgba(0,30,80,.6)">'+t+'</div>'+L.sort(by).map(row).join(""):"";
 return sec("조직 사람",A.filter(k=>k[0]!=="s"))+sec("가게 사람",A.filter(k=>k[0]==="s"))+sec("내 팀",[...new Set(C)]);}
function mnTick(dt){
 const q=story.mq;if(q&&q.length&&!player.dead&&!($("phIn")&&$("uiPanel").style.display==="flex"))for(const M of q.slice()){if((M.t-=dt)<=0){story.mq=story.mq.filter(o=>o!==M);mnGo(M);break;}}
 if((mnV-=dt)<=0){mnV=5;const S=rvS(),pl=hgOf().pl,fr=b=>Object.keys(mnS()).filter(k=>k[0]!=="s"&&mnS()[k].o&&mnS()[k].f>=3.5&&!mnMine(k)&&(I=>I&&I.b===b&&I.up)(mnI(k)));
  const tp=pl&&hgOf().o[pl.i]==="my"?["T"+pl.f+pl.i,RVF.indexOf(pl.f),"tipT",{z:GANG_ZONES[pl.i][0]}]:S.vs&&S.vs.i<3&&S.vs.k!=="law"?["V"+S.vs.i,S.vs.i,"tipV",{}]:null;
  if(!tp)mnTip="";else if(tp[0]!==mnTip){mnTip=tp[0];const L=fr(tp[1]);if(L.length&&Math.random()<.7){const K=pick(L);mnPush(K,mnSay(K,tp[2],tp[3]));}}} /* 친한 사람은 자기 보스 몰래 귀띔해 준다 */
 if((mnT-=dt)<=0){mnT=rand(900,1600);if(player.dead||player.jailed||player.prison||wanted>0||race||war||$("uiPanel").style.display==="flex")return;
  const M=mnS(),L=Object.keys(M).filter(k=>mnCan(k)&&M[k].f>=1&&!(M[k].u>1)&&!(M[k].bl>Date.now())&&(I=>I&&I.up)(mnI(k)));if(L.length){const K=pick(L),I=mnI(K);mnPush(K,mnSay(K,I.m?"pingC":I.shop?"pingS":"ping",{z:mnAt(K,I)}));}}}
