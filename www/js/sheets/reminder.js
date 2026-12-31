/* The daily learning reminder: on or off, and at what time. */
(function () {
  'use strict';
  const DF = window.DF;
  const ui = DF.ui;
  DF.SHEETS.reminder = {
    title: () => 'תזכורת לימוד',
    init: () => { const s = DF.state.settings; ui.form = { time: DF.hhmm(s.hour, s.minute) }; },
    render: () => '<div class="field"><label for="rem-t">באיזו שעה להזכיר?</label><input id="rem-t" class="input big" type="time" data-f="time" value="' + ui.form.time + '"><span class="hint">התזכורת תגיע בימי הלימוד שביעד שלך' + (DF.state.settings.quiet ? ', ולא בשבת ובחג' : '') + '. אם כבר סימנת את הדף, היא לא תגיע.</span></div>' +
      (DF.isNative() ? '' : '<div class="notice gray">' + DF.icon('info', 'sm') + '<span class="grow">באייפון ובדפדפן התזכורת לא תופיע. היא עובדת באפליקציה לאנדרואיד.</span></div>') +
      '<button type="button" class="btn" data-action="reminder-save">' + DF.icon('bell') + 'להזכיר לי</button>' + (DF.state.settings.remindOn ? '<button type="button" class="btn ghost" data-action="reminder-off">לכבות את התזכורת</button>' : '')
  };
})();
