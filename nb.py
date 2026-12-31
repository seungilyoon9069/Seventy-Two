import re
p='st/demon/index.html';s=open(p).read()
def R(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
R('exp:600,money:[20000000,20000000]','exp:600,money:[0,0]')
R(',anon:1,pay:100000000}',',anon:1}')
R('const killerPay=e=>{const p=KILLERS[e.kno||1].pay;return p?wonKo(p):"2,000만원";};\n','')
R('쓰러뜨리면 현상금 <b>"+killerPay(e)+"</b>, 죄가 되지 않는다"','쓰러뜨려도 죄가 되지 않는다"')
R('if(mine&&KILLERS[k].pay)player.money+=KILLERS[k].pay-20000000;','')
R('를 쓰러뜨렸다!</b><br>현상금 <b>"+killerPay(e)+"</b>을 받았다. 거리가','를 쓰러뜨렸다!</b><br>아무도 몰랐던 범인을 막았다. 거리가')
R('쓰러뜨리면 현상금 2,000만원이고 죄가 아니다.','현상금은 없다. 아직 아무도 정체를 모르기 때문이다. 쓰러뜨려도 죄가 아니다.')
R(' 풀려난다. 현상금은 1억 원이다.',' 풀려난다.')
R('살인마가 나타난다. 현상금은 1억 원이다"','살인마가 나타난다"')
R('검은 정장의 수백억 자산가다. 현상금 <b>1억 원</b>. 돈으로 금방 풀려나니 직접 잡아라.','검은 정장의 수백억 자산가다. 아무도 정체를 모른다. 잡혀도 돈으로 금방 풀려난다.')
R('20261230-226','20261230-227')
R('{date:"2026-12-30",title:"사이코패스 살인마"','{date:"2026-12-30",title:"살인마 현상금 없앰",items:["연쇄 살인마들은 아직 정체가 드러나지 않아 현상금이 없다"]},\n {date:"2026-12-30",title:"사이코패스 살인마"')
open(p,'w').write(s);open('st/demon/version.json','w').write('{"build": "20261230-227"}\n')
for i,l in enumerate(s.split('\n'),1):
    if '현상금' in l:
        for m in re.finditer('현상금',l):print(i,l[max(0,m.start()-60):m.end()+30])
