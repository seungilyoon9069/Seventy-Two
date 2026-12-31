/* ===== 세종대왕 동상에 말 걸기: 스무 번째에 훈민정음 해례본을 얻는다. 이미 누가 가졌거나 경매로 넘어간 것은 나오지 않는다 ===== */
const SJ_N=20,SJ_SAY=["안녕하십니까, 전하","전하, 광화문에 또 왔습니다","오늘도 많은 사람이 지나갑니다","한글을 만들어 주셔서 고맙습니다","백성이 쉽게 배우라고 만드셨지요","덕분에 누구나 읽고 씁니다","스물여덟 글자였다고 들었습니다","밤늦도록 책을 읽으셨다지요","측우기 이야기도 들었습니다","전하, 이 도시를 지켜봐 주십시오"];let sjT=-9,sjI=0,sjWait=false;
const sjFree=()=>!rlHas("hunmin")&&!raOn("hunmin")&&!rlGone().hunmin&&!(auc&&auc.k==="hunmin");
function sjTalk(){if(timeNow-sjT<1&&timeNow>=sjT||sjWait)return;sjT=timeNow;player.face=Math.atan2(1040-player.y,1300-player.x);player._dir=dirFromFace(player.face);floater(player.x,player.y-104,SJ_SAY[sjI++%SJ_SAY.length],"#ffe9a8");beep(392,.09,"triangle",.035);
 if(player.dead||player.jailed||dgame||!sjFree())return;story.sj=Math.min(SJ_N,(story.sj|0)+1);if(story.sj<SJ_N){if(story.sj%5===0)saveGame(false);return;}
 sjWait=true;let n=0;const go=()=>{if(!sjFree()||n++>120){sjWait=false;return;}if(mode!=="play"||player.dead||$("uiPanel").style.display==="flex"){setTimeout(go,1000);return;}sjWait=false;story.sj=0;rlGet("hunmin");};burst(1300,960,"#ffd60a",50,260);setTimeout(go,900);}
function sjAct(){if(inInterior||inStation||player.inCar||player.dead||player.pose)return null;const d=Math.hypot(Math.max(1230-player.x,0,player.x-1370),Math.max(1022-player.y,0,player.y-1068));return d<62?{label:"E 💬 세종대왕 동상에 말 걸기",x:1300,y:1040,fn:sjTalk}:null;}
