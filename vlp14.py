# 조각 여섯 개, 전시실
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
    R('HK_PART=["발","손","팔","다리","머리카락","허리","엉덩이","가슴","머리","눈"],HK_N=10,HK_AT=["종로","한남동","서울역","왕십리","압구정","동대문","남산","잠실","신림","광화문"]','HK_PART=["머리","가슴","허리","다리","발","팔"],HK_N=6,HK_AT=["종로","한남동","서울역","왕십리","압구정","동대문"]')
    R('const HK_WAIT=4; /* 단서를 찾기 전에는 네 번째 사건에서 멈춰 기다린다 */','const HK_WAIT=2; /* 단서를 찾기 전에는 두 번째 사건에서 멈춰 기다린다 */')
    R('나온 사건 수(열 번째면 실패)','나온 사건 수(여섯 번째면 실패)')
    # 사건이 줄어든 만큼 사이를 늘린다
    R('hkR.nt=q?240:rand(200,300);','hkR.nt=q?540:rand(200,300);')
    R('hkR.nt===undefined?story.hc?160:80','hkR.nt===undefined?story.hk?420:story.hc?160:80')
    # 열 조각이던 저장은 여섯 조각에 맞춘다
    R('v:4,known:[...nameKnownIds]};}','v:4,h6:1,known:[...nameKnownIds]};}')
    R('story.hc=clamp(d.hc|0,0,HK_N-1);','story.hc=clamp(d.h6?d.hc|0:Math.min(4,Math.ceil((d.hc|0)*.6)),0,HK_N-1);')
    R('rlGet("eye",story.hk.n)','rlGet("eye",story.hk.n+4)')
    R('else hkR={nu:hkR.nu','else hkR={nu:hkR.nu',0)
    i=s.index('function hkDoll(fin){');j=s.index('function hkLost(){',i)
    s=s[:i]+'''function hkShowcase(n){ /* 받침대 위의 마네킹과 조각 액자 여섯 개 */
 const f=HK_PART.map((k,i)=>'<div class="hkF'+(i<n?" on":"")+(i===n-1?" now":"")+'"><i'+(i<n?' style="background-position:'+i*20+'% 0"':'')+'></i><b>'+(i<n?k:"비어 있음")+'</b></div>').join("");
 return'<div class="hkRoom"><div class="hkBeam"></div><div class="hkPole"></div><img src="assets/doll6-'+clamp(n,1,HK_N)+'-v1.webp" alt="꿰맨 마네킹"><div class="hkBase"><span>제목 없음 · '+n+'/'+HK_N+'</span></div></div><div class="hkRow">'+f+'</div>';}
function hkDoll(fin){const n=clamp(story.hc|0,1,HK_N),full=fin===2;beep(98,.7,"sine",.06);
 openPanel('<div class="dlg hkD"><div class="dlgBody"><span class="dlgName">숨은 전시실</span>'+hkShowcase(n)+'<div class="dlgText">'+(full?'전시실의 마지막 액자가 채워졌다. <b>완성된 마네킹</b>만 남기고 범인은 사라졌다.':(fin?'집을 수색하던 경찰이 연못 옆 철문을 열었다. 계단 아래, <b>미술관처럼 꾸민 방</b>이 있다.':'철문 아래 계단을 내려가자 조명이 하나씩 켜진다. <b>미술관처럼 꾸민 방</b>이다.')+' 받침대 위에 <b>사람을 이어 꿰맨 마네킹</b>이 서 있다.<br>빈 액자: <b>'+(HK_PART.slice(n).join(", ")||"없음")+'</b><br>벽에는 이렇게 적혀 있다. “<b>한쪽 눈은 유리 눈으로.</b>”'+(fin?'<br><br>사라진 것들은 <b>전부 여기 있었다.</b>':'<br><br>받침대 밑에 <b>젖은 메모</b>가 붙어 있다.<br>“<b>'+VL_Z[0][story.hk.z>>2&1]+'</b>”'))+'</div><button class="dBtn gold" id="hkD">'+(fin?'🕯 불을 끄고 나온다':'📝 메모를 기억한다')+'</button></div></div>');$("hkD").onclick=closePanel;}
'''+s[j:]
    R('열 조각이 모두 채워졌다: 처음부터','여섯 조각이 모두 채워졌다: 처음부터')
    # 전시실을 이미 본 사람에게만 완성된 모습을 보여 준다
    R('const seen=story.hk&&story.hk.v&8;story.hk=null;story.hc=0;hkR={nt:420};','const seen=story.hk&&story.hk.v&8;if(seen&&!hkPanel()&&!player.dead){story.hc=HK_N;hkDoll(2);}story.hk=null;story.hc=0;hkR={nt:420};')
    R('.dlgBody{flex:1;min-width:0}','''.dlgBody{flex:1;min-width:0}
.hkRoom{position:relative;height:min(42vh,400px);margin:6px 0 0;overflow:hidden;border:1px solid #6d5a34;background:linear-gradient(180deg,#0d0a12 0,#1d1626 62%,#2a1f2b 78%,#120d14 78.4%,#1c1519 100%)}
.hkBeam{position:absolute;inset:0;background:radial-gradient(ellipse 34% 11% at 50% 91%,rgba(255,226,160,.5),transparent),conic-gradient(from 180deg at 50% -8%,transparent -17deg,rgba(255,226,160,.26) 0,transparent 17deg);background:radial-gradient(ellipse 34% 11% at 50% 91%,rgba(255,226,160,.45),transparent 100%),radial-gradient(ellipse 30% 78% at 50% 30%,rgba(255,226,160,.24),transparent 100%)}
.hkPole{position:absolute;left:calc(50% - 3px);width:6px;top:30%;bottom:9%;background:linear-gradient(90deg,#3b3540,#8d8494,#3b3540)}
.hkRoom img{position:absolute;left:50%;transform:translateX(-50%);bottom:9.5%;height:87%;width:auto;image-rendering:auto;filter:drop-shadow(0 6px 8px rgba(0,0,0,.6))}
.hkBase{position:absolute;left:50%;transform:translateX(-50%);bottom:0;width:190px;height:9.5%;min-height:26px;background:linear-gradient(180deg,#5a5160,#2b2530);border-top:3px solid #8d8494;display:flex;align-items:center;justify-content:center}
.hkBase span{font-size:12px;color:#1b1509;background:#d2ab68;padding:1px 9px;white-space:nowrap}
.hkRow{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:8px 0 10px}
.hkF{text-align:center;font-size:12px;color:#8a8090;min-width:0}.hkF i{display:block;aspect-ratio:15/26;height:min(11vh,104px);margin:0 auto 3px;border:2px solid #3d3527;background:#0e0b12}
.hkF.on i{border-color:#a98a4e;background:#231b2b url("assets/doll6-t-v1.webp") 0 0/600% 100% no-repeat}.hkF.on{color:#e9d9b5}.hkF.now i{border-color:#ff5a64;box-shadow:0 0 8px rgba(255,90,100,.6)}.hkF b{font-weight:normal;white-space:nowrap}
@media(max-width:560px){.hkF{font-size:10px}.hkRow{gap:4px}.hkRoom{height:min(31vh,280px)}}
@media(min-width:760px){.hkD .dlgBody{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto auto 1fr auto;column-gap:18px}.hkD .dlgName{justify-self:start;grid-column:1/-1;margin-top:0}.hkD .hkRoom{grid-row:2/5;height:min(66vh,560px)}.hkD .hkRow,.hkD .dlgText,.hkD .dBtn{grid-column:2}.hkD .dBtn{align-self:end;margin-bottom:0}}''')
    return s
