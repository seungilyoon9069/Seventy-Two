p='st/demon/index.html';s=open(p).read()
def R(a,b):
    global s;assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
R("""'<div class="dlgPortrait" style="background-image:url('+npcArt(o.sprite)+');'+(""","""'<div class="dlgPortrait" style="background-image:url('+(o.sprite==="killer1"?"assets/folk8-n-killer-v1.webp":npcArt(o.sprite))+');'+(o.sprite==="killer1"?'background-size:120% auto;background-position:50% 0;background-repeat:no-repeat':""")
R('20261230-224','20261230-225')
R('{date:"2026-12-30",title:"새 시민 · 체포','{date:"2026-12-30",title:"연쇄 살인마 조수혁",items:["연쇄 살인마가 새 모습으로 바뀌었다. 이름은 조수혁, 서른두 살이다","신창운이 옆이나 뒤를 볼 때 보이지 않던 오류를 고쳤다"]},\n {date:"2026-12-30",title:"새 시민 · 체포')
R(' ["🏃 탈옥수 신창운",',' ["🔪 연쇄 살인마 조수혁","평범한 사람처럼 걷다가 보는 사람이 없을 때 덮친다. 정체가 드러나면 경찰도 쫓는다."],\n ["🏃 탈옥수 신창운",')
open(p,'w').write(s);open('st/demon/version.json','w').write('{"build": "20261230-225"}\n')
q='st/demon/sw.js';t=open(q).read();open(q,'w').write(t.replace('cache-20261230-224','cache-20261230-225'))
