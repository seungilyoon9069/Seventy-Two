function ruCracks(b){ /* 벽 안에서만 갈라지는 금 */
 const L=[],sd=b._s,A=b.ruin;let n=0;const R=()=>hash2(sd+n*.73,++n*1.31),on=(x,y)=>{const e=A.at(y/b.H);return x>e[0]*b.w+2&&x<e[1]*b.w-2&&y<b.h-3;};
 for(let i=0;i<8;i++){const ty=A.top+(.06+((i*.61+R()*.2)%1)*.7)*(b.h/b.H-A.top),e=A.at(ty),cx=(e[0]+(e[1]-e[0])*(((i*.382+R()*.16+.12)%1)*.86+.07))*b.w,cy=ty*b.H,P=[],a0=R()*6.28,arms=3+(R()*3|0);
  for(let k=0;k<arms;k++){let a=a0+k*6.28/arms+(R()-.5)*.8,x=cx,y=cy;const S=[[x,y]],m=3+(R()*4|0);
   for(let j=0;j<m;j++){a+=(R()-.5)*1.15;const l=5+R()*9,X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;if(!on(X,Y))break;x=X;y=Y;S.push([x,y]);if(j&&R()<.4){const q=a+(R()<.5?-1:1)*(.6+R()*.5),z=4+R()*7,p=x+Math.cos(q)*z,r=y+Math.sin(q)*z;if(on(p,r))P.push([[x,y],[p,r]]);}}
   if(S.length>1)P.push(S);}
  L.push(P);}
 return L;}
