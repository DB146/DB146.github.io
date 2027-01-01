// PWA: có mạng thì luôn lấy bản mới và lưu lại; mất mạng (hoặc mạng quá chậm) thì dùng bản đã lưu.
const CACHE = 'quiz-v5';
const SHELL = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'de/index.json', 'edit.js', 'tools/set_template.html', 'fonts/stix-two-math.woff2'];
const WAIT = 2500; // ms chờ mạng trước khi dùng bản đã lưu

// lần đầu: lưu sẵn giao diện và mọi đề trong de/index.json
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  const fresh = urls => c.addAll(urls.map(u => new Request(u, {cache: 'reload'})));
  await fresh(SHELL);
  const index = await (await c.match('de/index.json')).json();
  await fresh(index.sets.map(s => s.file));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('quiz-') && k != CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method != 'GET' || url.origin != location.origin) return;
  // trang chính: './', 'index.html' và địa chỉ có ?... dùng chung một bản lưu
  const root = new URL('./', location).pathname;
  const key = url.pathname == root || url.pathname == root + 'index.html' ? './' : req;
  const net = fetch(req, {cache: 'no-cache'}).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(key, r.clone());
    return r;
  });
  e.waitUntil(net.catch(() => {})); // mạng chậm: vẫn tải tiếp để lần sau có bản mới
  e.respondWith((async () => {
    const saved = await caches.match(key, {cacheName: CACHE});
    if (!saved) return net;
    const slow = new Promise(ok => setTimeout(ok, WAIT, saved));
    return Promise.race([net.then(r => r.ok ? r : saved, () => saved), slow]);
  })());
});
