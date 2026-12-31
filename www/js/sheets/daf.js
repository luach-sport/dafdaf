/* One daf: how many times it was learned and when, notes, and points to study. Everything saves by itself. */
(function () {
  'use strict';
  const DF = window.DF;
  const { esc, icon } = DF;
  DF.SHEETS.daf = {
    full: true,
    title: (x) => DF.dafName(x.id, x.daf),
    onClose: () => DF.render(true),
    render: (x) => {
      const m = DF.mas(x.id), log = DF.log(x.id, x.daf), n = DF.note(x.id, x.daf);
      const nav = (d, l, ic) => '<button type="button" class="text-btn" data-action="daf-go" data-d="' + d + '"' + (d < m.from || d > m.to ? ' disabled' : '') + '>' + (ic === 'back' ? icon('back', 'sm') : '') + l + (ic === 'chevL' ? icon('chevL', 'sm') : '') + '</button>';
      let h = '<div class="daf-nav">' + nav(x.daf - 1, 'הדף הקודם', 'back') + nav(x.daf + 1, 'הדף הבא', 'chevL') + '</div>';
      h += '<section class="card pad count"><span class="label">כמה פעמים למדתי</span><div class="stepper"><button type="button" class="plus" aria-label="למדתי עוד פעם" data-action="daf-plus">' + icon('plus', 'lg') + '</button><b aria-live="polite">' + log.length + '</b><button type="button" class="minus" aria-label="הורדת פעם" data-action="daf-minus"' + (log.length ? '' : ' disabled') + '>' + icon('minus', 'lg') + '</button></div>';
      if (log.length) h += '<ul class="when">' + log.slice(-5).map((t, i) => { const k = Math.max(0, log.length - 5) + i; return '<li><span>' + (k === 0 ? 'פעם ראשונה' : 'פעם ' + (k + 1)) + '</span><span>' + (t ? esc(DF.hebDate(t, true)) : 'בעבר') + '</span></li>'; }).join('') + '</ul>';
      h += '</section>';
      h += '<div class="field"><label for="n-t">הערות</label><textarea id="n-t" class="input" maxlength="5000" data-note="t" placeholder="מה חשוב לזכור מהדף הזה">' + esc(n.t) + '</textarea></div>';
      h += '<div class="field"><label for="n-q">נקודות לעיון</label><textarea id="n-q" class="input" maxlength="5000" data-note="q" placeholder="שאלות, ומה לברר בהמשך">' + esc(n.q) + '</textarea></div>';
      return h + '<button type="button" class="btn" data-action="close-sheet">סיום</button><p class="fine center">הכל נשמר לבד</p>';
    }
  };
})();
