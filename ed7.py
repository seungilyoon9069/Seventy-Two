v=open('vlp21.py').read()
def q(a,b):
    global v
    assert v.count(a)==1,(v.count(a),a);v=v.replace(a,b)
q('아, 들고 있네요!"}\\n];','''아, 들고 있네요!"},\\n {id:"lawyer03",name:"변호사 문지호",role:"신입 변호사",sprite:"cit6",fk:"jiho",x:2060,y:1480,flavor:"안녕하세요, 변호사 문지호입니다. 힘든 일 있으시면 편하게 말씀하세요."},\\n {id:"lawyer04",name:"변호사 한도윤",role:"논리파 변호사",sprite:"cit1",fk:"doyun",x:2060,y:1240,flavor:"한도윤입니다. 결론부터 말씀해 주시면 서로 시간을 아낄 수 있습니다."},\\n {id:"lawyer05",name:"변호사 백서린",role:"승률 높은 변호사",sprite:"cit5",fk:"seorin",x:2060,y:1120,flavor:"백서린이에요. 저를 찾는 분들은 대개 급하시던데… 당신은 어느 쪽이에요?"}\\n];''')
q('"lawyer00":"lawyer0":t.topLaw?"lawyer2":id;}','"lawyer00":"lawyer0":t.lawyer==="mine"&&thrallIn("lawyer")?thrallIn("lawyer").t.npcId:proOf(t)?proOf(t).npc:t.topLaw?"lawyer2":id;}')
q('up:id==="lawyer"&&t.lawyer==="gov"}','up:id==="lawyer"&&!!c.fk}')
q('"n-inhye");','"n-inhye");["jiho","doyun","seorin"].forEach(n=>{FOLK8["n-"+n]={...FOLK8["n-byeonggu"],tall:266};FW_NONE.push("n-"+n);});')
q('+(t.ace===2?1:t.ace?2:0)','+(t.ace===2?1:t.ace?2:0)+(proOf(t)?proOf(t).b:0)')
q('trial.ace=trial.lawyer','trial.pr=Object.prototype.hasOwnProperty.call(PRO_LAW,t.pr)?t.pr:null;trial.ace=trial.lawyer')
i=v.rstrip().rfind('\n    return s')
v=v[:i]+r"""
    # ===== 돈 받는 변호사 고르기 =====
    R('(id==="lawyer"&&s.t.npcId==="lawyer2")','(id==="lawyer"&&/^lawyer\\d/.test(s.t.npcId||""))')
    R('LAW_HELP[t&&t.npcId==="lawyer2"?"lawyer":t&&t.npcId]','LAW_HELP[t&&/^lawyer\\d/.test(t.npcId||"")?"lawyer":t&&t.npcId]')
    R('ds:"증거를 자주 막아 준다 · 판결에 조금 유리"','ds:"문지호 · 윤세아 · 한도윤 · 백서린 가운데 고른다"')
    R("fee=Math.round(l.fee(t.stars)*rlCut(\"law\")),no=player.money<fee;","fee=Math.round(l.fee(t.stars)*(k===\"pro\"?PRO_LAW.jiho.fee:1)*rlCut(\"law\")),no=player.money<fee;")
    R("(fee?fee.toLocaleString()+\"원 · \":\"\")+(no?\"돈이 부족하다\":l.ds)","(fee?fee.toLocaleString()+\"원\"+(k===\"pro\"?\"부터\":\"\")+\" · \":\"\")+(no?\"돈이 부족하다\":l.ds)")
    R('const k=b.dataset.lw,fee=','const k=b.dataset.lw;if(k==="pro"){proPick(t);return;}const fee=')
    R('function openTrial(){\n const t=trial;','''function proPick(t){const K=Object.keys(PRO_LAW),F=p=>Math.round(LAWYERS.pro.fee(t.stars)*p.fee*rlCut("law"));if(trial!==t||t.lawyer)return;
 trialPanel('<div class="sk">👔 어느 변호사를 부를까? · 💰 '+player.money.toLocaleString()+'원</div><div class="ctAns">'+K.map((k,i)=>{const p=PRO_LAW[k],f=F(p),no=player.money<f;
  return'<button class="dBtn gold" data-nk="'+(i+1)+'" data-pl="'+k+'"'+(no?" disabled":"")+'><b>'+(i+1)+'</b> '+p.n+' <small>'+f.toLocaleString()+'원 · 방어 '+Math.round(p.def*100)+'% · '+(no?"돈이 부족하다":p.ds)+'</small></button>';}).join("")+
  '<button class="dBtn" data-nk="5" id="plBk"><b>5</b> ← 다시 고르기</button></div>');$("plBk").onclick=openTrial;
 $("uiCard").querySelectorAll("[data-pl]").forEach(b=>b.onclick=()=>{const k=b.dataset.pl,f=F(PRO_LAW[k]);if(trial!==t||t.lawyer||player.money<f)return;
  player.money-=f;t.lawyer="pro";t.pr=k;t.topLaw=false;t.last="👔 "+PRO_LAW[k].n+" 변호사가 옆자리에 섰다";beep(660,.12,"triangle",.05);updateHUD();saveGame(false);openTrial();});}
function openTrial(){
 const t=trial;''')"""+v[i:]
q('아주 드물게 20년차 S급 <b>나태호</b>가 온다','아주 드물게 20년차 S급 <b>나태호</b>가 온다","돈을 내는 변호사는 <b>문지호 · 윤세아 · 한도윤 · 백서린</b> 가운데 고른다. 비쌀수록 증거를 잘 막는다","변호사들은 법원 근처를 다니고, 직접 말을 걸거나 번호를 받아 문자할 수 있다')
open('vlp21.py','w').write(v)
