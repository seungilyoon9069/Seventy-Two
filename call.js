const SLY_CALL=[ /* 진짜와 사기가 똑같은 말로 걸려 온다. 물어본 것이 실제와 맞는지로 가린다 */
 {n:"한강은행",s:"고객센터",l:["안녕하세요, 한강은행입니다. 고객님 계좌에서 <b>평소와 다른 이체 신청</b>이 있어 잠시 멈춰 두었습니다.","본인이 하신 게 아니면 바로 취소해 드리겠습니다. 취소해 드릴까요?"],g:"취소된 이체 금액",q:"“제 예금이 얼마인데요?”",
  a:b=>{const d=bank.dep;return b?"조회되는 예금은 <b>"+wonKo(slyNear(d))+"</b>입니다. 맞으시죠?":d>=1e4?"조회되는 예금은 <b>"+wonKo(Math.floor(d/1e4)*1e4)+"</b>입니다. 맞으시죠?":"지금 <b>남아 있는 예금은 없으십니다</b>. 맞으시죠?";}},
 {n:"종로경찰서",s:"민원실",l:["종로경찰서입니다. 전에 신고된 사건에서 <b>돌려드릴 돈</b>이 확인돼 연락드렸습니다.","전화로도 바로 접수됩니다. 지금 진행할까요?"],g:"돌려받은 돈",q:"“제 이름으로 된 차가 몇 대죠?”"},
 {n:"한강은행",s:"이용 확인 담당",l:["한강은행입니다. 고객님께 <b>돌려드릴 수수료</b>가 있어 연락드렸습니다.","오늘 안에 처리해 드리려고 합니다. 이 전화로 진행할까요?"],g:"돌려받은 수수료",q:"“제 대출은 얼마 남았죠?”",
  a:b=>{const d=bank.loan;return b?"남은 대출은 <b>"+wonKo(slyNear(d))+"</b>으로 나옵니다.":d>=1e4?"남은 대출은 <b>"+wonKo(Math.floor(d/1e4)*1e4)+"</b>으로 나옵니다.":"남은 대출은 <b>없으십니다</b>.";}}];
SLY_CALL[1].a=b=>{const n=myCars().length,k=b?(n?n+pick([1,2,n>1?-1:3]):irand(1,2)):n;return k?"등록된 차는 <b>"+k+"대</b>로 나옵니다. 맞으시죠?":"등록된 차는 <b>없는 것</b>으로 나옵니다. 맞으시죠?";};
const slyNear=d=>d>=1e4?Math.max(1e4,Math.round(d*pick([.6,.7,1.3,1.5])/1e4)*1e4+(d<5e4?5e4:0)):pick([120,350,780,1500])*1e4;
function slyRing(i,b){const C=SLY_CALL[i===undefined?irand(0,2):i],bad=b===undefined?Math.random()<.55:!!b;beep(880,.09,"square",.03);setTimeout(()=>beep(880,.09,"square",.03),190);
 const amt=Math.max(100000,Math.round(Math.min((player.money+bank.dep)*.02,3e7)/1e4)*1e4),end=f=>()=>{closePanel();f();};sly.bad=bad;
 const show=(l,asked)=>storyDlg({sprite:C.n==="한강은행"?"bteller":"cop0",name:C.n,sub:"📱 전화 · "+C.s,lines:l,btns:[
  {t:"📱 진행해 달라고 한다",fn:end(()=>{if(!bad){const g=irand(5,30)*100000;player.money+=g;sCoin();toast("📱 <b>"+C.n+"</b>에서 "+C.g+" <b>"+wonKo(g)+"</b>이 들어왔다",4200);slyReset();return;}
   let r=amt;const a=Math.min(player.money,r);player.money-=a;r-=a;bank.dep=Math.max(0,bank.dep-r);sly.v=amt;sly.s=1;sly.w=rand(14,20);sly.lost=1;toast("📱 접수됐다는 문자가 왔다",2600);updateHUD();saveGame(true);})},
  ...(asked?[]:[{t:"❓ "+C.q,fn:()=>show([C.a(bad)],1)}]),
  {t:"📵 전화를 끊는다",fn:end(()=>{toast(bad?"📵 전화를 끊었다":"📵 전화를 끊었다. 잠시 뒤 <b>“받지 않으셔서 다음에 연락드리겠습니다”</b>라는 문자가 왔다",3800);slyReset();})},
  {t:"🎧 말없이 주변 소리를 들어 본다",fn:end(()=>{if(!bad){toast("📱 “고객님? …바쁘신가 봐요. 다음에 연락드리겠습니다.” 진짜였다",3800);slyReset();return;}sly.v=0;slyTrace("📱 통화 너머로 <b>거리 소리</b>가 들린다. 멀지 않은 곳이다");})}]});show(C.l,0);}
