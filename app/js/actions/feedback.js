/* Feedback form actions: type, send, try again. */
(function () {
  'use strict';
  const DF = window.DF;
  const A = DF.A;
  const ui = DF.ui;

  A['fb-type'] = (el) => { ui.form.type = el.dataset.v; DF.renderSheet(); };
  A['feedback-retry'] = async () => {
    if (!DF.online()) { DF.toast('אין חיבור כרגע'); return; }
    const n = await DF.flushOutbox();
    DF.toast(n ? 'נשלח. תודה!' : 'עדיין לא הצלחתי לשלוח. ננסה שוב לבד.');
  };
  A['send-feedback'] = async () => {
    if (DF.feedbackBusy()) return;
    const f = ui.form, err = DF.feedbackErrors(f);
    f.err = err;
    if (Object.keys(err).length) { DF.renderSheet(); return; }
    DF.state.profile = { name: f.name.trim(), email: f.email.trim() };
    DF.state.outbox.push({ id: DF.uid(), ts: Date.now(), type: f.type, name: f.name.trim(), email: f.email.trim(), message: f.message.trim(), status: 'pending' });
    DF.state.outbox = DF.state.outbox.slice(-30);
    DF.save();
    f.message = ''; f.err = {};
    DF.renderSheet();
    if (!DF.online()) { DF.toast('נשמר. הפנייה תישלח כשיחזור האינטרנט'); return; }
    DF.toast('שולח…', 8000);
    const n = await DF.flushOutbox();
    DF.toast(n ? 'תודה! הפנייה נשלחה' : 'לא הצלחתי לשלוח כרגע. ננסה שוב לבד.');
  };
})();
