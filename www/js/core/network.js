/* Online / offline status. */
(function () {
  'use strict';
  const DF = window.DF;

  let online = typeof navigator !== 'undefined' ? navigator.onLine !== false : true;
  const netListeners = [];
  DF.online = () => online;
  DF.onNetwork = (cb) => netListeners.push(cb);
  function setOnline(v) {
    v = !!v;
    if (v === online) return;
    online = v;
    netListeners.forEach((cb) => { try { cb(v); } catch (e) { console.warn(e); } });
  }
  DF.initNetwork = async () => {
    window.addEventListener('online', () => setOnline(true));
    window.addEventListener('offline', () => setOnline(false));
    if (DF.isNative()) {
      const st = await DF.call('Network', 'getStatus');
      if (st && typeof st.connected === 'boolean') online = st.connected;
      DF.listen('Network', 'networkStatusChange', (s) => setOnline(s && s.connected));
    }
  };
})();
