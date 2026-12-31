v=open('vlp21.py').read()
def q(a,b):
    global v
    assert v.count(a)==1,(v.count(a),a);v=v.replace(a,b)
q('JAIL_STAR={4:180,5:300,6:600,7:1200},JAIL_MAX=1500','JAIL_STAR={4:360,5:600,6:1200,7:2400},JAIL_MAX=3000')
q('clamp(60+pts*4,60,150)))+extra','clamp(60+pts*4,60,150)*2))+extra')
q('4개 <b>3분</b>, 5개 <b>5분</b>, 6개 <b>10분</b>, 7개 <b>20분</b>','4개 <b>6분</b>, 5개 <b>10분</b>, 6개 <b>20분</b>, 7개 <b>40분</b>')
i=v.rstrip().rfind('\n    return s')
v=v[:i]+"\n    R('(300000+t.base*20000)','(300000+t.base*10000)') # 형은 두 배, 벌금은 그대로"+v[i:]
open('vlp21.py','w').write(v)
