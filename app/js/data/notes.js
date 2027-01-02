/* Notes on a daf: free notes (t) and points to study further (q). */
(function () {
  'use strict';
  const DF = window.DF;
  DF.note = (id, d) => (DF.state.notes[id] && DF.state.notes[id][d]) || { t: '', q: '', at: 0 };
  DF.hasNote = (id, d) => { const n = DF.note(id, d); return !!(n.t.trim() || n.q.trim()); };
  DF.setNote = (id, d, k, text) => {
    const N = DF.state.notes, n = Object.assign({}, DF.note(id, d), { [k]: String(text).slice(0, 5000), at: Date.now() });
    if (n.t.trim() || n.q.trim()) (N[id] = N[id] || {})[d] = n;
    else if (N[id]) { delete N[id][d]; if (!Object.keys(N[id]).length) delete N[id]; }
  };
  // All notes in the order of the Shas; kind: 'all' | 't' | 'q'; q: words to look for (also a masechta's name).
  DF.allNotes = (kind, q) => {
    const words = DF.clip(q, 60).split(' ').filter(Boolean), out = [];
    DF.SHAS.forEach((m) => Object.keys(DF.state.notes[m.id] || {}).map(Number).sort((a, b) => a - b).forEach((d) => {
      const n = DF.note(m.id, d);
      if (kind !== 'all' && !n[kind].trim()) return;
      const hay = DF.dafName(m.id, d) + ' ' + DF.dafLetters(d) + ' ' + n.t + ' ' + n.q;
      if (words.every((w) => hay.includes(w))) out.push({ id: m.id, daf: d, t: n.t, q: n.q, at: n.at });
    }));
    return out;
  };
})();
