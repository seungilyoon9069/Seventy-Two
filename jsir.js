/* 교도소 사이렌: 낮은 데서 길게 올라갔다가 천천히 내려오는 왜애애앵 소리. 확성기 울림이 뒤따른다 */
let jSir=null;
function jSirTick(quiet){
 const on=!quiet&&soundOn&&!msMute&&player.jailed&&!courtZ&&(player.prison?prisonAlarm>0:jbT>0&&jhOn());
 if(on&&!jSir)try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();if(AC.state!=="running")return;
  const R=2000,P=4.6,n=Math.round(R*P),b=AC.createBuffer(1,n,Math.max(R,8000)),a=b.getChannelData(0),S=b.sampleRate/R;
  for(let i=0;i<n;i++){const t=i/n*P,u=t<1.5?1-Math.pow(1-t/1.5,2):t<2.5?1:Math.pow(1-(t-2.5)/(P-2.5),1.3);a[i]=330*Math.pow(2.55,u);}
  const m=AC.createBufferSource(),hp=AC.createBiquadFilter(),lp=AC.createBiquadFilter(),g=AC.createGain(),dl=AC.createDelay(1),dg=AC.createGain(),src=[m];
  m.buffer=b;m.loop=true;m.playbackRate.value=1/S;hp.type="highpass";hp.frequency.value=300;lp.type="lowpass";lp.frequency.value=2100;g.gain.value=0;dl.delayTime.value=.27;dg.gain.value=.34;
  for(const[k,v]of[[1,.62],[1.012,.42]]){const q=AC.createOscillator(),w=AC.createGain(),l=AC.createGain();q.type="sawtooth";q.frequency.value=0;w.gain.value=k;l.gain.value=v;m.connect(w).connect(q.frequency);q.connect(l).connect(hp);q.start();src.push(q);}
  m.start();hp.connect(lp).connect(g);g.connect(AC.destination);g.connect(dl).connect(dg).connect(AC.destination);jSir={src,g,dg,q:0};}catch(e){jSir=null;return;}
 if(!jSir)return;const T=AC.currentTime,now=performance.now();jSir.g.gain.setTargetAtTime(on?.13:0,T,on?.25:quiet?.05:.5);
 if(on)jSir.q=0;else if(!jSir.q)jSir.q=now;else if(now-jSir.q>2600){try{jSir.src.forEach(q=>q.stop());jSir.g.disconnect();jSir.dg.disconnect();}catch(e){}jSir=null;}}
