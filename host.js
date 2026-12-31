<script>
/* 화면 방향: 고른 방향과 휴대폰 방향이 다르면 게임을 틀 안에 넣어 통째로 돌린다. 회전 잠금이나 카톡 안에서도 된다 */
(function(){try{
 if(window!==top||!matchMedia("(pointer:coarse)").matches)return;var K="castle-dir",dir=localStorage.getItem(K);if(dir!=="land"&&dir!=="port")return;
 window.stop();var d=document,h=d.documentElement,b=d.createElement("body");if(d.body)d.body.remove();
 h.style.cssText="height:100%;overflow:hidden;background:#000;overscroll-behavior:none;touch-action:none";b.style.cssText="margin:0;height:100%;overflow:hidden;background:#000";h.appendChild(b);
 var s=d.createElement("div");s.style.cssText="position:fixed;visibility:hidden;pointer-events:none;top:env(safe-area-inset-top,0px);left:env(safe-area-inset-left,0px);right:env(safe-area-inset-right,0px);bottom:env(safe-area-inset-bottom,0px)";b.appendChild(s);
 var f=d.createElement("iframe");f.id="castleHost";f.title="캐슬";f.allow="autoplay; fullscreen; screen-wake-lock; clipboard-write; clipboard-read; web-share; gamepad";f.setAttribute("allowfullscreen","");f.style.cssText="position:fixed;border:0;margin:0;background:#0b0e1a;transform-origin:0 0";f.src=location.href;b.appendChild(f);
 var typ=false,t=0,fit=function(){var r=s.getBoundingClientRect(),W=r.width,H=r.height,rot=!typ&&(dir==="land"&&H>W||dir==="port"&&W>H),y=f.style;y.left=r.left+"px";y.top=r.top+"px";y.width=(rot?H:W)+"px";y.height=(rot?W:H)+"px";y.transform=rot?"translateX("+W+"px) rotate(90deg)":"none";};
 window.__dir=function(v){dir=v;localStorage.setItem(K,v);fit();};
 window.__typ=function(v){clearTimeout(t);if(v){typ=true;fit();}else t=setTimeout(function(){typ=false;fit();},420);}; /* 글을 쓰는 동안에는 글자판과 같은 방향으로 세운다 */
 addEventListener("resize",fit);addEventListener("orientationchange",function(){setTimeout(fit,80);});f.onload=function(){f.contentWindow.focus();};fit();
}catch(e){}})();
</script>
