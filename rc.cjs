require('./lib.cjs')({width:1500,height:1000},async p=>{console.log(await p.evaluate(()=>{const o=[];const A=ROADS.filter(r=>r.x<7600&&r.y<5780);o.push(JSON.stringify(A));o.push("물 "+[[5300,2380],[5600,2380],[6300,2380],[7000,2380],[7300,2380]].map(a=>isWaterAt(...a)));
/* 그린 바닥 색과 길 자료를 대조 */
const c=document.createElement('canvas');const S=W/100;const seen=[];const sv=[cam.x,cam.y];
return o.join("\n")}))
/* 화면 밖에서 바닥만 그려 색 검사 */
const r=await p.evaluate(async()=>{const bad={};let n=0,m=0;for(const r of ROADS){const L=r.w>r.h;const len=L?r.w:r.h;for(let t=150;t<len;t+=700){const x=L?r.x+t:r.x+r.w*.38,y=L?r.y+r.h*.38:r.y+t;if(x<200||y<200||x>W-200||y>H-200)continue;n++;if(n%1===0)(bad._||(bad._=[])).push([Math.round(x),Math.round(y)]);}}return bad._});
console.log(r.length);
await p.evaluate(()=>{window.LIM=112});const res=await p.evaluate(async([P,PART])=>{const out=[];const T=performance.now();let k=0;for(const[x,y]of P.filter((a,i)=>i%4==+PART)){if(0)continue;if(performance.now()-T>42000){out.push('시간');break}k++;cam.x=x;cam.y=y;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.translate(VW/2-x,VH/2-y);try{drawGround?drawGround():0}catch(e){out.push(e.message);ctx.restore();break}const d=ctx.getImageData(VW/2-20,VH/2-20,40,40).data;ctx.restore();let R=0,G=0,B=0;for(let i=0;i<d.length;i+=4){R+=d[i];G+=d[i+1];B+=d[i+2]}const q=d.length/4;if((R+G+B)/q/3>window.LIM)out.push([x,y,R/q|0,G/q|0,B/q|0].join());}return[k,out]},[r,process.argv[2]]);console.log(JSON.stringify(res))})
