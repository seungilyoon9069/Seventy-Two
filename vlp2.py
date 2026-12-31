# 증거 5개 흐름 (vlp.py 끝에서 불러 쓴다)
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    R('증거 1/3 확보','증거 1/5 확보');R('증거 2/3 확보','증거 2/5 확보');R('사진을 찍는다 · 증거 3/3 확보','사진을 찍는다 · 증거 5/5 확보')
    R('"증거 셋이면 이제 돈으로도 못 빠져나가요.",','"<b>증거 다섯 개.</b> 이제 돈으로도 못 빠져나가요.",')
    R('영장 나왔습니다. <b>남산공원</b>에 있어요.','영장 나왔습니다. 그런데 눈치를 채고 <b>남산공원</b>으로 도망쳤어요.')
    R('const HK_EV=["맞춤 커프스단추","노점상의 진술","작업실의 마네킹"];','const HK_EV=["맞춤 커프스단추","노점상의 진술","짝이 안 맞는 귀걸이들","흙 묻은 열쇠","작업실의 마네킹"],HK_ASK=240; /* 증거 4개면 조사받는 시간(초) */\nconst hkEv=()=>{const q=story.hk,v=q.v|0;return q.s>4?[1,1,1,1,1]:[q.s>1,q.s>3,q.s===4&&v&2,q.s===4&&v&4,0].map(Boolean);},hkEvN=()=>hkEv().filter(Boolean).length,hkAsk=()=>!!(story.hk&&story.hk.s===4&&story.hk.iv>0);')
    R('v:clamp(d.v|0,0,7),n:','v:clamp(d.v|0,0,7),iv:s===4?clamp(+d.iv||0,0,HK_ASK):0,n:')
    R('story.hk.c===1),hkT=','story.hk.c>0),hkT=')
    R('"<b>반포 대저택</b>에 몰래 들어가 증거를 찾아라"','story.hk.c>1?"<b>반포 대저택</b> 뒷마당에서 마지막 증거를 찾아라":"<b>반포 대저택</b>에 몰래 들어가 증거를 찾아라"')
    R('4:()=>hkVl()?[','4:()=>hkVl()&&story.hk.c>1?["<b>증거 네 개!</b> 이 정도면 부를 수 있어요. 유영칠을 <b>광화문 경찰서</b>로 불러 조사하고 있어요.","그런데 변호사가 벌써 스무 명이에요. <b>오래 못 붙잡아요.</b> 풀려나면 또 사람을 해칠 거예요.","금고에서 나온 열쇠, 이름표에 <b>연못 옆</b>이라고 했죠? 마지막 하나만 찾아 주세요!"]:hkVl()?[')
    R('영장은 아직 안 나와요. 지금 그 사람은 밖에 있어요. <b>집이 비었어요.</b>','영장이 나오려면 <b>증거 다섯 개</b>가 필요해요. 지금 두 개예요. 그 사람은 밖에 있어요. <b>집이 비었어요.</b>')
    R('들어가서 이름부터 확인해 주세요. 서재, 옷방, 뒷마당까지 <b>빠짐없이</b> 봐 주세요.','네 개만 모여도 일단 불러서 조사할 수 있어요. 우리가 늦으면 <b>열 명</b>까지 죽을 거예요. 서둘러 주세요.')
    # 살인은 계속된다. 조사받는 동안만 멈춘다
    R('if((q?q.s<6:(story.hc|0)<HK_WAIT)&&!panel','if(hkAsk()&&q.on&&!panel&&!player.dead&&(q.iv-=dt)<=0){q.iv=0;hkR.nt=Math.max(hkR.nt||0,45);toast("🚗 <b>유영칠이 풀려났다</b><br>변호사들이 데리고 나갔다. 다시 사람을 해치기 전에 마지막 증거를 찾아라",5200);updateHUD();saveGame(true);}\n if(!hkAsk()&&(q?q.s<6:(story.hc|0)<HK_WAIT)&&!panel')
    R('hkR.nt=q?150:rand(200,300)','hkR.nt=q?180:rand(200,300)')
    R("const hkLeft=()=>story.hk.s>4?","const hkLeft=()=>'📁 증거 <b>'+hkEvN()+'/5</b> · '+(hkAsk()?'🚔 유영칠 조사 중 <b>'+Math.floor(story.hk.iv/60)+':'+String(Math.floor(story.hk.iv%60)).padStart(2,'0')+'</b> · ':'')+hkLeft0();\nconst hkLeft0=()=>story.hk.s>4?")
    R('"📺 피해자 <b>"+story.hc+"명</b>"','"📺 피해자 <b>"+story.hc+"/"+HK_N+"명</b>"')
    R('const q=story.hk;if(!q)return"";const n=q.s>4?3:q.s>3?2:q.s>1?1:0;','const q=story.hk;if(!q)return"";const E=hkEv();')
    R('i<n?"📁 "+e:"▫ ???"','E[i]?"📁 "+e:"▫ ???"')
    # 저택 안
    R('return!!q&&(q.s>4||q.s===4&&q.c===1);}','return!!q&&(q.s>4||q.s===4&&q.c>0);}')
    R('return q&&q.s===4&&q.c===1&&q.on?q:null;','return q&&q.s===4&&q.c>0&&q.on?q:null;')
    R('toast(m,6000);updateHUD();saveGame(true);};','toast(m+(b?"<br>📁 증거 "+hkEvN()+"/5 확보":""),6000);if(q.c===1&&hkEvN()>3)vlAsk(q);updateHUD();saveGame(true);};')
    R('hkGo(5);hkR.w=2.5;hkDoll();return;}\n if(!q)','if(q.v!==7){toast("🚪 열쇠는 맞는다. 하지만 언제 돌아올지 모른다. <b>2층</b>까지 살펴보고 내려가자",3600);return;}hkGo(5);hkR.w=2.5;hkDoll();return;}\n if(!q)')
    R('const vlLeft=()=>','''function vlAsk(q){ /* 증거 4개: 유영칠이 경찰서로 조사받으러 간다. 그동안 살인이 멈춘다 */
 q.c=2;q.on=0;q.iv=HK_ASK;hkR.w=3;news("속보: 경찰이 여성 연쇄 살인 사건과 관련해 자산가 유모 씨를 불러 조사하고 있습니다.");}
const HK_ASKSAY=["변호사 오기 전에는 한마디도 안 합니다.","…당신이군요. 우리 집에 들어온 사람이.","증거가 넷이라면서요. 다섯 개는 못 찾을 겁니다.","여기 커피는 형편없네요. 금방 나갈 거니까 참죠."];
const vlLeft=()=>''')
    R(' if(id==="cell")jailed.slice',''' if(id==="police"&&hkAsk()&&/광화문/.test(desc.name)){const p=q.pp.find(a=>a[2]==="det")||q.c[0],o={x:p[0]*SHOP_K+52,y:p[1]*SHOP_K+6},F=FOLK8["n-killer3"];if(F&&!F.im)folkLoad(F,"n-killer3");const n=shopStay(mk,[o.x/SHOP_K,o.y/SHOP_K],{role:"유영칠",sprite:"killer3"});n.fk="n-killer3";n._fs="killer3";n.hkA=1;n.face=Math.PI/2;}
 if(id==="cell")jailed.slice''')
    R('function inTalk(n){\n','function inTalk(n){\n if(n.hkA){storyDlg({sprite:"killer3",name:"유영칠",sub:"조사받는 중",lines:[pick(HK_ASKSAY)]});return;}\n')
    return s
