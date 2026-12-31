p='st/demon/index.html';s=open(p).read()
def R(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
R('"drunk","robber","robber2"].forEach','"drunk","robber","robber2","killer"].forEach')
R('FOLK8["n-drunk2"]={','FOLK8["n-robber2"].v=2;\nFOLK8["n-drunk2"]={')
R('function fkOf(e){if(!e.fk||','function fkOf(e){if(e.sprite==="killer1"){e.fk="n-killer";e._fs="killer1";}if(!e.fk||')
R('1:{sprite:"killer1",name:"연쇄 살인마",t0:35}','1:{sprite:"killer1",name:"연쇄 살인마",who:"조수혁",age:32,t0:35}')
R('function outKiller(e){','const killerFull=e=>{const K=KILLERS[e.kno||1];return K.name+(K.who?" "+K.who:"");}; /* 이름이 알려진 살인마는 이름까지 */\nfunction outKiller(e){')
R('e.kno=k;e.sprite=KILLERS[k].sprite;','e.kno=k;e.sprite=KILLERS[k].sprite;if(KILLERS[k].who){e.pname=KILLERS[k].who;e.page=KILLERS[k].age;}')
R('name:killerName(e),n,until:','name:killerFull(e),n,until:')
R('저 사람이 "+killerName(e)+"다!','저 사람이 "+killerFull(e)+(KILLERS[e.kno||1].who?"이다!":"다!")+"')if 0 else R('저 사람이 "+killerName(e)+"다!</b>','저 사람이 "+killerFull(e)+(KILLERS[e.kno||1].who?"이":"")+"다!</b>')
R('e.sub==="killer"?killerName(e):e.sub==="gang"||e.sub==="guard"?(nameKnown','e.sub==="killer"?killerFull(e):e.sub==="gang"||e.sub==="guard"?(nameKnown')
R('e.sub==="killer"&&e.outed?killerName(e):"시민"','e.sub==="killer"&&(e.outed||e._cuf)?killerFull(e):"시민"')
R('ageOf(e)+")이(가) "+(mine','ageOf(e)+")"+(KILLERS[e.kno||1].who?"이 ":"이(가) ")+(mine')
R('"st-kill":{title:"연쇄 살인마",','"st-kill":{name:"조수혁",age:32,title:"연쇄 살인마",')
K='if(e.sub==="killer"&&attackT>.02)killerSlash(e,x,y,face);'
R('if(fkDraw(e,()=>drawFolk8(e,x,y,e.face,e.walk,moving,e.attackT,e.hurtT))){','if(fkDraw(e,()=>drawFolk8(e,x,y,e.face,e.walk,moving,e.attackT,e.hurtT))){if(e.sprite==="killer1"&&e.attackT>.02)killerSlash(e,x,y);')
R('function fkDraw(e,fn){','''function killerSlash(e,x,y){ /* 덮칠 때만 칼이 번뜩인다 */
 const q=1-clamp(e.attackT/.26,0,1),f=Math.cos(e.face)<0?-1:1,X=snapB(x+f*(20+Math.sin(q*Math.PI)*16)),Y=snapB(y-40);
 px(ctx,f<0?X-22:X-3,Y-2,25,7,"#14161c");px(ctx,f<0?X-19:X+2,Y,17,3,"#dfe6ee");px(ctx,f<0?X-3:X-6,Y-1,9,5,"#2a2c33");
 for(let i=0;i<7;i++){const a=-.95+i*.3;if(i/7>q*1.5)break;ctx.globalAlpha=.85-i*.1;px(ctx,snapB(x+f*Math.cos(a)*44),snapB(y-44+Math.sin(a)*32),5,5,"#ff5a64");}ctx.globalAlpha=1;}
function fkDraw(e,fn){''')
R('   if(im&&im._comp&&im._comp.width){\n     const fw=im._comp.width/(im._one','''   const kf=exp.sprite==="killer1"&&FOLK8["n-killer"];if(kf&&!kf.im)folkLoad(kf,"n-killer");
   if(kf&&kf.ok){ctx.imageSmoothingEnabled=true;ctx.drawImage(kf.im,20,10,72,96,b.x-82,b.y-80,54,72);}
   else if(im&&im._comp&&im._comp.width){
     const fw=im._comp.width/(im._one''')
R('<b>🔪 1번 연쇄 살인마</b>','<b>🔪 1번 연쇄 살인마 조수혁</b>')
open(p,'w').write(s)
