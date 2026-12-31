p='st/demon/index.html';s=open(p).read()
def R(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
law=open('law.js').read()
# FOLK8/FW_NONE 선언 뒤에 놓는다
i=s.index("function drawFolk8(e,x,y,face,walk,moving,attackT,hurt){");s=s[:i]+law+s[i:]
R("function tickCrooks(dt){crookGap-=dt;","function tickCrooks(dt){tickLaw(dt);crookGap-=dt;")
R("function makeCitizen(){const p=pick(CIT_PAL);const z=pick(CIT_ZONES);const si=irand(0,7);","function makeCitizen(){const p=pick(CIT_PAL);const z=pick(CIT_ZONES),fq=fkPick(CIT_FK);const si=fq[1];")
R(''' sprite:"cit"+si,spriteH:CIT_HEIGHTS[si],zone:z,thanksT:0,''',''' sprite:"cit"+si,fk:"n-"+fq[0],_fs:"cit"+si,spriteH:CIT_HEIGHTS[si],zone:z,thanksT:0,''')
R('''function makePolice(x,y,swat){const si=(policeSeq++)%2;''','''function makePolice(x,y,swat){const si=(policeSeq++)%2,fq=fkPick(COP_FK);''')
R(''' sprite:"pol"+si,spriteH:72,swat:!!swat,''',''' sprite:"pol"+si,fk:"n-"+fq[0],_fs:"pol"+si,spriteH:72,swat:!!swat,''')
R('''const nsi=irand(0,7);c.sprite="cit"+nsi;c.look''','''const nq=fkPick(CIT_FK),nsi=nq[1];c.sprite="cit"+nsi;fkSet(c,nq[0]);c.look''')
R('''fleeT:0,stealCd:0,shouted:false,stumbleT:0,''','''fleeT:0,stealCd:0,shouted:false,stumbleT:0,fk:sub==="robber"?"n-robber":sub==="drunk"?pick(["n-drunk","n-drunk2"]):null,_fs:sub==="robber"?"cit6":sub==="drunk"?"cit1":null,''')
R('''c.x=e.x;c.y=e.y;c.sprite=e.sprite;c.look=e.look;''','''c.x=e.x;c.y=e.y;c.sprite=e.sprite;c.fk=e.fk;c._fs=e._fs;c.look=e.look;''')
R(''' if(FOLK8[e.sprite]){if(e._sh>.02&&''',''' if(fkDraw(e,()=>drawFolk8(e,x,y,e.face,e.walk,moving,e.attackT,e.hurtT))){drawCuff(e);return;}
 if(FOLK8[e.sprite]){if(e._sh>.02&&''')
R(''' if(FOLK8[e.sprite]){drawFolk8(e,x,y,face,walk,moving,attackT,hurt);return;}''',''' if(fkDraw(e,()=>drawFolk8(e,x,y,face,walk,moving,attackT,hurt))){drawCuff(e);return;}
 if(FOLK8[e.sprite]){drawFolk8(e,x,y,face,walk,moving,attackT,hurt);return;}''')
R(''' _est=(e,dt)=>{if(e.dead||thrallWalkOff(e,dt))return;''',''' _est=(e,dt)=>{if(e.dead||thrallWalkOff(e,dt))return;if((e._cuf||e._brw)&&lawTick(e,dt))return;''')
R('''   c.hurtT=Math.max(0,c.hurtT-dt);c.attackT=Math.max(0,(c.attackT||0)-dt);
''','''   c.hurtT=Math.max(0,c.hurtT-dt);c.attackT=Math.max(0,(c.attackT||0)-dt);
   if((c._cuf||c._brw)&&lawTick(c,dt))return;
''')
R('''   const mayorNow=getMayor();
   if(p.mayorOrderT>0''','''   if(copLaw(p,dt))return; /* 싸우거나 사고 친 사람을 잡아 감옥으로 데려간다 */
   const mayorNow=getMayor();
   if(p.mayorOrderT>0''')
R('''if(!pk.length)w.car=0;''','''if(!pk.length||e.out)w.car=0;if(e.out)w.kill=0;''')
R('''+Math.cos(e.seed)*60,e.sub==="drunk"?62:138,dt);return true;}''','''+Math.cos(e.seed)*60,e.sub==="drunk"?62:outSpd(e,dt,138),dt);return true;}''')
R('''steer(e,e.x+(e.x-from.x)*1.7,e.y+(e.y-from.y)*1.7,126,dt);''','''steer(e,e.x+(e.x-from.x)*1.7,e.y+(e.y-from.y)*1.7,outSpd(e,dt,126),dt);''')
R('''if(e.vil)vilDown(e,byPlayer);if(e.sub==="killer")''','''if(e.vil)vilDown(e,byPlayer);if(e.out){if(byPlayer)outlawDown(e);else outlawAt=timeNow+rand(80,140);}if(e.sub==="killer")''')
R('''drawCitizenLife(c){
''','''drawCitizenLife(c){
''')
R(''' if(player.prison)prisonFolk.forEach(n=>drawables''',''' if(!player.prison&&jailed.length&&inView(JAIL.x+200,JAIL.y+100,330))jailShow().forEach(n=>drawables.push({y:n.y,f:()=>drawHuman(n,n.x,n.y,n.face,0,false,0,0)}));
 if(player.prison)prisonFolk.forEach(n=>drawables''')
R('''wait:i*0.7,hurtT:0}));
''','''wait:i*0.7,hurtT:0}));
 jailed.slice(-5).forEach((q,i)=>{const P=[[620,560],[900,420],[900,700],[560,740],[1010,540]][i];prisonFolk.push({f:{s:q.sprite,p:[P],say:q.why==="탈옥"?"여기? 이틀이면 나가.":pick(["그쪽도 잡혀 왔어?","억울해. 진짜야."])+" 난 "+q.why+" 때문에 들어왔어."},sprite:q.sprite,fk:q.fk,_fs:q._fs,x:prX(P[0]),y:prY(P[1]),i:0,face:Math.PI/2,walk:i,vx:0,vy:0,wait:0,hurtT:0});});
''')
# 취객2 휘청임
R('''if(F.one&&(e.fs||F.one)!==F.one||fl)ctx.scale(-1,1);if(ARM''','''if(F.sway&&moving){ctx.translate(0,h);ctx.rotate(Math.sin(walk*1.1)*.09);ctx.translate(0,-h);}if(F.one&&(e.fs||F.one)!==F.one||fl)ctx.scale(-1,1);if(ARM''')
open(p,'w').write(s)
