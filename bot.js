/* ===== AI봇의 살림 =====
   여섯 명이 플레이어처럼 건물 · 집 · 주식 · 차를 사고팔고 용병을 고용한다. 퀘스트만 하지 않는다. 번호는 AUC_WHO와 같다.
   story.rv.b {건물: [주인, 산 값]} · m {집: [주인, 산 값]} · s [주식 {종목 코드: [주식 수, 평균 값]}] · c [차 이름들] · h [용병 수] · n [요즘 산 것] · sd 처음 나눠 줬는지 */
const BV_ST=[{b:1.2,s:.6,c:1.1,m:.7,tp:.14,sl:.09,mo:1},{b:.8,s:1.1,c:.7,m:.6,tp:.25,sl:.15,mo:1},{b:1.5,s:.9,c:.4,m:1,tp:.1,sl:.07,mo:0},{b:.9,s:1.4,c:1.3,m:1.2,tp:.18,sl:.1,mo:1},{b:1,s:.9,c:.8,m:.7,tp:.12,sl:.12,mo:-1},{b:1.3,s:1,c:.6,m:.9,tp:.1,sl:.08,mo:-1}]; /* 저마다 다른 버릇: b 건물 s 주식 c 차 m 집을 좋아하는 정도 · tp 이만큼 벌면 판다 sl 이만큼 잃으면 판다 · mo 1 오르는 주식 -1 떨어진 주식을 산다 */
const BV_MAX=9,bvNew=()=>({b:{},m:{},s:[{},{},{},{},{},{}],c:[[],[],[],[],[],[]],h:[0,0,0,0,0,0],n:["","","","","",""],sd:0});
function bvLoad(d){const o=bvNew(),t=v=>Math.max(0,Math.min(1e12,+v||0)),own=(q,to,n)=>{if(q&&typeof q==="object")for(const k of Object.keys(q).slice(0,n)){const a=q[k];if(Array.isArray(a)&&AUC_WHO[a[0]])to[k.slice(0,40)]=[a[0]|0,t(a[1])];}};
 if(!d||typeof d!=="object"||!d.sd)return o;o.sd=1;own(d.b,o.b,80);own(d.m,o.m,20);
 for(let i=0;i<6;i++){const q=Array.isArray(d.s)&&d.s[i];if(q&&typeof q==="object")for(const k of Object.keys(q).slice(0,8)){const a=q[k];if(Array.isArray(a)&&a[0]>0&&a[1]>0)o.s[i][k.slice(0,10)]=[Math.floor(t(a[0])),t(a[1])];}
  if(Array.isArray(d.c)&&Array.isArray(d.c[i]))o.c[i]=d.c[i].filter(n=>bvCar(n)).slice(0,3);if(Array.isArray(d.h))o.h[i]=clamp(d.h[i]|0,0,5);if(Array.isArray(d.n))o.n[i]=String(d.n[i]||"").replace(/[<>&"]/g,"").slice(0,40);}
 return o;}
const bvCar=n=>SUPER_MODELS.find(m=>m.name===n&&m.won>0&&!/드롭테일/.test(n)),bvCode=k=>STOCK_DEFS.findIndex(d=>d.code===k);
const bvOwn=id=>{const q=!biz.own[id]&&rvS().b[id];return q||null;},bvHome=id=>{const q=!ownedHomes.has(id)&&rvS().m[id];return q||null;};
const bvBiz=i=>Object.keys(rvS().b).filter(k=>rvS().b[k][0]===i&&!biz.own[k]).map(bizGet).filter(Boolean),bvHomes=i=>PROPERTIES.filter(h=>{const q=bvHome(h.id);return q&&q[0]===i;});
const bvStk=i=>{const q=rvS().s[i];return stocks?Object.keys(q).reduce((a,k)=>{const j=bvCode(k);return a+(j<0?0:q[k][0]*stocks.p[j]);},0):0;};
const bvWorth=i=>rvS().w[i]+bvBiz(i).reduce((a,z)=>a+bizPrice(z),0)+bvHomes(i).reduce((a,h)=>a+homePrice(h),0)+bvStk(i)+rvS().c[i].reduce((a,n)=>a+bvCar(n).won*.8,0);
/* AI봇이 가진 건물은 시세보다 조금 더 줘야 판다. 나에게 원한이 있으면 더 비싸게 부른다 */
const bvUp=q=>Math.max(1,1.1+rvS().g[q[0]]*.05-rvS().f[q[0]]*.012),bizAsk=z=>{const q=bvOwn(z.id);return q?bizRound(bizPrice(z)*bvUp(q)):bizPrice(z);},homeAsk=h=>{const q=bvHome(h.id);return q?bizRound(homePrice(h)*bvUp(q)):homePrice(h);};
function bvPaid(kind,id,v){ /* 내가 AI봇의 것을 샀다: 돈은 그 사람에게 간다 */
 const S=rvS(),q=S[kind][id];if(!q)return"";delete S[kind][id];S.w[q[0]]=Math.min(5e10,S.w[q[0]]+v);return whoN(q[0]);}
function bvTake(kind,id,v,not){ /* 매물이 나왔다: 돈이 넉넉한 AI봇이 산다 */
 const S=rvS(),L=shuffleArr([0,1,2,3,4,5]).filter(i=>i!==not&&rvUp(i)&&S.w[i]>v*1.8&&(kind==="b"?bvBiz(i).length<BV_MAX:bvHomes(i).length<3));if(!L.length||Math.random()>.7)return-1;
 const i=L[0];S.w[i]-=v;S[kind][id]=[i,v];return i;}
let bvNews=0;
const bvTell=(i,t,big)=>{rvS().n[i]=t.slice(0,40);if(big&&timeNow>bvNews){bvNews=timeNow+300;news("소문: "+whoN(i)+" 쪽이 "+t+"고 합니다.");}};
const bvNm=n=>String(n).replace(/^[^\w가-힣]+\s*/,"");
function bvSeed(){ /* 처음부터 가지고 있던 건물: 저마다 자기 동네에서 재산의 3분의 1쯤 */
 const S=rvS();S.sd=1;for(let i=0;i<6;i++){const p=whoAt(i);if(!p)continue;let left=Math.min(S.w[i],RV_W[i])*.35,n=0;
  for(const z of shuffleArr(bizList().filter(z=>!z.gold&&!biz.own[z.id]&&!S.b[z.id]&&z.k!=="stall").sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y)).slice(0,30))){const v=bizPrice(z);if(v>left||n>=4)continue;left-=v;S.w[i]-=v;S.b[z.id]=[i,v];n++;}}}
function bvSell(i,z,why){const S=rvS(),v=Math.round(bizPrice(z)*.97);delete S.b[z.id];S.w[i]=Math.min(5e10,S.w[i]+v);const j=bvTake("b",z.id,bizPrice(z),i);bvTell(i,josa(bvNm(z.n),"을","를")+" "+(j>=0?whoN(j)+"에게 ":"")+"팔았다",v>=1e9);return why||"sell";}
function bvStock(i,sum){ /* 버릇대로 고른 주식을 산다 */
 const S=rvS(),st=BV_ST[i],own=S.s[i];if(!stocks||Object.keys(own).length>=5)return"";
 const L=STOCK_DEFS.map((d,j)=>({j,u:(st.mo?st.mo*clamp(chgPct(j),-12,12):6-d.vol*200)+(d.div||0)*.6+rand(0,7)})).filter(o=>!own[STOCK_DEFS[o.j].code]&&stocks.p[o.j]>0&&Math.abs(chgPct(o.j))<25).sort((a,b)=>b.u-a.u),o=L[0];if(!o)return"";
 const p=stocks.p[o.j],n=Math.floor(sum/(p*(1+FEE_RATE)));if(n<1)return"";S.w[i]-=Math.ceil(n*p*(1+FEE_RATE));own[STOCK_DEFS[o.j].code]=[n,p];bvTell(i,STOCK_DEFS[o.j].name+" 주식을 샀다",sum>=1e9);return"stock";}
function bvStkSell(i,all){const S=rvS(),own=S.s[i],st=BV_ST[i];if(!stocks)return"";let r="";for(const k of Object.keys(own)){const j=bvCode(k);if(j<0){delete own[k];continue;}const[n,a]=own[k],p=stocks.p[j],g=p/a-1;if(!all&&g<st.tp&&g>-st.sl)continue;
  S.w[i]=Math.min(5e10,S.w[i]+Math.floor(n*p*(1-FEE_RATE-TAX_RATE)));delete own[k];bvTell(i,STOCK_DEFS[j].name+" 주식을 팔았다",n*p>=1e9&&Math.abs(g)>.1);r="stkSell";if(all)break;}return r;}
function bvLife(i){ /* 한 번에 한 가지씩 살림을 한다 */
 const S=rvS(),st=BV_ST[i];if(!rvUp(i))return"";const tot=bvWorth(i),w=S.w[i],B=bvBiz(i),day=nowClock().getDay(),keep=tot*(day===5||day===6?.55:.3);
 const cut=bvStkSell(i,false);if(cut)return cut;
 if(w<tot*.12||w<2e8){ /* 돈이 마르면 주식, 차, 건물 차례로 판다 */
  if(bvStkSell(i,true))return"stkSell";if(S.c[i].length){const n=S.c[i].pop();S.w[i]+=Math.round(bvCar(n).won*.8);bvTell(i,josa(n,"을","를")+" 팔았다");return"carSell";}
  const z=B.sort((a,b)=>bizPrice(b)/S.b[b.id][1]-bizPrice(a)/S.b[a.id][1])[0];return z?bvSell(i,z):"";}
 const hot=B.find(z=>bizPrice(z)>S.b[z.id][1]*1.35);if(hot&&Math.random()<.35)return bvSell(i,hot);
 const H=bvHomes(i),hh=H.find(h=>homePrice(h)>S.m[h.id][1]*1.4);if(hh&&Math.random()<.3){const v=Math.round(homePrice(hh)*.97);delete S.m[hh.id];S.w[i]+=v;bvTell(i,josa(hh.name,"을","를")+" 팔았다",v>=1e9);return"homeSell";}
 const free=w-keep;if(free<5e7)return"";const U=[["stock",st.s],["biz",B.length<BV_MAX?st.b:0],["home",H.length<3?st.m*.35:0],["car",S.c[i].length<3?st.c*.35:0],["crew",i>2&&S.h[i]<5?.4:0],["",.8]];
 let q=Math.random()*U.reduce((a,u)=>a+u[1],0),k="";for(const u of U)if((q-=u[1])<=0){k=u[0];break;}
 if(k==="stock")return bvStock(i,Math.min(free*.6,tot*rand(.03,.1)));
 if(k==="biz"){const L=[];for(let t=0;t<26;t++){const z=pick(bizList());if(z.gold||biz.own[z.id]||S.b[z.id]||z.k==="stall"||L.includes(z))continue;const v=bizPrice(z);if(v>free*.8||v<tot*.008)continue;L.push(z);}
  const z=L.map(z=>[z,BIZ_KIND[z.k][2]*30-bizMood(z)*(st.mo<0?1.6:1)+Math.min(.6,bizPrice(z)/tot*4)+rand(0,.3)]).sort((a,b)=>b[1]-a[1])[0];if(!z)return"";const v=bizPrice(z[0]);S.w[i]-=v;S.b[z[0].id]=[i,v];bvTell(i,josa(bvNm(z[0].n),"을","를")+" 샀다",v>=1e9);return"biz";}
 if(k==="home"){const h=pick(PROPERTIES);if(h.vl||h.golden||h.id==="home1"||h.id==="home14"||ownedHomes.has(h.id)||S.m[h.id]||homePrice(h)>free*.7)return"";const v=homePrice(h);S.w[i]-=v;S.m[h.id]=[i,v];bvTell(i,josa(h.name,"을","를")+" 샀다",v>=1e9);return"home";}
 if(k==="car"){const m=pick(SUPER_MODELS);if(!bvCar(m.name)||S.c[i].includes(m.name)||m.won>free*.25||m.won<8e7)return"";S.w[i]-=m.won;S.c[i].push(m.name);bvTell(i,josa(m.name,"을","를")+" 샀다",m.won>=1e9);return"car";}
 if(k==="crew"){S.w[i]-=6e7;S.h[i]++;bvTell(i,"용병을 새로 고용했다");return"crew";}
 return"";}
function bvRent(){const S=rvS();for(const k in S.b){if(biz.own[k]||!bizGet(k)){delete S.b[k];continue;}const i=S.b[k][0],z=bizGet(k);S.w[i]=Math.min(5e10,S.w[i]+z.v*BIZ_KIND[z.k][2]*.08);}for(const k in S.m)if(ownedHomes.has(k)||!PROPERTIES.some(h=>h.id===k))delete S.m[k];} /* 1분마다 건물에서 들어오는 돈 */
/* ===== 가게 정보: 주인 · 지금 시세 · 뭐 하는 곳인지 ===== */
const BO_F="강고권남문민배백서손송신안양오우유윤임장전정조주차최한허홍황",BO_G=["미숙","정호","영란","태식","순자","경수","혜경","상철","은주","병철","명희","동욱","선영","기훈","옥순","재석","지혜","용만","수정","종철","현숙","성민","복남","윤정","광수","미란","덕배","소영","창식","보라"];
const boName=id=>{const h=bizHash(id+"주인");return BO_F[h%BO_F.length]+BO_G[(h>>>6)%BO_G.length];};
function shopBoss(z,b){ /* [주인, 어떤 사람인지] */
 const n=b?b.name:z.n;if(z){if(biz.own[z.id])return["나 ("+escHtml(displayName())+")","내 사업",1];const q=bvOwn(z.id);if(q)return[whoN(q[0]),"AI봇",2];if(z.gold)return ownedHomes.has("home8")?["나","",1]:["골든캐슬 주인",""];}
 if(!z)return isGangHQ(b)?[whoN(0),"한강파"]:/대저택$|^암시장$/.test(n)?["알려지지 않았다",""]:/경찰|소방|군부대|정부|우체국|박물관|교도소|법조|덕수궁|서울역/.test(n)?["나라","공공 건물"]:/성당/.test(n)?["성당",""]:["서울시","공공 건물"];
 if(z.k==="bank")return["한강금융","회사"];if(z.k==="hospital")return["서울의료재단","재단"];if(z.k==="zoo")return["서울시","맡아 운영할 사람을 찾는다"];if(/백화점/.test(n))return["백화점 본사","회사"];if(b&&b.lux||z.k==="shop"&&/명품|^🏎/.test(n))return[bvNm(n).split(" ")[0]+" 본사","회사"];
 return[boName(z.id),z.k==="tower"?"건물주":"개인 사장"];}
const SI_T=[[/대저택$/,"사유지다. 아무나 들어갈 수 없다."],[/^암시장$/,"늘 문이 닫혀 있다."],[/카센터/,"부서진 차를 고치고 색칠과 튜닝을 한다."],[/🏎/,"새 차를 전시하고 판다. 마음에 들면 바로 살 수 있다."],[/에르메스|샤넬|디올|프라다|구찌|루이비통|나이키|발렌시아가|명품/,"비싼 옷과 가방, 시계를 파는 브랜드 매장이다."],[/백화점/,"여러 매장이 모인 큰 백화점이다."],[/옷가게|패션|의류|아동복|청담 패션/,"옷과 신발을 고르고 바로 갈아입을 수 있다."],[/운동화|신발/,"신발을 판다."],[/액세서리|귀금속|안경/,"몸에 걸치는 장신구를 판다."],[/약국/,"약과 치료제를 판다. 다쳤을 때 들르자."],[/서점|교보/,"책을 파는 곳이다."],[/꽃/,"꽃을 판다."],[/한복/,"한복을 판다."],[/수산/,"싱싱한 생선과 해산물을 판다."],[/시장/,"여러 가게가 모인 시장이다."],[/카페|커피|찻집/,"커피와 차, 디저트를 판다. 먹으면 체력이 찬다."],[/디저트|떡/,"달콤한 간식을 판다. 먹으면 체력이 찬다."],[/호프|포장마차/,"안주와 술을 파는 곳이다."],[/편의점/,"도시락과 음료, 생활용품을 판다."],[/극장/,"연극과 영화를 보는 곳이다."],[/호텔/,"손님이 묵어 가는 호텔이다."],[/학원/,"학원이 모인 건물이다."],[/정미소/,"쌀을 찧는 곳이다."],[/비닐하우스|농가/,"채소를 기르는 곳이다."],[/농산물/,"농부가 기른 것을 바로 판다."],[/농기구/,"농기구를 고친다."],[/한강물산/,"겉으로는 무역 회사다. 한강파 사람들이 드나든다."],[/경찰/,"경찰이 일하는 곳이다. 유치장이 있다."],[/소방/,"소방차가 불이 나면 바로 나간다."],[/교도소/,"죄를 지은 사람이 갇히는 곳이다."],[/군부대/,"군인이 지키는 곳이다."],[/덕수궁/,"옛 임금이 살던 궁궐이다."],[/서울역/,"기차가 오가는 역이다."],[/정부/,"나라의 공무원들이 일하는 곳이다."],[/체육관|운동장/,"경기와 운동을 하는 곳이다."],[/법조/,"법원과 변호사 사무실이 모인 곳이다."],[/남산서울타워/,"서울이 한눈에 보이는 탑이다."],[/프레스/,"기자들이 일하는 곳이다."],[/마을회관/,"동네 사람들이 모이는 곳이다."],[/시청/,"서울시장이 일하는 곳이다."],[/세종문화회관/,"공연을 하는 큰 극장이다."],[/박물관|미술관|플라자/,"전시를 보는 곳이다."],[/우체국/,"편지와 소포를 보내는 곳이다."],[/성당/,"오래된 성당이다."],[/경마/,"말이 달리는 경주를 보고 돈을 건다."]];
const SI_K={stall:"길에서 먹을거리를 파는 노점이다.",food:"음식을 파는 곳이다. 먹으면 체력이 찬다.",shop:"물건을 파는 가게다.",tower:"회사들이 세 들어 있는 건물이다. 주인은 임대료를 받는다.",bank:"돈을 맡기고 찾는 은행이다.",hospital:"다친 몸을 치료하는 병원이다.",zoo:"동물을 구경하는 곳이다.",cine:"영화를 보는 곳이다.",conv:"도시락과 음료, 생활용품을 판다.",car:"차를 파는 곳이다."};
const siAt=o=>o.b?bizGet(bizKey(o.b.x,o.b.y))||null:bizGet("st|"+o.f.x+"|"+o.f.y)||null;
function siAbout(o,z){const n=o.b?o.b.name:o.f.name,t=SI_T.find(q=>q[0].test(n)),s=t&&!(z&&z.k==="stall")?t[1]:z&&SI_K[z.k]||"서울에 있는 건물이다.";return s+(o.b&&o.b.food&&o.b.price&&z&&/food|conv/.test(z.k)?"<br>대표 메뉴 "+rlPay(o.b.price).toLocaleString()+"원":o.f&&o.f.price?"<br>"+rlPay(o.f.price).toLocaleString()+"원":"");}
function siNear(){ /* 지금 앞에 선 가게나 건물 */
 const q=window._inter;return!q||inInterior||inStation||player.inCar||player.dead||player.jailed||player.prison?null:q.si||null;}
function openShopInfo(o){
 const z=siAt(o),b=o.b,n=b?b.name:o.f.name,W=shopBoss(z,b),kd=b?buildingKind(b):"",hh=b?shopHours(kd,n):{label:"8~23시"},op=b?shopOpen(kd,n):gameHour()>=8&&gameHour()<23,hid=/대저택$|^암시장$/.test(n),mood=z?bizMood(z):1,d=Math.round((mood-1)*100),i=z&&!z.gold?turfAt(z.x,z.y):-1,mine=z&&biz.own[z.id],ask=z?bizAsk(z):0,q=z&&bvOwn(z.id);
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><div style="font-size:13px;color:#e2bd78">ℹ️ 가게 정보</div><h2>'+escHtml(mine&&mine.nm||n)+'</h2><div class="sk" style="font-size:15px;line-height:1.55;color:#f3e6c8">'+siAbout(o,z)+'</div><div class="sk">'+
  bizRow("주인",W[0]+(W[1]?' <small style="opacity:.75">· '+W[1]+"</small>":""),W[2]===1?"#4ade80":W[2]===2?"#ff9f8a":"#ffd98a")+(z?bizRow("종류",BIZ_KIND[z.k][1]):"")+
  (z?bizRow("지금 시세",wonKo(bizPrice(z))+' <small style="color:'+(d>0?"#ff8fa3":d<0?"#7dd3fc":"#cbbf9f")+'">'+(d>0?"▲ +":d<0?"▼ ":"")+d+"%</small>","#ffd60a"):hid?"":bizRow("지금 시세","팔지 않는 건물"))+
  (q&&ask!==bizPrice(z)?bizRow("주인이 부르는 값",wonKo(ask)):"")+(hid?"":bizRow("영업 시간",hh.label+(op?" · 영업 중":" · 닫음"),op?"#4ade80":"#ff8fa3"))+
  (z?bizRow("10분에 버는 돈","약 "+wonKo(bizRound(z.v*BIZ_KIND[z.k][2]))):"")+(i>=0?bizRow("구역 주인",tfTxt(hgOf().o[i])):"")+'</div>'+(z&&!z.gold?mkChart(z.x,z.y):"")+
  (b?'<button class="dBtn gold" id="siIn">🚪 들어가기</button>':"")+(z?'<button class="dBtn'+(mine?" gold":"")+'" id="siBuy">'+(mine?"👑 운영하기 · 팔기":"🤝 사기 "+wonKo(ask))+'</button>':"")+'<button class="dBtn" id="siRich">🏙 서울 부자 순위</button>');
 $("uiClose").onclick=closePanel;const a=$("siIn");if(a)a.onclick=()=>{closePanel();enterBuilding(b);};if($("siBuy"))$("siBuy").onclick=()=>openBizOne(z);$("siRich").onclick=()=>openRich();}
/* 가게 앞에 서면 들어가기와 함께 뜨는 단추 */
let _siS="",_siX=0,_siY=0,_siT=0;function siBtn(){ /* 가게 정보: 가운데를 가리지 않게 휴대폰 단추 바로 아래에 작은 동그라미로만 둔다 */
 /* 지나갈 때는 안 뜬다. 가게 앞에 멈춰 서서 0.8초가 지나야 뜬다 */
 const now=performance.now();if(Math.hypot(player.x-_siX,player.y-_siY)>3){_siX=player.x;_siY=player.y;_siT=now;}
 const b=$("btnInfo"),ph=$("btnPh"),on=siNear()&&now-_siT>800&&mode==="play"&&$("uiPanel").style.display!=="flex"&&ph.style.display==="block",s=on?ph.style.top+"|"+ph.style.right:"";if(s===_siS)return;_siS=s;
 b.style.display=on?"block":"none";if(on){b.style.top=parseFloat(ph.style.top)+45+"px";b.style.right=Math.max(2,parseFloat(ph.style.right)-1)+"px";}}
/* 서울 부자 순위 */
const bvW=v=>wonKo(Math.round(v/1e4)*1e4);
const bvMe=()=>player.money+(bank.dep||0)+(stocks?stockValue():0)+bizMine().reduce((a,z)=>a+bizSell(z),0)+PROPERTIES.filter(h=>ownedHomes.has(h.id)).reduce((a,h)=>a+homeSell(h),0);
function openRich(sel){
 const S=rvS(),L=[0,1,2,3,4,5].map(i=>({i,n:whoN(i),v:bvWorth(i)})).concat([{i:99,n:"나",v:bvMe()}]).sort((a,b)=>b.v-a.v);
 const more=i=>{const B=bvBiz(i),H=bvHomes(i),K=Object.keys(S.s[i]).filter(k=>bvCode(k)>=0),g=rlGone(),R=Object.keys(g).filter(k=>g[k].w===i);
  return'<div class="sk" style="text-align:left">'+bizRow("현금",bvW(S.w[i]))+bizRow("건물과 가게",B.length?wonKo(B.reduce((a,z)=>a+bizPrice(z),0)):"없음")+B.map(z=>'<button class="dBtn" data-rz="'+escHtml(z.id)+'" style="margin:3px 0;padding:6px 9px;font-size:12.5px">'+BIZ_KIND[z.k][0]+" "+escHtml(bvNm(z.n))+" · "+wonKo(bizPrice(z))+'</button>').join("")+(H.length?bizRow("집",H.map(h=>h.name).join(", ")):"")+
   (K.length?bizRow("주식",bvW(bvStk(i)))+K.map(k=>{const j=bvCode(k),r=(stocks.p[j]/S.s[i][k][1]-1)*100;return'<div style="display:flex;justify-content:space-between;opacity:.85"><small>'+STOCK_DEFS[j].name+" "+fmtQty(S.s[i][k][0])+'</small><small style="color:'+(r>=0?"#ff8fa3":"#7dd3fc")+'">'+(r>=0?"+":"")+r.toFixed(1)+"%</small></div>";}).join(""):bizRow("주식","없음"))+
   (S.c[i].length?bizRow("차",S.c[i].join(", ")):"")+(R.length?bizRow("유물",R.map(k=>RELICS[k].n).join(", ")):"")+(i<3?bizRow("팀원",hgOf().n[RVF[i]]+"명"):S.h[i]?bizRow("용병",S.h[i]+"명"):"")+(S.n[i]?bizRow("요즘",S.n[i]):"")+'</div>';};
 const t=$("uiCard").scrollTop,was=!!$("richBox");openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🏙 서울 부자 순위</h2><div class="sk" id="richBox">누르면 무엇을 가졌는지 볼 수 있다</div>'+L.map((o,r)=>'<button class="dBtn'+(o.i===99?" gold":"")+'" data-rc="'+o.i+'" style="display:flex;justify-content:space-between;gap:8px"><span>'+(r+1)+"위 · "+o.n+'</span><b>'+bvW(o.v)+'</b></button>'+(o.i===sel?more(o.i):"")).join("")+'<button class="dBtn" id="richBk">🏢 내 사업</button>');
 if(was)$("uiCard").scrollTop=t;$("uiClose").onclick=closePanel;$("richBk").onclick=()=>openBiz("mine");$("uiCard").querySelectorAll("[data-rc]").forEach(b=>b.onclick=()=>{const i=+b.dataset.rc;if(i===99)openBiz("mine");else openRich(i===sel?undefined:i);});
 $("uiCard").querySelectorAll("[data-rz]").forEach(b=>b.onclick=()=>openBizOne(bizGet(b.dataset.rz)));}
