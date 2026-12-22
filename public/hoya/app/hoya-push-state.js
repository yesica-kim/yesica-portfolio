// Both the page and its background worker use the same account binding.
const HoyaPushState = (() => {
  const cacheName = 'hoya-web-push-v1';
  const key = new URL('/hoya/app/push-binding', self.location.origin).href;
  return {
    async read() {
      const cache = await caches.open(cacheName);
      const response = await cache.match(key);
      return response ? response.json() : null;
    },
    async write(state) {
      const cache = await caches.open(cacheName);
      if (state) await cache.put(key, new Response(JSON.stringify(state)));
      else await cache.delete(key);
    },
    lock(task) { return navigator.locks.request(cacheName, task); },
    async close(registration, binding, through = Infinity) {
      if (!registration) return;
      for (const item of await registration.getNotifications()) {
        if (item.data?.binding === binding && (through === Infinity || item.data.messageId <= through)) item.close();
      }
    },
  };
})();
