import json,re
p='st/demon/index.html';t=open(p).read()
def R(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:80])
    t=t.replace(a,b)
R('if(b.fireStation)b.w=320;if(landKey(b.name)==="cable"){b.x-=10;b.w=320;}}','''if(b.fireStation)b.w=320;const L=landKey(b.name);if(L==="cable"){b.x-=10;b.w=320;}
 if(L==="museum")b.y-=75;if(L==="station")b.x-=40;if(L==="army"){b.x+=120;b.w=440;} /* 옆 가게에 가리지 않게 */
 if(b.name==="한복 상가"&&b.x<2500&&b.y<900)b.w=200;if(b.name==="분당 카페"&&Math.abs(b.x-20030)<60&&b.y>2600&&b.y<3200)b.w=290;}''')
l=json.load(open('land.json'));T=l['tower']
i=t.index('Object.assign(SHOP_R,{');j=t.index(');\nfor(const id in SHOP_R)',i);o=json.loads(t[i+len('Object.assign(SHOP_R,'):j]);b=o['cable']['b'];o=l;o['cable']['b']=b
t=t[:i]+'Object.assign(SHOP_R,'+json.dumps(o,ensure_ascii=False,separators=(',',':'))+t[j:]
open(p,'w').write(t)
