/* Xocial service worker — Web Push v91 (إشعارات المكالمات والرسايل على شريط الموبايل) */
function xTarget(u){
  var base=self.registration.scope;
  try{
    u=String(u||'./');
    var bp=new URL(base).pathname;
    if(u.indexOf(bp)===0)u=new URL(u,base).href;
    else if(u.charAt(0)==='/'&&u.charAt(1)!=='/')u='./'+u.replace(/^\/+/,'');
    var t=new URL(u,base);
    if(t.origin!==new URL(base).origin)return base;
    return t.href;
  }catch(x){return base}
}
function b64u(s){
  var b=new TextEncoder().encode(s),t='';
  for(var i=0;i<b.length;i++)t+=String.fromCharCode(b[i]);
  return btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
self.addEventListener('install',function(e){self.skipWaiting();try{e.waitUntil(caches.open('xoc-v249').then(function(c){return c.addAll(['./fonts/plex-arabic-400.woff2','./fonts/plex-arabic-700.woff2','./fonts/plex-latin-400.woff2','./fonts/plex-latin-700.woff2']).catch(function(){})}))}catch(x){}});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!=='xoc-v249'}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
/* كاش: الخطوط من الكاش، والصفحة من الكاش مع تحديث في الخلفية */
var CACHE='xoc-v249';
var PRE=['./fonts/plex-arabic-400.woff2','./fonts/plex-arabic-700.woff2','./fonts/plex-latin-400.woff2','./fonts/plex-latin-700.woff2'];
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url;
  try{url=new URL(req.url)}catch(x){return}
  if(url.origin!==self.location.origin)return;
  if(url.pathname.indexOf('/api/')>=0)return;
  var isAsset=/\.(woff2|png|jpg|jpeg|webp|svg|ico|mp3)$/i.test(url.pathname);
  if(isAsset){
    e.respondWith(caches.open(CACHE).then(function(c){
      return c.match(req).then(function(hit){
        if(hit)return hit;
        return fetch(req).then(function(res){try{if(res&&res.ok)c.put(req,res.clone())}catch(x){}return res});
      });
    }));
    return;
  }
  if(req.mode==='navigate'){
    /* الشبكة الأول (عشان المستخدم يشوف آخر نسخة فورًا)، والكاش لو النت وقع */
    e.respondWith(fetch(req,{cache:'no-cache'}).then(function(res){
      if(res&&res.ok){try{caches.open(CACHE).then(function(c){c.put(req,res.clone())})}catch(x){}}
      return res;
    }).catch(function(){
      return caches.open(CACHE).then(function(c){return c.match(req,{ignoreSearch:true})}).then(function(hit){return hit||caches.match('./index.html')});
    }));
  }
});
self.addEventListener('push',function(e){
  var d={};
  try{d=e.data?e.data.json():{}}catch(x){try{d={body:e.data.text()}}catch(x2){}}
  var call=d.type==='call';
  var pl={t:d.type||'',f:d.from||'',c:d.cid||'',p:d.pid||'',m:d.cmid||''};
  var url='./#n='+b64u(JSON.stringify(pl));
  var opts={
    body:d.body||'عندك جديد على اكسوشيال',
    icon:'icons/icon-192.png',
    badge:'icons/icon-192.png',
    dir:'rtl',lang:'ar',
    tag:d.tag||(call?'call-x':'xocial'),
    renotify:true,
    requireInteraction:!!call,
    vibrate:call?[700,500,700,500,700,500,700]:[150,90,150],
    data:{url:url}
  };
  if(call)opts.actions=[{action:'answer',title:'رد'}];
  e.waitUntil(self.registration.showNotification(d.title||'Xocial',opts));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  var u=xTarget(e.notification.data&&e.notification.data.url);
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    for(var i=0;i<cs.length;i++){
      if('focus' in cs[i]){
        try{cs[i].navigate(u).catch(function(){})}catch(x){}
        return cs[i].focus();
      }
    }
    return self.clients.openWindow(u);
  }));
});
/* لو المتصفح جدّد الاشتراك لوحده، نطلب من الصفحة تحفظه من جديد */
self.addEventListener('pushsubscriptionchange',function(e){
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    cs.forEach(function(c){try{c.postMessage({xpush:'resub'})}catch(x){}});
  }));
});
