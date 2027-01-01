"""demon/(내 게임) → castle/, castle2/(다른 사람에게 주는 공개용)를 만든다. 한 번 돌리면 둘 다 만든다.
시작 돈·레벨, 저장 칸, 오프라인 캐시가 서로 완전히 다르다. demon/은 건드리지 않는다.
castle2/는 용량을 아끼려고 그림을 castle/assets에서 같이 쓴다. 그래서 둘은 늘 같이 올린다.
쓰는 법: python3 tools/make_public.py 20261226-p1
"""
import json, re, shutil, subprocess, sys
from pathlib import Path

BUILD = sys.argv[1]
TWO = len(sys.argv) > 2 and sys.argv[2] == "castle2"
LEVEL, MONEY, MONEY_TXT = (1, 100_000_000, "1억 원") if TWO else (1, 20_000_000, "2,000만 원")
ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "demon", ROOT / ("castle2" if TWO else "castle")
t = (SRC / "index.html").read_text(encoding="utf-8")


def r(a, b, n=1):
    global t
    assert t.count(a) == n, (t.count(a), a[:80])
    t = t.replace(a, b)


# 시작 상태
hp, mp = 160 + 14 * (LEVEL - 1), 50 + 8 * (LEVEL - 1)
r("hp:426,maxhp:426,mp:202,maxmp:202,st:100,money:50000000000,level:20,",
  f"hp:{hp},maxhp:{hp},mp:{mp},maxmp:{mp},st:100,money:{MONEY},level:{LEVEL},")
t = t.replace("<b>500억 원</b>", f"<b>{MONEY_TXT}</b>").replace("Lv.1 · 💰", f"Lv.{LEVEL} · 💰").replace("<b>Lv.1</b>", f"<b>Lv.{LEVEL}</b>")
r("시작은 <b>Lv.1 · 500억 원</b>", f"시작은 <b>Lv.{LEVEL} · {MONEY_TXT}</b>")
r(" /* 리셋 시작: Lv.20 · 500억 · 골든캐슬 앞 */", "")
r("const MY_GAME=true; /* 공개용(castle/)에서는 false */", "const MY_GAME=false;")
# 시작 위치: 광화문 이순신 동상 앞 (내 게임은 골든캐슬 앞 그대로)
r("Object.assign(player,{x:11380,y:8440,", "Object.assign(player,{x:1300,y:1416,")
r("</b>, 골든캐슬 앞에서 새로 시작한다!", "</b>, 광화문 이순신 동상 앞에서 새로 시작한다!")
# 가진 것: 기본 승용차와 포르쉐 (집·옷·부가티 없음). 다른 차는 매장에서 산다
i = t.index(" {const bg=makeParkedCar(10838,8420"); j = t.index("cars.push(lp);}\n", i) + len("cars.push(lp);}\n"); t = t[:i] + t[j:]
CARS = " {const c=garageCar(5,714,1430,Math.PI/2);cars.push(c);garage.push({m:5,car:c,gift:true});} /* 처음 받는 G바겐 */\n" if TWO else " {const c=garageCar(-1,714,1430,Math.PI/2);cars.push(c);garage.push({m:-1,car:c,gift:true});const p=garageSpot(),q=garageCar(8,p.x,p.y,Math.PI/2);cars.push(q);garage.push({m:8,car:q,gift:true});} /* 처음 받는 승용차와 포르쉐 */\n"
r(' ownedHomes.add("home8"); /* 골든캐슬 9층 전체 내 소유 */\n', CARS)
r("wardrobe={owned:new Set(CLOTH_ITEMS.map(it=>it.id)),", "wardrobe={owned:new Set(),")
r(" bestHomeGranted=false;grantBestHome(true);\n", "")
r(" grantBestHome(true); /* 최고가 집 소유 추가 (다른 진행 유지) */\n", "")
r("9층 건물 전체가 내 소유다. 1층 카페", "9층 건물 전체를 통째로 판다. 1층 카페"); r("9층 펜트하우스가 내 집이다. 엘리베이터로", "9층 펜트하우스까지 있다. 엘리베이터로")
r("골든캐슬 앞 사파이어 블루 부가티와 그 옆 화이트 부가티는 내 차로, 둘 다 부서지지 않는다.", ("시작할 때 G바겐을 받는다." if TWO else "시작할 때 승용차와 포르쉐 911을 받는다.") + " 다른 차는 브랜드 <b>자동차 매장</b>에서 산다.")
r("버튼을 누르면 내 건물인 골든캐슬 9층 펜트하우스로 자동 이동한다.", "버튼을 누르면 내가 산 집으로 자동 이동한다. 집은 출입구에서 매물을 보고 산다.")
t, n = re.subn(r"내 <b>부가티</b>와 <b>골든캐슬</b> 9층 건물 전체가[^.<]*\. <b>루시퍼</b>와 계약한 상태로 시작[^.<]*\.", ("내 <b>G바겐</b>과 하급 용병 한 명으로 시작한다." if TWO else "내 <b>승용차</b>와 <b>포르쉐 911</b>로 시작한다.") + " 집도 옷도 악마도 없다.", t); assert n == 1, n
if not TWO:  # 이미 하고 있던 사람에게도 1,000만 원과 포르쉐를 딱 한 번 준다
    r("/* 기존 저장에 10억 딱 한 번 */", """
 window._giftJust=false;if(!d.gift1){player.money+=10000000;const p=garageSpot(),q=garageCar(8,p.x,p.y,Math.PI/2);cars.push(q);garage.push({m:8,car:q,gift:true});window._giftJust=true;}""")
    r('   (window._goldBonusJust?', '   (window._giftJust?"<br>🎁 <b>1,000만 원과 포르쉐 911</b>을 선물로 받았다! 🔑 내 차 버튼으로 찾을 수 있다":"")+(window._goldBonusJust?')
if not TWO:  # 이 게임만: 시장을 뺀 보스 여섯 명이 레벨 99다. 구역 싸움의 힘은 예전 레벨(tfLv0)을 그대로 쓴다
    r("const tfLv=id=>clamp(hgOf().lv[id]|0,1,TF_MAX),", "const BOSS_LV=99,tfLv0=id=>clamp(hgOf().lv[id]|0,1,TF_MAX),tfLv=id=>TF_TOP.includes(id)?BOSS_LV:tfLv0(id),")
    r("const n=tfLv(k)-1;return n?{...T,", "const n=TF_TOP.includes(id)?tfLv(k)-1:(tfLv0(k)-1)/4;return n?{...T,")
    r("let l=tfLv(id);h.xp[id]=(h.xp[id]||0)+v;", "let l=tfLv0(id);h.xp[id]=(h.xp[id]||0)+v;")
    r("h.lv[id]=l;if(!up)continue;", "h.lv[id]=l;continue; /* 보스 본인은 늘 99 */")
    r('f==="ic"?tfLv("ic-boss")+2:f==="hg"?(tfLv("hg-boss")+tfLv("hg-ace"))/2+2', 'f==="ic"?tfLv0("ic-boss")+2:f==="hg"?(tfLv0("hg-boss")+tfLv0("hg-ace"))/2+2')
    r("tfLv(TF[f].top)-1,hp=", 'Math.max(tfLv0(TF[f].top)-1,Math.min(12,(tfStr("mayor")-3)|0)),hp=')
    r('(f==="mayor"?8:tfLv(TF[f].top))', '(f==="mayor"?8:tfLv0(TF[f].top))')
    for n, lv in ((26, 14), (24, 12), (12, 13)): r(f"demonNo:{n},lv:{lv},", f"demonNo:{n},lv:99,")
    # 부하도 시장 쪽(경호원 7단계, 용역)과 비슷하게. 등급이 올라간 만큼 레벨로 더 자라는 폭은 줄인다
    for n, a, b in (("차무영", 4, 6), ("적우진", 3, 4), ("금태오", 3, 4), ("도하림", 2, 4), ("청해준", 2, 4), ("방만수", 1, 3), ("오태식", 2, 3), ("마동팔", 1, 3), ("고덕배", 1, 3), ("구본철", 1, 3), ("강대식", 2, 3), ("노상혁", 1, 3), ("유성락", 4, 6), ("양대", 4, 6)):
        t, k = re.subn(rf'("(?:hg|ic)-\w+":\{{(?:solo:1,)?name:"{n}",age:\d+,title:"[^"]+",tier:){a},', rf"\g<1>{b},", t); assert k == 1, n
    r('if(/^ic-/.test(id)&&sera.s===2)return T;', 'if(/^ic-/.test(id)&&sera.s===2)return id==="ic-1"?GANG_TIER[4]:id==="ic-2"?GANG_TIER[3]:T; /* 한강희 구출은 예전 세기 그대로 */')
    r("e.rivalLv=clamp(d.lv|0,1,999);", "e.rivalLv=clamp(d.lv|0,e.mayor?1:BOSS_LV,999);")
if TWO:  # 처음부터 따라다니는 하급 용병 한 명
    r("\n lv1Test();\n", '\n {const h=hgOf();h.team=[{k:"merc",z:-1,r:0,u:1,f:1}];crewFix(h);tfMenT=0;}\n')
if TWO:  # 처음부터 9번 서재환이 골라져 있다 (다른 캐릭터로 바꿀 수 있다)
    r('let mode="title",selChar=1,', 'let mode="title",selChar=8,')
    r("\n   selChar=1;\n", "\n   selChar=8;\n")
# 드롭테일은 내 게임에만 있다. 공개용에는 차도 그림도 넣지 않는다 (차 목록과 성능표에서 같은 줄을 뺀다)
t, n = re.subn(r' \{name:"롤스로이스 라 로즈 누아르 드롭테일".*\n', "", t); assert n == 1, n
r(",[601,.88,37,2500,2.0]];", "];")
r("D부터 SSSS까지 149종", "D부터 SSS까지 148종")
r(" dropGift=false;giveDroptail();\n", ""); r("dropGift=!!d.drop1;giveDroptail();", "")
# 저장: 칸 이름과 형식 번호가 달라 내 게임 저장을 읽지도, 넘겨주지도 않는다
r('const SAVE_KEY="72demon-save-v1";', 'const SAVE_KEY="%s";' % ("castle-third-save-v1" if TWO else "castle-public-save-v1"))
VER = 102 if TWO else 101
r("return d&&d.v===1&&d.player", f"return d&&d.v==={VER}&&d.player")
r("  v:1,savedAt:Date.now(),selChar", f"  v:{VER},gift1:1,savedAt:Date.now(),selChar")
for k in ("castle-tag-open", "castle-reload", "castle-resume", "castle-sera", "castle-notice", "castle-remiel-try") + (("castle-matehide", "castle_yt") if TWO else ()):
    t = t.replace(f'"{k}"', f'"{"third" if TWO else "public"}-{k}"')
# 변경 내역은 새로 시작
i = t.index("const CHANGELOG=["); j = t.index("\n];", i)
t = t[:i] + 'const CHANGELOG=[\n {date:"2026-12-26",title:"캐슬 Castle 공개",items:["서울 오픈월드에서 72악마와 계약하며 살아가는 게임이 열렸다."]}' + t[j:]
r("const RACE_GIFT=0;", "const RACE_GIFT=5;")  # 친구용은 레이싱 연습 기회 5번을 한 번 더 준다
t, n = re.subn(r'const BUILD="[^"]+"', f'const BUILD="{BUILD}"', t); assert n == 1

ART = "../castle/assets/"
if TWO: t = re.sub(r'(["`(])assets/', r"\1" + ART, t.replace('href="assets/manifest.webmanifest"', 'href="manifest.webmanifest"'))
if OUT.exists(): shutil.rmtree(OUT)
if TWO:
    OUT.mkdir()
    m = json.loads((SRC / "assets/manifest.webmanifest").read_text(encoding="utf-8"))
    m.update(start_url="./", scope="./", id="./")
    for q in m["icons"]: q["src"] = ART + q["src"]
    (OUT / "manifest.webmanifest").write_text(json.dumps(m, ensure_ascii=False, indent=1), encoding="utf-8")
else: shutil.copytree(SRC / "assets", OUT / "assets")
# 진은 내 게임에만 있다. 공개용에는 그림과 소리도 넣지 않는다 (도감 얼굴만 남긴다)
if not TWO:
    for q in [*(OUT / "assets").glob("jin-*"), *(OUT / "assets").glob("folk8-m-jin*"), OUT / "assets/car-droptail-v1.webp"]: q.unlink()
if not TWO: # 드롭테일 경주 사진도 내 게임에만
    r3 = OUT / "assets/race3d-v15.js"; q = r3.read_text(encoding="utf-8")
    q, n = re.subn(r'"롤스로이스 라 로즈 누아르 드롭테일":\["(\w+)"[^\]]*\],?', lambda m: ((OUT / f"assets/race/c/{m[1]}.webp").unlink(), (OUT / f"assets/race/t/{m[1]}.webp").unlink(), "")[2], q); assert n == 1
    r3.write_text(q, encoding="utf-8")
(OUT / "index.html").write_text(t, encoding="utf-8")
(OUT / "version.json").write_text('{"build": "%s"}\n' % BUILD)
PRE = "castlethird-cache-" if TWO else "castlepublic-cache-"
s = (SRC / "sw.js").read_text(encoding="utf-8")
s, n = re.subn(r'const CACHE = "[^"]+"', f'const CACHE = "{PRE}{BUILD}"', s); assert n == 1
assert s.count('"castle-cache-"') == 1
if TWO: s = s.replace('"assets/manifest.webmanifest"', '"manifest.webmanifest"').replace('"assets/', '"' + ART)
s = re.sub(r'  "[^"]*car-droptail-v1\.webp",\n', "", s)
(OUT / "sw.js").write_text(s.replace('"castle-cache-"', f'"{PRE}"'), encoding="utf-8")
for m in re.finditer(r".{0,50}(500억|Lv\.20|50000000000|72demon-save).{0,50}", t): print("확인:", m.group(0))
if not TWO: subprocess.run([sys.executable, __file__, BUILD, "castle2"], check=True)
