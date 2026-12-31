// Foco: funciona sin conexión. Cambia la versión cuando subas cambios para forzar la actualización.
const PREFIJO = 'foco-';
const CACHE = PREFIJO + 'v123';
const ARCHIVOS = ['./', './index.html', './fonts/jakarta-Light.woff2', './fonts/jakarta-Regular.woff2', './fonts/jakarta-Medium.woff2', './fonts/jakarta-SemiBold.woff2', './fonts/jakarta-Bold.woff2', './fonts/jakarta-ExtraBold.woff2', './manifest.json', './icon-180-v5.png', './icon-512-v5.png', './icon-maskable-512-v5.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache:'reload' })))).then(() => self.skipWaiting()));
});

// Solo se limpian las cachés antiguas de Foco; las de otras apps del mismo dominio no se tocan.
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => (k.startsWith(PREFIJO) && k !== CACHE) || k.startsWith('focofuentes-')).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function guardar(req, r) {
  if (r && r.ok && !new URL(req.url).search) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
  return r;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Google Apps Script y demás: siempre a la red

  // Documento: abre al instante con la copia guardada, haya buena señal, mala o ninguna. La versión nueva llega cuando
  // cambia este archivo (al subir CACHE): se descarga completa detrás y la app avisa. Sin copia, va a la red.
  if (req.mode === 'navigate') {
    const esApp = url.href.split(/[?#]/)[0] === self.registration.scope || url.pathname.endsWith('/index.html');
    e.respondWith((esApp ? caches.open(CACHE).then(c => c.match('./index.html')) : Promise.resolve()).then(r => r || fetch(req)).catch(() => caches.match('./index.html').then(r => r || Response.error())));
    return;
  }

  // Recursos (iconos, manifiesto): la copia guardada al instante y se actualiza en segundo plano.
  e.respondWith(
    caches.match(req, { ignoreSearch:true }).then(copia => {
      const red = fetch(req).then(r => guardar(req, r)).catch(() => copia || Response.error());
      return copia || red;
    })
  );
});

// Aviso «Planear el siguiente día» con Foco cerrado: revisión periódica (Chrome/Edge/Android con la app instalada).
// El navegador decide cuándo despertar al service worker, así que puede llegar con algo de retraso.
function ymdLocal(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'foco-plan') return;
  e.waitUntil((async () => {
    const cache = await caches.open('avisos-foco');
    const r = await cache.match('/__plan'); if (!r) return;
    const c = await r.json(); if (!c.on) return;
    const ahora = new Date(), hoy = ymdLocal(ahora), [h, m] = String(c.h || '20:00').split(':').map(Number);
    if (ahora.getHours() * 60 + ahora.getMinutes() < h * 60 + m) return;
    if ((c.ok || []).includes(hoy)) return;
    const v = await cache.match('/__visto'); if (v && (await v.text()) === hoy) return;
    const cs = await self.clients.matchAll({ type:'window' });
    if (cs.some(x => x.visibilityState === 'visible')) return;
    await cache.put('/__visto', new Response(hoy));
    await self.registration.showNotification((c.txt && c.txt[0]) || 'Planea tu siguiente día', { body:(c.txt && c.txt[1]) || '', tag:'foco-plan-' + hoy, icon:'icon-180-v5.png', badge:'icon-180-v5.png', data:{ url:self.registration.scope } });
  })());
});

// Tocar un aviso de Foco abre (o trae al frente) la app.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type:'window', includeUncontrolled:true }).then(cs => {
    const c = cs.find(x => 'focus' in x && x.url.startsWith(self.registration.scope)); // las otras apps del mismo dominio no cuentan
    return c ? c.focus() : self.clients.openWindow(url);
  }));
});
