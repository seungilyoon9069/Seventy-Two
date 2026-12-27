"""demon/(내 게임) → castle/(다른 사람에게 주는 공개용)를 만든다.
시작 돈·레벨, 저장 칸, 오프라인 캐시가 서로 완전히 다르다. demon/은 건드리지 않는다.
쓰는 법: python3 tools/make_public.py 20261226-p1
"""
import re, shutil, sys
from pathlib import Path

BUILD = sys.argv[1]
LEVEL, MONEY, MONEY_TXT = 1, 20_000_000, "2,000만 원"
ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "demon", ROOT / "castle"
t = (SRC / "index.html").read_text(encoding="utf-8")


def r(a, b, n=1):
    global t
    assert t.count(a) == n, (t.count(a), a[:80])
    t = t.replace(a, b)


# 시작 상태
hp, mp = 160 + 14 * (LEVEL - 1), 50 + 8 * (LEVEL - 1)
r("hp:426,maxhp:426,mp:202,maxmp:202,st:100,money:50000000000,level:20,",
  f"hp:{hp},maxhp:{hp},mp:{mp},maxmp:{mp},st:100,money:{MONEY},level:{LEVEL},")
t = t.replace("<b>500억 원</b>", f"<b>{MONEY_TXT}</b>").replace("Lv.20 · 💰", f"Lv.{LEVEL} · 💰").replace("<b>Lv.20</b>", f"<b>Lv.{LEVEL}</b>")
r("시작은 <b>Lv.20 · 500억 원</b>", f"시작은 <b>Lv.{LEVEL} · {MONEY_TXT}</b>")
r(" /* 리셋 시작: Lv.20 · 500억 · 골든캐슬 앞 */", "")
r("const MY_GAME=true; /* 공개용(castle/)에서는 false */", "const MY_GAME=false;")
# 시작 위치: 광화문 이순신 동상 앞 (내 게임은 골든캐슬 앞 그대로)
r("Object.assign(player,{x:11380,y:8440,", "Object.assign(player,{x:1300,y:1416,")
r("</b>, 골든캐슬 앞에서 새로 시작한다!", "</b>, 광화문 이순신 동상 앞에서 새로 시작한다!")
# 가진 것: 기본 승용차와 포르쉐 (집·옷·부가티 없음). 다른 차는 매장에서 산다
i = t.index(" {const bg=makeParkedCar(10838,8420"); j = t.index("cars.push(lp);}\n", i) + len("cars.push(lp);}\n"); t = t[:i] + t[j:]
r(' ownedHomes.add("home8"); /* 골든캐슬 9층 전체 내 소유 */\n', " {const c=garageCar(-1,714,1430,Math.PI/2);cars.push(c);garage.push({m:-1,car:c,gift:true});const p=garageSpot(),q=garageCar(8,p.x,p.y,Math.PI/2);cars.push(q);garage.push({m:8,car:q,gift:true});} /* 처음 받는 승용차와 포르쉐 */\n")
r("wardrobe={owned:new Set(CLOTH_ITEMS.map(it=>it.id)),", "wardrobe={owned:new Set(),")
r(" bestHomeGranted=false;grantBestHome(true);\n", "")
r(" grantBestHome(true); /* 최고가 집 소유 추가 (다른 진행 유지) */\n", "")
r("9층 건물 전체가 내 소유다. 1층 카페", "9층 건물 전체를 통째로 판다. 1층 카페"); r("9층 펜트하우스가 내 집이다. 엘리베이터로", "9층 펜트하우스까지 있다. 엘리베이터로")
r("골든캐슬 앞 사파이어 블루 부가티와 그 옆 화이트 부가티는 내 차로, 둘 다 부서지지 않는다.", "시작할 때 승용차와 포르쉐 911을 받는다. 다른 차는 광화문 <b>자동차 매장</b>에서 산다.")
r("버튼을 누르면 내 건물인 골든캐슬 9층 펜트하우스로 자동 이동한다.", "버튼을 누르면 내가 산 집으로 자동 이동한다. 집은 출입구에서 매물을 보고 산다.")
t, n = re.subn(r"내 <b>부가티</b>와 <b>골든캐슬</b> 9층 건물 전체가[^.<]*\. <b>루시퍼</b>와 계약한 상태로 시작[^.<]*\.", "내 <b>승용차</b>와 <b>포르쉐 911</b>로 시작한다. 집도 옷도 악마도 없다.", t); assert n == 1, n
# 이미 하고 있던 사람에게도 1,000만 원과 포르쉐를 딱 한 번 준다
r("/* 기존 저장에 10억 딱 한 번 */", """
 window._giftJust=false;if(!d.gift1){player.money+=10000000;const p=garageSpot(),q=garageCar(8,p.x,p.y,Math.PI/2);cars.push(q);garage.push({m:8,car:q,gift:true});window._giftJust=true;}""")
r('   (window._goldBonusJust?', '   (window._giftJust?"<br>🎁 <b>1,000만 원과 포르쉐 911</b>을 선물로 받았다! 🔑 내 차 버튼으로 찾을 수 있다":"")+(window._goldBonusJust?')
# 저장: 칸 이름과 형식 번호가 달라 내 게임 저장을 읽지도, 넘겨주지도 않는다
r('const SAVE_KEY="72demon-save-v1";', 'const SAVE_KEY="castle-public-save-v1";')
r("return d&&d.v===1&&d.player", "return d&&d.v===101&&d.player")
r("  v:1,savedAt:Date.now(),selChar", "  v:101,gift1:1,savedAt:Date.now(),selChar")
for k in ("castle-tag-open", "castle-reload", "castle-resume", "castle-sera", "castle-notice", "castle-remiel-try"):
    t = t.replace(f'"{k}"', f'"public-{k}"')
# 변경 내역은 새로 시작
i = t.index("const CHANGELOG=["); j = t.index("\n];", i)
t = t[:i] + 'const CHANGELOG=[\n {date:"2026-12-26",title:"캐슬 Castle 공개",items:["서울 오픈월드에서 72악마와 계약하며 살아가는 게임이 열렸다."]}' + t[j:]
r("const RACE_GIFT=0;", "const RACE_GIFT=5;")  # 친구용은 레이싱 연습 기회 5번을 한 번 더 준다
t, n = re.subn(r'const BUILD="[^"]+"', f'const BUILD="{BUILD}"', t); assert n == 1

if OUT.exists(): shutil.rmtree(OUT)
shutil.copytree(SRC / "assets", OUT / "assets")
(OUT / "index.html").write_text(t, encoding="utf-8")
(OUT / "version.json").write_text('{"build": "%s"}\n' % BUILD)
s = (SRC / "sw.js").read_text(encoding="utf-8")
s, n = re.subn(r'const CACHE = "[^"]+"', f'const CACHE = "castlepublic-cache-{BUILD}"', s); assert n == 1
assert s.count('"castle-cache-"') == 1
(OUT / "sw.js").write_text(s.replace('"castle-cache-"', '"castlepublic-cache-"'), encoding="utf-8")
for m in re.finditer(r".{0,50}(500억|Lv\.20|50000000000|72demon-save).{0,50}", t): print("확인:", m.group(0))
