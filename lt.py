def lotto(R):
    R('const lottoNew=()=>({no:1,t:LOTTO_T,tk:[],last:null});','const lottoNew=()=>({no:1,t:LOTTO_T,tk:[],last:null,hist:[]}),LOTTO_KEEP=10; /* hist=번호를 산 회차 결과. 새것부터 10개 */')
    R(' const l=d.last;if(l&&lottoOk(l.w)&&l.b>=1&&l.b<=45)lotto.last={no:l.no|0,w:l.w,b:l.b|0,tk:tk(l.tk),sum:Math.max(0,+l.sum||0)};}',
      ''' const rd=l=>l&&lottoOk(l.w)&&l.b>=1&&l.b<=45?{no:l.no|0,w:l.w,b:l.b|0,tk:tk(l.tk),sum:Math.max(0,+l.sum||0)}:null;lotto.last=rd(d.last);
 lotto.hist=(Array.isArray(d.hist)?d.hist:lotto.last?[lotto.last]:[]).map(rd).filter(l=>l&&l.tk.length).slice(0,LOTTO_KEEP);}''')
    R('const no=lotto.no;lotto={no:no+1,t:LOTTO_T,tk:[],last:{no,w,b,tk,sum}};',
      'const no=lotto.no,rd={no,w,b,tk,sum};lotto={no:no+1,t:LOTTO_T,tk:[],last:rd,hist:tk.length?[rd,...lotto.hist].slice(0,LOTTO_KEEP):lotto.hist};if(tk.length)lottoSel=0;')
    R('let lottoHold=null;','let lottoSel=0; /* 보고 있는 지난 회차 */\nlet lottoHold=null;')
    R('''  '<div class="gradeTitle" style="color:#e2bd78">번호 고르기 <span class="sk" id="ltN">\'''',
      '''  (H.length?'<div class="gradeTitle" style="color:#e2bd78">내 당첨 확인 <span class="sk">최근 '+LOTTO_KEEP+'회차</span></div><div class="ltHs">'+H.map((l,i)=>{const r=Math.min(...l.tk.map(t=>t.r||9));return'<button class="dBtn'+(i===lottoSel?" gold":"")+'" data-lh="'+i+'" aria-pressed="'+(i===lottoSel)+'">'+l.no+'회<small>'+(r<9?r+"등":"꽝")+'</small></button>';}).join("")+'</div>'+
    '<div class="ltLast"><div class="sk">'+S.no+'회 당첨번호</div><div class="ltBalls">'+S.w.map(n=>lottoBall(n)).join("")+'<em>+</em>'+lottoBall(S.b)+'<small>보너스</small></div><div class="sk ltSum">'+(S.sum?'🎉 '+[1,2,3,4,5].map(r=>[r,S.tk.filter(t=>t.r===r).length]).filter(a=>a[1]).map(a=>a[0]+"등 "+a[1]+"장").join(" · ")+'<br><b>당첨금 +'+wonKo(S.sum)+' 받았다</b>':"내 번호는 모두 빗나갔다")+'</div></div>'+win.map((t,i)=>row(t,i,S.w,S.b)).join(""):"")+
  '<div class="gradeTitle" style="color:#e2bd78">번호 고르기 <span class="sk" id="ltN">\'''')
    R('win=L?[...L.tk].sort((a,b)=>(a.r||9)-(b.r||9)):[];','H=lotto.hist,S=H[lottoSel]||H[lottoSel=0],win=S?[...S.tk].sort((a,b)=>(a.r||9)-(b.r||9)):[];')
    R('''  (win.length?'<div class="gradeTitle" style="color:#e2bd78">'+L.no+'회 내 결과</div>'+win.map((t,i)=>row(t,i,L.w,L.b)).join(""):"")+\n''','')
    R(' card.querySelectorAll("[data-la]").forEach',' card.querySelectorAll("[data-lh]").forEach(b=>b.onclick=()=>{lottoSel=+b.dataset.lh;openLotto();});\n card.querySelectorAll("[data-la]").forEach')
