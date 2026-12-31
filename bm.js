/* ===== 암시장 소문 =====
   암시장은 산속에 숨어 있다. 지도에 나오지 않고 이름으로 찾아도 안 나온다. 직접 찾아가면 그때부터 지도에 표시된다.
   거리의 대화, 소문 듣기, 말 걸어 오는 시민으로만 알 수 있다. story.bk 찾았는지 · story.bh 들은 소문 단계(0~4) */
const BM_CHAT=["주말에 암시장이 열린대","암시장? 그게 진짜 있어?","토요일 밤에 경매를 한다던데","산속에 암시장이 있다더라","귀한 물건이 나온다며?"],
 BM_HINT=["주말마다 어디선가 <b>암시장</b>이 열린대요. 밤새 <b>경매</b>를 한다던데요.","암시장 경매는 <b>토요일 밤 8시</b>에 시작해서 자정이면 끝난대요. 아무나 들여보내 주지는 않는다더라고요.",
  "암시장은 시내에 없어요. <b>한강 남쪽 산속</b>에 숨어 있다던데, 가 봤다는 사람마다 말이 달라요.","등산하던 분이 그러는데, <b>청계산</b> 깊은 데서 불 켜진 건물을 봤대요. 나무가 하도 빽빽해서 다시는 못 찾았대요.",
  "<b>경마공원 근처 청계산 숲</b>이래요. 나무에 가려서 찻길에서는 안 보인대요. 저한테 들었다고 하지 마세요."];
const bmKnown=()=>!!story.bk,bmHide=b=>isBlack(b.name)&&!bmKnown();
function bmHint(){const s=clamp(story.bh|0,0,4),k=Math.random()<.6?s:irand(0,s);if(k===s&&s<4){story.bh=s+1;saveGame(false);}return BM_HINT[k];}
const bmWeekend=()=>{const d=nowClock().getDay();return d===0||d===5||d===6;};
function bmMeet(c){c.enc=null;const bye={t:"관심 없어요",fn:closePanel};
 knDlg(c,{t:pick(["저기요, 혹시 <b>주말에 암시장이 열린다는데</b> 알고 있어요?","이상한 거 하나 물어봐도 돼요? <b>암시장 경매</b>라고 들어 보셨어요?","쉿, 조용히요. <b>암시장</b> 이야기 들었어요?"]),btns:[
  {t:"👂 처음 듣는데요. 자세히 말해 주세요",g:1,fn:()=>knDlg(c,{sub:"👂 떠도는 소문",t:bmHint(),btns:[{t:"고마워요",g:1,fn:closePanel}]})},
  {t:"🤫 알고 있어요",fn:()=>knDlg(c,{t:bmKnown()?"진짜요? 가 보셨어요? …저는 못 들은 걸로 할게요.":pick(["역시 소문이 돌고 있군요. 혹시 어딘지 알게 되면 저도 좀 알려 주세요.","그렇죠? 저만 들은 게 아니었네요. 조심하세요."]),btns:[{t:"그래요",g:1,fn:closePanel}]})},bye]});}
function bmFind(){if(story.bk||inInterior||inStation)return;const b=blackB();if(!b||Math.hypot(player.x-b.x-b.w/2,player.y-b.y-b.h)>330)return;story.bk=1;story.bh=4;toast("🌲 숲속에 숨은 <b>암시장</b>을 찾았다<br>이제 지도에 표시된다",4200);beep(523,.2,"triangle",.05);saveGame(true);}
