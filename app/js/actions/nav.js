/* Moving around: tabs, back, masechtot, dapim, sheets. */
(function () {
  'use strict';
  const DF = window.DF;
  const A = DF.A;
  const ui = DF.ui;
  A.tab = (el) => { DF.closeSheet(); ui.stack = []; ui.tab = el.dataset.tab; if (ui.tab === 'stats') ui.back = 0; DF.render(); };
  A.back = () => DF.onBack();
  A['open-sheet'] = (el) => { if (ui.sheet && ui.sheet.name === 'moment') ui.sheet = null; DF.openSheet(el.dataset.sheet); };
  A['close-sheet'] = () => DF.closeSheet();
  A['open-mas'] = (el) => { ui.quick = false; DF.pushView({ name: 'masechet', id: el.dataset.id }); };
  A['open-daf'] = (el) => DF.openSheet('daf', { id: el.dataset.id, daf: +el.dataset.d });
  A['daf-go'] = (el) => { ui.sheet.data.daf = +el.dataset.d; DF.renderSheet(); const s = DF.$('#sheet-root .sheet'); if (s) s.scrollTop = 0; };
  A.seder = (el) => { ui.seder = +el.dataset.v; if (DF.sheetIs('pick')) DF.renderSheet(); else DF.render(true); };
  A['note-kind'] = (el) => { ui.noteKind = el.dataset.v; DF.render(true); };
  A.period = (el) => { ui.period = el.dataset.v; ui.back = 0; DF.render(true); };
  A['period-move'] = (el) => { ui.back = DF.clamp(ui.back + +el.dataset.v, 0, 200); DF.render(true); };
  A['share-period'] = () => DF.shareText(DF.periodText(ui.period, ui.back) + '\n\nנשלח מאפליקציית דפדף', 'סיכום לימוד');
  A['snooze-backup'] = () => { DF.state.settings.backupSnooze = Date.now() + 3 * 864e5; DF.save(); DF.render(true); };
  A['open-site'] = () => { try { window.open(DF.SITE_URL, '_blank', 'noopener'); } catch (e) { /* ignore */ } };
  A['open-url'] = (el) => { try { window.open(el.dataset.url, '_blank', 'noopener'); } catch (e) { /* ignore */ } };

  // Android back button / the back arrow.
  DF.onBack = () => {
    if (ui.sheet) { if (!(DF.SHEETS[ui.sheet.name].noClose && DF.SHEETS[ui.sheet.name].noClose())) DF.closeSheet(); return; }
    if (ui.stack.length) { DF.popView(); return; }
    if (ui.tab !== 'home') { ui.tab = 'home'; DF.render(); return; }
    DF.call('App', 'exitApp');
  };
})();
