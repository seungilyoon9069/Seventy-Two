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
# 용병과 유물은 서버에 하나씩
r('let ONS' if False else 'var ONS={o:[],c:[]};','var ONS={o:[],c:[]};const onTk=(k,i)=>typeof ON!=="undefined"&&ON.tk(k,i),onRl=k=>typeof ON!=="undefined"&&ON.rt(k);')
r('if(!u.includes(i))return i;return-1;};','if(!u.includes(i)&&!onTk(k,i))return i;return-1;};')
r('?!tmOwn(k)&&!rvOf(k):gdNext(k)','?!tmOwn(k)&&!rvOf(k)&&!onTk(k,0):gdNext(k)')
r('!rlHas(k)&&!rlGone()[k]','!rlHas(k)&&!rlGone()[k]&&!onRl(k)',2)
r('if(rlHas(k)||rlGone()[k]||n++>120)return;','if(rlHas(k)||rlGone()[k]||onRl(k)||n++>120)return;')
r('const sjFree=()=>!rlHas("hunmin")&&','const sjFree=()=>!rlHas("hunmin")&&!onRl("hunmin")&&')
r('const drumFree=()=>!rlHas("sword")&&','const drumFree=()=>!rlHas("sword")&&!onRl("sword")&&')
r('if(A.lead===99&&player.money>=A.v){player.money-=A.v;','if(A.lead===99&&player.money>=A.v){player.money-=A.v;ON.pay(A.k,A.v);')
r('if(!rlGone()[k])return;player.money-=v;','if(!rlGone()[k])return;player.money-=v;ON.pay(k,v);')
r('player.money-=P.v;S.w[i]+=P.v;setTimeout(()=>rlGet(P.id),1200);','player.money-=P.v;S.w[i]+=P.v;ON.pay(P.id,P.v);setTimeout(()=>rlGet(P.id),1200);')
# 사람끼리 싸우기 · 구역 전쟁. "pl" = 다른 플레이어가 가진 구역
r(' if(inStation||inInterior){ /* 건물 안에서도 공격할 수 있다 */',' if(typeof ON!=="undefined"&&ON.strike(inArc,dmg))return;\n if(inStation||inInterior){ /* 건물 안에서도 공격할 수 있다 */')
r('   if(p.friendly){let hit=false;\n','   if(p.friendly){let hit=false;if(typeof ON!=="undefined"&&ON.shot(p)&&!p.pierce)return false;\n')
r('const pvOn=()=>enemies.some(','const pvOn=()=>typeof ON!=="undefined"&&ON.fight()||enemies.some(')
r(' opts=opts||{};let hit=0;dmg*=rlUp("skill");\n',' opts=opts||{};let hit=0;dmg*=rlUp("skill");if(!opts.enemiesOnly&&!angelAtk&&typeof ON!=="undefined")hit+=ON.aoe(cx,cy,radius,dmg);\n')
# 경찰은 모두에게 같다: 한 사람이 움직이고 나머지는 받아서 본다
r(' police.forEach(p=>{if(p.dead||updateJailGuard(p,dt)||thrallWalkOff(p,dt))return;\n',' police.forEach(p=>{if(p.dead||p._on&&ON.ghost(p,dt)||updateJailGuard(p,dt)||thrallWalkOff(p,dt))return;\n')
r('   if(copLaw(p,dt))return; /*','   if(typeof ON!=="undefined"&&ON.copGo(p,dt))return;\n   if(copLaw(p,dt))return; /*')
r(' const e=nearestEnemy(560);\n',' const e=nearestEnemy(560)||(typeof ON!=="undefined"?ON.foe(560):null);\n')
r('my:{n:"나",ic:"⭐",col:"#4ade80",hq:-1}};','my:{n:"나",ic:"⭐",col:"#4ade80",hq:-1},pl:{n:"다른 플레이어",ic:"🔷",col:"#38bdf8",hq:-1}};')
r('n:{hg:14,mayor:10,ic:6,my:0},team','n:{hg:14,mayor:10,ic:6,my:0,pl:10},team')
r('my:["우리 팀원","cit3"]}[f]','my:["우리 팀원","cit3"],pl:["구역을 지키는 용병","cit3"]}[f]')
r('n=f==="mayor"?Math.min(12,(tfStr(f)-3)|0):f==="my"','n=f==="pl"?Math.min(16,ON.zl(turfAt(x,y))*.6|0):f==="mayor"?Math.min(12,(tfStr(f)-3)|0):f==="my"')
r('const f=tfHit&&timeNow-tfHit.t<12?tfHit.f:null;','const f=tfHit&&timeNow-tfHit.t<12&&tfHit.f!=="pl"?tfHit.f:null;')
r(' if(f==="my")return{t:"구역 주인",',' if(f==="pl")return{t:"구역 주인",n:"다른 플레이어",lv:"?",at:"",img:null,id:"pl"};\n if(f==="my")return{t:"구역 주인",')
r('if(rvAlly(f,o)||o==="my"&&(alF(f)||shOn()))return 0;','if(o==="pl"||rvAlly(f,o)||o==="my"&&(alF(f)||shOn()))return 0;')
r('const o=hgOf().o[z];return o!=="my"&&','const o=hgOf().o[z];return o!=="my"&&o!=="pl"&&')
r('(o==="my"?"":"우두머리<br>")+"<b>"+escHtml(tfBoss(o).n)+"</b><br>Lv."+tfBoss(o).lv','(o==="my"||o==="pl"?"":"우두머리<br>")+"<b>"+escHtml(o==="pl"?ON.zn(i):tfBoss(o).n)+"</b><br>Lv."+(o==="pl"?ON.zl(i):tfBoss(o).lv)')
r('👥 팀 관리</button>\':"")+\'</div>\';}).join("")+\'</div>\'+\n','👥 팀 관리</button>\':ON.zBtn(i))+\'</div>\';}).join("")+\'</div>\'+\n')
r(' $("uiClose").onclick=closePanel;alBind();$("shB").onclick=()=>shGo();drawTurf($("tfMap"));',' $("uiClose").onclick=closePanel;alBind();$("shB").onclick=()=>shGo();ON.zBind();drawTurf($("tfMap"));')
r('if("serviceWorker" in navigator){','if(false){')
t,n=re.subn(r'const BUILD="[^"]+"',f'const BUILD="{B}"',t);assert n==1
t=re.sub(r'(["`(])assets/',r"\1../castle/assets/",t.replace('href="assets/manifest.webmanifest"','href="data:,"'))
i=t.rindex("</script>")+9
t=t[:i]+f'\n<script src="config.js?{B}"></script>\n<script src="fb.js?{B}"></script>\n<script src="online.js?{B}"></script>'+t[i:]
if OUT.exists():shutil.rmtree(OUT)
OUT.mkdir();(OUT/"index.html").write_text(t,encoding="utf-8");(OUT/"version.json").write_text('{"build": "%s"}\n'%B)
for f in("fb.js","online.js","config.js"):shutil.copy(HERE/f,OUT/f)
