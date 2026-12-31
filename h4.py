import re
p='st/demon/index.html';t=open(p).read()
def R(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:80])
    t=t.replace(a,b)
R('{const b=BUILDINGS[i];if(b.name==="덕수궁"&&b.y>4000)BUILDINGS.splice(i,1);','{const b=BUILDINGS[i],K="b|"+Math.round(b.x)+"|"+Math.round(b.y);if(b.name==="덕수궁"&&b.y>4000){DEALER_GONE.add(K);BUILDINGS.splice(i,1);continue;}if(landKey(b.name))b.k0=K;')
R('"b|"+Math.round(ox)+"|"+Math.round(oy));','b.k0||"b|"+Math.round(ox)+"|"+Math.round(oy));')
R('{x:6350,y:2330}','{x:6570,y:2330}')
i=t.index('"남산공원"');print(t[i-120:i+80])
open(p,'w').write(t)
