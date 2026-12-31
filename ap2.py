p="demon/index.html";t=open(p,encoding="utf-8").read()
def r(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:80]);t=t.replace(a,b)
r("/* ===== 차 파손 세 단계: 2 앞범퍼 · 3 뒷범퍼까지 · 4 지붕까지 (0 멀쩡, 5 터져서 탄 차) =====","/* ===== 차 파손 다섯 단계: 1 앞이 살짝 · 2 앞이 더 많이 · 3 뒤와 옆까지 · 4 지붕까지 · 5 불타고 터져 검게 탐 =====")
r("if(c.dead)return 5;\n const r=c.hp/(c.maxhp||1),d=c.dent||0;","if(c.dead||c.burning)return 5;\n const r=c.hp/(c.maxhp||1),d=c.owned?0:c.dent||0; /* 내 차는 체력만 본다: 고치면 바로 깨끗해지고 제 속도를 낸다 */")
r("Math.max(c.burning||r<.28?4:r<.58?3:r<.86?2:0,d>1.6?3:d>.35?2:0);}","""Math.max(r<.22?4:r<.44?3:r<.65?2:r<.86?1:0,d>1.2?2:d>.35?1:0);}
const HURT_SP=[1,.8,.6,.4,.2,0],HURT_GRIP=[1,1,1,.62,.32,0]; /* 단계마다 남는 최고 속도와 핸들 */""")
r("[0,0,.085,.125,.17,.17][s]*H","[0,.04,.085,.12,.17,.17][s]*H")
r("Db=[0,0,0,.09,.14,.14][s]*H","Db=[0,0,0,.09,.14,.14][s]*H,Ds=[0,0,0,.1,.13,.13][s]*W")
r("H-L,b,L,x,H-L,b,L-d);}}}\n","""H-L,b,L,x,H-L,b,L-d);}}
  if(Ds){const t=mk(),L=Math.round(W*.36);t.getContext("2d").drawImage(o,0,0);const a0=Math.round(H*.2),a1=Math.round(H*.82);g.clearRect(0,a0,L,a1-a0);g.clearRect(W-L,a0,L,a1-a0); /* 옆구리 */
   for(const k of[0,1]){const m=k?.62:.42;for(let y=a0;y<a1;y+=u){const h=Math.min(u,a1-y),d=sn(Ds*Math.max(0,1-Math.abs(y/H-m)/.17)*(.7+.6*q()));if(k)g.drawImage(t,W-L,y,L,h,W-L,y,L-d,h);else g.drawImage(t,0,y,L,h,d,y,L-d,h);}}}}
""")
r("if(has(2))L.push([.1+q()*.8,.74+q()*.22]);","if(has(2))L.push([.1+q()*.8,.74+q()*.22],[q()<.5?.06+q()*.16:.78+q()*.16,.25+q()*.5]);")
r("m=[0,0,34,30,30,16][s]","m=[0,12,26,30,30,16][s]")
r("for(let i=0;i<110;i++){const e=q();R(e<.5","for(let i=0;i<[0,40,90,110,110,110][s];i++){const e=q();R(e<.5")
r(" if(s>1)for(let i=0;i<s*2-1;i++)"," for(let i=0;i<s*2-1;i++)")
r(" if(s>1)for(let i=0;i<4+s;i++){const p=at(),a"," for(let i=0;i<[0,2,6,7,8,8][s];i++){const p=at(),a")
r('["","","🔧 앞범퍼가 찌그러졌다","🔨 뒷범퍼까지 찌그러졌다","💥 지붕까지 부서졌다! 곧 터진다"][hs]','["","🔧 1단계 파손 · 속도 -20%","🔧 2단계 파손 · 속도 -40%","🔨 3단계 파손 · 속도 -60%, 핸들이 둔하다","💥 4단계 파손 · 속도 -80%, 핸들이 말을 안 듣는다!"][hs]')
r("damageCar(c,crashDmg,{byPlayer:false,dent:.2,","damageCar(c,Math.max(crashDmg,crashMin(c,Math.abs(_preCollideSpeed),1)),{byPlayer:false,")
r("damageCar(c,Math.min(90,Math.max(0,rel-80)*0.34/Math.sqrt(ratio)),\n         {byPlayer:false,dent:clamp(.13/ratio,.03,.3),","damageCar(c,Math.max(Math.min(90,Math.max(0,rel-80)*0.34/Math.sqrt(ratio)),crashMin(c,rel/CAR_HURT,ratio)),\n         {byPlayer:false,")
r("if(opts.dent)c.dent=Math.min(3,(c.dent||0)+opts.dent);","")
r("const CAR_HURT=.55;","const crashMin=(c,v,ratio)=>c.kind===\"tank\"||v<140?0:c.maxhp*.055*Math.sqrt(1550/Math.max(400,c.maxhp))*clamp(v/420,.3,1.3)*clamp(1/ratio,.15,1.6); /* 한 번 박을 때 적어도 이만큼은 망가진다. 튼튼한 차와 무거운 차는 덜하다 */\nconst CAR_HURT=.55;")
r("const feel=carFeel(c),grass=!tank&&onField(c.x,c.y),terrCap=feel[0]*(grass?feel[4]||.62:1);","const hs=hurtStage(c),slow=HURT_SP[hs],grip=HURT_GRIP[hs],feel=carFeel(c),grass=!tank&&onField(c.x,c.y),terrCap=Math.max(1,feel[0]*(grass?feel[4]||.62:1)*slow); /* 파손 단계만큼 느려진다 */")
r(" const il=Math.hypot(ix,iy);\n const gasIn=il>0.08;"," if(hs===5)ix=iy=0; /* 불붙은 차는 움직이지 않는다 */\n else if(hs>2&&Math.hypot(ix,iy)>.08){const w=Math.sin(timeNow*1.9)*(hs>3?.42:.14)+(hs>3?.16:0),a=Math.cos(w),b=Math.sin(w),x=ix;ix=x*a-iy*b;iy=x*b+iy*a;} /* 핸들이 한쪽으로 쏠린다 */\n const il=Math.hypot(ix,iy);\n const gasIn=il>0.08;")
r("!reversing&&!tank&&sp0>60)","!reversing&&!tank&&sp0>60*Math.max(.3,slow))")
r("Math.min(3.4,feel[2]/sp0),dt,Math.max(3,feel[2]/280))","Math.min(3.4,feel[2]/sp0)*grip,dt,Math.max(3,feel[2]/280)*Math.max(.4,grip))")
r(" if(c.burning){c.vx*=Math.pow(0.25,dt);c.vy*=Math.pow(0.25,dt);} /* 불붙으면 출력이 떨어진다 */\n","")
r("""+" · ":"🚗 ")+kmh+" km/h";""","""+" · ":"🚗 ")+kmh+" km/h"+(hurtStage(_c)?" · 🔧 파손 "+hurtStage(_c)+"단계":"");""")
r("c.dead||c.burning?500000:c.hp<c.maxhp*.7?200000:0;}","c.dead||c.burning?500000:c.hp<c.maxhp*.86?200000:0;}")
# 다른 차도 똑같이 느려진다
r("let target=c.base*TRAFFIC_K*(weather","let target=c.base*TRAFFIC_K*HURT_SP[hurtStage(c)]*(weather")
r("let target=cap*clamp(Math.cos(diff),0.24,1);","let target=cap*HURT_SP[hurtStage(c)]*clamp(Math.cos(diff),0.24,1);")
r("<b>앞범퍼, 뒷범퍼, 지붕</b> 순서로 세 단계에 걸쳐 부서진다. 고치면 다시 깨끗해진다.","<b>다섯 단계</b>로 부서진다. 앞이 찌그러지고, 뒤와 옆, 지붕까지 부서지다가 불타서 폭발한다. 단계마다 <b>속도가 20%씩</b> 떨어지고 3단계부터는 핸들도 말을 안 듣는다. 고치면 다시 멀쩡해진다.")
r("앞범퍼, 뒷범퍼, 지붕 순서로 부서진다","다섯 단계로 부서지고, 단계마다 속도가 20%씩 떨어진다")
open(p,"w",encoding="utf-8").write(t)
