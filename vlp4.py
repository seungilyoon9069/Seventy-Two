# 뜰채 그림: 찾았을 때 한 장, 연못에서는 긴 자루를 물에 넣고 젓는다
def go(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    R('q.v|=16;return say("🥅 수건 사이에서 연못 청소용 <b>뜰채</b>를 찾았다. 손잡이가 아주 길다");','q.v|=16;say("🥅 연못 청소용 <b>뜰채</b>를 챙겼다");vlNetCard();return true;')
    a=s.index('if($("vlN"))$("vlN").onclick=()=>{');b=s.index('function hkKnife(){')
    s=s[:a]+'''if($("vlN"))$("vlN").onclick=()=>{closePanel();const p=vlP(3,...VL_SP[i]),r=ROOMS["shop-villa3"].q.koi.r;player.vx=player.vy=0;clickGo=null;
  VLN={i,t:timeNow,x:player.x,y:player.y,tx:clamp(p[0],r[0]+55,r[2]-55)*SHOP_K,ty:clamp(p[1],r[1]+45,r[3]-45)*SHOP_K,n:0};player.face=Math.atan2(VLN.ty-player.y,VLN.tx-player.x);};}
let VLN=null;const VLN_T=3.4;
function vlDredge(i){ /* 다 저었다 */
 const q=vlStory();if(!q||q.c<2)return;if(i===q.z){hkGo(5);hkR.w=4;hkKnife();return;}
 q.w|=1<<i;if(q.iv>0)q.iv=Math.max(1,q.iv-180);else hkR.nt=Math.max(5,(hkR.nt||0)-60);beep(180,.2,"triangle",.05);
 toast("🥅 한참을 휘저었지만 <b>진흙과 낙엽뿐</b>이다<br>"+(q.iv>0?"유영칠이 풀려날 시간이 3분 가까워졌다":"다음 사건이 가까워졌다"),4200);updateHUD();saveGame(true);}
function vlNetDraw(){ /* 손에서 물속까지 긴 자루, 끝에는 그물. 원을 그리며 젓는다 */
 const v=VLN;if(!v)return;const t=timeNow-v.t;
 if((inInterior&&inInterior.vf)!==3||player.dead||Math.hypot(player.x-v.x,player.y-v.y)>26){VLN=null;return;}
 if(t>=VLN_T){VLN=null;vlDredge(v.i);return;}
 if(t>v.n*.55){v.n++;beep(150+v.n%2*40,.12,"sine",.03);}
 const e=Math.min(1,t/.4),o=Math.min(1,(VLN_T-t)/.4)*e,w=t*5.2,x=v.tx+Math.cos(w)*34*o,y=v.ty+Math.sin(w)*17*o,hx=player.x,hy=player.y-34,a=Math.atan2(y-hy,x-hx),c=ctx;
 c.save();c.lineCap="round";
 for(let i=0;i<3;i++){const r=(t*.9+i/3)%1;c.strokeStyle="rgba(190,226,246,"+(.5*(1-r)*e)+")";c.lineWidth=2.5;c.beginPath();c.ellipse(x,y,26+r*46,13+r*23,0,0,7);c.stroke();}
 c.fillStyle="rgba(20,40,60,.5)";c.beginPath();c.ellipse(x,y+5,25,14,0,0,7);c.fill();
 c.strokeStyle="rgba(214,232,226,.6)";c.lineWidth=1.3;for(let i=-2;i<3;i++){const k=Math.sqrt(1-i*i/9);c.beginPath();c.moveTo(x+i*8,y-12*k);c.lineTo(x+i*8,y+12*k);c.moveTo(x-23*k,y+i*4);c.lineTo(x+23*k,y+i*4);c.stroke();}
 c.strokeStyle="#20303c";c.lineWidth=7;c.beginPath();c.ellipse(x,y,25,13,0,0,7);c.stroke();c.strokeStyle="#c9d6dc";c.lineWidth=3.5;c.beginPath();c.ellipse(x,y,25,13,0,0,7);c.stroke();
 const ex=x-Math.cos(a)*25,ey=y-Math.sin(a)*13;c.strokeStyle="#2a1c12";c.lineWidth=8;c.beginPath();c.moveTo(hx,hy);c.lineTo(ex,ey);c.stroke();c.strokeStyle="#b98a52";c.lineWidth=4.5;c.beginPath();c.moveTo(hx,hy);c.lineTo(ex,ey);c.stroke();
 c.restore();}
function vlNetCard(){
 let g="";for(let i=1;i<7;i++)g+='<path d="M'+(22+i*11)+' 34V'+(84-Math.abs(i-3.5)*7)+'M26 '+(32+i*7)+'H94"/>';
 openPanel('<div class="dlg"><div class="dlgPortrait" style="background:#2a211a"><svg viewBox="0 0 120 220" style="width:100%;height:100%;background:#2a211a"><rect y="176" width="120" height="44" fill="#4a3524"/><rect x="6" y="150" width="34" height="28" rx="5" fill="#d9cdbd"/><path d="M6 164H40" stroke="#b3a48f" stroke-width="2"/><rect x="82" y="156" width="32" height="22" rx="5" fill="#c4b6a4"/><g transform="rotate(10 60 110)"><clipPath id="vlg"><path d="M26 36Q26 92 60 92Q94 92 94 36Z"/></clipPath><path d="M26 36Q26 92 60 92Q94 92 94 36Z" fill="#7fa8a0" opacity=".35"/><g clip-path="url(#vlg)" stroke="#d6e8e2" stroke-width="1.4" opacity=".8">'+g+'</g><ellipse cx="60" cy="36" rx="35" ry="13" fill="none" stroke="#1c262d" stroke-width="7"/><ellipse cx="60" cy="36" rx="35" ry="13" fill="none" stroke="#cdd9df" stroke-width="4"/><path d="M60 49V212" stroke="#24170e" stroke-width="10" stroke-linecap="round"/><path d="M60 49V212" stroke="#b98a52" stroke-width="6" stroke-linecap="round"/><path d="M60 50V66" stroke="#8d9aa2" stroke-width="8"/></g></svg></div><div class="dlgBody"><span class="dlgName">연못 청소용 뜰채</span><div class="dlgText">수건 사이에 <b>뜰채</b>가 세워져 있다. 손잡이가 아주 길어서 연못 바닥까지 닿을 것 같다.<br><br>자루 끝에 마르지 않은 <b>물이끼</b>가 묻어 있다. 얼마 전에 누가 썼다.</div><button class="dBtn gold" id="vlK">🥅 챙긴다</button></div></div>');$("vlK").onclick=closePanel;}
'''+s[b:]
    R(' if(c.pad&&KOI.pad.complete',' if(R.shop===undefined||1)koiPad(c,K);\n ctx.restore();ctx.imageSmoothingEnabled=false;vlNetDraw();}\nfunction koiPad(c,K){\n if(c.pad&&KOI.pad.complete')
    R('ctx.drawImage(KOI.pad,p[0],p[1],p[2],p[3]);}\n ctx.restore();ctx.imageSmoothingEnabled=false;}','ctx.drawImage(KOI.pad,p[0],p[1],p[2],p[3]);}}')
    R('if(R.shop===undefined||1)koiPad','koiPad')
    return s
