s=open('court.js').read();s=s.replace('c._law0=1;c.fk="n-office-f";','c._law0=1;fkSet(c,"office-f");',1);open('court.js','w').write(s)
v=open('vlp21.py').read()
def r(a,b):
    global v
    assert v.count(a)==1,a;v=v.replace(a,b)
r('#skillBar,#prompt){visibility:hidden!important}','#skillBar,#prompt,#hud,#minimap,#btnHome,#btnMenu,#topBtns,#saveTag,#sentence,#btnGm){visibility:hidden!important}')
r('@media(min-width:641px){#uiPanel.trialField .ctAns{grid-template-columns:repeat(3,1fr)}}','@media(min-width:641px){#uiPanel.trialField .ctAns{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}}\n@media(max-height:520px){#uiPanel.trialField #uiCard{padding:7px 10px;max-height:52dvh}#uiPanel.trialField .dBtn{padding:6px 8px;font-size:12.5px;line-height:1.3}#uiPanel.trialField .dBtn small{font-size:11px}.ctLine{font-size:14px;margin-bottom:5px}#uiPanel.trialField .sk{font-size:12.5px;line-height:1.35;margin-bottom:5px}}')
i=v.rstrip().rfind('\n    return s')
v=v[:i]+r"""
    R("누구와 함께 재판을 받을까?</div>'+rigBtn()+","누구와 함께 재판을 받을까?</div><div class=\"ctAns\">'+rigBtn()+")
    R("    courtBtns(t));bindCourtBtns();\n   $(\"trPlea\")","    courtBtns(t)+'</div>');bindCourtBtns();\n   $(\"trPlea\")")"""+v[i:]
open('vlp21.py','w').write(v)
