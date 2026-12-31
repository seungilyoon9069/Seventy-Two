s=open('vlp21.py').read();i=s.rstrip().rfind('\n    return s')
E=r"""
    # ===== 재판: 혐의·증거·변호사, 큰 법정 =====
    R('function releaseFromJail(){',open('court.js').read()+'function releaseFromJail(){')
    R('  qs:shuffleArr(TRIAL_QS.map((q,i)=>i)).slice(0,3).map(i=>({i,o:shuffleArr([0,1,2])})),openT:1.6};','  max:0,cut:0,openT:1.6};trial.qs=trialMake(trial.charges);')
    R(' pro:{icon:"👔",name:"변호사 선임"',' gov:{icon:"📘",name:"국선 변호사",bonus:0,fee:()=>0,ds:"무료 · 나라에서 붙여 준다 · 증거를 가끔 막아 준다"},\n pro:{icon:"👔",name:"변호사 선임"')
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
    R(" const c=citizens.find(q=>q.npcId===courtNpc(t,id)&&!q.dead);if(!c)return;\n"," const c=id===\"lawyer\"&&t.lawyer===\"gov\"?govLaw():citizens.find(q=>q.npcId===courtNpc(t,id)&&!q.dead);if(!c)return;\n")
    R(' const on=courtOpen();if(on!==courtZ){',' const on=courtOpen();if(!on&&citizens.some(c=>c._law0))citizens=citizens.filter(c=>!c._law0);\n if(on!==courtZ){')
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
@media(min-width:641px){#uiPanel.trialField .ctAns{grid-template-columns:repeat(3,1fr)}}
#wrap.incourt:has(#uiPanel.trialField) :is(#touch,#stickZone,#objective,#objectiveMini,#skillbar,#prompt){visibility:hidden!important}''')
    R('@media(orientation:landscape) and (max-width:1100px){#uiPanel.trialField #uiCard{width:min(430px,50vw)}}\n','')
    R('@media(min-width:1101px){#uiPanel.trialField #uiCard{width:min(520px,42vw)}}\n','')
    R('변호사를 선임할지 고르고 질문 3개에 답하면','변호사를 고르고(국선 변호사는 무료) 검사가 묻는 혐의와 증거에 답하면')"""
s=s[:i]+E+s[i:]
a='items:["<b>현금 수송차</b>가 가끔'
assert s.count(a)==1
s=s.replace(a,'items:["재판이 커졌다. 검사가 혐의를 하나씩 묻고 <b>증거</b>를 내밀면 변호사가 막아 준다. <b>국선 변호사</b>는 무료다","<b>현금 수송차</b>가 가끔')
open('vlp21.py','w').write(s)
