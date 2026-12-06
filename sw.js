const scope = self.registration.scope
const cachePrefix = `reflexa:${scope}:`
const cacheName = cachePrefix + '14a0540372d46306'
const shell = new URL('index.html', scope).href
const staticUrls = new Set(["index.html","assets/dm-sans-latin-ext-wght-normal-BOFOeGcA.woff2","assets/dm-sans-latin-wght-normal-Xz1IZZA0.woff2","assets/html2canvas.esm-DXEQVQnt.js","assets/index-BiIjK8yT.css","assets/index-CwfjjV9d.js","assets/index.es-eVxy_2zp.js","assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","assets/purify.es-CvZeefXj.js","assets/reflectionPdf-Bhcmp9AD.js","clouds.webp","dream-sun.webp","emotion-0.webp","emotion-1.webp","emotion-2.webp","emotion-3.webp","emotion-4.webp","goodnight.webp","icons/apple-touch-icon.png","icons/reflexa-192.png","icons/reflexa-512.png","icons/reflexa-maskable.png","manifest.webmanifest","reflection-day.webp","reflection-dream.webp","you-are-strong.webp"].map((path) => new URL(path, scope).href))

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) =>
    cache.addAll([...staticUrls].map((url) => new Request(url, { cache: 'reload' })))))
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter((key) => key.startsWith(cachePrefix) && key !== cacheName)
      .map((key) => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(cacheName)
      return (await cache.match(shell)) ?? Response.error()
    }))
  } else if (staticUrls.has(request.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName)
      return (await cache.match(request)) ?? fetch(request)
    })())
  }
})
