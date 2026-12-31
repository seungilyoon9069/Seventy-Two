p='st/demon/index.html';t=open(p).read()
i=t.index('/* 체력 칸: 작고 얇게 */');j=t.index('/* 시계와 작은 지도 */')
t=t[:i]+'''/* 체력 칸: 작고 얇게 */
#wrap #statBox{width:128px!important;padding:5px 5px 2px 6px!important}#wrap #statBox::before{left:2px!important;right:2px;top:2px!important;bottom:2px;border-color:rgba(238,196,142,.2)}#infoBox::before{top:-9px;width:5px;height:5px}
#wrap #statBox .bar,#wrap #statBox #expBar{height:3px!important;margin:0 42px 7px 13px!important}
#wrap #statBox .bar::before{left:-14px!important;top:-4px!important;width:10px!important;height:10px!important;background-size:290px 10px!important;background-position:calc(var(--i)*-10px) 0!important}
#wrap #statBox .bar span,#wrap #statBox #expBar span{top:-5px!important;width:43px!important;height:12px!important;font-size:9px!important;line-height:13px!important;letter-spacing:-.4px}
#wrap #statBox #stBar{height:1px!important;margin:-5px 42px 7px 13px!important}
#wrap #statBox #karmaBar .bar{margin:0 17px 7px 13px!important}#wrap #statBox #karmaBar .bar span{width:16px!important}
#wrap #statBox #expBar{margin-bottom:4px!important}#wrap #statBox #expBar::before{content:"XP";left:-14px!important;top:-5px!important;width:13px!important;font-size:8px!important}
#wrap #statBox #money{font-size:10px!important;line-height:11px;padding-top:2px}#wrap #statBox #money em{font-size:9px}#wrap #statBox #wanted{font-size:10px;line-height:10px;margin:0 0 2px}
'''+t[j:]
open(p,'w').write(t)
