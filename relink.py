import json,re
p='st/demon/index.html';t=open(p).read();L=json.load(open('land.json'));N='jch jss jst farm green mill fix hall mart car'.split()
i=t.index('Object.assign(SHOP_R,{"jch"');j=t.index('\n',i)+1
t=t[:i]+'Object.assign(SHOP_R,'+json.dumps({k:L[k] for k in N},ensure_ascii=False,separators=(',',':'))+'); /* 체육관·운동장·잠실 타워·시골 건물 안 */\n'+t[j:]
open(p,'w').write(t)
