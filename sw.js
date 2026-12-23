const CACHE = 'nosotros-v1';

const ARCHIVOS = [
  // html
  './',
  './index.html',
  './fotos.html',
  './carta.html',
  './frasco.html',
  './historia.html',
  './planes.html',
  './razones.html',
  './rompecabezas.html',

  // css
  './estilos.css',
  './fotos.css',
  './frasco.css',
  './historia.css',
  './planes.css',
  './razones.css',
  './carta.css',
  './rompecabezas.css',


  // img
  './img/01.jpg',
  './img/02.jpg',
  './img/03.jpg',
  './img/04.jpg',
  './img/06.jpg',
  './img/08.jpg',
  './img/09.jpg',
  './img/10.jpg',
  './img/icono-192.png',
  './img/icono-512.png',
  './img/romp.jpg',
  './img/portda.jpg',


  // js
  './pwa.js',
  './manifest.json',
  './carta.js',
  './fotos.js',
  './frasco.js',
  './historia.js',
  './planes.js',
  './razones.js',
  './rompecabezas.js',
  './script.js'
 
];

// Guarda todo al instalar; si falta un archivo, sigue con los demás
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => Promise.allSettled(ARCHIVOS.map(a => c.add(a))))
  );
  self.skipWaiting();
});

// Borra las versiones viejas
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(claves =>
      Promise.all(claves.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Primero lo guardado (rápido); se actualiza en segundo plano
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  const red = fetch(e.request).then(async res => {
    if (res.status === 200) {
      const copia = res.clone();
      const cache = await caches.open(CACHE);
      await cache.put(e.request, copia);
    }
    return res;
  });
  e.waitUntil(red.catch(() => {}));

  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(guardado => {
      if (!guardado) return red;
      // Netlify puede redirigir las páginas .html; esto evita que fallen
      return guardado.redirected
        ? new Response(guardado.body, { status: guardado.status, headers: guardado.headers })
        : guardado;
    })
  );
});