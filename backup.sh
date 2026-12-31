#!/bin/bash
# 만드는 원본을 저장소의 source-backup 가지에 보관한다
cd "$(dirname "$0")"; B=srcbak
if [ ! -d $B/.git ]; then mkdir -p $B; git -C $B init -q -b source-backup; git -C $B remote add origin "$(git -C st remote get-url origin)"; for k in user.name user.email; do git -C $B config $k "$(git -C st config $k)"; done; fi
find $B -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
mkdir -p $B/wk $B/on $B/hold; cp hold/*.webp $B/hold/ 2>/dev/null
cp turn.html *.py *.js *.css *.cjs *.json *.sh $B/ 2>/dev/null; cp wk/pre_vl.html wk/*.json $B/wk/ 2>/dev/null
cp on/*.py on/*.js on/*.json on/*.cjs $B/on/ 2>/dev/null
mkdir -p $B/app; cp -r app/src app/res app/AndroidManifest.xml app/mk.sh $B/app/ # 서명 열쇠(app/key)는 절대 넣지 않는다
cat > $B/README.md <<'R'
# 캐슬 원본 보관
게임을 만드는 데 쓰는 원본. 완성된 게임은 main 가지에 있다.
만드는 순서: main 가지를 `st/`로 받는다 → `python vlp.py` → `cd st && python3 tools/make_public.py <버전>` → 온라인 판은 `python3 on/make_online.py st <이름>`
R
git -C $B add -A; git -C $B commit -q -m "Back up build sources

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_015pDnD4NUMk6aqJJ2dSrexw" || true
git -C $B log --oneline -1
