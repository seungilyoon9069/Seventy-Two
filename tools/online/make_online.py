"""castle/ → online/ (온라인 전용 화면). 싱글 세 게임은 건드리지 않는다. 쓰는 법: python3 make_online.py <st 폴더> <build>"""
import re,shutil,sys
from pathlib import Path
ST=Path(sys.argv[1]);HERE=Path(__file__).resolve().parent;OUT=ST/"online";B=sys.argv[2]
t=(ST/"castle/index.html").read_text(encoding="utf-8")
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
r('const SAVE_KEY="castle-public-save-v1";','let SAVE_KEY="castle-online-none";var ONS={o:[],c:[]}; /* 온라인: 보낼 상자, 받은 선물 번호 */')
r('const SAVE_BACKUP_KEY=','let SAVE_BACKUP_KEY=')
r("return d&&d.v===101&&d.player","return d&&d.v===103&&d.player");r("  v:101,gift1:1,savedAt","  v:103,on:ONS,gift1:1,savedAt")
t=t.replace('"public-castle','"online-castle')
r(' if(petVisible())drawables.push({y:pet.y+3,f:()=>drawPet()});',' if(typeof ON!=="undefined")ON.draw(drawables);\n if(petVisible())drawables.push({y:pet.y+3,f:()=>drawPet()});')
r('if(!inInterior&&!inStation){drawStallRuin();','if(typeof ON!=="undefined")ON.mine();\n if(!inInterior&&!inStation){drawStallRuin();')
r('if("serviceWorker" in navigator){','if(false){')
t,n=re.subn(r'const BUILD="[^"]+"',f'const BUILD="{B}"',t);assert n==1
t=re.sub(r'(["`(])assets/',r"\1../castle/assets/",t.replace('href="assets/manifest.webmanifest"','href="data:,"'))
i=t.rindex("</script>")+9
t=t[:i]+f'\n<script src="config.js?{B}"></script>\n<script src="fb.js?{B}"></script>\n<script src="online.js?{B}"></script>'+t[i:]
if OUT.exists():shutil.rmtree(OUT)
OUT.mkdir();(OUT/"index.html").write_text(t,encoding="utf-8");(OUT/"version.json").write_text('{"build": "%s"}\n'%B)
for f in("fb.js","online.js","config.js"):shutil.copy(HERE/f,OUT/f)
