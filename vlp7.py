# 형사는 집 안 사정을 모른다: 힌트는 집에 남은 흔적(물자국)과 내 혼잣말로만
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    R('/* 3분 동안 새로 찾은 것이 없으면 형사가 살짝 알려 준다 */','/* 3분 동안 새로 찾은 것이 없으면 혼잣말로 되짚는다. 이미 본 것에서만 떠올린다 */')
    a=s.index('const vlTip=q=>{');b=s.index('function vlTick(',a)
    s=s[:a]+'''const vlTip=q=>{const v=q.v;return !(v&1)?"이 집 주인 이름이 적힌 편지나 서류가 있을 텐데…":!(v&2)?"비싼 물건은 잘 보이는 유리장에 모아 두지 않을까?":!(v&4)?"봉투에 적힌 숫자 네 자리… 무엇을 여는 번호지?":(v&144)===128?"뜰채가 이 집에 있을 텐데… 쓰고 나면 젖어 있겠지. <b>물방울 자국</b>을 따라가 볼까?":!(v&8)?"열쇠 이름표에 <b>연못 옆</b>이라고 적혀 있었다. 발밑을 잘 보자":!(v&32)?"뭐든 적어 두는 사람이라고 했다. 소파나 침대 밑 같은 <b>틈새</b>에 끼워 두지 않았을까?":!(v&64)?"복도에 그림을 자주 바꿔 건 자국이 있었다. <b>액자 뒤</b>도 볼까?":!(v&16)?"바닥에 <b>물방울 자국</b>이 있다. 어디로 이어지는 걸까?":"수첩에 잉어 이야기가 있었다. <b>밥을 뿌려 보고</b> 잉어가 피하는 자리를 찾아볼까?";};
'''+s[b:]
    R('beep(880,.08,"square",.03);toast("📞 <b>윤서연 형사</b><br>“"+vlTip(q)+"”",7000);','beep(520,.1,"sine",.03);toast("💭 "+vlTip(q),7000);')
    R('바닥에는 물이 떨어진 자국도 있다','옆에는 <b>물방울 자국</b>이 있는데, 이건 다른 쪽으로 이어진다')
    R('function vlFeet(R){','''/* 젖은 뜰채에서 떨어진 물방울: 뒷마당 문에서 손님방, 욕실, 세탁실 선반까지 */
const VL_DR=[[[862,152],[900,1300],[1095,1415]],[[1058,1556],[1060,1632]],[[1158,1636],[1262,1636]]];let VL_DP=null;
function vlDrops(){
 if(!VL_DP){VL_DP=[];let n=0;for(const S of VL_DR){const P=S.map(p=>{const q=vlP(1,...p);return{x:q[0]*SHOP_K,y:q[1]*SHOP_K};});for(let i=1;i<P.length;i++){let a=P[i-1];for(const b of clickPath(P[i].x,P[i].y,a)){const m=Math.hypot(b.x-a.x,b.y-a.y);for(let d=0;d<m;d+=26){n++;if(n%23>18)continue;VL_DP.push([a.x+(b.x-a.x)*d/m+Math.sin(n*7.3)*11,a.y+(b.y-a.y)*d/m+Math.cos(n*4.1)*9,3+(n*13%7)*.8]);}a=b;}}}}
 for(const p of VL_DP){if(!inView(p[0],p[1],20))continue;ctx.fillStyle="rgba(28,64,92,.5)";ctx.beginPath();ctx.ellipse(p[0],p[1],p[2]*1.35,p[2]*.85,0,0,7);ctx.fill();ctx.fillStyle="rgba(214,238,250,.85)";ctx.beginPath();ctx.ellipse(p[0]-p[2]*.35,p[1]-p[2]*.25,p[2]*.45,p[2]*.25,0,0,7);ctx.fill();}}
function vlFeet(R){''')
    R(' const f=inInterior.vf||1;if(!VL_FT[f])return;',' const f=inInterior.vf||1;if(!VL_FT[f])return;if(f===1)vlDrops();')
    return s
