/* Choosing the masechta being learned now. */
(function () {
  'use strict';
  const DF = window.DF;
  DF.SHEETS.pick = { full: true, title: () => 'איזו מסכת לומדים?', render: () => DF.views.sederChips() + DF.views.sederList('pick-mas') };
})();
