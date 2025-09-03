const CACHE_NAME = 'fashion-hub-cache-v12-final-photos';
const urlsToCache = [
    '.',
    'index.html',
    'base.css',
    'header.css',
    'main.css',
    'components.css',
    'modals.css',
    'responsive.css',
    'app.js',
    'data/photos.js',
    'data/photo-data/casual.js',
    'data/photo-data/formal.js',
    'data/photo-data/streetwear.js',
    'ui/gallery.js',
    'ui/profile.js',
    'ui/theme.js',
    'ui/effects.js',
    'core/events.js',
    'core/modal-controller.js',
    'core/pwa.js',
    'store.js',
    'manifest.json',
    'icon-192x192.png',
    'icon-512x512.png',
    '20250823_090728.jpg',
    '1754689281560.jpg',
    '1754689372015.jpg',
    '1745506778968.jpg',
    '1746708109200.jpg',
    '1745506815273.jpg',
    '1746152737947.jpg',
    '1754689476602.jpg',
    '1746152717882.jpg',
    '1746152741033.jpg',
    '1746152721939.jpg',
    '1746152751175.jpg',
    '1746152747754.jpg',
    '1746152717882 (1).jpg',
    '1746152737947 (1).jpg',
    '1754689548196.jpg',
    '1745517514873.jpg',
    '1745856334210.jpg',
    '1745517503304.jpg',
    '1745549329480.jpg',
    '1745517519559.jpg',
    '1745517534697.jpg',
    '1745517505340.jpg',
    '1745517511566.jpg',
    '1745511359719.jpg',
    '1754710125137.jpg',
    '1754710537159.jpg',
    '1754708993830.jpg',
    '1754708952183.jpg',
    '1754708981938.jpg',
    '1754710155600.jpg',
    '1754708963909.jpg',
    '1754708957413.jpg',
    '1754708975181.jpg',
    '1754708945479.jpg',
    '1754710540594.jpg',
    '1754710168833.jpg',
    '1754709006115.jpg',
    '1754708990185.jpg',
    '1754802085188.jpg',
    'Picsart_25-08-10_07-51-05-685.jpg',
    '1754802239861.jpg',
    'Picsart_25-08-10_07-52-34-215.jpg',
    '1754801872202.jpg',
    '1754800877177.jpg',
    '1754802069138.jpg',
    '1754802083404.jpg',
    '1754802220955.jpg',
    'Picsart_25-08-10_08-06-56-926.jpg',
    '1754802074025.jpg',
    '1754802225655.jpg',
    '1754802235813.jpg',
    '1754802263296.jpg',
    '1755951156235.jpg',
    '1755951136752.jpg',
    '1755925370749.jpg',
    '1755660820824.jpg',
    '1755925400271.jpg',
    '1755925888733.jpg',
    '1755890208051.jpg',
    '1755660823896.jpg',
    '1755890252785.jpg',
    '1755384403325.jpg',
    '1755662306711.jpg',
    '1755890251188.jpg',
    '1755384391923.jpg',
    '1755951166447.jpg',
    '1755926914476.jpg',
    '1755659887904.jpg',
    '1755921383983.jpg',
    '1755910565015.jpg',
    '1755659866143.jpg',
    '1755660828198.jpg',
    '1755660257677.jpg',
    '1755384408666.jpg',
    '1756000104026.jpg',
    '1756000100010.jpg',
    '1755384431451.jpg',
    '1755384429691.jpg',
    '1755384422838.jpg',
    '1755384424513.jpg',
    '1754710159068.jpg',
    '1745517500127.jpg',
    '1756000107753.jpg',
    '1756000125470.jpg',
    '1756000110490.jpg',
    '1756852184905.jpg',
    '1756852169543.jpg',
    '1756852175521.jpg',
    '1756706551814.jpg',
    '1756852047129.jpg',
    '1756706725389.jpg',
    '1756706573989.jpg',
    '1756706529825.jpg',
    '1756192018889.jpg',
    '1756193287953.jpg',
    '1756507575915.jpg',
    '1756443291525.jpg',
    '1756193298499.jpg',
    '1756193290455.jpg',
    '1756685998033.jpg',
    '1756504213745.jpg',
    '1756193303826.jpg',
    '1756442546311.jpg',
    '1756193716833.jpg',
    '1756193728872.jpg',
    '1756507548625.jpg',
    '1756706414490.jpg',
    '1756706398973.jpg',
    '1756706584301.jpg',
    '1756706445039.jpg'
];

self.addEventListener('install', event => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Cache hit - return response
                if (response) {
                    return response;
                }

                // Clone the request because it's a stream and can only be consumed once.
                const fetchRequest = event.request.clone();

                return fetch(fetchRequest).then(
                    response => {
                        // Check if we received a valid response
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }

                        // Clone the response because it's also a stream.
                        const responseToCache = response.clone();

                        caches.open(CACHE_NAME)
                            .then(cache => {
                                cache.put(event.request, responseToCache);
                            });

                        return response;
                    }
                );
            })
    );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});