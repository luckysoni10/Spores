const CACHE_NAME = "nasa-bio-chat-v1"
const STATIC_ASSETS = ["/", "/manifest.json", "/icon-192.png", "/icon-512.png"]

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)))
})

self.addEventListener("fetch", (event) => {
  // Only cache static assets, not API responses
  if (event.request.url.includes("/webhook/")) {
    return
  }

  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request)
    }),
  )
})
