self.addEventListener('push', (event) => {
    let payload = {
        title: 'Notifikasi Baru',
        body: 'Ada pembaruan masuk.',
        url: './',
        tag: 'default-notif',
        icon: './img/icon-192.png',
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
});