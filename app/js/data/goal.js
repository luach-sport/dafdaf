/* The pace: so many dapim a day (on chosen days) or a week, and when the masechta will be finished. */
(function () {
  'use strict';
  const DF = window.DF;
  DF.goalText = () => { const s = DF.state.settings; return DF.plural(s.goalN, 'דף אחד', 'דפים') + (s.goalUnit === 'day' ? ' ביום' : ' בשבוע'); };
  // Dapim learned between two day numbers (to not included); dates only, the past without a date isn't counted.
  DF.learnedBetween = (from, to) => {
    const r = { fresh: 0, again: 0, days: new Set(), byDay: {} }, M = DF.state.marks;
    DF.shas().forEach((m) => { const o = M[m.id]; if (!o) return; for (const d in o) o[d].forEach((ts, i) => {
      if (!ts) return;
      const n = DF.dayNum(ts);
      if (n < from || n >= to) return;
      const b = r.byDay[n] || (r.byDay[n] = { fresh: 0, again: 0 });
      if (i === 0) { r.fresh++; b.fresh++; } else { r.again++; b.again++; }
      r.days.add(n);
    }); });
    return { fresh: r.fresh, again: r.again, total: r.fresh + r.again, days: r.days.size, byDay: r.byDay };
  };
  const weekStart = (n) => n - (n % 7);
  DF.weekStart = weekStart;
  // What is still left today / this week.
  DF.goalLeft = () => {
    const s = DF.state.settings, n = DF.dayNum(Date.now());
    if (s.goalUnit === 'week') return Math.max(0, s.goalN - DF.learnedBetween(weekStart(n), weekStart(n) + 7).total);
    return s.goalDays.includes(n % 7) ? Math.max(0, s.goalN - DF.learnedBetween(n, n + 1).total) : 0;
  };
  // Day number of the siyum at this pace (g: a goal being edited), or null.
  DF.finishDay = (g) => {
    const c = DF.state.current;
    if (!c) return null;
    const s = g || DF.state.settings, m = DF.mas(c.id);
    let left = 0;
    for (let d = m.from; d <= m.to; d++) if (DF.times(c.id, d) < c.round) left++;
    if (!left) return null;
    const today = DF.dayNum(Date.now());
    if (s.goalUnit === 'week') return today + Math.ceil((left * 7) / s.goalN) - 1;
    if (!s.goalDays.length) return null;
    left += Math.min(DF.learnedBetween(today, today + 1).total, s.goalDays.includes(today % 7) ? s.goalN : 0);
    for (let n = today; ; n++) { if (s.goalDays.includes(n % 7)) left -= s.goalN; if (left <= 0) return n; }
  };
})();
