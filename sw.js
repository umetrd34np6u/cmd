self.addEventListener('push', (event) => {
    let payload = {
        title: 'Notifikasi Baru',
        body: 'Ada pembaruan masuk.',
        url: './',
        tag: 'default-notif',
        icon: './img/icon-512.png',
        badge: './img/icon-192.png'
    };

    if (event.data) {
        try {
            const parsed = event.data.json();
            payload = { ...payload, ...parsed };
        } catch (_) {
            payload.body = event.data.text();
        }
    }

    event.waitUntil(
        self.registration.showNotification(payload.title, {
            body: payload.body,
            icon: payload.icon,
            badge: payload.badge,
            tag: payload.tag,
            renotify: true,
            data: { url: payload.url }
        })
    );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const targetUrl = 'https://www.kompas.com';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // Cari tab milik origin yang sama (atau tab jendela pertama yang aktif)
      for (const client of clientList) {
        if ('focus' in client) {
          return client.focus().then((focusedClient) => {
            if ('navigate' in focusedClient && focusedClient.url !== targetUrl) {
              return focusedClient.navigate(targetUrl);
            }
            return focusedClient;
          });
        }
      }

      // Fallback jika belum ada tab yang terbuka sama sekali
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});