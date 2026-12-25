// 설치와 오프라인 실행용. 게임 파일은 항상 새것을 먼저 받고, 안 되면 저장해 둔 것을 씁니다.
const C='semsam-v1';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','pwa.js','tripo.js','dragon.js','blade.js','glyph.js','engine.js','config.js','stages.js','world.js','gate.js','army.js','fx.js','boss.js','game.js',
'https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js','https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Jua&display=swap'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('semsam-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
const keep=(req,res)=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(req,copy))}return res};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(u.origin===location.origin){ // 게임 파일: 새것 먼저
    e.respondWith(fetch(q.url,{cache:'no-cache'}).then(r=>keep(q,r)).catch(()=>caches.match(q,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))}
  else if(/(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(u.hostname)){ // 바뀌지 않는 도구·글꼴: 저장한 것 먼저
    e.respondWith(caches.match(q).then(m=>m||fetch(q).then(r=>keep(q,r))))}
});
