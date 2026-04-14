// Budget Tracker — Service Worker v2
// Letakkan file ini SATU FOLDER dengan index.html

self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));

self.addEventListener('notificationclick', e => {
  e.notification.close();
  // Ambil URL dari data notif, atau pakai scope SW (folder app)
  const targetUrl = (e.notification.data && e.notification.data.url)
    ? e.notification.data.url
    : self.registration.scope;

  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      // Cek kalau tab app sudah terbuka — fokus saja
      for (const c of list) {
        if (c.url.startsWith(self.registration.scope)) {
          return c.focus();
        }
      }
      // Buka tab baru ke URL app
      return clients.openWindow(targetUrl);
    })
  );
});
