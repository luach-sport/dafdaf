/* Light / dark / follow the phone, including the phone's status bar colour. */
(function () {
  'use strict';
  const DF = window.DF;

  DF.resolvedTheme = () => {
    const t = DF.state.settings.theme;
    if (t === 'system') return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    return t;
  };
  DF.applyTheme = () => {
    const t = DF.resolvedTheme();
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('dafdaf.theme', DF.state.settings.theme); } catch (e) { /* ignore */ }
    const bg = t === 'dark' ? '#0B1428' : '#F4F7FB';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', bg);
    if (DF.isNative()) {
      DF.call('StatusBar', 'setBackgroundColor', { color: bg });
      DF.call('StatusBar', 'setStyle', { style: t === 'dark' ? 'DARK' : 'LIGHT' });
    }
  };
  DF.watchSystemTheme = () => {
    if (!window.matchMedia) return;
    try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (DF.state.settings.theme === 'system') DF.applyTheme(); }); } catch (e) { /* old WebView */ }
  };
})();
