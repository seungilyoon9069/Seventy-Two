/* ===== 구역 보호권: 8시간 동안 내 구역을 아무도 빼앗지 못한다 ===== */
const SH_T=288e5,SH_R=144e5,shOn=()=>Date.now()<(story.sh||0)&&story.sh-Date.now()<=SH_T+6e4,shWait=()=>shOn()?0:Math.max(0,(story.sh||0)+SH_R-Date.now()),shPay=()=>player.level*2e7+Math.max(1,tfN("my"))*5e8;
const shTm=v=>{const m=Math.max(1,Math.ceil(v/6e4));return m>=60?Math.floor(m/60)+"시간"+(m%60?" "+m%60+"분":""):m+"분";};
function shOff(){if(!shOn())return;story.sh=Date.now();toast("🛡 구역을 새로 빼앗아 <b>보호가 풀렸다</b>",3000);}
function shHtml(){const on=shOn(),w=shWait(),n=story.shn|0,go=!n&&!on;return'<div class="sk" style="margin-top:8px"><b>🛡 구역 보호권</b>'+(on?' · <b style="color:#7dc4ff">'+shTm(story.sh-Date.now())+' 남음</b>':"")+'<br>쓰면 <b>8시간</b> 동안 내 구역을 아무도 빼앗지 못한다. 게임을 꺼도 이어진다. 남의 구역을 빼앗으면 바로 풀린다'+(n?"":"<br><b>서울시청</b> 1층 안내원에게 산다")+'</div><button class="dBtn'+(on||n&&w?"":" gold")+'" id="shB"'+(on||n&&w?" disabled":"")+' style="text-align:center">'+(on?"보호하는 중":go?"🧭 서울시청 가기":w?shTm(w)+" 뒤에 쓸 수 있다":"보호권 쓰기")+'</button>';}
const shHall=()=>BUILDINGS.find(b=>b.name==="서울시청"),shIn=()=>!!inInterior&&inInterior.name==="서울시청"&&(inInterior.floor||1)===1;
function shGo(){if(!(story.shn>0)){if(shOn())return;closePanel();if(shIn()){shDesk();return;}const b=shHall();startAutoNav({x:b.x+b.w/2,y:b.y+b.h+34,label:"서울시청"});return;}
 if(shOn()||shWait())return;if(!tfN("my")){toast("지킬 구역이 아직 없다",2200);return;}if(war&&!war.biz){toast("습격을 막은 뒤에 쓸 수 있다",2400);return;}
 story.shn=0;story.sh=Date.now()+SH_T;saveGame(true);toast("🛡 <b>8시간 동안 내 구역을 지킨다</b>",2800);openTurf();}
/* 시청 안내원에게 산다 */
function shDesk(){const v=shPay(),n=story.shn|0;
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🛡 구역 보호권</h2><div class="sk">쓰면 <b>8시간</b> 동안 내 구역을 아무도 빼앗지 못한다. 게임을 꺼도 이어진다.<br>남의 구역을 빼앗으면 바로 풀리고, 끝난 뒤 4시간은 다시 쓸 수 없다. 한 장만 가질 수 있다<br>값은 레벨과 구역 수에 따라 오른다</div>'+
  '<div style="margin:9px 0;padding:9px 11px;background:rgba(0,0,0,.32);border:1.5px solid #4c3f2c">가진 돈 <b style="color:#ffe9a8">'+wonKo(player.money)+'</b> · 가진 보호권 <b style="color:#ffe9a8">'+n+'장</b></div>'+
  '<button class="dBtn'+(n||player.money<v?"":" gold")+'" id="shBuy"'+(n||player.money<v?" disabled":"")+' style="text-align:center">'+(n?"이미 가지고 있다":player.money<v?"돈이 부족하다 · "+wonKo(v):"보호권 사기 · "+wonKo(v))+'</button><button class="dBtn" id="shTf" style="text-align:center">🚩 세력에서 쓰기</button>');
 $("uiClose").onclick=closePanel;$("shTf").onclick=()=>openTurf();$("shBuy").onclick=()=>{const v=shPay();if(story.shn>0||player.money<v)return;player.money-=v;story.shn=1;sCoin();updateHUD();saveGame(true);toast("🛡 <b>구역 보호권</b>을 샀다",2200);shDesk();};}
/* ===== 쉬었다 온 보너스: 4시간 넘게 쉬면 쉰 1시간마다 5분씩, 많아야 2시간 동안 경험치 1.5배 ===== */
function rbAdd(at){const h=(Date.now()-(+at||Date.now()))/36e5;if(!(h>=4)||player.level>=LV_MAX)return;const v=Math.min(7200,(story.rb||0)+Math.floor(h)*300);story.rb=v;setTimeout(()=>toast("🌙 <b>쉬었다 온 보너스!</b><br>"+shTm(v*1e3)+" 동안 경험치를 <b>1.5배</b> 받는다",4200),4500);}
