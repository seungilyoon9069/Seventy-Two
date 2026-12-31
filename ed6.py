c=open('court.js').read()
import re
i=c.index('/* 국선 변호사: 재판 동안만');j=c.index('function trialAsk(t){')
c=c[:i]+'''/* 국선 변호사 김병구: 말을 더듬는다. 낱말 첫 글자를 한 번 더 말한다 */
const stut=s=>{let n=0;return s.replace(/(^|[ “])([가-힣])(?=[가-힣])/g,(m,a,b)=>n++%3?m:a+b+", "+b);};
'''+c[j:]
def r(a,b):
    global c
    assert c.count(a)==1,a;c=c.replace(a,b)
r('👔 변호사에게 맡긴다<small>','👔 \'+(L==="gov"?"김병구":"변호사")+\'에게 맡긴다<small>')
r('''“이의 있습니다! '+(e?e[3]:"증인은 그날 술을 마셨습니다. 똑똑히 봤다는 말은 믿기 어렵습니다!")+'”''',''''+(L==="gov"?"김병구 ":"")+'“'+(x=>L==="gov"?stut(x):x)("이의 있습니다! "+(e?e[3]:"증인은 그날 술을 마셨습니다. 똑똑히 봤다는 말은 믿기 어렵습니다!"))+'”''')
r('go(ok?2:0,"");','go(ok?2:0,L==="gov"?ok?"✅ 김병구가 안경을 고쳐 쓰며 작게 웃었다":"📄 김병구가 서류를 와르르 떨어뜨렸다":"");')
open('court.js','w').write(c)
v=open('vlp21.py').read()
def q(a,b):
    global v
    assert v.count(a)==1,a;v=v.replace(a,b)
q('const c=id===\\"lawyer\\"&&t.lawyer===\\"gov\\"?govLaw():citizens.find','const c=citizens.find')
q("    R(' const on=courtOpen();if(on!==courtZ){',' const on=courtOpen();if(!on&&citizens.some(c=>c._law0))citizens=citizens.filter(c=>!c._law0);\\n if(on!==courtZ){')\n",'')
q('name:"국선 변호사",bonus:0','name:"국선 변호사 김병구",bonus:0')
q('<b>국선 변호사</b>는 무료다','<b>국선 변호사 김병구</b>는 무료다')
i=v.rstrip().rfind('\n    return s')
v=v[:i]+r"""
    # ===== 국선 변호사 김병구 =====
    R('function courtNpc(t,id){return id==="lawyer"&&t.topLaw?"lawyer2":id;}','function courtNpc(t,id){return id!=="lawyer"?id:t.lawyer==="gov"?"lawyer0":t.topLaw?"lawyer2":id;}')
    R('그만큼 비싸긴 합니다만."}\n];','그만큼 비싸긴 합니다만."},\n {id:"lawyer0",name:"국선 변호사 김병구",role:"하급 국선 변호사",sprite:"cit1",fk:"byeonggu",x:2005,y:1660,flavor:"저, 저기… 국, 국선 변호사 김병구입니다. 도, 돈은 안 받습니다. 저, 정말이에요."}\n];')
    R('if(n.fix)knDress(c,n.fix);','if(n.fix)knDress(c,n.fix);if(n.fk)fkSet(c,n.fk);')
    R('FOLK8["n-robber2"].v=2;','FOLK8["n-robber2"].v=2;FOLK8["n-byeonggu"]={im:null,w:236,h:300,tall:272,base:9,n:1,a8:0,rows:FK_ROWS,at:FK_ROWS.map((_,i)=>[[0,i*300,236,300,0,0]])};FW_NONE.push("n-byeonggu");')
    R('function talkLines(c,topic){','''const BG_SAY=["저, 저기… 지, 지금 맡은 사건이 여, 여든일곱 건이에요. 오, 오늘 아침에 세 건이 더 왔어요.","어, 어제도 사무실에서 잤습니다. 서, 서류가 이불이에요. 새, 생각보다 따뜻합니다.","제, 제가 말은 더듬어도 기, 기록은 끝까지 읽습니다. 하, 한 장도 안 빼고요.","수, 수임료요? 저, 저는 안 받습니다. 나, 나라에서 조금 나와요. 저, 정말 조금…","이, 이겨 본 적이요? 이, 있습니다! 하, 한 번… 아, 아니, 두 번이요.","서, 서정혁 선배님은 양복이 참 비싸 보이죠. 저, 저는 이 양복 하나로 오 년째입니다.","재, 재판이 있으면 부르세요. 떠, 떨리긴 해도 도, 도망은 안 갑니다."];
function talkLines(c,topic){if(c.npcId!=="lawyer0")return talkLines0(c,topic);return topic==="daily"?pick(BG_SAY):stut(talkLines0(c,topic));}
function talkLines0(c,topic){''')
    R('["판사","검사","변호사","할머니"]','["판사","검사","변호사","국선","할머니"]')"""+v[i:]
open('vlp21.py','w').write(v)
