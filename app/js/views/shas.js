/* The Shas: every masechta by seder, with how much was learned. A finished masechta is all blue. */
(function () {
  'use strict';
  const DF = window.DF;
  const { esc } = DF;
  const V = DF.views;
  V.masRow = (m, action) => {
    const s = DF.masStats(m.id);
    const again = s.done && s.next;
    const v = s.done ? 'סיום' + (s.rounds > 1 ? ' ×' + s.rounds : '') : s.learned ? s.learned + ' / ' + s.n : s.n + ' דפים';
    return '<button type="button" class="mas' + (s.done ? ' done' : '') + '" data-action="' + action + '" data-id="' + m.id + '"><span class="line"><b>' + esc(m.name) + '</b><span>' + v + '</span></span>' +
      V.bar(again ? s.next : s.learned, s.n) + (again ? '<small>חזרה ' + (s.rounds + 1) + ': ' + s.next + ' / ' + s.n + '</small>' : '') + '</button>';
  };
  V.sederChips = () => '<div class="seders" role="group" aria-label="סדר">' + DF.SEDARIM.map((s) => '<button type="button" data-action="seder" data-v="' + s.i + '" aria-pressed="' + (DF.ui.seder === s.i) + '">' + esc(s.name) + '</button>').join('') + '</div>';
  V.sederList = (action) => { const ok = DF.shas(); return '<div class="mas-list">' + DF.SEDARIM[DF.ui.seder].list.filter((m) => ok.includes(m)).map((m) => V.masRow(m, action)).join('') + '</div>'; };
  V.shas = () => { const s = DF.shasStats(); return V.head('הש״ס', DF.fmt(s.learned) + ' מתוך ' + DF.fmt(s.n) + ' דפים') + V.sederChips() + V.sederList('open-mas'); };
})();
