self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'彧禮獨旅',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'彧禮獨旅',{body:d.body||'',tag:d.tag,renotify:true,requireInteraction:!!d.urgent,icon:'icon-192.png',badge:'icon-192.png',vibrate:d.urgent?[500,200,500,200,500]:[200],data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL(e.notification.data?.url||'./',self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.navigate(url);return c.focus()}}return self.clients.openWindow(url)}))});
