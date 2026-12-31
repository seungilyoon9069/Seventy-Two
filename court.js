/* ===== 재판 진행: 검사가 혐의를 하나씩 묻고, 부인하면 증거를 내밀고, 변호사가 막는다 =====
   t.qs 칸: {k:"adm",c} 혐의 인정 · {k:"evi",c,e} 증거 · {k:"wit"|"etc",i} 목격자·그 밖 질문. o는 답 순서, r은 변호사가 막는지 정하는 수 */
const CT_EVI=[
 [/살해/,"사람의 목숨을 빼앗았습니다",[["📹","현장 CCTV 영상","쓰러진 피해자 곁에 피고인이 서 있습니다. 시간도 정확히 맞습니다.","영상에는 얼굴이 보이지 않습니다. 옷이 비슷한 사람은 서울에 수천 명입니다!"],["🧤","피고인의 장갑","현장에서 나온 장갑입니다. 피고인의 지문이 묻어 있습니다.","그 장갑은 이틀 전에 잃어버렸다고 이미 신고한 물건입니다!"],["📞","119 신고 녹음","신고한 시민이 피고인의 생김새를 그대로 말합니다.","신고한 사람은 100미터 밖에 있었습니다. 그 거리에서 얼굴은 못 봅니다!"]]],
 [/은행|수송차|강도/,"남의 돈을 힘으로 빼앗았습니다",[["💰","돈 가방의 띠지","피고인의 짐에서 은행 띠지가 나왔습니다.","그 띠지는 은행에서 돈을 찾은 사람이면 누구나 갖고 있습니다!"],["📹","경비실 녹화 영상","피고인이 돈 쪽으로 곧장 걸어갑니다. 길을 미리 알고 있었습니다.","걸어간 것과 가져간 것은 다릅니다. 가져가는 장면은 없습니다!"],["📻","경비원 무전 기록","“저 사람이다!” 하고 외치는 소리가 남아 있습니다.","누구를 가리켰는지는 무전에 나오지 않습니다!"]]],
 [/절도|소매치기/,"남의 물건을 훔쳤습니다",[["🖐","손잡이의 지문","손잡이에서 피고인의 지문이 나왔습니다.","지나가다 짚은 자국일 수 있습니다. 언제 묻은 지문인지 밝혀 주십시오!"],["📹","골목 CCTV","물건이 사라진 시각에 피고인이 그 옆에 있습니다.","옆에 있었다는 것만으로 도둑이라 할 수는 없습니다!"]]],
 [/폭발|화재|방화/,"불을 내고 터뜨려 시민을 위험하게 했습니다",[["🔥","소방서 감식 보고서","저절로 난 불이 아닙니다. 누군가 일부러 냈습니다.","보고서에는 누가 냈는지 한 줄도 없습니다!"],["📱","시민이 찍은 동영상","불길 앞에 피고인이 태연하게 서 있습니다.","놀라서 멈춰 선 것입니다. 불을 지르는 장면은 없습니다!"]]],
 [/탱크|헬기|경찰차/,"나라의 장비를 빼앗거나 부쉈습니다",[["🎖","군과 경찰의 출동 기록","피고인이 장비 바로 앞에 있었다고 적혀 있습니다.","기록을 쓴 사람은 현장에 없었습니다. 전해 들은 말일 뿐입니다!"],["🧤","조종석의 지문","조종간에서 지문이 나왔습니다.","정비하던 사람들 지문도 함께 나왔습니다. 피고인 것이라는 확인이 없습니다!"]]],
 [/탈옥/,"갇혀 있던 곳에서 달아났습니다",[["📋","근무 일지","빈 감방을 확인한 시각이 적혀 있습니다.","문이 잠겨 있었는지는 일지에 적혀 있지 않습니다!"],["🗝","구부러진 숟가락","피고인의 방에서 나온 도구입니다.","그 숟가락은 식당에서 다 같이 쓰는 것입니다!"]]],
 [/악마|조종|계약자/,"이상한 힘으로 사람을 다치게 했습니다",[["📷","흐릿한 사진","피고인의 눈이 금빛으로 빛나고 있습니다.","카메라 불빛이 비친 것입니다. 이런 사진은 증거가 될 수 없습니다!"],["📝","피해자의 진술서","“정신을 차려 보니 모르는 곳이었다”고 말합니다.","기억이 없는 분이 어떻게 피고인을 알아봅니까!"]]],
 [/폭행|공격/,"사람을 때려 다치게 했습니다",[["🩺","병원 진단서","전치 3주입니다. 맞은 자국이 뚜렷합니다.","다친 것은 안타깝습니다. 그러나 누가 때렸는지는 진단서에 없습니다!"],["📱","시민이 찍은 동영상","피고인이 주먹을 휘두르고 있습니다.","영상의 앞부분이 잘렸습니다. 먼저 때린 사람은 상대방입니다!"]]],
 [/./,"시민의 재산과 질서를 해쳤습니다",[["🧱","부서진 조각","현장에서 가져온 것입니다. 피고인의 신발 자국이 남아 있습니다.","같은 신발은 시장에 얼마든지 있습니다!"],["📹","가로등 CCTV","부서지는 순간 피고인이 바로 옆에 있습니다.","그 시간에 그 길을 지난 사람은 쉰 명이 넘습니다!"]]]];
const ctEvi=w=>CT_EVI.find(q=>q[0].test(w));
const CT_ADM=[["네, 인정합니다. 정말 잘못했습니다",1],["사실과 다릅니다. 증거를 보여 주십시오",2],["그래서 어쩌라는 겁니까",0]];
const CT_ANS=[[["그 증거를 누가 언제 찾았는지 확인해 주십시오",2],["저는 정말 모르는 일입니다",1],["그걸 치웠어야 했는데",0]],
 [["그 시간에 다른 곳에 있었습니다. 카드 기록을 보시면 압니다",2],["우연히 지나가던 길이었습니다",1],["잘 찾았네요. 대단하십니다",0]],
 [["그것만으로는 제가 했다고 말할 수 없습니다",2],["뭔가 잘못된 것 같습니다",1],["누가 넘겼습니까? 가만두지 않겠습니다",0]]];
const CT_WIT=[TRIAL_QS[3],["🙍 목격자","맞아요, 저 사람이었어요. 밤이었지만 확실해요.",[["그 골목에는 가로등이 있었습니까?",2],["밤에는 다들 비슷해 보입니다",1],["밤길 조심하시죠",0]]],["🙍 목격자","도망가는 뒷모습을 봤습니다. 머리 모양이 똑같아요.",[["뒷모습만 보고 저라고 하신 겁니까?",2],["흔한 머리 모양입니다",1],["앞모습도 보여 드릴까요?",0]]]];
const CT_DEF={gov:.45,pro:.7,top:.92,mine:.92};
const CT_WHO={"판사":[750,215,"judge"],"검사":[250,425,"prosecutor"],"변호":[1250,385,"lawyer"],"목격":[750,520,""],"나":[1250,570,""]};
function trialMake(charges){ /* 혐의가 많을수록 질문도 많다: 다섯에서 아홉 */
 const o=()=>shuffleArr([0,1,2]),q=[];
 charges.slice(0,3).forEach((c,i)=>{const E=shuffleArr(ctEvi(c[0])[2].map((_,j)=>j));q.push({k:"adm",c:i,o:o()});E.slice(0,charges.length>1?1:2).forEach(e=>q.push({k:"evi",c:i,e,a:irand(0,CT_ANS.length-1),r:Math.random(),o:o()}));});
 q.push({k:"wit",i:irand(0,CT_WIT.length-1),r:Math.random(),o:o()},{k:"etc",i:pick([1,2,6]),o:o()},{k:"etc",i:7,o:o()});return q;}
function trialQ(t,q){ /* [말하는 사람, 말, 답, 증거] */
 if(q.k==="adm"){const c=t.charges[q.c];return["🕴 검사",(q.c?"다음 혐의입니다. ":"")+"피고인은 "+escHtml(c[0])+(c[1]>1?" "+c[1]+"건으로 ":" 혐의로 ")+ctEvi(c[0])[1]+". 인정합니까?",CT_ADM];}
 if(q.k==="evi"){const e=ctEvi(t.charges[q.c][0])[2][q.e];return["🕴 검사",e[2],CT_ANS[q.a],e];}
 return(q.k==="wit"?CT_WIT:TRIAL_QS)[q.i];}
const trialQOk=(t,q)=>!!q&&Array.isArray(q.o)&&[0,1,2].every(x=>q.o.includes(x))&&(q.k==="adm"?!!t.charges[q.c]:q.k==="evi"?!!t.charges[q.c]&&!!ctEvi(t.charges[q.c][0])[2][q.e]&&!!CT_ANS[q.a]:q.k==="wit"?!!CT_WIT[q.i]:q.k==="etc"&&!!TRIAL_QS[q.i]);
const trialSc=t=>t.max?Math.round(t.score/t.max*6):t.score;
/* 국선 변호사: 재판 동안만 법정에 나온다 */
function govLaw(){let c=citizens.find(q=>q._law0&&!q.dead);if(!c){c=makeCitizen();c._law0=1;c.sprite="cit5";c.acc=null;fkSet(c,"office-f");{const P=FOLK8["n-office-f"];if(P&&!P.im)folkLoad(P,"n-office-f");}c.x=2060;c.y=1870;citizens.push(c);}return c;}
function trialAsk(t){
 const q=t.qs[t.step],Q=trialQ(t,q),L=t.lawyer,n=t.qs.length,step=t.step,best=q.o.find(x=>Q[2][x][1]===2),worst=q.o.find(x=>Q[2][x][1]===0),good=L==="top"||L==="mine",e=Q[3];
 const def=(q.k==="evi"||q.k==="wit")&&CT_DEF[L];t.who=Q[0].split(" ")[1].slice(0,2);
 trialPanel('<div class="ctLine">'+(t.last?"<small>"+escHtml(t.last)+"</small>":"")+(e?'<span class="ctEvi">'+e[0]+" 증거 · "+e[1]+"</span>":"")+"<b>"+Q[0]+"</b> “"+Q[1]+"”</div>"+
  '<div class="ctAns">'+q.o.map((x,i)=>{const tip=def?"":good&&x===best?" 💡 변호사 추천":(L==="pro"||L==="gov")&&x===worst?" ⚠️ 변호사가 말린다":"";
   return'<button class="dBtn'+(tip&&good?" gold":"")+'" data-nk="'+(i+1)+'" data-an="'+x+'"><b>'+(i+1)+'</b> '+Q[2][x][0]+(tip?"<small>"+tip+"</small>":"")+(q.k==="adm"&&x===0?"<small> 형이 10% 줄어든다</small>":"")+"</button>";}).join("")+
  (def?'<button class="dBtn gold" data-nk="4" id="trDef"><b>4</b> 👔 변호사에게 맡긴다<small> 막아 낼 확률 '+Math.round(def*100)+"%</small></button>":"")+rigBtn()+courtBtns(t)+"</div>",(step+1)+" / "+n);bindCourtBtns();
 const go=(v,say)=>{t.score+=v;t.max+=2;t.step++;t.last=say;beep(v===2?988:v===1?660:220,.14,v?"triangle":"square",.05);saveGame(false);};
 $("uiCard").querySelectorAll("[data-an]").forEach(b=>b.onclick=()=>{
  if(trial!==t||t.step!==step)return;const x=b.dataset.an|0,v=Q[2][x][1];
  if(q.k==="adm"&&x===0){t.cut=Math.min(.3,(t.cut||0)+.1);go(1,"➖ 검사가 고개를 끄덕였다. 인정했으니 증거는 내지 않는다");while(t.qs[t.step]&&t.qs[t.step].k==="evi"&&t.qs[t.step].c===q.c)t.qs.splice(t.step,1);saveGame(false);openTrial();return;}
  go(v,v===2?"✅ 판사가 고개를 끄덕였다":v===1?"➖ 판사의 표정은 그대로다":"❌ 판사가 얼굴을 찌푸렸다");openTrial();});
 if($("trDef"))$("trDef").onclick=()=>{
  if(trial!==t||t.step!==step)return;const ok=q.r<def;t.who="변호";
  trialPanel('<div class="ctLine"><b>👔 변호사</b> “이의 있습니다! '+(e?e[3]:"증인은 그날 술을 마셨습니다. 똑똑히 봤다는 말은 믿기 어렵습니다!")+'”</div><div class="ctAns"><button class="dBtn gold" data-nk="1" id="trNext"><b>1</b> 판사를 바라본다</button></div>',(step+1)+" / "+n);
  beep(523,.16,"square",.05);
  $("trNext").onclick=()=>{if(trial!==t||t.step!==step)return;t.who="판사";go(ok?2:0,"");
   trialPanel('<div class="ctLine"><b>🧑‍⚖️ 판사</b> “'+(ok?e?"이의를 받아들입니다. 이 증거는 빼겠습니다.":"이의를 받아들입니다. 증인은 내려가 주십시오.":"이의를 기각합니다. 계속하세요.")+'”</div><div class="ctAns"><button class="dBtn gold" data-nk="1" id="trNext"><b>1</b> 계속</button></div>',(step+1)+" / "+n);$("trNext").onclick=()=>{if(trial===t)openTrial();};};};}
