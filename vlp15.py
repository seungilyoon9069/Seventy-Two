# 조용한 범죄자들
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
    R('/* ===== 사고 친 사람은 누구든 경찰에 잡혀 감옥에 간다 =====',open('sly.js',encoding='utf8').read()+'/* ===== 사고 친 사람은 누구든 경찰에 잡혀 감옥에 간다 =====')
    R('if(c._run&&knRun(c,dt))return;','if(c._run&&knRun(c,dt))return;if(c._sly&&slyMove(c,dt))return;if(c._slyP&&slyStand(c,dt))return;')
    R('if(R.t>40||d>1000){','if(R.sly&&(R.t>40||d>1000)){slyGone(c);return false;}if(R.t>40||d>1000){')
    R('R.t<8?pick(["메롱!"','R.sly?pick(["비켜요!","헉… 헉…","왜 저만 쫓아와요!"]):R.t<8?pick(["메롱!"')
    R('if(c._run&&c.dead){','if(c._run&&c.dead&&!c._run.sly){')
    R('label:"E 🖐 사기꾼 붙잡기",x:r.x,y:r.y,fn:()=>{if(r._run)knCatch(r);}','label:r._run.sly?"E 🖐 붙잡기":"E 🖐 사기꾼 붙잡기",x:r.x,y:r.y,fn:()=>{if(r._run)r._run.sly?slyCatch(r):knCatch(r);}')
    R('if(r)return"<br>🏃 <b>돈 들고 튄 사람</b> "','if(r)return"<br>🏃 <b>"+(r._run.sly?"달아나는 도둑":"돈 들고 튄 사람")+"</b> "')
    R('const p=knMark();\n if(kn.mk&&p)','const p=knMark();if(sly.mk)return"<br>📞 "+spotTxt(p)+"<b>전화한 사람</b> 찾기 "+nav+x;\n if(kn.mk&&p)')
    R('const r=knRunner();if(r)return r;if(kn.mk)','const r=knRunner();if(r)return r;if(sly.mk)return{x:sly.mk.x,y:sly.mk.y,flag:true};if(kn.mk)')
    R('if(w==="knx"){if(kn.mk)','if(w==="knx"){if(sly.mk)slyReset();else if(kn.mk)')
    R('label:kn.mk?"들은 곳"','label:sly.mk?"전화가 걸려 온 곳":kn.mk?"들은 곳"')
    R('if(c.fix){knTalk(c);return;}{const k=knEnc(c)','if(c.fix){knTalk(c);return;}if(slyTalk(c))return;{const k=knEnc(c)')
    R('lifeTick(dt);knTick(dt);','lifeTick(dt);knTick(dt);slyTick(dt);')
    R('function inTalk(n){\n','function inTalk(n){\n if(n._sly){slyStaff(n);return;}\n')
    R('<button class="dBtn" id="inOut">🚪 나가는 길 묻기</button>\');','\'+(/^(직원|점원)$/.test(nm)&&["shop","conv","food"].includes(inInterior.kind)?\'<button class="dBtn" id="slyId">🪪 명찰을 보여 달라고 한다</button>\':"")+\'<button class="dBtn" id="inOut">🚪 나가는 길 묻기</button>\');if($("slyId"))$("slyId").onclick=()=>slyBadge(nm);')
    R(' cars=cars.filter(c=>!(c.driver&&!c.traffic&&!c.chaseCar&&',' cars=cars.filter(c=>!(c.driver&&!c._slyC&&!c.traffic&&!c.chaseCar&&')
    R('   if(c.towT){if(c.dead','   if(c._slyC){slyCarTick(c,dt);if(c._slyC)return;}\n   if(c.towT){if(c.dead')
    R(' const crook=c.crook;if(crook){',' if(c._slyC)slyCarBack(c);\n const crook=c.crook;if(crook){')
    R('!c.chatWith&&!c.crook)','!c.chatWith&&!c.crook&&!c._sly&&!c._slyP)')
    i=s.index('function rlMarks(){');j=s.index('/* ===== 숨은 이야기: 주인 없는 물건',i);s=s[:i]+s[j:];R(' rlMarks();\n','') # 유리 눈은 버티기 하나만
    R('"<b>꿰뚫어 보기</b> · 정체를 숨긴 범죄자 머리 위에 붉은 눈이 보인다","<b>마지막 조각</b> · 쓰러질 때 체력 40%로 버틴다. "+rlMin(v)+"에 한 번"','"<b>마지막 조각</b> · 쓰러지기 직전에 체력 30%를 회복한다. "+rlMin(v)+"에 한 번"')
    R('player.hp=Math.round(player.maxhp*.4);player.dashT=1.5;','player.hp=Math.round(player.maxhp*.3);player.dashT=1.5;')
    R('쓰러지지 않고 버텼다",3600','쓰러지지 않고 체력 30%를 회복했다",3600')
    R('carFind=null;crookGap=8;','carFind=null;sly={t:rand(110,170)};crookGap=8;')
    R(':c.bought?"E 🚗 내 "+garageName(c.gm)+" 타기"',':c._slyC?"E 🚗 도둑을 끌어내리고 내 차 되찾기":c.bought?"E 🚗 내 "+garageName(c.gm)+" 타기"')
    return s
