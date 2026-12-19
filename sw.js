// generato da build_telefono.py: non modificare a mano
const V = 'et-20261219-163455';
const FILES = [
"./",
"app.js",
"context.js",
"curriculum.js",
"data.js",
"data_a1.js",
"data_extra.js",
"data_fa.js",
"data_more.js",
"data_plus.js",
"grammar.js",
"i18n_fa.js",
"icon-180.png",
"icon-192.png",
"icon-512.png",
"icon-logo-192.png",
"icon-logo-512.png",
"icon.png",
"index.html",
"lang_es.js",
"lang_fr.js",
"manifest.webmanifest",
"practice.js",
"readings.js",
"style.css",
"test_bank.js"
];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== 'et-share').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method === 'POST' && u.pathname.endsWith('/share')) {   // "Condividi > English Together" su Android
    e.respondWith((async () => {
      const fd = await e.request.formData(); const f = fd.get('file');
      const txt = f && typeof f !== 'string' ? await f.text() : [fd.get('title'), fd.get('text')].filter(Boolean).join('\n');
      await (await caches.open('et-share')).put('shared', new Response(txt));
      return Response.redirect(new URL('./index.html?shared=1', self.registration.scope).href, 303);
    })());
    return;
  }
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
