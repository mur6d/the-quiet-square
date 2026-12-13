// Generated with tools/cache.cjs
const CACHE='quiet-square-studio-57620e89ca';
const CORE=[
  "./",
  "./LICENSE",
  "./THIRD_PARTY.md",
  "./analysis.js",
  "./assets/pieces/cburnett/bB.svg",
  "./assets/pieces/cburnett/bK.svg",
  "./assets/pieces/cburnett/bN.svg",
  "./assets/pieces/cburnett/bP.svg",
  "./assets/pieces/cburnett/bQ.svg",
  "./assets/pieces/cburnett/bR.svg",
  "./assets/pieces/cburnett/wB.svg",
  "./assets/pieces/cburnett/wK.svg",
  "./assets/pieces/cburnett/wN.svg",
  "./assets/pieces/cburnett/wP.svg",
  "./assets/pieces/cburnett/wQ.svg",
  "./assets/pieces/cburnett/wR.svg",
  "./assets/pieces/chessnut/bB.svg",
  "./assets/pieces/chessnut/bK.svg",
  "./assets/pieces/chessnut/bN.svg",
  "./assets/pieces/chessnut/bP.svg",
  "./assets/pieces/chessnut/bQ.svg",
  "./assets/pieces/chessnut/bR.svg",
  "./assets/pieces/chessnut/wB.svg",
  "./assets/pieces/chessnut/wK.svg",
  "./assets/pieces/chessnut/wN.svg",
  "./assets/pieces/chessnut/wP.svg",
  "./assets/pieces/chessnut/wQ.svg",
  "./assets/pieces/chessnut/wR.svg",
  "./assets/pieces/merida/bB.svg",
  "./assets/pieces/merida/bK.svg",
  "./assets/pieces/merida/bN.svg",
  "./assets/pieces/merida/bP.svg",
  "./assets/pieces/merida/bQ.svg",
  "./assets/pieces/merida/bR.svg",
  "./assets/pieces/merida/wB.svg",
  "./assets/pieces/merida/wK.svg",
  "./assets/pieces/merida/wN.svg",
  "./assets/pieces/merida/wP.svg",
  "./assets/pieces/merida/wQ.svg",
  "./assets/pieces/merida/wR.svg",
  "./beta.css",
  "./board.js",
  "./book.js",
  "./catalog.js",
  "./common.js",
  "./endgames.html",
  "./engine.js",
  "./game.js",
  "./home.js",
  "./icons.js",
  "./icons/app-icon-192.png",
  "./icons/app-icon-512.png",
  "./icons/app-icon.svg",
  "./index.html",
  "./lessons.js",
  "./library.js",
  "./manifest.webmanifest",
  "./memory.html",
  "./mobile.css",
  "./mobile.js",
  "./openings.html",
  "./openings.js",
  "./plans.js",
  "./play.html",
  "./repertoire.html",
  "./repertoire.js",
  "./studio-start.html",
  "./studio.css",
  "./study.css",
  "./trainer.html",
  "./vendor/chess.js",
  "./vendor/dm-mono.woff2",
  "./vendor/dm-sans.woff2",
  "./vendor/engine.js",
  "./vendor/newsreader.woff2"
];
const scope=new URL(self.registration.scope);
const prefix='quiet-square-studio-'+encodeURIComponent(scope.pathname)+'-';
const localCache=prefix+CACHE.slice(-10);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(localCache);
 await cache.addAll(CORE.map(path=>new Request(new URL(path,scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const old=(await caches.keys()).filter(key=>key!==localCache&&(key.startsWith(prefix)||
  (scope.pathname==='/'&&/^quiet-square-studio-[0-9a-f]{10}$/.test(key))));
 await Promise.all(old.map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request, url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(localCache);
  return await cache.match(request,{ignoreSearch:request.mode==='navigate'})||fetch(request);
 })());
});
