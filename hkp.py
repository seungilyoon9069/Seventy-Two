import re
F='st/demon/index.html';s=open(F,encoding='utf8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
def L(start,new=None):  # 한 줄 지우기/바꾸기
    global s
    i=s.index(start);assert s.count(start)==1,start
    a=s.rindex('\n',0,i)+1;b=s.index('\n',i)+1;s=s[:a]+(new or '')+s[b:]
# --- 살인마가 있다는 걸 숨긴다
L('<b>🔪 1번 연쇄 살인마 조수혁</b>')
L('["🔪 연쇄 살인마 조수혁","평범한');L('["💸 사이코패스 살인마","검은 정장')
R('{date:"2026-12-30",title:"살인마 현상금 없앰",items:["연쇄 살인마들은 아직 정체가 드러나지 않아 현상금이 없다"]},\n ','')
L('title:"사이코패스 살인마",items:');L('title:"연쇄 살인마 조수혁",items:',' {date:"2026-12-30",title:"신창완 모습 수정",items:["신창완이 옆이나 뒤를 볼 때 보이지 않던 오류를 고쳤다"]},\n')
R('"연쇄 살인마가 더 빨리 나타나고, 쓰러뜨려도 8분 뒤 다시 나타난다.",','');R('"연쇄 살인마가 더 빨리 나타난다.",','')
R('악마, 계약자와 시장, 연쇄 살인범이 있는','악마, 계약자와 시장이 있는')
L('title:"살인마 알림 삭제"')
R('군부대 · 연쇄 살인마가 얽힌','군부대가 얽힌')
R('title:"1번 연쇄 살인마 · 2번 우의 살인마"','title:"사람들의 이름과 나이"')
L('"비 오는 날에만 노란 우의를 입은');L('"평범한 시민처럼 다니다가 아무나 노리는')
R('내 의심이 줄고, 정체를 들킨 살인마는 전광판에 얼굴이 나온다."','내 의심이 줄어든다."')
R('killer:{name:"연쇄 살인마",h:72','killer:{name:"칼 든 사람",h:72')
R('function killerName(e){return KILLERS[e.kno||1].name;}','''const kKnown=k=>k===3?!!(story.hk&&story.hk.s>=5):!!(story.kx&&story.kx[k]); /* 잡히거나 이야기에서 밝혀지기 전에는 아무도 모른다 */
const kReveal=k=>{if(k<3)(story.kx||(story.kx={}))[k]=1;};
function killerName(e){return kKnown(e.kno||1)?KILLERS[e.kno||1].name:"칼 든 사람";}''')
R('const killerFull=e=>{const K=KILLERS[e.kno||1];return','const killerFull=e=>{const K=KILLERS[e.kno||1];if(!kKnown(e.kno||1))return"칼 든 사람";return')
R('if(n&&!(exposedBillboard','if(n&&kKnown(e.kno)&&!(exposedBillboard')
R('''toast("🔪 <b>저 사람이 "+killerFull(e)+(KILLERS[e.kno||1].who?"이":"")+"다!</b><br>아주 빠르고 강하다. 쓰러뜨려도 죄가 되지 않는다",5000)''','''toast(kKnown(e.kno||1)?"🔪 <b>저 사람이 "+killerFull(e)+(KILLERS[e.kno||1].who?"이":"")+"다!</b><br>아주 빠르고 강하다. 쓰러뜨려도 죄가 되지 않는다":"🔪 <b>저 사람이 칼을 들고 있다!</b><br>아주 빠르고 강하다. 쓰러뜨려도 죄가 되지 않는다",5000)''')
i=s.index(' news("속보: "+(n?"시민 "+n+"명을 해친 "');j=s.index(' if(mine)addKarma("good","killer");',i)
s=s[:i]+''' kReveal(k);if(k===3)news("속보: "+placeName()+"에서 칼을 휘두르던 남자가 제압됐습니다.");else news("속보: "+(n?"시민 "+n+"명을 해친 ":"")+killerName(e)+" "+trueName(e)+"("+ageOf(e)+")"+(KILLERS[k].who?"이 ":"이(가) ")+(mine?"한 시민의 손에":"현장에서")+" 제압됐습니다. 시민들이 안도하고 있습니다.");
'''+s[j:]
R('"🏅 <b>"+killerName(e)+"를 쓰러뜨렸다!</b><br>아무도 몰랐던 범인을 막았다. 거리가 한동안 안전하다"','k===3?"🏅 <b>칼 든 사람을 쓰러뜨렸다!</b><br>검은 정장이 아주 비싸 보인다. 누구였을까?":"🏅 <b>쓰러뜨리고 보니 "+killerFull(e)+(KILLERS[k].who?"이":"")+"었다!</b><br>아무도 몰랐던 범인을 막았다. 거리가 한동안 안전하다"')
R('"💸 <b>살인마가 돈다발을','"💸 <b>칼 든 사람이 돈다발을')
R('killerName(e)+"가 사라졌다</b>','killerName(e)+(kKnown(e.kno)?"가":"이")+" 사라졌다</b>')
i=s.index(' news("속보: "+placeName()+" 인근에서 시민이 숨진 채');j=s.index('/* ===== AI 범죄자의 자율 범죄',i)
s=s[:i]+''' news("속보: "+placeName()+" 인근에서 시민이 숨진 채 발견됐습니다. 범인은 아직 알려지지 않았습니다.");}
'''+s[j:]
R('  {t:"🔪 연쇄 살인범 위치 · 500만원",fn:()=>{const k=theKiller();if(!k){','  ...([1,2].some(kKnown)?[{t:"🔪 연쇄 살인범 위치 · 500만원",fn:()=>{const k=enemies.find(e=>e.sub==="killer"&&!e.dead&&!e._hk&&kKnown(e.kno));if(!k){')
R('who:k,label:trueName(k)});});}},','who:k,label:trueName(k)});});}}]:[]),')
R('"살인마 잡기",6]','"위험한 범인 잡기",6]')
R('"살인범이다! 멈춰!"','"칼 버려! 멈춰!"')
R('killerName(robberP)+"를"','killerName(robberP)+(kKnown(robberP.kno)?"를":"을")')
R('e.sub==="killer"?"연쇄 살인":"조직 싸움"','e.sub==="killer"?kKnown(e.kno||1)?"연쇄 살인":"칼부림":"조직 싸움"')
R('function lawIn(e){const c=e._cuf||{why:lawWhy(e)};','function lawIn(e){const c=e._cuf||{why:lawWhy(e)};if(e.sub==="killer"&&!isThrall(e)){kReveal(e.kno||1);if(kKnown(e.kno||1))c.why="연쇄 살인";}')
R('story.ko[k]=Date.now()-KILLER_REST+100000;}}','story.ko[k]=Date.now()-KILLER_REST+100000;}if(e._hk){q.rich=0;q.until=Infinity;q.hk=1;}}')
R('!o.cit&&o.name!==outlawName)','!o.cit&&!o.hk&&o.name!==outlawName)')
R('"속보: 사이코패스 살인마가 거액의 보석금을 내고 풀려났습니다. 시민들이 분노하고 있습니다."','"속보: 칼부림으로 붙잡힌 남자가 거액의 보석금을 내고 풀려났습니다."')
# --- 히든 스토리 연결
R('  if(theKiller(k)||thralls.some','  if(k===3&&story.hk)continue; /* 히든 이야기가 열리면 이야기 속에서만 만난다 */\n  if(theKiller(k)||thralls.some')
R('function updateKiller(e,d,t,dt,finish){\n','function updateKiller(e,d,t,dt,finish){\n if(e._hk&&hkMove(e,d,dt,finish))return;\n')
R(' if(e.outed&&e.hp<e.maxhp*.3&&!e._ran){',' if(e.outed&&e.hp<e.maxhp*.3&&!e._ran&&!e._hk){')
R(' e.hp-=dmg;if(e.fix&&byPlayer)knHurt(e);',' e.hp-=dmg;if(e._hk&&hkHit(e,byPlayer))return;if(e.fix&&byPlayer)knHurt(e);')
R('tickNamedCops(dt);stTick(dt);','tickNamedCops(dt);stTick(dt);hkTick(dt);')
R('+knHud()+lifeHud();','+knHud()+hkHud()+lifeHud();')
R(' if(w==="kn"||w==="knx"){',' if(w==="hk"){hkNav();return;}\n if(w==="kn"||w==="knx"){')
R('[knMark(),"#a7f3c9"]]','[knMark(),"#a7f3c9"],[hkSpot(),"#ff5a64"]]')
R('  zqHtml()+knHtml()+\n','  hkHtml()+zqHtml()+knHtml()+\n')
R('knBind();zqBind();if($("stBook"))','knBind();zqBind();if($("hkGo"))$("hkGo").onclick=hkNav;if($("stBook"))')
R('function openStoryFolk(e){\n','function openStoryFolk(e){\n if(e.stId==="hk-w"){hkWit();return;}\n')
R('hrLoad(null);zqLoad(null);zAskT=0;','hkR={};hrLoad(null);zqLoad(null);zAskT=0;')
R(' story.ep=clamp(d.ep|0,0,EPS.length);story.es=',' story.kx=kSave(d.kx,1);story.hc=clamp(d.hc|0,0,HK_N-1);story.hk=hkLoad(d.hk);\n story.ep=clamp(d.ep|0,0,EPS.length);story.es=')
R(' beep(392,.1,"triangle",.035);\n}\nfunction standUp()',' beep(392,.1,"triangle",.035);hkFind("sit");\n}\nfunction standUp()')
R('player.money-=pr;addItem(n,q);sCoin();window._ate=true;','player.money-=pr;addItem(n,q);sCoin();window._ate=true;hkFind(vd&&!vd.dept?"vend":"shop");')
R(' window._ate=true;sCoin();floater(player.x,player.y-80,name+',' hkFind("shop");window._ate=true;sCoin();floater(player.x,player.y-80,name+')
R('player.money-=it.price;wardrobe.owned.add(it.id);sCoin();','player.money-=it.price;wardrobe.owned.add(it.id);sCoin();hkFind("shop");')
R('["🎉 광화문광장","시민 여러분 환영합니다"]];\n   const m=msgs[Math.floor(timeNow/6)%msgs.length];','["🎉 광화문광장","시민 여러분 환영합니다"]];\n   const hb=hkBoard();if(hb)msgs.unshift(hb);const m=hb&&timeNow<(hkR.nu||0)?hb:msgs[Math.floor(timeNow/6)%msgs.length];')
R('목격 시 신고하세요":\n   tr.doors?','목격 시 신고하세요":\n   hkBoard()&&(timeNow<(hkR.nu||0)||timeNow%18<6)&&!tr.doors?hkBoard().join(" — "):\n   tr.doors?')
R('const ST_ALLY={gang:','''Object.assign(SFOLK,{"hk-w":{name:"안기태",age:58,title:"종로 노점상",sprite:"cit4",tier:1,line:"…난 아무것도 못 봤어."},"hk-g1":{title:"검은 양복",sprite:"bguard",tier:3},"hk-g2":{title:"검은 양복",sprite:"bguard",tier:3}});
const ST_ALLY={gang:''')
hk=open('hk.js',encoding='utf8').read()
R('/* ===== 사고 친 사람은 누구든 경찰에 잡혀 감옥에 간다 =====',hk+'/* ===== 사고 친 사람은 누구든 경찰에 잡혀 감옥에 간다 =====')
R('20261230-227','20261230-228')
open(F,'w',encoding='utf8').write(s)
open('st/demon/version.json','w').write('{"build": "20261230-228"}\n')
s=open(F,encoding='utf8').read()
a=s.index('function updateKiller(');b=s.index('function killerDid(',a);u=s[a:b];n=len(re.findall(r'e\._st\b',u));assert n>=5,n
s=s[:a]+re.sub(r'e\._st\b','e._kst',u)+s[b:]
open(F,'w',encoding='utf8').write(s)
