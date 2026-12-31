/* ===== 욕을 들었을 때 =====
   사람마다 참는 정도와 갚는 방식이 다르다. 한 번에 한 사람만 찾아오고, 한 번 다녀가면 한동안 다시 오지 않는다.
   go 욕 한 번에 참지 못할 확률 · tm 움직이기까지 초 · w 갚는 방식(me 직접 온다 men 사람을 보낸다 plot 말없이 뒤에서 갚는다 law 고소한다) · sorry 사과를 받아 줄 확률 · max 이만큼 욕하면 연락을 끊는다
   한강철 점잖고 참을성이 많다 · 장천 말없이 갚는다 · 한태석 법으로 갚는다 · 강유나 손익만 따진다 · 박건우 욱한다 · 최하린 바로 달려온다 */
const TMP=[{go:.1,tm:[80,170],w:{men:1},sorry:.8,max:5},{go:.26,tm:[110,260],w:{men:1.2,plot:1},sorry:.35,max:3},{go:.28,tm:[60,150],w:{law:1.6,plot:.5},sorry:.45,max:3},{go:.16,tm:[110,240],w:{plot:1.3,me:.4},sorry:.6,max:3},{go:.38,tm:[40,90],w:{me:1},sorry:.45,max:5},{go:.55,tm:[20,50],w:{me:1},sorry:.75,max:7}];
Object.assign(BT,{
insJ:["허허, 자네니까 봐주네.","친하다고 막말하니. 한 번만이다.","자네 농담은 늘 거칠군.","너니까 참는 거야.","야, 말 좀 곱게 해.","뭐래! 너나 잘해."],
ins2:["두 번째일세. 사람이 말로 다치면 그 값을 치르는 법이네.|젊은 사람이 말을 그렇게 하면 쓰나. 그만하게.","또 하니. 세고 있다.|계속해 봐라. 다 적어 둔다.","두 번이나 그러면 실수가 아니지.|지금 이 대화, 보관하고 있네.","말끝마다 욕이네. 너랑은 거래 끝이야.|욕값까지 얹어서 받을 거야.","입 닫아라. 진짜 간다.|내가 만만하냐.","너 진짜 혼난다.|하지 말라고 했지!"],
insT:["나를 죽이겠다? 그런 말 하던 사람 중에 남은 사람이 없네.","죽인다는 놈치고 직접 오는 놈 못 봤다.","협박이군. 그 말은 무겁네.","협박도 돈이 되는 거 알아? 합의금.","죽여? 네가? 나를?","할 수 있으면 해 봐!"],
insP:["부모 이야기는 하는 게 아니네. 선을 넘었어.","가족 얘기는 하지 말았어야지.","가족까지 들먹이다니. 실망이군.","가족은 건드리지 마.","방금 부모님 얘기했냐. 넌 끝났다.","가족 욕은 진짜 못 참아."],
trash:["없는 자리에서 남 욕은 하지 않네.|{o}도 제 나름의 사정이 있겠지.","{o}? 그건 맞는 말이다.|내 앞에서만 해라. 돌고 돈다, 말은.","공식적으로는 동의할 수 없네. 공식적으로는.|{o} 이야기라면 듣고는 있네.","동감이야. 근데 돈은 안 되네.|{o}한테 직접 말해 봐. 재밌겠다.","내 말이. {o}, 나도 별로야.|그건 인정.","ㅋㅋㅋ {o} 들으면 화내겠다.|나는 {o}{랑} 붙어 보고 싶던데."],
goMe:["","","","알겠어. 내가 직접 갈게.","어디냐. 됐다, 내가 찾는다. 꼼짝 말고 있어.|기다려라. 지금 간다.","지금 갈게. 도망가지 마!|딱 기다려. 나 지금 나갔어."],
goMen:["자네한테 예의를 가르칠 사람을 보내겠네.|말로는 안 되겠군. 우리 식구가 찾아갈 걸세.","그래.|알았다. 거기 있어라.","","","",""],
goPlot:["","그래. 오늘은 여기까지 하자.|알았다.","알겠네. 좋은 하루 보내게.","그래, 알겠어. 나중에 계산하자.|응. 기억해 둘게.","",""],
goLaw:["","","모욕죄라는 게 있네. 변호사와 이야기하게.|이 문자는 증거로 쓰겠네.","","",""],
visY:["알았네. 사람은 물렸네. 다음에는 말을 가려 하게.","이번 한 번만 넘어간다. 두 번은 없다.","사과를 받아들이지. 없던 일로 하겠네.","알았어. 이번만이야.","…됐다. 가던 길 돌렸다. 다음엔 없어.","진짜지? 그럼 안 갈게!"],
visX:["이미 사람이 나갔네. {v}을 보내면 돌아오라고 하지.","늦었다. {v} 보내면 생각해 본다.","말로 끝날 일이 아니군. 합의금은 {v}일세.","말로만? {v} 보내. 그럼 없던 일로 해 줄게.","늦었어. {v} 보내든가, 거기 있든가.","싫어! {v} 주면 봐줄게."],
nag:["무슨 말인지 도통 모르겠군. 천천히 다시 말해 보게.|혹시 다른 사람에게 보낼 말이었나?","무슨 소리냐. 또박또박 말해라.|술 먹었니.","무슨 말인지 모르겠네. 정리해서 다시 보내게.|요점이 무엇인가.","무슨 소리야, 아까부터.|나 바빠. 알아듣게 말해.","아까부터 무슨 소리야.|답답하네. 똑바로 말해.","무슨 말이야? 하나도 모르겠어!|아 답답해. 다시!"],
nag2:["늙은이를 놀리는 건가. 할 말이 없으면 그만하세.","장난치니. 내 시간 비싸다.","시간 낭비로군. 용건이 생기면 연락하게.","장난할 거면 끊어. 시간당 받는다, 나.","야, 장난하냐? 짜증 나게 하지 마라.","아 진짜! 장난치지 마, 화난다!"],
gib:["글자가 깨진 것 같네.|손이 미끄러졌나?","글자도 못 쓰니.|이게 뭐냐.","암호인가? 알아볼 수 없군.|잘못 보낸 것 같네.","뭐야, 이건. 잘못 눌렀어?|한국말로 해.","뭐라고 친 거야.|고양이가 밟았냐.","ㅋㅋ 뭐라고 쓴 거야?|못 읽겠어!"],
won:["이제 말의 무게를 알았으면 하네.","이제 입조심해라.","","봤지? 다음엔 더 비싸.","내가 간다고 했지. 앞으로 말조심해.","내가 이겼다! 이제 욕하지 마."]});
let vsC=[0,0,0,0,0,0],vsA=null,phU=[0,0,0,0,0,0];
/* 욕인지 가린다: 0 아니다 1 가벼운 말 2 심한 욕 3 협박 4 가족 욕 */
function phRude(t){
 t=t.replace(/시발점|시발역|시발택시|다시발|(불|촛불|전기|화면|폰)[이가은]?꺼져|새끼(손|발|고양|강아|줄|돼지)|죽여(주[네는]|준다|줘요)|돼지(고기|국밥|갈비|저금|꿈)|위기가?닥쳐|\d등신/g,"");
 if(/느금|니애미|네애미|니애비|네애비|니엄마|느그(엄마|아빠|애미)|애미없|애비없|패드립/.test(t))return 4;
 if(/죽여|죽인|죽일|죽을래|죽고싶|뒤질|뒤져라|뒤진다|묻어버|가만안둬|가만안두|패버|때려죽|담가버/.test(t))return 3;
 if(/씨발|시발|씨바|시바알|씹|ㅅㅂ|ㅆㅂ|ㅆㅃ|개새|개색|개세|새끼|색갸|병신|븅신|ㅂㅅ|ㅄ|지랄|ㅈㄹ|좆|좃같|ㅈ같|닥쳐|닥치|ㄷㅊ|꺼져|ㄲㅈ|엿먹|미친(놈|년|새|것)|미친$|또라이|돌아이|쌍놈|썅|개같|개소리|쓰레기|fuck|shit/.test(t))return 2;
 if(/멍청|바보|찐따|등신|찌질|한심|호구|양아치|재수없|못생|못난|꼴통|허접|사기꾼|돼지|꼰대|늙은이|노인네|역겨|밥맛|쫄보|겁쟁|쫄았|메롱|거지같|구려|극혐|입냄새/.test(t))return 1;return 0;}
const vsBusy=()=>player.dead||player.jailed||player.prison||inInterior||inStation||player.inCar||stealthT>0||wanted>0||war||clash||rvG||turfBusy()||nearMyHome(player.x,player.y,800)||$("uiPanel").style.display==="flex";
function phInsult(i,r,raw){ /* 욕을 들은 사람의 반응 */
 const S=rvS(),T=TMP[i],f=S.f[i],n=++phBad[i],live=phLive===i,e=bvBody(i),say=k=>{phP[i]=null;return phSay(i,k);};
 const o=PH_ALIAS.findIndex((q,j)=>j!==i&&q.test(raw));if(o>=0&&!PH_ALIAS[i].test(raw)&&r!==3){phBad[i]--;rvLike(i,.1);return phSay(i,"trash",{o:whoN(o)});}
 if(f>=4&&r<=2&&n<=2){rvLike(i,-.4);return say("insJ");}
 rvMad(i,[0,.15,.3,.45,.6][r]);if(alOn(i)&&r>=2&&Math.random()<.5){S.al[i]=0;if(jr&&jr.i===i)jrStop();rvLike(i,-1);return say("alBrk");}rvLike(i,-[0,.3,.7,.9,1.3][r]);
 const p=T.go*[0,.55,1,1.25,1.7][r]+(n-1)*.14+S.g[i]*.04-Math.max(0,f)*.06;
 if(player.level>=5&&!S.vs&&!(vsC[i]>timeNow)&&Math.random()<p){
  if(live&&e&&!stBusy()&&!(i!==2&&homeTruce(e))){ /* 얼굴을 보고 욕했다 */
   if(i>2&&(i!==3||Math.random()<.4)){e._hs={v:true,t:timeNow+300};vsC[i]=timeNow+420;setTimeout(()=>{if(e.dead)return;closePanel();e._playerHitT=timeNow;e.goal="fight";e.aggro=true;},1400);return say("fightNow");}
   if(i<2&&!(i===0&&story.e2==="gang")){vsC[i]=timeNow+420;setTimeout(()=>{if(e.dead)return;closePanel();(i?icRage:gangRage)(e,player);},1600);return say(n>1?"ins2":"ins");}}
  let q=Math.random()*Object.values(T.w).reduce((a,b)=>a+b,0),k=Object.keys(T.w)[0];for(const c in T.w)if((q-=T.w[c])<=0){k=c;break;}
  if(!(k==="men"&&i===0&&story.e2==="gang")){S.vs={i,k,t:rand(...T.tm),a:0};return say({me:"goMe",men:"goMen",plot:"goPlot",law:"goLaw"}[k]);}}
 if(n>=T.max&&!live){phBad[i]=0;S.ph[i].bl=Date.now()+6e5;return say("block");}
 return say(r===4?"insP":r===3?"insT":n>1?"ins2":"ins");}
const vsSpot=()=>{let q=null;for(let n=0;n<14;n++){const p=gangSpot(player.x,player.y,540,800);if(!p)continue;if(lineOfSight(p.x,p.y,player.x,player.y))return p;q=q||p;}return q;}; /* 건물에 막히지 않은 쪽에서 걸어온다 */
function vsTick(dt){ /* 찾아오기로 한 사람 */
 const S=rvS(),V=S.vs;
 if(vsA&&!player.dead)vsA.t-=dt;if(vsA&&vsA.t<=0)vsA=null;
 if(vsA&&player.dead){const i=vsA.i;vsA=null;rvMad(i,-1);if(S.ph[i].o&&S.ph[i].bl<Date.now()&&BT.won[i])setTimeout(()=>phPush(i,phSay(i,"won")),9000);}
 if(vsA&&!vsA.s){const e=vsA.e;if(e.dead||!enemies.includes(e))vsA.s=1;else if(dist(e,player)<330){vsA.s=1;floater(e.x,e.y-112,vsA.l,"#ffd9d9");toast(vsA.m,4600);beep(110,.3,"sawtooth",.05);if(vsA.i>2)e.thinkT=0;}}
 if(vsA&&!vsA.s&&(vsA.q=(vsA.q||0)+dt)>2.5){vsA.q=0;for(const e of vsA.L){const d=dist(e,player);if(!e.dead&&(e._foe===player||e.goal==="fight")&&d>300&&d<1100&&e._vd!==undefined&&e._vd-d<60&&!inView(e.x,e.y,50)){const p=vsSpot();if(p){e.x=p.x;e.y=p.y;e.vx=e.vy=0;}}e._vd=dist(e,player);}} /* 길이 막혀 못 오면 돌아서 온다 */
 if(!V)return;V.a+=dt;if((V.t-=dt)>0)return;V.t=3;const i=V.i;
 if(V.a>1500||!rvUp(i)||S.f[i]>=4||alOn(i)){S.vs=null;return;}
 const end=()=>{S.vs=null;vsC[i]=timeNow+600;saveGame(false);};
 if(V.k==="law"){if(player.dead||player.jailed||player.prison||$("uiPanel").style.display==="flex"||mode!=="play")return;const v=Math.min(player.money,Math.max(3e5,Math.min(5e6,Math.floor(player.money*.01/1e4)*1e4)));player.money-=v;end();updateHUD();rvMad(i,-.5);toast("⚖ <b>모욕죄로 고소당했다</b><br>서울시장에게 보낸 욕설 때문에 벌금 <b>"+wonKo(v)+"</b>을 냈다",5600);return;}
 if(vsBusy())return;
 if(V.k==="plot"){if(!rvPlot(undefined,i)){if(i===1)V.k="men";else end();return;}end();rvMad(i,-.5);return;}
 const near=(e,q)=>{if(dist(e,player)<q)return true;if(inView(e.x,e.y,60))return false;const p=vsSpot();if(!p)return false;e.x=p.x;e.y=p.y;e.vx=e.vy=0;return true;};
 if(V.k==="me"){const e=rvE(i);if(!e||!bvCalm(e)||e._st||e.hp<e.maxhp*.5||!near(e,820))return;end();e._hs={v:true,t:timeNow+300};e.goal="fight";e.aggro=true;e.goalT=40;e.thinkT=25;
  vsA={i,e,L:[e],t:200,l:pick([["욕값 받으러 왔어"],["아까 뭐라고 했냐","찾았다"],["찾았다!","아까 그 말, 다시 해 봐"]][i-3]),m:"😠 <b>"+josa(whoN(i),"이","가")+" 찾아왔다!</b><br>내가 욕한 것 때문이다"};return;}
 const ids=i?["ic-1","ic-2"]:["hg-n1","hg-n2","hg-n3","hg-m1","hg-m2"].filter(id=>gangOut(id)||gangFree(id)).slice(0,2),L=[];
 for(const id of ids){if(gangRest(id)||gangThrall(id))continue;let e=i?guardOut(id):gangOut(id);if(e&&(e._foe||e._cl||e.charmedT>0||e._st))continue;if(e){if(!near(e,820))continue;}else{const a=L[0],p=a?{x:a.x+46,y:a.y+14}:vsSpot();if(!p)break;e=i?makeGuard(id,p.x,p.y):makeGang(id,p.x,p.y);collide(e,14);enemies.push(e);}L.push(e);}
 if(!L.length){if(V.a>600)end();return;}end();L.forEach(e=>{e._foe=player;e._foeT=0;e._pw=1;});
 vsA={i,e:L[0],L,t:200,l:i?pick(["네가 입이 험한 놈이구나","형님이 보내셨다"]):pick(["보스께서 보내셨습니다","말씀이 지나치셨습니다"]),m:"😠 <b>"+(i?"흑조파":"한강파")+" 사람들이 찾아왔다!</b><br>"+whoN(i)+"에게 욕한 것 때문이다. 멀리 벗어나면 더 쫓지 않는다"};}
