self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('FunFit',{body:e.data.text()})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
