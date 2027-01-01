/* 캐슬 Castle 오프라인 캐시.
   게임 폴더(demon/)에 있어야 페이지 전체를 제어한다 — assets/로 옮기지 말 것. */
const CACHE = "castlethird-cache-20261231-p295"; /* 캐슬 수정 빌드 (옛 캐시 폐기) */
const CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "../castle/assets/icon-192.png",
  "../castle/assets/icon-512.png",
  "../castle/assets/icon-180.png",
  "../castle/assets/castle-lineup-20261229v2.png",
  "../castle/assets/hero6-base-20261229v1.png",
  "../castle/assets/hero6-front-sheet-20261229v1.png?r2",
  "../castle/assets/hero6-preview-sheet-v40.png",
  "../castle/assets/hero1-base-20261226v25.png",
  "../castle/assets/hero1-walk-v1.webp",
  "../castle/assets/hero1-front-sheet-20261226v25.png?r2",
  "../castle/assets/cars-v1.webp",
  "../castle/assets/cars-body-v1.webp",
  "../castle/assets/car-boattail-v1.webp",
  "../castle/assets/car-noire-v1.webp",
  "../castle/assets/porsche-front-v1.webp",
  "../castle/assets/shop-porsche1-v2.webp",
  "../castle/assets/shop-porsche2-v2.webp",
  "../castle/assets/shop-porsche3-v2.webp",
  "../castle/assets/shop-porsche4-v2.webp",
  "../castle/assets/shop-porsche5-v2.webp",
  "../castle/assets/cars-work-v1.webp",
  "../castle/assets/lucifer-dirs-v11.png","../castle/assets/courtroom.webp","../castle/assets/prison-v4.webp","../castle/assets/shop-cell-v3.webp","../castle/assets/penthouse-v5.webp","../castle/assets/pent-plant-v1.png","../castle/assets/cinema-lobby-v2.webp","../castle/assets/cinema-hall-v3.webp","../castle/assets/roof-night-v2.webp","../castle/assets/roof-day-v2.webp","../castle/assets/elevator-gold-v2.webp","../castle/assets/elevator-v2.webp","../castle/assets/cafe-v2.webp","../castle/assets/bank-v2.webp","../castle/assets/home-semi-v2.webp","../castle/assets/home-one-v2.webp","../castle/assets/home-two-v2.webp","../castle/assets/home-three-v2.webp","../castle/assets/home-jamsil-v2.webp","../castle/assets/home-jamsil-night-v2.webp","../castle/assets/courtroom-scale.png",
  "../castle/assets/lucifer-front-v9.png",
  "../castle/assets/fonts/fonts.css"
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
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf("castlethird-cache-") === 0 && k !== CACHE).map((k) => caches.delete(k)))) /* 캐슬 캐시만 정리 — 같은 오리진의 루트(Pokémon Seoul) 캐시는 건드리지 않는다 */
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/version.json")) return; /* 새 버전 확인은 항상 서버에 묻는다 */
  const isPage = e.request.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/");
  e.respondWith(
    caches.match(e.request).then((hit) => {
      const net = fetch(e.request, isPage ? { cache: "no-cache" } : undefined) /* 페이지는 브라우저에 남은 옛 파일을 쓰지 않는다 */
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      /* 페이지는 최신 우선(업데이트 반영), 자산은 캐시 우선 */
      return isPage ? net.then((r) => r || hit) : (hit || net);
    })
  );
});

/* 서비스워커가 켜지기 전에 페이지가 이미 받은 파일도 저장한다 */
self.addEventListener("message", (e) => {
  if (!e.data || e.data.type !== "cache" || !Array.isArray(e.data.urls)) return;
  const urls = e.data.urls.filter((u) => typeof u === "string" && u.startsWith(self.registration.scope));
  e.waitUntil(
    caches.open(CACHE).then((c) => Promise.all(urls.map((u) =>
      c.match(u).then((hit) => hit || c.add(u)).catch(() => {}))))
  );
});
