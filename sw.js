/*
 * MineCubeTimer — service worker
 * Cho phép dùng app khi KHÔNG có mạng (máy bay, mất 4G/wifi).
 *
 * Chiến lược:
 *   • Trang HTML  → ưu tiên MẠNG (để nhận bản mới ngay), mất mạng thì lấy trong cache.
 *   • Icon/manifest → ưu tiên CACHE (nhanh), đồng thời cập nhật ngầm.
 *
 * Khi bạn sửa app: đổi VERSION bên dưới (ví dụ v1 → v2) để trình duyệt bỏ cache cũ.
 */
const VERSION = "minecube-v6";

const CORE = [
  "./",
  "./index.html",
  "./MineCubeTimer.html",      // file chuyển hướng cho link/icon cũ
  "./manifest.webmanifest",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png"
];

/* ---- cài đặt: nạp sẵn các file cần thiết ---- */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) =>
        // allSettled: thiếu 1 file (ví dụ bạn chỉ host mỗi index.html) vẫn cài được
        Promise.allSettled(CORE.map((url) => cache.add(new Request(url, { cache: "reload" }))))
      )
      .then(() => self.skipWaiting())
  );
});

/* ---- kích hoạt: xoá cache phiên bản cũ ---- */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* ---- phục vụ ---- */
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;          // không đụng vào tài nguyên ngoài

  const isHTML = req.mode === "navigate" ||
                 (req.headers.get("accept") || "").indexOf("text/html") >= 0;

  if (isHTML) {
    /* Mạng trước — luôn có bản mới nhất khi có mạng */
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() =>
          caches.match(req)
            .then((hit) => hit || caches.match("./index.html") || caches.match("./"))
            .then((hit) => hit || new Response(
              "<h1 style='font-family:sans-serif'>MineCubeTimer chưa được lưu để dùng offline</h1>" +
              "<p>Mở lại app khi có mạng một lần nữa.</p>",
              { headers: { "Content-Type": "text/html; charset=utf-8" }, status: 503 }
            ))
        )
    );
    return;
  }

  /* Còn lại: cache trước, cập nhật ngầm */
  event.respondWith(
    caches.match(req).then((hit) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      return hit || network;
    })
  );
});

/* Cho phép app hỏi: "có bản mới chưa?" (dùng khi cần) */
self.addEventListener("message", (event) => {
  if (event.data === "skip-waiting") self.skipWaiting();
});
