// Có mạng thì luôn lấy bản mới; mất mạng mới dùng bản đã lưu.
const CACHE='tll-1',FILES=['./', 'manifest.webmanifest', 'icon-192.png', 'phuoc.jpg', 'bai-viet/', 'bai-viet/bai.css', 'bai-viet/hoa-von.html', 'bai-viet/dinh-gia-ban.html', 'bai-viet/thue-ho-kinh-doanh-2027.html', 'bai-viet/gia-von.html', 'bai-viet/von-mo-quan.html', 'bai-viet/giam-gia.html', 'bai-viet/phi-san.html', 'bai-viet/dong-tien.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tll-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())));
});
