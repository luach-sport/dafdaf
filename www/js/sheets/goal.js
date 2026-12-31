/* The pace: how many dapim a day or a week, on which days, and when the masechta will be finished. */
(function () {
  'use strict';
  const DF = window.DF;
  const { esc, icon } = DF;
  const ui = DF.ui;
  DF.SHEETS.goal = {
    title: () => 'היעד שלי',
    init: () => { const s = DF.state.settings; ui.form = { goalN: s.goalN, goalUnit: s.goalUnit, goalDays: s.goalDays.slice() }; },
    render: () => {
      const f = ui.form, day = f.goalUnit === 'day', fin = DF.finishDay(f), c = DF.state.current;
      let h = DF.views.seg('goal-unit', [['day', 'כל יום'], ['week', 'כל שבוע']], f.goalUnit, 'כל כמה זמן');
      h += '<section class="card pad count"><span class="label">' + (day ? 'כמה דפים ביום' : 'כמה דפים בשבוע') + '</span><div class="stepper"><button type="button" class="plus" aria-label="עוד דף" data-action="goal-n" data-v="1">' + icon('plus', 'lg') + '</button><b>' + f.goalN + '</b><button type="button" class="minus" aria-label="פחות דף" data-action="goal-n" data-v="-1"' + (f.goalN > 1 ? '' : ' disabled') + '>' + icon('minus', 'lg') + '</button></div></section>';
      if (day) h += '<div class="field"><span class="label">באילו ימים</span><div class="days">' + [0, 1, 2, 3, 4, 5, 6].map((i) => '<button type="button" data-action="goal-day" data-v="' + i + '" aria-pressed="' + f.goalDays.includes(i) + '" aria-label="' + DF.dayName(i) + '">' + 'אבגדהוש'[i] + '</button>').join('') + '</div></div>';
      if (fin) h += '<div class="finish"><span>בקצב הזה מסיימים את ' + esc(DF.mas(c.id).name) + '</span><b>' + esc(DF.dayName(fin % 7) + ', ' + DF.hebDate(DF.fromDayNum(fin))) + '</b></div>';
      return h + '<button type="button" class="btn" data-action="goal-save">שמירת היעד</button>';
    }
  };
})();
