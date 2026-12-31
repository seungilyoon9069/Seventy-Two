# 발자국: 1층 신발장에서 뒷마당 문까지, 뒷마당 문에서 연못을 한 바퀴. 증거 4개를 찾은 뒤에 보인다
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    R('if(R.q&&R.q.koi)koiDraw(R);','if(/^villa3?$/.test(R.shop||"")&&vlStory()&&story.hk.c>1)vlFeet(R);if(R.q&&R.q.koi)koiDraw(R);')
    R('function vlNetCard(){','''const VL_FT={1:[[205,1305],[862,150]],3:[[595,300],[612,915],[880,915],[960,1010],[960,1200],[800,1325],[530,1325]]},VL_FP={};
function vlFeet(R){ /* 젖은 구두 자국과 긴 것을 끈 자국. 군데군데 끊겨 있고 연못 둘레를 돌아서 정확한 자리는 알 수 없다 */
 const f=inInterior.vf||1;if(!VL_FT[f])return;
 if(!VL_FP[f]){const P=VL_FT[f].map(p=>{const q=vlP(f,...p);return{x:q[0]*SHOP_K,y:q[1]*SHOP_K};}),L=[P[0]],o=[];for(let i=1;i<P.length;i++)L.push(...clickPath(P[i].x,P[i].y,P[i-1]));
  let d=0,n=0;for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],m=Math.hypot(b.x-a.x,b.y-a.y),h=Math.atan2(b.y-a.y,b.x-a.x);for(;d<m;d+=30){n++;if(n%19>13)continue;const w=n%2?9:-9;o.push([a.x+(b.x-a.x)*d/m-Math.sin(h)*w,a.y+(b.y-a.y)*d/m+Math.cos(h)*w,h]);}d-=m;}VL_FP[f]=o;}
 ctx.save();ctx.fillStyle=f===1?"rgba(58,34,18,.5)":"rgba(24,20,14,.55)";
 for(const p of VL_FP[f]){if(!inView(p[0],p[1],20))continue;ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(p[2]);ctx.beginPath();ctx.ellipse(3,0,8.5,4.6,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(-9.5,0,4.2,3.8,0,0,7);ctx.fill();ctx.restore();}
 ctx.restore();}
function vlNetCard(){''')
    R('VL_S.forEach((a,i)=>VL_X[a[0]].push(','VL_X[1].push([945,440,"👀 바닥 살펴보기","vl-f1"]);VL_X[3].push([700,885,"👀 잔디 위 살펴보기","vl-f3"]);\nVL_S.forEach((a,i)=>VL_X[a[0]].push(')
    R('function vlHint(q,k){\n','function vlHint(q,k){\n if(k==="vl-f1"&&q.c>1){toast("👣 <b>진흙 묻은 구두 자국</b>이 신발장에서 나와 <b>뒷마당 문</b>으로 이어진다. 바닥에는 물이 떨어진 자국도 있다",5200);return true;}\n if(k==="vl-f3"&&q.c>1){toast("👣 발자국이 <b>연못</b>으로 이어진다. 옆에는 <b>긴 막대를 끈 자국</b>이 나란히 있다. 물속을 휘저을 때 쓰는 도구일까?<br>발자국은 연못을 한 바퀴 돌았다. 어디서 멈췄는지는 알 수 없다",6500);return true;}\n')
    R('const VL_SEE={','const VL_SEE={"vl-f1":"👀 대리석 바닥이 거울처럼 깨끗하다","vl-f3":"👀 잔디가 가지런히 깎여 있다",')
    R('맨손으로는 바닥까지 닿지 않는다.','맨손으로는 바닥까지 닿지 않는다. <b>긴 도구</b>가 있어야 한다.')
    R('|wine|bed|piano)','|wine|bed|piano|f[13])')
    R('"🐟 연못 들여다보기"','"🐟 잉어 밥 주기"');R('🥅 여기를 건져 본다','🥅 뜰채로 건져 보기')
    R('q.act.forEach(a=>P(a[0],a[1],a[2],a[3],()=>','q.act.forEach(a=>P(a[0],a[1],a[2],vlLab(a),()=>')
    R('let VLS=null;','const vlLab=a=>{const q=a[4].startsWith("vl-p")&&a[4]!=="vl-piano"?vlStory():null;return q&&q.c>1?q.v&16?"🥅 뜰채로 건져 보기":"🐟 물속 뒤져 보기":a[3];};\nlet VLS=null;')
    R('(dn?"이미 건져 본 자리다.":"물이 깊고 어두워 바닥이 보이지 않는다.")+(net||fd?"":"<br>맨손으로는 바닥까지 닿지 않는다. <b>긴 도구</b>가 있어야 한다.")','(dn?"이미 건져 본 자리다.":net?"물이 깊고 어두워 바닥이 보이지 않는다.":"이곳은 물이 깊다. <b>뜰채</b>가 필요할 것 같다…")')
    R('const net=q.v&16,','if(!(q.v&144)){q.v|=128;saveGame(true);}const net=q.v&16,') # 128: 연못을 들여다봤다
    R('v:clamp(d.v|0,0,127)','v:clamp(d.v|0,0,255)');R('q.v&=87;','q.v&=215;')
    R(':!(v&8)?"열쇠 이름표',':(v&144)===128?"뜰채요? 연못 청소 도구는 보통 <b>빨래하는 곳</b>에 두죠.":!(v&8)?"열쇠 이름표')
    return s
