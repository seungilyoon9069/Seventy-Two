// 모든 방: 할 일마다 실제로 고를 수 있는 자리가 있는지, 직원 옆에서 뭔가 뜨는지, 누르면 오류가 없는지
const {chromium}=require('playwright');const K=+process.argv[2]||0,N=+process.argv[3]||1;(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:411,height:765},serviceWorkers:'block'})).newPage();const er={};p.on('pageerror',e=>{const s=e.message+' '+(e.stack||'').split('\n').slice(1,4).map(x=>x.trim().split(' ')[1]).join('<');er[s]=(er[s]||0)+1;});await p.goto('http://localhost:8123/demon/');await p.waitForTimeout(1500);
const out=await p.evaluate(async([K,N])=>{startNewGame();mode='play';closePanel();const out=[],seen={};const w=t=>new Promise(r=>setTimeout(r,t));
const L=[];for(const B of BUILDINGS){if(B.zoo)continue;const d={kind:buildingKind(B),name:B.name,shopKey:B.name+"|"+B.x+"|"+B.y,price:B.price||0,heal:B.heal||0,brand:B.brand};const k=(shopRoomKey(d)||d.kind)+(foodHall(d)?'':'')+(B.brand&&!dealerOf(d)?'명품':'');if(seen[k])continue;seen[k]=1;L.push([k,B,d,1]);if(buildingFloors(d)>1){L.push([k,B,d,2]);L.push([k,B,d,buildingFloors(d)]);}if(dealerOf(d))for(let i=2;i<dealerOf(d).halls.length;i++)L.push([k,B,d,1,i]);}
for(let i=K;i<L.length;i+=N){const[k,B,d0,f,ph]=L[i],tag=k+' '+f+'층'+(ph?' 관'+ph:'');try{const d={...d0,floor:f};if(ph)d.ph=ph;delete d._sr;player.money=1e12;player.hp=player.maxhp;wanted=0;interiorReturn={x:B.x,y:B.y+B.h+50};enterInterior(d,true);await w(60);
const free=(x,y)=>{const o={x,y};collideInterior(o,15);return Math.hypot(o.x-x,o.y-y)<1.5;};
// 걸어서 갈 수 있는 칸
const D0={x:player.x,y:player.y};{const o={...D0};collideInterior(o,15);D0.x=o.x;D0.y=o.y;}const S=12,v=new Map([['0,0',1]]),q=[[0,0]];for(let i=0;i<q.length&&i<60000;i++){const[a,c]=q[i];for(const[u,z]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+u)+','+(c+z);if(v.has(k))continue;v.set(k,1);if(free(D0.x+(a+u)*S,D0.y+(c+z)*S))q.push([a+u,c+z]);}}
const lab={},cells=q.map(([a,c])=>[D0.x+a*S,D0.y+c*S]);const keep=[player.x,player.y];const hit=[];
for(const[x,y]of cells){player.x=x;player.y=y;const it=interiorInteract();hit.push(it?it.label:null);if(it)lab[it.label]=(lab[it.label]||0)+1;}
const all=interiorPoints().map(o=>o.label);const miss=[...new Set(all)].filter(l=>!lab[l]);const small=Object.entries(lab).filter(([l,n])=>n<3).map(([l,n])=>l+n);
const staff=interiorNPCs.filter(n=>!n.dead&&(n.clerk||n.stay||n.hostileKind)),mute=staff.filter(n=>!cells.some(([x,y],i)=>hit[i]&&Math.hypot(x-n.x,y-n.y)<160)).map(n=>n.role||n.hostileKind);
if(miss.length||mute.length||small.length)out.push(tag+(miss.length?' | 못누름 '+miss.join(' ; '):'')+(small.length?' | 좁음 '+small.join(';'):'')+(mute.length?' | 말없는직원 '+mute.join():''));
// 하나씩 눌러 보기
player.x=keep[0];player.y=keep[1];for(const o of interiorPoints()){if(/나가기|엘리베이터|가기$/.test(o.label))continue;try{o.fn();await w(15);}catch(e){out.push(tag+' 누르면오류 '+o.label+' '+e.message);}closePanel();for(const x of document.querySelectorAll('.panelX'))x.offsetParent&&x.click();player.pose=null;if(!inInterior)break;}
if(inInterior)exitInterior();}catch(e){out.push(tag+' ERR '+e.message+(e.stack||'').split('\n')[1]);}}
return out.join('\n')+'\n방 '+L.length;},[K,N]);console.log(out);console.log('오류',JSON.stringify(er));await b.close();})()
