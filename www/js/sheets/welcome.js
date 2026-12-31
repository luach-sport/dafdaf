/* First start: what the app does, and whether to remind (and when). */
(function () {
  'use strict';
  const DF = window.DF;
  const ui = DF.ui;
  DF.SHEETS.welcome = {
    full: true,
    noClose: () => !DF.state.onboarded,
    title: () => 'ברוכים הבאים',
    init: () => { ui.form = { remind: false, time: '20:30' }; },
    render: () => {
      const f = ui.form;
      return '<div class="about-head">' + DF.logo(92) + '<h2>דפדף</h2><span class="slogan">כל הש״ס בטבלה אחת</span></div>' +
        '<div class="card list"><div class="row"><span class="lead accent">' + DF.icon('grid') + '</span><span class="grow"><span class="t">בוחרים מסכת ומסמנים כל דף שלמדת</span></span></div>' +
        '<div class="row"><span class="lead accent">' + DF.icon('repeat') + '</span><span class="grow"><span class="t">כל חזרה צובעת את הדף בכחול עמוק יותר</span></span></div>' +
        '<div class="row"><span class="lead accent">' + DF.icon('edit') + '</span><span class="grow"><span class="t">בכל דף יש מקום להערות ולנקודות לעיון</span></span></div></div>' +
        '<div class="card list"><div class="row"><span class="grow"><span class="t">להזכיר לי ללמוד</span></span><button type="button" class="switch-hit" role="switch" aria-checked="' + f.remind + '" data-action="welcome-remind" aria-label="להזכיר לי ללמוד"><span class="switch"></span></button></div>' +
        (f.remind ? '<div class="row"><label class="grow" for="w-t"><span class="t">בשעה</span></label><input id="w-t" class="input time" type="time" data-f="time" value="' + f.time + '"></div>' : '') + '</div>' +
        '<button type="button" class="btn" data-action="finish-welcome">מתחילים</button><p class="fine center">בלי הרשמה. הכל נשמר רק בטלפון שלך.</p>';
    }
  };
})();
