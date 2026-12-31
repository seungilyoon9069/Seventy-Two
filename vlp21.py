# AI봇 살림 · 가게 정보 · 휴대폰
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
    # 교도소는 살 수 없다. 샀다면 산 값을 돌려준다
    R('용문산 대저택' if False else '|남산서울타워|대저택$','|남산서울타워|서울교도소|대저택$')
    R('let biz={own:{},ev:300},_bizL=null','BUILDINGS.forEach(b=>{if(/교도소/.test(b.name))DEALER_GONE.add("b|"+Math.round(b.x)+"|"+Math.round(b.y));});\nlet biz={own:{},ev:300},_bizL=null')
    # 사고팔기: AI봇의 것은 그 사람에게 산다
    R('const o=bizOwn(z),K=BIZ_KIND[z.k],here=bizNear()===z,v=bizPrice(z),','const o=bizOwn(z),K=BIZ_KIND[z.k],here=bizNear()===z,v=o?bizPrice(z):bizAsk(z),bq=bvOwn(z.id),W=shopBoss(z,z.b),')
    R('bizRow("종류",K[1])+bizRow("인수 값",wonKo(v),"#ffd60a")','bizRow("종류",K[1])+bizRow("주인",W[0]+(bq?" · AI봇":""),bq?"#ff9f8a":"#ffd98a")+bizRow(bq?"주인이 부르는 값":"인수 값",wonKo(v),"#ffd60a")')
    R('''id="bzBuy"'+(player.money<v?" disabled":"")+'>🤝 '+wonKo(v)+"에 인수하기"+(player.money<v?" (돈 부족)":"")''','''id="bzBuy"'+(player.money<v||bizNo(z)?" disabled":"")+'>🤝 '+(bizNo(z)?"주인이 나에게 팔지 않는다":wonKo(v)+"에 인수하기"+(player.money<v?" (돈 부족)":""))''')
    R(' const v=bizPrice(z);if(bizOwn(z))return;if(player.money<v)',' const v=bizAsk(z);if(bizOwn(z)||bizNo(z))return;if(player.money<v)')
    R(' player.money-=v;biz.own[z.id]=bizNew(z,v);sContract();',' player.money-=v;bvPaid("b",z.id,v);biz.own[z.id]=bizNew(z,v);sContract();')
    R('delete biz.own[z.id];player.money+=v;sCoin();\n toast("💸 <b>"+escHtml(z.n)+"</b>을(를) 팔았다. <b>+"+wonKo(v)+"</b>"+','delete biz.own[z.id];player.money+=v;sCoin();const to=z.gold?-1:bvTake("b",z.id,bizPrice(z));\n toast("💸 <b>"+escHtml(z.n)+"</b>을(를) 팔았다. <b>+"+wonKo(v)+"</b>"+(to>=0?"<br>산 사람: <b>"+whoN(to)+"</b>":"")+')
    R('"<br>값 <b>"+wonKo(bizPrice(z))+"</b> · 10분에 약 "','"<br>주인 "+shopBoss(z,z.b)[0]+"<br>값 <b>"+wonKo(bizAsk(z))+"</b> · 10분에 약 "')
    R('+(all>8?','+\'<button class="dBtn" id="bzRich">🏙 서울 부자 순위</button>\'+(all>8?') if s.count('+(all>8?')==1 else R("  (all>8?'<div class=\"dgrid\"><button class=\"dBtn\" id=\"bzP\"'","  '<button class=\"dBtn\" id=\"bzRich\">🏙 서울 부자 순위</button>'+(all>8?'<div class=\"dgrid\"><button class=\"dBtn\" id=\"bzP\"'")
    i=s.index('function openBiz(tab)');j=s.index('$("uiClose").onclick=closePanel;',i);s=s[:j]+'$("bzRich").onclick=()=>openRich();'+s[j:]
    # 집
    R('player.money+=v;sCoin();toast("💸 <b>"+h.name+"</b>을(를) 팔았다. <b>+"+wonKo(v)+"</b>"+','player.money+=v;sCoin();const to=h.vl||h.golden?-1:bvTake("m",h.id,homePrice(h));toast("💸 <b>"+h.name+"</b>을(를) 팔았다. <b>+"+wonKo(v)+"</b>"+(to>=0?"<br>산 사람: <b>"+whoN(to)+"</b>":"")+')
    i=s.index('function openProperty(h){');j=s.index('news("속보: 광화문 계약자가 "+h.name',i);q=s[i:j]
    q=q.replace('homePrice(h)','homeAsk(h)').replace("'가격 <b style",'''(bvHome(h.id)?'주인 <b style="color:#ff9f8a">'+whoN(bvHome(h.id)[0])+'</b> · AI봇<br>':"")+'가격 <b style''')
    a='player.money-=homeAsk(h);ownedHomes.add(h.id);';assert q.count(a)==1;q=q.replace(a,'const hv=homeAsk(h);player.money-=hv;bvPaid("m",h.id,hv);ownedHomes.add(h.id);')
    s=s[:i]+q+s[j:]
    R('"🏠 매물 "+wonKo(homePrice(h))','homeTag(h)',4)
    R('" 매물 보기 ("+wonKo(homePrice(h))+")"','(bvHome(h.id)?" 살펴보기 · "+whoN(bvHome(h.id)[0])+"의 집":" 매물 보기 ("+wonKo(homePrice(h))+")")')
    R('if(/매물/.test(label))return"매물 보기";','if(/매물|의 집$/.test(label))return"매물 보기";')
    # 문 앞: 가게 정보
    R('   fn:()=>enterBuilding(nearB)};}','   si:{b:nearB},fn:()=>enterBuilding(nearB)};}')
    R('":" (체력+"+healAmt(f.heal)+")")+','":" (체력+"+healAmt(f.heal)+")")+') if False else None
    R("((gameHour()>=8&&gameHour()<23)?\"\":\" · 영업 종료 (8~23시)\"),x:cx,y:cy,fn:()=>{","((gameHour()>=8&&gameHour()<23)?\"\":\" · 영업 종료 (8~23시)\"),si:{f},x:cx,y:cy,fn:()=>{")
    R(' const pr=$("prompt"),actBtn=$("btnAct");',' const pr=$("prompt"),actBtn=$("btnAct");setTimeout(siBtn,0);if(!(update._ph>timeNow)||update._ph>timeNow+1){update._ph=timeNow+.25;phBtn();}')
    R('<button id="prompt" type="button" aria-label="상호작용"></button>','<button id="prompt" type="button" aria-label="상호작용"></button><button id="btnInfo" type="button" aria-label="가게 정보" title="가게 정보 (N)">i</button>')
    R('bindBtn("btnAct",()=>{if(window._inter)window._inter.fn();});','bindBtn("btnAct",()=>{if(window._inter)window._inter.fn();});bindBtn("btnInfo",()=>{const o=siNear();if(o)openShopInfo(o);});')
    R(' if(k==="v")koAttack(); /* 조용히 기절 */',' if(k==="v")koAttack(); /* 조용히 기절 */\n if(k==="n"&&$("uiPanel").style.display!=="flex"){const o=siNear();if(o)openShopInfo(o);} /* 가게 정보 */\n if(k==="p"){if($("phBox"))closePanel();else if($("uiPanel").style.display!=="flex")openPhone();} /* 휴대폰 */')
    # AI봇에게 말 걸기 · 먼저 덤빌지는 봇 마음
    R(' {const g=enemies.find(e=>e.npcId!=="hg-sera"&&!e.vil&&!isCrew(e)&&gangCalm(e)',' {const a=bvAct();if(a)return a;}\n {const g=enemies.find(e=>e.npcId!=="hg-sera"&&!e.vil&&!isCrew(e)&&gangCalm(e)')
    R('x:g.x,y:g.y,fn:()=>openGangPanel(g)};}','x:g.x,y:g.y,fn:()=>bvIx(g)>=0&&!g._st&&!g._tf?bvTalk(bvIx(g),g):openGangPanel(g)};}')
    R('fn:()=>mayorTalk(m)};}','fn:()=>bvTalk(2,m)};}')
    R('if(e.aggro||player.level>=5&&(e.person==="전투"||e.rivalLv>=player.level-4)){ /* 초보(5레벨 전)에게는 먼저 덤비지 않는다 */','if(e.aggro||rvWill(e)){ /* 먼저 덤빌지는 그때그때 스스로 정한다 */')
    R('     "👁 숨지 마라. 붙어보자"]),"#e9d5ff");','     "👁 숨지 마라. 다 보인다"]),"#e9d5ff");')
    R('+(1+.04*rvN(e));}' if False else '*(1+.04*rvN(e));}','*(1+.04*rvN(e))*(e.mayor?1:1+.03*rvS().h[rvIx(e)]);}')
    # 메뉴 · 모양
    R('<button id="btnHome" aria-label','<button id="btnPh" type="button" aria-label="휴대폰 열기"><i></i><b></b><svg viewBox="0 0 24 24"><path d="M4 4h16v12H11l-5 4v-4H4z" fill="#fff"/><path d="M8 10h.1M12 10h.1M16 10h.1" stroke="#0a5fc8" stroke-width="2.4" stroke-linecap="round"/></svg></button><button id="btnHome" aria-label')
    R('#wrap.racing :is(#btnOut,','#wrap.racing :is(#btnPh,#btnOut,')
    R('@media(max-width:760px){#saveTag{top:calc(var(--ib,130px) + 42px);right:calc(7px +','@media(max-width:760px){#saveTag{top:calc(var(--ib,130px) + 42px);right:calc(36px +')
    R('$("uiPanel").classList.remove("trialField");window._clothAnim','$("uiPanel").classList.remove("trialField");$("uiCard").classList.remove("phone");$("uiPanel").classList.remove("phKb");$("uiPanel").style.bottom="";window._clothAnim')
    R('$("btnTurf").onclick=()=>{openTurf();','$("btnPh").onclick=e=>{e.stopPropagation();if(mode==="play")openPhone();};["pointerdown","mousedown","touchstart"].forEach(t=>$("btnPh").addEventListener(t,e=>e.stopPropagation(),{passive:true}));$("btnTurf").onclick=()=>{openTurf();')
    R('#stkQ{','''#btnInfo{position:absolute;z-index:7;display:none;width:22px;height:22px;padding:0;border-radius:50%;font:bold 13px/20px sans-serif;text-align:center;cursor:pointer;opacity:.72;background:#1d1815;color:#f3dfae;border:1px solid #cfa55f}#btnInfo:hover{opacity:1}#btnInfo::before{content:"";position:absolute;inset:-6px -8px -12px -16px}
#wrap.driving #btnInfo{display:none!important}
.phI{background:url(assets/phone-v1.webp) 50%/contain no-repeat!important}
.phNew{position:relative}.phNew::after{content:"";position:absolute;right:3px;top:3px;width:10px;height:10px;border-radius:50%;background:#ff3b4a;border:2px solid #17121f}
.phDot{flex:0 0 auto;min-width:20px;height:20px;border-radius:10px;background:#ff3b4a;color:#fff;font-style:normal;font-size:12px;line-height:20px;text-align:center}
#phBox{max-width:560px;margin:0 auto}.phTop{display:flex;align-items:center;gap:10px;margin:0 34px 8px 0}.phTop b{display:block;color:#ffd98a;font-weight:normal;font-size:17px}.phTop small{opacity:.65}
#phLog{height:min(42dvh,360px);overflow-y:auto;padding:10px;background:rgba(0,0,0,.4);border:1.5px solid #4c3f2c;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}
.phM{align-self:flex-start;max-width:82%;display:flex;align-items:flex-end;gap:6px}.phM.me{align-self:flex-end;flex-direction:row-reverse}.phM span{padding:8px 11px;border-radius:12px 12px 12px 3px;background:#352c3f;color:#fff;line-height:1.5;font-size:14.5px;word-break:keep-all;overflow-wrap:anywhere}.phM.me span{background:#d2ab68;color:#1a120a;border-radius:12px 12px 3px 12px}.phM small{flex:0 0 auto;font-size:10.5px;opacity:.55}.phW{letter-spacing:2px}
#phChip{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}#phChip button{width:auto;margin:0;padding:7px 11px;font-size:12.5px}
#btnPh{position:absolute;z-index:7;display:none;width:20px;height:36px;opacity:.72;padding:0;border:0;cursor:pointer;background:url(assets/phone-v1.webp) 50%/contain no-repeat;}
#btnPh i{position:absolute;left:1.6px;right:1.6px;top:1.6px;bottom:1.8px;border-radius:2.5px;background:linear-gradient(150deg,#1c2733,#070b11 60%);pointer-events:none}#btnPh svg{opacity:.45}
#btnPh.phNew i{background:none;animation:phLit 1.5s ease-in-out infinite}#btnPh.phNew svg{opacity:1}#btnPh.phNew{filter:drop-shadow(0 0 5px #5cc8ff) drop-shadow(0 0 10px rgba(60,170,255,.8))}
@keyframes phLit{0%,100%{box-shadow:0 0 4px 1px rgba(110,210,255,.55),inset 0 0 6px rgba(255,255,255,.35)}50%{box-shadow:0 0 13px 4px rgba(110,210,255,.95),inset 0 0 12px rgba(255,255,255,.85)}}
#btnPh.phRing{animation:phShake .5s linear 3}@keyframes phShake{0%,100%{transform:rotate(0)}20%{transform:rotate(-11deg)}40%{transform:rotate(11deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(8deg)}}
#btnPh b{display:none;position:absolute;right:-6px;top:-7px;min-width:15px;height:15px;box-sizing:border-box;padding:0 3px;border-radius:8px;background:#ff3b4d;color:#fff;font-size:10px;line-height:15px;text-align:center;pointer-events:none}#btnPh.phNew b{display:block}#btnPh.phNew::after{display:none!important}
@media(prefers-reduced-motion:reduce){#btnPh.phNew i,#btnPh.phRing{animation:none}}
#btnPh:hover,#btnPh.phNew{opacity:1}#btnPh::before{content:"";position:absolute;inset:-5px -8px -8px -14px}#btnPh.phNew{position:absolute}#btnPh.phNew::after{right:-3px;top:-3px;width:9px;height:9px}
#btnPh svg{position:absolute;left:4px;top:12px;width:12px;height:12px;pointer-events:none}
#uiPanel.phKb #uiCard{max-height:100%}#uiPanel.phKb #phLog{height:auto;max-height:26dvh}
#uiCard.phone{isolation:isolate;overflow:hidden!important;display:flex;flex-direction:column;box-sizing:border-box;width:min(400px,96vw)!important;height:min(100%,730px);max-height:100%;padding:29px 30px 34px!important;background:none!important;border:0!important;box-shadow:none!important}
#uiCard.phone::before{content:"";display:block!important;position:absolute;inset:0;z-index:-1;margin:0;border:60px solid transparent;border-image:url(assets/phone-v1.webp) 72 fill/60px stretch;background:none;pointer-events:none;opacity:1}#uiCard.phone::after{display:none!important}
.phBar{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;padding:1px 10px 7px;color:#fff;font-size:12.5px}.phBar i{width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 45% 45%,#3b5f8a 0 2px,#0b0f16 3px)}.phBar span{min-width:46px}.phBar span:last-child{text-align:right}
.phone .phTop{flex:0 0 auto;margin:0;padding:3px 4px 9px}.phone .phTop>div:not([style]){flex:1;min-width:0}.phone .phTop b{color:#fff;font-size:18px}.phone .phTop small{color:#e6f3ff;opacity:.9}
.phone .panelX{position:static!important;float:none;margin:0!important;width:40px!important;height:40px!important;flex:0 0 40px;border:0!important;border-radius:50%!important;background:rgba(4,20,50,.4)!important;color:#fff!important;font-size:17px}
#phBk{flex:0 0 38px;width:38px;height:40px;border:0;background:none;color:#fff;font-size:34px;line-height:1;font-family:inherit;cursor:pointer;padding:0 0 5px}
.phone #phBox{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;margin:0}.phone #phLog{flex:1;min-height:60px;height:auto!important;max-height:none!important;background:rgba(4,20,50,.3);border:0;border-radius:14px}
.phone .phM span{background:#fff;color:#14202e}.phone .phM.me span{background:#ffe08a;color:#241a05}.phone .phM small{color:#fff;opacity:.85}
.phone #phChip{flex:0 0 auto;flex-wrap:nowrap;overflow-x:auto;margin:8px 0;scrollbar-width:none}.phone #phChip button{flex:0 0 auto;min-height:0;border:0!important;border-radius:16px!important;background:rgba(255,255,255,.92)!important;color:#0c3f86!important;padding:9px 13px}.phone #phChip .gold{background:#ffd34d!important;color:#241a05!important}.phone #phChip small{color:#fff}
.phone #phForm{flex:0 0 auto;margin:0}.phone #phIn{border:0;border-radius:22px;background:#fff;color:#14202e;padding:8px 15px}.phone #phForm button{border:0!important;border-radius:22px!important;background:#ffd34d!important;color:#241a05!important;padding:8px 14px}
#phList{flex:1;min-height:0;overflow-y:auto}#phList .sk{color:#fff;background:rgba(4,20,50,.3);border-radius:14px;padding:14px;line-height:1.65}.phone #phList .dBtn,.phone #phRich{border:0!important;border-radius:14px!important;background:rgba(255,255,255,.94)!important;color:#14202e!important;margin:0 0 8px;padding:9px 11px}.phone #phRich{flex:0 0 auto;margin:8px 0 0;text-align:center}
#phForm{display:flex;gap:7px;margin-bottom:8px}#phForm button{width:auto;margin:0;flex:0 0 auto;padding:8px 16px}#phIn{flex:1;min-width:0;min-height:44px;box-sizing:border-box;padding:8px 12px;background:rgba(0,0,0,.45);color:#fff;border:1.5px solid #d2ab68;font:inherit;font-size:16px}
#stkQ{''')
    R('+warHud()+','+warHud()+jrHud()+')
    # 조직 사람 · 용병 · 가게 사람과 대화
    B='...(mnKey(e)&&!isThrall(e)?[{t:"💬 말하기 (직접 쓰기)",fn:()=>openMan(mnKey(e),true,e)},...(mnCan(mnKey(e))?[]:[{t:"📱 번호 물어보기",fn:()=>say(mnAsk(mnKey(e)))}])]:[]),'
    R('{t:"💬 이야기하기",fn:()=>say(pick(D.say))}',B+'{t:"🗨 요즘 이야기",fn:()=>say(pick(D.say))}',2)
    R('btns:[{t:"💬 이야기하기",fn:()=>go()},','btns:[{t:"💬 말하기 (직접 쓰기)",fn:()=>openMan(mnKey(e),true,e)},{t:"🗨 요즘 이야기",fn:()=>go()},')
    R('"여기 우리 구역인 거 알지? 조용히 지나가."]}[e._tf])],btns:[','"여기 우리 구역인 거 알지? 조용히 지나가."]}[e._tf])],btns:[...(mnKey(e)?[{t:"💬 말하기 (직접 쓰기)",fn:()=>openMan(mnKey(e),true,e)}]:[]),...(e._rv&&!mnCan(mnKey(e))?[{t:"📱 번호 물어보기",fn:()=>{openMan(mnKey(e),true,e);setTimeout(()=>{const b=[...document.querySelectorAll("#phChip button")].find(b=>/번호/.test(b.textContent));if(b)b.click();},60);}}]:[]),')
    R('+\'<button class="dBtn" id="inMore">💬 더 이야기하기</button>\'','+(K?\'<button class="dBtn gold" id="inSayB">💬 말하기 (직접 쓰기)</button>\'+(mnCan(K)?"":\'<button class="dBtn" id="inNo">📱 번호 물어보기</button>\'):"")+\'<button class="dBtn" id="inMore">🗨 더 이야기하기</button>\'')
    R('const nm=n.role||"손님",sv=interiorPoints()','const K=mnShop(n),KI=K&&mnI(K),nm=KI?KI.j+" "+KI.n:n.role||"손님",sv=interiorPoints()')
    R('$("uiClose").onclick=closePanel;$("inMore").onclick=()=>{let l=line;','if(K){$("inSayB").onclick=()=>openMan(K,true);if($("inNo"))$("inNo").onclick=()=>show(mnAsk(K));}$("uiClose").onclick=closePanel;$("inMore").onclick=()=>{let l=line;')
    R('(/^(직원|점원)$/.test(nm)&&','(/^(직원|점원)$/.test(n.role||"")&&')
    R('onclick=()=>slyBadge(nm)','onclick=()=>slyBadge(n.role||"직원")')
    R('story.rv=rvLoad(d.rv);','story.rv=rvLoad(d.rv);story.mf=mnLoad(d.mf);story.mq=mqLoad(d.mq);')
    R('if(w==="turf"){openTurf();return;}','if(w==="turf"){openTurf();return;}if(w==="jr"){jrNav();return;}')
    R('e._help>timeNow&&twSide()==="my")&&(byPlayer','e._help>timeNow&&(e._jrA||twSide()==="my"))&&(byPlayer')
    R('function rivalAI(e,d,dt){\n','function rivalAI(e,d,dt){\n if(e._jrA&&jrAct(e,dt))return true;\n')
    R('F=["hg","mayor","ic"].filter(f=>!(f==="hg"&&story.e2==="gang")),f=','F=["hg","mayor","ic"].filter(f=>!(f==="hg"&&story.e2==="gang")&&!alF(f)),f=')
    a=s.index('/* 쥐: 컨펌한 들쥐');b=s.index('/* ===== 거리의 새 =====');s=s[:a]+open('rat.js',encoding='utf8').read()+s[b:]
    R('name:"하수구 쥐",  h:34','name:"하수구 쥐",  h:18')
    R('name:"빙의된 쥐",h:34','name:"빙의된 쥐",h:18')
    R(' if(sign){ /* 붉게 빛나는 눈 */\n',' if(sign&&e.host==="rat"){const ex=e.x+(e._ratFx||1)*7,ey=e.y-9;c.globalAlpha=.4;px(c,ex-3,ey-2,6,4.5,"#ff2244");c.globalAlpha=1;px(c,ex-1,ey-1,2.2,2.2,"#ff5a72");}\n else if(sign){ /* 붉게 빛나는 눈 */\n')
    R('pxEllipse(c,e.x+16,e.y+5,e.host==="human"?44:30,9,','pxEllipse(c,e.x+(e.host==="rat"?7:16),e.y+(e.host==="rat"?2:5),e.host==="human"?44:e.host==="rat"?15:30,e.host==="rat"?4:9,')
    R('pxEllipse(c,e.x+30,e.y+3,e.host==="human"?30:20,6,','if(e.host!=="rat")pxEllipse(c,e.x+30,e.y+3,e.host==="human"?30:20,6,')
    R('floater(e.x,e.y-40,"찍!"','floater(e.x,e.y-24,"찍!"')
    R(' if(birdCalm(e)&&!isThrall(e)&&!(e.hp<e.maxhp))return;',' if((birdCalm(e)||e.sub==="rat")&&!isThrall(e)&&!(e.hp<e.maxhp))return;')
    # 장천 · 유성락 새 그림
    R('function fkSet(e,k){e.fk="n-"+k;',open('jang.js',encoding='utf8').read()+'function fkSet(e,k){e.fk="n-"+k;')
    R('function fkOf(e){if(KILLER_FK[e.sprite]){e.fk=KILLER_FK[e.sprite];','function fkOf(e){const z=KILLER_FK[e.sprite]||IC_FK[e.sprite];if(z){e.fk=z;')
    R('const q=F.at?F.at[row][0]:null,k=Math.min(1,206/F.h)','const q=F.at?F.at[row][F.wf||0]:null,k=Math.min(1,(F.ax?264:206)/F.h)')
    R('hw=Math.min(w>>1,Math.ceil(hw)+3);','hw=F.wf?w>>1:Math.min(w>>1,Math.ceil(hw)+3);')
    R('d._k=k;d._full=1;','d._k=k;d._full=1;if(F.wf)folkAxe(F,row,d,k);')
    R('if(img._held)g.drawImage(img._held,sway+pad,bob+pad-8);','if(img._held)g.drawImage(img._held,sway+pad,bob+pad-8);if(img._heldB){g.globalCompositeOperation="destination-over";g.drawImage(img._heldB,sway+pad,bob+pad-8);g.globalCompositeOperation="source-over";}')
    R(' if(F.a8){if(!e.gun){',' if(F.ax){const z=axeAt(e,F,attackT);if(z>0){f=z;b=0;const m=(z===3?F.ax===2?3:2.4:z===4?-1.4:.8)*BLOCK;x+=Math.cos(face)*m;y+=Math.sin(face)*m*.6;}else if(f>2)f=0;}\n if(F.a8){if(!e.gun){')
    R('if(ARM&&ARM.i!==3)drawArm(F,s);ARM=null;ctx.restore();\n','if(ARM&&ARM.i!==3)drawArm(F,s);ARM=null;ctx.restore();if(F.ax)icFx(e,F,row,x,y,s,f,moving);\n')
    R('(n==="ic-boss"?"ic-boss2":n)','(n==="ic-boss"?"ic-boss3":n==="ic-1"?"ic-1b":n==="ic-2"?"ic-2b":n)',2)
    R('"ic-1":{solo:1,name:"왕두칠",age:28,title:"흑조파 행동대원",tier:4,hello:"뭐야, 형님한테 볼일 있어?",nm:"왕두칠. 외워 둬.",say:["형님 보고 누구 닮았다고 하지 마라. 진짜 화내신다.","이 추리닝 금줄 보이지? 인천에 딱 한 벌이다.","돈 안 갚은 놈 찾으러 왔다. 너는 아니지?"]}','"ic-1":{solo:1,name:"유성락",age:36,title:"흑조파 오른팔",tier:4,hello:"…용건만 말해.",nm:"유성락.",say:["형님 말씀이 곧 법이다. 두 번 묻지 않는다.","떠드는 놈치고 오래 버티는 놈 못 봤다.","돈을 빌렸으면 갚아. 안 갚으면 내가 간다.","무기는 안 쓴다. 필요 없으니까."]}')
    R('"st-c1":{title:"흑조파 행동대원",','"st-c1":{title:"흑조파 오른팔",')
    R('"ic-1":4,"ic-2":1','"ic-1":6,"ic-2":4')
    R('toast("⚔ <b>흑조파 행동대원을 쓰러뜨렸다!</b> (전투등급','toast("⚔ <b>"+e.title+"을 쓰러뜨렸다!</b> (전투등급')
    # 단추·글쇠로 때릴 때는 마우스 자리(단추가 있는 오른쪽)를 보지 않는다
    R('function playerAttack(kind){','/* 화면을 눌러 때리면 누른 쪽을 본다. 단추나 글쇠로 때리면 바로 곁의 적을 보고, 없으면 보던 쪽 그대로 때린다 */\nlet atkTap=0;\nfunction meleeAim(){if(atkTap)return aimTarget();let b=null,bd=100;if(inInterior||inStation)b=nearestEnemy(100);else enemies.forEach(e=>{if(e.dead||isCrew(e)||isThrall(e)||gangCalm(e)||birdCalm(e)||!contractorSeen(e)||(e.vil||e.sub==="killer")&&!e.outed||e.sub==="rat"&&!e.provoked||e.kind==="possessed"&&!e.revealed)return;const d=dist(e,player);if(d<bd){bd=d;b=e;}});return b?{angle:Math.atan2(b.y-player.y,b.x-player.x),enemy:b}:{angle:player.face,enemy:null};}\nfunction playerAttack(kind){')
    R(' const _aim=aimTarget();if((_aim.mouse||_aim.enemy)',' const _aim=meleeAim();if((_aim.mouse||_aim.enemy)')
    R(' playerAttack(foot?"foot":"fist");\n}',' atkTap=1;try{playerAttack(foot?"foot":"fist");}finally{atkTap=0;}\n}')
    R('function trackMouse(e){','let touchAt=-9e9;["touchstart","touchend"].forEach(t=>addEventListener(t,()=>{touchAt=performance.now();},{capture:true,passive:true}));\nfunction trackMouse(e){if(e.type==="mousemove"&&performance.now()-touchAt<1200)return; /* 손가락으로 누른 자리를 마우스로 착각하지 않는다 */\n ')
    # 건물 금: 가늘고 삐뚤빼뚤하게, 건물 안에만. 맞아서 부서진 건물도 저절로 복구된다
    R("""  ctx.fillStyle="rgba(18,16,14,"+Math.min(0.55,dmg*0.7)+")";
  ctx.fillRect(b.x,b.y-30,b.w,b.h+30);
  ctx.strokeStyle="rgba(10,10,12,.75)";ctx.lineWidth=3;ctx.beginPath();
  const seed=b.x*0.01+b.y*0.02;
  for(let i=0;i<5;i++){const sx=b.x+hash2(seed,i)*(b.w-30)+15,sy=b.y+hash2(i,seed)*b.h*0.6;
   ctx.moveTo(sx,sy);ctx.lineTo(sx+(hash2(i,seed+2)-0.5)*46,sy+54+hash2(seed+3,i)*70);}
  ctx.stroke();
""","""  const K=wallBox(b);if(dmg>.3){const o=Math.min(.5,(dmg-.3)*.8);if(K.sil){ctx.save();ctx.globalAlpha*=o;ctx.drawImage(K.sil,b.x,K.iy,b.w,K.ih);ctx.restore();}else{ctx.fillStyle="rgba(18,16,14,"+o+")";ctx.fillRect(b.x,b.y,b.w,b.h);}}
  drawCracks(b,dmg);
""")
    R('function drawBuildingDamage(b){',"""/* 벽에 난 금: 맞은 자리에서 여러 갈래로 가늘게 갈라진다. 건물 밖으로는 나가지 않는다 */
const WALL_M={};
function wallBox(b){ /* 그림에서 진짜 벽이 있는 자리. 그림 가장자리의 빈 곳에는 아무것도 그리지 않는다 */
 const D={x0:b.x,x1:b.x+b.w,y0:b.y,y1:b.y+b.h},im=b.art&&bldArt(b);if(!im)return D;let M=WALL_M[b.art];
 if(!M){const w=160,h=Math.max(8,Math.round(im.naturalHeight/im.naturalWidth*w)),c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");g.drawImage(im,0,0,w,h);M=WALL_M[b.art]={c,a:0,z:1,t:0};
  try{const d=M.d=g.getImageData(0,0,w,h).data,gy=Math.min(h-1,Math.round((b.ab||709)/im.naturalWidth*w)),on=(x,y)=>d[(y*w+x)*4+3]>200,wide=y=>{let n=0;for(let x=0;x<w;x++)n+=on(x,y);return n;};
   let mx=0;for(let y=0;y<gy;y++)mx=Math.max(mx,wide(y));let t=0;while(t<gy&&wide(t)<mx*.6)t++;const L=[],R=[];for(let y=Math.round(t+(gy-t)*.2);y<t+(gy-t)*.75;y++){let a=0,z=w-1;while(a<w&&!on(a,y))a++;while(z>a&&!on(z,y))z--;L.push(a);R.push(z);}
   if(L.length){L.sort((p,q)=>q-p);R.sort((p,q)=>p-q);M.a=L[L.length>>2]/w;M.z=(R[R.length>>2]+1)/w;}M.t=t/h;}catch(e){}
  g.globalCompositeOperation="source-in";g.fillStyle="#12100e";g.fillRect(0,0,w,h);}
 const k=b.w/im.naturalWidth,ih=im.naturalHeight*k,iy=b.y+b.h-(b.ab||709)*k;return{x0:b.x+b.w*M.a,x1:b.x+b.w*M.z,y0:iy+ih*M.t,y1:b.y+b.h,sil:M.c,iy,ih,on:(x,y)=>!M.d||M.d[(clamp(Math.floor((y-iy)/ih*M.c.height),0,M.c.height-1)*160+clamp(Math.floor((x-b.x)/b.w*160),0,159))*4+3]>200};}
function crackPaths(b){
 if(b._crk&&(b._crkA||!b.art))return b._crk;const K=wallBox(b);b._crkA=K.sil?1:0;const KW=K.x1-K.x0,KH=K.y1-K.y0,L=[],sd=b.x*.013+b.y*.021,X0=K.x0+KW*.04,X1=K.x1-KW*.04,Y0=K.y0+KH*.1,Y1=K.y1-KH*.1;let n=0;const R=()=>hash2(sd+n*.73,++n*1.31);
 for(let i=0;i<8;i++){const cx=X0+(X1-X0)*(((i*.382+R()*.16+.12)%1)*.86+.07),cy=Y0+(Y1-Y0)*(.08+((i*.61+R()*.2)%1)*.7),P=[],a0=R()*6.28,arms=3+(R()*3|0);
  for(let k=0;k<arms;k++){let a=a0+k*6.28/arms+(R()-.5)*.8,x=cx,y=cy;const S=[[x,y]],m=3+(R()*4|0);
   for(let j=0;j<m;j++){a+=(R()-.5)*1.15;const l=5+R()*9;x=clamp(x+Math.cos(a)*l,X0,X1);y=clamp(y+Math.sin(a)*l,Y0,Y1);S.push([x,y]);
    if(j&&R()<.4){const q=a+(R()<.5?-1:1)*(.6+R()*.5),z=4+R()*7;P.push([[x,y],[clamp(x+Math.cos(q)*z,X0,X1),clamp(y+Math.sin(q)*z,Y0,Y1)]]);}}
   P.push(S);}
  L.push(K.on?P.map(S=>{const i=S.findIndex(q=>!K.on(q[0],q[1]));return i<0?S:S.slice(0,i);}).filter(S=>S.length>1):P);} /* 지붕 모양이 비스듬한 건물: 빈 곳에 닿으면 끊는다 */
 return b._crk=L;}
function drawCracks(b,dmg){
 const L=crackPaths(b),n=Math.min(8,1+Math.floor(dmg*9));ctx.save();ctx.lineJoin="round";ctx.lineCap="round";
 for(const[o,w,c]of[[.9,1,"rgba(255,255,255,.28)"],[0,1.5,"rgba(20,20,24,.78)"]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();
  for(let i=0;i<n;i++)for(const S of L[i])S.forEach((p,j)=>ctx[j?"lineTo":"moveTo"](p[0]+o,p[1]+o));ctx.stroke();}
 ctx.restore();}
function drawBuildingDamage(b){""")
    R("""  if(dmg>0.55){ /* 무너진 지붕·잔해 */
   px(""","""  if(dmg>0.55){ /* 무너진 지붕·잔해 */
   if(!K.sil){px(""")
    R("""b.w*0.36,16,"#2e2a26");
   for(let i=0;i<8;i++)px(ctx,b.x+14+i*(b.w-28)/7,b.y+b.h+4,16,9,"#57504a");}}""","""b.w*0.36,16,"#2e2a26");}
   for(let i=0;i<14;i++){const h=hash2(b.x,i*3.1),z=4+hash2(i*1.7,b.y)*6,x=snapB(K.x0+8+(K.x1-K.x0-20)*((i+h*.8)/14)),y=snapB(b.y+b.h+3+hash2(i,b.x)*9);px(ctx,x,y,z,z*.65,i%3?"#6f675d":"#544d46");px(ctx,x,y,z*.6,1.8,"#a0968a");}}}""")
    R('for(let i=0;i<9;i++){const fx=b.x+16+hash2(b.x,i)*(b.w-32);','for(let i=0,K=wallBox(b);i<9;i++){const fx=K.x0+8+hash2(b.x,i)*(K.x1-K.x0-30);')
    R("""  ctx.fillStyle="rgba(50,50,58,.5)";
  for(let i=0;i<4;i++)px(ctx,b.x+b.w*0.2+i*b.w*0.18,b.y-70-i*22-Math.sin(timeNow*2+i)*6,42,20,"rgba(50,50,58,.45)");
""","""  for(let i=0;i<10;i++){const t=(timeNow*.16+i*.1)%1,q=hash2(i,b.x);ctx.globalAlpha=Math.sin(t*Math.PI)*.34;ctx.fillStyle=i%3?"#33323a":"#4a4953";ctx.beginPath();ctx.arc(b.x+b.w*(.25+q*.5)+Math.sin(t*5+i)*9+t*16,b.y-6-t*105,9+t*19,0,7);ctx.fill();}ctx.globalAlpha=1; /* 연기 */
""")
    R('  for(let x=b.x+12;x<b.x+b.w;x+=54){ctx.beginPath();ctx.moveTo(x,b.y+b.h);ctx.lineTo(x,b.y-24);ctx.stroke();}\n  for(let y=b.y+10;y<b.y+b.h;y+=58){ctx.beginPath();ctx.moveTo(b.x,y);ctx.lineTo(b.x+b.w,y);ctx.stroke();}','  const K=wallBox(b),m=Math.max(2,Math.round((K.x1-K.x0)/54));for(let i=0;i<=m;i++){const x=K.x0+(K.x1-K.x0)*i/m;ctx.beginPath();ctx.moveTo(x,K.y1);ctx.lineTo(x,K.y0-8);ctx.stroke();}\n  for(let y=K.y0+10;y<K.y1-14;y+=58){ctx.beginPath();ctx.moveTo(K.x0,y);ctx.lineTo(K.x1,y);ctx.stroke();}')
    R('  b.hp=Math.max(0,b.hp-hit);','  b.hp=Math.max(0,b.hp-hit);b._hitT=timeNow;')
    R("""    toast("🏗 <b>"+b.name+" 복구 완료!</b>",3800);saveGame(true);}
  }});}""","""    toast("🏗 <b>"+b.name+" 복구 완료!</b>",3800);saveGame(true);}
  }else if(b.hp<b.maxhp&&!(timeNow-(b._hitT===undefined?-99:b._hitT)<20))b.hp=Math.min(b.maxhp,b.hp+dt*b.maxhp/120); /* 불 없이 부서진 곳: 20초 뒤부터 조금씩 고쳐진다 */
 });}""")
    # 죽으면 경험치를 잃는다: 다음 레벨까지 필요한 양의 5%, 레벨은 내려가지 않는다
    R('player.dead=true;player.hp=0;player.respawnT=1.8;turfDeath();','player.dead=true;player.hp=0;player.respawnT=1.8;player._xl=player.level>=LV_MAX?0:Math.min(player.exp,Math.ceil(player.level*60*DIE_EXP));player.exp-=player._xl;turfDeath();')
    R('원 차감");updateHUD();saveGame(true);}}','원 차감"+(player._xl>=1?"<br>경험치 "+Math.round(player._xl/(player.level*60)*1000)/10+"% 잃음":""));player._xl=0;updateHUD();saveGame(true);}}')
    R('function gainExp(n,own){','const DIE_EXP=.05; /* 쓰러졌을 때 잃는 경험치 */\nfunction gainExp(n,own){')
    # 부서진 건물 4단계, 화재 5단계 (ruin.js, ruin-v1.webp)
    R('const BLD_ART={};\n','const BLD_ART={};\n'+open('ruin.js',encoding='utf8').read())
    R('+(b.art?"|"+(bldArt(b)?1:0):"");\n','+(b.art?"|"+(bldArt(b)?1:0):"")+"|"+ruSig(b);\n')
    R('ctx.drawImage(im,b.x,ey-(b.ab||709)*k,b.w,h);ctx.imageSmoothingEnabled=false;}','{const V=_bake&&ruLook(b),r=V&&(V.st||V.c)&&ruMake(b,im,ruBox(b),V,SCALE);if(r)ctx.drawImage(r.cv,b.x-r.px/SCALE,ey-(b.ab||709)*k,r.cv.width/SCALE,r.cv.height/SCALE);else ctx.drawImage(im,b.x,ey-(b.ab||709)*k,b.w,h);}ctx.imageSmoothingEnabled=false;}')
    R('try{ctx=g;_bake=true;paintBuilding(b);}finally','try{ctx=g;_bake=true;paintBuilding(b);ruLux(b,g,cv2,ox,oy);}finally')
    R('ctx.drawImage(im,x,y,GOLD_W,GOLD_H);ctx.imageSmoothingEnabled=false;','if(!ruHome("home8",x,y,GOLD_W,GOLD_H,im))ctx.drawImage(im,x,y,GOLD_W,GOLD_H);ctx.imageSmoothingEnabled=false;')
    R(' ctx.drawImage(im,B.x,B.y,B.w,B.h);ctx.globalAlpha=1;',' if(!ruHome(h.id,B.x,B.y,B.w,B.h,im))ctx.drawImage(im,B.x,B.y,B.w,B.h);ctx.globalAlpha=1;')
    R(' const dmg=1-b.hp/b.maxhp;\n if(dmg>0.03&&!b.home){',' const dmg=1-b.hp/b.maxhp,RV=ruLook(b),RB=RV&&ruBox(b);\n if(dmg>0.03&&!b.home&&!RB){')
    R(' if(b.fire>0){fireMark(b);if(b.home)homeFlames(b);',' if(b.fire>0&&RB){ctx.imageSmoothingEnabled=true;ruFire(b,RB,RV);ctx.imageSmoothingEnabled=false;fireMark(b);const y=Math.min(b.y,RB.y+(RB.im?ruArt(RB.key,RB.im).top*RB.h:0))-34;hpBar(b.x+b.w/2,y,b.fire/100,Math.min(180,b.w*.6),"#ff7b3c");ctx.fillStyle="#ffb347";ctx.font="bold 14px Galmuri11,sans-serif";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="rgba(20,12,10,.8)";const t="🔥 "+(b.hp>0?FIRE_NM[fireLv(b)]:"모두 탔다")+" "+Math.round(b.fire)+"%";ctx.strokeText(t,b.x+b.w/2,y-8);ctx.fillText(t,b.x+b.w/2,y-8);}\n else if(b.fire>0){fireMark(b);if(b.home)homeFlames(b);')
    R('function flame(x,y,w,h,i){','function flame(x,y,w,h,i){if(ruReady()){const s=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;ruFlame(x,y+2,w*1.25,h*1.1,Math.round(i)||0,false);ctx.imageSmoothingEnabled=s;return;}')
    R('b.hp=Math.max(0,b.hp-hit);b._hitT=timeNow;','b.hp=Math.max(0,b.hp-hit);b._hitT=timeNow;b._dm=Math.min(1,(b._dm||0)+hit/b.maxhp);')
    R('...(b._ash?{a:1}:{})}:null;','...(b._ash?{a:1}:{}),...(b._bn?{b:Math.round(b._bx||1)}:{}),...(b._dm>.01?{d:+b._dm.toFixed(2)}:{})}:null;')
    R('b._ash=s.a?1:0;b._ff=null;','b._ash=s.a?1:0;b._bn=s.b||s.a?1:0;b._bx=s.a?100:clamp(+s.b||0,0,100);b._dm=clamp(+s.d||0,0,1);b._ff=null;')
    R('BUILDINGS[s.i];if(!b)return;\n  initBuildingState(b);','BUILDINGS[s.i];if(!b)return;\n  initBuildingState(b);')
    R('col:Math.random()<0.6?pick(b._fk==="lucifer"?FIRE_PAL.lucifer.slice(1,4):["#ff7b3c","#ffb347","#ff4d2e"]):"rgba(60,60,68,.9)",\n      size:rand(6,13),smoke:true});','col:pick(b._fk==="lucifer"?FIRE_PAL.lucifer.slice(1,4):["#ff9a3c","#ffc65a","#ff6a2e"]),\n      size:rand(1.6,3.6),smoke:true}); /* 작은 불씨 */')
    R('if(Math.random()<dt*(14+b.fire*0.5))','if(Math.random()<dt*(6+b.fire*0.25))')
    R('if(Math.random()<dt*0.5)floater(b.x+b.w/2,b.y-26,"🔥 "','if(!ruReady()&&Math.random()<dt*0.5)floater(b.x+b.w/2,b.y-26,"🔥 "')
    R('.top*RB.h:0))-34;hpBar','.top*RB.h:0))-(b.home?56:34);hpBar')
    # ===== 이순신 장군 동상 새 그림 =====
    R('function drawYiSunSin(x,y){\n','/* 새 그림이 있으면 그림으로, 아직 못 받았으면 예전 도트로. 가로 168, 바닥은 y+38 */\nconst YI_IM=new Image();YI_IM.src="assets/statue-yi-v1.webp";const YI_W=168;let yiA=1;\nfunction drawYiStatue(x,y){const im=YI_IM;if(!im.complete||!im.naturalWidth){bakeObj(STAT_OBJ[1],[1190,1110,1410,1400],"y",()=>drawYiSunSin(x,y));return;}\n const h=YI_W*im.naturalHeight/im.naturalWidth,b=y+38,hide=player.y<y+4&&player.y>b-h&&Math.abs(player.x-x)<52;\n yiA+=((hide?.4:1)-yiA)*.18;if(yiA<.985)ctx.globalAlpha=yiA; /* 뒤에 서면 비쳐 보인다 */\n bakeObj(STAT_OBJ[1],[x-YI_W/2-14,b-h-4,x+YI_W/2+14,b+14],"yi",()=>{pxEllipse(ctx,x,b-13,YI_W*.53,22,"rgba(18,22,16,.3)",3);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(im,x-YI_W/2,b-h,YI_W,h);ctx.imageSmoothingEnabled=false;});\n ctx.globalAlpha=1;drumFx(im,h,b);}\nfunction drawYiSunSin(x,y){\n')
    R('if(inView(1300,1260,220))drawables.push({y:1330,f:()=>bakeObj(STAT_OBJ[1],[1190,1110,1410,1400],"y",()=>drawYiSunSin(1300,1328))});','if(inView(1300,1230,260))drawables.push({y:1345,f:()=>drawYiStatue(1300,1328)});')
    R('{x:1256,y:1276,w:88,h:52},','{x:1252,y:1312,w:96,h:46},{x:1226,y:1324,w:148,h:24}, /* 이순신 장군 동상 둥근 바닥 */\n  ')
    R('[730,1060,1390].forEach(y=>{addDecor(1214,y,"flag");addDecor(1386,y,"flag");});','[730,1060,1390].forEach(y=>{const d=y===1390?44:0;addDecor(1214-d,y,"flag");addDecor(1386+d,y,"flag");}); /* 이순신 동상 북을 안 가리게 */')
    # ===== 동상 앞 북 =====
    R('function rlHtml(){',open('drum.js',encoding='utf8').read()+'function rlHtml(){')
    R('function nearestInteract(){\n','function nearestInteract(){return nearestAct0()||(ride?null:drumAct());}\nfunction nearestAct0(){\n')
    R(' if(/말 걸기/.test(label))return"말 걸기";',' if(/북 치기/.test(label))return"북 치기";\n if(/말 걸기/.test(label))return"말 걸기";')
    R('story.rf=+d.rf||0;','story.rf=+d.rf||0;story.dr=drLoad(d.dr);')
    R(' const hitMonster=enemyHits.length>0;\n',' const hitMonster=enemyHits.length>0,drum=!hitMonster&&DRUMS.find(D=>inArc(D)||inArc({x:D.cx,y:D.cy+8})); /* 북을 칠 때는 옆에 선 사람이 맞지 않는다 */\n if(drum){drumHit(drum);return;}\n')
    R('&&!nearPond(x,y,34)&&!nearTrail(x,y,26)&&!(ymIn(x,y)','&&!(Math.abs(x-1300)<150&&y>1040&&y<1580)&&!nearPond(x,y,34)&&!nearTrail(x,y,26)&&!(ymIn(x,y)')
    R('if(p.type==="crate"&&HB.some(','if(p.type==="crate"&&(Math.abs(x-1300)<130&&y>1060&&y<1480||HB.some(')
    R('&&y>B.y+B.h*.3&&y<B.y+B.h+60))PROPS.splice(i,1);}\n const old=','&&y>B.y+B.h*.3&&y<B.y+B.h+60)))PROPS.splice(i,1);}\n const old=')
    # ===== 유물: 갖고만 있으면 능력이 나온다. 메뉴에 유물함 =====
    R('유물마다 다른 능력이 있다","가방의 유물함에서 다섯 개까지 장착할 수 있다. 장착한 유물만 능력이 나온다"]','유물마다 다른 능력이 있다","메뉴의 <b>유물함</b>에서 볼 수 있다. 갖고만 있으면 능력이 나온다"]')
    R('story.rl {이름: 1} 가진 유물 · story.rq [이름] 장착한 유물(다섯 개까지) · ','story.rl {이름: 1} 가진 유물 · ')
    R('장착한 것만 효과가 난다. b는','갖고 있으면 모두 효과가 난다. b는')
    R('const RL_LUCK=.06,RL_MAX=5,RELICS={','const RL_LUCK=.06,RELICS={')
    R('rlOn=k=>!!story.rq&&story.rq.includes(k)&&rlHas(k);','rlOn=rlHas;')
    R('function rlB(s){const q=story.rq;if(!q||!q.length)return 0;let v=0;for(const k of q){','function rlB(s){const q=story.rl;if(!q)return 0;let v=0;for(const k in q){')
    R('function rlHit(e){const q=story.rq;if(!q||!q.length)return 1;','function rlHit(e){if(!story.rl)return 1;')
    R('story.rq=rlEqLoad(d.rq,story.rl);','')
    i=s.index('function rlEqLoad(');j=s.index('\n',i);s=s[:i]+s[j+1:]
    R('const q=story.rq||(story.rq=[]),on=q.length<RL_MAX;if(on)q.push(k);rlHp();','rlHp();')
    R("""(on?"바로 장착했다 ("+q.length+"/"+RL_MAX+")":"장착 칸이 가득 찼다. 가방의 유물함에서 바꿔 낄 수 있다")""",'"갖고만 있으면 능력이 나온다. 메뉴의 <b>유물함</b>에서 볼 수 있다"')
    R('story.rq=(story.rq||[]).filter(k=>k!==A.k);','')
    i=s.index('function rlHtml(){');j=s.index('function rlBind(){',i)
    s=s[:i]+"""function rlHtml(){const q=Object.keys(RELICS).filter(rlHas);
 return'<div class="gradeTitle" style="color:#ffd98a">🏺 유물 <small style="opacity:.75">'+q.length+'개</small></div>'+(q.length?'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(58px,1fr));gap:6px;margin:6px 0;max-width:440px">'+q.map(k=>'<div data-rlbox="1" title="'+RELICS[k].n+'" style="aspect-ratio:1;padding:5px;box-sizing:border-box;background:rgba(0,0,0,.42);border:1.5px solid #c9a35a;cursor:pointer;min-width:0">'+rlPic(k)+'</div>').join("")+'</div>':"")+'<button class="dBtn" id="rlOpen" style="text-align:center">🏺 유물함 열기</button>';}
"""+s[j:]
    i=s.index('function openRelics(msg){');j=s.index('/* 유리 눈알: 지도에',i)
    s=s[:i]+"""function openRelics(){
 const L=Object.keys(RELICS).filter(rlHas);
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🏺 유물함</h2><div class="sk" id="rlBox">가진 유물 <b>'+L.length+'개</b> · 갖고만 있으면 능력이 모두 나온다</div>'+
  (L.length?'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin:8px 0">'+L.map(k=>{const D=RELICS[k],l=k==="sarira"?rlLeft():0;return'<div style="display:flex;gap:9px;align-items:center;padding:8px;background:rgba(0,0,0,.38);border:1.5px solid #c9a35a"><div style="flex:0 0 64px;height:64px">'+rlPic(k)+'</div><div style="flex:1;min-width:0;text-align:left"><div class="nm" style="color:#ffd98a">'+D.n+'</div><div class="ds">'+D.d.join("<br>")+(l>0?'<br><span style="color:#ff9f8a">다시 쓰기까지 '+Math.ceil(l/60)+"분</span>":"")+'</div></div></div>';}).join("")+'</div>':'<div class="sk" style="padding:26px 0;text-align:center">아직 가진 유물이 없다</div>')+
  rlOwners());
 $("uiClose").onclick=closePanel;rlOwnBind();}
"""+s[j:]
    R('  <button id="btnMyCar"><i','  <button id="btnRelic"><i class="ui" style="background:url(assets/rl-jar-v1.webp) center/contain no-repeat"></i><span>유물함</span></button>\n  <button id="btnMyCar"><i')
    R('$("btnBag").onclick=','$("btnRelic").onclick=()=>{openRelics();$("topBtns").classList.remove("open");};$("btnBag").onclick=')
    # ===== 암시장: 청계산 숲속으로 옮기고, 소문으로만 알 수 있게 =====
    R('BUILDINGS.push({x:2365,y:3570,w:300,h:200,name:"암시장"','BUILDINGS.push({x:6700,y:14500,w:300,h:200,name:"암시장"')
    R('/* ---------- 거리의 뜻밖의 만남 ---------- */\n',open('bm.js',encoding='utf8').read()+'/* ---------- 거리의 뜻밖의 만남 ---------- */\n')
    R('function knMeet(c,k){c._hey=0;','function knMeet(c,k){c._hey=0;if(k==="black"){beep(587,.1,"triangle",.04);bmMeet(c);return;}')
    R('floater(c.x,c.y-96,pick(["저기요, 잠깐만요!","할 말이 있어요!","이쪽이요, 이쪽!"]),"#ffe08a");','floater(c.x,c.y-96,c.enc==="black"?pick(["저기요, 혹시 암시장 알아요?","주말에 암시장이 열린대요","쉿, 잠깐만요"]):pick(["저기요, 잠깐만요!","할 말이 있어요!","이쪽이요, 이쪽!"]),"#ffe08a");')
    R('r<.42?"sell":r<.66?"scam":"hid";c._hey=20;','r<.42?"sell":r<.66?"scam":"hid";if(Math.random()<(bmWeekend()?.28:.13)*(bmKnown()?.4:1))c.enc="black";c._hey=20;')
    R('function knTick(dt){if(player.dead||player.jailed||mode!=="play")return;kn.t+=dt;if((_knT-=dt)>0)return;const s=.5;_knT=s;','function knTick(dt){if(player.dead||player.jailed||mode!=="play")return;kn.t+=dt;if((_knT-=dt)>0)return;const s=.5;_knT=s;bmFind();')
    R('tk==="rumor"&&nameRumor(c)||talkLines(c,tk);','tk==="rumor"&&(Math.random()<(bmKnown()?.06:.22)&&bmHint()||nameRumor(c))||talkLines(c,tk);')
    R('pick(["그러니까 말이야","어제 그거 봤어?"','pick(Math.random()<.07?BM_CHAT:["그러니까 말이야","어제 그거 봤어?"')
    R('story.dr=drLoad(d.dr);','story.dr=drLoad(d.dr);story.bk=d.bk?1:0;story.bh=clamp(d.bh|0,0,4);')
    R(' BUILDINGS.forEach(b=>{const k=buildingKind(b);if(k==="home")return;\n',' BUILDINGS.forEach(b=>{const k=buildingKind(b);if(k==="home"||bmHide(b))return;\n')
    R('BUILDINGS.forEach(b=>consider(b.x+b.w/2,b.y+b.h/2,b.name));','BUILDINGS.forEach(b=>bmHide(b)||consider(b.x+b.w/2,b.y+b.h/2,b.name));')
    R('if(v.z>=2)BUILDINGS.forEach(b=>{const x=X(b.x),y=Y(b.y);if(x>w','if(v.z>=2)BUILDINGS.forEach(b=>{const x=X(b.x),y=Y(b.y);if(bmHide(b)||x>w')
    R('if(v.z>=2)BUILDINGS.filter(b=>on(b)&&(','if(v.z>=2)BUILDINGS.filter(b=>on(b)&&!bmHide(b)&&(')
    R('[blackOpen()&&blackAt(),','[blackOpen()&&bmKnown()&&blackAt(),')
    R(' for(const t of old){const g=isGrassAt(t.x,t.y)',""" {const b=BUILDINGS.find(b=>b.name==="암시장"),cx=b.x+b.w/2,cy=b.y+b.h; /* 암시장을 가리는 빽빽한 숲 */
  for(let y=cy-620;y<cy+760;y+=74)for(let x=cx-820;x<cx+820;x+=98){const h=hash2(x*.17,y*.23),g=hash2(y*.31,x*.19),X=x+(h-.5)*70,Y=y+(g-.5)*50;if(Math.hypot((X-cx)/800,(Y-cy)/680)>1-h*.12)continue;
   plant(X,Y,h<.34?"pine2":h<.66?"pine3":h<.86?"zelk":"plane",78);}}
 for(const t of old){const g=isGrassAt(t.x,t.y)""")
    # ===== 세종대왕 동상 새 그림 =====
    R('function drawSejong(x,y){\n','/* 새 그림: 가로 150, 바닥은 y+12. 아직 못 받았으면 예전 도트로 */\nconst SJ_IM=new Image();SJ_IM.src="assets/statue-sejong-v1.webp";const SJ_W=150;let sjA=1;\nfunction drawSejongStatue(x,y){const im=SJ_IM;if(!im.complete||!im.naturalWidth){bakeObj(STAT_OBJ[0],[1190,860,1410,1130],"s",()=>drawSejong(x,y));return;}\n const h=SJ_W*im.naturalHeight/im.naturalWidth,b=y+12,hide=player.y<y-6&&player.y>b-h&&Math.abs(player.x-x)<76;\n sjA+=((hide?.4:1)-sjA)*.18;if(sjA<.985)ctx.globalAlpha=sjA; /* 뒤에 서면 비쳐 보인다 */\n bakeObj(STAT_OBJ[0],[x-SJ_W/2-14,b-h-4,x+SJ_W/2+14,b+14],"sj",()=>{pxEllipse(ctx,x,b-9,SJ_W*.54,17,"rgba(18,22,16,.3)",3);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(im,x-SJ_W/2,b-h,SJ_W,h);ctx.imageSmoothingEnabled=false;});\n ctx.globalAlpha=1;}\nfunction drawSejong(x,y){\n')
    R('f:()=>bakeObj(STAT_OBJ[0],[1190,860,1410,1130],"s",()=>drawSejong(1300,1062))});','f:()=>drawSejongStatue(1300,1062)});')
    R('{x:1246,y:1000,w:108,h:62},','{x:1230,y:1022,w:140,h:46},')
    R('const d=y===1390?44:0;','const d=y===1390?44:y===1060?16:0;')
    # ===== 동맹: 신청 단추 · 서로 공격 안 됨 · 유물 버리기 =====
    R('const alTxt=f=>f==="my"?displayName():TF[f].n;\n',open('al.js',encoding='utf8').read()+'const alTxt=f=>f==="my"?displayName():TF[f].n;\n')
    R(' if(byPlayer===undefined)byPlayer=true;if((isCrew(e)',' if(byPlayer===undefined)byPlayer=true;if((byPlayer||src===player||isThrall(src)||isCrew(src))&&alOf(e)>=0){if(byPlayer||src===player)alNo(e);return;}if((isCrew(e)')
    R('function hurtPlayer(dmg,fromAngle,src){\n','function hurtPlayer(dmg,fromAngle,src){\n if(alOf(src)>=0)return; /* 동맹은 나를 다치게 하지 않는다 */\n')
    q='if(e.dead||isThrall(e)||gangCalm(e)||birdCalm(e)||!contractorSeen(e))return;';R(q,q.replace('gangCalm(e)','gangCalm(e)||alOf(e)>=0'),s.count(q))
    R("""  '<div class="sk" style="margin-top:8px">우두머리를 찾아가기</div>'+""","""  alHtml()+'<div class="sk" style="margin-top:8px">우두머리를 찾아가기</div>'+""")
    R(' $("uiClose").onclick=closePanel;drawTurf($("tfMap"));',' $("uiClose").onclick=closePanel;alBind();drawTurf($("tfMap"));')
    R("""(l>0?'<br><span style="color:#ff9f8a">다시 쓰기까지 '+Math.ceil(l/60)+"분</span>":"")+'</div></div></div>'""","""(l>0?'<br><span style="color:#ff9f8a">다시 쓰기까지 '+Math.ceil(l/60)+"분</span>":"")+'</div>'+(D.w==="h"?"":'<div style="display:grid;grid-template-columns:2fr 1fr;gap:5px;margin-top:5px"><button class="dBtn" data-rs="'+k+'" style="margin:0;padding:6px;text-align:center">💰 '+wonKo(raV(k))+'에 팔기</button><button class="dBtn" data-rx="'+k+'" style="margin:0;padding:6px;text-align:center">버리기</button></div>')+'</div></div>'""")
    # 팔거나 버린 유물은 경매에 다시 나온다 (story.ra)
    R('const rlGone=()=>','const raOn=k=>!!(story.ra&&story.ra[k]),raV=k=>Math.max(1e6,Math.round(aucBase(k,1)*.6/1e6)*1e6),raDrop=k=>{delete story.rl[k];(story.ra||(story.ra={}))[k]=1;rlHp();updateHUD();},raLoad=(d,own)=>{const o={};if(d&&typeof d==="object")for(const k in RELICS)if(d[k]&&!own[k])o[k]=1;return o;};\nconst rlGone=()=>')
    R('RELICS[k].w==="a"&&!rlHas(k)','(RELICS[k].w==="a"||raOn(k))&&!rlHas(k)')
    R('RELICS[k].w==="r"&&!rlHas(k)','RELICS[k].w==="r"&&!raOn(k)&&!rlHas(k)')
    R('const drumFree=()=>!rlHas("sword")&&','const drumFree=()=>!rlHas("sword")&&!raOn("sword")&&')
    R('[k]=1;delete rlGone()[k];rlHp();','[k]=1;delete rlGone()[k];if(story.ra)delete story.ra[k];rlHp();')
    R('story.rg=rgLoad(d.rg,story.rl);','story.rg=rgLoad(d.rg,story.rl);story.ra=raLoad(d.ra,story.rl);')
    R('if(who){rlGone()[A.k]={w:who.i,v:A.v};','if(who){if(story.ra)delete story.ra[A.k];rlGone()[A.k]={w:who.i,v:A.v};')
    R(' $("uiClose").onclick=closePanel;rlOwnBind();}',' $("uiClose").onclick=closePanel;rlOwnBind();$("uiCard").querySelectorAll("[data-rx]").forEach(b=>b.onclick=()=>{const k=b.dataset.rx;if(!b.dataset.s){b.dataset.s=1;b.textContent="정말 버릴까? 한 번 더 누르기";return;}if(!rlHas(k))return;raDrop(k);saveGame(true);toast("<b>"+RELICS[k].n+"</b>을(를) 버렸다",2400);openRelics();});$("uiCard").querySelectorAll("[data-rs]").forEach(b=>b.onclick=()=>{const k=b.dataset.rs;if(!b.dataset.s){b.dataset.s=1;b.textContent="정말 팔까? 한 번 더 누르기";return;}if(!rlHas(k))return;const v=raV(k);raDrop(k);player.money+=v;sCoin();updateHUD();saveGame(true);toast("💰 <b>"+RELICS[k].n+"</b>을(를) <b>"+wonKo(v)+"</b>에 팔았다",2600);openRelics();});}')
    # ===== 구역 보호권 · 쉬었다 온 보너스 =====
    R('function turfSet(i,f){const h=hgOf();h.o[i]=f;',open('sh.js',encoding='utf8').read()+'function turfSet(i,f){const h=hgOf();if(f==="my"&&h.o[i]!=="my")shOff();h.o[i]=f;')
    R('tfExp(g,40);if(i<0||hgOf().o[i]!=="my")return;','tfExp(g,40);if(i<0||hgOf().o[i]!=="my"||shOn())return;')
    R('if(rvAlly(f,o)||o==="my"&&alF(f))return 0;','if(rvAlly(f,o)||o==="my"&&(alF(f)||shOn()))return 0;')
    R("  alHtml()+'<div","  shHtml()+alHtml()+'<div")
    R('$("uiClose").onclick=closePanel;alBind();','$("uiClose").onclick=closePanel;alBind();$("shB").onclick=()=>shGo();')
    R('const v=0;const F=own' if False else ' let v=n*(1+(petB("exp")+rlB("exp"))/100);',' let v=n*(1+(petB("exp")+rlB("exp"))/100)*(story.rb>0?1.5:1);')
    R(' if(!tfAwake(dt))return;tickMen(dt);',' if(!tfAwake(dt))return;if(story.rb>0&&(story.rb-=dt)<=0){story.rb=0;toast("🌙 쉬었다 온 보너스가 끝났다",2200);updateHUD();}tickMen(dt);')
    R('/(player.level*60)*100,0,100))+"%";$("expBar")','/(player.level*60)*100,0,100))+"%"+(story.rb>0?" ×1.5":"");$("expBar")')
    R('story.ra=raLoad(d.ra,story.rl);','story.ra=raLoad(d.ra,story.rl);story.sh=clamp(+d.sh||0,0,Date.now()+SH_T);story.shn=d.shn?1:0;story.rb=clamp(+d.rb||0,0,7200);')
    R(' applySave(d);\n const ni=',' applySave(d);rbAdd(d.savedAt);\n const ni=')
    # 보호권은 시청 1층 안내원에게 산다 · 시청은 24시간
    R('else if(id==="office")P(...q.o,66,','else if(id==="office"&&shIn())P(...q.o,84,"🛡 구역 보호권 사기",()=>shDesk());\n else if(id==="office")P(...q.o,66,')
    R('/대저택$|한강물산|^카센터|^🏎 /.test(name||"")||kind==="conv"','/대저택$|한강물산|^카센터|^🏎 |^서울시청$/.test(name||"")||kind==="conv"')
    R('const drumFree=()=>',open('sjt.js',encoding='utf8').read()+'const drumFree=()=>')
    R('{return nearestAct0()||(ride?null:drumAct());}','{const a=nearestAct0();return a&&!/^E 빈 마법진/.test(a.label)?a:(ride?null:drumAct()||sjAct())||a;}') # 빈 마법진이 동상을 가리지 않게
    R('b:{exp:10},d:["레벨업 속도 +10%"]','b:{exp:5},d:["경험치 획득 +5%"]')
    R('"레벨업 속도 +5%"','"경험치 획득 +5%"')
    R('story.dr=drLoad(d.dr);','story.dr=drLoad(d.dr);story.sj=clamp(d.sj|0,0,SJ_N-1);')
    # ===== 유물은 RL_MAX개까지. 이야기로 얻는 두 개(w h)는 세지 않는다. 이미 더 가진 사람 것은 그대로 둔다 =====
    R('const rlHas=k=>!!(story.rl&&story.rl[k]),','const RL_MAX=5,rlN=()=>Object.keys(RELICS).filter(k=>RELICS[k].w!=="h"&&rlHas(k)).length,rlFull=q=>{const f=rlN()>=RL_MAX;if(f&&!q)toast("유물함이 가득 찼다 <b>("+RL_MAX+"개)</b><br>팔거나 버리면 새 유물을 얻을 수 있다",3200);return f;};\nconst rlHas=k=>!!(story.rl&&story.rl[k]),')
    R('if(player.dead||player.jailed||dgame)return false;const now=Date.now(),f=story.rf||0;','if(player.dead||player.jailed||dgame||rlFull(1))return false;const now=Date.now(),f=story.rf||0;')
    R('if(player.dead||player.jailed||dgame||!sjFree())return;','if(player.dead||player.jailed||dgame||!sjFree()||story.sj>=SJ_N-1&&rlFull())return;')
    R(' drWait=true;let n=0;const go',' if(rlFull()){S.t--;return;}\n drWait=true;let n=0;const go')
    R('function aucBid(x){','function aucBid(x){if(rlFull())return;')
    R('if(!q||q.b===aucDay())return;q.b=aucDay();','if(!q||q.b===aucDay()||rlFull())return;q.b=aucDay();')
    R('if(!q||q.t===aucDay())return;const p=whoAt(q.w);','if(!q||q.t===aucDay()||rlFull())return;const p=whoAt(q.w);')
    R('if(wanted>0){toast("경찰에게 쫓기는 중에는 훔칠 수 없다",2200);return;}','if(wanted>0){toast("경찰에게 쫓기는 중에는 훔칠 수 없다",2200);return;}if(rlFull())return;')
    R('if(!q||q.w!==i)return phSay(i,"nosell");player.money-=P.v;S.w[i]+=P.v;setTimeout(()=>rlGet','if(!q||q.w!==i||rlFull())return phSay(i,"nosell");player.money-=P.v;S.w[i]+=P.v;setTimeout(()=>rlGet')
    R("""가진 유물 <b>'+L.length+'개</b> · 갖고만""","""가진 유물 <b>'+rlN()+' / '+RL_MAX+'개</b>'+(L.length>rlN()?' · 특별한 유물 <b>'+(L.length-rlN())+'개</b>':"")+' · 갖고만""")
    # ===== 바닥 타일 · 거리 물건 그림 =====
    R('/* 바닥 잔디테일: 낙엽',open('gx.js',encoding='utf8').read()+'/* 바닥 잔디테일: 낙엽')
    R(' if(x1<=x0||y1<=y0)return;\n ctx.fillStyle=TEX[name];ctx.fillRect(x0,y0,x1-x0,y1-y0);}',' if(x1<=x0||y1<=y0)return;\n const g=GTX.has(name),q=ctx.imageSmoothingEnabled;if(g)ctx.imageSmoothingEnabled=true;ctx.fillStyle=TEX[name];ctx.fillRect(x0,y0,x1-x0,y1-y0);if(g)ctx.imageSmoothingEnabled=q;}')
    R(' ctx.fillStyle="rgba(70,64,50,.20)";\n for(let gx=Math.floor(vx/168)*168',' ctx.fillStyle=GTX.has("pave")?"rgba(0,0,0,0)":"rgba(70,64,50,.20)";\n for(let gx=Math.floor(vx/168)*168')
    R(' [[652,380],[1948,380]].forEach(p=>{for(let y=380;',' if(TEX.braille)for(const bx of[652,1948])texFill(bx,380,20,1420,"braille");else [[652,380],[1948,380]].forEach(p=>{for(let y=380;')
    R('   ctx.fillStyle="rgba(90,82,62,.4)";\n','   if(GTX.has("stone"))return;\n   ctx.fillStyle="rgba(90,82,62,.4)";\n')
    R('[1456,1130]].forEach((f,fi)=>{\n','[1456,1130]].forEach((f,fi)=>{\n   if(OB.bed.naturalWidth){pxEllipse(ctx,f[0]+72,f[1]+62,78,13,"rgba(24,30,18,.28)");obArt("bed",f[0]+70,f[1]+72,152);return;}\n')
    R(' speckle(vx,vy,vw,vh,18,["#aca38e"',' if(!GTX.has("pave"))speckle(vx,vy,vw,vh,18,["#aca38e"')
    R(' drawGroundDetail(vx,vy,vw,vh);\n',' if(!GTX.has("pave"))drawGroundDetail(vx,vy,vw,vh);\n')
    R('texFill(940,410,720,130,"stone");','texFill(940,410,720,130,"slate");')
    R('texFill(5520,1500,280,190,"stone");','texFill(5520,1500,280,190,"slate");')
    R('texFill(2300,2200,5100,360,"stone");\n texFill(2300,2310,5100,140,"water");','texFill(2300,2200,5100,360,"slate");\n texFill(2300,2310,5100,140,"stream");')
    R('texFill(9150,0,60,5780,"water")','texFill(9150,0,60,5780,"stream")')
    R('texFill(15166,6200,68,7800,"water")','texFill(15166,6200,68,7800,"stream")')
    R('texFill(3800,10766,11400,68,"water")','texFill(3800,10766,11400,68,"stream")')
    R('texFill(3460,3000,4140,1620,"paveWarm")','texFill(3460,3000,4140,1620,"plaza")')
    R(' texFill(0,5700,7600,80,"stone");\n for(',' texFill(0,5700,7600,80,"deck");\n if(!GTX.has("deck"))for(')
    R(' ctx.fillStyle="rgba(255,255,255,.9)";\n /* 율곡로 북쪽',' ctx.fillStyle=TEX.zebra||"rgba(255,255,255,.9)";\n /* 율곡로 북쪽')
    R(' ctx.fillStyle="rgba(255,255,255,.9)";\n [2500',' ctx.fillStyle=TEX.zebra||"rgba(255,255,255,.9)";\n [2500')
    R(' ctx.fillStyle="rgba(255,255,255,.9)";\n [3890',' ctx.fillStyle=TEX.zebra||"rgba(255,255,255,.9)";\n [3890')
    R(' ctx.fillStyle="rgba(255,255,255,.88)";\n [5830',' ctx.fillStyle=TEX.zebra||"rgba(255,255,255,.88)";\n [5830')
    R(' ctx.fillStyle="rgba(255,255,255,.85)";\n /* 횡단보도는 교차로',' ctx.fillStyle=TEX.zebra||"rgba(255,255,255,.85)";\n /* 횡단보도는 교차로')
    R(' for(let gx=0;gx<ST.w;gx+=52)px(ctx,gx,120,2.4,512',' if(!GTX.has("concrete")){for(let gx=0;gx<ST.w;gx+=52)px(ctx,gx,120,2.4,512')
    R(' speckle(0,130,ST.w,490,36,["#aca696","#c4bdae"],4.4);',' speckle(0,130,ST.w,490,36,["#aca696","#c4bdae"],4.4);}')
    R(' for(let x=8;x<ST.w;x+=26){px(ctx,x,596,20,20',' if(TEX.braille)texFill(0,596,ST.w,20,"braille");else for(let x=8;x<ST.w;x+=26){px(ctx,x,596,20,20')
    R(' }else if(d.type==="planter"){\n',' }else if(d.type==="planter"&&OB.pot.naturalWidth){pxShadow(ctx,x,y+7,20);obArt("pot",x,y+10,42);\n }else if(d.type==="planter"){\n')
    R(' }else if(d.type==="crate"){\n',' }else if(d.type==="crate"&&OB.crate.naturalWidth){pxShadow(ctx,x,y+4,26);obArt("crate",x,y+8,50);\n }else if(d.type==="crate"){\n')
    R(' }else if(d.type==="bike"){\n',' }else if(d.type==="bike"&&OB.bike.naturalWidth){pxShadow(ctx,x,y+4,30);obArt("bike",x,y+7,70,(sd|0)%2);\n }else if(d.type==="bike"){\n')
    R(' }else if(d.type==="flag"){\n',' }else if(d.type==="flag"&&OB.flag.naturalWidth){pxShadow(ctx,x,y+5,15);obFlag(x,y+10,132,sd);\n }else if(d.type==="flag"){\n')
    R(' }else if(p.type==="crate"){\n',' }else if(p.type==="crate"&&OB.crate.naturalWidth){pxShadow(ctx,p.x+p.w/2,p.y+p.h+2,23);obArt("crate",p.x+p.w/2,p.y+p.h+5,46);\n }else if(p.type==="crate"){\n')
    R(' }else if(f.type==="bench"){\n',' }else if(f.type==="bench"&&OB.bench.naturalWidth){pxShadow(ctx,x+w/2,y+h+4,w*.52);obArt("bench",x+w/2,y+h+10,86);\n }else if(f.type==="bench"){\n')
    R(' }else if(f.type==="planter"){\n',' }else if(f.type==="planter"&&OB.bed.naturalWidth){pxShadow(ctx,x+w/2,y+h+2,w*.6);obArt("bed",x+w/2,y+h+5,92);\n }else if(f.type==="planter"){\n')
    R(' }else if(f.type==="bus"){\n',' }else if(f.type==="bus"&&OB.stop.naturalWidth){pxShadow(ctx,x+w/2,y+h+2,w*.6);obArt("stop",x+w/2,y+h+10,150);\n }else if(f.type==="bus"){\n')
    R(' pxShadow(ctx,x,y+3,11);\n px(ctx,x-3,y-36,6,38,"#3a3f4a");',' pxShadow(ctx,x,y+3,11);\n if(OB.light.naturalWidth&&obLight(x,y+5,78,!green,green&&!blink))return;\n px(ctx,x-3,y-36,6,38,"#3a3f4a");')
    R('   px(ctx,x-5,y-44,26,30,"#1c1e24");px(ctx,x-5,y-44,26,3,"#3a3f4a");','   if(OB.light.naturalWidth&&obLight(x+8,y+9,72,!ped,ped&&!blink))return;\n   px(ctx,x-5,y-44,26,30,"#1c1e24");px(ctx,x-5,y-44,26,3,"#3a3f4a");')
    R(' if(vy<2560&&vy+vh>2200)for(let i=0;i<90;i++)',' if(!GTX.has("stream")&&vy<2560&&vy+vh>2200)for(let i=0;i<90;i++)')
    # ===== 광화문 소방서: 차도에서 떼고 앞에 소방차 전용 자리를 둔다 =====
    R('["🚒 광화문 소방서",1952,2202,2044,2202,0]','["🚒 광화문 소방서",1952,2202,2044,2250,0]')
    R('for(const l of LOTS)for(const[a,b]of[[.22','for(let i=TREES.length;i--;)if(Math.abs(TREES[i].x-2189)<135&&Math.abs(TREES[i].y-2011)<30)TREES.splice(i,1); /* 소방서 지붕에 가리던 나무 */\nfor(const l of LOTS)for(const[a,b]of[[.22')
    R(' cars.push(makeFireTruck(1886,2420));',' cars.push(Object.assign(makeFireTruck(FT_HOME.x,FT_HOME.y),{angle:Math.PI}));')
    R('function makeFireTruck(x,y){','const FT_HOME={x:2196,y:2345};\nfunction makeFireTruck(x,y){')
    R('truck=makeFireTruck(FIRE_STATION.x,FIRE_STATION.y+165);','truck=makeFireTruck(FT_HOME.x,FT_HOME.y);truck.angle=Math.PI;')
    R('c.x=FIRE_STATION.x;c.y=FIRE_STATION.y+165;}\n  const dd=driveOnRoad(c,dt,FIRE_STATION.x,FIRE_STATION.y+165,150,105);\n  if(dd<60){c.fireState=null;','c.x=FT_HOME.x;c.y=FT_HOME.y;c.fireState="park";return;}\n  if(driveOnRoad(c,dt,FIRE_STATION.x,FT_HOME.y,150,105)<60)c.fireState="park";\n }else if(c.fireState==="park"){ /* 뒤로 천천히 넣는다 */\n  c.speed=0;c.angle=angLerp(c.angle,Math.PI,Math.min(1,dt*2.2));c.y+=(FT_HOME.y-c.y)*Math.min(1,dt*2);c.x=Math.min(FT_HOME.x,c.x+70*dt);\n  if(c.x>=FT_HOME.x){c.y=FT_HOME.y;c.fireState=null;')
    R('   c.angle=-Math.PI/2;floater(c.x,c.y-84,"🚒 소방서 복귀"','   c.angle=Math.PI;floater(c.x,c.y-84,"🚒 소방서 복귀"')
    R(' drawParkingBays(vx,vy,vw,vh);\n',' drawParkingBays(vx,vy,vw,vh);\n if(inView(2115,2345,320)){px(ctx,1938,2299,358,92,"#a89d84");texFill(1938,2303,354,84,"asphalt");ctx.fillStyle="#e8c84a";ctx.fillRect(1944,2307,344,4);ctx.fillRect(1944,2379,344,4);ctx.fillRect(2284,2307,4,76);\n  for(let i=0;i<5;i++)ctx.fillRect(1950+i*26,2307,13,4*3);} /* 소방차 나가는 길 */\n')
    # ===== 새 유물 =====
    R(' yusa:{n:"삼국유사",w:"r",b:{devil:10},d:["계약자와 빙의된 존재에게 주는 피해 +10%"]}};\n',open('nr.js',encoding='utf8').read())
    R('const RL_MAX=5,','const RL_MAX=7,')
    R('if(D.nb&&D.nb[s]&&isNight())v+=D.nb[s];}return v;}','if(D.nb&&D.nb[s]&&isNight())v+=D.nb[s];if(D.xb&&D.xb[s]&&!isNight())v+=D.xb[s];if(D.wb&&D.wb[s]&&(weather==="rain"||weather==="snow"))v+=D.wb[s];}return v;}')
    R('if(!story.rl)return 1;return rlLow()*','if(!story.rl)return 1;return rlUp("atk")*(Math.random()*100<rlB("crit")?1.5:1)*rlLow()*')
    R('const vw=5200,vh=vw*h/w','const vw=5200*rlUp("map"),vh=vw*h/w')
    R('S.f[i]=clamp(S.f[i]+v,-5,10);','S.f[i]=clamp(S.f[i]+(v>0?v*rlUp("like"):v),-5,10);')
    R('p.f=clamp(p.f+v,-5,10);','p.f=clamp(p.f+(v>0?v*rlUp("like"):v),-5,10);')
    R('*(.5+o.rep/100)*wet*tfTax(z),cost=','*(.5+o.rep/100)*wet*tfTax(z)*rlUp("biz"),cost=')
    R('(tmOn("jiwoo",i)?.2:0)):1));','(tmOn("jiwoo",i)?.2:0))*rlUp("tax"):1));')
    R('K=crewK(m),h=Math.round(e._bh*K);','K=crewK(m),h=Math.round(e._bh*K*rlUp("menhp"));')
    R('K=crewK(m),hp=Math.round(bh*K),','K=crewK(m),hp=Math.round(bh*K*rlUp("menhp")),')
    R('damageEntity(e,Math.round(96*(1-d/175)+14),','damageEntity(e,Math.round((96*(1-d/175)+14)*rlUp("shell")),')
    R('damageEntity(e,Math.round(52*(1-d/160)+8),','damageEntity(e,Math.round((52*(1-d/160)+8)*(byPlayer?rlUp("boom"):1)),')
    R('b.fire=Math.min(69,b.fire+dt*FIRE_GROW)','b.fire=Math.min(69,b.fire+dt*FIRE_GROW*rlBurn(b))')
    R('b.fire=Math.min(100,b.fire+dt*FIRE_GROW)','b.fire=Math.min(100,b.fire+dt*FIRE_GROW*rlBurn(b))')
    R('function fireAway(dt){','const rlBurn=b=>rlB("burn")&&(b.home?ownedHomes.has(b.home):vlIs(b.name)&&vlMine()||biz.own[bizKey(b.x,b.y)])?rlCut("burn"):1;\nfunction fireAway(dt){')
    R('const fine=Math.round(100000+pts*20000),','const fine=Math.round((100000+pts*20000)*rlCut("fine")),')
    R('const fine=Math.round((300000+t.base*20000)*(1+t.stars*0.5)/10000)*10000;','const fine=Math.round((300000+t.base*20000)*(1+t.stars*0.5)*rlCut("fine")/10000)*10000;')
    R('Math.max(5000,Math.floor(player.money*0.1)));','Math.round(Math.max(5000,Math.floor(player.money*0.1))*rlCut("heal")));')
    R('const RV_LOVE=[["men","quest","def","hp"],["melee","strong","thr","spd"],["shop","wage","star","law","magi"],["shop","wage","quest","job"],','const RV_LOVE=[["men","quest","def","hp","menhp","tax"],["melee","strong","thr","spd","crit","shell"],["shop","wage","star","law","magi","tax","biz"],["shop","wage","quest","job","biz","like"],')
    R('b={...RELICS[k].b,...(RELICS[k].nb||{})}','b={...RELICS[k].b,...(RELICS[k].nb||{}),...(RELICS[k].wb||{}),...(RELICS[k].xb||{})}')
    # ===== 플레이어·AI봇끼리의 싸움에는 경찰이 끼어들지 않는다. 시민이 다치거나 죽으면 그때 온다 =====
    R('function rivalAngry(e){','/* 나와 AI봇이 싸우는 중인가 (경찰은 끼어들지 않는다) */\nconst pvWith=e=>!!e&&!!e.rival&&timeNow-(e._playerHitT===undefined?-99:e._playerHitT)<20;\nconst pvOn=()=>enemies.some(e=>!e.dead&&(pvWith(e)||/^(hg|ic)-boss$/.test(e.npcId||"")&&e._foe===player)&&dist(e,player)<900);\nfunction rivalAngry(e){')
    R(' if(wit>=3&&!e._wasExposed&&',' if(wit>=3&&!e.rival&&!e._wasExposed&&')
    R(' police.filter(q=>!q.dead&&!q.chase&&!(q.charmedT>0)&&!(e.mayor&&q.mayorGuardT>0)&&dist(q,e)<520)',' if(!e.rival)police.filter(q=>!q.dead&&!q.chase&&!(q.charmedT>0)&&!(e.mayor&&q.mayorGuardT>0)&&dist(q,e)<520)')
    R('   else police.filter(q=>!q.dead&&dist(q,e)<620).slice(0,2)','   else if(!e.rival)police.filter(q=>!q.dead&&dist(q,e)<620).slice(0,2)')
    R('   police.filter(q=>!q.dead&&!(q.charmedT>0)&&dist(q,e)<520).slice(0,e.mayor?3:1)','   if(!e.rival)police.filter(q=>!q.dead&&!(q.charmedT>0)&&dist(q,e)<520).slice(0,e.mayor?3:1)')
    R(' const angry=rivalAngry(e);\n if(!force&&d>2600',' const angry=rivalAngry(e);if(angry){police.forEach(q=>{q.mayorOrderT=q.mayorGuardT=0;});if(kind==="police")kind=Math.random()<.5?"robber":"rally";}\n if(!force&&d>2600')
    R('   police.filter(q=>!q.dead&&!q.soldier&&dist(q,e)<900).slice(0,2)\n     .forEach(q=>{q.mayorGuardT=50;if(angry&&d<1300&&stealthT<=0)q.mayorOrderT=20;});','   if(!angry)police.filter(q=>!q.dead&&!q.soldier&&dist(q,e)<900).slice(0,2)\n     .forEach(q=>{q.mayorGuardT=50;});')
    R('👑 감히 시장을 공격해? 경찰! 강도들!','👑 감히 시장을 공격해? 저놈을 막아라!')
    R('수사 기록에서 네 이름을 봤다. 이제 경찰을 보낸다','수사 기록에서 네 이름을 봤다. 이제 사람들을 보낸다')
    R('!(e.mayor&&p.mayorGuardT>0)))&&dist(p,e)<210)','!pvWith(e)&&!(e.mayor&&p.mayorGuardT>0)))&&dist(p,e)<210)')
    R('e.exposed&&!(e.mayor&&p.mayorGuardT>0)&&dist(p,e)<560)','e.exposed&&!pvWith(e)&&!(e.mayor&&p.mayorGuardT>0)&&dist(p,e)<560)')
    R('e.kind==="contractor"&&e.heat>0&&!e.mayor)&&dist(p,e)<460)','e.kind==="contractor"&&e.heat>0&&!e.mayor&&!pvWith(e))&&dist(p,e)<460)')
    R('시민 눈에는 시장을 살해한 것으로 보였다",6200);','5분 뒤 더 강해져 돌아올 수 있다",6200);')
    R('시장 한태석이 습격당해 쓰러졌습니다. 경찰이 용의자를 추적 중입니다.','시장 한태석이 습격당해 쓰러졌습니다. 시청은 긴급 회의를 열었습니다.')
    R('         reportCrime(18,"서울시장 살해 목격",{auto:true});\n','')
    R('     }else{\n       e.dead=false;exposeContractor(e,"시민들 앞에서 쓰러지는 장면이 목격됐습니다.");e.dead=true;','     }else if(e.rival){\n       toast("⚔ <b>"+showName(e)+" Lv."+e.rivalLv+"을(를) 쓰러뜨렸다!</b><br>시간이 지나면 더 강해져 돌아온다",4600);\n       news("속보: "+placeName()+"에서 큰 싸움이 벌어졌다는 목격담이 이어지고 있습니다.");\n     }else{\n       e.dead=false;exposeContractor(e,"시민들 앞에서 쓰러지는 장면이 목격됐습니다.");e.dead=true;')
    R('function powerSeen(){ /* 거리에서 악마 능력을 쓰는 모습 */\n','function powerSeen(){ /* 거리에서 악마 능력을 쓰는 모습 */\n if(pvOn())return;\n')
    R('아직 정체가 안 드러난 계약자나 시장을 사람들 앞에서 죽이면 목격 신고와 큰 수배가 따른다.','아직 정체가 안 드러난 계약자를 사람들 앞에서 죽이면 목격 신고와 큰 수배가 따른다. <b>AI봇과 싸우는 것만으로는 경찰이 오지 않는다.</b> 싸우다 시민을 다치게 하면 신고가 들어가고, 죽이면 바로 출동한다.')
    # ===== 경찰이 내 레벨에 맞춰 강해진다. 체력은 내 주먹보다 조금 느리게 늘고, 아픈 정도는 전체 체력에 맞춘다 =====
    R('function makePolice(x,y,swat){','const copLv=()=>1+(Math.max(1,player.level)-1)*.06;\nfunction copFit(p){ /* 레벨이 오르면 거리의 경찰도 다시 맞춘다 */\n if(p.boss||p._on||p.prisonGuard||p.tempGuard||p.charmedT>0||isThrall(p))return;const h=Math.round((p.soldier?300:p.swat?320:150)*copLv());if(p.maxhp!==h){p.hp=Math.max(1,p.hp/p.maxhp*h);p.maxhp=h;}}\nconst copHit=p=>!p||p.prisonGuard||p.tempGuard||!police.includes(p)?1:Math.max(1,player.maxhp/100*(p.boss?.3:p.soldier||p.swat?.6:.85));\nfunction makePolice(x,y,swat){')
    R('if(sw&&q.maxhp<320)q.hp=q.maxhp=320;q.swat=sw;','if(!!q.swat!==sw){const f=sw&&!q.swat;q.swat=sw;copFit(q);if(f)q.hp=q.maxhp;}')
    R(" if(src&&src.kind===\"contractor\")dmg*=CONTRACTOR_DMG;"," if(src&&src.kind===\"contractor\")dmg*=CONTRACTOR_DMG;else dmg*=copHit(src);")
    R('   p.mayorOrderT=Math.max(0,(p.mayorOrderT||0)-dt);\n','   copFit(p);\n   p.mayorOrderT=Math.max(0,(p.mayorOrderT||0)-dt);\n')
    # 별 3개부터 앞을 막고 여러 방향에서 둘러싼다
    R('       const d=steer(p,player.x,player.y,Math.min(','       const D0=dist(p,player),fl=wanted>=3&&!p.boss&&D0>120&&D0<620,fa=p._fa===undefined?p._fa=rand(0,6.28):p._fa,\n        d=steer(p,player.x+(fl?clamp(player.vx,-240,240)*.7+Math.cos(fa)*105:0),player.y+(fl?clamp(player.vy,-240,240)*.7+Math.sin(fa)*70:0),Math.min(')
    R('       if(d<52&&p.attackT<=0){p.attackT=p.boss?','       if(D0<52&&p.attackT<=0){p.attackT=p.boss?')
    R('       else if(d>110&&d<(p.boss?400:p.soldierSF?390:340)','       else if(D0>110&&D0<(p.boss?400:p.soldierSF?390:340)')
    # ===== 카지노 =====
    R('BUILDINGS.push({x:6700,y:14500,','BUILDINGS.push({x:11340,y:10100,w:460,h:170,name:"카지노",c:"#1c1a1d",roof:"#111",sign:"#e2bd66"});\nBUILDINGS.push({x:6700,y:14500,')
    R('/^암시장$/.test(n)?"black":/교도소/','/^암시장$/.test(n)?"black":/^카지노$/.test(n)?"casino":/교도소/')
    R('black:[1000,876],','black:[1000,876],casino:[1000,702],');R('black:[300,130]}','black:[300,130],casino:[460,170]}')
    R('서울교도소|대저택$|^암시장$/;','서울교도소|대저택$|^암시장$|^카지노$/;')
    R('대저택$|한강물산|^카센터','대저택$|^카지노$|한강물산|^카센터')
    R('const dur=(16+power)*(1+(outfitStats().charm+petB("charm"))/100);','const dur=Math.min(9,(5+power*.2)*(1+(outfitStats().charm+petB("charm"))/100)); /* 다시 쓰기(10초)보다 짧아서 계속 묶어 둘 수는 없다 */')
    R('const LAND_INFO={','const LAND_INFO={casino:"빈 자리에 앉아 게임을 즐기자. 테이블마다 딜러가 있다",')
    R('Object.assign(LAND_WHO,{auct:','Object.assign(LAND_WHO,{casg:{role:"카지노 보안 요원",sprite:()=>"bguard",hp:220}});Object.assign(LAND_WHO,{auct:')
    R('function landAct(k,d){\n','function landAct(k,d){\n if(d&&isCas(d.name)&&CS_GO[k]){csAct(k);return;}\n')
    R(' if(id==="black")blackPeople(mk,R);',' if(id==="casino")casPeople(mk,R);if(id==="black")blackPeople(mk,R);')
    R('Object.assign(SHOP_R,{"black":','Object.assign(SHOP_R,{"casino":'+open('casroom.json',encoding='utf8').read()+',"black":')
    import json as _j
    R('/* ===== 암시장 경매 =====','const CS_CSS='+_j.dumps(open('cs.css',encoding='utf8').read(),ensure_ascii=False)+';\n'+open('cs.js',encoding='utf8').read()+open('xw.js',encoding='utf8').read()+open('lucq.js',encoding='utf8').read()+open('ov.js',encoding='utf8').read()+'/* ===== 암시장 경매 =====')
    R('story.dr=drLoad(d.dr);','story.dr=drLoad(d.dr);story.cs=csLoad(d.cs);')
    R('function resetStory(){','function resetStory(){story.cs=null;')
    # ===== 말로 고용하기 =====
    R(' if(has(/내밑|우리팀|우리쪽|스카우트|스카웃|넘어와|배신|내부하|같이일|나랑일|이직/))return I.m?say("bossC"):say(I.shop?"hireS":"hire");\n','')
    R(' if(has(/보스|형님|두목|사장|주인|회장|시장님|아빠|아버지|대장/)&&!(I.b===1','' if False else r""" if(I.b>=0&&!I.shop&&!I.m&&has(/누가고용|누구(밑|편|네|한테고용)/))return say("boss",{do:RV_DOT[rvS().d[I.b]]||"쉬는 중",w:phShort(bvWorth(I.b))});
 if(!has(/누가|누구|왜/)&&has(/내밑|우리팀|우리쪽|우리편|내편|스카우트|스카웃|넘어(와|올|오)|배신|내부하|내용병|우리용병|같이일|나랑일|이직|고용(할|하|해|될|되|계약)|고용$|(나|내|저|우리)(한테|에게|쪽으로|쪽에|편으로|한테로)(올래|올거|올수|올생각|올까|오라|오지|오면|오셔|오세|오시|오는|와라|와줘|와요|와$|일하|일해)|(나|내)(한테|랑|하고|와)계약|계약(하자|할래|할게|할까|하고싶)|월급(더|두배|줄게|올려줄)|돈더줄|일할래|일해볼래/))return mnHire(K,I,say);
 if(has(/보스|형님|두목|사장|주인|회장|시장님|아빠|아버지|대장/)&&!(I.b===1""")
    R('function mnRead(K,raw,live,e){\n',"""/* 용병은 말로도 고용한다. 다른 조직과 계약 중이면 그 계약이 끝나야 한다 */
function mnHire(K,I,say){if(I.m)return say("bossC");if(I.shop)return say("hireS");if(!I.c)return say("hire");const free=tmFree(I.c);
 if(I.b>=0&&!free)return say("hireC");setTimeout(()=>{if($("phLog")&&$("phLog")._i&&$("phLog")._i.startsWith("m"+K)){mxTab=0;openMercOne(I.c);}},2600);return say(I.b>=0?"hireD":"hireO");}
function mnRead(K,raw,live,e){\n""")
    R('hireS:["지금 자리에','''hireC:["말씀은 감사합니다. 지금은 {b} 쪽과 계약 중입니다. 계약이 끝나면 그때 불러 주십시오.","저, 저 지금 계약 중이에요. 계약이 끝나면 꼭 불러 주세요!","고마워요. 그런데 아직 계약이 남았어요. 끝나면 다시 이야기해요.","계약서에 도장이 찍혀 있어서요. 계약이 끝나면 먼저 연락 주세요.","나 계약한 데가 있다. 끝나면 갈게.","인기 많은 것도 피곤해. 계약 끝나면 그때 불러.","계약 중이다. 끝나면 불러라."],
hireD:["저는 {b} 쪽과 계약 중이지만, 쉬고 있는 동료가 있습니다. 소개해 드리겠습니다.","저는 계약 중인데 제 친구는 쉬고 있어요! 소개해 드릴까요?","저는 계약이 남았어요. 대신 좋은 동료를 소개할게요.","저는 계약 중입니다. 비어 있는 동료의 조건을 보여 드리죠.","난 안 되고, 노는 놈 하나 있다. 봐라.","나는 임자 있는 몸이야. 동료는 어때?","나는 계약 중이다. 다른 녀석을 봐라."],
hireO:["좋습니다. 조건을 보시지요.","정말요? 저 열심히 할게요! 조건부터 보세요.","좋아요. 조건을 같이 볼까요?","좋습니다. 계약 조건은 이렇습니다.","좋다! 얼마 줄 거냐.","드디어 나를 알아보네. 조건 볼래?","조건부터 봐라."],
hireS:["지금 자리에''')
    R('[J.bn+"한테 전해 줘",J.bn+" 요즘 어때?",','[...(J.c?["나한테 올래?"]:[]),J.bn+"한테 전해 줘",J.bn+" 요즘 어때?",')
    # ===== 모르는 말에도 말답게 대답한다 =====
    R('function mnHuh(K,k){const n=',"""/* 글자가 깨졌거나 같은 말만 되풀이할 때만 못 알아듣는다. 나머지는 물음이면 물음에, 이야기면 이야기에 맞게 받는다 */
const mnRp={};
function mnTalk(K,raw){const t=phNorm(raw),R=mnRp[K]=mnRp[K]&&mnRp[K].t===t?mnRp[K]:{t,n:0};if(++R.n>=3||t.length<2)return mnHuh(K,"unk");mnLike(K,.05,2);const q=/\\?/.test(raw);
 return mnSay(K,/(으면|하면|되면|라면|다면|가면|오면|[가-힣]면)요?$/.test(t)?"tkIf":/언제|몇시|며칠/.test(t)?"tkWhen":/어떻게|어떡해|방법/.test(t)?"tkHow":q||/(까|까요|니|냐|나요|가요|누가|뭐야|은가|던가|을래|할래|줄래|지않아|잖아)$/.test(t)?"tkQ":/(해줘|해주세요|해라|하자|합시다|해봐|해주라|줘|주세요)$/.test(t)?"tkDo":"tk");}
function mnHuh(K,k){const n=""")
    R('if(no)return say("no");return mnHuh(K,"unk");}','if(no)return say("no");return mnTalk(K,raw);}')
    R(' if(has(/붙자|싸우자|싸울래|덤벼|결투|한판|맞짱/))return say("fight");\n if(has(/주식',""" if(has(/(때리|때려|패|치|건드리|공격하|덤비|싸우|쏘|찌르|쓰러뜨리|이기)(면|려면|려고|ㄹ까|어도|려도)|때린다|때릴|때려도|공격한다|공격할|싸우면|이길수|안때|맞을래/))return say(I.m?"hitM":I.shop?"hitS":"hit");
 if(has(/붙자|싸우자|싸울래|덤벼|결투|한판|맞짱/))return say("fight");\n if(has(/주식""")
    R('fight:["싸울 까닭이','''hit:["먼저 손을 대시면 저도 막아야 합니다. 그게 제 일입니다.","때, 때리시게요? 그러면 저도 싸워야 해요…","먼저 때리면 저도 가만있을 수는 없어요. 그러지 말아요.","그러시면 계약대로 대응합니다. 서로 손해예요.","먼저 쳐 봐. 바로 돌려준다.","때리면? 아프지. 그다음엔 네가 아프고.","먼저 치면 나도 친다."],
hitM:["대장님이 저를요? 이유부터 말씀해 주십시오.","저, 저 뭐 잘못했어요?","같은 편끼리 그러지 말아요.","때리시면 병원비도 대장님이 내셔야 해요.","나를? 농담이지?","나 때리면 누가 대장 지켜?","…하지 마라."],
hitS:["그러시면 경찰을 부르겠습니다.","히익! 경찰 부를 거예요!","그러지 마세요. 신고할 거예요.","물건값에 치료비까지 받습니다.","가게에서 난리 치면 가만 안 둔다.","때리면 신고. 아주 간단하지?","경찰 부른다."],
tk:["그렇습니까. 잘 들었습니다.|그런 일이 있으셨군요.|기억해 두겠습니다.","아, 그렇구나!|오… 그런 생각은 못 해 봤어요.|네네, 듣고 있어요!","그랬군요.|듣고 보니 그렇네요.|더 이야기해 줘요.","그렇군요. 참고하겠습니다.|일리가 있네요.|그래서 저한테 이득이 있나요?","그래? 그렇구나.|뭐, 그럴 수도 있지.|오, 그래서?","오, 그래서 어떻게 됐어?|너 말 재밌게 한다.|그건 좀 의외네.","그렇군.|들었다.|그런가."],
tkQ:["제가 답할 수 있는 일은 아닌 것 같습니다.|확실하지 않아서 말씀드리기 어렵습니다.","음… 저는 잘 모르겠어요.|저한테 물어보시는 거예요? 글쎄요…","글쎄요, 저도 궁금하네요.|저는 잘 모르겠어요. 어떻게 생각해요?","정확하지 않은 답은 안 드려요.|글쎄요. 알아보려면 시간이 좀 듭니다.","글쎄, 나도 모르지.|그걸 나한테 물어?","네 생각은 어떤데?|글쎄, 맞혀 봐.","모른다.|글쎄."],
tkIf:["그때 가서 판단하겠습니다.|그런 일이 없기를 바랍니다.","그, 그러면 어떡하죠?|그건 생각도 안 해 봤어요!","그러면 그때 같이 생각해 봐요.|음, 좋은 일이면 좋겠네요.","그건 조건을 봐야 알죠.|가정이라면 값을 매길 수가 없네요.","그러면 그러는 거지.|그때 가 보면 안다.","그러면 재밌어지겠는데?|그럼 나도 생각이 있지.","그때 보면 안다.|그러든지."],
tkWhen:["때가 정해지면 말씀드리겠습니다.","저도 언제인지 못 들었어요…","아직은 모르겠어요. 알게 되면 알려 줄게요.","일정은 확인해 봐야 합니다.","나도 몰라. 그때 되면 알겠지.","글쎄, 기다리는 맛도 있잖아.","모른다. 기다려라."],
tkHow:["차근차근 하시면 됩니다.","저도 배우는 중이라서요…","천천히 하나씩 해 봐요.","공짜로 알려 드리긴 아까운데요. 서두르지 않는 게 첫째예요.","그냥 부딪쳐. 하다 보면 돼.","나처럼 하면 돼. 어렵지?","직접 해 봐라."],
tkDo:["제 권한 밖의 일입니다.|지금은 자리를 비울 수 없습니다.","저 혼자서는 못 정해요…|그건 좀 어려울 것 같아요.","해 주고 싶은데 지금은 어려워요.|미안해요, 지금 일하는 중이라서요.","그건 따로 값을 받아야 해요.|지금은 일정이 꽉 찼어요.","내가 왜?|지금 바쁘다.","부탁하는 얼굴이 별로 안 간절한데?|생각해 볼게. 생각만.","안 한다.|바쁘다."],
fight:["싸울 까닭이''')
    R('fightN:["주먹은 마지막에','hitF:["먼저 손을 대면 그다음은 나도 못 말리네.","먼저 치면 네 구역부터 없어진다.","시장을 치면 온 경찰이 자네를 찾을 걸세.","치료비에 이자까지 받을 거야.","때려 봐. 두 배로 갚아 준다.","때리면 나도 때릴 거야! 진짜로!"],\nfightN:["주먹은 마지막에')
    R(' {const r=phRude(t);if(r)return phInsult(i,r,raw);}',' {const r=phRude(t);if(r)return phInsult(i,r,raw);}\n if(has(/^(내가|만약|혹시)?(먼저|너를?|널|당신을?|내가)*(때리|때려|덤비|패|건드리|쏘|치)(면|도)/))return say("hitF");')
    R('/^(응|어|ㅇㅇ|ㅇㅋ|웅|그래','/^(응|어(?![제디떻때머차린른서느두쩌쩐깨])|ㅇㅇ|ㅇㅋ|웅|그래',2)
    # ===== 건물 앞 안내는 띄우지 않는다. F나 행동 단추만 누르면 들어간다 =====
    R(' const inter=nearestInteract();window._inter=inter;\n',' const inter=nearestInteract();window._inter=inter;const door=!!inter&&!inInterior&&!inStation&&!player.inCar&&(!!inter.si||/들어가기|🏠/.test(inter.label));if(door)inter.quiet=true;\n')
    R('   if(isTouch()){pr.style.display="none";pr._last=null;}','   if(isTouch()||door){pr.style.display="none";pr._last=null;}')
    # ===== 옛 도트 그림 정리 · 시민 얼굴 =====
    import re as _re
    def cut(a,b,new=''):
        nonlocal s
        i=s.index(a);assert s.count(a)==1,a;j=s.index(b,i);assert j-i<900,(j-i,a);s=s[:i]+new+s[j:]
    cut(' px(ctx,3820,1330,80,240,"#8a8f9a"); /* 팔각정 기단 */',' districtLabel(3860,1212,"탑골공원"')
    R('districtLabel(3860,1212,"탑골공원"','districtLabel(3860,1284,"탑골공원"')
    cut(' if(vy<4040&&vy+vh>3060)for(let i=0;i<26;i++){',' districtLabel(2530,3028,"남대문시장"')
    cut(' if(vy<4620&&vy+vh>3000&&vx<7600&&vx+vw>3460)for(let i=0;i<40;i++){',' districtLabel(4460,2972,"명 동"')
    cut(' texFill(5520,1500,280,190,"slate");',' districtLabel(5660,1458,"동대문"')
    R(' texFill(5480,0,2120,4620,"pave");              /* 동쪽 땅 */\n texFill(0,4540,7600,1240,"paveWarm");          /* 남쪽 땅 */\n','')
    R('function drawDistricts(vx,vy,vw,vh){\n','function drawDistricts(vx,vy,vw,vh){\n texFill(5480,0,2120,4620,"pave");texFill(0,4540,7600,1240,"paveWarm"); /* 동쪽·남쪽 땅. 길과 물이 그 위에 그려지게 맨 먼저 깐다 */\n')
    cut(' /* 동대문시장 좌판 */',' /* 남산공원 */')
    R('function knFace(c,el){','''/* 거리에서 보이는 그림 그대로 앞모습만 잘라 대화창 얼굴로 쓴다 */
const _fkFace={};
function fkFace(c,el,n){if(!el)return false;fkOf(c);let k=c.fk&&c._fs===c.sprite?c.fk:null,F=k&&FOLK8[k];if(!F)return false;if(!_fkFace[k]){
  if(!F.ok){if((n||0)<40)setTimeout(()=>{if(el.isConnected)fkFace(c,el,(n||0)+1);},80);el.style.backgroundImage="none";return true;}
  try{const y=(F.one?0:F.rows?Math.max(0,F.rows.indexOf("front")):FOLK_ROW.front||0)*F.h,q=document.createElement("canvas");q.width=F.w;q.height=F.h;const g=q.getContext("2d",{willReadFrequently:true});g.drawImage(F.im,0,y,F.w,F.h,0,0,F.w,F.h);const d=g.getImageData(0,0,F.w,F.h).data;let x0=F.w,x1=0,y0=F.h,y1=0;for(let Y=0;Y<F.h;Y++)for(let X=0;X<F.w;X++)if(d[(Y*F.w+X)*4+3]>40){if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y;}
   if(x1<=x0)return false;const o=document.createElement("canvas");o.width=x1-x0+1;o.height=y1-y0+1;o.getContext("2d").drawImage(q,-x0,-y0);_fkFace[k]=o.toDataURL();}catch(_){return false;}}
 el.style.cssText+=";background-image:url("+_fkFace[k]+");background-size:auto 94%;background-position:50% 60%;background-repeat:no-repeat";return true;}
function knFace(c,el){if(fkFace(c,el))return;''')
    R("""<div class="dlgPortrait" style="background-image:url('+npcArt(c.sprite||"cit0")+');background-size:1300% 100%;background-position:66.666% 0"></div>'+""","""<div class="dlgPortrait" id="knF" style="background-image:url('+npcArt(c.sprite||"cit0")+');background-size:1300% 100%;background-position:66.666% 0"></div>'+""")
    R('$("uiClose").onclick=closePanel;if($("talkQ"))','knFace(c,$("knF"));$("uiClose").onclick=closePanel;if($("talkQ"))')
    # ===== 로또 지난 회차 =====
    from lt import lotto;lotto(R)
    R('.panelX:active{transform','.ltHs{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px}.ltHs>.dBtn{flex:0 0 auto;width:auto;margin:0;padding:6px 10px;text-align:center}.ltHs small{display:block;opacity:.8}\n.panelX:active{transform')
    # ===== 루시퍼 Q =====
    R(' if(flameK&&type!=="blackdragon")layFire(flameK,pt.x,pt.y,radius);',' if(type==="blackflame")lqAdd(pt.x,pt.y,radius);else if(flameK&&type!=="blackdragon")layFire(flameK,pt.x,pt.y,radius);')
    i=s.index('   for(let i=0;i<26;i++){const a=rand(0,Math.PI*2),rr=rand(0,radius*0.92);');j=s.index('   zones.push({x:pt.x,y:pt.y,r:radius*0.72',i)
    s=s[:i]+s[j:]
    R('dps:5+2.4*power,power:power,col:"#3b2a5e"});','dps:5+2.4*power,power:power,col:"#3b2a5e",lq:1});')
    R(' zones.forEach(z=>{ctx.globalAlpha=0.20',' zones.forEach(z=>{if(z.lq)return;ctx.globalAlpha=0.20')
    R(' const wet=weather==="rain"&&!inInterior&&!inStation;\n if(!inInterior&&!inStation)groundFire',' const wet=weather==="rain"&&!inInterior&&!inStation;lqTick(dt);\n if(!inInterior&&!inStation)groundFire')
    R('if(inStation)drawStation();else if(inInterior)drawInterior();else{drawGround(shx,shy);drawGroundFire();}','if(inStation)drawStation();else if(inInterior)drawInterior();else{drawGround(shx,shy);drawGroundFire();}lqGround();')
    R(' courtDrawables(drawables);\n',' courtDrawables(drawables);lqFlames(drawables);\n')
    R(' groundFire=[];\n',' groundFire=[];lqL=[];\n')
    # ===== 길 건너기 =====
    R(' if(e.x>=CORE_W||e.y>=CORE_H||tx>=CORE_W||ty>=CORE_H)return;',""" const no=()=>{e.path=null;if(e.act&&e.act.phase==="go")e.act={type:"phone",phase:"do",t:rand(6,10)};e.tx=e.x;e.ty=e.y;};
 if(onRoad(e.x,e.y,-4)){for(let r=40;r<420;r+=40)for(let k=0;k<8;k++){const x=e.x+Math.cos(k*.785)*r,y=e.y+Math.sin(k*.785)*r;if(!onRoad(x,y,10)&&!rectInBuilding(x-10,y-10,20,20)){e.tx=x;e.ty=y;return;}}return;} /* 찻길 위에 있으면 먼저 가까운 인도로 나온다 */
 e._jay=!!e.zone&&!e.npcId&&Math.random()<.04;if(e._jay&&Math.hypot(tx-e.x,ty-e.y)<700)return;
 {const L=xwRoute(e,tx,ty);if(L){e.path=L;return;}}
 if(e.x>=CORE_W||e.y>=CORE_H||tx>=CORE_W||ty>=CORE_H){no();return;}""")
    R(' const route=pedRoute(a,b);\n',' if(segCrossesRoad(e.x,e.y,PED_NODES[a].x,PED_NODES[a].y)||segCrossesRoad(PED_NODES[b].x,PED_NODES[b].y,tx,ty)){no();return;}\n const route=pedRoute(a,b);\n')
    R('   if(!onRoad(x,y,12))break;}\n setPedTarget(c,x,y);','   if(!onRoad(x,y,12)&&(i>11||Math.random()<.2||!segCrossesRoad(c.x,c.y,x,y)))break;}\n setPedTarget(c,x,y);')
    R('function citizenTarget(c){\n','function citizenTarget(c){if(!c.npcId&&!c.fix&&c.zone&&!onRoad(c.x,c.y,-4)&&Math.random()<.09&&xwOver(c))return;\n')
    R(' const need=Math.min(dist/(speed*1.45)+0.6,4);',' const need=Math.min(dist/Math.max(speed*1.45,84)+0.5,4.4);')
    R('const d=steer(e,wp.x,wp.y,speed*(wp.cw?1.45:1),dt);','const d=steer(e,wp.x,wp.y,wp.cw?Math.max(speed*1.45,84):speed,dt);')
    R('   const cSlow=c.slowT>0?0.45:1;\n','   walkSafe(c,dt);const cSlow=c.slowT>0?0.45:1;\n')
    R(' drawParkingBays(vx,vy,vw,vh);\n if(inView(2115',' drawParkingBays(vx,vy,vw,vh);xwDraw();\n if(inView(2115')
    R('drawGround(shx,shy);drawGroundFire();','drawGround(shx,shy);drawGroundFire();')
    R('{ci.panic=5;damageEntity(ci,34,c.angle,"citizen",false);\n       onAccident(ci.x,ci.y,"hit");}','{ci.panic=5;const d=carHurt(c,ci);if(d){damageEntity(ci,d,c.angle,"citizen",false);onAccident(ci.x,ci.y,"hit");}}')
    R('carPush(c,e,8))damageEntity(e,30,c.angle,e.kind,false);','carPush(c,e,8)){const d=carHurt(c,e);if(d)damageEntity(e,d,c.angle,e.kind,false);}')
    R('if(!ci.dead&&dist(c,ci)<runR){damageEntity(ci,tank?70:44,c.angle,"citizen");','if(!ci.dead&&dist(c,ci)<runR){const d=carHurt(c,ci);if(!d)return;damageEntity(ci,d,c.angle,"citizen");')
    R('if(!p.dead&&dist(c,p)<runR){damageEntity(p,tank?70:44,c.angle,"police");','if(!p.dead&&dist(c,p)<runR){const d=carHurt(c,p);if(!d)return;damageEntity(p,d,c.angle,"police");')
    # ===== 용병 길 찾기 =====
    R('function crewStep(e,tx,ty,q,ps,mv,dt){',open('cw.js',encoding='utf8').read()+'function crewStep(e,tx,ty,q,ps,mv,dt){')
    R('}else crewStep(e,tx,ty,q,ps,mv,dt);}','}else{const w2=crewWay(e,tx,ty,dt);if(w2)crewGo(e,w2,q>620||player.inCar||ride?460:Math.max(PLAYER_RUN,ps*1.15),dt);else crewStep(e,tx,ty,q,ps,mv,dt);}}')
    R('if(e._stk>.5){e._stk=0;e._sdT=.7;e._sk=-(e._sk||1);}if(e._sdT>0){e._sdT-=dt;const n=Math.atan2(ty-e.y','if(e._stk>.5){e._stk=0;e._sdT=.4;e._wyT=0;e._wyP=null;e._sk=-(e._sk||1);}if(e._sdT>0){e._sdT-=dt;const n=Math.atan2(ty-e.y')
    R('  else if(fd>50)steer(e,f.x,f.y,t.speed,dt);else{e.vx*=.7;e.vy*=.7;}\n  if(fd<330||gun','  else if(fd>50){const w=isCrew(e)&&fd>90?crewWay(e,f.x,f.y,dt,1):null;if(w)crewGo(e,w,t.speed,dt);else steer(e,f.x,f.y,t.speed,dt);}else{e.vx*=.7;e.vy*=.7;}\n  if(fd<330||gun')
    R(' if(!L.length||inInterior||inStation)return;\n /* 나아가는 쪽이',' cwMark();if(!L.length||inInterior||inStation)return;\n /* 나아가는 쪽이')
    # ===== 용병이 차에 함께 탄다 · 내리기도 F =====
    R('function crewFolTick(){\n',open('rd.js',encoding='utf8').read()+'function crewFolTick(){\n')
    R(' crewWatch();crewForm(dt);crewDuty(dt);',' crewRideTick(dt);crewWatch();crewForm(dt);crewDuty(dt);')
    R('function crewPick(z){const out=tfMen("my").map(e=>e._mm)','function crewPick(z){const out=tfMen("my").concat(crIn).map(e=>e._mm)')
    R(';if(o!==e._foe)e._foe=o;',';if(crGo(e))e._foe=null;else if(o!==e._foe)e._foe=o;')
    R('let tx=player.x+fs[0],ty=player.y+fs[1];const q=','let tx=player.x+fs[0],ty=player.y+fs[1];const cr=crGo(e);if(cr){const p=crDoor(e);tx=p.x;ty=p.y;}const q=')
    R('   if(d<130&&q>40){const ux','   if(!cr&&d<130&&q>40){const ux')
    R('ride?460:Math.max(PLAYER_RUN,ps*1.15),dt);else crewStep','ride?460:Math.max(PLAYER_RUN,ps*1.15),dt);else if(cr)crewGo(e,{x:tx,y:ty},Math.min(PLAYER_RUN*1.15,q*6),dt);else crewStep')
    R('function resetStory(){','function resetStory(){crIn=[];crCar=null;')
    R(' if(player.inCar&&player.inCar.kind==="tank"&&(k===" "||k==="f"||',' if(player.inCar&&player.inCar.kind==="tank"&&(k===" "||')
    R(' if((k==="f"||k==="e"&&player.inCar)&&window._inter)',' if((k==="f"||k==="e")&&player.inCar)exitCar();\n else if(k==="f"&&ride&&ride.car&&ride.t>1)finishRide(true);\n else if(k==="f"&&window._inter)')
    R(':player.inCar?label:label.replace',':label.replace')
    R('<b>클릭/Space/F 포격</b> · E 내리기','<b>클릭/Space 포격</b> · F 내리기')
    R('<b>클릭/Space/F 포격</b> · WASD 운전 · E 내리기','<b>클릭/Space 포격</b> · WASD 운전 · F 내리기')
    R('놓으면 멈춤 · E 내리기','놓으면 멈춤 · F 내리기')
    R('<b>클릭/Space/F 포격</b> · <b>내리기</b> E','<b>클릭/Space 포격</b> · <b>내리기</b> F')
    R('· 놓으면 멈춤 · <b>내리기</b> E','· 놓으면 멈춤 · <b>내리기</b> F')
    R('"차에서 내리기 버튼으로":"E로"','"차에서 내리기 버튼으로":"F로"')
    R('💥 클릭/Space/F 발사!','💥 클릭/Space 발사!')
    R('"클릭/Space/F")+"으로','"클릭/Space")+"로')
    R('<b>클릭·Space·F</b>로 발사','<b>클릭·Space</b>로 발사')
    # ===== 노란 표시 고리 =====
    R("""if(!player.pose&&!player.inCar&&!cars.some(c=>c.x===tx&&c.y===ty))for(let i=0;i<16;i++){const a=i/16*Math.PI*2+timeNow*2.2; /* 차 위에는 고리를 그리지 않는다 */
     px(ctx,tx+Math.cos(a)*ringR-2,ty+4+Math.sin(a)*ringR*0.36-2,4,4,i%2?"#ffd60a":"#ffffff");}""","")
    R('   const ringR=24+Math.sin(timeNow*5)*3;\n','')
    R(""" if(clickGo&&!clickHeld)drawables.push({y:-1e9,f:()=>{ /* 오른쪽 클릭한 자리 표시 */
   const g=clickGo;if(!g)return;const k=(timeNow-g.mark)%0.9/0.9,rr=9+k*13;
   ctx.save();ctx.globalAlpha=1-k*0.8;
   for(let i=0;i<12;i++){const a=i/12*Math.PI*2;px(ctx,g.x+Math.cos(a)*rr-1.5,g.y+Math.sin(a)*rr*0.5-1.5,3.5,3.5,"#7dffb0");}
   ctx.globalAlpha=1;px(ctx,g.x-2,g.y-2,4,4,"#eafff2");ctx.restore();}});
""",""" if(clickGo&&!clickHeld)drawables.push({y:-1e9,f:()=>{const g=clickGo;if(g)markRing(g.x,g.y,17+Math.max(0,.25-(timeNow-g.mark))*40,.95);}}); /* 오른쪽 클릭한 자리 표시 */
 {const q=window._inter;if(q&&!q.quiet&&q.x!==undefined&&!arresting&&!player.pose&&!player.inCar&&!cars.some(c=>c.x===q.x&&c.y===q.y))drawables.push({y:-1e9,f:()=>markRing(q.x,q.y+4,46+Math.sin(timeNow*3)*1.5,.88)});} /* 상호작용 대상 발밑 고리. 차에는 그리지 않는다 */
""")
    R('/* ===== 용병이 차에 함께 탄다 =====','const MARK=new Image();MARK.src="assets/mark-v1.webp";\nfunction markRing(x,y,r,a){if(!MARK.naturalWidth)return;const k=r/165,sm=ctx.imageSmoothingEnabled;ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.globalAlpha=a;ctx.drawImage(MARK,x-210*k,y-120*k,420*k,240*k);ctx.restore();ctx.imageSmoothingEnabled=sm;}\n/* ===== 용병이 차에 함께 탄다 =====')
    # ===== 3D 레이싱 =====
    R('/* ===================== 로또 =====================',open('r3int.js',encoding='utf8').read()+'\n/* ===================== 로또 =====================')
    R('best:n(o.best)};}),','best:n(o.best),b3:n(o.b3)};}),')
    R('n(d.gift)|0)};race=null;','n(d.gift)|0)};try{race3Off();}catch(e){}race=null;')
    R(' if(raceBlock()||player.money<fee||isRudolph(src))return;\n',' if(raceBlock()||player.money<fee||isRudolph(src))return;if(r3Ok()){race3Go(src,fee);return;}\n')
    R('function raceExit(){if(!race)return;race=null;','function raceExit(){if(!race)return;race3Off();race=null;')
    R(' const R=race;if(!R)return;timeNow+=dt;shake=',' const R=race;if(!R)return;timeNow+=dt;if(R.d3)return;shake=')
    R(' const R=race;if(!R||!_raceImg)return;\n',' const R=race;if(R&&R.d3){race3Tick();return;}if(!R||!_raceImg)return;\n')
    R("+m.laps+'바퀴</span><span>1등","+r3Laps(i)+'바퀴</span><span>1등")
    R("상대 9대와 <b>'+RACE_LAPS+'바퀴</b>를 돈다. 맨 뒤에서 출발한다.<br>굽은 길에서는 방향을 미리 꺾어라. 벽이나 풀밭에 닿으면 느려진다.'+(isTouch()?","상대 9대와 <b>'+r3Laps(raceMap)+'바퀴</b>를 돈다. 맨 뒤에서 출발한다.<br>'+(r3Ok()?'굽은 길에서 <b>드리프트</b>로 게이지를 모아 <b>부스터</b>를 쓴다. 1등이 들어온 뒤 20초 안에 들어와야 한다.'+(isTouch()?'<br>악셀은 저절로 밟는다. 화면 단추로 방향, 드리프트, 부스터를 쓴다.':'<br><b>↑</b> 악셀 · <b>← →</b> 방향 · <b>↓</b> 브레이크 · <b>Shift</b> 드리프트 · <b>Ctrl·Space</b> 부스터'):'굽은 길에서는 방향을 미리 꺾어라. 벽이나 풀밭에 닿으면 느려진다.')+(isTouch()&&!r3Ok()?")
    R('(rec.best?" · 최고 "+raceTime(rec.best):"")','((r3Ok()?rec.b3:rec.best)?" · 최고 "+raceTime(r3Ok()?rec.b3:rec.best):"")')
    R(' if(race)return;const M=RACE_MAPS[raceMap],rec=',' if(race)return;if(r3Ok())r3Load().catch(()=>{});const M=RACE_MAPS[raceMap],rec=')
    R('#raceHud{display:none}#wrap.racing #raceHud{display:block}','#raceHud{display:none}#wrap.racing #raceHud{display:block}#wrap.r3on #raceHud{display:none}#wrap.r3on #game{visibility:hidden}')
    # ===== 가방 =====
    R('const ITEM_EMO={',"const ITEM_EMO={"+"".join('"%s":"%s",'%q for q in (("소설책","📖"),("만화책","📚"),("향수","🧴"),("선크림","🧴"),("립밤","💄"),("티셔츠","👕"),("운동화","👟"),("우산","☂️")) if '"%s":"'%q[0] not in s[s.index('const ITEM_EMO={'):s.index('const SNACK_PIC')]))
    i=s.index(""" openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🎒 가방</h2>""");e=' beep(660,.1,"triangle",.05);\n}\n';j=s.index(e,i)
    s=s[:i]+' bagShow(top);beep(660,.1,"triangle",.05);\n}\n'+open('bag.js',encoding='utf8').read()+s[j+len(e):]
    R('card.querySelector("[data-use]")?card.scrollTop:0','$("bagG")?card.scrollTop:0')
    R('/* 심야 서울 서킷 */\n',open('bag.css',encoding='utf8').read()+'/* 심야 서울 서킷 */\n')
    R('/안내|경찰|직원|소방|신부|딜러/.test(nm)','/안내|경찰|직원|소방|신부|딜러|환전원|바텐더/.test(nm)')
    # ===== 신호등·도로 표시·공사장 =====
    for x,y in(('laneNS(5943,1,','laneNS(5867,1,'),('laneNS(5867,-1,5690','laneNS(5943,-1,5690'),('laneNS(6843,1,','laneNS(6767,1,'),('laneNS(6767,-1,5690','laneNS(6843,-1,5690')):R(x,y)
    for c in(8000,9050,23600,27400):
        p={8000:(8036,8102,7964,7898),9050:(9086,9152,9014,8948),23600:(23636,23702,23564,23498),27400:(27436,27502,27364,27298)}[c]
        for q,z in zip(p,(p[2],p[3],p[0],p[1])):R('laneNS(%d,'%q,'laneNS(@%d,'%z)
        s=s.replace('laneNS(@','laneNS(')
    for q in('34','98'):
        R('laneNS(vx+%s,1,'%q,'laneNS(vx@%s,1,'%q,2);R('laneNS(vx-%s,-1,'%q,'laneNS(vx+%s,-1,'%q,2);s=s.replace('laneNS(vx@%s'%q,'laneNS(vx-%s'%q)
    R('/* 확장 지역 차선: 대로·고속도로 모두 4차선(방향마다 2차선).','const LANE_CORE=LANES.length;\n/* 확장 지역 차선: 대로·고속도로 모두 4차선(방향마다 2차선).')
    R("""for(let i=0;i<5;i++)ctx.fillRect(cx+i*50,cy,32,58);
   ctx.fillRect(cx-4,cy-14,248,7);ctx.fillRect(cx-4,cy+65,248,7);});""","for(let i=0;i<5;i++)zb(cx+i*50,cy,32,58);});")
    R("x+=50)ctx.fillRect(x,cy,32,58);});","x+=50)zb(x,cy,32,58);});")
    R("{ctx.fillRect(876,276+i*22,84,13);ctx.fillRect(1640,276+i*22,84,13);}","{zb(876,276+i*22,84,13);zb(1640,276+i*22,84,13);}")
    R("""   ctx.fillRect(cx-122+i*52,cy-164,32,30);ctx.fillRect(cx-122+i*52,cy+134,32,30);
   ctx.fillRect(cx-170,cy-118+i*52,30,32);ctx.fillRect(cx+140,cy-118+i*52,30,32);}
  ctx.fillRect(cx+10,cy-174,118,6);ctx.fillRect(cx-128,cy+168,118,6);   /* 남행·북행 정지선 */
  ctx.fillRect(cx-182,cy+10,6,118);ctx.fillRect(cx+176,cy-128,6,118);}; /* 동행·서행 정지선 */""","""   zb(cx-122+i*52,cy-168,32,40);zb(cx-122+i*52,cy+128,32,40);
   zb(cx-172,cy-118+i*52,40,32);zb(cx+132,cy-118+i*52,40,32);}};""")
    R("i<5;i++)ctx.fillRect(cx+i*34,1706,22,248);});","i<5;i++)zb(cx+i*34,1706,22,248);});")
    R("for(let i=0;i<4;i++)ctx.fillRect(1935+i*30,1706,20,248);","for(let i=0;i<4;i++)zb(1935+i*30,1706,20,248);")
    R("ctx.fillRect(rx+14+i*42,cy-29,26,58);}));","zb(rx+14+i*42,cy-29,26,58);}));")
    R("ctx.fillRect(cx-29,ry+14+i*42,58,26);}));","zb(cx-29,ry+14+i*42,58,26);}));")
    R("{ctx.fillRect(rx+14+i*42,ry-64,26,58);ctx.fillRect(rx+14+i*42,ry+rh+6,26,58);}}));","{zb(rx+14+i*42,ry-64,26,58);zb(rx+14+i*42,ry+rh+6,26,58);}}));")
    R("ctx.fillRect(rx+14+i*42,4562,26,196);});","zb(rx+14+i*42,4562,26,196);});")
    R('if(q.ax==="v")ctx.fillRect(q.x-q.w/2+o+i*52,q.y-28,32,56);else ctx.fillRect(','if(q.ax==="v")zb(q.x-q.w/2+o+i*52,q.y-28,32,56);else zb(')
    R('drawParkingBays(vx,vy,vw,vh);xwDraw();','drawParkingBays(vx,vy,vw,vh);xwDraw();roadMarks();')
    R('/* 보행 신호등: 꺼진 쪽 불은 어둡게 덮는다 */','@SIGJS@/* 보행 신호등: 꺼진 쪽 불은 어둡게 덮는다 */')
    j=open('sig.js',encoding='utf8').read();k=j.index('/* 공사 중인 건물 */');R('@SIGJS@',j[:k])
    R('const FAC_SOLIDS=FACILITIES.filter(',j[k:]+'const FAC_SOLIDS=FACILITIES.filter(')
    R('const facS=f=>{if(f.type==="traffic"','const facS=f=>{if(f.type==="site"){siteDraw(f);return;}if(f.type==="traffic"')
    R("""   const st=trafficState(f.axis||"ns");
   pxShadow(ctx,x+8,y+16,13);
""","""   const st=trafficState(f.axis||"ns");
   pxShadow(ctx,x+8,y+7,11);if(sigMast(x+8,y+9,f.arm,st,pedPhase((f.axis||"ns")==="ns"?"v":"h")))return;
""")
    R(' pxShadow(ctx,x,y+3,11);\n if(OB.light',' pxShadow(ctx,x,y+3,11);if(sigPost(x,y+5,ph))return;\n if(OB.light')
    R("""  ctx.strokeStyle="rgba(180,190,200,.85)";ctx.lineWidth=3;
  const K=wallBox(b),m=""","""  const K=wallBox(b);if(!scafDraw(K.x0-4,K.x1+4,Math.max(K.y0-26,K.y1-560),K.y1+8)){ctx.strokeStyle="rgba(180,190,200,.85)";ctx.lineWidth=3;const m=""")
    R("ctx.moveTo(K.x0,y);ctx.lineTo(K.x1,y);ctx.stroke();}\n  px(ctx,b.x+b.w/2-86","ctx.moveTo(K.x0,y);ctx.lineTo(K.x1,y);ctx.stroke();}}\n  px(ctx,b.x+b.w/2-86")
    # ===== 카지노 칩 =====
    i=s.index('/* ---------- 화면 ---------- */\nconst csUp');j=s.index('/* ---------- 바·환전소 ---------- */',i);t=s[i:j].replace('player.money','csV().ch')
    for x,y in(('<span>보유 <b id="csM">','<span>내 칩 <b id="csM">'),('"돈이 모자란다"','"칩이 모자란다. 환전소에서 바꾸자"')):assert t.count(x)==1,x;t=t.replace(x,y)
    s=s[:i]+t+s[j:]
    R('(story.cs={n:0,bet:0,','(story.cs={ch:0,n:0,bet:0,');R(' return{n:n(d.n)|0,bet:n(d.bet),win:',' return{ch:Math.floor(n(d.ch)),n:n(d.n)|0,bet:n(d.bet),win:')
    R('function csCage(){const v=csV(),d=v.win-v.bet;',"""let cgA=1e6;
function csCage(){const v=csV(),d=v.win-v.bet,A=[1e5,1e6,1e7,1e8,1e9],mx=Math.floor(player.money/1e4)*1e4,go=(n,t)=>{csSnd.chip();sCoin();updateHUD();saveGame(false);csCage();toast(t,2200);};""")
    R("""<div class="sk">칩은 테이블에 앉으면 저절로 바뀌고, 일어나면 돈으로 돌아온다.</div><div class="csLg">""","""<div class="sk">“칩으로 바꾸시면 모든 테이블에서 쓰실 수 있습니다. 남은 칩은 언제든 돈으로 바꿔 드립니다.”</div><div class="cgR"><div>돈<b>'+wonKo(player.money)+'</b></div><i>⇄</i><div>칩<b>'+(v.ch?csPile(v.ch):"")+wonKo(v.ch)+'</b></div></div><div class="cgA">'+A.map(n=>'<button data-cg="'+n+'" class="'+(n===cgA?"on":"")+'">'+csW(n)+'</button>').join("")+'</div><div class="cgB"><button class="dBtn gold" id="cgBuy"'+(player.money<cgA?" disabled":"")+'>'+csW(cgA)+' 칩으로 바꾸기</button><button class="dBtn" id="cgSell"'+(v.ch>0?"":" disabled")+'>'+(v.ch>0&&v.ch<cgA?"남은 칩":csW(cgA))+' 돈으로 바꾸기</button><button class="dBtn" id="cgAllB"'+(mx?"":" disabled")+'>전부 칩으로</button><button class="dBtn" id="cgAllS"'+(v.ch>0?"":" disabled")+'>전부 돈으로</button></div><div class="csLg">""")
    k=s.index('let cgA=1e6;');e=".join(\"\")+'</div>');$(\"uiClose\").onclick=closePanel;}";q=s.index(e,k)
    s=s[:q+len(e)-1]+"""$("uiCard").querySelectorAll("[data-cg]").forEach(b=>b.onclick=()=>{cgA=+b.dataset.cg;csSnd.chip();csCage();});
 const buy=n=>{if(n<=0||player.money<n)return;player.money-=n;csV().ch+=n;go(n,"칩 <b>"+wonKo(n)+"</b>어치를 받았다");},sell=n=>{n=Math.min(n,csV().ch);if(n<=0)return;csV().ch-=n;player.money+=n;go(n,"칩을 <b>"+wonKo(n)+"</b>으로 바꿨다");};
 $("cgBuy").onclick=()=>buy(cgA);$("cgSell").onclick=()=>sell(cgA);let all=0;$("cgAllB").onclick=()=>{if(!all++){$("cgAllB").textContent="정말 전부 바꿀까?";return;}buy(mx);};$("cgAllS").onclick=()=>sell(csV().ch);}"""+s[q+len(e):]
    R('const p=f();if(p&&p.catch)p.catch(e=>{console.error("카지노",e);});}',"""if(!/^(bar|cage)$/.test(k)&&csV().ch<1e4&&!(k==="crap"&&csV().cr)){csNoChip();return;}const p=f();if(p&&p.catch)p.catch(e=>{console.error("카지노",e);});}
function csNoChip(){openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🎰 칩이 없다</h2><div class="sk">“손님, 먼저 환전소에서 칩으로 바꿔 오셔야 합니다.”<br>환전소는 입구 왼쪽에 있다.</div><button class="dBtn" id="ncOk">알겠다</button>');$("uiClose").onclick=$("ncOk").onclick=closePanel;}""")
    R('/* 가방 */\n','.cgR{display:flex;align-items:center;gap:10px;margin:10px 0}.cgR>div{flex:1;min-width:0;padding:10px;background:rgba(0,0,0,.38);border:1.5px solid #c9a35a;color:var(--sub);font-size:13px}.cgR b{display:flex;gap:8px;align-items:center;font-weight:normal;font-size:18px;color:var(--g1);margin-top:3px;min-height:34px}.cgR .csPile em{display:none}.cgR i{font-style:normal;font-size:22px;color:var(--g1)}\n.cgA{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}.cgA button{min-height:44px;background:#1c1714;color:#fff;border:1px solid #6e5433;font-size:15px}.cgA button.on{background:linear-gradient(#f0d9a4,#c99d56);color:#1a120a}.cgB{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0 14px}#uiCard .cgB .dBtn{margin:0;text-align:center}\n/* 가방 */\n')
    R(' if(a||t==="use"||t==="etc")for(const n of',' if((a||t==="key")&&story.cs&&story.cs.ch>0)o.push(["c",\'<i class="itEmo">🪙</i>\',0,"카지노 칩","중요",wonKo(story.cs.ch)+"어치. 카지노 환전소에서 돈으로 바꾼다"]);\n if(a||t==="use"||t==="etc")for(const n of')
    # ===== 전화 =====
    i=s.index('const SLY_CALL=[');j=s.index('function slyTrace(m)',i);s=s[:i]+open('call.js',encoding='utf8').read()+s[j:]
    # ===== 가로 화면 =====
    R('/* 가방 */\n',"""/* 눕힌 휴대폰: 판은 화면을 꽉 채우고 카지노는 왼쪽 테이블, 오른쪽 단추 */
@media(pointer:coarse) and (orientation:landscape) and (max-height:520px){#uiPanel{padding:5px max(8px,env(safe-area-inset-right,0px)) max(5px,env(safe-area-inset-bottom,0px)) max(8px,env(safe-area-inset-left,0px))}#uiPanel:not(.trialField) #uiCard{max-height:calc(100dvh - 10px);padding:12px 14px 10px;overscroll-behavior:contain}
 #uiCard:has(#cs){width:100%;max-width:1000px;overflow:hidden}#uiCard:has(#cs) h2{font-size:18px;margin:0 60px 2px 0}#uiCard #cs{display:grid;grid-template-columns:minmax(0,1fr) 236px;grid-template-rows:auto auto minmax(0,1fr);column-gap:10px;height:calc(100dvh - 62px)}#uiCard #cs .csTop{grid-column:1/3;margin:0 60px 4px 0}#uiCard #cs #csT{grid-column:1;grid-row:2/4;overflow:auto;padding:8px;border-width:4px;align-self:start;max-height:100%;-webkit-overflow-scrolling:touch}#uiCard #cs #csSay{grid-column:2;grid-row:2;font-size:14px;line-height:19px;margin-top:22px}#uiCard #cs #csCtl{grid-column:2;grid-row:3;overflow:auto}#uiCard #cs .csCh{gap:0;margin-bottom:5px}#uiCard #cs .csCh button{min-width:44px;min-height:44px}#uiCard #cs .csB{gap:5px}#uiCard #cs .csB .dBtn{min-height:44px;padding:5px 4px;font-size:13px}
 #uiCard #cs .csPk{zoom:.74;height:calc((100dvh - 98px)/.74)}#uiCard #cs .csPk .s0{bottom:0}#uiCard #cs .csRou #rlW{width:112px;height:112px}#uiCard #cs .csRou .csHis{max-width:112px;overflow:hidden}#uiCard #cs .csWh{width:184px;height:184px}}
@media(pointer:coarse) and (orientation:landscape) and (max-height:520px) and (max-width:760px){#uiCard #cs{grid-template-columns:minmax(0,1fr) 196px}#uiCard #cs .csCh{display:grid;grid-template-columns:repeat(4,1fr)}#uiCard #cs .csCh button{min-width:0;padding:2px}}
@media(hover:hover) and (pointer:fine){#topBtns #btnLand{display:none!important}}#btnLand .ui{rotate:90deg}
/* 가방 */
""")
    R('  <button id="btnInstall">','  <button id="btnLand"><i class="ui" style="--i:17"></i><span>화면 방향</span></button>\n  <button id="btnInstall">')
    R('$("btnFull").onclick=()=>{const el=document.getElementById("wrap");\n if(document.fullscreenElement)document.exitFullscreen()',open('dir.js',encoding='utf8').read()+'$("btnFull").onclick=()=>{const H=dirHost(),D=H?H.document:document,el=H?D.documentElement:document.getElementById("wrap");\n if(D.fullscreenElement)D.exitFullscreen()')
    R('<title>캐슬 Castle</title>\n','<title>캐슬 Castle</title>\n'+open('host.js',encoding='utf8').read())
    R('  <button id="btnMoveTitle"','  <div id="dirTitle" role="group" aria-label="화면 방향"><span>📱 화면</span><button type="button" data-d="auto">자동</button><button type="button" data-d="port">세로</button><button type="button" data-d="land">가로</button></div>\n  <button id="btnMoveTitle"')
    R('/* 가방 */\n','#dirTitle{display:flex;justify-content:center;align-items:center;gap:6px;margin:12px auto 0;font-size:15px}#dirTitle button{min-width:62px;min-height:44px;background:#2a2119;color:#fff;border:2px solid #6e5433;font:inherit}#dirTitle button.on{background:linear-gradient(#f0d9a4,#c99d56);color:#1a120a;border-color:#f0d9a4}@media(hover:hover) and (pointer:fine){#dirTitle{display:none}}\n/* 가방 */\n')
    R('$("continueBtn").click();toast("✨ <b>새 버전으로 바뀌었다</b> — 하던 자리에서 이어진다<br>바뀐 점: "+escHtml(NOTICE.title),5200);','$("continueBtn").click();let q=0;try{q=sessionStorage.getItem("castle-turn");sessionStorage.removeItem("castle-turn");}catch(e){}if(q)toast("📱 <b>화면 방향을 바꿨다</b> · 하던 자리에서 이어진다",2800);else toast("✨ <b>새 버전으로 바뀌었다</b> — 하던 자리에서 이어진다<br>바뀐 점: "+escHtml(NOTICE.title),5200);')
    # 저장 여러 겹
    R('function deleteSave(){try{',open('idb.js',encoding='utf8').read()+'function deleteSave(){try{const o=localStorage.getItem(SAVE_KEY);if(o)svPut("x",o).catch(()=>{});localStorage.setItem(SAVE_KEY+"-gone","1");}catch(e){}try{')
    R('   localStorage.setItem(SAVE_KEY,JSON.stringify(data));\n   if(!localStorage.getItem(SAVE_BACKUP_KEY))','   const nowRaw=JSON.stringify(data);localStorage.setItem(SAVE_KEY,nowRaw);svKeep(nowRaw,!prev||prev.player.level!==data.player.level);if(localStorage.getItem(SAVE_KEY+"-gone"))localStorage.removeItem(SAVE_KEY+"-gone");\n   if(!localStorage.getItem(SAVE_BACKUP_KEY))')
    # 용량이 차도 백업부터 지우지 않는다: 창고에 먼저 남긴다
    R('   try{localStorage.removeItem(SAVE_BACKUP_KEY);localStorage.setItem(SAVE_KEY,JSON.stringify(data));\n     if(show)','   svKeep(JSON.stringify(data),true);\n   try{localStorage.removeItem(SAVE_BACKUP_KEY);localStorage.setItem(SAVE_KEY,JSON.stringify(data));\n     if(show)')
    R('try{localStorage.removeItem(SAVE_BACKUP_KEY);localStorage.setItem(SAVE_KEY,raw);if(localStorage.getItem(SAVE_KEY)!==raw)throw 0;}','try{const o=localStorage.getItem(SAVE_KEY);if(o)await svPut("x",o).catch(()=>{});localStorage.setItem(SAVE_KEY,raw);if(localStorage.getItem(SAVE_KEY)!==raw)throw 0;localStorage.setItem(SAVE_BACKUP_KEY,raw);}')
    R(' $("mvGo").onclick=()=>{if(!got)return;',' $("mvVault").onclick=openVault;$("mvGo").onclick=async()=>{if(!got)return;')
    R('text-align:center;display:none">✅ 이 저장으로 바꾸기</button>\'','text-align:center;display:none">✅ 이 저장으로 바꾸기</button><button class="dBtn" id="mvVault" style="text-align:center;margin-top:14px">🕘 예전 저장으로 되돌리기</button>\'')
    R('checkNewBuild();setInterval(checkNewBuild,60000);','svRescue();checkNewBuild();setInterval(checkNewBuild,60000);')
    R('const cv=$("rlB"),V=innerWidth<720,w=Math.min(V?330:600,$("csT").clientWidth-(V?16:260)),h=V?560:Math.min(250,w*.42);cv.V=V;cv.D=Math.min(2,window.devicePixelRatio||1)||1;cv.width=w*cv.D;cv.height=h*cv.D;cv.style.width=w+"px";cv.style.height=h+"px";','const cv=$("rlB"),fit=()=>{const V=innerWidth<720&&innerHeight>innerWidth,S=!V&&innerHeight<=520,T=$("csT").clientWidth,q=T-(V?16:S?142:260),w=S&&q<340?T-18:Math.min(V?330:600,q),h=V?560:S?Math.max(170,Math.min(230,w*.5)):Math.min(250,w*.42);cv.V=V;cv.D=Math.min(2,window.devicePixelRatio||1)||1;cv.width=w*cv.D;cv.height=h*cv.D;cv.style.width=w+"px";cv.style.height=h+"px";};fit();const refit=()=>{if(!csUp(t)||!cv.isConnected){removeEventListener("resize",refit);return;}setTimeout(()=>{if(cv.isConnected){fit();rlBoard(cv,B);}},80);};addEventListener("resize",refit);')
    # 뜻 없는 입간판은 세우지 않는다
    R('function addDecor(x,y,type){','function addDecor(x,y,type){if(type==="signboard")return;')
    # ===== 홀덤 9인 =====
    i=s.index('/* ---------- 텍사스 홀덤(노리밋 6인)');j=s.index('/* ---------- 바·환전소',i);t=s[i:j]
    def H(x,y,n=1):
        nonlocal t
        assert t.count(x)==n,(x,t.count(x));t=t.replace(x,y)
    H('노리밋 6인','노리밋 9인');H('노리밋 · 6인','노리밋 · 최대 9인');H('[0,1,2,3,4,5].map','[0,1,2,3,4,5,6,7,8].map');H('S=[{n:"나",m:buy,c:[],in:0,b:0,me:1},...[1,2,3,4,5].map(mk)];let btn=cr(6)','S=[{n:"나",m:buy,c:[],in:0,b:0,me:1,seat:0}],sit=()=>{const u=S.map(p=>p.seat),L=[1,2,3,4,5,6,7,8].filter(i=>!u.includes(i));if(!L.length)return null;const p=mk(0);p.seat=L[cr(L.length)];S.push(p);S.sort((a,b)=>a.seat-b.seat);return p;};for(let n=[6,6,6,6,6,7,7,7,8,9][cr(10)];S.length<n;)sit();let bs=cr(9),btn=0')
    H('const w=who.shift()||PKW[i];return{n:','const w=who.shift();return{seat:i,n:')
    H('btn=(btn+1)%6','btn=Math.max(0,S.findIndex(p=>p.seat>bs));bs=S[btn].seat');H('(btn+k)%6','(btn+k)%S.length');H('k<7;k++)','k<=S.length;k++)');H('left=6','left=S.length');H('S[i%6]','S[i%S.length]');H('cur=i%6','cur=i%S.length');H('left=5;}','left=S.length-1;}')
    H('S.forEach((p,i)=>{const e=$("pk"+i);e.className="st s"+i+','for(let i=1;i<9;i++)if(!S.some(p=>p.seat===i)){const e=$("pk"+i);e.className="st s"+i+" em";e.innerHTML="빈자리";}S.forEach((p,i)=>{const e=$("pk"+p.seat);e.className="st s"+p.seat+')
    H('["한 대리",.42,.4,.06]]','["한 대리",.42,.4,.06],["조 사장",.36,.65,.13],["유키",.58,.6,.08],["배 기자",.48,.3,.05],["빅터",.52,.8,.15],["송 원장",.64,.35,.03],["다온",.4,.55,.11]]')
    H('  S.forEach((p,i)=>{if(i&&p.m<bb*4){if(p.m<bb&&who.length)S[i]=mk(i);','  let mv="";if(hn++){const r=Math.random();if(S.length>6&&r<.1*(S.length-5)){const p=S.splice(1+cr(S.length-1),1)[0];who.push(p.w);mv=p.n+"이(가) 자리를 떴다";}else if(S.length<9&&r>.93){const p=sit();if(p)mv=p.n+"이(가) 자리에 앉았다";}}\n  S.forEach((p,i)=>{if(i&&p.m<bb*4){if(p.m<bb&&who.length){S[i]=mk(p.seat);who.push(p.w);}')
    H('let cur=-1,open=false,hi=[];','let cur=-1,open=false,hi=[],hn=0;')
    H('csSay(t,"“카드 돌립니다.”");','csSay(t,mv||"“카드 돌립니다.”");')
    H('await csWait(t,420+cr(700));const n=live().length-1,','await csWait(t,S[0].f?110:300+cr(480));const q0=live().filter(q=>q!==p),n=bd.length?q0.length:clamp(Math.round(q0.reduce((a,q)=>a+(q.s?1:.4),0)),1,q0.length),')
    H('x>fair*(.55+tg*.45)','x>fair*(bd.length?.55+tg*.45:.85+tg*.5)')
    H('let nm=[];S.forEach(','let nm=[];const ex=hiIn[0]-hiIn[1],ux=S.findIndex(p=>p.in===hiIn[0]),sh=W.map((v,i)=>v-(i===ux?ex:0)),sp=sh.reduce((a,v)=>a+Math.max(0,v),0),rk=bd.length>2?Math.floor(Math.min(sp*.05,bb*3)/(sb/10))*(sb/10):0;S.forEach(')
    H('if(W[i]>0){p.m+=W[i];','if(W[i]>0){p.m+=W[i]-(sh[i]>0?Math.ceil(rk*sh[i]/sp):0);')
    H('"</b>":""),rest>0?"w"','"</b>":"")+(rk?" <small>카지노 몫 "+wonKo(rk)+"</small>":""),rest>0?"w"')
    H('상대는 저마다 버릇이 다르다.','상대는 저마다 버릇이 다르다. 카지노는 판마다 팟의 5%를 가져간다. 많아도 큰 블라인드의 3배까지고, 바닥 카드가 깔리기 전에 끝나면 가져가지 않는다.')
    H('칩 바꾸고 일어나기','칩 들고 일어나기');H('"</b>을 돈으로 바꿨다"','"</b>을 들고 일어났다"');H('칩은 돈으로 돌아온다 */','칩은 내 칩으로 돌아온다 */')
    s=s[:i]+t+s[j:]
    i=s.index('const CS_CSS=');j=s.index('\n',i);t=s[i:j]
    H('.csPk{position:relative;height:430px}','.csPk{position:relative;height:clamp(390px,50dvh,450px)}');H('.csPk{height:370px}','.csPk{height:446px}.csPk .csBd{top:178px!important;transform:none!important}.csPk .csBd .csK{zoom:.86}.csPk .pot{top:240px!important}')
    import re
    for q in('s1{left:12%;bottom:15%}','s2{left:12%;top:8%}','s3{left:50%;top:-4px}','s4{left:88%;top:8%}','s5{left:88%;bottom:15%}'):H('.csPk .'+q,'')
    H('.csPk .s1 .bt,.csPk .s2 .bt{left:104px;top:30px}','.csPk .s1{left:25%;bottom:-4px}.csPk .s2{left:11%;bottom:29%}.csPk .s3{left:11%;top:17%}.csPk .s4{left:35%;top:4px}.csPk .s5{left:65%;top:4px}.csPk .s6{left:89%;top:17%}.csPk .s7{left:89%;bottom:29%}.csPk .s8{left:75%;bottom:-4px}.csPk .bt{z-index:2}.csPk .s1 .bt{left:76px;top:-20px}.csPk .s8 .bt{right:76px;top:-20px}.csPk .s2 .bt,.csPk .s3 .bt{left:104px;top:30px}')
    H('.csPk .s3 .bt{left:112px;top:52px}','.csPk .s4 .bt,.csPk .s5 .bt{left:34px;top:88px}')
    H('.csPk .fo{opacity:.5}','.csPk .fo{opacity:.5}.csPk .em{color:#8fb0e6;font-size:11px;opacity:.55;padding:46px 0 14px}');H('.csPk .s4 .bt,.csPk .s5 .bt{right:104px;top:30px}','.csPk .s6 .bt,.csPk .s7 .bt{right:104px;top:30px}')
    H('.csPk .s1,.csPk .s2{left:14%}','.csPk .s1,.csPk .s2,.csPk .s3{left:14%}.csPk .s4{left:33%}.csPk .s5{left:67%}.csPk .s2,.csPk .s7{bottom:106px}.csPk .s3,.csPk .s6{top:80px}')
    H('.csPk .s4,.csPk .s5{left:86%}','.csPk .s6,.csPk .s7,.csPk .s8{left:86%}')
    H('.csPk .s1 .bt,.csPk .s2 .bt{left:80px}','.csPk .s2 .bt,.csPk .s3 .bt{left:80px}')
    H('.csPk .s4 .bt,.csPk .s5 .bt{right:80px}','.csPk .s6 .bt,.csPk .s7 .bt{right:80px}')
    s=s[:i]+t+s[j:]
    R('["쓰리카드 앤티","3.4%쯤"]','["쓰리카드 앤티","3.4%쯤"],["홀덤","팟의 5%"]')
    # ===== 금빛 느낌표 =====
    R("""{px(ctx,n.x-9,n.y-136,18,22,"rgba(255,255,255,.95)");
         ctx.fillStyle="#e89a2c";ctx.font="bold 16px Galmuri11,sans-serif";
         ctx.fillText("!",n.x,n.y-119);}""","excMark(n.x,n.y-114);")
    R('function facShown(','@X@function facShown(') if s.count('function facShown(')==1 else R('function zb(x,y,w,h){','@X@function zb(x,y,w,h){')
    R('@X@',open('exc.js',encoding='utf8').read())
    # ===== 오른쪽 클릭: 창이 떠 있어도 브라우저 메뉴는 안 뜬다 (글자 쓰는 칸만 그대로) =====
    R('cv.addEventListener("contextmenu",e=>{','addEventListener("contextmenu",e=>{const t=e.target;if(!(t&&t.closest&&t.closest("input,textarea,[contenteditable]")))e.preventDefault();},true);\ncv.addEventListener("contextmenu",e=>{')
    # ===== 금빛 마우스 화살표 =====
    R('#game{cursor:crosshair}\n',open('cur.css',encoding='utf8').read())
    R('!inStation&&!inInterior&&!player.pose){\n   const aim=aimTarget(); /* 작은 동그라미와 점만 */','!inStation&&!inInterior&&!player.pose&&0){\n   const aim=aimTarget(); /* 작은 동그라미와 점만 */')
    R('마우스 커서 (조준선 표시)','마우스 커서')
    # ===== 카지노 화장실 =====
    R('function csAct(k){const f=CS_GO[k];if(!f)return;','let csWashT=-99;\nfunction csAct(k){const f=CS_GO[k];if(!f)return;if(/^wc|^wash/.test(k)){f();return;}')
    R('bar:csBar,cage:csCage};','bar:csBar,cage:csCage,...Object.fromEntries([1632,1793,1876].map((x,i)=>["wc"+i,()=>useToilet(x*1.7,946*1.7,x*1.7,980*1.7)])),wash:()=>{if(timeNow-csWashT<20){toast("🚰 손이 이미 깨끗하다",1600);return;}csWashT=timeNow;player.clean=clamp((player.clean||0)+8,0,100);beep(740,.12,"sine",.03);updateHUD();toast("🚰 <b>손을 씻었다.</b> 개운하다",1800);}};')
    # ===== 전화 사기 전화 대신 조직을 쫓는 사건, 진짜 같은 문자 =====
    i=s.index('/* ---------- 전화 ---------- */');j=s.index('/* ---------- 가게 안: 직원인 척하는 사람 ---------- */',i);s=s[:i]+open('vp.js',encoding='utf8').read()+s[j:]
    R('if(c._slyP&&slyStand(c,dt))return;','')
    R('if(k==="call"){if(player.inCar||player.money+bank.dep<3000000)return false;sly={k,s:0};slyRing();return true;}',
      'if(k==="vp"){if(inInterior||inStation||player.inCar||player.money<3000000||Date.now()<slyCallAt())return false;const c=near(90,430,player)[0];if(!c)return false;slyCallSet();sly={k,s:0,a:slyMe(c,"vp"),sayT:.5,end:75};return true;}')
    R('K=["pick","car","call"]','K=["pick","car","vp"]')
    R('let sly={t:rand(110,170)};\n','let sly={t:rand(110,170)};\nconst slyCallAt=()=>{try{const v=+localStorage.getItem("castle-vp")||0;return v>Date.now()+36e5?0:v;}catch(e){return slyCallAt.m||0;}},slyCallSet=()=>{const v=Date.now()+rand(25,45)*6e4;slyCallAt.m=v;try{localStorage.setItem("castle-vp",v);}catch(e){}};\n')
    R('call:"전화 사기",staff','vp:"전화 사기",staff')
    R('c._sly=null;return false;}if(sly.s!==0)return false;','c._sly=null;return false;}if(sly.k==="vp")return vpMove(c,dt);if(sly.s!==0)return false;')
    R('if(c._free){c._free=0;return false;}if(!slyOk(c)||sly.s===2&&sly.k!=="call")return false;','if(c._free){c._free=0;return false;}if(sly.k==="vp"){if(sly.a!==c)return false;if(!sly.s){vpAsk(c);return true;}if(sly.s===2){slyBolt(c,0);return true;}return false;}if(!slyOk(c)||sly.s===2)return false;')
    R('||sly.k==="call"&&sly.s===2&&sly.ps;',';')
    R('function slyCatch(c){const R=c._run;if(!R)return;rlFind(.015);','function slyCatch(c){const R=c._run;if(!R)return;rlFind(.015);if(R.sly==="vp"){vpCatch(c);return;}')
    i=s.index(' else if(sly.k==="call"){if(sly.s===1');j=s.index(' else if(sly.k==="staff"){if(!sly.s){',i);s=s[:i]+' else if(sly.k==="vp"){vpStep(dt);if(!sly.k)return;}\n'+s[j:]
    R('function slyTick(dt){if(mode!=="play")return;','function slyTick(dt){if(mode!=="play")return;vpTick(dt);')
    R('if(n._sly){slyStaff(n);return;}','if(n._vp){if(sly.k==="vp"&&sly.s===3)vpTalk(n);return;}if(n._sly){slyStaff(n);return;}')
    R('interiorNPCs.forEach(fkInside);}','interiorNPCs.forEach(fkInside);vpRoom(desc||inInterior);}')
    R('const p=knMark();if(sly.mk)return"<br>📞 "+spotTxt(p)+"<b>전화한 사람</b> 찾기 "+nav+x;','const p=knMark();if(sly.k==="vp"){const h=vpHud();if(h)return h;}')
    R('if(w==="knx"){if(sly.mk)slyReset();','if(w==="knx"){if(sly.k==="vp")slyReset();')
    R('label:sly.mk?"전화가 걸려 온 곳":','label:sly.mk?sly.s===3?sly.H.name:"한강은행":')
    R('if(sly.mk)return{x:sly.mk.x,y:sly.mk.y,flag:true};','if(sly.mk)return{x:sly.mk.x,y:sly.mk.y,flag:true};if(sly.k==="vp"&&sly.s===2&&sly.a)return sly.a;')
    R(' if(kn.st&&Math.hypot(kn.st.x-player.x',' {const v=vpDoor();if(v)return v;}if(kn.st&&Math.hypot(kn.st.x-player.x')
    R('mnUn(),phTime=','mnUn()+vpBox().u,phTime=')
    R('phLive=null;const MNL=mnList();','phLive=null;const MNL=vpRow()+mnList();')
    R('$("phRich").onclick=()=>openRich();','$("phRich").onclick=()=>openRich();{const v=$("uiCard").querySelector("[data-vp]");if(v)v.onclick=vpInbox;}')
    R('beast:["🦁","맹수를 풀어 놓기",1.5]}','beast:["🦁","맹수를 풀어 놓기",1.5],scam:["💰","사기 친 돈 챙기기",2]}')
    R('y:n(d.bag.y,H)}:null};}','y:n(d.bag.y,H)}:null};bank.vl=clamp(+d.vl||0,0,1e9);if(d.sm&&Array.isArray(d.sm.m)){const g=d.sm.g;bank.sm={u:clamp(d.sm.u|0,0,12),g:g&&+g.d&&+g.v?{d:+g.d,v:clamp(+g.v,0,1e8)}:null,m:d.sm.m.filter(m=>m&&typeof m.t==="string").slice(-12).map(m=>({k:clamp(m.k|0,0,3),o:String(m.o||""),a:String(m.a||""),t:m.t,d:+m.d||0,v:clamp(+m.v||0,0,1e8),s:m.s?1:0,r:m.r?String(m.r):""}))};}}')
    R('function interiorInteract(){\n if(escRide)return null;','function interiorInteract(){\n if(escRide)return null;\n {const n=sly.k==="vp"&&sly.s===3&&interiorNPCs.filter(n=>n._vp&&!n.dead&&Math.hypot(n.x-player.x,n.y+30-player.y)<100).sort((a,b)=>(b._vb|0)-(a._vb|0)||dist(a,player)-dist(b,player))[0];if(n)return{label:"E 💬 "+n.role+"에게 말 걸기",x:n.x,y:n.y,fn:()=>vpTalk(n)};}')
    # ===== 동상 닦기: 쓰레기통 뒤지기처럼 평범한 일로 보인다. 두 동상이 똑같다 =====
    i=s.index('const SJ_N=20,SJ_SAY=[');j=s.index('];let sjT=-9',i);s=s[:i]+'const SJ_N=10,SJ_SAY=["🧽 먼지를 털어 냈다","🧽 비둘기 똥을 닦았다","🧽 마른 잎을 치웠다","🧽 조금 반짝인다","🧽 얼룩을 문질렀다","🧽 빗물 자국을 닦았다","🧽 거미줄을 걷었다"'+s[j:]
    R('floater(player.x,player.y-104,SJ_SAY[sjI++%SJ_SAY.length],"#ffe9a8");beep(392,.09,"triangle",.035);','stWipe();')
    R('function sjTalk(){','function stWipe(){let k=irand(0,SJ_SAY.length-1);if(k===sjI)k=(k+1)%SJ_SAY.length;sjI=k;if(Math.random()<.06){const m=irand(1,5)*100;player.money+=m;sCoin();updateHUD();floater(player.x,player.y-80,"🪙 틈에 낀 동전 "+m+"원","#ffd60a");return;}floater(player.x,player.y-80,SJ_SAY[k],"#cfd6e6");beep(520,.05,"triangle",.02);}\nfunction yiWipe(){if(timeNow-sjT<1&&timeNow>=sjT)return;sjT=timeNow;player.face=-Math.PI/2;player._dir=dirFromFace(player.face);stWipe();}\nfunction sjTalk(){')
    R('{label:"E 💬 세종대왕 동상에 말 걸기",','{label:"E 동상 닦기",')
    R('function drumAct(){','function drumAct(){if(!inInterior&&!inStation&&!player.inCar&&!player.dead&&!player.pose&&Math.abs(player.x-1300)<27&&player.y>1290&&player.y<1410)return{label:"E 동상 닦기",x:1300,y:1330,fn:yiWipe};')
    # ===== 도감에 용병 칸, 늘 보이는 닫기 단추 =====
    R('id="codexTabC">자동차</button></div>','id="codexTabC">자동차</button><button class="dBtn" id="codexTabM">용병</button></div>')
    R('<div id="codex">\n','<div id="codex">\n  <button class="panelX" id="codexX" aria-label="닫기">✕</button>\n')
    R('$("codexClose").onclick=toggleCodex;','$("codexX").onclick=closeCodex;$("codexTabM").onclick=()=>{closeCodex();mxTab=0;mxTop=0;openMerc();};$("codexClose").onclick=toggleCodex;')
    R(' $("uiCard").innerHTML=html;$("uiPanel").style.display="flex";}',' $("uiCard").innerHTML=html;$("uiPanel").style.display="flex";\n if(!/panelX/.test(html)&&/id="uiClose"/.test(html)&&$("uiCard").scrollHeight>$("uiCard").clientHeight+4){const b=document.createElement("button");b.className="panelX";b.textContent="✕";b.setAttribute("aria-label","닫기");b.onclick=()=>{const c=$("uiClose");if(c)c.click();};$("uiCard").prepend(b);}}')
    R('.panelX:active{transform','#codexX{margin:-10px 0 0 10px}#codex .petTabs{grid-template-columns:repeat(3,1fr)}\n.panelX:active{transform')
    R('pl.push("📰 의심 "+','pl.push("📰 기자 의심 "+')
    R('const CHANGELOG=[\n','''const CHANGELOG=[
 {date:"2026-12-31",title:"보이스피싱 조직",items:["수배 별이 많을수록 형이 길다. 4개 <b>6분</b>, 5개 <b>10분</b>, 6개 <b>20분</b>, 7개 <b>40분</b>","감옥에 갈 때마다 <b>전과</b>가 쌓여 다음 형이 길어진다. 조용히 지내면 하나씩 지워진다","교도소에서 <b>주방·빨래·상자·의자 만들기</b>로 형을 줄이고, 농구, 반성문, 변호사 면회, 치료도 할 수 있다","흑조파 <b>장천 · 유성락</b>의 공격 동작이 새로워지고, 왼팔 <b>양대</b>가 새로 왔다","재판이 커졌다. 검사가 혐의를 하나씩 묻고 <b>증거</b>를 내밀면 변호사가 막아 준다. 무료 <b>국선 변호사</b>는 말을 더듬는 김병구가 오는데, 가끔 엉뚱하고 발랄한 A급 <b>강인혜</b>가, 아주 드물게 20년차 S급 <b>나태호</b>가 온다","돈을 내는 변호사는 <b>문지호 · 윤세아 · 한도윤 · 백서린 · 권무혁</b> 가운데 고른다. 비쌀수록 증거를 잘 막는다. 값도 크게 내렸다","변호사들은 법원 근처를 다니고, 직접 말을 걸거나 번호를 받아 문자할 수 있다","<b>현금 수송차</b>가 가끔 도로를 다닌다. 부수면 돈 가방이 쏟아진다. 큰 차일수록 단단하고 경비가 많고 돈도 많다","탈옥이 들키면 교도소에 <b>사이렌 소리</b>가 길게 울린다","용병 도감에 SSS급 <b>블라인드 수아</b>가 올라왔다. 아직 고용할 수는 없다","감옥에서 나가는 길이 바닥에 보인다. 교도소 아래쪽 문으로도 나갈 수 있다","탈옥이 훨씬 어려워졌다. 문이 두꺼워지고 경찰과 교도관이 더 많이 몰려온다","교도관을 제압하면 <b>열쇠</b>를 얻는다. 감방 밖에서 들키면 붉은 <b>사이렌</b>이 울리고 교도관들이 찾아다닌다","메뉴와 안내창이 작아지고, 휴대폰 조작 단추가 <b>반투명한 동그라미</b>로 바뀌었다","휴대폰에서 <b>세로 화면</b>과 <b>가로 화면</b>을 고를 수 있다. 메뉴의 <b>화면 방향</b>에 있다","저장을 날짜별로 여러 개 남겨 둔다. <b>저장 옮기기</b>에서 예전 저장으로 되돌릴 수 있다","자꾸 오던 전화를 없앴다. 대신 돈을 잃은 시민을 도와 <b>수거책</b>을 뒤쫓고 숨은 사무실을 찾아낼 수 있다","휴대폰에 <b>알림 문자</b>가 온다. 진짜도 있고 가짜도 있으니 잘 보고 누르자"]},
 {date:"2026-12-31",title:"홀덤 9인 테이블",items:["카지노 <b>화장실</b>에 걸어 들어갈 수 있다","마우스 표시가 <b>금테 두른 하얀 화살표</b>로 바뀌었다","홀덤은 실제처럼 카지노가 판마다 <b>팟의 5%</b>를 가져간다","텍사스 홀덤이 실제 카지노처럼 <b>9명까지</b> 앉는다. 보통 여섯 명쯤 있고, 사람들이 오가며 자리가 찬다"]},
 {date:"2026-12-31",title:"신호등과 도로, 카지노 칩",items:["<b>신호등</b>이 새 모습이다. 보행 신호에 남은 시간이 나온다","횡단보도와 정지선이 바뀌고 차선마다 <b>도로 화살표</b>가 생겼다","모든 길의 차가 오른쪽으로 다닌다","부서진 건물을 고치는 동안 <b>비계와 그물</b>이 쳐진다. 도시에 공사 중인 건물도 생겼다","카지노에서는 <b>환전소에서 칩으로 바꿔야</b> 게임을 할 수 있다. 딴 칩은 다시 돈으로 바꾼다","걸려 오는 <b>전화</b>가 진짜인지 가짜인지 말만으로는 알기 어렵다. 물어보고 맞는지 확인하자","휴대폰을 <b>가로로 눕혀서</b> 할 수 있다. 메뉴의 가로 화면을 누르면 된다","길에 서 있던 뜻 없는 입간판을 치웠다"]},
 {date:"2026-12-31",title:"새 레이싱",items:["레이싱이 <b>차 뒤에서 보는 3D 경주</b>로 바뀌었다. 내 차의 모양과 색, 튜닝이 그대로 나온다","<b>드리프트</b>로 게이지를 모아 <b>부스터</b>를 쓴다. 바닥 가속 발판과 출발 부스터도 있다","<b>가방</b>이 소모품·잡화·장비·중요로 나뉜다. 물건을 끌어서 물약 칸에 넣거나 자리를 옮길 수 있다","카지노 환전소 안으로 걸어 들어갈 수 있다","말을 걸거나 쓸 수 있는 것의 바닥 표시가 깔끔한 노란 원으로 바뀌었다"]},
 {date:"2026-12-31",title:"루시퍼 Q 불꽃",items:["루시퍼 <b>Q</b> 지옥불이 새 모습으로 이글거린다. 끝날 때는 테두리부터 작아지며 사라진다"]},
 {date:"2026-12-31",title:"용병과 함께 타는 차",items:["따라다니는 용병이 <b>차와 택시에 함께 타고</b>, 내리면 같이 내린다","차에서 내릴 때도 <b>F</b>를 누른다. 탱크 포격은 클릭과 Space로 한다","카지노 <b>환전소와 바</b>로 가는 길이 막혀 있던 것을 고쳤다. 계단 옆으로 바로 걸어 들어갈 수 있다"]},
 {date:"2026-12-31",title:"로또 지난 회차 확인",items:["로또 창 맨 위 <b>내 당첨 확인</b>에서 내가 산 <b>최근 10회차</b>의 당첨번호와 등수를 볼 수 있다","시민과 이야기할 때 <b>거리에서 본 그 사람</b> 얼굴이 나온다","탑골공원, 동대문, 남대문시장, 명동 바닥에 남아 있던 옛 그림을 정리했다","끊겨 보이던 <b>종로 찻길과 청계천</b>이 동대문까지 이어진다"]},
 {date:"2026-12-31",title:"카지노 개장",items:["강남에 <b>카지노</b>가 문을 열었다. 하루 종일 연다","<b>텍사스 홀덤, 블랙잭, 바카라, 룰렛, 크랩스, 식보, 쓰리카드 포커, 빅식스, 키노, 슬롯머신</b>을 실제 규칙과 배당으로 즐긴다","큰돈을 걸고 싶으면 <b>VIP 바카라</b>로 가자. <b>환전소</b>에서 내 기록을 볼 수 있다"]},
 {date:"2026-12-31",title:"용병 · 도감 · 거리 · 횡단보도",items:["따라오는 용병이 건물과 담을 돌아서 길을 찾아온다","<b>도감</b>에서 용병도 볼 수 있다. 목록을 내려도 닫기 단추가 늘 보인다","서로 겹쳐 있던 의자와 쓰레기통, 거리 물건을 정리했다","루시퍼 Q <b>검은 불꽃 폭발</b>이 보라색 지옥불로 새로 바뀌었다","가게나 건물 앞 안내창이 사라졌다. <b>F</b>나 행동 단추를 누르면 바로 들어간다","용병에게 <b>말로</b> 고용하겠다고 하면 알아듣는다","횡단보도가 크게 늘었다. 시민들은 신호와 오는 차를 보고 건넌다","차에 치이면 속도만큼 다친다","루시퍼 <b>정신지배</b>가 이어지는 시간이 줄었다"]},
 {date:"2026-12-31",title:"동맹 신청",items:["메뉴 <b>세력</b>에서 누구에게나 <b>동맹</b>을 신청할 수 있다. 상대가 받아들이면 동맹이 된다.","동맹끼리는 <b>서로 공격할 수 없다</b>.","<b>구역 보호권</b>을 쓰면 8시간 동안 내 구역을 빼앗기지 않는다. <b>서울시청</b> 1층 안내원에게 사서 메뉴 <b>세력</b>에서 쓴다.","4시간 넘게 쉬었다 오면 한동안 경험치를 <b>1.5배</b> 받는다."]},
 {date:"2026-12-31",title:"누구와도 대화하기",items:["보스의 <b>오른팔과 왼팔, 조직원, 시장 경호원, 용병, 가게 주인과 직원</b>에게도 하고 싶은 말을 직접 쓸 수 있다. 사람마다 성격과 말투가 다르다","친해지면 번호를 준다. 휴대폰의 <b>조직 사람 · 가게 사람 · 내 팀</b>에서 문자를 보낸다","<b>보스한테 동맹하자고 전해줘</b>처럼 말하면 자기 보스에게 말을 전한다. 답은 보스가 스스로 정한다","내 용병에게 <b>따라와 · 순찰해 · 돌아와 · 쉬어</b>라고 문자로 시킬 수 있다","아주 친한 조직원은 자기 보스가 내 구역을 노릴 때 몰래 귀띔해 주기도 한다"]},
 {date:"2026-12-31",title:"성격이 있는 AI봇",items:["<b>동맹하자</b>, <b>같이 명동 공격하자</b>, <b>도와줘</b>라고 말해 보자. 받아들일지 거절할지는 스스로 판단한다. 함께 이기면 그 구역은 내 것이 된다","친할수록 말이 다정해지고 미움을 사면 거칠어진다. 동맹은 <b>얻는 것이 있을 때만</b> 맺는다. 먼저 제안하기도 하고, 끊거나 배신하기도 한다","문자나 대화로 <b>욕을 하면</b> 사람마다 다르게 반응한다. 웃어넘기기도 하고, 화를 내거나, 직접 찾아오거나, 사람을 보내거나, 고소하기도 한다","찾아오기 전에 <b>사과</b>하면 마음을 돌릴 수도 있다","문자가 오면 <b>휴대폰 단추의 화면에 불</b>이 들어오고 안 읽은 수가 뜬다","알아들을 수 없는 말을 계속하면 답답해하다가 화를 낸다"]},
 {date:"2026-12-31",title:"휴대폰 · 가게 정보 · AI봇",items:["화면에 <b>휴대폰</b> 단추가 생겼다. AI봇을 만나 말을 걸고 번호를 물어보면 문자를 주고받을 수 있다. 번호를 줄지는 그 사람 마음이다","하고 싶은 말을 직접 쓰면 그때 형편에 맞게 답한다. 건물을 사고팔거나, 화해하거나, 돈을 보낼 수도 있다","가게 앞에 서면 <b>가게 정보</b> 단추가 나온다. 주인, 지금 시세, 무엇을 하는 곳인지 볼 수 있다","AI봇도 건물과 집, 주식, 차를 사고판다. AI봇의 건물은 그 사람에게 사야 한다","<b>서울 부자 순위</b>에서 누가 무엇을 가졌는지 볼 수 있다","악마 계약자가 무조건 먼저 덤비지 않는다. 덤빌지 말지는 스스로 정한다"]},
''')
    R('phP=[],' if False else '/* ===== 가게 정보: 주인','const homeTag=h=>bvHome(h.id)?"🏠 "+whoN(bvHome(h.id)[0])+"의 집":"🏠 매물 "+wonKo(homePrice(h)),bizNo=z=>{const q=bvOwn(z.id);return!!q&&rvS().g[q[0]]>=4;};\n/* ===== 가게 정보: 주인')
    R('auc=null;rlS=null;rvG=null;','mnE={};mnL={};mnQ={};mnNg={};mnBz=0;mnT=300;mnTip="";phP=[];phLast=[];phT=240;phLive=null;phBad=[0,0,0,0,0,0];vsC=[0,0,0,0,0,0];vsA=null;phU=[0,0,0,0,0,0];jr=null;jrC=0;alQ=[0,0,0,0,0,0];auc=null;rlS=null;rvG=null;')
    # 새 부동산에 사는 사람 표시: 정보 창의 사기 단추
    R('''"🤝 사기 "+wonKo(ask))''','''bizNo(z)?"🤝 주인이 나에게 팔지 않는다":"🤝 사기 "+wonKo(ask))''')
    i=s.index(' {date:"2026-12-30",title:"유물",items:[');j=s.index('\n',i)+1;assert j-i<400;s=s[:i]+s[j:]
    # 버벅거림 줄이기: 멀쩡한 건물은 매번 살피지 않고, 저장할 때 지난 저장을 다시 풀지 않는다
    R('const fireB=()=>BUILDINGS.concat(homeFB()),','/* 건물 목록은 한 번 만든 것을 다시 쓴다. fireLive는 불났거나 다친 건물만 (0.2초마다 새로 고른다) */\nlet _fbA=null,_fbS=null,_fbN=0,_flL=[],_flT=-9;\nconst fireB=()=>{if(!_fbA||_fbS!==BUILDINGS||_fbN!==BUILDINGS.length){_fbS=BUILDINGS;_fbN=BUILDINGS.length;_fbA=BUILDINGS.concat(homeFB());}return _fbA;},\n fireLive=()=>{if(!(Math.abs(timeNow-_flT)<.2)){_flT=timeNow;_flL=[];for(const b of fireB()){if(b.maxhp===undefined)initBuildingState(b);if(b.fire>0||b.hp<b.maxhp||b.repairT>0)_flL.push(b);}}return _flL;},')
    R('function updateBuildingsFire(dt){fireTick(dt);\n fireB().forEach(b=>{initBuildingState(b);','function updateBuildingsFire(dt){fireTick(dt);\n fireLive().forEach(b=>{')
    R(' fireB().forEach(b=>{initBuildingState(b);if(b.fire<=0)return;',' fireLive().forEach(b=>{if(!(b.fire>0))return;')
    R('function fireAway(dt){for(const b of fireB()){','function fireAway(dt){for(const b of fireLive()){')
    R('for(const b of fireB())if(b.fire>0)fireHelpTick(b);','for(const b of fireLive())if(b.fire>0)fireHelpTick(b);')
    R('function saveGame(show){','/* 방금 쓴 저장은 다시 풀지 않고 레벨과 시각만 기억해 둔다 */\nconst svMemo=new Map(),svPeek=raw=>{let m=svMemo.get(raw);if(m===undefined){const d=parseSaveRaw(raw);m=d?{savedAt:d.savedAt,player:{level:d.player.level}}:null;svNote(raw,m);}return m;},svNote=(raw,m)=>{svMemo.set(raw,m);while(svMemo.size>3)svMemo.delete(svMemo.keys().next().value);};\nfunction saveGame(show){')
    R('const prev=prevRaw?parseSaveRaw(prevRaw):null;','const prev=prevRaw?svPeek(prevRaw):null;')
    R('const bak=bakRaw?parseSaveRaw(bakRaw):null;\n     if(!bak||','const bak=bakRaw?svPeek(bakRaw):null;\n     if(!bak||')
    R('const nowRaw=JSON.stringify(data);localStorage.setItem(SAVE_KEY,nowRaw);','const nowRaw=JSON.stringify(data);localStorage.setItem(SAVE_KEY,nowRaw);svNote(nowRaw,{savedAt:data.savedAt,player:{level:data.player.level}});')
    R('/* 가방 */\n','/* 화면을 덜 가리게: 메뉴는 작게, 조작은 반투명한 동그라미, 안내는 비치게 */\n#wrap.playing #topBtns{width:216px!important;gap:0 2px!important;background:rgba(14,12,11,.74)!important;background-clip:padding-box!important;border-width:5px!important}#wrap.playing #topBtns::before{display:none!important}\n#wrap.playing #topBtns button{min-height:44px!important;padding:2px 0!important;gap:2px!important;font-size:10.5px!important;border-bottom-color:rgba(210,171,104,.14)}#wrap.playing #topBtns .ui{--z:20px!important}\n@media(hover:hover) and (pointer:fine){#wrap.playing #topBtns button{min-height:38px!important}}\n@media(pointer:coarse) and (max-height:520px){#wrap.playing #topBtns{width:324px!important}}\n#statBox,#infoBox,#objective,#sentence{background:rgba(14,12,11,.6)!important;background-clip:padding-box!important}\n#toast,#wrap.doorbell-on #toast{background:rgba(12,10,9,.62)!important;border-color:rgba(210,171,104,.28)!important;text-shadow:1px 1px 0 #000,0 0 3px #000}\n@media(max-width:760px){#toast,#wrap.doorbell-on #toast{width:fit-content!important;max-width:min(86vw,330px)!important;margin-left:auto!important;margin-right:auto!important;font-size:11px!important;line-height:1.35!important}}\n@media(pointer:coarse){.tbtn,#stick,#knob,#btnFire{background-image:none!important;border-radius:50%!important;filter:none!important}\n .tbtn,#btnFire{background-color:rgba(20,17,15,.3)!important;box-shadow:inset 0 0 0 1.5px rgba(255,244,214,.38)!important}#btnAtk{background-color:rgba(140,30,48,.34)!important}\n #stick{background-color:rgba(255,255,255,.1)!important;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.34)!important}#knob{background-color:rgba(255,255,255,.36)!important}\n .tbtn .ski{opacity:.86}.tbtn:active{background-color:rgba(255,244,214,.34)!important}\n #btnForm.ready,#btnForm.on{box-shadow:inset 0 0 0 2px rgba(246,227,180,.9),0 0 10px 2px rgba(246,227,180,.6)!important}#btnAct.ready{box-shadow:inset 0 0 0 2px rgba(246,227,180,.9),0 0 8px 2px rgba(246,227,180,.6)!important}\n .hs:not(.hsPc){background:rgba(20,17,15,.42)!important;background-clip:padding-box!important}}\n'+'/* 가방 */\n')
    # 조이스틱: 누른 자리가 언제나 중심이고, 조금만 움직여도 그쪽으로 바로 간다
    R(' stickCx=clamp(e.clientX,r+4,innerWidth*0.52);\n stickCy=clamp(e.clientY,innerHeight*0.42,innerHeight-r-4);',' stickCx=e.clientX;stickCy=e.clientY;')
    R(' const max=stick.offsetWidth/2-14; /* 노브가 원 가장자리까지 닿는 거리 */',' const max=Math.min(30,stick.offsetWidth/2-14); /* 이만큼 밀면 최대 속도. 짧을수록 방향이 빨리 바뀐다 */')
    R('#stickZone{position:absolute;left:0;bottom:0;width:46%;height:48%;','#stickZone{position:absolute;left:0;bottom:0;width:48%;height:56%;')
    R('/* 가방 */\n','#wrap:has(#topBtns.open) #toast{visibility:hidden}#wrap.playing #topBtns{background:rgba(14,12,11,.82)!important}\n/* 가방 */\n')
    R('/* 가방 */\n','/* 눕힌 휴대폰에서 글자판이 올라왔을 때: 남은 좁은 칸에 대화와 입력칸만 */\n#uiPanel.phTiny{padding:3px 6px!important}#uiPanel.phTiny #uiCard{width:min(600px,97vw)!important;height:auto;max-height:100%!important;min-height:0;padding:6px 8px!important}#uiPanel.phTiny #uiCard.phone{height:100%;background:linear-gradient(#0a62c4,#0b4a98)!important;border-radius:14px!important}#uiPanel.phTiny #uiCard.phone::before{display:none!important}\n#uiPanel.phTiny :is(.phBar,#phChip,.phTop img,.phTop canvas,.phTop small){display:none!important}#uiPanel.phTiny .phTop{padding:0 2px 3px;min-height:0}#uiPanel.phTiny .phTop b{font-size:14px}#uiPanel.phTiny #uiCard .panelX{width:32px!important;height:28px!important;flex-basis:32px!important}#uiPanel.phTiny #phBk{height:28px;font-size:24px}\n#uiPanel.phTiny #phBox{display:flex;flex-direction:column;height:100%;min-height:0}#uiPanel.phTiny #phLog{flex:1;min-height:30px!important;max-height:none;margin:0 0 5px;padding:5px 8px}#uiPanel.phTiny #phForm{margin:0;flex:0 0 auto}#uiPanel.phTiny #phIn{min-height:40px}\n'+'/* 가방 */\n')
    R('P.classList.toggle("phKb",k>120);','P.classList.toggle("phKb",k>120);P.classList.toggle("phTiny",!!on&&innerHeight-(k>120?k:0)<300);')
    R('if(window.visualViewport)visualViewport.addEventListener("resize",phFit);','if(window.visualViewport)visualViewport.addEventListener("resize",phFit);addEventListener("resize",phFit);')
    R('$("uiPanel").classList.remove("phKb");','$("uiPanel").classList.remove("phKb","phTiny");')
    # 끊김 없애기: 화면 주사율에 맞춰 걸음을 고르게 하고, 움직임이 없는 장면은 다시 그리지 않는다
    R(' let dt=Math.max(0,Math.min(0.05,(now-last)/1000));last=now;',""" const raw=(now-last)/1000;let dt=Math.max(0,Math.min(0.05,raw));last=now;
 {const L=loop.iv||(loop.iv=[]);if(raw>.004&&raw<.045){L.push(raw);if(L.length>31)L.shift();if(L.length>12&&!(loop.ivN=((loop.ivN||0)+1)%15)){const m=[...L].sort((a,b)=>a-b)[L.length>>1];loop.hz=[1/120,1/60,1/30].find(q=>Math.abs(m-q)<q*.05)||0;}}
  if(loop.hz&&dt<.05){const k=Math.round(dt/loop.hz);if(k)dt=Math.min(.05,k*loop.hz);}} /* 시계의 작은 떨림을 없앤다: 0걸음과 2걸음이 섞이면 뚝뚝 끊겨 보인다 */
 let moved=true;""")
    R('   while(acc>=STEP&&steps<4){','   while(acc>=STEP-1e-6&&steps<4){')
    R('   if(acc>=STEP)acc=0;','   if(acc<0)acc=0;moved=steps>0;if(acc>=STEP)acc=0;')
    R(' }else{timeNow+=dt;acc=0;}\n if(mode==="play"){',' }else{timeNow+=dt;acc=0;moved=now-(loop.rT||0)>30;} /* 창을 열어 멈춘 동안에는 뒤 배경을 천천히 그린다 */\n if(mode==="play"&&(moved||loop.rK!==_lastResizeKey)){loop.rT=now;loop.rK=_lastResizeKey;')
    R('loop.slow=window._fps<27?(loop.slow||0)+1:0;if(loop.slow>12){','loop.slow=window._fps<35?(loop.slow||0)+1:0;if(loop.slow>9){')
    R('function discFit(b,col,full,ring){','function discFit(b,col,full,ring){if(isTouch()&&!b.classList.contains("skillSlot"))return; /* 휴대폰 단추는 반투명한 동그라미라 그림이 필요 없다 */\n ')
    R('(gndMoves()?30:75)','(gndMoves()?30:200)')
    R(' const inter=nearestInteract();window._inter=inter;',' const _ik=(inInterior?1:0)+(inStation?2:0)+(player.inCar?4:0)+(ride?8:0)+(player.pose?16:0)+(player.jailed?32:0),inter=window._ik===_ik&&(window._iN=(window._iN||0)+1)%3?window._inter:(window._ik=_ik,window._iN=0,nearestInteract());window._inter=inter;')
    # 블라인드 수아: 도감에만 있다. 얻는 방법은 아직 없다
    R(' lisa:{on:1,one:1,n:"블라인드 리사",',' sua:{wait:1,one:1,gx:1.2,n:"블라인드 수아",gr:"SSS급",gun:1,fee:5e9,pay:1.5e7,hp:8.2,dm:9.8,sp:1.6,w:13,s:"m-sua",d:"블라인드 진의 쌍둥이 여동생. 검은 긴 머리에 흰 정장, 샴페인빛 리볼버를 든다"}, /* 아직 얻는 방법이 없다 */\n lisa:{on:1,one:1,n:"블라인드 리사",')
    R('m.k==="jin"&&!MY_GAME||','TM[m.k].wait&&!(m.k==="jin"&&MY_GAME)||')
    # 감옥에서 나가는 길: 재판 전에도 나갈 수 있고, 교도소 아래쪽 문도 진짜 문이다. 감방을 나오면 바닥에 길이 보인다
    R('player.jailed&&!trial&&w&&w.dead&&e.x>jx(1690)){player.jailed=false;','player.jailed&&w&&w.dead&&jbO>=8&&e.x>jx(1690)){jbO=0;player.jailed=false;if(trial){trial=null;clearCourtField();}')
    R('[800,1260,1000,1344]','[800,1276,857,1344],[936,1276,1000,1344]')
    R('const prisonDoor=()=>PROPS.find(p=>p.prison&&!p.cell);','const prisonDoor=()=>PROPS.find(p=>p.prison&&!p.cell),prisonGates=()=>PROPS.filter(p=>p.prison&&!p.cell); /* 위쪽 정문과 아래쪽 뒷문 */')
    R(' const d=prisonDoor();if(d&&!d.dead)pushOut(e,r,d);\n',' const [d,d2]=prisonGates();for(const g of[d,d2])if(g&&!g.dead)pushOut(e,r,g);\n')
    R('if(e===player&&d&&d.dead&&player.jailed&&e.y<prY(44))prisonEscape("정문을 부수고",true);}','if(e===player&&d&&d.dead&&player.jailed&&e.y<prY(44))prisonEscape("정문을 부수고",true);\n else if(e===player&&d2&&d2.dead&&player.jailed&&e.y>prY(1296))prisonEscape("뒷문을 부수고",true);}')
    R(' d.maxhp=4500+player.level*300;d.hp=d.maxhp;d.dead=false;d._bell=false;d.shake=0;',' prisonGates().forEach(d=>{d.maxhp=4500+player.level*300;d.hp=d.maxhp;d.dead=false;d._bell=false;d.shake=0;});')
    R(' if(d&&!d.dead&&d.hp<d.maxhp){prisonBell("정문을 건드렸다.");prisonAlarm=12;}',' for(const g of prisonGates())if(!g.dead&&g.hp<g.maxhp){prisonBell("바깥문을 건드렸다.");prisonAlarm=12;}')
    R('const cdr=prisonCellDoor(),gate=prisonDoor();','const cdr=prisonCellDoor(),[gate,gate2]=prisonGates();')
    R(' if(n)return{label:"E "+(n.f.cop?"교도관":"수감자")',' if(prisonKit.key&&near(896,1268,110)&&!gate2.dead)return at(896,1290,"E 🗝 열쇠로 뒷문 열기",()=>{const loud=prisonAlarm>0||Math.random()<(prisonFree?0.6:0.2);prisonEscape("열쇠로 뒷문을 열고",loud);});\n if(n)return{label:"E "+(n.f.cop?"교도관":"수감자")')
    R(' if(near(897,88,110)&&!prisonDoor().dead)',' if(near(896,1268,110)&&!gate2.dead)return at(896,1290,"🔒 감옥 뒷문 — 부수거나, 훔친 열쇠로 연다",()=>toast("🔒 두꺼운 문이다. 건드리면 비상벨이 울리고 교도관이 몰려온다",3400));\n if(near(897,88,110)&&!prisonDoor().dead)')
    R('PROPS.push({x:prX(455),y:prY(236),','PROPS.push({x:prX(853),y:prY(1283),w:87*PRISON.k,h:44*PRISON.k,type:"jailwall",prison:true,back:true,name:"감옥 뒷문",hp:2400,maxhp:2400,dead:false,shake:0});\nPROPS.push({x:prX(455),y:prY(236),')
    R('px(ctx,d.x+q[0],d.y+q[1],26,7,"#6f7d8a"));}}','px(ctx,d.x+q[0],d.y+q[1],26,7,"#6f7d8a"));}\n const b=prisonGates()[1];if(b&&b.dead){px(ctx,prX(859),prY(1279),74*PRISON.k,55*PRISON.k,"#6d6a66");[[10,30],[60,52],[120,34],[140,60]].forEach(q=>px(ctx,b.x+q[0],b.y+q[1],26,7,"#6f7d8a"));}\n if(player.jailed&&!player.prisonSleep&&!inCell()){const g=[0,1].map(i=>({o:prisonGates()[i],x:prX(896.5),y:prY(i?1270:104),z:prY(i?1312:30)})).sort((p,q)=>(q.o.dead?1:0)-(p.o.dead?1:0)||Math.hypot(p.x-player.x,p.y-player.y)-Math.hypot(q.x-player.x,q.y-player.y))[0];if(Math.abs(player.x-g.x)<70&&Math.hypot(player.x-g.x,player.y-g.z)<190){WO.t=-9;wayOut([[g.x,g.z]]);}else wayOut([[g.x,g.y],[g.x,g.z]],true);}}\n'
     '/* 나가는 길: 발 앞 바닥에 흐린 화살표 몇 개만 그린다 */\nconst WO={t:-9,k:"",p:[]};\nfunction wayOut(P,find){\n const k=P[0].map(Math.round).join(),W0=WO.p[0],far=!W0||WO.p.every(q=>Math.hypot(q.x-player.x,q.y-player.y)>90);\n if(!find)WO.p=P.map(q=>({x:q[0],y:q[1]}));\n else if(WO.k!==k||timeNow-WO.t>(far?1:4)||timeNow<WO.t){WO.k=k;WO.t=timeNow;let q=[];try{q=clickPath(P[0][0],P[0][1])||[];}catch(e){}WO.p=[];let a=player; /* 긴 구간은 잘게 나눠 어디쯤 왔는지 알기 쉽게 */\n  for(const b of q.concat({x:P[1][0],y:P[1][1]})){const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.round(d/40));for(let i=1;i<=n;i++)WO.p.push({x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n});a=b;}}\n if(find&&WO.p.length>1){let m=0,md=1e9;WO.p.forEach((q,i)=>{const d=Math.hypot(q.x-player.x,q.y-player.y);if(d<md){md=d;m=i;}});if(m)WO.p=WO.p.slice(m);}\n let a={x:player.x,y:player.y},left=52,n=0;ctx.save();ctx.lineWidth=5;ctx.lineCap="round";ctx.lineJoin="round";\n for(const b of WO.p){let d=Math.hypot(b.x-a.x,b.y-a.y);const u=Math.atan2(b.y-a.y,b.x-a.x);while(d>=left&&n<5){a={x:a.x+Math.cos(u)*left,y:a.y+Math.sin(u)*left};d-=left;left=44;ctx.save();ctx.translate(a.x,a.y);ctx.scale(1,.7);ctx.rotate(u);ctx.globalAlpha=.32+.4*Math.max(0,Math.sin(timeNow*5-n*.9));ctx.strokeStyle="#ffd97a";ctx.beginPath();ctx.moveTo(-6,-11);ctx.lineTo(6,0);ctx.lineTo(-6,11);ctx.stroke();ctx.restore();n++;}left-=d;a=b;if(n>4)break;}\n ctx.restore();}')
    R('if(w&&w.dead)jailBroken(JAIL.x,JAIL.y,JAIL.k);}','if(w&&w.dead){jailBroken(JAIL.x,JAIL.y,JAIL.k);if(player.jailed)wayOut((player.y>jy(745)?[[jx(893),jy(735)]]:[]).concat([[jx(player.y>jy(745)?960:Math.min(1650,(player.x-JAIL.x)/JAIL.k+60)),jy(655)],[jx(1735),jy(655)]]));}}')
    R('toast(p.prison?"🧱 문이 부서졌다! 밖으로 나가라":"⛓ <b>철창문이 부서졌다!</b> 오른쪽 <b>사무실</b> 쪽 문으로 달아나라")','toast(p.cell?"🧱 <b>감방문이 부서졌다!</b> 바닥의 화살표를 따라 바깥문으로 가라":p.prison?"🧱 <b>바깥문이 부서졌다!</b> 그대로 뛰어나가라":"⛓ <b>철창문이 부서졌다!</b> 바닥의 화살표를 따라 달아나라")')
    R('_prisonSolids.concat([prisonDoor(),prisonCellDoor()].filter(','_prisonSolids.concat(prisonGates().concat(prisonCellDoor()).filter(')
    # 탈옥을 어렵게: 문은 아무리 세도 버티고, 유치장에도 경찰이 몰려온다
    R('function clearPrisonGuards(){','/* 두꺼운 문: 아무리 세게 때려도 한꺼번에 부서지지 않는다. rate는 1초에 닳을 수 있는 몫 */\nfunction toughDoor(p,rate){let h=p.hp,b=.06,t=0;Object.defineProperty(p,"hp",{enumerable:true,configurable:true,get:()=>h,set:v=>{if(!(v<h)){h=v;return;}b=Math.min(.06,b+Math.max(0,timeNow-t)*rate);t=timeNow;const l=Math.min(h-v,b*p.maxhp);b-=l/p.maxhp;h-=l;}});}\n'
      'PROPS.forEach(p=>{if(p.type==="jailwall"&&!p.prison)toughDoor(p,.08);});\n'
      'let _keyN=0,_keyT=0;const turnKey=fn=>{if(timeNow-_keyT<1.3&&timeNow>=_keyT)return;if(timeNow-_keyT>5||timeNow<_keyT)_keyN=0;_keyT=timeNow;if(++_keyN<4){beep(300+_keyN*60,.06,"square",.04);floater(player.x,player.y-92,"🗝 "+_keyN+" / 4","#ffd60a");if(prisonCopNear(260)&&Math.random()<.5){_keyN=0;prisonBell("문 여는 소리를 들켰다.");}return;}_keyN=0;fn();};\n'
      '/* 유치장: 철창을 건드리면 사무실 쪽에서 경찰이 몰려온다 */\nlet jbT=0,jbW=0,jbN=0,jbL=0,jbO=0;\nfunction jailBreakTick(dt){\n const on=jhOn(),w=PROPS.find(p=>p.type==="jailwall"&&!p.prison);if(!on||!w){if(jbT>0||jbN)jbT=jbN=0;if(!player.prison&&police.some(q=>q.prisonGuard))clearPrisonGuards();return;}\n'
      ' if(w.dead||w.hp<w.maxhp*.8&&w.hp<jbL){if(!(jbT>0)){jbW=0;jbN=0;toast("🚨 <b>경찰이 눈치챘다!</b> 사무실에서 달려온다",3600);beep(880,.2,"square",.05);}jbT=12;}jbL=w.hp;\n'
      ' /* 사무실 문은 잠겨 있다: 문 앞에서 8초를 버텨야 열린다 */\n if(w.dead&&player.x>jx(1640)&&!player.dead){const o=jbO;jbO+=dt;if(!o)toast("🔒 <b>문이 잠겨 있다!</b> 열릴 때까지 문 앞에서 버텨라",3000);if(Math.floor(jbO)>Math.floor(o)&&jbO<8){floater(player.x,player.y-92,"🔓 "+Math.floor(jbO/8*100)+"%","#ffd60a");beep(260+jbO*20,.05,"square",.03);}}else jbO=0;\n if(!(jbT>0))return;\n if(wanted>0){wanted=0;crimePoints=0;crimeLog={};standDownAll();jailMore(10);}\n'
      ' jbW-=dt;if(jbW<=0&&jbN<16){const a=police.filter(q=>q.prisonGuard&&!q.dead).length,k=Math.min(jbN?2:3,5-a,16-jbN);if(k>0){jbW=4.5;jbN+=k;for(let i=0;i<k;i++)police.push(guardUp(makePolice(jx(1690-i*50),jy(640+i%2*50)),"경찰"));}}\n'
      ' if(!w.dead&&(jbT-=dt)<=0){clearPrisonGuards();fixJailWall();jailMore(15);toast("🔕 경찰이 철창을 고치고 돌아갔다. 형량이 <b>15초</b> 늘었다",3600);}}\n'
      'function jailMore(n){if(trial)trial.base=Math.min(480,trial.base+n);else addSentence(n);}\n'
      'function guardUp(g,role){g.prisonGuard=true;g.role=role;g.hp=g.maxhp=Math.round(Math.max(180+player.level*28,player.maxhp*1.1));g._hitT=1;g._path=null;g._pathT=rand(0,.4);return g;}\n'
      'function clearPrisonGuards(){')
    R('g.prisonGuard=true;g.role="교도관";g.hp=g.maxhp=110+player.level*17;g._hitT=1;g._path=null;g._pathT=rand(0,.4);police.push(g);','police.push(guardUp(g,"교도관"));')
    R('const dmg=7+player.level*0.7;','const dmg=Math.max(11+player.level,player.maxhp*.075);')
    R('p.walk+=dt*Math.abs(v)*WALK_RATE;collidePrison(p,14);','p.walk+=dt*Math.abs(v)*WALK_RATE;(player.prison?collidePrison:collideJail)(p,14);')
    R('if(p.prisonGuard&&player.prison&&!isThrall(p)){','if(p.prisonGuard&&(player.prison||jhOn())&&!isThrall(p)){')
    R('function prisonSubdue(){','function prisonSubdue(){if(!player.prison){clearPrisonGuards();jbT=jbN=0;fixJailWall();jailPut();cam.x=player.x;cam.y=player.y;player.hp=Math.max(player.hp,player.maxhp*.4);jailMore(40);toast("👮 <b>경찰에게 제압당했다!</b><br>철창 안으로 끌려왔다 · 형량 +40초",5200);beep(150,.3,"square",.07);saveGame(true);return;}')
    R('player.jailed=false;if(trial){trial=null;clearCourtField();}','player.jailed=false;clearPrisonGuards();if(trial){trial=null;clearCourtField();}')
    R(' if(player.prison&&!player.jailed)leavePrison();\n if(!player.prison)return;',' if(player.prison&&!player.jailed)leavePrison();\n jailBreakTick(dt);if(!player.prison)return;')
    R('if(_prWave<=0&&_prSent<7){_prWave=18;const k=Math.max(0,Math.min(3,4-alive,7-_prSent));_prSent+=k;spawnPrisonGuards(k);} /* 한 번에 모두 7명까지 */','if(_prWave<=0&&_prSent<14){_prWave=9;const k=Math.max(0,Math.min(3,6-alive,14-_prSent));_prSent+=k;spawnPrisonGuards(k);} /* 한 번에 여섯, 모두 14명까지 */')
    R('   if(Math.random()<0.7){prisonKit.key=true;','   if(Math.random()<0.4){prisonKit.key=true;')
    R('"E 🗝 열쇠로 정문 열기",()=>{const loud=prisonAlarm>0||Math.random()<(prisonFree?0.6:0.2);prisonEscape("열쇠로 정문을 열고",loud);}','"E 🗝 열쇠로 정문 열기",()=>turnKey(()=>{const loud=prisonAlarm>0||Math.random()<(prisonFree?0.85:0.5);prisonEscape("열쇠로 정문을 열고",loud);})')
    R('"E 🗝 열쇠로 뒷문 열기",()=>{const loud=prisonAlarm>0||Math.random()<(prisonFree?0.6:0.2);prisonEscape("열쇠로 뒷문을 열고",loud);}','"E 🗝 열쇠로 뒷문 열기",()=>turnKey(()=>{const loud=prisonAlarm>0||Math.random()<(prisonFree?0.85:0.5);prisonEscape("열쇠로 뒷문을 열고",loud);})')
    R('if(prisonCopNear(230)&&Math.random()<0.6){prisonKit.spoon=false;','if(prisonCopNear(230)&&Math.random()<0.8){prisonKit.spoon=false;')
    R('prisonKit.dig=Math.min(100,prisonKit.dig+10);','prisonKit.dig=Math.min(100,prisonKit.dig+4);')
    R('if(p._openT>5){','if(p._openT>10){')
    R('const caught=prisonAlarm>0||Math.random()<0.5,','const caught=prisonAlarm>0||Math.random()<0.75,')
    R('/* ---- 유치장 간수: 지배하면','prisonGates().forEach(p=>toughDoor(p,.033));toughDoor(prisonCellDoor(),.1);\n/* ---- 유치장 간수: 지배하면')
    # 교도소 순찰·사이렌·수색과 붉은 경광등
    R('function clearPrisonGuards(){police=',open('prs.js').read()+'function clearPrisonGuards(){police=')
    R('p._path=clickPath(player.x,player.y,p);}\n let g=p._path&&p._path[0];','const T=prTarget(p);p._path=clickPath(T.x,T.y,p);}\n let g=p._path&&p._path[0];')
    R(' if(!g){p.vx=p.vy=0;p.face=Math.atan2(player.y-p.y,player.x-p.x);return;}\n const a=Math.atan2(g.y-p.y,g.x-p.x),v=(p.fearT>0?-70:128)',' if(!g){p.vx=p.vy=0;if(p._sp&&player.prison){p.face+=dt*2;p._spT=Math.min(p._spT,timeNow+1.2);}else p.face=Math.atan2(player.y-p.y,player.x-p.x);return;}\n const a=Math.atan2(g.y-p.y,g.x-p.x),v=(p.fearT>0?-70:p._sp&&player.prison?105:138)')
    R(' wakePrison();_prWave=0;_prSent=0;_prAdd=0;',' wakePrison();_prWave=0;_prSent=0;_prAdd=0;prSaw();')
    R('🚨 <b>비상벨이 울렸다!</b> "+why+"<br>교도관들이 달려온다. 잡히기 전에 나가라"','🚨 <b>사이렌이 울린다!</b> "+why+"<br>교도관들이 찾아다닌다. 숨거나 빠져나가라"')
    R('if(!inCell())prisonAlarm=12;','if(!inCell())prisonAlarm=timeNow-prSeen.t>PR_HIDE?0:12;')
    R('if(prisonAlarm<=0){prisonCalm();addSentence(15);','if(prisonAlarm<=0&&!inCell()){prisonCalm();toast("🔕 <b>사이렌이 멎었다.</b> 교도관들이 나를 놓치고 순찰로 돌아갔다",3800);}\n   else if(prisonAlarm<=0){prisonCalm();addSentence(15);')
    R('for(const g of prisonGates())if(!g.dead&&g.hp<g.maxhp){','for(const g of prisonGates())if(!g.dead&&g.hp<g.maxhp){if(g._lh!==g.hp){g._lh=g.hp;prSaw();}')
    R(' if(prisonFree)cd.keyed=false;\n',' prWatch(dt);\n if(prisonFree)cd.keyed=false;\n')
    R(' clearPrisonGuards();prisonAlarm=0;_prWave=0;_prAdd=0;prisonFree=false;prisonPhaseT=PRISON_LOCK;}',' clearPrisonGuards();prisonFolk.forEach(n=>{n._ko=0;n.hp=undefined;});prSus=0;prisonAlarm=0;_prWave=0;_prAdd=0;prisonFree=false;prisonPhaseT=PRISON_LOCK;}')
    R('return prisonFolk.some(n=>n.f.cop&&dist(n,player)<r);','return prisonFolk.some(n=>n.f.cop&&!n._ko&&dist(n,player)<r);')
    R(' prisonFolk.forEach(n=>{\n   const behind=',' prisonFolk.forEach(n=>{if(n._ko)return;\n   const behind=')
    R('const n=prisonFolk.filter(q=>dist(q,player)<66)','const n=prisonFolk.filter(q=>!q._ko&&dist(q,player)<66)')
    R('drawables.push({y:n.y,f:()=>{drawHuman(n,n.x,n.y,n.face,n.walk,Math.hypot(n.vx,n.vy)>8,0,0);','drawables.push({y:n.y,f:()=>{if(n._ko){koPose(n,()=>drawHuman(n,n.x,n.y,Math.PI/2,0,false,0,0));return;}drawHuman(n,n.x,n.y,n.face,n.walk,Math.hypot(n.vx,n.vy)>8,0,n.hurtT||0);')
    R('function koAttack(){\n','function koAttack(){\n if(player.prison&&player.jailed&&mode==="play"){prKo();return;}\n')
    R('   const polHits=police.filter(p=>!p.dead&&inArc(p));\n','   const polHits=police.filter(p=>!p.dead&&inArc(p));\n   if(player.prison)prCops().filter(inArc).forEach(n=>prHurt(n,dmg));\n')
    R(' if(!opts.enemiesOnly)skillDamageCars(cx,cy,radius,dmg,opts.power);',' if(!opts.enemiesOnly){skillDamageCars(cx,cy,radius,dmg,opts.power);prArea(cx,cy,radius,dmg);}')
    R(' const inside=!!(inInterior||inStation),o=inInterior?interiorReturn:inStation?surfaceReturn:player;let v=0,pan=0;',' if(player.jailed&&(player.prison?prisonAlarm>0:jbT>0&&jhOn()))return[.5,0,false]; /* 감옥 안 사이렌 */\n const inside=!!(inInterior||inStation),o=inInterior?interiorReturn:inStation?surfaceReturn:player;let v=0,pan=0;')
    R(' if(!inStation&&(!inInterior||zOut)&&!player.prison&&!courtZ&&!jhOn()&&weather==="rain"){',' prSiren();\n if(!inStation&&(!inInterior||zOut)&&!player.prison&&!courtZ&&!jhOn()&&weather==="rain"){')
    R("🚨 비상벨</b>","🚨 사이렌</b>")
    R('허리춤 열쇠가 보여. 앞에서는 절대 안 돼."','허리춤 열쇠가 보여. 뒤에서 기절시켜도 되고. 앞에서는 절대 안 돼."')
    R('순찰 교도관 뒤에서 열쇠 훔치기,','순찰 교도관 뒤에서 열쇠를 훔치거나 <b>기절</b>시켜 빼앗기,')
    # ===== 현금 수송차, 교도소 사이렌 소리 =====
    R(' wreck:{name:"레카차"',' cash1:{name:"소형 현금 수송차",r:[0,0,101,190],img:"car-cash1-v1.webp"},\n cash2:{name:"중형 현금 수송차",r:[0,0,114,255],img:"car-cash2-v1.webp"},\n cash3:{name:"장갑 현금 수송차",r:[0,0,115,258],img:"car-cash3-v1.webp"},\n cash4:{name:"대형 현금 수송차",r:[0,0,126,301],img:"car-cash4-v1.webp"},'+'\n wreck:{name:"레카차"')
    R('function tickGangCars(dt){',open('cash.js').read()+'function tickGangCars(dt){')
    R('tickGangCars(dt);tickBank(dt);','tickGangCars(dt);cashTick(dt);tickBank(dt);')
    R('function carMaxHp(c){','function carMaxHp(c){if(c.cash)return cashHp(c.cash);')
    R('return 0;if(c.dead||c.burning)return 5;','return 0;if(c.dead&&c.cash)return 4;if(c.dead||c.burning)return 5;')
    R('  if(!c.traffic||c.dead||!c.lane||c.gang)continue;','  if(!c.traffic||c.dead||!c.lane||c.gang||c.cash)continue;')
    R('if(c.traffic&&!c.dead&&!c.gang&&dist(c,player)>900)','if(c.traffic&&!c.dead&&!c.gang&&!c.cash&&dist(c,player)>900)')
    R(' if(c===player.inCar&&opts.byPlayer)return false;',' if(c.cash){if(!opts.byPlayer)dmg*=.1;else{if(opts.col)dmg*=(590+50*player.level)/640;cashHurt(c,dmg);}}\n if(c===player.inCar&&opts.byPlayer)return false;')
    R(' if(c.dead||c.burning||toughCar(c))return; /* 내 부가티는',' if(c.cash&&!c.dead){cashBurst(c);return;}\n if(c.dead||c.burning||toughCar(c))return; /* 내 부가티는')
    R('for(const c of cars){if(c.dead||c.burning||c.kind==="amb"||','for(const c of cars){if(c.dead||c.burning||c.cash||c.kind==="amb"||')
    R('function enterCar(c){\n','function enterCar(c){\n if(c.cash)return;\n')
    R('function updateGuard(e,d,t,dt,finish){\n','function updateGuard(e,d,t,dt,finish){\n if(e._cg){cashGuard(e,t,dt,finish);return;}\n')
    R('function guardHit(e,src,by){\n','function guardHit(e,src,by){\n if(e._cg){if(!isThrall(e)&&e.hp>0){if(by||src===player||isThrall(src))e._foe=player;else if(!e._foe&&src&&!src.dead&&enemies.includes(src))e._foe=src;}return;}\n')
    R('function guardDown(e,mine){','function guardDown(e,mine){if(e._cg)return;')
    R('const guardsNear=m=>enemies.some(e=>e.sub==="guard"&&','const guardsNear=m=>enemies.some(e=>e.sub==="guard"&&!e._cg&&')
    R('f:()=>{drawCar(c);if(c.shineT>timeNow)carShine(c);}});});','f:()=>{drawCar(c);if(c.shineT>timeNow)carShine(c);if(c.cash){drawCashCrew(c);drawCashBar(c);}}});});\n if(!inInterior&&!inStation)cashBags.forEach(b=>{if(inView(b.x,b.y,40))drawables.push({y:b.y,f:()=>drawCashBag(b)});});')
    R('if(q.owned&&!q.dead&&q!==player.inCar)mapDot(c,X(q.x),Y(q.y),5,"#2f9e55");});','if(q.owned&&!q.dead&&q!==player.inCar)mapDot(c,X(q.x),Y(q.y),5,"#2f9e55");});mapCash(c,X,Y,5,true);')
    R(' /* 내 것 */\n',' mapCash(c,X,Y,4.4*u);\n /* 내 것 */\n')
    R('function startNewGame(){','function startNewGame(){cashBags=[];cashT=rand(100,200);')
    R(' if(player.jailed&&(player.prison?prisonAlarm>0:jbT>0&&jhOn()))return[.5,0,false]; /* 감옥 안 사이렌 */\n','')
    R('function sirenTick(quiet){\n',open('jsir.js').read()+'function sirenTick(quiet){jSirTick(quiet);\n')
    # ===== 재판: 혐의·증거·변호사, 큰 법정 =====
    R('function releaseFromJail(){',open('court.js').read()+'function releaseFromJail(){')
    R('  qs:shuffleArr(TRIAL_QS.map((q,i)=>i)).slice(0,3).map(i=>({i,o:shuffleArr([0,1,2])})),openT:1.6};','  max:0,cut:0,openT:1.6};trial.qs=trialMake(trial.charges);')
    R(' pro:{icon:"👔",name:"변호사 선임"',' gov:{icon:"📘",name:"국선 변호사",bonus:0,fee:()=>0,ds:"무료 · 증거를 가끔 막아 준다 · 가끔 A급, 아주 드물게 S급이 온다"},\n pro:{icon:"👔",name:"변호사 선임"')
    R('ds:"나쁜 답을 하나 알려준다 · 판결에 조금 유리"','ds:"증거를 자주 막아 준다 · 판결에 조금 유리"')
    R('ds:"가장 좋은 답을 알려준다 · 판결에 많이 유리"','ds:"증거를 거의 다 막고 좋은 답도 알려준다"')
    R('t.lawyer=t.lawyer||"none";t.step=3;finishTrial();','t.lawyer=t.lawyer||"none";t.step=t.qs.length;finishTrial();')
    R('t.lawyer="none";t.step=3;t.plea=true;','t.lawyer="none";t.step=t.qs.length;t.plea=true;')
    R('data-nk="5" id="trRig"><b>5</b>','data-nk="8" id="trRig"><b>8</b>')
    a=s.index(' if(t.step>=3){finishTrial();return;}');b=s.index('function finishTrial(){',a);s=s[:a]+' if(t.step>=t.qs.length){finishTrial();return;}\n trialAsk(t);}\n'+s[b:]
    R('v=t.score+LAWYERS[t.lawyer].bonus','v=trialSc(t)+LAWYERS[t.lawyer].bonus')
    R('Math.round(t.base*(1-clamp(v,0,3)*0.12))','Math.round(t.base*(1-clamp(v,0,3)*0.12-(t.cut||0)))')
    R('const cut=clamp(v,0,3)*0.12;','const cut=clamp(v,0,3)*0.12+(t.cut||0);')
    R('Array.isArray(t.qs)||t.qs.length!==3||!Array.isArray(t.charges))return;','Array.isArray(t.charges))return;')if 0 else R('!Array.isArray(t.qs)||t.qs.length!==3||!Array.isArray(t.charges))return;','!Array.isArray(t.charges))return;')
    R(' if(!t.qs.every(q=>q&&TRIAL_QS[q.i]&&Array.isArray(q.o)&&[0,1,2].every(x=>q.o.includes(x))))return;\n','')
    R('step:clamp(t.step|0,0,3),score:clamp(t.score|0,0,6),last:"",qs:t.qs,openT:1};}','step:0,score:0,max:0,cut:0,last:"",openT:1};\n if(!trial.charges.length)trial.charges=[["소란",1]];\n if(Array.isArray(t.qs)&&t.qs.length>2&&t.qs.length<16&&t.qs.every(q=>trialQOk(trial,q))){trial.qs=t.qs;trial.step=clamp(t.step|0,0,t.qs.length);trial.max=clamp(t.max|0,0,32);trial.score=clamp(t.score|0,0,trial.max);trial.cut=clamp(+t.cut||0,0,.3);}\n else trial.qs=trialMake(trial.charges);}')
    R('function trialPanel(html){','function trialPanel(html,n){')
    R('aria-label="닫기">✕</button><h2>⚖️ 재판</h2>\'+html);\n $("uiPanel").classList.add("trialField");','aria-label="닫기">✕</button>\'+(n?\'<i class="ctNo">⚖️ \'+n+"</i>":"")+html);\n $("uiPanel").classList.add("trialField");$("uiCard").scrollTop=0;')
    R("trialPanel('<div class=\"sk\">🕴 검사: “피고인을 ","t.who=\"검사\";trialPanel('<div class=\"sk\">🕴 검사: “피고인을 ")
    R(" trialPanel('<div class=\"taskBox\"><b>🧑‍⚖️ 판결: '+title"," t.who=\"판사\";trialPanel('<div class=\"taskBox\"><b>🧑‍⚖️ 판결: '+title")
    R(" const c=citizens.find(q=>q.npcId===courtNpc(t,id)&&!q.dead);if(!c)return;\n"," const c=citizens.find(q=>q.npcId===courtNpc(t,id)&&!q.dead);if(!c)return;\n")
    # 화면: 크게 보이고 말하는 사람을 따라간다
    a=s.index(' if(window.courtZ)PIX=');b=s.index('\n',a);s=s[:a]+' if(window.courtZ)PIX=Math.max(1.5,Math.round((VW<640?1.35:VH<520?1.3:clamp(Math.min(VW/640,VH*.72/290),1.3,2.2))*DPR*BLOCK*2)/2); /* 법정은 크게, 말하는 사람을 따라간다 */'+s[b:]
    a=s.index('   if(!_cc||timeNow-_ccT>.2){_ccT=timeNow;const q=$("uiCard")');b=s.index('   return _cc;}',a)
    s=s[:a]+'''   if(!_cc||timeNow-_ccT>.2){_ccT=timeNow;const q=$("uiCard").getBoundingClientRect(),w=$("wrap").getBoundingClientRect(),top=Math.max(80,(q.top-w.top)*VH/w.height)/ZOOM,W0=trial&&CT_WHO[trial.who]||CT_WHO["판사"],M=8;
     _cc={x:hw*2>=COURT.w+M*2?cX(750):clamp(cX(W0[0]),COURT.x-M+hw,COURT.x+COURT.w+M-hw),y:(top>=COURT.h+M*2?cY(490)-top/2:clamp(cY(W0[1])-top*.52,COURT.y-M,COURT.y+COURT.h+M-top))+hh};}
'''+s[b:]
    R('#uiPanel.trialField{pointer-events:none;background:none;align-items:flex-start}','#uiPanel.trialField{pointer-events:none;background:none;align-items:flex-end;padding:6px 8px max(6px,env(safe-area-inset-bottom,0px))}')
    R('#uiPanel.trialField #uiCard{pointer-events:auto;width:min(560px,94vw);max-height:48dvh;margin-left:auto}','''#uiPanel.trialField #uiCard{pointer-events:auto;width:min(900px,100%);max-height:46dvh;margin:0 auto;padding:9px 12px;background:rgba(18,14,12,.86);box-sizing:border-box}
#uiPanel.trialField .panelX{float:right;margin:-3px -4px 0 8px;width:30px;height:30px;min-width:0;min-height:0;font-size:14px;padding:0}.ctNo{float:right;font-style:normal;font-size:12px;opacity:.75;margin:4px 0 0 8px}
.ctLine{font-size:15px;line-height:1.45;margin:0 0 7px}.ctLine>small{display:block;opacity:.75;font-size:12px}.ctEvi{display:inline-block;margin:0 7px 2px 0;padding:1px 8px;background:#f3e3b5;color:#3a2812;border:2px solid #b98a3d;font-weight:bold;font-size:13px}
#uiPanel.trialField .ctAns{display:grid;gap:5px;clear:both}#uiPanel.trialField .dBtn{margin:0 0 5px;padding:8px 10px;font-size:14px;min-height:0}#uiPanel.trialField .ctAns .dBtn{margin:0}#uiPanel.trialField .sk{margin:0 0 7px;font-size:13.5px}
@media(min-width:641px){#uiPanel.trialField .ctAns{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}}
@media(max-height:520px){#uiPanel.trialField #uiCard{padding:7px 10px;max-height:56dvh}#uiPanel.trialField .dBtn{padding:6px 8px;font-size:12.5px;line-height:1.3}#uiPanel.trialField .dBtn small{font-size:11px}.ctLine{font-size:14px;margin-bottom:5px}#uiPanel.trialField .sk{font-size:12.5px;line-height:1.35;margin-bottom:5px}}
#wrap.incourt:has(#uiPanel.trialField) :is(#touch,#stickZone,#objective,#objectiveMini,#skillBar,#prompt,#hud,#minimap,#btnHome,#btnMenu,#topBtns,#saveTag,#sentence,#btnGm){visibility:hidden!important}''')
    R('@media(orientation:landscape) and (max-width:1100px){#uiPanel.trialField #uiCard{width:min(430px,50vw)}}\n','')
    R('@media(min-width:1101px){#uiPanel.trialField #uiCard{width:min(520px,42vw)}}\n','')
    R('변호사를 선임할지 고르고 질문 3개에 답하면','변호사를 고르고(국선 변호사는 무료) 검사가 묻는 혐의와 증거에 답하면')
    R("누구와 함께 재판을 받을까?</div>'+rigBtn()+","누구와 함께 재판을 받을까?</div><div class=\"ctAns\">'+rigBtn()+")
    R("    courtBtns(t));bindCourtBtns();\n   $(\"trPlea\")","    courtBtns(t)+'</div>');bindCourtBtns();\n   $(\"trPlea\")")
    # ===== 별 개수로 정하는 형량: 4개 3분, 5개 5분, 6개 10분, 7개 20분 =====
    R('function addSentence(n){sentenceT=Math.min(600,sentenceT+n);','const JAIL_STAR={4:360,5:600,6:1200,7:2400},JAIL_MAX=3600,koT=n=>{n=Math.ceil(n);const m=Math.floor(n/60),q=n%60;return m?m+"분"+(q?" "+q+"초":""):q+"초";};\nfunction addSentence(n){sentenceT=Math.min(JAIL_MAX,sentenceT+n);')
    R('Math.min(480,Math.round(clamp(60+pts*4,90,300))+extraSentence)','Math.min(JAIL_MAX,(JAIL_STAR[st]||Math.round(clamp(60+pts*4,60,150)*2))+extraSentence)')
    R('trial.base=Math.min(480,trial.base+n)','trial.base=Math.min(JAIL_MAX,trial.base+n)')
    R('base:clamp(+t.base||6,5,480)','base:clamp(+t.base||6,5,JAIL_MAX)')
    R('다음에 잡히면 구형 +25초','다음에 잡히면 구형 +1분')
    R("징역 <b>'+t.base+'초</b>를 구형합니다","징역 <b>'+koT(t.base)+'</b>'+(t.base%60?'를':'을')+' 구형합니다")
    R("줄어든 '+Math.round(t.base*.9)+'초</small>","줄어든 '+koT(Math.round(t.base*.9))+'</small>")
    R('징역 "+t.base+"초로 줄었다','징역 "+koT(t.base)+"로 줄었다')
    R('title="⛓ 징역 "+sentenceT+"초"','title="⛓ 징역 "+koT(sentenceT)',2)
    R('"구형 "+t.base+"초에서 조금','"구형 "+koT(t.base)+"에서 조금')
    R("<small>징역 '+jt+'초</small>","<small>징역 '+koT(jt)+'</small>")
    R('const sN=Math.ceil(sentenceT)+"초"','const sN=koT(sentenceT)')
    R('(남은 형량 "+Math.ceil(sentenceT)+"초)"','(남은 형량 "+koT(sentenceT)+")"',2)
    # ===== 국선 변호사 김병구 =====
    R('function courtNpc(t,id){return id==="lawyer"&&t.topLaw?"lawyer2":id;}','function courtNpc(t,id){return id!=="lawyer"?id:t.lawyer==="gov"?t.ace===2?"lawyer01":t.ace?"lawyer00":"lawyer0":t.lawyer==="mine"&&thrallIn("lawyer")?thrallIn("lawyer").t.npcId:proOf(t)?proOf(t).npc:t.topLaw?"lawyer2":id;}')
    R('그만큼 비싸긴 합니다만."}\n];','그만큼 비싸긴 합니다만."},\n {id:"lawyer0",name:"변호사 김병구",role:"하급 국선 변호사",sprite:"cit1",fk:"byeonggu",x:2005,y:1660,flavor:"저, 저기… 국, 국선 변호사 김병구입니다. 도, 돈은 안 받습니다. 저, 정말이에요."},\n {id:"lawyer00",name:"변호사 나태호",role:"20년차 국선 변호사",sprite:"cit1",fk:"taeho",x:2005,y:1060,flavor:"하아… 국선만 이십 년째요. 상담은 짧게 합시다. 서 있는 것도 귀찮으니까."},\n {id:"lawyer01",name:"변호사 강인혜",role:"A급 국선 변호사",sprite:"cit5",fk:"inhye",x:2005,y:1420,flavor:"안녕하세요! 국선 변호사 강인혜예요. 혹시 제 가방 못 보셨… 아, 들고 있네요!"},\n {id:"lawyer03",name:"변호사 문지호",role:"신입 변호사",sprite:"cit6",fk:"jiho",x:2060,y:1480,flavor:"안녕하세요, 변호사 문지호입니다. 힘든 일 있으시면 편하게 말씀하세요."},\n {id:"lawyer04",name:"변호사 한도윤",role:"논리파 변호사",sprite:"cit1",fk:"doyun",x:2060,y:1240,flavor:"한도윤입니다. 결론부터 말씀해 주시면 서로 시간을 아낄 수 있습니다."},\n {id:"lawyer05",name:"변호사 백서린",role:"승률 높은 변호사",sprite:"cit5",fk:"seorin",x:2060,y:1120,flavor:"백서린이에요. 저를 찾는 분들은 대개 급하시던데… 당신은 어느 쪽이에요?"},\n {id:"lawyer06",name:"변호사 권무혁",role:"전설의 변호사",sprite:"cit4",fk:"muhyeok",x:2060,y:1360,flavor:"권무혁일세. 내 이름을 처음 듣는다면, 그만큼 착하게 살았다는 뜻이겠지."}\n];')
    R('if(n.fix)knDress(c,n.fix);','if(n.fix)knDress(c,n.fix);if(n.fk)fkSet(c,n.fk);')
    R('FOLK8["n-robber2"].v=2;','FOLK8["n-robber2"].v=2;FOLK8["n-byeonggu"]={im:null,w:236,h:300,tall:272,base:9,n:1,a8:0,rows:FK_ROWS,at:FK_ROWS.map((_,i)=>[[0,i*300,236,300,0,0]])};FOLK8["n-taeho"]={...FOLK8["n-byeonggu"],tall:266};FOLK8["n-inhye"]={...FOLK8["n-byeonggu"],tall:262};FW_NONE.push("n-byeonggu","n-taeho","n-inhye");["jiho","doyun","seorin","muhyeok"].forEach(n=>{FOLK8["n-"+n]={...FOLK8["n-byeonggu"],tall:266};FW_NONE.push("n-"+n);});')
    R('function talkLines(c,topic){','''const BG_SAY=["저, 저기… 지, 지금 맡은 사건이 여, 여든일곱 건이에요. 오, 오늘 아침에 세 건이 더 왔어요.","어, 어제도 사무실에서 잤습니다. 서, 서류가 이불이에요. 새, 생각보다 따뜻합니다.","제, 제가 말은 더듬어도 기, 기록은 끝까지 읽습니다. 하, 한 장도 안 빼고요.","수, 수임료요? 저, 저는 안 받습니다. 나, 나라에서 조금 나와요. 저, 정말 조금…","이, 이겨 본 적이요? 이, 있습니다! 하, 한 번… 아, 아니, 두 번이요.","서, 서정혁 선배님은 양복이 참 비싸 보이죠. 저, 저는 이 양복 하나로 오 년째입니다.","재, 재판이 있으면 부르세요. 떠, 떨리긴 해도 도, 도망은 안 갑니다."];
const TH_SAY=["재판이요? 다 거기서 거기예요. 기록 첫 장만 보면 끝이 보입니다.","로펌에서 오라고는 하죠. 근데 출근이 아홉 시래요. 안 갑니다.","이긴 횟수요? 안 셉니다. 세는 게 더 귀찮아서.","병구요? 애는 착해요. 서류를 다 읽는 게 문제지. 중요한 건 한 장인데.","제가 배당될 일은 거의 없을 겁니다. 순번표를 자꾸 뒤로 넣거든요.","커피나 한 잔 합시다. 아, 가지러 가기 귀찮네. 됐습니다."];
const IH_SAY=["오늘 법원에 비둘기가 들어왔거든요? 제가 변호해 줬어요. 무죄로 날아갔어요!","법전으로 라면 냄비 받치면 안 되는 거 아시죠? 저는 어제 알았어요.","재판 들어가기 전에 꼭 젤리를 하나 먹어요. 곰 모양은 미안해서 못 먹고요.","이의 있습니다! …아, 습관이에요. 편의점에서도 가끔 해요.","병구 선배 서류요? 제가 들어 드리려다 다 쏟았어요. 순서는… 비밀이에요.","엉뚱하다는 말은 많이 듣는데요, 재판에서는 꽤 잘해요. 진짜예요!","태호 선배님은 의자만 보이면 앉아요. 의자가 선배님을 부르나 봐요."];
function talkLines(c,topic){if(c.npcId==="lawyer01")return topic==="daily"?pick(IH_SAY):pick(["있잖아요! ","아, 그거요! ","비밀인데요… "])+talkLines0(c,topic);if(c.npcId==="lawyer00")return topic==="daily"?pick(TH_SAY):"하아… "+talkLines0(c,topic);if(c.npcId!=="lawyer0")return talkLines0(c,topic);return topic==="daily"?pick(BG_SAY):stut(talkLines0(c,topic));}
function talkLines0(c,topic){''')
    R('["판사","검사","변호사","할머니"]','["판사","검사","변호사","국선","할머니"]')
    R(' c.courtSit={face:q[2]};c.sit={face:q[2]};}',' c.courtSit={face:q[2],up:id==="lawyer"&&!!c.fk};c.sit=c.courtSit.up?null:{face:q[2]};if(!c.sit)c.y-=14;} /* 국선 변호사는 서 있다 */')
    R('||!!c.courtSit;','||!!c.courtSit&&!c.courtSit.up;')
    R('c.sit={face:c.courtSit.face};return;}','c.sit=c.courtSit.up?null:{face:c.courtSit.face};return;}')
    R('player.money-=fee;t.lawyer=k;','player.money-=fee;t.lawyer=k;if(k==="gov"){t.ace=govRoll();t.last=t.ace===2?"🌼 A급! 강인혜가 뛰어오다 문턱에 걸릴 뻔하고 활짝 웃었다":t.ace?"🎉 S급 당첨! 20년차 국선 변호사 나태호가 하품을 하며 들어왔다":"📄 김병구가 서류를 잔뜩 안고 뛰어 들어왔다";}')
    R('+LAWYERS[t.lawyer].bonus','+LAWYERS[t.lawyer].bonus+(t.ace===2?1:t.ace?2:0)+(proOf(t)?proOf(t).b:0)')
    R(' if(!trial.charges.length)',' trial.pr=Object.prototype.hasOwnProperty.call(PRO_LAW,t.pr)?t.pr:null;trial.ace=trial.lawyer==="gov"?t.ace===2?2:t.ace?1:0:0;if(!trial.charges.length)')
    # ===== 국선 변호사 직접 대화 · 번호 =====
    R('const mnKey=e=>{if(!e)return null;',open('lawtalk.js','r').read()+'const mnKey=e=>{if(!e)return null;if(e.npcId&&LAWT[e.npcId])return lwKey(e.npcId);')
    R(' if(a[0]==="s"){const z=bizGet(a[1])',' {const D=lwOf(K);if(D)return{n:D.n,tn:D.n,kn:1,law:1,j:D.j,a:D.a,p:D.p,b:-1,bn:"선배님",fk:D.fk,up:citizens.some(c=>c.npcId===a[2]&&!c.dead),tier:0};}\n if(a[0]==="s"){const z=bizGet(a[1])')
    R('const mnFace=(I,z)=>I.c?','const mnFace=(I,z)=>I.fk?\'<div style="flex:0 0 \'+z+\'px;height:\'+z+\'px;border-radius:50%;background:#2a2230 url(assets/folk8-n-\'+I.fk+\'-v1.webp) 50% 0/150% auto no-repeat"></div>\':I.c?')
    R('function mnSay(K,k,o){const I=mnI(K),L=String((MT[k]||MT.unk)[I.p]).split("|")','function mnSay(K,k,o){const I=mnI(K),D=lwOf(K),L=String(D&&D[k]&&k.length>1&&typeof D[k]==="string"?D[k]:(MT[k]||MT.unk)[I.p]).split("|")')
    R('mnL[K]=t;return mnFill(I,t,o);}','mnL[K]=t;{const r=mnFill(I,t,o);return K==="s:law:lawyer0"?stut(r):r;}}')
    R('{const r=phRude(t);if(r)return mnInsult(K,r,live,e);}','{const r=phRude(t);if(r)return mnInsult(K,r,live,e);}if(I.law){const r=lwRead(K,t,say);if(r)return r;}')
    R(' if(rel){const m=mnMsg(raw);',' if(rel&&!I.law){const m=mnMsg(raw);')
    R('J.m?["따라와","순찰해","돌아와","힘들지 않아?"]:','J.law?["변호해 줄 수 있어?","재판 비결 알려 줘",p.o?"뭐 해?":"번호 알려 줘"]:J.m?["따라와","순찰해","돌아와","힘들지 않아?"]:')
    R('+sec("가게 사람",A.filter(k=>k[0]==="s"))','+sec("변호사",A.filter(lwOf))+sec("가게 사람",A.filter(k=>k[0]==="s"&&!lwOf(k)))')
    R('if(I.shop)return I.sh;const id=K.slice(2)','if(I.shop)return I.sh;if(I.law)return"법원 근처";const id=K.slice(2)')
    R('''    '<button class="dBtn" data-talk="daily">💬 일상 이야기</button>'+''','''    (LAWT[c.npcId]?'<button class="dBtn" id="lwT">✏️ 직접 말하기</button>':'')+
    '<button class="dBtn" data-talk="daily">💬 일상 이야기</button>'+''')
    R('   knFace(c,$("knF"));$("uiClose").onclick=closePanel;','   knFace(c,$("knF"));$("uiClose").onclick=closePanel;if($("lwT"))$("lwT").onclick=()=>openMan(lwKey(c.npcId),true,c);')
    # ===== 돈 받는 변호사 고르기 =====
    R('(id==="lawyer"&&s.t.npcId==="lawyer2")','(id==="lawyer"&&/^lawyer\\d/.test(s.t.npcId||""))')
    R('LAW_HELP[t&&t.npcId==="lawyer2"?"lawyer":t&&t.npcId]','LAW_HELP[t&&/^lawyer\\d/.test(t.npcId||"")?"lawyer":t&&t.npcId]')
    R('ds:"증거를 자주 막아 준다 · 판결에 조금 유리"','ds:"문지호부터 진 적 없는 권무혁까지 고른다"')
    R("fee=Math.round(l.fee(t.stars)*rlCut(\"law\")),no=player.money<fee;","fee=Math.round(l.fee(t.stars)*(k===\"pro\"?PRO_LAW.jiho.fee:1)*rlCut(\"law\")),no=player.money<fee;")
    R("(fee?fee.toLocaleString()+\"원 · \":\"\")+(no?\"돈이 부족하다\":l.ds)","(fee?fee.toLocaleString()+\"원\"+(k===\"pro\"?\"부터\":\"\")+\" · \":\"\")+(no?\"돈이 부족하다\":l.ds)")
    R('const k=b.dataset.lw,fee=','const k=b.dataset.lw;if(k==="pro"){proPick(t);return;}const fee=')
    R('function openTrial(){\n const t=trial;','''function proPick(t){const K=Object.keys(PRO_LAW),F=p=>Math.round(LAWYERS.pro.fee(t.stars)*p.fee*rlCut("law"));if(trial!==t||t.lawyer)return;
 trialPanel('<div class="sk">👔 어느 변호사를 부를까? · 💰 '+player.money.toLocaleString()+'원</div><div class="ctAns">'+K.map((k,i)=>{const p=PRO_LAW[k],f=F(p),no=player.money<f;
  return'<button class="dBtn gold" data-nk="'+(i+1)+'" data-pl="'+k+'"'+(no?" disabled":"")+'><b>'+(i+1)+'</b> '+p.n+' <small>'+f.toLocaleString()+'원 · 방어 '+Math.round(p.def*100)+'% · '+(no?"돈이 부족하다":p.ds)+'</small></button>';}).join("")+
  '<button class="dBtn" data-nk="6" id="plBk"><b>6</b> ← 다시 고르기</button></div>');$("plBk").onclick=openTrial;
 $("uiCard").querySelectorAll("[data-pl]").forEach(b=>b.onclick=()=>{const k=b.dataset.pl,f=F(PRO_LAW[k]);if(trial!==t||t.lawyer||player.money<f)return;
  player.money-=f;t.lawyer="pro";t.pr=k;t.topLaw=false;t.last="👔 "+PRO_LAW[k].n+" 변호사가 옆자리에 섰다";beep(660,.12,"triangle",.05);updateHUD();saveGame(false);openTrial();});}
function openTrial(){
 const t=trial;''')
    R('(300000+t.base*20000)','(300000+t.base*10000)') # 형은 두 배, 벌금은 그대로
    # ===== 전과 · 교도소에서 할 일 =====
    R('let prisonMealT=0,',open('prwork.js','r').read()+'let prisonMealT=0,')
    R('clamp(60+pts*4,60,150)*2))+extraSentence)','clamp(60+pts*4,60,150)*2))*REC_X[recN()]+extraSentence)')
    R('last:pros?"👑 검사가 구형을 절반으로 낮췄다":""','last:(pros?"👑 검사가 구형을 절반으로 낮췄다":"")+(recN()?(pros?" · ":"")+"📋 "+recTx(recN())+" · 형이 "+REC_X[recN()]+"배":"")')
    R('Math.round(t.base*.9));extraSentence=0;trial=null;enterPrison();','Math.round(t.base*.9));extraSentence=0;trial=null;recAdd();enterPrison();')
    R('Math.round(t.base*(1-cut)));extraSentence=0;trial=null;enterPrison();','Math.round(t.base*(1-cut)));extraSentence=0;trial=null;recAdd();enterPrison();')
    R('형을 10% 줄였다.";}','형을 10% 줄였다. <b>"+recTx(recN())+"</b>이 됐다.";}')
    R('얌전히 형기를 채우거나, 탈옥할 방법을 찾아야 한다.";}','일을 해서 형을 줄이거나, 탈옥할 방법을 찾아야 한다. <b>"+recTx(recN())+"</b>이 됐다.";}')
    R('원을 돌려받고 풀려났다.";}','원을 돌려받고 풀려났다."+(t.lawyer==="pro"&&t.pr==="muhyeok"&&recN()?(story.rec=recN()-1,"<br>🥂 권무혁이 예전 기록까지 뒤져 <b>전과 하나</b>를 지웠다."):"");}')
    R('jh:clamp(+d.jh||0,0,240)','rec:clamp(d.rec|0,0,3),rt:clamp(+d.rt||0,0,1440),jh:clamp(+d.jh||0,0,240)')
    R(' if(player.jailed)_prNotice=0;',' recTick(dt);if(player.jailed)_prNotice=0;')
    R('else if(!inCell()){toCell();addSentence(10);','else if(!inCell()&&!pwBusy()){toCell();addSentence(10);')
    R('if(prisonFree&&prisonPhaseT<20&&!cd._warn){cd._warn=true;if(!inCell())','if(prisonFree&&prisonPhaseT<20&&!cd._warn){cd._warn=true;if(!inCell()&&!pwBusy())')
    R('초 동안 밥을 먹거나 청소할 수 있다','초 동안 일·농구·식사를 할 수 있다')
    R(' prWatch(dt);\n if(prisonFree)cd.keyed',' prWatch(dt);pwTick(dt);\n if(prisonFree)cd.keyed')
    R(' const dug=near(DIG_AT[0]',' {const w=pwAct();if(w)return w;}\n const dug=near(DIG_AT[0]')
    R(' if(player.prisonSleep)return{label:"E 일어나기"',' if(PW)return pwAct();if(player.prisonSleep)return{label:"E 일어나기"')
    R('if(prisonFree||inCell()){prSus=0;return;}','if(prisonFree||inCell()||pwBusy()){prSus=0;return;}')
    R(' floaters.forEach(f=>{if(!inView(f.x,f.y,40))return;',' pwDraw();floaters.forEach(f=>{if(!inView(f.x,f.y,40))return;')
    R('dig:clamp(+k.dig||0,0,100)}','dig:clamp(+k.dig||0,0,100),wk:clamp(k.wk|0,0,3600),pl:k.pl?1:0,vi:k.vi?1:0}')
    R('function shortAct(label){','function shortAct(label){const pw=/지금!/.test(label)?"지금!":/주방 일|빨래하기|상자 나르기|의자 만들기/.test(label)?"일하기":/농구 하기/.test(label)?"농구":/반성문/.test(label)?"반성문":/면회 부르기/.test(label)?"면회":/치료받기/.test(label)?"치료":"";if(pw)return pw;')
    R('fee:st=>3000000*Math.max(1,st)','fee:st=>500000*Math.max(1,st)');R('fee:st=>30000000*Math.max(1,st)','fee:st=>5000000*Math.max(1,st)') # 변호사 값 내림
    R('if(WK)folkWalk(F,e,row,s,walk);else cell8(F,f,row,-w/2,0,w,h);','if(WK)folkWalk(F,e,row,s,walk);else if(F.ax&&e._kf>=0)akDraw(e,F,row,w,h);else cell8(F,f,row,-w/2,0,w,h);')
    R('"ic-2":{solo:1,name:"피용구",age:26,title:"흑조파 행동대원",tier:3,hello:"어… 길 막지 말아 줄래요?",nm:"피용구요. 형님들은 그냥 용구라고 불러요.",say:["서울은 차가 너무 많아. 항구가 편한데.","형님 뒤에 서 있는 게 제 일입니다. 다리 아파요.","한강파 애들은 정장 입고 안 더운가?"]}','"ic-2":{solo:1,name:"양대",age:33,title:"흑조파 왼팔",tier:4,hello:"뭐야. 눈을 왜 그렇게 떠?",nm:"양대. 두 번 말 안 한다.",say:["머리 쓰는 건 유성락이 하고, 난 부수는 거 한다.","말로 하면 안 듣잖아. 그럼 내가 가는 거지.","아, 짜증 나게 하지 마라. 나 진짜 욱한다.","문? 그런 건 열라고 있는 게 아니라 부수라고 있는 거야."]}')
    R('"st-c2":{title:"흑조파 행동대원",','"st-c2":{title:"흑조파 왼팔",')
    # 흑조파 세 사람의 말투
    R('const lwKey=id=>',open('ictalk.js','r').read()+'const lwKey=id=>')
    R('function mnSay(K,k,o){const I=mnI(K),D=lwOf(K),','function mnSay(K,k,o){const I=mnI(K),D=lwOf(K)||ICT[K],')
    R('e.npcId==="ic-boss"?"오늘 집에 못 간다":"형님, 이놈 보십시오!","#ff8fa3")','icGo(e,foe),"#ff8fa3")')
    R('"도망가라. 또 보자"','"도망가라. 이자는 는다"')
    R('hello:"…용건만 말해.",nm:"유성락.",say:["형님 말씀이 곧 법이다. 두 번 묻지 않는다.","떠드는 놈치고 오래 버티는 놈 못 봤다.","돈을 빌렸으면 갚아. 안 갚으면 내가 간다.","무기는 안 쓴다. 필요 없으니까."]','hello:"뭐니. 돈은 갖고 왔니.",nm:"유성락이다. 형님 오른팔이다.",say:["형님 말씀이 곧 법이다. 두 번 묻지 마라.","떠드는 놈치고 오래 버티는 놈 못 봤다.","빌릴 때는 다들 웃는다. 갚을 때 웃는 놈은 없더라.","무기? 그런 거 왜 드니. 손이 있는데.","양대 저놈은 눈 떼면 사고 친다. 네가 먼저 피해라."]')
    R('"머리 쓰는 건 유성락이 하고, 난 부수는 거 한다."','"머리 쓰는 건 성락이 형이 하고, 난 부수는 거 한다."')
    R('"인천 항구에 들어오는 배는 전부 내 허락을 받는다."','"사람은 거짓말을 한다. 장부는 안 하지.","성락이는 내 말을 듣고, 양대는 성락이 말을 듣는다. 가끔은 안 듣고.","인천 항구에 들어오는 배는 전부 내 허락을 받는다."')
    R('nm:"장천이다. 다른 사람이랑 헷갈리지 마라.",say:[','nm:"내가 누군지 모르고 말 걸었니? 장천이다. 이제 알았으니 됐다.",say:["돈 받으러 온 거 아니다. 돈은 어차피 받는다. 얼굴 보러 왔다.","전화 안 받는 놈이 제일 좋다. 직접 찾아갈 핑계가 생기잖니.",')
    R('"장천이다. 다른 사람이랑 헷갈리지 마라."','"내가 누군지 모르니? 장천이다."')
    # 교도소 풋살 선수(수용자 5192): 서기 1 + 달리기 6
    R('FW_NONE.push("n-jang","n-seong","n-yang");','FW_NONE.push("n-jang","n-seong","n-yang");\n/* 풋살 선수 아홉 명: 0 서기, 1~6 달리기. 여덟 방향 */\nObject.entries('+open('fz.json').read()+').forEach(([k,at])=>{FOLK8["n-"+k]={im:null,w:140,h:240,tall:220,base:8,n:7,a8:0,run:1,rows:FK_ROWS,at};FW_NONE.push("n-"+k);});')
    R('b=k%2?1:0;if(F.still)f=0;','b=k%2?1:0;if(F.run){f=1+Math.floor(timeNow*10+(e.seed||0))%6;b=0;}else if(F.still)f=0;')
    R('&&!fl&&!F.still&&f<3','&&!fl&&!F.still&&!F.run&&f<3')
    R(' {s:"pol1",k:"polm",cop:true,p:[[1440,715],[1230,715],[1230,470]],say:"식당에서 소란 피우지 마라."}];',' {s:"pol1",k:"polm",cop:true,p:[[1440,715],[1230,715],[1230,470]],say:"식당에서 소란 피우지 마라."},\n {s:"cit6",k:"f5192",v:150,p:[[738,848],[738,990],[1052,990],[1052,848]],say:"5192번. 말 시킬 거면 뛰면서 해."},\n {s:"cit6",k:"f3147",v:138,p:[[1052,990],[1052,848],[738,848],[738,990]],say:"3147번. 뛰고 나면 잠이 잘 와."},\n {s:"cit6",k:"f0918",p:[[800,872]],say:"0918번이야. 풋살 한 판 할래? 지면 간식 내기다."},\n {s:"cit6",k:"f2084",p:[[990,872]],say:"2084번입니다. 상대가 어디로 찰지 미리 보면 쉽습니다."},\n {s:"cit6",k:"f4408",p:[[800,945]],say:"4408번. 공 잡으면 나한테 줘. 넣어 줄게."},\n {s:"cit6",k:"f0721",p:[[990,945]],say:"0721번. 골문은 내가 본다."},\n {s:"pol1",k:"g1",cop:true,p:[[895,1040]],say:"내가 여기서만 이십 년이다. 공은 차도 사고는 치지 마라."},\n {s:"pol1",k:"g2",cop:true,p:[[700,920]],say:"운동장은 자유시간에만 쓸 수 있습니다."},\n {s:"pol1",k:"g3",cop:true,p:[[1090,960]],say:"풋살 하면 나도 뛴다. 봐주는 거 없다."}];')
    R('n.wait=n.f.cop?0.6:rand(1.2,4);return;}','n.wait=n.f.v?0:n.f.cop?0.6:rand(1.2,4);return;}')
    R('const v=n.f.cop?62:44;n.vx','const v=n.f.v||(n.f.cop?62:44);n.vx')
    # 교도소 풋살 5대5
    i=s.index('#raceHud{display:none}#wrap.racing');s=s[:i]+open('futsal.css').read()+s[i:]
    R('const RACE_DAY=5;',open('futsal.js').read()+'const RACE_DAY=5;')
    R('+(raceNow()?"r":"")','+(raceNow()?"r":"")+(fsNow()?"f":"")')
    R(' if(window.courtZ)PIX=',' if(fsNow())PIX=Math.max(1.5,Math.round((VW<640?.56:VH<520?.67:clamp(Math.min(VW/1350,VH/800),.67,1.5))*DPR*BLOCK*2)/2); /* 풋살: 경기장이 넓게 보이게 */\n if(window.courtZ)PIX=')
    R('try{if(race)raceUpdate(STEP);','try{if(fs)fsUpdate(STEP);else if(race)raceUpdate(STEP);')
    R('try{if(race)raceRender();','try{if(fs)fsRender();else if(race)raceRender();')
    R('||player.inCar||race){keys[k]=true;','||player.inCar||race||fs){keys[k]=true;')
    R('   else if(race)raceQuit();\n   return;}','   else if(fs)fsQuit();\n   else if(race)raceQuit();\n   return;}')
    R(' if(mode!=="play"||race)return; /* 경주 중에는 방향키만 쓴다 */',' if(mode!=="play"||race)return; /* 경주 중에는 방향키만 쓴다 */\n if(fsKey(k,e))return;')
    R(' meet:{x:896,y:1165,n:"☎️ 변호사',' futsal:{x:895,y:908,n:"⚽ 풋살 하기",go:1},\n meet:{x:896,y:1165,n:"☎️ 변호사')
    R('D.ball?" (경험치)":" (형량 -"','D.go?" (5대5)":D.ball?" (경험치)":" (형량 -"')
    R('   if(k==="meet")return pwMeet();','   if(k==="futsal")return fsStart();if(k==="meet")return pwMeet();')
    R('/농구 하기/.test(label)?"농구":','/농구 하기/.test(label)?"농구":/풋살 하기/.test(label)?"풋살":')
    R('초 동안 일·농구·식사를 할 수 있다','초 동안 일·농구·풋살·식사를 할 수 있다')
    R('rec:clamp(d.rec|0,0,3),','rec:clamp(d.rec|0,0,3),fsw:clamp(d.fsw|0,0,99),')

    R('title:"보이스피싱 조직",items:["','title:"보이스피싱 조직",items:["교도소 자유시간에 운동장에서 <b>풋살 5대5</b>를 할 수 있다. 수감자들과 한 팀이 되어 교도관 팀과 겨룬다. 이기면 경험치를 얻고 형이 줄어든다","')

    return s
