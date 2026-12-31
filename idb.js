/* 저장 여러 겹: 기본 저장이 지워지거나 깨져도 되살릴 수 있게 다른 창고(IndexedDB)에 최근 것과 날짜별로 따로 둔다 */
let svDB=null,svAt=0,svOff=false;
const svOpen=()=>svDB||(svDB=new Promise((ok,no)=>{const r=indexedDB.open(SAVE_KEY+"-vault",1);r.onupgradeneeded=()=>r.result.createObjectStore("s");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);r.onblocked=()=>no(0);}).catch(e=>{svDB=null;throw e;}));
const svDo=(m,f)=>svOpen().then(d=>new Promise((ok,no)=>{const t=d.transaction("s",m),q=f(t.objectStore("s"));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=()=>no(t.error);}));
const svDay=t=>{const d=new Date(t);return"d"+d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");};
/* 한 칸 = {raw, at, lv}. now 최근 · d날짜 하루의 마지막(7일) · x 새로 시작하거나 바꾸기 직전 */
async function svPut(key,raw){const d=parseSaveRaw(raw);if(!d)return false;const o={raw,at:d.savedAt||Date.now(),lv:+d.player.level||1};await svDo("readwrite",s=>s.put(o,key));return true;}
async function svKeep(raw,force){if(svOff||!window.indexedDB||(!force&&Date.now()-svAt<60000))return;svAt=Date.now();
 try{if(!await svPut("now",raw))return;await svPut(svDay(Date.now()),raw);
  const K=(await svDo("readonly",s=>s.getAllKeys())).filter(k=>k[0]==="d").sort();for(const k of K.slice(0,-7))await svDo("readwrite",s=>s.delete(k));}catch(e){}}
async function svList(){const K=await svDo("readonly",s=>s.getAllKeys()),V=await svDo("readonly",s=>s.getAll());return K.map((k,i)=>({k,...V[i]})).sort((a,b)=>b.at-a.at);}
/* 켤 때: 기본 저장이 사라졌으면 창고에서 되살린다. 스스로 지운 것은 되살리지 않는다 */
async function svRescue(){try{let gone=false;try{gone=localStorage.getItem(SAVE_KEY+"-gone")==="1";}catch(e){}if(gone||loadSaveData())return;const L=await svList();
  for(const o of L){if(o.k==="x")continue;if(mode!=="title"||loadSaveData())return;if(!parseSaveRaw(o.raw))continue;localStorage.setItem(SAVE_KEY,o.raw);refreshSaveBox();toast("💾 <b>저장을 되살렸다</b> · Lv."+o.lv,4200);return;}}catch(e){}}
async function openVault(){let L=[];try{L=await svList();}catch(e){}const seen={},R=L.filter(o=>parseSaveRaw(o.raw)&&!seen[o.at]&&(seen[o.at]=1));
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>🕘 저장 되돌리기</h2><div class="sk">고르면 그때의 저장으로 돌아간다. 지금 저장도 따로 남겨 둔다.</div>'+(R.length?R.map((o,i)=>'<button class="dBtn" data-v="'+i+'"><b>'+new Date(o.at).toLocaleString("ko-KR",{month:"long",day:"numeric",hour:"numeric",minute:"2-digit"})+'</b>'+(o.k==="x"?' · 바꾸기 전 저장':'')+'<br><small style="opacity:.8">'+saveSummary(parseSaveRaw(o.raw))+'</small></button>').join(""):'<div class="sk">아직 남겨 둔 저장이 없다.</div>'));
 $("uiClose").onclick=closePanel;$("uiCard").querySelectorAll("[data-v]").forEach(b=>b.onclick=async()=>{const o=R[+b.dataset.v];if(!b._y){b._y=1;b.classList.add("gold");b.querySelector("small").textContent="한 번 더 누르면 이 저장으로 돌아간다";return;}
  if(mode==="play")saveGame(false);const cur=localStorage.getItem(SAVE_KEY);try{if(cur)await svPut("x",cur);localStorage.setItem(SAVE_KEY,o.raw);if(localStorage.getItem(SAVE_KEY)!==o.raw)throw 0;}catch(e){toast("되돌리지 못했다. 지금 저장은 그대로다",3200);return;}
  window._noSave=true;svOff=true;location.reload();});}
