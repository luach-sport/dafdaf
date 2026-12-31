/* The goal and the reminder. */
(function () {
  'use strict';
  const DF = window.DF;
  const A = DF.A;
  const ui = DF.ui;
  const st = () => DF.state.settings;
  A['goal-unit'] = (el) => { if (ui.form.goalUnit !== el.dataset.v) { ui.form.goalUnit = el.dataset.v; ui.form.goalN = el.dataset.v === 'week' ? Math.min(50, ui.form.goalN * 6) : Math.max(1, Math.round(ui.form.goalN / 6)); } DF.renderSheet(); };
  A['goal-n'] = (el) => { ui.form.goalN = DF.clamp(ui.form.goalN + +el.dataset.v, 1, 50); DF.renderSheet(); };
  A['goal-day'] = (el) => {
    const v = +el.dataset.v, g = ui.form.goalDays;
    if (g.includes(v)) { if (g.length === 1) { DF.toast('צריך לפחות יום אחד'); return; } ui.form.goalDays = g.filter((x) => x !== v); } else ui.form.goalDays = g.concat(v).sort();
    DF.renderSheet();
  };
  A['goal-save'] = () => { Object.assign(st(), { goalN: ui.form.goalN, goalUnit: ui.form.goalUnit, goalDays: ui.form.goalDays }); DF.save(); DF.closeSheet(); DF.toast('היעד נשמר: ' + DF.goalText()); DF.render(true); };

  DF.setReminder = (time) => {
    const m = /^(\d{1,2}):(\d{2})/.exec(time || '');
    if (!m) return false;
    Object.assign(st(), { hour: +m[1], minute: +m[2], remindOn: true });
    return true;
  };
  A['reminder-save'] = () => {
    if (!DF.setReminder(ui.form.time)) { DF.toast('צריך לבחור שעה'); return; }
    DF.save(); DF.closeSheet(); DF.toast('התזכורת נקבעה ל-' + DF.hhmm(st().hour, st().minute)); DF.render(true);
  };
  A['reminder-off'] = () => { st().remindOn = false; DF.save(); DF.closeSheet(); DF.toast('התזכורת כבויה'); DF.render(true); };
})();
