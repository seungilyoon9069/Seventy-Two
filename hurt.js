/* ===== 차 파손 세 단계: 2 앞범퍼 · 3 뒷범퍼까지 · 4 지붕까지 (0 멀쩡, 5 터져서 탄 차) =====
   남은 체력과 찌그러짐으로 단계를 정하고, 차 그림을 한 번만 망가뜨려 저장해 쓴다. 고치면 체력이 차서 저절로 깨끗해진다. */
function hurtStage(c){
 if(toughCar(c)||c.kind==="tank")return 0;if(c.dead)return 5;
 const r=c.hp/(c.maxhp||1),d=c.dent||0;
 return Math.max(c.burning||r<.28?4:r<.58?3:r<.86?2:0,d>1.6?3:d>.35?2:0);}
const HURT_C=new Map();let _hurtId=0;
function hurtImg(c,src,s){
 if(c._hs===undefined)c._hs=irand(0,2);
 const v=c._hs,z=s>2?3:1,car=!c.wk,key=(src._hid||(src._hid=++_hurtId))+"|"+s+"|"+z+"|"+v+"|"+car;
 let o=HURT_C.get(key);if(o){HURT_C.delete(key);HURT_C.set(key,o);return o;}
 if(HURT_C.size>70)HURT_C.delete(HURT_C.keys().next().value);
 const W=src.width,H=src.height,u=Math.max(1,Math.round(W/30)),mk=()=>{const q=document.createElement("canvas");q.width=q.naturalWidth=W;q.height=q.naturalHeight=H;q.complete=true;return q;};
 o=mk();const g=o.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(src,0,0);
 let n=0;const q=()=>hash2(v*7.3+3.1,++n*1.37),has=b=>z&b,f=Math.max(1,Math.round(W/80)); /* u 큰 조각, f 가는 금 */
 const sn=a=>Math.round(a/f)*f,R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(sn(x),sn(y),Math.max(f,sn(w)),Math.max(f,sn(h)));};
 const line=(x,y,a,l,col)=>{for(let i=0;i<l;i++){R(x,y,f,f,col);a+=(q()-.5)*.5;x+=Math.cos(a)*f;y+=Math.sin(a)*f;}};
 const blot=(x,y,r,col)=>{for(let k=0;k<3;k++)pxE(x+(q()-.5)*r*.7,y+(q()-.5)*r*.7,r*(1-k*.27),col);};
 const pxE=(x,y,r,col)=>{for(let d=-r;d<=r;d+=f){const w=Math.sqrt(Math.max(0,r*r-d*d));if(w>=f/2)R(x-w,y+d,w*2,f,col);}};
 const at=()=>{const L=[];if(has(1))L.push([.1+q()*.8,.04+q()*.24]);if(has(2))L.push([.1+q()*.8,.74+q()*.22]);const p=L[Math.floor(q()*L.length)%L.length]||[q(),q()];return[p[0]*W,p[1]*H];};
 /* 찌그러짐: 부딪힌 쪽을 조각조각 다르게 밀어 넣는다 */
 const D=[0,0,.085,.125,.17,.17][s]*H,Db=[0,0,0,.09,.14,.14][s]*H;
 if(D){const b=u*2;
  for(const k of[1,2]){if(!has(k))continue;const t=mk();t.getContext("2d").drawImage(o,0,0);
   const L=Math.round(H*.32),lean=q()*2-1,E=k===1?D:Db;g.clearRect(0,k===1?0:H-L,W,L);
   for(let x=0;x<W;x+=b){const d=Math.max(0,sn(E*(.45+.45*q()+lean*(x/W-.5)*.9)));if(k===1)g.drawImage(t,x,0,b,L,x,d,b,L-d);else g.drawImage(t,x,H-L,b,L,x,H-L,b,L-d);}}}
 g.globalCompositeOperation="source-atop";
 /* 흙먼지와 얼룩 */
 for(let i=0,m=[0,0,34,30,30,16][s];i<m;i++){const e=q(),x=e<.42?q()*W*.2:e<.84?W-q()*W*.2:q()*W,y=q()*H;blot(x,y,f*(3+q()*7),["rgba(98,72,42,.34)","rgba(66,48,30,.34)","rgba(130,102,66,.3)"][i%3]);}
 for(let i=0;i<110;i++){const e=q();R(e<.5?q()*W*.3:W-q()*W*.3,q()*H,f*(1+q()),f,"rgba(82,62,40,.5)");}
 /* 움푹 팬 곳: 어두운 골과 밝은 모서리 */
 if(s>1)for(let i=0;i<s*2-1;i++){const p=at(),r=f*(3+q()*s*1.8);blot(p[0],p[1],r,"rgba(8,9,13,.36)");R(p[0]-r*.6,p[1]+r*.8,r*1.2,f,"rgba(255,255,255,.35)");}
 /* 긁힌 자국: 같은 쪽으로 몇 줄씩 */
 if(s>1)for(let i=0;i<4+s;i++){const p=at(),a=q()*.7+(q()<.5?Math.PI/2-.35:.2);for(let k=0;k<3;k++)line(p[0]+k*f*2,p[1]+q()*f*5,a,14+q()*18,k%2?"rgba(14,15,19,.8)":"rgba(228,232,238,.85)");}
 /* 깨진 등 */
 if(s>1)for(const[k,y]of[[1,D*.7+H*.035],[2,H*.95-Db*.8]]){if(!has(k))continue;for(const side of s>2?[0,1]:[v%2]){const x=side?W*.82:W*.18;blot(x,y,W*.075,"rgba(12,13,17,.6)");for(let i=0;i<5;i++)R(x+(q()-.5)*W*.14,y+(q()-.5)*W*.1,f,f,"rgba(235,242,250,.85)");}}
 /* 금 간 유리: 가운데에서 뻗는 금과 둥근 금 */
 if(s>1&&car){const cr=(x,y,m)=>{for(let i=0;i<m;i++)line(x,y,i/m*Math.PI*2+q()*.5,W*(.12+q()*.06*s)/f,"rgba(238,246,255,.95)");
   for(let r=1;r<s;r++)for(let i=0;i<14;i++)if(q()<.6)R(x+Math.cos(i*.45)*r*f*3,y+Math.sin(i*.45)*r*f*2.4,f,f,"rgba(232,242,252,.6)");if(s>2)blot(x,y,f*(s>3?9:6),"rgba(5,6,9,.75)");};
  cr(W*(.36+q()*.28),H*.34,6+s);if(s>2)cr(W*(.36+q()*.28),H*.76,5+s);}
 /* 접힌 주름과 드러난 쇠 */
 if(s>2)for(let i=0;i<s*2;i++){const p=at();let x=p[0]-W*.15,y=p[1],dy=(q()-.5)*f;for(let j=0;j<W*.3/f;j++){R(x,y,f,f*3,"rgba(6,7,10,.78)");R(x,y+f*3,f,f,"rgba(255,255,255,.5)");x+=f;y+=dy;if(q()<.22)dy=(q()-.5)*f*2;}
  const m=at();blot(m[0],m[1],f*(2+q()*3),q()<.5?"rgba(86,91,100,.6)":"rgba(140,146,156,.55)");}
 /* 떨어져 나간 보닛, 그을음, 뜯긴 가장자리 */
 if(s>3){const y0=D*.8+H*.07;for(let y=0;y<H*.15;y+=u){const e=q()*W*.06;R(W*.25+e,y0+y,W*.5-e*2,u,"#0d0e12");}
  for(let i=0;i<9;i++)R(W*(.3+q()*.36),y0+q()*H*.12,u*(2+q()*3),u*(1+q()*2),["#4a4f58","#6d727c","#7a4a2c","#2b2e35"][i%4]);
  for(let i=0;i<18;i++)blot(q()*W,i<12?q()*H*.42:q()*H,f*(4+q()*8),"rgba(12,11,12,.17)");
  g.globalCompositeOperation="destination-out";for(let i=0;i<5+s;i++){const k=q(),w=u*(1+q()*2.4);if(k<.35)R(q()*W,D*.5+q()*u*2,w*1.4,w,"#000");else if(k<.6)R(q()*W,H-Db*.4-q()*u*3,w*1.4,w,"#000");else R(k<.8?0:W-w,q()*H,w,w*1.8,"#000");}
  g.globalCompositeOperation="source-atop";}
 /* 내려앉은 지붕 */
 if(s>3){const t=mk(),x0=W*.2,x1=W*.8,y0=H*.42,y1=H*.7;t.getContext("2d").drawImage(o,0,0);
  for(let y=y0;y<y1;y+=u){const m=Math.sin((y-y0)/(y1-y0)*Math.PI),d=sn(W*.11*m*(.6+q()*.7));g.drawImage(t,x0,y,(x1-x0)/2,u,x0+d,y,(x1-x0)/2-d,u);g.drawImage(t,W/2,y,(x1-x0)/2,u,W/2,y,(x1-x0)/2-d,u);R(x0,y,d,u,"rgba(8,9,12,.82)");R(x1-d,y,d,u,"rgba(8,9,12,.82)");}
  blot(W*.5,H*.56,W*.25,"rgba(6,7,10,.34)");
  for(let i=0;i<7;i++){let x=W*.5,y=H*.56;const a=i/7*Math.PI*2+q()*.6;for(let j=0;j<W*.26/f;j++){R(x,y,f*2,f*2,"rgba(4,5,8,.85)");R(x+f*2,y,f,f,"rgba(255,255,255,.55)");x+=Math.cos(a)*f+(q()-.5)*f;y+=Math.sin(a)*f*1.1+(q()-.5)*f;}}
  for(let y=-W*.13;y<W*.13;y+=f){const w=(W*.13-Math.abs(y))*(.7+q()*.6);R(W*.5-w,H*.56+y,w*2,f,"#07080b");R(W*.5-w-f,H*.56+y,f,f,"#a4aab4");}}
 if(s>4){g.fillStyle="rgba(15,14,15,.74)";g.fillRect(0,0,W,H);
  if(car)for(const y of[.35,.75])for(let i=0;i<5;i++)blot(W*(.3+i*.1),H*y,W*.07,"rgba(3,3,4,.6)");
  for(let i=0;i<26;i++)blot(q()*W,q()*H,f*(2+q()*5),["rgba(140,74,36,.26)","rgba(160,158,155,.15)","rgba(4,4,5,.35)"][i%3]);}
 g.globalCompositeOperation="source-over";HURT_C.set(key,o);return o;}
