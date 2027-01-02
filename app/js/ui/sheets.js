/* Bottom sheets (dialogs). Each sheet in js/sheets/ has: title(), render(), and optional init(), onClose(), full. */
(function () {
  'use strict';
  const DF = window.DF;
  const ui = DF.ui;
  const SHEETS = DF.SHEETS;

  DF.openSheet = (name, data) => {
    ui.sheet = { name, data: data || {} };
    if (SHEETS[name].init) SHEETS[name].init(ui.sheet.data);
    DF.renderSheet();
    const first = DF.$('#sheet-root [autofocus]');
    if (first) setTimeout(() => first.focus(), 80);
  };

  DF.closeSheet = () => {
    if (!ui.sheet) return;
    if (SHEETS[ui.sheet.name].noClose && SHEETS[ui.sheet.name].noClose()) return;
    if (SHEETS[ui.sheet.name].onClose) SHEETS[ui.sheet.name].onClose();
    ui.sheet = null;
    DF.$('#sheet-root').innerHTML = '';
  };

  DF.renderSheet = () => {
    const root = DF.$('#sheet-root');
    if (!ui.sheet) { root.innerHTML = ''; return; }
    const def = SHEETS[ui.sheet.name];
    const body = def.render(ui.sheet.data);
    const prev = root.querySelector('.sheet');
    const st = prev ? prev.scrollTop : 0;
    const title = def.title(ui.sheet.data);
    const locked = def.noClose && def.noClose();
    root.innerHTML = '<div class="sheet-wrap"><div class="sheet-backdrop"' + (locked ? '' : ' data-action="close-sheet"') + '></div>' +
      '<div class="sheet' + (def.full ? ' full' : '') + '" role="dialog" aria-modal="true" aria-label="' + DF.esc(title) + '">' +
      '<div class="grabber" aria-hidden="true"></div>' +
      '<div class="sheet-head">' + (locked ? '' : '<button type="button" class="icon-btn" aria-label="סגירה" data-action="close-sheet">' + DF.icon('close') + '</button>') + '<h2>' + DF.esc(title) + '</h2></div>' +
      body + '</div></div>';
    if (prev) {
      const s = root.querySelector('.sheet');
      if (s) { s.style.animation = 'none'; s.scrollTop = st; const b = root.querySelector('.sheet-backdrop'); if (b) b.style.animation = 'none'; }
    }
  };
  DF.sheetIs = (name) => !!ui.sheet && ui.sheet.name === name;

  // A list row that can be picked (used by several sheets).
  DF.pickRow = (action, v, label, on, extra) => '<button type="button" class="row" data-action="' + action + '" data-v="' + DF.esc(v) + '" aria-pressed="' + on + '">' + (extra || '') +
    '<span class="grow"><span class="t">' + DF.esc(label) + '</span></span>' + (on ? '<span class="check">' + DF.icon('check') + '</span>' : '') + '</button>';
})();
