/* Marking dapim: how many times each was learned, progress of a masechta, and the quarter / half / siyum moments. */
(function () {
  'use strict';
  const DF = window.DF;

  DF.log = (id, d) => (DF.state.marks[id] && DF.state.marks[id][d]) || [];
  DF.times = (id, d) => DF.log(id, d).length;

  // How a masechta stands: dapim learned, full rounds (min), and the round now in progress.
  DF.masStats = (id) => {
    const m = DF.mas(id);
    let learned = 0, min = Infinity, total = 0;
    for (let d = m.from; d <= m.to; d++) { const t = DF.times(id, d); if (t) learned++; total += t; if (t < min) min = t; }
    let next = 0;
    for (let d = m.from; d <= m.to; d++) if (DF.times(id, d) > min) next++;
    return { learned, n: m.n, rounds: min, total, next, done: min > 0 };
  };
  DF.shasStats = () => {
    const list = DF.shas(), r = { learned: 0, n: 0, done: 0, total: 0 };
    list.forEach((m) => { const s = DF.masStats(m.id); r.learned += s.learned; r.n += m.n; r.total += s.total; if (s.done) r.done++; });
    return r;
  };
  const inRound = (id, round) => { const m = DF.mas(id); let c = 0; for (let d = m.from; d <= m.to; d++) if (DF.times(id, d) >= round) c++; return c; };

  // Adds one learning to each daf (ts 0 = in the past). Returns the moment reached: { part: 1..4, round } or null.
  DF.addMarks = (id, dafs, ts) => {
    const m = DF.mas(id), marks = DF.state.marks, before = {};
    const rounds = new Set(dafs.map((d) => DF.times(id, d) + 1));
    rounds.forEach((r) => { before[r] = inRound(id, r); });
    if (!marks[id]) marks[id] = {};
    dafs.forEach((d) => { marks[id][d] = DF.log(id, d).concat(ts).sort((a, b) => a - b); });
    if (!DF.state.current) DF.state.current = { id, round: DF.times(id, dafs[0]) };
    let hit = null;
    rounds.forEach((r) => {
      const a = Math.floor((before[r] * 4) / m.n), b = Math.floor((inRound(id, r) * 4) / m.n);
      if (b > a && (!hit || b >= hit.part)) hit = { id, part: b, round: r };
    });
    return hit;
  };
  // Takes back one learning (the latest, or the one at index i).
  DF.removeMark = (id, d, i) => {
    const l = DF.log(id, d).slice();
    if (!l.length) return;
    l.splice(i == null ? l.length - 1 : i, 1);
    if (l.length) DF.state.marks[id][d] = l; else { delete DF.state.marks[id][d]; if (!Object.keys(DF.state.marks[id]).length) delete DF.state.marks[id]; }
  };

  // The next daf in the masechta being learned now; daf null = this round is finished.
  DF.nextDaf = () => {
    const c = DF.state.current;
    if (!c) return null;
    const m = DF.mas(c.id);
    for (let d = m.from; d <= m.to; d++) if (DF.times(c.id, d) < c.round) return { id: c.id, daf: d, round: c.round };
    return { id: c.id, daf: null, round: c.round };
  };
  DF.setCurrent = (id) => { DF.state.current = { id, round: DF.masStats(id).rounds + 1 }; };
})();
