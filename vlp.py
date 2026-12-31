import json
F='st/demon/index.html';s=open('wk/pre_vl.html',encoding='utf8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
KK={1:2,2:2,3:1.7};O={1:(0,0),2:(0,0),3:(60,70)};WH={1:(1408,1760),2:(1792,1344),3:(1485,1445)}
def room(f,door,hd,sit,se,koi=None):
    k=KK[f]/1.3;P=lambda x,y:[round((x-O[f][0])*k,1),round((y-O[f][1])*k,1)]
    q=dict(v=1,land=1,big=1,door=P(*door),up=[-99,-99],b=P(*se[0]),o=P(*se[0]),hd=P(*hd[:2])+[hd[2]],c=[],pp=[],sit=[P(a,b)+[c]+P(d,e)+[t] for a,b,c,d,e,t in sit],se=[P(*p) for p in se],wh=[round(v*k,1) for v in WH[f]],s=[[round(v*k,1) for v in r] for r in json.load(open(f'wk/v{f}.json'))])
    if koi:
        r,n,l,pad=koi;q['koi']=dict(r=P(r[0],r[1])+P(r[2],r[3]),n=n,l=l)
        if pad:q['koi']['pad']=P(pad[0],pad[1])+[round(pad[2]*k,1),round(pad[3]*k,1)]
    return q
D,U=1.571,-1.571
rooms={'villa':room(1,(675,1550),(95,1310,'가방 더미 뒤'),[(735,212,D,690,262,'🪑 소파에 앉기'),(868,810,U,868,850,'🪑 의자에 앉기')],[(675,1400),(600,650),(1010,700),(320,640),(380,1000),(200,1310),(250,1570),(1110,1350),(960,300),(1220,820)],((412,227,520,288),4,50,None)),
'villa2':room(2,(640,850),(605,440,'옷걸이 뒤'),[(1277,1135,U,1277,1085,'🎬 영화 보기')],[(640,850),(300,680),(960,660),(1110,780),(1350,850)]),
'villa3':room(3,(842,1478),(420,1365,'수풀 뒤'),[(736,440,D,736,505,'🪑 의자에 앉기'),(1108,372,D,1108,340,'🪑 의자에 앉기')],[(842,1350),(840,540),(600,780),(1150,900),(500,545)],((372,984,905,1258),9,92,(368,978,544,284)))}
Y=2693;X=30893
R('BUILDINGS.push({x:2350,y:4840,w:600,h:330,name:"서울교도소"','BUILDINGS.push({x:%d,y:%d,w:620,h:360,name:"반포 대저택",c:"#d8d2c6",roof:"#3a3d44",sign:"#fff"});\nBUILDINGS.push({x:2350,y:4840,w:600,h:330,name:"서울교도소"'%(X,Y-360))
R('/교도소/.test(n)?"prison":','/교도소/.test(n)?"prison":/대저택$/.test(n)?"villa":')
R('!/^(farm|green|mill|fix|hall|mart|car)$/.test(k)?k:null','!/^(farm|green|mill|fix|hall|mart|car|villa)$/.test(k)?k:null')
R('prison:[1300,721],','prison:[1300,721],villa:[1300,747],');R('prison:[600,130]}','prison:[600,130],villa:[620,150]}')
R('법조타운|남산서울타워/;','법조타운|남산서울타워|대저택$/;')
R('if(kind==="zoo"||kind==="bank"||/한강물산|','if(kind==="zoo"||kind==="bank"||/대저택$|한강물산|')
R('if(desc&&/^서울교도소$/.test(desc.name)){prisonVisit();return;}','if(desc&&/^서울교도소$/.test(desc.name)){prisonVisit();return;}if(desc&&!quiet&&vlIs(desc.name)&&!vlDoor(desc))return;')
R('ph:inInterior.ph||0,film:filmNo','ph:inInterior.ph||0,vf:inInterior.vf||0,film:filmNo')
R('ph:clamp(d.inInterior.ph|0,0,5),golden','ph:clamp(d.inInterior.ph|0,0,5),vf:vlIs(d.inInterior.name)?clamp(d.inInterior.vf|0,0,3):0,golden')
R(' if(d.cell)return"shop-cell";',' if(d.cell)return"shop-cell";if(d.vf>1&&vlIs(d.name))return"shop-villa"+d.vf;')
R(' if(inInterior)return (inInterior.kind==="home"',' if(inInterior&&vlIs(inInterior.name))return"🚪 "+inInterior.name+" "+vlNm(inInterior);\n if(inInterior)return (inInterior.kind==="home"')
R(' if(d.cell)return{x:D.x,y:D.y,r:58,n:"사무실로"',' if(d.vf===2){const p=vlP(2,640,912);return{x:p[0]*SHOP_K,y:p[1]*SHOP_K,r:48,n:"1층으로",fn:()=>vlAct("vd-4-1")};}\n if(d.cell)return{x:D.x,y:D.y,r:58,n:"사무실로"')
R('&&id!=="cell")P(...q.door','&&id!=="cell"&&id!=="villa2")P(...q.door')
R(' if(k.startsWith("dp-")){deptAct',' if(/^v[dlc]-/.test(k)){vlAct(k);return;}\n if(k.startsWith("dp-")){deptAct')
R(' if(id==="cell")jailed.slice',' if(/^villa/.test(id)&&story.hk&&story.hk.s>5)[[0,-90],[70,-60]].forEach((o,i)=>{const n=shopStay(mk,[(R.door.x+o[0])/SHOP_K,(R.door.y+o[1])/SHOP_K],{...LAND_WHO[i?"det":"cop"],sprite:LAND_WHO[i?"det":"cop"].sprite()});n.face=Math.PI/2;});\n if(id==="cell")jailed.slice')
R(' if(R.q&&R.q.lf)drawDeptDoor(R);',' if(R.q&&R.q.lf)drawDeptDoor(R);if(R.q&&R.q.koi)koiDraw(R);')
R('const LAND_INFO={','const LAND_INFO={villa:"조용하다. 집 안에 아무도 없는 것 같다",')
js=open('vl.js',encoding='utf8').read().replace('%FX%',str(X+int(620*.39))).replace('%FY%',str(Y+50)).replace('%ROOMS%',json.dumps(rooms,ensure_ascii=False,separators=(',',':')))
R('function shopRoomMake(id){',js+'function shopRoomMake(id){')
R('nearB.name+(kind==="home"?"":','nearB.name+(vlIs(nearB.name)?vlOpen()?" 들어가기":" · 초인종 누르기":kind==="home"?"":')
# --- 이야기
R('name:"사이코패스 살인마",age:29,t0:60,anon:1}','name:"사이코패스 살인마",who:"유영칠",age:29,t0:60}')
R('"청계천에서 <b>검은 정장의 남자</b>를 멀리서 따라가라",','"청계천에서 <b>검은 정장의 남자</b>를 멀리서 따라가라",')
R('p,on:d.on?1:0,n:clamp(d.n|0,1,9)};}','p,on:d.on?1:0,v:clamp(d.v|0,0,7),n:clamp(d.n|0,1,9)};}\nconst hkVl=()=>!!(story.hk&&story.hk.s===4&&story.hk.c===1),hkT=()=>hkVl()?inInterior&&vlIs(inInterior.name)?vlLeft():"<b>반포 대저택</b>에 몰래 들어가 증거를 찾아라":HK_T[story.hk.s];')
R('+HK_T[q.s]+','+hkT()+');R('범인은 교도소에 있다":HK_T[q.s])','범인은 교도소에 있다":hkT())')
R('4:()=>["검은 정장,','4:()=>hkVl()?["그 남자가 탄 차, 번호를 조회했어요. <b>반포 대저택</b>으로 등록돼 있어요.","영장은 아직 안 나와요. 지금 그 사람은 밖에 있어요. <b>집이 비었어요.</b>","들어가서 이름부터 확인해 주세요. 서재, 옷방, 뒷마당까지 <b>빠짐없이</b> 봐 주세요."]:["검은 정장,')
R('"범인은 <b>수천억 자산가</b>예요.','"범인은 <b>유영칠</b>. 수천억 자산가예요.')
R('if(q.s===4&&!e&&!(hkR.w>0)){const a=HK_PATH[0]','if(q.s===4&&!q.c&&!e&&!(hkR.w>0)){const a=HK_PATH[0]')
R('e._hk=0;e._gone=true;e._run=8;hkGo(5);hkR.w=2.5;hkDoll();return false;','e._hk=0;e._gone=true;e._run=8;hkGo(4);story.hk.c=1;story.hk.v=0;hkR.w=2.5;saveGame(true);toast("🚗 <b>남자가 검은 차를 타고 떠났다</b><br>차 번호를 외웠다",4200);return false;')
R('남자가 나온 셔터 안쪽에 불이 켜져 있다.','철문 아래 계단을 내려가자 불이 켜진 방이 나온다.')
R('name:"검은 정장의 남자",sub:"수천억 자산가"','name:"유영칠",sub:"수천억 자산가"')
R('범인은 수천억 자산가로 밝혀졌습니다','범인은 수천억 자산가 유영칠로 밝혀졌습니다')
R('<b>사이코패스 살인마를 잡았다!</b>','<b>사이코패스 살인마 유영칠을 잡았다!</b>')
R('name:KILLERS[3].name,until:Infinity','name:KILLERS[3].name+" "+KILLERS[3].who,until:Infinity')
R('enemies.find(e=>e._hk&&!e.dead)||F(q.s===4?HK_PATH[0]:HK_END)','(hkVl()?F(VL_FRONT):enemies.find(e=>e._hk&&!e.dead)||F(q.s===4?HK_PATH[0]:HK_END))')
R('if(q.s===4){if(!p.flag)','if(q.s===4&&!q.c){if(!p.flag)')
R('["","단서가 나온 곳","노점상","노점상","","남산공원"]','["","단서가 나온 곳","노점상","노점상","반포 대저택","남산공원"]')
assert s.count('20261230-229')>=1;s=s.replace('20261230-229','20261231-299') # BUILD-230
import vlp2,vlp3,vlp4,vlp5,vlp6,vlp7,vlp8,vlp9,vlp10,vlp11,vlp12,vlp13,vlp14,vlp15,vlp16,vlp17,vlp18,vlp19,vlp20,vlp21
for m in(vlp2,vlp3,vlp4,vlp5,vlp6,vlp7,vlp8,vlp9,vlp10,vlp11,vlp12,vlp13,vlp14,vlp15,vlp16,vlp17,vlp18,vlp19,vlp20,vlp21):s=m.go(s)
open(F,'w',encoding='utf8').write(s)
