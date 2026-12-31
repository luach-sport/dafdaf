/* Settings actions: switches, theme, backup, sharing the app, updates, and the first-start sheet. */
(function () {
  'use strict';
  const DF = window.DF;
  const A = DF.A;
  const ui = DF.ui;
  const st = () => DF.state.settings;
  A['set-theme'] = (el) => { st().theme = el.dataset.v; DF.save(); DF.applyTheme(); DF.render(true); };
  A['toggle-setting'] = (el) => { const k = el.dataset.k; st()[k] = !st()[k]; DF.save(); DF.render(true); };
  A['export-backup'] = () => DF.exportBackup();
  A['import-backup'] = () => { const i = DF.$('#import-file'); i.value = ''; i.click(); };
  A['confirm-import'] = () => DF.importBackup(ui.sheet.data.doc);
  A['share-app'] = () => DF.openSheet('shareApp');
  A['share-app-link'] = () => { DF.closeSheet(); DF.shareApp.link(); };
  A['share-app-apk'] = () => { DF.closeSheet(); DF.shareApp.apk(); };
  A['share-app-copy'] = async () => { DF.closeSheet(); if (await DF.writeClipboard(DF.SITE_URL)) DF.toast('הקישור לאתר הועתק'); };
  A['check-update'] = async () => {
    const i = await DF.update.check(true);
    if (i) DF.openSheet('update'); else DF.toast(DF.update.error || 'יש לך את הגרסה האחרונה');
    DF.render(true);
  };
  A['update-now'] = () => DF.update.apply();
  A['update-later'] = () => { if (DF.update.info) DF.state.updateSeen = DF.update.info.build; DF.save(); DF.closeSheet(); };
  A['welcome-remind'] = () => { ui.form.remind = !ui.form.remind; DF.renderSheet(); };
  A['finish-welcome'] = () => {
    if (ui.form.remind && !DF.setReminder(ui.form.time)) { DF.toast('צריך לבחור שעה'); return; }
    DF.state.onboarded = true;
    DF.save(true); ui.sheet = null; DF.renderSheet(); DF.render();
    DF.openSheet('pick');
  };
})();
