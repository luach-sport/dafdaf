/* Backup to one file and restoring from it on any phone. */
(function () {
  'use strict';
  const DF = window.DF;
  DF.exportBackup = async () => {
    const S = DF.state;
    const doc = { app: 'dafdaf', v: 1, exportedAt: new Date().toISOString(), version: DF.VERSION.version, state: S };
    const ok = await DF.shareFile('דפדף-גיבוי-' + DF.dateInput(Date.now()) + '.json', JSON.stringify(doc), 'application/json', 'גיבוי דפדף');
    if (ok) { S.settings.lastBackup = Date.now(); S.settings.backupSnooze = 0; DF.save(); DF.render(true); }
  };
  DF.importBackup = async (doc) => {
    const incoming = DF.normalize(doc.state);
    incoming.outbox = DF.state.outbox; incoming.updateSeen = DF.state.updateSeen;
    incoming.onboarded = true;
    DF.state = incoming;
    await DF.save(true);
    DF.applyTheme(); DF.closeSheet();
    DF.ui.stack = []; DF.ui.tab = 'home';
    DF.toast('הנתונים שוחזרו');
    DF.render();
  };
  // Reads a chosen backup file and asks before replacing what's in the app.
  DF.readBackupFile = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const d = JSON.parse(String(reader.result));
        if (!d || d.app !== 'dafdaf' || !d.state) throw new Error('bad');
        const n = DF.normalize(d.state);
        let dafs = 0; Object.keys(n.marks).forEach((k) => { dafs += Object.keys(n.marks[k]).length; });
        DF.openSheet('importConfirm', { doc: d, dafs, at: Date.parse(d.exportedAt) || 0 });
      } catch (err) { DF.toast('הקובץ הזה אינו גיבוי של דפדף'); }
    };
    reader.onerror = () => DF.toast('לא הצלחתי לקרוא את הקובץ');
    reader.readAsText(file);
  };
})();
