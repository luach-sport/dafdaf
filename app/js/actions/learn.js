/* Marking: "learned" from home and Daf Yomi, plus / minus on a daf, quick marking, from daf to daf, choosing a masechta. */
(function () {
  'use strict';
  const DF = window.DF;
  const A = DF.A;
  const ui = DF.ui;

  function add(id, dafs, ts) {
    const hit = DF.addMarks(id, dafs, ts);
    DF.haptic(); DF.save();
    return hit;
  }
  const show = (hit) => { ui.sheet = null; DF.openSheet('moment', hit); };

  A.learn = (el) => {
    const id = el.dataset.id, d = +el.dataset.d, hit = add(id, [d], Date.now());
    DF.render(true);
    if (hit) show(hit); else DF.toastUndo(DF.dafName(id, d) + ' סומן', () => { DF.removeMark(id, d); DF.save(); DF.render(true); });
  };
  A.daf = (el) => { if (ui.quick) A.learn(el); else A['open-daf'](el); };
  A.quick = () => { ui.quick = !ui.quick; DF.render(true); };
  A['daf-plus'] = () => {
    const x = ui.sheet.data, hit = add(x.id, [x.daf], Date.now());
    if (hit) { DF.render(true); show(hit); } else DF.renderSheet();
  };
  A['daf-minus'] = () => { const x = ui.sheet.data; DF.removeMark(x.id, x.daf); DF.save(); DF.renderSheet(); };

  A['open-range'] = (el) => DF.openSheet('range', { id: el.dataset.id });
  A['range-past'] = (el) => { ui.form.past = el.dataset.v === '1'; DF.renderSheet(); };
  A['range-save'] = () => {
    const id = ui.sheet.data.id, f = ui.form, a = Math.min(+f.from, +f.to), b = Math.max(+f.from, +f.to), dafs = [];
    for (let d = a; d <= b; d++) dafs.push(d);
    const had = !!DF.state.current, hit = add(id, dafs, f.past ? 0 : Date.now());
    if (!had) DF.setCurrent(id);
    ui.sheet = null; DF.renderSheet(); DF.save(); DF.render(true);
    if (hit && hit.part === 4) show(hit);
    else DF.toastUndo(DF.plural(dafs.length, 'דף אחד סומן', 'דפים סומנו'), () => { dafs.forEach((d) => DF.removeMark(id, d, f.past ? 0 : null)); DF.save(); DF.render(true); });
  };

  const setCur = (id) => { DF.setCurrent(id); DF.save(); };
  A['set-current'] = (el) => { setCur(el.dataset.id); DF.render(true); DF.toast('הדף הבא במסך הבית: ' + DF.dafName(DF.nextDaf().id, DF.nextDaf().daf)); };
  A['pick-mas'] = (el) => { setCur(el.dataset.id); DF.closeSheet(); ui.stack = []; ui.tab = 'home'; DF.render(); };
  A.again = (el) => { setCur(el.dataset.id); ui.sheet = null; DF.renderSheet(); DF.render(true); DF.toast('מתחילים שוב את ' + DF.mas(el.dataset.id).name); };
  A['open-siyum'] = (el) => DF.openSheet('moment', { id: el.dataset.id, part: 4, round: DF.masStats(el.dataset.id).rounds });
  A['share-siyum'] = () => DF.shareSiyum(ui.sheet.data);
})();
