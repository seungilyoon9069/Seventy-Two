v=open('vlp21.py').read()
def q(a,b):
    global v
    assert v.count(a)==1,(v.count(a),a);v=v.replace(a,b)
q('JAIL_MAX=3000','JAIL_MAX=3600')
i=v.rstrip().rfind('\n    return s')
v=v[:i]+r"""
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
    R('dig:clamp(+k.dig||0,0,100)}','dig:clamp(+k.dig||0,0,100),wk:clamp(k.wk|0,0,3600),pl:k.pl?1:0,vi:k.vi?1:0}')"""+v[i:]
q('7개 <b>40분</b>"','7개 <b>40분</b>","감옥에 갈 때마다 <b>전과</b>가 쌓여 다음 형이 길어진다. 조용히 지내면 하나씩 지워진다","교도소에서 <b>주방·빨래·상자·의자 만들기</b>로 형을 줄이고, 농구, 반성문, 변호사 면회, 치료도 할 수 있다"')
open('vlp21.py','w').write(v)
