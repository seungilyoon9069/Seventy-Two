# 다섯째 증거 = 연못에 버린 칼. 자리는 매번 다르고 실마리 넷으로 알아낸다
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    R('"작업실의 마네킹"],HK_ASK=240;','"연못에서 건진 범인의 칼"],HK_ASK=1200;')
    R('v:clamp(d.v|0,0,7),iv:','v:clamp(d.v|0,0,127),z:clamp(d.z|0,0,7),w:clamp(d.w|0,0,255),f:clamp(d.f|0,0,3),iv:')
    R('"<b>반포 대저택</b> 뒷마당에서 마지막 증거를 찾아라"','"<b>반포 대저택</b>에서 범인의 <b>칼</b>을 찾아라"')
    R('금고에서 나온 열쇠, 이름표에 <b>연못 옆</b>이라고 했죠? 마지막 하나만 찾아 주세요!','마지막 하나는 <b>흉기</b>예요. 아직 칼이 안 나왔어요. 뭐든 적어 두는 버릇이 있는 사람이에요. 버린 자리도 <b>집 안 어딘가에</b> 남겼을 거예요.')
    R('"<b>증거 다섯 개.</b> 이제 돈으로도 못 빠져나가요."','"건져 낸 칼에서 피해자들의 피가 나왔어요. <b>증거 다섯 개.</b> 이제 돈으로도 못 빠져나가요."')
    R('그런데 눈치를 채고 <b>남산공원</b>으로 도망쳤어요.','그런데 그자가 <b>남산공원</b>으로 도망쳤어요.')
    R("""벽에는 이렇게 적혀 있다. “<b>마지막은 눈.</b>”</div><button class="dBtn gold" id="hkD">📁 사진을 찍는다 · 증거 5/5 확보</button>""","""벽에는 이렇게 적혀 있다. “<b>마지막은 눈.</b>”<br><br>칼 거치대는 <b>비어 있다</b>. 옆에 젖은 메모가 붙어 있다.<br>“<b>'+VL_Z[0][story.hk.z>>2&1]+'</b>”</div><button class="dBtn gold" id="hkD">📝 메모를 기억한다</button>""")
    R('[962,1090,"🐟 잉어 밥 주기","vl-koi"]','...VL_SP.map((p,i)=>[...p,"🐟 연못 들여다보기","vl-p"+i])')
    R('[475,600,"🍷 와인 둘러보기","vl-wine"]','[475,600,"🍷 와인 둘러보기","vl-wine"],[1266,1636,"🧺 선반 살펴보기","vl-net"]')
    R('const VL_X={','''/* 연못 물가 여덟 자리: 1 짝 · 2 왼쪽/오른쪽 · 4 집 쪽/대문 쪽 */
const VL_SP=[[488,922],[612,922],[850,922],[960,1010],[530,1325],[650,1325],[800,1325],[960,1180]];
const VL_Z=[["집에서 가까운 물가. 창문에서 보이는 곳이 안전하다","대문에서 가까운 물가. 집에서 멀수록 좋다"],["해가 지는 쪽에 가라앉혔다","해가 뜨는 쪽에 가라앉혔다"]];
const VL_X={''')
    R(' if(k==="vl-koi"){',''' if(/^vl-p\\d$/.test(k)){vlPond(+k[4]);return;}
 {const q=vlStory();if(q&&q.c>1&&vlHint(q,k))return;}
 if(k==="vl-koi"){''')
    R('"vl-art":"','"vl-net":"🧺 <b>세탁실 선반.</b> 수건 사이에 연못 청소용 뜰채가 세워져 있다","vl-art":"')
    R('KOI.food=timeNow+9;KOI.fx=player.x;KOI.fy=player.y;','vlFeed(false);')
    R('if(q.v!==7){','if((q.v&7)!==7){')
    R('hkGo(5);hkR.w=2.5;hkDoll();return;}\n if(!q)','q.v|=8;hkDoll();updateHUD();saveGame(true);return;}\n if(!q)')
    R(' q.c=2;q.on=0;',' q.c=2;q.on=0;q.z=Math.random()*8|0;q.w=q.f=0;')
    R('const vlLeft=()=>{','''const vlHn=q=>[3,4,5,6].filter(b=>q.v>>b&1).length;
/* 실마리: 작업실 메모(집/대문 쪽) · 2층 서재 책(왼/오른쪽) · 갤러리 수첩(잉어) · 세탁실 뜰채 */
function vlHint(q,k){
 const say=m=>{toast(m,7000);beep(640,.14,"triangle",.05);updateHUD();saveGame(true);return true;};
 if(k==="vl-book"){q.v|=32;return say("📚 해부학 책 사이에 손으로 쓴 쪽지가 끼워져 있다<br>“<b>"+VL_Z[1][q.z>>1&1]+"</b>”");}
 if(k==="vl-art"){const n=q.f|0;q.v|=64;q.f=3;return say(n<3?"🖼 액자 뒤에 수첩과 <b>잉어 밥 봉지</b>가 있다<br>“쇠 냄새 때문인지 <b>그 자리에는 잉어가 오지 않는다</b>”<br>🐟 잉어 밥 세 줌을 챙겼다":"🖼 수첩에는 “<b>그 자리에는 잉어가 오지 않는다</b>”라고 적혀 있다");}
 if(k==="vl-net"&&!(q.v&16)){q.v|=16;return say("🥅 수건 사이에서 연못 청소용 <b>뜰채</b>를 찾았다. 손잡이가 아주 길다");}
 return false;}
function vlFeed(no){KOI.food=timeNow+9;KOI.fx=player.x;KOI.fy=player.y;KOI.no=no;(KOI.L||[]).forEach(f=>f.fl=0);}
function vlPond(i){
 const q=vlStory();if(!q||q.c<2){vlAct("vl-koi");return;}
 const net=q.v&16,fd=q.v&64,dn=q.w>>i&1;
 openPanel('<div class="dlg"><div class="dlgBody"><span class="dlgName">연못</span><div class="dlgText">'+(dn?"이미 건져 본 자리다.":"물이 깊고 어두워 바닥이 보이지 않는다.")+(net||fd?"":"<br>맨손으로는 바닥까지 닿지 않는다.")+(net&&!dn?"<br>한 번 건지는 데 <b>시간이 꽤 걸린다</b>.":"")+'</div>'+(net&&!dn?'<button class="dBtn gold" id="vlN">🥅 여기를 건져 본다</button>':"")+(fd?'<button class="dBtn" id="vlF">🐟 잉어 밥을 뿌린다 (남은 '+(q.f|0)+'줌)</button>':"")+'<button class="dBtn" id="vlC">그만둔다</button></div></div>');
 $("vlC").onclick=closePanel;
 if($("vlF"))$("vlF").onclick=()=>{closePanel();if(!(q.f>0)){toast("🐟 잉어 밥이 떨어졌다. 봉지가 있던 자리에 더 있을 것이다",2800);return;}q.f--;vlFeed(i===q.z);beep(700,.06,"sine",.04);toast("🐟 잉어 밥을 뿌렸다. <b>잉어들을 잘 지켜보자</b>",2600);saveGame(true);};
 if($("vlN"))$("vlN").onclick=()=>{closePanel();if(i===q.z){hkGo(5);hkR.w=4;hkKnife();return;}
  q.w|=1<<i;if(q.iv>0)q.iv=Math.max(1,q.iv-180);else hkR.nt=Math.max(5,(hkR.nt||0)-60);beep(180,.2,"triangle",.05);
  toast("🥅 한참을 휘저었지만 <b>진흙과 낙엽뿐</b>이다<br>"+(q.iv>0?"유영칠이 풀려날 시간이 3분 가까워졌다":"다음 사건이 가까워졌다"),4200);updateHUD();saveGame(true);};}
function hkKnife(){
 beep(98,.7,"sine",.06);openPanel('<div class="dlg"><div class="dlgPortrait" style="background:#0d2238"><svg viewBox="0 0 120 220" style="width:100%;height:100%;background:#0d2238"><path d="M0 150Q30 142 60 150T120 150V220H0Z" fill="#17466e"/><path d="M0 176Q30 168 60 176T120 176" fill="none" stroke="#3d7fb0" stroke-width="2"/><g transform="rotate(18 60 110)"><path d="M52 118V34Q54 16 70 10V118Z" fill="#cfd8e0" stroke="#7b8894" stroke-width="2"/><path d="M64 118V20" stroke="#f4f8fb" stroke-width="2"/><path d="M52 60Q60 70 56 84Q62 96 52 104Z" fill="#8c1f28"/><rect x="46" y="118" width="30" height="7" rx="2" fill="#a58a4c"/><rect x="53" y="125" width="16" height="52" rx="5" fill="#2a2026" stroke="#120d10" stroke-width="2"/><circle cx="61" cy="138" r="2.4" fill="#a58a4c"/><circle cx="61" cy="162" r="2.4" fill="#a58a4c"/></g><path d="M20 150V160M96 148V164M40 152V158" stroke="#8fc4e8" stroke-width="3" stroke-linecap="round"/></svg></div><div class="dlgBody"><span class="dlgName">연못 바닥</span><div class="dlgText">뜰채에 묵직한 것이 걸렸다. 비닐에 싸인 <b>칼</b>이다.<br><br>손잡이에 <b>Y.Y.C</b>라고 새겨져 있다. 날 안쪽에는 씻기지 않은 핏자국이 남았다.</div><button class="dBtn gold" id="hkK">📁 조심해서 담는다 · 증거 5/5 확보</button></div></div>');$("hkK").onclick=closePanel;}
const vlLeft=()=>{if(story.hk.c>1)return"범인의 <b>칼</b>을 찾아라 · 실마리 <b>"+vlHn(story.hk)+"/4</b>";''')
    R('"<br>"+HK_CLUE[q.k][0]+" 첫 단서: "','(q.s===4&&q.c>1?"<br>"+["🪆 메모: “"+VL_Z[0][q.z>>2&1]+"”","🥅 연못 청소용 뜰채","📚 쪽지: “"+VL_Z[1][q.z>>1&1]+"”","🖼 수첩: “그 자리에는 잉어가 오지 않는다”"].map((t,i)=>q.v>>(i+3)&1?t:"▫ 실마리 ???").join("<br>"):"")+"<br>"+HK_CLUE[q.k][0]+" 첫 단서: "')
    R('go=Math.hypot(tx-f.x,ty-f.y)>c.l?1.9:.35;}','go=Math.hypot(tx-f.x,ty-f.y)>c.l?1.9:.35;\n   if(KOI.no&&(f.fl||Math.hypot(KOI.fx-f.x,KOI.fy-f.y)<c.l*3)){f.fl=1;tx=KOI.fx<(B[0]+B[2])/2?B[2]-m-f.k*20:B[0]+m+f.k*20;ty=clamp(B[1]+B[3]-KOI.fy,B[1]+m,B[3]-m);go=1.5;}} /* 칼이 가라앉은 자리에는 다가오다 돌아선다 */')
    # 조사받는 시간은 실제 플레이 20분. 넘기면 풀려나 칼을 옮기고 다시 사람을 해친다
    R('if(hkAsk()&&q.on&&!panel&&!player.dead&&(q.iv-=dt)<=0){q.iv=0;hkR.nt=Math.max(hkR.nt||0,45);toast("🚗 <b>유영칠이 풀려났다</b><br>변호사들이 데리고 나갔다. 다시 사람을 해치기 전에 마지막 증거를 찾아라",5200);updateHUD();saveGame(true);}',
 'if(hkAsk()&&q.on&&!panel&&!player.dead){const a=Math.ceil(q.iv);q.iv-=dt;const b=Math.ceil(q.iv);if(a!==b){updateHUD();if(b===300||b===60){toast("⏱ <b>유영칠이 풀려나기까지 "+b/60+"분</b>",3600);beep(520,.2,"square",.04);}}\n  if(q.iv<=0){q.iv=0;q.z=(q.z+1+(Math.random()*7|0))%8;q.w=0;q.v&=87;hkR.nt=30;toast("🚗 <b>시간이 다 됐다. 유영칠이 풀려났다</b><br>그가 칼을 <b>다른 자리</b>로 옮겼다. 메모와 쪽지를 다시 확인해라",6500);updateHUD();saveGame(true);}}')
    R('<b>오래 못 붙잡아요.</b> 풀려나면 또 사람을 해칠 거예요.','<b>20분</b> 안에 못 찾으면 풀려나서 또 사람을 해칠 거예요.')
    return s
