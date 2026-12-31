/* ===== 신호등·횡단보도·도로 화살표·공사장 그림 ===== */
const RDI={};for(const[k,f]of[["car","sig-car"],["ped","sig-ped"],["pole","sig-pole"],["bar","road-bar"],["arr","road-arrow"],["scaf","scaffold"],["a","site-a"],["b","site-b"]]){const im=RDI[k]=new Image();im.onload=()=>{clearObjCache();GND.t=-1e9;};im.src="assets/"+f+"-v1.webp";}
const rdOk=k=>RDI[k].naturalWidth>0,rdDraw=(...a)=>{const s=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(...a);ctx.imageSmoothingEnabled=s;};
function zb(x,y,w,h){ /* 횡단보도 흰 줄 하나. 양 끝은 그대로 두고 길이만 맞춘다 */
 if(!rdOk("bar")){ctx.fillRect(x,y,w,h);return;}const im=RDI.bar;if(!inView(x+w/2,y+h/2,Math.max(w,h)))return;const v=h>=w,L=v?h:w,W=v?w:h,q=Math.min(364,L/2/W*112);
 ctx.save();ctx.globalAlpha*=.9;if(!v){ctx.translate(x,y+h);ctx.rotate(-Math.PI/2);x=y=0;}rdDraw(im,0,0,112,q,x,y,W,L/2+.3);rdDraw(im,0,728-q,112,q,x,y+L/2,W,L/2);ctx.restore();}
let RMK=null;
function roadMarks(){ /* 차선마다 정지선과 화살표. 실제로 갈 수 있는 쪽만 가리킨다 */
 if(!RMK){RMK=[];const G=new Map();LANES.forEach((l,n)=>{const ns=l.axis==="ns",s=ns?l.dir:-l.dir,core=n<LANE_CORE,a=Math.min(l.from,l.to),b=Math.max(l.from,l.to);
   const nb=o=>LANES.some(q=>q!==l&&q.axis===l.axis&&q.dir===l.dir&&(q.fixed-l.fixed)*o>20&&(q.fixed-l.fixed)*o<110&&Math.min(q.from,q.to)<b&&Math.max(q.from,q.to)>a),lN=nb(s),rN=nb(-s);
   for(const st of l.stops){if(st<a||st>b)continue;const P=LANES.filter(p=>{const d=(p.fixed-st)*l.dir;return p.axis!==l.axis&&d>0&&d<330&&l.fixed>Math.min(p.from,p.to)-60&&l.fixed<Math.max(p.from,p.to)+60&&p.stops.length;});
    if(!core&&!P.length)continue;const go=d=>P.some(p=>p.dir===d&&(p.to-l.fixed)*d>200),L=go(ns?l.dir:-l.dir)&&!lN,R=go(ns?-l.dir:l.dir)&&!rN,S=(l.to-st)*l.dir>420;
    RMK.push({x:ns?l.fixed:st,y:ns?st:l.fixed,a:ns?(l.dir>0?Math.PI:0):l.dir>0?Math.PI/2:-Math.PI/2,k:!P.length?-1:S?(L&&!R?1:R&&!L?2:0):L?3:R?4:0});}});}
 for(const m of RMK){if(!inView(m.x,m.y,170))continue;ctx.save();ctx.translate(m.x,m.y);ctx.rotate(m.a);ctx.fillStyle="rgba(240,240,236,.86)";ctx.fillRect(-32,-7,64,7);
  if(m.k>=0&&rdOk("arr")){ctx.globalAlpha*=.84;rdDraw(RDI.arr,m.k*256,0,256,208,-41+[0,9,-9,12,-12][m.k],38,82,66.6);}ctx.restore();}}
function sigGlow(x,y,r,c){ctx.save();ctx.globalCompositeOperation="lighter";ctx.globalAlpha=.2;ctx.fillStyle=c;for(const k of[1,.6]){ctx.beginPath();ctx.arc(x,y,r*k,0,6.2832);ctx.fill();}ctx.restore();}
const SEG7=["1110111","0010010","1011101","1011011","0111010","1101011","1101111","1010010","1111111","1111011"];
function sigPed(x,by,ph){ /* 보행 신호: 초록일 때 남은 시간이 나온다 */
 const bl=ph.green&&ph.left<=3&&Math.floor(timeNow*2.4)%2===0,w=23,h=43.7,X=x-w/2;rdDraw(RDI.ped,(ph.green?bl?0:2:1)*100,0,100,190,X,by,w,h);if(!bl)sigGlow(x-.2,by+15.5,11,ph.green?"#2ee66b":"#ff2a35");
 if(ph.green){const n=String(Math.ceil(ph.left));ctx.fillStyle="#b6ff3c";for(let i=0;i<n.length;i++){const q=SEG7[+n[n.length-1-i]],a=x+1.2-i*6.6-(n.length<2?3:0),b=by+26.6,W=4.6,H=4.1,t=1.15;
   [[a,b,W,t],[a,b,t,H],[a+W-t,b,t,H],[a,b+H-t/2,W,t],[a,b+H,t,H],[a+W-t,b+H,t,H],[a,b+H*2-t,W,t]].forEach((r,j)=>{if(q[j]==="1")ctx.fillRect(...r);});}}}
function sigMast(x,by,arm,st,ph){ /* 기둥 + 가로대 + 차량 신호 + 보행 신호 */
 if(!rdOk("car")||!rdOk("ped")||!rdOk("pole"))return false;ctx.save();ctx.translate(x,0);if(arm<0)ctx.scale(-1,1);rdDraw(RDI.pole,-9.25,by-152,72.1,152);ctx.restore();
 const hx=x+arm*51,k=st==="red"?1:st==="yellow"?2:3;rdDraw(RDI.car,k*84,0,84,214,hx-12.5,by-145,25,63.7);sigGlow(hx,by-145+[0,17.7,34,51.3][k],10,["","#ff2a35","#ffc21f","#2ee66b"][k]);sigPed(x,by-92,ph);return true;}
function sigPost(x,by,ph){if(!rdOk("ped")||!rdOk("pole"))return false;rdDraw(RDI.pole,0,340,76,292,x-9.25,by-70.2,18.3,70.2);sigPed(x,by-106,ph);return true;}
function scafDraw(x0,x1,y0,y1){ /* 비계와 초록 그물: 기둥 사이 칸을 이어 붙여 건물 크기에 맞춘다 */
 if(!rdOk("scaf"))return false;const im=RDI.scaf,X=[84,319,538,757,993],Y=[33,189,369,549,776],n=Math.max(2,Math.round((x1-x0)/76)),m=Math.max(1,Math.round((y1-y0-44)/62)),w=(x1-x0)/n,h=(y1-y0)/(m+.72+.42);let y=y0;
 for(let j=0;j<=m;j++){const last=j===m,a=j?last?3:1+(j-1)%2:0,H=j?last?h:h:h*.72,Hh=last?y1-y:H;for(let i=0;i<n;i++){const c=i===0?0:i===n-1?3:1+(i-1)%2,l=i?0:7,r=i===n-1?7:0;rdDraw(im,X[c],Y[a],X[c+1]-X[c],Y[a+1]-Y[a],x0+i*w-l,y,w+l+r+.4,Hh+.4);}y+=H;}
 return true;}
/* 공사 중인 건물 */
const SITES=[["a",3300,1060],["b",4920,1360],["a",2980,3780],["b",6240,4260]],SITE_S={a:[290,366],b:[330,320]};
for(const[k,x,y]of SITES)FACILITIES.push({type:"site",k,x:x+(k==="a"?6:20),y:y-(k==="a"?96:118),w:k==="a"?278:290,h:k==="a"?90:104,bx:x,by:y});
function siteDraw(f){const[w,h]=SITE_S[f.k];if(!inView(f.bx+w/2,f.by-h/2,340)||!rdOk(f.k))return;rdDraw(RDI[f.k],f.bx,f.by-h,w,h);}
