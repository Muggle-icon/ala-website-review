'use strict';
// Only public static GETs belonging to this report. Publishing, the live
// text feed, other GitHub Pages projects and third-party sites bypass this.
const root = new URL('/ala-website-review/', self.location.origin).href;
const storage = caches.open('ala-review-public-v1').catch(() => null);
const get = async key => (await storage)?.match(key).catch(() => null);
const save = async (key, response) => (await storage)?.put(key, response).catch(() => {});
function asset(url) {
  return url.startsWith(root) &&
    /^images\/[a-z0-9_-]+\.(webp|png|jpg|svg)(\?v=\d+)?$/i.test(url.slice(root.length));
}
function valid(response, type) {
  return response.status === 200 && response.type === 'basic' && !response.redirected &&
    type.test(response.headers.get('Content-Type') || '');
}
async function completeReport(response) {
  if (!valid(response, /^text\/html\b/i)) return false;
  const text = await response.clone().text();
  return text.includes('id="released-copy"') && text.includes('data-source="editor.js"') &&
    text.trimEnd().endsWith('</html>');
}
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

// The initial document and some images arrive before the worker has control.
// Reuse the browser's HTTP cache without waiting for it on the rendering path.
self.addEventListener('message', event => {
  if (event.data?.type !== 'report-open' || !event.source?.url?.startsWith(root)) return;
  const prime = async key => {
    if (await get(key)) return;
    const page = key === root;
    const response = await fetch(key, {mode:'same-origin', priority:'low',
      cache:page ? 'force-cache' : 'only-if-cached'});
    if (page ? await completeReport(response) : valid(response, /^image\//i)) {
      await save(key, response);
    }
  };
  const urls = Array.isArray(event.data.images) ? event.data.images : [];
  const images = urls.filter(url => typeof url === 'string' && asset(url)).slice(0,40);
  event.waitUntil(Promise.allSettled([...new Set([root,...images])].map(prime)));
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  // A shared link can point to #market or directly to an ALA design.
  // Chrome includes that fragment on some navigation requests.
  const target = req.url.split('#', 1)[0];
  const page = req.mode === 'navigate' && (target === root || target === root+'index.html');
  if (!page && !(req.destination === 'image' && asset(req.url))) return;
  const key = page ? root : req.url;
  const cached = get(key);
  let store;
  const online = (async () => {
    try {
      if (!page && req.cache !== 'reload') {
        const image = await cached;
        if (image) return image;
      }
      const response = await fetch(req);
      if (response.status >= 500) return (await cached) || response;
      if (page) {
        if (await completeReport(response)) store = save(key,response.clone());
        else if (response.status === 200) return (await cached) || response;
      } else if (valid(response, /^image\//i)) {
        store = save(key,response.clone());
      }
      return response;
    } catch {
      return (await cached) || Response.error();
    }
  })();
  // Keep a slow refresh alive so the next visit gets the new edition.
  event.waitUntil(online.then(() => store));
  if (!page) return event.respondWith(online);
  const fallback = new Promise(resolve => setTimeout(() => {
    resolve(cached.then(hit => hit || online));
  }, 1200));
  event.respondWith(Promise.race([online, fallback]));
});
