// Foco: funciona sin conexión. Cambia la versión cuando subas cambios para forzar la actualización.
const PREFIJO = 'foco-';
const CACHE = PREFIJO + 'v81';
const ARCHIVOS = ['./', './index.html', './fonts/instrument-sans.woff2', './fonts/newsreader.woff2', './fonts/ibm-plex-mono-400.woff2', './fonts/ibm-plex-mono-500.woff2', './manifest.json', './icon-180-v4.png', './icon-512-v4.png', './icon-maskable-512-v4.png'];
const ESPERA_RED = 3500; // con red lenta, después de esto se usa la copia guardada

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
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

  // Documento: primero la red para recibir actualizaciones, pero sin esperar indefinidamente.
  if (req.mode === 'navigate') {
    e.respondWith(new Promise(resolve => {
      let listo = false;
      const usarCopia = () => caches.match(req, { ignoreSearch:true })
        .then(r => r || caches.match('./index.html'))
        .then(r => { if (!listo && r) { listo = true; resolve(r); } return r; });
      const t = setTimeout(usarCopia, ESPERA_RED);
      fetch(req)
        .then(r => { clearTimeout(t); guardar(req, r); if (!listo) { listo = true; resolve(r); } })
        .catch(() => { clearTimeout(t); usarCopia().then(r => { if (!listo) { listo = true; resolve(r || Response.error()); } }); });
    }));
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
    await self.registration.showNotification('Planea tu siguiente día', { body:'Toca «Cerrar el día» en Hoy: acomoda lo pendiente y elige con qué empiezas mañana.', tag:'foco-plan-' + hoy, icon:'icon-180-v4.png', badge:'icon-180-v4.png', data:{ url:self.registration.scope } });
  })());
});

// Tocar un aviso de Foco abre (o trae al frente) la app.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type:'window', includeUncontrolled:true }).then(cs => {
    const c = cs.find(x => 'focus' in x);
    return c ? c.focus() : self.clients.openWindow(url);
  }));
});
