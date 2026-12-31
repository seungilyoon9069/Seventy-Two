const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{startNewGame();const o=[],X=[1264,2464,3664,4864,6064,8736,9936,11136,12336,13536,14736,15936,17136,18336,19536,20736,21936],Y=[0,1032,2232,3432,7032,8232,9432,10632,11832,13032,14232,15432,16632];
const S=staticSolids();for(const y of Y)for(const x of X){const w=928,h=936,yy=y;const hit=(q)=>{const qx=q.x,qy=q.y,qw=q.w||0,qh=q.h||0;return qx<x+w&&qx+qw>x&&qy<yy+h&&qy+qh>yy;};
if(x<7600&&y<6200)continue;if(BUILDINGS.some(hit)||ROADS.some(hit))continue;const z={};for(let i=0;i<9;i++)for(let j=0;j<9;j++){const k=expZoneAt(x+20+i*110,yy+20+j*110);z[k]=(z[k]||0)+1;}
o.push([x,y,expDistrictName(x+460,yy+460),JSON.stringify(z),'solid',S.filter(hit).length,'tree',TREES.filter(hit).length,'lamp',LAMPS.filter(hit).length,'decor',DECOR.filter(hit).length,'fac',FACILITIES.filter(hit).length,'prop',PROPERTIES.filter(hit).length,'bay',PARKING_BAYS.filter(b=>hit({x:b[0],y:b[1],w:b[2],h:b[3]})).length,EXP_PARKS.some(q=>hit(q))?'park':''].join(' '));}
return o;});
console.log(r.join('\n'));await b.close();})()
