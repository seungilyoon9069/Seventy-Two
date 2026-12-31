<script>
/* 화면 방향을 고정했으면 게임을 돌려 주는 페이지로 간다 */
try{if(window===top&&!/ CastleApp\//.test(navigator.userAgent)&&matchMedia("(pointer:coarse)").matches&&/^(land|port)$/.test(localStorage.getItem("castle-dir")||""))location.replace("turn.html");}catch(e){}
</script>
