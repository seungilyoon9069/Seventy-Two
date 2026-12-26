/* 72악마 계약 게임 오프라인 캐시.
   주의: 이 파일은 assets/ 아래에 있어 기본 scope가 assets/다.
   서버가 Service-Worker-Allowed 헤더를 주면 페이지 전체(scope ./)를
   제어해 오프라인 실행까지 되지만, 아니면 자산 캐시만 돕는다. */
const CACHE = "castle-cache-v13-20261226polish"; /* 캐슬 수정 빌드 (옛 캐시 폐기) */
const CORE = [
  "../",
  "../index.html",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "icon-180.png",
  "castle-lineup-20261226v6.png",
  "hero6-base-20261226v6.png",
  "hero6-front-sheet-20261226v6.png",
  "hero6-preview-sheet-v7.png",
  "hero1-base-20261226v6.png",
  "hero1-front-sheet-20261226v6.png",
  "vehicles-sheet.png",
  "lucifer-dir-sheet.png",
  "fonts/fonts.css"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf("castle-cache-") === 0 && k !== CACHE).map((k) => caches.delete(k)))) /* 캐슬 캐시만 정리 — 같은 오리진의 루트(Pokémon Seoul) 캐시는 건드리지 않는다 */
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then((hit) => {
      const net = fetch(e.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      /* 페이지는 최신 우선(업데이트 반영), 자산은 캐시 우선 */
      const isPage = e.request.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/");
      return isPage ? net.then((r) => r || hit) : (hit || net);
    })
  );
});
