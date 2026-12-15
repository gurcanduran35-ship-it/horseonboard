// At Gitsin — uygulama kapalıyken bildirim (Web Push) service worker'ı.
// Sunucu (Supabase Edge Function: send-push) şu biçimde veri gönderir:
//   { "title": "...", "body": "...", "url": "/" }

// horseonboard.com'da uygulama /app/ altında; kök adres tanıtım sayfası. Bildirim bağlantısını uygulamaya yönlendir.
const HOB = self.location.hostname.indexOf('horseonboard') >= 0;
function appUrl(u) {
  if (!HOB) return u;
  try {
    const x = new URL(u, self.location.origin);
    if (x.origin === self.location.origin && x.pathname === '/') x.pathname = '/app/';
    return x.href;
  } catch (_) { return u; }
}

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (_) {
    data = { body: event.data ? event.data.text() : '' };
  }
  event.waitUntil(
    self.registration.showNotification(data.title || (HOB ? 'Horse On Board' : 'At Gitsin'), {
      body: data.body || '',
      icon: 'icons/Icon-192.png',
      badge: 'icons/Icon-192.png',
      tag: data.tag || undefined,
      data: { url: data.url || '/' },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = appUrl((event.notification.data && event.notification.data.url) || '/');
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ('focus' in client) {
          // Belirli bir ilana yönlendiren bildirimde (?ilan=...) açık pencereyi o adrese götür
          if (url !== appUrl('/') && 'navigate' in client) {
            return client.focus().then((c) => (c || client).navigate(url));
          }
          return client.focus();
        }
      }
      return self.clients.openWindow(url);
    })
  );
});
