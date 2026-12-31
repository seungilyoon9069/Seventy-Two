# 증거물처럼 보이는 물건을 집에 놓는다. 살펴본 물건은 목록에 남고, 뜰채도 그중 하나다
import json
B='stroke="#1a1216" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"'
W=lambda g:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="96" height="96"><ellipse cx="24" cy="42" rx="17" ry="3.4" opacity=".35"/>'+g+'</svg>'
O=[(1,380,172,"톱","1층 실내 정원","날 사이에 <b>나무 톱밥</b>만 끼어 있다. 가지를 자를 때 쓴 것 같다",
 W(f'<path d="M5 34L36 13L41 21L9 38L8 35Z" fill="#c3cdd4" {B}/><path d="M9 38l3-.4 1-2.9 3-.4 1-2.9 3-.4 1-2.9 3-.4 1-2.9 3-.4 1-2.9 3-.4" fill="none" stroke="#5e6a72" stroke-width="1.4"/><path d="M34 11Q42 5 46 12Q47 21 40 24Z" fill="#9a5a2c" {B}/>')),
(1,1240,425,"과도","1층 주방","날에 <b>사과 껍질</b>이 말라붙어 있다. 붉은 것은 과일물이다",
 W(f'<path d="M6 36Q10 24 30 16L34 22Q20 32 6 36Z" fill="#dfe6ea" {B}/><path d="M30 15L40 8Q45 9 44 14L34 23Z" fill="#a83232" {B}/>')),
(1,300,1312,"망치","1층 옷방","머리에 하얀 <b>벽 가루</b>가 묻었다. 그림을 걸 때 쓴 것 같다",
 W(f'<path d="M12 39L30 16L34 19L17 42Z" fill="#b07a43" {B}/><path d="M22 10Q28 5 32 9L43 18L38 25L32 20L27 19Z" fill="#7f8b94" {B}/>')),
(2,790,238,"재단 가위","2층 드레스룸","하얀 <b>천 보푸라기</b>가 끼어 있다. 천을 자주 자르는 것 같다",
 W(f'<path d="M20 26L38 6L40 9L25 30ZM27 26L10 8L9 12L22 30Z" fill="#cfd8de" {B}/><circle cx="16" cy="35" r="5.5" fill="none" stroke="#1a1216" stroke-width="6"/><circle cx="16" cy="35" r="5.5" fill="none" stroke="#c0392f" stroke-width="3"/><circle cx="31" cy="35" r="5.5" fill="none" stroke="#1a1216" stroke-width="6"/><circle cx="31" cy="35" r="5.5" fill="none" stroke="#c0392f" stroke-width="3"/>')),
(2,1562,790,"밧줄","2층 헬스장","손때가 묻은 운동용 밧줄이다. <b>매듭 자국</b>은 없다",
 W('<g fill="none" stroke-linecap="round"><ellipse cx="24" cy="28" rx="15" ry="9" stroke="#1a1216" stroke-width="8"/><ellipse cx="24" cy="28" rx="15" ry="9" stroke="#c9a468" stroke-width="5"/><ellipse cx="24" cy="23" rx="13" ry="7" stroke="#1a1216" stroke-width="7"/><ellipse cx="24" cy="23" rx="13" ry="7" stroke="#dcb97c" stroke-width="4"/><path d="M36 30L42 38" stroke="#1a1216" stroke-width="7"/><path d="M36 30L42 38" stroke="#c9a468" stroke-width="4"/></g>')),
(2,1350,440,"야구방망이","2층 서재","끝에 <b>붉은 얼룩</b>이 묻어 있다. 손잡이 테이프가 많이 닳았다",
 W(f'<path d="M8 41L6 38L22 21Q30 10 37 6Q43 4 44 9Q44 15 36 21Q30 25 26 26L11 42Z" fill="#c98f4e" {B}/><path d="M33 12Q37 8 40 8" fill="none" stroke="#f0c98c" stroke-width="2.4" stroke-linecap="round"/><path d="M9 38L18 28L21 31L12 40Z" fill="#2c2f38"/><path d="M5 38.5L11 43.5" stroke="#1a1216" stroke-width="5" stroke-linecap="round"/><path d="M38 16Q41 13 41.5 10" fill="none" stroke="#a2362c" stroke-width="2.6" stroke-linecap="round"/>')),
(3,1100,1000,"삽","뒷마당","젖은 흙이 묻어 있다. <b>화단 흙</b>과 색이 같다",
 W(f'<path d="M20 26L38 6L41 9L24 30Z" fill="#a9713c" {B}/><path d="M35 4L44 12" stroke="#1a1216" stroke-width="6" stroke-linecap="round"/><path d="M35 4L44 12" stroke="#7f8b94" stroke-width="3" stroke-linecap="round"/><path d="M14 23L27 34Q22 43 7 42Q6 29 14 23Z" fill="#8b979f" {B}/>')),
(1,1266,1636,"뜰채","1층 세탁실","",
 W(f'<path d="M22 24L42 42" stroke="#1a1216" stroke-width="6" stroke-linecap="round"/><path d="M22 24L42 42" stroke="#b98a52" stroke-width="3" stroke-linecap="round"/><ellipse cx="15" cy="17" rx="11" ry="9" fill="#9fc3bb" fill-opacity=".5" stroke="#1a1216" stroke-width="5"/><ellipse cx="15" cy="17" rx="11" ry="9" fill="none" stroke="#d5e0e4" stroke-width="2.6"/><path d="M9 12L20 24M14 9L24 19M6 17L14 25M21 11L9 23M25 16L15 25M16 9L6 19" stroke="#e6f1ee" stroke-width="1"/>'))]
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    R('/* 뒤져 볼 곳: [층','/* 증거물처럼 보이는 물건: [층, x, y, 이름, 있던 곳, 글, 그림]. 마지막 뜰채만 쓸모가 있다. hk.o 살펴본 물건 */\nconst VL_IT='+json.dumps(O,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+',VL_II=[];\n/* 뒤져 볼 곳: [층')
    R('const VL_SEE={','VL_IT.slice(0,7).forEach((a,i)=>VL_X[a[0]].push([a[1],a[2],"🔎 "+a[3]+" 살펴보기","vl-o"+i]));\nconst VL_SEE={')
    R('q.act.forEach(a=>P(a[0]','q.act.filter(a=>!a[4].startsWith("vl-o")||vlStory()).forEach(a=>P(a[0]')
    R('^vl-(s\\d+|art','^vl-([so]\\d+|art')
    R('f:clamp(d.f|0,0,3),','f:clamp(d.f|0,0,3),o:clamp(d.o|0,0,255),')
    R('{c:1,v:0,w:0,f:0}','{c:1,v:0,w:0,f:0,o:0}')
    R(' if(k==="vl-net"&&!(q.v&16)){',''' if(/^vl-o\\d$/.test(k)){const i=+k[4],a=VL_IT[i];q.o|=1<<i;return say("🔎 <b>"+a[3]+"</b><br>"+a[5]+"<br>📋 살펴본 물건에 적었다");}
 if(k==="vl-net"&&!(q.v&144)){q.o|=128;return say("🔎 <b>뜰채</b><br>수건 사이에 손잡이가 아주 긴 뜰채가 세워져 있다. 자루 끝이 젖어 있다. 지금은 쓸 데가 없다<br>📋 살펴본 물건에 적었다");}
 if(k==="vl-net"&&!(q.v&16)){q.o|=128;''')
    R(').join("<br>"):"")+"<br>"+HK_CLUE[q.k][0]+" 첫 단서: "',').join("<br>"):"")+(q.s===4&&q.c>0&&q.o?"<br><br>📋 살펴본 물건 <b>"+VL_IT.filter((a,i)=>q.o>>i&1).length+"/"+VL_IT.length+"</b><br>"+VL_IT.map((a,i)=>q.o>>i&1?"☑ "+a[3]+" · "+a[4]+(i===7?q.v&16?" · 챙겼다":" · 그대로 두었다":""):"").filter(Boolean).join("<br>")+"<br>":"")+"<br>"+HK_CLUE[q.k][0]+" 첫 단서: "')
    R(':(v&144)===128?"뜰채가 이 집에',':(v&144)===128?q.o&128?"뜰채라면… 아까 어디선가 봤다. <b>살펴본 물건</b>을 다시 떠올려 보자":"뜰채가 이 집에')
    R('if(R.q&&R.q.koi)koiDraw(R);','if(/^villa/.test(R.shop||"")&&vlStory())vlItems();if(R.q&&R.q.koi)koiDraw(R);')
    R('function vlNetCard(){','''function vlItems(){ /* 바닥에 놓인 물건. 뜰채는 챙기면 사라진다 */
 const f=inInterior.vf||1,q=story.hk;VL_IT.forEach((a,i)=>{if(a[0]!==f||i===7&&q.v&16)return;let I=VL_II[i];if(!I){I=VL_II[i]=new Image();I.src="data:image/svg+xml,"+encodeURIComponent(a[6]);}
  if(!I.complete||!I.naturalWidth)return;const p=vlP(f,a[1],a[2]),x=p[0]*SHOP_K,y=p[1]*SHOP_K;if(!inView(x,y,60))return;ctx.imageSmoothingEnabled=true;ctx.drawImage(I,x-27,y-(i===7?62:46),54,54);ctx.imageSmoothingEnabled=false;});}
function vlNetCard(){''')
    return s
