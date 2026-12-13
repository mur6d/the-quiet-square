// Run with Node 20+ after changing application files.
const fs = require('node:fs'),
  path = require('node:path'),
  crypto = require('node:crypto');
const root = path.join(__dirname, '..');
const files = fs
  .readdirSync(root, { recursive: true })
  .map((p) => p.replaceAll('\\', '/'))
  .filter(
    (p) =>
      (['LICENSE', 'THIRD_PARTY.md'].includes(p) ||
        /^(?:(?:vendor|icons|assets)\/.*)?[^/]+\.(js|css|html|svg|woff2|png|webmanifest)$/.test(p)) &&
      p !== 'service-worker.js',
  )
  .map((p) => './' + p)
  .sort();
const hash = crypto.createHash('sha256');
for (const file of files) hash.update(file).update(fs.readFileSync(path.join(root, file)));
const rev = hash.digest('hex').slice(0, 10);
const output = `// Generated with tools/cache.cjs
const CACHE='quiet-square-studio-${rev}';
const CORE=${JSON.stringify(['./', ...files], null, 2)};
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
`;
const file = path.join(root, 'service-worker.js');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(file, 'utf8') !== output)
    throw Error('Run node tools/cache.cjs to refresh the offline assets.');
} else fs.writeFileSync(file, output);
console.log('Offline revision', rev, files.length + 1, 'cached locations.');
