/* Marking from daf to daf: for what was already learned in the past, or a few dapim together. */
(function () {
  'use strict';
  const DF = window.DF;
  const ui = DF.ui;
  const opts = (m, cur) => { let h = ''; for (let d = m.from; d <= m.to; d++) h += '<option value="' + d + '"' + (d === +cur ? ' selected' : '') + '>' + DF.gematria(d) + '</option>'; return h; };
  DF.SHEETS.range = {
    title: (x) => 'סימון במסכת ' + DF.mas(x.id).name,
    init: (x) => { const m = DF.mas(x.id); ui.form = { from: m.from, to: m.to, past: true }; },
    render: (x) => {
      const m = DF.mas(x.id), f = ui.form, n = Math.abs(f.to - f.from) + 1;
      return '<div class="btn-row"><div class="field grow"><label for="r-a">מדף</label><select id="r-a" class="input" data-f="from">' + opts(m, f.from) + '</select></div><div class="field grow"><label for="r-b">עד דף</label><select id="r-b" class="input" data-f="to">' + opts(m, f.to) + '</select></div></div>' +
        '<div class="field"><span class="label">מתי למדת אותם?</span>' + DF.views.seg('range-past', [['1', 'כבר בעבר'], ['0', 'היום']], f.past ? '1' : '0', 'מתי') + '<span class="hint">' + (f.past ? 'ייספר בטבלאות, ולא בסיכום של השבוע והחודש.' : 'ייספר גם בסיכום של השבוע והחודש.') + '</span></div>' +
        '<button type="button" class="btn" data-action="range-save">' + DF.icon('check') + 'סימון ' + DF.plural(n, 'דף אחד', 'דפים') + '</button><p class="fine center">כל דף ברשימה יקבל עוד פעם אחת.</p>';
    }
  };
})();
