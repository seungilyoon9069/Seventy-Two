s=open('lawtalk.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,a;s=s.replace(a,b)
r('p:0,j:"전설의 변호사",fk:"muhyeok",','''p:0,j:"전설의 변호사",fk:"muhyeok",
  hi:"음, 자네로군.|무슨 일인가.",hiF:"어서 오게. 차가 마침 알맞게 식었네.",hiM:"할 말이 남았는가.",name:"권무혁일세.",age:"예순하나일세. 아직 한창이지.",
  how:"늘 그렇듯 평온하네.|판결문을 읽고 있었지. 별일 없네.",do_:"차를 마시고 있었네.",where:"법원 근처일세.",wx:"이런 날은 걷기 좋지.",eat:"소박한 국밥이 제일이네.",
  ty:"인사는 이긴 다음에 받겠네.",bye:"살펴 가게.",nice:"듣기 좋은 말이군. 그래도 수임료는 그대로일세.",yes:"그러지.",no:"그건 곤란하네.",ok:"적어 두게. 급할 때만 걸게.",love:"허허, 농담도 잘하는군.",sorry:"됐네. 잊었네.",why:"이유 없는 일은 없다네.",''')
r(' else if(has(/더듬|',' else if(has(/(나|내|저)(한테|에게|랑)?(올래|와라|일할래|일하자)|부하|우리편|스카우트/))k="def";\n else if(has(/더듬|')
open('lawtalk.js','w').write(s)
