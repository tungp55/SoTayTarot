// Service worker cho bản web: chạy offline sau lần mở đầu tiên.
// VERSION được workflow thay bằng mã commit mỗi lần deploy, để máy tải bản mới.
const VERSION = "dev";
const APP = "tarot-app-" + VERSION;
const FONTS = "tarot-fonts";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(APP).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("tarot-app-") && k !== APP).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Font Google: lấy từ cache trước, để chữ vẫn đẹp khi offline
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.open(FONTS).then((c) =>
        c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok || res.type === "opaque") c.put(req, res.clone()); return res; }))
      )
    );
    return;
  }

  // Chỉ xử lý file của chính trang; OpenRouter và các dịch vụ khác đi thẳng ra mạng
  if (url.origin !== self.location.origin) return;

  // Trang chính: mở bản đã lưu ngay, đồng thời tải bản mới về cho lần mở sau
  const isPage = req.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
  const key = isPage ? "./index.html" : req;
  e.respondWith(
    caches.open(APP).then((c) =>
      c.match(key, { ignoreSearch: isPage }).then((hit) => {
        const net = fetch(req).then((res) => { if (res.ok) c.put(key, res.clone()); return res; });
        if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
        return net;
      })
    )
  );
});
