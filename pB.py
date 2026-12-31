import re
p='st/demon/index.html';t=open(p).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
R('''function pxEllipse(c,cx,cy,rx,ry,col,step){
 if(_gc&&(cy-ry>_gc[3]||cy+ry<_gc[1]||cx-rx>_gc[2]||cx+rx<_gc[0]))return;
''','''const PXE=new Map(); /* 자주 쓰는 타원(그림자 등)은 한 번만 만들어 두고 붙인다 */
function pxEllipse(c,cx,cy,rx,ry,col,step){
 if(_gc&&(cy-ry>_gc[3]||cy+ry<_gc[1]||cx-rx>_gc[2]||cx+rx<_gc[0]))return;
 if(rx>BLOCK*3&&rx<170&&ry>BLOCK*2&&ry<170&&typeof col==="string"){
  const a=Math.round(rx/BLOCK),b=Math.round(ry/BLOCK),k=a+"|"+b+"|"+col;let q=PXE.get(k);
  if(q===undefined){if(PXE.size>900)PXE.clear();PXE.set(k,1);}
  else if(typeof q==="number"){if(q<3)PXE.set(k,q+1);else{const v=document.createElement("canvas");v.width=a*2;v.height=b*2;const g=v.getContext("2d");g.fillStyle=col;
    for(let y=-b;y<b;y++){const w=Math.max(.5,Math.round(a*Math.sqrt(Math.max(0,1-(y/b)*(y/b)))));g.fillRect(a-w,y+b,w*2,1);}PXE.set(k,v);q=v;}}
  if(q&&q.width){const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(q,snapB(cx)-a*BLOCK,snapB(cy)-b*BLOCK,a*2*BLOCK,b*2*BLOCK);c.imageSmoothingEnabled=sm;return;}}
''')
# 방 그림: 지금 있는 방만 들고 있고, 큰 그림은 화면 밖에서 풀어 멈칫하지 않게
R('''   o.im.onload=()=>{const c=document''','''   o.im.onload=async()=>{if(!o.im)return;const big=o.im.naturalWidth>700;
     if(big){try{const b=await(o.im.decode?o.im.decode():0);}catch(e){}if(PIX_CACHE[src]!==o)return;const im=o.im;im.width=im.naturalWidth;im.height=im.naturalHeight;o.cv=im;return;} /* 큰 그림은 복사하지 않고 그대로 쓴다 (메모리 절반) */
     const c=document''')
R('const b=await(o.im.decode?o.im.decode():0);','if(o.im.decode)await o.im.decode();')
R('''function drawPixelRoom(src,x,y,w,h){''','''function pixTrim(){ /* 지나온 방 그림은 비워 메모리를 아낀다 */
 const d=inInterior,R=d&&roomMap(),keep=d?[R&&R.img,R&&R.night,liftImg(d),"assets/pent-plant-v1.png"]:[];
 if(R&&(R===ROOMS.pent||R===ROOMS.roof))keep.push(ROOMS.pent.img,ROOMS.roof.img);
 for(const k in PIX_CACHE)if(!keep.includes(k)&&!(typeof COURT!=="undefined"&&COURT.src===k)&&/shop-|home-|cinema|cafe|bank|penthouse|roof-/.test(k))delete PIX_CACHE[k];}
function drawPixelRoom(src,x,y,w,h){''')
R(' for(const k in PIX_CACHE)if(/shop-(dl-|porsche)/.test(k)&&!k.includes(shopRoomKey(inInterior)+"-"))delete PIX_CACHE[k]; /* 지나온 방 그림은 비워 메모리를 아낀다 */\n',' pixTrim();\n')
R('render.mr!==inInterior){render.mr=inInterior;','render.mr!==inInterior){render.mr=inInterior;pixTrim();')
R('else if(!inInterior)render.mr=null;','else if(!inInterior&&render.mr){render.mr=null;pixTrim();}')
# 실내 사람과 이야기하기
R('function interiorInteract(){\n','''/* 건물 안 사람과 이야기: 직원은 하는 일까지 바로 이어 준다 */
const IN_SAY=[[/딜러/,["어서 오세요. 마음에 드는 차가 있으면 편하게 말씀하세요.","시승은 어렵지만 문은 열어 보셔도 됩니다.","이 차는 엔진 소리부터 다릅니다."]],[/경찰|수사관|서장|청장/,["무슨 일로 오셨습니까? 신고는 민원 창구에서 받습니다.","요즘 이상한 힘을 쓰는 사람이 있다는 제보가 많습니다.","밤길 조심하십시오."]],
 [/군인|부대|특수/,["충성! 용무를 말씀해 주십시오.","이곳은 훈련 중입니다. 천천히 둘러보십시오.","식당 밥이 오늘은 괜찮습니다."]],[/소방/,["불은 작을 때 잡아야 합니다. 119 잊지 마세요.","언제든 1분 안에 출동합니다."]],[/경비/,["안녕하십니까. 수상한 사람을 보면 알려 주세요.","뛰어다니지만 않으시면 됩니다."]],
 [/신부|수녀/,["평안하세요. 언제든 쉬었다 가세요.","마음이 무거울 땐 촛불을 하나 켜 보세요."]],[/의사|간호|약사/,["어디가 불편하세요?","무리하지 말고 물을 많이 드세요."]],[/가수|피아노|드럼/,["오늘 무대 잘 봐 주세요!","다음 곡이 진짜예요."]],[/해설|궁궐/,["이 자리는 임금님이 신하를 만나던 곳이에요.","천천히 보시면 숨은 용무늬가 보여요."]],
 [/역무/,["기차는 안쪽 승강장에서 탑니다.","놓고 내린 물건은 없으신지 확인하세요."]],[/주방|요리|빵집|카페|직원|점원|상인|매니저|안내|승무원|사장/,["어서 오세요. 필요한 게 있으면 말씀하세요.","오늘 손님이 많네요. 천천히 보세요.","찾으시는 게 있으면 도와드릴게요."]],[/./,["안녕하세요. 여기 자주 오세요?","오늘 날씨가 참 좋네요.","여긴 처음인데 구경할 게 많네요.","요즘 밤에는 악마가 나온다던데, 조심하세요."]]];
const inSay=n=>pick(IN_SAY.find(q=>q[0].test(n.role||"손님"))[1]);
function inTalkTo(){ /* 옆에 있는 사람. 직원은 계산대 너머에서도 된다 */
 if(wanted>0||interiorAlertT>0||!inInterior||inInterior.kind==="home"||inInterior.kind==="zoo"||inInterior.kind==="bank"&&heist)return null;let b=null,bd=1e9;
 for(const n of interiorNPCs){if(n.dead||n.beast||n.entryDelay>0||n.panic>0||n.stunT>0||n.charmedT>0||isThrall(n)||n.rival||n.pursuit||n.aiState&&n.aiState!=="calm")continue;const d=Math.hypot(n.x-player.x,n.y-player.y);if(d<(n.clerk?118:n.role?86:66)&&d<bd){bd=d;b=n;}}return b;}
function inTalk(n){
 const nm=n.role||"손님",sv=interiorPoints().filter(p=>Math.hypot(p.x-n.x,p.y-n.y)<190&&(n.clerk||/안내|경찰|직원|소방|신부|딜러/.test(nm))&&!/나가기|엘리베이터|앉기|숨기|계단|가기$|자판기|눕기|자기/.test(p.label)).sort((a,b)=>Math.hypot(a.x-n.x,a.y-n.y)-Math.hypot(b.x-n.x,b.y-n.y)).slice(0,2);
 if(!n.sit){n.face=Math.atan2(player.y-n.y,player.x-n.x);n.wait=Math.max(n.wait||0,4);n.vx=n.vy=0;}player.face=Math.atan2(n.y-player.y,n.x-player.x);player._dir=dirFromFace(player.face);
 const show=line=>{openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>💬 '+nm+'</h2><div class="sk">“'+line+'”</div>'+sv.map((p,i)=>'<button class="dBtn gold" data-is="'+i+'">'+p.label.replace(/^E /,"")+'</button>').join("")+'<button class="dBtn" id="inMore">💬 더 이야기하기</button><button class="dBtn" id="inOut">🚪 나가는 길 묻기</button>');
  $("uiClose").onclick=closePanel;$("inMore").onclick=()=>{let l=line;for(let i=0;i<8&&l===line;i++)l=inSay(n);show(l);};$("inOut").onclick=()=>{closePanel();if(!outNav)outStart();};
  $("uiCard").querySelectorAll("[data-is]").forEach(b=>b.onclick=()=>{closePanel();sv[+b.dataset.is].fn();});};
 show(inSay(n));beep(587,.1,"triangle",.04);}
function interiorInteract(){
''')
R(' if(best)return{label:best.label,x:best.x,y:best.y,fn:best.fn};',''' {const n=inTalkTo();if(n){const d=Math.hypot(n.x-player.x,n.y-player.y);if(!best||d<44&&d<bd&&!n.clerk)return{label:"E 💬 "+(n.role||"손님")+"에게 말 걸기",x:n.x,y:n.y,fn:()=>inTalk(n)};}}
 if(best)return{label:best.label,x:best.x,y:best.y,fn:best.fn};''')
open(p,'w').write(t)
