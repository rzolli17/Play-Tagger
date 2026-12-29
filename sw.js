// Lets the app open with no signal, or a very weak one, after it has been opened once online.
// Each time the app opens, it tries to download the newest files for a few seconds. All files are
// saved together or not at all, so a page never runs with a mismatched matcher.
const CACHE = 'play-tagger';
// Each file, with text that proves the download is really ours.
const MARKS = { './': 'src="matcher.js"', './matcher.js': 'root.Matcher = api' };
const FILES = Object.keys(MARKS);
const WAIT_MS = 3000;

async function refresh(signal) {
  const fresh = await Promise.all(FILES.map(async f => {
    const res = await fetch(f, { cache: 'no-cache', signal });
    const copy = res.clone();
    const text = await res.text(); // wait for the whole file
    // A stadium Wi-Fi sign-in page must never replace the app.
    if (!res.ok || res.redirected || !text.includes(MARKS[f])) throw new Error('Could not download ' + f);
    return [f, copy];
  }));
  if (signal && signal.aborted) throw new Error('Too slow');
  const cache = await caches.open(CACHE);
  await Promise.all(fresh.map(([f, res]) => cache.put(f, res)));
}

async function openApp(request) {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), WAIT_MS);
  try { await refresh(stop.signal); } catch {} finally { clearTimeout(timer); }
  return (await saved('./')) || fetch(request);
}

async function saved(file) {
  return (await caches.open(CACHE)).match(file);
}

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(refresh()); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const { origin, pathname } = new URL(request.url);
  const home = new URL('./', self.location).pathname;
  if (origin !== self.location.origin) return;
  if (request.mode === 'navigate' && (pathname === home || pathname === home + 'index.html')) e.respondWith(openApp(request));
  else if (pathname === home + 'matcher.js') e.respondWith(saved('./matcher.js').then(r => r || fetch(request)));
});
