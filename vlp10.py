# 휴대폰: 저택 안에서만 뜬다. 살펴본 물건을 형사에게 보고해야 증거물인지 알 수 있다
SAY=["톱이요? 사진 보니 날에 낀 건 <b>나무 톱밥</b>이네요. 가지를 자른 거예요. 이건 아니에요.",
"과도에 붉은 게 묻었다고요? 확대해 보니 <b>사과 껍질</b>이에요. 이건 아니에요.",
"망치에 묻은 건 <b>벽 가루</b>네요. 그림 걸 때 쓴 거예요. 이건 아니에요.",
"재단 가위요? 천 보푸라기뿐이에요. 상처 모양과도 안 맞아요. 이건 아니에요.",
"밧줄에는 매듭 자국이 없어요. 운동할 때 쓰는 거네요. 이건 아니에요.",
"야구방망이요? 붉은 얼룩은 <b>야구공 실밥</b>에서 묻은 물감이에요. 이건 아니에요.",
"삽에 묻은 건 그 집 화단 흙이에요. 화단에서는 아무것도 안 나왔죠? 이건 아니에요.",
"뜰채요? 그건 증거물은 아니에요. 그런데… 자루 끝이 <b>왜 젖어 있을까요?</b>"]
import json
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    for a,b in(("날 사이에 <b>나무 톱밥</b>만 끼어 있다. 가지를 자를 때 쓴 것 같다","날 사이에 <b>무언가</b> 끼어 있다"),("날에 <b>사과 껍질</b>이 말라붙어 있다. 붉은 것은 과일물이다","날에 <b>붉은 것</b>이 말라붙어 있다"),("머리에 하얀 <b>벽 가루</b>가 묻었다. 그림을 걸 때 쓴 것 같다","머리에 <b>하얀 가루</b>가 묻어 있다"),("하얀 <b>천 보푸라기</b>가 끼어 있다. 천을 자주 자르는 것 같다","날이 아주 날카롭다. 하얀 <b>실</b>이 끼어 있다"),("손때가 묻은 운동용 밧줄이다. <b>매듭 자국</b>은 없다","손때가 잔뜩 묻어 있다. 사람을 묶을 만큼 굵다"),("젖은 흙이 묻어 있다. <b>화단 흙</b>과 색이 같다","<b>젖은 흙</b>이 묻어 있다. 얼마 전에 무언가를 묻은 것 같다")):R(a.replace('</','<\\/'),b)
    R('자루 끝이 젖어 있다. 지금은 쓸 데가 없다<br>','자루 끝이 젖어 있다<br>')
    s=s.replace('<br>📋 살펴본 물건에 적었다','<br>증거물일까? 📱 형사에게 물어볼 수 있다')
    R('o:clamp(d.o|0,0,255),','o:clamp(d.o|0,0,511),r:clamp(d.r|0,0,511),')
    R('{c:1,v:0,w:0,f:0,o:0}','{c:1,v:0,w:0,f:0,o:0,r:0}')
    # 건져도 바로 증거가 되지 않는다. 보고해서 확인받는다
    R('if(i===q.z){hkGo(5);hkR.w=4;hkKnife();return;}','if(i===q.z){q.o|=256;hkKnife();updateHUD();saveGame(true);return;}')
    R('📁 조심해서 담는다 · 증거 5/5 확보</button>','📦 조심해서 담는다</button>')
    R('날 안쪽에는 씻기지 않은 핏자국이 남았다.','날 안쪽에 얼룩이 남아 있다.<br><br>이게 증거물일까? 📱 <b>형사에게 전화해</b> 확인받자.')
    R('const net=q.v&16,','if(q.o&256){toast("🐟 더 건질 것은 없어 보인다. 건진 것을 📱 형사에게 보고하자",3000);return;}const net=q.v&16,')
    R('if(hkAsk()&&q.on&&!panel&&!player.dead)','if(hkAsk()&&q.on&&!panel&&!player.dead&&!(q.o&256))')
    R('return"<b>마지막 증거물</b>을 찾아라 · 실마리','return story.hk.o&256?"건진 물건을 📱 <b>형사에게 보고</b>해라":"<b>마지막 증거물</b>을 찾아라 · 실마리')
    R('const vlTip=q=>{const v=q.v;return ','const vlTip=q=>{const v=q.v;return q.o&256?"연못에서 건진 것… 형사에게 <b>전화해서</b> 물어보자":')
    R('"☑ "+a[3]+" · "+a[4]+(i===7?q.v&16?" · 챙겼다":" · 그대로 두었다":"")','"☑ "+a[3]+" · "+a[4]+(q.r>>i&1?" · 증거물 아님":" · 보고 안 함")+(i===7&&q.v&16?" · 챙겼다":"")')
    R('function vlItems(){',"const VL_RE="+json.dumps(SAY,ensure_ascii=False)+''';
function vlPhone(panel){ /* 저택 안에서만 보이는 작은 휴대폰. 보고하지 않은 물건이 있으면 빨간 점 */
 let e=$("vlPh");const q=!panel&&inInterior&&vlIs(inInterior.name)&&!player.dead?vlStory():null;
 if(!e){if(!q)return;e=document.createElement("button");e.id="vlPh";e.setAttribute("aria-label","형사에게 전화하기");e.style.cssText="position:absolute;left:12px;z-index:6;width:46px;height:58px;padding:4px;border:2px solid #8a7440;background:#17121fdd;cursor:pointer";
  e.innerHTML='<svg viewBox="0 0 32 44" style="width:100%;height:100%;display:block;pointer-events:none"><rect x="5" y="1.5" width="22" height="41" rx="4" fill="#20242c" stroke="#cdd6de" stroke-width="2"/><rect x="8" y="6" width="16" height="28" fill="#2f6fb0"/><path d="M12 14Q11 24 20 27L22 23.6L18.6 21.6L17.2 23Q14.8 21.4 14.6 18.4L16.4 17.4L15.4 13.4Z" fill="#fff"/><circle cx="16" cy="38.2" r="1.8" fill="#cdd6de"/></svg><i style="position:absolute;right:-5px;top:-5px;width:13px;height:13px;border-radius:50%;background:#ff3b4a;border:2px solid #17121f"></i>';
  e.onclick=ev=>{ev.stopPropagation();vlCall();};["pointerdown","mousedown","touchstart"].forEach(t=>e.addEventListener(t,ev=>ev.stopPropagation(),{passive:true}));$("uiPanel").parentNode.appendChild(e);}
 const on=!!q;if(e._on!==on){e._on=on;e.style.display=on?"block":"none";}if(!on)return;
 const n=(q.o&~q.r&511)!==0;if(e._n!==n){e._n=n;e.lastChild.style.display=n?"block":"none";}
 if(!(e._t>timeNow)||e._t>timeNow+2){e._t=timeNow+.5;const r=["objective","objectiveMini"].map(i=>$(i)&&$(i).getBoundingClientRect()).find(r=>r&&r.height);e.style.top=Math.round((r?r.bottom-e.parentNode.getBoundingClientRect().top:130)+(innerWidth<700?42:10))+"px";}}
function vlCall(){
 const q=vlStory();if(!q)return;const L=VL_IT.map((a,i)=>[i,a[3],a[4]]).concat([[8,"연못에서 건진 칼","뒷마당 연못"]]).filter(a=>q.o>>a[0]&1);beep(880,.07,"square",.03);
 openPanel('<div class="dlg"><div class="dlgPortrait" style="display:flex;align-items:center;justify-content:center;font-size:64px;background:#17121f">📱</div><div class="dlgBody"><span class="dlgName">휴대폰</span><div class="dlgText">'+(L.length?"무엇을 보고할까?":"아직 보고할 물건이 없다. 수상한 물건을 찾아 살펴보자.")+'</div>'+(L.length?'<button class="dBtn gold" id="vlH">📞 형사에게 전화하기</button>':'')+'<button class="dBtn" id="vlHx">닫기</button></div></div>');
 $("vlHx").onclick=closePanel;if($("vlH"))$("vlH").onclick=()=>{
  openPanel('<div class="dlg"><div class="dlgBody"><span class="dlgName">📞 '+HK_COP.name+' 형사</span><div class="dlgText">“네, 듣고 있어요. 뭘 찾았어요?”</div>'+L.map(a=>'<button class="dBtn'+(q.r>>a[0]&1?"":" gold")+'" data-vr="'+a[0]+'">'+a[1]+' · '+a[2]+(q.r>>a[0]&1?" (물어봤다)":"")+'</button>').join("")+'<button class="dBtn" id="vlHx">끊는다</button></div></div>');
  $("vlHx").onclick=closePanel;document.querySelectorAll("#uiCard [data-vr]").forEach(b=>b.onclick=()=>vlReport(+b.dataset.vr));};}
function vlReport(i){
 const q=vlStory();if(!q)return;closePanel();q.r|=1<<i;saveGame(true);
 if(i===8){storyDlg({...HK_COP,lines:["칼이요? <b>Y.Y.C</b>라고 새겨져 있다고요? 잠깐만요, 피해자들 기록이랑 맞춰 볼게요.","…맞아요. 날 모양이 상처랑 똑같아요. <b>찾았어요! 이게 마지막 증거물이에요.</b>"],end:()=>{closePanel();hkGo(5);hkR.w=2;toast("📁 <b>증거 5/5 확보</b>",3600);}});return;}
 storyDlg({...HK_COP,lines:[VL_RE[i]]});updateHUD();}
function vlItems(){''')
    R(' if(VLS)vlSearchTick();rlTick(dt);',' if(VLS)vlSearchTick();rlTick(dt);vlPhone(panel);')
    return s
