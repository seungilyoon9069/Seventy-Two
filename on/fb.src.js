import{initializeApp}from"firebase/app";
import{getAuth,connectAuthEmulator,createUserWithEmailAndPassword,signInWithEmailAndPassword,onAuthStateChanged,signOut}from"firebase/auth";
import*as D from"firebase/database";
window.FB=(cfg,emu)=>{const app=initializeApp(cfg),auth=getAuth(app),db=D.getDatabase(app);
 if(emu){connectAuthEmulator(auth,"http://127.0.0.1:9099",{disableWarnings:true});D.connectDatabaseEmulator(db,"127.0.0.1",9000);}
 return{auth,db,join:(e,p)=>createUserWithEmailAndPassword(auth,e,p),login:(e,p)=>signInWithEmailAndPassword(auth,e,p),watch:f=>onAuthStateChanged(auth,f),out:()=>signOut(auth),
  ref:p=>D.ref(db,p),get:p=>D.get(D.ref(db,p)).then(s=>s.val()),set:(p,v)=>D.set(D.ref(db,p),v),up:v=>D.update(D.ref(db),v),del:p=>D.remove(D.ref(db,p)),key:p=>D.push(D.ref(db,p)).key,
  on:(p,f,n)=>D.onValue(n?D.query(D.ref(db,p),D.orderByChild("t"),D.limitToLast(n)):D.ref(db,p),s=>f(s.val()),()=>f(null)),bye:p=>D.onDisconnect(D.ref(db,p)),now:D.serverTimestamp,off:()=>D.goOffline(db)};};
