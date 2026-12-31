v=open('vlp21.py').read();i=v.rstrip().rfind('\n    return s')
v=v[:i]+r"""
    # ===== 별 개수로 정하는 형량: 4개 3분, 5개 5분, 6개 10분, 7개 20분 =====
    R('function addSentence(n){sentenceT=Math.min(600,sentenceT+n);','const JAIL_STAR={4:180,5:300,6:600,7:1200},JAIL_MAX=1500,koT=n=>{n=Math.ceil(n);const m=Math.floor(n/60),q=n%60;return m?m+"분"+(q?" "+q+"초":""):q+"초";};\nfunction addSentence(n){sentenceT=Math.min(JAIL_MAX,sentenceT+n);')
    R('Math.min(480,Math.round(clamp(60+pts*4,90,300))+extraSentence)','Math.min(JAIL_MAX,(JAIL_STAR[st]||Math.round(clamp(60+pts*4,60,150)))+extraSentence)')
    R('trial.base=Math.min(480,trial.base+n)','trial.base=Math.min(JAIL_MAX,trial.base+n)')
    R('base:clamp(+t.base||6,5,480)','base:clamp(+t.base||6,5,JAIL_MAX)')
    R('다음에 잡히면 구형 +25초','다음에 잡히면 구형 +1분')
    R("징역 <b>'+t.base+'초</b>를 구형합니다","징역 <b>'+koT(t.base)+'</b>을 구형합니다")
    R("줄어든 '+Math.round(t.base*.9)+'초</small>","줄어든 '+koT(Math.round(t.base*.9))+'</small>")
    R('징역 "+t.base+"초로 줄었다','징역 "+koT(t.base)+"로 줄었다')
    R('title="⛓ 징역 "+sentenceT+"초"','title="⛓ 징역 "+koT(sentenceT)',2)
    R('"구형 "+t.base+"초에서 조금','"구형 "+koT(t.base)+"에서 조금')
    R("<small>징역 '+jt+'초</small>","<small>징역 '+koT(jt)+'</small>")
    R('const sN=Math.ceil(sentenceT)+"초"','const sN=koT(sentenceT)')
    R('(남은 형량 "+Math.ceil(sentenceT)+"초)"','(남은 형량 "+koT(sentenceT)+")"',2)"""+v[i:]
a='items:["재판이 커졌다.';assert v.count(a)==1
v=v.replace(a,'items:["수배 별이 많을수록 형이 길다. 4개 <b>3분</b>, 5개 <b>5분</b>, 6개 <b>10분</b>, 7개 <b>20분</b>","재판이 커졌다.')
open('vlp21.py','w').write(v)
q=open('vlp.py').read();assert q.count('20261231-293');open('vlp.py','w').write(q.replace('20261231-293','20261231-294'))
