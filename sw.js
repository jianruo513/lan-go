/* 轻量级直通 Service Worker：仅用于满足安卓 PWA 独立应用安装条件，绝不缓存 ip.json 或任何业务响应 */
self.addEventListener('install', function () {
  self.skipWaiting();
});
self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function () {
  /* 直接放行网络请求，不做离线缓存 */
});
