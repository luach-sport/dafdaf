/* The empty data of a new install. marks: { masechta: { daf: [time, time…] } }, one entry for every time it was
   learned (0 = learned in the past, date unknown). notes: { masechta: { daf: { t: notes, q: points to study } } }. */
(function () {
  'use strict';
  const DF = window.DF;
  DF.defaults = () => ({
    v: 1, createdAt: Date.now(), onboarded: false,
    settings: {
      theme: 'system', dafYomi: true, hideMishna: false,
      remindOn: false, hour: 20, minute: 30, quiet: true, weekly: true, monthly: true,
      goalN: 1, goalUnit: 'day', goalDays: [0, 1, 2, 3, 4, 5],
      backupRemind: true, lastBackup: 0, backupSnooze: 0
    },
    current: null, marks: {}, notes: {},
    outbox: [], profile: { name: '', email: '' }, updateSeen: 0
  });
})();
