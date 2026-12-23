self.addEventListener('push',function(e){
 var d={};try{d=e.data.json()}catch(_){d={title:'LOYAL CUSTOMERS',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'LOYAL CUSTOMERS',{body:d.body||'',icon:'/icon-192.png',badge:'/icon-192.png',data:{url:d.url||'/'}}));
});
self.addEventListener('notificationclick',function(e){
 e.notification.close();
 var url=(e.notification.data&&e.notification.data.url)||'/';
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
  for(var i=0;i<cs.length;i++){if('focus' in cs[i]){cs[i].navigate(url);return cs[i].focus()}}
  return clients.openWindow(url);
 }));
});
