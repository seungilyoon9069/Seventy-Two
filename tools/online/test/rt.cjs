// 규칙 시험: 남의 것을 고치거나 읽으려는 시도
const{initializeApp}=require('firebase/app'),A=require('firebase/auth'),D=require('firebase/database');
const mk=async(n,id)=>{const a=initializeApp({apiKey:'d',projectId:'demo-castle',databaseURL:'http://127.0.0.1:9000?ns=demo-castle-default-rtdb'},n),u=A.getAuth(a),d=D.getDatabase(a);A.connectAuthEmulator(u,'http://127.0.0.1:9099',{disableWarnings:true});D.connectDatabaseEmulator(d,'127.0.0.1',9000);const c=await A.createUserWithEmailAndPassword(u,id+'@id.castle-online.app','pass12');return{u:c.user.uid,id,set:(p,v)=>D.set(D.ref(d,p),v),get:p=>D.get(D.ref(d,p)),up:v=>D.update(D.ref(d),v)}};
D.enableLogging(false);console.warn=()=>{};
(async()=>{const s=Date.now().toString(36).slice(-6),a=await mk('a','ra'+s),b=await mk('b','rb'+s),now=D.serverTimestamp(),L=[];
const t=async(n,want,f)=>{let ok=true;try{await f()}catch(e){ok=false}L.push((ok===want?'통과 ':'실패!! ')+n)};
await t('내 아이디 등록',true,()=>a.set('ids/'+a.id,a.u));await t('남의 아이디 가로채기',false,()=>b.set('ids/zzzz'+s.slice(2),b.u));
await t('내 저장',true,async()=>{await a.set('sess/'+a.u,'s1');await a.set('saves/'+a.u,{s:'s1',t:1,d:'x'})});
await t('옛 기기 저장',false,()=>a.set('saves/'+a.u,{s:'s0',t:1,d:'x'}));await t('남의 저장 읽기',false,()=>b.get('saves/'+a.u));await t('남의 저장 쓰기',false,()=>b.set('saves/'+a.u,{s:'s1',t:1,d:'x'}));
await t('친구 아닌데 선물',false,()=>b.set('gifts/'+a.u+'/g1',{u:b.u,k:'money',v:'5',t:now}));await t('신청 없이 친구 되기',false,()=>b.up({['friends/'+a.u+'/'+b.u]:true,['friends/'+b.u+'/'+a.u]:true}));
await t('친구 신청',true,()=>b.set('freq/'+a.u+'/'+b.u,now));await t('신청자가 스스로 수락',false,()=>b.up({['friends/'+a.u+'/'+b.u]:true,['friends/'+b.u+'/'+a.u]:true}));
await t('수락',true,()=>a.up({['friends/'+a.u+'/'+b.u]:true,['friends/'+b.u+'/'+a.u]:true,['freq/'+a.u+'/'+b.u]:null}));
await t('친구 선물',true,()=>b.set('gifts/'+a.u+'/g1',{u:b.u,k:'money',v:'5',t:now}));await t('보낸 선물 고치기',false,()=>b.set('gifts/'+a.u+'/g1',{u:b.u,k:'money',v:'9',t:now}));await t('남 이름으로 선물',false,()=>b.set('gifts/'+a.u+'/g2',{u:a.u,k:'money',v:'9',t:now}));await t('선물함 엿보기',false,()=>b.get('gifts/'+a.u));
await t('돌려보내기',true,()=>a.up({['gifts/'+b.u+'/g3']:{u:a.u,k:'money',v:'5',b:1,t:now},['gifts/'+a.u+'/g1']:null}));
await t('남의 위치 바꾸기',false,()=>b.set('pos/0_0/'+a.u,{x:1,y:1}));await t('남 이름 채팅',false,()=>b.set('chat/q'+s,{u:a.u,n:'x',m:'y',t:now}));await t('전체 읽기',false,()=>b.get('/'));await t('친구 끊기',true,()=>b.up({['friends/'+a.u+'/'+b.u]:null,['friends/'+b.u+'/'+a.u]:null}));
console.log(L.join('\n'));process.exit(0)})().catch(e=>{console.log(e.message);process.exit(1)});
