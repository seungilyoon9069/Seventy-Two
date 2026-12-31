/* ===== 가방: 갈래별 칸, 끌어서 옮기기 ===== */
let bagTab="all",bagSel=null,bagDrag=null;
const BAG_TABS=[["all","🎒","전체"],["use","💊","소모품"],["etc","🎁","잡화"],["wear","👕","장비"],["rl","🏺","유물"],["key","📜","중요"]];
const bagEtc=n=>!(itemDef(n).heal>=15||MEDS[n]||/비타민|초콜릿/.test(n)),bagKind=n=>MEDS[n]||/비타민/.test(n)?"약":DRINKS[n]!==undefined?"음료":bagEtc(n)?"잡화":"음식";
function bagCells(t){ /* [열쇠, 그림, 개수, 이름, 갈래, 설명] */
 const o=[],a=t==="all";
 if(a||t==="key")invReady().forEach((v,i)=>o.push(["v"+i,invIc(40),0,devilName(v.d)+"의 초대장","중요","퀘스트를 해내면 직접 만나 계약할 수 있다"]));
 if(a||t==="use"||t==="etc")for(const n of Object.keys(inv))if(inv[n]>0&&(a||bagEtc(n)===(t==="etc")))o.push(["i"+n,itemIcon(n),inv[n],n,bagKind(n),effectText(n)]);
 if(a||t==="rl")for(const k of Object.keys(RELICS).filter(rlHas))o.push(["r"+k,rlPic(k),0,RELICS[k].n,"유물",RELICS[k].d.join("<br>")]);
 if(t==="wear"){const f=equippedOutfit();CLOTH_CATS.forEach(c=>{const it=c.key!=="acc"&&f[c.key];if(it)o.push(["w"+c.key,'<i class="itEmo">'+c.icon+'</i>',0,it.name,c.name+" · 입는 중",""]);});
  equippedAccItems().forEach(it=>{const s=ACC_SLOTS.find(s=>s.key===accSlotOf(it));o.push(["a"+s.key,'<i class="itEmo">'+s.icon+'</i>',0,it.name,s.name+" · 착용 중",""]);});}
 return o;}
function bagShow(top){
 const L=bagCells(bagTab),sl=getSlots(),N=slotN(),m=isTouch();if(!L.some(c=>c[0]===bagSel))bagSel=L.length?L[0][0]:null;
 const c=L.find(c=>c[0]===bagSel),k=bagSel?bagSel[0]:"",nm=c&&k==="i"?c[3]:"",has=nm&&slotOk(nm);
 const cell=c=>{const q=c[0][0]==="i"?sl.indexOf(c[3]):-1;return'<button class="bgC'+(c[0]===bagSel?" on":"")+(c[0][0]==="r"?" rl":"")+'" data-bc="'+c[0]+'" aria-label="'+c[3]+(c[2]?" "+c[2]+"개":"")+'">'+c[1]+(c[2]?'<u>'+c[2]+'</u>':"")+(q>=0&&q<N?'<em>'+(q+1)+'</em>':"")+'</button>';};
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🎒 가방</h2><div class="sk">❤️ 체력 '+Math.ceil(player.hp)+'/'+player.maxhp+' · 💰 '+wonKo(player.money)+' · 🚿 청결 '+Math.round(player.clean||0)+'</div>'+
  '<div class="bgT" role="tablist">'+BAG_TABS.map(t=>'<button role="tab" aria-selected="'+(t[0]===bagTab)+'" class="'+(t[0]===bagTab?"on":"")+'" data-bt="'+t[0]+'">'+t[1]+' '+t[2]+'</button>').join("")+'</div>'+
  '<div class="bgQ"><span>물약 칸</span>'+Array.from({length:N},(_,i)=>{const n=sl[i];return'<button class="bgC" data-bq="'+i+'" aria-label="물약 칸 '+(i+1)+(n?" "+n:"")+'"><em>'+(i+1)+'</em>'+(n?itemIcon(n)+'<u>'+(inv[n]||0)+'</u>':"")+'</button>';}).join("")+'<small>'+(m?"꾹 눌러서":"마우스로")+' 끌어다 놓기'+(m?"":"<br>키보드 1~5로 바로 먹기")+'</small></div>'+
  '<div class="bgB"><div class="bgG" id="bagG">'+L.map(cell).join("")+'<div class="bgC bgE"></div>'.repeat(Math.max(0,24-L.length))+'</div>'+
  '<div class="bgD">'+(c?'<div class="bgH"><span class="bgI">'+c[1]+'</span><div><b>'+c[3]+'</b><small>'+c[4]+(c[2]?" · "+c[2]+"개":"")+'</small></div></div><div class="ds">'+c[5]+'</div>'+
    (k==="i"?'<button class="dBtn gold" id="bgUse">'+(itemDef(nm).heal?"먹기":"사용하기")+'</button>'+(has?'<div class="bgP"><span>칸에 넣기</span>'+Array.from({length:N},(_,i)=>'<button class="'+(sl[i]===nm?"on":"")+'" data-hs="'+i+'">'+(i+1)+'</button>').join("")+'</div>':""):k==="v"?'<button class="dBtn gold" id="bgIv">펼치기</button>':k==="r"?'<button class="dBtn gold" id="bgRl">🏺 유물함 열기</button>':"")
   :'<div class="ds">'+({use:"먹을 것이 없다. 약국·편의점·음식점에서 사 두자.",etc:"잡화가 없다.",wear:"기본 옷차림이다.",rl:"유물이 없다.",key:"중요한 물건이 없다."}[bagTab]||"가방이 비었다. 약국·편의점·음식점에서 사 두자.")+'</div>')+
   (bagTab==="wear"?'<button class="dBtn" id="uiWardrobe">👕 옷장 ('+wardrobe.owned.size+'벌)</button><button class="dBtn" id="uiItems">🕶 장착품</button>':bagTab==="rl"&&!c?'<button class="dBtn" id="bgRl">🏺 유물함 열기</button>':"")+'</div></div>');
 const card=$("uiCard"),on=(id,f)=>{if($(id))$(id).onclick=f;};card.scrollTop=top||0;const again=()=>bagShow(card.scrollTop);
 on("uiClose",closePanel);on("bgUse",()=>useItem(nm));on("bgIv",()=>openInvite(+bagSel.slice(1)));on("bgRl",()=>openRelics());on("uiWardrobe",()=>openClothingShop("wardrobe"));on("uiItems",()=>openItemWindow());
 card.querySelectorAll("[data-bt]").forEach(b=>b.onclick=()=>{bagTab=b.dataset.bt;bagSel=null;beep(660,.06,"triangle",.04);bagShow();});
 card.querySelectorAll("[data-hs]").forEach(b=>b.onclick=()=>{setSlot(+b.dataset.hs,nm);again();});
 card.querySelectorAll("[data-bc]").forEach(b=>{const id=b.dataset.bc;b.onclick=()=>{bagSel=id;again();};if(id[0]==="i")bagGrab(b,id.slice(1),-1);});
 card.querySelectorAll("[data-bq]").forEach(b=>{const i=+b.dataset.bq,n=sl[i];b.onclick=()=>{if(n&&inv[n]){if(!bagCells(bagTab).some(c=>c[0]==="i"+n))bagTab="all";bagSel="i"+n;again();}};if(n)bagGrab(b,n,i);});}
function bagGrab(b,n,from){ /* 마우스는 끌면 바로, 손가락은 꾹 누르면 집는다 (그냥 밀면 화면이 내려간다) */
 b.addEventListener("contextmenu",e=>e.preventDefault());
 b.addEventListener("dblclick",()=>{if(from<0&&!isTouch())useItem(n);});
 b.addEventListener("pointerdown",e=>{if(e.button||bagDrag)return;const D=bagDrag={n,from,x:e.clientX,y:e.clientY,id:e.pointerId,el:null,over:null},touch=e.pointerType!=="mouse",card=$("uiCard");let t=0;
  const lift=()=>{if(!b.isConnected){end();return;}const r=b.getBoundingClientRect();D.el=document.createElement("div");D.el.className="bgF";D.el.style.width=D.el.style.height=r.width+"px";D.el.innerHTML=itemIcon(n);$("wrap").appendChild(D.el);b.classList.add("mv");if(touch&&navigator.vibrate)try{navigator.vibrate(12);}catch(e){}at(D.x,D.y);},
  at=(x,y)=>{D.x=x;D.y=y;const w=$("wrap").getBoundingClientRect(),k=$("wrap").offsetWidth/w.width||1,z=D.el.offsetWidth/2;D.el.style.transform="translate("+((x-w.left)*k-z)+"px,"+((y-w.top)*k-z*(touch?1.7:1))+"px)";
   const h=document.elementFromPoint(x,y),o=h&&h.closest?h.closest("#uiCard .bgC,#uiCard .bgG"):null;if(o!==D.over){if(D.over)D.over.classList.remove("ov");D.over=o;if(o&&o!==b)o.classList.add("ov");}},
  mv=e=>{if(e.pointerId!==D.id)return;if(!D.el){if(Math.hypot(e.clientX-D.x,e.clientY-D.y)<(touch?10:6))return;if(touch){end();return;}lift();}if(D.el){e.preventDefault();at(e.clientX,e.clientY);}},
  tm=e=>{if(D.el&&e.cancelable)e.preventDefault();},
  end=()=>{clearTimeout(t);removeEventListener("pointermove",mv,true);removeEventListener("pointerup",up,true);removeEventListener("pointercancel",no,true);card.removeEventListener("touchmove",tm);if(D.el)D.el.remove();if(D.over)D.over.classList.remove("ov");b.classList.remove("mv");bagDrag=null;},
  no=e=>{if(e.pointerId===D.id)end();},
  up=e=>{if(e.pointerId!==D.id)return;const o=D.over,l=!!D.el;end();if(!l)return;const eat=e=>{e.stopPropagation();e.preventDefault();};addEventListener("click",eat,{capture:true,once:true});setTimeout(()=>removeEventListener("click",eat,true),60);
   if(b.isConnected)bagDrop(n,from,o);};
  addEventListener("pointermove",mv,{capture:true,passive:false});addEventListener("pointerup",up,true);addEventListener("pointercancel",no,true);card.addEventListener("touchmove",tm,{passive:false});if(touch)t=setTimeout(lift,200);});}
function bagDrop(n,from,o){
 const top=$("uiCard").scrollTop;if(o&&o.dataset.bq!==undefined){const i=+o.dataset.bq;if(i===from)return;if(!slotOk(n)){toast("물약 칸에는 먹는 것만 넣을 수 있다",1800);return;}if(getSlots()[i]!==n)setSlot(i,n);}
 else if(from>=0){if(getSlots()[from]===n)setSlot(from,n);} /* 칸 밖으로 끌어내면 빠진다 */
 else if(o){const to=o.dataset.bc;if(to==="i"+n)return;const K=Object.keys(inv),V={...inv},a=K.indexOf(n);K.splice(a,1);let j=K.length;if(to&&to[0]==="i"){j=K.indexOf(to.slice(1));if(a<=j)j++;}else if(to)j=0;K.splice(j,0,n);
  for(const k of Object.keys(inv))delete inv[k];for(const k of K)inv[k]=V[k];saveGame(true);}
 else return;
 bagSel=bagCells(bagTab).some(c=>c[0]==="i"+n)?"i"+n:bagSel;beep(520,.06,"triangle",.05);bagShow(top);}
