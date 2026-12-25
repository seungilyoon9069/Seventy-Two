# Seventy-Two — 서울 오픈월드 · 72악마 계약 게임 (설치형 PWA)

`https://seungilyoon9069.github.io/Seventy-Two/demon/`

원본 Muse.ai `72악마 계약 게임` 오픈월드를 그대로 옮긴 단일 페이지 게임을 **독립 설치형 PWA 앱**으로 묶은 버전.
기존 `Pokémon Seoul`(`/Seventy-Two/` 루트)과는 폴더·저장 키·매니페스트·서비스워커 범위가 완전히 분리되어 있다.

- 광화문광장에서 시작하는 서울 오픈월드(시청·종로·명동·대학로·동대문·강남·잠실·하남·과천·성남까지)
- 72악마 도감(검색·등급 필터), 마법진 계약(퀘스트/거래), NPC·교통·운전·생활(식사·샤워·수면)·수배·지하철
- 시작 골드 **100억 원(10,000,000,000원)**
- 타이틀: 영문 필기체 **Seventy-Two** (Great Vibes) + 부제 `서울 오픈월드 · 72악마 계약 게임`
- 저장 키: `72demon-save-v1` (Pokémon Seoul의 `pokemon_seoul_v1`과 충돌 없음)

## PWA 구성
- `manifest.json` — name `Seventy-Two · 72악마 계약`, short_name `Seventy-Two`, `start_url`/`scope` `/Seventy-Two/demon/`, `display` fullscreen(폴백 standalone), `background_color`/`theme_color` `#0d0e1a`
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` — Pillow 코드 생성(인디고 배경 + 골드 마법진 링·72눈금·6각성 + Great Vibes `72`)
- `sw.js` — 앱 셸(index.html·manifest·아이콘·폰트) 프리캐시, `assets/` 네트워크 우선/캐시 폴백, 버전 캐시(`seventy-two-demon-v1.0.0`) 정리
- `index.html` — manifest·theme-color·apple-touch-icon·viewport 메타, 서비스워커 등록 스크립트 포함

## 폴더
- `index.html` — 게임 본체
- `assets/` — 캐릭터·NPC·72악마 스프라이트시트, 아이콘, 폰트
- `assets/fonts/` — Galmuri11(본문), Great Vibes(타이틀)

## 원본에서 고친 점(이전 빌드 포함)
- 제목 `72악마 계약 게임` → `Seventy-Two` (필기체) + 한글 부제 / 시작 골드 100억
- 우측 버튼 묶음 위치 조정, 중앙 조준선 `계약 악마 없음` 정리, 속보 바 태그 중복 제거
- 서울 날씨 실패 문구 → `서울 · 계절 기준 날씨`, 5초 타임아웃
- 모달 열림 중 시간·사고·청결·몬스터 피해 정지, 큰 지도 라벨 클램핑 + 도봉산 라벨
- 72악마 도감 검색·등급 필터·✕/Esc 닫기, 조작 안내 모달
- 외부 CDN 폰트 → `assets/fonts/` 로컬 호스팅, 스프라이트 전부 로컬(404 0건)

## 이전 버전
- 던전형 `Seventy-Two Chapter 1`은 `work/seventy-two-dungeon-backup/`에 보관(커밋 `fec62a5`).
