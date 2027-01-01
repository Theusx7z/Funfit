self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>{
  let d={};
  try{d=e.data.json()}catch{d={body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||d.titulo||'FunFit',{
    body:d.body||d.corpo||d.texto||d.msg||'Você tem novidade no FunFit.',icon:'icone-180.png',data:d.url||''}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const h=e.notification.data||'';
  e.waitUntil(clients.matchAll({type:'window'}).then(l=>{
    if(!l.length)return clients.openWindow('./'+h);
    l[0].postMessage(h);return l[0].focus()}));
});
