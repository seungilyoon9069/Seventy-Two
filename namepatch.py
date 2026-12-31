p='st/demon/index.html';t=open(p).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
# 시민 이름표와 나이를 화면에서 지운다
R(' /* 이름 있는 NPC: 이름표 */\n','')
R(' if(nameKnown(c))drawNameTag(c,c.y-(seated?92:104)-(weather==="rain"&&c.umbrella?14:0));\n','')
R('\n police.forEach(p=>{if(!p.dead&&nameKnown(p)&&inView(p.x,p.y,120))drawNameTag(p,p.y-108);});\n enemies.forEach(e=>{if(!e.dead&&e.known&&e.kind==="city"&&inView(e.x,e.y,120))drawNameTag(e,e.y-112);});}','}')
i=t.index('function drawNameTag(e,topY)');j=t.index('function drawKnownNames()');t=t[:i]+t[j:]
R(' floater(e.x,e.y-112,"📇 "+trueName(e)+" ("+ageOf(e)+")","#ffd60a");\n','')
R('"</b> ("+ageOf(e)+"세)<br>"+how,3200)','"</b><br>"+how,3200)')
R('label:"E 💬 "+showName(talkCit)+"에게"','label:"E 💬 "+roleName(talkCit)+"에게"')
# 새 땅 들판에서 옮길 자리가 없어 겹친 시골 건물은 세우지 않는다
R('b.x=q.x;b.y=q.y;break find;}});}\n','''b.x=q.x;b.y=q.y;break find;}});
 for(let i=BUILDINGS.length;i--;){const b=BUILDINGS[i];if(FM.test(b.pic)&&(b.x>24320||b.y>19380)&&(road(b)||near(b).some(o=>hit(box(b),box(o)))))BUILDINGS.splice(i,1);}}
''')
R(' ["🚇 새 지하철역"',' ["🏷 시민 이름표를 없앴다","사람들 머리 위에 이름과 나이가 더는 뜨지 않는다."],\n ["🚇 새 지하철역"')
R('하남·동작·서초·강남·송파·과천·성남</b>까지 면적 10배로 넓어진','하남·동작·서초·강남·송파·과천·성남·양평·이천·수원·용인</b>까지 넓어진')
open(p,'w').write(t)
