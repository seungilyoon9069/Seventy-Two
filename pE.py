p='st/demon/index.html';t=open(p).read()
def R(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
R('d<(n.clerk?118:n.role?86:66)','d<(n.clerk||/가수|연주자|딜러/.test(n.role||"")?165:n.role?95:66)')
R(' {const n=inTalkTo();if(n){const d=Math.hypot(n.x-player.x,n.y-player.y);if(!best||d<44&&d<bd&&!n.clerk)return{',' {const n=best?null:inTalkTo();if(n){return{')
R('["건물 안에서 지도 옆 나가기','["건물 안 직원과 손님에게 말을 걸 수 있다. 직원에게는 바로 물건을 사거나 일을 맡길 수 있다","지나온 건물의 안 그림을 비워 오래 돌아다녀도 느려지지 않게 했다","건물 안에서 지도 옆 나가기')
R('상영관에 들어갈 수 없던 문제도 고쳤다."],','상영관에 들어갈 수 없던 문제도 고쳤다."],\n ["💬 직원에게 말을 걸 수 있다","건물 안 <b>직원과 손님</b> 옆에서 말을 걸 수 있다. 직원에게는 물건 사기 같은 일도 바로 부탁한다. 여러 건물을 돌아다녀도 느려지지 않게 했다."],')
open(p,'w').write(t)
