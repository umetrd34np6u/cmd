self.addEventListener('push', (event) => {
    let payload = {
        title: 'Notifikasi Baru',
        body: 'Ada pembaruan masuk.',
        url: './'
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
            data: { url: payload.url }
        })
    );
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close(); 
});