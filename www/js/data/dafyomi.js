/* Daf Yomi: today's daf in the worldwide cycle (2,711 days, cycle 8 began on 24.6.1975). */
(function () {
  'use strict';
  const DF = window.DF;
  const START = Date.UTC(1975, 5, 24) / 864e5 + 719163;
  DF.dafYomi = (ts) => {
    let i = (DF.dayNum(ts) - START) % DF.TOTAL;
    for (const m of DF.SHAS) { if (i < m.n) return { id: m.id, daf: m.from + i }; i -= m.n; }
    return null;
  };
})();
