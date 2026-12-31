p='st/demon/index.html';t=open(p).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
i=t.index(' if(Math.hypot(c.x-before.x,c.y-before.y)>2&&Math.abs(c.speed)>120){');j=t.index(' /* 다른 차와 충돌 */',i)
t=t[:i]+''' {const nx0=c.x-before.x,ny0=c.y-before.y,nd=Math.hypot(nx0,ny0);
  if(nd>.05){const nx=nx0/nd,ny=ny0/nd,vn=c.vx*nx+c.vy*ny; /* 벽에 비스듬히 닿으면 벽을 따라 미끄러지고, 정면으로 박은 만큼만 튕긴다 */
   if(vn<0){const hit=-vn,ks=hit>c.speed*.85?.75:.97,bk=hit>120?1.18:1;c.vx=(c.vx-vn*nx*bk)*ks;c.vy=(c.vy-vn*ny*bk)*ks;c.speed=Math.hypot(c.vx,c.vy);c._slid=1;
    if(hit>120&&timeNow-(c._wallT||-9)>.35){c._wallT=timeNow;shake=Math.max(shake,6);burst(c.x,c.y,"#ffd60a",16,220);sHit();damageCar(c,crashLoss(c,hit,1),{byPlayer:false,col:"#ffd60a"});}}}} /* 충돌 피해는 차마다 정해진 튼튼함(crashLife)을 따른다 */
'''+t[j:]
open(p,'w').write(t)
