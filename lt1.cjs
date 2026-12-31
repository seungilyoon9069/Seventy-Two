const vp=process.argv[2]=='m'?{width:390,height:844}:{width:1280,height:800};require('./lib2.cjs')(vp,async p=>{
const r=await p.evaluate(async()=>{const o={};player.money=1e6;
 /* 옛 저장 */lottoLoad({no:5,t:200,tk:[],last:{no:4,w:[1,2,3,4],b:9,tk:[{n:[1,2,3,9],a:0,r:2}],sum:5}});o.mig=lotto.hist.length+"/"+lotto.no;
 for(let i=0;i<12;i++){if(i!==11&&i!==5)lotto.tk=lottoAuto(3).map(t=>({n:t.n,a:1,r:0}));lottoDraw();}
 o.h=lotto.hist.map(h=>h.no+":"+h.tk.length);o.last=lotto.last.no+":"+lotto.last.tk.length;const b=JSON.stringify(lotto);lottoLoad(JSON.parse(b));o.same=JSON.stringify(lotto.hist)===JSON.stringify(JSON.parse(b).hist);
 lotto.hist[2].tk[1].n=[...lotto.hist[2].w];lotto.hist[2].tk[1].r=1;lotto.hist[2].sum=5e9;
 o.say=["내가 먼저 때리면?","내가 때리면?","먼저 치면?"].map(t=>[0,1,2].map(i=>phReply(i,t).t||JSON.stringify(phReply(i,t))));return o;});console.log(JSON.stringify(r,null,1));
 await p.evaluate(()=>{window.noC=1});
 await p.evaluate(()=>new Promise(r=>{openLotto();document.querySelector('[data-lh="2"]').click();setTimeout(r,5)}));await p.screenshot({path:'shots/lt'+(process.argv[2]||'')+'.png'});});
