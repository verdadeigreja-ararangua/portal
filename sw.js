/* Portal Verdade Igreja: app instalável.
   Guarda o visual do Portal no aparelho para abrir na hora.
   A cada atualização, mude VERSAO aqui, em shim.js (PV_VERSAO) e em novidades.json:
   cada aparelho recebe o aviso "Nova atualização" e só atualiza quando a pessoa tocar em "Atualizar agora". */
const VERSAO = '1.40';
const CACHE = 'portal-' + VERSAO;
const BASE = new URL('./', self.location).href;
const SHELL = ['./', 'index.html', 'shim.js?v=44', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(async () => {
    // primeira instalação neste aparelho: já vale; nas próximas, espera a pessoa autorizar
    const ks = await caches.keys();
    if (!ks.some(k => k.startsWith('portal-') && k !== CACHE)) self.skipWaiting();
  }));
});
self.addEventListener('message', e => { if (e.data === 'atualizar') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const CDN = ['https://cdn.jsdelivr.net/', 'https://fonts.googleapis.com/', 'https://fonts.gstatic.com/'];
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = r.url;
  if (u.includes('novidades.json') || u.endsWith('/sw.js')) return; // sempre da internet
  const nosso = u.startsWith(BASE), cdn = CDN.some(c => u.startsWith(c));
  if (!nosso && !cdn) return; // banco de dados e login não passam por aqui
  e.respondWith(caches.open(CACHE).then(async c => {
    const chave = r.mode === 'navigate' ? 'index.html' : r;
    const tem = await c.match(chave, { ignoreSearch: r.mode === 'navigate' });
    if (tem) return tem; // abre na hora com o que está no aparelho
    try {
      const resp = await fetch(r);
      if (resp && (resp.ok || resp.type === 'opaque')) c.put(r, resp.clone());
      return resp;
    } catch (x) {
      return (await c.match('index.html')) || Response.error();
    }
  }));
});

/* notificações no celular: mostra a mensagem e, ao tocar, abre o Portal */
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { titulo: e.data ? e.data.text() : 'Nova mensagem' }; }
  e.waitUntil(self.registration.showNotification(d.titulo || 'Portal Verdade Igreja', { body: d.texto || 'Você tem uma nova mensagem no Portal.', icon: 'icone-192.png', badge: 'icone-192.png', data: { url: d.url || BASE }, tag: 'pv-msg', renotify: true }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const alvo = (e.notification.data && e.notification.data.url) ? new URL(e.notification.data.url, self.location.origin).href : BASE;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { for (const c of cs) { if (c.url.startsWith(BASE) && 'focus' in c) return c.focus(); } return self.clients.openWindow(alvo); }));
});
