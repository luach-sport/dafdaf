/* Start-up: load the data, draw the first screen, and listen to the phone (back button, coming back to the app,
   internet, a tapped reminder). Background work: waiting feedback, new versions, reminders. */
(function () {
  'use strict';
  const DF = window.DF;
  const ui = DF.ui;

  // Looks for a new version when the app opens; shows it once per version.
  async function autoUpdateCheck() {
    const info = await DF.update.check(false);
    if (info && info.build > (DF.state.updateSeen || 0) && !ui.sheet && !DF.view() && DF.state.onboarded) DF.openSheet('update');
  }
  function background() { DF.flushOutbox(); autoUpdateCheck(); }

  function listenToPhone() {
    if (!DF.isNative()) return;
    DF.listen('App', 'backButton', DF.onBack);
    DF.listen('App', 'appStateChange', (st) => {
      if (st && st.isActive) { if (!ui.sheet) DF.render(true); background(); DF.scheduleReminders(); } else DF.flushSave();
    });
    DF.listen('App', 'pause', () => DF.flushSave());
    DF.listen('LocalNotifications', 'localNotificationActionPerformed', (e) => DF.onReminderTap(+(e && e.notification && e.notification.id) || 0));
  }

  async function init() {
    DF.bindEvents();
    await DF.initNetwork();
    DF.state = DF.normalize(await DF.loadState());
    DF.applyTheme();
    DF.watchSystemTheme();
    DF.render();
    listenToPhone();
    if (!DF.state.onboarded) DF.openSheet(DF.firstSheet ? DF.firstSheet() : 'welcome');
    DF.onUpdate(() => {
      if (DF.sheetIs('update')) DF.renderSheet();
      else if (!ui.sheet && ui.tab === 'settings' && !DF.view()) DF.render(true);
    });
    DF.onNetwork((on) => { if (DF.sheetIs('feedback')) DF.renderSheet(); if (on) background(); });
    // A new day (the app left open overnight): today's daf and the week change.
    let day = DF.dayStart(Date.now());
    setInterval(() => { const d = DF.dayStart(Date.now()); if (d !== day) { day = d; if (!ui.sheet) DF.render(true); } }, 60000);
    background();
    DF.scheduleReminders();
  }

  // Small test surface for automated checks.
  window.__dafdaf = {
    get ui() { return ui; }, A: DF.A,
    normalize: DF.normalize, render: DF.render, openSheet: DF.openSheet, closeSheet: DF.closeSheet, importBackup: DF.importBackup, flushOutbox: DF.flushOutbox
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
