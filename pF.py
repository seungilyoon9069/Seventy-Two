p='st/demon/index.html';t=open(p).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
R('   if(bd<nearBD){nearBD=bd;nearB=b;}}','   if(player.y<b.y)bd+=34; /* 건물 뒤쪽보다 문 앞에 선 건물이 먼저다 */\n   if(bd<nearBD){nearBD=bd;nearB=b;}}')
R('const LOT_G=new Map();','''/* 시골에서 서로 겹쳐 문이 막힌 건물을 옆 빈터로 옮긴다. 산 기록은 KEY_OLD로 이어진다 */
{const FM=/^(농가|비닐하우스|정미소|농산물 직판장|농기구 수리점|마을회관)$/,hit=(a,b,m)=>a.x<b.x+b.w+m&&a.x+a.w+m>b.x&&a.y<b.y+b.h+m&&a.y+a.h+m>b.y;
 BUILDINGS.forEach(b=>{if(!FM.test(b.name)||!BUILDINGS.some(o=>o!==b&&hit(b,o,0)))return;
  find:for(let r=60;r<=900;r+=40)for(let i=0;i<24;i++){const q={x:Math.round(b.x+Math.cos(i*Math.PI/12)*r),y:Math.round(b.y+Math.sin(i*Math.PI/12)*r),w:b.w,h:b.h};
   if(q.x<120||q.y<260||q.x+q.w>W-120||q.y+q.h>H-200||BUILDINGS.some(o=>o!==b&&hit(q,o,64))||PROPERTIES.some(h=>h.x>q.x-190&&h.x<q.x+q.w+190&&h.y>q.y-90&&h.y<q.y+q.h+260))continue;
   let bad=false;for(let x=q.x-40;x<=q.x+q.w+40&&!bad;x+=30)for(let y=q.y-90;y<=q.y+q.h+80;y+=30)if(expOnRoad(x,y)){bad=true;break;}if(bad)continue;
   KEY_OLD.set("b|"+q.x+"|"+q.y,"b|"+Math.round(b.x)+"|"+Math.round(b.y));b.x=q.x;b.y=q.y;break find;}});}
const LOT_G=new Map();''')
open(p,'w').write(t)
