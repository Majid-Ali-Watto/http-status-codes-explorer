const CACHE = 'status-codes-v2';

// Cache every page up front, so the whole site works offline after the first visit.
self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        const home = await (await fetch('/', { cache: 'reload' })).text();
        const pages = ['/', '/debug', ...new Set(home.match(/\/(status|compare)\/[\w-]+(?=")/g))];
        const assets = new Set();
        await Promise.all(pages.map(async (page) => {
            const response = await fetch(page, { cache: 'reload' });
            if (!response.ok) throw new Error(`${page}: ${response.status}`);
            for (const asset of (await response.clone().text()).match(/\/_next\/static\/[^"'\\ ]+/g)) assets.add(asset);
            await cache.put(page, response);
        }));
        await cache.addAll([...assets, '/manifest.webmanifest', '/icon-192.png']);
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        for (const name of await caches.keys()) if (name !== CACHE) await caches.delete(name);
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.origin !== location.origin) return;
    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        // Build files have hashed names, so a cached copy never goes stale. Everything else is network first.
        if (url.pathname.startsWith('/_next/static/')) {
            const hit = await cache.match(request);
            if (hit) return hit;
        }
        try {
            const response = await fetch(request);
            if (response.ok) await cache.put(request, response.clone()).catch(() => {});
            return response;
        } catch (error) {
            const hit = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
            if (hit) return hit;
            // Offline on a page that is not cached: go to the cached list.
            if (request.mode === 'navigate' && url.pathname !== '/') return Response.redirect('/');
            throw error;
        }
    })());
});
