/* Seventy-Two · 72악마 계약 — Service Worker
 * 범위: /Seventy-Two/demon/
 * - 앱 셸(index.html·manifest·아이콘·폰트): 프리캐시, 네트워크 우선 → 실패 시 캐시(오프라인 실행)
 * - assets/ 스프라이트: 네트워크 우선(성공 시 캐시 저장) → 실패 시 캐시 폴백
 * - 버전이 바뀌면 이전 캐시 삭제
 */
const VERSION = 'seventy-two-demon-v1.0.0';
const SHELL_CACHE = VERSION + '-shell';
const ASSET_CACHE = VERSION + '-assets';
const KEEP = [SHELL_CACHE, ASSET_CACHE];

const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './assets/fonts/fonts.css',
  './assets/fonts/Galmuri11.woff2',
  './assets/fonts/Galmuri11-Bold.woff2',
  './assets/fonts/GreatVibes.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.indexOf('seventy-two-demon-') === 0 && KEEP.indexOf(k) === -1)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function isShellPath(pathname) {
  const base = new URL(self.registration.scope).pathname; // /Seventy-Two/demon/
  const rel = pathname.indexOf(base) === 0 ? pathname.slice(base.length) : null;
  if (rel === null) return false;
  if (rel === '' || rel === 'index.html' || rel === 'manifest.json') return true;
  if (/^(icon-192|icon-512|icon-maskable-512|apple-touch-icon)\.png$/.test(rel)) return true;
  if (rel.indexOf('assets/fonts/') === 0) return true;
  return false;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  // 외부 요청(날씨 API 등)은 그대로 네트워크로 보낸다
  if (url.origin !== self.location.origin) return;
  // 이 앱 범위 밖 요청은 건드리지 않는다
  if (url.pathname.indexOf(self.registration.scope.replace(self.location.origin, '')) !== 0) return;

  // 1) 화면 이동(navigation): 네트워크 우선 → 오프라인이면 캐시된 index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then((hit) => hit || caches.match('./')))
    );
    return;
  }

  // 2) 앱 셸(아이콘·매니페스트·폰트): 캐시 우선 → 없으면 네트워크
  if (isShellPath(url.pathname)) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => {
        if (hit) return hit;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // 3) assets/ 스프라이트 등: 네트워크 우선 → 성공하면 캐시 저장 → 실패 시 캐시 폴백
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(ASSET_CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || Response.error()))
  );
});
