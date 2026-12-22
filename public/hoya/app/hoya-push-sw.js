'use strict';
importScripts('./hoya-push-state.js');
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('push', event => {
  event.waitUntil(HoyaPushState.lock(async () => {
    if (!event.data) return;
    const message = event.data.json();
    const state = await HoyaPushState.read();
    if (!state || message.binding !== state.binding) return;
    const login = message.type === 'account_login';
    const action = message.type+':'+message.target;
    const extra = /^(reaction:\d+|sticker:[a-f0-9-]{36})$/.test(action);
    if(extra){
      if(message.recipientId!==state.owner)return;
    } else if (login) {
      if (message.recipientId !== state.owner || !/^[a-f0-9-]{36}$/.test(message.target)) return;
    } else if (message.type !== 'chat' || !Number.isSafeInteger(message.messageId) || message.messageId <= state.through) return;
    await self.registration.showNotification(message.title || 'HOYA', {
      body: message.body,
      icon: new URL('./icons/Icon-192.png', self.location.href).href,
      tag: extra?'hoya-'+action:login ? 'hoya-login-' + message.target : 'hoya-chat-' + message.binding + '-' + message.messageId,
      data: extra?{binding:state.binding,action}:login ? {binding:state.binding, target:message.target} : {binding: state.binding, messageId: message.messageId},
    });
  }));
});
self.addEventListener('notificationclick', event => {
  const binding = event.notification.data?.binding;
  event.notification.close();
  event.waitUntil((async () => {
    if (!binding || (await HoyaPushState.read())?.binding !== binding) return;
    const app = new URL('./index.html', self.location.href);
    const base = new URL('.', app).pathname;
    const windows = await self.clients.matchAll({type:'window', includeUncontrolled:true});
    const client = windows.find(c => {
      const url = new URL(c.url);
      return url.origin === app.origin && [base,base.slice(0,-1),app.pathname].includes(url.pathname);
    });
    const {target,action}=event.notification.data;
    if (client) {
      client.postMessage(action?{type:'hoya-open-jjal',action}:target ? {type:'hoya-open-login',target} : {type:'hoya-open-chat'});
      await client.focus();
    } else {
      if(action)app.hash=action;
      else if (target) app.hash = 'login='+target;
      else app.searchParams.set('open','chat');
      await self.clients.openWindow(app.href);
    }
  })());
});
