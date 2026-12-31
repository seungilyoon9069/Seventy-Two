# 10번 김강철: 검은 봉 두 개
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
    T=open('kgt.json').read()
    R('shoes:"#efe2cc",skin:"#ffd2a0"}\n];','shoes:"#efe2cc",skin:"#ffd2a0"},\n {desc:"10번 김강철 · 검은 쌍봉",theme:"#e8d28a",hair:"#1b1819",hairD:"#0e0c0d",style:"messy",jacket:"#f3e8d6",shirt:"#f3e8d6",pants:"#d6bc9c",shoes:"#a8713f",skin:"#ffdcc0"}\n];')
    R('({0:"레베카",8:"서재환"}[selChar]','({0:"레베카",8:"서재환",9:"김강철"}[selChar]')
    R('7:"hero8-",8:"hero9-"};','7:"hero8-",8:"hero9-",9:"hero10-"};')
    R('7:"20261227v30",8:"20261229v1"};','7:"20261227v30",8:"20261229v1",9:"20261231v1"};')
    R('s:[619,384,148,384],se:[901,384,153,384]}}};','s:[619,384,148,384],se:[901,384,153,384]}},\n9:{src:"assets/hero10-preview-sheet-v1.png",w:1200,h:768,cells:{nw:[0,0,256,384],n:[300,0,266,384],ne:[600,0,205,384],w:[900,0,203,384],e:[0,384,184,384],sw:[300,384,205,384],s:[600,384,206,384],se:[900,384,205,384]}}};')
    R('Object.values(q).forEach(m=>m._one=true);} /* 7번: 서 있는 칸 하나만 쓴다 */','''Object.values(q).forEach(m=>m._one=true);} /* 7번: 서 있는 칸 하나만 쓴다 */
{const f=k=>loadSprite("assets/hero10-"+k+"-sheet-"+HERO_VER[9]+".png"+ART_R),q=CHAR_SHEETS[9];q.sideL=f("sideL");q.altR=f("altR");q.backL=f("backL");Object.values(q).forEach(m=>m._one=true);} /* 김강철: 이 그림은 봉을 내려놓은 모습 (앉기 · 씻기 · 눕기) */''')
    # 공격: 첫째 단추 = 내려치기 → 휘두르기 → 큰 한 방, 둘째 단추 = 돌려치기 → 되돌려치기 → 큰 한 방
    R('const canKick=()=>(selChar>=6||selChar===0)&&!demonForm,','''const KGT=%s,KG={},KGC=document.createElement("canvas");
/* 표 = [그림 x,y,너비,높이, 발 가운데에서 왼쪽 위까지]. 칸: 0 서기, 1~16 걷기, 17~37 공격, 38~45 봉 돌리기 */
const KG_FIST=[{wind:.05,strike:.09,rec:.13,kg:[[17,.05],[18,.15],[19,.21],[20,.27]]},
               {wind:.05,strike:.09,rec:.15,kg:[[21,.05],[22,.15],[23,.22],[24,.29]]},
               {wind:.14,strike:.11,rec:.18,kg:[[25,.09],[26,.14],[27,.28],[28,.36],[29,.43]]}];
const KG_SPIN=[{wind:.08,strike:.10,rec:.14,kg:[[30,.08],[31,.18],[32,.26],[33,.32]]},
               {wind:.06,strike:.10,rec:.15,kg:[[33,.06],[34,.17],[35,.24],[20,.31]]},
               {wind:.14,strike:.11,rec:.19,kg:[[36,.07],[37,.14],[27,.28],[28,.36],[29,.44]]}];
function kgGet(k){let e=KG[k];if(!e){const im=new Image();e=KG[k]={im,ok:false};im.src="assets/hero10-act-"+k+"-v1.webp";(im.decode?im.decode():new Promise((a,b)=>{im.onload=a;im.onerror=b;})).then(()=>{e.ok=true;}).catch(()=>{setTimeout(()=>{if(KG[k]===e)delete KG[k];},4000);});}return e;}
function kgWarm(dir){for(const k of[dir,...W7D])if(!kgGet(k).ok)return;} /* 지금 방향부터 하나씩 */
function kgDraw(c,k,i,u,hurt,tint){const e=kgGet(k),q=KGT[k]&&KGT[k][i];if(!e.ok||!q)return false;const[X,Y,w,h,ox,oy]=q;c.drawImage(e.im,X,Y,w,h,ox*u,oy*u,w*u,h*u);
 const f=hurt>.24?["#ffffff",.95]:hurt>0?["#ff2244",Math.min(.6,hurt*2.2)]:tint?["#101828",tint]:null;
 if(f){KGC.width=w;KGC.height=h;const g=KGC.getContext("2d");g.drawImage(e.im,X,Y,w,h,0,0,w,h);g.globalCompositeOperation="source-in";g.fillStyle=f[0];g.fillRect(0,0,w,h);const a=c.globalAlpha;c.globalAlpha=a*f[1];c.drawImage(KGC,ox*u,oy*u,w*u,h*u);c.globalAlpha=a;}
 return true;}
const kgWalk=w=>1+Math.floor((((w/(Math.PI*2))%%1)+1)%%1*16+1e-6)%%16;
let kgStill=0;
function kgCell(attackT,go,walk){ /* 지금 보일 칸 */
 if(attackT>0){kgStill=timeNow;const P=atkP(),t=player.atkDur-attackT;if(P.kg)return(P.kg.find(q=>t<q[1])||P.kg[P.kg.length-1])[0];}
 if(go){kgStill=timeNow;return kgWalk(walk);}
 const t=(timeNow-kgStill)%%9-6;return t>=0&&t<.96?38+Math.floor(t/.12):0;} /* 가만히 서 있으면 가끔 봉을 돌린다 */
const canKick=()=>(selChar>=6||selChar===0)&&!demonForm,'''%T)
    R('const atkSet=()=>selChar===8&&canKick()','const atkSet=()=>selChar===9?(isKicker()?KG_SPIN:KG_FIST):selChar===8&&canKick()')
    R('if(w7){w7Warm(dir);sit7Load();}\n','if(w7){w7Warm(dir);sit7Load();}\n const kg=ent===player&&set===CHAR_SHEETS[9]&&!opts.noShadow;if(kg)kgWarm(dir);\n')
    R(' let bodyOff={x:0,y:0};\n const drawFr=(img)',' if(kg&&kgDraw(ctx,dir,kgCell(attackT,moving&&(ent.walkAmp||0)>.2,walk),blocksH*BLOCK*183/192/204,hurt,opts.tint&&(opts.tintA||.45))){ctx.restore();return true;} /* 김강철: 서기 · 걷기 · 봉 휘두르기 */\n let bodyOff={x:0,y:0};\n const drawFr=(img)')
    # 앉은 다리: 허벅지는 반바지, 종아리는 맨다리
    R('S.shoe=[236,214,186];}','S.shoe=[236,214,186];}else if(set===CHAR_SHEETS[9]){S.leg=[214,188,156];S.leg.sh=[250,214,184];S.shoe=[168,113,63];}')
    R('else q=!kind(i-1,j)?mul(leg,1.06,6):!kind(i+1,j)?mul(leg,.72):mul(leg,.92);','else{const g=leg.sh||leg;q=!kind(i-1,j)?mul(g,1.06,6):!kind(i+1,j)?mul(g,.72):mul(g,.92);}')
    # 옷장 미리보기
    R('   if(clothUI.walking&&!clothUI.attacking){\n','   const kgu=44*u*183/192/204;let kgq=0;if(selChar===9){kgWarm(dir);const P=(clothUI.atkCombo||0),L=(KG_FIST[P]||KG_FIST[0]),t=(clothUI.atkPr||0)*(L.wind+L.strike+L.rec);kgq=clothUI.attacking?(L.kg.find(q=>t<q[1])||L.kg[L.kg.length-1])[0]:clothUI.walking?kgWalk(walk):0;c.save();c.scale(sheetFlip(dir)?-1:1,1);kgq=kgDraw(c,dir,kgq,kgu,0);c.restore();}\n   if(kgq){}else if(clothUI.walking&&!clothUI.attacking){\n')
    # 단추와 도움말
    R(':selChar===8&&canKick()?"잽":"주먹";',':selChar===9?"쌍봉":selChar===8&&canKick()?"잽":"주먹";')
    R(':selChar===8?"훅":"발";',':selChar===9?"돌려치기":selChar===8?"훅":"발";')
    R('6:"로우킥·미들킥",8:"잽"}','6:"로우킥·미들킥",8:"잽",9:"쌍봉"}');R('6:"하이킥·팁",8:"훅·어퍼"}','6:"하이킥·팁",8:"훅·어퍼",9:"돌려치기"}')
    R('<b>계약자에게는 맨주먹이 잘 안 통한다!</b>','<b>계약자에게는 "+(selChar===9?"봉이":"맨주먹이")+" 잘 안 통한다!</b>')
    R('#charRow{display:grid;grid-template-columns:repeat(9,1fr)','#charRow{display:grid;grid-template-columns:repeat(10,1fr)')
    R(' {date:"2026-12-30",title:"더 똑똑해진 경쟁자"',' {date:"2026-12-31",title:"새 캐릭터 김강철",items:["10번 <b>김강철</b>을 고를 수 있다. 검은 봉 두 개로 싸운다","첫째 단추는 쌍봉, 둘째 단추는 돌려치기다. 이어서 세 번 누르면 큰 한 방이 나간다","하던 게임에서도 옷장이나 옷가게의 「캐릭터 바꾸기」에서 고를 수 있다"]},\n {date:"2026-12-30",title:"더 똑똑해진 경쟁자"')
    return s
