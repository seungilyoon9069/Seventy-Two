import re
s=open('cutb.py').read()
s=re.sub(r"names=\{.*?\]\]\}","names={'1d6e6a34':[['hyundai','lotte','shinsegae'],['galleria','ak','nc']]}",s,flags=re.S)
s=s.replace("min(2,int(cy//500)),min(3,int(cx//500))","int(cy//500),int(cx//500)").replace("'bcut","'dcut").replace("bcut/{nm}","dcut/{nm}").replace('shots/cut','shots/cutd')
open('cutd2.py','w').write(s)
