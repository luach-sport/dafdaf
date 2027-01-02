/* Taps, typing and file choosers. Every button has data-action="name"; its function is DF.A[name] (js/actions/). */
(function () {
  'use strict';
  const DF = window.DF;
  const ui = DF.ui;
  function onClick(e) {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const fn = DF.A[el.dataset.action];
    if (!fn) return;
    e.preventDefault();
    if (el.getAttribute('aria-disabled') === 'true' || el.disabled) return;
    fn(el, e);
  }
  function onInput(e) {
    const el = e.target;
    if (el.dataset.note && DF.sheetIs('daf')) { const x = ui.sheet.data; DF.setNote(x.id, x.daf, el.dataset.note, el.value); DF.saveState(DF.state); return; }
    if (el.dataset.live === 'q') { ui.q = el.value; DF.part('notes-list', DF.views.notesList()); return; }
    if (el.dataset.f && ui.sheet) ui.form[el.dataset.f] = el.value;
  }
  function onChange(e) {
    const el = e.target;
    if (el.dataset.f && ui.sheet) { ui.form[el.dataset.f] = el.value; if (el.tagName === 'SELECT') DF.renderSheet(); }
    if (el.id === 'import-file') { const file = el.files && el.files[0]; if (file) DF.readBackupFile(file); }
  }
  function onKey(e) {
    if (e.key === 'Escape' && ui.sheet) { DF.closeSheet(); return; }
    if (e.key === 'Enter' && e.target && e.target.tagName === 'INPUT') { e.preventDefault(); e.target.blur(); }
  }
  DF.bindEvents = () => {
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('change', onChange);
    document.addEventListener('keydown', onKey);
  };
})();
