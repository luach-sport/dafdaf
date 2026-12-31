/* Sharing the app with friends: a short personal message with the link to the app's site, or the app
   itself as an APK file (Bluetooth, WhatsApp, Nearby Share, file manager…).
   The APK file is the one installed on this phone, so it works without internet. If that copy can't be
   reached, the latest APK is downloaded from GitHub instead. */
(function () {
  'use strict';
  const DF = window.DF;
  const S = (DF.shareApp = {});
  const FILE = 'share/dafdaf.apk';

  S.text = 'היי! אני משתמש באפליקציה דפדף. כל מסכתות הש״ס בטבלאות: מסמנים כל דף שלומדים, רואים כמה פעמים חזרנו, כותבים הערות ומקבלים תזכורת. בלי פרסומות ובלי הרשמה. אשמח מאוד לשתף אותך:';
  S.message = () => S.text + '\n' + DF.SITE_URL;

  S.link = () => DF.shareText(S.message(), 'שיתוף דפדף');

  // Where Android installed this app: the line with base.apk in the process memory map.
  async function installedApk() {
    const r = await DF.callRaw('Filesystem', 'readFile', { path: '/proc/self/maps', encoding: 'utf8' });
    const m = String((r && r.data) || '').match(/(\/data\/app\/\S+?\/base\.apk)/);
    if (!m) throw new Error('no base.apk');
    return m[1];
  }

  async function prepareFile(onStatus) {
    try { await DF.callRaw('Filesystem', 'deleteFile', { path: FILE, directory: 'CACHE' }); } catch (e) { /* not there */ }
    try { await DF.callRaw('Filesystem', 'mkdir', { path: 'share', directory: 'CACHE', recursive: true }); } catch (e) { /* exists */ }
    try {
      await DF.callRaw('Filesystem', 'copy', { from: await installedApk(), to: FILE, toDirectory: 'CACHE' });
    } catch (e) {
      console.warn('apk copy', e && (e.message || e));
      if (!DF.online()) throw new Error('offline');
      onStatus('מוריד את הקובץ…');
      await DF.callRaw('Filesystem', 'downloadFile', { url: DF.APK_URL, path: FILE, directory: 'CACHE', recursive: true });
    }
    const st = await DF.callRaw('Filesystem', 'stat', { path: FILE, directory: 'CACHE' });
    if (!st || st.size < 500000) throw new Error('small file');
    return (await DF.callRaw('Filesystem', 'getUri', { path: FILE, directory: 'CACHE' })).uri;
  }

  S.apk = async () => {
    if (!DF.isNative()) { window.open(DF.APK_URL, '_blank'); return true; }
    if (S.busy) return false;
    S.busy = true;
    DF.toast('מכין את הקובץ…', 8000);
    try {
      const uri = await prepareFile((t) => DF.toast(t, 30000));
      const t = DF.$('#toast-root'); if (t) t.innerHTML = '';
      await DF.callRaw('Share', 'share', { title: 'דפדף', text: S.message(), files: [uri], dialogTitle: 'שליחת האפליקציה כקובץ' });
      return true;
    } catch (e) {
      const msg = String(e && (e.message || e));
      if (/cancel/i.test(msg)) return false;
      console.warn('share apk', msg);
      DF.toast(msg === 'offline' ? 'אין אינטרנט כרגע. אפשר לשלוח קישור לאתר במקום' : 'לא הצלחתי להכין את הקובץ. אפשר לשלוח קישור לאתר במקום', 4000);
      return false;
    } finally {
      S.busy = false;
    }
  };
})();
