// Offline-first app shell, refreshed in the background (stale-while-revalidate).
// User data lives in IndexedDB, never in this cache.
const CACHE = 'dailytasks-v5';
const SHELL = ['./', './index.html', './panchang.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const hit = await cache.match(e.request, { ignoreSearch: true });
      const net = fetch(e.request).then(res => {
        if (res && res.ok) cache.put(e.request, res.clone());
        return res;
      }).catch(() => hit || cache.match('./index.html'));
      return hit || net;
    })
  );
});

/* ---------- reminders (browser / installed PWA) ---------- */
// Tapping a reminder opens the app on that day.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const date = (e.notification.data && e.notification.data.date) || '';
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if ('focus' in w) { w.postMessage({ goto: date }); return w.focus(); }
    }
    return self.clients.openWindow('./' + (date ? '?date=' + date : ''));
  })());
});

// Best-effort background reminder. Chrome decides how often this actually runs (it may be much
// less often than requested); the Android app uses real OS alarms instead.
const idb = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const pad = n => String(n).padStart(2, '0');
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'task-reminder') return;
  e.waitUntil((async () => {
    const open = indexedDB.open('dailytasks');
    open.onupgradeneeded = () => open.transaction.abort(); // never create the app's DB from here
    let db; try { db = await idb(open); } catch (err) { return; }
    try {
      const metaRec = await idb(db.transaction('meta').objectStore('meta').get('rcfg'));
      const cfg = metaRec && metaRec.v;
      if (!cfg || !cfg.on) return;
      const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
      const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
      if (mins < toMin(cfg.from) || mins > toMin(cfg.to)) return;
      const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
      const list = await idb(db.transaction('tasks').objectStore('tasks').index('date').getAll(today));
      const pending = list.filter(t => !t.done);
      if (!pending.length && cfg.quiet) return;
      const title = pending.length ? `${pending.length} task${pending.length > 1 ? 's' : ''} pending today` : 'All done for today ✅';
      const body = pending.slice(0, 5).map(t => '• ' + t.title).join('\n') + (pending.length > 5 ? `\n+${pending.length - 5} more` : '');
      await self.registration.showNotification(title, { body: body || 'Anything else to add?', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'dt-periodic', data: { date: today } });
    } finally { db.close(); }
  })());
});
