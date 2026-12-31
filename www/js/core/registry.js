/* Registries the other files fill in: screens (views), bottom sheets (SHEETS) and button actions (A). */
(function () {
  'use strict';
  const DF = window.DF;
  DF.views = DF.views || {};
  DF.SHEETS = DF.SHEETS || {};
  DF.A = DF.A || {};
  DF.$ = (sel, root) => (root || document).querySelector(sel);
})();
