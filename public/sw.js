const CACHE_NAME = 'swipe-cards-v4';
const OFFLINE_URL = '/offline.html';
const APP_SHELL_URL = '/';

// Static assets to cache on install - these MUST be static files
const PRECACHE_ASSETS = [
  '/offline.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/apple-touch-icon.png',
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('[SW] Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching offline page and assets');
        return cache.addAll(PRECACHE_ASSETS);
      })
      .then(() => {
        console.log('[SW] Install complete');
      })
      .catch((err) => {
        console.error('[SW] Install failed:', err);
      })
  );
  // Activate immediately
  self.skipWaiting();
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => {
            console.log('[SW] Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    })
  );
  // Take control of all pages immediately
  self.clients.claim();
});

// Fetch event - network first with offline fallback
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') return;

  // Skip chrome-extension, data URLs, etc.
  const url = new URL(event.request.url);
  if (!url.protocol.startsWith('http')) return;

  // Handle navigation requests (HTML pages)
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          // Cache successful navigation responses
          if (response.ok) {
            const responseClone = response.clone();
            const shellClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
              // Keep a last-known-good app shell
              if (url.pathname === '/') {
                cache.put(APP_SHELL_URL, shellClone);
              }
            });
          }
          return response;
        })
        .catch((error) => {
          console.log('[SW] Navigation failed, using cache/offline:', error);
          // Network failed - try cached page, then app shell, then offline
          return caches.match(event.request).then((cachedResponse) => {
            if (cachedResponse) return cachedResponse;
            return caches.match(APP_SHELL_URL);
          }).then((shellResponse) => {
            if (shellResponse) return shellResponse;
            return caches.match(OFFLINE_URL);
          }).then((offlineResponse) => {
            if (offlineResponse) return offlineResponse;
            // Last resort - basic offline response
            return new Response(
              '<html><body><h1>Offline</h1><p>Please check your connection.</p></body></html>',
              { headers: { 'Content-Type': 'text/html' } }
            );
          });
        })
    );
    return;
  }

  // Handle other requests (assets, images, etc.)
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Return cached version
        return cachedResponse;
      }
      
      // Try network
      return fetch(event.request)
        .then((response) => {
          // Cache successful responses for static assets
          if (response.ok && url.pathname.match(/\.(js|css|png|jpg|jpeg|svg|ico|woff|woff2)$/)) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          // Return empty response for failed non-navigation requests
          return new Response('', { status: 503 });
        });
    })
  );
});

// Listen for messages
self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
  }
});
