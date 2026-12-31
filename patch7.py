F='st/demon/index.html';t=open(F).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a);t=t.replace(a,b)
R('function drawCheongdamTower(h,owned){\n','''/* 골든캐슬 정면 그림. 높아서 뒤쪽 큰길을 가리므로 내가 뒤로 지나가면 비친다 */
const GOLD_W=430,GOLD_H=GOLD_W*1321/880;
function drawGoldenPic(h,owned,im){
 const cx=h.x,by=h.y+58,x=cx-GOLD_W/2,y=by-GOLD_H,back=player.y<h.y-40&&player.y>y-20&&Math.abs(player.x-cx)<(player.y>h.y-190?150:120);
 pxShadow(ctx,cx,by-6,GOLD_W*.46);
 ctx.globalAlpha=back?.38:1;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(im,x,y,GOLD_W,GOLD_H);ctx.imageSmoothingEnabled=false;ctx.globalAlpha=1;
 const label="🏰 골든캐슬 · "+(owned?"내 집":"매물 "+wonKo(homePrice(h)));ctx.font="bold 14px Galmuri11,sans-serif";ctx.textAlign="center";
 const tw=ctx.measureText(label).width,ly=by-152;px(ctx,cx-tw/2-9,ly,tw+18,27,"rgba(10,14,30,.85)");px(ctx,cx-tw/2-9,ly,tw+18,3.4,owned?"#4ade80":"#e8c84a");ctx.fillStyle="#fff";ctx.fillText(label,cx,ly+19);}
function drawCheongdamTower(h,owned){
 {const im=bldArt({art:"assets/bld-golden-v1.webp"});if(im){drawGoldenPic(h,owned,im);return;}}
''')
R('h.id==="home8"?560:220','h.id==="home8"?700:220')
R('for(const k in HOME_PIC)bldArt','bldArt({art:"assets/bld-golden-v1.webp"});for(const k in HOME_PIC)bldArt')
R('잠실 아파트도 진짜 건물이 됐다.','잠실 아파트도 진짜 건물이 됐고, <b>골든캐슬</b>은 금빛 유리 탑으로 새로 섰다.')
R('잠실 아파트가 진짜 건물 모습이 됐다"','잠실 아파트가 진짜 건물 모습이 됐다. 골든캐슬도 새 모습이다"')
R('20261230-214','20261230-215');open(F,'w').write(t);open('st/demon/version.json','w').write('{"build": "20261230-215"}\n')
t=open(F).read()
R('const HB=PROPERTIES.map(homeBox).filter(Boolean);','const HB=PROPERTIES.map(homeBox).filter(Boolean);HB.push({x:11165,y:8190,w:430,h:150}); /* 끝은 골든캐슬 정원 */')
open(F,'w').write(t)
