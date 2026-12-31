/* Checks data loaded from the phone or from a backup, and fills in anything missing. */
(function () {
  'use strict';
  const DF = window.DF;
  const { isObj, str } = DF;
  const int = (v, a, b, d) => (typeof v === 'number' && isFinite(v) && v >= a && v <= b ? Math.round(v) : d);

  // Goes over { masechta: { daf: value } } and keeps only real dapim.
  function eachDaf(raw, fn) {
    const out = {};
    if (!isObj(raw)) return out;
    DF.SHAS.forEach((m) => {
      if (!isObj(raw[m.id])) return;
      const o = {};
      Object.keys(raw[m.id]).forEach((k) => {
        const d = +k;
        if (!Number.isInteger(d) || d < m.from || d > m.to) return;
        const v = fn(raw[m.id][k]);
        if (v) o[d] = v;
      });
      if (Object.keys(o).length) out[m.id] = o;
    });
    return out;
  }

  DF.normalize = (raw) => {
    const d = DF.defaults();
    if (!isObj(raw)) return d;
    d.createdAt = +raw.createdAt || d.createdAt;
    d.onboarded = !!raw.onboarded;
    const s = isObj(raw.settings) ? raw.settings : {}, ds = d.settings;
    if (['light', 'dark', 'system'].includes(s.theme)) ds.theme = s.theme;
    ['dafYomi', 'hideMishna', 'remindOn', 'quiet', 'weekly', 'monthly', 'backupRemind'].forEach((k) => { if (typeof s[k] === 'boolean') ds[k] = s[k]; });
    ds.hour = int(s.hour, 0, 23, ds.hour); ds.minute = int(s.minute, 0, 59, ds.minute);
    ds.goalN = int(s.goalN, 1, 50, 1);
    if (s.goalUnit === 'week') ds.goalUnit = 'week';
    if (Array.isArray(s.goalDays)) { const g = [0, 1, 2, 3, 4, 5, 6].filter((x) => s.goalDays.includes(x)); if (g.length) ds.goalDays = g; }
    ds.lastBackup = +s.lastBackup || 0; ds.backupSnooze = +s.backupSnooze || 0;
    d.marks = eachDaf(raw.marks, (v) => (Array.isArray(v) && v.length ? v.map((t) => (+t > 0 ? +t : 0)).slice(0, 999).sort((a, b) => a - b) : null));
    d.notes = eachDaf(raw.notes, (v) => {
      if (!isObj(v)) return null;
      const n = { t: str(v.t, 5000), q: str(v.q, 5000), at: +v.at || 0 };
      return n.t.trim() || n.q.trim() ? n : null;
    });
    if (isObj(raw.current) && DF.mas(raw.current.id)) d.current = { id: raw.current.id, round: int(raw.current.round, 1, 999, 1) };
    if (Array.isArray(raw.outbox)) d.outbox = raw.outbox.filter(isObj).slice(-30);
    if (isObj(raw.profile)) d.profile = { name: str(raw.profile.name, 60), email: str(raw.profile.email, 100) };
    d.updateSeen = +raw.updateSeen || 0;
    return d;
  };
})();
