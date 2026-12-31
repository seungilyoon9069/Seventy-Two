const fs=require('fs');const s=fs.readFileSync('st/demon/index.html','utf8');const i=s.indexOf('function ev7(h)'),j=s.indexOf('/* 자리에서 일어나거나',i);let c=s.slice(i,j);
c=c.replace('let cur=-1,open=false','G.S=S;G.bd=()=>bd;G.sb=sb;let cur=-1,open=false').replace('const start=S[0].m,','const start=S[0].m;G.hand(S);const ').replace('const pr=csAsk(t,opt,','G.st={call,pot,need,min,mx,mr,raises,q:live().filter(q=>q!==p).map(q=>q.s)};const pr=csAsk(t,opt,').replace('const put0=Math.max(0,-rest)','G.end(rest,rk,S);const put0=Math.max(0,-rest)');
const G={},mode=process.argv[2],ms=+process.argv[3]||45000,T0=Date.now();
const el=()=>({className:'',innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]}),E0=el();const $=()=>E0,csEl=()=>null,csPut=()=>{},csSay=()=>{},csWait=()=>Promise.resolve(),csUp=()=>Date.now()-T0<ms,csOpen=()=>1,csHand=()=>'',csPile=()=>'',csW=String,wonKo=String,csM=()=>{},csSnd=new Proxy({},{get:()=>()=>{}}),saveGame=()=>{},updateHUD=()=>{},toast=()=>{},closePanel=()=>{},cr=n=>Math.floor(Math.random()*n),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),V={ch:1e15,pk:0,bet:0,win:0,best:0,n:0},csV=()=>V,cs={T:0},csShuf=a=>{for(let i=a.length-1;i>0;i--){const j=cr(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},csTake=(t,n)=>{V.ch-=n},csDeck=()=>csShuf([...Array(52).keys()]);
let N=0,sum=0,sq=0,rk=0,win=0,bad=0,tot=0;G.hand=S=>{tot=S.reduce((a,p)=>a+p.m,0)};G.end=(r,k,S)=>{const b=r/(G.sb*2);N++;sum+=b;sq+=b*b;rk+=k/(G.sb*2);if(r>0)win++;const n=S.reduce((a,p)=>a+p.m,0);if(Math.abs(tot-n-k)>9||S.some(p=>p.m<0||!isFinite(p.m)))bad++};
let csAsk=async(t,L)=>{if(L[0][0]===1e4)return 1e4;if(L[0][0]==='n')return'n';if(L[0][0]==='y')return'y';const{call,pot,need,min,mx,raises,q}=G.st,p=G.S[0],bd=G.bd(),can=k=>L.some(o=>o[0]===k);
 if(mode==='call')return'c';if(mode==='rand'){const o=L.filter(o=>o[0]!=='a');return o[cr(o.length)][0]}
 const n=bd.length?q.length:Math.max(1,Math.min(q.length,Math.round(q.reduce((a,s)=>a+(s?1:.4),0)))),eq=pkEq(p.c,bd,n,160),fair=1/(n+1),od=call/(pot+call||1);
 if(mode[0]==='p'){const [,A,B,C]=mode.split(',').map(Number); /* A 들어가는 기준, B 따라갈 때 여유, C 올리는 기준 */
  const e=eq-(bd.length?Math.min(.25,B*Math.min(1.5,call/(pot-call+1))):0);
  if(!bd.length){if(eq>fair*C&&raises<3&&can('r'))return'R';if(!call)return'c';return eq>fair*(A+.25*raises)&&eq>od+.03&&call<p.m*.25||eq>.62?'c':'f';}
  if(e>Math.max(.55,fair*1.5)&&raises<2&&can('r'))return'R';if(!call)return'c';if(e>.8&&can('r'))return'R';return e>od+.02?'c':'f';}
 if(mode==='easy'){ /* 평범한 사람: 좋은 패만 들어가고, 좋으면 올린다 */ if(eq>fair*1.7&&eq>.4&&raises<2&&can('r'))return'r';if(!call)return'c';return eq>od+.08&&eq>fair*1.15?'c':'f'}
 /* 잘하는 사람: 좋으면 크게(팟만큼) */ if(eq>fair*1.6&&eq>.42&&raises<3&&can('r'))return (eq>.75&&pot>p.m)?'a':'R';if(!call)return'c';return eq>od+.1&&eq>fair*1.2?'c':'f'};
const ask0=csAsk;
c=c.replace('a=await pr;','a=await pr;if(a==="R"){a="r";v=clamp(Math.round((need+(pot+call)*.8)/sb)*sb,min,mx);}');
eval(c+';csHold().then(()=>{const m=sum/N,sd=Math.sqrt(sq/N-m*m);console.log(mode,"판",N,"100판당 큰블라인드",(m*100).toFixed(0),"±",(196*sd/Math.sqrt(N)).toFixed(0),"이긴판",(win/N*100).toFixed(0)+"%","판당 수수료",(rk/N).toFixed(2),"칩 안 맞음",bad)})');
