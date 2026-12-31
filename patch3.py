import json,shutil
F='st/demon/index.html';t=open(F).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a);t=t.replace(a,b)
I=json.load(open('trees.json'))
from PIL import Image
I['bush3']=dict(zip('wh',Image.open('tree-bush3.webp').size),x0=0,y0=0,s=1)
# base = trunk foot in the original picture, h = height in the game, o = small foot patch height is kept
P=dict(ginkgo1=((695,1440),236),cherry1=((690,1290),208),pine1=((705,1340),196),ginkgo2=((700,1560),232),cherry2=((790,1370),214),pine2=((640,1440),218),
 zelk=((680,1350),232),ginkgo3=((800,1340),186),pine3=((510,1500),222),plane=((710,1595),250),bush1=((800,1200),60),bush2=((800,1090),52),bush3=(None,46))
o={}
for k,(b,h) in P.items():
    i=I[k];u=h/i['h'];o[k]=[round(i['w']*u,1),h,round((b[0]-i['x0'])*i['s']*u,1) if b else round(i['w']*u/2,1),round((b[1]-i['y0'])*i['s']*u,1) if b else h-6]
    shutil.copy(f'tree-{k}.webp',f'st/demon/assets/tree-{k}-v1.webp')
[shutil.copy(k+'.webp','st/demon/assets/'+k+'-v1.webp') for k in ('lawn','forest','trail','parkbits')]
S=json.dumps(o,separators=(',',':'))
R("/* 바닥 잔디테일:",r'''/* 잔디밭 그림을 무늬로 깐다. 그림이 오기 전에는 원래 무늬가 보인다. lawn=잔디밭, lawnDark=그늘진 숲 바닥 */
{const im=new Image();im.onload=()=>{for(const[n,a]of[["grass",0],["grassDark",.2]]){let s=im;
  if(a){s=document.createElement("canvas");s.width=im.naturalWidth;s.height=im.naturalHeight;const g=s.getContext("2d");if(!g)return;g.drawImage(im,0,0);g.fillStyle="rgba(8,34,24,"+a+")";g.fillRect(0,0,s.width,s.height);}
  const p=ctx.createPattern(s,"repeat");if(!p)return;try{p.setTransform(new DOMMatrix().scale(.7));}catch(e){}
  TEX[n]=p;TEX[a?"lawnDark":"lawn"]=p;}GND.t=-1e9;};im.src="assets/lawn-v1.webp";}
/* 바닥 잔디테일:''')
R('expEllipse(f.x,f.y,f.rx,f.ry,"#7a9a58");','expEllipse(f.x,f.y,f.rx,f.ry,TEX.lawn||"#7a9a58");')
R('px(ctx,gx+3,gy+3,254,184,col);','if(col==="#7fae5a"&&TEX.lawn)continue; /* 풀밭 칸은 잔디 그대로 */\n   px(ctx,gx+3,gy+3,254,184,col);')
R('  expEllipse(m.x,m.y,m.rx,m.ry,"#4c7f3c");\n  expEllipse(m.x,m.y,m.rx*0.78,m.ry*0.78,"#447436");\n  expEllipse(m.x,m.y,m.rx*0.56,m.ry*0.56,"#3c6830");\n',
'''  if(TEX.lawn){expEllipse(m.x,m.y,m.rx,m.ry,TEX.lawnDark);expEllipse(m.x,m.y,m.rx*0.78,m.ry*0.78,"rgba(10,36,22,.13)");expEllipse(m.x,m.y,m.rx*0.56,m.ry*0.56,"rgba(10,36,22,.15)");}
  else{expEllipse(m.x,m.y,m.rx,m.ry,"#4c7f3c");expEllipse(m.x,m.y,m.rx*0.78,m.ry*0.78,"#447436");expEllipse(m.x,m.y,m.rx*0.56,m.ry*0.56,"#3c6830");}
''')
R(' }else if(d.type==="shrub"){drawShrub(x,y,21+sd%7,sd);',' }else if(d.type==="shrub"){if(!d.k)d.k=isGrassAt(x,y)?"bush3":hash2(x,y)<.5?"bush1":"bush2";if(!treeArt(d.k,x,y,1))drawShrub(x,y,21+sd%7,sd);')
R('const decorS=d=>d.type==="flag"?drawDecor(d):','const decorS=d=>d.type==="flag"||d.type==="shrub"?drawDecor(d):')
R("TREES.forEach(t=>{if(inView(t.x,t.y,140))drawables.push({y:t.y+10,f:()=>treeS(t)});});","TREES.forEach(t=>{if(inView(t.x,t.y-90,250))drawables.push({y:t.y+10,f:()=>drawTreeArt(t)});});")
R("(function placeStreet(){",r'''/* ===== 나무 (사진 그림) ===== [너비, 높이, 밑동 x, 밑동 y] */
const TREE_ART='''+S+r''',TREE_IM={},TREE_CV={};
for(const k in TREE_ART){const m=TREE_IM[k]=new Image();m.src="assets/tree-"+k+"-v1.webp";}
function treeArt(k,x,y,f){const A=TREE_ART[k],im=TREE_IM[k];if(!im||!im.complete||!im.naturalWidth)return false;
 const s=Math.min(SCALE,im.naturalHeight/A[1]);let c=TREE_CV[k];
 if(!c||c.s!==s){const cv2=c?c.cv:document.createElement("canvas");cv2.width=Math.ceil(A[0]*s);cv2.height=Math.ceil(A[1]*s);const g=cv2.getContext("2d");if(!g)return false;
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(im,0,0,cv2.width,cv2.height);c=TREE_CV[k]={cv:cv2,s};}
 const w=c.cv.width/s,h=c.cv.height/s;
 if(f<0){ctx.save();ctx.translate(snapB(x),snapB(y-A[3]));ctx.scale(-1,1);ctx.drawImage(c.cv,-A[2],0,w,h);ctx.restore();}
 else ctx.drawImage(c.cv,snapB(x-A[2]),snapB(y-A[3]),w,h);return true;}
function drawTreeArt(t){const A=TREE_ART[t.k];if(!A){treeS(t);return;}
 pxEllipse(ctx,t.x+8,t.y+9,A[0]*.3,11,"rgba(18,26,16,.24)",4);
 const hide=player.y<t.y+8&&player.y>t.y-A[3]+10&&Math.abs(player.x-t.x)<A[0]*.46; /* 뒤에 서면 비쳐 보인다 */
 t.a=t.a===undefined?1:t.a+((hide?.38:1)-t.a)*.18;if(t.a<.985)ctx.globalAlpha=t.a;
 const ok=treeArt(t.k,t.x,t.y+6,t.f);ctx.globalAlpha=1;if(!ok)treeS(t);}
(function placeStreet(){''')
R(" LAMPS.length=0;LAMPS.push(...keep);\n})();\n",r''' LAMPS.length=0;LAMPS.push(...keep);
})();
/* 나무 심기: 길가에는 길마다 정해진 가로수, 공원·산·궁에는 어울리는 나무. 가게 문과 간판, 매장 앞은 가리지 않는다 */
(function placeTrees(){
 const G={},key=(x,y)=>Math.floor(x/260)+","+Math.floor(y/260),add=t=>{(G[key(t.x,t.y)]=G[key(t.x,t.y)]||[]).push(t);};
 const crowd=(x,y,m)=>{const a=Math.floor(x/260),b=Math.floor(y/260);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const c=G[(a+i)+","+(b+j)];if(c&&c.some(t=>Math.hypot(t.x-x,(t.y-y)*1.25)<m))return true;}return false;};
 const near=(L,x,y,m,n)=>L.some(q=>Math.abs(q.x+(q.w||0)/2-x)<m+(q.w||0)/2&&Math.abs(q.y+(q.h||0)/2-y)<(n||m)+(q.h||0)/2);
 const front=(x,y)=>BUILDINGS.some(b=>b.zoo?x>b.x-60&&x<b.x+b.w+60&&y>b.y-20&&y<b.y+b.h+170:y>b.y+b.h-16&&y<b.y+b.h+210&&(b.art?x>b.x-90&&x<b.x+b.w+90:x>b.x-20&&x<b.x+b.w+20)); /* 건물 정면 */
 const free=(x,y)=>x>70&&y>70&&x<W-70&&y<H-70&&!onRoad(x,y,17)&&!inParkingBay(x,y,46)&&!rectInBuilding(x-22,y-14,44,26)&&!front(x,y)&&!isWaterAt(x,y)
  &&!near(LAMPS,x,y,52,30)&&!near(POLES,x,y,74,34)&&!near(PROPS,x,y,30)&&!near(FACILITIES,x,y,60,46)&&!near(CIRCLES,x,y,90)&&!near(BILLBOARDS,x,y,170,120)&&!KN.some(k=>Math.abs(k.x+14-x)<96&&Math.abs(k.y-y)<80);
 const wild=(x,y)=>{const h=hash2(x*.37,y*.41),z=expZoneAt(x,y),palace=x>5540&&x<5860&&y<1720||x>940&&x<1660&&y<1800;
  if(z==="mountain")return h<.36?"pine2":h<.72?"pine3":h<.84?"zelk":h<.93?"ginkgo2":"cherry2";
  if(palace)return h<.5?"pine3":h<.7?"pine2":h<.86?"ginkgo2":"cherry2";
  if(y>5540&&y<6310)return h<.5?"cherry2":h<.75?"zelk":"plane"; /* 한강공원은 벚꽃길 */
  return h<.28?"zelk":h<.48?"cherry2":h<.66?"ginkgo2":h<.82?"plane":h<.91?"pine2":"pine3";};
 const street=(i,x,y)=>{const h=hash2(x*.21,y*.33);return[h<.35?"ginkgo1":"ginkgo3","plane",h<.6?"cherry1":"ginkgo3",h<.3?"ginkgo1":"ginkgo3",h<.55?"pine1":"plane"][i%5];};
 const old=TREES.slice();TREES.length=0;
 const plant=(x,y,k,m)=>{if(crowd(x,y,m)||!free(x,y))return false;const A=TREE_ART[k],t={x,y,r:22,k,f:/2$|3$|zelk|plane/.test(k)&&hash2(y,x)<.5?-1:1};TREES.push(t);add(t);return true;};
 ROADS.forEach((r,i)=>{const hz=r.w>r.h,len=hz?r.w:r.h;if(len<900)return; /* 가로수: 큰길 양쪽 보도에 줄 맞춰 */
  for(const s of [0,1])for(let d=170+s*130;d<len-90;d+=260)for(const e of [0,34,-34,68,-68]){
   const x=hz?r.x+d+e:s?r.x+r.w+27:r.x-27,y=hz?(s?r.y+r.h+31:r.y-24):r.y+d+e,z=expZoneAt(x,y);if(z!=="city"&&z!=="core"||isGrassAt(x,y))continue;
   if(plant(x,y,street(i,x,y),190))break;}});
 for(const t of old){const g=isGrassAt(t.x,t.y)||EXP_PARKS.some(p=>t.x>p.x0&&t.x<p.x1&&t.y>p.y0&&t.y<p.y1)||t.x>940&&t.x<1660&&t.y<3050||t.x<760&&t.y>3300&&t.y<4400;
  if(g)plant(t.x,t.y,wild(t.x,t.y),expZoneAt(t.x,t.y)==="mountain"?120:150);}
 for(let i=DECOR.length;i--;){const d=DECOR[i];if(crowd(d.x,d.y,d.type==="shrub"?58:44))DECOR.splice(i,1);}
 _staticSolids=null;
})();
''')
R('const NOTICE={id:"1230g",title:"새 가로등과 전봇대",items:[\n','const NOTICE={id:"1230h",title:"새 나무와 잔디밭",items:[\n ["🌳 나무를 새로 심었다","은행나무, 벚나무, 소나무, 느티나무, 플라타너스 <b>열 종류</b>와 덤불을 심었다. 길마다 가로수가 다르고, 한강공원에는 벚나무가 많다. 공원과 산, 들판에는 <b>새 잔디</b>를 깔았다."],\n')
R(' {date:"2026-12-30",title:"새 가로등과 전봇대"',' {date:"2026-12-30",title:"새 나무와 잔디밭",items:["은행나무, 벚나무, 소나무, 느티나무, 플라타너스 열 종류와 덤불을 새로 심고 공원과 산, 들판에 새 잔디를 깔았다. 나무 뒤에 서면 나무가 비쳐 보인다"]},\n {date:"2026-12-30",title:"새 가로등과 전봇대"')
R('20261229-210','20261229-211');open(F,'w').write(t);open('st/demon/version.json','w').write('{"build": "20261229-211"}\n')
# ---- vending machines, trash cans, mountain floor ----
t=open(F).read()
R('expEllipse(m.x,m.y,m.rx*0.36,m.ry*0.36,"#5d6b52");\n  expEllipse(m.x,m.y,m.rx*0.18,m.ry*0.18,"#8d939e");','expEllipse(m.x,m.y,m.rx*0.36,m.ry*0.36,TEX.lawn?"rgba(70,64,44,.34)":"#5d6b52");\n  expEllipse(m.x,m.y,m.rx*0.18,m.ry*0.18,TEX.stone||"#8d939e");')
G=json.load(open('goods.json'));A={}
for k,h in dict(vend_ice=100,vend_ramen=106,vend_snack=104,bin_street=50,bin_park=62,bin_metro=54).items():
    w=round(G[k][0]*h/G[k][1],1);A[k]=[w,h,round(w/2,1),h-2];shutil.copy(k+'.webp','st/demon/assets/street-'+k.replace('_','-')+'-v1.webp')
R('for(const k in TREE_ART){const m=TREE_IM[k]=new Image();m.src="assets/tree-"+k+"-v1.webp";}','Object.assign(TREE_ART,'+json.dumps(A,separators=(',',':'))+'); /* 자판기·쓰레기통도 같은 방식 */\nfor(const k in TREE_ART){const m=TREE_IM[k]=new Image();m.src="assets/"+(k.includes("_")?"street-"+k.replace("_","-"):"tree-"+k)+"-v1.webp";}')
R('if(p.type==="vending"){\n','if(p.type==="vending"&&(pxShadow(ctx,p.x+p.w/2+3,p.y+p.h+1,30),treeArt(p.v||"vend_snack",p.x+p.w/2,p.y+p.h+4,1))){\n }else if(p.type==="vending"){\n')
R('const propS=p=>p.shake>0||p.type!=="vending"&&p.type!=="crate"?','const propS=p=>p.shake>0||p.type!=="crate"?')
R('const facS=f=>{if(f.type==="traffic")','const facS=f=>{if(f.type==="traffic"||f.type==="trash")')
R('}else if(f.type==="trash"){\n','}else if(f.type==="trash"&&(pxShadow(ctx,x+w/2,y+h+1,w*.55),treeArt(f.v||"bin_street",x+w/2,y+h+2,1))){\n }else if(f.type==="trash"){\n')
R('n:"자판기",x:p.x+17,y:p.y+50,d:"음료 1,500원"','n:(VEND[p.v]||VEND.vend_snack).n,x:p.x+p.w/2,y:p.y+50,d:(VEND[p.v]||VEND.vend_snack).d')
R('if(Math.hypot(p.x+17-player.x,p.y+22-player.y)<64)return{label:"E 자판기 음료 1,500원 (체력+18)",x:p.x+17,y:p.y+22,fn:()=>eat(1500,18,"자판기 음료","음료")};}',
  'if(Math.hypot(p.x+p.w/2-player.x,p.y+22-player.y)<72){const q=VEND[p.v]||VEND.vend_snack;return{label:"E "+q.n+" "+q.d+" (체력+"+q.h+")",x:p.x+p.w/2,y:p.y+22,fn:()=>eat(q.p,q.h,q.i,q.i)};}}')
R('const PROPS=[]; //','const VEND={vend_snack:{n:"간식 자판기",d:"음료 1,500원",p:1500,h:18,i:"음료"},vend_ramen:{n:"라면 자판기",d:"컵라면 1,800원",p:1800,h:30,i:"컵라면"},vend_ice:{n:"아이스크림 자판기",d:"아이스크림 1,000원",p:1000,h:12,i:"아이스크림"}};\nconst PROPS=[]; //')
R('"삼각김밥":{heal:25},"컵라면":{heal:30},','"삼각김밥":{heal:25},"컵라면":{heal:30},"아이스크림":{heal:12},')
R('const ITEM_EMO={','const ITEM_EMO={"아이스크림":"🍦",')
R('(function placeStreet(){',r'''/* 자판기와 쓰레기통 나누기: 가게 벽 옆, 정류장·지하철역 옆, 공원. 나무·전봇대보다 먼저 놓는다 */
(function placeGoods(){
 const hit=(L,x,y,w,h,m)=>L.some(q=>x<q.x+(q.w||0)+m&&x+w>q.x-m&&y<q.y+(q.h||0)+m&&y+h>q.y-m);
 const free=(x,y,w,h)=>!rectOnRoad(x-6,y-6,w+12,h+12)&&!rectInBuilding(x,y+h-14,w,14)&&!inParkingBay(x+w/2,y+h/2,w/2+12)&&!hit(PROPS,x,y,w,h,8)&&!hit(FACILITIES,x,y,w,h,10)&&!hit(CIRCLES,x,y,w,h,46)&&!hit(BILLBOARDS,x,y,w,h,80)&&!hit(KN,x,y,w,h,60)&&!isWaterAt(x+w/2,y+h);
 let n=0,m=0;const kinds=["vend_snack","vend_ramen","vend_ice"];
 const vend=p=>{p.v=kinds[n++%3];p.name=VEND[p.v].n;p.maxhp=p.hp=60;};
 const bin=(x,y,v)=>{const w=v==="bin_park"?62:v==="bin_metro"?34:30;if(!free(x,y,w,30))return false;const f={type:"trash",x,y,w,h:30,v};FACILITIES.push(f);FAC_SOLIDS.push({x,y:y+8,w,h:22});m++;return true;};
 for(const p of PROPS)if(p.type==="vending"){vend(p);const x=p.x-11;if(!rectOnRoad(x,p.y,56,p.h)&&!rectInBuilding(x,p.y+30,56,14)){p.x=x;p.w=56;}}
 for(const f of FACILITIES)if(f.type==="trash")f.v=isGrassAt(f.x,f.y)||EXP_PARKS.some(p=>f.x>p.x0&&f.x<p.x1&&f.y>p.y0&&f.y<p.y1)?"bin_park":"bin_street";
 for(const f of FACILITIES.slice())if(f.type==="subway"||f.type==="bus"){const v=f.type==="subway"?"bin_metro":"bin_street";for(const[x,y]of[[f.x+f.w+14,f.y+f.h-34],[f.x-48,f.y+f.h-34],[f.x+f.w+14,f.y+6],[f.x-48,f.y+6]])if(bin(x,y,v))break;}
 BUILDINGS.forEach((b,i)=>{if(b.art||b.zoo||b.police||b.w<180||/집|아파트|빌라|궁|경찰|교도/.test(b.name||""))return;const h=hash2(b.x*.17,b.y*.29);if(h>.3)return;
  const x=h<.15?b.x+16:b.x+b.w-74,y=b.y+b.h-30;if(PROPS.some(p=>p.type==="vending"&&Math.hypot(p.x-x,p.y-y)<520))return; /* 문 옆 벽에 붙여 세운다 */
  if(rectOnRoad(x-6,y,70,50)||hit(FACILITIES,x,y,56,48,12)||hit(PROPS,x,y,56,48,10)||hit(KN,x,y,56,48,60)||hit(CIRCLES,x,y,56,48,50)||hit(BILLBOARDS,x,y,56,48,80)||inParkingBay(x+28,y+40,40))return;
  const p={x,y,w:56,h:44,type:"vending",hp:60,maxhp:60,dead:false,shake:0};vend(p);PROPS.push(p);
  for(let j=DECOR.length;j--;)if(DECOR[j].x>x-64&&DECOR[j].x<x+116&&Math.abs(DECOR[j].y-y-44)<50)DECOR.splice(j,1);
  const bx=h<.15?x+64:x-38,by=y+16,f={type:"trash",x:bx,y:by,w:30,h:30,v:"bin_street"};if(h*100%1<.6&&!rectOnRoad(bx,by,30,36)&&!hit(FACILITIES,bx,by,30,30,6)){FACILITIES.push(f);FAC_SOLIDS.push({x:bx,y:by+8,w:30,h:22});}});
 for(const p of EXP_PARKS){bin(p.x0+90,p.y0+70,"bin_park");bin(p.x1-150,p.y1-110,"bin_park");}
 for(let x=500;x<W;x+=900)bin(x,5690,"bin_park")||bin(x+120,5690,"bin_park"); /* 한강공원 */
 for(let i=DECOR.length;i--;)if(hit(FACILITIES.filter(f=>f.type==="trash"),DECOR[i].x-14,DECOR[i].y-10,28,14,4))DECOR.splice(i,1);
})();
(function placeStreet(){''')
R('<b>새 잔디</b>를 깔았다."],\n','<b>새 잔디</b>를 깔았다."],\n ["🍜 새 자판기와 쓰레기통","거리 곳곳에 <b>라면, 아이스크림, 간식</b> 자판기가 생겼다. 컵라면은 체력이 30 찬다. 공원과 지하철역에는 분리수거함도 생겼다."],\n')
R('나무 뒤에 서면 나무가 비쳐 보인다"]','나무 뒤에 서면 나무가 비쳐 보인다","라면, 아이스크림, 간식 자판기와 쓰레기통, 분리수거함을 거리와 공원, 지하철역에 나눠 놓았다"]')
open(F,'w').write(t)
# ---- 20 snacks sold by the machines ----
t=open(F).read()
shutil.copy('item-ice.webp','st/demon/assets/item-ice-1.webp');shutil.copy('item-ramen.webp','st/demon/assets/item-ramen-1.webp')
RM=[("매운맛 컵라면",1500,30,0,10),("김치 컵라면",1500,31,0,0),("해물 컵라면",1800,34,0,0),("짜장 컵라면",1800,35,0,0),("치즈 컵라면",1800,34,0,12),("우동 컵라면",1700,33,0,0),("비빔 컵라면",1700,32,0,10),("소고기 컵라면",2000,38,0,0),("새우 컵라면",1800,34,0,0),("프리미엄 컵라면",3500,50,10,20)]
IC=[("바닐라 콘",1500,15,0,20),("초코 콘",1500,15,0,22),("딸기 콘",1500,16,0,20),("멜론 바",1000,12,0,18),("초코 바",1200,13,0,20),("쿠키앤크림 컵",2500,22,5,28),("망고 바",1200,13,0,20),("녹차 콘",1800,16,14,20),("팥빙수 컵",3500,32,8,35),("무지개 샤베트 바",1500,14,8,24)]
df=lambda L:','.join('"%s":{heal:%d%s%s}'%(n,h,',mp:%d'%m if m else '',',st:%d'%s if s else '') for n,p,h,m,s in L)
ls=lambda L:json.dumps([[n,p] for n,p,*_ in L],ensure_ascii=False,separators=(',',':'))
R('"아이스크림":{heal:12},',''); R('const ITEM_EMO={"아이스크림":"🍦",','const ITEM_EMO={')
R(',"향수":{mp:18}\n};',',"향수":{mp:18},\n '+df(RM)+',\n '+df(IC)+'\n};')
R('const itemIcon=n=>','const SNACK_PIC={};[["ramen",VEND.vend_ramen],["ice",VEND.vend_ice]].forEach(([k,v])=>v.list.forEach((e,i)=>SNACK_PIC[e[0]]=[k,i])); /* item-ramen · item-ice 그림 순서 */\nconst itemIcon=n=>SNACK_PIC[n]?\'<i class="itPic itSn" style="background-image:url(assets/item-\'+SNACK_PIC[n][0]+\'-1.webp);background-position:\'+SNACK_PIC[n][1]*100/9+\'% 0"></i>\':')
R('.itEmo{font-style:normal;','.itSn{background-size:1000% 100%;image-rendering:auto}.shopPick .itSn{width:46px;height:46px}.shopPick .bagIc:has(.itSn){flex-basis:46px}.itEmo{font-style:normal;')
a=t.index('const VEND={');b=t.index('\n',a)
t=t[:a]+'const VEND={vend_snack:{kind:"conv",name:"간식 자판기",list:[["음료",1500],["생수",1000],["우유",1200],["오렌지주스",1200],["초콜릿",1300],["삼각김밥",1500]]},\n vend_ramen:{kind:"conv",name:"라면 자판기",list:'+ls(RM)+'},\n vend_ice:{kind:"conv",name:"아이스크림 자판기",list:'+ls(IC)+'}};'+t[b:]
R('p.name=VEND[p.v].n;','p.name=VEND[p.v].name;')
R('n:(VEND[p.v]||VEND.vend_snack).n,x:p.x+p.w/2,y:p.y+50,d:(VEND[p.v]||VEND.vend_snack).d','n:(VEND[p.v]||VEND.vend_snack).name,x:p.x+p.w/2,y:p.y+50,d:"24시간 · "+(VEND[p.v]||VEND.vend_snack).list.length+"가지"')
R('return{label:"E "+q.n+" "+q.d+" (체력+"+q.h+")",x:p.x+p.w/2,y:p.y+22,fn:()=>eat(q.p,q.h,q.i,q.i)};}}','return{label:"E "+q.name+" — 고르기",x:p.x+p.w/2,y:p.y+22,fn:()=>openShop(null,q)};}}')
R('function openShop(selName){\n const desc=inInterior;if(!desc)return;\n const list=catalogFor(desc);','function openShop(selName,vd){ /* vd: 길거리 자판기 */\n const desc=vd||inInterior;if(!desc)return;\n const list=vd?vd.list:catalogFor(desc);')
R("""'</h2><div class="sk">🕐 영업시간 '+shopHours(desc.kind,desc.name).label+
  ' · “어서 오세요!”<br>""","""'</h2><div class="sk">'+(vd?'🕐 24시간 판매':'🕐 영업시간 '+shopHours(desc.kind,desc.name).label+
  ' · “어서 오세요!”')+'<br>""")
R('b.onclick=()=>openShop(b.dataset.pick));','b.onclick=()=>openShop(b.dataset.pick,vd));')
R('saveGame(false);openShop(n);};','saveGame(false);openShop(n,vd);};')
R('[["삼각김밥",1500],["컵라면",1800],["생수",1000],["음료",1500],["우유",1800]','[["삼각김밥",1500],["컵라면",1800],["매운맛 컵라면",1700],["짜장 컵라면",2000],["치즈 컵라면",2000],["바닐라 콘",1700],["멜론 바",1200],["쿠키앤크림 컵",2800],["생수",1000],["음료",1500],["우유",1800]')
R('자판기가 생겼다. 컵라면은 체력이 30 찬다. 공원과','자판기가 생겼다. <b>컵라면 10가지와 아이스크림 10가지</b> 중에서 골라 산다. 라면은 체력, 아이스크림은 기력이 많이 찬다. 공원과')
R('나눠 놓았다"]','나눠 놓았다","컵라면 10가지와 아이스크림 10가지를 자판기에서 골라 살 수 있다. 편의점에서도 몇 가지를 판다"]')
# ---- speed ----
R('cv2.width=Math.ceil(A[0]*s);cv2.height=Math.ceil(A[1]*s);','cv2.width=Math.ceil((A[0]+TP*2)*s);cv2.height=Math.ceil((A[1]+TP)*s);')
R('g.drawImage(im,0,0,cv2.width,cv2.height);c=TREE_CV[k]','if(!k.startsWith("bush")){const sm=k.includes("_"),rx=A[0]*(sm?.52:.3),ry=sm?6:11; /* 바닥 그림자는 그림에 미리 넣어 둔다 */\n   g.fillStyle="rgba(18,26,16,"+(sm?.3:.24)+")";for(let y=-ry;y<ry;y+=2){const w=rx*Math.sqrt(1-y*y/ry/ry);g.fillRect((TP+A[2]+(sm?3:0)-w)*s,(A[3]+(sm?0:3)+y)*s,w*2*s,Math.ceil(2*s));}}\n  g.drawImage(im,TP*s,0,A[0]*s,A[1]*s);c=TREE_CV[k]')
R('const w=c.cv.width/s,h=c.cv.height/s;\n if(f<0)','const w=c.cv.width/s,h=c.cv.height/s,hw=VW/ZOOM/2+4,hh=VH/ZOOM/2+4;\n if(!_bake&&(x+w<cam.x-hw||x-w>cam.x+hw||y+TP+8<cam.y-hh||y-h>cam.y+hh))return true; /* 화면 밖 */\n if(f<0)')
R('ctx.drawImage(c.cv,-A[2],0,w,h)','ctx.drawImage(c.cv,-A[2]-TP,0,w,h)')
R('ctx.drawImage(c.cv,snapB(x-A[2]),snapB(y-A[3]),w,h)','ctx.drawImage(c.cv,snapB(x-A[2]-TP),snapB(y-A[3]),w,h)')
R('TREE_IM={},TREE_CV={};','TREE_IM={},TREE_CV={},TP=16;')
R(' pxEllipse(ctx,t.x+8,t.y+9,A[0]*.3,11,"rgba(18,26,16,.24)",4);\n','')
R('&&(pxShadow(ctx,p.x+p.w/2+3,p.y+p.h+1,30),treeArt(p.v||"vend_snack",p.x+p.w/2,p.y+p.h+4,1))','&&treeArt(p.v||"vend_snack",p.x+p.w/2,p.y+p.h+4,1)')
R('&&(pxShadow(ctx,x+w/2,y+h+1,w*.55),treeArt(f.v||"bin_street",x+w/2,y+h+2,1))','&&treeArt(f.v||"bin_street",x+w/2,y+h+2,1)')
a=t.index('(function placeTrees(){');h,z=t[:a],t[a:]
def Z(a,b):
    global z
    assert z.count(a)==1,(z.count(a),a);z=z.replace(a,b)
Z('(function placeTrees(){\n','''(function placeTrees(){
 /* 칸마다 가까운 것만 적어 두고 찾는다 (전부 훑으면 게임이 늦게 열린다) */
 const cells=(L,m)=>{const g={};for(const q of L)for(let i=Math.floor((q.x-m)/300);i<=Math.floor((q.x+(q.w||0)+m)/300);i++)for(let j=Math.floor((q.y-m)/300);j<=Math.floor((q.y+(q.h||0)+m)/300);j++)(g[i+","+j]=g[i+","+j]||[]).push(q);return(x,y)=>g[Math.floor(x/300)+","+Math.floor(y/300)]||[];};
 const cB=cells(BUILDINGS,215),cL=cells(LAMPS,60),cP=cells(POLES,80),cR=cells(PROPS,60),cF=cells(FACILITIES,70);
''')
Z('BUILDINGS.some(b=>b.zoo','cB(x,y).some(b=>b.zoo')
Z('!rectInBuilding(x-22,y-14,44,26)','!cB(x,y).some(b=>x-22<b.x+b.w-6&&x+22>b.x+6&&y-14<b.y+b.h-6&&y+12>b.y+6)')
for n,c in (('LAMPS','cL'),('POLES','cP'),('PROPS','cR'),('FACILITIES','cF')):Z('near(%s,'%n,'near(%s(x,y),'%c)
t=h+z
R('for(let i=DECOR.length;i--;)if(hit(FACILITIES.filter(f=>f.type==="trash"),','const bins=FACILITIES.filter(f=>f.type==="trash");for(let i=DECOR.length;i--;)if(hit(bins,')
open(F,'w').write(t)
# ---- natural lawns: ragged edges, winding trails, flowers, rocks, ponds ----
t=open(F).read()
a=t.index('/* 잔디밭 그림을 무늬로 깐다.');b=t.index('/* 바닥 잔디테일:')
B=json.load(open('parkbits.json'))
t=t[:a]+r'''/* 잔디밭·숲 바닥·흙길 그림을 무늬로 깐다. 그림이 오기 전에는 원래 무늬가 보인다 */
for(const[f,ns,k]of[["lawn",["grass","lawn"],.85],["forest",["grassDark","lawnDark"],.7],["trail",["trail"],.85]]){const im=new Image();im.onload=()=>{const p=ctx.createPattern(im,"repeat");if(!p)return;
  try{p.setTransform(new DOMMatrix().scale(k));}catch(e){}for(const n of ns)TEX[n]=p;GND.t=-1e9;};im.src="assets/"+f+"-v1.webp";}
'''+t[b:]
R('  ||(y>5560&&y<5780)||(y>6190&&y<6300)||(x>5560&&x<5840&&y<1720)','  ||EXP_PARKS.some(p=>x>p.x0&&x<p.x1&&y>p.y0&&y<p.y1)\n  ||(y>5560&&y<5780)||(y>6190&&y<6300)||(x>5560&&x<5840&&y<1720)')
R('  }else if(isGrassAt(x,y)){\n','  }else if(isGrassAt(x,y)){\n   if(TEX.lawn)continue; /* 풀·꽃·돌은 잔디 그림과 drawLawnBits가 맡는다 */\n')
R('function expEllipse(cx,cy,rx,ry,col){',r'''/* ===== 자연스러운 풀밭 =====
   경계를 자로 자른 듯한 네모 대신 울퉁불퉁하게 그린다. 모양은 한 번만 만들어 두고(LAWN_P) 다시 쓴다 */
const LAWN_P=new Map(),lawnN=(i,s)=>{const k=Math.floor(i),f=i-k,u=f*f*(3-2*f);return hash2(k*1.31+s,s*2.7)*(1-u)+hash2((k+1)*1.31+s,s*2.7)*u-.5;};
const lawnJ=(d,s)=>lawnN(d/70,s)*1.1+lawnN(d/21,s+5)*.75+lawnN(d/6,s+9)*.55; /* 큰 굴곡 + 작은 굴곡 + 풀잎 */
const lawnSee=(x0,y0,x1,y1)=>{const g=_gc||[cam.x-VW/ZOOM/2-60,cam.y-VH/ZOOM/2-60,cam.x+VW/ZOOM/2+60,cam.y+VH/ZOOM/2+60];return _bake||x1>g[0]&&x0<g[2]&&y1>g[1]&&y0<g[3];};
function lawnPath(key,pts,amp,closed){let p=LAWN_P.get(key);if(p)return p;p=new Path2D();let d=0,first=true;const n=pts.length,seed=(pts[0][0]*.013+pts[0][1]*.017)%50;
 for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue;const nx=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L;
  for(let q=0;q<L;q+=5){const e=lawnJ(d+q,seed)*amp*(a[2]===0?0:1),x=a[0]+(b[0]-a[0])*q/L+nx*e,y=a[1]+(b[1]-a[1])*q/L+ny*e;first?p.moveTo(x,y):p.lineTo(x,y);first=false;}d+=L;}
 p.closePath();LAWN_P.set(key,p);return p;}
/* 네모 풀밭: 모서리는 둥글고 가장자리는 들쭉날쭉. pad만큼 안으로 들여 흙·보도가 조금 비친다 */
function lawnRect(x,y,w,h,col,pad,amp,r){if(!lawnSee(x-20,y-20,x+w+20,y+h+20))return;pad=pad===undefined?12:pad;amp=amp||22;const key=[x,y,w,h].join();let p=LAWN_P.get(key);
 if(!p){const X=x+pad,Y=y+pad,R=x+w-pad,B=y+h-pad,c=Math.min(r||70,w*.3,h*.3),pts=[];
  for(const[cx,cy,a0]of[[X+c,Y+c,Math.PI],[R-c,Y+c,Math.PI*1.5],[R-c,B-c,0],[X+c,B-c,Math.PI/2]])for(let i=0;i<=6;i++)pts.push([cx+Math.cos(a0+i*Math.PI/12)*c,cy+Math.sin(a0+i*Math.PI/12)*c]);
  p=lawnPath(key,pts,amp);}
 ctx.fillStyle=col;ctx.fill(p);}
/* 긴 띠(강변 공원): 토막으로 나누고 위·아래 가장자리만 들쭉날쭉하게 */
function lawnStrip(x0,x1,y0,y1,col,top,bot){for(let x=x0;x<x1;x+=1200){const e=Math.min(x1,x+1200);if(!lawnSee(x,y0-20,e,y1+20))continue;const key="s"+x+","+y0;let p=LAWN_P.get(key);
  if(!p){p=new Path2D();p.moveTo(x,y1);p.lineTo(x,y0);for(let q=x;q<=e;q+=5)p.lineTo(q,y0+(top?9+lawnJ(q,y0*.01)*20:0));p.lineTo(e+1,y0+(top?9+lawnJ(e,y0*.01)*20:0));for(let q=e+1;q>=x;q-=5)p.lineTo(q,y1-(bot?9+lawnJ(q,y1*.01)*20:0));p.closePath();LAWN_P.set(key,p);}
  ctx.fillStyle=col;ctx.fill(p);}}
function lawnEllipse(cx,cy,rx,ry,col,amp){if(!lawnSee(cx-rx-20,cy-ry-20,cx+rx+20,cy+ry+20))return;const key="e"+cx+","+cy+","+Math.round(rx);let p=LAWN_P.get(key);
 if(!p){const n=Math.max(24,Math.round((rx+ry)/28)),pts=[];for(let i=0;i<n;i++)pts.push([cx+Math.cos(i/n*6.2832)*rx,cy+Math.sin(i/n*6.2832)*ry]);p=lawnPath(key,pts,amp||34);}
 ctx.fillStyle=col;ctx.fill(p);}
/* 구불구불한 흙길 */
const TRAILS=[],PONDS=[];
{const add=(f,n,w)=>{const p=[];for(let i=0;i<=n;i++)p.push(f(i/n));const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);TRAILS.push({p,w,b:[Math.min(...xs)-w,Math.min(...ys)-w,Math.max(...xs)+w,Math.max(...ys)+w]});},s3=t=>Math.sin(t*6.2832)**3;
 for(const k of EXP_PARKS){const w=k.x1-k.x0,h=k.y1-k.y0,cx=(k.x0+k.x1)/2,cy=(k.y0+k.y1)/2;
  add(t=>[cx+s3(t)*Math.min(170,w*.15),k.y0+h*t],40,50);add(t=>[k.x0+w*t,cy+s3(t)*Math.min(110,h*.13)],40,46);
  if(w>930&&h>800)PONDS.push({x:k.x1-w*.24,y:k.y1-h*.24});}
 add(t=>[2540+t*760+Math.sin(t*9.4)*46,5640-t*570],30,46);add(t=>[4210-t*760-Math.sin(t*9.4)*46,5640-t*570],30,46); /* 남산 산책로 */
 for(const m of EXP_MTNS)add(t=>[m.x+Math.sin(t*5.2+m.x*.01)*m.rx*.16*(1-t),m.y+m.ry*.92-t*m.ry*.92],44,34);}
const nearTrail=(x,y,m)=>TRAILS.some(T=>x>T.b[0]-m&&x<T.b[2]+m&&y>T.b[1]-m&&y<T.b[3]+m&&T.p.some((a,i)=>{const b=T.p[i+1];if(!b)return false;const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)<T.w/2+m;}));
const nearPond=(x,y,m)=>PONDS.some(p=>Math.abs(x-p.x)<186+m&&Math.abs(y-p.y)<158+m);
function drawTrails(set){for(const T of set){if(!lawnSee(...T.b))continue;const key="t"+T.b.join();let p=LAWN_P.get(key);
  if(!p){const L=[],R=[];T.p.forEach((a,i)=>{const u=T.p[Math.max(0,i-1)],v=T.p[Math.min(T.p.length-1,i+1)],l=Math.hypot(v[0]-u[0],v[1]-u[1])||1,nx=(v[1]-u[1])/l*T.w/2,ny=-(v[0]-u[0])/l*T.w/2;L.push([a[0]+nx,a[1]+ny]);R.push([a[0]-nx,a[1]-ny]);});p=lawnPath(key,[...L,...R.reverse()],17);}
  if(TEX.trail){ctx.save();ctx.translate(0,3);ctx.fillStyle="rgba(58,72,20,.35)";ctx.fill(p);ctx.restore();}
  ctx.fillStyle=TEX.trail||"#c6bda4";ctx.fill(p);}}
/* 꽃·돌·그루터기·햇빛 얼룩·연못: 칸마다 정해진 자리에 하나씩. 어떤 것을 둘지는 처음 볼 때 정한다 */
const BIT_AT='''+json.dumps(B,separators=(',',':'))+r''',BIT_IM=new Image(),BIT_C=new Map(),BIT_K=.85;BIT_IM.onload=()=>GND.t=-1e9;BIT_IM.src="assets/parkbits-v1.webp";
const BIT_FL=["fl_daisy","fl_red","fl_mix","fl_white","fl_yellow","fl_blue","fl_wild","fl_gold"],BIT_RK=["rock_a","rock_b","rock_c","rock_d"],BIT_SUN=["sun_a","sun_b","sun_c","sun_d","sun_e"];
function lawnBit(i,j){const key=i*4096+j;let b=BIT_C.get(key);if(b!==undefined)return b;b=null;
 const h=hash2(i*3.7+1,j*5.3+2),x=i*150+20+hash2(i,j*2.1)*110,y=j*130+20+hash2(i*1.9,j)*90,g=(dx,dy)=>isGrassAt(x+dx,y+dy);
 if(h<.74&&g(0,0)&&g(-62,0)&&g(62,0)&&g(0,-48)&&g(0,48)&&!nearTrail(x,y,48)&&!nearPond(x,y,60)&&!rectInBuilding(x-60,y-40,120,80)&&!(Math.abs(x-1300)<250&&(Math.abs(y-2730)<150||y>500&&y<1540))){
  const z=expZoneAt(x,y),dark=z==="mountain"||x>2300&&x<4400&&y>4750&&y<5560||x>3600&&x<4110&&y<1700&&y>1200||x<830&&y>3000&&y<4400||x>5550&&x<5850&&y<1730,q=hash2(i*7.7,j*3.1),pick2=L=>L[Math.floor(q*L.length)%L.length];
  if(z==="field"&&cropAt(x,y))b=null;
  else if(dark)b=h<.16?pick2(BIT_RK):h<.2?"stump":null;
  else b=h<.34?pick2(BIT_SUN):h<.54?pick2(BIT_FL):h<.63?pick2(BIT_RK):h<.72?(q<.5?"tuft_a":"tuft_b"):"stump";
  if(b)b=[b,x,y];}
 BIT_C.set(key,b);return b;}
function drawBit(k,x,y,s){const a=BIT_AT[k],w=a[2]*s,h=a[3]*s;ctx.drawImage(BIT_IM,a[0]+.5,a[1]+.5,a[2]-1,a[3]-1,x-w/2,y-h/2,w,h);}
function drawLawnBits(){if(!BIT_IM.complete||!BIT_IM.naturalWidth||!TEX.lawn)return;const g=_gc||[cam.x-VW/ZOOM/2,cam.y-VH/ZOOM/2,cam.x+VW/ZOOM/2,cam.y+VH/ZOOM/2],sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";const L=[];
 for(let j=Math.floor((g[1]-220)/130);j<=(g[3]+100)/130;j++)for(let i=Math.floor((g[0]-220)/150);i<=(g[2]+90)/150;i++){const b=lawnBit(i,j);if(b)b[0].startsWith("sun")?drawBit(b[0],b[1],b[2],1.15):L.push(b);}
 for(const b of L)drawBit(b[0],b[1],b[2],BIT_K);
 for(const p of PONDS)if(lawnSee(p.x-200,p.y-180,p.x+200,p.y+180))drawBit("pond",p.x,p.y,.88);
 ctx.imageSmoothingEnabled=sm;}
const FIELD_COLS=["#7fae5a","#a98a5a","#dfe8e2","#5d944b","#d8b84e","#8a7358"];
const cropAt=(x,y)=>{const gx=Math.floor(x/260)*260,gy=Math.floor(y/190)*190;return FIELD_COLS[Math.floor(hash2(gx*.31,gy*.47)*6)%6]!=="#7fae5a";};
function expEllipse(cx,cy,rx,ry,col){''')
for c in ('TEX.lawn||"#7a9a58"',):R('expEllipse(f.x,f.y,f.rx,f.ry,%s);'%c,'lawnEllipse(f.x,f.y,f.rx,f.ry,%s);'%c)
a=t.index('  if(TEX.lawn){expEllipse(m.x');b=t.index('  if(inView(m.x,m.y,320))districtLabel(m.x')
t=t[:a]+'''  lawnEllipse(m.x,m.y,m.rx,m.ry,TEX.lawnDark||"#4c7f3c");lawnEllipse(m.x,m.y,m.rx*0.78,m.ry*0.78,"rgba(10,36,22,.13)",50);lawnEllipse(m.x,m.y,m.rx*0.56,m.ry*0.56,"rgba(10,36,22,.15)",50);
  lawnEllipse(m.x,m.y,m.rx*0.3,m.ry*0.3,"rgba(96,84,52,.3)",60);lawnEllipse(m.x,m.y,m.rx*0.15,m.ry*0.15,TEX.trail||"#8d939e",44); /* 정상은 흙이 드러난다 */
  drawTrails(TRAILS.filter(T=>Math.abs(T.p[T.p.length-1][0]-m.x)<2&&Math.abs(T.p[T.p.length-1][1]-m.y)<2));
'''+t[b:]
R('px(ctx,gx+3,gy+3,254,184,col);','lawnRect(gx+3,gy+3,254,184,col,3,9,34); /* 밭 가장자리도 삐뚤빼뚤하게 */')
R('''  texFill(pk.x0,pk.y0,pk.x1-pk.x0,pk.y1-pk.y0,"grass");
  px(ctx,(pk.x0+pk.x1)/2-26,pk.y0,52,pk.y1-pk.y0,"#c6bda4");
  px(ctx,pk.x0,(pk.y0+pk.y1)/2-26,pk.x1-pk.x0,52,"#c6bda4");
''','  lawnRect(pk.x0,pk.y0,pk.x1-pk.x0,pk.y1-pk.y0,TEX.grass);\n  drawTrails(TRAILS.filter(T=>T.p[0][0]>=pk.x0-1&&T.p[0][0]<=pk.x1&&T.p[0][1]>=pk.y0-1&&T.p[0][1]<=pk.y1));\n')
R('texFill(CORE_W,5660,W-CORE_W,120,"grass");','lawnStrip(CORE_W,W,5660,5780,TEX.grass,1,0);')
R(' texFill(0,6200,W,95,"grass");',' lawnStrip(0,W,6200,6295,TEX.grass,0,1);')
R(' texFill(0,5560,7600,220,"grass");',' lawnStrip(0,7600,5560,5780,TEX.grass,1,0);')
import re
# plaza lawns: no checker stripes, no straight frame
R(' texFill(960,540,680,980,"grass");',' texFill(960,540,680,980,"pave");lawnRect(960,540,680,980,TEX.grass,10,16,60);')
R(' for(let i=0;i<8;i++)if(i%2)px(ctx,960,540+i*122.5,680,122.5,"rgba(255,255,230,.07)"); /* 잔디 줄무늬 */\n for(let i=0;i<8;i++)if(!(i%2))px(ctx,960,540+i*122.5,680,122.5,"rgba(30,54,24,.07)");\n','')
R(' for(let gx=976;gx<1630;gx+=46)for',' if(!TEX.lawn)for(let gx=976;gx<1630;gx+=46)for')
R(' px(ctx,960,540,680,16,"#cfc7b2");px(ctx,960,1504,680,16,"#cfc7b2");\n px(ctx,960,540,16,980,"#cfc7b2");px(ctx,1624,540,16,980,"#cfc7b2");\n','')
R(' texFill(960,2420,680,620,"grass");',' texFill(960,2420,680,620,"pave");lawnRect(960,2420,680,620,TEX.grass,10,18,80);')
a=t.index(' for(let i=0;i<6;i++)if(i%2)px(ctx,960,2420+i*104');b=t.index(' pxEllipse(ctx,1300,2730,190,96');t=t[:a]+t[b:]
R('pxEllipse(ctx,1300,2730,190,96,"#c6bda4",5);pxEllipse(ctx,1300,2730,150,72,"#7cab5b",5);','lawnEllipse(1300,2730,196,100,TEX.trail||"#c6bda4",14);lawnEllipse(1300,2730,146,70,TEX.grass,12);')
R(' texFill(3620,1240,480,428,"grassDark");',' lawnRect(3620,1240,480,428,TEX.grassDark,6,14,40);')
R(' texFill(120,3060,700,1300,"grassDark");',' lawnRect(120,3060,700,1300,TEX.grassDark);')
R(' texFill(2400,30,5200,270,"grassDark");',' lawnStrip(2400,7600,30,300,TEX.grassDark,1,1);')
R(' texFill(5560,30,280,1690,"grassDark");',' lawnRect(5560,30,280,1690,TEX.grassDark,6,14,30);')
R(' texFill(5620,60,160,1630,"grass");',' lawnRect(5620,60,160,1630,TEX.grass,6,14,40);')
R(' texFill(2300,4782,2100,938,"grassDark");',' lawnRect(2300,4782,2100,938,TEX.grassDark,14,26,120);')
a=t.index(' for(let i=0;i<6;i++)if(i%2)px(ctx,2300,4782');b=t.index(' /* 남산서울타워 (위에서');t=t[:a]+' drawTrails(TRAILS.filter(T=>T.p[0][1]===5640&&T.p[0][0]<4400));\n'+t[b:]
R(' drawDistricts(vx,vy,vw,vh);\n drawExpansion(vx,vy,vw,vh);\n',' drawDistricts(vx,vy,vw,vh);\n drawExpansion(vx,vy,vw,vh);\n drawLawnBits();\n')
# park furniture off the trail; ponds are solid and nothing stands in them
R('{type:"bench",x:cx-90,y:cy-15,w:76,h:30}','{type:"bench",x:cx-164,y:cy-78,w:76,h:30}');R('{type:"bench",x:cx+20,y:cy-15,w:76,h:30}','{type:"bench",x:cx+88,y:cy-78,w:76,h:30}');R('{type:"trash",x:cx+110,y:cy-16,w:24,h:32}','{type:"trash",x:cx+184,y:cy-80,w:24,h:32}')
R('/* 자판기와 쓰레기통 나누기:','''/* 연못: 물에는 못 들어가고, 연못과 흙길 위에 놓여 있던 것은 치운다 */
for(const p of PONDS)FAC_SOLIDS.push({x:p.x-150,y:p.y-112,w:300,h:170},{x:p.x-20,y:p.y+58,w:150,h:46});
for(let i=DECOR.length;i--;){const d=DECOR[i];if(nearPond(d.x,d.y,20)||d.type==="shrub"&&nearTrail(d.x,d.y,14))DECOR.splice(i,1);}
/* 자판기와 쓰레기통 나누기:''')
R('&&!isWaterAt(x+w/2,y+h);\n let n=0','&&!isWaterAt(x+w/2,y+h)&&!nearPond(x+w/2,y+h/2,30)&&!nearTrail(x+w/2,y+h/2,24);\n let n=0')
R('&&!KN.some(k=>Math.abs(k.x+14-x)<96&&Math.abs(k.y-y)<80);\n const wild','&&!KN.some(k=>Math.abs(k.x+14-x)<96&&Math.abs(k.y-y)<80)&&!nearPond(x,y,34)&&!nearTrail(x,y,26);\n const wild')
R('공원과 산, 들판에는 <b>새 잔디</b>를 깔았다."]','공원과 산, 들판에는 <b>새 잔디</b>를 깔고 구불구불한 흙길과 꽃밭, 돌, 연못을 놓았다."]')
R('공원과 산, 들판에 새 잔디를 깔았다. 나무','공원과 산, 들판에 새 잔디를 깔았다. 각진 경계를 없애고 흙길, 꽃밭, 돌, 연못을 놓았다. 나무')
open(F,'w').write(t)
t=open(F).read()
R('const lawnJ=(d,s)=>lawnN(d/70,s)*1.1+lawnN(d/21,s+5)*.75+lawnN(d/6,s+9)*.55;','const lawnJ=(d,s,a)=>lawnN(d/70,s)*1.1+(lawnN(d/21,s+5)*.75+lawnN(d/6,s+9)*.55)*Math.min(1,16/(a||16));')
R('const e=lawnJ(d+q,seed)*amp','const e=lawnJ(d+q,seed,amp)*amp')
R('m.ry*.92-t*m.ry*.92],44,34)','m.ry*1.02-t*m.ry*1.02],44,34)')
if 'd.type==="rock"){' in t:
    R('d.type==="rock"){','d.type==="rock"&&BIT_IM.naturalWidth){const k=BIT_RK[Math.floor(hash2(x,y)*4)%4],a=BIT_AT[k];pxEllipse(ctx,x+2,y+5,a[2]*.3,5,"rgba(18,26,16,.28)");ctx.imageSmoothingEnabled=true;drawBit(k,x,y-a[3]*.24,.72);\n }else if(d.type==="rock"){')
R('d.type==="flag"||d.type==="shrub"?drawDecor(d)','d.type==="flag"||d.type==="shrub"||d.type==="rock"?drawDecor(d)')
open(F,'w').write(t)
t=open(F).read()
R("if(nearPond(d.x,d.y,20)||d.type===\"shrub\"&&nearTrail(d.x,d.y,14))DECOR.splice(i,1);}","if(nearPond(d.x,d.y,20)||d.type===\"shrub\"&&nearTrail(d.x,d.y,14))DECOR.splice(i,1);}\nfor(let i=PROPS.length;i--;){const p=PROPS[i];if(p.type===\"crate\"&&nearPond(p.x+18,p.y+18,24))PROPS.splice(i,1);}\nfor(let i=LAMPS.length;i--;)if(nearPond(LAMPS[i].x,LAMPS[i].y,-6))LAMPS.splice(i,1);")
R(' BUILDINGS.forEach((b,i)=>{if(b.art||b.zoo||b.police||b.w<180||',''' const door=(x,y,w,h)=>BUILDINGS.some(b=>x<b.x+b.w/2+40&&x+w>b.x+b.w/2-40&&y+h>b.y+b.h-8&&y<b.y+b.h+46);
 for(let i=PROPS.length;i--;){const p=PROPS[i];if(p.type==="vending"&&door(p.x,p.y,p.w,p.h)){const q=[90,-90,130,-130].map(d=>p.x+d).find(x=>!door(x,p.y,p.w,p.h)&&!rectOnRoad(x,p.y,p.w,p.h)&&!rectInBuilding(x,p.y+30,p.w,14)&&!hit(PROPS.filter(o=>o!==p),x,p.y,p.w,p.h,6)&&!hit(FACILITIES,x,p.y,p.w,p.h,6));if(q===undefined)PROPS.splice(i,1);else p.x=q;}} /* 문 앞은 비운다 */
 BUILDINGS.forEach((b,i)=>{if(b.art||b.zoo||b.police||b.w<180||''')
R('||inParkingBay(x+28,y+40,40))return;','||inParkingBay(x+28,y+40,40)||door(x,y,56,44))return;')
open(F,'w').write(t)
