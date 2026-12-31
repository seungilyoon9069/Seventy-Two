/* ===== 동맹과 합동 공격 =====
   story.rv.al [나와의 동맹이 남은 초]. 받아들일지, 거절할지, 돈을 달라고 할지, 언제 깰지는 저마다 형편을 보고 스스로 정한다 */
Object.assign(BT,{
alY:["좋네. 당분간 자네와 나는 한편일세.","좋다. 배신하면 바다에 던진다.","나쁘지 않은 제안이군. 협력하지.","좋아. 서로 이득일 때까지는.","그래, 같이 가자. 등은 맡긴다.","좋아! 이제 우리 편이다!"],
alYet:["이미 한편 아닌가.","이미 손잡았다. 까먹었니.","우리는 이미 협력 중이네.","벌써 했잖아.","이미 같은 편이잖아.","우리 이미 한편이야!"],
alPay:["말만으로는 식구들을 설득 못 하네. {v}이면 이야기가 되지.","공짜로는 안 한다. {v} 내라.","성의가 필요하네. {v}이면 생각해 보지.","조건 있어. {v}. 그럼 손잡을게.","{v} 내면 믿어 볼게.","음… {v} 주면 할게!"],
noMad:["자네가 한 일을 생각하면 어림없네.","네가 한 짓이 있는데 손을 잡자고?","지난 일부터 정리하고 오게.","나한테 한 짓은 잊었어? 싫어.","웃기지 마. 너랑은 안 해.","싫어! 아직 화났거든."],
noWeak:["자네는 아직 힘이 모자라네. 더 커서 오게.","약한 놈이랑 손잡아서 뭐 하니.","지금 자네와 손잡아서 얻을 게 없군.","솔직히 지금 너는 도움이 안 돼.","좀 더 세지면 다시 말해.","너 약하잖아. 더 세지면!"],
noBig:["자네는 이미 너무 컸어. 나까지 잡아먹을 셈인가.","네가 제일 큰데 내가 왜 밀어주니. 다음은 나겠지.","요즘 자네 세력이 신경 쓰이던 참이네. 거절하지.","네가 더 커지면 내가 곤란해.","너 요즘 너무 커졌어. 못 믿겠다.","네가 제일 센데? 그럼 붙어야지, 왜 손잡아."],
noBond:["아직 자네를 잘 모르네. 조금 더 지켜보지.","널 뭘 믿고.","서두를 일은 아니군. 거절하겠네.","싫어. 우리 그 정도로 안 친해.","아직은 아니야.","음, 싫어! 아직 별로 안 친하잖아."],
noMany:["여기저기 다 손을 잡고 다니는군. 그런 사람은 못 믿네.","너 다른 놈이랑도 손잡았지. 하나만 해라.","동맹이 너무 많은 사람은 결국 아무 편도 아니지.","너 아무하고나 손잡더라. 안 해.","양다리는 싫다.","다른 애들이랑도 하잖아. 싫어!"],
alWait:["아까 답하지 않았나.","두 번 묻지 마라.","답은 이미 했네.","아까 말했잖아. 싫어.","또 물어? 안 해.","아까 싫다고 했어!"],
alEnd:["미안하네만 동맹은 여기까지일세. 이제 각자 가지.","손은 여기서 놓는다. 다음에 보면 적이다.","협력은 오늘로 끝내지. 사정이 바뀌었네.","동맹 끝. 더는 남는 게 없어.","동맹은 여기까지다. 내 구역엔 들어오지 마.","우리 동맹 끝! 이제 다시 붙을 수 있다."],
alUse:["미안하네만 이 동맹으로 얻는 게 없군. 여기까지 하세.","너랑 있어 봐야 남는 게 없다. 손 뗀다.","함께할 이유가 사라졌네. 협력은 끝일세.","계산해 봤는데 손해야. 동맹 끝.","솔직히 너 도움이 안 된다. 여기까지 하자.","너랑은 별로 재미없어. 동맹 그만할래."],
alBet:["미안하네. 식구들이 먼저일세. 나를 원망하게.","순진하구나. 이 바닥에 영원한 편은 없다.","정치란 이런 것이네. 서운해 말게.","사업이야. 감정은 없어.","미안하다. 이게 내 방식이야.","미안! 그쪽이 더 이득이래."],
alOut:["약속한 기간이 끝났네. 함께해서 좋았네.","기간 끝났다.","협력 기간이 끝났군. 수고했네.","동맹 기간 끝났어. 더 하고 싶으면 말해.","약속한 기간 끝. 나쁘지 않았다.","동맹 끝났어! 또 하고 싶으면 말해."],
alBye:["그런가. 알겠네. 다음에는 적으로 만날 수도 있겠군.","그래. 후회하지 마라.","아쉽지만 알겠네.","그래? 마음대로 해.","먼저 깬 건 너다.","쳇, 알았어."],
alBrk:["그런 말을 듣고 한편으로 있을 수는 없지. 동맹은 끝일세.","동맹은 없던 일이다.","협력은 여기서 끝이네.","동맹 취소. 말하는 꼴 하고는.","너랑 한편? 끝났다.","너랑 안 해! 동맹 끝!"],
raY:["{z}{라}. 좋네, 같이 치지. 거기서 만나세.","{z}, 좋다. 먼저 가 있어라. 따라간다.","{z}{를} 치자고? 좋네. 내 사람들을 보내지.","{z}? 계산이 맞아. 가자.","{z}, 좋아. 제대로 밀어 버리자.","{z}! 좋아, 신난다! 빨리 와!"],
raPay:["사람을 움직이려면 돈이 드네. {v}이면 {z}{을} 같이 치지.","{z}? {v} 먼저 내라.","경비가 필요하네. {v}이면 움직이지.","{z}, 좋아. 대신 {v} 먼저.","{v} 내면 {z} 같이 쳐 줄게.","{v} 주면 갈게!"],
raMine:["{z}{은} 내 구역일세. 나더러 내 집을 치라는 건가.","{z}{은} 내 거다. 정신 차려라.","{z}{은} 내가 관리하는 곳이네.","","",""],
raPal:["{o} 쪽과는 지금 손을 잡고 있네. 못 하네.","{o}? 지금은 같은 편이다. 안 친다.","{o} 쪽과는 협력 중이네. 곤란하군.","","",""],
raHq:["{z}{은} 본거지일세. 무모하네. 다른 데를 고르게.","{z}{은} 본거지다. 둘이서는 못 뚫는다.","{z}{은} 상대의 본거지야. 다른 곳을 보세.","{z}{은} 본거지잖아. 손해만 봐. 다른 데.","{z}{은} 본거지라 안 돼. 다른 데로 하자.","{z}{은} 본거지잖아! 우리 둘로는 무리야."],
raHard:["지금 {o} 쪽은 너무 강하네. 식구들을 잃을 순 없어.","{o} 쪽이 지금 세다. 질 싸움은 안 한다.","승산이 낮군. 거절하겠네.","이길 확률이 너무 낮아. 안 해.","지금 {o}랑 붙으면 우리가 진다. 나중에.","나도 싸움은 좋은데, 이건 져!"],
raNo:["오늘은 싸울 생각이 없네.","귀찮다. 혼자 해라.","지금은 때가 아니네.","나한테 뭐가 남는데? 안 해.","내 구역 지키기도 바빠.","오늘은 안 내켜. 다음에!"],
raNb:["그럴 사이는 아니지 않나. 먼저 손부터 잡지.","네가 뭔데 나를 부리니.","우리가 그런 일을 함께할 사이였나?","우리 편도 아니잖아. 싫어.","동맹도 아닌데 내가 왜.","우리 아직 한편 아니잖아!"],
raHurt:["몸이 성치 않네. 다음에 하세.","지금 다쳤다. 나중에.","지금은 움직일 형편이 아니네.","나 다쳤어. 지금은 안 돼.","몸이 안 좋다. 나으면 하자.","아야, 나 지금 다쳤어. 나으면 가자!"],
raWait:["방금 싸우고 왔지 않나. 숨 좀 돌리세.","쉬었다 해라.","연달아 움직이면 눈에 띄네.","방금 했잖아. 좀 쉬자.","좀 쉬자. 사람도 추슬러야지.","헉헉, 조금만 쉬고!"],
raMyz:["{z}{은} 이미 자네 구역 아닌가.","{z}{은} 네 거잖아. 술 먹었니.","{z}{은} 자네 구역으로 알고 있네만.","{z}{은} 이미 네 거야.","{z}{은} 네 구역이잖아.","{z}{은} 네 거잖아! 왜 쳐?"],
raIdea:["{z}{은} 어떤가. 지금 비어 보이던데.","{z} 치자. 거기가 약하다.","{z} 쪽이 허술해 보이더군.","{z}. 거기가 제일 남아.","{z} 어때. 거기 약해 보여.","{z} 가자! 거기 재밌을 것 같아."],
raNone:["칠 만한 곳이 없군.","칠 데가 없다.","지금은 마땅한 곳이 없네.","지금은 먹을 데가 없어.","칠 데가 없네.","칠 데가 없어. 심심해!"],
raOn:["이미 하기로 한 일이 있네. 그것부터 끝내지.","하던 거부터 끝내라.","한 번에 하나씩 하세.","지금 하는 거부터 끝내.","하나씩 하자.","하던 거부터!"],
heY:["조금만 버티게. 가고 있네.","버텨라. 간다.","사람을 보냈네. 조금만 버티게.","알았어. 가고 있어.","기다려. 바로 간다.","지금 갈게! 버텨!"],
heN:["미안하네. 지금은 못 가네.","네 싸움은 네가 해라.","지금은 도울 수 없군.","내가 가면 뭐가 남는데?","미안, 지금은 못 가.","미안! 지금은 안 돼."],
he0:["별일 없어 보이네만.","무슨 일 났니? 조용한데.","위험해 보이지는 않는군.","지금 아무 일도 없잖아.","주변에 아무도 없는데?","응? 아무도 없는데?"],
jrW:["잘 싸웠네. {z}{은} 자네가 맡게.","{z}{은} 네가 가져라. 빚 하나다.","깔끔했네. {z}{은} 자네 몫으로 하지.","{z}{은} 네가 가져. 다음엔 내 차례야.","해냈네. {z}{은} 이제 네 구역이다.","이겼다! {z}{은} 너 가져. 재밌었어!"],
jrL:["졌군. 살아 있으면 됐네. 다음을 보세.","졌다. 다음엔 제대로 준비해라.","실패했군. 당분간은 조용히 지내지.","손해 봤어. 다음엔 계산 좀 하고 하자.","졌네. 다음엔 꼭 이긴다.","아, 졌다! 다음에 다시 하자."],
jrX:["기다려도 안 오더군. 약속은 지키게.","안 올 거면 부르지 마라.","오지 않는 사람을 기다릴 시간은 없네.","왜 안 와? 내 시간 물어내.","한참 기다렸다. 뭐 하자는 거야.","왜 안 왔어! 나 혼자 기다렸잖아."],
alP:["요즘 돌아가는 판을 보니 자네와 손을 잡는 게 좋겠네. 어떤가?","손잡자. 지금은 그게 서로 이득이다.","협력을 제안하고 싶네. 생각 있나?","당분간 손잡을래? 서로 이득일 것 같은데.","야, 동맹 할래? 너라면 괜찮을 것 같아서.","우리 한편 할래?"],
raP:["{z}{을} 같이 치지 않겠나. 지금이 기회일세.","{z} 치러 간다. 같이 갈래.","{z} 쪽이 비었네. 함께 움직여 보겠나?","{z} 지금 비었어. 같이 칠래?","{z} 치자. 너도 와.","{z} 치러 가자! 심심해!"]});
let jr=null,jrC=0,alQ=[0,0,0,0,0,0],alM=60;
const alOn=i=>i>=0&&!!story.rv&&rvS().al[i]>0,alF=f=>alOn(RVF.indexOf(f)),alEnd=(i,k)=>{const S=rvS();if(!(S.al[i]>0))return;S.al[i]=0;if(jr&&jr.i===i)jrStop();if(k&&S.ph[i].o)phPush(i,phSay(i,k));else if(k)toast("🤝 <b>"+josa(whoN(i),"과","와")+"의 동맹이 끝났다</b>",4200);};
const alTxt=f=>f==="my"?displayName():TF[f].n;
/* 손을 잡으면 무엇을 얻는지 따진다. use 내가 쓸모 있는 정도(레벨 · 구역 · 팀원 · 돈) · gain 그 사람에게 남는 것 */
function alMind(i){const S=rvS(),L=rvLeader(),my=tfN("my"),n=S.al.filter((v,k)=>v>0&&k!==i).length,f=S.f[i],g=S.g[i];
 const use=clamp((player.level-12)/40,-.3,.4)+Math.min(my,4)*.07+Math.min(hgOf().team.length,8)*.012+(i===3||i===1?clamp(Math.log10(Math.max(1,player.money)/1e9)*.12,-.12,.25):0);
 let gain=use;if(i<3){const top=Math.max(...["hg","ic","mayor"].filter(o=>o!==RVF[i]).map(tfStr));if(L&&L!==RVF[i]&&L!=="my")gain+=.16;if(top>tfStr(RVF[i]))gain+=.08;if(S.p&&S.p.t>0&&(S.p.a===RVF[i]||S.p.b===RVF[i]))gain-=.1;if(i===0&&story.e2==="gang")gain+=.3;}else if(S.w[i]<RV_W[i]*.8)gain+=.1;
 const big=i<3&&L==="my"&&my>=4;if(big)gain-=.36+(my-4)*.1;
 let s=[.06,0,.03,0,.05,.16][i]+gain*.7+f*.085-g*.16-n*.12;if(use<-.05&&f<6)s=Math.min(s,.03); /* 약한 사람과는 손잡을 까닭이 없다 */
 return{s,gain,use,why:g>=2?"noMad":use<-.05?"noWeak":big?"noBig":n>1?"noMany":"noBond"};}
function alAsk(i,say){const S=rvS();if(S.al[i]>0)return say("alYet");if(alQ[i]>timeNow)return say("alWait");const m=alMind(i);
 if(m.why!=="noMad"&&Math.random()<clamp(m.s,.02,.92))return alMake(i,say);
 if(m.why!=="noMad"&&(m.s>.03||m.why==="noWeak"&&m.use>-.2&&(i===1||i===3))&&Math.random()<[.2,.4,.25,.5,.15,.15][i]){const v=aucWon(clamp(player.money*.015,5e6,3e8));return say("alPay",{v:wonKo(v)},{k:"alpay",v});}
 alQ[i]=timeNow+240;return say(m.why);}
function alMake(i,say){const S=rvS();S.al[i]=1500;S.g[i]=Math.min(.5,S.g[i]);if(S.vs&&S.vs.i===i)S.vs=null;rvLike(i,.6);const e=bvBody(i);if(e&&i>2)e._hs={v:false,t:timeNow+390};sCoin();toast("🤝 <b>"+josa(whoN(i),"과","와")+" 동맹을 맺었다!</b><br>약 25분 동안 서로 공격하지 않는다. 같이 구역을 치자고 해 보자",5200);saveGame(true);return say("alY");}
/* 칠 만한 구역 */
const raOk=(i,z)=>{const o=hgOf().o[z];return o!=="my"&&!(i<3&&o===RVF[i])&&z!==TF[o].hq&&!(i<3&&rvAlly(RVF[i],o))&&!alF(o)&&!(o==="hg"&&story.e2==="gang");};
const raBest=i=>GANG_ZONES.map((z,k)=>k).filter(k=>raOk(i,k)).sort((a,b)=>TF_TAX[b]-tfStr(hgOf().o[b])*.3-TF_TAX[a]+tfStr(hgOf().o[a])*.3)[0];
function raWhere(raw,t){let z=GANG_ZONES.findIndex(q=>t.includes(phNorm(q[0])));if(z>=0)return z;if(/여기|이구역|이곳|이동네/.test(t))return turfAt(player.x,player.y);
 const f=/한강철|한강파/.test(raw)?"hg":/장천|흑조파/.test(raw)?"ic":/한태석|시장/.test(raw)?"mayor":"";if(f){z=GANG_ZONES.findIndex((q,k)=>hgOf().o[k]===f&&k!==TF[f].hq);return z>=0?z:hgOf().o.indexOf(f);}return-1;}
function raAsk(i,raw,t,say){const S=rvS(),h=hgOf();if(jr)return say("raOn");if(war||clash)return say("raWait");if(S.g[i]>=2)return say("noMad");let z=raWhere(raw,t);
 if(!alOn(i)&&S.f[i]<3.5)return say("raNb");
 if(z<0){z=raBest(i);if(z===undefined)return say("raNone");return say("raIdea",{z:GANG_ZONES[z][0]},{k:"raid",z});}
 const Z={z:GANG_ZONES[z][0],o:alTxt(h.o[z])},o=h.o[z],e=i>2?rvE(i):null;if(o==="my")return say("raMyz",Z);if(i<3&&o===RVF[i])return say("raMine",Z);if(i<3&&rvAlly(RVF[i],o))return say("raPal",Z);if(z===TF[o].hq)return say("raHq",Z);
 if(e&&e.hp<e.maxhp*.5)return say("raHurt");if(jrC>timeNow||alQ[i]>timeNow)return say("raWait");
 const d=player.level*.5+2+(i<3?tfStr(RVF[i]):4+(e?e.rivalLv*.12:0))-tfStr(o)*1.35,p=[.38,.34,.3,.28,.38,.62][i]+S.f[i]*.05+(alOn(i)?.12:0)+clamp(d*.03,-.35,.25)+(rvLeader()===o?.08:0);
 if(Math.random()<clamp(p,.05,.95)){if(S.f[i]<4&&Math.random()<[.15,.35,.25,.5,.12,.05][i]){const v=aucWon(clamp(player.money*.008,3e6,1e8));return say("raPay",{...Z,v:wonKo(v)},{k:"raid",z,v});}return raGo(i,z,say);}
 alQ[i]=timeNow+150;return say(d<-3?"raHard":"raNo",Z);}
function raGo(i,z,say){if(jr||war||!raOk(i,z)||!rvUp(i))return say("raNo");jr={i,z,o:hgOf().o[z],s:0,t:300,w:0,far:0,k:"raid"};updateHUD();setTimeout(()=>toast("⚔ <b>"+josa(whoN(i),"과","와")+" "+GANG_ZONES[z][0]+" 구역을 치기로 했다!</b><br>5분 안에 그곳으로 가면 싸움이 시작된다",5200),1800);return say("raY",{z:GANG_ZONES[z][0]});}
const jrFoes=()=>jr?enemies.filter(e=>e._jr===jr&&!e.dead&&!isThrall(e)):[],jrThreat=()=>enemies.filter(o=>!o.dead&&!isThrall(o)&&!o._jrA&&!(o.charmedT>0)&&(o._tw&&war&&war.on||crewNear(o))&&dist(o,player)<900);
function heAsk(i,say){const S=rvS();if(jr)return say("raOn");if(!(war&&war.on)&&!jrThreat().length)return say("he0");if(inInterior||inStation)return say("he0");
 if(S.g[i]<2&&jrC<=timeNow&&Math.random()<(alOn(i)?.82:.05)+S.f[i]*.08&&!(i<3&&war&&war.f===RVF[i])){jr={i,k:"help",s:1,t:100,w:0,far:0};setTimeout(()=>{if(jr&&jr.i===i&&!jrCome())jrStop();},2600);return say("heY");}
 return say(S.g[i]>=2?"noMad":"heN");}
/* 함께 싸울 사람이 온다: 두 두목은 직접, 시장은 사람을 보내고, 계약자는 혼자 온다 */
function jrCome(){const i=jr.i,L=[],put=(e,p,k)=>{e.x=p.x+k*52;e.y=p.y+(k%2)*14;e.vx=e.vy=0;collide(e,14);if(!enemies.includes(e))enemies.push(e);L.push(e);},p=vsSpot();if(!p)return false;
 if(i>2){const e=rvE(i);if(!e||e.hp<e.maxhp*.3)return false;if(dist(e,player)>500&&!inView(e.x,e.y,60))put(e,p,0);else L.push(e);}
 else{const id=["hg-boss","ic-boss"][i],b=i<2?bvBody(i):null;if(i<2&&!(b&&(b._foe||b._st||b._cl))){if(b){if(dist(b,player)>500&&!inView(b.x,b.y,60))put(b,p,0);else L.push(b);}else if(!gangRest(id)&&!gangThrall(id)&&!(i===0&&!gangFree(id)))put(i?makeGuard(id,p.x,p.y):makeGang(id,p.x,p.y),p,0);}
  for(let k=L.length;k<(i===2?3:2);k++){const e=turfMan(RVF[i],k%2,p.x,p.y);e._tw=RVF[i];put(e,p,k);}}
 L.forEach(e=>{e._jrA=jr;e._foe=null;e.aggro=false;e._help=timeNow+3;if(e.mtype&&i<3&&e._tw){e.maxhp=e.hp=Math.round(e.maxhp*1.5);}});
 if(!L.length)return false;floater(L[0].x,L[0].y-112,["내가 왔네.","왔다. 시작하자.","시장님이 보내셨습니다.","빨리 끝내자.","왔다. 가자!","나 왔어!"][i],"#a7f3c9");return true;}
function jrStart(){const z=GANG_ZONES[jr.z],p=vsSpot();if(!p||!jrCome())return false;if(alF(jr.o))alEnd(RVF.indexOf(jr.o),"alBrk");
 jr.s=1;jr.t=170;const N=clamp(4+Math.round((tfStr(jr.o)-6)/5),4,7);for(let k=0;k<N;k++){const e=turfMan(jr.o,k%2,clamp(p.x+(k%4-1)*58,110,W-110),clamp(p.y+(k>>2)*44,150,H-150));collide(e,14);e._tw=jr.o;e._jr=jr;e._foe=player;enemies.push(e);if(!k)floater(e.x,e.y-112,"여기가 어디라고 와!","#ffb3b3");}
 jr.n=N;crewCome();toast("⚔ <b>"+z[0]+" 구역 싸움이 시작됐다!</b><br>"+josa(alTxt(jr.o),"을","를")+" 지키는 사람 "+N+"명을 모두 물리치면 이 구역은 내 것이 된다",4600);beep(98,.35,"sawtooth",.05);updateHUD();return true;}
function jrStop(){const J=jr;jr=null;if(!J)return;enemies.forEach(e=>{if(e._jrA===J){e._jrA=null;e._help=0;e._foe=null;if(e.rival){e.aggro=false;e.goal="patrol";e.thinkT=1;rivalSetGoalPoint(e);}else if(e.npcId)gangStand(e);else{e.dead=true;e.gone=true;}}else if(e._jr===J){e.dead=true;e.gone=true;}});updateHUD();}
const jrSend=(i,k,o)=>{if(rvS().ph[i].o)setTimeout(()=>phPush(i,phSay(i,k,o)),3200);};
function jrTick(dt){
 const S=rvS();for(let i=0;i<6;i++)if(S.al[i]>0){if((S.al[i]-=dt)<=0){S.al[i]=1;alEnd(i,"alOut");}else if(S.g[i]>=2.5)alEnd(i,"alEnd");}
 if((alM-=dt)<=0){alM=60;if(!jr)for(let i=0;i<6;i++){if(!(S.al[i]>0)||S.al[i]>1320)continue;const m=alMind(i),f=S.f[i]; /* 1분마다 이 동맹이 아직 이로운지 다시 따진다 */
  if(Math.random()<clamp((.1-m.gain)*.16-Math.max(0,f)*.008,0,.06)){alEnd(i,m.why==="noBig"?"alEnd":"alUse");rvLike(i,-.5);break;}
  if(i<3&&!war&&tfN("my")>0&&f<4&&Math.random()<[.002,.014,.009][i]*(1.4-f*.25)){const z=hgOf().o.map((o,k)=>k).filter(k=>hgOf().o[k]==="my").sort((a,b)=>TF_TAX[b]-TF_TAX[a])[0];S.al[i]=0;S.f[i]=Math.min(S.f[i],0);hgOf().pl={f:RVF[i],i:z};hgOf().wt=Math.min(hgOf().wt,rand(40,90));jrSend(i,"alBet");break;} /* 배신: 손을 놓자마자 내 구역을 노린다 */
  if(i>2&&f<3&&Math.random()<[.007,.003,.003][i-3]*(1.3-f*.3)){S.al[i]=0;S.f[i]=Math.min(S.f[i],0);if(rvPlot(undefined,i))jrSend(i,"alBet");else alEnd(i,"alUse");break;}}}
 if(!jr)return;const i=jr.i,h=hgOf();h.wt=Math.max(h.wt,30);if(jr.k==="raid"&&(player.dead||player.jailed||!jr.s&&(!alOn(i)&&S.f[i]<2||!raOk(i,jr.z)&&h.o[jr.z]!==jr.o))){const s=jr.s;jrC=timeNow+300;jrStop();if(s)jrSend(i,"jrL");return;}
 if(jr.k==="raid"&&!jr.s){if((jr.t-=dt)<=0){jrC=timeNow+200;jrStop();rvLike(i,-.8);jrSend(i,"jrX");return;}
  if((jr.w-=dt)<=0){jr.w=1;updateHUD();if(!inInterior&&!inStation&&!player.inCar&&!turfBusy()&&!clash&&$("uiPanel").style.display!=="flex"&&Math.hypot(player.x-GANG_ZONES[jr.z][1],player.y-GANG_ZONES[jr.z][2])<620)jrStart();}return;}
 const F=jr.k==="raid"?jrFoes():jrThreat(),A=enemies.filter(e=>e._jrA===jr&&!e.dead);
 for(const e of A){e._help=timeNow+3;const N=F.filter(o=>dist(o,player)<560),f=(N.length?N:e.rival?[]:F).filter(o=>dist(o,e)<1200).sort((a,b)=>dist(a,e)-dist(b,e))[0]||null; /* 내 곁에서 싸운다 */e._jf=f;if(!e.rival){e._foe=f;e._foeT=0;e.aggro=false;}}
 for(const e of F)if(e._jr===jr&&(!e._foe||e._foe.dead||(e._rf2=(e._rf2||0)-dt)<=0)){e._rf2=rand(3,6);const T=[player,...A].filter(o=>!o.dead);e._foe=!player.dead&&Math.random()<.5?player:T.sort((a,b)=>dist(a,e)-dist(b,e))[0];}
 if((jr.w-=dt)<=0){jr.w=1.5;updateHUD();for(const e of [...F.filter(e=>e._jr===jr),...A]){const t=e._jr?player:e._jf||player,d=dist(e,t);if(d>300&&e._vd!==undefined&&e._vd-d<35&&!inView(e.x,e.y,50)){if((e._vn=(e._vn||0)+1)>1){e._vn=0;const p=vsSpot();if(p){e.x=p.x;e.y=p.y;e.vx=e.vy=0;}}}else e._vn=0;e._vd=dist(e,t);}}
 jr.t-=dt;if(jr.k==="help"){jr.q=F.length?0:(jr.q||0)+dt;if(player.dead||jr.t<=0||jr.q>7&&jr.t<94){const d=player.dead;jrC=timeNow+240;const e=A[0];if(e&&!d)floater(e.x,e.y-112,"이제 괜찮지? 간다","#a7f3c9");if(!d)rvLike(i,.2);jrStop();}return;}
 const far=inInterior||inStation||Math.hypot(player.x-GANG_ZONES[jr.z][1],player.y-GANG_ZONES[jr.z][2])>1700;jr.far=far?jr.far+dt:0;
 if(!F.length){const z=jr.z,o=jr.o,v=tfTaxOf(z);jrC=timeNow+600;jrStop();tfMenN(o,-2);const k=RVF.indexOf(o);if(k>=0)rvMad(k,.8);if(i<3&&S.f[i]<4&&Math.random()<[.02,.16,.1][i]*(1.3-S.f[i]*.2)){S.al[i]=0;S.f[i]=Math.min(S.f[i],0);turfSet(z,RVF[i]);gainExp(120);toast("🗡 <b>"+josa(whoN(i),"이","가")+" 배신했다!</b><br>함께 빼앗은 "+GANG_ZONES[z][0]+" 구역을 혼자 차지했다",6000);beep(98,.4,"sawtooth",.05);jrSend(i,"alBet");saveGame(true);return;}rvLike(i,.8);turfSet(z,"my");player.money+=v;gainExp(120);sCoin();toast("⭐ <b>"+GANG_ZONES[z][0]+" 구역을 빼앗았다!</b><br>"+josa(whoN(i),"과","와")+" 함께 이겼다. 첫 세금 <b>+"+wonKo(v)+"</b>",5200);jrSend(i,"jrW",{z:GANG_ZONES[z][0]});saveGame(true);return;}
 if(jr.far>14||jr.t<=0){jrC=timeNow+300;jrStop();rvLike(i,-.4);jrSend(i,"jrL");toast("🏳 <b>구역을 빼앗지 못했다</b>",3400);}}
/* 계약자가 내 편으로 싸울 때 */
function jrAct(e,dt){if(!e._jrA||e._jrA!==jr){e._jrA=null;return false;}if(e.hp<e.maxhp*.18){floater(e.x,e.y-110,"미안, 더는 무리야","#ffd9d9");e._jrA=null;e._help=0;e.goal="retreat";e.goalT=20;return false;}
 e.aggro=false;const f=e._jf;if(f&&!f.dead){e.goal="hunt";e.huntTarget=f;e.goalT=9;e.thinkT=1;rivalAttack(e,f,dist(e,f),dt);}else if(dist(e,player)>120)rivalMove(e,player.x+60,player.y+30,140,dt);else{e.vx*=.8;e.vy*=.8;}return true;}
function jrHud(){if(!jr)return"";const z=jr.k==="raid"?GANG_ZONES[jr.z][0]:"";return jr.k==="raid"?"<br>🤝 <b>"+whoN(jr.i)+"</b> · "+(jr.s?z+" 구역 싸움 · 남은 적 "+jrFoes().length+"명":z+" 치러 가기 ⏱"+Math.max(0,Math.ceil(jr.t))+"초"+(inInterior||inStation?"":" <button type='button' class='dgQuit' data-nav='jr'>길안내</button>")):"<br>🤝 <b>"+whoN(jr.i)+"</b>"+"의 도움을 받는 중";}
const jrNav=()=>{if(jr&&jr.k==="raid"){const z=GANG_ZONES[jr.z];startAutoNav({x:z[1],y:z[2]+40,label:z[0]+" 구역"});}};
