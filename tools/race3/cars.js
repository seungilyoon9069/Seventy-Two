import * as T from "three";
/* 옆모습과 폭을 이어 붙여 차 몸통을 만든다. 앞은 +x */
function loft(st,n,exp){const P=[],I=[],R=n;for(const[x,w,y0,y1]of st)for(let i=0;i<R;i++){const a=i/R*Math.PI*2,c=Math.cos(a),s=Math.sin(a),e=2/exp;P.push(x,(y0+y1)/2+(y1-y0)/2*Math.sign(s)*Math.abs(s)**e,w*Math.sign(c)*Math.abs(c)**e);}
 for(let k=0;k+1<st.length;k++)for(let i=0;i<R;i++){const a=k*R+i,b=k*R+(i+1)%R;I.push(a,a+R,b,b,a+R,b+R);}
 for(const[k,f]of[[0,0],[st.length-1,1]]){const c=P.length/3;const[x,,y0,y1]=st[k];P.push(x,(y0+y1)/2,0);for(let i=0;i<R;i++){const a=k*R+i,b=k*R+(i+1)%R;f?I.push(c,b,a):I.push(c,a,b);}}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;}
const smooth=(k,m)=>{const o=[];for(let i=0;i<k.length-1;i++){const p=k[Math.max(0,i-1)],a=k[i],b=k[i+1],q=k[Math.min(k.length-1,i+2)];for(let j=0;j<m;j++){const t=j/m;o.push(a.map((_,d)=>.5*(2*a[d]+(b[d]-p[d])*t+(2*p[d]-5*a[d]+4*b[d]-q[d])*t*t+(3*a[d]-p[d]-3*b[d]+q[d])*t*t*t)));}}o.push(k[k.length-1]);return o;};
/* 종류별 몸집: 길이, 반폭, 몸통 마디[x,반폭비,아래,위], 유리 마디, 바퀴 자리 */
const KIND={
 p:{L:4.5,w:.98,b:[[-1,.80,.42,.80],[-.93,.95,.26,.95],[-.62,1,.18,.98],[-.2,.94,.16,.80],[.2,.94,.16,.77],[.58,1,.17,.80],[.86,.94,.17,.62],[1,.72,.22,.44]],g:[[-.72,.50,.78,.92],[-.42,.68,.76,1.13],[-.1,.70,.72,1.20],[.14,.68,.70,1.10],[.45,.60,.68,.80]],wr:.345,fx:.60,rx:-.60,wing:1},
 x:{L:4.65,w:1.03,b:[[-1,.78,.40,.76],[-.92,.97,.22,.92],[-.6,1.02,.15,.96],[-.2,.90,.13,.74],[.22,.92,.13,.72],[.6,1.02,.14,.77],[.87,.95,.13,.54],[1,.66,.17,.34]],g:[[-.82,.30,.80,.90],[-.45,.58,.74,1.06],[-.05,.66,.68,1.13],[.2,.64,.66,1.02],[.52,.52,.64,.74]],wr:.355,fx:.62,rx:-.60,wing:2},
 s:{L:4.8,w:.95,b:[[-1,.82,.38,.92],[-.95,.94,.26,1.0],[-.6,.98,.21,1.02],[-.1,.98,.20,.97],[.35,.98,.20,.94],[.7,.97,.21,.88],[.94,.90,.23,.74],[1,.76,.30,.62]],g:[[-.78,.66,.96,1.02],[-.5,.76,.94,1.38],[-.1,.78,.92,1.45],[.15,.77,.92,1.38],[.45,.70,.90,.96]],wr:.34,fx:.60,rx:-.58,wing:0},
 g:{L:5.3,w:1.0,b:[[-1,.80,.40,.98],[-.95,.94,.28,1.08],[-.6,.99,.23,1.12],[-.1,.99,.22,1.10],[.35,.98,.22,1.08],[.75,.97,.23,1.04],[.96,.92,.25,.94],[1,.82,.32,.84]],g:[[-.74,.68,1.04,1.10],[-.5,.77,1.02,1.50],[-.1,.79,1.02,1.58],[.12,.78,1.02,1.50],[.36,.72,1.0,1.08]],wr:.38,fx:.64,rx:-.60,wing:0},
 v:{L:4.8,w:1.0,b:[[-1,.84,.48,1.1],[-.96,.95,.36,1.18],[-.6,1,.32,1.16],[-.1,1,.31,1.12],[.35,1,.31,1.10],[.75,.98,.32,1.04],[.95,.92,.34,.92],[1,.80,.42,.80]],g:[[-.92,.72,1.12,1.42],[-.7,.80,1.1,1.68],[-.1,.82,1.08,1.74],[.14,.81,1.08,1.64],[.42,.76,1.06,1.12]],wr:.40,fx:.62,rx:-.60,wing:0},
 c:{L:3.7,w:.84,b:[[-1,.84,.42,1.0],[-.94,.96,.28,1.06],[-.5,1,.23,1.04],[0,1,.22,1.0],[.45,1,.22,.97],[.8,.97,.24,.88],[.96,.88,.27,.74],[1,.74,.34,.62]],g:[[-.93,.72,1.0,1.28],[-.7,.80,.98,1.50],[-.1,.82,.96,1.55],[.2,.80,.95,1.42],[.56,.74,.93,1.0]],wr:.31,fx:.64,rx:-.62,wing:0},
 t:{L:5.3,w:1.0,b:[[-1,.92,.48,1.12],[-.97,.98,.42,1.18],[-.4,1,.40,1.2],[.1,1,.38,1.18],[.4,1,.38,1.12],[.8,.98,.40,1.02],[.96,.94,.42,.92],[1,.86,.48,.82]],g:[[-.3,.76,1.14,1.6],[-.1,.80,1.12,1.80],[.1,.80,1.1,1.80],[.3,.78,1.1,1.5],[.52,.72,1.08,1.14]],wr:.42,fx:.62,rx:-.62,wing:0}};
const RB={};function rbox(w,h,d){const k=[w,h,d].map(v=>v.toFixed(3)).join();return RB[k]||(RB[k]=new T.BoxGeometry(w,h,d));}
const M={};const mat=(k,o)=>M[k]||(M[k]=new T.MeshStandardMaterial(o));
let WG;
function wheel(r){if(!WG)WG=wheelGeo();const g=new T.Group(),t=new T.Mesh(WG[0],mat("tire",{color:0x101013,roughness:.85}));const rim=new T.Mesh(WG[1],mat("rim",{color:0xc9ccd4,metalness:.95,roughness:.22}));const hub=new T.Mesh(WG[2],mat("disc",{color:0x3a3c42,metalness:.8,roughness:.4}));g.add(t,rim,hub);g.scale.set(r/.35,r/.35,r/.35);t.castShadow=true;return g;}
function wheelGeo(){const tire=new T.TorusGeometry(.265,.09,10,26);tire.scale(1,1,1.45);
 const sp=[];const P=[],I=[];for(let k=0;k<5;k++)for(const s of[-1,1]){const a=k/5*Math.PI*2+s*.13,b=k/5*Math.PI*2+s*.30,n=P.length/3;const w=.028;for(const[z,q]of[[.125,1],[.07,1.1]])for(const[r,an,d]of[[.04,a,-1],[.04,a,1],[.225,b,1],[.225,b,-1]]){const c=Math.cos(an),e=Math.sin(an);P.push(c*r-e*w*d*q,e*r+c*w*d*q,z);}for(const f of[[0,1,2],[0,2,3],[4,6,5],[4,7,6],[0,4,1],[1,4,5],[2,6,3],[3,6,7],[1,5,2],[2,5,6],[0,3,4],[3,7,4]])I.push(...f.map(v=>v+n));}
 const L=new T.TorusGeometry(.222,.018,6,26);const lp=L.attributes.position,li=L.index;const n=P.length/3;for(let i=0;i<lp.count;i++)P.push(lp.getX(i),lp.getY(i),lp.getZ(i)+.11);for(let i=0;i<li.count;i++)I.push(li.getX(i)+n);
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
 const h=new T.CylinderGeometry(.215,.215,.08,20);h.rotateX(Math.PI/2);return[tire,g,h];}
export function makeCar(o){ /* o: kind,color,name,gt */
 const K=KIND[o.kind]||KIND.p,g=new T.Group(),body=new T.Group(),hl=K.L/2,W=K.w;g.add(body);
 const paint=new T.MeshPhysicalMaterial({color:o.color||"#c22",metalness:.35,roughness:.28,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15});
 const glass=mat("glass",{color:0x0a0d14,metalness:.7,roughness:.08,envMapIntensity:1.6}),blk=mat("blk",{color:0x0b0b0e,roughness:.55,metalness:.3}),add=(ge,m,x,y,z,p)=>{const q=new T.Mesh(ge,m);q.position.set(x||0,y||0,z||0);(p||body).add(q);return q;};
 const bs=smooth(K.b.map(([x,w,a,b])=>[x*hl,w*W,a,b]),5);const m=add(loft(bs,36,5.4),paint);m.castShadow=true;
 const gs=smooth(K.g.map(([x,w,a,b])=>[x*hl,w*W,a-.12,b]),5);const gl=add(loft(gs,24,3.2),glass);gl.castShadow=true;
 /* 지붕은 차 색 */const top=Math.max(...K.g.map(q=>q[3])),rf=gs.filter(q=>q[3]>top-.13).map(([x,w,,b])=>[x,w*.80,b-.035,b+.012]);if(rf.length>2&&o.kind!=="x")add(loft(rf,20,3.2),paint);
 const at=x=>{let i=0;while(i<bs.length-2&&bs[i+1][0]<x)i++;const a=bs[i],b=bs[i+1],t=Math.min(1,Math.max(0,(x-a[0])/(b[0]-a[0])));return a.map((v,k)=>v+(b[k]-v)*t);};
 const bx=(x,y,z,w,h,d,mt,p)=>add(rbox(w,h,d),mt,x,y,z,p);
 /* 앞: 흡입구, 스플리터, 전조등 */const f=at(hl*.965),fy=(f[2]+f[3])/2;
 bx(hl*.95,f[2]-.015,0,.24,.03,f[1]*1.9,blk);
 const HL=mat("hl",{color:0xffffff,emissive:0xeaf2ff,emissiveIntensity:3.2}),TL=new T.MeshStandardMaterial({color:0x500508,emissive:0xff0510,emissiveIntensity:.95});
 const fp=at(hl),fH=fp[3]-fp[2],fc=(fp[2]+fp[3])/2,rs=(w,h,q)=>{const S=new T.Shape();S.moveTo(-w+q,-h);S.lineTo(w-q,-h);S.quadraticCurveTo(w,-h,w,-h+q);S.lineTo(w,h-q);S.quadraticCurveTo(w,h,w-q,h);S.lineTo(-w+q,h);S.quadraticCurveTo(-w,h,-w,h-q);S.lineTo(-w,-h+q);S.quadraticCurveTo(-w,-h,-w+q,-h);const e=new T.ExtrudeGeometry(S,{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:5});e.rotateY(Math.PI/2);return e;},chr=mat("chr",{color:0xd6d9e2,metalness:1,roughness:.18});
 if(o.kind==="p"||o.kind==="x"){add(rs(fp[1]*.40,fH*.24,.03),blk,hl-.02,fp[2]+fH*.34,0);for(const s of[-1,1])add(rs(fp[1]*.20,fH*.30,.04),blk,hl-.035,fp[2]+fH*.40,s*fp[1]*.74);}
 else{const gw=o.kind==="g"?.34:.50,gh=o.kind==="g"?.40:.24,gy=fp[2]+fH*(o.kind==="g"?.52:.62);add(rs(fp[1]*gw+.02,fH*gh+.02,.05),chr,hl-.045,gy,0);add(rs(fp[1]*gw,fH*gh,.04),blk,hl-.03,gy,0);const n=o.kind==="g"?9:0;for(let k=0;k<n;k++)bx(hl+.035,gy,(k-(n-1)/2)*fp[1]*gw*.21,.012,fH*gh*1.85,.018,chr);if(!n)for(let k=-1;k<2;k++)bx(hl+.035,gy+k*fH*.13,0,.012,.016,fp[1]*gw*1.9,chr);add(rs(fp[1]*.62,fH*.10,.02),blk,hl-.03,fp[2]+fH*.13,0);}
 {const x=o.kind==="p"||o.kind==="x"?hl*.90:hl*.972,h=at(x),low=o.kind==="p"||o.kind==="x";for(const s of[-1,1]){const y=h[2]+(h[3]-h[2])*(low?.80:.70),z=s*h[1]*.80;const b=bx(x,y,z,.16,low?.09:.17,.40,blk);b.rotation.y=s*(low?.50:.24);for(const e of low?[0]:[-.045,.045]){const l=bx(x+(low?.02:.012),y+e,z,.15,low?.035:.04,.36,HL);l.rotation.y=b.rotation.y;}}}
 /* 뒤: 후미등, 디퓨저, 배기, 번호판 */const r=at(-hl*.985),r2=at(-hl*.95);
 /* 뒤 판: 살짝 들어간 검은 띠 안에 등이 든다 */const ty=r[2]+(r[3]-r[2])*.66,tw=r[1]*.94,rx=-hl*1.004;
 {const sh=new T.Shape(),w=tw*.98,h=.105,q=.07;sh.moveTo(-w+q,-h);sh.lineTo(w-q,-h);sh.quadraticCurveTo(w,-h,w,-h+q);sh.lineTo(w,h-q);sh.quadraticCurveTo(w,h,w-q,h);sh.lineTo(-w+q,h);sh.quadraticCurveTo(-w,h,-w,h-q);sh.lineTo(-w,-h+q);sh.quadraticCurveTo(-w,-h,-w+q,-h);const g0=new T.ExtrudeGeometry(sh,{depth:.09,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:5});g0.rotateY(-Math.PI/2);add(g0,blk,rx+.075,ty,0);
  const st=o.kind==="x"?1:o.kind==="v"||o.kind==="c"||o.kind==="t"?2:o.kind==="p"?0:3;for(const s of[-1,1]){if(st===0)for(const k of[.80,.52]){const c=new T.TorusGeometry(.066,.021,8,22);c.rotateY(Math.PI/2);add(c,TL,rx-.028,ty,s*tw*k);const d=new T.CircleGeometry(.03,14);d.rotateY(-Math.PI/2);add(d,TL,rx-.03,ty,s*tw*k);}
   else if(st===1){bx(rx-.02,ty+.035,s*tw*.60,.03,.026,tw*.66,TL);bx(rx-.02,ty-.035,s*tw*.74,.03,.026,tw*.38,TL);}
   else if(st===2){bx(rx-.02,ty,s*tw*.80,.03,.15,tw*.28,TL);bx(rx-.02,ty,s*tw*.62,.032,.05,tw*.10,HL);}
   else{for(let k=0;k<4;k++)bx(rx-.02,ty,s*tw*(.90-k*.10),.03,.13,tw*.07,TL);bx(rx-.02,ty+.055,s*tw*.45,.03,.016,tw*.5,TL);}}}
 bx(-hl*.96,r2[2]+.05,0,.24,.20,r2[1]*1.6,blk);for(let i=-2;i<3;i++)bx(-hl*.99,r2[2]-.02,i*.24*W,.26,.14,.025,blk);
 const ex=[];for(const s of[-1,1]){const c=add(new T.CylinderGeometry(.058,.058,.16,12),mat("exh",{color:0xb8bcc6,metalness:1,roughness:.25}),-hl*1.0,r2[2]+.10,s*.42*W);c.rotation.z=Math.PI/2;ex.push(new T.Vector3(-hl*1.04,r2[2]+.10,s*.42*W));}
 const pl=add(new T.PlaneGeometry(.52,.13),new T.MeshStandardMaterial({map:plateTex(o.plate||"캐슬 7272"),roughness:.6,emissive:0x222222}),-hl*1.012,ty-.235,0);pl.rotation.y=-Math.PI/2;
 for(const s of[-1,1]){bx(0,.17+(K.b[3][2]-.16),s*W*.96,K.L*.46,.06,.10,blk);const g0=K.g[3],mi=bx(g0[0]*hl+.18,g0[2]+.10,s*(W*.86),.13,.09,.20,paint);mi.castShadow=false;}
 if(K.wing||o.gt){const y=(K.wing===2?1.12:1.10),z=W*.93;const w=bx(-hl*.90,y,0,.34,.035,z*2,K.wing===2||o.gt?blk:paint);w.rotation.z=.12;for(const s of[-1,1]){bx(-hl*.86,y-.13,s*.52,.12,.26,.035,blk);bx(-hl*.90,y,s*z,.38,.13,.025,blk);}}
 if(o.gt){for(const s of[-1,1]){const q=new T.Mesh(stripeGeo(bs,s*.20,.12),mat("stripe",{color:0xf4f4f4,roughness:.3,metalness:.2}));body.add(q);}}
 /* 바퀴 */const wh=[];const wz=W*.99-.10,ar=new T.CylinderGeometry(K.wr*1.16,K.wr*1.16,.16,24);ar.rotateX(Math.PI/2);
 for(const[x,fr]of[[K.fx*hl,1],[K.rx*hl,0]])for(const s of[-1,1]){const a=add(ar,blk,x,K.wr*1.05,s*(at(x)[1]-.215));const st=new T.Group();st.position.set(x,K.wr,s*(at(x)[1]-.165));const w=wheel(K.wr);if(s<0)w.rotation.y=Math.PI;st.add(w);g.add(st);wh.push({st,w,fr,s});}
 g.userData={body,wh,TL,ex,len:K.L,wid:W*2,paint,wr:K.wr,hl};return g;}
function stripeGeo(bs,z,w){const P=[],I=[];bs.forEach(([x,,,y],i)=>{const e=1-Math.abs(x)*0;P.push(x,y+.006,z-w/2,x,y+.006,z+w/2);if(i){const n=i*2;I.push(n-2,n-1,n,n-1,n+1,n);}});const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;}
const PT={};function plateTex(t){if(PT[t])return PT[t];const c=document.createElement("canvas");c.width=256;c.height=64;const x=c.getContext("2d");x.fillStyle="#f2f2ee";x.fillRect(0,0,256,64);x.fillStyle="#1d4fa3";x.fillRect(0,0,24,64);x.fillStyle="#111";x.font="bold 38px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(t,140,34);const q=new T.CanvasTexture(c);q.colorSpace=T.SRGBColorSpace;return PT[t]=q;}
