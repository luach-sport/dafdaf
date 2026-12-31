/* Clipboard, the share menu, and files to share (backup, Excel, reports). */
(function () {
  'use strict';
  const DF = window.DF;

  DF.writeClipboard = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* fall back below */ }
    try {
      const t = document.createElement('textarea');
      t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      const ok = document.execCommand('copy'); t.remove(); return ok;
    } catch (e) { return false; }
  };
  DF.shareText = async (text, title) => {
    if (DF.isNative()) { try { await DF.callRaw('Share', 'share', { text, title, dialogTitle: title || 'שיתוף' }); return true; } catch (e) { return false; } }
    if (navigator.share) { try { await navigator.share({ text, title }); return true; } catch (e) { return false; } }
    const ok = await DF.writeClipboard(text);
    if (ok && DF.toast) DF.toast('הועתק ללוח');
    return ok;
  };
  // files: [{ name, content, mime }]. Android: written to the cache and shared one by one (Drive, WhatsApp, mail…).
  // iPhone / browser: all together to the share sheet, or downloaded (web-share.js).
  DF.shareFiles = async (files, title) => {
    if (DF.isNative()) {
      for (const f of files) {
        const w = await DF.call('Filesystem', 'writeFile', { path: f.name, data: f.content, directory: 'CACHE', encoding: 'utf8' });
        if (!w || !w.uri) return false;
        try { await DF.callRaw('Share', 'share', { title: title || f.name, files: [w.uri], dialogTitle: title || 'שיתוף' }); } catch (e) {
          try { await DF.callRaw('Share', 'share', { title: title || f.name, url: w.uri, dialogTitle: title || 'שיתוף' }); } catch (e2) { return false; }
        }
      }
      return true;
    }
    const list = files.map((f) => new File([f.content], f.name, { type: f.mime }));
    if (DF.webShare) return (await DF.webShare({ files: list, title })) !== 'cancelled';
    DF.downloadFiles(list);
    return true;
  };
  DF.shareFile = (name, content, mime, title) => DF.shareFiles([{ name, content, mime }], title);
})();
