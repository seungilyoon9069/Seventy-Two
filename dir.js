/* 화면 방향 고르기: 자동 · 세로 · 가로 */
const dirNow=()=>{try{const v=localStorage.getItem("castle-dir");return v==="land"||v==="port"?v:"auto";}catch(e){return"auto";}},dirHost=()=>{try{return parent!==window&&parent.__dir?parent:null;}catch(e){return null;}};
const IN_APP=/ CastleApp\//.test(navigator.userAgent),appDir=v=>{try{localStorage.setItem("castle-dir",v);}catch(e){}location.href="castleapp://dir/"+v;};
function setDir(v){const H=dirHost(),N={auto:"휴대폰을 따라간다",port:"세로로 고정했다",land:"가로로 고정했다"};
 if(IN_APP){closePanel();appDir(v);toast("📱 화면 방향: <b>"+N[v]+"</b>",2200);return;}
 if(H){closePanel();H.__dir(v);toast("📱 화면 방향: <b>"+N[v]+"</b>",2200);return;}
 if(v==="auto"){try{localStorage.setItem("castle-dir",v);}catch(e){}closePanel();toast("📱 화면 방향: <b>"+N[v]+"</b>",2200);return;}
 if(mode==="play"){if(jobShift||race||dgame||heist||player.dead||elevatorRide){toast("📱 지금 하는 일을 끝낸 뒤에 바꿀 수 있다",2600);return;}
  if(!saveGame(true)){toast("지금은 저장할 수 없다. 잠시 뒤에 다시 눌러 줘",2600);return;}try{sessionStorage.setItem("castle-resume",String(Date.now()));sessionStorage.setItem("castle-turn","1");}catch(e){return;}}
 try{localStorage.setItem("castle-dir",v);}catch(e){return;}location.reload();}
function openDir(){const n=dirNow(),L=[["auto","자동","휴대폰을 돌리는 대로 따라간다"],["port","세로","휴대폰을 눕혀도 세로 그대로"],["land","가로","회전 잠금이 켜져 있어도 가로로 나온다"]];
 openPanel('<button class="panelX" id="uiClose" aria-label="닫기">✕</button><h2>📱 화면 방향</h2>'+L.map(q=>'<button class="dBtn'+(q[0]===n?" gold":"")+'" data-dir="'+q[0]+'"><b>'+q[1]+(q[0]===n?" ✓":"")+'</b><br><small style="opacity:.8">'+q[2]+'</small></button>').join(""));
 $("uiClose").onclick=closePanel;$("uiCard").querySelectorAll("[data-dir]").forEach(b=>b.onclick=()=>b.dataset.dir===n?closePanel():setDir(b.dataset.dir));}
$("btnLand").onclick=()=>{openDir();$("topBtns").classList.remove("open");};
{const T=$("dirTitle"),P=()=>T.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.d===dirNow()));T.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(b.dataset.d!==dirNow()){const H=dirHost(),v=b.dataset.d;if(IN_APP)appDir(v);else if(H)H.__dir(v);else{try{localStorage.setItem("castle-dir",v);}catch(e){}if(v!=="auto")location.reload();}}P();});P();}
{const tx=e=>e&&e.matches&&e.matches('input:not([type]),input[type=text],input[type=search],input[type=password],input[type=email],textarea'),H=dirHost();if(H&&H.__typ){addEventListener("focusin",e=>{if(tx(e.target))H.__typ(true);});addEventListener("focusout",e=>{if(tx(e.target))H.__typ(false);});}}
/* 안드로이드 앱: 방향은 앱이 진짜로 돌리고, 뒤로 단추는 열린 창부터 닫는다 */
if(IN_APP){for(const id of["btnFull","btnInstall","installBtn","installNote"]){const b=$(id);if(b)b.style.setProperty("display","none","important");}
 window.appBack=()=>{const on=e=>e&&getComputedStyle(e).display!=="none";if(cancelAim())return 1;const f=document.activeElement;if(f&&f.matches&&f.matches("input,textarea"))f.blur();
  if($("topBtns").classList.contains("open")){$("topBtns").classList.remove("open");return 1;}if(on($("codex"))){closeCodex();return 1;}if(on($("mapOverlay"))){if(mapMode)closeMapPick();else $("mapOverlay").style.display="none";return 1;}
  if(on($("uiPanel"))){const x=$("uiClose");if(x)x.click();else closePanel();return 1;}if(race){raceQuit();return 1;}return 0;};}
