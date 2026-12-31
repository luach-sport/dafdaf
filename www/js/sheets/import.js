/* Restore from a backup file: replaces what's in the app (after asking). */
(function () {
  'use strict';
  const DF = window.DF;
  const { esc, icon } = DF;
  DF.SHEETS.importConfirm = {
    title: () => 'שחזור מגיבוי',
    render: (d) => '<div class="notice gray">' + icon('info', 'sm') + '<span class="grow">בגיבוי: ' + DF.plural(d.dafs, 'דף אחד', 'דפים') + ' שנלמדו' + (d.at ? ', מ-' + esc(DF.dayLabel(d.at)) : '') + '.</span></div>' +
      '<div class="notice accent">' + icon('alert', 'sm') + '<span class="grow">השחזור מחליף את כל מה שיש כרגע באפליקציה (' + DF.plural(DF.shasStats().learned, 'דף אחד', 'דפים') + ' וההערות) במה שבגיבוי.</span></div>' +
      '<button type="button" class="btn" data-action="confirm-import">' + icon('refresh') + 'כן, לשחזר מהגיבוי</button><button type="button" class="btn ghost" data-action="close-sheet">ביטול</button>'
  };
})();
