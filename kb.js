/* 게임 안 글자판: 화면을 돌려 놓았을 때 휴대폰 글자판 대신 쓴다. 게임과 같은 방향으로 나온다 */
const KB={el:null,j:[],at:0,sh:0,m:"k",box:null},
 KC="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ",KV="ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ",KJ=" ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ",
 K2={ㅗㅏ:"ㅘ",ㅗㅐ:"ㅙ",ㅗㅣ:"ㅚ",ㅜㅓ:"ㅝ",ㅜㅔ:"ㅞ",ㅜㅣ:"ㅟ",ㅡㅣ:"ㅢ",ㄱㅅ:"ㄳ",ㄴㅈ:"ㄵ",ㄴㅎ:"ㄶ",ㄹㄱ:"ㄺ",ㄹㅁ:"ㄻ",ㄹㅂ:"ㄼ",ㄹㅅ:"ㄽ",ㄹㅌ:"ㄾ",ㄹㅍ:"ㄿ",ㄹㅎ:"ㅀ",ㅂㅅ:"ㅄ"},
 KS={ㅂ:"ㅃ",ㅈ:"ㅉ",ㄷ:"ㄸ",ㄱ:"ㄲ",ㅅ:"ㅆ",ㅐ:"ㅒ",ㅔ:"ㅖ"},KL={k:["ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ","ㅁㄴㅇㄹㅎㅗㅓㅏㅣ","ㅋㅌㅊㅍㅠㅜㅡ"],e:["qwertyuiop","asdfghjkl","zxcvbnm"],n:["1234567890","-/:;()@&~^","!?,.'\"%+"]};
/* 낱자를 글자로 묶는다: [[글자, 쓴 낱자 수], …] */
function kbMake(j){const o=[],v=c=>c!==undefined&&KV.includes(c);let i=0;while(i<j.length){let n=i+1,V,F=0;if(v(j[i])){V=j[i];if(K2[V+j[n]]&&v(j[n]))V=K2[V+j[n++]];o.push([V,n-i]);i=n;continue;}
  if(!v(j[n])){o.push([j[i],1]);i++;continue;}V=j[n++];if(v(j[n])&&K2[V+j[n]])V=K2[V+j[n++]];
  if(j[n]&&!v(j[n])&&KJ.includes(j[n])&&!v(j[n+1])){let f=j[n++];const d=K2[f+j[n]];if(d&&!v(j[n+1])){f=d;n++;}F=KJ.indexOf(f);}
  o.push([String.fromCharCode(44032+(KC.indexOf(j[i])*21+KV.indexOf(V))*28+F),n-i]);i=n;}return o;}
function kbSet(a,b,t){const e=KB.el,v=e.value,M=e.maxLength;if(M>0&&v.length-(b-a)+t.length>M)return false;e.value=v.slice(0,a)+t+v.slice(b);const p=a+t.length;try{e.setSelectionRange(p,p);}catch(x){}e.dispatchEvent(new InputEvent("input",{bubbles:true}));kbEcho();return true;}
function kbPut(c){const e=KB.el;if(!e)return;let s=e.selectionStart,z=e.selectionEnd;if(s===null)s=z=e.value.length;const cur=KB.j.length?kbMake(KB.j).map(q=>q[0]).join(""):"";
 if(KB.j.length&&(s!==z||s!==KB.at+cur.length||e.value.slice(KB.at,s)!==cur))KB.j=[];
 if(c==="del"){if(KB.j.length){KB.j.pop();const t=kbMake(KB.j).map(q=>q[0]).join("");kbSet(KB.at,s,t);}else if(s!==z)kbSet(s,z,"");else if(s>0)kbSet(s-([...e.value.slice(0,s)].pop().length),s,"");return;}
 if(!/^[ㄱ-ㅣ]$/.test(c)){KB.j=[];kbSet(s,z,c);return;}
 const J=[...KB.j,c],A=KB.j.length?KB.at:s,L=kbMake(J);if(!kbSet(A,z,L.map(q=>q[0]).join("")))return;const last=L[L.length-1];KB.j=J.slice(-last[1]);KB.at=A+L.slice(0,-1).reduce((n,q)=>n+q[0].length,0);}
function kbDraw(){const B=KB.box,up=c=>KB.sh?(KB.m==="k"?KS[c]||c:c.toUpperCase()):c,k=(t,a,w,l)=>'<button type="button" tabindex="-1" data-k="'+escHtml(a)+'"'+(w?' style="flex:'+w+'"':"")+(l?' aria-label="'+l+'"':"")+'>'+escHtml(t)+'</button>',R=KL[KB.m];
 B.querySelector(".kbK").innerHTML=R.map((r,i)=>'<div>'+(i===2&&KB.m!=="n"?k("⇧","sh",1.4,"윗글자"):"")+[...r].map(c=>k(up(c),up(c))).join("")+(i===2?k("⌫","del",1.4,"지우기"):"")+'</div>').join("")+'<div>'+k(KB.m==="n"?"가":"123","num",1.4)+k(KB.m==="e"?"한":"영","lang",1.2)+k("띄어쓰기"," ",4.4)+k(".",".",.9)+k("?","?",.9)+k("보내기","ok",1.7)+k("▼","hide",1.1,"글자판 닫기")+'</div>';B.querySelector('[data-k="sh"]')&&B.querySelector('[data-k="sh"]').classList.toggle("on",!!KB.sh);}
function kbEcho(){const B=KB.box,e=KB.el;if(!B||!e)return;const b=B.querySelector(".kbE");b.textContent=e.type==="password"?"●".repeat(e.value.length):e.value.slice(-60);}
function kbFit(){const e=KB.el,B=KB.box;if(!e||!B)return;const h=B.offsetHeight,P=$("uiPanel"),r0=P.contains(e);P.classList.toggle("kbOn",r0);if(r0)P.style.bottom=h+"px";if(e.id==="phIn")phFit();e.scrollIntoView({block:"nearest"});
 const r=e.getBoundingClientRect(),t=B.getBoundingClientRect().top;B.classList.toggle("echo",r.bottom>t+2||r.top<0);kbEcho();}
function kbShow(e){if(!KB.box){const B=KB.box=document.createElement("div");B.id="gkb";B.innerHTML='<div class="kbE"></div><div class="kbK"></div>';$("wrap").appendChild(B);let rp=0;const stop=()=>{clearTimeout(rp);clearInterval(rp);rp=0;};
  B.addEventListener("pointerdown",v=>{v.preventDefault();v.stopPropagation();const b=v.target.closest("[data-k]");if(!b)return;const c=b.dataset.k;b.classList.add("hit");setTimeout(()=>b.classList.remove("hit"),110);
   if(c==="sh"){KB.sh=!KB.sh;kbDraw();}else if(c==="num"){KB.m=KB.m==="n"?"k":"n";KB.sh=0;KB.j=[];kbDraw();}else if(c==="lang"){KB.m=KB.m==="e"?"k":"e";KB.sh=0;KB.j=[];kbDraw();}else if(c==="hide")KB.el&&KB.el.blur();else if(c==="ok"){}
   else{kbPut(c);if(c==="del"){stop();rp=setTimeout(()=>{rp=setInterval(()=>kbPut("del"),70);},420);}if(KB.sh&&c!=="del"){KB.sh=0;kbDraw();}}});
  for(const n of["pointerup","pointercancel","pointerleave"])B.addEventListener(n,stop);for(const n of["mousedown","touchstart","touchend"])B.addEventListener(n,v=>v.preventDefault(),{passive:false});
  B.addEventListener("pointerup",v=>{const b=v.target.closest('[data-k="ok"]');if(!b||!KB.el)return;const e=KB.el;KB.j=[];if(e.form)e.form.requestSubmit();else{e.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",keyCode:13,bubbles:true,cancelable:true}));e.dispatchEvent(new Event("change",{bubbles:true}));if(KB.el===e&&e.tagName!=="TEXTAREA")e.blur();}kbEcho();});}
 KB.el=e;KB.j=[];KB.sh=0;KB.m="k";kbDraw();KB.box.querySelector('[data-k="ok"]').textContent=e.form?"보내기":"확인";KB.box.style.display="block";kbFit();}
function kbHide(){if(!KB.el)return;KB.el=null;KB.j=[];KB.box.style.display="none";const P=$("uiPanel");P.classList.remove("kbOn");P.style.bottom="";phFit();}
{const tx=e=>e&&e.matches&&!e.readOnly&&e.matches('input:not([type]),input[type=text],input[type=search],input[type=password],input[type=email],textarea'),H=dirHost();
 if(H&&H.__typ){const KB_ON=false,own=()=>!!(KB_ON&&H.__rot&&H.__rot()),im=(e,on)=>{if(e._im===undefined)e._im=e.getAttribute("inputmode")||"";e.inputMode=on?"none":e._im;}; /* KB_ON: 쓰라고 할 때까지 꺼 둔다 */let sw=0;
  addEventListener("pointerdown",e=>{if(tx(e.target))im(e.target,own());},true);
  addEventListener("focusin",e=>{const t=e.target;if(!tx(t)||sw)return;if(own()){if(t.inputMode!=="none"){im(t,true);sw=1;t.blur();t.focus();sw=0;}kbShow(t);}else{if(KB.el)kbHide();H.__typ(true);}});
  addEventListener("focusout",e=>{if(!tx(e.target)||sw)return;H.__typ(false);setTimeout(()=>{if(KB.el&&(document.activeElement!==KB.el||!KB.el.isConnected))kbHide();},30);});
  addEventListener("resize",()=>{if(KB.el){if(own())kbFit();else KB.el.blur();}});setInterval(()=>{if(KB.el&&(!KB.el.isConnected||!KB.el.offsetParent))kbHide();},400);}}
