import shutil
from PIL import Image
sz=[]
for j in range(4):
    q=Image.open(f'shots/ct{j}.png');q.save(f'st/demon/assets/car-cash{j+1}-v1.webp',quality=92,method=6);sz.append(q.size)
nm=['소형 현금 수송차','중형 현금 수송차','장갑 현금 수송차','대형 현금 수송차']
W=''.join(f'\n cash{j+1}:{{name:"{nm[j]}",r:[0,0,{a},{b}],img:"car-cash{j+1}-v1.webp"}},' for j,(a,b) in enumerate(sz))
s=open('vlp21.py').read();i=s.rstrip().rfind('\n    return s')
E=r"""
    # ===== 현금 수송차, 교도소 사이렌 소리 =====
    R(' wreck:{name:"레카차"',WCASH.strip('\n')+'\n wreck:{name:"레카차"')
    R('function tickGangCars(dt){',open('cash.js').read()+'function tickGangCars(dt){')
    R('tickGangCars(dt);tickBank(dt);','tickGangCars(dt);cashTick(dt);tickBank(dt);')
    R('function carMaxHp(c){','function carMaxHp(c){if(c.cash)return cashHp(c.cash);')
    R('return 0;if(c.dead||c.burning)return 5;','return 0;if(c.dead&&c.cash)return 4;if(c.dead||c.burning)return 5;')
    R('  if(!c.traffic||c.dead||!c.lane||c.gang)continue;','  if(!c.traffic||c.dead||!c.lane||c.gang||c.cash)continue;')
    R('if(c.traffic&&!c.dead&&!c.gang&&dist(c,player)>900)','if(c.traffic&&!c.dead&&!c.gang&&!c.cash&&dist(c,player)>900)')
    R(' if(c===player.inCar&&opts.byPlayer)return false;',' if(c.cash){if(!opts.byPlayer)dmg*=.1;else{if(opts.col)dmg*=(590+50*player.level)/640;cashHurt(c,dmg);}}\n if(c===player.inCar&&opts.byPlayer)return false;')
    R(' if(c.dead||c.burning||toughCar(c))return; /* 내 부가티는',' if(c.cash&&!c.dead){cashBurst(c);return;}\n if(c.dead||c.burning||toughCar(c))return; /* 내 부가티는')
    R('for(const c of cars){if(c.dead||c.burning||c.kind==="amb"||','for(const c of cars){if(c.dead||c.burning||c.cash||c.kind==="amb"||')
    R('function enterCar(c){\n','function enterCar(c){\n if(c.cash)return;\n')
    R('function updateGuard(e,d,t,dt,finish){\n','function updateGuard(e,d,t,dt,finish){\n if(e._cg){cashGuard(e,t,dt,finish);return;}\n')
    R('function guardHit(e,src,by){\n','function guardHit(e,src,by){\n if(e._cg){if(!isThrall(e)&&e.hp>0){if(by||src===player||isThrall(src))e._foe=player;else if(!e._foe&&src&&!src.dead&&enemies.includes(src))e._foe=src;}return;}\n')
    R('function guardDown(e,mine){','function guardDown(e,mine){if(e._cg)return;')
    R('const guardsNear=m=>enemies.some(e=>e.sub==="guard"&&','const guardsNear=m=>enemies.some(e=>e.sub==="guard"&&!e._cg&&')
    R('f:()=>{drawCar(c);if(c.shineT>timeNow)carShine(c);}});});','f:()=>{drawCar(c);if(c.shineT>timeNow)carShine(c);if(c.cash)drawCashBar(c);}});});\n if(!inInterior&&!inStation)cashBags.forEach(b=>{if(inView(b.x,b.y,40))drawables.push({y:b.y,f:()=>drawCashBag(b)});});')
    R('if(q.owned&&!q.dead&&q!==player.inCar)mapDot(c,X(q.x),Y(q.y),5,"#2f9e55");});','if(q.owned&&!q.dead&&q!==player.inCar)mapDot(c,X(q.x),Y(q.y),5,"#2f9e55");});mapCash(c,X,Y,5,true);')
    R(' /* 내 것 */\n',' mapCash(c,X,Y,4.4*u);\n /* 내 것 */\n')
    R('function startNewGame(){','function startNewGame(){cashBags=[];cashT=rand(100,200);')
    R(' if(player.jailed&&(player.prison?prisonAlarm>0:jbT>0&&jhOn()))return[.5,0,false]; /* 감옥 안 사이렌 */\n','')
    R('function sirenTick(quiet){\n',open('jsir.js').read()+'function sirenTick(quiet){jSirTick(quiet);\n')"""
E=E.replace('WCASH.strip(\'\\n\')',repr(W.strip('\n')))
s=s[:i]+E+s[i:]
a='items:["용병 도감에 SSS급 <b>블라인드 수아</b>'
assert s.count(a)==1
s=s.replace(a,'items:["<b>현금 수송차</b>가 가끔 도로를 다닌다. 부수면 돈 가방이 쏟아진다. 큰 차일수록 단단하고 경비가 많고 돈도 많다","탈옥이 들키면 교도소에 <b>사이렌 소리</b>가 길게 울린다","용병 도감에 SSS급 <b>블라인드 수아</b>')
open('vlp21.py','w').write(s)
v=open('vlp.py').read();assert '20261231-292' in v;open('vlp.py','w').write(v.replace('20261231-292','20261231-293'))
