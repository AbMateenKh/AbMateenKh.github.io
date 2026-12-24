// Bump the generation when replacing artwork at the same URL.
const prefix = 'mateen-portfolio-media-'
const cacheName = prefix + '1'
const scope = self.registration.scope
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key)
  }
  await self.clients.claim()
})()))

self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || req.headers.has('range')) return
  if (!(req.url.startsWith(scope+'optimized/') && req.url.endsWith('.webp')) &&
      req.url !== scope+'inter.woff2') return

  const result = (async () => {
    const cache = await caches.open(cacheName).catch(()=>null)
    const hit = await cache?.match(req).catch(()=>null)
    const refresh = ['no-cache','reload','no-store'].includes(req.cache)
    if (hit && !refresh && Date.now()-Date.parse(hit.headers.get('date')) < 86400000)
      return {response:hit}
    const response = await fetch(req).catch(error=>{
      if (hit) return hit
      throw error
    })
    if (!cache || response===hit || response.status!==200 || req.cache==='no-store' ||
        /no-store/i.test(response.headers.get('cache-control'))) return {response}
    const write = cache.put(req,response.clone()).then(async()=>{
      const keys = await cache.keys()
      for (const key of keys.slice(0,Math.max(0,keys.length-80))) await cache.delete(key)
    }).catch(()=>{})
    return {response,write}
  })()
  event.respondWith(result.then(r=>r.response))
  event.waitUntil(result.then(r=>r.write).catch(()=>{}))
})
