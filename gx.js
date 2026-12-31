/* ===== 바닥 타일과 거리 물건 그림: 오기 전에는 원래 네모 그림이 보인다 ===== */
for(const[a,b]of[["slate","stone"],["stream","water"],["deck","stone"],["plaza","paveWarm"],["yard","pave"]])TEX[a]=TEX[b];
const GTX=new Set();
for(const[f,ns,k]of[["road",["asphalt"],.62],["walk",["pave","paveWarm"],.33],["granite",["stone","plaza"],.5],["dirt2",["dirt"],.6],["slate",["slate","yard"],.33],["stream",["stream"],.5],["conc",["concrete"],.377],["deck",["deck"],.42],["braille",["braille"],.215],["zebra",["zebra"],.5]]){
 const im=new Image();im.onload=()=>{const p=ctx.createPattern(im,"repeat");if(!p)return;try{p.setTransform(new DOMMatrix().scale(k));}catch(e){}for(const n of ns){TEX[n]=p;GTX.add(n);}GND.t=-1e9;};im.src="assets/gt-"+f+"-v1.webp";}
const OB={};for(const k of["bed","pot","crate","bench","bike","stop","flag","light"]){const im=OB[k]=new Image();im.onload=()=>{clearObjCache();GND.t=-1e9;};im.src="assets/ob-"+k+"-v1.webp";}
/* 가운데 cx, 바닥 by, 폭 w로 그린다 */
function obArt(k,cx,by,w,flip){const im=OB[k];if(!im.complete||!im.naturalWidth)return false;const h=w*im.naturalHeight/im.naturalWidth,s=ctx.imageSmoothingEnabled;
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
 if(flip){ctx.save();ctx.translate(cx*2,0);ctx.scale(-1,1);}ctx.drawImage(im,cx-w/2,by-h,w,h);if(flip)ctx.restore();ctx.imageSmoothingEnabled=s;return true;}
/* 태극기: 깃대는 그대로, 천만 조금 물결친다 */
function obFlag(x,by,h,sd){const im=OB.flag;if(!im.complete||!im.naturalWidth)return false;const W=im.naturalWidth,H=im.naturalHeight,k=h/H,L=x-58*k,T=by-h,s=ctx.imageSmoothingEnabled,q=70,n=12,c=(W-q)/n;
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(im,0,0,q,H,L,T,q*k,h);
 ctx.drawImage(im,q,H*.6,W-q,H*.4,L+q*k,T+h*.6,(W-q)*k,h*.4);
 for(let i=0;i<n;i++)ctx.drawImage(im,q+i*c,0,c,H*.6,L+(q+i*c)*k,T+Math.sin(timeNow*2.6-i*.55+sd)*i*.16,c*k+.35,h*.6);
 ctx.imageSmoothingEnabled=s;return true;}
/* 보행 신호등: 꺼진 쪽 불은 어둡게 덮는다 */
function obLight(x,by,h,red,green){const im=OB.light,w=h*im.naturalWidth/im.naturalHeight;if(!obArt("light",x,by,w))return false;
 const lx=x-w/2+w*.363,r=h*.062,dim=y=>{ctx.fillStyle="rgba(14,18,24,.8)";ctx.beginPath();ctx.arc(lx,y,r,0,6.2832);ctx.fill();},glow=(y,c)=>{ctx.globalAlpha=.28;ctx.fillStyle=c;ctx.beginPath();ctx.arc(lx,y,r*2,0,6.2832);ctx.fill();ctx.globalAlpha=1;};
 const ry=by-h*.844,gy=by-h*.6455;if(red)glow(ry,"#ff2244");else dim(ry);if(green)glow(gy,"#2ee66b");else dim(gy);return true;}
