/* ===== 동상 앞 북 =====
   치면 둥 소리가 나고 북이 출렁인다. 치다 보면 아주 드물게 이순신 장군 장검이 나온다. 이미 누가 가진 장검은 나오지 않는다.
   story.dr {d 날짜, n 오늘 친 수, t 다 합친 수} · 하루 DR_DAY번까지만 치고, 다 합쳐 DR_SURE번째에는 꼭 나온다 */
const DRUMS=[{x:1243,y:1346,cx:1241,cy:1321,p:1,t:-9},{x:1357,y:1346,cx:1359,cy:1321,p:.9,t:-9}],DR_DAY=100,DR_P=.003,DR_SURE=1000;let drWait=false;
function drLoad(d){return d&&typeof d==="object"?{d:String(d.d||"").slice(0,10),n:clamp(d.n|0,0,DR_DAY),t:clamp(d.t|0,0,DR_SURE)}:null;}
function drumSound(p){if(msMute||!soundOn)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();const t=AC.currentTime,E=AC.destination;
 for(const[f,g,v,d,ty]of[[150,54,.5,.75,"sine"],[232,96,.16,.28,"triangle"]]){const o=AC.createOscillator(),q=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f*p,t);o.frequency.exponentialRampToValueAtTime(g*p,t+.13);q.gain.setValueAtTime(v,t);q.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(q).connect(E);o.start(t);o.stop(t+d);}
 const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*.05|0,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length); /* 북채가 가죽에 닿는 소리 */
 const l=AC.createBiquadFilter(),q=AC.createGain();l.type="lowpass";l.frequency.value=900;q.gain.value=.22;n.buffer=b;n.connect(l).connect(q).connect(E);n.start(t);}catch(e){}}
const drumFree=()=>!rlHas("sword")&&!rlGone().sword&&!(auc&&auc.k==="sword");
function drumHit(D){if(timeNow-D.t<.22&&timeNow>=D.t)return;D.t=timeNow;drumSound(D.p);shake=Math.max(shake,1.5);
 if(player.dead||player.jailed||dgame||drWait||!drumFree())return;
 const d=aucDay(),S=story.dr&&story.dr.d===d?story.dr:(story.dr={d,n:0,t:story.dr?story.dr.t:0});if(S.n>=DR_DAY)return;S.n++;S.t++;
 if(S.t<DR_SURE&&Math.random()>=DR_P){if(S.n===DR_DAY)toast("🥁 팔이 저리다. 오늘은 그만 치자",3600);if(S.n%20===0)saveGame(false);return;}
 drWait=true;let n=0;const go=()=>{if(!drumFree()||n++>120){drWait=false;return;}if(mode!=="play"||player.dead||$("uiPanel").style.display==="flex"){setTimeout(go,1000);return;}drWait=false;story.dr=null;rlGet("sword");};
 burst(1300,1160,"#ffd60a",50,260);setTimeout(go,900);}
function drumNear(r){if(inInterior||inStation||player.inCar||player.dead||player.pose)return null;let B=null,m=r;for(const D of DRUMS){const d=Math.hypot(D.x-player.x,D.y-player.y);if(d<m){m=d;B=D;}}return B;}
function drumAct(){const D=drumNear(74);return D?{label:"E 북 치기",x:D.cx,y:D.cy,fn:()=>{player.face=Math.atan2(D.y-player.y,D.x-player.x);drumHit(D);}}:null;}
function drumFx(im,h,b){const k=YI_W/im.naturalWidth;for(const D of DRUMS){const q=timeNow-D.t;if(q<0||q>.55)continue; /* 출렁임과 울림 */
  const s=1+.09*Math.exp(-q*9)*Math.cos(q*46),R=20,sx=(D.cx-R-(1300-YI_W/2))/k,sy=(D.cy-R-(b-h))/k,w=R*2/k;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.beginPath();ctx.ellipse(D.cx,D.cy,R*s,(R-3)*s,0,0,7);ctx.clip();ctx.drawImage(im,sx,sy,w,w,D.cx-R*s,D.cy-R*s,R*2*s,R*2*s);ctx.restore();
  ctx.save();ctx.lineWidth=2;ctx.strokeStyle="#fff3cf";for(const o of[0,.13]){const u=(q-o)/.42;if(u<=0||u>=1)continue;ctx.globalAlpha=(1-u)*.75;ctx.beginPath();ctx.ellipse(D.cx,D.cy,20+u*24,18+u*20,0,0,7);ctx.stroke();}ctx.restore();}}
