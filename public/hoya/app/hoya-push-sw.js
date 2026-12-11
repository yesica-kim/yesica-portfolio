'use strict';
importScripts('./hoya-push-state.js');
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('push', event => {
  event.waitUntil(HoyaPushState.lock(async () => {
    if (!event.data) return;
    const message = event.data.json();
    const state = await HoyaPushState.read();
    if (!state || message.binding !== state.binding || message.type !== 'chat' ||
        !Number.isSafeInteger(message.messageId) || message.messageId <= state.through) return;
    await self.registration.showNotification(message.title || 'HOYA', {
      body: message.body,
      icon: new URL('./icons/Icon-192.png', self.location.href).href,
      tag: 'hoya-chat-' + message.binding + '-' + message.messageId,
      data: {binding: state.binding, messageId: message.messageId},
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
    if (client) {
      client.postMessage({type:'hoya-open-chat'});
      await client.focus();
    } else {
      app.searchParams.set('open','chat');
      await self.clients.openWindow(app.href);
    }
  })());
});
