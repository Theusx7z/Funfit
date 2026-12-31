self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('FunFit',{body:e.data?e.data.text():'Bora treinar!',icon:'icone-180.png'})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
