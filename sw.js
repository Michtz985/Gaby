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

// Primero internet (para ver tus cambios); sin conexión, lo guardado
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.status === 200) {
          const copia = res.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia)));
        }
        return res;
      })
      .catch(async () =>
        (await caches.match(e.request, { ignoreSearch: true })) || Response.error()
      )
  );
});