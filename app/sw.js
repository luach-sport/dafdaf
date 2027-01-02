/* דפדף's offline copy for the web version and for iPhone (added to the home screen from Safari).
   The Android app never uses it. When the website is built, scripts/web-app.mjs writes the list of the
   app's files and a version made from their contents into VERSION and FILES below; a new version is
   downloaded in full in the background and only then replaces the old one, so the app always opens. */
const VERSION = "698cc07eb443";
const FILES = ["cap-runtime.js","css/base.css","css/chips.css","css/controls.css","css/home.css","css/layout.css","css/lists.css","css/misc.css","css/nav.css","css/shas.css","css/sheets.css","fonts/frank-ruhl-libre-hebrew-700-normal.woff2","fonts/frank-ruhl-libre-hebrew-900-normal.woff2","fonts/frank-ruhl-libre-latin-700-normal.woff2","fonts/frank-ruhl-libre-latin-900-normal.woff2","fonts/ibm-plex-sans-hebrew-hebrew-400-normal.woff2","fonts/ibm-plex-sans-hebrew-hebrew-500-normal.woff2","fonts/ibm-plex-sans-hebrew-hebrew-600-normal.woff2","fonts/ibm-plex-sans-hebrew-hebrew-700-normal.woff2","fonts/ibm-plex-sans-hebrew-latin-400-normal.woff2","fonts/ibm-plex-sans-hebrew-latin-500-normal.woff2","fonts/ibm-plex-sans-hebrew-latin-600-normal.woff2","fonts/ibm-plex-sans-hebrew-latin-700-normal.woff2","icon-180.png","icon-512.png","icon-maskable-512.png","icon.png","index.html","js/actions/feedback.js","js/actions/goal.js","js/actions/learn.js","js/actions/nav.js","js/actions/settings.js","js/app/events.js","js/app/start.js","js/core/config.js","js/core/dates.js","js/core/device.js","js/core/hebrew.js","js/core/helpers.js","js/core/http.js","js/core/icons.js","js/core/native.js","js/core/network.js","js/core/registry.js","js/core/shas.js","js/core/storage.js","js/data/backup.js","js/data/dafyomi.js","js/data/defaults.js","js/data/goal.js","js/data/marks.js","js/data/normalize.js","js/data/notes.js","js/data/periods.js","js/data/state.js","js/features/feedback-send.js","js/features/install-ios.js","js/features/reminders.js","js/features/share-app.js","js/features/siyum-image.js","js/features/updates.js","js/features/web-app.js","js/features/web-share.js","js/sheets/daf.js","js/sheets/feedback.js","js/sheets/goal.js","js/sheets/import.js","js/sheets/moment.js","js/sheets/pick.js","js/sheets/range.js","js/sheets/reminder.js","js/sheets/share-app.js","js/sheets/update.js","js/sheets/welcome.js","js/ui/render.js","js/ui/sheets.js","js/ui/theme.js","js/ui/toast.js","js/version.js","js/views/home.js","js/views/masechet.js","js/views/notes.js","js/views/parts.js","js/views/settings.js","js/views/shas.js","js/views/stats.js","logo.svg","manifest.webmanifest"];
const CACHE = 'dafdaf-' + VERSION;
const DEV = VERSION === 'dev';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    if (!DEV) {
      const cache = await caches.open(CACHE);
      // All or nothing: if one file fails, this version is not installed and the previous one keeps working.
      await cache.addAll(['./'].concat(FILES).map((f) => new Request(f, { cache: 'reload' })));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('dafdaf-') && n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Only the app's own files. Update checks and feedback go straight to the internet.
  if (url.origin !== self.location.origin || !url.pathname.startsWith(new URL('./', self.location).pathname)) return;
  event.respondWith(DEV ? fromNetwork(req) : fromCache(req));
});

async function fromCache(req) {
  const cache = await caches.open(CACHE);
  const key = req.mode === 'navigate' ? './' : req;
  const hit = await cache.match(key, { ignoreSearch: true });
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok && res.type === 'basic') cache.put(req, res.clone());
    return res;
  } catch (e) {
    return Response.error();
  }
}

async function fromNetwork(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res.ok && res.type === 'basic') cache.put(req, res.clone());
    return res;
  } catch (e) {
    return (await cache.match(req, { ignoreSearch: true })) || Response.error();
  }
}
