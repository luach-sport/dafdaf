/* Short messages at the bottom of the screen, and a light vibration on the phone. */
(function () {
  'use strict';
  const DF = window.DF;
  let timer;

  DF.toast = (msg, ms) => {
    const root = DF.$('#toast-root');
    root.innerHTML = '<div class="toast">' + DF.esc(msg) + '</div>';
    clearTimeout(timer);
    timer = setTimeout(() => { root.innerHTML = ''; }, ms || 2600);
  };
  // A message with "undo".
  DF.toastUndo = (msg, undo) => {
    const root = DF.$('#toast-root');
    root.innerHTML = '<div class="toast undo"><span>' + DF.esc(msg) + '</span><button type="button" data-action="undo">ביטול</button></div>';
    DF.A.undo = () => { clearTimeout(timer); root.innerHTML = ''; undo(); };
    clearTimeout(timer);
    timer = setTimeout(() => { root.innerHTML = ''; }, 5000);
  };
  DF.haptic = () => { if (DF.isNative()) DF.call('Haptics', 'impact', { style: 'LIGHT' }); };
})();
