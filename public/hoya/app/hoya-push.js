'use strict';
(() => {
  const scope = new URL('./push-channel/',document.baseURI).href;
  const worker = new URL('./hoya-push-sw.js',document.baseURI).href;
  const supported = window.isSecureContext && 'serviceWorker' in navigator &&
    'PushManager' in window && 'Notification' in window && 'locks' in navigator && 'caches' in window;
  let onChat;
  const locationUrl = new URL(location.href);
  let pendingChat = locationUrl.searchParams.get('open') === 'chat';
  let pendingLogin = /^#login=([a-f0-9-]{36})$/.exec(locationUrl.hash)?.[1] || '';
  let pendingJjal = /^#(reaction:\d+|sticker:[a-f0-9-]{36})$/.exec(locationUrl.hash)?.[1] || '';
  if (pendingLogin || pendingJjal) locationUrl.hash = '';
  window.hoyaPushTakeJjal = () => {const result=pendingJjal; pendingJjal='';return result;};
  if (pendingChat || pendingLogin || pendingJjal) {
    locationUrl.searchParams.delete('open');
    history.replaceState(history.state,'',locationUrl);
  }
  navigator.serviceWorker?.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source?.scriptURL !== worker) return;
    if(event.data?.type==='hoya-open-jjal' && /^(reaction:\d+|sticker:[a-f0-9-]{36})$/.test(event.data.action)){
      pendingChat=false;pendingLogin='';pendingJjal=event.data.action;
    } else if (event.data?.type === 'hoya-open-login' && /^[a-f0-9-]{36}$/.test(event.data.target)) {
      pendingChat = false;
      pendingLogin = event.data.target;
    } else if (event.data?.type === 'hoya-open-chat') {
      pendingChat = true;
      pendingLogin = '';
    } else return;
    onChat?.();
  });
  window.hoyaPushListen = callback => { onChat = callback; };
  window.hoyaPushTakeLogin = () => {
    const result = pendingLogin;
    pendingLogin = '';
    return result;
  };
  window.hoyaPushTakeChat = () => {
    const result = pendingChat;
    pendingChat = false;
    return result;
  };
  async function registration(create) {
    const existing = await navigator.serviceWorker.getRegistration(scope);
    if (!create) return existing?.scope === scope ? existing : null;
    const reg = await navigator.serviceWorker.register(worker,{scope,updateViaCache:'none'});
    if (reg.active) return reg;
    const sw = reg.installing || reg.waiting;
    if (!sw) throw new Error('inactive-worker');
    await new Promise((resolve,reject) => {
      const end = () => { clearTimeout(timer); sw.removeEventListener('statechange',check); };
      const check = () => {
        if (sw.state === 'activated') { end(); resolve(); }
        if (sw.state === 'redundant') { end(); reject(new Error('inactive-worker')); }
      };
      const timer = setTimeout(() => { end(); reject(new Error('inactive-worker')); },12000);
      sw.addEventListener('statechange',check);
      check();
    });
    return reg;
  }
  async function request(base,token,method,data) {
    const r = await fetch(base+'/push/web',{
      method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
      body:data ? JSON.stringify(data) : undefined, cache:'no-store',
      signal:AbortSignal.timeout(12000),
    });
    if (!r.ok) throw new Error('registration-failed');
    return r.json();
  }
  async function sessionTag(token) {
    const digest = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));
    return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
  }
  function applicationKey(value) {
    return Uint8Array.from(atob(value.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  }
  window.hoyaPushCommand = async (action,base,token,owner,through) => {
    if (!supported) return 'unsupported';
    // Browser permission must be requested within the actual switch click.
    try {
      if (action === 'enable' && Notification.permission !== 'granted') {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') return permission === 'denied' ? 'denied' : 'off';
      }
      return await HoyaPushState.lock(async () => {
        const state = await HoyaPushState.read();
        const session = await sessionTag(token);
        const mine = state?.owner === owner && state.session === session;
        if (action === 'read') {
          if (mine && through > state.through) {
            await HoyaPushState.write({...state,through});
            await HoyaPushState.close(await registration(false),state.binding,through);
          }
          return 'ok';
        }
        if (action === 'disable' || action === 'logout') {
          if (mine) {
            await HoyaPushState.write(null);
            const reg = await registration(false);
            await HoyaPushState.close(reg,state.binding);
            const sub = await reg?.pushManager.getSubscription();
            if (sub) await sub.unsubscribe().catch(()=>false);
          }
          if (action === 'disable') await request(base,token,'DELETE');
          return 'off';
        }
        if (Notification.permission === 'denied') return 'denied';
        if (action !== 'enable' && (state?.owner !== owner || Notification.permission !== 'granted')) return 'off';
        const reg = await registration(true);
        const info = await request(base,token,'GET');
        if (!info.publicKey) return 'unavailable';
        let sub = await reg.pushManager.getSubscription();
        if (state?.owner === owner && sub?.endpoint === state.endpoint && info.binding === state.binding) {
          // A fresh session on the same installation can inherit its registered device.
          if (!mine) await HoyaPushState.write({...state,session});
          return 'on';
        }
        if (!mine && action !== 'enable') return 'off';
        if (state && !mine) {
          await HoyaPushState.write(null);
          await HoyaPushState.close(reg,state.binding);
          if (sub) { await sub.unsubscribe(); sub = null; }
        }
        sub ??= await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:applicationKey(info.publicKey)});
        const result = await request(base,token,'POST',{subscription:sub.toJSON()});
        await HoyaPushState.write({owner,session,binding:result.binding,endpoint:sub.endpoint,through:mine ? state.through : 0});
        return 'on';
      });
    } catch { return 'error'; }
  };
})();
