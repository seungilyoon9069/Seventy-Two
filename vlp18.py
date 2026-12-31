# 용병에게 집 맡기기
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
    R('const RAIN_OUT=10;',open('hguard.js',encoding='utf8').read()+'const RAIN_OUT=10;')
    R('&&!(m.r>0)&&!m.f&&!m.j),crewW=','&&!(m.r>0)&&!m.f&&!m.j&&!hgdOn(m)),crewW=')
    R('return!!(m&&m.z>=0&&!m.f&&!(m.r>0)','return!!(m&&m.z>=0&&!m.f&&!hgdOn(m)&&!(m.r>0)')
    R(' m.f=f?1:0;tfMenT=0;const e=tfMen("my")',' m.f=f?1:0;m.g=0;tfMenT=0;const e=tfMen("my")')
    R('function crewMove(m,to){if(!m||hgOf().o[to]!=="my")return;const a=m.z;m.z=to;m.f=0;','function crewMove(m,to){if(!m||hgOf().o[to]!=="my")return;const a=m.z;m.z=to;m.f=m.g=0;')
    R('L=hgOf().team.filter(m=>!m.j&&!(m.r>0)).sort(','L=hgOf().team.filter(m=>!m.j&&!(m.r>0)&&!hgdOn(m)).sort(')
    R('m.f=0;m.z=-1;h.bn.push(m);','m.f=m.g=0;m.z=-1;h.bn.push(m);')
    R('...(m.f&&L===h.team?{f:1}:{}),','...(m.f&&L===h.team?{f:1}:{}),...(typeof m.g==="string"&&/^(home\\d+|villa)$/.test(m.g)&&L===h.team?{g:m.g}:{}),')
    R('&&!(e._mm&&e._mm.f)||isCrew(e)&&(!hgOf()','&&!(e._mm&&(e._mm.f||hgdOn(e._mm)))||isCrew(e)&&(!hgOf()')
    R('!e._ms&&!(e._mm&&e._mm.f)).length,N=hgOf().n[f]','!e._ms&&!(e._mm&&(e._mm.f||hgdOn(e._mm)))).length,N=hgOf().n[f]')
    R('crewWatch();crewForm(dt);crewDuty(dt);','crewWatch();crewForm(dt);crewDuty(dt);hgdTick(dt);')
    R('if(isCrew(e)){e.wt=rand(7,13);for(','if(isCrew(e)&&e._mm&&hgdOn(e._mm))e.wt=.5;else if(isCrew(e)){e.wt=rand(7,13);for(')
    R('(m.f||m.z>=0))crewExp(m,m.f?5:4);','(m.f||m.z>=0||hgdOn(m)))crewExp(m,m.f?5:4);')
    # 화재
    R("function fireSpotTick(b,dt){","function fireSpotTick(b,dt){hgdFire(b,dt);if(!(b.fire>0))return;fireCrowd(b,dt);")
    R('  if(b.fire>0){fireSpotTick(b,dt);','  if(b.fire>0){fireSpotTick(b,dt);if(!(b.fire>0))return;')
    R('b._ff=null;b._ffGo=0;b._rep=','b._ff=b._ffP=null;b._ffAx=undefined;b._ffGo=b._gTold=b._hN=b._hT=b._gPt=b._gBig=0;b._gSee=b._hM=undefined;b._rep=')
    R('toast(b.home&&ownedHomes.has(b.home)?','if(!homeGuards(b.home||(vlIs(b.name)?"villa":"")).length)toast(b.home&&ownedHomes.has(b.home)?')
    # 방화범 · 신창완
    R(' if((e._lit-=dt)<=0){startBuildingFire(e.tb,false);',' if((e._lit-=dt)<=0){const gd=e.tb.home&&hgdStop(e.tb.home,e);if(gd){e.outed=true;e.heat=40;hgdCall(gd,"집에 불을 지르려던 놈을 막았습니다! 지금 달아납니다!");finish(14);return;}startBuildingFire(e.tb,false);')
    R('L.push({k:"home",n:h.name,x:h.x,y:h.y+16,me});','L.push({k:"home",id:h.id,n:h.name,x:h.x,y:h.y+16,me});')
    R(' if((q.w-=dt)>0)return true;\n floater(e.x,e.y-98,T.k==="bank"',''' if((q.w-=dt)>0)return true;
 {const gd=T.me&&T.id&&hgdStop(T.id,e);if(gd){e.crime=null;e.ccd=rand(100,160);e._rn=0;e.crimeRun=9;e.crimeFrom={x:T.x,y:T.y-60};floater(e.x,e.y-98,"어이쿠, 지키는 사람이 있네","#ffe9a8");hgdCall(gd,"신창완이 집을 털려고 해서 쫓아냈습니다!");return true;}}
 floater(e.x,e.y-98,T.k==="bank"''')
    # 화면
    R('m.f?["나를 따라다님","#7dd3fc"]:m.z>=0?','m.f?["나를 따라다님","#7dd3fc"]:hgdOn(m)?[hgdName(m.g)+" 지키는 중","#ffb86b"]:m.z>=0?')
    R('display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:5px">\'+\n  (m.j?','display:grid;grid-template-columns:repeat(2,1fr);gap:5px;margin-top:5px">\'+\n  (m.j?')
    R('">⋯ 더 보기</button></div></div></div>\';};','">⋯ 더 보기</button><button class="dBtn\'+(hgdOn(m)?" gold":"")+\'" data-od="home,\'+i+\'"\'+(no||m.j||!hgdHomes().length?" disabled":"")+\' style="\'+bs.slice(1)+\'">\'+(hgdOn(m)?"↩ 집 그만 지키기":"🏠 집 지키기")+\'</button></div></div></div>\';};')
    R('if(k==="one"){openMercOne(m.k);return;}\n','if(k==="one"){openMercOne(m.k);return;}\n if(k==="home"){const H=hgdHomes();mxTop=t;if(hgdOn(m))crewGuard(m,0);else if(H.length===1)crewGuard(m,H[0].id);else{openHomePick(m);return;}openMerc();return;}\n')
    R('function openMercOne(k){\n','''function openHomePick(m){openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🏠 어느 집을 맡길까?</h2><div style="display:flex;justify-content:center;margin:8px 0">'+tmFace(m.k,84)+'</div><div class="sk" style="text-align:center"><b>'+tmName(m)+'</b><br>불이 나면 전화로 알리고 직접 끈다. 방화범과 신창완도 막는다</div>'+hgdHomes().map(h=>{const n=homeGuards(h.id).length;return'<button class="dBtn" data-hm="'+h.id+'">🏠 '+h.name+(n?" · 지키는 용병 "+n+"명":"")+'</button>';}).join("")+'<button class="dBtn" id="hmBk" style="text-align:center">⬅ 뒤로</button>');
 $("uiClose").onclick=closePanel;$("hmBk").onclick=openMerc;$("uiCard").querySelectorAll("[data-hm]").forEach(b=>b.onclick=()=>{crewGuard(m,b.dataset.hm);openMerc();});}
function openMercOne(k){
''')
    R("""+'</div>':"")+'</div>';}).join("");\n let how="";""","""+'</div>':"")+(!b&&!m.j&&hgdHomes().length?'<div style="margin:8px 0 4px"><small style="color:#a89878">맡길 집</small></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:5px">'+hgdHomes().map(H=>'<button class="dBtn'+(m.g===H.id&&hgdOn(m)?" gold":"")+'" data-hg="'+i+","+H.id+'"'+(no?" disabled":"")+' style="margin:0;padding:7px 2px;text-align:center">🏠 '+H.name+'</button>').join("")+'</div>':"")+'</div>';}).join("");\n let how="";""")
    R(' on("z",v=>{const[i,z]=v.split(",");',' on("hg",v=>{const[i,id]=v.split(","),m=L[+i];crewGuard(m,m.g===id&&hgdOn(m)?0:id);re();});\n on("z",v=>{const[i,z]=v.split(",");')
    # 알림
    R(' {date:"2026-12-30",title:"신창완은 부잣집과 은행만 턴다"',''' {date:"2026-12-30",title:"용병에게 집 맡기기",items:["용병 창에서 집 지키기를 누르면 용병이 내 집 앞을 지킨다","집에 불이 나면 용병이 전화로 알려 주고 직접 끈다","순찰하는 용병이나 가까이 있는 용병과 부하도 불을 보면 직접 끈다","방화범과 신창완도 막아 준다. 여러 명을 맡기면 더 잘 막는다"]},
 {date:"2026-12-30",title:"집 화재 · 불 끄기",items:["방화나 화재로 집에 불이 나면 꺼질 때까지 못 들어간다","불은 직접 물을 부어 끈다. 끄지 않으면 10초에 2%씩 계속 커진다","30%를 넘으면 잘 안 꺼지고, 50%부터 대형 화재다. 70%부터는 소방차만 끌 수 있다","누군가 119에 신고하면 소방차가 온다. 한 대에 소방관 3명이 타고, 불이 클수록 세 대까지 온다","소방관 아홉 사람이 새 모습으로 호스를 들고 물을 뿌린다","큰불에는 소방대장 소방구가 직접 나선다. 평소에는 광화문 소방서에 있다","소방관이 쓰러지면 불이 잘 안 꺼진다","내 집이 모두 타면 전 재산의 5%를 잃는다"]},
 {date:"2026-12-30",title:"신창완은 부잣집과 은행만 턴다"''')
    R('     }else if(act.type==="watch"){','     }else if(act.type==="fire"){fireWatch(c,act,dt);\n     }else if(act.type==="watch"){')
    R('b._gSee=b._hM=undefined;','b._cry=b._cw=0;b._gSee=b._hM=undefined;')
    R('if(e._ti!==undefined)twinDraw(e,x,y,go);else go();','if(e._ti!==undefined)twinDraw(e,x,y,go);else if(e._ffB)ffDraw(e,x,y,go);else go();')
    R('if(fkDraw(e,()=>drawFolk8(e,x,y,face,walk,moving,attackT,hurt))){drawCuff(e);return;}','if(fkDraw(e,()=>{const go=()=>drawFolk8(e,x,y,face,walk,moving,attackT,hurt);if(e._ffB)ffDraw(e,x,y,go);else go();})){drawCuff(e);return;}')
    R('if(q)k=q[1];else{const L=CIT_FK','if(q)k=q[1]==="fire"?"ff"+irand(1,9):q[1];else{const L=CIT_FK')
    R('if(q)k=q[1]==="fire"?"ff"+irand(1,9):q[1];','if(q)k=q[1]!=="fire"?q[1]:/^소방관$/.test(r)&&!interiorNPCs.some(o=>/소방구/.test(o.role||""))?(n.role="소방대장 소방구",n.hp=n.maxhp=400,"ff10"):"ff"+irand(1,9);')
    R('[/소방/,["불은 작을 때','[/소방구/,["소방대장 소방구다. 무슨 일이지?","큰불은 내가 직접 나간다. 119만 눌러라.","불은 작을 때 잡아야 한다."]],[/소방/,["불은 작을 때')
    # 유물 효과는 히든 퀘스트와 상관없이 늘 돈다
    R('if(VLS)vlSearchTick();rlTick(dt);vlPhone(panel);','if(VLS)vlSearchTick();vlPhone(panel);')
    R('function hkTick(dt){\n if(mode!=="play")return;','function hkTick(dt){\n if(mode!=="play")return;rlTick(dt);')
    return s
