F='st/demon/index.html';s=open(F,encoding='utf8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
R('player.maxhp+=hkPay(q.n);player.hp=player.maxhp;','player.hp=player.maxhp;')
i=s.index('const hkPay=n=>');j=s.index('function hkLast(){',i);s=s[:i]+s[j:]
R('"당신이 그 단서를 지나쳤다면 아무도 몰랐을 거예요. 고마워요."]','"그리고 이거… 마네킹 앞 상자에 들어 있던 <b>유리 눈</b>이에요. 증거 목록에도 없더라고요. <b>당신이 가지세요.</b>"]')
R('''toast("🕯 <b>히든 스토리 「주인 없는 물건」 끝</b><br>칭호 <b>마지막 조각을 막은 자</b> · 최대 체력 +"+hkPay(story.hk.n),7000);}''','''toast("🕯 <b>히든 스토리 「주인 없는 물건」 끝</b><br>칭호 <b>마지막 조각을 막은 자</b>",5000);rlGet("eye",story.hk.n);}''')
R('/* ===== 숨은 이야기: 주인 없는 물건 =====','''/* ===== 유물 =====
   새 유물은 RELICS에 한 줄 더하고 얻는 곳에서 rlGet("이름",값)을 부르면 가방의 유물 칸에 나온다.
   story.rl {이름: 1 이상의 값}. 값은 유물마다 뜻이 다르다. 가지고만 있어도 효과가 난다 */
let rlT={};
const RELICS={
 eye:{n:"유리 눈",g:"히든 유물",svg:'<svg viewBox="0 0 40 40" style="width:100%;height:100%"><circle cx="20" cy="20" r="16" fill="#f4efe6" stroke="#5b4b6e" stroke-width="2"/><path d="M8 13Q12 16 11 20M31 26Q28 25 27 29M29 9Q28 12 30 14" fill="none" stroke="#c96a72" stroke-width="1"/><circle cx="20" cy="20" r="8" fill="#8f2436" stroke="#3c0f1a" stroke-width="1.5"/><circle cx="20" cy="20" r="3.6" fill="#120a14"/><circle cx="17" cy="16" r="2.4" fill="#fff"/></svg>',
  d:v=>["<b>꿰뚫어 보기</b> · 정체를 숨긴 범죄자 머리 위에 붉은 눈이 보인다","<b>마지막 조각</b> · 쓰러질 때 체력 40%로 버틴다. "+rlMin(v)+"에 한 번"]}};
const rlHas=k=>!!(story.rl&&story.rl[k]),rlCool=v=>180+clamp(v-4,0,5)*24; /* 유리 눈: 조각이 적을 때 잡을수록 자주 버틴다. 3분에서 5분 */
const rlMin=v=>{const t=rlCool(v),m=t/60|0,q=t%60;return m+"분"+(q?" "+q+"초":"");};
function rlLoad(d,hk){const o={};if(d&&typeof d==="object")for(const k in RELICS)if(+d[k]>0)o[k]=clamp(d[k]|0,1,99);if(hk&&hk.s>5&&!o.eye)o.eye=hk.n;return o;}
function rlGet(k,v){const D=RELICS[k];if(!D||rlHas(k))return;(story.rl||(story.rl={}))[k]=Math.max(1,v|0);sContract();burst(player.x,player.y-34,"#ff5a64",60,300);updateHUD();saveGame(true);
 openPanel('<div class="dlg"><div class="dlgPortrait" style="display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;background:#17121f">'+D.svg+'</div><div class="dlgBody"><span class="dlgName">'+D.n+'</span><div class="dlgSub">'+D.g+'을 얻었다</div><div class="dlgText">'+D.d(story.rl[k]).join("<br><br>")+'</div><button class="dBtn gold" id="rlOk">가방에 넣는다</button></div></div>');$("rlOk").onclick=closePanel;}
function rlHtml(){const L=Object.keys(RELICS).filter(rlHas);return L.length?'<div class="gradeTitle" style="color:#ff8a94">유물</div>'+L.map(k=>{const D=RELICS[k];return'<div class="shopRow"><span class="bagIc">'+D.svg+'</span><div class="grow"><div class="nm">'+D.n+'</div><div class="ds">'+D.d(story.rl[k]).join("<br>")+(k==="eye"&&rlT.eye>timeNow?"<br>다시 버티기까지 "+Math.ceil(rlT.eye-timeNow)+"초":"")+'</div></div></div>';}).join(""):"";}
function rlSave(){ /* 쓰러지는 순간 한 번 버틴다 */
 if(!rlHas("eye")||rlT.eye>timeNow)return;rlT.eye=timeNow+rlCool(story.rl.eye);player.hp=Math.round(player.maxhp*.4);player.dashT=1.5;burst(player.x,player.y-34,"#ff5a64",60,320);shake=7;beep(140,.5,"sine",.06);toast("<b>유리 눈이 깜빡였다!</b><br>쓰러지지 않고 버텼다",3600);}
function rlMarks(){if(!rlHas("eye")||inInterior||inStation)return;enemies.forEach(e=>{if(e.dead||isThrall(e)||isCrew(e)||e._cuf||!(e.sub==="killer"&&!e.outed||e.vil==="fire"&&!e.outed||e.sub==="robber"&&!e.out&&!crookOpen(e))||!inView(e.x,e.y,60))return;
 const x=snapB(e.x),y=snapB(e.y-118+Math.sin(timeNow*3)*2);["..kkkkk..",".kwwrwwk.","kwwrkrwwk",".kwwrwwk.","..kkkkk.."].forEach((r,j)=>{for(let i=0;i<9;i++)if(r[i]!==".")px(ctx,x+(i-4.5)*3.5,y+(j-2.5)*3.5,3.65,3.65,r[i]==="k"?"#2a0f16":r[i]==="r"?"#ff3b4a":"#fff1ea");});});}
/* ===== 숨은 이야기: 주인 없는 물건 =====''')
R('story.hk=hkLoad(d.hk);','story.hk=hkLoad(d.hk);story.rl=rlLoad(d.rl,story.hk);')
R('hkR={};hrLoad(null);','hkR={};rlT={};hrLoad(null);')
R(' if(player.hp<=0&&!player.dead){player.dead=true;player.hp=0;player.respawnT=1.8;',' if(player.hp<=0&&!player.dead)rlSave();\n if(player.hp<=0&&!player.dead){player.dead=true;player.hp=0;player.respawnT=1.8;')
R('function drawStoryMarks(){\n','function drawStoryMarks(){\n rlMarks();\n')
R('''  '<div class="gradeTitle" style="color:#4ade80">💚 회복</div><div class="sk" style="text-align:left">\'''','''  rlHtml()+'<div class="gradeTitle" style="color:#4ade80">💚 회복</div><div class="sk" style="text-align:left">\'''')
R('20261230-228','20261230-229')
open(F,'w',encoding='utf8').write(s);open('st/demon/version.json','w').write('{"build": "20261230-229"}\n')
