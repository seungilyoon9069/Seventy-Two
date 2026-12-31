p='cash.js';s=open(p).read()
s=s.replace(''' beepAt(c,980,.25,"square",.05);addCrime(20''',''' {const d=makeCitizen();fkSet(d,"taxi");d.x=c.x+Math.cos(c.angle)*c.h*.3+Math.sin(c.angle)*(c.w*.5+22);d.y=c.y+Math.sin(c.angle)*c.h*.3-Math.cos(c.angle)*(c.w*.5+22);d.panic=8;d.needPath=true;citizens.push(d);floater(d.x,d.y-88,"살려 주세요! 저는 운전만 해요!","#ffd9d9");} /* 운전기사는 달아난다 */
 beepAt(c,980,.25,"square",.05);addCrime(20''',1)
s=s.replace('function drawCashBar(c){','''/* 앞유리 안의 운전기사와 경비원. 습격당하면 모두 내린다 */
const CASH_GLASS={cash1:[.29,.19],cash2:[.28,.2],cash3:[.295,.2],cash4:[.196,.19]};
function drawCashCrew(c){if(c.cashA||c.dead)return;const g=CASH_GLASS[c.cash],f=c.h*(.5-g[0]);ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.angle);
 for(const k of[-1,1]){const y=k*c.w*g[1],b=(x,q,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(f+x,y+q,w,h);};b(-8,-7,6,14,k<0?"#39506e":"#1d222b");b(-3,-4.5,6,9,"#f0c39c");b(-5,-5,5,10,k<0?"#24344c":"#101318");b(0,-5,1.6,10,"#0b0d12");if(k>0)b(-7,-5,2,3,"#d8b13c");}
 ctx.fillStyle="rgba(200,225,245,.16)";ctx.fillRect(f-9,-c.w*.36,14,c.w*.72);ctx.restore();}
function drawCashBar(c){''',1)
open(p,'w').write(s)
v=open('vlp21.py').read()
v=v.replace('if(c.cash)drawCashBar(c);}});});','if(c.cash){drawCashCrew(c);drawCashBar(c);}}});});',1).replace('#skillbar,#prompt)','#skillBar,#prompt)')
open('vlp21.py','w').write(v)
