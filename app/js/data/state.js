/* The app's data (DF.state) and what is on screen (DF.ui). */
(function () {
  'use strict';
  const DF = window.DF;

  const changed = [];
  DF.onChange = (cb) => changed.push(cb);
  // Every change goes through here: saved, and the reminders are brought up to date.
  DF.save = (now) => { changed.forEach((cb) => { try { cb(); } catch (e) { console.warn(e); } }); return DF.saveState(DF.state, now); };

  // A weekly backup reminder, once there is something worth keeping.
  DF.backupDue = () => {
    const S = DF.state, s = S.settings, now = Date.now();
    if (!s.backupRemind || DF.shasStats().learned < 15 || s.backupSnooze > now) return false;
    return now - Math.max(s.lastBackup || 0, S.createdAt || 0) > 7 * 864e5;
  };

  DF.ui = { tab: 'home', stack: [], scroll: {}, sheet: null, form: {}, seder: 1, quick: false, q: '', noteKind: 'all', period: 'week', back: 0 };
  // The page shown on top of the tabs (a masechta), if any.
  DF.view = () => DF.ui.stack[DF.ui.stack.length - 1] || null;
})();
