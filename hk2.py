s=open('hk.js',encoding='utf8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
cut('const HK_NEWS=','const HK_CLUE=','''const HK_PART=["발","손","팔","다리","머리카락","허리","엉덩이","가슴","머리","눈"],HK_N=10,HK_AT=["종로","한남동","서울역","왕십리","압구정","동대문","남산","잠실","신림","광화문"];
const hkNews=n=>HK_AT[n-1]+"에서 "+(n===1?"20대 여성이 변사체로 발견됐습니다. 신체 일부가 사라졌습니다.":n===2?"또 20대 여성이 변사체로 발견됐습니다. 수법이 같습니다. 이번에는 "+HK_PART[1]+"이 사라졌습니다.":"20대 여성 피해자가 또 나왔습니다. 벌써 "+n+"명째입니다. 이번에 사라진 것은 "+HK_PART[n-1]+"입니다.");
const HK_WAIT=4; /* 단서를 찾기 전에는 네 번째 사건에서 멈춰 기다린다 */
''')
R('story.hc>0&&!(story.hk&&story.hk.s>5)?["📺 뉴스 속보",HK_BOARD[Math.min(story.hc,HK_BOARD.length)-1]]:null','story.hc>0&&!(story.hk&&story.hk.s>5)?["📺 뉴스 속보",story.hc===1?"20대 여성 변사체 발견":"20대 여성 "+story.hc+"번째 피해, 수법 동일"]:null')
R('"남산공원에서 <b>범인</b>을 잡아라"','"남산공원에서 <b>범인</b>을 잡아라. 마지막 조각이 채워지기 전에"')
R('"피 묻은 칼"]','"작업실의 마네킹"]')
R('"칼에서 피해자 다섯 명의 피가 나왔어요. 증거 셋, 이제 돈으로도 못 빠져나가요."','"마네킹이라니… <b>사람에게서 하나씩 가져다 맞추고 있었던 거예요.</b> 다 채워지면 그자는 사라질 거예요.","증거 셋이면 이제 돈으로도 못 빠져나가요."')
cut(' if((story.hc|0)<HK_NEWS.length',' if(hkR.f&&','''; if((q?q.s<6:(story.hc|0)<HK_WAIT)&&!panel&&hkCalm()&&!enemies.some(e=>e._hk==="wait"||e._hk==="boss")&&(hkR.nt=(hkR.nt===undefined?story.hc?160:80:hkR.nt)-dt)<=0){const n=story.hc=(story.hc|0)+1;hkR.nt=q?150:rand(200,300);hkR.nu=timeNow+70;beep(740,.12,"square",.03);
  if(n>=HK_N){hkLost();return;}toast("📺 <b>뉴스 속보</b><br>"+hkNews(n)+(q&&n===HK_N-1?"<br><b>이제 한 조각만 남았다!</b>":""),6000);updateHUD();saveGame(false);}
'''.lstrip('; '))
s=s.replace('\nif((q?q.s<6','\n if((q?q.s<6')
R('e._hk=0;e._gone=true;e._run=8;hkGo(5);toast("🔪 남자가 서류 가방을 버리고 갔다. 안에 <b>피 묻은 칼</b>이 있다<br>📁 증거 3/3 확보",5600);return false;','e._hk=0;e._gone=true;e._run=8;hkGo(5);hkR.w=2.5;hkDoll();return false;')
R('/* 이야기 속 범인의 움직임. true면 여기서 끝 */','''/* 숨은 작업실: 채워진 곳은 색이 있고, 비어 있는 곳은 점선이다 */
function hkDoll(){const n=clamp(story.hc|0,0,HK_N),on=k=>HK_PART.indexOf(k)<n,A=k=>on(k)?'fill="#e8dcc8" stroke="#6b5f4e" stroke-width="2"':'fill="none" stroke="#8a7f9a" stroke-width="2" stroke-dasharray="4 4"';
 const eye=on("눈")?'#2a2230':'#8a7f9a',svg='<svg viewBox="0 0 120 220" style="width:100%;height:100%;background:#17121f"><path d="M42 34Q40 8 60 8Q80 8 78 34L82 62L72 56V30H48V56L38 62Z" '+A("머리카락")+'/><ellipse cx="60" cy="34" rx="14" ry="18" '+A("머리")+'/><circle cx="54" cy="33" r="2.6" fill="none" stroke="'+eye+'"/><circle cx="66" cy="33" r="2.6" fill="none" stroke="'+eye+'"/><path d="M42 58H78L75 88H45Z" '+A("가슴")+'/><path d="M46 90H74L72 108H48Z" '+A("허리")+'/><path d="M46 110H74L80 130H40Z" '+A("엉덩이")+'/><path d="M38 60L30 106H38L43 80Z M82 60L90 106H82L77 80Z" '+A("팔")+'/><ellipse cx="33" cy="115" rx="5" ry="7" '+A("손")+'/><ellipse cx="87" cy="115" rx="5" ry="7" '+A("손")+'/><path d="M41 133H58L55 192H46Z M62 133H79L74 192H65Z" '+A("다리")+'/><path d="M45 195H55V204H38Z M65 195H75L82 204H65Z" '+A("발")+'/><path d="M60 204V216M40 216H80" stroke="#6b5f4e" stroke-width="3"/></svg>';
 beep(98,.7,"sine",.06);openPanel('<div class="dlg"><div class="dlgPortrait" style="background:#17121f">'+svg+'</div><div class="dlgBody"><span class="dlgName">숨은 작업실</span><div class="dlgText">남자가 나온 셔터 안쪽에 불이 켜져 있다. 한가운데 <b>만들다 만 마네킹</b>이 서 있다.<br><br>채워진 조각 <b>'+n+'/'+HK_N+'</b> · 빈 자리: '+(HK_PART.slice(n).join(", ")||"없음")+'<br><br>벽에는 이렇게 적혀 있다. “<b>마지막은 눈.</b>”</div><button class="dBtn gold" id="hkD">📁 사진을 찍는다 · 증거 3/3 확보</button></div></div>');$("hkD").onclick=closePanel;}
function hkLost(){ /* 열 조각이 모두 채워졌다: 처음부터 다시 찾을 수 있다 */
 enemies.forEach(e=>{if(/^hk-/.test(e.stId||""))e._st="gone";});enemies=enemies.filter(e=>!e._hk||isThrall(e));story.hk=null;story.hc=0;hkR={nt:420};
 beep(80,.9,"sawtooth",.05);toast("🕯 <b>마지막 조각이 채워졌다</b><br>범인은 완성된 마네킹과 함께 사라졌다. 언젠가 또 단서가 나올지도 모른다",7000);updateHUD();saveGame(true);}
/* 이야기 속 범인의 움직임. true면 여기서 끝 */''')
R('player.maxhp+=50;player.hp=player.maxhp;','q.n=clamp(story.hc|0,1,HK_N-1);player.maxhp+=hkPay(q.n);player.hp=player.maxhp;')
R('function hkLast(){','const hkPay=n=>50+(HK_N-1-n)*10; /* 조각이 적을 때 잡을수록 크다 */\nfunction hkLast(){')
R('최대 체력 +50 · 범인은 교도소에 있다"','칭호 <b>마지막 조각을 막은 자</b> · 최대 체력 +"+hkPay(story.hk.n)')
R('"✅ 끝 — 범인은 교도소에 갇혔다"','"🏅 칭호 <b>마지막 조각을 막은 자</b><br>✅ 조각 "+q.n+"개에서 범인을 잡았다. 범인은 교도소에 있다"')
R('+"<br>"+HK_CLUE[q.k][0]','+(q.s<6?"<br>"+hkLeft():"")+"<br>"+HK_CLUE[q.k][0]')
R('function hkHtml(){','const hkLeft=()=>story.hk.s>4?"🪆 마네킹 <b>"+story.hc+"/"+HK_N+"</b>":"📺 피해자 <b>"+story.hc+"명</b>"; /* 작업실을 찾기 전에는 무엇을 모으는지 모른다 */\nfunction hkHtml(){')
R('return"<br>🕯 "+spotTxt(p)','return"<br>🕯 "+hkLeft()+" · "+spotTxt(p)')
R('on:d.on?1:0};}','on:d.on?1:0,n:clamp(d.n|0,1,9)};}')
s=s.replace('story.hc 나온 사건 뉴스 수','story.hc 나온 사건 수(열 번째면 실패)')
open('hk.js','w',encoding='utf8').write(s)
p=open('hkp.py').read();p=p.replace('clamp(d.hc|0,0,HK_NEWS.length)','clamp(d.hc|0,0,HK_N-1)');open('hkp.py','w').write(p)
t=open('hk.cjs').read()
t=t.replace("const talk=async()=>{for","const until=async(f,ms=15000)=>{for(let t=0;t<ms;t+=200){if(await ev(f))return;await w(200);}console.log('기다렸지만 안 됨',f.toString(),await st());};\nconst talk=async(call)=>{if(call)await until(()=>hkPanel());for")
t=t.replace("await w(1800);await talk();\nawait ev(()=>{player.x=3400;player.y=1760});await w(2500);","await talk(1);\nawait ev(()=>{player.x=3400;player.y=1760});await until(()=>stOut('hk-w'));")
t=t.replace("await w(1200);console.log(await st(),await ev(()=>$('objective')","await until(()=>hkR.g&&hkR.g['hk-g2']);console.log(await st(),await ev(()=>$('objective')")
t=t.replace("await w(700);console.log(await st());await talk();await w(1900);await talk();console","await until(()=>hkPanel());console.log(await st());await talk();await w(300);await talk(1);console")
t=t.replace("player.x=2000;player.y=2040});await w(700);await ev","player.x=2000;player.y=2040});await until(()=>enemies.some(e=>e._hk));await ev")
t=t.replace("await w(1600);console.log('들킴'","await until(()=>!E._hk);console.log('들킴'")
t=t.replace("player.x=2100;player.y=2040});await w(800);","player.x=2100;player.y=2040});await until(()=>enemies.some(e=>e._hk));await w(500);")
t=t.replace("await ev(()=>clearInterval(I));await w(1900);console.log(await st());await talk();","await ev(()=>clearInterval(I));await sh('doll');console.log(await st());await ev(()=>$('hkD')&&$('hkD').click());await talk(1);")
t=t.replace("player.x=3450;player.y=5000});await w(600);","player.x=3450;player.y=5000;hkR.w=0});await until(()=>hkPanel());")
t=t.replace("await w(3500);console.log(await st());await talk();await w(17000)","await until(()=>hkPanel());console.log(await st());await talk();await until(()=>jailed.some(q=>q.hk),25000);await w(300)")
t=t.replace("console.log(JSON.stringify(er))","await ev(()=>{closePanel();story.hk={s:4,c:0,k:'ear',p:[],on:1};story.hc=9;hkR={nt:0}});await w(600);console.log('실패',await ev(()=>JSON.stringify([story.hk,story.hc,T.slice(-1)])));console.log(JSON.stringify(er))")
open('hk.cjs','w').write(t)
